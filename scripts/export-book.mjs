import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import path from 'node:path';

let html = await readFile('dist/index.html', 'utf8');
const scriptMatch = html.match(/<script[^>]+src="([^"]+)"[^>]*><\/script>/);
const styleMatch = html.match(/<link[^>]+href="([^"]+\.css)"[^>]*>/);
if (!scriptMatch || !styleMatch) {
  throw new Error('Could not locate built JS/CSS assets in dist/index.html');
}

const scriptRel = scriptMatch[1].replace(/^\.?\//, '');
const styleRel = styleMatch[1].replace(/^\.?\//, '');
let js = await readFile(path.join('dist', scriptRel), 'utf8');
let css = await readFile(path.join('dist', styleRel), 'utf8');

const fontB64 = (await readFile('public/fonts/Manrope-Variable.ttf')).toString('base64');
const fontDataUri = `data:font/ttf;base64,${fontB64}`;
html = html.replace(/\.?\/fonts\/Manrope-Variable\.ttf/g, fontDataUri);
css = css.replace(/\.?\/fonts\/Manrope-Variable\.ttf/g, fontDataUri);

const logoB64 = (await readFile('public/pstack-logo.png')).toString('base64');
const logoDataUri = `data:image/png;base64,${logoB64}`;
html = html.replace(/\.?\/pstack-logo\.png/g, logoDataUri);
js = js.replace(/\.?\/pstack-logo\.png/g, logoDataUri);

try {
  const favB64 = (await readFile('public/favicon.svg')).toString('base64');
  html = html.replace(/\.?\/favicon\.svg/g, `data:image/svg+xml;base64,${favB64}`);
} catch {
  // no favicon.svg
}

// Auto-inline all illustrations in public/illustrations/ so offline HTML stays 100% self-contained
let illusCount = 0;
try {
  const illusDir = 'public/illustrations';
  const files = await readdir(illusDir);
  for (const fn of files) {
    if (!/\.(jpg|jpeg|png|webp)$/i.test(fn)) continue;
    const ext = path.extname(fn).toLowerCase().slice(1);
    const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext}`;
    const b64 = (await readFile(path.join(illusDir, fn))).toString('base64');
    const dataUri = `data:${mime};base64,${b64}`;
    let matched = false;
    for (const needle of [`./illustrations/${fn}`, `/illustrations/${fn}`]) {
      if (js.includes(needle)) {
        js = js.split(needle).join(dataUri);
        matched = true;
      }
    }
    if (matched) illusCount++;
  }
} catch {
  // no illustrations dir
}

const outHtml = html
  .replace(
    /<script[^>]+src="[^"]+"[^>]*><\/script>/,
    () => `<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`
  )
  .replace(
    /<link[^>]+href="[^"]+\.css"[^>]*>/,
    () => `<style>${css}</style>`
  );

await mkdir('output', { recursive: true });
await writeFile('output/后厨之艺.html', outHtml);
console.log(
  `Exported output/后厨之艺.html (${Math.round(Buffer.byteLength(outHtml) / 1024)} KiB), including font, logo, and ${illusCount} illustrations.`
);
