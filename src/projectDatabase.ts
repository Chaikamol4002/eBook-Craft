// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { u as e } from './vendor-D1sswPsf.js';
import { C as t, i as n, k as r } from './bookState.js';
var summarizeProject = (e, i) => {
    let a = n(e.state.metadata ?? {}),
      o = a.title.trim(),
      s = i?.customName ?? null,
      c = e.state.chapters.reduce((e, t) => e + r(t.content).words, 0),
      l = new TextEncoder().encode(JSON.stringify(e.state)).byteLength,
      u = typeof e.state.coverImage == `string` && e.state.coverImage.length > 0;
    return {
      id: e.id,
      name: s?.trim() || o || `Untitled Book`,
      customName: s,
      title: o,
      creator: t(a),
      language: a.language,
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
      lastOpenedAt: i?.lastOpenedAt ?? e.updatedAt,
      pinnedAt: i?.pinnedAt ?? null,
      archivedAt: i?.archivedAt ?? null,
      trashedAt: i?.trashedAt ?? null,
      tags: i?.tags ? [...i.tags] : [],
      chapterCount: e.state.chapters.length,
      wordCount: c,
      goalMetric: e.state.writingGoal?.metric ?? `words`,
      goalTarget: e.state.writingGoal?.manuscriptTarget ?? null,
      coverThumbnail: i?.coverThumbnail ?? null,
      thumbnailStatus: i?.thumbnailStatus ?? (u ? `pending` : `ready`),
      storageBytes: l,
      lastBackupAt: i?.lastBackupAt ?? null,
      lastExports: i?.lastExports
        ? {
            ...i.lastExports,
          }
        : {},
    };
  },
  a = `epubcraft_db`,
  o = null;
async function s() {
  return (
    o ||
    ((o = await e(a, 7, {
      blocking() {
        o?.close();
        o = null;
      },
      terminated() {
        o = null;
      },
      upgrade(e, t, n, r) {
        (e.objectStoreNames.contains(`settings`) || e.createObjectStore(`settings`),
          e.objectStoreNames.contains(`regexes`) ||
            e.createObjectStore(`regexes`, {
              keyPath: `id`,
            }),
          e.objectStoreNames.contains(`templates`) ||
            e.createObjectStore(`templates`, {
              keyPath: `id`,
            }),
          e.objectStoreNames.contains(`projects`) ||
            e.createObjectStore(`projects`, {
              keyPath: `id`,
            }),
          e.objectStoreNames.contains(`ocrProjectMeta`) ||
            e.createObjectStore(`ocrProjectMeta`, {
              keyPath: `id`,
            }),
          e.objectStoreNames.contains(`ocrProjectFiles`) || e.createObjectStore(`ocrProjectFiles`));
        let a = e.objectStoreNames.contains(`projectMeta`)
          ? r.objectStore(`projectMeta`)
          : e.createObjectStore(`projectMeta`, {
              keyPath: `id`,
            });
        if (!e.objectStoreNames.contains(`projectRevisions`)) {
          let t = e.createObjectStore(`projectRevisions`, {
            keyPath: `id`,
          });
          (t.createIndex(`projectId`, `projectId`),
            t.createIndex(`projectIdCreatedAt`, [`projectId`, `createdAt`]));
        }
        if (!e.objectStoreNames.contains('driveSync')) e.createObjectStore('driveSync', { keyPath: 'id' });
        if (!e.objectStoreNames.contains('driveTemplateSync')) e.createObjectStore('driveTemplateSync', { keyPath: 'id' });
        if (!e.objectStoreNames.contains('fontLibrary')) e.createObjectStore('fontLibrary', { keyPath: 'id' });
        if (!e.objectStoreNames.contains('driveFontSync')) e.createObjectStore('driveFontSync', { keyPath: 'id' });
        t < 4 &&
          e.objectStoreNames.contains(`projects`) &&
          r
            .objectStore(`projects`)
            .openCursor()
            .then(async (e) => {
              let t = e;
              for (; t;) (await a.put(summarizeProject(t.value)), (t = await t.continue()));
            });
      },
    })),
    o)
  );
}

async function queueDriveProject(transaction, id) {
  const store = transaction.objectStore('driveSync');
  const previous = await store.get(id);
  await store.put({ id, base: previous?.base ?? null, baseTrashed: previous?.baseTrashed ?? false, revision: crypto.randomUUID() });
}

async function queueDriveTemplate(transaction, id) {
  const store = transaction.objectStore('driveTemplateSync');
  const previous = await store.get(id);
  await store.put({ id, base: previous?.base ?? null, baseTrashed: previous?.baseTrashed ?? false, revision: crypto.randomUUID() });
}

async function queueDriveFont(transaction, id) {
  const store = transaction.objectStore('driveFontSync');
  const previous = await store.get(id);
  await store.put({ id, base: previous?.base ?? null, baseTrashed: previous?.baseTrashed ?? false, revision: crypto.randomUUID() });
}

function notifyLibraryTabs() {
  try {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel('ebook-craft-library');
    channel.postMessage({ type: 'library-updated' });
    channel.close();
  } catch {}
}

function notifyTemplateTabs() {
  try {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel('ebook-craft-templates');
    channel.postMessage({ type: 'templates-updated' });
    channel.close();
  } catch {}
}

function notifyFontTabs() {
  try {
    if (typeof BroadcastChannel === 'undefined') return;
    const channel = new BroadcastChannel('ebook-craft-fonts');
    channel.postMessage({ type: 'fonts-updated' });
    channel.close();
  } catch {}
}

function driveMetaChanged(previous, next) {
  return !previous || ['name', 'customName', 'archivedAt', 'pinnedAt', 'trashedAt'].some(key => previous[key] !== next[key]) ||
    JSON.stringify(previous.tags) !== JSON.stringify(next.tags);
}

function driveBookContent(state) {
  const { onboarding, activeChapterId, viewMode, ...content } = state;
  return content;
}

var projectDatabase = {
  async getSetting(e) {
    return (await s()).get(`settings`, e);
  },
  async setSetting(e, t) {
    await (await s()).put(`settings`, t, e);
  },
  async getRegexes() {
    return (await s()).getAll(`regexes`);
  },
  async saveRegex(e) {
    await (await s()).put(`regexes`, e);
  },
  async deleteRegex(e) {
    await (await s()).delete(`regexes`, e);
  },
  async saveAllRegexes(e) {
    let t = (await s()).transaction(`regexes`, `readwrite`);
    await t.store.clear();
    for (let n of e) await t.store.put(n);
    await t.done;
  },
  async getTemplates() {
    return (await s()).getAll(`templates`);
  },
  async saveTemplate(e) {
    const transaction = (await s()).transaction(['templates', 'driveTemplateSync'], 'readwrite');
    const previous = await transaction.objectStore('templates').get(e.id);
    const changed = !previous || JSON.stringify(previous) !== JSON.stringify(e);
    await transaction.objectStore('templates').put(e);
    if (changed) await queueDriveTemplate(transaction, e.id);
    await transaction.done;
    if (changed) notifyTemplateTabs();
  },
  async deleteTemplate(e) {
    const transaction = (await s()).transaction(['templates', 'driveTemplateSync'], 'readwrite');
    const previous = await transaction.objectStore('templates').get(e);
    await transaction.objectStore('templates').delete(e);
    if (previous || await transaction.objectStore('driveTemplateSync').get(e)) {
      await queueDriveTemplate(transaction, e);
    }
    await transaction.done;
    notifyTemplateTabs();
  },
  async getLibraryFonts() {
    const fonts = await (await s()).getAll('fontLibrary');
    return fonts.sort((a, b) => (a.name || a.fileName || '').localeCompare(b.name || b.fileName || ''));
  },
  async saveLibraryFont(font) {
    if (!font || typeof font.fileName !== 'string' || typeof font.data !== 'string' || !font.data) return null;
    const transaction = (await s()).transaction(['fontLibrary', 'driveFontSync'], 'readwrite');
    const store = transaction.objectStore('fontLibrary');
    const all = await store.getAll();
    const lowerFile = font.fileName.trim().toLowerCase();
    const existing = all.find(item => (font.id && item.id === font.id) || (item.fileName || '').trim().toLowerCase() === lowerFile);
    const id = existing?.id ?? (typeof font.id === 'string' && /^[\w-]{1,128}$/.test(font.id) ? font.id : crypto.randomUUID());
    const record = {
      id,
      name: (font.name || font.fileName.replace(/\.[^/.]+$/, '').replace(/\s+/g, '')).trim(),
      fileName: font.fileName.trim(),
      data: font.data,
      type: font.type || 'font/ttf',
      updatedAt: Date.now(),
    };
    const changed = !existing || existing.name !== record.name || existing.fileName !== record.fileName ||
      existing.data !== record.data || existing.type !== record.type;
    if (changed) {
      await store.put(record);
      await queueDriveFont(transaction, id);
    }
    await transaction.done;
    if (changed) notifyFontTabs();
    return record;
  },
  async deleteLibraryFont(id) {
    const transaction = (await s()).transaction(['fontLibrary', 'driveFontSync'], 'readwrite');
    const previous = await transaction.objectStore('fontLibrary').get(id);
    await transaction.objectStore('fontLibrary').delete(id);
    if (previous || await transaction.objectStore('driveFontSync').get(id)) {
      await queueDriveFont(transaction, id);
    }
    await transaction.done;
    notifyFontTabs();
  },
  async getProjects() {
    return (await s()).getAll(`projects`);
  },
  async getProjectIds() {
    return (await (await s()).getAllKeys(`projects`)).map(String);
  },
  async getProject(e) {
    return (await s()).get(`projects`, e);
  },
  async getProjectMetas() {
    return (await s()).getAll(`projectMeta`);
  },
  async getProjectMeta(e) {
    return (await s()).get(`projectMeta`, e);
  },
  async saveProject(e) {
    const transaction = (await s()).transaction(['projects', 'driveSync'], 'readwrite');
    await transaction.objectStore('projects').put(e);
    await queueDriveProject(transaction, e.id);
    await transaction.done;
  },
  async saveProjectAndMeta(e, t, n) {
    let r = await s(),
      i = n ? [`projects`, `projectMeta`, `projectRevisions`, 'driveSync'] : [`projects`, `projectMeta`, 'driveSync'],
      a = r.transaction(i, `readwrite`);
    const [previous, previousMeta] = await Promise.all([
      a.objectStore('projects').get(e.id),
      a.objectStore('projectMeta').get(e.id),
    ]);
    const needsSync = !previous || driveMetaChanged(previousMeta, t) ||
      JSON.stringify(driveBookContent(previous.state)) !== JSON.stringify(driveBookContent(e.state));
    (await a.objectStore(`projects`).put(e),
      await a.objectStore(`projectMeta`).put(t),
      n && (await a.objectStore(`projectRevisions`).put(n)),
      needsSync && await queueDriveProject(a, e.id),
      await a.done);
    if (needsSync) notifyLibraryTabs();
  },
  async saveProjectMeta(e) {
    const transaction = (await s()).transaction(['projectMeta', 'driveSync'], 'readwrite');
    const metas = transaction.objectStore('projectMeta');
    const previous = await metas.get(e.id);
    await metas.put(e);
    if (driveMetaChanged(previous, e)) await queueDriveProject(transaction, e.id);
    await transaction.done;
  },
  async deleteProjectPermanently(e) {
    let t = (await s()).transaction([`projects`, `projectMeta`, `projectRevisions`, 'driveSync'], `readwrite`);
    (await t.objectStore(`projects`).delete(e), await t.objectStore(`projectMeta`).delete(e));
    let n = await t.objectStore(`projectRevisions`).index(`projectId`).getAllKeys(e);
    for (let e of n) await t.objectStore(`projectRevisions`).delete(e);
    await queueDriveProject(t, e);
    await t.done;
  },
  async initializeDriveSync(accountId) {
    const transaction = (await s()).transaction([
      'settings', 'projects', 'driveSync', 'templates', 'driveTemplateSync', 'fontLibrary', 'driveFontSync',
    ], 'readwrite');
    const settings = transaction.objectStore('settings');
    const account = await settings.get('driveSyncAccount');
    if (account && account !== accountId) throw new Error('Use the Google account previously paired with this library.');
    if (!account) {
      for (const id of await transaction.objectStore('projects').getAllKeys()) {
        if (!await transaction.objectStore('driveSync').get(id)) await queueDriveProject(transaction, id);
      }
      await settings.put(accountId, 'driveSyncAccount');
    }
    const templateAccount = await settings.get('driveTemplateSyncAccount');
    if (!templateAccount) {
      for (const id of await transaction.objectStore('templates').getAllKeys()) {
        if (!await transaction.objectStore('driveTemplateSync').get(id)) await queueDriveTemplate(transaction, id);
      }
      await settings.put(accountId, 'driveTemplateSyncAccount');
    }
    const fontAccount = await settings.get('driveFontSyncAccount');
    if (!fontAccount) {
      for (const id of await transaction.objectStore('fontLibrary').getAllKeys()) {
        if (!await transaction.objectStore('driveFontSync').get(id)) await queueDriveFont(transaction, id);
      }
      await settings.put(accountId, 'driveFontSyncAccount');
    }
    await transaction.done;
  },
  async getDriveSyncEntries() {
    return (await s()).getAll('driveSync');
  },
  async getDriveTemplateSyncEntries() {
    return (await s()).getAll('driveTemplateSync');
  },
  async getDriveTemplateSyncSnapshot(id) {
    const transaction = (await s()).transaction(['driveTemplateSync', 'templates']);
    const [entry, template] = await Promise.all([
      transaction.objectStore('driveTemplateSync').get(id),
      transaction.objectStore('templates').get(id),
    ]);
    await transaction.done;
    return { entry, template };
  },
  async acknowledgeDriveTemplateSync(id, revision, base, baseTrashed) {
    const transaction = (await s()).transaction('driveTemplateSync', 'readwrite');
    const entry = await transaction.store.get(id);
    if (entry) await transaction.store.put({ id, base, baseTrashed, revision: entry.revision === revision ? null : entry.revision });
    await transaction.done;
  },
  async importDriveTemplateSnapshot(template, base) {
    const transaction = (await s()).transaction(['templates', 'driveTemplateSync'], 'readwrite');
    const templates = transaction.objectStore('templates');
    const sync = transaction.objectStore('driveTemplateSync');
    const entry = await sync.get(template.id);
    const previous = await templates.get(template.id);
    if (entry?.revision || (previous && !entry)) return false;
    await templates.put(template);
    await sync.put({ id: template.id, base, baseTrashed: false, revision: null });
    await transaction.done;
    notifyTemplateTabs();
    return true;
  },
  async applyDriveTemplateDelete(id, base) {
    const transaction = (await s()).transaction(['templates', 'driveTemplateSync'], 'readwrite');
    const sync = transaction.objectStore('driveTemplateSync');
    const entry = await sync.get(id);
    const templates = transaction.objectStore('templates');
    const previous = await templates.get(id);
    if (!entry || entry.revision) return false;
    if (previous) await templates.delete(id);
    await sync.put({ id, base, baseTrashed: true, revision: null });
    await transaction.done;
    if (previous) notifyTemplateTabs();
    return Boolean(previous);
  },
  async getDriveFontSyncEntries() {
    return (await s()).getAll('driveFontSync');
  },
  async getDriveFontSyncSnapshot(id) {
    const transaction = (await s()).transaction(['driveFontSync', 'fontLibrary']);
    const [entry, font] = await Promise.all([
      transaction.objectStore('driveFontSync').get(id),
      transaction.objectStore('fontLibrary').get(id),
    ]);
    await transaction.done;
    return { entry, font };
  },
  async acknowledgeDriveFontSync(id, revision, base, baseTrashed) {
    const transaction = (await s()).transaction('driveFontSync', 'readwrite');
    const entry = await transaction.store.get(id);
    if (entry) await transaction.store.put({ id, base, baseTrashed, revision: entry.revision === revision ? null : entry.revision });
    await transaction.done;
  },
  async importDriveFontSnapshot(font, base) {
    const transaction = (await s()).transaction(['fontLibrary', 'driveFontSync'], 'readwrite');
    const fonts = transaction.objectStore('fontLibrary');
    const sync = transaction.objectStore('driveFontSync');
    const entry = await sync.get(font.id);
    const previous = await fonts.get(font.id);
    if (entry?.revision || (previous && !entry)) return false;
    await fonts.put(font);
    await sync.put({ id: font.id, base, baseTrashed: false, revision: null });
    await transaction.done;
    notifyFontTabs();
    return true;
  },
  async applyDriveFontDelete(id, base) {
    const transaction = (await s()).transaction(['fontLibrary', 'driveFontSync'], 'readwrite');
    const sync = transaction.objectStore('driveFontSync');
    const entry = await sync.get(id);
    const fonts = transaction.objectStore('fontLibrary');
    const previous = await fonts.get(id);
    if (!entry || entry.revision) return false;
    if (previous) await fonts.delete(id);
    await sync.put({ id, base, baseTrashed: true, revision: null });
    await transaction.done;
    if (previous) notifyFontTabs();
    return Boolean(previous);
  },
  async reconcileDriveFolder(projectIds, canPull) {
    const transaction = (await s()).transaction('driveSync', 'readwrite');
    const changed = [];
    for (const entry of await transaction.store.getAll()) {
      if (!entry.base || entry.revision) continue;
      const outsideFolder = !projectIds.has(entry.id);
      if (Boolean(entry.outsideFolder) === outsideFolder || (outsideFolder && !canPull(entry.id))) continue;
      await transaction.store.put({ ...entry, outsideFolder });
      changed.push(entry.id);
    }
    await transaction.done;
    return changed;
  },
  async getDriveSyncSnapshot(id) {
    const transaction = (await s()).transaction(['driveSync', 'projects', 'projectMeta']);
    const [entry, project, meta] = await Promise.all([
      transaction.objectStore('driveSync').get(id),
      transaction.objectStore('projects').get(id),
      transaction.objectStore('projectMeta').get(id),
    ]);
    await transaction.done;
    return { entry, project, meta };
  },
  async acknowledgeDriveSync(id, revision, base, baseTrashed) {
    const transaction = (await s()).transaction('driveSync', 'readwrite');
    const entry = await transaction.store.get(id);
    if (entry) await transaction.store.put({ id, base, baseTrashed, revision: entry.revision === revision ? null : entry.revision });
    await transaction.done;
  },
  async importDriveSnapshot(project, meta, base, canApply = () => true) {
    const transaction = (await s()).transaction(['projects', 'projectMeta', 'driveSync'], 'readwrite');
    const projects = transaction.objectStore('projects');
    const metas = transaction.objectStore('projectMeta');
    const entry = await transaction.objectStore('driveSync').get(project.id);
    const previous = await projects.get(project.id);
    const previousMeta = await metas.get(project.id);
    if (entry?.revision || previous && !entry || !canApply()) return false;
    const hasCover = typeof project.state?.coverImage === 'string' && project.state.coverImage.length > 0;
    const coverChanged = previous && previous.state?.coverImage !== project.state?.coverImage;
    if (!hasCover) {
      meta = { ...meta, coverThumbnail: null, thumbnailStatus: 'ready' };
    } else if (!meta.coverThumbnail || (coverChanged && meta.coverThumbnail === previousMeta?.coverThumbnail)) {
      meta = { ...meta, coverThumbnail: null, thumbnailStatus: 'pending' };
    }
    if (previous) {
      const { onboarding, activeChapterId, viewMode } = previous.state;
      project = { ...project, state: { ...project.state, onboarding, activeChapterId, viewMode } };
    }
    await projects.put(project);
    await metas.put(meta);
    await transaction.objectStore('driveSync').put({ id: project.id, base, baseTrashed: false, revision: null });
    await transaction.done;
    notifyLibraryTabs();
    return true;
  },
  async applyDriveTrash(id, base, canApply = () => true) {
    const transaction = (await s()).transaction(['projectMeta', 'driveSync'], 'readwrite');
    const sync = transaction.objectStore('driveSync');
    const entry = await sync.get(id);
    const metas = transaction.objectStore('projectMeta');
    const meta = await metas.get(id);
    if (!entry || entry.revision || !meta || !canApply()) return false;
    await metas.put({ ...meta, trashedAt: meta.trashedAt ?? Date.now(), pinnedAt: null });
    await sync.put({ id, base, baseTrashed: true, revision: null });
    await transaction.done;
    return true;
  },
  async clearBookData() {
    let e = (await s()).transaction([`projects`, `projectMeta`, `projectRevisions`], `readwrite`);
    (await e.objectStore(`projects`).clear(),
      await e.objectStore(`projectMeta`).clear(),
      await e.objectStore(`projectRevisions`).clear(),
      await e.done);
  },
  async getProjectRevisions(e) {
    return (await s()).getAllFromIndex(`projectRevisions`, `projectId`, e);
  },
  async getProjectRevision(e) {
    return (await s()).get(`projectRevisions`, e);
  },
  async putProjectRevision(e) {
    await (await s()).put(`projectRevisions`, e);
  },
  async putAutomaticRevision(e, t, n) {
    let r = (await s()).transaction(`projectRevisions`, `readwrite`),
      i = r.store,
      a = [...(await i.index(`projectId`).getAll(e.projectId)).filter((e) => e.kind === `automatic`), e].sort(
        (e, t) => t.createdAt - e.createdAt,
      ),
      o = new Set(),
      c = 0;
    for (let e of a)
      (o.size === 0 || (o.size < t && c + e.byteSize <= n)) && (o.add(e.id), (c += e.byteSize));
    for (let t of a) t.id !== e.id && !o.has(t.id) && (await i.delete(t.id));
    (await i.put(e), await r.done);
  },
  async deleteProjectRevision(e) {
    await (await s()).delete(`projectRevisions`, e);
  },
  async getOcrProjectMetas() {
    return (await s()).getAll(`ocrProjectMeta`);
  },
  async putOcrProjectMeta(e) {
    await (await s()).put(`ocrProjectMeta`, e);
  },
  async getOcrProjectFile(e) {
    return (await s()).get(`ocrProjectFiles`, e);
  },
  async putOcrProjectFile(e, t) {
    await (await s()).put(`ocrProjectFiles`, t, e);
  },
  async deleteOcrProjectData(e) {
    let t = (await s()).transaction([`ocrProjectMeta`, `ocrProjectFiles`], `readwrite`);
    (await t.objectStore(`ocrProjectMeta`).delete(e),
      await t.objectStore(`ocrProjectFiles`).delete(`${e}:project`),
      await t.objectStore(`ocrProjectFiles`).delete(`${e}:pdf`),
      await t.done);
  },
  async importOcrProjectData(e, t, n) {
    let r = (await s()).transaction([`ocrProjectMeta`, `ocrProjectFiles`], `readwrite`);
    (await r.objectStore(`ocrProjectMeta`).put(e),
      await r.objectStore(`ocrProjectFiles`).put(t, `${e.id}:project`),
      await r.objectStore(`ocrProjectFiles`).put(n, `${e.id}:pdf`),
      await r.done);
  },
};
export { summarizeProject as n, projectDatabase as t };
