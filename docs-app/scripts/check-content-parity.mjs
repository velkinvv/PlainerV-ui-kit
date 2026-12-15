import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DOCS_APP_ROOT = path.resolve(SCRIPT_DIR, '..');
const PROJECT_ROOT = path.resolve(DOCS_APP_ROOT, '..');

const NEW_DOCS_ROOT = path.resolve(DOCS_APP_ROOT, 'content/docs');
const LEGACY_DOCS_ROOT = path.resolve(PROJECT_ROOT, '../documentation/content/docs');
const VERSIONING_CONFIG_PATH = path.resolve(DOCS_APP_ROOT, 'docs-versioning.config.json');

const IGNORED_SEGMENTS = new Set(['mobile']);
const ALLOWED_EXTENSIONS = new Set(['.mdx', '.json']);

const normalizePath = (value) => value.split(path.sep).join('/');

const shouldIgnorePath = (relativePath) => {
  const segments = normalizePath(relativePath).split('/').filter(Boolean);
  return segments.some((segment) => IGNORED_SEGMENTS.has(segment));
};

const walk = (root, current = '.') => {
  const full = path.resolve(root, current);
  const entries = fs.readdirSync(full, { withFileTypes: true });

  return entries.flatMap((entry) => {
    const relativePath = path.join(current, entry.name);

    if (shouldIgnorePath(relativePath)) {
      return [];
    }

    if (entry.isDirectory()) {
      return walk(root, relativePath);
    }

    if (!entry.isFile()) {
      return [];
    }

    const ext = path.extname(entry.name).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return [];
    }

    return [normalizePath(relativePath)];
  });
};

const ensureDir = (dirPath, label) => {
  if (!fs.existsSync(dirPath)) {
    throw new Error(`[content-parity] ${label} not found: ${dirPath}`);
  }
};

const diffSets = (left, right) => left.filter((item) => !right.includes(item));

/**
 * Актуальная (live) версия синхронизируется из git-репозитория пакета, а не
 * переносится из legacy-документации. Её каталог по определению отсутствует
 * в legacy, поэтому паритет для неё не проверяется.
 */
const readGeneratedVersionPrefixes = () => {
  const configuration = JSON.parse(fs.readFileSync(VERSIONING_CONFIG_PATH, 'utf8'));

  return configuration.platforms.flatMap((platform) => {
    const liveVersionIds = platform.versions
      .filter((version) => version.live === true)
      .map((version) => version.id);

    return configuration.locales.flatMap((locale) =>
      liveVersionIds.map((versionId) => `${locale.id}/${platform.id}/${versionId}/`),
    );
  });
};

/**
 * Префиксы версий, которых нет в legacy: их контент получен из git-веток
 * (архивная версия появилась позже, чем legacy-снимок документации), и
 * паритет с legacy для них неприменим.
 */
const readVersionsMissingInLegacy = () => {
  const configuration = JSON.parse(fs.readFileSync(VERSIONING_CONFIG_PATH, 'utf8'));
  const prefixes = [];

  for (const platform of configuration.platforms) {
    for (const locale of configuration.locales) {
      const platformDirectory = path.join(
        LEGACY_DOCS_ROOT,
        locale.id,
        platform.id,
      );

      const legacyVersions = fs.existsSync(platformDirectory)
        ? fs
            .readdirSync(platformDirectory, { withFileTypes: true })
            .filter((entry) => entry.isDirectory())
            .map((entry) => entry.name)
        : [];

      for (const version of platform.versions) {
        if (legacyVersions.includes(version.id)) continue;

        prefixes.push(`${locale.id}/${platform.id}/${version.id}/`);
      }
    }
  }

  return prefixes;
};

const isGeneratedPath = (relativePath, generatedPrefixes) =>
  generatedPrefixes.some((prefix) => relativePath.startsWith(prefix));

const main = () => {
  ensureDir(NEW_DOCS_ROOT, 'docs-app content root');

  // Legacy-проект не входит в репозиторий кита: в CI этой папки нет, и
  // паритет там нечего проверять. Локально проверка сохраняется.
  if (!fs.existsSync(LEGACY_DOCS_ROOT)) {
    console.log(
      `[content-parity] legacy-проект недоступен (${normalizePath(
        path.relative(PROJECT_ROOT, LEGACY_DOCS_ROOT),
      )}) — проверка паритета пропущена`,
    );
    return;
  }

  ensureDir(LEGACY_DOCS_ROOT, 'legacy documentation root');

  const generatedPrefixes = readGeneratedVersionPrefixes();
  const missingInLegacyPrefixes = readVersionsMissingInLegacy();

  const newFiles = walk(NEW_DOCS_ROOT).sort();
  const legacyFiles = walk(LEGACY_DOCS_ROOT).sort();

  const missingInNew = diffSets(legacyFiles, newFiles);
  const extraInNew = diffSets(newFiles, legacyFiles);
  const generated = extraInNew.filter((item) => isGeneratedPath(item, generatedPrefixes));
  const missingInLegacy = extraInNew.filter((item) =>
    isGeneratedPath(item, missingInLegacyPrefixes),
  );
  const unexpectedInNew = extraInNew.filter(
    (item) =>
      !isGeneratedPath(item, generatedPrefixes) && !isGeneratedPath(item, missingInLegacyPrefixes),
  );

  console.log(`[content-parity] legacy files: ${legacyFiles.length}`);
  console.log(`[content-parity] docs-app files: ${newFiles.length}`);
  if (generated.length > 0) {
    console.log(
      `[content-parity] сгенерировано для live-версии (вне legacy): ${generated.length} файлов`,
    );
  }
  if (missingInLegacy.length > 0) {
    console.log(
      `[content-parity] версии, которых нет в legacy (контент из git-веток): ${missingInLegacy.length} файлов`,
    );
  }

  if (missingInNew.length === 0 && unexpectedInNew.length === 0) {
    console.log('[content-parity] parity check passed');
    return;
  }

  if (missingInNew.length > 0) {
    console.error('[content-parity] missing in docs-app:');
    missingInNew.forEach((item) => console.error(`  - ${item}`));
  }

  if (unexpectedInNew.length > 0) {
    console.error('[content-parity] extra in docs-app:');
    unexpectedInNew.forEach((item) => console.error(`  - ${item}`));
  }

  process.exit(1);
};

main();
