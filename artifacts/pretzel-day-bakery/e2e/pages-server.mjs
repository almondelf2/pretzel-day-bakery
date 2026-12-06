// Serves dist/public the way GitHub Pages does: files under /pretzel-day-bakery/,
// and 404.html (with HTTP status 404) for any path that isn't a file.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist/public');
const prefix = '/pretzel-day-bakery';
const port = Number(process.env.PORT ?? 4173);
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.txt': 'text/plain',
};

async function fileFor(urlPath) {
  if (!urlPath.startsWith(prefix)) return null;
  let rel = decodeURIComponent(urlPath.slice(prefix.length)) || '/';
  if (rel.endsWith('/')) rel += 'index.html';
  const file = path.join(root, rel);
  if (!file.startsWith(root)) return null;
  try {
    return (await stat(file)).isFile() ? file : null;
  } catch {
    return null;
  }
}

createServer(async (req, res) => {
  const file = await fileFor(new URL(req.url, 'http://x').pathname);
  const target = file ?? path.join(root, '404.html');
  res.writeHead(file ? 200 : 404, { 'Content-Type': types[path.extname(target)] ?? 'application/octet-stream' });
  res.end(await readFile(target));
}).listen(port, '127.0.0.1', () => console.log(`pages-server on http://127.0.0.1:${port}${prefix}/`));
