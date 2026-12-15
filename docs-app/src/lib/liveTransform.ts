import { transform } from 'sucrase';

/**
 * Транспиляция примеров для `react-live`.
 *
 * `react-live` компилирует JSX через `sucrase` в классическом режиме
 * (`React.createElement`), из-за чего React 19 пишет в консоль
 * «Your app is using an outdated JSX transform». Здесь тот же `sucrase`
 * вызывается с `jsxRuntime: 'automatic'`: он генерирует вызовы
 * `jsx`/`jsxs`/`Fragment` из `react/jsx-runtime`.
 *
 * `react-live` исполняет результат через `new Function(...scopeKeys, code)`
 * и оборачивает его в `return (...)`, поэтому в коде не должно быть
 * объявлений: `import` из `react/jsx-runtime` заменяется на обращение
 * к объекту из scope песочницы. Трансформ `imports` не используется —
 * `react-live` сам прогоняет код через `sucrase` с `imports`, и повторный
 * проход ломал обёртку.
 */
export const JSX_RUNTIME_SCOPE_KEY = '__jsxRuntime';

const JSX_RUNTIME_IMPORT = /import\s*\{([^}]*)\}\s*from\s*["']react\/jsx-runtime["'];?/g;

const replaceImport = (code: string): string => {
  const aliases = new Map<string, string>();

  const withoutImport = code.replace(
    JSX_RUNTIME_IMPORT,
    (_match: string, specifiers: string): string => {
      specifiers
        .split(',')
        .map((specifier) => specifier.trim())
        .filter(Boolean)
        .forEach((specifier) => {
          const [imported, local] = specifier.split(/\s+as\s+/);
          aliases.set(
            local ? local.trim() : imported.trim(),
            `${JSX_RUNTIME_SCOPE_KEY}.${imported.trim()}`,
          );
        });

      return '';
    },
  );

  if (aliases.size === 0) {
    return withoutImport;
  }

  const pattern = new RegExp(`\\b(${[...aliases.keys()].join('|')})\\b`, 'g');

  return withoutImport.replace(pattern, (name) => aliases.get(name) ?? name);
};

export const transformForLive = (code: string): string => {
  const { code: transformed } = transform(code, {
    transforms: ['jsx'],
    jsxRuntime: 'automatic',
    production: true,
  });

  return replaceImport(transformed);
};
