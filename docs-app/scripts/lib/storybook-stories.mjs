import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

/**
 * Извлечение данных из legacy-историй Storybook (`*.stories.tsx` / `*.stories.legacy.tsx`):
 * полное описание компонента, argTypes (описания/дефолты/опции), сторис с описанием и кодом.
 * Используется генератором манифеста документации, чтобы сайт содержал то же,
 * что и Storybook Docs.
 */

const LIB_DIR = path.dirname(fileURLToPath(import.meta.url));
const WEB_ROOT = path.resolve(LIB_DIR, '../../..');
const SOURCE_ROOT = path.resolve(WEB_ROOT, 'src');

const transpileToDataUrl = (filePath) => {
  const source = fs.readFileSync(filePath, 'utf8');
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  return `data:text/javascript;base64,${Buffer.from(js).toString('base64')}`;
};

const renderSnippetTs = fs.readFileSync(
  path.resolve(SOURCE_ROOT, 'handlers/storybookRenderSnippet.ts'),
  'utf8',
);
const renderSnippetJs = ts.transpileModule(renderSnippetTs, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
}).outputText;
const renderSnippetUrl = `data:text/javascript;base64,${Buffer.from(renderSnippetJs).toString('base64')}`;

const usageExtractTs = fs.readFileSync(
  path.resolve(SOURCE_ROOT, 'handlers/storybookUsageExtract.ts'),
  'utf8',
);
const usageExtractJs = ts
  .transpileModule(usageExtractTs, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
  })
  .outputText.replace(
    /from\s+['"]\.\/storybookRenderSnippet['"]/g,
    `from '${renderSnippetUrl}'`,
  );
const {
  buildUsageSnippetFromRenderSource,
  extractStoryExportBlock,
  wrapUsageSnippetForDocs,
} = await import(`data:text/javascript;base64,${Buffer.from(usageExtractJs).toString('base64')}`);

const SKIPPED_USAGE_PROP_KEYS = new Set([
  'key',
  'ref',
  'as',
  'forwardedRef',
  'clearIconProps',
  'openMenuIconProps',
  'iconStart',
  'iconEnd',
  'leftIcon',
  'rightIcon',
  'prefix',
  'suffix',
  'onChange',
  'onValuesChange',
  'onValueChange',
  'onClearIconClick',
  'validateToken',
  'formatValue',
  'formatMinLabel',
  'formatMaxLabel',
]);

const slugify = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const humanizeStoryName = (exportName) => {
  const spaced = exportName
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
    .replace(/_/g, ' ');
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
};

const sourceFilesCache = new Map();
const loadSourceFile = (filePath) => {
  const cached = sourceFilesCache.get(filePath);
  if (cached) return cached;
  const source = fs.readFileSync(filePath, 'utf8');
  const sourceFile = ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  sourceFilesCache.set(filePath, sourceFile);
  return sourceFile;
};

const unwrapExpression = (node) => {
  let current = node;
  while (current) {
    if (
      ts.isParenthesizedExpression(current) ||
      ts.isAsExpression(current) ||
      ts.isNonNullExpression(current) ||
      (typeof ts.isSatisfiesExpression === 'function' && ts.isSatisfiesExpression(current))
    ) {
      current = current.expression;
      continue;
    }
    break;
  }
  return current;
};

const unwrapObjectLiteral = (node) => {
  const unwrapped = node ? unwrapExpression(node) : null;
  return unwrapped && ts.isObjectLiteralExpression(unwrapped) ? unwrapped : null;
};

const getPropertyNode = (obj, key) =>
  obj?.properties.find((property) => {
    if (ts.isSpreadAssignment(property)) return false;
    if (ts.isPropertyAssignment(property) || ts.isShorthandPropertyAssignment(property)) {
      const name = ts.isShorthandPropertyAssignment(property)
        ? property.name.text
        : ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
          ? property.name.text
          : null;
      return name === key;
    }
    return false;
  });

const getPropertyInitializer = (obj, key) => {
  const property = getPropertyNode(obj, key);
  if (!property) return null;
  return ts.isPropertyAssignment(property) ? property.initializer : null;
};

const getNestedObject = (obj, keys) => {
  let current = obj;
  for (const key of keys) {
    if (!current) return null;
    const next = getPropertyInitializer(current, key);
    current = next ? unwrapObjectLiteral(next) : null;
  }
  return current;
};

const resolveModuleFilePath = (fromFilePath, specifier) => {
  let basePath;
  if (specifier.startsWith('.')) {
    basePath = path.resolve(path.dirname(fromFilePath), specifier);
  } else if (specifier.startsWith('@/')) {
    basePath = path.resolve(SOURCE_ROOT, specifier.slice(2));
  } else {
    return null;
  }

  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    `${basePath}.js`,
    `${basePath}.jsx`,
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.tsx'),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate) && fs.statSync(candidate).isFile()) ?? null;
};

const getImportBindings = (sourceFile) => {
  const named = new Map();
  const namespaces = new Map();

  for (const statement of sourceFile.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    if (!ts.isStringLiteral(statement.moduleSpecifier)) continue;
    const specifier = statement.moduleSpecifier.text;
    const clause = statement.importClause;
    if (!clause?.namedBindings) continue;

    if (ts.isNamespaceImport(clause.namedBindings)) {
      namespaces.set(clause.namedBindings.name.text, specifier);
      continue;
    }

    for (const element of clause.namedBindings.elements) {
      const localName = element.name.text;
      const importedName = element.propertyName?.text ?? element.name.text;
      named.set(localName, { specifier, importedName });
    }
  }

  return { named, namespaces };
};

const findTopLevelVariable = (sourceFile, name) => {
  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    for (const declaration of statement.declarationList.declarations) {
      if (ts.isIdentifier(declaration.name) && declaration.name.text === name) {
        return declaration.initializer ?? null;
      }
    }
  }
  return null;
};

const resolveStringFromExpression = (node, filePath, sourceFile, seen = new Set()) => {
  if (!node) return null;
  const expr = unwrapExpression(node);
  if (!expr) return null;

  if (ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr)) {
    return expr.text;
  }

  if (ts.isTemplateExpression(expr)) {
    let result = expr.head.text;
    for (const span of expr.templateSpans) {
      const value = resolveStringFromExpression(span.expression, filePath, sourceFile, seen);
      if (value === null) return null;
      result += value + span.literal.text;
    }
    return result;
  }

  if (ts.isBinaryExpression(expr) && expr.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const left = resolveStringFromExpression(expr.left, filePath, sourceFile, seen);
    const right = resolveStringFromExpression(expr.right, filePath, sourceFile, seen);
    if (left === null || right === null) return null;
    return `${left}${right}`;
  }

  if (
    ts.isCallExpression(expr) &&
    ts.isPropertyAccessExpression(expr.expression) &&
    expr.expression.name.text === 'trim' &&
    expr.arguments.length === 0
  ) {
    const target = resolveStringFromExpression(
      expr.expression.expression,
      filePath,
      sourceFile,
      seen,
    );
    return target === null ? null : target.trim();
  }

  if (ts.isIdentifier(expr)) {
    const key = `${filePath}:${expr.text}`;
    if (seen.has(key)) return null;
    seen.add(key);

    const bindings = getImportBindings(sourceFile);
    const importBinding = bindings.named.get(expr.text);
    if (importBinding) {
      const moduleFile = resolveModuleFilePath(filePath, importBinding.specifier);
      if (!moduleFile) return null;
      const moduleSource = loadSourceFile(moduleFile);
      const initializer = findTopLevelVariable(moduleSource, importBinding.importedName);
      return initializer
        ? resolveStringFromExpression(initializer, moduleFile, moduleSource, seen)
        : null;
    }

    const localInitializer = findTopLevelVariable(sourceFile, expr.text);
    if (localInitializer) {
      return resolveStringFromExpression(localInitializer, filePath, sourceFile, seen);
    }

    return null;
  }

  if (ts.isPropertyAccessExpression(expr) && ts.isIdentifier(expr.expression)) {
    const bindings = getImportBindings(sourceFile);
    const namespaceSpecifier = bindings.namespaces.get(expr.expression.text);
    if (!namespaceSpecifier) return null;
    const moduleFile = resolveModuleFilePath(filePath, namespaceSpecifier);
    if (!moduleFile) return null;
    const moduleSource = loadSourceFile(moduleFile);
    const initializer = findTopLevelVariable(moduleSource, expr.name.text);
    return initializer
      ? resolveStringFromExpression(initializer, moduleFile, moduleSource, seen)
      : null;
  }

  return null;
};

const getLiteralText = (node, sourceFile) => {
  if (!node) return '';
  const expr = unwrapExpression(node);
  if (!expr) return '';
  if (ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr)) return expr.text;
  if (ts.isNumericLiteral(expr)) return expr.text;
  if (expr.kind === ts.SyntaxKind.TrueKeyword) return 'true';
  if (expr.kind === ts.SyntaxKind.FalseKeyword) return 'false';
  if (ts.isIdentifier(expr) || ts.isPropertyAccessExpression(expr) || ts.isArrayLiteralExpression(expr)) {
    return expr.getText(sourceFile).trim();
  }
  return '';
};

const parseControlType = (node, sourceFile) => {
  const expr = unwrapExpression(node);
  if (!expr) return '';
  if (ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr)) return expr.text;
  const obj = unwrapObjectLiteral(expr);
  if (obj) {
    const typeNode = getPropertyInitializer(obj, 'type');
    if (typeNode && (ts.isStringLiteral(typeNode) || ts.isNoSubstitutionTemplateLiteral(typeNode))) {
      return typeNode.text;
    }
  }
  return getLiteralText(expr, sourceFile);
};

const enumValuesCache = new Map();
const resolveEnumValues = (enumName) => {
  if (enumValuesCache.has(enumName)) return enumValuesCache.get(enumName);
  const typesDir = path.resolve(SOURCE_ROOT, 'types');
  let values = [];

  if (fs.existsSync(typesDir)) {
    for (const entry of fs.readdirSync(typesDir).sort()) {
      if (!entry.endsWith('.ts')) continue;
      const filePath = path.join(typesDir, entry);
      const sourceFile = loadSourceFile(filePath);
      const visit = (node) => {
        if (values.length > 0) return;
        if (ts.isEnumDeclaration(node) && node.name.text === enumName) {
          const collected = [];
          let autoValue = 0;
          for (const member of node.members) {
            let value;
            if (member.initializer) {
              if (
                ts.isStringLiteral(member.initializer) ||
                ts.isNoSubstitutionTemplateLiteral(member.initializer)
              ) {
                value = member.initializer.text;
              } else if (ts.isNumericLiteral(member.initializer)) {
                value = Number(member.initializer.text);
                autoValue = value + 1;
              }
            } else {
              value = autoValue;
              autoValue += 1;
            }
            if (value !== undefined) collected.push(value);
          }
          values = collected;
        }
        ts.forEachChild(node, visit);
      };
      visit(sourceFile);
      if (values.length > 0) break;
    }
  }

  enumValuesCache.set(enumName, values);
  return values;
};

const resolveOptionsArray = (node, filePath, sourceFile, seen = new Set()) => {
  const expr = unwrapExpression(node);
  if (!expr) return [];

  if (ts.isArrayLiteralExpression(expr)) {
    const result = [];
    for (const element of expr.elements) {
      if (ts.isSpreadElement(element)) {
        result.push(...resolveOptionsArray(element.expression, filePath, sourceFile, seen));
        continue;
      }
      if (ts.isStringLiteral(element) || ts.isNoSubstitutionTemplateLiteral(element)) {
        result.push(element.text);
      } else if (ts.isNumericLiteral(element)) {
        result.push(Number(element.text));
      } else {
        result.push(...resolveOptionsArray(element, filePath, sourceFile, seen));
      }
    }
    return result.filter((value) => typeof value === 'string' || typeof value === 'number');
  }

  if (ts.isCallExpression(expr)) {
    const callee = expr.expression;
    if (
      ts.isPropertyAccessExpression(callee) &&
      ts.isIdentifier(callee.expression) &&
      callee.expression.text === 'Object' &&
      callee.name.text === 'values' &&
      expr.arguments.length > 0
    ) {
      const argument = unwrapExpression(expr.arguments[0]);
      if (argument && ts.isIdentifier(argument)) {
        return resolveEnumValues(argument.text);
      }
    }
    return [];
  }

  if (ts.isIdentifier(expr)) {
    const key = `options:${filePath}:${expr.text}`;
    if (seen.has(key)) return [];
    seen.add(key);
    const localInitializer = findTopLevelVariable(sourceFile, expr.text);
    if (localInitializer) {
      return resolveOptionsArray(localInitializer, filePath, sourceFile, seen);
    }
    const bindings = getImportBindings(sourceFile);
    const binding = bindings.named.get(expr.text);
    if (binding) {
      const moduleFile = resolveModuleFilePath(filePath, binding.specifier);
      if (moduleFile) {
        const moduleSource = loadSourceFile(moduleFile);
        const importedInitializer = findTopLevelVariable(moduleSource, binding.importedName);
        if (importedInitializer) {
          return resolveOptionsArray(importedInitializer, moduleFile, moduleSource, seen);
        }
      }
    }
  }

  return [];
};

const parseArgTypes = (argTypesObject, filePath, sourceFile) => {
  const result = {};
  if (!argTypesObject) return result;

  for (const property of argTypesObject.properties) {
    if (!ts.isPropertyAssignment(property) && !ts.isShorthandPropertyAssignment(property)) continue;
    const name = ts.isShorthandPropertyAssignment(property)
      ? property.name.text
      : ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
        ? property.name.text
        : null;
    if (!name) continue;

    const entry = {
      description: '',
      defaultValue: '',
      typeSummary: '',
      optionValues: [],
      hasOptions: false,
      control: '',
    };

    if (ts.isPropertyAssignment(property)) {
      const valueObj = unwrapObjectLiteral(property.initializer);
      if (valueObj) {
        const descriptionNode = getPropertyInitializer(valueObj, 'description');
        entry.description =
          resolveStringFromExpression(descriptionNode, filePath, sourceFile) ?? '';

        const tableObj = unwrapObjectLiteral(getPropertyInitializer(valueObj, 'table'));
        if (tableObj) {
          const typeObj = unwrapObjectLiteral(getPropertyInitializer(tableObj, 'type'));
          if (typeObj) {
            const summaryNode = getPropertyInitializer(typeObj, 'summary');
            entry.typeSummary =
              resolveStringFromExpression(summaryNode, filePath, sourceFile) ??
              getLiteralText(summaryNode, sourceFile);
          }
          const defaultObj = unwrapObjectLiteral(getPropertyInitializer(tableObj, 'defaultValue'));
          if (defaultObj) {
            const summaryNode = getPropertyInitializer(defaultObj, 'summary');
            entry.defaultValue =
              resolveStringFromExpression(summaryNode, filePath, sourceFile) ??
              getLiteralText(summaryNode, sourceFile);
          }
        }

        const controlNode = getPropertyInitializer(valueObj, 'control');
        if (controlNode) entry.control = parseControlType(controlNode, sourceFile);

        const optionsNode = getPropertyInitializer(valueObj, 'options');
        if (optionsNode) {
          entry.hasOptions = true;
          entry.optionValues = resolveOptionsArray(optionsNode, filePath, sourceFile);
        }
      }
    }

    result[name] = entry;
  }

  return result;
};

const findMetaObject = (sourceFile) => {
  let fallback = null;

  for (const statement of sourceFile.statements) {
    if (ts.isVariableStatement(statement)) {
      for (const declaration of statement.declarationList.declarations) {
        if (!ts.isIdentifier(declaration.name)) continue;
        const obj = unwrapObjectLiteral(declaration.initializer);
        if (!obj) continue;
        if (declaration.name.text === 'meta') return obj;
        if (
          !fallback &&
          (getPropertyNode(obj, 'argTypes') ||
            getPropertyNode(obj, 'parameters') ||
            getPropertyNode(obj, 'component') ||
            getPropertyNode(obj, 'title'))
        ) {
          fallback = obj;
        }
      }
    }

    if (ts.isExportAssignment(statement) && !statement.isExportEquals) {
      const expression = unwrapExpression(statement.expression);
      if (ts.isObjectLiteralExpression(expression)) {
        if (
          getPropertyNode(expression, 'argTypes') ||
          getPropertyNode(expression, 'parameters') ||
          getPropertyNode(expression, 'component') ||
          getPropertyNode(expression, 'title')
        ) {
          return expression;
        }
      }
      if (ts.isIdentifier(expression)) {
        const initializer = findTopLevelVariable(sourceFile, expression.text);
        const obj = unwrapObjectLiteral(initializer);
        if (obj) return obj;
      }
    }
  }

  return fallback;
};

const extractMeta = (sourceFile, filePath) => {
  const meta = findMetaObject(sourceFile);
  if (!meta) {
    return { title: '', description: '', layout: '', wrapUsageInForm: false, argTypes: {} };
  }

  const parametersObj = unwrapObjectLiteral(getPropertyInitializer(meta, 'parameters'));
  const docsObj = parametersObj ? unwrapObjectLiteral(getPropertyInitializer(parametersObj, 'docs')) : null;
  const descriptionObj = docsObj ? unwrapObjectLiteral(getPropertyInitializer(docsObj, 'description')) : null;

  const titleNode = getPropertyInitializer(meta, 'title');
  const descriptionNode = descriptionObj ? getPropertyInitializer(descriptionObj, 'component') : null;
  const layoutNode = parametersObj ? getPropertyInitializer(parametersObj, 'layout') : null;
  const wrapNode = docsObj ? getPropertyInitializer(docsObj, 'wrapUsageInForm') : null;
  const argTypesObject = unwrapObjectLiteral(getPropertyInitializer(meta, 'argTypes'));
  const argsObject = unwrapObjectLiteral(getPropertyInitializer(meta, 'args'));

  return {
    title: resolveStringFromExpression(titleNode, filePath, sourceFile) ?? '',
    description: resolveStringFromExpression(descriptionNode, filePath, sourceFile) ?? '',
    layout: resolveStringFromExpression(layoutNode, filePath, sourceFile) ?? '',
    wrapUsageInForm: wrapNode ? wrapNode.kind === ts.SyntaxKind.TrueKeyword : false,
    argTypes: parseArgTypes(argTypesObject, filePath, sourceFile),
    argsObject,
    filePath,
    sourceFile,
  };
};

const getLeadingJsDoc = (statement, sourceFile) => {
  const ranges = ts.getLeadingCommentRanges(sourceFile.text, statement.getFullStart()) ?? [];
  for (let index = ranges.length - 1; index >= 0; index -= 1) {
    const range = ranges[index];
    const text = sourceFile.text.slice(range.pos, range.end);
    if (!text.startsWith('/**')) continue;

    const cleaned = text
      .replace(/^\/\*\*/, '')
      .replace(/\*\/$/, '')
      .split('\n')
      .map((line) => line.replace(/^\s*\*\s?/, '').trim())
      .filter((line) => line.length > 0 && !line.startsWith('@'))
      .join(' ')
      .trim();

    if (cleaned.length > 0) return cleaned;
  }
  return '';
};

const findDescribeStoryCall = (storyObject) => {
  for (const property of storyObject.properties) {
    if (!ts.isSpreadAssignment(property)) continue;
    const expression = unwrapExpression(property.expression);
    if (!ts.isCallExpression(expression)) continue;
    if (!ts.isIdentifier(expression.expression)) continue;
    const name = expression.expression.text;
    if (name === 'describeStory' || name === 'describeStoryWithArgs') {
      return { name, call: expression };
    }
  }
  return null;
};

const getArgText = (call, index) => (call.arguments[index] ? call.arguments[index] : null);

const isFunctionLikeExpression = (node) => {
  const expr = unwrapExpression(node);
  return Boolean(expr && (ts.isArrowFunction(expr) || ts.isFunctionExpression(expr)));
};

const serializeArgsObjectToJsx = (componentName, argsObject, sourceFile, wrapInForm) => {
  if (!argsObject) return wrapInForm
    ? `<Form formId="example-form">\n  <${componentName} />\n</Form>`
    : `<${componentName} />`;

  const attributes = [];
  const comments = [];
  let childText = null;

  for (const property of argsObject.properties) {
    if (ts.isSpreadAssignment(property)) continue;

    let key = null;
    let valueNode = null;

    if (ts.isPropertyAssignment(property)) {
      key =
        ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
          ? property.name.text
          : null;
      valueNode = property.initializer;
    } else if (ts.isShorthandPropertyAssignment(property)) {
      key = property.name.text;
      valueNode = property.name;
    }
    if (!key) continue;

    const value = unwrapExpression(valueNode);
    if (!value) continue;

    if (key === 'children') {
      if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) {
        childText = value.text;
      } else if (ts.isNumericLiteral(value)) {
        childText = value.text;
      } else if (ts.isJsxExpression(value)) {
        const inner = unwrapExpression(value.expression);
        if (inner && (ts.isStringLiteral(inner) || ts.isNumericLiteral(inner))) {
          childText = getLiteralText(inner, sourceFile);
        }
      }
      continue;
    }

    if (SKIPPED_USAGE_PROP_KEYS.has(key)) continue;

    if (isFunctionLikeExpression(value)) {
      comments.push(`// ${key}: функция или колбэк — см. сторис`);
      continue;
    }

    if (
      value.kind === ts.SyntaxKind.TrueKeyword ||
      value.kind === ts.SyntaxKind.FalseKeyword
    ) {
      if (value.kind === ts.SyntaxKind.TrueKeyword) attributes.push(key);
      continue;
    }

    if (ts.isStringLiteral(value) || ts.isNoSubstitutionTemplateLiteral(value)) {
      const escaped = value.text.replace(/\\/g, '\\\\').replace(/"/g, '\\"');
      attributes.push(`${key}="${escaped}"`);
      continue;
    }

    if (ts.isNumericLiteral(value)) {
      attributes.push(`${key}={${value.text}}`);
      continue;
    }

    if (ts.isJsxElement(value) || ts.isJsxSelfClosingElement(value) || ts.isJsxFragment(value)) {
      attributes.push(`${key}={${value.getText(sourceFile).trim()}}`);
      continue;
    }

    if (ts.isArrayLiteralExpression(value) || ts.isObjectLiteralExpression(value)) {
      const text = value.getText(sourceFile);
      if (/\bfn\s*\(|=>|function\s*\(/.test(text)) {
        comments.push(`// ${key}: значение передаётся в сторис (функция/колбэк)`);
        continue;
      }
      attributes.push(`${key}={${text}}`);
      continue;
    }

    if (ts.isIdentifier(value) || ts.isPropertyAccessExpression(value)) {
      const text = value.getText(sourceFile).trim();
      if (text === 'undefined') continue;
      attributes.push(`${key}={${text}}`);
      continue;
    }

    const text = value.getText(sourceFile).trim();
    if (text && text !== 'undefined') {
      attributes.push(`${key}={${text}}`);
    }
  }

  const propsFragment = attributes.length > 0 ? ` ${attributes.join(' ')}` : '';
  const element = childText !== null
    ? `<${componentName}${propsFragment}>${childText}</${componentName}>`
    : `<${componentName}${propsFragment} />`;
  const body = comments.length > 0 ? `${comments.join('\n')}\n${element}` : element;

  if (!wrapInForm) return body;
  return `<Form formId="example-form">\n  ${body.split('\n').join('\n  ')}\n</Form>`;
};

const extractStoryCode = ({
  storyObject,
  storySourceBlock,
  filePath,
  sourceFile,
  componentName,
  wrapInForm,
  meta,
  describeCall,
}) => {
  const parametersObj = unwrapObjectLiteral(getPropertyInitializer(storyObject, 'parameters'));
  const docsObj = parametersObj
    ? unwrapObjectLiteral(getPropertyInitializer(parametersObj, 'docs'))
    : null;
  const sourceObj = docsObj ? unwrapObjectLiteral(getPropertyInitializer(docsObj, 'source')) : null;

  const explicitSourceNode = sourceObj ? getPropertyInitializer(sourceObj, 'code') : null;
  const explicitSource = resolveStringFromExpression(explicitSourceNode, filePath, sourceFile);
  if (typeof explicitSource === 'string' && explicitSource.trim().length > 0) {
    return wrapUsageSnippetForDocs(explicitSource.trim(), wrapInForm);
  }

  if (describeCall?.name === 'describeStory') {
    const codeArg = getArgText(describeCall.call, 1);
    const resolved = resolveStringFromExpression(codeArg, filePath, sourceFile);
    if (typeof resolved === 'string' && resolved.trim().length > 0) {
      return wrapUsageSnippetForDocs(resolved.trim(), wrapInForm);
    }
  }

  if (describeCall?.name === 'describeStoryWithArgs') {
    const componentArg = getArgText(describeCall.call, 1);
    const argsArg = getArgText(describeCall.call, 2);
    const resolvedComponent = resolveStringFromExpression(componentArg, filePath, sourceFile);
    const argsObject = unwrapObjectLiteral(argsArg);
    if (resolvedComponent && argsObject) {
      return serializeArgsObjectToJsx(resolvedComponent, argsObject, sourceFile, wrapInForm);
    }
  }

  const hasRender = Boolean(getPropertyNode(storyObject, 'render'));
  if (hasRender) {
    const fromRender = buildUsageSnippetFromRenderSource(storySourceBlock, { wrapInForm });
    if (fromRender) return fromRender;
  }

  const storyArgsObject = unwrapObjectLiteral(getPropertyInitializer(storyObject, 'args'));
  if (storyArgsObject && componentName) {
    // Объединяем meta.args и story.args: значения story перекрывают meta.
    const mergedByKey = new Map();
    for (const sourceObj of [meta.argsObject, storyArgsObject]) {
      if (!sourceObj) continue;
      for (const property of sourceObj.properties) {
        if (ts.isSpreadAssignment(property)) continue;
        const key = ts.isPropertyAssignment(property)
          ? ts.isIdentifier(property.name) || ts.isStringLiteral(property.name)
            ? property.name.text
            : null
          : ts.isShorthandPropertyAssignment(property)
            ? property.name.text
            : null;
        if (key) mergedByKey.set(key, property);
      }
    }
    const synthetic = ts.factory.createObjectLiteralExpression(
      Array.from(mergedByKey.values()),
      false,
    );
    return serializeArgsObjectToJsx(componentName, synthetic, sourceFile, wrapInForm);
  }

  if (componentName) {
    return wrapInForm
      ? `<Form formId="example-form">\n  <${componentName} />\n</Form>`
      : `<${componentName} />`;
  }

  return '';
};

const extractStoriesFromFile = (sourceFile, filePath, meta, componentName) => {
  const fileSource = sourceFile.text;
  const stories = [];

  for (const statement of sourceFile.statements) {
    if (!ts.isVariableStatement(statement)) continue;
    const hasExport = statement.modifiers?.some(
      (modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword,
    );
    if (!hasExport) continue;

    for (const declaration of statement.declarationList.declarations) {
      if (!ts.isIdentifier(declaration.name)) continue;
      const exportName = declaration.name.text;
      if (exportName === 'meta') continue;

      const storyObject = unwrapObjectLiteral(declaration.initializer);
      // Алиасы (`export const Old: Story = NewStory`) — не отдельные примеры.
      if (!storyObject) continue;

      const storyParameters = unwrapObjectLiteral(
        getPropertyInitializer(storyObject, 'parameters'),
      );
      const storyDocs = storyParameters
        ? unwrapObjectLiteral(getPropertyInitializer(storyParameters, 'docs'))
        : null;
      const storyDescriptionObj = storyDocs
        ? unwrapObjectLiteral(getPropertyInitializer(storyDocs, 'description'))
        : null;

      const describeCall = findDescribeStoryCall(storyObject);
      const nameNode = getPropertyInitializer(storyObject, 'name');
      const name = resolveStringFromExpression(nameNode, filePath, sourceFile) ?? '';
      const title = name || humanizeStoryName(exportName);

      const parametersDescription = storyDescriptionObj
        ? resolveStringFromExpression(
            getPropertyInitializer(storyDescriptionObj, 'story'),
            filePath,
            sourceFile,
          )
        : null;
      const describeDescription = describeCall
        ? resolveStringFromExpression(getArgText(describeCall.call, 0), filePath, sourceFile)
        : null;
      const jsDocDescription = getLeadingJsDoc(statement, sourceFile);
      const description =
        parametersDescription ?? describeDescription ?? jsDocDescription ?? '';

      const storyLayout =
        (storyParameters
          ? resolveStringFromExpression(
              getPropertyInitializer(storyParameters, 'layout'),
              filePath,
              sourceFile,
            )
          : null) ?? '';
      const metaLayout = meta.layout || '';
      const layout = storyLayout || metaLayout || '';

      const storyTitle = meta.title || '';
      const wrapUsageInForm =
        meta.wrapUsageInForm ||
        storyTitle.startsWith('UI Kit/Inputs/') ||
        Boolean(
          storyDocs ? getPropertyInitializer(storyDocs, 'wrapUsageInForm') : null,
        );

      const storySourceBlock =
        extractStoryExportBlock(fileSource, exportName) ??
        fileSource.slice(statement.getStart(sourceFile), statement.getEnd());

      const code = extractStoryCode({
        storyObject,
        storySourceBlock,
        filePath,
        sourceFile,
        componentName,
        wrapInForm: wrapUsageInForm,
        meta,
        describeCall,
      });

      stories.push({
        exportName,
        title,
        description,
        code,
        layout,
        storyFile: path.relative(SOURCE_ROOT, filePath).split(path.sep).join('/'),
      });
    }
  }

  return stories;
};

export const getStorybookStoryFiles = (docsFilePath) => {
  const directory = path.dirname(docsFilePath);
  const baseName = path.basename(docsFilePath, '.docs.tsx');
  const candidates = [
    path.join(directory, `${baseName}.stories.legacy.tsx`),
    path.join(directory, `${baseName}.stories.tsx`),
  ];

  return candidates.filter((candidate) => fs.existsSync(candidate));
};

export const extractStorybookComponentData = (docsFilePath, componentNameFromDocs = '') => {
  const storyFiles = getStorybookStoryFiles(docsFilePath);
  if (storyFiles.length === 0) {
    return {
      description: '',
      argTypes: {},
      optionProps: [],
      stories: [],
      storyFiles: [],
    };
  }

  let description = '';
  let title = '';
  const argTypes = {};
  const stories = [];
  const seenStories = new Set();

  for (const storyFile of storyFiles) {
    const sourceFile = loadSourceFile(storyFile);
    const meta = extractMeta(sourceFile, storyFile);

    if (!description && meta.description) description = meta.description;
    if (!title && meta.title) title = meta.title;

    for (const [propName, entry] of Object.entries(meta.argTypes)) {
      const existing = argTypes[propName] ?? {
        description: '',
        defaultValue: '',
        typeSummary: '',
        optionValues: [],
        hasOptions: false,
        control: '',
      };
      argTypes[propName] = {
        description: existing.description || entry.description,
        defaultValue: existing.defaultValue || entry.defaultValue,
        typeSummary: existing.typeSummary || entry.typeSummary,
        optionValues:
          existing.optionValues.length > 0 ? existing.optionValues : entry.optionValues,
        hasOptions: existing.hasOptions || entry.hasOptions,
        control: existing.control || entry.control,
      };
    }

    const componentName =
      componentNameFromDocs || title.split('/').pop()?.trim() || '';
    // Извлекаем сторис из файла; meta передаём с общим title/description.
    const fileStories = extractStoriesFromFile(
      sourceFile,
      storyFile,
      { ...meta, title: title || meta.title },
      componentName,
    );

    for (const story of fileStories) {
      if (seenStories.has(story.exportName)) continue;
      seenStories.add(story.exportName);
      stories.push({
        id: `story-${slugify(story.exportName)}`,
        ...story,
      });
    }
  }

  const optionProps = Object.entries(argTypes)
    .filter(
      ([, entry]) =>
        entry.hasOptions &&
        entry.control !== 'false' &&
        (entry.optionValues.length >= 2 ||
          ['select', 'radio', 'inline-radio', 'multi-select', 'check', 'inline-check'].includes(
            entry.control,
          )),
    )
    .map(([propName]) => propName);

  return {
    description,
    argTypes,
    optionProps,
    stories,
    storyFiles,
  };
};

export const getStorybookCacheKeyParts = (docsFilePath) => {
  const parts = [];
  for (const file of getStorybookStoryFiles(docsFilePath)) {
    parts.push(fs.readFileSync(file, 'utf8'));
  }
  // Описания и argTypes часто импортируются из общего файла storyDocs.
  const sharedDocsFile = path.resolve(SOURCE_ROOT, 'components/ui/storyDocs/uiKitDocs.ts');
  if (fs.existsSync(sharedDocsFile)) {
    parts.push(fs.readFileSync(sharedDocsFile, 'utf8'));
  }
  return parts;
};
