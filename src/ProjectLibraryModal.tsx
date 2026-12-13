// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import {
  At as FolderOpenIcon,
  Gt as CopyIcon,
  Jt as Clock3Icon,
  K as PinIcon,
  M as SearchIcon,
  Nt as FilePlusIcon,
  Vt as DownloadIcon,
  d as TrashIcon,
  gn as ArchiveArrowUpIcon,
  hn as ArchiveIcon,
  in as CheckIcon,
  n as XIcon,
  q as PinOffIcon,
  t as d,
  un as BookOpenIcon,
  v as TagIcon,
  yn as p,
  z as RotateCcwClockIcon,
} from './react-Be2hsI1Y.js';
import { v as APP_INFO } from './bookState.js';
import { i as h } from './App.js';
import { t as ModalShell } from './ModalShell.js';
import { DriveSyncPanel } from './DriveSyncPanel.js';
import { driveSync, syncDriveNow } from './driveSync.js';
var _ = e(p(), 1),
  v = d(),
  filterAndSortProjects = (e, t, n, r) => {
    let i = n.trim().toLocaleLowerCase(),
      a = [
        ...e.filter((e) =>
          (
            t === `trash`
              ? e.trashedAt !== null
              : t === `archived`
                ? e.archivedAt !== null && e.trashedAt === null
                : t === `pinned`
                  ? e.pinnedAt !== null && e.archivedAt === null && e.trashedAt === null
                  : e.archivedAt === null && e.trashedAt === null
          )
            ? !i || [e.name, e.title, e.creator, ...e.tags].some((e) => e.toLocaleLowerCase().includes(i))
            : !1,
        ),
      ];
    return (
      a.sort((e, t) =>
        r === `edited`
          ? t.updatedAt - e.updatedAt
          : r === `title`
            ? e.name.localeCompare(t.name)
            : r === `author`
              ? e.creator.localeCompare(t.creator) || e.name.localeCompare(t.name)
              : r === `words`
                ? t.wordCount - e.wordCount || e.name.localeCompare(t.name)
                : t.lastOpenedAt - e.lastOpenedAt || t.updatedAt - e.updatedAt,
      ),
      a
    );
  },
  b = (e) =>
    e < 1024 ? `${e} B` : e < 1048576 ? `${(e / 1024).toFixed(1)} KB` : `${(e / 1048576).toFixed(1)} MB`,
  x = (e) => (e === null ? `Never` : new Date(e).toLocaleDateString()),
  ProjectLibraryModal = ({
    isOpen: e,
    currentProjectId: d,
    onClose: p,
    onNewBook,
    onImport,
    onOpenProject: S,
    onArchiveProject: C,
    onTrashProject: w,
    onOpenRevisions: T,
    onChanged: E,
    onError: D,
  }) => {
    const { projectCopies } = _.useSyncExternalStore(driveSync.subscribe, driveSync.snapshot);
    const [creatingBook, setCreatingBook] = _.useState(false);
    const [quickRename, setQuickRename] = _.useState(null);
    const renameInput = _.useRef(null);
    const editNameInput = _.useRef(null);
    const renamingId = quickRename?.id;
    _.useEffect(() => {
      if (!renamingId) return;
      renameInput.current?.focus();
      renameInput.current?.select();
    }, [renamingId]);
    let [O, k] = (0, _.useState)([]),
      [A, j] = (0, _.useState)(`active`),
      [M, N] = (0, _.useState)(`opened`),
      [P, F] = (0, _.useState)(``),
      [I, L] = (0, _.useState)(!1),
      [R, z] = (0, _.useState)(null),
      [B, V] = (0, _.useState)(``),
      [H, U] = (0, _.useState)(``),
      [W, G] = (0, _.useState)(!1),
      [K, q] = (0, _.useState)(null),
      J = async () => {
        const list = await h.listAll();
        k(list);
        if (list.some((item) => item.thumbnailStatus === 'pending')) {
          await h.backfillPendingThumbnails();
          k(await h.listAll());
        }
      };
    (0, _.useEffect)(() => {
      e &&
        (L(!0),
        J()
          .catch((e) => D(e instanceof Error ? e.message : `Could not load the library.`))
          .finally(() => L(!1)));
    }, [e]);
    (0, _.useEffect)(() => {
      if (!e) return;
      const refresh = () => { void J().catch((error) => D(error.message)); };
      window.addEventListener('ebook-drive-library-updated', refresh);
      let channel = null;
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel('ebook-craft-library');
        channel.onmessage = refresh;
      }
      return () => {
        window.removeEventListener('ebook-drive-library-updated', refresh);
        channel?.close();
      };
    }, [e, D]);
    let Y = (0, _.useMemo)(() => filterAndSortProjects(O, A, P, M), [O, P, M, A]),
      X = (e) => filterAndSortProjects(O, e, ``, `opened`).length,
      Z = async (e) => {
        L(!0);
        try {
          (await e(), await E(), await J());
          if (driveSync.snapshot().connected) void syncDriveNow();
        } catch (e) {
          D(e instanceof Error ? e.message : `Library action failed.`);
        } finally {
          L(!1);
        }
      },
      Q = (e) => {
        setQuickRename(null);
        (z(e.id), V(e.customName ?? e.name), U(e.tags.join(`, `)));
      },
      $ = (e) =>
        Z(async () => {
          (await h.rename(e.id, B), await h.setTags(e.id, H.split(`,`)), z(null));
        });
    const busy = I || creatingBook;
    return e ? (
      <ModalShell
        isOpen={e}
        maxWidth="sm:max-w-7xl"
        panelClassName="bg-slate-900 border-slate-700 project-library-modal"
        onDismiss={p}
      >
        <header className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-slate-800 px-4 py-3 sm:px-5">
          <div className="project-library-header-group">
            {!d && (
              <>
                <div className="project-library-brand min-w-0 overflow-hidden">
                  <h1 className="editor-wordmark font-bold text-blue-400">
                    <span className="project-library-brand-row">
                      <BookOpenIcon size={23} aria-hidden="true" className="shrink-0" />
                      <span className="truncate">{APP_INFO.NAME}</span>
                    </span>
                  </h1>
                  <p className="project-library-brand-version text-slate-500">v{APP_INFO.VERSION}</p>
                </div>
                <div aria-hidden="true" className="project-library-brand-divider hidden sm:block" />
              </>
            )}
            <div>
              <h2 className="text-lg font-semibold text-slate-100">Project Library</h2>
              <p className="mt-0.5 text-xs text-slate-500">
                Lightweight project summaries; book files load only when opened.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onImport}
              disabled={busy}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              <DownloadIcon size={15} />
              Import
            </button>
            <button
              type="button"
              disabled={I || creatingBook}
              onClick={async () => {
                setCreatingBook(true);
                try {
                  await onNewBook();
                } finally {
                  setCreatingBook(false);
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
            >
              <FilePlusIcon size={15} />
              New eBook
            </button>
            {p && (
              <button
                type="button"
                onClick={p}
                aria-label="Close project library"
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <XIcon size={19} />
              </button>
            )}
          </div>
        </header>
        <DriveSyncPanel />
        <div className="flex shrink-0 flex-col gap-3 border-b border-slate-800 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="grid grid-cols-4 gap-1 rounded-lg bg-slate-950 p-1"
            role="tablist"
            aria-label="Library views"
          >
            {[`active`, `pinned`, `archived`, `trash`].map((e) => (
              <button
                type="button"
                role="tab"
                aria-selected={A === e}
                onClick={() => j(e)}
                className={`rounded-md px-2.5 py-2 text-xs font-medium capitalize ${A === e ? `bg-slate-700 text-white` : `text-slate-500 hover:text-slate-300`}`}
                key={e}
              >
                {e}
                {` `}
                <span className="ml-1 tabular-nums text-[10px] opacity-70">{X(e)}</span>
              </button>
            ))}
          </div>
          <div className="flex min-w-0 gap-2">
            <label className="relative min-w-0 flex-1 lg:w-72">
              <SearchIcon
                size={14}
                className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500"
              />
              <input
                value={P}
                onChange={(e) => F(e.target.value)}
                aria-label="Search library"
                placeholder="Search books, authors, tags…"
                className="w-full rounded-md border border-slate-700 bg-slate-950 py-2 pl-8 pr-3 text-sm text-slate-200 outline-hidden focus:border-blue-500"
              />
            </label>
            <select
              value={M}
              onChange={(e) => N(e.target.value)}
              aria-label="Sort library"
              className="rounded-md border border-slate-700 bg-slate-950 px-2 py-2 text-xs text-slate-300"
            >
              <option value="opened">Last opened</option>
              <option value="edited">Last edited</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="words">Word count</option>
            </select>
          </div>
        </div>
        <main className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-5">
          {I && O.length === 0 ? (
            <p className="text-sm text-slate-500">Loading library…</p>
          ) : Y.length === 0 ? (
            <div className="grid h-full min-h-56 place-items-center rounded-xl border border-dashed border-slate-800 text-sm text-slate-500">
              No projects in this view.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
              {Y.map((e) => {
                let a = e.id === d,
                  l = (e.name.trim()[0] || `?`).toLocaleUpperCase(),
                  g = e.goalMetric === `words` && e.goalTarget;
                const openBook = () => void Z(() => S(e.id));
                const coverClass = 'flex h-24 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md bg-slate-800 text-xl font-semibold text-slate-500';
                const cover = e.coverThumbnail ? (
                  <img src={e.coverThumbnail} alt="" className="h-full w-full object-cover" />
                ) : l;
                return (
                  <article
                    className={`rounded-xl border p-3.5 ${a ? `border-blue-500/50 bg-blue-950/10` : `border-slate-800 bg-slate-950/40`}`}
                    key={e.id}
                  >
                    <div className="flex gap-3">
                      {A === 'trash' ? (
                        <div className={coverClass}>{cover}</div>
                      ) : (
                        <button
                          type="button"
                          onClick={openBook}
                          disabled={busy}
                          aria-label={`Open ${e.name}`}
                          title={`Open ${e.name}`}
                          className={`${coverClass} hover:ring-2 hover:ring-blue-500 focus-visible:ring-2 focus-visible:ring-blue-500 disabled:opacity-50`}
                        >
                          {cover}
                        </button>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            {A !== 'trash' && renamingId === e.id ? (
                              <form
                                className="mb-1 flex items-center gap-1"
                                onSubmit={(event) => {
                                  event.preventDefault();
                                  if (busy) return;
                                  void Z(async () => {
                                    await h.rename(e.id, quickRename.value);
                                    setQuickRename(null);
                                  });
                                }}
                                onKeyDown={(event) => {
                                  if (event.key !== 'Escape' || event.nativeEvent.isComposing) return;
                                  event.preventDefault();
                                  event.stopPropagation();
                                  setQuickRename(null);
                                }}
                              >
                                <input
                                  ref={renameInput}
                                  value={quickRename.value}
                                  onChange={(event) => setQuickRename({ id: e.id, value: event.target.value })}
                                  aria-label={`Library name for ${e.name}`}
                                  className="min-w-0 flex-1 rounded-sm border border-blue-500 bg-slate-950 px-2 py-1 text-sm text-slate-200"
                                />
                                <button type="submit" aria-label="Save name" title="Save name" disabled={busy}
                                  className="rounded-sm bg-blue-600 p-1.5 text-white hover:bg-blue-500 disabled:opacity-50">
                                  <CheckIcon size={15} />
                                </button>
                                <button type="button" aria-label="Cancel rename" title="Cancel rename" onClick={() => setQuickRename(null)}
                                  className="rounded-sm p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
                                  <XIcon size={15} />
                                </button>
                              </form>
                            ) : (
                              <h3 className="truncate text-sm font-semibold text-slate-100">
                                {A === 'trash' ? e.name : (
                                  <button
                                    type="button"
                                    disabled={busy}
                                    onClick={() => {
                                      if (R === e.id) {
                                        editNameInput.current?.focus();
                                        editNameInput.current?.select();
                                        return;
                                      }
                                      setQuickRename({ id: e.id, value: e.name });
                                    }}
                                    aria-label={`Rename ${e.name}`}
                                    title={`Rename ${e.name}`}
                                    className="block max-w-full truncate text-left hover:text-blue-300 hover:underline focus-visible:underline"
                                  >
                                    {e.name}
                                  </button>
                                )}
                              </h3>
                            )}
                            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                              <span className="truncate">{e.creator || `Unknown author`}</span>
                              {projectCopies.has(e.id) && (
                                <span className="rounded-sm bg-blue-950 px-1.5 py-0.5 text-[10px] font-medium text-blue-200">
                                  {projectCopies.get(e.id).hasPendingChanges ? 'On Google Drive · changes pending' : 'On Google Drive'}
                                </span>
                              )}
                            </div>
                          </div>
                          {a && (
                            <span className="rounded-full bg-blue-500/15 px-2 py-0.5 text-[10px] font-medium text-blue-400">
                              Open
                            </span>
                          )}
                        </div>
                        <p className="mt-2 text-[11px] text-slate-500">
                          {e.chapterCount}
                          {` ch · `}
                          {e.wordCount.toLocaleString()}
                          {` words · `}
                          {b(e.storageBytes)}
                        </p>
                        {e.goalTarget !== null && (
                          <div
                            className="mt-2"
                            title={`${e.wordCount.toLocaleString()} of ${e.goalTarget.toLocaleString()} ${e.goalMetric}`}
                          >
                            <div className="flex justify-between text-[10px] text-slate-600">
                              <span>Goal</span>
                              <span>
                                {e.goalMetric === `words` ? `${e.wordCount.toLocaleString()} / ` : ``}
                                {e.goalTarget.toLocaleString()}
                                {` `}
                                {e.goalMetric}
                              </span>
                            </div>
                            {g && (
                              <div className="mt-1 h-1 overflow-hidden rounded-full bg-slate-800">
                                <div
                                  className="h-full rounded-full bg-emerald-500"
                                  style={{
                                    width: `${Math.min(100, (e.wordCount / e.goalTarget) * 100)}%`,
                                  }}
                                />
                              </div>
                            )}
                          </div>
                        )}
                        <div className="mt-2 flex flex-wrap gap-1">
                          {Object.keys(e.lastExports).map((e) => (
                            <span
                              className="rounded-sm bg-emerald-950/60 px-1.5 py-0.5 text-[9px] font-semibold uppercase text-emerald-400"
                              key={e}
                            >
                              {e}
                            </span>
                          ))}
                          <span
                            className={`rounded-sm px-1.5 py-0.5 text-[9px] ${e.lastBackupAt ? `bg-blue-950/60 text-blue-400` : `bg-slate-800 text-slate-600`}`}
                          >
                            {`ZIP `}
                            {x(e.lastBackupAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    {e.tags.length > 0 && (
                      <p className="mt-2 flex items-center gap-1 truncate text-[10px] text-slate-500">
                        <TagIcon size={11} />
                        {` `}
                        {e.tags.join(` · `)}
                      </p>
                    )}
                    <p className="mt-2 flex items-center gap-1 text-[10px] text-slate-600">
                      <Clock3Icon size={11} />
                      {` Edited `}
                      {new Date(e.updatedAt).toLocaleString()}
                    </p>
                    {R === e.id && (
                      <div className="mt-3 grid gap-2 rounded-lg border border-slate-800 bg-slate-900 p-2.5">
                        <input
                          ref={editNameInput}
                          value={B}
                          onChange={(e) => V(e.target.value)}
                          aria-label={`Library name for ${e.name}`}
                          className="rounded-sm border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200"
                        />
                        <input
                          value={H}
                          onChange={(e) => U(e.target.value)}
                          aria-label={`Tags for ${e.name}`}
                          placeholder="Tags, comma separated"
                          className="rounded-sm border border-slate-700 bg-slate-950 px-2 py-1.5 text-xs text-slate-200"
                        />
                        <div className="flex justify-end gap-2">
                          <button onClick={() => z(null)} className="px-2 py-1 text-xs text-slate-500">
                            Cancel
                          </button>
                          <button
                            onClick={() => void $(e)}
                            className="rounded-sm bg-blue-600 px-2.5 py-1 text-xs text-white"
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    )}
                    <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-800 pt-3">
                      {A === `trash` ? (
                        <button
                          onClick={() => void Z(() => h.restoreFromTrash(e.id))}
                          className="flex items-center gap-1 rounded-sm bg-slate-800 px-2 py-1.5 text-xs text-slate-300"
                        >
                          <ArchiveArrowUpIcon size={12} />
                          {` Restore`}
                        </button>
                      ) : (
                        <>
                          <button
                            onClick={openBook}
                            disabled={busy}
                            className="flex items-center gap-1 rounded-sm bg-blue-600 px-2 py-1.5 text-xs text-white disabled:opacity-40"
                          >
                            <FolderOpenIcon size={12} />
                            {` Open`}
                          </button>
                          <button
                            onClick={() => Q(e)}
                            className="rounded-sm bg-slate-800 px-2 py-1.5 text-xs text-slate-300"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => void Z(() => h.setPinned(e.id, e.pinnedAt === null))}
                            aria-label={e.pinnedAt ? `Unpin ${e.name}` : `Pin ${e.name}`}
                            className="rounded-sm bg-slate-800 p-1.5 text-slate-400"
                          >
                            {e.pinnedAt ? <PinOffIcon size={13} /> : <PinIcon size={13} />}
                          </button>
                          <button
                            onClick={() => void Z(() => h.duplicate(e.id))}
                            aria-label={`Duplicate ${e.name}`}
                            className="rounded-sm bg-slate-800 p-1.5 text-slate-400"
                          >
                            <CopyIcon size={13} />
                          </button>
                          <button
                            onClick={() => void Z(() => T(e.id))}
                            disabled={I || creatingBook}
                            aria-label={`Revisions for ${e.name}`}
                            className="rounded-sm bg-slate-800 p-1.5 text-slate-400"
                          >
                            <RotateCcwClockIcon size={13} />
                          </button>
                          <button
                            onClick={() => void Z(() => C(e.id, e.archivedAt === null))}
                            aria-label={e.archivedAt ? `Unarchive ${e.name}` : `Archive ${e.name}`}
                            className="rounded-sm bg-slate-800 p-1.5 text-slate-400"
                          >
                            {e.archivedAt ? <ArchiveArrowUpIcon size={13} /> : <ArchiveIcon size={13} />}
                          </button>
                          <button
                            onClick={() => q(e)}
                            aria-label={`Move ${e.name} to Trash`}
                            className="ml-auto rounded-sm bg-red-950/50 p-1.5 text-red-400"
                          >
                            <TrashIcon size={13} />
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </main>
        <footer className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-800 px-4 py-3">
          <span className="text-xs text-slate-600">
            {Y.length}
            {` project`}
            {Y.length === 1 ? `` : `s`}
          </span>
          {A === `trash` && O.some((e) => e.trashedAt !== null) && (
            <button
              onClick={() => G(!0)}
              className="rounded-md bg-red-700 px-3 py-2 text-xs font-medium text-white hover:bg-red-600"
            >
              Empty Trash…
            </button>
          )}
        </footer>
        {K && (
          <div className="fixed inset-0 z-60 grid place-items-center bg-black/70 p-4">
            <div className="trash-confirmation w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-5 text-slate-200 shadow-2xl">
              <h3 className="text-base font-semibold">Move book to Trash?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Move “{K.name}” to Trash? It can be restored for 30 days.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => q(null)}
                  className="rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    let e = K.id;
                    (q(null), Z(() => w(e)));
                  }}
                  className="destructive-confirm-button rounded-md px-3 py-2 text-sm font-medium"
                >
                  Move to Trash
                </button>
              </div>
            </div>
          </div>
        )}
        {W && (
          <div className="fixed inset-0 z-60 grid place-items-center bg-black/70 p-4">
            <div className="w-full max-w-md rounded-xl border border-red-800/60 bg-slate-900 p-5 shadow-2xl">
              <h3 className="text-base font-semibold text-white">Permanently empty Trash?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                This permanently deletes every trashed project and its revision history. This cannot be
                undone.
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  onClick={() => G(!1)}
                  className="rounded-md px-3 py-2 text-sm text-slate-400 hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    (G(!1), Z(() => h.emptyTrash()));
                  }}
                  className="rounded-md bg-red-700 px-3 py-2 text-sm font-medium text-white hover:bg-red-600"
                >
                  Delete permanently
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalShell>
    ) : null;
  };
export { ProjectLibraryModal as default, filterAndSortProjects };
