import path from 'node:path';
import mdx from '@mdx-js/rollup';
import react from '@vitejs/plugin-react';
import rehypeShiki from '@shikijs/rehype';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeSlug from 'rehype-slug';
import remarkGfm from 'remark-gfm';
import remarkFrontmatter from 'remark-frontmatter';
import { visualizer } from 'rollup-plugin-visualizer';
import { defineConfig, type PluginOption } from 'vite';

// Подпуть сайта задаётся один раз: DOCS_BASE_PATH читают и сборка, и prerender
// (scripts/prerender.mjs), иначе canonical и sitemap разойдутся с адресами ассетов.
const basePath = `${(process.env.DOCS_BASE_PATH ?? '/docs').replace(/\/+$/, '')}/`;

export default defineConfig(({ command, mode }) => {
  // Кит подключаем из исходников и в dev, и в сборке: собранный barrel dist
  // втягивает весь пакет в стартовый чанк, а исходники дают tree-shaking.
  const useSourceAlias = command === 'serve' || command === 'build';

  return {
    base: basePath,
    plugins: [
      mdx({
        // Без этого MDX не читает компоненты из MDXProvider, и legacy-теги
        // архивных руководств (`<ButtonInteractiveExamples />`) роняли страницу.
        providerImportSource: '@mdx-js/react',
        remarkPlugins: [remarkFrontmatter, remarkGfm],
        rehypePlugins: [
          rehypeSlug,
          rehypeAutolinkHeadings,
          [rehypeShiki, { theme: 'github-dark' }],
        ],
      }),
      react(),
      ...(mode === 'analyze'
        ? [
            visualizer({
              filename: path.resolve(__dirname, 'dist/docs-bundle-stats.html'),
              title: 'Docs app bundle analysis',
              gzipSize: true,
              brotliSize: true,
              open: false,
            }),
          ]
        : []),
      // Плагины (@mdx-js/rollup, @vitejs/plugin-react) поднимаются в web/node_modules
      // и типизированы типами rollup/vite оттуда, а конфиг — типами docs-app.
      // Структурно это одни и те же объекты, расходятся только объявления типов.
    ] as unknown as PluginOption[],
    resolve: {
      // Кит подключается из `../src`, поэтому его импорты `react` резолвились
      // из web/node_modules, а код docs-app — из docs-app/node_modules. Две
      // копии React ломали гидратацию («Cannot read properties of null
      // (reading 'useMemo')») и страница оставалась пустой.
      dedupe: [
        'react',
        'react-dom',
        'react/jsx-runtime',
        'react/jsx-dev-runtime',
        'styled-components',
        'react-router-dom',
        'react-live',
        '@mdx-js/react',
      ],
      alias: useSourceAlias
        ? [
            {
              find: /^@velkinvv\/plainerv$/,
              replacement: path.resolve(__dirname, '../src/index.ts'),
            },
            // В пакете ./styles — это извлечённый dist/styles.css (только @font-face).
            // В CI пакет не собирается, поэтому подключаем исходник шрифтов напрямую.
            {
              find: /^@velkinvv\/plainerv\/styles$/,
              replacement: path.resolve(__dirname, '../src/styles/fonts.css'),
            },
            {
              find: /^@\//,
              replacement: `${path.resolve(__dirname, '../src')}/`,
            },
            {
              find: /^@storybook\/test$/,
              replacement: path.resolve(__dirname, 'src/lib/storybookTestShim.ts'),
            },
          ]
        : [],
    },
    server: {
      port: 6500,
      strictPort: true,
    },
    preview: {
      port: 6500,
      strictPort: true,
    },
  };
});
