import { cpSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const source = join(root, 'dist');
const output = join(root, 'review-html');
if (!existsSync(join(source, 'design/index.html'))) throw new Error('Run npm run build with the default BASE_PATH first.');
cpSync(source, output, { recursive: true });
let pages = 0;
function visit(directory) {
  for (const name of readdirSync(directory)) {
    const file = join(directory, name);
    if (statSync(file).isDirectory()) { visit(file); continue; }
    if (!name.endsWith('.html')) continue;
    const html = readFileSync(file, 'utf8').replace(/\b(href|src|poster|data-image|content)="(\/(?!\/)[^"]*)"/g, (_match, attribute, value) => {
      const url = new URL(value, 'https://review.local');
      let target = resolve(output, `.${decodeURIComponent(url.pathname)}`);
      if (url.pathname.endsWith('/')) target = join(target, 'index.html');
      if (!existsSync(target)) throw new Error(`Missing review target: ${value}`);
      const path = relative(dirname(file), target).replaceAll('\\', '/');
      return `${attribute}="${path}${url.search}${url.hash}"`;
    });
    writeFileSync(file, html);
    pages++;
  }
}
visit(output);
console.log(`Exported ${pages} pages for file:// review. Open ${join(output, 'design/index.html')}`);
