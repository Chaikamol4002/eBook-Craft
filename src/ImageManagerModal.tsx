// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import {
  St as ImagePlusIcon,
  a as UploadIcon,
  d as TrashIcon,
  i as WandSparklesIcon,
  n as XIcon,
  t as o,
  xt as ImageIcon,
  yn as c,
} from './react-Be2hsI1Y.js';
import { a as l, o as u } from './App.js';
import { t as ModalShell } from './ModalShell.js';
var f = e(c(), 1),
  p = o(),
  m = (e) => {
    let t = Math.floor((e * 3) / 4);
    return t < 1024
      ? `${t} B`
      : t < 1048576
        ? `${(t / 1024).toFixed(1)} KB`
        : `${(t / 1048576).toFixed(1)} MB`;
  },
  h = (e) => {
    if (!e || (e.chapterCount === 0 && !e.inCss)) return `Unused`;
    let t = [];
    return (
      e.chapterCount > 0 && t.push(`${e.chapterCount} ${e.chapterCount === 1 ? `chapter` : `chapters`}`),
      e.inCss && t.push(`CSS`),
      `Used in ${t.join(` & `)}`
    );
  },
  ImageManagerModal = ({
    isOpen: e,
    onClose: o,
    images: c,
    chapters: g,
    globalCss: _,
    canInsert: v,
    onAddImages: y,
    onRemoveImage: b,
    onInsertImage: x,
    onRenameImage: S,
    onReplaceImage: C,
    onSetCover: w,
    onCleanupOrphans: T,
    onConsolidateDuplicates: E,
    onOptimize: D,
  }) => {
    let O = (0, f.useRef)(null),
      [k, A] = (0, f.useState)(``),
      [j, M] = (0, f.useState)(`all`),
      N = (0, f.useMemo)(() => {
        let t = new Map();
        if (!e) return t;
        for (let e of c) t.set(e.id, l(e.fileName, g, _));
        return t;
      }, [e, c, g, _]),
      P = c.filter((e) => {
        if (!e.fileName.toLowerCase().includes(k.toLowerCase())) return !1;
        let t = N.get(e.id),
          n = !!t && (t.chapterCount > 0 || t.inCss);
        return (
          j === `all` ||
          (j === `used` && n) ||
          (j === `unused` && !n && !e.isCover) ||
          (j === `cover` && e.isCover)
        );
      });
    return e ? (
      <ModalShell isOpen={e} maxWidth="sm:max-w-2xl">
        <div className="flex items-center justify-between p-6 border-b border-slate-800 shrink-0">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <ImageIcon size={20} />
            {` Image Manager`}
          </h2>
          <button onClick={o} className="text-slate-400 hover:text-white">
            <XIcon size={24} />
          </button>
        </div>
        <div className="p-6 space-y-4 flex-1 overflow-y-auto">
          <div
            onClick={() => O.current?.click()}
            className="border-2 border-dashed border-slate-700 rounded-lg p-6 text-center hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <UploadIcon className="mx-auto mb-2 text-slate-500" size={24} />
            <p className="text-sm text-slate-300 font-medium">Upload Images</p>
            <p className="text-xs text-slate-500 mt-1">JPG, PNG, GIF, SVG — multiple files supported</p>
            <input
              ref={O}
              type="file"
              accept="image/*"
              multiple={!0}
              className="hidden"
              onChange={(e) => {
                let t = Array.from(e.target.files || []);
                (t.length > 0 && y(t), O.current && (O.current.value = ``));
              }}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <input
              value={k}
              onChange={(e) => A(e.target.value)}
              placeholder="Search images"
              className="min-w-40 flex-1 rounded-sm border border-slate-700 bg-slate-950 px-2 py-1 text-sm text-white"
            />
            <select
              value={j}
              onChange={(e) => M(e.target.value)}
              className="rounded-sm border border-slate-700 bg-slate-950 px-2 text-xs"
            >
              <option value="all">All ({c.length})</option>
              <option value="used">Used</option>
              <option value="unused">Unused</option>
              <option value="cover">Cover</option>
            </select>
            <button onClick={T} className="rounded-sm bg-slate-800 px-2 py-1 text-xs">
              Remove unused
            </button>
            <button onClick={E} className="rounded-sm bg-slate-800 px-2 py-1 text-xs">
              Consolidate duplicates
            </button>
            <button onClick={D} className="rounded-sm bg-blue-900/50 px-2 py-1 text-xs text-blue-200">
              <WandSparklesIcon className="mr-1 inline" size={13} />
              Optimize
            </button>
          </div>
          {c.length === 0 ? (
            <p className="text-center text-slate-600 py-4 text-sm">No images in this book.</p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {P.map((e) => {
                let n = N.get(e.id),
                  i = !n || (n.chapterCount === 0 && !n.inCss);
                return (
                  <div
                    className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden flex flex-col"
                    key={e.id}
                  >
                    <div className="h-28 bg-slate-900 flex items-center justify-center overflow-hidden">
                      <img
                        src={`data:${e.type};base64,${e.data}`}
                        alt={e.fileName}
                        className="max-h-full max-w-full object-contain"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-2 flex-1 flex flex-col gap-1">
                      <span className="text-slate-200 text-xs font-medium truncate" title={e.fileName}>
                        {e.fileName}
                      </span>
                      <div className="flex items-center gap-1 flex-wrap">
                        <span className="text-[10px] text-slate-500">{m(e.data.length)}</span>
                        {e.isCover && (
                          <span className="text-[10px] px-1 rounded-sm bg-amber-900/40 text-amber-300 border border-amber-900/60">
                            Cover
                          </span>
                        )}
                        <span
                          className={`text-[10px] px-1 rounded-sm border ${i ? `bg-slate-800/60 text-slate-500 border-slate-700` : `bg-emerald-900/30 text-emerald-400 border-emerald-900/50`}`}
                        >
                          {h(n)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-end gap-1 p-2 pt-0">
                      {(0, p.jsx)(u, {
                        label: v ? `Insert into current chapter` : `Open a chapter to insert`,
                        children: (
                          <button
                            onClick={() => x(e)}
                            disabled={!v}
                            aria-label={`Insert ${e.fileName} into current chapter`}
                            className="text-indigo-400 hover:text-indigo-300 p-1 bg-indigo-900/20 hover:bg-indigo-900/40 rounded-sm transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-indigo-900/20"
                          >
                            <ImagePlusIcon size={16} />
                          </button>
                        ),
                      })}
                      {C && (
                        <label className="cursor-pointer rounded-sm bg-slate-800 px-1 text-[10px]">
                          Replace
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(t) => {
                              let n = t.target.files?.[0];
                              (n && C(e.id, n), (t.currentTarget.value = ``));
                            }}
                          />
                        </label>
                      )}
                      {S && (
                        <button
                          onClick={() => {
                            let t = window.prompt(`Image filename`, e.fileName);
                            t && S(e.id, t);
                          }}
                          className="rounded-sm bg-slate-800 px-1 text-[10px]"
                        >
                          Rename
                        </button>
                      )}
                      {w && (
                        <button
                          onClick={() => {
                            let t = window.prompt(`Cover alternative text`, ``);
                            t !== null && w(e.id, t);
                          }}
                          className="rounded-sm bg-amber-900/40 px-1 text-[10px]"
                        >
                          Set cover
                        </button>
                      )}
                      {(0, p.jsx)(u, {
                        label: `Delete Image`,
                        children: (
                          <button
                            onClick={() => b(e.id)}
                            aria-label={`Delete ${e.fileName}`}
                            className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                          >
                            <TrashIcon size={16} />
                          </button>
                        ),
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          <div className="bg-blue-900/20 text-blue-300 p-3 rounded-sm text-xs border border-blue-900/50">
            Image descriptions are stored on each inserted occurrence. Referenced and cover images must be
            replaced or unlinked before deletion.
          </div>
        </div>
        <div className="p-6 border-t border-slate-800 flex justify-end shrink-0">
          <button
            onClick={o}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium"
          >
            Close
          </button>
        </div>
      </ModalShell>
    ) : null;
  };
export { ImageManagerModal as default };
