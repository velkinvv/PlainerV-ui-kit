import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const normalizeJsDocComment = (comment) => {
  if (!comment) return '';
  if (typeof comment === 'string') return comment.trim();
  if (Array.isArray(comment)) {
    return comment
      .map((part) => (typeof part === 'string' ? part : (part?.text ?? '')))
      .join('')
      .trim();
  }
  return String(comment).trim();
};

const parsePropertyTagNames = (namesPart) =>
  namesPart
    .split(/[/,]/)
    .map((item) => item.trim())
    .filter((item) => /^[A-Za-z_$][\w$]*$/.test(item));

const parsePropertyTag = (text) => {
  const trimmed = text.trim();
  if (!trimmed) return null;

  const dashMatch = /^(.+?)\s+[—–-]\s+([\s\S]+)$/.exec(trimmed);
  if (dashMatch) {
    return { names: parsePropertyTagNames(dashMatch[1]), description: dashMatch[2].trim() };
  }

  const colonMatch = /^([A-Za-z_$][\w$\s/,]*?)\s*:\s+([\s\S]+)$/.exec(trimmed);
  if (colonMatch) {
    return { names: parsePropertyTagNames(colonMatch[1]), description: colonMatch[2].trim() };
  }

  const firstTokenMatch =
    /^([A-Za-z_$][\w$]*(?:\s*[/,]\s*[A-Za-z_$][\w$]*)*)\s+([\s\S]+)$/.exec(trimmed);
  if (firstTokenMatch) {
    return {
      names: parsePropertyTagNames(firstTokenMatch[1]),
      description: firstTokenMatch[2].trim(),
    };
  }

  return null;
};

/**
 * Достаёт описание пропса из `@property`-тегов JSDoc родительского
 * интерфейса/типа (`@property variant - Визуальный стиль кнопки`).
 * В `types/ui.ts` описания часто записаны именно так, а не отдельным
 * JSDoc перед каждым полем.
 */
const getDescriptionFromParentJsDoc = (declaration, propName) => {
  let parent = declaration?.parent;

  while (
    parent &&
    !ts.isInterfaceDeclaration(parent) &&
    !ts.isTypeAliasDeclaration(parent) &&
    !ts.isTypeLiteralNode(parent)
  ) {
    parent = parent.parent;
  }

  if (!parent) return '';

  const tags = typeof ts.getJSDocTags === 'function' ? ts.getJSDocTags(parent) : [];

  for (const tag of tags) {
    const tagName = tag.tagName?.text;
    if (tagName !== 'property' && tagName !== 'prop') continue;

    const parsed = parsePropertyTag(normalizeJsDocComment(tag.comment));
    if (parsed && parsed.names.includes(propName) && parsed.description) {
      return parsed.description;
    }
  }

  return '';
};

const getTrailingLineComment = (declaration) => {
  const sourceFile = declaration?.getSourceFile?.();
  if (!sourceFile) return '';

  const end = declaration.getEnd();
  const lineEnd = sourceFile.text.indexOf('\n', end);
  const tail = sourceFile.text.slice(end, lineEnd === -1 ? undefined : lineEnd);
  const match = /^\s*\/\/\s*(.+?)\s*$/.exec(tail);

  return match ? match[1].trim() : '';
};

/** Описание пропса: JSDoc свойства → `@property` родителя → хвостовой `//`-комментарий. */
export const getPropDescription = (checker, symbol) => {
  const docs = ts.displayPartsToString(symbol.getDocumentationComment(checker)).trim();
  if (docs) return docs;

  const declarations =
    symbol.declarations ?? (symbol.valueDeclaration ? [symbol.valueDeclaration] : []);

  for (const declaration of declarations) {
    const fromParentTag = getDescriptionFromParentJsDoc(declaration, symbol.getName());
    if (fromParentTag) return fromParentTag;

    const trailingComment = getTrailingLineComment(declaration);
    if (trailingComment) return trailingComment;
  }

  return '';
};

/** Значение по умолчанию из JSDoc-тега `@default` / `@defaultValue`. */
export const getPropDefaultFromJsDoc = (checker, symbol) => {
  const tags = symbol.getJsDocTags?.(checker) ?? [];
  const tag = tags.find((item) => item.name === 'default' || item.name === 'defaultValue');
  if (!tag) return '';

  const raw = normalizeJsDocComment(tag.text);
  if (!raw) return '';

  return raw.replace(/^`([\s\S]*)`$/, '$1').trim();
};

/**
 * Ищет объявление компонента и его типа пропсов во всех декларациях пакета.
 *
 * Формат `dist/index.d.ts` у разных версий отличается (FC, forwardRef,
 * функция-стрелка, `declare function`, отдельный интерфейс `${Name}Props`),
 * а часть компонентов объявлена не в `index.d.ts`, а в собственном
 * declaration-файле и реэкспортируется. Поэтому обходим все файлы внутри
 * каталога пакета и опираемся не на одну форму записи, а на найденные узлы.
 */
export const findDeclarationNodes = (program, rootDirectory, componentName) => {
  const result = { componentNode: null, propsNode: null };
  const normalizedRoot = `${path.resolve(rootDirectory)}${path.sep}`;

  for (const sourceFile of program.getSourceFiles()) {
    if (!path.resolve(sourceFile.fileName).startsWith(normalizedRoot)) continue;

    const visit = (node) => {
      const isComponentLike =
        (ts.isVariableDeclaration(node) || ts.isFunctionDeclaration(node)) &&
        node.name &&
        ts.isIdentifier(node.name) &&
        (node.name.text === componentName || node.name.text === `${componentName}Base`);

      if (isComponentLike) {
        // Объявление переменной информативнее `declare function`: у него тип
        // пропсов часто записан напрямую (`React.FC<Props>`), поэтому имеет
        // приоритет независимо от порядка обхода файлов.
        const current = result.componentNode;

        if (!current || (ts.isFunctionDeclaration(current) && ts.isVariableDeclaration(node))) {
          result.componentNode = node;
        }
      }

      if (
        (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) &&
        node.name.text === `${componentName}Props`
      ) {
        result.propsNode = result.propsNode ?? node;
      }

      ts.forEachChild(node, visit);
    };

    visit(sourceFile);
  }

  return result;
};

/**
 * Достаёт тип пропсов, перебирая известные формы записи. Каждая ветка
 * проверяет, что в найденном типе реально есть свойства: иначе у
 * `declare function` в руки попадает тип возвращаемого значения, а у
 * неразрешённых generic-параметров — пустой тип.
 */
export const resolvePropsType = (checker, declarationNodes, componentName) => {
  const { componentNode, propsNode } = declarationNodes;
  const hasProps = (type) => Boolean(type) && checker.getPropertiesOfType(type).length > 0;

  // `declare function Name(props: NameProps): ReactElement` — пропсы в параметре.
  if (componentNode && ts.isFunctionDeclaration(componentNode)) {
    const parameter = componentNode.parameters[0];

    if (parameter) {
      const parameterType = checker.getTypeAtLocation(parameter);
      if (hasProps(parameterType)) return parameterType;
    }
  }

  if (componentNode?.type && ts.isTypeReferenceNode(componentNode.type)) {
    const { typeName, typeArguments } = componentNode.type;

    const firstArgumentType =
      typeArguments?.length === 1 ? checker.getTypeFromTypeNode(typeArguments[0]) : null;

    if (firstArgumentType && hasProps(firstArgumentType)) {
      const isReactFc =
        ts.isQualifiedName(typeName) &&
        ts.isIdentifier(typeName.left) &&
        typeName.left.text === 'React' &&
        typeName.right.text === 'FC';

      if (isReactFc || ts.isIdentifier(typeName)) {
        return firstArgumentType;
      }
    }
  }

  if (componentNode?.initializer && ts.isCallExpression(componentNode.initializer)) {
    const { expression, typeArguments } = componentNode.initializer;

    if (
      ts.isIdentifier(expression) &&
      expression.text === 'forwardRef' &&
      typeArguments?.length === 2
    ) {
      const forwardRefPropsType = checker.getTypeFromTypeNode(typeArguments[1]);
      if (hasProps(forwardRefPropsType)) return forwardRefPropsType;
    }
  }

  // Тип символа компонента и первый параметр его сигнатуры вызова.
  if (componentNode?.name) {
    const symbol = checker.getSymbolAtLocation(componentNode.name);

    if (symbol) {
      const type = checker.getTypeOfSymbolAtLocation(symbol, componentNode.name);
      const signatures = [...type.getCallSignatures(), ...type.getConstructSignatures()];

      for (const signature of signatures) {
        const parameter = signature.getParameters()[0];
        if (!parameter) continue;

        const parameterDeclaration =
          parameter.valueDeclaration ?? parameter.declarations?.[0] ?? componentNode;
        const parameterType = checker.getTypeOfSymbolAtLocation(parameter, parameterDeclaration);

        if (hasProps(parameterType)) return parameterType;
      }
    }
  }

  // Последний шанс — объявленный интерфейс/тип `${Name}Props`.
  if (propsNode) {
    const propsNodeType = checker.getTypeAtLocation(propsNode.name);
    if (hasProps(propsNodeType)) return propsNodeType;
  }

  return null;
};

/** Создаёт TypeScript-программу по одному declaration-файлу пакета. */
export const createDeclarationProgram = (typesFilePath) =>
  ts.createProgram([typesFilePath], {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    skipLibCheck: true,
    noResolve: false,
  });

/** Имя интерфейса/типа, внутри которого объявлен пропс. */
export const getDeclaringContainerName = (declaration) => {
  let parent = declaration?.parent;

  while (
    parent &&
    !ts.isInterfaceDeclaration(parent) &&
    !ts.isTypeAliasDeclaration(parent)
  ) {
    parent = parent.parent;
  }

  return parent?.name?.getText?.() ?? parent?.name?.text ?? '';
};

/**
 * Собирает описания пропсов (`Interface.prop`) из исходного `.ts/.tsx` файла.
 * Нужно как fallback для `dist/*.d.ts`: `tsc` сохраняет JSDoc `@property`,
 * но теряет хвостовые `//`-комментарии у полей свойств.
 */
export const collectPropertyDocsFromSourceFile = (filePath) => {
  if (!fs.existsSync(filePath)) return new Map();

  const content = fs.readFileSync(filePath, 'utf8');
  const sourceFile = ts.createSourceFile(
    filePath,
    content,
    ts.ScriptTarget.Latest,
    true,
    filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const result = new Map();

  const getMemberNames = (node) => {
    const members = ts.isInterfaceDeclaration(node)
      ? node.members
      : node.type && ts.isTypeLiteralNode(node.type)
        ? node.type.members
        : [];
    const names = new Set();

    for (const member of members) {
      if (!member.name) continue;
      names.add(
        ts.isIdentifier(member.name) || ts.isStringLiteral(member.name)
          ? member.name.text
          : member.name.getText(sourceFile),
      );
    }

    return names;
  };

  const declarations = [];
  const collectDeclarations = (node) => {
    if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
      const name = node.name?.getText?.(sourceFile) ?? node.name?.text;
      if (name) {
        declarations.push({
          node,
          name,
          position: node.getStart(sourceFile),
          members: getMemberNames(node),
        });
      }
    }

    ts.forEachChild(node, collectDeclarations);
  };
  collectDeclarations(sourceFile);

  const resolveContainerName = (sourceNode, propName, fallbackName) => {
    const own = declarations.find((entry) => entry.node === sourceNode);
    if (own?.members.has(propName)) return own.name;

    const sourcePosition = sourceNode.getStart(sourceFile);
    const candidates = declarations.filter(
      (entry) => entry.node !== sourceNode && entry.members.has(propName),
    );
    const next = candidates
      .filter((entry) => entry.position > sourcePosition)
      .sort((a, b) => a.position - b.position)[0];
    if (next) return next.name;

    const previous = candidates.sort((a, b) => b.position - a.position)[0];
    return previous?.name ?? fallbackName;
  };

  const visit = (node) => {
    if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
      const ownName = node.name?.getText?.(sourceFile) ?? node.name?.text;
      if (ownName) {
        for (const tag of ts.getJSDocTags(node)) {
          if (tag.tagName?.text !== 'property' && tag.tagName?.text !== 'prop') continue;
          const parsed = parsePropertyTag(normalizeJsDocComment(tag.comment));
          if (!parsed || !parsed.description) continue;
          for (const name of parsed.names) {
            const containerName = resolveContainerName(node, name, ownName);
            const key = `${containerName}.${name}`;
            if (!result.has(key)) result.set(key, parsed.description);
          }
        }
      }
    }

    if (
      (ts.isPropertySignature(node) || ts.isPropertyDeclaration(node)) &&
      node.name
    ) {
      const containerName = getDeclaringContainerName(node);
      if (containerName) {
        const propName = ts.isIdentifier(node.name) ? node.name.text : node.name.getText();
        const key = `${containerName}.${propName}`;
        if (!result.has(key)) {
          const jsDocComment = (node.jsDoc ?? [])
            .map((doc) => normalizeJsDocComment(doc.comment))
            .filter(Boolean)
            .join('\n')
            .trim();
          const description = jsDocComment || getTrailingLineComment(node);
          if (description) result.set(key, description);
        }
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  return result;
};
