import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const DOCS_APP_ROOT = path.resolve(SCRIPT_DIR, '..');
const PROJECT_ROOT = path.resolve(DOCS_APP_ROOT, '..');
const MANIFEST_SCRIPT = path.resolve(SCRIPT_DIR, 'build-docs-manifest.mjs');
const CONTENT_MANIFEST_SCRIPT = path.resolve(SCRIPT_DIR, 'build-content-manifest.mjs');

const trackedArtifacts = [
  'docs-app/src/generated/docs-manifest.json',
  'docs-app/src/generated/docs-manifest.ts',
  'docs-app/src/generated/storybook-registry.ts',
  'docs-app/src/generated/content-manifest.json',
  'docs-app/src/generated/content-manifest.ts',
  'docs-app/public/llms.txt',
  'docs-app/public/llms-full.txt',
];

execFileSync(process.execPath, [MANIFEST_SCRIPT], {
  cwd: DOCS_APP_ROOT,
  stdio: 'inherit',
});

execFileSync(process.execPath, [CONTENT_MANIFEST_SCRIPT], {
  cwd: DOCS_APP_ROOT,
  stdio: 'inherit',
});

try {
  execFileSync('git', ['diff', '--exit-code', '--', ...trackedArtifacts], {
    cwd: PROJECT_ROOT,
    stdio: 'ignore',
  });
  console.log('[docs-manifest] artifacts are fresh');
} catch {
  console.error(
    '[docs-manifest] artifacts are stale: перегенерированные файлы отличаются от закоммиченных. Run: npm run content:manifest и закоммитьте изменения',
  );
  try {
    const stat = execFileSync('git', ['diff', '--stat', '--', ...trackedArtifacts], {
      cwd: PROJECT_ROOT,
      encoding: 'utf8',
    });
    if (stat.trim()) {
      console.error(stat.trimEnd());
    }
    const details = execFileSync('git', ['diff', '--unified=1', '--', ...trackedArtifacts], {
      cwd: PROJECT_ROOT,
      encoding: 'utf8',
    });
    if (details.trim()) {
      console.error(details.split('\n').slice(0, 120).join('\n'));
    }
  } catch {
    // Дифф — только для диагностики, на код выхода не влияет.
  }
  process.exit(1);
}

// Свежесть по git diff не ловит случай «описание есть, но в манифест не попало»:
// файл мог не распарситься, и тогда диффа просто нет. Сверяем напрямую.
const collectDocsFiles = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectDocsFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith('.docs.tsx')) {
      files.push(fullPath);
    }
  }

  return files;
};

const normalizeName = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, '');

const checkCoverage = async () => {
  const componentsRoot = path.resolve(PROJECT_ROOT, 'src/components/ui');
  const manifestPath = path.resolve(DOCS_APP_ROOT, 'src/generated/docs-manifest.json');

  const docsFiles = await collectDocsFiles(componentsRoot);
  const manifest = JSON.parse((await readFile(manifestPath, 'utf8')).replace(/^\uFEFF/, ''));
  const manifestNames = new Set(manifest.components.map((component) => component.name));

  const missingInManifest = docsFiles
    .map((file) => path.basename(file, '.docs.tsx'))
    .filter((name) => !manifestNames.has(name));

  const normalizedManifest = new Map(
    [...manifestNames].map((name) => [normalizeName(name), name]),
  );
  const missingSource = [...manifestNames].filter((name) => {
    const hasFile = docsFiles.some(
      (file) => normalizeName(path.basename(file, '.docs.tsx')) === normalizeName(name),
    );

    return !hasFile && normalizedManifest.has(normalizeName(name));
  });

  if (missingInManifest.length > 0 || missingSource.length > 0) {
    console.error('[docs-manifest] описание и манифест расходятся:');
    for (const name of missingInManifest) {
      console.error(`  - ${name}.docs.tsx есть, но компонента нет в манифесте`);
    }
    for (const name of missingSource) {
      console.error(`  - «${name}» есть в манифесте, но файла *.docs.tsx не найдено`);
    }
    process.exit(1);
  }

  console.log(
    `[docs-manifest] покрытие совпадает: ${docsFiles.length} описаний и ${manifest.components.length} компонентов`,
  );
};

await checkCoverage();
