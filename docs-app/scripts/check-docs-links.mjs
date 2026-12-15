import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(scriptDir, '..');
const distDir = path.join(appRoot, 'dist');
const basePrefix = '/docs/';
const maxReported = 200;

// Архивные версии заморожены: их контент приходит из git-веток и не правится
// в этом репозитории. Проверяем по умолчанию только актуальную версию,
// иначе CI будет вечно красным из-за исторических ссылок старых релизов.
const checkAllVersions = process.argv.includes('--all-versions');

const failures = [];

const collectFiles = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectFiles(fullPath)));
    } else {
      files.push(fullPath);
    }
  }

  return files;
};

const fail = (message) => {
  failures.push(message);
};

const decodeSafely = (value) => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

// Ссылки, которые не ведут на страницу или файл документации.
const ignoredHrefPattern =
  /^(?:[a-z][a-z0-9+.-]*:|#|$)/i; /* mailto:, tel:, data:, javascript:, внешние схемы, пустые, якоря */

const isExternalOrSpecial = (href) => {
  if (href.startsWith('//')) return true;
  if (ignoredHrefPattern.test(href)) return true;
  return false;
};

// Только навигационные ссылки. `canonical`, `alternate`, `og:*` и `preload`
// живут на тех же страницах, но проверяются отдельно в check-docs-prefix.
const pageHrefPattern = /<a\b[^>]*\shref="([^"]+)"/g;

const main = async () => {
  const files = await collectFiles(distDir);
  const relative = (file) => path.relative(distDir, file).split(path.sep).join('/');
  const fileNames = new Set(files.map(relative));

  const versioning = JSON.parse(
    (await readFile(path.join(appRoot, 'docs-versioning.config.json'), 'utf8')).replace(
      /^\uFEFF/,
      '',
    ),
  );
  const platform = versioning.platforms[0];
  const currentVersion = platform?.defaultVersionId ?? platform?.versions?.[0]?.id ?? 'latest';
  const currentVersionSegment = `${platform?.id}/${currentVersion}/`;

  const allHtmlFiles = files.filter((file) => file.endsWith('.html'));
  const htmlFiles = checkAllVersions
    ? allHtmlFiles
    : allHtmlFiles.filter((file) => {
        const pageName = relative(file);
        return (
          pageName === 'index.html' ||
          pageName === '404.html' ||
          pageName.includes(currentVersionSegment)
        );
      });

  if (allHtmlFiles.length === 0) {
    console.error('[ERROR] В dist нет HTML-файлов: сначала соберите документацию.');
    process.exitCode = 1;
    return;
  }

  // Кэш проверенных якорей: файл + фрагмент.
  const anchorCache = new Map();
  const checkedLinks = new Set();

  const hasAnchor = async (pageName, fragment) => {
    const key = `${pageName}#${fragment}`;
    if (anchorCache.has(key)) return anchorCache.get(key);

    const html = await readFile(path.join(distDir, pageName), 'utf8');
    const escaped = fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const found =
      new RegExp(`id="${escaped}"`).test(html) || new RegExp(`name="${escaped}"`).test(html);

    anchorCache.set(key, found);
    return found;
  };

  const resolveTarget = (targetPath) => {
    const clean = decodeSafely(targetPath.split('?')[0]);
    const withoutPrefix = clean.slice(basePrefix.length);
    const candidates = [];

    // Ссылка вида /docs/ru/web/v_0.3.4 заканчивается на ".4" — это версия, а не файл.
    // Поэтому расширение распознаём только по известному списку, а не по любому «.xxx».
    const assetExtensionPattern =
      /\.(?:html?|mjs|cjs|js|css|json|xml|txt|map|png|jpe?g|svg|webp|avif|gif|ico|woff2?|ttf|otf|pdf)$/i;

    if (clean.endsWith('/')) {
      candidates.push(`${withoutPrefix}index.html`);
    } else if (assetExtensionPattern.test(clean)) {
      candidates.push(withoutPrefix);
    } else {
      candidates.push(`${withoutPrefix}/index.html`, `${withoutPrefix}.html`);
    }

    return candidates.find((candidate) => fileNames.has(candidate)) ?? null;
  };

  for (const htmlFile of htmlFiles) {
    const pageName = relative(htmlFile);
    const html = await readFile(htmlFile, 'utf8');
    const pageUrl = new URL(
      `${basePrefix}${pageName.replace(/index\.html$/, '')}`,
      'https://docs.invalid',
    );
    const baseUrl = new URL('.', pageUrl);

    for (const match of html.matchAll(pageHrefPattern)) {
      const rawHref = match[1];
      const href = rawHref.trim();

      if (isExternalOrSpecial(href) || href.includes('${')) continue;
      if (!href.startsWith('/') && !href.startsWith('./') && !href.startsWith('../')) continue;

      const linkKey = `${pageName} -> ${href}`;
      if (checkedLinks.has(linkKey)) continue;
      checkedLinks.add(linkKey);

      const resolved = new URL(href, baseUrl);
      const targetPath = decodeSafely(resolved.pathname);

      if (!targetPath.startsWith(basePrefix)) {
        fail(`${pageName}: ссылка уходит за префикс ${basePrefix} — ${href}`);
        continue;
      }

      const targetFile = resolveTarget(targetPath);

      if (!targetFile) {
        fail(`${pageName}: битая ссылка — ${href}`);
        continue;
      }

      const fragment = resolved.hash.replace(/^#/, '');

      if (fragment && targetFile.endsWith('.html')) {
        const fragmentDecoded = decodeSafely(fragment);

        if (!(await hasAnchor(targetFile, fragmentDecoded))) {
          fail(
            `${pageName}: нет якоря #${fragmentDecoded} на странице ${targetFile} (ссылка ${href})`,
          );
        }
      }
    }
  }

  if (failures.length > 0) {
    const shown = failures.slice(0, maxReported);
    console.error(`[ERROR] Проверка ссылок не пройдена: ${failures.length} проблем(ы).`);
    for (const failure of shown) {
      console.error(`  - ${failure}`);
    }
    if (failures.length > shown.length) {
      console.error(`  … ещё ${failures.length - shown.length}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `[OK] Ссылки в порядке (${checkAllVersions ? 'все версии' : `актуальная версия ${currentVersion}`}): ${htmlFiles.length} страниц, ${checkedLinks.size} уникальных внутренних ссылок, все цели и якоря найдены.`,
  );
};

main().catch((error) => {
  console.error('[ERROR] Проверка ссылок упала:', error);
  process.exitCode = 1;
});
