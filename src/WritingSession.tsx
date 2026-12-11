// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { jt as FocusIcon, R as RotateCcwIcon } from './react-Be2hsI1Y.js';
import { Mo } from './editorCore.js';
var WritingSession = ({
  activeChapter: e,
  currentStats: t,
  bookStats: n,
  goal: r,
  session: i,
  typewriterMode: a,
  onGoalChange: o,
  onTypewriterModeChange: s,
  onEnterFocus: c,
  onNotesChange: l,
  onChapterGoalChange: u,
}) => (
  <div className="min-h-0 flex-1 overflow-y-auto">
    <div className="space-y-4 px-3 py-4">
      <button
        type="button"
        disabled={!e}
        onClick={c}
        className="flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <FocusIcon size={15} />
        {` Focus writing`}
      </button>
      <label className="flex items-center justify-between gap-3 text-sm text-slate-300">
        <span>
          <span className="block font-medium">Typewriter scrolling</span>
          <span className="block text-[11px] text-slate-500">Keep the live caret near the center.</span>
        </span>
        <input
          type="checkbox"
          checked={a}
          onChange={(e) => s(e.target.checked)}
          className="h-4 w-4 accent-blue-500"
        />
      </label>
      <section className="space-y-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Writing goals</h3>
          <select
            aria-label="Writing goal metric"
            value={r.metric}
            onChange={(e) =>
              o({
                ...r,
                metric: e.target.value,
              })
            }
            className="rounded-sm border border-slate-700 bg-slate-900 px-2 py-1 text-xs text-slate-300"
          >
            <option value="words">Words</option>
            <option value="characters">Characters</option>
          </select>
        </div>
        <label className="block text-[11px] text-slate-500">
          Manuscript target
          <input
            aria-label="Manuscript target"
            type="number"
            min={1}
            step={1}
            value={r.manuscriptTarget ?? ``}
            onChange={(e) =>
              o({
                ...r,
                manuscriptTarget: parseGoalTarget(e.target.value),
              })
            }
            placeholder="No target"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-200 outline-hidden focus:border-blue-500"
          />
        </label>
        <label className="block text-[11px] text-slate-500">
          Session target
          <input
            aria-label="Session target"
            type="number"
            min={1}
            step={1}
            value={r.sessionTarget ?? ``}
            onChange={(e) =>
              o({
                ...r,
                sessionTarget: parseGoalTarget(e.target.value),
              })
            }
            placeholder="No target"
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-900 px-2.5 py-2 text-sm text-slate-200 outline-hidden focus:border-blue-500"
          />
        </label>
        <GoalMeter
          label="Manuscript"
          value={i.manuscriptProgress}
          target={i.manuscriptTarget}
          ratio={i.manuscriptCompletion}
        />
        <GoalMeter
          label={`Session · ${formatSessionTime(i.elapsedMs)}`}
          value={i.netProgress}
          target={i.target}
          ratio={i.completion}
        />
        <button
          type="button"
          onClick={i.reset}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-slate-200"
        >
          <RotateCcwIcon size={12} />
          {` Reset session baseline`}
        </button>
        <p className="text-[11px] text-slate-600">
          {n.words.toLocaleString()}
          {` words · about `}
          {i.readingMinutes.toLocaleString()}
          {` min reading time`}
        </p>
      </section>
    </div>
    <ChapterGoalEditor chapter={e} metric={r.metric} stats={t} onNotesChange={l} onGoalTargetChange={u} />
  </div>
);
var parseGoalTarget = (e) => {
  if (e.trim() === ``) return null;
  let t = Number(e);
  return Number.isFinite(t) && t > 0 ? Math.floor(t) : null;
};
var GoalMeter = ({ value: e, target: t, ratio: n, label: r }) => (
  <div>
    <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
      <span>{r}</span>
      <span className="tabular-nums text-slate-400">
        {e.toLocaleString()}
        {t ? ` / ${t.toLocaleString()}` : ``}
      </span>
    </div>
    {t !== null && (
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-emerald-500"
          style={{
            width: `${n * 100}%`,
          }}
        />
      </div>
    )}
  </div>
);
var formatSessionTime = (e) => {
  let t = Math.floor(e / 6e4),
    n = Math.floor(t / 60),
    r = t % 60;
  return n > 0 ? `${n}h ${r}m` : `${r}m`;
};
var ChapterGoalEditor = ({ chapter: e, metric: t, stats: n, onNotesChange: r, onGoalTargetChange: i }) => {
  if (!e) return <p className="px-3 py-4 text-xs text-slate-500">Open a chapter to add notes.</p>;
  let a = t === `characters` ? n.characters : n.words,
    o = e.goalTarget ?? null,
    s = o ? Math.min(100, Math.max(0, (a / o) * 100)) : 0;
  return (
    <section className="space-y-3 border-t border-slate-800 px-3 py-4">
      <div>
        <label
          htmlFor={`chapter-goal-${e.id}`}
          className="mb-1 block text-[11px] font-medium uppercase tracking-wide text-slate-500"
        >
          Chapter goal ({t})
        </label>
        <input
          id={`chapter-goal-${e.id}`}
          type="number"
          min={1}
          step={1}
          value={o ?? ``}
          placeholder="No target"
          onChange={(t) => i(e.id, Mo(t.target.value))}
          className="w-full rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm text-slate-200 outline-hidden focus:border-blue-500"
        />
        {o !== null && (
          <div className="mt-2" title={`${a.toLocaleString()} of ${o.toLocaleString()} ${t}`}>
            <div className="h-1.5 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-500"
                style={{
                  width: `${s}%`,
                }}
              />
            </div>
            <p className="mt-1 text-[11px] tabular-nums text-slate-500">
              {a.toLocaleString()}
              {` / `}
              {o.toLocaleString()}
            </p>
          </div>
        )}
      </div>
      <div>
        <label
          htmlFor={`chapter-notes-${e.id}`}
          className="mb-1 block text-[11px] font-medium uppercase tracking-wide text-slate-500"
        >
          Private chapter notes
        </label>
        <textarea
          id={`chapter-notes-${e.id}`}
          value={e.notes ?? ``}
          onChange={(t) => r(e.id, t.target.value)}
          rows={7}
          placeholder="Outline, continuity reminders, research…"
          className="w-full resize-y rounded-md border border-slate-700 bg-slate-950 px-2.5 py-2 text-sm leading-5 text-slate-200 outline-hidden placeholder:text-slate-600 focus:border-blue-500"
        />
        <p className="mt-1 text-[11px] text-slate-600">
          Stored with the project; never included in publication exports.
        </p>
      </div>
    </section>
  );
};
export { WritingSession };
