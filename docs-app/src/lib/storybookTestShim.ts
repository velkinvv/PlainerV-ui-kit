/**
 * Заглушка `@storybook/test` для docs-app: в сторис используется `fn()`
 * как обработчик события; для превью достаточно вызываемой функции.
 */
export const fn = (impl?: (...args: unknown[]) => unknown) => (...args: unknown[]) => {
  impl?.(...args);
};
