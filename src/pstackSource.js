export const REVISION = 'aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb';
export const VERSION = '0.15.51';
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
