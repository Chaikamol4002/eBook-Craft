const assert = require('node:assert/strict');
const { createHash, randomUUID } = require('node:crypto');
const { createServer } = require('node:http');
const { test } = require('node:test');
const { createDriveHandler, resolveRequestOrigin } = require('../drive-server.cjs');

test('Drive OAuth and project lifecycle with a simulated Google API', async t => {
  const savedTokens = new Map();
  let file;
  let templateFile;
  let fontFile;
  let folder;
  let ebooksFolder;
  let templatesFolder;
  let fontsFolder;
  let folderCreations = 0;
  let ebooksFolderCreations = 0;
  let templatesFolderCreations = 0;
  let fontsFolderCreations = 0;
  let folderMoves = 0;
  let legacy;
  let appRootLegacy;
  const externalProject = {
    id: 'outside-file', parents: ['other-folder'], trashed: false,
    appProperties: { projectId: randomUUID(), revision: randomUUID(), format: 'ebook-craft-project-v1' },
  };
  let snapshot;
  let templateSnapshot;
  let fontSnapshot;
  let challenge;
  let refreshCount = 0;
  let uploadCount = 0;
  let templateUploadCount = 0;
  let fontUploadCount = 0;
  const accountId = 'test-permission-id';
  const tokenStore = sessionId => ({
    async read() { return savedTokens.get(sessionId); },
    async write(value) { savedTokens.set(sessionId, value); },
    async clear() { savedTokens.delete(sessionId); },
  });

  async function mockGoogle(address, options) {
    const url = new URL(address);
    if (url.hostname === 'oauth2.googleapis.com') {
      if (options.body.get('grant_type') === 'authorization_code') {
        assert.equal(options.body.get('code'), 'example-code');
        assert.equal(createHash('sha256').update(options.body.get('code_verifier')).digest('base64url'), challenge);
        return Response.json({ access_token: 'first', refresh_token: 'stored', expires_in: 3600, scope: 'https://www.googleapis.com/auth/drive.file' });
      }
      assert.equal(options.body.get('refresh_token'), 'stored');
      refreshCount++;
      return Response.json({ access_token: 'refreshed', expires_in: 3600 });
    }
    assert.match(options.headers.Authorization, /^Bearer (first|refreshed)$/);
    const method = options.method ?? 'GET';
    if (url.pathname === '/drive/v3/about') return Response.json({ user: { permissionId: accountId } });
    if (url.pathname === '/drive/v3/files') {
      if (method === 'POST') {
        const data = JSON.parse(options.body);
        assert.equal(data.mimeType, 'application/vnd.google-apps.folder');
        if (data.name === '.eBookCraft_data') {
          assert.deepEqual(data.parents, ['root']);
          folderCreations++;
          folder = { id: 'library-folder', ...data };
          return Response.json(folder);
        }
        if (data.name === 'eBooks') {
          assert.deepEqual(data.parents, ['library-folder']);
          ebooksFolderCreations++;
          ebooksFolder = { id: 'ebooks-folder', ...data };
          return Response.json(ebooksFolder);
        }
        if (data.name === 'templates') {
          assert.deepEqual(data.parents, ['library-folder']);
          templatesFolderCreations++;
          templatesFolder = { id: 'templates-folder', ...data };
          return Response.json(templatesFolder);
        }
        if (data.name === 'fonts') {
          assert.deepEqual(data.parents, ['library-folder']);
          fontsFolderCreations++;
          fontsFolder = { id: 'fonts-folder', ...data };
          return Response.json(fontsFolder);
        }
        throw new Error(`Unexpected folder creation: ${data.name}`);
      }
      const query = url.searchParams.get('q');
      const parent = query.match(/^'([^']+)' in parents/)?.[1];
      assert.ok(parent);
      if (query.includes("name = '.eBookCraft_data'")) return Response.json({ files: folder ? [folder] : [] });
      if (query.includes("name = 'eBooks'")) return Response.json({ files: ebooksFolder ? [ebooksFolder] : [] });
      if (query.includes("name = 'templates'")) return Response.json({ files: templatesFolder ? [templatesFolder] : [] });
      if (query.includes("name = 'fonts'")) return Response.json({ files: fontsFolder ? [fontsFolder] : [] });
      if (query.includes("value='ebook-craft-template-v1'")) {
        const templateId = query.match(/key='templateId' and value='([^']+)'/)?.[1];
        return Response.json({ files: [templateFile].filter(candidate =>
          candidate?.parents.includes(parent) && (!templateId || candidate.appProperties.templateId === templateId)) });
      }
      if (query.includes("value='ebook-craft-font-v1'")) {
        const fontId = query.match(/key='fontId' and value='([^']+)'/)?.[1];
        return Response.json({ files: [fontFile].filter(candidate =>
          candidate?.parents.includes(parent) && (!fontId || candidate.appProperties.fontId === fontId)) });
      }
      const projectId = query.match(/key='projectId' and value='([^']+)'/)?.[1];
      return Response.json({ files: [file, legacy, appRootLegacy, externalProject].filter(candidate =>
        candidate?.parents.includes(parent) && (!projectId || candidate.appProperties.projectId === projectId)) });
    }
    if (url.pathname === '/drive/v3/files/library-folder' && method === 'PATCH') {
      folder = { ...folder, ...JSON.parse(options.body) };
      return Response.json(folder);
    }
    if (url.pathname === '/drive/v3/files/legacy-file' && method === 'PATCH') {
      assert.equal(url.searchParams.get('removeParents'), 'root');
      assert.equal(url.searchParams.get('addParents'), ebooksFolder.id);
      assert.deepEqual(JSON.parse(options.body), {});
      legacy.parents = [ebooksFolder.id];
      folderMoves++;
      return Response.json(legacy);
    }
    if (url.pathname === '/drive/v3/files/app-root-legacy-file' && method === 'PATCH') {
      assert.equal(url.searchParams.get('removeParents'), folder.id);
      assert.equal(url.searchParams.get('addParents'), ebooksFolder.id);
      assert.deepEqual(JSON.parse(options.body), {});
      appRootLegacy.parents = [ebooksFolder.id];
      folderMoves++;
      return Response.json(appRootLegacy);
    }
    if (url.pathname.startsWith('/upload/drive/v3/files')) {
      if (url.searchParams.get('uploadType') === 'resumable') {
        file = { ...file, id: file?.id ?? 'google-file', trashed: false, ...JSON.parse(options.body) };
        assert.deepEqual(file.parents, [ebooksFolder.id]);
        return new Response(null, { headers: { Location: 'https://www.googleapis.com/upload/drive/v3/files?upload_id=test' } });
      }
      if (url.searchParams.get('upload_id')) {
        snapshot = JSON.parse(options.body);
        uploadCount++;
        return Response.json({ id: file.id });
      }
      const boundary = options.headers['Content-Type'].split('boundary=')[1];
      const [, metadataPart, contentPart] = options.body.split(`--${boundary}`);
      const meta = JSON.parse(metadataPart.split('\r\n\r\n')[1]);
      if (meta.appProperties?.format === 'ebook-craft-template-v1') {
        templateFile = { ...templateFile, id: templateFile?.id ?? 'google-template-file', trashed: false, ...meta };
        assert.deepEqual(templateFile.parents, [templatesFolder.id]);
        templateSnapshot = JSON.parse(contentPart.split('\r\n\r\n')[1]);
        templateUploadCount++;
        return Response.json({ id: templateFile.id });
      }
      if (meta.appProperties?.format === 'ebook-craft-font-v1') {
        fontFile = { ...fontFile, id: fontFile?.id ?? 'google-font-file', trashed: false, ...meta };
        assert.deepEqual(fontFile.parents, [fontsFolder.id]);
        fontSnapshot = JSON.parse(contentPart.split('\r\n\r\n')[1]);
        fontUploadCount++;
        return Response.json({ id: fontFile.id });
      }
      file = { ...file, id: file?.id ?? 'google-file', trashed: false, ...meta };
      assert.deepEqual(file.parents, [ebooksFolder.id]);
      snapshot = JSON.parse(contentPart.split('\r\n\r\n')[1]);
      uploadCount++;
      return Response.json({ id: file.id });
    }
    if (url.pathname === '/drive/v3/files/google-file' && method === 'PATCH') {
      file = { ...file, ...JSON.parse(options.body) };
      return Response.json(file);
    }
    if (url.pathname === '/drive/v3/files/google-template-file' && method === 'PATCH') {
      templateFile = { ...templateFile, ...JSON.parse(options.body) };
      return Response.json(templateFile);
    }
    if (url.pathname === '/drive/v3/files/google-font-file' && method === 'PATCH') {
      fontFile = { ...fontFile, ...JSON.parse(options.body) };
      return Response.json(fontFile);
    }
    if (url.pathname === '/drive/v3/files/google-file' && url.searchParams.get('alt') === 'media') return Response.json(snapshot);
    if (url.pathname === '/drive/v3/files/google-template-file' && url.searchParams.get('alt') === 'media') return Response.json(templateSnapshot);
    if (url.pathname === '/drive/v3/files/google-font-file' && url.searchParams.get('alt') === 'media') return Response.json(fontSnapshot);
    throw new Error(`Unexpected mock request: ${method} ${url.pathname}`);
  }

  const options = { clientId: 'test-client', clientSecret: 'test-secret', fetchImpl: mockGoogle, tokenStore };
  let handler = createDriveHandler(options);
  const server = createServer((req, res) => handler(req, res, new URL(req.url, origin), origin));
  t.after(() => server.close());
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;

  function browser() {
    const cookies = new Map();
    const send = async (path, method = 'GET', data) => {
      const response = await fetch(`${origin}/api/drive/${path}`, {
        method, redirect: 'manual',
        headers: { 'X-eBook-Drive': '1', Origin: origin, 'Content-Type': 'application/json',
          Cookie: [...cookies.values()].join('; ') },
        body: data && JSON.stringify(data),
      });
      for (const header of response.headers.getSetCookie()) {
        const cookie = header.split(';')[0];
        const name = cookie.split('=')[0];
        if (header.includes('Max-Age=0;')) cookies.delete(name);
        else cookies.set(name, cookie);
      }
      return { status: response.status, body: response.status === 303 ? null : await response.json(), headers: response.headers };
    };
    return send;
  }

  const api = browser();
  const second = browser();
  assert.equal((await api('status')).body.connected, false);
  async function connect(target, other) {
    const oauth = await target('connect', 'POST');
    const google = new URL(oauth.body.url);
    const state = google.searchParams.get('state');
    challenge = google.searchParams.get('code_challenge');
    assert.equal(google.searchParams.get('access_type'), 'offline');
    assert.equal(google.searchParams.get('prompt'), 'consent select_account');
    assert.match(oauth.headers.getSetCookie()[0], /HttpOnly.*SameSite=Lax/);
    const callback = `callback?state=${state}&code=example-code`;
    assert.equal((await other(callback)).status, 400);
    assert.equal((await target(callback)).status, 303);
    assert.equal((await target('status')).body.connected, true);
  }

  await connect(api, second);
  assert.equal(savedTokens.size, 1);
  assert.equal((await second('status')).body.connected, false);
  assert.equal((await second('files')).status, 401);
  assert.equal((await fetch(`${origin}/api/drive/files`)).status, 403);
  await connect(second, api);
  assert.equal(savedTokens.size, 2);

  const legacyId = randomUUID();
  const legacyRevision = randomUUID();
  const appRootLegacyId = randomUUID();
  const appRootLegacyRevision = randomUUID();
  legacy = { id: 'legacy-file', parents: ['root'], name: 'Legacy', trashed: false,
    appProperties: { projectId: legacyId, revision: legacyRevision, format: 'ebook-craft-project-v1' } };
  appRootLegacy = { id: 'app-root-legacy-file', parents: ['library-folder'], name: 'App Root Legacy', trashed: false,
    appProperties: { projectId: appRootLegacyId, revision: appRootLegacyRevision, format: 'ebook-craft-project-v1' } };
  const initialLists = await Promise.all([api('files'), second('files')]);
  for (const result of initialLists) {
    assert.equal(result.status, 200);
    assert.equal(result.body.folderId, 'library-folder');
    assert.equal(result.body.ebooksFolderId, 'ebooks-folder');
    assert.equal(result.body.templatesFolderId, 'templates-folder');
    assert.equal(result.body.fontsFolderId, 'fonts-folder');
    assert.deepEqual(result.body.files.map(project => project.appProperties.projectId).sort(), [appRootLegacyId, legacyId].sort());
    assert.deepEqual(result.body.templates, []);
    assert.deepEqual(result.body.fonts, []);
  }
  assert.equal(folderCreations, 1);
  assert.equal(ebooksFolderCreations, 1);
  assert.equal(templatesFolderCreations, 1);
  assert.equal(fontsFolderCreations, 1);
  assert.equal(folderMoves, 2);
  assert.equal(initialLists[0].body.files.find(project => project.appProperties.projectId === legacyId).appProperties.revision, legacyRevision);
  assert.equal((await api(`projects/${externalProject.appProperties.projectId}`)).status, 404);

  const id = randomUUID();
  const original = randomUUID();
  const edit = randomUUID();
  const trash = randomUUID();
  const restored = randomUUID();
  const change = (revision, base, content, trashed = false, baseTrashed = false) => api(`projects/${id}`, 'PUT', {
    revision, base, baseTrashed, trashed, accountId,
    project: { id, state: { chapters: [{ content }] } },
    meta: { id, name: 'Sample project', trashedAt: null, tags: [] },
  });

  assert.equal((await change(original, null, 'First draft')).status, 200);
  assert.equal((await change(original, null, 'First draft')).status, 200);
  assert.equal(uploadCount, 1);
  assert.equal((await change(edit, original, 'Edited draft')).status, 200);
  assert.equal((await change(randomUUID(), original, 'Stale draft')).status, 409);
  assert.equal((await api(`projects/${id}`)).body.project.state.chapters[0].content, 'Edited draft');
  assert.equal((await change(trash, edit, '', true)).status, 200);
  assert.equal(file.trashed, true);
  assert.equal((await api(`projects/${id}`)).status, 404);
  assert.equal((await change(restored, trash, 'Restored draft', false, true)).status, 200);
  assert.equal(file.trashed, false);
  const large = 'x'.repeat(6 * 1024 * 1024);
  assert.equal((await change(randomUUID(), restored, large)).status, 200);
  assert.equal(snapshot.project.state.chapters[0].content.length, large.length);

  const tplId = randomUUID();
  const tplOriginal = randomUUID();
  const tplEdit = randomUUID();
  const tplDelete = randomUUID();
  const changeTemplate = (revision, base, css, trashed = false, baseTrashed = false) => api(`templates/${tplId}`, 'PUT', {
    revision, base, baseTrashed, trashed, accountId,
    template: trashed ? null : { id: tplId, name: 'Thai Novel', css, fonts: [], images: [], chapterHtml: '<h1>{{title}}</h1>' },
  });
  assert.equal((await changeTemplate(tplOriginal, null, 'body { font-size: 1em; }')).status, 200);
  assert.equal((await changeTemplate(tplOriginal, null, 'body { font-size: 1em; }')).status, 200);
  assert.equal(templateUploadCount, 1);
  assert.equal((await changeTemplate(tplEdit, tplOriginal, 'body { font-size: 1.1em; }')).status, 200);
  assert.equal((await changeTemplate(randomUUID(), tplOriginal, 'stale')).status, 409);
  assert.equal((await api(`templates/${tplId}`)).body.template.css, 'body { font-size: 1.1em; }');
  assert.deepEqual((await api('files')).body.templates.map(item => item.appProperties.templateId), [tplId]);
  assert.equal((await changeTemplate(tplDelete, tplEdit, '', true)).status, 200);
  assert.equal(templateFile.trashed, true);
  assert.equal((await api(`templates/${tplId}`)).status, 404);

  const fntId = randomUUID();
  const fntOriginal = randomUUID();
  const fntEdit = randomUUID();
  const fntDelete = randomUUID();
  const changeFont = (revision, base, data, trashed = false, baseTrashed = false) => api(`fonts/${fntId}`, 'PUT', {
    revision, base, baseTrashed, trashed, accountId,
    font: trashed ? null : { id: fntId, name: 'CustomSarabun', fileName: 'CustomSarabun.ttf', data, type: 'font/ttf' },
  });
  assert.equal((await changeFont(fntOriginal, null, 'AAEAAA==')).status, 200);
  assert.equal((await changeFont(fntOriginal, null, 'AAEAAA==')).status, 200);
  assert.equal(fontUploadCount, 1);
  assert.equal((await changeFont(fntEdit, fntOriginal, 'BBFBBB==')).status, 200);
  assert.equal((await changeFont(randomUUID(), fntOriginal, 'stale')).status, 409);
  assert.equal((await api(`fonts/${fntId}`)).body.font.data, 'BBFBBB==');
  assert.deepEqual((await api('files')).body.fonts.map(item => item.appProperties.fontId), [fntId]);
  assert.equal((await changeFont(fntDelete, fntEdit, '', true)).status, 200);
  assert.equal(fontFile.trashed, true);
  assert.equal((await api(`fonts/${fntId}`)).status, 404);

  handler = createDriveHandler(options);
  assert.equal((await api('files')).body.files[0].id, 'google-file');
  assert.equal(folderCreations, 1);
  assert.equal(ebooksFolderCreations, 1);
  assert.equal(templatesFolderCreations, 1);
  // Moving a migrated file out later must not re-import it on another server start.
  legacy.parents = ['root'];
  appRootLegacy.parents = ['library-folder'];
  const afterMove = await api('files');
  assert.deepEqual(afterMove.body.files.map(project => project.id), ['google-file']);
  assert.equal(folderMoves, 2);
  assert.equal(refreshCount, 1);
  const disconnect = await api('disconnect', 'POST');
  assert.equal(disconnect.body.connected, false);
  assert.match(disconnect.headers.getSetCookie()[0], /Max-Age=0;/);
  assert.equal((await api('status')).body.connected, false);
  assert.equal((await second('status')).body.connected, true);
  assert.equal((await second('files')).body.files[0].id, 'google-file');
  assert.equal(savedTokens.size, 1);
});

test('Stateless serverless cookie sessions, chunked resumable upload, and origin resolution', async t => {
  assert.equal(
    resolveRequestOrigin({ headers: { 'x-forwarded-host': 'ebook-craft.vercel.app', 'x-forwarded-proto': 'https' } }, ''),
    'https://ebook-craft.vercel.app',
  );
  assert.equal(
    resolveRequestOrigin({ headers: { host: '127.0.0.1:4174' } }, ''),
    'http://127.0.0.1:4174',
  );
  assert.equal(
    resolveRequestOrigin({ headers: { 'x-forwarded-host': 'ebook-craft.vercel.app', 'x-forwarded-proto': 'http' } }, ''),
    null,
  );

  let challenge;
  let rootFolder;
  let ebooksFolder;
  let templatesFolder;
  let fontsSubFolder;
  let uploadedFile;
  const uploadChunks = [];
  let expectedUploadSize = 0;

  async function mockGoogle(address, options) {
    const url = new URL(address);
    if (url.hostname === 'oauth2.googleapis.com') {
      if (options.body.get('grant_type') === 'authorization_code') {
        assert.equal(createHash('sha256').update(options.body.get('code_verifier')).digest('base64url'), challenge);
        return Response.json({
          access_token: 'stateless-access',
          refresh_token: 'stateless-refresh',
          expires_in: 3600,
          scope: 'https://www.googleapis.com/auth/drive.file',
        });
      }
      assert.equal(options.body.get('refresh_token'), 'stateless-refresh');
      return Response.json({ access_token: 'stateless-refreshed', expires_in: 3600 });
    }
    const method = options.method ?? 'GET';
    if (url.pathname === '/drive/v3/about') {
      return Response.json({ user: { permissionId: 'serverless-user' } });
    }
    if (url.pathname === '/drive/v3/files') {
      if (method === 'POST') {
        const data = JSON.parse(options.body);
        if (data.name === '.eBookCraft_data') {
          rootFolder = { id: 'root-folder', ...data };
          return Response.json(rootFolder);
        }
        if (data.name === 'eBooks') {
          ebooksFolder = { id: 'ebooks-sub', ...data };
          return Response.json(ebooksFolder);
        }
        if (data.name === 'templates') {
          templatesFolder = { id: 'templates-sub', ...data };
          return Response.json(templatesFolder);
        }
        if (data.name === 'fonts') {
          fontsSubFolder = { id: 'fonts-sub', ...data };
          return Response.json(fontsSubFolder);
        }
      }
      const query = url.searchParams.get('q');
      if (query.includes("name = '.eBookCraft_data'")) return Response.json({ files: rootFolder ? [rootFolder] : [] });
      if (query.includes("name = 'eBooks'")) return Response.json({ files: ebooksFolder ? [ebooksFolder] : [] });
      if (query.includes("name = 'templates'")) return Response.json({ files: templatesFolder ? [templatesFolder] : [] });
      if (query.includes("name = 'fonts'")) return Response.json({ files: fontsSubFolder ? [fontsSubFolder] : [] });
      if (query.includes("value='ebook-craft-template-v1'")) return Response.json({ files: [] });
      if (query.includes("value='ebook-craft-font-v1'")) return Response.json({ files: [] });
      const parent = query.match(/^'([^']+)' in parents/)?.[1];
      return Response.json({ files: uploadedFile && uploadedFile.parents.includes(parent) ? [uploadedFile] : [] });
    }
    if (url.pathname === '/drive/v3/files/root-folder' && method === 'PATCH') {
      rootFolder = { ...rootFolder, ...JSON.parse(options.body) };
      return Response.json(rootFolder);
    }
    if (url.pathname.startsWith('/upload/drive/v3/files')) {
      if (url.searchParams.get('uploadType') === 'resumable') {
        expectedUploadSize = Number(options.headers['X-Upload-Content-Length']);
        uploadChunks.length = 0;
        uploadedFile = { id: 'chunked-google-file', trashed: false, ...JSON.parse(options.body) };
        return new Response(null, {
          headers: { Location: 'https://www.googleapis.com/upload/drive/v3/files?upload_id=chunked-session' },
        });
      }
      if (url.searchParams.get('upload_id') === 'chunked-session') {
        const range = options.headers['Content-Range'];
        assert.match(range, /^bytes \d+-\d+\/\d+$/);
        const buf = Buffer.from(options.body);
        uploadChunks.push(buf);
        const received = uploadChunks.reduce((sum, part) => sum + part.length, 0);
        if (received < expectedUploadSize) {
          return new Response(null, { status: 308 });
        }
        assert.equal(received, expectedUploadSize);
        return Response.json({ id: uploadedFile.id });
      }
    }
    if (url.pathname === '/drive/v3/files/chunked-google-file' && url.searchParams.get('alt') === 'media') {
      return Response.json(JSON.parse(Buffer.concat(uploadChunks).toString('utf8')));
    }
    throw new Error(`Unexpected stateless mock request: ${method} ${url.pathname}`);
  }

  const handlerOptions = {
    clientId: 'vercel-client',
    clientSecret: 'vercel-secret',
    sessionSecret: 'dedicated-32-byte-session-secret-key!!',
    fetchImpl: mockGoogle,
  };
  // Simulate Vercel cold start on every single HTTP request (no shared memory across requests).
  const server = createServer((req, res) => {
    const freshHandler = createDriveHandler(handlerOptions);
    return freshHandler(req, res, new URL(req.url, origin), origin);
  });
  t.after(() => server.close());
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const origin = `http://127.0.0.1:${server.address().port}`;

  const cookies = new Map();
  async function callApi(path, method = 'GET', body, extraHeaders = {}) {
    const isRaw = Buffer.isBuffer(body) || body instanceof Uint8Array;
    const response = await fetch(`${origin}/api/drive/${path}`, {
      method,
      redirect: 'manual',
      headers: {
        'X-eBook-Drive': '1',
        Origin: origin,
        ...(body !== undefined && !isRaw ? { 'Content-Type': 'application/json' } : {}),
        Cookie: [...cookies.values()].join('; '),
        ...extraHeaders,
      },
      body: body === undefined ? undefined : (isRaw ? body : JSON.stringify(body)),
    });
    for (const header of response.headers.getSetCookie()) {
      const cookie = header.split(';')[0];
      const name = cookie.split('=')[0];
      if (header.includes('Max-Age=0;')) cookies.delete(name);
      else cookies.set(name, cookie);
    }
    return {
      status: response.status,
      body: response.status === 303 ? null : await response.json(),
    };
  }

  const oauth = await callApi('connect', 'POST');
  const googleUrl = new URL(oauth.body.url);
  const state = googleUrl.searchParams.get('state');
  challenge = googleUrl.searchParams.get('code_challenge');

  // Tampering with the encrypted state cookie must fail even across cold starts.
  const validStateCookie = cookies.get('ebook_drive_state');
  cookies.set('ebook_drive_state', `${validStateCookie}tampered`);
  assert.equal((await callApi(`callback?state=${state}&code=code-1`)).status, 400);

  cookies.set('ebook_drive_state', validStateCookie);
  assert.equal((await callApi(`callback?state=${state}&code=code-1`)).status, 303);
  assert.ok(cookies.has('ebook_drive_token'));

  const statusAfterConnect = await callApi('status');
  assert.equal(statusAfterConnect.body.connected, true);
  assert.equal(statusAfterConnect.body.persistent, true);

  const projectId = randomUUID();
  const revision = randomUUID();
  const largeChapter = 'กขคง'.repeat(800000); // > 3.5 MB UTF-8
  const fullPayload = Buffer.from(JSON.stringify({
    format: 'ebook-craft-project-v1',
    project: { id: projectId, state: { chapters: [{ content: largeChapter }] } },
    meta: { id: projectId, name: 'Chunked Book', trashedAt: null, tags: [] },
  }), 'utf8');

  const started = await callApi('uploads/start', 'POST', {
    kind: 'project',
    id: projectId,
    name: 'Chunked Book',
    revision,
    base: null,
    baseTrashed: false,
    accountId: 'serverless-user',
    totalBytes: fullPayload.length,
  });
  assert.equal(started.status, 200);
  assert.equal(started.body.alreadySynced, false);
  assert.ok(started.body.uploadToken);

  let offset = 0;
  let finished = false;
  while (offset < fullPayload.length) {
    const slice = fullPayload.subarray(offset, Math.min(fullPayload.length, offset + started.body.chunkSize));
    const res = await callApi('uploads/chunk', 'PUT', slice, {
      'Content-Type': 'application/octet-stream',
      'X-Upload-Token': started.body.uploadToken,
      'X-Upload-Offset': String(offset),
    });
    assert.equal(res.status, 200);
    if (res.body.done) {
      finished = true;
      assert.equal(res.body.revision, revision);
      break;
    }
    offset = res.body.nextOffset;
  }
  assert.equal(finished, true);
  assert.ok(uploadChunks.length >= 2);

  const fetched = await callApi(`projects/${projectId}`);
  assert.equal(fetched.status, 200);
  assert.equal(fetched.body.project.state.chapters[0].content.length, largeChapter.length);

  // Tampering with token cookie disconnects cleanly.
  const validTokenCookie = cookies.get('ebook_drive_token');
  cookies.set('ebook_drive_token', `${validTokenCookie}bad`);
  assert.equal((await callApi('status')).body.connected, false);
  cookies.set('ebook_drive_token', validTokenCookie);

  const disconnected = await callApi('disconnect', 'POST');
  assert.equal(disconnected.body.connected, false);
  assert.equal(cookies.has('ebook_drive_token'), false);
  assert.equal((await callApi('status')).body.connected, false);
});
