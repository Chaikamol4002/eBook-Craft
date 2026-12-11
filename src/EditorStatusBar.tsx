// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import {
  Mt as FileTextIcon,
  Jt as Clock3Icon,
  _ as TargetIcon,
  un as BookOpenIcon,
  Zt as CircleExclamationPointIcon,
  st as LoaderCircleIcon,
  in as CheckIcon,
} from './react-Be2hsI1Y.js';
import { formatNumber } from './editorCore.js';
var EditorStatusBar = ({
  currentLabel: e,
  currentWords: t,
  currentChars: n,
  bookWords: r,
  bookChars: i,
  chapterCount: a,
  isCssMode: o,
  cssChars: s,
  saveStatus: c,
  lastSavedAt: l = null,
  readingMinutes: u = 0,
  goalMetric: d = `words`,
  manuscriptProgress: f = 0,
  manuscriptTarget: p = null,
  sessionProgress: m = 0,
  sessionTarget: h = null,
  sessionElapsedMs: g = 0,
}) => (
  <div
    className="shrink-0 min-h-7 flex items-center justify-between gap-4 px-3 bg-slate-900 border-t border-slate-800 text-[11px] text-slate-500 select-none overflow-hidden"
    style={{
      paddingBottom: `env(safe-area-inset-bottom)`,
    }}
  >
    <div className="flex items-center gap-4 min-w-0">
      {o ? (
        <span className="flex items-center gap-1.5 truncate">
          <FileTextIcon size={12} className="shrink-0 text-slate-600" />
          <span className="text-slate-400">Global CSS</span>
          <span className="text-slate-600">·</span>
          <span>
            {formatNumber(s)}
            {` chars`}
          </span>
        </span>
      ) : (
        <span className="flex items-center gap-1.5 truncate">
          <FileTextIcon size={12} className="shrink-0 text-slate-600" />
          <span className="text-slate-400 truncate max-w-[140px]" title={e}>
            {e || `Chapter`}
          </span>
          <span className="text-slate-600">·</span>
          <span className="tabular-nums">
            {formatNumber(t)}
            {` words`}
          </span>
          <span className="text-slate-600">·</span>
          <span className="tabular-nums">
            {formatNumber(n)}
            {` chars`}
          </span>
        </span>
      )}
    </div>
    <div className="flex items-center gap-4 shrink-0">
      <span
        className="hidden lg:flex items-center gap-1.5"
        title="Estimated reading time at 250 words per minute"
      >
        <Clock3Icon size={12} className="shrink-0 text-slate-600" />
        <span className="tabular-nums">
          {formatNumber(u)}
          {` min read`}
        </span>
      </span>
      {(p !== null || h !== null) && (
        <span
          className="hidden xl:flex items-center gap-1.5"
          title={`Manuscript: ${formatNumber(f)}${p ? ` / ${formatNumber(p)}` : ``} ${d}; session: ${m >= 0 ? `+` : ``}${formatNumber(m)}${h ? ` / ${formatNumber(h)}` : ``} in ${formatElapsedTime(g)}`}
        >
          <TargetIcon size={12} className="shrink-0 text-slate-600" />
          {p !== null && (
            <span className="tabular-nums">
              {formatNumber(f)}/{formatNumber(p)}
            </span>
          )}
          {h !== null && (
            <span className="tabular-nums">
              {`session `}
              {m >= 0 ? `+` : ``}
              {formatNumber(m)}/{formatNumber(h)}
            </span>
          )}
        </span>
      )}
      <span className="hidden sm:flex items-center gap-1.5" title="Whole-book totals">
        <BookOpenIcon size={12} className="shrink-0 text-slate-600" />
        <span className="tabular-nums">
          {formatNumber(a)}
          {` ch`}
        </span>
        <span className="text-slate-600">·</span>
        <span className="tabular-nums">
          {formatNumber(r)}
          {` words`}
        </span>
        <span className="text-slate-600">·</span>
        <span className="tabular-nums">
          {formatNumber(i)}
          {` chars`}
        </span>
      </span>
      {c === `dirty` && (
        <span className="flex items-center gap-1.5 text-amber-400/90" aria-live="polite">
          <CircleExclamationPointIcon size={12} />
          {` Unsaved changes`}
        </span>
      )}
      {c === `saving` && (
        <span className="flex items-center gap-1.5 text-slate-400" aria-live="polite">
          <LoaderCircleIcon size={12} className="animate-spin" />
          {` Saving…`}
        </span>
      )}
      {c === `saved` && l !== null && (
        <span
          className="flex items-center gap-1.5 text-green-500/80"
          aria-live="polite"
          title={new Date(l).toLocaleString()}
        >
          <CheckIcon size={12} />
          {` Saved at `}
          {formatSaveTime(l)}
        </span>
      )}
      {c === `error` && (
        <span
          className="flex items-center gap-1.5 text-red-400"
          aria-live="polite"
          title="Changes could not be saved to this browser"
        >
          <CircleExclamationPointIcon size={12} />
          {` Not saved`}
        </span>
      )}
    </div>
  </div>
);
var formatElapsedTime = (e) => {
  let t = Math.floor(e / 6e4);
  return t >= 60 ? `${Math.floor(t / 60)}h ${t % 60}m` : `${t}m`;
};
var formatSaveTime = (e) =>
  new Date(e).toLocaleTimeString([], {
    hour: `2-digit`,
    minute: `2-digit`,
  });
export { EditorStatusBar };
