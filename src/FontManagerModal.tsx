// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import {
  W as PlusIcon,
  a as UploadIcon,
  d as TrashIcon,
  i as WandSparklesIcon,
  l as TypeIcon,
  n as XIcon,
  t as o,
  yn as s,
} from './react-Be2hsI1Y.js';
import { t as ModalShell } from './ModalShell.js';
import { t as database } from './projectDatabase.js';
import { driveSync, syncDriveNow } from './driveSync.js';

function readFontFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.split(',')[1] || '';
      resolve({
        id: crypto.randomUUID(),
        name: file.name.replace(/\.[^/.]+$/, '').replace(/\s+/g, ''),
        fileName: file.name,
        data: base64,
        type: file.type || 'font/ttf',
      });
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

var l = e(s(), 1),
  u = o(),
  FontManagerModal = ({
    fonts: e,
    isOpen: o,
    onClose: s,
    onAddFont: d,
    onRemoveFont: f,
    globalCss: p,
    onUpdateCss: m,
    onRenameFont: h,
    onReplaceFont: g,
    onCleanupOrphans: _,
    onConsolidateDuplicates: v,
  }) => {
    let y = (0, l.useRef)(null),
      [b, x] = (0, l.useState)(``),
      [S, C] = (0, l.useState)(`all`),
      [libraryFonts, setLibraryFonts] = (0, l.useState)([]),
      [pendingDelete, setPendingDelete] = (0, l.useState)(null),
      [deleting, setDeleting] = (0, l.useState)(!1),
      reloadLibraryFonts = (0, l.useCallback)(() => {
        void database.getLibraryFonts().then(setLibraryFonts).catch(() => {});
      }, []);

    (0, l.useEffect)(() => {
      if (!o) return;
      reloadLibraryFonts();
      window.addEventListener('ebook-drive-fonts-updated', reloadLibraryFonts);
      let channel = null;
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel('ebook-craft-fonts');
        channel.onmessage = reloadLibraryFonts;
      }
      return () => {
        window.removeEventListener('ebook-drive-fonts-updated', reloadLibraryFonts);
        channel?.close();
      };
    }, [o, reloadLibraryFonts]);

    (0, l.useEffect)(() => {
      if (!o) setPendingDelete(null);
    }, [o]);

    (0, l.useEffect)(() => {
      if (!pendingDelete) return;
      const onKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
          if (!deleting) setPendingDelete(null);
        }
      };
      window.addEventListener('keydown', onKeyDown, true);
      return () => window.removeEventListener('keydown', onKeyDown, true);
    }, [pendingDelete, deleting]);

    let w = (e) => {
      if (
        RegExp(
          `url\\(\\s*(['"]?)(?:\\.\\./Fonts/)?${e.fileName.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)}\\1\\s*\\)`,
          `i`,
        ).test(p)
      )
        return !0;
      let t = /\bfont-family\s*:\s*([^;}]+)/gi,
        n;
      for (; (n = t.exec(p));)
        if (
          n[1]
            .split(`,`)
            .map((e) =>
              e
                .trim()
                .replace(/^(["'])(.*)\1$/, `$2`)
                .toLocaleLowerCase(),
            )
            .includes(e.name.trim().toLocaleLowerCase())
        )
          return !0;
      return !1;
    };
    if (!o) return null;

    const saveFontToLibrary = async (fontRecord) => {
      await database.saveLibraryFont(fontRecord);
      reloadLibraryFonts();
      if (driveSync.snapshot().connected) void syncDriveNow();
    };

    let T = async (event) => {
        const files = Array.from(event.target.files || []);
        y.current && (y.current.value = ``);
        if (!files.length) return;
        const existingNames = new Set(e.map((item) => item.fileName.trim().toLowerCase()));
        for (const file of files) {
          const parsed = await readFontFile(file);
          if (!existingNames.has(parsed.fileName.trim().toLowerCase())) {
            d(parsed);
            existingNames.add(parsed.fileName.trim().toLowerCase());
          }
          await database.saveLibraryFont(parsed);
        }
        reloadLibraryFonts();
        if (driveSync.snapshot().connected) void syncDriveNow();
      },
      E = (e) => {
        m(
          p.replace(/font-family\s*:\s*([^;}]+)(;?)/gi, (t, n, r) => {
            let i = n.split(`,`).map((e) => e.trim());
            if (
              i.length === 1 &&
              [
                `serif`,
                `sans-serif`,
                `monospace`,
                `cursive`,
                `fantasy`,
                `system-ui`,
                `ui-serif`,
                `ui-sans-serif`,
                `ui-monospace`,
                `ui-rounded`,
                `math`,
                `emoji`,
                `fangsong`,
              ].includes(i[0].toLowerCase().replace(/['"]/g, ``))
            )
              return t;
            let a = i.slice(1).join(`, `);
            return a ? `font-family: '${e}', ${a}${r}` : `font-family: '${e}'${r}`;
          }),
        );
      };

    const bookFileSet = new Set(e.map((item) => item.fileName.trim().toLowerCase()));
    const libraryFileSet = new Set(libraryFonts.map((item) => item.fileName.trim().toLowerCase()));
    const filteredLibraryFonts = libraryFonts.filter((item) =>
      `${item.name} ${item.fileName}`.toLowerCase().includes(b.toLowerCase()),
    );

    return (
      <ModalShell isOpen={o} maxWidth="sm:max-w-xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-800 shrink-0">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <TypeIcon size={20} />
            {` Font Manager`}
          </h2>
          <button onClick={s} className="text-slate-400 hover:text-white">
            <XIcon size={24} />
          </button>
        </div>
        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          <div
            onClick={() => y.current?.click()}
            className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <UploadIcon className="mx-auto mb-2 text-slate-500" size={24} />
            <p className="text-sm text-slate-300 font-medium">Upload Font File</p>
            <p className="text-xs text-slate-500 mt-1">
              TTF, OTF, WOFF supported — added to this book & synced Font Library
            </p>
            <input ref={y} type="file" accept=".ttf,.otf,.woff,.woff2" multiple={!0} className="hidden" onChange={(ev) => void T(ev)} />
          </div>
          <div className="flex gap-2">
            <input
              value={b}
              onChange={(e) => x(e.target.value)}
              placeholder="Search fonts"
              className="min-w-0 flex-1 rounded-sm border border-slate-700 bg-slate-950 px-2 py-1 text-sm text-white"
            />
            <select
              value={S}
              onChange={(e) => C(e.target.value)}
              className="rounded-sm bg-slate-950 px-2 text-xs"
            >
              <option value="all">All</option>
              <option value="used">Used</option>
              <option value="unused">Unused</option>
            </select>
            <button
              type="button"
              onClick={() => {
                const unusedFonts = e.filter((item) => !w(item));
                if (unusedFonts.length === 0) return;
                setPendingDelete({ kind: 'unused', count: unusedFonts.length });
              }}
              className="rounded-sm bg-slate-800 px-2 text-xs"
            >
              Remove unused
            </button>
            <button onClick={v} className="rounded-sm bg-slate-800 px-2 text-xs">
              Duplicates
            </button>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              This Book ({e.length})
            </p>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {e.length === 0 && (
                <p className="text-center text-slate-600 py-3 text-sm">No custom fonts in this book.</p>
              )}
              {e
                .filter((item) => {
                  let t = `${item.name} ${item.fileName}`.toLowerCase().includes(b.toLowerCase()),
                    n = w(item);
                  return t && (S === `all` || (S === `used` && n) || (S === `unused` && !n));
                })
                .map((item) => {
                  const inLibrary = libraryFileSet.has(item.fileName.trim().toLowerCase());
                  return (
                    <div
                      className="flex items-center justify-between bg-slate-950 p-3 rounded-sm border border-slate-800 gap-2"
                      key={item.id}
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="text-slate-200 text-sm font-medium truncate">{item.fileName}</span>
                        <span className="text-xs text-slate-500 font-mono truncate">font-family: '{item.name}';</span>
                        <span className={`text-[10px] ${w(item) ? `text-emerald-400` : `text-slate-500`}`}>
                          {w(item) ? `Used in CSS` : `Not referenced`}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {!inLibrary && (
                          <button
                            type="button"
                            onClick={() => void saveFontToLibrary(item)}
                            className="rounded-sm bg-slate-800 hover:bg-slate-700 px-1.5 py-0.5 text-[10px] text-blue-300"
                            title="Save this font to the shared Font Library (Google Drive)"
                          >
                            + Library
                          </button>
                        )}
                        <button
                          onClick={() => E(item.name)}
                          className="text-indigo-400 hover:text-indigo-300 p-1 bg-indigo-900/20 hover:bg-indigo-900/40 rounded-sm transition-colors"
                          title="Use this font in CSS"
                        >
                          <WandSparklesIcon size={16} />
                        </button>
                        {g && (
                          <label className="cursor-pointer rounded-sm bg-slate-800 px-1.5 py-0.5 text-[10px]">
                            Replace
                            <input
                              type="file"
                              accept=".ttf,.otf,.woff,.woff2"
                              className="hidden"
                              onChange={(t) => {
                                let n = t.target.files?.[0];
                                if (n) {
                                  g(item.id, n);
                                  void readFontFile(n).then((parsed) => saveFontToLibrary({ ...parsed, fileName: item.fileName, name: item.name }));
                                }
                                t.currentTarget.value = ``;
                              }}
                            />
                          </label>
                        )}
                        {h && (
                          <button
                            onClick={() => {
                              let t = window.prompt(`Font filename`, item.fileName);
                              t && h(item.id, t);
                            }}
                            className="rounded-sm bg-slate-800 px-1.5 py-0.5 text-[10px]"
                          >
                            Rename
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            if (w(item)) {
                              f(item.id);
                              return;
                            }
                            setPendingDelete({ kind: 'book', font: item });
                          }}
                          className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                          title="Remove from this book"
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>

          <div className="border-t border-slate-800 pt-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Font Library · Synced ({libraryFonts.length})
              </p>
              <span className="text-[10px] text-slate-500">.eBookCraft_data/fonts</span>
            </div>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {filteredLibraryFonts.length === 0 ? (
                <p className="text-center text-slate-600 py-3 text-xs">
                  {libraryFonts.length === 0
                    ? `Uploaded fonts are saved here and synced across devices via Google Drive.`
                    : `No matching fonts in library.`}
                </p>
              ) : (
                filteredLibraryFonts.map((libFont) => {
                  const alreadyInBook = bookFileSet.has(libFont.fileName.trim().toLowerCase());
                  return (
                    <div
                      className="flex items-center justify-between bg-slate-950 p-2.5 rounded-sm border border-slate-800 gap-2"
                      key={libFont.id}
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="text-slate-200 text-xs font-medium truncate">{libFont.fileName}</span>
                        <span className="text-[11px] text-slate-500 font-mono truncate">
                          font-family: '{libFont.name}';
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {alreadyInBook ? (
                          <span className="text-[10px] text-emerald-400 px-2 py-1">In this book</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              d({
                                id: crypto.randomUUID(),
                                name: libFont.name,
                                fileName: libFont.fileName,
                                data: libFont.data,
                                type: libFont.type || `font/ttf`,
                              })
                            }
                            className="px-2 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-sm text-xs flex items-center gap-1"
                            title="Embed this font into the current book"
                          >
                            <PlusIcon size={12} />
                            {` Use in book`}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setPendingDelete({ kind: 'library', font: libFont })}
                          className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                          title="Delete from shared Font Library"
                        >
                          <TrashIcon size={15} />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="bg-blue-900/20 text-blue-300 p-3 rounded-sm text-xs border border-blue-900/50">
            <p className="font-semibold mb-1">How to use:</p>
            {`Add a font from the synced Font Library or upload a new file, then click the magic wand icon to apply it in Global CSS. Only fonts listed under "This Book" are embedded into the exported .epub file.`}
          </div>
        </div>
        <div className="p-6 border-t border-slate-800 flex justify-end shrink-0">
          <button
            onClick={s}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium"
          >
            Close
          </button>
        </div>
        {pendingDelete && (
          <div
            onClick={(event) => {
              if (event.target === event.currentTarget && !deleting) setPendingDelete(null);
            }}
            className="fixed inset-0 z-60 grid place-items-center bg-black/70 p-4"
          >
            <div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="font-delete-confirm-title"
              className="w-full max-w-md rounded-xl border border-slate-700 bg-slate-900 p-5 text-slate-200 shadow-2xl"
            >
              <h3 id="font-delete-confirm-title" className="text-base font-semibold">
                {pendingDelete.kind === 'library'
                  ? 'Delete font from Font Library?'
                  : pendingDelete.kind === 'unused'
                    ? 'Remove unused fonts?'
                    : 'Remove font from this book?'}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                {pendingDelete.kind === 'library'
                  ? `Delete “${pendingDelete.font.fileName}” from the shared Font Library (.eBookCraft_data/fonts)? Books and templates that already embed this font will keep their copy.`
                  : pendingDelete.kind === 'unused'
                    ? `Remove ${pendingDelete.count} unused font${pendingDelete.count === 1 ? '' : 's'} from this book?`
                    : `Remove “${pendingDelete.font.fileName}” from this book?`}
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  disabled={deleting}
                  onClick={() => setPendingDelete(null)}
                  className="rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800 disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={async () => {
                    const target = pendingDelete;
                    setDeleting(true);
                    try {
                      if (target.kind === 'library') {
                        await database.deleteLibraryFont(target.font.id);
                        reloadLibraryFonts();
                        if (driveSync.snapshot().connected) void syncDriveNow();
                      } else if (target.kind === 'unused') {
                        _();
                      } else {
                        f(target.font.id);
                      }
                      setPendingDelete(null);
                    } finally {
                      setDeleting(false);
                    }
                  }}
                  className="destructive-confirm-button rounded-md px-3 py-2 text-sm font-medium disabled:opacity-50"
                >
                  {pendingDelete.kind === 'library'
                    ? 'Delete from library'
                    : pendingDelete.kind === 'unused'
                      ? 'Remove unused'
                      : 'Remove from book'}
                </button>
              </div>
            </div>
          </div>
        )}
      </ModalShell>
    );
  };
export { FontManagerModal as default };
