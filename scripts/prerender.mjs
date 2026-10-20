// Подставляет предрендеренную разметку React в dist/index.html.
// Запускается после `vite build` и SSR-сборки (см. "build" в package.json).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ssrDir = path.join(root, 'dist-ssr');
const indexPath = path.join(root, 'dist', 'index.html');
const MARKER = '<!--app-html-->';

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const appHtml = render();

const page = fs.readFileSync(indexPath, 'utf8');
if (!page.includes(MARKER)) {
  throw new Error(`prerender: в ${indexPath} не найден маркер ${MARKER}`);
}
fs.writeFileSync(indexPath, page.replace(MARKER, () => appHtml));
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log(`prerender: вставлено ${appHtml.length} символов разметки в dist/index.html`);
