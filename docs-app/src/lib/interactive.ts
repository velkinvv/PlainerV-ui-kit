export type InteractiveControlOption = {
  label: string;
  value: string;
};

export type InteractiveControl =
  | {
      prop: string;
      kind: 'enum';
      label: string;
      initial: string;
      options: readonly InteractiveControlOption[];
    }
  | {
      prop: string;
      kind: 'boolean';
      label: string;
      initial: boolean;
    };

export type InteractiveExampleConfig = {
  baseCode: string;
  componentName: string;
  controls: readonly InteractiveControl[];
};

export type InteractiveValues = Record<string, string | boolean>;

export const getInitialInteractiveValues = (
  controls: readonly InteractiveControl[],
): InteractiveValues => {
  const values: InteractiveValues = {};
  for (const control of controls) {
    values[control.prop] = control.initial;
  }
  return values;
};

type ParsedAttribute = {
  name: string;
  kind: 'none' | 'string' | 'expr' | 'bare';
  rawValue: string | null;
  valueExpr: string | null;
  start: number;
  end: number;
};

type ParsedRootElement = {
  tagStart: number;
  nameEnd: number;
  tagEnd: number;
  attributes: ParsedAttribute[];
};

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const parseRootElement = (
  code: string,
  componentName: string,
): ParsedRootElement | null => {
  const pattern = new RegExp(`<${escapeRegExp(componentName)}(?=[\\s/>])`);
  const match = pattern.exec(code);
  if (!match) return null;

  const tagStart = match.index;
  const nameEnd = tagStart + match[0].length;

  let index = nameEnd;
  let braceDepth = 0;
  let quote: string | null = null;
  let tagEnd = -1;

  while (index < code.length) {
    const char = code[index];
    if (quote) {
      if (char === '\\') {
        index += 2;
        continue;
      }
      if (char === quote) quote = null;
      index += 1;
      continue;
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char;
      index += 1;
      continue;
    }
    if (char === '{') braceDepth += 1;
    if (char === '}') braceDepth = Math.max(0, braceDepth - 1);
    if (char === '>' && braceDepth === 0) {
      tagEnd = index + 1;
      break;
    }
    index += 1;
  }

  if (tagEnd === -1) return null;

  const attributes: ParsedAttribute[] = [];
  const limit = tagEnd - 1;
  let cursor = nameEnd;

  while (cursor < limit) {
    while (cursor < limit && /\s/.test(code[cursor])) cursor += 1;
    if (cursor >= limit) break;
    if (code[cursor] === '/') {
      cursor += 1;
      continue;
    }

    const attrStart = cursor;
    while (cursor < limit && !/[\s=/>]/.test(code[cursor])) cursor += 1;
    const name = code.slice(attrStart, cursor);
    if (!name) {
      cursor += 1;
      continue;
    }

    let probe = cursor;
    while (probe < limit && /\s/.test(code[probe])) probe += 1;

    let kind: ParsedAttribute['kind'] = 'none';
    let rawValue: string | null = null;
    let valueExpr: string | null = null;
    let attrEnd = cursor;

    if (code[probe] === '=') {
      probe += 1;
      while (probe < limit && /\s/.test(code[probe])) probe += 1;

      if (code[probe] === '"' || code[probe] === "'") {
        const valueQuote = code[probe];
        const valueStart = probe;
        probe += 1;
        while (probe < limit && code[probe] !== valueQuote) {
          if (code[probe] === '\\') probe += 2;
          else probe += 1;
        }
        probe += 1;
        kind = 'string';
        rawValue = code.slice(valueStart + 1, probe - 1);
        valueExpr = JSON.stringify(rawValue);
        attrEnd = probe;
      } else if (code[probe] === '{') {
        const valueStart = probe;
        let depth = 0;
        let innerQuote: string | null = null;
        while (probe < limit) {
          const char = code[probe];
          if (innerQuote) {
            if (char === '\\') {
              probe += 2;
              continue;
            }
            if (char === innerQuote) innerQuote = null;
            probe += 1;
            continue;
          }
          if (char === '"' || char === "'" || char === '`') {
            innerQuote = char;
            probe += 1;
            continue;
          }
          if (char === '{') depth += 1;
          else if (char === '}') {
            depth -= 1;
            if (depth === 0) {
              probe += 1;
              break;
            }
          }
          probe += 1;
        }
        kind = 'expr';
        valueExpr = code.slice(valueStart + 1, probe - 1);
        attrEnd = probe;
      } else {
        const tokenStart = probe;
        while (probe < limit && !/[\s/>]/.test(code[probe])) probe += 1;
        kind = 'bare';
        rawValue = code.slice(tokenStart, probe);
        valueExpr = rawValue;
        attrEnd = probe;
      }
    }

    attributes.push({ name, kind, rawValue, valueExpr, start: attrStart, end: attrEnd });
    cursor = attrEnd;
  }

  return { tagStart, nameEnd, tagEnd, attributes };
};

const replaceRange = (code: string, start: number, end: number, text: string) =>
  `${code.slice(0, start)}${text}${code.slice(end)}`;

const getClosingStart = (code: string, parse: ParsedRootElement) =>
  code[parse.tagEnd - 2] === '/' ? parse.tagEnd - 2 : parse.tagEnd - 1;

const insertIntoOpeningTag = (
  code: string,
  parse: ParsedRootElement,
  attrText: string,
) => {
  const closingStart = getClosingStart(code, parse);
  const opening = code.slice(parse.tagStart, parse.tagEnd);

  if (!opening.includes('\n')) {
    const needsSpace = closingStart > 0 && !/\s/.test(code[closingStart - 1] ?? '');
    return replaceRange(code, closingStart, closingStart, `${needsSpace ? ' ' : ''}${attrText}`);
  }

  let insertAt = closingStart;
  while (insertAt > parse.nameEnd && /\s/.test(code[insertAt - 1])) {
    insertAt -= 1;
  }

  let indent = '  ';
  const lastAttr = parse.attributes[parse.attributes.length - 1];
  if (lastAttr) {
    const lineStart = code.lastIndexOf('\n', lastAttr.start - 1) + 1;
    const fragment = code.slice(lineStart, lastAttr.start);
    if (fragment && /^\s*$/.test(fragment)) {
      indent = fragment;
    }
  }

  return replaceRange(code, insertAt, insertAt, `\n${indent}${attrText}`);
};

const DEFAULT_ENUM_VALUE = '__default__';

const removeAttribute = (code: string, attr: ParsedAttribute) => {
  let start = attr.start;
  while (start > 0 && /\s/.test(code[start - 1])) start -= 1;
  return replaceRange(code, start, attr.end, '');
};

const setRootProp = (
  code: string,
  componentName: string,
  control: InteractiveControl,
  value: string | boolean,
) => {
  const parse = parseRootElement(code, componentName);
  if (!parse) return code;

  const attr = parse.attributes.find((item) => item.name === control.prop);

  if (control.kind === 'enum') {
    if (value === DEFAULT_ENUM_VALUE) {
      return attr ? removeAttribute(code, attr) : code;
    }
    const attrText = `${control.prop}={${String(value)}}`;
    if (attr) {
      return replaceRange(code, attr.start, attr.end, attrText);
    }
    return insertIntoOpeningTag(code, parse, attrText);
  }

  if (Boolean(value)) {
    if (attr) {
      if (attr.kind === 'none') return code;
      return replaceRange(code, attr.start, attr.end, control.prop);
    }
    return insertIntoOpeningTag(code, parse, control.prop);
  }

  if (!attr) return code;
  let start = attr.start;
  while (start > 0 && /\s/.test(code[start - 1])) start -= 1;
  return replaceRange(code, start, attr.end, '');
};

const OPENING_TAG_LINE_WIDTH = 90;

const wrapLongOpeningTag = (code: string, componentName: string) => {
  const parse = parseRootElement(code, componentName);
  if (!parse) return code;

  const opening = code.slice(parse.tagStart, parse.tagEnd);
  if (opening.includes('\n') || opening.length <= OPENING_TAG_LINE_WIDTH) return code;

  const tagName = code.slice(parse.tagStart + 1, parse.nameEnd);
  const isSelfClosing = opening.endsWith('/>');
  const attributes = parse.attributes
    .map((attr) => code.slice(attr.start, attr.end))
    .filter(Boolean);
  if (attributes.length === 0) return code;

  const rebuilt = `<${tagName}\n${attributes.map((attr) => `  ${attr}`).join('\n')}\n${
    isSelfClosing ? '/>' : '>'
  }`;

  return replaceRange(code, parse.tagStart, parse.tagEnd, rebuilt);
};

export const applyInteractiveControls = (
  baseCode: string,
  componentName: string,
  controls: readonly InteractiveControl[],
  values: InteractiveValues,
) => {
  let code = baseCode;
  for (const control of controls) {
    const value = values[control.prop];
    if (value === undefined) continue;
    code = setRootProp(code, componentName, control, value);
  }
  return wrapLongOpeningTag(code, componentName);
};
