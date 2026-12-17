import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import prettier from 'prettier';
import {
  collectPropertyDocsFromSourceFile,
  createDeclarationProgram,
  findDeclarationNodes,
  getDeclaringContainerName,
  getPropDefaultFromJsDoc,
  getPropDescription,
  resolvePropsType,
} from './lib/props-from-dts.mjs';
import { buildInteractiveExample, makeExamplesInteractive } from './lib/interactive-examples.mjs';
import {
  extractStorybookComponentData,
  getStorybookCacheKeyParts,
} from './lib/storybook-stories.mjs';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DOCS_APP_ROOT = path.resolve(SCRIPT_DIR, '..');
const PROJECT_ROOT = path.resolve(DOCS_APP_ROOT, '..');
const SOURCE_ROOT = path.resolve(PROJECT_ROOT, 'src');
const DIST_TYPES_FILE = path.resolve(PROJECT_ROOT, 'dist/index.d.ts');
const CACHE_FILE = path.resolve(DOCS_APP_ROOT, '.cache/docs-manifest-cache.json');
const STORYBOOK_REGISTRY_FILE = path.resolve(
  DOCS_APP_ROOT,
  'src/generated/storybook-registry.ts',
);
const CACHE_VERSION = 38;

const readJson = (filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8'));

const config = readJson(path.resolve(DOCS_APP_ROOT, 'docs-manifest.config.json'));
const docsRoot = path.resolve(DOCS_APP_ROOT, config.docsRoot);
const outputJson = path.resolve(DOCS_APP_ROOT, config.outputJson);
const outputTs = path.resolve(DOCS_APP_ROOT, config.outputTs);
const llmsTxtPath = path.resolve(DOCS_APP_ROOT, config.llmsTxt);
const llmsFullTxtPath = path.resolve(DOCS_APP_ROOT, config.llmsFullTxt);

const isIdentifier = (node, text) => ts.isIdentifier(node) && node.text === text;
const slugify = (value) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
const hashText = (value) => crypto.createHash('sha1').update(value).digest('hex');

// Порядок `readdir` зависит от файловой системы, поэтому обход всегда сортируем,
// иначе манифест различается между локальной машиной и CI.
const compareText = (left, right) => {
  const leftKey = left.toLowerCase();
  const rightKey = right.toLowerCase();
  if (leftKey !== rightKey) return leftKey < rightKey ? -1 : 1;
  return left < right ? -1 : left > right ? 1 : 0;
};

const walkDocsFiles = (dir) => {
  const entries = fs
    .readdirSync(dir, { withFileTypes: true })
    .sort((left, right) => compareText(left.name, right.name));
  return entries.flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) return walkDocsFiles(fullPath);
    if (entry.isFile() && fullPath.endsWith('.docs.tsx')) return [fullPath];
    return [];
  });
};

const getObjectProperty = (obj, key) =>
  obj.properties.find(
    (property) =>
      ts.isPropertyAssignment(property) &&
      ts.isIdentifier(property.name) &&
      property.name.text === key,
  );

const getString = (obj, key) => {
  const prop = getObjectProperty(obj, key);
  if (!prop) return undefined;
  if (
    ts.isStringLiteral(prop.initializer) ||
    ts.isNoSubstitutionTemplateLiteral(prop.initializer)
  ) {
    return prop.initializer.text;
  }
  return undefined;
};

const getBoolean = (obj, key) => {
  const prop = getObjectProperty(obj, key);
  if (!prop) return undefined;
  if (prop.initializer.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (prop.initializer.kind === ts.SyntaxKind.FalseKeyword) return false;
  return undefined;
};

const getNumber = (obj, key) => {
  const prop = getObjectProperty(obj, key);
  if (!prop || !ts.isNumericLiteral(prop.initializer)) return undefined;
  return Number(prop.initializer.text);
};

const getStringArray = (obj, key) => {
  const prop = getObjectProperty(obj, key);
  if (!prop || !ts.isArrayLiteralExpression(prop.initializer)) return [];
  return prop.initializer.elements
    .filter((item) => ts.isStringLiteral(item) || ts.isNoSubstitutionTemplateLiteral(item))
    .map((item) => item.text);
};

const getObjectArray = (obj, key) => {
  const prop = getObjectProperty(obj, key);
  if (!prop || !ts.isArrayLiteralExpression(prop.initializer)) return [];
  return prop.initializer.elements.filter(ts.isObjectLiteralExpression);
};

const getPropItems = (obj, key) => {
  const prop = getObjectProperty(obj, key);
  if (!prop || !ts.isArrayLiteralExpression(prop.initializer)) return [];

  return prop.initializer.elements
    .filter(ts.isObjectLiteralExpression)
    .map((item) => ({
      name: getString(item, 'name') ?? '',
      type: getString(item, 'type') ?? 'unknown',
      required: getBoolean(item, 'required') ?? false,
      defaultValue: getString(item, 'defaultValue') ?? '',
      description: getString(item, 'description') ?? '',
      deprecated: getBoolean(item, 'deprecated') ?? false,
    }))
    .filter((item) => item.name);
};

const resolveImportFilePath = (fromFilePath, specifier) => {
  if (!specifier.startsWith('.')) return null;

  const basePath = path.resolve(path.dirname(fromFilePath), specifier);
  const candidates = [
    basePath,
    `${basePath}.ts`,
    `${basePath}.tsx`,
    `${basePath}.js`,
    `${basePath}.jsx`,
    path.join(basePath, 'index.ts'),
    path.join(basePath, 'index.tsx'),
  ];

  return candidates.find((candidate) => fs.existsSync(candidate)) ?? null;
};

const findImportedComponentPath = (sourceFile, docsFilePath, componentName) => {
  for (const statement of sourceFile.statements) {
    if (!ts.isImportDeclaration(statement)) continue;
    if (
      !statement.importClause?.namedBindings ||
      !ts.isNamedImports(statement.importClause.namedBindings)
    ) {
      continue;
    }

    const hasComponentImport = statement.importClause.namedBindings.elements.some((item) => {
      const localName = item.name.text;
      const importedName = item.propertyName?.text ?? item.name.text;
      return localName === componentName || importedName === componentName;
    });

    if (!hasComponentImport || !ts.isStringLiteral(statement.moduleSpecifier)) continue;

    const resolved = resolveImportFilePath(docsFilePath, statement.moduleSpecifier.text);
    if (resolved) return resolved;
  }

  return null;
};

const pickPropsTypeReference = (typeNode) => {
  if (!typeNode) return null;
  if (ts.isTypeReferenceNode(typeNode)) return typeNode;
  if (ts.isIntersectionTypeNode(typeNode)) {
    for (const memberType of typeNode.types) {
      const found = pickPropsTypeReference(memberType);
      if (found) return found;
    }
  }
  return null;
};

const findComponentTypeReference = (sourceFile, componentName) => {
  let result = null;
  let fallbackResult = null;

  const visit = (node) => {
    if (result) return;

    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      const varName = node.name.text;
      const matchesComponent = varName === componentName || varName === `${componentName}Base`;

      if (matchesComponent && node.type && ts.isTypeReferenceNode(node.type)) {
        if (
          ts.isQualifiedName(node.type.typeName) &&
          ts.isIdentifier(node.type.typeName.left) &&
          node.type.typeName.left.text === 'React' &&
          node.type.typeName.right.text === 'FC' &&
          node.type.typeArguments?.length
        ) {
          result = node.type.typeArguments[0];
          return;
        }
      }

      if (
        node.initializer &&
        ts.isCallExpression(node.initializer) &&
        ts.isIdentifier(node.initializer.expression) &&
        node.initializer.expression.text === 'forwardRef' &&
        node.initializer.typeArguments?.length === 2
      ) {
        if (matchesComponent) {
          result = node.initializer.typeArguments[1];
          return;
        }

        // Компонент может быть обёрнут: memo(forwardRef<El, XProps>(...)).
        // Тогда имя объявления не совпадает с именем компонента — берём тип
        // по имени `${componentName}Props`.
        const candidate = node.initializer.typeArguments[1];

        if (
          !fallbackResult &&
          ts.isTypeReferenceNode(candidate) &&
          ts.isIdentifier(candidate.typeName) &&
          candidate.typeName.text === `${componentName}Props`
        ) {
          fallbackResult = candidate;
        }
      }

      if (
        matchesComponent &&
        node.initializer &&
        ts.isAsExpression(node.initializer) &&
        ts.isFunctionTypeNode(node.initializer.type)
      ) {
        const propsTypeReference = pickPropsTypeReference(
          node.initializer.type.parameters?.[0]?.type,
        );

        if (propsTypeReference) {
          result = propsTypeReference;
          return;
        }
      }
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  return result ?? fallbackResult;
};

const collectDefaultPropValues = (
  sourceFile,
  componentName,
  defaults = new Map(),
  matchPropsType = false,
) => {
  const declarationsByName = new Map();
  const componentDeclarations = [];
  const targetNames = new Set([
    componentName,
    `${componentName}Base`,
    `${componentName}Inner`,
    `${componentName}Component`,
    `${componentName}Root`,
  ]);
  const propsTypeName = `${componentName}Props`;
  const propsTypePattern = new RegExp(`\\b${componentName}\\w*Props\\b`);

  const typeMentionsProps = (typeNode) => {
    if (!typeNode) return false;
    const typeText = typeNode.getText(sourceFile);
    return typeText.includes(propsTypeName) || propsTypePattern.test(typeText);
  };

  const isTargetDeclaration = (node) => {
    if (node.name && ts.isIdentifier(node.name) && targetNames.has(node.name.text)) {
      return true;
    }

    if (!matchPropsType) return false;

    if (ts.isVariableDeclaration(node)) {
      if (typeMentionsProps(node.type)) return true;
      if (node.initializer && ts.isCallExpression(node.initializer)) {
        const expressionText = node.initializer.expression.getText(sourceFile);
        if (
          /(?:^|\.)forwardRef$/.test(expressionText) &&
          node.initializer.typeArguments?.length === 2
        ) {
          return typeMentionsProps(node.initializer.typeArguments[1]);
        }
      }
    }

    if (ts.isFunctionDeclaration(node)) {
      return typeMentionsProps(node.parameters?.[0]?.type);
    }

    return false;
  };

  const collectFromPattern = (pattern) => {
    if (!pattern || !ts.isObjectBindingPattern(pattern)) return;

    for (const element of pattern.elements) {
      if (!ts.isBindingElement(element) || !ts.isIdentifier(element.name)) continue;
      if (!element.initializer) continue;
      if (!defaults.has(element.name.text)) {
        defaults.set(element.name.text, element.initializer.getText(sourceFile));
      }
    }
  };

  const collectFromFunctionLike = (node) => {
    if (!node) return false;
    if (
      ts.isArrowFunction(node) ||
      ts.isFunctionExpression(node) ||
      ts.isFunctionDeclaration(node)
    ) {
      const parameter = node.parameters?.[0];
      if (!parameter) return true;

      if (ts.isObjectBindingPattern(parameter.name)) {
        collectFromPattern(parameter.name);
      } else if (ts.isIdentifier(parameter.name) && node.body) {
        // `(props) => { const { mode = 'select' } = props; ... }`
        const paramName = parameter.name.text;
        const scanBody = (child) => {
          if (
            child !== node.body &&
            (ts.isArrowFunction(child) ||
              ts.isFunctionExpression(child) ||
              ts.isFunctionDeclaration(child))
          ) {
            return;
          }

          if (
            ts.isVariableDeclaration(child) &&
            ts.isObjectBindingPattern(child.name) &&
            child.initializer &&
            ts.isIdentifier(child.initializer) &&
            child.initializer.text === paramName
          ) {
            collectFromPattern(child.name);
          }

          ts.forEachChild(child, scanBody);
        };
        scanBody(node.body);
      }

      return true;
    }
    return false;
  };

  const processed = new Set();

  const visitExpression = (expression) => {
    if (!expression) return;

    if (
      ts.isParenthesizedExpression(expression) ||
      ts.isAsExpression(expression) ||
      ts.isNonNullExpression(expression) ||
      (typeof ts.isSatisfiesExpression === 'function' && ts.isSatisfiesExpression(expression))
    ) {
      visitExpression(expression.expression);
      return;
    }

    if (collectFromFunctionLike(expression)) return;

    // Обёртки вида `forwardRef(...)`, `memo(forwardRef(...))`, `forwardRef(ComponentInner)`.
    if (ts.isCallExpression(expression)) {
      for (const argument of expression.arguments) {
        if (collectFromFunctionLike(argument)) return;
      }
      if (expression.arguments.length > 0) {
        const firstArgument = expression.arguments[0];
        if (ts.isIdentifier(firstArgument)) {
          processDeclaration(declarationsByName.get(firstArgument.text));
        } else {
          visitExpression(firstArgument);
        }
      }
      return;
    }

    if (ts.isIdentifier(expression)) {
      processDeclaration(declarationsByName.get(expression.text));
    }
  };

  const processDeclaration = (declaration) => {
    if (!declaration || processed.has(declaration)) return;
    processed.add(declaration);

    if (ts.isFunctionDeclaration(declaration)) {
      collectFromFunctionLike(declaration);
      return;
    }

    if (ts.isVariableDeclaration(declaration) && declaration.initializer) {
      visitExpression(declaration.initializer);
    }
  };

  const visit = (node) => {
    if (
      (ts.isVariableDeclaration(node) || ts.isFunctionDeclaration(node)) &&
      node.name &&
      ts.isIdentifier(node.name)
    ) {
      const name = node.name.text;
      if (!declarationsByName.has(name)) declarationsByName.set(name, node);
      if (isTargetDeclaration(node)) componentDeclarations.push(node);
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  for (const declaration of componentDeclarations) {
    processDeclaration(declaration);
  }
  return defaults;
};

const normalizePath = (value) => value.split(path.sep).join('/');

const isKitSourceFile = (fileName) => {
  const normalized = normalizePath(path.resolve(fileName));
  const sourceRoot = normalizePath(SOURCE_ROOT);
  return normalized.startsWith(`${sourceRoot}/`);
};

const getTrailingComment = (node) => {
  const sourceFile = node.getSourceFile?.();
  if (!sourceFile) return '';
  const lineEnd = sourceFile.text.indexOf('\n', node.getEnd());
  const tail = sourceFile.text.slice(node.getEnd(), lineEnd === -1 ? undefined : lineEnd);
  const match = /\/\/\s*(.+?)\s*$/.exec(tail);
  return match ? match[1].trim() : '';
};

/**
 * Возвращает список значений строкового union/enum-пропса для автогенерации
 * матрицы вариантов (`variant`, `appearance`, `size`, …).
 */
const getLiteralOptions = (checker, type) => {
  if (!type) return null;
  if (type.flags & (ts.TypeFlags.Boolean | ts.TypeFlags.BooleanLiteral)) return null;

  const parts = type.isUnion?.() ? type.types : [type];
  if (parts.length < 2 || parts.length > 24) return null;

  const memberDescriptions = new Map();
  for (const part of parts) {
    const declaration = part.symbol?.declarations?.[0];
    if (!declaration || !ts.isEnumMember(declaration)) continue;

    const key = part.symbol.getName();
    const jsDoc = (declaration.jsDoc ?? [])
      .map((doc) =>
        typeof doc.comment === 'string'
          ? doc.comment
          : (doc.comment ?? []).map((piece) => piece.text ?? '').join(''),
      )
      .join(' ')
      .trim();
    const description = jsDoc || getTrailingComment(declaration);
    if (description) memberDescriptions.set(key, description);
  }

  const options = [];
  const seen = new Set();

  for (const part of parts) {
    if (part.isBooleanLiteral?.() || part.isBoolean?.()) return null;
    if (!part.isStringLiteral?.()) return null;

    const value = part.value;
    if (seen.has(value)) continue;
    seen.add(value);

    const isEnumMember = Boolean(part.symbol && part.flags & ts.TypeFlags.EnumLiteral);
    const key = isEnumMember ? part.symbol.getName() : value;
    const literal = isEnumMember
      ? checker.typeToString(part) || JSON.stringify(value)
      : JSON.stringify(value);

    options.push({
      key,
      value,
      literal,
      title: key,
      description: memberDescriptions.get(key) ?? '',
    });
  }

  if (options.length < 2) return null;
  return options;
};

const mapPropsFromType = (
  checker,
  propsType,
  defaultValues = new Map(),
  filterSymbol,
  optionsByProp = null,
  fallbackDescription = null,
) =>
  checker
    .getPropertiesOfType(propsType)
    .filter((symbol) => (filterSymbol ? filterSymbol(symbol) : true))
    .map((symbol) => {
      const declaration = symbol.valueDeclaration ?? symbol.declarations?.[0];
      const propertyType = declaration
        ? checker.getTypeOfSymbolAtLocation(symbol, declaration)
        : checker.getTypeOfSymbol(symbol);

      if (optionsByProp) {
        const options = getLiteralOptions(checker, propertyType);
        if (options) optionsByProp.set(symbol.getName(), options);
      }

      const tags = symbol.getJsDocTags(checker);
      const propName = symbol.getName();
      const description =
        getPropDescription(checker, symbol) ||
        (fallbackDescription ? fallbackDescription(symbol, declaration) : '');

      return {
        name: propName,
        type: checker.typeToString(propertyType),
        required: !(symbol.flags & ts.SymbolFlags.Optional),
        defaultValue:
          defaultValues.get(propName) || getPropDefaultFromJsDoc(checker, symbol) || '',
        description,
        deprecated: tags.some((tag) => tag.name === 'deprecated'),
      };
    });

const isOwnKitPropSymbol = (symbol) => {
  const declarations =
    symbol.declarations ?? (symbol.valueDeclaration ? [symbol.valueDeclaration] : []);
  if (declarations.length === 0) return true;

  return declarations.some((declaration) => {
    const declarationFile = declaration.getSourceFile()?.fileName;
    return declarationFile ? isKitSourceFile(declarationFile) : false;
  });
};

/**
 * То же для режима `dist`: декларации лежат в `web/dist`, а не в `web/src`,
 * поэтому фильтр по каталогу пакета, иначе в таблицу попадают DOM/React-пропсы
 * (`style`, `className`, `onClick` и сотни других).
 */
const isPackagePropSymbol = (symbol) => {
  const declarations =
    symbol.declarations ?? (symbol.valueDeclaration ? [symbol.valueDeclaration] : []);
  if (declarations.length === 0) return true;

  const normalizedDist = `${path.resolve(path.dirname(DIST_TYPES_FILE))}${path.sep}`;

  return declarations.some((declaration) =>
    path.resolve(declaration.getSourceFile().fileName).startsWith(normalizedDist),
  );
};

/**
 * Ищет объявление переменной компонента (`const X = ...` / `const X = forwardRef(...)`).
 * Нужно как fallback: у обёрнутых в `forwardRef` компонентов тип пропсов живёт
 * в параметре функции, а не в аннотации переменной (например, `DataGrid`).
 */
const findComponentDeclaration = (sourceFile, componentName) => {
  let result = null;
  const names = new Set([componentName, `${componentName}Base`]);

  const visit = (node) => {
    if (result) return;

    if (
      (ts.isVariableDeclaration(node) || ts.isFunctionDeclaration(node)) &&
      node.name &&
      ts.isIdentifier(node.name) &&
      names.has(node.name.text)
    ) {
      result = node;
      return;
    }

    ts.forEachChild(node, visit);
  };

  visit(sourceFile);
  return result;
};

const extractComponentPropsFromSource = (componentFilePath, componentName) => {
  const program = ts.createProgram([componentFilePath], {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
    jsx: ts.JsxEmit.ReactJSX,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    allowJs: true,
    skipLibCheck: true,
    noResolve: false,
    baseUrl: PROJECT_ROOT,
    paths: { '@/*': ['src/*'] },
  });

  const sourceFile = program.getSourceFile(componentFilePath);
  const optionsByProp = new Map();
  if (!sourceFile) return { items: [], optionsByProp };

  const checker = program.getTypeChecker();
  const propsTypeNode = findComponentTypeReference(sourceFile, componentName);
  const defaultValues = collectDefaultPropValues(sourceFile, componentName);

  let propsType = propsTypeNode ? checker.getTypeFromTypeNode(propsTypeNode) : null;

  if (!propsType) {
    // `forwardRef` с generic-функцией: тип пропсов — первый параметр вызова.
    const declaration = findComponentDeclaration(sourceFile, componentName);
    const symbol =
      declaration && ts.isIdentifier(declaration.name)
        ? checker.getSymbolAtLocation(declaration.name)
        : null;

    if (symbol) {
      const componentType = checker.getTypeOfSymbolAtLocation(symbol, declaration.name);
      const signature = [
        ...componentType.getCallSignatures(),
        ...componentType.getConstructSignatures(),
      ][0];
      const parameter = signature?.getParameters()[0];

      if (parameter) {
        propsType = checker.getTypeOfSymbolAtLocation(
          parameter,
          parameter.valueDeclaration ?? declaration,
        );
      }
    }
  }

  if (!propsType) return { items: [], optionsByProp };

  return {
    items: mapPropsFromType(
      checker,
      propsType,
      defaultValues,
      isOwnKitPropSymbol,
      optionsByProp,
      createDistDescriptionFallback(componentFilePath),
    ),
    optionsByProp,
  };
};

let distDeclarationProgram = null;

const getDistDeclarationProgram = () => {
  if (!distDeclarationProgram) {
    distDeclarationProgram = createDeclarationProgram(DIST_TYPES_FILE);
  }
  return distDeclarationProgram;
};

const isSkippableDependencyFile = (filePath) =>
  /\.(stories|style|styles|test|spec|demo)\./.test(path.basename(filePath));

const collectDefaultsFromSourceTree = (componentFilePath, componentName) => {
  const defaults = new Map();
  const visited = new Set();

  const walk = (filePath, depth) => {
    if (!filePath || visited.has(filePath)) return;
    visited.add(filePath);

    const source = fs.readFileSync(filePath, 'utf8');
    const sourceFile = ts.createSourceFile(
      filePath,
      source,
      ts.ScriptTarget.Latest,
      true,
      filePath.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );

    collectDefaultPropValues(sourceFile, componentName, defaults, true);

    if (depth <= 0) return;

    for (const statement of sourceFile.statements) {
      if (!ts.isImportDeclaration(statement) || !ts.isStringLiteral(statement.moduleSpecifier)) {
        continue;
      }

      const specifier = statement.moduleSpecifier.text;
      if (!specifier.startsWith('.')) continue;

      const resolved = resolveImportFilePath(filePath, specifier);
      if (!resolved || !/\.(tsx?|jsx?)$/i.test(resolved)) continue;
      if (isSkippableDependencyFile(resolved)) continue;

      walk(resolved, depth - 1);
    }
  };

  walk(componentFilePath, 1);
  return defaults;
};

let sourceTypesPropDocs = null;
const sourceFilePropDocsCache = new Map();

const getSourceTypesPropDocs = () => {
  if (!sourceTypesPropDocs) {
    sourceTypesPropDocs = new Map();
    const typesDirectory = path.resolve(SOURCE_ROOT, 'types');

    if (fs.existsSync(typesDirectory)) {
      for (const entry of fs.readdirSync(typesDirectory).sort(compareText)) {
        if (!entry.endsWith('.ts')) continue;
        const docs = collectPropertyDocsFromSourceFile(path.join(typesDirectory, entry));
        for (const [key, value] of docs) {
          if (!sourceTypesPropDocs.has(key)) sourceTypesPropDocs.set(key, value);
        }
      }
    }
  }

  return sourceTypesPropDocs;
};

const getSourceFilePropDocs = (componentFilePath) => {
  if (!componentFilePath) return new Map();
  if (!sourceFilePropDocsCache.has(componentFilePath)) {
    sourceFilePropDocsCache.set(
      componentFilePath,
      collectPropertyDocsFromSourceFile(componentFilePath),
    );
  }
  return sourceFilePropDocsCache.get(componentFilePath);
};

const createDistDescriptionFallback = (componentFilePath) => {
  const localDocs = getSourceFilePropDocs(componentFilePath);
  const allTypesDocs = getSourceTypesPropDocs();

  return (symbol, declaration) => {
    const containerName = getDeclaringContainerName(declaration);
    if (!containerName) return '';
    const key = `${containerName}.${symbol.getName()}`;
    return localDocs.get(key) || allTypesDocs.get(key) || '';
  };
};

const extractComponentPropsFromDist = (componentName, componentFilePath = null) => {
  const optionsByProp = new Map();
  if (!fs.existsSync(DIST_TYPES_FILE)) return { items: [], optionsByProp };

  const program = getDistDeclarationProgram();
  const declarationFile = program.getSourceFile(DIST_TYPES_FILE);
  if (!declarationFile) return { items: [], optionsByProp };

  const checker = program.getTypeChecker();
  // Обходим весь каталог пакета: часть компонентов объявлена не в
  // `index.d.ts`, а в собственном declaration-файле и реэкспортируется
  // (например, `DataGrid` объявлен через generic-forwardRef в своём файле).
  const declarationNodes = findDeclarationNodes(
    program,
    path.dirname(DIST_TYPES_FILE),
    componentName,
  );
  const propsType = resolvePropsType(checker, declarationNodes, componentName);

  if (!propsType) return { items: [], optionsByProp };

  return {
    items: mapPropsFromType(
      checker,
      propsType,
      new Map(),
      isPackagePropSymbol,
      optionsByProp,
      createDistDescriptionFallback(componentFilePath),
    ),
    optionsByProp,
  };
};

const resolvePropsSourceMode = () => {
  if (process.env.DOCS_MANIFEST_PROPS_SOURCE === 'dist') return 'dist';
  // Исходники — единственный стабильный источник: `dist` появляется только
  // после локальной сборки, а его декларации дают другие описания, дефолты и
  // порядок вариантов, чем генерация из `src` в CI.
  return 'src';
};

const buildPropsPayload = (propsNode, docsFilePath, sourceFile, componentName) => {
  if (!propsNode) return { props: null, optionsByProp: new Map() };

  const mode = getString(propsNode, 'mode') ?? 'autogen';
  const include = getStringArray(propsNode, 'include');
  const exclude = getStringArray(propsNode, 'exclude');
  const manual = getPropItems(propsNode, 'manual');

  const componentFilePath = findImportedComponentPath(sourceFile, docsFilePath, componentName);
  const propsSourceMode = resolvePropsSourceMode();
  const sourceDefaults = componentFilePath
    ? collectDefaultsFromSourceTree(componentFilePath, componentName)
    : new Map();

  let auto = [];
  let optionsByProp = new Map();

  if (propsSourceMode === 'dist') {
    const distResult = extractComponentPropsFromDist(componentName, componentFilePath);
    auto = distResult.items.map((item) => ({
      ...item,
      defaultValue: item.defaultValue || sourceDefaults.get(item.name) || '',
    }));
    optionsByProp = new Map(distResult.optionsByProp);

    if (auto.length === 0 && componentFilePath) {
      const sourceResult = extractComponentPropsFromSource(componentFilePath, componentName);
      auto = sourceResult.items;
      optionsByProp = new Map(sourceResult.optionsByProp);
    }
  } else if (componentFilePath) {
    const sourceResult = extractComponentPropsFromSource(componentFilePath, componentName);
    auto = sourceResult.items.map((item) => ({
      ...item,
      defaultValue: item.defaultValue || sourceDefaults.get(item.name) || '',
    }));
    optionsByProp = new Map(sourceResult.optionsByProp);
  }

  const filteredAuto = auto.filter((item) => {
    if (include.length > 0 && !include.includes(item.name)) return false;
    if (exclude.includes(item.name)) return false;
    return true;
  });

  const autoByName = new Map(auto.map((item) => [item.name, item]));
  const manualMap = new Map(manual.map((item) => [item.name, item]));

  const mergeManual = (autoItem, manualItem) => ({
    ...autoItem,
    ...manualItem,
    type: manualItem.type && manualItem.type !== 'unknown' ? manualItem.type : autoItem.type,
    defaultValue: manualItem.defaultValue || autoItem.defaultValue,
    description: manualItem.description || autoItem.description,
  });

  let items = [];
  if (mode === 'manual') {
    items = manual;
  } else if (mode === 'merge') {
    items = filteredAuto.map((item) =>
      manualMap.has(item.name) ? mergeManual(item, manualMap.get(item.name)) : item,
    );
    for (const manualItem of manual) {
      if (!items.some((item) => item.name === manualItem.name)) {
        const autoItem = autoByName.get(manualItem.name);
        items.push(autoItem ? mergeManual(autoItem, manualItem) : manualItem);
      }
    }
  } else {
    items = filteredAuto;
  }

  return {
    props: {
      mode,
      include,
      exclude,
      items,
    },
    optionsByProp,
  };
};

const VARIANT_PROP_TITLES = {
  variant: 'Варианты',
  appearance: 'Оформление',
  colorVariant: 'Цветовые варианты',
  severity: 'Уровни важности',
  status: 'Статусы',
  size: 'Размеры',
  textVariant: 'Варианты текста',
  shape: 'Форма',
  selectionMode: 'Режим выбора',
  orientation: 'Ориентация',
  placement: 'Размещение',
  position: 'Позиция',
  actionPlacement: 'Расположение действия',
  role: 'Роль',
  direction: 'Направление',
  navigation: 'Навигация',
  animation: 'Анимация',
  dotsPosition: 'Позиция индикаторов',
  trigger: 'Триггер',
  mode: 'Режим',
  align: 'Выравнивание',
  type: 'Тип',
};

const AUTO_VARIANT_PROP_NAMES = Object.keys(VARIANT_PROP_TITLES);

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const humanizeOptionLabel = (value) => {
  const text = String(value).replace(/[-_]+/g, ' ').trim();
  if (!text) return String(value);
  return text.charAt(0).toUpperCase() + text.slice(1);
};

const findRootTagRange = (code, componentName) => {
  const rootMatch = new RegExp(`<${escapeRegExp(componentName)}(?=[\\s/>])`).exec(code);
  if (!rootMatch) return null;

  const start = rootMatch.index;
  let index = start + rootMatch[0].length;
  let braceDepth = 0;
  let quote = null;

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
      return { start, end: index + 1, openingTag: code.slice(start, index + 1) };
    }

    index += 1;
  }

  return null;
};

const codeHasOptionValue = (code, propName, option) => {
  if (!code) return false;

  const literal = escapeRegExp(option.literal);
  if (code.includes(option.literal)) return true;

  const quotedValue = escapeRegExp(option.value);
  if (new RegExp(`["'\`]${quotedValue}["'\`]`).test(code)) return true;

  return new RegExp(
    `\\b${escapeRegExp(propName)}\\s*=\\s*\\{?[^}\\n]*\\b${escapeRegExp(option.key)}\\b`,
  ).test(code);
};

const findTopLevelAttrValueRange = (openingTag, propName) => {
  let index = 1;
  while (index < openingTag.length && !/[\s/>]/.test(openingTag[index])) index += 1;

  let braceDepth = 0;
  let quote = null;

  while (index < openingTag.length) {
    const char = openingTag[index];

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

    if (char === '{') {
      braceDepth += 1;
      index += 1;
      continue;
    }

    if (char === '}') {
      braceDepth = Math.max(0, braceDepth - 1);
      index += 1;
      continue;
    }

    const atBoundary =
      (index === 0 || !/[\w$-]/.test(openingTag[index - 1])) &&
      openingTag.startsWith(propName, index) &&
      !/[\w$-]/.test(openingTag[index + propName.length] ?? '');

    if (braceDepth === 0 && atBoundary) {
      let cursor = index + propName.length;
      while (cursor < openingTag.length && /\s/.test(openingTag[cursor])) cursor += 1;

      if (openingTag[cursor] === '=') {
        cursor += 1;
        while (cursor < openingTag.length && /\s/.test(openingTag[cursor])) cursor += 1;
        const valueStart = cursor;

        if (openingTag[cursor] === '{') {
          let depth = 0;
          let innerQuote = null;

          while (cursor < openingTag.length) {
            const valueChar = openingTag[cursor];

            if (innerQuote) {
              if (valueChar === '\\') {
                cursor += 2;
                continue;
              }
              if (valueChar === innerQuote) innerQuote = null;
              cursor += 1;
              continue;
            }

            if (valueChar === '"' || valueChar === "'" || valueChar === '`') {
              innerQuote = valueChar;
              cursor += 1;
              continue;
            }

            if (valueChar === '{') depth += 1;
            if (valueChar === '}') {
              depth -= 1;
              if (depth === 0) {
                cursor += 1;
                break;
              }
            }
            cursor += 1;
          }

          return { valueStart, valueEnd: cursor };
        }

        if (openingTag[cursor] === '"' || openingTag[cursor] === "'") {
          const valueQuote = openingTag[cursor];
          cursor += 1;
          while (cursor < openingTag.length) {
            if (openingTag[cursor] === '\\') {
              cursor += 2;
              continue;
            }
            if (openingTag[cursor] === valueQuote) {
              cursor += 1;
              break;
            }
            cursor += 1;
          }
          return { valueStart, valueEnd: cursor };
        }

        while (cursor < openingTag.length && !/[\s/>]/.test(openingTag[cursor])) cursor += 1;
        return { valueStart, valueEnd: cursor };
      }
    }

    index += 1;
  }

  return null;
};

const setJsxPropValue = (code, componentName, propName, option) => {
  if (!code) return null;

  const range = findRootTagRange(code, componentName);
  if (!range) return null;

  const valueRange = findTopLevelAttrValueRange(range.openingTag, propName);
  const nextTag = valueRange
    ? `${range.openingTag.slice(0, valueRange.valueStart)}{${option.literal}}${range.openingTag.slice(valueRange.valueEnd)}`
    : range.openingTag.replace(
        new RegExp(`^<${escapeRegExp(componentName)}`),
        (match) => `${match} ${propName}={${option.literal}}`,
      );

  return `${code.slice(0, range.start)}${nextTag}${code.slice(range.end)}`;
};

const detectGroupProp = (group, optionsByProp) => {
  const itemCodes = group.items.map((item) => item.code || '').filter(Boolean);
  if (itemCodes.length === 0) return null;

  let best = null;

  for (const [propName, options] of optionsByProp.entries()) {
    const attrPattern = new RegExp(`\\b${escapeRegExp(propName)}\\s*=`);
    let matchedOptions = 0;

    for (const code of itemCodes) {
      if (!attrPattern.test(code)) continue;
      const matched = options.filter((option) => codeHasOptionValue(code, propName, option)).length;
      matchedOptions = Math.max(matchedOptions, matched);
    }

    if (matchedOptions === 0) continue;

    const score = matchedOptions * 10 + (propName === 'variant' ? 5 : 0);
    if (!best || score > best.score) {
      best = { propName, options, score };
    }
  }

  return best;
};

const completeVariantGroup = (componentName, group, optionsByProp) => {
  const detected = detectGroupProp(group, optionsByProp);
  if (!detected || group.items.length === 0) return group;

  const { propName, options } = detected;
  const templateCode =
    group.items.find((item) =>
      options.some((option) => codeHasOptionValue(item.code || '', propName, option)),
    )?.code || group.items[0].code;

  if (!templateCode) return group;

  const items = [...group.items];
  const usedIds = new Set(items.map((item) => item.id));

  for (const option of options) {
    const exists = items.some((item) =>
      codeHasOptionValue(item.code || '', propName, option),
    );
    if (exists) continue;

    const code = setJsxPropValue(templateCode, componentName, propName, option);
    if (!code) continue;

    let id = slugify(`${propName}-${option.value}`);
    if (usedIds.has(id)) id = `${id}-${slugify(option.key)}`;
    while (usedIds.has(id)) id = `${id}-2`;
    usedIds.add(id);

    items.push({
      id,
      title: humanizeOptionLabel(option.title ?? option.value),
      code,
      description: option.description || '',
    });
  }

  return { ...group, items };
};

const buildAutoVariantGroup = (componentName, propName, options, examples, existingGroups) => {
  const groupId = slugify(`variants-${propName}`);
  if (existingGroups.some((group) => group.id === groupId)) return null;

  const rootPattern = new RegExp(`<${escapeRegExp(componentName)}(?=[\\s/>])`);
  const exampleCode = examples.find(
    (example) => example.code && rootPattern.test(example.code),
  )?.code;
  if (!exampleCode) return null;

  const items = [];
  const usedIds = new Set();

  for (const option of options) {
    const code = setJsxPropValue(exampleCode, componentName, propName, option);
    if (!code) continue;

    let id = slugify(`${propName}-${option.value}`);
    if (usedIds.has(id)) id = `${id}-${slugify(option.key)}`;
    usedIds.add(id);

    items.push({
      id,
      title: humanizeOptionLabel(option.title ?? option.value),
      code,
      description: option.description || '',
    });
  }

  if (items.length === 0) return null;

  return {
    id: groupId,
    title: VARIANT_PROP_TITLES[propName] ?? `Варианты: ${propName}`,
    columns: Math.min(3, items.length),
    items,
  };
};

const augmentVariants = (
  componentName,
  variants,
  examples,
  optionsByProp,
  extraVariantProps = [],
) => {
  const completed = variants.map((group) =>
    completeVariantGroup(componentName, group, optionsByProp),
  );

  const coveredProps = new Set();
  for (const group of completed) {
    const detected = detectGroupProp(group, optionsByProp);
    if (detected) coveredProps.add(detected.propName);
  }

  const result = [...completed];
  const candidateProps = [
    ...AUTO_VARIANT_PROP_NAMES,
    ...extraVariantProps.filter((propName) => !AUTO_VARIANT_PROP_NAMES.includes(propName)),
  ];

  for (const propName of candidateProps) {
    const options = optionsByProp.get(propName);
    if (!options || options.length < 2 || coveredProps.has(propName)) continue;

    const group = buildAutoVariantGroup(componentName, propName, options, examples, result);
    if (group) {
      result.push(group);
      coveredProps.add(propName);
    }
  }

  return result;
};

/**
 * Переводит argTypes из Storybook в данные манифеста:
 * описания/дефолты/типы пропсов и опции для групп вариантов.
 */
const mergeStorybookDataIntoProps = (propsPayload, storybookData) => {
  if (!storybookData || Object.keys(storybookData.argTypes).length === 0) {
    return propsPayload;
  }

  if (!propsPayload.props) {
    propsPayload.props = { mode: 'manual', include: [], exclude: [], items: [] };
  }

  const items = [...(propsPayload.props.items ?? [])];
  const itemByName = new Map(items.map((item) => [item.name, item]));

  for (const [propName, entry] of Object.entries(storybookData.argTypes)) {
    const existing = itemByName.get(propName);
    if (existing) {
      if (entry.description) existing.description = entry.description;
      if (entry.defaultValue) existing.defaultValue = entry.defaultValue;
      if ((!existing.type || existing.type === 'unknown') && entry.typeSummary) {
        existing.type = entry.typeSummary;
      }
      continue;
    }

    const nextItem = {
      name: propName,
      type: entry.typeSummary || 'unknown',
      required: false,
      defaultValue: entry.defaultValue || '',
      description: entry.description || '',
      deprecated: false,
    };
    items.push(nextItem);
    itemByName.set(propName, nextItem);
  }

  propsPayload.props.items = items;

  for (const [propName, entry] of Object.entries(storybookData.argTypes)) {
    if (!entry.optionValues || entry.optionValues.length === 0) continue;

    const existing = propsPayload.optionsByProp.get(propName) ?? [];
    const existingValues = new Set(existing.map((option) => String(option.value)));
    const nextOptions = [...existing];

    for (const value of entry.optionValues) {
      const valueText = String(value);
      if (existingValues.has(valueText)) continue;
      existingValues.add(valueText);

      const isNumber = typeof value === 'number';
      nextOptions.push({
        key: valueText,
        value: valueText,
        literal: isNumber ? valueText : JSON.stringify(value),
        title: valueText,
        description: '',
      });
    }

    if (nextOptions.length >= 2) {
      propsPayload.optionsByProp.set(propName, nextOptions);
    }
  }

  return propsPayload;
};

const findDefineCall = (sourceFile) => {
  for (const statement of sourceFile.statements) {
    if (
      ts.isExportAssignment(statement) &&
      ts.isCallExpression(statement.expression) &&
      isIdentifier(statement.expression.expression, 'defineComponentDocs')
    ) {
      return statement.expression;
    }
  }
  return null;
};

const parseDocsFile = (filePath) => {
  const source = fs.readFileSync(filePath, 'utf8');
  const sourceFile = ts.createSourceFile(
    filePath,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const defineCall = findDefineCall(sourceFile);
  if (!defineCall) return null;

  const root = defineCall.arguments[0];
  if (!root || !ts.isObjectLiteralExpression(root)) return null;

  const metaProp = getObjectProperty(root, 'meta');
  if (!metaProp || !ts.isObjectLiteralExpression(metaProp.initializer)) return null;

  const meta = metaProp.initializer;
  const componentName = getString(meta, 'name');
  if (!componentName) return null;

  const examples = getObjectArray(root, 'examples').map((example, index) => ({
    id: getString(example, 'id') ?? `example-${index + 1}`,
    title: getString(example, 'title') ?? 'Example',
    description: getString(example, 'description') ?? '',
    code: getString(example, 'code') ?? '',
    layout: getString(example, 'layout') ?? '',
    themes: getStringArray(example, 'themes'),
    showCode: getBoolean(example, 'showCode') ?? true,
  }));

  const variants = getObjectArray(root, 'variants').map((variantGroup, groupIndex) => ({
    id: getString(variantGroup, 'id') ?? `variant-group-${groupIndex + 1}`,
    title: getString(variantGroup, 'title') ?? 'Variants',
    columns: getNumber(variantGroup, 'columns') ?? 3,
    items: getObjectArray(variantGroup, 'items').map((variantItem, itemIndex) => ({
      id: getString(variantItem, 'id') ?? `variant-item-${groupIndex + 1}-${itemIndex + 1}`,
      title: getString(variantItem, 'title') ?? 'Variant',
      code: getString(variantItem, 'code') ?? '',
      description: getString(variantItem, 'description') ?? '',
    })),
  }));

  const propsNode = getObjectProperty(root, 'props');
  const basePropsPayload =
    propsNode && ts.isObjectLiteralExpression(propsNode.initializer)
      ? buildPropsPayload(propsNode.initializer, filePath, sourceFile, componentName)
      : { props: null, optionsByProp: new Map() };

  const storybookData = extractStorybookComponentData(filePath, componentName);
  const propsPayload = mergeStorybookDataIntoProps(basePropsPayload, storybookData);

  const augmentedVariants = augmentVariants(
    componentName,
    variants,
    examples,
    propsPayload.optionsByProp,
    storybookData.optionProps,
  );

  // Варианты-примеры с открытым оверлеем (`isOpen` + заглушка `onClose`)
  // тоже делаем интерактивными, иначе на странице сразу открывается
  // незакрываемая панель/модалка.
  const interactiveVariants = augmentedVariants.map((group) => ({
    ...group,
    items: makeExamplesInteractive({
      componentName,
      examples: group.items,
      propsItems: propsPayload.props?.items ?? [],
      optionsByProp: propsPayload.optionsByProp,
    }),
  }));

  const generatedInteractive = buildInteractiveExample({
    componentName,
    examples,
    propsItems: propsPayload.props?.items ?? [],
    optionsByProp: propsPayload.optionsByProp,
  });

  let interactiveExamples = makeExamplesInteractive({
    componentName,
    examples,
    propsItems: propsPayload.props?.items ?? [],
    optionsByProp: propsPayload.optionsByProp,
  });

  if (generatedInteractive) {
    interactiveExamples = [generatedInteractive, ...interactiveExamples];
  }

  // Все сторис из legacy-файлов Storybook переносим в примеры документации.
  // Превью таких примеров рендерится из самого модуля сторис (см. StorybookStoryPreview),
  // а код совпадает с тем, что показывает Storybook Docs.
  const storyExampleIds = new Set(interactiveExamples.map((example) => example.id));
  const storyExamples = [];
  for (const story of storybookData.stories) {
    if (!story.code || storyExampleIds.has(story.id)) continue;
    storyExampleIds.add(story.id);
    storyExamples.push({
      id: story.id,
      title: story.title,
      description: story.description || '',
      code: story.code,
      layout: story.layout || '',
      themes: [],
      showCode: true,
      storybook: {
        file: story.storyFile,
        exportName: story.exportName,
      },
    });
  }

  const combinedExamples = [...interactiveExamples, ...storyExamples];

  // В `*.docs.tsx` встречаются ручные примеры с тем же `id: 'interactive'`.
  // Генерируемый пример всегда идёт первым, остальным выдаём уникальный id,
  // иначе React получает одинаковые ключи вкладок и панелей.
  const seenExampleIds = new Set();
  const dedupedExamples = combinedExamples.map((example) => {
    if (!seenExampleIds.has(example.id)) {
      seenExampleIds.add(example.id);
      return example;
    }

    let suffix = 2;
    let nextId = `${example.id}-${suffix}`;
    while (seenExampleIds.has(nextId)) {
      suffix += 1;
      nextId = `${example.id}-${suffix}`;
    }
    seenExampleIds.add(nextId);
    return { ...example, id: nextId };
  });

  const fullDescription = storybookData.description || '';

  // Автогруппы вариантов (`variants-size`, `variants-orientation`, …) дублируют
  // контролы интерактивного примера, где те же пропсы можно переключить.
  const interactiveControlProps = new Set(
    (generatedInteractive?.interactive?.controls ?? []).map((control) => control.prop),
  );
  const visibleVariants = interactiveVariants.filter(
    (group) =>
      ![...interactiveControlProps].some(
        (propName) => group.id === slugify(`variants-${propName}`),
      ),
  );

  return {
    slug: slugify(componentName),
    name: componentName,
    group: getString(meta, 'group') ?? 'General',
    status: getString(meta, 'status') ?? 'stable',
    since: getString(meta, 'since') ?? 'unknown',
    description: getString(meta, 'description') ?? '',
    fullDescription,
    examples: dedupedExamples,
    variants: visibleVariants,
    props: propsPayload.props,
  };
};

/**
 * Ключ кэша учитывает не только сам `*.docs.tsx`, но и источники, из которых
 * берутся пропсы: типы кита и файл компонента (значения по умолчанию).
 * Иначе правка JSDoc/дефолтов не пересобирает манифест.
 */
const getDocsFileCacheKey = (filePath, content) => {
  const sourceFile = ts.createSourceFile(
    filePath,
    content,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const defineCall = findDefineCall(sourceFile);
  const root = defineCall?.arguments[0];
  const metaProp =
    root && ts.isObjectLiteralExpression(root) ? getObjectProperty(root, 'meta') : null;
  const meta =
    metaProp && ts.isObjectLiteralExpression(metaProp.initializer)
      ? metaProp.initializer
      : null;
  const componentName = meta ? getString(meta, 'name') : null;

  const parts = [content];

  for (const file of [
    path.resolve(SOURCE_ROOT, 'types/ui.ts'),
    path.resolve(SOURCE_ROOT, 'types/sizes.ts'),
  ]) {
    if (fs.existsSync(file)) parts.push(fs.readFileSync(file, 'utf8'));
  }

  if (componentName) {
    const componentFilePath = findImportedComponentPath(sourceFile, filePath, componentName);
    if (componentFilePath && fs.existsSync(componentFilePath)) {
      parts.push(fs.readFileSync(componentFilePath, 'utf8'));
    }
  }

  parts.push(...getStorybookCacheKeyParts(filePath));
  parts.push(resolvePropsSourceMode());

  return hashText(parts.join('\n'));
};

const CODE_FORMAT_OPTIONS = {
  parser: 'babel',
  printWidth: 90,
  singleQuote: true,
};

const formattedCodeCache = new Map();

const formatExampleCode = async (code) => {
  if (!code || !code.trim()) return code;
  if (formattedCodeCache.has(code)) return formattedCodeCache.get(code);

  let result = code;
  try {
    const formatted = await prettier.format(code, CODE_FORMAT_OPTIONS);
    result = formatted.replace(/;\s*$/, '').trimEnd();
  } catch {
    result = code;
  }

  formattedCodeCache.set(code, result);
  return result;
};

const formatComponentCode = async (component) => ({
  ...component,
  examples: await Promise.all(
    component.examples.map(async (example) => ({
      ...example,
      code: await formatExampleCode(example.code),
      ...(example.interactive
        ? {
            interactive: {
              ...example.interactive,
              baseCode: await formatExampleCode(example.interactive.baseCode),
            },
          }
        : {}),
    })),
  ),
  variants: await Promise.all(
    component.variants.map(async (group) => ({
      ...group,
      items: await Promise.all(
        group.items.map(async (item) => ({
          ...item,
          code: await formatExampleCode(item.code),
        })),
      ),
    })),
  ),
});

const buildManifest = async () => {
  const packageJson = readJson(path.resolve(PROJECT_ROOT, 'package.json'));
  const docsFiles = walkDocsFiles(docsRoot).sort();

  const rawCache = fs.existsSync(CACHE_FILE) ? readJson(CACHE_FILE) : null;
  const cache =
    rawCache &&
    typeof rawCache === 'object' &&
    rawCache.version === CACHE_VERSION &&
    rawCache.byFile &&
    typeof rawCache.byFile === 'object'
      ? rawCache
      : { version: CACHE_VERSION, byFile: {} };

  const nextCache = { version: CACHE_VERSION, byFile: {} };

  const components = (
    await Promise.all(
      docsFiles.map(async (filePath) => {
        const content = fs.readFileSync(filePath, 'utf8');
        const hash = getDocsFileCacheKey(filePath, content);
        const cached = cache.byFile[filePath];
        if (cached && cached.hash === hash) {
          nextCache.byFile[filePath] = cached;
          return cached.component;
        }
        const parsed = parseDocsFile(filePath);
        if (!parsed) return null;
        const component = await formatComponentCode(parsed);
        nextCache.byFile[filePath] = { hash, component };
        return component;
      }),
    )
  )
    .filter(Boolean)
    .sort((a, b) => compareText(a.group, b.group) || compareText(a.name, b.name));

  const groupsMap = new Map();
  for (const item of components) {
    const current = groupsMap.get(item.group) ?? [];
    current.push(item.slug);
    groupsMap.set(item.group, current);
  }

  // См. build-content-manifest.mjs: `generatedAt` делал артефакт нестабильным.
  return {
    version: packageJson.version,
    groups: Array.from(groupsMap.entries()).map(([title, items]) => ({
      id: slugify(title),
      title,
      items,
    })),
    components,
    cache: nextCache,
  };
};

const escapeForGeneratedJs = (str) =>
  str.replace(/[<>\u2028\u2029\b\f\n\r\t\0]/g, (ch) => {
    switch (ch) {
      case '<':
        return '\\u003C';
      case '>':
        return '\\u003E';
      case '\u2028':
        return '\\u2028';
      case '\u2029':
        return '\\u2029';
      case '\b':
        return '\\b';
      case '\f':
        return '\\f';
      case '\n':
        return '\\n';
      case '\r':
        return '\\r';
      case '\t':
        return '\\t';
      case '\0':
        return '\\0';
      default:
        return ch;
    }
  });

const writeStorybookRegistry = (manifest) => {
  const storyFiles = new Set();
  for (const component of manifest.components) {
    for (const example of component.examples ?? []) {
      if (example.storybook?.file) storyFiles.add(example.storybook.file);
    }
  }

  const registryDir = path.dirname(STORYBOOK_REGISTRY_FILE);
  const entries = [...storyFiles]
    .sort()
    .map((file) => {
      const absoluteTarget = path.resolve(SOURCE_ROOT, file);
      let relative = path.relative(registryDir, absoluteTarget).split(path.sep).join('/');
      if (!relative.startsWith('.')) relative = `./${relative}`;
      const safeFile = escapeForGeneratedJs(JSON.stringify(file));
      const safeRelative = escapeForGeneratedJs(JSON.stringify(relative));
      return `  ${safeFile}: () => import(${safeRelative}),`;
    });

  const content = `// AUTO-GENERATED by docs-app/scripts/build-docs-manifest.mjs — не редактировать вручную.
export const storybookStoryLoaders: Record<string, () => Promise<unknown>> = {
${entries.join('\n')}
};
`;

  fs.mkdirSync(registryDir, { recursive: true });
  const existing = fs.existsSync(STORYBOOK_REGISTRY_FILE)
    ? fs.readFileSync(STORYBOOK_REGISTRY_FILE, 'utf8')
    : '';
  if (existing !== content) {
    fs.writeFileSync(STORYBOOK_REGISTRY_FILE, content, 'utf8');
  }
};

const writeManifestArtifacts = (manifest) => {
  fs.mkdirSync(path.dirname(outputJson), { recursive: true });
  fs.mkdirSync(path.dirname(outputTs), { recursive: true });
  fs.mkdirSync(path.dirname(llmsTxtPath), { recursive: true });
  fs.mkdirSync(path.dirname(CACHE_FILE), { recursive: true });

  const payload = {
    version: manifest.version,
    groups: manifest.groups,
    components: manifest.components,
  };
  fs.writeFileSync(outputJson, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  fs.writeFileSync(
    outputTs,
    `export const docsManifest = ${JSON.stringify(payload, null, 2)} as const;\n`,
    'utf8',
  );

  writeStorybookRegistry(manifest);

  const llmsItems = payload.components.map(
    (item) => `- ${item.name}: ${config.componentBaseRoute}/${item.slug}`,
  );
  fs.writeFileSync(llmsTxtPath, `# PlainerV docs\n${llmsItems.join('\n')}\n`, 'utf8');

  const llmsFullItems = payload.components.map((item) => {
    const examples = item.examples
      .map((example) => `  - ${example.title}: ${example.description}`)
      .join('\n');
    const fullDescription = item.fullDescription ? `\n${item.fullDescription}\n` : '';
    return `## ${item.name}\nStatus: ${item.status}\nSince: ${item.since}\nDescription: ${item.description}${fullDescription}\n${examples}`;
  });
  fs.writeFileSync(
    llmsFullTxtPath,
    `# PlainerV docs full\n\n${llmsFullItems.join('\n\n')}\n`,
    'utf8',
  );
  fs.writeFileSync(CACHE_FILE, `${JSON.stringify(manifest.cache, null, 2)}\n`, 'utf8');
};

const result = await buildManifest();
writeManifestArtifacts(result);
console.log(`[docs-manifest] Generated ${result.components.length} components`);
