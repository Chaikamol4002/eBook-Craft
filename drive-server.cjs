const { createCipheriv, createDecipheriv, createHash, hkdfSync, randomBytes } = require('node:crypto');
const { spawn } = require('node:child_process');
const { mkdir, readFile, rename, rm, writeFile } = require('node:fs/promises');
const { join } = require('node:path');

const scope = 'https://www.googleapis.com/auth/drive.file';
const drive = 'https://www.googleapis.com/drive/v3';
const upload = 'https://www.googleapis.com/upload/drive/v3';
const tokenEndpoint = 'https://oauth2.googleapis.com/token';
const tag = 'ebook-craft-project-v1';
const templateTag = 'ebook-craft-template-v1';
const fontTag = 'ebook-craft-font-v1';
const folderName = '.eBookCraft_data';
const ebooksFolderName = 'eBooks';
const templatesFolderName = 'templates';
const fontsFolderName = 'fonts';
const folderMime = 'application/vnd.google-apps.folder';
const migrationKey = 'ebookCraftRootMigrated';
const ebooksMigrationKey = 'ebookCraftEbooksMigrated';
const uuid = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;
const templateIdPattern = /^[\w-]{1,128}$/;
const fontIdPattern = /^[\w-]{1,128}$/;
const maxProjectSize = 256 * 1024 * 1024;
const maxChunkRequestBytes = 4 * 1024 * 1024;
const resumableChunkGranularity = 256 * 1024;
const defaultChunkSize = 10 * resumableChunkGranularity; // 2.5 MiB
const sessionCookie = 'ebook_drive_session';
const stateCookie = 'ebook_drive_state';
const tokenCookie = 'ebook_drive_token';
const tokenDirectory = process.platform === 'win32' && process.env.LOCALAPPDATA
  ? join(process.env.LOCALAPPDATA, 'eBook Craft') : null;

function error(status, message) {
  return Object.assign(new Error(message), { status });
}

// DPAPI ties the encrypted refresh token to the Windows user account.
async function protect(bytes, decrypt = false) {
  const operation = decrypt ? 'Unprotect' : 'Protect';
  const code = `Add-Type -AssemblyName System.Security; $bytes=[Convert]::FromBase64String([Console]::In.ReadToEnd()); [Console]::Out.Write([Convert]::ToBase64String([Security.Cryptography.ProtectedData]::${operation}($bytes,$null,[Security.Cryptography.DataProtectionScope]::CurrentUser)))`;
  return new Promise((resolve, reject) => {
    const child = spawn('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', code], { windowsHide: true });
    let output = '';
    child.stdout.setEncoding('utf8').on('data', chunk => { output += chunk; });
    child.stderr.resume();
    child.on('error', reject);
    child.on('close', status => status === 0 && output ? resolve(Buffer.from(output, 'base64')) : reject(error(500, 'Could not access secure Windows token storage.')));
    child.stdin.on('error', reject);
    child.stdin.end(bytes.toString('base64'));
  });
}

function createCookieCipher(secret, salt) {
  const key = Buffer.from(hkdfSync('sha256', secret, salt, 'ebook-craft-drive-cookie-v1', 32));
  return {
    seal(purpose, payload) {
      const iv = randomBytes(12);
      const cipher = createCipheriv('aes-256-gcm', key, iv);
      cipher.setAAD(Buffer.from(purpose, 'utf8'));
      const encrypted = Buffer.concat([cipher.update(JSON.stringify(payload), 'utf8'), cipher.final()]);
      return Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64url');
    },
    unseal(purpose, encoded) {
      if (typeof encoded !== 'string' || !/^[A-Za-z0-9_-]{40,}$/.test(encoded)) return null;
      try {
        const raw = Buffer.from(encoded, 'base64url');
        if (raw.length <= 28) return null;
        const decipher = createDecipheriv('aes-256-gcm', key, raw.subarray(0, 12));
        decipher.setAAD(Buffer.from(purpose, 'utf8'));
        decipher.setAuthTag(raw.subarray(12, 28));
        const json = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString('utf8');
        return JSON.parse(json);
      } catch {
        return null;
      }
    },
  };
}

function parseCookies(cookieHeader) {
  const map = new Map();
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(';')) {
    const trimmed = part.trim();
    const eq = trimmed.indexOf('=');
    if (eq > 0) map.set(trimmed.slice(0, eq), trimmed.slice(eq + 1));
  }
  return map;
}

async function rawBody(request, limit) {
  if (Number(request.headers['content-length']) > limit) throw error(413, 'Payload exceeds the upload limit.');
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buf.length;
    if (size > limit) throw error(413, 'Payload exceeds the upload limit.');
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}

async function jsonBody(request) {
  if (!/^application\/json(?:;|$)/i.test(request.headers['content-type'] ?? '')) throw error(415, 'Expected JSON.');
  const buffer = await rawBody(request, maxProjectSize);
  try { return JSON.parse(buffer.toString('utf8')); } catch { throw error(400, 'Invalid project data.'); }
}

function respond(response, status, data, headers = {}) {
  response.writeHead(status, { 'Cache-Control': 'no-store', 'Content-Type': 'application/json; charset=utf-8', ...headers });
  response.end(JSON.stringify(data));
}

function driveCookie(name, value, maxAge, path, origin) {
  const secure = origin.startsWith('https:') ? '; Secure' : '';
  return `${name}=${value}; Max-Age=${maxAge}; HttpOnly; SameSite=Lax; Path=${path}${secure}`;
}

function resolveRequestOrigin(request, configuredOrigin = process.env.EBOOK_DRIVE_PUBLIC_ORIGIN) {
  if (configuredOrigin) {
    try { return new URL(configuredOrigin).origin; } catch { return null; }
  }
  const forwardedHost = request.headers['x-forwarded-host'];
  const rawHost = (typeof forwardedHost === 'string' ? forwardedHost.split(',')[0] : request.headers.host) ?? '';
  const host = rawHost.trim();
  if (!/^[a-z0-9.-]+(?::\d{1,5})?$/i.test(host)) return null;
  const hostname = host.replace(/:\d+$/, '').toLowerCase();
  const isLoopback = hostname === '127.0.0.1' || hostname === 'localhost';
  const forwardedProto = request.headers['x-forwarded-proto'];
  const proto = (typeof forwardedProto === 'string' ? forwardedProto.split(',')[0].trim() : '') || (isLoopback ? 'http' : 'https');
  if (proto !== 'https' && !(isLoopback && proto === 'http')) return null;
  return `${proto}://${host}`;
}

function createDriveHandler({
  clientId,
  clientSecret,
  sessionSecret = process.env.EBOOK_DRIVE_SESSION_SECRET,
  fetchImpl = fetch,
  tokenStore,
} = {}) {
  const configured = Boolean(clientId && clientSecret);
  const cipher = configured ? createCookieCipher(sessionSecret || clientSecret, clientId) : null;
  const persistent = configured;
  const sessions = new Map();
  const writes = new Map();
  const folderLookups = new Map();
  const consumedStates = new Set();

  return (request, response, url, origin) => {
    const path = url.pathname.slice('/api/drive'.length);
    const method = request.method;
    const fromEditor = request.headers['x-ebook-drive'] === '1';
    const oauthCallback = path === '/callback' && method === 'GET';
    if ((!oauthCallback && !fromEditor) || (method !== 'GET' && request.headers.origin !== origin)) {
      return respond(response, 403, { error: 'This request must come from the local editor.' });
    }
    const cookies = parseCookies(request.headers.cookie);
    const cookieSessionId = cookies.get(sessionCookie);
    const connecting = path === '/connect' && method === 'POST';
    const sessionId = connecting ? randomBytes(32).toString('hex') : cookieSessionId;
    if (!configured || !/^[a-f0-9]{64}$/.test(sessionId ?? '')) {
      if (path === '/status' && method === 'GET') {
        return respond(response, 200, { configured, connected: false, persistent: Boolean(configured || tokenStore || tokenDirectory) });
      }
      if (!configured) return respond(response, 503, { error: 'Google Drive OAuth is not configured.' });
      return respond(response, oauthCallback ? 400 : 401, {
        error: oauthCallback ? 'Google authorization expired. Start again from Project Library.' : 'Connect Google Drive in this browser first.',
      });
    }
    if (!sessions.has(sessionId)) {
      sessions.set(sessionId, createDriveSession({
        clientId,
        clientSecret,
        cipher,
        consumedStates,
        fetchImpl,
        tokenStore: tokenStore?.(sessionId),
        useCookieTokenStore: !tokenStore && !tokenDirectory,
        sessionId,
        writes,
        folderLookups,
        onDisconnect: () => sessions.delete(sessionId),
      }));
    }
    return sessions.get(sessionId)(request, response, url, origin, cookies);
  };
}

function createDriveSession({
  clientId,
  clientSecret,
  cipher,
  consumedStates,
  fetchImpl,
  tokenStore,
  useCookieTokenStore,
  sessionId,
  writes,
  folderLookups,
  onDisconnect,
}) {
  let refreshToken;
  let accessToken;
  let expiry = 0;
  let tokenRequest;
  let account;
  let folderLookup;
  let cachedFolder;
  let pendingWrites = 0;
  let clearDeadCookieToken = false;
  const storageKey = createHash('sha256').update(clientId).update(':').update(sessionId).digest('hex');
  const tokenFile = tokenDirectory && join(tokenDirectory, `drive-browser-${storageKey}.bin`);
  const persistentStore = tokenStore ?? (tokenFile ? {
    async read() {
      const bytes = await readFile(tokenFile).catch(e => e.code === 'ENOENT' ? null : Promise.reject(e));
      return bytes && (await protect(bytes, true)).toString();
    },
    async write(value) {
      await mkdir(tokenDirectory, { recursive: true });
      const staging = `${tokenFile}.${randomBytes(8).toString('hex')}.tmp`;
      try {
        await writeFile(staging, await protect(Buffer.from(value)), { flag: 'wx' });
        await rename(staging, tokenFile);
      } finally { await rm(staging, { force: true }); }
    },
    clear: () => rm(tokenFile, { force: true }),
  } : null);
  const loaded = persistentStore
    ? persistentStore.read().then(value => { refreshToken = value; }).catch(() => {}) : Promise.resolve();

  function hydrateRefreshTokenFromCookie(cookies) {
    if (!useCookieTokenStore || refreshToken) return;
    const sealed = cookies.get(tokenCookie);
    if (!sealed) return;
    const payload = cipher.unseal('token', sealed);
    if (payload?.sid === sessionId && typeof payload.rt === 'string' && payload.rt.length > 0) {
      refreshToken = payload.rt;
    }
  }

  async function requestToken(fields) {
    const result = await fetchImpl(tokenEndpoint, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(20000),
      body: new URLSearchParams({ client_id: clientId, client_secret: clientSecret, ...fields }),
    });
    if (!result.ok) {
      const reply = await result.json().catch(() => ({}));
      if (reply.error === 'invalid_grant') throw error(401, 'Google authorization expired. Connect Google Drive again.');
      throw error(502, 'Google authorization could not be completed.');
    }
    return result.json();
  }

  function updateToken(value) {
    accessToken = value.access_token;
    expiry = Date.now() + Number(value.expires_in) * 1000;
  }

  async function token() {
    if (!refreshToken) throw error(401, 'Connect Google Drive first.');
    if (accessToken && expiry > Date.now() + 60000) return accessToken;
    if (!tokenRequest) {
      tokenRequest = requestToken({ grant_type: 'refresh_token', refresh_token: refreshToken })
        .then(value => { updateToken(value); return accessToken; })
        .catch(async problem => {
          if (problem.status === 401) {
            refreshToken = accessToken = account = cachedFolder = undefined;
            clearDeadCookieToken = useCookieTokenStore;
            await persistentStore?.clear().catch(() => {});
          }
          throw problem;
        })
        .finally(() => { tokenRequest = undefined; });
    }
    return tokenRequest;
  }

  async function call(url, options = {}, retried = false) {
    return (await send(url, options, retried)).json();
  }

  async function send(url, options = {}, retried = false) {
    const result = await fetchImpl(url, {
      ...options, redirect: 'error', signal: AbortSignal.timeout(120000),
      headers: { ...options.headers, Authorization: `Bearer ${await token()}` },
    });
    if (result.status === 401 && !retried) {
      accessToken = undefined;
      return send(url, options, true);
    }
    if (!result.ok) throw error(result.status === 401 ? 401 : 502, `Google Drive returned HTTP ${result.status}.`);
    return result;
  }

  async function getAccount() {
    account ??= (await call(`${drive}/about?fields=user(permissionId,displayName)`)).user;
    return account;
  }

  async function listFiles(query, fields) {
    const params = new URLSearchParams({
      q: query.join(' and '),
      fields: `nextPageToken,incompleteSearch,files(${fields})`,
      spaces: 'drive',
      pageSize: '100',
    });
    const files = [];
    do {
      const page = await call(`${drive}/files?${params}`);
      if (page.incompleteSearch) throw error(503, 'Google Drive could not list all project files. Sync will retry.');
      files.push(...page.files);
      if (!page.nextPageToken) return files;
      params.set('pageToken', page.nextPageToken);
    } while (true);
  }

  function listProjects(folderId, id) {
    const query = [
      `'${folderId}' in parents`,
      "mimeType = 'application/json'",
      `appProperties has { key='format' and value='${tag}' }`,
    ];
    if (id) query.push(`appProperties has { key='projectId' and value='${id}' }`);
    return listFiles(query, 'id,name,trashed,parents,appProperties').then(files =>
      files.filter(file => uuid.test(file.appProperties?.projectId ?? '') &&
        uuid.test(file.appProperties?.revision ?? '')));
  }

  function listTemplates(folderId, id) {
    const query = [
      `'${folderId}' in parents`,
      "mimeType = 'application/json'",
      `appProperties has { key='format' and value='${templateTag}' }`,
    ];
    if (id) query.push(`appProperties has { key='templateId' and value='${id}' }`);
    return listFiles(query, 'id,name,trashed,parents,appProperties').then(files =>
      files.filter(file => templateIdPattern.test(file.appProperties?.templateId ?? '') &&
        uuid.test(file.appProperties?.revision ?? '')));
  }

  function listFonts(folderId, id) {
    const query = [
      `'${folderId}' in parents`,
      "mimeType = 'application/json'",
      `appProperties has { key='format' and value='${fontTag}' }`,
    ];
    if (id) query.push(`appProperties has { key='fontId' and value='${id}' }`);
    return listFiles(query, 'id,name,trashed,parents,appProperties').then(files =>
      files.filter(file => fontIdPattern.test(file.appProperties?.fontId ?? '') &&
        uuid.test(file.appProperties?.revision ?? '')));
  }

  async function findOrCreateFolder(parentId, name, extraSort = () => 0) {
    const folders = await listFiles([
      `'${parentId}' in parents`, `name = '${name}'`, `mimeType = '${folderMime}'`, 'trashed = false',
    ], 'id,appProperties,createdTime');
    folders.sort((a, b) =>
      extraSort(a, b) ||
      (a.createdTime ?? '').localeCompare(b.createdTime ?? '') || a.id.localeCompare(b.id));
    const folder = folders[0] ?? await call(`${drive}/files?fields=id,appProperties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, mimeType: folderMime, parents: [parentId] }),
    });
    if (!/^[\w-]+$/.test(folder.id ?? '')) throw error(502, 'Google Drive returned an invalid project folder.');
    return folder;
  }

  async function prepareFolders() {
    const rootFolder = await findOrCreateFolder('root', folderName, (a, b) =>
      Number(b.appProperties?.[ebooksMigrationKey] === '1') - Number(a.appProperties?.[ebooksMigrationKey] === '1') ||
      Number(b.appProperties?.[migrationKey] === '1') - Number(a.appProperties?.[migrationKey] === '1'));
    const [ebooksFolder, templatesFolder, fontsFolder] = await Promise.all([
      findOrCreateFolder(rootFolder.id, ebooksFolderName),
      findOrCreateFolder(rootFolder.id, templatesFolderName),
      findOrCreateFolder(rootFolder.id, fontsFolderName),
    ]);
    if (rootFolder.appProperties?.[ebooksMigrationKey] !== '1') {
      const inside = new Set((await listProjects(ebooksFolder.id)).map(file => file.appProperties.projectId));
      const sources = [{ parent: rootFolder.id, files: await listProjects(rootFolder.id) }];
      if (rootFolder.appProperties?.[migrationKey] !== '1') {
        sources.push({ parent: 'root', files: await listProjects('root') });
      }
      // Move project snapshots from My Drive root or the app root folder into .eBookCraft_data/eBooks.
      for (const source of sources) {
        for (const file of source.files) {
          if (inside.has(file.appProperties.projectId)) continue;
          const parents = new URLSearchParams({
            addParents: ebooksFolder.id,
            removeParents: file.parents?.join(',') || source.parent,
          });
          await call(`${drive}/files/${encodeURIComponent(file.id)}?${parents}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: '{}',
          });
          inside.add(file.appProperties.projectId);
        }
      }
      await call(`${drive}/files/${encodeURIComponent(rootFolder.id)}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ appProperties: { [migrationKey]: '1', [ebooksMigrationKey]: '1' } }),
      });
    }
    return {
      rootId: rootFolder.id,
      ebooksId: ebooksFolder.id,
      templatesId: templatesFolder.id,
      fontsId: fontsFolder.id,
    };
  }

  async function getSyncFolders(refresh = false) {
    if (folderLookup) return folderLookup;
    if (!refresh && cachedFolder?.expires > Date.now()) return cachedFolder;
    const accountId = (await getAccount()).permissionId;
    if (folderLookup) return folderLookup;
    let lookup = folderLookups.get(accountId);
    if (!lookup) {
      lookup = prepareFolders().finally(() => folderLookups.delete(accountId));
      folderLookups.set(accountId, lookup);
    }
    folderLookup = lookup.then(folders => {
      cachedFolder = { ...folders, expires: Date.now() + 10000 };
      return cachedFolder;
    }).catch(problem => {
      cachedFolder = undefined;
      throw problem;
    }).finally(() => { folderLookup = undefined; });
    return folderLookup;
  }

  function publish(key, job) {
    const previous = writes.get(key) ?? Promise.resolve();
    const next = previous.catch(() => {}).then(job);
    writes.set(key, next);
    pendingWrites++;
    return next.finally(() => {
      pendingWrites--;
      if (writes.get(key) === next) writes.delete(key);
    });
  }

  async function startResumableSession(remote, folderId, name, appProperties, size) {
    const metadata = { name, mimeType: 'application/json', appProperties,
      ...(remote ? { trashed: false } : { parents: [folderId] }) };
    const endpoint = `${upload}/files${remote ? `/${encodeURIComponent(remote.id)}` : ''}`;
    const method = remote ? 'PATCH' : 'POST';
    const session = await send(`${endpoint}?uploadType=resumable`, {
      method,
      headers: {
        'Content-Type': 'application/json',
        'X-Upload-Content-Type': 'application/json',
        'X-Upload-Content-Length': String(size),
      },
      body: JSON.stringify(metadata),
    });
    const rawLocation = session.headers.get('Location');
    if (!rawLocation) throw error(502, 'Google returned an invalid upload location.');
    const location = new URL(rawLocation);
    if (location.origin !== 'https://www.googleapis.com' ||
        (location.pathname !== '/upload/drive/v3/files' && !location.pathname.startsWith('/upload/drive/v3/files/'))) {
      throw error(502, 'Google returned an invalid upload location.');
    }
    return location.toString();
  }

  async function uploadJsonFile(remote, folderId, name, appProperties, snapshot) {
    const size = Buffer.byteLength(snapshot);
    if (size > 5 * 1024 * 1024) {
      const location = await startResumableSession(remote, folderId, name, appProperties, size);
      await send(location, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: snapshot });
      return;
    }
    const metadata = { name, mimeType: 'application/json', appProperties,
      ...(remote ? { trashed: false } : { parents: [folderId] }) };
    const endpoint = `${upload}/files${remote ? `/${encodeURIComponent(remote.id)}` : ''}`;
    const method = remote ? 'PATCH' : 'POST';
    const boundary = randomBytes(24).toString('hex');
    await call(`${endpoint}?uploadType=multipart`, {
      method, headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
      body: `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify(metadata)}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${snapshot}\r\n--${boundary}--\r\n`,
    });
  }

  async function syncProject(id, body) {
    const { revision, base, baseTrashed, trashed, project, meta, accountId } = body;
    if (!uuid.test(revision ?? '') || (base !== null && !uuid.test(base ?? '')) || typeof trashed !== 'boolean') {
      throw error(400, 'Invalid project sync revision.');
    }
    if (accountId !== (await getAccount()).permissionId) throw error(409, 'The connected Google account changed.');
    const { ebooksId } = await getSyncFolders();
    const matches = await listProjects(ebooksId, id);
    if (matches.length > 1) throw error(409, 'This project has duplicate files on Drive.');
    const remote = matches[0];
    const existingRevision = remote?.appProperties?.revision ?? null;
    if (existingRevision === revision && remote?.trashed === trashed) return { revision };
    if (existingRevision !== base || Boolean(remote?.trashed) !== Boolean(baseTrashed)) {
      if (!remote && trashed) return { revision: null };
      throw error(409, 'The Drive copy has changed. Your edits are still saved on this device.');
    }
    const appProperties = { format: tag, projectId: id, revision,
      ...(trashed && !project ? { deleted: '1' } : {}) };
    if (trashed) {
      if (!remote) return { revision: null };
      const file = await call(`${drive}/files/${encodeURIComponent(remote.id)}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ trashed: true, appProperties }),
      });
      return { revision: file.appProperties?.revision ?? revision };
    }
    if (project?.id !== id || meta?.id !== id || !Array.isArray(project?.state?.chapters)) {
      throw error(400, 'Invalid project snapshot.');
    }
    const name = `${String(meta.name ?? 'Untitled Book').replace(/[\\/\x00-\x1f]/g, '_').slice(0, 170)} [${id.slice(0, 8)}].ebookcraft.json`;
    const snapshot = JSON.stringify({ format: tag, project, meta });
    await uploadJsonFile(remote, ebooksId, name, appProperties, snapshot);
    return { revision };
  }

  async function syncTemplate(id, body) {
    const { revision, base, baseTrashed, trashed, template, accountId } = body;
    if (!uuid.test(revision ?? '') || (base !== null && !uuid.test(base ?? '')) || typeof trashed !== 'boolean') {
      throw error(400, 'Invalid template sync revision.');
    }
    if (accountId !== (await getAccount()).permissionId) throw error(409, 'The connected Google account changed.');
    const { templatesId } = await getSyncFolders();
    const matches = await listTemplates(templatesId, id);
    if (matches.length > 1) throw error(409, 'This template has duplicate files on Drive.');
    const remote = matches[0];
    const existingRevision = remote?.appProperties?.revision ?? null;
    if (existingRevision === revision && remote?.trashed === trashed) return { revision };
    if (existingRevision !== base || Boolean(remote?.trashed) !== Boolean(baseTrashed)) {
      if (!remote && trashed) return { revision: null };
      throw error(409, 'The Drive copy has changed. Your template edits are still saved on this device.');
    }
    const appProperties = { format: templateTag, templateId: id, revision,
      ...(trashed && !template ? { deleted: '1' } : {}) };
    if (trashed) {
      if (!remote) return { revision: null };
      const file = await call(`${drive}/files/${encodeURIComponent(remote.id)}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ trashed: true, appProperties }),
      });
      return { revision: file.appProperties?.revision ?? revision };
    }
    if (template?.id !== id || typeof template?.name !== 'string' || typeof template?.css !== 'string') {
      throw error(400, 'Invalid template snapshot.');
    }
    const name = `${String(template.name || 'Untitled Template').replace(/[\\/\x00-\x1f]/g, '_').slice(0, 170)} [${id.slice(0, 8)}].ebookcraft-template.json`;
    const snapshot = JSON.stringify({ format: templateTag, template });
    await uploadJsonFile(remote, templatesId, name, appProperties, snapshot);
    return { revision };
  }

  async function syncFont(id, body) {
    const { revision, base, baseTrashed, trashed, font, accountId } = body;
    if (!uuid.test(revision ?? '') || (base !== null && !uuid.test(base ?? '')) || typeof trashed !== 'boolean') {
      throw error(400, 'Invalid font sync revision.');
    }
    if (accountId !== (await getAccount()).permissionId) throw error(409, 'The connected Google account changed.');
    const { fontsId } = await getSyncFolders();
    const matches = await listFonts(fontsId, id);
    if (matches.length > 1) throw error(409, 'This font has duplicate files on Drive.');
    const remote = matches[0];
    const existingRevision = remote?.appProperties?.revision ?? null;
    if (existingRevision === revision && remote?.trashed === trashed) return { revision };
    if (existingRevision !== base || Boolean(remote?.trashed) !== Boolean(baseTrashed)) {
      if (!remote && trashed) return { revision: null };
      throw error(409, 'The Drive copy has changed. Your font changes are still saved on this device.');
    }
    const appProperties = { format: fontTag, fontId: id, revision,
      ...(trashed && !font ? { deleted: '1' } : {}) };
    if (trashed) {
      if (!remote) return { revision: null };
      const file = await call(`${drive}/files/${encodeURIComponent(remote.id)}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ trashed: true, appProperties }),
      });
      return { revision: file.appProperties?.revision ?? revision };
    }
    if (font?.id !== id || typeof font?.name !== 'string' || typeof font?.fileName !== 'string' ||
        typeof font?.data !== 'string' || !font.data) {
      throw error(400, 'Invalid font snapshot.');
    }
    const name = `${String(font.fileName || font.name || 'Font').replace(/[\\/\x00-\x1f]/g, '_').slice(0, 170)} [${id.slice(0, 8)}].ebookcraft-font.json`;
    const snapshot = JSON.stringify({ format: fontTag, font });
    await uploadJsonFile(remote, fontsId, name, appProperties, snapshot);
    return { revision };
  }

  async function beginChunkedUpload(body) {
    const { kind, id, name: rawName, revision, base, baseTrashed, accountId, totalBytes } = body ?? {};
    const isTemplate = kind === 'template';
    const isFont = kind === 'font';
    if ((kind !== 'project' && !isTemplate && !isFont) ||
        (isTemplate ? !templateIdPattern.test(id ?? '') : isFont ? !fontIdPattern.test(id ?? '') : !uuid.test(id ?? '')) ||
        !uuid.test(revision ?? '') ||
        (base !== null && !uuid.test(base ?? '')) ||
        !Number.isInteger(totalBytes) || totalBytes <= 0 || totalBytes > maxProjectSize) {
      throw error(400, 'Invalid chunked upload request.');
    }
    if (accountId !== (await getAccount()).permissionId) throw error(409, 'The connected Google account changed.');
    const folders = await getSyncFolders();
    const folderId = isFont ? folders.fontsId : isTemplate ? folders.templatesId : folders.ebooksId;
    const matches = isFont
      ? await listFonts(folderId, id)
      : isTemplate ? await listTemplates(folderId, id) : await listProjects(folderId, id);
    if (matches.length > 1) {
      throw error(409, isFont
        ? 'This font has duplicate files on Drive.'
        : isTemplate ? 'This template has duplicate files on Drive.' : 'This project has duplicate files on Drive.');
    }
    const remote = matches[0];
    const existingRevision = remote?.appProperties?.revision ?? null;
    if (existingRevision === revision && remote?.trashed === false) {
      return { alreadySynced: true, revision };
    }
    if (existingRevision !== base || Boolean(remote?.trashed) !== Boolean(baseTrashed)) {
      throw error(409, isFont
        ? 'The Drive copy has changed. Your font changes are still saved on this device.'
        : isTemplate
          ? 'The Drive copy has changed. Your template edits are still saved on this device.'
          : 'The Drive copy has changed. Your edits are still saved on this device.');
    }
    const suffix = isFont ? '.ebookcraft-font.json' : isTemplate ? '.ebookcraft-template.json' : '.ebookcraft.json';
    const fallbackName = isFont ? 'Font' : isTemplate ? 'Untitled Template' : 'Untitled Book';
    const fileName = `${String(rawName || fallbackName).replace(/[\\/\x00-\x1f]/g, '_').slice(0, 170)} [${id.slice(0, 8)}]${suffix}`;
    const appProperties = isFont
      ? { format: fontTag, fontId: id, revision }
      : isTemplate
        ? { format: templateTag, templateId: id, revision }
        : { format: tag, projectId: id, revision };
    const location = await startResumableSession(remote, folderId, fileName, appProperties, totalBytes);
    const uploadToken = cipher.seal('upload', {
      sid: sessionId,
      location,
      totalBytes,
      revision,
      exp: Date.now() + 3600000,
    });
    return { alreadySynced: false, uploadToken, chunkSize: defaultChunkSize };
  }

  async function sendUploadChunk(request) {
    const sealed = request.headers['x-upload-token'];
    const payload = cipher.unseal('upload', typeof sealed === 'string' ? sealed : '');
    if (!payload || payload.sid !== sessionId || payload.exp < Date.now()) {
      throw error(400, 'Upload session expired. Retry syncing.');
    }
    const offset = Number(request.headers['x-upload-offset']);
    if (!Number.isInteger(offset) || offset < 0 || offset >= payload.totalBytes) {
      throw error(400, 'Invalid upload chunk offset.');
    }
    const chunk = await rawBody(request, maxChunkRequestBytes);
    const end = offset + chunk.length;
    if (chunk.length === 0 || end > payload.totalBytes ||
        (end < payload.totalBytes && chunk.length % resumableChunkGranularity !== 0)) {
      throw error(400, 'Invalid upload chunk size.');
    }
    const result = await fetchImpl(payload.location, {
      method: 'PUT',
      redirect: 'error',
      signal: AbortSignal.timeout(120000),
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': String(chunk.length),
        'Content-Range': `bytes ${offset}-${end - 1}/${payload.totalBytes}`,
      },
      body: chunk,
    });
    if (result.status === 308 && end < payload.totalBytes) {
      return { done: false, nextOffset: end };
    }
    if ((result.status === 200 || result.status === 201) && end === payload.totalBytes) {
      return { done: true, revision: payload.revision };
    }
    throw error(502, `Google Drive returned HTTP ${result.status} during chunked upload.`);
  }

  return async (request, response, url, origin, cookies) => {
    try {
      await loaded;
      hydrateRefreshTokenFromCookie(cookies);
      const path = url.pathname.slice('/api/drive'.length);
      const method = request.method;
      if (path === '/status' && method === 'GET') {
        return respond(response, 200, {
          configured: true,
          connected: Boolean(refreshToken),
          persistent: Boolean(persistentStore || useCookieTokenStore),
        });
      }
      if (path === '/connect' && method === 'POST') {
        const state = randomBytes(32).toString('base64url');
        const verifier = randomBytes(48).toString('base64url');
        const redirectUri = `${origin}/api/drive/callback`;
        const sealedState = cipher.seal('oauth', {
          sid: sessionId,
          state,
          verifier,
          redirectUri,
          exp: Date.now() + 300000,
        });
        const params = new URLSearchParams({
          client_id: clientId,
          redirect_uri: redirectUri,
          scope,
          state,
          response_type: 'code',
          access_type: 'offline',
          prompt: 'consent select_account',
          code_challenge_method: 'S256',
          code_challenge: createHash('sha256').update(verifier).digest('base64url'),
        });
        return respond(response, 200, { url: `https://accounts.google.com/o/oauth2/v2/auth?${params}` }, {
          'Set-Cookie': [
            driveCookie(sessionCookie, sessionId, 300, '/api/drive', origin),
            driveCookie(stateCookie, sealedState, 300, '/api/drive/callback', origin),
          ],
        });
      }
      if (path === '/callback' && method === 'GET') {
        const state = url.searchParams.get('state');
        const oauth = cipher.unseal('oauth', cookies.get(stateCookie));
        if (!state || !oauth || oauth.sid !== sessionId || oauth.state !== state ||
            oauth.exp < Date.now() || consumedStates.has(state)) {
          throw error(400, 'Google authorization expired. Start again from Project Library.');
        }
        consumedStates.add(state);
        if (consumedStates.size > 1000) consumedStates.clear();
        const { verifier, redirectUri } = oauth;
        const code = url.searchParams.get('code');
        const setCookies = [
          driveCookie(stateCookie, '', 0, '/api/drive/callback', origin),
          driveCookie(sessionCookie, code ? sessionId : '', code ? 31536000 : 0, '/api/drive', origin),
        ];
        if (code) {
          const result = await requestToken({ grant_type: 'authorization_code', code, redirect_uri: redirectUri, code_verifier: verifier });
          if (!result.refresh_token || !result.scope?.split(' ').includes(scope)) {
            throw error(401, 'Google did not grant ongoing access to app files.');
          }
          await persistentStore?.write(result.refresh_token);
          refreshToken = result.refresh_token;
          account = cachedFolder = undefined;
          updateToken(result);
          if (useCookieTokenStore) {
            const sealedToken = cipher.seal('token', { sid: sessionId, rt: result.refresh_token });
            setCookies.push(driveCookie(tokenCookie, sealedToken, 31536000, '/api/drive', origin));
          }
        } else if (useCookieTokenStore) {
          setCookies.push(driveCookie(tokenCookie, '', 0, '/api/drive', origin));
        }
        response.writeHead(303, {
          Location: code ? '/?drive=connected' : '/?drive=cancelled',
          'Cache-Control': 'no-store',
          'Set-Cookie': setCookies,
        }).end();
        if (!code) onDisconnect();
        return;
      }
      if (path === '/disconnect' && method === 'POST') {
        if (pendingWrites || folderLookup || tokenRequest) throw error(409, 'Wait for the current sync before disconnecting.');
        await persistentStore?.clear();
        refreshToken = accessToken = account = cachedFolder = undefined;
        onDisconnect();
        const clearCookies = [driveCookie(sessionCookie, '', 0, '/api/drive', origin)];
        if (useCookieTokenStore) clearCookies.push(driveCookie(tokenCookie, '', 0, '/api/drive', origin));
        return respond(response, 200, { connected: false }, { 'Set-Cookie': clearCookies });
      }
      if (path === '/files' && method === 'GET') {
        const user = await getAccount();
        const folders = await getSyncFolders(true);
        const [files, templates, fonts] = await Promise.all([
          listProjects(folders.ebooksId),
          listTemplates(folders.templatesId),
          listFonts(folders.fontsId),
        ]);
        return respond(response, 200, {
          user,
          folderId: folders.rootId,
          ebooksFolderId: folders.ebooksId,
          templatesFolderId: folders.templatesId,
          fontsFolderId: folders.fontsId,
          files,
          templates,
          fonts,
        });
      }
      if (path === '/uploads/start' && method === 'POST') {
        const user = await getAccount();
        const body = await jsonBody(request);
        const prefix = body?.kind === 'template' ? 'template:' : body?.kind === 'font' ? 'font:' : '';
        const lockKey = `${user.permissionId}:${prefix}${body?.id ?? ''}`;
        return respond(response, 200, await publish(lockKey, () => beginChunkedUpload(body)));
      }
      if (path === '/uploads/chunk' && method === 'PUT') {
        return respond(response, 200, await sendUploadChunk(request));
      }
      const fontMatch = /^\/fonts\/([\w-]+)$/.exec(path);
      if (fontMatch && fontIdPattern.test(fontMatch[1])) {
        const id = fontMatch[1];
        if (method === 'PUT') {
          const user = await getAccount();
          const body = await jsonBody(request);
          return respond(response, 200, await publish(`${user.permissionId}:font:${id}`, () => syncFont(id, body)));
        }
        if (method === 'GET') {
          const { fontsId } = await getSyncFolders();
          const matches = await listFonts(fontsId, id);
          if (matches.length !== 1 || matches[0].trashed || matches[0].appProperties.deleted === '1') {
            throw error(404, 'Font not available on Drive.');
          }
          const remote = matches[0];
          const data = await call(`${drive}/files/${encodeURIComponent(remote.id)}?alt=media`);
          return respond(response, 200, { ...data, revision: remote.appProperties.revision });
        }
        throw error(405, 'Method not allowed.');
      }
      const templateMatch = /^\/templates\/([\w-]+)$/.exec(path);
      if (templateMatch && templateIdPattern.test(templateMatch[1])) {
        const id = templateMatch[1];
        if (method === 'PUT') {
          const user = await getAccount();
          const body = await jsonBody(request);
          return respond(response, 200, await publish(`${user.permissionId}:template:${id}`, () => syncTemplate(id, body)));
        }
        if (method === 'GET') {
          const { templatesId } = await getSyncFolders();
          const matches = await listTemplates(templatesId, id);
          if (matches.length !== 1 || matches[0].trashed || matches[0].appProperties.deleted === '1') {
            throw error(404, 'Template not available on Drive.');
          }
          const remote = matches[0];
          const data = await call(`${drive}/files/${encodeURIComponent(remote.id)}?alt=media`);
          return respond(response, 200, { ...data, revision: remote.appProperties.revision });
        }
        throw error(405, 'Method not allowed.');
      }
      const match = /^\/projects\/([\da-f-]+)$/i.exec(path);
      if (!match || !uuid.test(match[1])) throw error(404, 'Drive route not found.');
      const id = match[1];
      if (method === 'PUT') {
        const user = await getAccount();
        const body = await jsonBody(request);
        return respond(response, 200, await publish(`${user.permissionId}:${id}`, () => syncProject(id, body)));
      }
      if (method === 'GET') {
        const { ebooksId } = await getSyncFolders();
        const matches = await listProjects(ebooksId, id);
        if (matches.length !== 1 || matches[0].trashed || matches[0].appProperties.deleted === '1') {
          throw error(404, 'Project not available on Drive.');
        }
        const remote = matches[0];
        const data = await call(`${drive}/files/${encodeURIComponent(remote.id)}?alt=media`);
        return respond(response, 200, { ...data, revision: remote.appProperties.revision });
      }
      throw error(405, 'Method not allowed.');
    } catch (problem) {
      const status = problem.status ?? 503;
      const headers = {};
      if (clearDeadCookieToken) {
        clearDeadCookieToken = false;
        headers['Set-Cookie'] = [
          driveCookie(sessionCookie, '', 0, '/api/drive', origin),
          driveCookie(tokenCookie, '', 0, '/api/drive', origin),
        ];
      }
      respond(response, status, { error: problem.status ? problem.message : 'Google Drive is temporarily unreachable.' }, headers);
    }
  };
}

module.exports = { createDriveHandler, resolveRequestOrigin };
