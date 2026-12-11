import { t as database } from './projectDatabase.js';

interface RemoteFile {
  name: string;
  trashed: boolean;
  appProperties: { projectId: string; revision: string; deleted?: string };
}

interface RemoteTemplateFile {
  name: string;
  trashed: boolean;
  appProperties: { templateId: string; revision: string; deleted?: string };
}

interface RemoteFontFile {
  name: string;
  trashed: boolean;
  appProperties: { fontId: string; revision: string; deleted?: string };
}

interface DriveStatus {
  configured: boolean;
  connected: boolean;
  phase: 'checking' | 'idle' | 'syncing' | 'saved' | 'waiting';
  pending: number;
  projectCopies: ReadonlyMap<string, { hasPendingChanges: boolean }>;
  message?: string;
  lastSync?: number;
  folderId?: string;
}

interface DriveSyncEntry {
  id: string;
  base: string | null;
  baseTrashed: boolean;
  revision: string | null;
}

interface Snapshot {
  format: string;
  revision: string;
  project: { id: string; state: { chapters: unknown[] }; updatedAt: number };
  meta: { id: string; trashedAt: number | null; name: string; tags: unknown[] };
}

interface TemplateSnapshot {
  format: string;
  revision: string;
  template: { id: string; name: string; css: string; [key: string]: unknown };
}

interface FontSnapshot {
  format: string;
  revision: string;
  font: { id: string; name: string; fileName: string; data: string; type?: string; [key: string]: unknown };
}

let status: DriveStatus = { configured: false, connected: false, phase: 'checking', pending: 0, projectCopies: new Map() };
const chunkUploadThreshold = 3 * 1024 * 1024;
const textEncoder = new TextEncoder();
const listeners = new Set<() => void>();
let running: Promise<void> | undefined;
let canPullProject = (_id: string) => true;

export function setDrivePullGuard(guard: (id: string) => boolean) {
  canPullProject = guard;
  return () => {
    if (canPullProject === guard) canPullProject = () => true;
  };
}

function update(next: Partial<DriveStatus>) {
  status = { ...status, ...next };
  for (const listener of listeners) listener();
}

async function request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
  const response = await fetch(`/api/drive/${path}`, {
    method,
    cache: 'no-store',
    signal: AbortSignal.timeout(140000),
    headers: { 'X-eBook-Drive': '1', ...(body === undefined ? {} : { 'Content-Type': 'application/json' }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const value = await response.json().catch(() => null);
  if (!response.ok || !value) throw Object.assign(new Error(value?.error ?? 'Google Drive sync is unavailable.'), { status: response.status });
  return value as T;
}

async function uploadChunkedSnapshot(options: {
  kind: 'project' | 'template' | 'font';
  id: string;
  name: string;
  revision: string;
  base: string | null;
  baseTrashed: boolean;
  accountId: string;
  bytes: Uint8Array;
}): Promise<{ revision: string }> {
  const start = await request<{ alreadySynced: boolean; revision?: string; uploadToken?: string; chunkSize?: number }>(
    'uploads/start',
    'POST',
    {
      kind: options.kind,
      id: options.id,
      name: options.name,
      revision: options.revision,
      base: options.base,
      baseTrashed: options.baseTrashed,
      accountId: options.accountId,
      totalBytes: options.bytes.byteLength,
    },
  );
  if (start.alreadySynced) return { revision: start.revision ?? options.revision };
  if (!start.uploadToken || !start.chunkSize) throw new Error('Could not initialize chunked upload.');
  let offset = 0;
  while (offset < options.bytes.byteLength) {
    const end = Math.min(options.bytes.byteLength, offset + start.chunkSize);
    const slice = options.bytes.slice(offset, end);
    const response = await fetch('/api/drive/uploads/chunk', {
      method: 'PUT',
      cache: 'no-store',
      signal: AbortSignal.timeout(140000),
      headers: {
        'X-eBook-Drive': '1',
        'X-Upload-Token': start.uploadToken,
        'X-Upload-Offset': String(offset),
        'Content-Type': 'application/octet-stream',
      },
      body: slice,
    });
    const value = await response.json().catch(() => null);
    if (!response.ok || !value) {
      throw Object.assign(new Error(value?.error ?? 'Google Drive chunk upload failed.'), { status: response.status });
    }
    if (value.done) return { revision: value.revision ?? options.revision };
    offset = typeof value.nextOffset === 'number' ? value.nextOffset : end;
  }
  return { revision: options.revision };
}

async function sync() {
  try {
    const connection = await request<{ configured: boolean; connected: boolean }>('status');
    update({ ...connection, message: undefined, phase: connection.connected ? 'syncing' : 'idle' });
    if (!connection.connected) {
      if (status.projectCopies.size) update({ projectCopies: new Map() });
      return;
    }

    const { user, folderId, files, templates: remoteTemplates = [], fonts: remoteFonts = [] } = await request<{
      user: { permissionId: string };
      folderId?: string;
      files: RemoteFile[];
      templates?: RemoteTemplateFile[];
      fonts?: RemoteFontFile[];
    }>('files');
    await database.initializeDriveSync(user.permissionId);
    update({ folderId });
    const entries: DriveSyncEntry[] = await database.getDriveSyncEntries();
    const local = new Map(entries.map(entry => [entry.id, entry]));
    const copies = new Map(files.filter(file => !file.trashed).map(file => [
      file.appProperties.projectId, file.appProperties.revision,
    ]));
    const publishCopies = (current: Map<string, DriveSyncEntry>) => update({
      projectCopies: new Map([...copies].map(([id, revision]) => [id, {
        hasPendingChanges: Boolean(current.get(id)?.revision) ||
          (current.has(id) && current.get(id)?.base !== revision),
      }])),
    });
    publishCopies(local);
    const issues: string[] = [];
    const changedProjects = new Set<string>();
    const folderProjects = new Set(files.filter(file => file.appProperties.deleted !== '1').map(file => file.appProperties.projectId));

    for (const entry of local.values()) {
      if (!entry.revision) continue;
      const snapshot = await database.getDriveSyncSnapshot(entry.id);
      if (!snapshot.entry?.revision) continue;
      const trashed = !snapshot.project || snapshot.meta?.trashedAt != null;
      try {
        let revision: string | null;
        const encoded = !trashed
          ? textEncoder.encode(JSON.stringify({ format: 'ebook-craft-project-v1', project: snapshot.project, meta: snapshot.meta }))
          : null;
        if (encoded && encoded.byteLength > chunkUploadThreshold) {
          ({ revision } = await uploadChunkedSnapshot({
            kind: 'project',
            id: entry.id,
            name: snapshot.meta?.name ?? 'Untitled Book',
            revision: snapshot.entry.revision,
            base: snapshot.entry.base,
            baseTrashed: snapshot.entry.baseTrashed ?? false,
            accountId: user.permissionId,
            bytes: encoded,
          }));
        } else {
          ({ revision } = await request<{ revision: string | null }>(`projects/${entry.id}`, 'PUT', {
            trashed,
            project: snapshot.project,
            meta: snapshot.meta,
            base: snapshot.entry.base,
            baseTrashed: snapshot.entry.baseTrashed ?? false,
            revision: snapshot.entry.revision,
            accountId: user.permissionId,
          }));
        }
        await database.acknowledgeDriveSync(entry.id, snapshot.entry.revision, revision, revision !== null && trashed);
        if (snapshot.project && revision) folderProjects.add(entry.id);
        else folderProjects.delete(entry.id);
        if (trashed || !revision) copies.delete(entry.id);
        else copies.set(entry.id, revision);
      } catch (problem) {
        if ((problem as { status?: number }).status !== 409) throw problem;
        issues.push(`${snapshot.meta?.name ?? 'Project'}: ${message(problem)}`);
      }
    }

    for (const file of files) {
      const { projectId, revision } = file.appProperties;
      if (file.appProperties.deleted === '1') continue;
      const entry = local.get(projectId);
      // The list was fetched before the uploads above. Ignore anything we just attempted to push.
      if (entry?.revision) continue;
      const snapshot = await database.getDriveSyncSnapshot(projectId);
      if (snapshot.entry?.revision || (!entry && snapshot.project)) continue;
      const localTrashed = snapshot.meta?.trashedAt != null;
      if (entry?.base === revision && localTrashed === file.trashed) continue;
      const canApply = () => canPullProject(projectId);
      if (!canApply()) {
        issues.push(`${file.name}: Drive changes are waiting while this book has unsaved edits.`);
        continue;
      }
      try {
        if (file.trashed) {
          if (entry && await database.applyDriveTrash(projectId, revision, canApply)) changedProjects.add(projectId);
          continue;
        }
        const data = await request<Snapshot>(`projects/${projectId}`);
        if (data.format !== 'ebook-craft-project-v1' || data.project?.id !== projectId || data.meta?.id !== projectId ||
            !Array.isArray(data.project.state?.chapters) || !Array.isArray(data.meta.tags) || typeof data.meta.name !== 'string' || data.revision !== revision) {
          throw new Error('Invalid or changed Drive project data.');
        }
        if (await database.importDriveSnapshot(data.project, { ...data.meta, trashedAt: null }, revision, canApply)) {
          changedProjects.add(projectId);
        }
      } catch (problem) {
        issues.push(`${file.name}: ${message(problem)}`);
      }
    }

    if (folderId) {
      for (const id of await database.reconcileDriveFolder(folderProjects, canPullProject)) changedProjects.add(id);
    }

    const templateEntries: DriveSyncEntry[] = await database.getDriveTemplateSyncEntries();
    const localTemplates = new Map(templateEntries.map(entry => [entry.id, entry]));
    const changedTemplates = new Set<string>();

    for (const entry of localTemplates.values()) {
      if (!entry.revision) continue;
      const snapshot = await database.getDriveTemplateSyncSnapshot(entry.id);
      if (!snapshot.entry?.revision) continue;
      const trashed = !snapshot.template;
      try {
        let revision: string | null;
        const encoded = !trashed
          ? textEncoder.encode(JSON.stringify({ format: 'ebook-craft-template-v1', template: snapshot.template }))
          : null;
        if (encoded && encoded.byteLength > chunkUploadThreshold) {
          ({ revision } = await uploadChunkedSnapshot({
            kind: 'template',
            id: entry.id,
            name: snapshot.template?.name ?? 'Untitled Template',
            revision: snapshot.entry.revision,
            base: snapshot.entry.base,
            baseTrashed: snapshot.entry.baseTrashed ?? false,
            accountId: user.permissionId,
            bytes: encoded,
          }));
        } else {
          ({ revision } = await request<{ revision: string | null }>(`templates/${encodeURIComponent(entry.id)}`, 'PUT', {
            trashed,
            template: snapshot.template ?? null,
            base: snapshot.entry.base,
            baseTrashed: snapshot.entry.baseTrashed ?? false,
            revision: snapshot.entry.revision,
            accountId: user.permissionId,
          }));
        }
        await database.acknowledgeDriveTemplateSync(entry.id, snapshot.entry.revision, revision, revision !== null && trashed);
      } catch (problem) {
        if ((problem as { status?: number }).status !== 409) throw problem;
        issues.push(`${snapshot.template?.name ?? 'Template'}: ${message(problem)}`);
      }
    }

    for (const file of remoteTemplates) {
      const { templateId, revision } = file.appProperties;
      const entry = localTemplates.get(templateId);
      if (entry?.revision) continue;
      const snapshot = await database.getDriveTemplateSyncSnapshot(templateId);
      if (snapshot.entry?.revision || (!entry && snapshot.template)) continue;
      const localDeleted = !snapshot.template;
      const remoteDeleted = file.trashed || file.appProperties.deleted === '1';
      if (entry?.base === revision && localDeleted === remoteDeleted) continue;
      try {
        if (remoteDeleted) {
          if (entry && await database.applyDriveTemplateDelete(templateId, revision)) changedTemplates.add(templateId);
          continue;
        }
        const data = await request<TemplateSnapshot>(`templates/${encodeURIComponent(templateId)}`);
        if (data.format !== 'ebook-craft-template-v1' || data.template?.id !== templateId ||
            typeof data.template.name !== 'string' || typeof data.template.css !== 'string' || data.revision !== revision) {
          throw new Error('Invalid or changed Drive template data.');
        }
        if (await database.importDriveTemplateSnapshot(data.template, revision)) {
          changedTemplates.add(templateId);
        }
      } catch (problem) {
        issues.push(`${file.name}: ${message(problem)}`);
      }
    }

    if (changedProjects.size) {
      window.dispatchEvent(new CustomEvent('ebook-drive-library-updated', { detail: [...changedProjects] }));
    }
    if (changedTemplates.size) {
      window.dispatchEvent(new CustomEvent('ebook-drive-templates-updated', { detail: [...changedTemplates] }));
    }

    const fontEntries: DriveSyncEntry[] = await database.getDriveFontSyncEntries();
    const localFonts = new Map(fontEntries.map(entry => [entry.id, entry]));
    const changedFonts = new Set<string>();

    for (const entry of localFonts.values()) {
      if (!entry.revision) continue;
      const snapshot = await database.getDriveFontSyncSnapshot(entry.id);
      if (!snapshot.entry?.revision) continue;
      const trashed = !snapshot.font;
      try {
        let revision: string | null;
        const encoded = !trashed
          ? textEncoder.encode(JSON.stringify({ format: 'ebook-craft-font-v1', font: snapshot.font }))
          : null;
        if (encoded && encoded.byteLength > chunkUploadThreshold) {
          ({ revision } = await uploadChunkedSnapshot({
            kind: 'font',
            id: entry.id,
            name: snapshot.font?.fileName ?? snapshot.font?.name ?? 'Font',
            revision: snapshot.entry.revision,
            base: snapshot.entry.base,
            baseTrashed: snapshot.entry.baseTrashed ?? false,
            accountId: user.permissionId,
            bytes: encoded,
          }));
        } else {
          ({ revision } = await request<{ revision: string | null }>(`fonts/${encodeURIComponent(entry.id)}`, 'PUT', {
            trashed,
            font: snapshot.font ?? null,
            base: snapshot.entry.base,
            baseTrashed: snapshot.entry.baseTrashed ?? false,
            revision: snapshot.entry.revision,
            accountId: user.permissionId,
          }));
        }
        await database.acknowledgeDriveFontSync(entry.id, snapshot.entry.revision, revision, revision !== null && trashed);
      } catch (problem) {
        if ((problem as { status?: number }).status !== 409) throw problem;
        issues.push(`${snapshot.font?.fileName ?? 'Font'}: ${message(problem)}`);
      }
    }

    for (const file of remoteFonts) {
      const { fontId, revision } = file.appProperties;
      const entry = localFonts.get(fontId);
      if (entry?.revision) continue;
      const snapshot = await database.getDriveFontSyncSnapshot(fontId);
      if (snapshot.entry?.revision || (!entry && snapshot.font)) continue;
      const localDeleted = !snapshot.font;
      const remoteDeleted = file.trashed || file.appProperties.deleted === '1';
      if (entry?.base === revision && localDeleted === remoteDeleted) continue;
      try {
        if (remoteDeleted) {
          if (entry && await database.applyDriveFontDelete(fontId, revision)) changedFonts.add(fontId);
          continue;
        }
        const data = await request<FontSnapshot>(`fonts/${encodeURIComponent(fontId)}`);
        if (data.format !== 'ebook-craft-font-v1' || data.font?.id !== fontId ||
            typeof data.font.name !== 'string' || typeof data.font.fileName !== 'string' ||
            typeof data.font.data !== 'string' || data.revision !== revision) {
          throw new Error('Invalid or changed Drive font data.');
        }
        if (await database.importDriveFontSnapshot(data.font, revision)) {
          changedFonts.add(fontId);
        }
      } catch (problem) {
        issues.push(`${file.name}: ${message(problem)}`);
      }
    }

    if (changedFonts.size) {
      window.dispatchEvent(new CustomEvent('ebook-drive-fonts-updated', { detail: [...changedFonts] }));
    }
    const latest: DriveSyncEntry[] = await database.getDriveSyncEntries();
    publishCopies(new Map(latest.map(entry => [entry.id, entry])));
    const pending = latest.filter(entry => entry.revision).length;
    update({ phase: issues.length ? 'waiting' : 'saved', lastSync: Date.now(), pending, message: issues[0] });
  } catch (problem) {
    const httpStatus = (problem as { status?: number }).status;
    if (httpStatus === 404 && !status.configured && !status.connected) {
      update({ configured: false, connected: false, phase: 'idle', message: undefined });
      return;
    }
    const needsLogin = httpStatus === 401;
    update({ phase: 'waiting', ...(needsLogin ? { connected: false, projectCopies: new Map() } : {}), message: message(problem) });
  }
}

function message(problem: unknown) {
  return problem instanceof Error ? problem.message : 'Google Drive sync is temporarily unavailable.';
}

export function syncDriveNow() {
  running ??= sync().finally(() => { running = undefined; });
  return running;
}

export function startDriveSync() {
  if (!globalThis.isSecureContext) return;
  if (location.search.includes('drive=')) {
    const cleanUrl = new URL(location.href);
    cleanUrl.searchParams.delete('drive');
    history.replaceState(history.state, '', cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
  }
  void syncDriveNow();
  window.setInterval(syncDriveNow, 15000);
  window.addEventListener('online', syncDriveNow);
  window.addEventListener('focus', syncDriveNow);
}

export const driveSync = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  },
  snapshot: () => status,
  async connect() {
    try {
      const { url } = await request<{ url: string }>('connect', 'POST');
      window.location.assign(url);
    } catch (problem) { update({ phase: 'waiting', message: message(problem) }); }
  },
  async disconnect() {
    try {
      await request('disconnect', 'POST');
      update({ connected: false, phase: 'idle', message: undefined, lastSync: undefined, projectCopies: new Map() });
    } catch (problem) { update({ phase: 'waiting', message: message(problem) }); }
  },
};
