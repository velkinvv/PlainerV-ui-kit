/** Заглушка реестра историй для SSR-сборки: превью Storybook рендерится только на клиенте. */
export const storybookStoryLoaders: Record<string, () => Promise<unknown>> = {};
