// Lists what still stands between this site and going public. Exits 1 if anything is left.
import fs from 'node:fs';
import path from 'node:path';
import { site } from '../src/site.config.ts';

const read = (dir) =>
  fs
    .readdirSync(path.join('src/content', dir))
    .filter((f) => f.endsWith('.md') && !f.startsWith('_'))
    .map((f) => {
      const head = fs.readFileSync(path.join('src/content', dir, f), 'utf8').split('---')[1];
      const get = (k) => head.match(new RegExp(`^${k}:\\s*(.+)$`, 'm'))?.[1].replace(/\s+#.*$/, '').replace(/^["']|["']$/g, '');
      return { file: `src/content/${dir}/${f}`, title: get('title'), permission: get('permission'), status: get('status'), agreed: get('agreed'), todo: get('todo') };
    });

const left = [];
if (!site.email && !site.formEndpoint) left.push('Contact: add a business email or a form service in src/site.config.ts.');
if (!site.url) left.push('Address: add the domain in src/site.config.ts once you have one.');
if (!read('references').some((r) => r.agreed === 'true')) left.push('References: none yet. Copy src/content/references/_template.md for each one.');
for (const c of read('case-studies')) if (c.permission === 'waiting') left.push(`Case study held back: ${c.title}. ${c.todo ?? ''} (${c.file})`);
for (const p of read('projects')) if (p.todo) left.push(`Project "${p.title}" (${p.status}): ${p.todo} (${p.file})`);

console.log(left.length ? `${left.length} things left before this site is ready:\n` : 'Nothing left on the list.');
for (const item of left) console.log(`- ${item}`);
process.exitCode = left.length ? 1 : 0;
