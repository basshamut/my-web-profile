import puppeteer from 'puppeteer';
import { createServer } from 'http';
import { readFile, writeFile, stat } from 'fs/promises';
import { extname, resolve, dirname, join } from 'path';
import { fileURLToPath } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = join(root, 'dist');
const cvIndex = join(distDir, 'cv', 'index.html');
const targets = [join(distDir, 'CV_Jesus_Fajardo.pdf'), join(root, 'public', 'CV_Jesus_Fajardo.pdf')];

try {
  await stat(cvIndex);
} catch {
  console.error('No existe dist/cv/index.html. Ejecuta primero `astro build`.');
  process.exit(1);
}

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.pdf': 'application/pdf',
  '.woff2': 'font/woff2'
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith('/')) pathname += 'index.html';
    const filePath = resolve(distDir, '.' + pathname);
    if (!filePath.startsWith(distDir)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
    const data = await readFile(filePath);
    res.writeHead(200, { 'Content-Type': mime[extname(filePath)] ?? 'application/octet-stream' });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end('Not found');
  }
});

await new Promise((resolveListen) => server.listen(0, '127.0.0.1', resolveListen));
const address = server.address();
const port = typeof address === 'object' && address ? address.port : 0;

const sandboxArgs =
  typeof process.getuid === 'function' && process.getuid() === 0
    ? ['--no-sandbox', '--disable-setuid-sandbox']
    : [];

const browser = await puppeteer.launch({ headless: true, args: sandboxArgs });

try {
  const page = await browser.newPage();
  await page.emulateMediaType('print');
  await page.goto(`http://127.0.0.1:${port}/cv/`, { waitUntil: 'networkidle0' });
  const pdf = await page.pdf({
    format: 'A4',
    printBackground: true,
    preferCSSPageSize: true,
    margin: { top: '0', right: '0', bottom: '0', left: '0' }
  });

  for (const target of targets) {
    await writeFile(target, pdf);
    console.log(`PDF generado: ${target}`);
  }
} finally {
  await browser.close();
  await new Promise((resolveClose) => server.close(resolveClose));
}
