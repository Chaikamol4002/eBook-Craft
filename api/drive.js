import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { createDriveHandler, resolveRequestOrigin } = require('../drive-server.cjs');

const handleDrive = createDriveHandler({
  clientId: process.env.EBOOK_DRIVE_CLIENT_ID,
  clientSecret: process.env.EBOOK_DRIVE_CLIENT_SECRET,
  sessionSecret: process.env.EBOOK_DRIVE_SESSION_SECRET,
});

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(request, response) {
  const origin = resolveRequestOrigin(request);
  if (!origin) {
    response.writeHead(400, {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    response.end(JSON.stringify({ error: 'Invalid request host.' }));
    return;
  }

  let url;
  try {
    url = new URL(request.url || '/api/drive', origin);
  } catch {
    response.writeHead(400, {
      'Cache-Control': 'no-store',
      'Content-Type': 'application/json; charset=utf-8',
    });
    response.end(JSON.stringify({ error: 'Invalid request URL.' }));
    return;
  }

  if (!url.pathname.startsWith('/api/drive/')) {
    const subpath = (url.searchParams.get('__drive_path') || '').replace(/^\/+/, '');
    url.pathname = `/api/drive/${subpath}`;
  }
  url.searchParams.delete('__drive_path');

  await handleDrive(request, response, url, origin);
}
