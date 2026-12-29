// Turns a finished build into files that open straight from disk, with no web server.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.argv[2] || 'dist-drafts');
const files = fs.readdirSync(root, { recursive: true }).filter((f) => /\.(html|css)$/.test(f));
for (const file of files) {
  const full = path.join(root, file);
  const up = path.relative(path.dirname(full), root) || '.';
  const fix = (url) => {
    const [, p, hash = ''] = url.match(/^\/([^#]*)(#.*)?$/) || [];
    if (p === undefined || url.startsWith('//')) return url;
    return `${up}/${p === '' || p.endsWith('/') ? `${p}index.html` : p}${hash}`;
  };
  const text = fs
    .readFileSync(full, 'utf8')
    .replace(/(href|src)="(\/[^"]*)"/g, (_, a, u) => `${a}="${fix(u)}"`)
    .replace(/url\((['"]?)(\/[^)'"]*)\1\)/g, (_, q, u) => `url(${q}${fix(u)}${q})`);
  fs.writeFileSync(full, text);
}
console.log(`Open ${path.join(root, 'index.html')} in a browser.`);
