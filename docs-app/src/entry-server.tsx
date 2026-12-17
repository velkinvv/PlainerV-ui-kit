import { builtinThemeCatalog, ThemeMode, ThemeProvider } from '@velkinvv/plainerv';
import { Writable } from 'node:stream';
import { renderToPipeableStream } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';
import { DocsAppContent } from './App';
import { ThemeRadiusProvider } from './components/ThemeRadiusProvider';
import { DEFAULT_RADIUS_PRESET } from './lib/themeRadius';

export type SsrRenderResult = {
  /** Разметка приложения для конкретного маршрута. */
  html: string;
  /** Готовые `<style>`-теги styled-components этого рендера. */
  styles: string;
  /** Ошибки Suspense-границ: страница отрендерилась, но её часть осталась fallback. */
  errors: string[];
};

/**
 * Рендерит маршрут документации в строку для статической генерации.
 *
 * Потоковый рендер с `onAllReady` нужен из-за руководств: MDX грузится через
 * `React.lazy`, и `renderToString` отдавал вместо текста Suspense-fallback.
 * `onAllReady` срабатывает, когда разрешились все границы Suspense.
 *
 * Ошибка внутри границы не прерывает генерацию: страница собирается с
 * fallback-ом, а сообщение возвращается в `errors`, чтобы пререндер отчитался.
 */
export const renderRoute = async (url: string): Promise<SsrRenderResult> => {
  const sheet = new ServerStyleSheet();
  const errors: string[] = [];

  // Приложение живёт под префиксом `/docs/`. В браузере его отсекает
  // `BrowserRouter basename`, а в SSR его нужно повторить руками — иначе
  // `<Link>` в пререндеренном HTML теряет префикс (`/en/...` вместо `/docs/en/...`).
  const basename = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const location = url.startsWith(basename) ? url : `${basename}${url}`;

  try {
    const html = await new Promise<string>((resolve, reject) => {
      const chunks: Buffer[] = [];
      const writable = new Writable({
        write(chunk: Buffer, _encoding, callback) {
          chunks.push(Buffer.from(chunk));
          callback();
        },
      });

      writable.on('finish', () => resolve(Buffer.concat(chunks).toString('utf8')));
      writable.on('error', reject);

      let stream: ReturnType<typeof renderToPipeableStream> | null = null;

      stream = renderToPipeableStream(
        sheet.collectStyles(
          <StyleSheetManager sheet={sheet.instance}>
            <ThemeProvider themes={builtinThemeCatalog} initialThemeMode={ThemeMode.light}>
              <ThemeRadiusProvider radius={DEFAULT_RADIUS_PRESET}>
                <StaticRouter location={location} basename={basename}>
                  <DocsAppContent
                    radius={DEFAULT_RADIUS_PRESET}
                    onRadiusChange={() => undefined}
                  />
                </StaticRouter>
              </ThemeRadiusProvider>
            </ThemeProvider>
          </StyleSheetManager>,
        ),
        {
          onAllReady() {
            stream?.pipe(writable);
          },
          onError(error) {
            errors.push(error instanceof Error ? error.message : String(error));
          },
        },
      );
    });

    return { html, styles: sheet.getStyleTags(), errors };
  } finally {
    sheet.seal();
  }
};
