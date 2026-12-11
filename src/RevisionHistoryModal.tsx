// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import {
  R as RotateCcwIcon,
  W as PlusIcon,
  d as TrashIcon,
  n as XIcon,
  t as a,
  yn as o,
  z as RotateCcwClockIcon,
} from './react-Be2hsI1Y.js';
import { n as c, r as l } from './vendor-D1sswPsf.js';
import { r as u } from './App.js';
import { A as d } from './bookState.js';
import { t as ModalShell } from './ModalShell.js';
var p = e(o(), 1),
  m = a(),
  h = (e) =>
    e.added
      ? `bg-emerald-950/60 text-emerald-200`
      : e.removed
        ? `bg-red-950/60 text-red-200 line-through`
        : `text-slate-400`,
  RevisionHistoryModal = ({
    isOpen: e,
    projectId: a,
    currentState: o,
    onClose: g,
    onCreate: _,
    onRestoreBook: v,
    onRestoreChapter: y,
    onRestoreMetadata: b,
    onRestoreAssets: x,
    onError: S,
  }) => {
    let [C, w] = (0, p.useState)([]),
      [T, E] = (0, p.useState)(``),
      [D, O] = (0, p.useState)(`all`),
      [k, A] = (0, p.useState)(``),
      j = C.find((e) => e.id === T),
      M = async () => {
        if (!a) return;
        let e = await u.list(a);
        (w(e), E((t) => (e.some((e) => e.id === t) ? t : (e[0]?.id ?? ``))));
      };
    (0, p.useEffect)(() => {
      e && a && M().catch((e) => S(e instanceof Error ? e.message : `Could not load revisions.`));
    }, [e, a]);
    let N = (0, p.useMemo)(() => {
      if (!j) return null;
      let e = o.activeChapterId ?? o.chapters[0]?.id,
        t = o.chapters.find((t) => t.id === e),
        n = j.state.chapters.find((t) => t.id === e);
      return {
        metadata: c(JSON.stringify(j.state.metadata, null, 2), JSON.stringify(o.metadata, null, 2)),
        chapter: c(n?.content ?? ``, t?.content ?? ``),
        text: l(d(n?.content ?? ``), d(t?.content ?? ``)),
        chapterId: e,
        summary: {
          chapters: `${j.state.chapters.length} → ${o.chapters.length}`,
          images: `${j.state.images.length} → ${o.images.length}`,
          fonts: `${j.state.fonts.length} → ${o.fonts.length}`,
          toc: `${j.state.navigation.toc.length} → ${o.navigation.toc.length}`,
        },
      };
    }, [o, j]);
    if (!e) return null;
    let P = C.filter((e) => D === `all` || e.kind === D);
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-6xl">
        <header className="flex items-center justify-between border-b border-slate-800 p-4">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
            <RotateCcwClockIcon size={20} />
            {` Revision History`}
          </h2>
          <button onClick={g} aria-label="Close revision history" className="text-slate-400 hover:text-white">
            <XIcon />
          </button>
        </header>
        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[20rem_1fr]">
          <aside className="min-h-0 border-r border-slate-800 p-4">
            <div className="mb-3 flex gap-2">
              <input
                value={k}
                onChange={(e) => A(e.target.value)}
                placeholder="Checkpoint name"
                className="min-w-0 flex-1 rounded-sm border border-slate-700 bg-slate-950 px-2 py-1 text-sm text-white"
              />
              <button
                onClick={async () => {
                  try {
                    (await _(k), A(``), await M());
                  } catch (e) {
                    S(e instanceof Error ? e.message : `Could not create checkpoint.`);
                  }
                }}
                className="rounded-sm bg-blue-600 p-2 text-white"
                aria-label="Create checkpoint"
              >
                <PlusIcon size={16} />
              </button>
            </div>
            <select
              value={D}
              onChange={(e) => O(e.target.value)}
              className="mb-3 w-full rounded-sm border border-slate-700 bg-slate-950 p-2 text-sm text-white"
            >
              <option value="all">All revisions</option>
              <option value="manual">Manual</option>
              <option value="automatic">Automatic</option>
            </select>
            <div className="max-h-[55vh] space-y-2 overflow-y-auto">
              {P.map((e) => (
                <button
                  onClick={() => E(e.id)}
                  className={`w-full rounded-sm border p-3 text-left ${T === e.id ? `border-blue-500 bg-blue-950/40` : `border-slate-800 bg-slate-900`}`}
                  key={e.id}
                >
                  <strong className="block text-sm text-white">{e.label}</strong>
                  <span className="text-xs text-slate-400">
                    {e.kind}
                    {` · `}
                    {new Date(e.createdAt).toLocaleString()}
                  </span>
                </button>
              ))}
            </div>
          </aside>
          <main className="min-h-0 overflow-y-auto p-4">
            {!j || !N ? (
              <p className="text-slate-400">No revision selected.</p>
            ) : (
              <div className="space-y-5">
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 md:grid-cols-4">
                  {Object.entries(N.summary).map(([e, t]) => (
                    <div className="rounded-sm bg-slate-900 p-2" key={e}>
                      <strong className="capitalize">{e}</strong>
                      <br />
                      {t}
                    </div>
                  ))}
                </div>
                <section>
                  <h3 className="mb-2 font-semibold text-white">Chapter text</h3>
                  <div className="max-h-40 overflow-y-auto whitespace-pre-wrap rounded-sm bg-slate-950 p-3 text-sm">
                    {N.text.map((e, t) => (
                      <span className={h(e)} key={t}>
                        {e.value}
                      </span>
                    ))}
                  </div>
                </section>
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-white">
                    Chapter HTML diff
                  </summary>
                  <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap rounded-sm bg-slate-950 p-3 text-xs">
                    {N.chapter.map((e, t) => (
                      <span className={h(e)} key={t}>
                        {e.value}
                      </span>
                    ))}
                  </pre>
                </details>
                <details>
                  <summary className="cursor-pointer text-sm font-semibold text-white">Metadata diff</summary>
                  <pre className="mt-2 max-h-56 overflow-auto whitespace-pre-wrap rounded-sm bg-slate-950 p-3 text-xs">
                    {N.metadata.map((e, t) => (
                      <span className={h(e)} key={t}>
                        {e.value}
                      </span>
                    ))}
                  </pre>
                </details>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => void v(j)}
                    className="rounded-sm bg-amber-600 px-3 py-2 text-sm text-white"
                  >
                    <RotateCcwIcon className="mr-1 inline" size={15} />
                    Restore book
                  </button>
                  {N.chapterId && (
                    <button
                      onClick={() => void y(j, N.chapterId)}
                      className="rounded-sm bg-slate-700 px-3 py-2 text-sm text-white"
                    >
                      Restore chapter
                    </button>
                  )}
                  <button
                    onClick={() => void b(j)}
                    className="rounded-sm bg-slate-700 px-3 py-2 text-sm text-white"
                  >
                    Restore metadata
                  </button>
                  <button
                    onClick={() =>
                      void x(j, {
                        imageIds: j.state.images.map((e) => e.id),
                        fontIds: j.state.fonts.map((e) => e.id),
                        cover: !0,
                      })
                    }
                    className="rounded-sm bg-slate-700 px-3 py-2 text-sm text-white"
                  >
                    Restore assets
                  </button>
                  <button
                    onClick={async () => {
                      if (j)
                        try {
                          (await u.remove(j.id), await M());
                        } catch (e) {
                          S(e instanceof Error ? e.message : `Could not delete checkpoint.`);
                        }
                    }}
                    className="ml-auto rounded-sm bg-red-700 px-3 py-2 text-sm text-white"
                  >
                    <TrashIcon className="mr-1 inline" size={15} />
                    Delete
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </ModalShell>
    );
  };
export { RevisionHistoryModal as default };
