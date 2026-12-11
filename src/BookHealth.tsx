// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { React } from './editorCore.js';
import {
  Qt as CircleCheckIcon,
  r as WrenchIcon,
  Rt as EyeOffIcon,
  Vt as DownloadIcon,
} from './react-Be2hsI1Y.js';
var BookHealth = ({
  issues: e,
  allIssues: t,
  pending: n,
  targetVersion: r,
  onTargetVersionChange: i,
  onGoToIssue: a,
  onIgnore: o,
  onFix: s,
  onExportReport: c,
}) => {
  let [l, u] = (0, React.useState)(!1),
    d = l ? t : e,
    f = (0, React.useMemo)(
      () =>
        ISSUE_GROUPS.map((e) => ({
          category: e,
          issues: d.filter((t) => t.category === e),
        })).filter((e) => e.issues.length > 0),
      [d],
    );
  return (
    <div className="flex h-full min-h-0 flex-col bg-slate-900 text-slate-300">
      <header className="border-b border-slate-800 p-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-white">Book Health</h2>
          {n && <span className="text-[10px] text-slate-500">Checking…</span>}
        </div>
        <div className="mt-2 flex gap-2">
          <select
            aria-label="Book Health EPUB target"
            value={r}
            onChange={(e) => i(Number(e.target.value))}
            className="flex-1 rounded-sm border border-slate-700 bg-slate-950 p-1 text-xs"
          >
            <option value={2}>EPUB 2</option>
            <option value={3}>EPUB 3</option>
          </select>
          <button onClick={() => u((e) => !e)} className="rounded-sm bg-slate-800 px-2 text-xs">
            {l ? `Hide ignored` : `Show ignored`}
          </button>
        </div>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto p-2">
        {!n && e.length === 0 && (
          <div className="p-6 text-center text-sm text-emerald-300">
            <CircleCheckIcon className="mx-auto mb-2" />
            No active findings
          </div>
        )}
        {f.map((e) => (
          <section className="mb-4" key={e.category}>
            <h3 className="mb-1 px-1 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              {e.category}
            </h3>
            <div className="space-y-1">
              {e.issues.map((e) => (
                <article
                  className={`rounded-sm border p-2 text-xs ${e.level === `error` ? `border-red-800 bg-red-950/20` : e.level === `warning` ? `border-amber-800 bg-amber-950/20` : `border-slate-800 bg-slate-950/40`}`}
                  key={e.key}
                >
                  <button onClick={() => a(e)} className="w-full text-left leading-relaxed">
                    {e.message}
                  </button>
                  <div className="mt-2 flex justify-end gap-2">
                    {e.fixId && (
                      <button onClick={() => s(e.fixId)} className="text-blue-300">
                        <WrenchIcon className="inline" size={12} />
                        {` Fix`}
                      </button>
                    )}
                    <button onClick={() => o(e.key)} className="text-slate-500">
                      <EyeOffIcon className="inline" size={12} />
                      {` Ignore`}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
      <footer className="border-t border-slate-800 p-2">
        <button onClick={c} className="w-full rounded-sm bg-slate-800 p-2 text-xs text-slate-200">
          <DownloadIcon className="mr-1 inline" size={13} />
          Export accessibility report
        </button>
      </footer>
    </div>
  );
};
var ISSUE_GROUPS = [
  `structure`,
  `metadata`,
  `markup`,
  `links`,
  `assets`,
  `accessibility`,
  `compatibility`,
  `package`,
];
export { BookHealth };
