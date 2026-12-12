const { createReadStream } = require('node:fs');
const { stat } = require('node:fs/promises');
const { createServer } = require('node:http');
const { extname, resolve, sep } = require('node:path');
const { createDriveHandler } = require('./drive-server.cjs');
const appInfo = require('./app-info.json');

try { process.loadEnvFile(resolve(__dirname, 'google-drive.env')); }
catch (error) { if (error.code !== 'ENOENT') throw error; }

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.otf': 'font/otf',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.wasm': 'application/wasm',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
};

const root = resolve(__dirname, 'dist');
const host = '127.0.0.1';
const port = Number(process.argv[2] ?? 4173);
const handleDrive = createDriveHandler({
  clientId: process.env.EBOOK_DRIVE_CLIENT_ID,
  clientSecret: process.env.EBOOK_DRIVE_CLIENT_SECRET,
  sessionSecret: process.env.EBOOK_DRIVE_SESSION_SECRET,
});

const server = createServer(async (request, response) => {
  const hostPort = `${host}:${request.socket.localPort}`;
  if (request.headers.host === hostPort && request.url?.startsWith('/api/drive/')) {
    const origin = `http://${hostPort}`;
    return handleDrive(request, response, new URL(request.url, origin), origin);
  }
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, `http://${host}`).pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }

  const publicPath = pathname === '/favicon.ico' ? '/assets/book-open.svg' : pathname;
  const file = resolve(root, publicPath === '/' ? 'index.html' : `.${publicPath}`);
  if (!file.startsWith(root + sep) || !/^\/(?:$|index\.html$|assets\/|fonts\/)/.test(publicPath)) {
    response.writeHead(404).end();
    return;
  }

  let info;
  try {
    info = await stat(file);
  } catch {
    response.writeHead(404).end();
    return;
  }

  if (!info.isFile()) {
    response.writeHead(404).end();
    return;
  }

  response.writeHead(200, {
    'Content-Length': info.size,
    'Content-Type': contentTypes[extname(file)] ?? 'application/octet-stream',
    'X-DNS-Prefetch-Control': 'off',
  });

  if (request.method === 'HEAD') {
    response.end();
    return;
  }

  const stream = createReadStream(file);
  stream.on('error', () => response.destroy());
  response.on('close', () => stream.destroy());
  stream.pipe(response);
});

server.listen(port, host, () => {
  console.log(`${appInfo.name} v${appInfo.version} at http://${host}:${server.address().port}/`);
});
