export const REVISION = '4d5593ed7f5d978ab643800443aad3d8c131d289';
export const VERSION = '0.15.49';
export const REPO_ROOT = `https://github.com/cursor/plugins/blob/${REVISION}/pstack`;

const rawFiles = import.meta.glob('../sources/pstack/**/*.{md,tsv,sh,yaml}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const fileMap = {};
for (const [key, content] of Object.entries(rawFiles)) {
  const rel = key.replace(/^\.\.\/sources\/pstack\//, '');
  fileMap[rel] = content;
}

export function getSourceFile(relPath) {
  const raw = fileMap[relPath];
  if (!raw) {
    return {
      path: relPath,
      url: `${REPO_ROOT}/${relPath}`,
      lines: [`// 未在本地快照中找到 ${relPath}`],
      raw: '',
      missing: true,
    };
  }
  const normalized = raw.replace(/\r\n/g, '\n');
  return {
    path: relPath,
    url: `${REPO_ROOT}/${relPath}`,
    lines: normalized.split('\n'),
    raw: normalized,
    missing: false,
  };
}

export function listSourcePaths() {
  return Object.keys(fileMap).sort();
}
