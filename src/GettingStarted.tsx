// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { n as XIcon, Qt as CircleCheckIcon, Yt as CircleIcon } from './react-Be2hsI1Y.js';
import { C as Ot, b as Wt, A as Et, B as Dt } from './bookState.js';
var GettingStarted = ({
  state: e,
  onDismiss: t,
  onIdentify: n,
  onContent: r,
  onCover: i,
  onPreview: a,
  onExport: o,
}) => {
  if (e.onboarding.dismissed) return null;
  let s = getChecklistState(e),
    c = s.filter((e) => e.complete).length,
    l = {
      identify: n,
      content: r,
      cover: i,
      preview: a,
      export: o,
    };
  return (
    <section
      className="mx-3 mt-3 mb-3 rounded-lg border border-blue-500/30 bg-blue-950/20 p-3"
      aria-label="Getting started"
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h2 className="text-xs font-semibold text-slate-200">Getting started</h2>
          <p className="mt-0.5 text-[11px] text-slate-500">
            {c}
            {` of `}
            {s.length}
            {` complete`}
          </p>
        </div>
        <button
          type="button"
          onClick={t}
          aria-label="Dismiss getting started"
          title="Dismiss checklist"
          className="rounded-sm p-1 text-slate-500 hover:bg-slate-800 hover:text-slate-200"
        >
          <XIcon size={13} />
        </button>
      </div>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-blue-500 transition-[width]"
          style={{
            width: `${(c / s.length) * 100}%`,
          }}
        />
      </div>
      <ul className="mt-2 space-y-0.5">
        {s.map((e) => (
          <li key={e.id}>
            <button
              type="button"
              onClick={l[e.id]}
              className="flex w-full items-center gap-2 rounded-sm px-1.5 py-1.5 text-left text-xs text-slate-400 hover:bg-slate-800 hover:text-slate-200"
            >
              {e.complete ? (
                <CircleCheckIcon size={14} className="shrink-0 text-emerald-500" />
              ) : (
                <CircleIcon size={14} className="shrink-0 text-slate-600" />
              )}
              <span className={e.complete ? `text-slate-500 line-through` : ``}>{e.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};
function getChecklistState(e) {
  let t = Ot(e.metadata).trim(),
    n =
      e.metadata.title.trim() !== `` &&
      e.metadata.title.trim() !== Wt.title &&
      t !== `` &&
      t !== `Unknown Author` &&
      e.metadata.language.trim() !== ``,
    r = Et(Dt).trim(),
    i = e.chapters.some((e) => {
      let t = Et(e.content).trim();
      return (t !== `` && t !== r) || /<img\b/i.test(e.content);
    });
  return [
    {
      id: `identify`,
      label: `Identify the book`,
      complete: n,
    },
    {
      id: `content`,
      label: `Add or import content`,
      complete: i,
    },
    {
      id: `cover`,
      label: `Add a cover (recommended)`,
      complete: e.coverImage !== null,
    },
    {
      id: `preview`,
      label: `Preview the book`,
      complete: e.onboarding.previewVisited,
    },
    {
      id: `export`,
      label: `Export successfully`,
      complete: e.onboarding.successfulExport,
    },
  ];
}
export { GettingStarted };
