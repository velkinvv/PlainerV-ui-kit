#!/usr/bin/env node
/**
 * Проверка переключения между версиями документации по собранному `dist`.
 *
 * Проверяется:
 *  - для каждой пары «версия × локаль» собран корень версии, а для каждого
 *    компонента — его страница;
 *  - переключатель версий предлагает все объявленные версии и отмечает
 *    текущую;
 *  - живая версия отдаёт живой рендер (предпросмотр, раздел Playground) и
 *    индексируется поиском, архивная — превью вместо рендера, `noindex`,
 *    canonical на актуальную версию и исключение из индекса поиска;
 *  - переключение не ведёт в пустоту: страница руководства в версии, где
 *    такого руководства нет, открывается корнем версии, а не 404.
 *
 * Запуск: node ./scripts/check-version-switching.mjs
 *
 * С `--url <base>` включается HTTP-режим: страницы запрашиваются у запущенного
 * сервера, проверяются код ответа и полный список версий в переключателе.
 * Гидратация в этом режиме не проверяется — она покрыта статическим анализом
 * собранного HTML (маркеры prerender) и ручным прогоном в браузере.
 */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(scriptDir, '..');
const distDir = path.join(appRoot, 'dist');

const failures = [];

const parseCliArguments = (argv) => {
  const options = { baseUrl: '' };

  for (let index = 0; index < argv.length; index += 1) {
    if (argv[index] === '--url' && argv[index + 1]) {
      options.baseUrl = argv[index + 1].replace(/\/+$/, '');
      index += 1;
    }
  }

  return options;
};

const check = (condition, message) => {
  if (!condition) {
    failures.push(message);
  }
};

const readJson = async (filePath) =>
  JSON.parse((await readFile(filePath, 'utf8')).replace(/^\uFEFF/, ''));

/** Собранные маршруты: `dist/<route>/index.html` → `/<route>`. */
const collectBuiltRoutes = async (root, prefix = '') => {
  const entries = await readdir(root, { withFileTypes: true });
  const routes = [];

  for (const entry of entries) {
    const fullPath = path.join(root, entry.name);

    if (entry.isDirectory()) {
      routes.push(...(await collectBuiltRoutes(fullPath, `${prefix}/${entry.name}`)));
      continue;
    }

    if (entry.isFile() && entry.name === 'index.html') {
      routes.push(prefix || '/');
    }
  }

  return routes;
};

const readPage = async (routePath) => {
  try {
    return await readFile(path.join(distDir, routePath.replace(/^\//, ''), 'index.html'), 'utf8');
  } catch {
    return null;
  }
};

/** Опции `<select>` по `aria-label`: значение и признак выбранного пункта. */
const findSelect = (html, ariaLabel) => {
  const blocks = html.match(/<select[\s\S]*?<\/select>/g) ?? [];

  for (const block of blocks) {
    const openTag = block.slice(0, block.indexOf('>') + 1);
    if (!openTag.includes(`aria-label="${ariaLabel}"`)) continue;

    return [...block.matchAll(/<option value="([^"]*)"([^>]*)>/g)].map((match) => ({
      value: match[1],
      selected: match[2].includes('selected'),
    }));
  }

  return null;
};

const checkSwitcher = (html, { routePath, currentVersionId, versionIds }) => {
  const options = findSelect(html, 'Версия документации');

  check(options !== null, `${routePath}: нет переключателя версий`);
  if (!options) return;

  const offered = options.map((option) => option.value);
  const missing = versionIds.filter((versionId) => !offered.includes(versionId));

  check(
    missing.length === 0,
    `${routePath}: переключатель не предлагает версии: ${missing.join(', ')}`,
  );

  const selected = options.find((option) => option.selected)?.value;
  check(
    selected === currentVersionId,
    `${routePath}: в переключателе отмечена версия ${selected ?? 'нет'}, ожидалась ${currentVersionId}`,
  );
};

const checkVersionPage = (
  html,
  {
    routePath,
    localeId,
    isLive,
    liveVersionId,
    liveVersionLabel,
    platformId,
    routeSuffix,
    hasExamples,
  },
) => {
  const hasLiveTag = html.includes('data-version-status="live"');
  const hasArchiveTag = html.includes('data-version-status="archived"');

  if (isLive) {
    check(hasLiveTag, `${routePath}: нет отметки «актуальная»`);
    check(!hasArchiveTag, `${routePath}: актуальная версия помечена как архивная`);

    // Живой рендер и Playground есть только на страницах компонентов:
    // корень версии — список компонентов без примеров.
    if (hasExamples) {
      check(
        html.includes('data-preview-canvas'),
        `${routePath}: нет живого предпросмотра примеров`,
      );
      check(html.includes('<h2>Playground</h2>'), `${routePath}: нет раздела Playground`);
    }

    check(
      html.includes('<meta name="robots" content="index, follow" />'),
      `${routePath}: актуальная версия должна индексироваться`,
    );
    check(
      html.includes(`data-pagefind-filter="locale:${localeId}"`),
      `${routePath}: нет фильтра поиска по локали`,
    );
    check(
      !html.includes('data-pagefind-ignore="all"'),
      `${routePath}: актуальная версия исключена из индекса поиска`,
    );
    return;
  }

  check(hasArchiveTag, `${routePath}: нет отметки «архивная»`);
  check(!hasLiveTag, `${routePath}: архивная версия помечена как актуальная`);

  if (hasExamples) {
    check(
      html.includes('data-example-archived'),
      `${routePath}: архивная версия отдаёт живой рендер примеров`,
    );
    check(
      !html.includes('<h2>Playground</h2>'),
      `${routePath}: в архивной версии доступен Playground`,
    );
  }

  check(
    html.includes('<meta name="robots" content="noindex, follow" />'),
    `${routePath}: архивная версия должна быть noindex`,
  );
  check(
    html.includes('data-pagefind-ignore="all"'),
    `${routePath}: архивная версия не исключена из индекса поиска`,
  );

  // Canonical ведёт на ту же страницу актуальной версии: сравниваем путь,
  // чтобы не зависеть от `DOCS_SITE_URL` и базового префикса сборки.
  const canonical = html.match(/<link rel="canonical" href="([^"]*)" \/>/)?.[1] ?? '';
  const expectedCanonicalPath = `/${localeId}/${platformId}/${liveVersionId}${routeSuffix}/`;

  check(
    canonical.endsWith(expectedCanonicalPath),
    `${routePath}: canonical «${canonical}» должен вести на …${expectedCanonicalPath}`,
  );

  // В компактном переключателе шапки переход к актуальной версии — кнопка,
  // а не отдельный select с единственной опцией. Между текстом и подстановкой
  // версии React-рендер оставляет комментарий `<!-- -->`, поэтому используем
  // выражение, а не точную подстроку.
  const liveButtonPattern = new RegExp(
    `>Перейти к (?:<!-- -->)?${liveVersionLabel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}<`,
  );
  check(
    liveButtonPattern.test(html),
    `${routePath}: нет перехода к актуальной версии (кнопка «Перейти к ${liveVersionLabel}» для ${liveVersionId})`,
  );
};

const main = async () => {
  const options = parseCliArguments(process.argv.slice(2));
  const versioning = await readJson(path.join(appRoot, 'docs-versioning.config.json'));
  const docsManifest = await readJson(path.join(appRoot, 'src/generated/docs-manifest.json'));
  const contentManifest = await readJson(path.join(appRoot, 'src/generated/content-manifest.json'));

  const platform = versioning.platforms.find((item) => item.id === 'web');

  if (!platform) {
    console.error('[version-switch] в docs-versioning.config.json нет платформы web');
    process.exit(1);
  }

  const versionIds = platform.versions.map((item) => item.id);
  const liveVersionId =
    platform.versions.find((item) => item.live)?.id ?? platform.defaultVersionId;
  const liveVersionLabel =
    platform.versions.find((item) => item.id === liveVersionId)?.label ?? liveVersionId;
  const builtRoutes = new Set(await collectBuiltRoutes(distDir));

  let checkedPages = 0;

  for (const locale of versioning.locales) {
    const guideSlugsByVersion = new Map();

    for (const guide of contentManifest.guides) {
      if (guide.locale !== locale.id || guide.platform !== platform.id) continue;

      const slugs = guideSlugsByVersion.get(guide.version) ?? [];
      slugs.push(guide.slug);
      guideSlugsByVersion.set(guide.version, slugs);
    }

    const allGuideSlugs = new Set();
    for (const slugs of guideSlugsByVersion.values()) {
      for (const slug of slugs) allGuideSlugs.add(slug);
    }

    for (const versionId of versionIds) {
      const isLive = versionId === liveVersionId;
      const basePath = `/${locale.id}/${platform.id}/${versionId}`;

      check(builtRoutes.has(basePath), `${basePath}: страница версии не собрана`);

      const rootPage = await readPage(basePath);
      if (rootPage) {
        checkedPages += 1;
        checkSwitcher(rootPage, { routePath: basePath, currentVersionId: versionId, versionIds });
        checkVersionPage(rootPage, {
          routePath: basePath,
          localeId: locale.id,
          isLive,
          liveVersionId,
          liveVersionLabel,
          platformId: platform.id,
          routeSuffix: '',
          hasExamples: false,
        });
      }

      for (const component of docsManifest.components) {
        const componentPath = `${basePath}/components/${component.slug}`;

        check(builtRoutes.has(componentPath), `${componentPath}: страница компонента не собрана`);

        const html = await readPage(componentPath);
        if (!html) continue;

        checkedPages += 1;
        checkSwitcher(html, {
          routePath: componentPath,
          currentVersionId: versionId,
          versionIds,
        });
        checkVersionPage(html, {
          routePath: componentPath,
          localeId: locale.id,
          isLive,
          liveVersionId,
          liveVersionLabel,
          platformId: platform.id,
          routeSuffix: `/components/${component.slug}`,
          hasExamples: true,
        });
      }

      // Руководства версии: страница собирается, а переключатель на ней
      // предлагает все версии.
      const guideSlugs = guideSlugsByVersion.get(versionId) ?? [];

      for (const slug of guideSlugs) {
        const guidePath = `${basePath}/guides/${slug}`;
        check(builtRoutes.has(guidePath), `${guidePath}: страница руководства не собрана`);
      }

      if (guideSlugs.length > 0) {
        const samplePath = `${basePath}/guides/${guideSlugs[0]}`;
        const samplePage = await readPage(samplePath);

        if (samplePage) {
          checkedPages += 1;
          checkSwitcher(samplePage, {
            routePath: samplePath,
            currentVersionId: versionId,
            versionIds,
          });
        }
      }

      // Переключение с руководства на эту версию: либо такое же руководство
      // есть, либо открывается корень версии — пустых страниц быть не должно.
      for (const slug of allGuideSlugs) {
        const hasGuide = (guideSlugsByVersion.get(versionId) ?? []).includes(slug);
        const target = hasGuide ? `${basePath}/guides/${slug}` : basePath;

        check(
          builtRoutes.has(target),
          `${target}: переключение на ${versionId} с руководства «${slug}» ведёт в пустоту`,
        );
      }
    }
  }

  if (options.baseUrl) {
    const matrixSlugs = ['button', 'input', 'datagrid'];
    let requestedPages = 0;

    for (const locale of versioning.locales) {
      for (const versionId of versionIds) {
        for (const slug of matrixSlugs) {
          const routePath = `/${locale.id}/${platform.id}/${versionId}/components/${slug}`;
          const url = `${options.baseUrl}${routePath}/`;

          let response;

          try {
            response = await fetch(url, { redirect: 'follow' });
          } catch (error) {
            failures.push(`${routePath}: запрос не удался (${error.message})`);
            continue;
          }

          requestedPages += 1;

          if (!response.ok) {
            failures.push(`${routePath}: сервер ответил ${response.status}`);
            continue;
          }

          const html = await response.text();
          const options_ = findSelect(html, 'Версия документации');

          if (!options_) {
            failures.push(`${routePath}: в ответе сервера нет переключателя версий`);
            continue;
          }

          const offered = options_.map((option) => option.value);
          const missing = versionIds.filter((versionId) => !offered.includes(versionId));

          if (missing.length > 0) {
            failures.push(
              `${routePath}: сервер отдал неполный переключатель версий: ${missing.join(', ')}`,
            );
          }
        }
      }
    }

    console.log(`[version-switch] HTTP-матрица: ${requestedPages} страниц проверено.`);
  }

  if (failures.length > 0) {
    console.error(`[ERROR] Проверка переключения версий не пройдена (${failures.length}):`);
    for (const failure of failures) {
      console.error(`  - ${failure}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log(
    `[OK] Переключение версий проверено: ${checkedPages} страниц, ${versionIds.length} версий, ` +
      `${versioning.locales.length} локали; переключатель предлагает все версии, архивные страницы ` +
      `ведут на актуальную, пустых страниц нет.`,
  );
};

main().catch((error) => {
  console.error(`[ERROR] Проверка переключения версий упала: ${error.stack ?? error.message}`);
  process.exitCode = 1;
});
