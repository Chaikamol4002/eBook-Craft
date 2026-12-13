// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { addThaiWordBreaks } from './offlineText.js';
import { driveSync, setDrivePullGuard, syncDriveNow } from './driveSync.js';
const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      'assets/vendor-D1sswPsf.js',
      'assets/rolldown-runtime-XKyaHtl9.js',
      'assets/kepubConverter.js',
      'assets/zip-BvQTxxW0.js',
      'assets/RevisionHistoryModal.js',
      'assets/react-Be2hsI1Y.js',
      'assets/bookState.js',
      'assets/ModalShell.js',
      'assets/MetadataModal.js',
      'assets/FontManagerModal.js',
      'assets/ImageManagerModal.js',
      'assets/ProjectLibraryModal.js',
      'assets/StartCenterModal.js',
    ]),
) => i.map((i) => d[i]);
import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import {
  $ as PanelLeftCloseIcon,
  $t as CircleCheckBigIcon,
  A as Settings2Icon,
  B as RegexIcon,
  Bt as EllipsisVerticalIcon,
  C as StarIcon,
  Ct as HeartIcon,
  D as SparklesIcon,
  Dt as HardDriveIcon,
  E as SquareCheckBigIcon,
  Et as Heading1Icon,
  F as ScanLineIcon,
  Ft as FileDownIcon,
  G as PlayIcon,
  Gt as CopyIcon,
  H as RedoIcon,
  Ht as CropIcon,
  I as SaveIcon,
  It as FileCheckIcon,
  J as PilcrowIcon,
  Jt as Clock3Icon,
  Kt as CodeIcon,
  L as RotateCwIcon,
  Lt as EyeIcon,
  M as SearchIcon,
  Mt as FileTextIcon,
  N as SearchXIcon,
  Nt as FilePlusIcon,
  O as SlidersHorizontalIcon,
  Ot as HandIcon,
  P as ScissorsIcon,
  Pt as FilePlusCornerIcon,
  Q as PanelLeftOpenIcon,
  Qt as CircleCheckIcon,
  R as RotateCcwIcon,
  Rt as EyeOffIcon,
  S as StickyNoteIcon,
  St as ImagePlusIcon,
  T as SquareSplitHorizontalIcon,
  Tt as Heading2Icon,
  U as Redo2Icon,
  Ut as CornerUpLeftIcon,
  V as RefreshCwIcon,
  Vt as DownloadIcon,
  W as PlusIcon,
  Wt as CornerDownLeftIcon,
  X as PenIcon,
  Xt as CirclePlusIcon,
  Y as PencilIcon,
  Yt as CircleIcon,
  Z as PenLineIcon,
  Zt as CircleExclamationPointIcon,
  _ as TargetIcon,
  _n as ue,
  _t as LayersIcon,
  a as UploadIcon,
  an as CaseSensitiveIcon,
  at as MinusIcon,
  b as SwitchCameraIcon,
  bt as InfoIcon,
  c as UnderlineIcon,
  cn as BookmarkMinusIcon,
  ct as ListIcon,
  d as TrashIcon,
  dn as BookBookmarkIcon,
  dt as Link2Icon,
  en as ChevronUpIcon,
  et as PaintbrushIcon,
  f as TextWrapIcon,
  fn as ArrowUpIcon,
  ft as Link2OffIcon,
  g as TextAlignCenterIcon,
  gt as LayoutTemplateIcon,
  h as TextAlignEndIcon,
  hn as ArchiveIcon,
  ht as LetterBIcon,
  i as WandSparklesIcon,
  in as CheckIcon,
  it as MonitorIcon,
  j as SendIcon,
  jt as FocusIcon,
  k as SettingsIcon,
  kt as GripVerticalIcon,
  l as TypeIcon,
  ln as BookUp2Icon,
  lt as ListTreeIcon,
  m as TextAlignJustifyIcon,
  mn as ArrowDownIcon,
  mt as LetterHIcon,
  n as XIcon,
  nn as ChevronLeftIcon,
  nt as NotebookPenIcon,
  o as UndoIcon,
  on as CameraIcon,
  ot as MenuIcon,
  p as TextAlignStartIcon,
  pn as ArrowLeftIcon,
  pt as LightbulbIcon,
  qt as ClockIcon,
  r as WrenchIcon,
  rn as ChevronDownIcon,
  rt as MoveVerticalIcon,
  s as Undo2Icon,
  sn as BookmarkPlusIcon,
  st as LoaderCircleIcon,
  t as st,
  tn as ChevronRightIcon,
  tt as NotebookTextIcon,
  u as TriangleExclamationPointIcon,
  un as BookOpenIcon,
  ut as ListOrderedIcon,
  vn as pt,
  vt as KeyRoundIcon,
  w as SquareIcon,
  wt as Heading3Icon,
  x as StrikethroughIcon,
  xt as ImageIcon,
  y as TabletIcon,
  yn as bt,
  yt as ItalicIcon,
  z as RotateCcwClockIcon,
  zt as EraserIcon,
} from './react-Be2hsI1Y.js';
import { t as ModalShell } from './ModalShell.js';
import { n as Tt, t as G } from './projectDatabase.js';
import {
  A as Et,
  B as Dt,
  C as Ot,
  D as K,
  E as kt,
  F as At,
  H as jt,
  I as Mt,
  L as Nt,
  M as Pt,
  N as Ft,
  O as It,
  P as Lt,
  R as Rt,
  S as zt,
  T as Bt,
  V as Vt,
  _ as Ht,
  a as Ut,
  b as Wt,
  c as Gt,
  d as Kt,
  f as qt,
  g as Jt,
  h as Yt,
  i as normalizeMetadata,
  j as Zt,
  k as Qt,
  l as $t,
  m as en,
  n as createBookState,
  o as nn,
  p as rn,
  r as restoreBookState,
  s as on,
  t as sn,
  u as cn,
  v as ln,
  w as un,
  x as dn,
  y as fn,
  z as pn,
} from './bookState.js';
import { a as mn, i as hn, l as q, o as gn, s as _n } from './vendor-D1sswPsf.js';
import {
  a as vn,
  c as yn,
  d as bn,
  i as xn,
  l as Sn,
  n as Cn,
  o as wn,
  r as Tn,
  s as En,
  t as Dn,
  u as On,
} from './zip-BvQTxxW0.js';
import {
  C as kn,
  D as An,
  E as jn,
  S as Mn,
  T as Nn,
  _ as Pn,
  a as Fn,
  b as In,
  c as Ln,
  d as Rn,
  f as zn,
  g as J,
  h as Bn,
  i as Vn,
  l as Hn,
  m as Un,
  n as Wn,
  o as Gn,
  p as Kn,
  r as qn,
  s as Jn,
  t as Yn,
  u as Xn,
  v as Zn,
  w as Qn,
  x as $n,
  y as er,
} from './codemirror-Dp_mHGjs.js';
(function () {
  let e = document.createElement(`link`).relList;
  if (e && e.supports && e.supports(`modulepreload`)) return;
  for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
  new MutationObserver((e) => {
    for (let t of e)
      if (t.type === `childList`)
        for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
  }).observe(document, {
    childList: !0,
    subtree: !0,
  });
  function t(e) {
    let t = {};
    return (
      e.integrity && (t.integrity = e.integrity),
      e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy),
      (t.credentials =
        e.crossOrigin === `use-credentials`
          ? `include`
          : e.crossOrigin === `anonymous`
            ? `omit`
            : `same-origin`),
      t
    );
  }
  function n(e) {
    if (e.ep) return;
    e.ep = !0;
    let n = t(e);
    fetch(e.href, n);
  }
})();
var React = e(bt(), 1),
  ReactDOM = e(ue(), 1);
function nr(e, t, n = !0) {
  let r = (0, React.useRef)(t);
  ((r.current = t),
    (0, React.useEffect)(() => {
      if (!n) return;
      let t = (t) => {
        let n = e.current;
        n && !n.contains(t.target) && r.current();
      },
        i = (e) => {
          e.key === `Escape` && r.current();
        };
      return (
        document.addEventListener(`mousedown`, t),
        document.addEventListener(`keydown`, i),
        () => {
          (document.removeEventListener(`mousedown`, t), document.removeEventListener(`keydown`, i));
        }
      );
    }, [e, n]));
}
function rr({ rowCount: e, rowHeight: t, scrollTop: n, viewportHeight: r, overscan: i, threshold: a }) {
  let o = e > a;
  if (!o)
    return {
      shouldVirtualize: o,
      first: 0,
      visibleCount: e,
      last: e,
    };
  let s = Math.max(0, Math.floor(n / t) - i),
    c = Math.ceil(r / t) + i * 2;
  return {
    shouldVirtualize: o,
    first: s,
    visibleCount: c,
    last: Math.min(e, s + c),
  };
}
var recoveredJsx = st(),
  SelectionCheckbox = ({
    checked: e,
    ariaLabel: t,
    onChange: n,
    onClick: r,
    indeterminate: i = !1,
    active: a = !1,
    className: o = ``,
  }) => {
    let s = (0, React.useRef)(null);
    return (
      (0, React.useEffect)(() => {
        s.current && (s.current.indeterminate = i);
      }, [i]),
      (
        <span className={`relative flex h-5 w-5 shrink-0 items-center justify-center ${o}`}>
          <input
            ref={s}
            type="checkbox"
            aria-label={t}
            checked={e}
            onChange={n}
            onClick={r}
            className={`peer h-[18px] w-[18px] cursor-pointer appearance-none rounded-sm border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-1 ${a ? `border-blue-200/80 bg-blue-700 checked:border-white checked:bg-white/20 focus-visible:ring-offset-blue-600` : `border-slate-600 bg-slate-950/80 hover:border-slate-400 checked:border-blue-400 checked:bg-blue-600 focus-visible:ring-offset-slate-900`}`}
          />
          {i ? (
            <MinusIcon
              aria-hidden="true"
              size={12}
              strokeWidth={3}
              className="pointer-events-none absolute text-blue-200"
            />
          ) : (
            <CheckIcon
              aria-hidden="true"
              size={12}
              strokeWidth={3}
              className="pointer-events-none absolute text-white opacity-0 transition-opacity peer-checked:opacity-100"
            />
          )}
        </span>
      )
    );
  },
  ChapterListItem = ({
    chapter: e,
    index: t,
    totalChapters: n,
    virtualized: r,
    isActive: i,
    isSelected: a,
    isDragOver: o,
    isDragging: s,
    isTouchDevice: c,
    onSelect: l,
    onToggleSelected: u,
    isEditing: d,
    draftTitle: f,
    onDraftTitleChange: p,
    onStartRename: m,
    onCommitRename: h,
    onCancelRename: g,
    onReorderPointerDown: _,
    onReorderPointerMove: v,
    onReorderPointerUp: y,
    onReorderPointerCancel: b,
    onReorderChapters: x,
    onAddChapter: S,
    onDeleteChapter: C,
  }) => (
    <div
      data-chapter-index={t}
      data-active={i}
      onClick={() => l(e.id)}
      style={
        r
          ? {
            height: 38,
            transform: `translateY(${t * 38}px)`,
          }
          : void 0
      }
      className={`${r ? `absolute inset-x-0 top-0` : ``} group flex items-center justify-between pl-4 pr-2 py-2 cursor-pointer transition-colors border-t-2 border-transparent ${i ? `bg-blue-600 text-white` : a ? `bg-blue-950/70 text-blue-200` : `text-slate-400 hover:bg-slate-800 hover:text-slate-100`} ${o ? `border-t-blue-400` : ``}`}
    >
      <div className="flex items-center gap-2 overflow-hidden flex-1">
        <SelectionCheckbox
          checked={a}
          ariaLabel={`Select ${e.title}`}
          active={i}
          onChange={() => { }}
          onClick={(t) => {
            (t.stopPropagation(), u(e.id, t.shiftKey));
          }}
        />
        <div
          onPointerDown={(e) => _(e, t)}
          onPointerMove={v}
          onPointerUp={y}
          onPointerCancel={b}
          onClick={(e) => e.stopPropagation()}
          style={{
            touchAction: `none`,
          }}
          title="Drag to reorder"
          className={`-m-1 p-1 text-slate-600 hover:text-slate-300 ${s ? `cursor-grabbing` : `cursor-grab`}`}
        >
          <GripVerticalIcon size={14} />
        </div>
        <FileTextIcon size={14} className="shrink-0" />
        <span
          className={`w-6 shrink-0 text-right text-xs tabular-nums ${i ? `text-blue-100` : `text-slate-500 group-hover:text-slate-300`}`}
        >
          {t + 1}.
        </span>
        {d ? (
          <input
            type="text"
            value={f}
            autoFocus={!0}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => p(e.target.value)}
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              e.key === `Enter` ? (e.preventDefault(), h()) : e.key === `Escape` && (e.preventDefault(), g());
            }}
            onBlur={h}
            className="flex-1 min-w-0 bg-slate-950 text-white text-sm px-1 py-0.5 rounded-sm border border-blue-500 focus:outline-hidden"
          />
        ) : (
          <span
            className="truncate select-none"
            title="Double-click to rename"
            onDoubleClick={(t) => {
              (t.stopPropagation(), m(e));
            }}
          >
            {e.title}
          </span>
        )}
      </div>
      <div
        className={`flex items-center transition-opacity ${c ? `opacity-100` : `opacity-100 md:opacity-0 md:group-hover:opacity-100`}`}
      >
        <button
          onClick={(e) => {
            (e.stopPropagation(), t > 0 && x(t, t - 1));
          }}
          disabled={t === 0}
          title="Move Up"
          className={`p-1 hover:text-blue-300 disabled:opacity-30 ${c ? `` : `md:hidden`}`}
        >
          <ChevronUpIcon size={14} />
        </button>
        <button
          onClick={(e) => {
            (e.stopPropagation(), t < n - 1 && x(t, t + 1));
          }}
          disabled={t === n - 1}
          title="Move Down"
          className={`p-1 hover:text-blue-300 disabled:opacity-30 ${c ? `` : `md:hidden`}`}
        >
          <ChevronDownIcon size={14} />
        </button>
        <button
          onClick={(e) => {
            (e.stopPropagation(), S(t));
          }}
          title="Insert Chapter Below"
          className="p-1 hover:text-green-300"
        >
          <CirclePlusIcon size={14} />
        </button>
        {n > 1 && (
          <button
            onClick={(t) => {
              (t.stopPropagation(), C(e.id));
            }}
            title="Delete Chapter"
            className="p-1 hover:text-red-300"
          >
            <TrashIcon size={14} />
          </button>
        )}
      </div>
    </div>
  ),
  or = {
    sarabunChula: {
      name: `Sarabun Chula (Default)`,
      requiredFonts: [
        {
          name: `TH Sarabun Chula`,
          url: `/fonts/THSarabunChula/THSarabunChula-Regular.otf`,
          fileName: `THSarabunChula-Regular.otf`,
          weight: `normal`,
        },
        {
          name: `TH Sarabun Chula`,
          url: `/fonts/THSarabunChula/THSarabunChula-Bold.otf`,
          fileName: `THSarabunChula-Bold.otf`,
          weight: `bold`,
        },
      ],
      css: `/* TH Sarabun Chula Template */
body {
  font-family: "TH Sarabun Chula", sans-serif;
  line-height: 1.5;
  margin: 1em;
}
body.cover-page {
  margin: 0;
  padding: 0;
  text-align: center;
  background-color: black;
}
.cover-container {
  height: 100vh;
}
h1 {
  font-family: "TH Sarabun Chula", sans-serif;
  font-size: 2em;
  font-weight: 700;
  text-align: center;
  margin-top: 2em;
  margin-bottom: 0em;
}
h2 {
  font-family: "TH Sarabun Chula", sans-serif;
  font-size: 1.8em;
  font-weight: 700;
  text-align: center;
  margin-top: 0em;
  margin-bottom: 1.7em;
}
h3 {
  font-family: "TH Sarabun Chula", sans-serif;
  font-size: 1.6em;
  font-weight: 700;
  text-align: center;
  margin-top: 0em;
  margin-bottom: 1.7em;
}
p {
  font-size: 1.5em;
  margin-bottom: -0.1rem;
  text-indent: 3.5rem;
}
strong {
  font-weight: bold;
}
em {
  font-style: italic;
}
a:link {
  text-decoration: none;
  color: red;
  font-weight: bold;
  margin-left: 1%;
  margin-right: 1%;
}

@page {
  size: A4;
  margin-top: 1cm;
  margin-bottom: 0.8cm;
  margin-left: 0.8cm;
  margin-right: 0.8cm;
}

/* Footnotes Styling */
.footnotes {
  font-size: 1.2em;
  margin-top: 2em;
  padding-top: 1em;
}

.footnote-marker {
  font-size: 0.75em;
  line-height: 0;
  vertical-align: baseline;
  position: relative;
  top: -0.5em;
}

.footnotes ol {
  padding-left: 1.5em;
}

.footnotes li {
  margin-bottom: 0.5em;
}

.footnote-ref {
  vertical-align: super;
  font-size: 0.75em;
  text-decoration: none;
  font-weight: bold;
}

.footnote-backref {
  text-decoration: none;
  margin-left: 0.3em;
  font-family: serif;
}`,
    },
    jsJindara: {
      name: `JS Jindara`,
      requiredFonts: [
        {
          name: `JS Jindara`,
          url: `/fonts/JSJindara/JS-Jindara-Normal.ttf`,
          fileName: `JS-Jindara-Normal.ttf`,
          weight: `normal`,
        },
        {
          name: `JS Jindara`,
          url: `/fonts/JSJindara/JS-Jindara-Normal.ttf`,
          fileName: `JS-Jindara-Bold.ttf`,
          weight: `bold`,
        },
      ],
      css: `/* JS Jindara Template */
body {
  font-family: "JS Jindara", sans-serif;
  line-height: 1.5;
  margin: 1em;
}
body.cover-page {
  margin: 0;
  padding: 0;
  text-align: center;
  background-color: black;
}
.cover-container {
  height: 100vh;
}
h1 {
  font-family: "JS Jindara", sans-serif;
  font-size: 2em;
  font-weight: 700;
  text-align: center;
  margin-top: 2em;
  margin-bottom: 2em;
}
h2 {
  font-family: "JS Jindara", sans-serif;
  font-size: 1.7em;
  font-weight: 700;
  text-align: center;
  margin-top: 0em;
  margin-bottom: 2em;
}
h3 {
  font-family: "JS Jindara", sans-serif;
  font-size: 1.4em;
  font-weight: 700;
  text-align: center;
  margin-top: 1em;
  margin-bottom: 1em;
}
p {
  font-size: 1.5em;
  margin-bottom: -0.1rem;
  text-indent: 2.5rem;
}
strong {
  font-weight: bold;
}
em {
  font-style: italic;
}
a:link {
  text-decoration: none;
  color: red;
  font-weight: bold;
  margin-left: 1%;
  margin-right: 1%;
}

@page {
  size: A4;
  margin-top: 1cm;
  margin-bottom: 0.8cm;
  margin-left: 0.8cm;
  margin-right: 0.8cm;
}

/* Footnotes Styling */
.footnotes {
  font-size: 1.2em;
  margin-top: 2em;
  padding-top: 1em;
}

.footnote-marker {
  font-size: 0.75em;
  line-height: 0;
  vertical-align: baseline;
  position: relative;
  top: -0.5em;
}

.footnotes ol {
  padding-left: 1.5em;
}

.footnotes li {
  margin-bottom: 0.5em;
}

.footnote-ref {
  vertical-align: super;
  font-size: 0.75em;
  text-decoration: none;
  font-weight: bold;
}

.footnote-backref {
  text-decoration: none;
  margin-left: 0.3em;
  font-family: serif;
}`,
    },
    notoSansThai: {
      name: `Noto Sans Thai`,
      requiredFonts: [
        {
          name: `Noto Sans Thai`,
          url: `/fonts/NotoSansThai/NotoSansThai-Regular.ttf`,
          fileName: `NotoSansThai-Regular.ttf`,
        },
      ],
      css: Vt,
    },
    sarabun: {
      name: `Sarabun (Thai)`,
      requiredFonts: [
        {
          name: `Sarabun`,
          url: `/fonts/Sarabun/Sarabun-Regular.ttf`,
          fileName: `Sarabun-Regular.ttf`,
        },
      ],
      css: `/* Sarabun Template */
body {
  font-family: 'Sarabun', sans-serif;
}

@page {
  size: A4;
  margin-top: 1cm;
  margin-bottom: 0.8cm;
  margin-left: 0.8cm;
  margin-right: 0.8cm;
}

h1, h2, h3 {
  font-family: 'Sarabun', sans-serif;
  text-align: center;
  font-weight: 700;
  font-size: 2rem;
  margin-top: 20pt;
  margin-bottom: 20pt;
}

p {
  font-family: 'Sarabun', sans-serif;
  font-weight: normal;
  font-style: normal;
  font-size: 1.2rem;
  text-indent: 10mm;
  margin-top: 15pt;
  margin-bottom: 10pt;
}

strong { font-weight: 700; }
em { font-style: normal; text-decoration: underline; }`,
    },
    serif: {
      name: `Times New Roman (Serif)`,
      css: `body {
  font-family: Georgia, 'Times New Roman', Times, serif;
  line-height: 1.6;
  padding: 1rem;
  max-width: 65ch;
  margin: 0 auto;
  color: #111;
  background-color: #fff;
  text-align: justify;
}

h1, h2, h3 {
  font-family: Helvetica, Arial, sans-serif;
  color: #333;
  margin-top: 1.5em;
}

p {
  margin-bottom: 1em;
}`,
    },
  },
  sr = [
    {
      name: `Chapter 1 / CHAPTER I heading`,
      find: `<p[^>]*>\\s*((?:Chapter|CHAPTER)\\s+(?:\\d+|[IVXLCM]+)[^<]*)</p>`,
      replace: ``,
      hint: `Splits at paragraphs like 'Chapter 12' or 'CHAPTER IV'; the heading becomes the chapter title.`,
      kind: `split`,
    },
    {
      name: `บทที่ 1 (Thai chapter)`,
      find: `<p[^>]*>\\s*(บทที่\\s*\\d+[^<]*)</p>`,
      replace: ``,
      hint: `Splits at Thai chapter headings like 'บทที่ 12'.`,
      kind: `split`,
    },
    {
      name: `ตอนที่ / Episode / Part heading`,
      find: `<p[^>]*>\\s*((?:ตอนที่|Episode|EP\\.?|Part)\\s*\\d+[^<]*)</p>`,
      replace: ``,
      hint: `Splits at headings like 'ตอนที่ 5', 'Episode 3', 'EP.7' or 'Part 2'.`,
      kind: `split`,
    },
    {
      name: `Numbered heading (1. Title)`,
      find: `<p[^>]*>\\s*(\\d{1,4}\\s*[.:]\\s+[^<]{1,60})</p>`,
      replace: ``,
      hint: `Splits at short numbered headings like '12. The Storm' or '3: Departure'.`,
      kind: `split`,
    },
    {
      name: `HTML headings (h1–h3)`,
      find: `<h[1-3][^>]*>(.*?)</h[1-3]>`,
      replace: ``,
      hint: `Splits at every h1–h3 tag, using its text as the chapter title.`,
      kind: `split`,
    },
    {
      name: `Prologue / Epilogue / Preface heading`,
      find: `<p[^>]*>\\s*((?:Prologue|Epilogue|Interlude|Preface|Introduction|Afterword|Appendix)[^<]*)</p>`,
      replace: ``,
      hint: `Splits at front/back-matter headings like Prologue, Epilogue, Preface or Afterword.`,
      kind: `split`,
    },
    {
      name: `Volume / Book heading`,
      find: `<p[^>]*>\\s*((?:Volume|Vol\\.?|Book)\\s+(?:\\d+|[IVXLCM]+)[^<]*)</p>`,
      replace: ``,
      hint: `Splits at volume-level headings like 'Volume 2', 'Vol. 3' or 'Book IV'.`,
      kind: `split`,
    },
    {
      name: `第1章 (Chinese/Japanese chapter)`,
      find: `<p[^>]*>\\s*(第\\s*[0-9〇一二三四五六七八九十百千万]+\\s*[章节回卷話话部][^<]*)</p>`,
      replace: ``,
      hint: `Splits at CJK headings like '第12章', '第三回' or '第1話'.`,
      kind: `split`,
    },
    {
      name: `제1화 (Korean chapter)`,
      find: `<p[^>]*>\\s*(제\\s*\\d+\\s*[화장부막][^<]*)</p>`,
      replace: ``,
      hint: `Splits at Korean headings like '제12화' or '제3장'.`,
      kind: `split`,
    },
    {
      name: `ภาค / เล่มที่ (Thai volume/part)`,
      find: `<p[^>]*>\\s*((?:ภาคที่|ภาค|เล่มที่|เล่ม)\\s*\\d+[^<]*)</p>`,
      replace: ``,
      hint: `Splits at Thai volume/part headings like 'ภาคที่ 2' or 'เล่มที่ 3'.`,
      kind: `split`,
    },
    {
      name: `Chapter One (word numbers)`,
      find: `<p[^>]*>\\s*((?:Chapter|CHAPTER)\\s+(?:One|Two|Three|Four|Five|Six|Seven|Eight|Nine|Ten|Eleven|Twelve|Thirteen|Fourteen|Fifteen|Sixteen|Seventeen|Eighteen|Nineteen|Twenty)\\b[^<]*)</p>`,
      replace: ``,
      hint: `Splits at spelled-out chapter numbers like 'Chapter Seven' (One through Twenty).`,
      kind: `split`,
    },
    {
      name: `Bold chapter heading`,
      find: `<p[^>]*>\\s*<(?:b|strong)[^>]*>\\s*((?:Chapter|CHAPTER|บทที่|ตอนที่|第)[^<]{0,60}?)\\s*</(?:b|strong)>\\s*</p>`,
      replace: ``,
      hint: `Splits at chapter headings wrapped in bold tags, e.g. a paragraph holding only a bold 'Chapter 3'.`,
      kind: `split`,
    },
    {
      name: `Remove empty paragraphs`,
      find: `<p[^>]*>(?:\\s|&nbsp;)*</p>\\s*`,
      replace: ``,
      hint: `Deletes paragraphs that contain only whitespace or &nbsp;.`,
      kind: `replace`,
    },
    {
      name: `Collapse repeated <br>`,
      find: `(?:<br\\s*/?>\\s*){2,}`,
      replace: `<br/>`,
      hint: `Replaces runs of two or more <br> tags with a single <br/>.`,
      kind: `replace`,
    },
    {
      name: `Strip inline style attributes`,
      find: `\\s*style="[^"]*"`,
      replace: ``,
      hint: `Removes all inline style attributes left over from Word or web sources.`,
      kind: `replace`,
    },
    {
      name: `Strip class attributes`,
      find: `\\s*class="[^"]*"`,
      replace: ``,
      hint: `Removes all class attributes from tags.`,
      kind: `replace`,
    },
    {
      name: `Unwrap <span> tags`,
      find: `</?span[^>]*>`,
      replace: ``,
      hint: `Deletes <span> tags but keeps the text inside them.`,
      kind: `replace`,
    },
    {
      name: `Convert &nbsp; to space`,
      find: `&nbsp;`,
      replace: ` `,
      hint: `Turns non-breaking-space entities into normal spaces.`,
      kind: `replace`,
    },
    {
      name: `Trim spaces inside <p>`,
      find: `(<p[^>]*>)(?:&nbsp;|[ \\t])+|(?:&nbsp;|[ \\t])+(</p>)`,
      replace: `$1$2`,
      hint: `Removes spaces and &nbsp; right after <p> and right before </p>.`,
      kind: `replace`,
    },
    {
      name: `Remove HTML comments`,
      find: `<!--[\\s\\S]*?-->`,
      replace: ``,
      hint: `Deletes <!-- comment --> blocks.`,
      kind: `replace`,
    },
    {
      name: `Normalize scene breaks to <hr/>`,
      find: `<p[^>]*>\\s*(?:[*\\-–—#~]\\s*){3,}</p>`,
      replace: `<hr/>`,
      hint: `Turns separator paragraphs like '* * *' or '---' into a clean <hr/>.`,
      kind: `replace`,
    },
    {
      name: `Remove page-number paragraphs`,
      find: `<p[^>]*>\\s*\\d{1,4}\\s*</p>\\s*`,
      replace: ``,
      hint: `Deletes paragraphs containing only a number — usually page numbers from PDF/OCR sources.`,
      kind: `replace`,
    },
    {
      name: `Remove empty headings`,
      find: `<h[1-6][^>]*>(?:\\s|&nbsp;)*</h[1-6]>\\s*`,
      replace: ``,
      hint: `Deletes heading tags that contain only whitespace.`,
      kind: `replace`,
    },
    {
      name: `Collapse multiple spaces`,
      find: `[ \\t]{2,}`,
      replace: ` `,
      hint: `Replaces runs of spaces or tabs with a single space (applies everywhere, including inside tags).`,
      kind: `replace`,
    },
    {
      name: `Unwrap <font> tags`,
      find: `</?font[^>]*>`,
      replace: ``,
      hint: `Deletes legacy <font> tags but keeps the text.`,
      kind: `replace`,
    },
    {
      name: `Unwrap <div> tags`,
      find: `</?div[^>]*>`,
      replace: ``,
      hint: `Deletes <div> wrappers but keeps their content.`,
      kind: `replace`,
    },
    {
      name: `Unwrap link tags (keep text)`,
      find: `</?a[^>]*>`,
      replace: ``,
      hint: `Deletes <a> tags but keeps the link text. Note: this also removes footnote links.`,
      kind: `replace`,
    },
    {
      name: `Convert <b> to <strong>`,
      find: `<(/?)b>`,
      replace: `<$1strong>`,
      hint: `Rewrites <b> tags as semantic <strong> tags.`,
      kind: `replace`,
    },
    {
      name: `Convert <i> to <em>`,
      find: `<(/?)i>`,
      replace: `<$1em>`,
      hint: `Rewrites <i> tags as semantic <em> tags.`,
      kind: `replace`,
    },
    {
      name: `Curly double quotes → straight`,
      find: `[“”]`,
      replace: `"`,
      hint: `Replaces typographic “ ” quotes with straight ones.`,
      kind: `replace`,
    },
    {
      name: `Curly single quotes → straight`,
      find: `[‘’]`,
      replace: `'`,
      hint: `Replaces typographic ‘ ’ quotes with straight apostrophes.`,
      kind: `replace`,
    },
    {
      name: `Dots to ellipsis (…)`,
      find: `\\.{3,}`,
      replace: `…`,
      hint: `Replaces three or more dots with a single ellipsis character.`,
      kind: `replace`,
    },
    {
      name: `Remove soft hyphens`,
      find: `(?:\\u00AD|&shy;)`,
      replace: ``,
      hint: `Deletes invisible soft-hyphen characters and &shy; entities that break search.`,
      kind: `replace`,
    },
    {
      name: `Remove zero-width characters`,
      find: `[\\u200B\\u200C\\u200D\\uFEFF]`,
      replace: ``,
      hint: `Deletes zero-width spaces, joiners and BOM characters (e.g. from Thai word segmentation).`,
      kind: `replace`,
    },
    {
      name: `Strip attributes from <p> tags`,
      find: `<p\\s+[^>]*>`,
      replace: `<p>`,
      hint: `Resets paragraph tags with classes/styles to a plain <p> — common after Word import.`,
      kind: `replace`,
    },
    {
      name: `Remove Word <o:p> tags`,
      find: `</?o:p[^>]*>`,
      replace: ``,
      hint: `Deletes Microsoft Word's <o:p> artifacts.`,
      kind: `replace`,
    },
    {
      name: `Unwrap <u> tags`,
      find: `</?u>`,
      replace: ``,
      hint: `Deletes <u> underline tags but keeps the text.`,
      kind: `replace`,
    },
    {
      name: `Remove full-width spaces (　)`,
      find: `\\u3000`,
      replace: ` `,
      hint: `Turns CJK full-width spaces (U+3000) into normal spaces.`,
      kind: `replace`,
    },
    {
      name: `Collapse blank lines`,
      find: `\\n{3,}`,
      replace: `

`,
      hint: `Reduces three or more consecutive line breaks to one blank line.`,
      kind: `replace`,
    },
    {
      name: `Remove paragraphs with URLs`,
      find: `<p[^>]*>[^<]*(?:https?://|www\\.)[^<]*</p>\\s*`,
      replace: ``,
      hint: `Deletes paragraphs containing web addresses — typically site watermarks in scraped texts.`,
      kind: `replace`,
    },
    {
      name: `Straight double quotes → curly`,
      find: `"([^"\\n]{1,300})"`,
      replace: `“$1”`,
      hint: `Wraps text in straight double quotes with typographic “ ” pairs.`,
      kind: `replace`,
    },
  ],
  cr = `[{author}] {bookName} {beginChapter}-{endChapter}`,
  lr = /\{(author|bookName|beginChapter|endChapter)\}/g,
  ur = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i,
  dr = 180,
  fr = (e) => (typeof e == `string` && e.trim() ? e.trim() : cr),
  pr = (e, t) => {
    let n = {
      author: t.author.trim(),
      bookName: t.bookName.trim() || `book`,
      beginChapter: String(t.beginChapter),
      endChapter: String(t.endChapter),
    },
      r =
        fr(e)
          .replace(lr, (e, t) => n[t])
          .replace(/[<>:"/\\|?*\x00-\x1F]/g, `_`)
          .replace(/\s+/g, ` `)
          .trim()
          .replace(/[. ]+$/g, ``)
          .slice(0, dr)
          .replace(/[. ]+$/g, ``) || `book`;
    return ur.test(r) ? `_${r}` : r;
  },
  mr = (e) => (e === `kfx` ? `.kfx` : e === `kepub` ? `.kepub.epub` : e === `zip` ? `.zip` : `.epub`),
  hr = (e, t, n) => `${pr(e, t)}${mr(n)}`,
  gr = {
    device: `tablet`,
    orientation: `portrait`,
    zoom: `fit`,
    fontScale: 100,
    lineHeight: 1.5,
    margin: 20,
    theme: `light`,
  },
  _r = [`chapters`, `outline`, `search`],
  vr = [..._r, `health`, `writing`],
  yr = (e, t, n, r) => (typeof e == `number` && Number.isFinite(e) ? Math.min(r, Math.max(n, e)) : t),
  br = (e) => {
    let t = e && typeof e == `object` ? e : {},
      n = t.preview && typeof t.preview == `object` ? t.preview : {},
      r = [`phone`, `tablet`, `eink-small`, `eink-large`, `desktop`],
      i = Array.isArray(t.sidebarTabs) ? [...new Set(t.sidebarTabs.filter((e) => vr.includes(e)))] : [];
    return {
      editorMode: t.editorMode === `visual` ? `visual` : `source`,
      editorFontSize: yr(t.editorFontSize, 14, 12, 32),
      visualEditorZoom: yr(t.visualEditorZoom, 100, 75, 200),
      ocrFontSize: yr(t.ocrFontSize, 14, 12, 32),
      sidebarCollapsed: t.sidebarCollapsed === !0,
      sidebarTabs: i.length > 0 ? i : [..._r],
      preview: {
        device: r.includes(n.device) ? n.device : gr.device,
        orientation: n.orientation === `landscape` ? `landscape` : `portrait`,
        zoom: n.zoom === `fit` ? `fit` : yr(n.zoom, gr.zoom, 50, 150),
        fontScale: yr(n.fontScale, 100, 75, 200),
        lineHeight: yr(n.lineHeight, 1.5, 1, 2),
        margin: yr(n.margin, 20, 0, 80),
        theme: n.theme === `sepia` || n.theme === `dark` ? n.theme : `light`,
      },
      typewriterMode: t.typewriterMode === !0,
      wordWrap: typeof t.wordWrap == `boolean` ? t.wordWrap : null,
      exportFilenameTemplate: fr(t.exportFilenameTemplate),
    };
  },
  xr = {
    async load() {
      let e = await G.getSetting(`preferences`);
      if (e !== void 0) return br(e);
      let [t, n] = await Promise.all([G.getSetting(`editorMode`), G.getSetting(`sidebarCollapsed`)]),
        r = br({
          editorMode: t,
          sidebarCollapsed: n,
        });
      return (await G.setSetting(`preferences`, r), r);
    },
    async save(e) {
      let t = br(e);
      return (await G.setSetting(`preferences`, t), t);
    },
    async update(e) {
      let t = await this.load(),
        n = br({
          ...t,
          ...e,
          preview: e.preview
            ? {
              ...t.preview,
              ...e.preview,
            }
            : t.preview,
        });
      return (await G.setSetting(`preferences`, n), n);
    },
  },
  Sr = {
    languages: [`th-TH`, `en-US`],
    deskew: !1,
    crop: {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
    },
    headerFooter: [],
    ocrScale: 4,
    autoDetectHeadings: !1,
    paragraphStyle: `indent`,
  },
  Cr = (e) => Number(e.slice(1).split(`-`)[0]),
  wr = (e, t) => e.pageCrops?.[t] ?? e.crop,
  Tr = (e, t) => t === `all` || (t === `odd`) == (e % 2 == 0),
  Er = (e, t, n, r) => {
    let i = {
      ...e,
    };
    for (let e = 0; e < r; e++)
      Tr(e, t) &&
        (i[e] = {
          ...n,
        });
    return Object.keys(i).length ? i : void 0;
  },
  Dr = (e, t) => {
    let n = Object.entries(e ?? {}).filter(([e]) => !Tr(Number(e), t));
    return n.length ? Object.fromEntries(n) : void 0;
  },
  Or = (e, t) =>
    JSON.stringify({
      ...e,
      pageCrops: void 0,
    }) ===
    JSON.stringify({
      ...t,
      pageCrops: void 0,
    }),
  kr = (e, t, n, r, i) => ({
    version: 1,
    id: e,
    name: t,
    createdAt: i,
    updatedAt: i,
    pageCount: n,
    hasTextLayer: r,
    settings: {
      ...Sr,
      languages: [...Sr.languages],
      crop: {
        ...Sr.crop,
      },
      headerFooter: [],
    },
    pages: Array.from(
      {
        length: n,
      },
      (e, t) => ({
        index: t,
        status: `pending`,
        lines: [],
        edited: !1,
      }),
    ),
    paragraphs: [],
    chapterBreaks: [],
    images: [],
  }),
  Ar = (e, t) =>
    t.map((t, n) => ({
      id: `p${e}-l${n}`,
      text: t.text,
      bbox: {
        x: t.bbox[0],
        y: t.bbox[1],
        w: t.bbox[2],
        h: t.bbox[3],
      },
      confidence: t.confidence,
    })),
  jr = () => typeof window < `u` && `__TAURI_INTERNALS__` in window,
  Mr = {
    async capabilities() {
      if (!jr())
        return {
          available: !1,
          thaiSupported: !1,
          nativeRender: !1,
          engine: null,
        };
      try {
        return await q(`ocr_capabilities`);
      } catch (e) {
        return {
          available: !1,
          thaiSupported: !1,
          nativeRender: !1,
          engine: null,
          unavailableReason: String(e),
        };
      }
    },
    async pickPdf() {
      let e = await mn({
        multiple: !1,
        filters: [
          {
            name: `PDF`,
            extensions: [`pdf`],
          },
        ],
      });
      return typeof e == `string` ? e : null;
    },
    createProject(e, t) {
      return q(`ocr_create_project`, {
        id: e,
        pdfPath: t,
      });
    },
    copySourcePdf(e, t) {
      return q(`ocr_copy_source_pdf`, {
        id: e,
        pdfPath: t,
      });
    },
    recognizeImage(e, t, n) {
      return q(`ocr_recognize_image`, n, {
        headers: {
          'x-ocr-width': String(e),
          'x-ocr-height': String(t),
        },
      });
    },
    recognizeEncoded(e) {
      return q(`ocr_recognize_encoded`, {
        imageBase64: e,
      });
    },
    appendSourcePdf(e, t, n) {
      return q(`ocr_append_source_pdf`, {
        id: e,
        chunkBase64: t,
        first: n,
      });
    },
    saveProjectFile(e, t, n) {
      return q(`ocr_save_project_file`, {
        id: e,
        projectJson: t,
        metaJson: n,
      });
    },
    loadProjectFile(e) {
      return q(`ocr_load_project_file`, {
        id: e,
      });
    },
    listProjects() {
      return q(`ocr_list_projects`);
    },
    deleteProject(e) {
      return q(`ocr_delete_project`, {
        id: e,
      });
    },
    run(e, t, n) {
      return q(`ocr_run`, {
        projectId: e,
        pages: t,
        settings: n,
      });
    },
    cancel() {
      return q(`ocr_cancel`);
    },
    async extractTextLayer(e, t) {
      return (
        await q(`ocr_extract_text_layer`, {
          projectId: e,
          pages: t,
        })
      ).map((e) => ({
        ...e,
        lines: Ar(e.pageIndex, e.lines),
      }));
    },
    renderRegion(e, t, n, r) {
      let i = {
        ...r,
        crop: wr(r, t),
      };
      return q(`ocr_render_region`, {
        projectId: e,
        pageIndex: t,
        rect: n,
        settings: i,
      });
    },
    onPageDone(e) {
      return _n(`ocr://page-done`, (t) => {
        let n = t.payload;
        e({
          ...n,
          lines: Ar(n.pageIndex, n.lines),
        });
      });
    },
    onPageFailed(e) {
      return _n(`ocr://page-failed`, (t) => e(t.payload));
    },
    onRunDone(e) {
      return _n(`ocr://run-done`, (t) => e(t.payload));
    },
    pageImageUrl(e, t, n, r, i = 2) {
      let a = wr(n, t),
        o = n.deskew || a.top > 0 || a.bottom > 0 || a.left > 0 || a.right > 0;
      return `ocrpage://localhost/${e}/${t}?${new URLSearchParams({
        scale: String(i),
        pre: o ? `1` : `0`,
        deskew: n.deskew ? `1` : `0`,
        ct: String(a.top),
        cb: String(a.bottom),
        cl: String(a.left),
        cr: String(a.right),
        v: String(r),
      })}`;
    },
  };
const offlineLinkTitle = 'Unavailable in the offline edition';
var LicenseBadge = ({ status: e, onClick: t, compact: n = !1, className: r = `` }) => {
  if (!e || e.kind === `not_applicable`) return null;
  let i =
    e.kind === `licensed`
      ? `V4 lifetime license active`
      : e.kind === `invalid`
        ? `License needs attention`
        : e.remaining === null
          ? `Connect to check trial pages`
          : e.remaining === 0 && e.used === e.limit
            ? `Trial complete`
            : `${e.remaining} / ${e.limit} OCR pages remaining`,
    a = e.kind === `trial` && !e.online && e.remaining !== null ? ` · Last checked, offline` : ``;
  return (
    <button
      type="button"
      onClick={t}
      title={`License · ${i}${a}`}
      aria-label={`License · ${i}${a}`}
      className={`inline-flex items-center gap-2 text-left text-sm text-slate-300 hover:bg-slate-800 hover:text-white rounded-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-inset ${n ? `p-2` : `px-3 py-2`} ${r}`}
    >
      <KeyRoundIcon size={n ? 18 : 14} className="shrink-0 text-indigo-400" aria-hidden="true" />
      {!n && (
        <span className="min-w-0 leading-snug">
          {i}
          {a}
        </span>
      )}
    </button>
  );
},
  Fr = 250,
  Ir = 8,
  Lr = 48,
  Rr = 12,
  zr = {
    chapters: {
      label: `Chapters`,
      icon: FileTextIcon,
    },
    outline: {
      label: `Outline`,
      icon: BookBookmarkIcon,
    },
    health: {
      label: `Health`,
      icon: CheckIcon,
    },
    writing: {
      label: `Write`,
      icon: PenLineIcon,
    },
    search: {
      label: `Search`,
      icon: SearchIcon,
    },
  },
  Br = [`chapters`, `outline`, `search`, `health`, `writing`],
  Vr = (e) => {
    let t = Date.now() - e,
      n = Math.floor(t / 6e4);
    if (n < 1) return `just now`;
    if (n < 60) return `${n}m ago`;
    let r = Math.floor(n / 60);
    return r < 24 ? `${r}h ago` : `${Math.floor(r / 24)}d ago`;
  },
  BookSidebar = ({
    state: e,
    onAddChapter: n,
    onReorderChapters: r,
    onSelectChapter: i,
    onSelectGlobalCss: c,
    onOpenTemplateConfig: l,
    onDeleteChapter: u,
    onRenameChapter: d,
    onOpenMetadata: m,
    onOpenFonts: h,
    onOpenImages: g,
    onImportClick: _,
    onMergeClick: y,
    onNewBook: b,
    onOpenGettingStarted: x,
    onOpenLibrary: S,
    onLeaveProject,
    showOcrStudio: C,
    onOpenOcrStudio: w,
    showScanStudio: T,
    onOpenScanStudio: D,
    hideDonate: A,
    showRateApp: j,
    onRateApp: M,
    showAppStoreLink: P,
    showWindowsLink: F,
    showPdfConverterLink: I,
    licenseStatus: L,
    onOpenLicense: R,
    onPrependChapter: z,
    onPrependCover: ee,
    onPrependInfo: B,
    onExportSettings: te,
    onImportSettings: ne,
    projects: re,
    currentProjectId: ie,
    onSwitchProject: ae,
    onDeleteProject: oe,
    selectedChapterIds: U,
    onSelectedChapterIdsChange: se,
    onDuplicateSelected: ce,
    onMergeSelected: le,
    onDeleteSelected: ue,
    onMoveSelected: pe,
    onRenameSelected: me,
    onFormatSelected: he,
    onAutoParagraphSelected: _e,
    onClearAllBooks: ve,
    gettingStartedPanel: ye,
    isOpen: Se,
    onClose: W,
    isSecretMode: Ce,
    activeTab: we,
    onTabChange: Ee,
    tabs: De,
    onTabsChange: ke,
    searchPanel: Ae,
    outlinePanel: je,
    healthPanel: Me,
    writingPanel: Pe,
    isCollapsed: Fe,
    onToggleCollapsed: Ie,
  }) => {
    let [Re, Be] = (0, React.useState)(!1),
      Ve = De.includes(we) ? De : [...De, we],
      He = [...De, ...Br.filter((e) => !De.includes(e))],
      We = (e, t) => {
        let n = [...De];
        (([n[e], n[e + t]] = [n[e + t], n[e]]), ke(n));
      },
      [Ke, qe] = (0, React.useState)(null),
      Je = (0, React.useRef)(null),
      Xe = (t, n, r) => {
        let i = new Set(U);
        if (r && Je.current !== null) {
          let t = Math.min(Je.current, n),
            r = Math.max(Je.current, n);
          for (let n = t; n <= r; n += 1) i.add(e.chapters[n].id);
        } else i.has(t) ? (i.delete(t), (Je.current = n)) : (i.add(t), (Je.current = n));
        se(i);
      },
      Ze = e.chapters.length > 0 && e.chapters.every((e) => U.has(e.id)),
      Qe = !Ze && e.chapters.some((e) => U.has(e.id)),
      $e = (t) => {
        ((Je.current = null), se(t ? new Set(e.chapters.map((e) => e.id)) : new Set()));
      },
      [et, tt] = (0, React.useState)(null),
      [rt, it] = (0, React.useState)(null),
      [at, ot] = (0, React.useState)(``),
      [st, ct] = (0, React.useState)(!1),
      [lt, ut] = (0, React.useState)(() => typeof window > `u` || window.innerWidth >= 768),
      dt = (0, React.useRef)(null),
      [ft, pt] = (0, React.useState)(!1),
      mt = (0, React.useRef)(null),
      [ht, gt] = (0, React.useState)({
        scrollTop: 0,
        viewportHeight: 600,
      }),
      _t = (0, React.useRef)(null),
      bt = (0, React.useRef)(null),
      [xt, St] = (0, React.useState)(!1),
      Ct = (0, React.useRef)(null),
      Tt = (0, React.useRef)(0),
      G = (0, React.useRef)({
        x: 0,
        y: 0,
      }),
      Et = e.chapters.length > Fr;
    ((0, React.useEffect)(() => {
      if (!Et) return;
      let e = _t.current;
      if (!e) return;
      let t = () => {
        gt({
          scrollTop: e.scrollTop,
          viewportHeight: e.clientHeight,
        });
      };
      t();
      let n = new ResizeObserver(t);
      return (n.observe(e), () => n.disconnect());
    }, [Et, e.chapters.length]),
      (0, React.useEffect)(() => {
        if (typeof window > `u` || typeof window.matchMedia != `function`) return;
        let e = window.matchMedia(`(any-pointer: coarse)`),
          t = () => St(e.matches);
        return (t(), e.addEventListener(`change`, t), () => e.removeEventListener(`change`, t));
      }, []),
      (0, React.useEffect)(
        () => () => {
          Ct.current !== null && cancelAnimationFrame(Ct.current);
        },
        [],
      ),
      nr(dt, () => ct(!1), st),
      nr(mt, () => pt(!1), ft));
    let Dt = e.metadata.title?.trim() || `Untitled Book`,
      Ot = (e, t) => {
        if (rt === null && (e.pointerType !== `mouse` || e.button === 0)) {
          (e.preventDefault(), e.stopPropagation());
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch { }
          (qe(t), tt(t));
        }
      },
      K = (e, t) => {
        let n = document.elementFromPoint(e, t)?.closest(`[data-chapter-index]`);
        if (!n) return null;
        let r = Number(n.dataset.chapterIndex);
        return Number.isNaN(r) ? null : r;
      },
      kt = () => {
        ((Tt.current = 0), Ct.current !== null && (cancelAnimationFrame(Ct.current), (Ct.current = null)));
      },
      At = () => {
        let e = _t.current;
        if (!e || Tt.current === 0) {
          Ct.current = null;
          return;
        }
        let t = e.scrollTop;
        if (((e.scrollTop = t + Tt.current * Rr), e.scrollTop === t)) {
          kt();
          return;
        }
        let n = K(G.current.x, G.current.y);
        (n !== null && tt((e) => (n === e ? e : n)), (Ct.current = requestAnimationFrame(At)));
      },
      jt = (e) => {
        if (Ke === null) return;
        (e.preventDefault(),
          (G.current = {
            x: e.clientX,
            y: e.clientY,
          }));
        let t = _t.current;
        if (t) {
          let n = t.getBoundingClientRect();
          (e.clientY < n.top + Lr
            ? (Tt.current = -1)
            : e.clientY > n.bottom - Lr
              ? (Tt.current = 1)
              : (Tt.current = 0),
            Tt.current !== 0 && Ct.current === null && (Ct.current = requestAnimationFrame(At)));
        }
        let n = K(e.clientX, e.clientY) ?? Ke;
        n !== et && tt(n);
      },
      Mt = (e) => {
        kt();
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch { }
        (Ke !== null && et !== null && Ke !== et && r(Ke, et), qe(null), tt(null));
      },
      Nt = (e) => {
        kt();
        try {
          e.currentTarget.releasePointerCapture(e.pointerId);
        } catch { }
        (qe(null), tt(null));
      },
      Pt = (e) => {
        (i(e), window.innerWidth < 768 && W());
      },
      Ft = (e) => {
        (it(e.id), ot(e.title));
      },
      It = () => it(null),
      Lt = () => {
        if (rt === null) return;
        let t = at.trim(),
          n = e.chapters.find((e) => e.id === rt);
        (t && n && t !== n.title && d(rt, t), it(null));
      },
      Rt = (e) => {
        Et &&
          gt({
            scrollTop: e.currentTarget.scrollTop,
            viewportHeight: e.currentTarget.clientHeight,
          });
      },
      zt = bt.current?.offsetTop || 0,
      Bt = Math.max(0, ht.scrollTop - zt),
      { first: Vt, last: Ht } = rr({
        rowCount: e.chapters.length,
        rowHeight: 38,
        scrollTop: Bt,
        viewportHeight: ht.viewportHeight,
        overscan: Ir,
        threshold: Fr,
      }),
      Ut = e.chapters.slice(Vt, Ht);
    return (
      <>
        {Se && <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-40 md:hidden" onClick={W} />}
        <div
          className={`
        editor-sidebar fixed inset-y-0 left-0 z-50 w-72 max-w-[85vw] bg-slate-900 border-r border-slate-800 flex flex-col h-full text-sm transition-[transform,width] duration-300 ease-in-out
        md:relative md:translate-x-0
        ${Fe ? `md:w-12` : ``}
        ${Se ? `translate-x-0` : `-translate-x-full`}
      `}
          style={{
            paddingTop: `env(safe-area-inset-top)`,
            paddingBottom: `env(safe-area-inset-bottom)`,
            paddingLeft: `env(safe-area-inset-left)`,
          }}
        >
          {Fe && (
            <div className="hidden md:flex flex-col items-center gap-1 py-3 flex-1">
              <button
                type="button"
                onClick={onLeaveProject ?? S}
                aria-label="Close project and open Project Library"
                title="Close project and open Project Library"
                className={`rounded-sm p-2 hover:bg-slate-800 hover:text-white ${Ce ? `text-red-500` : `text-blue-500`}`}
              >
                <BookOpenIcon size={18} aria-hidden="true" />
              </button>
              <button
                onClick={Ie}
                className="text-slate-400 hover:text-white hover:bg-slate-800 p-2 rounded-sm"
                title="Expand sidebar"
              >
                <PanelLeftOpenIcon size={18} />
              </button>
              {Ve.map((e) => {
                let t = zr[e].icon;
                return (
                  <button
                    onClick={() => {
                      (Ie(), Ee(e));
                    }}
                    className={`p-2 rounded-sm hover:bg-slate-800 ${we === e ? `text-blue-400` : `text-slate-400 hover:text-white`}`}
                    title={zr[e].label}
                    key={e}
                  >
                    {(0, recoveredJsx.jsx)(t, {
                      size: 18,
                    })}
                  </button>
                );
              })}
              <button
                onClick={() => Be(!0)}
                className="p-2 rounded-sm text-slate-400 hover:text-white hover:bg-slate-800"
                title="Customize tabs"
              >
                <SlidersHorizontalIcon size={18} />
              </button>
              {R && <LicenseBadge status={L ?? null} onClick={R} compact={!0} className="mt-auto" />}
            </div>
          )}
          <div
            className={`p-4 border-b border-slate-800 flex justify-between items-center shrink-0 gap-2 ${Fe ? `md:hidden` : ``}`}
          >
            <div className="min-w-0 overflow-hidden">
              <h1 className={`editor-wordmark font-bold ${Ce ? `text-red-500` : `text-blue-400`}`}>
                <button
                  type="button"
                  onClick={onLeaveProject ?? S}
                  aria-label="eBook Craft · Close project and open Project Library"
                  title="Close project and open Project Library"
                  className="flex max-w-full items-center gap-2 rounded-sm whitespace-nowrap hover:text-white"
                >
                  <BookOpenIcon size={17} aria-hidden="true" className="shrink-0" />
                  <span className="truncate">eBook Craft</span>
                </button>
              </h1>
              <p className="text-[10px] text-slate-500 leading-none pl-6">v{ln.VERSION}</p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button type="button" onClick={b} className="text-slate-400 hover:text-white p-1" aria-label="New eBook" title="New eBook">
                <FilePlusIcon size={18} />
              </button>
              <button onClick={_} className="text-slate-400 hover:text-white p-1" title="Import EPUB/ZIP/TXT">
                <FileDownIcon size={18} />
              </button>
              <div className="relative" ref={mt}>
                <button
                  onClick={() => pt((e) => !e)}
                  aria-haspopup="menu"
                  aria-expanded={ft}
                  className="text-slate-400 hover:text-white p-1"
                  title="More tools"
                >
                  <EllipsisVerticalIcon size={18} />
                </button>
                {ft && (
                  <div className="absolute right-0 top-full mt-2 w-56 max-w-[calc(100vw-2rem)] bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-1 z-50">
                    {[
                      {
                        label: `Customize tabs`,
                        icon: <SlidersHorizontalIcon size={15} />,
                        action: () => Be(!0),
                      },
                      {
                        label: `Getting Started`,
                        icon: <InfoIcon size={15} />,
                        action: x,
                      },
                      ...(C
                        ? [
                          {
                            label: `OCR Studio`,
                            icon: <ScanLineIcon size={15} />,
                            action: w,
                          },
                        ]
                        : []),
                      ...(T
                        ? [
                          {
                            label: `Scan Studio`,
                            icon: <CameraIcon size={15} />,
                            action: D,
                          },
                        ]
                        : []),
                      {
                        label: `Merge EPUBs`,
                        icon: <LayersIcon size={15} />,
                        action: y,
                      },
                    ].map((e) => (
                      <button
                        onClick={() => {
                          (pt(!1), e.action?.());
                        }}
                        className="w-full text-left px-4 py-2.5 text-sm text-slate-300 hover:bg-slate-700 hover:text-white flex items-center gap-3 transition-colors"
                        key={e.label}
                      >
                        {e.icon}
                        {e.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <button
                onClick={Ie}
                className="text-slate-400 hover:text-white p-1 hidden md:block"
                title="Collapse sidebar"
              >
                <PanelLeftCloseIcon size={18} />
              </button>
              <button
                type="button"
                onClick={W}
                aria-label="Close sidebar"
                className="text-slate-400 hover:text-white p-1 md:hidden"
              >
                <XIcon size={18} />
              </button>
            </div>
          </div>
          <div
            role="tablist"
            aria-label="Sidebar sections"
            className={`grid border-b border-slate-800 shrink-0 ${Fe ? `md:hidden` : ``}`}
            style={{
              gridTemplateColumns: `repeat(${Ve.length}, minmax(0, 1fr))`,
            }}
          >
            {Ve.map((e) => {
              let { label: t, icon: n } = zr[e];
              return (
                <button
                  role="tab"
                  aria-selected={we === e}
                  onClick={() => Ee(e)}
                  className={`flex min-h-12 flex-col items-center justify-center gap-1 py-1.5 text-[10px] font-medium transition-colors ${we === e ? `text-blue-400 bg-slate-800/60 border-b-2 border-blue-500` : `text-slate-500 hover:text-slate-300`}`}
                  key={e}
                >
                  {(0, recoveredJsx.jsx)(n, {
                    size: 15,
                  })}
                  {` `}
                  {t}
                </button>
              );
            })}
          </div>
          <div className={`flex-1 min-h-0 flex flex-col ${Fe ? `md:hidden` : ``}`}>
            {we === `search` ? (
              <div className="flex-1 min-h-0 flex flex-col">{Ae}</div>
            ) : we === `outline` ? (
              <div className="flex-1 min-h-0 flex flex-col">{je}</div>
            ) : we === `health` ? (
              <div className="flex-1 min-h-0 flex flex-col">{Me}</div>
            ) : we === `writing` ? (
              <div className="flex-1 min-h-0 flex flex-col">{Pe}</div>
            ) : (
              <>
                {ye}
                <div className="px-3 py-2 border-b border-slate-800 shrink-0">
                  <div className="relative" ref={dt}>
                    <button
                      onClick={() => ct((e) => !e)}
                      aria-haspopup="menu"
                      aria-expanded={st}
                      className="w-full flex items-center gap-2 px-2.5 py-2 bg-slate-800/70 hover:bg-slate-800 border border-slate-700 rounded-lg text-left transition-colors"
                      title="Switch book"
                    >
                      <BookBookmarkIcon size={15} className="text-blue-400 shrink-0" />
                      <span className="flex-1 truncate text-slate-200 text-sm font-medium">{Dt}</span>
                      {ie && <span className="w-6 shrink-0" aria-hidden="true" />}
                      <ChevronDownIcon
                        size={14}
                        className={`text-slate-500 shrink-0 transition-transform ${st ? `rotate-180` : ``}`}
                      />
                    </button>
                    {ie && (
                      <button
                        onClick={() => oe(ie)}
                        title="Move this book to Trash"
                        className="absolute right-8 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-red-400 hover:bg-black/20 rounded-sm transition-all"
                      >
                        <TrashIcon size={13} />
                      </button>
                    )}
                    {st && (
                      <div className="absolute top-full left-0 right-0 mt-2 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden">
                        <div className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700/50 flex items-center justify-between">
                          <span>Library</span>
                          <span className="text-slate-600">
                            {re.length}
                            {` `}
                            {re.length === 1 ? `book` : `books`}
                          </span>
                        </div>
                        <div className="max-h-[40vh] overflow-y-auto py-1">
                          {re.map((e) => {
                            let t = e.id === ie;
                            return (
                              <div className="relative group" key={e.id}>
                                <button
                                  onClick={() => {
                                    (ae(e.id), ct(!1));
                                  }}
                                  className={`w-full text-left pl-3 pr-12 py-2 flex items-center gap-2 transition-colors ${t ? `bg-blue-600/15 text-blue-100` : `text-slate-300 hover:bg-slate-700/60`}`}
                                >
                                  <span className="w-4 shrink-0">
                                    {t && <CheckIcon size={14} className="text-blue-400" />}
                                  </span>
                                  <span className="flex-1 min-w-0">
                                    <span className="block truncate text-sm">
                                      {e.name || `Untitled Book`}
                                    </span>
                                    <span className="block text-[10px] text-slate-500">
                                      {`Edited `}
                                      {Vr(e.updatedAt)}
                                    </span>
                                  </span>
                                </button>
                                <button
                                  onClick={(t) => {
                                    (t.stopPropagation(), ct(false), oe(e.id));
                                  }}
                                  title="Move this book to Trash"
                                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-red-400 opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-all hover:bg-black/20 rounded-sm"
                                >
                                  <TrashIcon size={13} />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                        <button
                          onClick={() => {
                            (ct(!1), b());
                          }}
                          className="w-full text-left px-3 py-2.5 flex items-center gap-2 text-blue-400 hover:bg-slate-700/60 border-t border-slate-700/50 text-sm transition-colors"
                        >
                          <FilePlusIcon size={15} />
                          {` New Book`}
                        </button>
                        <button
                          onClick={() => {
                            (ct(!1), S());
                          }}
                          className="w-full text-left px-3 py-2.5 flex items-center gap-2 text-slate-300 hover:bg-slate-700/60 border-t border-slate-700/50 text-sm transition-colors"
                        >
                          <BookBookmarkIcon size={15} />
                          {` Manage Library`}
                        </button>
                        {re.length > 1 && (
                          <button
                            onClick={() => {
                              (ct(!1), ve());
                            }}
                            title="Move every book that is not already trashed into Trash"
                            className="w-full text-left px-3 py-2.5 flex items-center gap-2 text-red-400 hover:bg-red-500/10 border-t border-slate-700/50 text-sm transition-colors"
                          >
                            <TrashIcon size={15} />
                            {` Move All to Trash`}
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                {U.size > 0 && (
                  <div className="border-b border-slate-800 bg-blue-950/30 p-2">
                    <div className="mb-2 flex items-center justify-between text-xs text-blue-200">
                      <span>
                        {U.size}
                        {` selected`}
                      </span>
                      <button onClick={() => se(new Set())}>Clear</button>
                    </div>
                    <div className="grid grid-cols-3 gap-1 text-[10px]">
                      <button onClick={() => ce([...U])} className="rounded-sm bg-slate-800 p-1">
                        Duplicate
                      </button>
                      <button onClick={() => le([...U])} className="rounded-sm bg-slate-800 p-1">
                        Merge
                      </button>
                      <button onClick={() => ue([...U])} className="rounded-sm bg-red-900/60 p-1">
                        Delete
                      </button>
                      <button onClick={() => pe([...U], -1)} className="rounded-sm bg-slate-800 p-1">
                        Move up
                      </button>
                      <button onClick={() => pe([...U], 1)} className="rounded-sm bg-slate-800 p-1">
                        Move down
                      </button>
                      <button
                        onClick={() => {
                          let e = window.prompt(
                            `Rename pattern ({{n}}, {{title}}, {{original}})`,
                            `{{n}}. {{title}}`,
                          );
                          e && me([...U], e);
                        }}
                        className="rounded-sm bg-slate-800 p-1"
                      >
                        Rename
                      </button>
                      <button onClick={() => he([...U])} className="rounded-sm bg-slate-800 p-1">
                        Format
                      </button>
                      <button onClick={() => _e([...U])} className="rounded-sm bg-slate-800 p-1">
                        Paragraphs
                      </button>
                    </div>
                  </div>
                )}
                <div ref={_t} onScroll={Rt} className="flex-1 overflow-y-auto py-2 min-h-0">
                  <div className="px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <SelectionCheckbox
                        checked={Ze}
                        indeterminate={Qe}
                        ariaLabel={Ze ? `Clear chapter selection` : `Select all chapters`}
                        onChange={(e) => $e(e.target.checked)}
                      />
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Structure
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={z}
                        className="p-1 text-slate-500 hover:text-blue-400 transition-colors"
                        title="Prepend Empty Chapter"
                      >
                        <PlusIcon size={14} />
                      </button>
                      <button
                        onClick={ee}
                        className="p-1 text-slate-500 hover:text-blue-400 transition-colors"
                        title="Prepend Cover Page"
                      >
                        <ImageIcon size={14} />
                      </button>
                      <button
                        onClick={B}
                        className="p-1 text-slate-500 hover:text-blue-400 transition-colors"
                        title="Prepend Book Info"
                      >
                        <InfoIcon size={14} />
                      </button>
                    </div>
                  </div>
                  <div
                    className={Et ? `` : `space-y-0.5`}
                    onMouseLeave={() => {
                      Ke === null && tt(null);
                    }}
                  >
                    <div
                      ref={bt}
                      className={Et ? `relative` : void 0}
                      style={
                        Et
                          ? {
                            height: e.chapters.length * 38,
                          }
                          : void 0
                      }
                    >
                      {Ut.map((t, i) => {
                        let a = Et ? Vt + i : i;
                        return (
                          <ChapterListItem
                            chapter={t}
                            index={a}
                            totalChapters={e.chapters.length}
                            virtualized={Et}
                            isActive={e.activeChapterId === t.id}
                            isSelected={U.has(t.id)}
                            isDragOver={et === a}
                            isDragging={Ke === a}
                            isTouchDevice={xt}
                            onSelect={Pt}
                            onToggleSelected={(e, t) => Xe(e, a, t)}
                            isEditing={rt === t.id}
                            draftTitle={at}
                            onDraftTitleChange={ot}
                            onStartRename={Ft}
                            onCommitRename={Lt}
                            onCancelRename={It}
                            onReorderPointerDown={Ot}
                            onReorderPointerMove={jt}
                            onReorderPointerUp={Mt}
                            onReorderPointerCancel={Nt}
                            onReorderChapters={r}
                            onAddChapter={n}
                            onDeleteChapter={u}
                            key={t.id}
                          />
                        );
                      })}
                    </div>
                    <button
                      onClick={() => n()}
                      className="w-full text-left px-4 py-2 text-blue-400 hover:bg-slate-800 flex items-center gap-2 transition-colors mt-2"
                    >
                      <PlusIcon size={14} />
                      Add Chapter to End
                    </button>
                  </div>
                </div>
                <div className="editor-sidebar-assets border-t border-slate-800 bg-slate-900 py-2 shrink-0 overflow-y-auto overscroll-contain">
                  <button
                    type="button"
                    onClick={() => ut((e) => !e)}
                    aria-expanded={lt}
                    className="w-full flex items-center justify-between px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider hover:text-slate-300 cursor-pointer transition-colors"
                  >
                    {`Assets & Settings`}
                    <ChevronDownIcon size={14} className={`transition-transform ${lt ? `` : `rotate-180`}`} />
                  </button>
                  {lt && (
                    <div>
                      <div
                        onClick={() => {
                          (c(), window.innerWidth < 768 && W());
                        }}
                        className={`flex items-center gap-2 px-4 py-2 cursor-pointer ${e.activeChapterId === null ? `bg-blue-600 text-white` : `text-slate-400 hover:bg-slate-800`}`}
                      >
                        <span className="text-xs font-mono border rounded-sm px-1 border-current">CSS</span>
                        Global Styles
                      </div>
                      <div
                        onClick={() => {
                          (l(), window.innerWidth < 768 && W());
                        }}
                        className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:bg-slate-800 cursor-pointer"
                      >
                        <LayoutTemplateIcon size={14} />
                        Template Configuration
                      </div>
                      <div
                        onClick={() => {
                          (h(), window.innerWidth < 768 && W());
                        }}
                        className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:bg-slate-800 cursor-pointer"
                      >
                        <TypeIcon size={14} />
                        Manage Fonts
                      </div>
                      <div
                        onClick={() => {
                          (g(), window.innerWidth < 768 && W());
                        }}
                        className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:bg-slate-800 cursor-pointer"
                      >
                        <ImageIcon size={14} />
                        Manage Images
                      </div>
                      <div
                        onClick={() => {
                          (m(), window.innerWidth < 768 && W());
                        }}
                        className="flex items-center gap-2 px-4 py-2 cursor-pointer text-slate-400 hover:bg-slate-800"
                      >
                        <SettingsIcon size={14} />
                        {`Metadata & Cover`}
                      </div>
                      <div className="flex items-center justify-between gap-2 px-4 py-2 text-slate-400 hover:bg-slate-800 group">
                        <div className="flex items-center gap-2">
                          <SaveIcon size={14} />
                          <span>Backup Settings</span>
                        </div>
                        <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                          <button
                            onClick={te}
                            title={`Export saved RegEx & Templates to a file`}
                            className="p-1 text-slate-500 hover:text-blue-400 transition-colors"
                          >
                            <UploadIcon size={14} />
                          </button>
                          <button
                            onClick={ne}
                            title={`Import saved RegEx & Templates from a file`}
                            className="p-1 text-slate-500 hover:text-blue-400 transition-colors"
                          >
                            <DownloadIcon size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
        <ModalShell isOpen={Re} maxWidth="sm:max-w-md" zIndex="z-60" onDismiss={() => Be(!1)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="sidebar-tabs-title"
            className="flex min-h-0 flex-1 flex-col"
          >
            <header className="flex shrink-0 items-center justify-between border-b border-slate-800 p-4">
              <h2 id="sidebar-tabs-title" className="flex items-center gap-2 font-semibold text-slate-100">
                <SlidersHorizontalIcon size={18} className="text-blue-400" />
                {` Customize tabs`}
              </h2>
              <button
                onClick={() => Be(!1)}
                aria-label="Close tab customization"
                className="rounded-sm p-2 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <XIcon size={18} />
              </button>
            </header>
            <div className="min-h-0 flex-1 overflow-y-auto p-4">
              <p className="mb-4 text-sm text-slate-400">
                Choose which tabs appear, then move them into your preferred order.
              </p>
              <ul className="space-y-2" aria-label="Tab visibility and order">
                {He.map((e, t) => {
                  let { label: n, icon: r } = zr[e],
                    i = De.includes(e);
                  return (
                    <li
                      className={`flex items-center gap-2 rounded-lg border p-2 ${i ? `border-slate-700 bg-slate-800/60` : `border-slate-800`}`}
                      key={e}
                    >
                      <label className="flex min-h-10 min-w-0 flex-1 cursor-pointer items-center gap-3 text-sm text-slate-200">
                        <input
                          type="checkbox"
                          checked={i}
                          disabled={i && De.length === 1}
                          onChange={() => ke(i ? De.filter((t) => t !== e) : [...De, e])}
                          className="h-4 w-4 accent-blue-500 disabled:opacity-40"
                        />
                        {(0, recoveredJsx.jsx)(r, {
                          size: 16,
                          className: i ? `text-blue-400` : `text-slate-500`,
                        })}
                        {n}
                      </label>
                      <button
                        onClick={() => We(t, -1)}
                        disabled={!i || t === 0}
                        aria-label={`Move ${n} up`}
                        className="rounded-sm p-2.5 text-slate-300 hover:bg-slate-700 disabled:opacity-25 disabled:hover:bg-transparent"
                      >
                        <ArrowUpIcon size={16} />
                      </button>
                      <button
                        onClick={() => We(t, 1)}
                        disabled={!i || t === De.length - 1}
                        aria-label={`Move ${n} down`}
                        className="rounded-sm p-2.5 text-slate-300 hover:bg-slate-700 disabled:opacity-25 disabled:hover:bg-transparent"
                      >
                        <ArrowDownIcon size={16} />
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                Keep at least one tab visible. Hidden tabs can still be opened from the command palette.
              </p>
            </div>
            <footer className="flex shrink-0 items-center justify-between border-t border-slate-800 p-4">
              <button
                onClick={() => ke([..._r])}
                className="rounded-sm px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
              >
                Reset to default
              </button>
              <button
                onClick={() => Be(!1)}
                className="rounded-sm bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
              >
                Done
              </button>
            </footer>
          </div>
        </ModalShell>
      </>
    );
  },
  NewBookModal = ({ isOpen: e, onClose: t, onConfirm: n }) => {
    let [r, i] = (0, React.useState)(``);
    if (
      ((0, React.useEffect)(() => {
        e && i(``);
      }, [e]),
        !e)
    )
      return null;
    let a = () => {
      r.trim() && (n(r.trim()), t());
    };
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-100 p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-850">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <StickyNoteIcon size={18} className="text-blue-400" />
              Add Footnote
            </h2>
            <button onClick={t} className="text-slate-400 hover:text-white transition-colors">
              <XIcon size={20} />
            </button>
          </div>
          <div className="p-5">
            <label className="block text-xs font-medium text-slate-400 mb-2 uppercase tracking-wider">
              Footnote Content
            </label>
            <textarea
              autoFocus={!0}
              value={r}
              onChange={(e) => i(e.target.value)}
              placeholder="Enter the text that will appear at the end of the chapter..."
              className="w-full h-32 bg-slate-950 border border-slate-700 rounded-lg p-3 text-sm text-slate-200 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-hidden transition-all resize-none"
              onKeyDown={(e) => {
                e.key === `Enter` && (e.ctrlKey || e.metaKey) && a();
              }}
            />
            <p className="mt-2 text-[10px] text-slate-500 italic">Tip: Press Ctrl+Enter to insert quickly.</p>
          </div>
          <div className="p-4 bg-slate-850 border-t border-slate-800 flex justify-end gap-3">
            <button
              onClick={t}
              className="px-4 py-2 text-slate-400 hover:text-white text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={a}
              disabled={!r.trim()}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:hover:bg-blue-600 text-white rounded-lg text-sm font-medium transition-all shadow-lg shadow-blue-900/20"
            >
              Insert Footnote
            </button>
          </div>
        </div>
      </div>
    );
  },
  Wr = pt(),
  Gr =
    typeof navigator < `u` &&
      /Mac|iPhone|iPad/i.test(
        navigator.userAgentData?.platform || navigator.platform || navigator.userAgent || ``,
      )
      ? {
        mod: `⌘`,
        shift: `⇧`,
        alt: `⌥`,
      }
      : {
        mod: `Ctrl`,
        shift: `Shift`,
        alt: `Alt`,
      },
  Kr = (e) => Gr[e.toLowerCase()] ?? e.toUpperCase(),
  ToolbarTooltip = ({ label: e, shortcut: t, children: n, position: r = `bottom`, className: i = `` }) => {
    let a = (0, React.useRef)(null),
      [o, s] = (0, React.useState)(null),
      c = (0, React.useCallback)(() => {
        let e = a.current;
        if (!e) return;
        let t = e.getBoundingClientRect();
        s({
          left: t.left + t.width / 2,
          top: r === `bottom` ? t.bottom + 6 : t.top - 6,
        });
      }, [r]),
      l = (0, React.useCallback)(() => s(null), []);
    return (
      <div ref={a} className={i || `inline-flex`} onMouseEnter={c} onMouseLeave={l} onFocus={c} onBlur={l}>
        {n}
        {o &&
          (0, Wr.createPortal)(
            <div
              role="tooltip"
              style={{
                position: `fixed`,
                left: o.left,
                top: o.top,
                transform: r === `bottom` ? `translateX(-50%)` : `translate(-50%, -100%)`,
                zIndex: 9999,
              }}
              className="pointer-events-none flex items-center gap-1.5 whitespace-nowrap rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200 shadow-lg"
            >
              <span>{e}</span>
              {t && t.length > 0 && (
                <span className="flex items-center gap-0.5">
                  {t.map((e, t) => (
                    <kbd
                      className="inline-flex h-[1.1rem] min-w-[1.1rem] items-center justify-center rounded-sm border border-slate-600 bg-slate-800 px-1 font-sans text-[10px] text-slate-300"
                      key={`${e}-${t}`}
                    >
                      {Kr(e)}
                    </kbd>
                  ))}
                </span>
              )}
            </div>,
            document.body,
          )}
      </div>
    );
  },
  EditorToolbarButton = ({
    icon: e,
    onClick: t,
    label: n,
    shortcut: r,
    disabled: i,
    preserveSelection: a,
  }) => (
    <ToolbarTooltip label={n} shortcut={r}>
      <button
        onClick={t}
        onMouseDown={a ? (e) => e.preventDefault() : void 0}
        disabled={i}
        aria-label={n}
        className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-700 rounded-sm transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
      >
        {e}
      </button>
    </ToolbarTooltip>
  ),
  Yr = Zn.theme(
    {
      '&': {
        backgroundColor: `var(--color-slate-950)`,
        color: `var(--color-slate-200)`,
        height: `100%`,
      },
      '.cm-scroller': {
        fontFamily: `Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace`,
      },
      '.cm-content': {
        padding: `24px 0`,
        caretColor: `#fff`,
      },
      '.cm-gutters': {
        backgroundColor: `var(--color-slate-900)`,
        color: `var(--color-slate-500)`,
        border: `none`,
      },
      '.cm-activeLine': {
        backgroundColor: `var(--color-slate-850)`,
      },
      '.cm-activeLineGutter': {
        backgroundColor: `var(--color-slate-800)`,
      },
      '.cm-selectionBackground, ::selection': {
        backgroundColor: `var(--color-blue-800) !important`,
      },
      '.cm-cursor': {
        borderLeftColor: `#fff`,
      },
      '&.cm-focused .cm-cursor': {
        borderLeftColor: `#fff`,
      },
      '.cm-line-flash': {
        backgroundColor: `rgba(250, 204, 21, 0.3)`,
      },
      '.cm-panels': {
        backgroundColor: `var(--color-slate-900)`,
        color: `var(--color-slate-200)`,
      },
      '.cm-panels.cm-panels-top': {
        borderBottom: `1px solid var(--color-slate-800)`,
      },
      '.cm-panel.cm-search': {
        padding: `6px 8px`,
        display: `flex`,
        flexWrap: `wrap`,
        alignItems: `center`,
        gap: `4px`,
      },
      '.cm-panel.cm-search label': {
        fontSize: `12px`,
        color: `var(--color-slate-400)`,
        display: `inline-flex`,
        alignItems: `center`,
        gap: `3px`,
      },
      '.cm-textfield': {
        backgroundColor: `var(--color-slate-950)`,
        color: `var(--color-slate-200)`,
        border: `1px solid var(--color-slate-700)`,
        borderRadius: `4px`,
        padding: `2px 6px`,
        fontSize: `12px`,
      },
      '.cm-textfield:focus': {
        outline: `none`,
        borderColor: `var(--color-blue-500)`,
      },
      '.cm-button': {
        backgroundColor: `var(--color-slate-800)`,
        backgroundImage: `none`,
        color: `var(--color-slate-300)`,
        border: `1px solid var(--color-slate-700)`,
        borderRadius: `4px`,
        padding: `2px 8px`,
        fontSize: `12px`,
        cursor: `pointer`,
      },
      '.cm-button:hover': {
        backgroundColor: `var(--color-slate-700)`,
      },
      '.cm-panel.cm-search [name=close]': {
        color: `#94a3b8`,
        cursor: `pointer`,
        padding: `0 6px`,
        fontSize: `16px`,
      },
      '.cm-panel.cm-search [name=close]:hover': {
        color: `#f1f5f9`,
      },
      '.cm-searchMatch': {
        backgroundColor: `rgba(250, 204, 21, 0.25)`,
        outline: `1px solid rgba(250, 204, 21, 0.4)`,
      },
      '.cm-searchMatch-selected': {
        backgroundColor: `var(--color-blue-800)`,
      },
      '.cm-selectionMatch': {
        backgroundColor: `rgba(148, 163, 184, 0.22)`,
      },
    },
    {
      dark: !0,
    },
  ),
  Xr = Kn.define([
    {
      tag: J.comment,
      color: `var(--color-slate-500)`,
      fontStyle: `italic`,
    },
    {
      tag: [J.keyword, J.modifier],
      color: `#c084fc`,
    },
    {
      tag: [J.string, J.special(J.string), J.attributeValue],
      color: `#86efac`,
    },
    {
      tag: [J.number, J.bool, J.atom],
      color: `#fb923c`,
    },
    {
      tag: [J.tagName, J.angleBracket],
      color: `var(--color-blue-400)`,
    },
    {
      tag: [J.attributeName, J.propertyName],
      color: `#fcd34d`,
    },
    {
      tag: [J.variableName, J.definition(J.variableName)],
      color: `#e2e8f0`,
    },
    {
      tag: [J.function(J.variableName), J.function(J.propertyName)],
      color: `#7dd3fc`,
    },
    {
      tag: [J.operator, J.punctuation, J.bracket, J.paren, J.brace, J.squareBracket],
      color: `#94a3b8`,
    },
    {
      tag: [J.regexp, J.escape, J.special(J.string)],
      color: `#f472b6`,
    },
    {
      tag: J.url,
      color: `#22d3ee`,
      textDecoration: `underline`,
    },
    {
      tag: J.heading,
      color: `#f1f5f9`,
      fontWeight: `bold`,
    },
  ]),
  Zr = Nn.define(),
  Qr = Nn.define(),
  $r = jn.define({
    create: () => Pn.none,
    update(e, t) {
      e = e.map(t.changes);
      for (let n of t.effects)
        if (n.is(Zr)) {
          let r = t.state.doc.lines,
            i = Math.max(1, Math.min(r, n.value.line)),
            a = t.state.doc.line(i);
          e = Pn.set([
            Pn.line({
              class: `cm-line-flash`,
            }).range(a.from),
          ]);
        } else n.is(Qr) && (e = Pn.none);
      return e;
    },
    provide: (e) => Zn.decorations.from(e),
  });
function ei(e, t, n) {
  let { from: r, to: i } = e.state.selection.main,
    a = e.state.sliceDoc(r, i),
    o = t + a + n,
    s = r + t.length,
    c = s + a.length;
  (e.dispatch({
    changes: {
      from: r,
      to: i,
      insert: o,
    },
    selection: {
      anchor: s,
      head: c,
    },
  }),
    e.focus());
}
var ti = {
  bold: {
    key: `Mod-b`,
    label: `Bold`,
    prefix: `<strong>`,
    suffix: `</strong>`,
  },
  italic: {
    key: `Mod-i`,
    label: `Italic`,
    prefix: `<i>`,
    suffix: `</i>`,
  },
  underline: {
    key: `Mod-u`,
    label: `Underline`,
    prefix: `<u>`,
    suffix: `</u>`,
  },
  strikethrough: {
    key: `Mod-Shift-x`,
    label: `Strikethrough`,
    prefix: `<s>`,
    suffix: `</s>`,
  },
  h1: {
    key: `Mod-1`,
    label: `Heading 1`,
    prefix: `<h1>`,
    suffix: `</h1>`,
  },
  h2: {
    key: `Mod-2`,
    label: `Heading 2`,
    prefix: `<h2>`,
    suffix: `</h2>`,
  },
  h3: {
    key: `Mod-3`,
    label: `Heading 3`,
    prefix: `<h3>`,
    suffix: `</h3>`,
  },
  paragraph: {
    key: `Mod-4`,
    label: `Paragraph`,
    prefix: `<p>`,
    suffix: `</p>`,
  },
  alignLeft: {
    key: `Mod-Shift-l`,
    label: `Align Left`,
    prefix: `<div style="text-align: left;">`,
    suffix: `</div>`,
  },
  alignCenter: {
    key: `Mod-Shift-e`,
    label: `Align Center`,
    prefix: `<div style="text-align: center;">`,
    suffix: `</div>`,
  },
  alignRight: {
    key: `Mod-Shift-r`,
    label: `Align Right`,
    prefix: `<div style="text-align: right;">`,
    suffix: `</div>`,
  },
  alignJustify: {
    key: `Mod-Shift-j`,
    label: `Align Justify`,
    prefix: `<div style="text-align: justify;">`,
    suffix: `</div>`,
  },
},
  ni = (e) => e.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`);
function ri(e, t) {
  return `<img src="${`../Images/${e.replace(/"/g, `&quot;`)}`}" alt="${t.decorative ? `` : ni(t.altText)}" style="width:100%" />`;
}
var ii = (e) => {
  let t = e.toLowerCase();
  if (t === `image/jpeg`) return `.jpg`;
  if (t === `image/svg+xml`) return `.svg`;
  let n = t.match(/^image\/([a-z0-9]+)$/)?.[1];
  return n ? `.${n}` : `.png`;
},
  ai = (e) => /\.[a-z0-9]+$/i.test(e);
function oi(e) {
  if (!e) return null;
  let t = Array.from(e.items).find((e) => e.kind === `file` && e.type.toLowerCase().startsWith(`image/`)),
    n = t?.getAsFile() ?? Array.from(e.files).find((e) => e.type.toLowerCase().startsWith(`image/`)) ?? null;
  if (!n) return null;
  let r = n.type || t?.type || `image/png`;
  return n.name && ai(n.name)
    ? n
    : new File([n], `pasted-image${ii(r)}`, {
      type: r,
      lastModified: n.lastModified,
    });
}
var Z = (e, t, n, r = `app`, i, a = !1) => ({
  id: e,
  category: t,
  label: n,
  keywords: n.toLowerCase().split(/\s+/),
  scope: r,
  shortcut: i,
  destructive: a,
}),
  si = [
    Z(`project.new`, `Project`, `New Book`),
    Z(`project.import`, `Project`, `Import Book`),
    Z(`project.merge`, `Project`, `Merge EPUBs`),
    Z(`project.library`, `Project`, `Manage Library`),
    Z(`project.export`, `Project`, `Export Book`, `app`, {
      key: `s`,
      mod: !0,
    }),
    Z(`book.metadata`, `Book`, `Edit Metadata`, `app`, {
      key: `m`,
      mod: !0,
    }),
    Z(`book.images`, `Book`, `Manage Images`),
    Z(`book.fonts`, `Book`, `Manage Fonts`),
    Z(`book.templates`, `Book`, `Manage Templates`),
    Z(`book.revisions`, `Book`, `Revision History`),
    Z(`book.resetStyles`, `Book`, `Reset Styles`, `app`, void 0, !0),
    Z(`sidebar.chapters`, `Sidebar`, `Show Chapters`),
    Z(`sidebar.outline`, `Sidebar`, `Show Outline`),
    Z(`sidebar.search`, `Sidebar`, `Show Search`),
    Z(`sidebar.health`, `Sidebar`, `Show Book Health`),
    Z(`sidebar.writing`, `Sidebar`, `Show Writing`),
    Z(`chapter.add`, `Chapter`, `Add Chapter`, `chapter`),
    Z(`chapter.duplicate`, `Chapter`, `Duplicate Chapter`, `chapter`),
    Z(`chapter.delete`, `Chapter`, `Delete Chapter`, `chapter`, void 0, !0),
    Z(`chapter.merge`, `Chapter`, `Merge Selected Chapters`, `chapter`, void 0, !0),
    Z(`transform.format`, `Transform`, `Format Chapter`, `chapter`, {
      key: `f`,
      mod: !0,
      shift: !0,
    }),
    Z(`transform.autoParagraph`, `Transform`, `Auto Paragraph`, `chapter`, {
      key: `p`,
      mod: !0,
      shift: !0,
    }),
    Z(`transform.regexReplace`, `Transform`, `RegEx Replace`, `chapter`, {
      key: `h`,
      mod: !0,
      shift: !0,
    }),
    Z(`transform.split`, `Transform`, `Split Chapter`, `chapter`, {
      key: `k`,
      mod: !0,
      shift: !0,
    }),
    Z(
      `transform.regenerateTitles`,
      `Transform`,
      `Regenerate Chapter Titles`,
      `app`,
      {
        key: `t`,
        mod: !0,
        shift: !0,
      },
      !0,
    ),
    Z(`editor.undo`, `Editor`, `Undo`, `source`, {
      key: `z`,
      mod: !0,
    }),
    Z(`editor.redo`, `Editor`, `Redo`, `source`, {
      key: `z`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.find`, `Editor`, `Find`, `source`, {
      key: `f`,
      mod: !0,
    }),
    Z(`editor.bold`, `Editor`, `Bold`, `chapter`, {
      key: `b`,
      mod: !0,
    }),
    Z(`editor.italic`, `Editor`, `Italic`, `chapter`, {
      key: `i`,
      mod: !0,
    }),
    Z(`editor.underline`, `Editor`, `Underline`, `chapter`, {
      key: `u`,
      mod: !0,
    }),
    Z(`editor.strikethrough`, `Editor`, `Strikethrough`, `chapter`, {
      key: `x`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.h1`, `Editor`, `Heading 1`, `chapter`, {
      key: `1`,
      mod: !0,
    }),
    Z(`editor.h2`, `Editor`, `Heading 2`, `chapter`, {
      key: `2`,
      mod: !0,
    }),
    Z(`editor.h3`, `Editor`, `Heading 3`, `chapter`, {
      key: `3`,
      mod: !0,
    }),
    Z(`editor.paragraph`, `Editor`, `Paragraph`, `chapter`, {
      key: `4`,
      mod: !0,
    }),
    Z(`editor.ul`, `Editor`, `Bulleted List`, `chapter`, {
      key: `8`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.ol`, `Editor`, `Numbered List`, `chapter`, {
      key: `7`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.alignLeft`, `Editor`, `Align Left`, `chapter`, {
      key: `l`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.alignCenter`, `Editor`, `Align Center`, `chapter`, {
      key: `e`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.alignRight`, `Editor`, `Align Right`, `chapter`, {
      key: `r`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.alignJustify`, `Editor`, `Justify`, `chapter`, {
      key: `j`,
      mod: !0,
      shift: !0,
    }),
    Z(`editor.image`, `Editor`, `Insert Image`, `chapter`, {
      key: `p`,
      mod: !0,
      alt: !0,
    }),
    Z(`editor.footnote`, `Editor`, `Insert Footnote`, `chapter`, {
      key: `f`,
      mod: !0,
      alt: !0,
    }),
    Z(`view.edit`, `View`, `Edit View`, `app`, {
      key: `1`,
      mod: !0,
      alt: !0,
    }),
    Z(`view.split`, `View`, `Split View`, `app`, {
      key: `2`,
      mod: !0,
      alt: !0,
    }),
    Z(`view.preview`, `View`, `Preview View`, `app`, {
      key: `3`,
      mod: !0,
      alt: !0,
    }),
    Z(`preview.linkTest`, `Preview`, `Preview Link Test`),
    Z(`writing.focus`, `Writing`, `Focus Writing Mode`),
    Z(`command.palette`, `Commands`, `Command Palette`, `app`, {
      key: `k`,
      mod: !0,
    }),
    Z(`command.shortcuts`, `Commands`, `Keyboard Shortcuts`, `app`, {
      key: `/`,
      mod: !0,
    }),
  ],
  ci = (e) => si.find((t) => t.id === e),
  li = (e) =>
    e
      ? [e.mod ? `Mod` : ``, e.alt ? `Alt` : ``, e.shift ? `Shift` : ``, e.key.toUpperCase()]
        .filter(Boolean)
        .join(`+`)
      : ``,
  ui = (e) => {
    let t = ci(e)?.shortcut;
    return t
      ? [t.mod ? `mod` : ``, t.alt ? `alt` : ``, t.shift ? `shift` : ``, t.key.toLowerCase()].filter(Boolean)
      : [];
  },
  di = (e) => {
    let t = ci(e)?.shortcut;
    if (t)
      return [t.mod ? `Mod` : ``, t.alt ? `Alt` : ``, t.shift ? `Shift` : ``, t.key]
        .filter(Boolean)
        .join(`-`);
  },
  fi = (e, t) =>
    e.key.toLowerCase() === t.key.toLowerCase() &&
    !!(e.ctrlKey || e.metaKey) == !!t.mod &&
    e.shiftKey === !!t.shift &&
    e.altKey === !!t.alt,
  pi = (e) =>
    `px-2 py-1.5 text-xs flex items-center gap-1 transition-colors ${e ? `bg-slate-700 text-blue-400` : `text-slate-400 hover:text-slate-200`}`,
  EditorModeToggle = ({ mode: e, onChange: t }) => (
    <div className="flex items-center rounded-sm bg-slate-900 border border-slate-700 overflow-hidden mr-1 shrink-0">
      <button
        onClick={() => t(`source`)}
        aria-label="Source mode (HTML)"
        title="Source (HTML)"
        className={pi(e === `source`)}
      >
        <CodeIcon size={14} />
        {` Source`}
      </button>
      <button
        onClick={() => t(`visual`)}
        aria-label="Visual mode (rich text)"
        title="Visual (rich text)"
        className={pi(e === `visual`)}
      >
        <TypeIcon size={14} />
        {` Visual`}
      </button>
    </div>
  ),
  CodeEditor = ({
    content: e,
    onChange: t,
    editorCommandRef: n,
    onDirty: r,
    hideToolbar: i = !1,
    typewriterMode: a = !1,
    fontSize: o = 14,
    wordWrap: s,
    onWordWrapChange: c,
    mode: l = `html`,
    onAddImage: u,
    insertImageRef: f,
    requestImageIntent: p,
    onLineChange: m,
    syncRequest: h,
    onSplit: _,
    editorMode: v,
    onEditorModeChange: y,
  }) => {
    let b = (0, React.useRef)(null),
      x = (0, React.useRef)(null),
      S = (0, React.useRef)(new Mn()),
      C = (0, React.useRef)(new Mn()),
      w = (0, React.useMemo)(
        () =>
          Zn.theme({
            '.cm-content, .cm-gutters': {
              fontSize: `${o}px`,
            },
          }),
        [o],
      ),
      E = (0, React.useRef)(null),
      D = (0, React.useRef)(null),
      O = (0, React.useRef)(t),
      k = (0, React.useRef)(m),
      A = (0, React.useRef)(r),
      M = (0, React.useRef)(a),
      N = (0, React.useRef)(u);
    ((0, React.useEffect)(() => {
      O.current = t;
    }, [t]),
      (0, React.useEffect)(() => {
        k.current = m;
      }, [m]),
      (0, React.useEffect)(() => {
        A.current = r;
      }, [r]),
      (0, React.useEffect)(() => {
        M.current = a;
      }, [a]),
      (0, React.useEffect)(() => {
        N.current = u;
      }, [u]));
    let P = (0, React.useRef)(_);
    (0, React.useEffect)(() => {
      P.current = _;
    }, [_]);
    let F = (0, React.useRef)(null),
      [I, R] = (0, React.useState)(() => typeof window < `u` && window.innerWidth < 768),
      z = s ?? I,
      B = () => {
        let e = !z;
        c ? c(e) : R(e);
      },
      [te, ne] = (0, React.useState)(!1),
      [V, H] = (0, React.useState)(!1),
      re = (e, t) => {
        let n = x.current;
        n && ei(n, e, t);
      },
      ie = async (e, t, n, r) => {
        let i = N.current;
        if (i)
          try {
            let { path: a } = await i(e);
            if (x.current !== t) return;
            let o = a.replace(/^\.\.\/Images\//, ``),
              s = ri(o, {
                altText: o,
                decorative: !1,
              }),
              c = t.state.doc.length,
              l = Math.min(n, c),
              u = Math.max(l, Math.min(r, c));
            (t.dispatch({
              changes: {
                from: l,
                to: u,
                insert: s,
              },
              selection: {
                anchor: l + s.length,
              },
              annotations: An.userEvent.of(`input.paste`),
            }),
              t.focus());
          } catch (e) {
            console.error(`Failed to add pasted image`, e);
          }
      },
      ae = (e) => {
        let { prefix: t, suffix: n } = ti[e];
        re(t, n);
      };
    (0, React.useEffect)(() => {
      if (!n) return;
      let e = {
        focus: () => x.current?.focus(),
        execute: (e) => {
          let t = x.current;
          if (!t) return !1;
          if (e === `editor.undo`) return zn(t);
          if (e === `editor.redo`) return Rn(t);
          if (e === `editor.find`) return Vn(t);
          if (l !== `html`) return !1;
          let n = {
            'editor.bold': `bold`,
            'editor.italic': `italic`,
            'editor.underline': `underline`,
            'editor.strikethrough': `strikethrough`,
            'editor.h1': `h1`,
            'editor.h2': `h2`,
            'editor.h3': `h3`,
            'editor.paragraph': `paragraph`,
            'editor.alignLeft': `alignLeft`,
            'editor.alignCenter': `alignCenter`,
            'editor.alignRight': `alignRight`,
            'editor.alignJustify': `alignJustify`,
          }[e];
          return n
            ? (ae(n), !0)
            : e === `editor.ul` || e === `editor.ol`
              ? (me(e === `editor.ul` ? `ul` : `ol`), !0)
              : e === `editor.image`
                ? (de(), !0)
                : e === `editor.footnote` && (H(!0), !0);
        },
        hasSelection: () => {
          let e = x.current;
          return !!e && !e.state.selection.main.empty;
        },
        flush: () => null,
      };
      return (
        (n.current = e),
        () => {
          n.current === e && (n.current = null);
        }
      );
    }, [n]);
    let oe = (e, t) => (
      <EditorToolbarButton
        icon={t}
        onClick={() => ae(e)}
        label={ti[e].label}
        shortcut={ui(`editor.${e}`)}
      />
    ),
      U = (e) => {
        let t = x.current;
        if (!t) return;
        let { from: n, to: r } = t.state.selection.main;
        if (n === r) return;
        let i = t.state.sliceDoc(n, r),
          a = t.state.doc.toString(),
          o = a.slice(0, n) + a.slice(r);
        P.current?.(i, o, e);
      };
    ((0, React.useEffect)(() => {
      if (!b.current) return;
      let t =
        l === `css`
          ? Wn()
          : Yn({
            matchClosingTags: !0,
            autoCloseTags: !0,
          }),
        n = In.of([
          ...Object.entries(ti).map(([e, t]) => ({
            key: di(`editor.${e}`) ?? t.key,
            preventDefault: !0,
            run: () => (ae(e), !0),
          })),
          {
            key: `Mod-Shift-8`,
            preventDefault: !0,
            run: () => (me(`ul`), !0),
          },
          {
            key: `Mod-Shift-7`,
            preventDefault: !0,
            run: () => (me(`ol`), !0),
          },
          {
            key: `Mod-Alt-p`,
            preventDefault: !0,
            run: () => (de(), !0),
          },
          {
            key: `Mod-Alt-f`,
            preventDefault: !0,
            run: () => (H(!0), !0),
          },
          {
            key: `Mod-Shift-s`,
            run: () => {
              let e = x.current;
              return !e || e.state.selection.main.empty ? !1 : (U(!1), !0);
            },
          },
          {
            key: `Mod-Alt-s`,
            run: () => {
              let e = x.current;
              return !e || e.state.selection.main.empty ? !1 : (U(!0), !0);
            },
          },
        ]),
        r = Zn.domEventHandlers({
          paste: (e, t) => {
            if (l !== `html` || !N.current) return !1;
            let n = oi(e.clipboardData);
            if (!n) return !1;
            e.preventDefault();
            let { from: r, to: i } = t.state.selection.main;
            return (ie(n, t, r, i), !0);
          },
        }),
        i = Zn.updateListener.of((e) => {
          if (e.docChanged) {
            let t = e.transactions.some((e) => e.isUserEvent(`input`));
            t && A.current?.();
            let n = e.state.doc.toString();
            if ((O.current(n), t && M.current)) {
              let t = e.state.selection.main.head;
              window.requestAnimationFrame(() => {
                let e = x.current;
                e &&
                  e.dispatch({
                    effects: Zn.scrollIntoView(t, {
                      y: `center`,
                    }),
                  });
              });
            }
          }
          if (e.selectionSet || e.docChanged) {
            let t = e.state.selection.main.head,
              n = e.state.doc.lineAt(t).number;
            (k.current?.(n), ne(!e.state.selection.main.empty));
          }
        }),
        a = Qn.create({
          doc: e,
          extensions: [
            $n(),
            er(),
            Hn(),
            Un(),
            Jn(),
            Fn({
              top: !0,
            }),
            qn(),
            Bn(Xr),
            n,
            In.of([...Gn, ...Ln, ...Xn]),
            t,
            S.current.of(z ? Zn.lineWrapping : []),
            Yr,
            C.current.of(w),
            $r,
            i,
            r,
          ],
        }),
        o = new Zn({
          state: a,
          parent: b.current,
        });
      return (
        (x.current = o),
        () => {
          (o.destroy(), (x.current = null));
        }
      );
    }, []),
      (0, React.useEffect)(() => {
        if (f && l === `html`)
          return (
            (f.current = (e, t) => {
              re(ri(e.fileName, t), ``);
            }),
            () => {
              f.current = null;
            }
          );
      }, []),
      (0, React.useEffect)(() => {
        let e = x.current;
        e &&
          e.dispatch({
            effects: S.current.reconfigure(z ? Zn.lineWrapping : []),
          });
      }, [z]),
      (0, React.useEffect)(() => {
        let e = x.current;
        e &&
          e.dispatch({
            effects: [C.current.reconfigure(w), e.scrollSnapshot()],
          });
      }, [w]),
      (0, React.useEffect)(() => {
        let t = x.current;
        if (!t) return;
        let n = t.state.doc.toString();
        n !== e &&
          t.dispatch({
            changes: {
              from: 0,
              to: n.length,
              insert: e,
            },
          });
      }, [e]),
      (0, React.useEffect)(() => {
        let e = x.current;
        if (!e || !h) return;
        let { line: t, selection: n } = h,
          r = e.state.doc,
          i = !1;
        if (n) {
          let t = Math.max(0, Math.min(r.length, n.from)),
            a = Math.max(t, Math.min(r.length, n.to));
          if (e.state.sliceDoc(t, a) === n.text) {
            let n = r.lineAt(t).number;
            (e.dispatch({
              selection: {
                anchor: t,
                head: a,
              },
              effects: [
                Zn.scrollIntoView(kn.range(t, a), {
                  y: `center`,
                }),
                Zr.of({
                  line: n,
                }),
              ],
            }),
              (i = !0));
          }
        }
        if (!i) {
          let n = Math.max(1, Math.min(r.lines, t)),
            i = r.line(n);
          e.dispatch({
            effects: [
              Zn.scrollIntoView(i.from, {
                y: `center`,
              }),
              Zr.of({
                line: n,
              }),
            ],
          });
        }
        (F.current !== null && window.clearTimeout(F.current),
          (F.current = window.setTimeout(() => {
            ((F.current = null),
              x.current?.dispatch({
                effects: Qr.of(null),
              }));
          }, 1500)));
      }, [h]));
    let se = () => {
      let e = x.current;
      e && (zn(e), e.focus());
    },
      ce = () => {
        let e = x.current;
        e && (Rn(e), e.focus());
      },
      le = () => {
        let e = x.current;
        e && Vn(e);
      },
      ue = (e) => {
        let t = e.target.value;
        t && (re(`<span style="font-size: ${t};">`, `</span>`), (e.target.value = ``));
      },
      de = () => E.current?.click(),
      fe = async (e) => {
        let t = e.target.files?.[0];
        if (!t) return;
        let n = p
          ? await p(t.name)
          : {
            altText: t.name,
            decorative: !1,
          };
        if (!n) E.current && (E.current.value = ``);
        else {
          if (u)
            try {
              let { path: e } = await u(t),
                r = e.replace(/^\.\.\/Images\//, ``);
              re(ri(r, n), ``);
            } catch (e) {
              console.error(`Failed to add image`, e);
            }
          else {
            let e = new FileReader();
            ((e.onload = (e) => {
              let t = e.target?.result;
              re(
                `<img src="${t}" alt="${n.decorative ? `` : n.altText.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`)}" style="max-width: 100%; height: auto;" />`,
                ``,
              );
            }),
              e.readAsDataURL(t));
          }
          E.current && (E.current.value = ``);
        }
      },
      pe = (e) => {
        e && re(`<span class="footnote" data-footnote="${e.replace(/"/g, `&quot;`)}">[*]</span>`, ``);
      },
      me = (e) => {
        let t = x.current;
        if (!t) return;
        let n = t.state.selection.main,
          r = t.state
            .sliceDoc(n.from, n.to)
            .split(
              `
`,
            )
            .filter((e) => e.trim() !== ``),
          i = `<${e}>\n${r.length > 0
            ? r.map((e) => `  <li>${e}</li>`).join(`
`)
            : `  <li>List item</li>`
            }\n</${e}>`;
        (t.dispatch({
          changes: {
            from: n.from,
            to: n.to,
            insert: i,
          },
          selection: {
            anchor: n.from + i.length,
          },
        }),
          t.focus());
      };
    return (
      <div className="flex flex-col h-full bg-slate-900 relative">
        {!i && (
          <div className="flex flex-wrap items-center gap-1 gap-y-2 p-2 bg-slate-800 border-b border-slate-700 shrink-0 z-20">
            {v && y && <EditorModeToggle mode={v} onChange={y} />}
            <EditorToolbarButton
              icon={<UndoIcon size={16} />}
              onClick={se}
              label="Undo"
              shortcut={[`mod`, `z`]}
            />
            <EditorToolbarButton
              icon={<RedoIcon size={16} />}
              onClick={ce}
              label="Redo"
              shortcut={[`mod`, `shift`, `z`]}
            />
            <div className="w-px h-4 bg-slate-700 mx-1" />
            <EditorToolbarButton
              icon={<SearchIcon size={16} />}
              onClick={le}
              label={`Find & Replace (in this chapter)`}
              shortcut={[`mod`, `f`]}
            />
            <div className="w-px h-4 bg-slate-700 mx-1" />
            <ToolbarTooltip label={z ? `Disable Word Wrap` : `Enable Word Wrap`}>
              <button
                onClick={B}
                aria-label={z ? `Disable Word Wrap` : `Enable Word Wrap`}
                className={`p-1.5 rounded-sm transition-colors shrink-0 ${z ? `text-blue-400 bg-slate-700` : `text-slate-400 hover:text-slate-100 hover:bg-slate-700`}`}
              >
                <TextWrapIcon size={16} />
              </button>
            </ToolbarTooltip>
            {l === `html` && (
              <>
                <div className="w-px h-4 bg-slate-700 mx-1" />
                {oe(`bold`, <LetterBIcon size={16} />)}
                {oe(`italic`, <ItalicIcon size={16} />)}
                {oe(`underline`, <UnderlineIcon size={16} />)}
                {oe(`strikethrough`, <StrikethroughIcon size={16} />)}
                <div className="w-px h-4 bg-slate-700 mx-1" />
                {oe(`h1`, <Heading1Icon size={16} />)}
                {oe(`h2`, <Heading2Icon size={16} />)}
                {oe(`h3`, <Heading3Icon size={16} />)}
                {oe(`paragraph`, <TypeIcon size={16} />)}
                <div className="w-px h-4 bg-slate-700 mx-1" />
                <ToolbarTooltip label="Font Size">
                  <div className="relative group flex items-center">
                    <MoveVerticalIcon
                      size={16}
                      className="text-slate-400 absolute left-1 pointer-events-none"
                    />
                    <select
                      ref={D}
                      onChange={ue}
                      aria-label="Font Size"
                      className="appearance-none bg-transparent hover:bg-slate-700 text-slate-400 hover:text-slate-100 pl-6 pr-2 py-1.5 rounded-sm text-xs focus:outline-hidden cursor-pointer w-[70px] ring-1 ring-inset ring-transparent hover:ring-slate-600 transition-colors"
                      defaultValue=""
                    >
                      <option value="" disabled={!0} className="bg-slate-800 text-slate-500">
                        Size
                      </option>
                      <option value="12px" className="bg-slate-800">
                        12px
                      </option>
                      <option value="14px" className="bg-slate-800">
                        14px
                      </option>
                      <option value="16px" className="bg-slate-800">
                        16px
                      </option>
                      <option value="18px" className="bg-slate-800">
                        18px
                      </option>
                      <option value="20px" className="bg-slate-800">
                        20px
                      </option>
                      <option value="24px" className="bg-slate-800">
                        24px
                      </option>
                      <option value="30px" className="bg-slate-800">
                        30px
                      </option>
                      <option value="36px" className="bg-slate-800">
                        36px
                      </option>
                    </select>
                  </div>
                </ToolbarTooltip>
                <div className="w-px h-4 bg-slate-700 mx-1" />
                <EditorToolbarButton
                  icon={<ListIcon size={16} />}
                  onClick={() => me(`ul`)}
                  label="Bulleted List"
                  shortcut={[`mod`, `shift`, `8`]}
                />
                <EditorToolbarButton
                  icon={<ListOrderedIcon size={16} />}
                  onClick={() => me(`ol`)}
                  label="Numbered List"
                  shortcut={[`mod`, `shift`, `7`]}
                />
                <div className="w-px h-4 bg-slate-700 mx-1" />
                {oe(`alignLeft`, <TextAlignStartIcon size={16} />)}
                {oe(`alignCenter`, <TextAlignCenterIcon size={16} />)}
                {oe(`alignRight`, <TextAlignEndIcon size={16} />)}
                {oe(`alignJustify`, <TextAlignJustifyIcon size={16} />)}
                <div className="w-px h-4 bg-slate-700 mx-1" />
                <EditorToolbarButton
                  icon={<ImageIcon size={16} />}
                  onClick={de}
                  label="Insert Image"
                  shortcut={[`mod`, `alt`, `p`]}
                />
                <EditorToolbarButton
                  icon={<StickyNoteIcon size={16} />}
                  onClick={() => H(!0)}
                  label="Insert Footnote"
                  shortcut={[`mod`, `alt`, `f`]}
                />
                <div className="w-px h-4 bg-slate-700 mx-1" />
                <EditorToolbarButton
                  icon={<ScissorsIcon size={16} />}
                  onClick={() => U(!1)}
                  label="Split chapter at selection"
                  shortcut={[`mod`, `shift`, `s`]}
                  disabled={!te}
                />
                <EditorToolbarButton
                  icon={<LetterHIcon size={16} />}
                  onClick={() => U(!0)}
                  label={`Split & make first line a heading`}
                  shortcut={[`mod`, `alt`, `s`]}
                  disabled={!te}
                />
                <input type="file" ref={E} className="hidden" accept="image/*" onChange={fe} />
              </>
            )}
          </div>
        )}
        <div className="flex-1 relative overflow-hidden bg-slate-950">
          <NewBookModal isOpen={V} onClose={() => H(!1)} onConfirm={pe} />
          <div ref={b} className="absolute inset-0 text-[16px] md:text-[14px]" />
        </div>
      </div>
    );
  },
  gi = (e) => e.replace(/[\\'\n\r]/g, (e) => (e === `\\` ? `\\\\` : e === `'` ? `\\'` : ` `)),
  _i = (e) => !/[;{}'"\n\r]/.test(e),
  vi = (e) => e.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`);
function yi(e) {
  let t = new Map();
  for (let n of e) {
    let e = `data:${n.type};base64,${n.data}`,
      r = `../Images/${n.fileName}`;
    t.set(r, e);
    let i = vi(r);
    i !== r && t.set(i, e);
  }
  return t;
}
var bi = [
  {
    selector: `img`,
    attr: `src`,
    park: `data-epub-src`,
  },
  {
    selector: `image`,
    attr: `xlink:href`,
    park: `data-epub-xlink-href`,
  },
  {
    selector: `image`,
    attr: `href`,
    park: `data-epub-href`,
  },
];
function xi(e, t) {
  for (let { selector: n, attr: r, park: i } of bi)
    (e.querySelectorAll(`${n}[${i}]`).forEach((e) => e.removeAttribute(i)),
      e.querySelectorAll(n).forEach((e) => {
        let n = e.getAttribute(r),
          a = n ? t.get(n) : void 0;
        n && a && (e.setAttribute(i, n), e.setAttribute(r, a));
      }));
}
function Si(e) {
  for (let { selector: t, attr: n, park: r } of bi)
    e.querySelectorAll(`${t}[${r}]`).forEach((e) => {
      (e.setAttribute(n, e.getAttribute(r)), e.removeAttribute(r));
    });
}
function replaceAssetReferences(e, t, n) {
  let r = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`),
    i = [e, encodeURI(e), encodeURIComponent(e)],
    a = Array.from(new Set(i.flatMap((e) => [e, vi(e)]))),
    o = RegExp(`Images/(?:${a.map(r).join(`|`)})(?=["'\\s)?#]|$)`);
  return {
    chapterCount: t.filter((e) => o.test(e.content)).length,
    inCss: o.test(n),
  };
}
function wi(e) {
  return e.map((e) => {
    let t = e.weight && _i(e.weight) ? `\n        font-weight: ${e.weight};` : ``,
      n = e.style && _i(e.style) ? `\n        font-style: ${e.style};` : ``;
    return `
      @font-face {
        font-family: '${gi(e.name)}';
        src: url(data:${e.type};base64,${e.data});${t}${n}
      }
    `;
  }).join(`
`);
}
function Ti(e, t, n) {
  let r = e,
    i = [...t].sort((e, t) => t.fileName.length - e.fileName.length),
    a = [...n].sort((e, t) => t.fileName.length - e.fileName.length);
  for (let e of i) r = r.split(`../Fonts/${e.fileName}`).join(`data:${e.type};base64,${e.data}`);
  for (let e of a) r = r.split(`../Images/${e.fileName}`).join(`data:${e.type};base64,${e.data}`);
  return r;
}
function Ei(e, t, n) {
  return `${wi(t)}\n${Ti(e, t, n)}`;
}
function Di(e) {
  if (e.length === 0) return (e) => e;
  let t = yi(e),
    n = Array.from(t.keys())
      .sort((e, t) => t.length - e.length)
      .map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)),
    r = new RegExp(n.join(`|`), `g`);
  return (e) => e.replace(r, (e) => t.get(e) ?? e);
}
var Oi = /^H[1-3]$/;
function ki(e, t) {
  if (!e || e.rangeCount === 0 || !e.isCollapsed) return null;
  let n = t.ownerDocument,
    r = e.focusNode,
    i = null;
  for (; r && r !== t;) {
    if (r.nodeType === Node.ELEMENT_NODE && Oi.test(r.tagName)) {
      i = r;
      break;
    }
    r = r.parentNode;
  }
  if (!i) return null;
  let a = e.getRangeAt(0),
    o = n.createRange();
  o.selectNodeContents(i);
  try {
    o.setStart(a.endContainer, a.endOffset);
  } catch {
    return null;
  }
  return o.toString().length === 0 ? i : null;
}
function Ai(e, t, n) {
  if (n <= 0) return 100;
  let r = Math.round(((e + t) / n) * 100);
  return Math.min(100, Math.max(5, r));
}
function ji(e, t) {
  ((e.style.width = `${t}%`),
    (e.style.height = `auto`),
    e.removeAttribute(`width`),
    e.removeAttribute(`height`));
}
function Mi(e, t) {
  if (typeof e.intersectsNode == `function`) return e.intersectsNode(t);
  let n = t.ownerDocument.createRange();
  return (
    n.selectNode(t),
    e.compareBoundaryPoints(Range.END_TO_START, n) < 0 && e.compareBoundaryPoints(Range.START_TO_END, n) > 0
  );
}
function Ni(e) {
  let t = e.getSelection();
  if (!t || t.rangeCount === 0) return;
  let n = t.getRangeAt(0),
    r = n.commonAncestorContainer;
  r.nodeType !== Node.ELEMENT_NODE && (r = r.parentElement ?? e.body);
  let i = r.closest(`b, i`),
    a = i?.parentElement ?? r,
    o = [];
  if (
    (i && o.push(i),
      a.querySelectorAll(`b, i`).forEach((e) => {
        e !== i && Mi(n, e) && o.push(e);
      }),
      o.length === 0)
  )
    return;
  let s = (e) => e.contains(n.startContainer) && e.contains(n.endContainer),
    c = null;
  for (let t of o) {
    let n = t.tagName === `B` ? `strong` : `em`,
      r = e.createElement(n);
    for (let e of Array.from(t.attributes)) r.setAttribute(e.name, e.value);
    let i = s(t);
    for (; t.firstChild;) r.appendChild(t.firstChild);
    (t.replaceWith(r), i && (c = r));
  }
  if (c) {
    let n = e.createRange();
    (n.selectNodeContents(c), t.removeAllRanges(), t.addRange(n));
  }
}
function Pi(e, t) {
  let n = e.defaultView;
  if (!n)
    return {
      deselect: () => { },
      destroy: () => { },
    };
  let r = null,
    i = !1,
    a = e.createElement(`div`);
  a.className = `epc-img-overlay`;
  let o = e.createElement(`div`);
  ((o.className = `epc-img-overlay-box`), a.appendChild(o));
  let s = e.createElement(`div`);
  s.className = `epc-img-size-label`;
  let c = () => {
    ((r = null), (a.style.display = `none`), (s.textContent = ``));
  },
    l = () => {
      if (!r) return;
      if (!r.isConnected) {
        c();
        return;
      }
      let e = r.getBoundingClientRect();
      ((a.style.left = `${e.left + n.scrollX}px`),
        (a.style.top = `${e.top + n.scrollY}px`),
        (a.style.width = `${e.width}px`),
        (a.style.height = `${e.height}px`));
    },
    u = (t) => {
      let r = t.parentElement;
      for (; r && r !== e.body && r.clientWidth === 0;) r = r.parentElement;
      let i = r && r.clientWidth > 0 ? r : e.body,
        a = n.getComputedStyle(i);
      return i.clientWidth - (parseFloat(a.paddingLeft) || 0) - (parseFloat(a.paddingRight) || 0);
    },
    d = (n, a) => {
      if (!r || i) return;
      (n.preventDefault(), n.stopPropagation());
      let o = r,
        c = n.clientX,
        d = o.getBoundingClientRect().width,
        f = u(o),
        p = a === `nw` || a === `sw` ? -1 : 1,
        m = n.target;
      try {
        m.setPointerCapture(n.pointerId);
      } catch { }
      i = !0;
      let h = (e) => {
        if (!i || !o.isConnected) return;
        e.preventDefault();
        let t = Ai(d, p * (e.clientX - c), f);
        (ji(o, t), (s.textContent = `${t}%`), l());
      },
        g = () => {
          ((i = !1),
            (s.textContent = ``),
            e.removeEventListener(`pointermove`, h),
            e.removeEventListener(`pointerup`, g),
            e.removeEventListener(`pointercancel`, g),
            t());
        };
      (e.addEventListener(`pointermove`, h),
        e.addEventListener(`pointerup`, g),
        e.addEventListener(`pointercancel`, g));
    };
  for (let t of [`nw`, `ne`, `sw`, `se`]) {
    let n = e.createElement(`div`);
    ((n.className = `epc-img-handle epc-img-handle-${t}`),
      n.addEventListener(`pointerdown`, (e) => d(e, t)),
      a.appendChild(n));
  }
  (a.appendChild(s), e.documentElement.appendChild(a));
  let f = (t) => {
    ((r = t), (a.style.display = `block`), l());
    let n = e.getSelection();
    if (n) {
      let r = e.createRange();
      (r.selectNode(t), n.removeAllRanges(), n.addRange(r));
    }
  },
    p = (t) => {
      let n = t.target;
      n && !a.contains(n) && (n.tagName === `IMG` && e.body.contains(n) ? f(n) : c());
    },
    m = () => l(),
    h = () => l(),
    g = (e) => {
      e.key === `Escape` && r && c();
    };
  return (
    e.addEventListener(`pointerdown`, p),
    e.body.addEventListener(`input`, m),
    n.addEventListener(`resize`, h),
    e.addEventListener(`keydown`, g),
    {
      deselect: c,
      destroy: () => {
        (e.removeEventListener(`pointerdown`, p),
          e.body?.removeEventListener(`input`, m),
          n.removeEventListener(`resize`, h),
          e.removeEventListener(`keydown`, g),
          a.remove());
      },
    }
  );
}
var Fi = `
  /* Fill the full width of the editor pane — no reading-width cap (a book CSS may
     still re-cap it). Previously max-width:65ch + margin:auto, which left the
     editable column at ~half the pane on wide screens. */
  body { font-family: Georgia, 'Times New Roman', serif; background: #fff; color: #1e293b;
         margin: 0; padding: 24px 32px; line-height: 1.7;
         caret-color: #2563eb; word-wrap: break-word; min-height: 100vh; box-sizing: border-box; }
  body:focus { outline: none; }
  h1, h2, h3 { font-family: -apple-system, system-ui, sans-serif; line-height: 1.3; }
  img { max-width: 100%; height: auto; }
  hr { border: none; border-top: 1px solid #cbd5e1; margin: 1.5em 0; }
  table, td, th { border: 1px solid #cbd5e1; border-collapse: collapse; padding: 4px 8px; }
  .footnote { background: #fef9c3; border-radius: 3px; padding: 0 3px; font-size: 0.85em; }
  /* Image resize chrome — lives OUTSIDE the editable body (on <html>), so these
     classes never appear in serialized chapter content. */
  .epc-img-overlay { position: absolute; display: none; pointer-events: none; z-index: 10; }
  .epc-img-overlay-box { position: absolute; inset: 0; border: 2px solid #2563eb; pointer-events: none; }
  .epc-img-handle { position: absolute; width: 12px; height: 12px; background: #fff;
                    border: 2px solid #2563eb; border-radius: 2px; pointer-events: auto; touch-action: none; }
  .epc-img-handle-nw { left: -7px; top: -7px; cursor: nwse-resize; }
  .epc-img-handle-ne { right: -7px; top: -7px; cursor: nesw-resize; }
  .epc-img-handle-sw { left: -7px; bottom: -7px; cursor: nesw-resize; }
  .epc-img-handle-se { right: -7px; bottom: -7px; cursor: nwse-resize; }
  .epc-img-size-label { position: absolute; top: -28px; left: 50%; transform: translateX(-50%);
                        background: #1e293b; color: #fff; font: 12px -apple-system, system-ui, sans-serif;
                        padding: 2px 8px; border-radius: 4px; pointer-events: none; white-space: nowrap; }
  .epc-img-size-label:empty { display: none; }
`,
  Ii = `epc-book-css`,
  Li = [],
  SelectionToolbarButton = (e) => <EditorToolbarButton {...e} preserveSelection={!0} />,
  VisualEditor = ({
    content: e,
    chapterId: t = ``,
    editorCommandRef: n,
    onChange: r,
    onDirty: i,
    hideToolbar: a = !1,
    typewriterMode: o = !1,
    displayZoom: s = 100,
    images: c,
    globalCss: l = ``,
    fonts: u = Li,
    onError: f,
    editorMode: p,
    onEditorModeChange: m,
    onAppKeyDown: h,
    onAddImage: _,
    insertImageRef: v,
    requestImageIntent: y,
  }) => {
    let b = (0, React.useRef)(null),
      x = (0, React.useRef)(e),
      S = (0, React.useRef)(0),
      C = (0, React.useRef)(null),
      w = (0, React.useRef)(null),
      T = (0, React.useRef)(null),
      E = (0, React.useRef)(1),
      [D, O] = (0, React.useState)(!1),
      k = (0, React.useRef)(r);
    (0, React.useEffect)(() => {
      k.current = r;
    }, [r]);
    let A = (0, React.useRef)(i),
      j = (0, React.useRef)(o);
    ((0, React.useEffect)(() => {
      A.current = i;
    }, [i]),
      (0, React.useEffect)(() => {
        j.current = o;
      }, [o]));
    let M = (0, React.useRef)(f);
    (0, React.useEffect)(() => {
      M.current = f;
    }, [f]);
    let N = (0, React.useRef)(h);
    (0, React.useEffect)(() => {
      N.current = h;
    }, [h]);
    let P = (0, React.useRef)(_),
      F = (0, React.useRef)(y);
    ((0, React.useEffect)(() => {
      F.current = y;
    }, [y]),
      (0, React.useEffect)(() => {
        P.current = _;
      }, [_]));
    let I = (0, React.useMemo)(() => yi(c), [c]),
      R = (0, React.useRef)(I);
    (0, React.useEffect)(() => {
      R.current = I;
    }, [I]);
    let z = (0, React.useMemo)(() => Ei(l, u, c), [l, u, c]),
      B = () => b.current?.contentDocument ?? null,
      te = (e) => {
        let t = e.cloneNode(!0);
        return (Si(t), t.innerHTML);
      },
      ne = () => {
        let e = B();
        if (e?.body)
          try {
            let t = te(e.body);
            return (t !== x.current && (k.current(t), (x.current = t)), t);
          } catch {
            M.current?.(`Visual editor could not save the last change.`);
            return;
          }
      },
      V = () => {
        C.current !== null && (window.clearTimeout(C.current), (C.current = null), ne());
      },
      H = () => {
        C.current !== null && (window.clearTimeout(C.current), (C.current = null));
        let e = ne();
        return e === void 0 || !t
          ? null
          : {
            chapterId: t,
            content: e,
            version: S.current,
          };
      },
      re = () => {
        (A.current?.(),
          C.current !== null && window.clearTimeout(C.current),
          (C.current = window.setTimeout(() => {
            ((C.current = null), ne());
          }, 300)));
      },
      ie = (0, React.useRef)(V);
    ((0, React.useEffect)(() => {
      ie.current = V;
    }),
      (0, React.useEffect)(() => {
        if (!n) return;
        let e = {
          focus: () => B()?.body?.focus(),
          execute: (e) => {
            let t = {
              'editor.undo': [`undo`],
              'editor.redo': [`redo`],
              'editor.bold': [`bold`],
              'editor.italic': [`italic`],
              'editor.underline': [`underline`],
              'editor.strikethrough': [`strikeThrough`],
              'editor.h1': [`formatBlock`, `h1`],
              'editor.h2': [`formatBlock`, `h2`],
              'editor.h3': [`formatBlock`, `h3`],
              'editor.paragraph': [`formatBlock`, `p`],
              'editor.ul': [`insertUnorderedList`],
              'editor.ol': [`insertOrderedList`],
              'editor.alignLeft': [`justifyLeft`],
              'editor.alignCenter': [`justifyCenter`],
              'editor.alignRight': [`justifyRight`],
              'editor.alignJustify': [`justifyFull`],
            }[e];
            return t
              ? (ae(...t), !0)
              : e === `editor.image`
                ? (w.current?.click(), !0)
                : e === `editor.footnote` && (O(!0), !0);
          },
          hasSelection: () => {
            let e = B()?.getSelection();
            return !!e && !e.isCollapsed;
          },
          flush: H,
        };
        return (
          (n.current = e),
          () => {
            n.current === e && (n.current = null);
          }
        );
      }),
      (0, React.useLayoutEffect)(() => () => ie.current(), []),
      (0, React.useLayoutEffect)(() => {
        let e = b.current,
          t = e?.contentDocument,
          n = t?.defaultView;
        if (!e || !t || !n) return;
        let r = s / 100,
          i = E.current;
        if (r === i) return;
        let a = n.scrollX,
          o = t.body?.getBoundingClientRect(),
          c = (t.body && parseFloat(n.getComputedStyle(t.body).paddingLeft)) || 0,
          l = Math.max(1, Math.min(n.innerWidth - 1, (o?.left ?? 0) + c + 1)),
          u = Math.min(8, n.innerHeight / 2),
          d = t,
          f = d.caretRangeFromPoint?.(l, u) ?? null;
        if (!f) {
          let e = d.caretPositionFromPoint?.(l, u);
          e && ((f = t.createRange()), f.setStart(e.offsetNode, e.offset), f.collapse(!0));
        }
        let p =
          f && t.body?.contains(f.startContainer) && f.getBoundingClientRect().height
            ? f
            : t.body?.hasChildNodes()
              ? t.elementFromPoint(l, u)
              : null,
          m = p?.getBoundingClientRect().top;
        if (
          ((e.style.transformOrigin = `top left`),
            (e.style.transform = `scale(${r})`),
            (e.style.width = `${100 / r}%`),
            (e.style.height = `${100 / r}%`),
            (E.current = r),
            p && m !== void 0)
        ) {
          let e = p.getBoundingClientRect().top;
          n.scrollTo(a, n.scrollY + e - (m * i) / r);
        }
      }, [s]));
    let ae = (e, t) => {
      let n = B();
      if (n) {
        n.body.focus();
        try {
          n.execCommand(e, !1, t);
        } catch { }
        ((e === `bold` || e === `italic`) && Ni(n), re());
      }
    },
      oe = (e) => {
        let t = B();
        if (t) {
          t.body.focus();
          try {
            t.execCommand(`insertHTML`, !1, e);
          } catch { }
          re();
        }
      },
      U = (e) => e.replace(/&/g, `&amp;`).replace(/"/g, `&quot;`),
      se = () => w.current?.click(),
      ce = async (e) => {
        let t = e.target.files?.[0];
        if (!t || !P.current) return;
        let n = F.current
          ? await F.current(t.name)
          : {
            altText: t.name,
            decorative: !1,
          };
        if (!n) w.current && (w.current.value = ``);
        else {
          try {
            let { path: e, dataUri: r } = await P.current(t);
            oe(
              `<img src="${U(r)}" data-epub-src="${U(e)}" alt="${n.decorative ? `` : U(n.altText)}" style="width:100%" />`,
            );
          } catch {
            M.current?.(`Failed to add image`);
          }
          w.current && (w.current.value = ``);
        }
      },
      le = async (e, t) => {
        let n = P.current;
        if (n)
          try {
            let { path: r, dataUri: i } = await n(e),
              a = B();
            if (!a?.body) return;
            let o = r.replace(/^\.\.\/Images\//, ``);
            if (
              (a.body.focus(),
                t &&
                t.startContainer.ownerDocument === a &&
                a.documentElement.contains(t.commonAncestorContainer))
            ) {
              let e = a.getSelection();
              (e?.removeAllRanges(), e?.addRange(t));
            }
            try {
              a.execCommand(
                `insertHTML`,
                !1,
                `<img src="${U(i)}" data-epub-src="${U(r)}" alt="${U(o)}" style="width:100%" />`,
              );
            } catch { }
            re();
          } catch {
            M.current?.(`Failed to add pasted image`);
          }
      };
    return (
      (0, React.useEffect)(() => {
        let t = B();
        if (!t) {
          M.current?.(`Visual editor failed to initialize — use Source mode.`);
          return;
        }
        (t.open(),
          t.write(
            `<!DOCTYPE html><html><head><style>${Fi}</style><style id="${Ii}"></style></head><body contenteditable="true"></body></html>`,
          ),
          t.close());
        try {
          t.execCommand(`defaultParagraphSeparator`, !1, `p`);
        } catch { }
        ((t.body.innerHTML = e), xi(t.body, R.current), (x.current = e));
        let n = () => {
          if (((S.current += 1), re(), j.current)) {
            let e = t.getSelection(),
              n = (e?.rangeCount ? e.getRangeAt(0) : null)?.startContainer;
            (n instanceof t.defaultView.Element ? n : n?.parentElement)?.scrollIntoView({
              block: `center`,
              inline: `nearest`,
            });
          }
        },
          r = () => V(),
          i = (e) => {
            ((e.ctrlKey || e.metaKey) && V(), N.current?.(e));
          },
          a = (e) => {
            if (e.target === t.documentElement) {
              (e.preventDefault(), t.body.focus());
              let n = t.getSelection();
              if (n) {
                let e = t.createRange();
                (e.selectNodeContents(t.body), e.collapse(!1), n.removeAllRanges(), n.addRange(e));
              }
            }
          },
          o = (e) => {
            if (e.inputType !== `insertParagraph`) return;
            let n = ki(t.getSelection(), t.body);
            if (!n) return;
            e.preventDefault();
            let r = t.createElement(`p`);
            (r.appendChild(t.createElement(`br`)), n.after(r));
            let i = t.getSelection();
            if (i) {
              let e = t.createRange();
              (e.setStart(r, 0), e.collapse(!0), i.removeAllRanges(), i.addRange(e));
            }
            re();
          },
          s = (e) => {
            let n = oi(e.clipboardData);
            if (n && P.current) {
              e.preventDefault();
              let r = t.getSelection(),
                i = r?.rangeCount ? r.getRangeAt(0).cloneRange() : null;
              le(n, i);
              return;
            }
            e.preventDefault();
            let r = e.clipboardData?.getData(`text/html`),
              i;
            if (r) i = Ft(r);
            else {
              let t = e.clipboardData?.getData(`text/plain`) ?? ``,
                n = t.split(/\r?\n/).filter((e) => e.trim().length > 0);
              i = n.length > 1 ? Zt(t) : kt(n[0] ?? ``);
            }
            if (i) {
              try {
                t.execCommand(`insertHTML`, !1, i);
              } catch { }
              re();
            }
          },
          c = (e) => {
            Array.from(e.dataTransfer?.types ?? []).includes(`Files`) && e.preventDefault();
          };
        (t.body.addEventListener(`input`, n),
          t.defaultView?.addEventListener(`blur`, r),
          t.addEventListener(`keydown`, i),
          t.addEventListener(`mousedown`, a),
          t.body.addEventListener(`beforeinput`, o),
          t.body.addEventListener(`paste`, s),
          t.addEventListener(`dragover`, c),
          t.addEventListener(`drop`, c));
        let l = Pi(t, re);
        return (
          (T.current = l),
          () => {
            (l.destroy(),
              (T.current = null),
              t.body?.removeEventListener(`input`, n),
              t.defaultView?.removeEventListener(`blur`, r),
              t.removeEventListener(`keydown`, i),
              t.removeEventListener(`mousedown`, a),
              t.body?.removeEventListener(`beforeinput`, o),
              t.body?.removeEventListener(`paste`, s),
              t.removeEventListener(`dragover`, c),
              t.removeEventListener(`drop`, c));
          }
        );
      }, []),
      (0, React.useEffect)(() => {
        let e = B()?.getElementById(Ii);
        e && (e.textContent = z);
      }, [z]),
      (0, React.useEffect)(() => {
        let t = B();
        t?.body &&
          e !== x.current &&
          ((t.body.innerHTML = e), xi(t.body, R.current), (x.current = e), T.current?.deselect());
      }, [e]),
      (0, React.useEffect)(() => {
        let e = B();
        e?.body && (Si(e.body), xi(e.body, I), T.current?.deselect());
      }, [I]),
      (0, React.useEffect)(() => {
        if (v)
          return (
            (v.current = (e, t) => {
              let n = `../Images/${e.fileName}`,
                r = `data:${e.type};base64,${e.data}`;
              oe(
                `<img src="${U(r)}" data-epub-src="${U(n)}" alt="${t.decorative ? `` : U(t.altText)}" style="width:100%" />`,
              );
            }),
            () => {
              v.current = null;
            }
          );
      }, []),
      (
        <div className="flex flex-col h-full bg-slate-900 relative">
          {!a && (
            <div className="flex flex-wrap items-center gap-1 gap-y-2 p-2 bg-slate-800 border-b border-slate-700 shrink-0 z-20">
              <EditorModeToggle
                mode={p}
                onChange={(e) => {
                  (e === `source` && V(), m(e));
                }}
              />
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <SelectionToolbarButton icon={<UndoIcon size={16} />} onClick={() => ae(`undo`)} label="Undo" />
              <SelectionToolbarButton icon={<RedoIcon size={16} />} onClick={() => ae(`redo`)} label="Redo" />
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <SelectionToolbarButton
                icon={<LetterBIcon size={16} />}
                onClick={() => ae(`bold`)}
                label="Bold"
              />
              <SelectionToolbarButton
                icon={<ItalicIcon size={16} />}
                onClick={() => ae(`italic`)}
                label="Italic"
              />
              <SelectionToolbarButton
                icon={<UnderlineIcon size={16} />}
                onClick={() => ae(`underline`)}
                label="Underline"
              />
              <SelectionToolbarButton
                icon={<StrikethroughIcon size={16} />}
                onClick={() => ae(`strikeThrough`)}
                label="Strikethrough"
              />
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <SelectionToolbarButton
                icon={<Heading1Icon size={16} />}
                onClick={() => ae(`formatBlock`, `h1`)}
                label="Heading 1"
              />
              <SelectionToolbarButton
                icon={<Heading2Icon size={16} />}
                onClick={() => ae(`formatBlock`, `h2`)}
                label="Heading 2"
              />
              <SelectionToolbarButton
                icon={<Heading3Icon size={16} />}
                onClick={() => ae(`formatBlock`, `h3`)}
                label="Heading 3"
              />
              <SelectionToolbarButton
                icon={<TypeIcon size={16} />}
                onClick={() => ae(`formatBlock`, `p`)}
                label="Paragraph"
              />
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <SelectionToolbarButton
                icon={<ListIcon size={16} />}
                onClick={() => ae(`insertUnorderedList`)}
                label="Bulleted List"
              />
              <SelectionToolbarButton
                icon={<ListOrderedIcon size={16} />}
                onClick={() => ae(`insertOrderedList`)}
                label="Numbered List"
              />
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <SelectionToolbarButton
                icon={<TextAlignStartIcon size={16} />}
                onClick={() => ae(`justifyLeft`)}
                label="Align Left"
              />
              <SelectionToolbarButton
                icon={<TextAlignCenterIcon size={16} />}
                onClick={() => ae(`justifyCenter`)}
                label="Align Center"
              />
              <SelectionToolbarButton
                icon={<TextAlignEndIcon size={16} />}
                onClick={() => ae(`justifyRight`)}
                label="Align Right"
              />
              <SelectionToolbarButton
                icon={<TextAlignJustifyIcon size={16} />}
                onClick={() => ae(`justifyFull`)}
                label="Align Justify"
              />
              <div className="w-px h-4 bg-slate-700 mx-1" />
              <SelectionToolbarButton icon={<ImageIcon size={16} />} onClick={se} label="Insert Image" />
              <SelectionToolbarButton
                icon={<StickyNoteIcon size={16} />}
                onClick={() => O(!0)}
                label="Insert Footnote"
              />
              <input type="file" ref={w} className="hidden" accept="image/*" onChange={ce} />
            </div>
          )}
          <div className="flex-1 relative overflow-hidden">
            <iframe
              ref={b}
              title="Visual Editor"
              className="absolute inset-0 w-full h-full border-none bg-white"
              sandbox="allow-same-origin"
            />
          </div>
          <NewBookModal
            isOpen={D}
            onClose={() => O(!1)}
            onConfirm={(e) => {
              e && oe(`<span class="footnote" data-footnote="${U(e)}">[*]</span>&nbsp;`);
            }}
          />
        </div>
      )
    );
  },
  Bi = `rounded-sm px-2 py-1 text-slate-300 hover:bg-slate-700 hover:text-white focus-visible:outline-2 focus-visible:outline-blue-400 disabled:cursor-default disabled:opacity-40`,
  FontSizeStepper = ({
    value: e,
    onChange: t,
    min: n = 12,
    max: r = 32,
    step: i = 2,
    defaultValue: a = 14,
    unit: o = `px`,
    label: s = `Editor text size`,
  }) => (
    <div
      role="group"
      aria-label={s}
      title="Changes editing display only. Does not affect exported books."
      className="flex shrink-0 items-center gap-1 text-xs text-slate-400"
    >
      <span>{s}</span>
      <button
        type="button"
        aria-label={`Decrease ${s.toLowerCase()}`}
        disabled={e <= n}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => t(Math.max(n, e - i))}
        className={Bi}
      >
        A−
      </button>
      <output aria-live="polite" className="min-w-10 text-center tabular-nums text-slate-200">
        {e}
        {o === `px` ? ` px` : `%`}
      </output>
      <button
        type="button"
        aria-label={`Increase ${s.toLowerCase()}`}
        disabled={e >= r}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => t(Math.min(r, e + i))}
        className={Bi}
      >
        A+
      </button>
      <button
        type="button"
        aria-label={`Reset ${s.toLowerCase()}`}
        disabled={e === a}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => t(a)}
        className={Bi}
      >
        Reset
      </button>
    </div>
  ),
  Hi = (e) =>
    [e.originalFileName, e.originalFilePath, ...(e.originalFileAliases ?? [])]
      .flatMap((e) => (e ? [e.replace(/^\.\/+/, ``).replace(/\\/g, `/`), e.split(/[\\/]/).pop() || ``] : []))
      .filter(Boolean),
  Ui = (e) => new Set(Array.from(e.content.matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi), (e) => e[2])),
  Wi = (e, t, n, r = 0) => {
    if (/^(?:https?:|mailto:|tel:|ftp:)/i.test(n))
      return {
        kind: `external`,
        href: n,
        sourceChapterId: t,
        offset: r,
      };
    let i = e.find((e) => e.id === t);
    if (!i)
      return {
        kind: `broken`,
        href: n,
        sourceChapterId: t,
        offset: r,
        reason: `Source chapter is missing`,
      };
    let [a, o] = n.split(`#`, 2),
      s = a;
    try {
      s = decodeURIComponent(a);
    } catch { }
    let c = i;
    if (s) {
      let i = s.replace(/^\.\/+/, ``).replace(/\\/g, `/`),
        a = i.split(`/`).pop() || i;
      if (
        ((c = e.find((e) => {
          let t = Hi(e);
          return t.includes(i) || t.includes(a);
        })),
          !c)
      )
        return {
          kind: `broken`,
          href: n,
          sourceChapterId: t,
          offset: r,
          reason: `Target chapter is missing`,
        };
    }
    return o && !Ui(c).has(o)
      ? {
        kind: `broken`,
        href: n,
        sourceChapterId: t,
        offset: r,
        targetChapterId: c.id,
        fragment: o,
        reason: `Target fragment is missing`,
      }
      : {
        kind: `internal`,
        href: n,
        sourceChapterId: t,
        offset: r,
        targetChapterId: c.id,
        ...(o
          ? {
            fragment: o,
          }
          : {}),
      };
  },
  Gi = (e) =>
    e.flatMap((t) => {
      let n = [],
        r = /<a\b[^>]*\bhref\s*=\s*(["'])(.*?)\1/gi,
        i;
      for (; (i = r.exec(t.content));) n.push(Wi(e, t.id, i[2], i.index));
      return n;
    }),
  Ki = `preview-styles`,
  qi = {
    phone: [390, 844],
    tablet: [768, 1024],
    'eink-small': [600, 800],
    'eink-large': [1264, 1680],
    desktop: [1200, 900],
  },
  Ji = {
    phone: [32, 12, 28, 12],
    tablet: [32, 24, 32, 24],
    'eink-small': [34, 30, 64, 30],
    'eink-large': [40, 100, 40, 40],
    desktop: [24, 24, 44, 24],
  };
function Yi(e) {
  let t = [],
    n = /(<[a-zA-Z][a-zA-Z0-9:-]*)([^>]*>)/,
    r = 1,
    i = 0;
  for (let a = 0; a <= e.length; a += 1) {
    if (a !== e.length && e.charCodeAt(a) !== 10) continue;
    let o = e.slice(i, a),
      s = n.exec(o);
    (t.push(
      s ? o.slice(0, s.index) + s[1] + ` data-source-line="${r}"` + s[2] + o.slice(s.index + s[0].length) : o,
    ),
      a !== e.length &&
      t.push(`
`),
      (r += 1),
      (i = a + 1));
  }
  return t.join(``);
}
var ReaderPreview = ({
  chapters: e,
  chapterId: t,
  onChapterChange: n,
  metadataDirection: r,
  cssContent: i,
  fonts: a,
  images: o = [],
  navigation: s,
  preferences: c,
  onPreferencesChange: l,
  syncRequest: u,
  onLineSelected: d,
  onBrokenLink: f,
  onExternalLink: p,
  footnoteTemplate: m,
}) => {
  let h = (0, React.useRef)(null),
    g = (0, React.useRef)(null),
    [_, v] = (0, React.useState)({
      width: 0,
      height: 0,
    }),
    y = (0, React.useRef)(null),
    b = (0, React.useRef)(d),
    x = (0, React.useRef)({
      chapters: e,
      chapterId: t,
      onChapterChange: n,
      onBrokenLink: f,
      onExternalLink: p,
    }),
    [S, C] = (0, React.useState)(!1),
    w = e.find((e) => e.id === t) ?? e[0],
    T = e.filter((e) => e.linear !== !1),
    E = T.findIndex((e) => e.id === w?.id),
    D = (0, React.useDeferredValue)(w?.content ?? ``),
    O = (0, React.useMemo)(() => Gi(e), [e]);
  ((0, React.useEffect)(() => {
    let e = g.current;
    if (!e) return;
    let t = new ResizeObserver(([e]) => {
      v({
        width: e.contentRect.width,
        height: e.contentRect.height,
      });
    });
    return (t.observe(e), () => t.disconnect());
  }, [!!w]),
    (0, React.useEffect)(() => {
      b.current = d;
    }, [d]),
    (0, React.useEffect)(() => {
      x.current = {
        chapters: e,
        chapterId: t,
        onChapterChange: n,
        onBrokenLink: f,
        onExternalLink: p,
      };
    }, [e, t, n, f, p]));
  let k = (0, React.useMemo)(() => {
    let e =
      c.theme === `dark`
        ? {
          background: `#111827`,
          color: `#e5e7eb`,
        }
        : c.theme === `sepia`
          ? {
            background: `#f4ecd8`,
            color: `#3f3428`,
          }
          : {
            background: `#ffffff`,
            color: `#1f2937`,
          };
    return `${Ei(i, a, o)}
      html { font-size: ${c.fontScale}%; }
      body { overflow-y: auto; margin: ${c.margin}px; padding: 0; line-height: ${c.lineHeight}; background: ${e.background}; color: ${e.color}; direction: ${r === 'default' ? `inherit` : r}; }
      img { max-width: 100%; height: auto; }
      @keyframes preview-flash { 0%,100%{background:transparent} 50%{background:rgba(250,204,21,.4)} }
      .preview-highlight { animation: preview-flash .5s ease-in-out 3; border-radius:4px; }`;
  }, [i, a, o, r, c]),
    A = (0, React.useMemo)(() => Di(o), [o]);
  if (
    ((0, React.useEffect)(() => {
      let e = h.current?.contentDocument;
      if (!e) return;
      (e.open(),
        e.write(`<!doctype html><html><head><style id="${Ki}"></style></head><body></body></html>`),
        e.close());
      let t = (t) => {
        let n = t.target && `closest` in t.target ? t.target : null,
          r = n?.closest(`a`);
        const footnote = r?.getAttribute('href')?.startsWith('#') &&
          (r.classList.contains('footnote-ref') || r.classList.contains('footnote-backref'));
        if (r && !footnote) {
          t.preventDefault();
          let n = r.getAttribute(`href`) || ``,
            i = x.current,
            a = i.chapters.find((e) => e.id === i.chapterId),
            o = a?.content.indexOf(`href="${n}"`) ?? -1,
            s = o >= 0 ? a.content.lastIndexOf(`<a`, o) : 0,
            c = Wi(i.chapters, i.chapterId, n, Math.max(0, s));
          c.kind === `external`
            ? i.onExternalLink?.(n)
            : c.kind === `broken`
              ? i.onBrokenLink?.(c)
              : c.targetChapterId === i.chapterId
                ? e.getElementById(c.fragment || ``)?.scrollIntoView({
                  block: `center`,
                })
                : c.targetChapterId &&
                ((y.current = c.fragment ?? null), i.onChapterChange(c.targetChapterId));
          return;
        }
        let i = n;
        for (; i && i !== e.body;) {
          let e = Number(i.getAttribute(`data-source-line`));
          if (e > 0) {
            b.current?.(e);
            break;
          }
          i = i.parentElement;
        }
      };
      return (e.body.addEventListener(`click`, t), () => e.body.removeEventListener(`click`, t));
    }, []),
      (0, React.useEffect)(() => {
        let e = h.current?.contentDocument?.getElementById(Ki);
        e && (e.textContent = k);
      }, [k]),
      (0, React.useEffect)(() => {
        let e = h.current?.contentDocument;
        if (!e?.body) return;
        let t = Yi(D);
        ((t = Pt(t, m)), (e.body.innerHTML = A(t)));
        let n = y.current;
        n &&
          ((y.current = null),
            requestAnimationFrame(() =>
              e.getElementById(n)?.scrollIntoView({
                block: `center`,
              }),
            ));
      }, [D, A, m]),
      (0, React.useEffect)(() => {
        if (!u) return;
        let e = h.current?.contentDocument;
        if (!e) return;
        let t = e.querySelector(`[data-source-line="${u.line}"]`);
        for (let n = 1; !t && n <= 5; n += 1) t = e.querySelector(`[data-source-line="${u.line - n}"]`);
        if (!t) return;
        (t.scrollIntoView({
          behavior: `smooth`,
          block: `center`,
        }),
          t.classList.remove(`preview-highlight`),
          t.offsetWidth,
          t.classList.add(`preview-highlight`));
        let n = window.setTimeout(() => t?.classList.remove(`preview-highlight`), 1600);
        return () => window.clearTimeout(n);
      }, [u]),
      !w)
  )
    return (
      <div className="grid h-full place-items-center bg-slate-100 text-sm text-slate-500">
        No chapter to preview.
      </div>
    );
  let [j, M] = qi[c.device],
    N = c.orientation === `portrait` ? j : M,
    P = c.orientation === `portrait` ? M : j,
    F = Ji[c.device],
    [I, L, R, z] = c.orientation === `portrait` ? F : [F[3], F[0], F[1], F[2]],
    ee = N + z + L,
    B = P + I + R,
    te = B + (c.device === `desktop` ? 76 : 0),
    ne = _.width > 0 && _.height > 0 ? Math.min(1, _.width / ee, _.height / te) : 1,
    V = c.zoom === `fit` ? ne : c.zoom / 100,
    H = E > 0 ? T[E - 1] : null,
    re = E >= 0 && E < T.length - 1 ? T[E + 1] : null,
    chapterMap = new Map(e.map((c) => [c.id, c])),
    ie = (entries, t = 0) =>
      entries
        .filter((entry) => entry.included)
        .map((entry) => (
          <div key={entry.id}>
            <button
              onClick={() => n(entry.target.chapterId)}
              className="block w-full truncate rounded-sm px-2 py-1 text-left text-slate-300 hover:bg-slate-800"
              style={{
                paddingLeft: `${8 + t * 12}px`,
              }}
            >
              {rn(entry, chapterMap.get(entry.target.chapterId))}
            </button>
            {ie(entry.children, t + 1)}
          </div>
        )),
    ae = r === `rtl`;
  return (
    <div className="editor-preview flex h-full w-full flex-col overflow-hidden">
      <div className="flex flex-wrap items-center gap-1 border-b bg-slate-100 px-2 py-1 text-[10px]">
        <button
          disabled={!H}
          onClick={() => H && n(H.id)}
          className="rounded-sm bg-white px-2 py-1 disabled:opacity-30"
        >
          {ae ? `Next` : `Previous`}
        </button>
        <select
          aria-label="Preview chapter"
          value={w.id}
          onChange={(e) => n(e.target.value)}
          className="min-w-0 flex-1 rounded-sm bg-white p-1"
        >
          {e.map((e, t) => (
            <option value={e.id} key={e.id}>
              {t + 1}
              {`. `}
              {e.title}
            </option>
          ))}
        </select>
        <span>
          {e.indexOf(w) + 1}
          {` of `}
          {e.length}
        </span>
        <button
          disabled={!re}
          onClick={() => re && n(re.id)}
          className="rounded-sm bg-white px-2 py-1 disabled:opacity-30"
        >
          {ae ? `Previous` : `Next`}
        </button>
        <select
          aria-label="Preview device"
          value={c.device}
          onChange={(e) =>
            l({
              ...c,
              device: e.target.value,
            })
          }
          className="rounded-sm bg-white p-1"
        >
          <option value="phone">Phone</option>
          <option value="tablet">Tablet</option>
          <option value="eink-small">Small e-ink</option>
          <option value="eink-large">Large e-ink</option>
          <option value="desktop">Desktop</option>
        </select>
        <button
          onClick={() =>
            l({
              ...c,
              orientation: c.orientation === `portrait` ? `landscape` : `portrait`,
            })
          }
          className="rounded-sm bg-white px-2 py-1"
        >
          {c.orientation}
        </button>
        <select
          aria-label="Preview theme"
          value={c.theme}
          onChange={(e) =>
            l({
              ...c,
              theme: e.target.value,
            })
          }
          className="rounded-sm bg-white p-1"
        >
          <option value="light">Light</option>
          <option value="sepia">Sepia</option>
          <option value="dark">Dark</option>
        </select>
        <button
          onClick={() => C((e) => !e)}
          className={`rounded-sm px-2 py-1 ${S ? `bg-blue-600 text-white` : `bg-white`}`}
        >
          Link Test
        </button>
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-2 border-b bg-white px-2 py-1.5 text-[10px]">
        <div className="flex min-w-0 basis-36 grow items-center gap-2">
          <span className="w-11 shrink-0">Zoom</span>
          <input
            aria-label="Preview zoom"
            aria-valuetext={c.zoom === `fit` ? `Fit (${Math.round(V * 100)}%)` : `${c.zoom}%`}
            type="range"
            min="50"
            max="150"
            step="10"
            value={c.zoom === `fit` ? Math.max(50, Math.round(ne * 100)) : c.zoom}
            style={{
              '--slider-ratio': Math.max(0, Math.min(1, ((c.zoom === `fit` ? Math.max(50, Math.round(ne * 100)) : c.zoom) - 50) / 100)),
            }}
            onChange={(e) =>
              l({
                ...c,
                zoom: Number(e.target.value),
              })
            }
            className="w-full min-w-0 accent-blue-600"
          />
          <span className="w-8 shrink-0 text-right tabular-nums">{Math.round(V * 100)}%</span>
          <button
            type="button"
            aria-label="Fit device to preview"
            aria-pressed={c.zoom === `fit`}
            onClick={() =>
              l({
                ...c,
                zoom: `fit`,
              })
            }
            className={`rounded-sm px-2 py-1 focus-visible:outline-2 focus-visible:outline-blue-600 ${c.zoom === `fit` ? `bg-blue-600 text-white` : `bg-slate-850 text-slate-200`}`}
          >
            Fit
          </button>
        </div>
        <label className="flex min-w-0 basis-36 grow items-center gap-2">
          <span className="w-11 shrink-0">Font</span>
          <input
            aria-label="Preview font scale"
            type="range"
            min="75"
            max="200"
            step="5"
            value={c.fontScale}
            style={{
              '--slider-ratio': Math.max(0, Math.min(1, (c.fontScale - 75) / 125)),
            }}
            onChange={(e) =>
              l({
                ...c,
                fontScale: Number(e.target.value),
              })
            }
            className="w-full min-w-0 accent-blue-600"
          />
        </label>
        <label className="flex min-w-0 basis-36 grow items-center gap-2">
          <span className="w-11 shrink-0">Line</span>
          <input
            aria-label="Preview line height"
            type="range"
            min="1"
            max="2"
            step="0.1"
            value={c.lineHeight}
            style={{
              '--slider-ratio': Math.max(0, Math.min(1, (c.lineHeight - 1) / 1)),
            }}
            onChange={(e) =>
              l({
                ...c,
                lineHeight: Number(e.target.value),
              })
            }
            className="w-full min-w-0 accent-blue-600"
          />
        </label>
        <label className="flex min-w-0 basis-36 grow items-center gap-2">
          <span className="w-11 shrink-0">Margin</span>
          <input
            aria-label="Preview margin"
            type="range"
            min="0"
            max="80"
            step="4"
            value={c.margin}
            style={{
              '--slider-ratio': Math.max(0, Math.min(1, c.margin / 80)),
            }}
            onChange={(e) =>
              l({
                ...c,
                margin: Number(e.target.value),
              })
            }
            className="w-full min-w-0 accent-blue-600"
          />
        </label>
      </div>
      <div className="flex min-h-0 flex-1">
        {S && (
          <aside className="w-64 shrink-0 overflow-y-auto border-r bg-slate-950 p-2 text-xs text-slate-300">
            <h3 className="mb-1 font-semibold text-white">Navigation</h3>
            <div className="mb-3 border-b border-slate-800 pb-2">{ie(s.toc)}</div>
            <h3 className="mb-1 font-semibold text-white">Links</h3>
            {O.map((e, t) => (
              <button
                onClick={() =>
                  e.kind === `broken` ? f?.(e) : e.kind === `external` ? p?.(e.href) : n(e.targetChapterId)
                }
                className={`mb-1 block w-full rounded-sm p-2 text-left ${e.kind === `broken` ? `bg-red-950 text-red-200` : e.kind === `external` ? `bg-amber-950 text-amber-200` : `bg-emerald-950 text-emerald-200`}`}
                key={`${e.sourceChapterId}-${e.offset}-${t}`}
              >
                <strong>{e.kind}</strong>
                <br />
                {e.href}
              </button>
            ))}
          </aside>
        )}
        <div ref={g} className="preview-stage min-w-0 flex-1 overflow-auto">
          <div
            className="relative mx-auto"
            style={{
              width: ee * V,
              height: te * V,
            }}
          >
            <div
              className="preview-device"
              data-device={c.device}
              data-orientation={c.orientation}
              style={{
                width: ee,
                height: B,
                padding: `${I}px ${L}px ${R}px ${z}px`,
                transform: `scale(${V})`,
              }}
            >
              <span className="preview-device-detail" aria-hidden="true" />
              <div className="preview-device-screen">
                <iframe
                  ref={h}
                  title="Book Preview"
                  className="block h-full w-full border-none"
                  sandbox="allow-same-origin"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
},
  EditorToolbar = ({
    title: e,
    onTitleChange: t,
    isCssMode: n,
    viewMode: r,
    onViewModeChange: i,
    onExport: o,
    onFormat: s,
    onAutoParagraph: c,
    onRegexReplace: l,
    onSplitChapter: u,
    onApplyTemplate: d,
    onResetStyles: f,
    onRegenerateChapterTitles: p,
    onToggleSidebar: m,
    onOpenRevisions: h = () => { },
    userTemplates: g = [],
    onSaveTemplate: _,
    onDeleteTemplate: y,
    onManageTemplates: x,
    canUndo: E = !1,
    canRedo: D = !1,
    onUndo: O,
    onRedo: k,
    undoLabel: A,
    redoLabel: M,
  }) => {
    let [N, P] = (0, React.useState)(!1),
      [I, L] = (0, React.useState)(!1),
      [R, ee] = (0, React.useState)(!1),
      B = (0, React.useRef)(null),
      te = (0, React.useRef)(null);
    (nr(B, () => P(!1), N),
      nr(te, () => L(!1), I),
      (0, React.useEffect)(() => {
        let e = (e) => ee(e.ctrlKey || e.metaKey),
          t = () => ee(!1);
        return (
          window.addEventListener(`keydown`, e),
          window.addEventListener(`keyup`, e),
          window.addEventListener(`mousemove`, e),
          window.addEventListener(`blur`, t),
          () => {
            (window.removeEventListener(`keydown`, e),
              window.removeEventListener(`keyup`, e),
              window.removeEventListener(`mousemove`, e),
              window.removeEventListener(`blur`, t));
          }
        );
      }, []));
    let ne = [
      {
        label: E && A ? `Undo: ${A}` : `Undo`,
        icon: <RotateCcwIcon size={15} />,
        action: () => O?.(),
        disabled: !E || !O,
      },
      {
        label: D && M ? `Redo: ${M}` : `Redo`,
        icon: <RotateCwIcon size={15} />,
        action: () => k?.(),
        disabled: !D || !k,
      },
      {
        label: `Revision History`,
        icon: <RotateCcwClockIcon size={15} />,
        action: h,
        disabled: !1,
      },
      {
        label: `Reset Styles`,
        icon: <EraserIcon size={15} />,
        action: f,
        disabled: !1,
      },
      {
        label: `Regenerate Chapter Titles`,
        icon: <ListTreeIcon size={15} />,
        action: p,
        disabled: !1,
      },
      {
        label: `Format Chapter`,
        icon: <PaintbrushIcon size={15} />,
        action: () => s(!1),
        disabled: !1,
      },
      {
        label: `Format All Chapters`,
        icon: <PaintbrushIcon size={15} />,
        action: () => s(!0),
        disabled: !1,
      },
      ...(n
        ? []
        : [
          {
            label: `Auto Paragraph`,
            icon: <PilcrowIcon size={15} />,
            action: () => c(!1),
            disabled: !1,
          },
          {
            label: `Auto Paragraph All`,
            icon: <PilcrowIcon size={15} />,
            action: () => c(!0),
            disabled: !1,
          },
          {
            label: `RegEx Replace`,
            icon: <SearchIcon size={15} />,
            action: l,
            disabled: !1,
          },
          {
            label: `Split Chapter`,
            icon: <ScissorsIcon size={15} />,
            action: u,
            disabled: !1,
          },
        ]),
    ];
    return (
      <div
        className="editor-toolbar min-h-14 h-auto border-b border-slate-800 flex flex-wrap items-center justify-between px-4 pb-2 bg-slate-900 shrink-0 relative z-30 gap-x-2 gap-y-2"
        style={{
          paddingTop: `calc(0.5rem + env(safe-area-inset-top))`,
        }}
      >
        <div className={`flex items-center gap-3 min-w-0 ${n ? `` : `flex-1`}`}>
          <button
            onClick={m}
            aria-label="Open sidebar"
            className="p-2 -ml-1 text-slate-400 hover:text-white md:hidden"
          >
            <MenuIcon size={20} />
          </button>
          {n ? (
            <span className="text-slate-200 font-medium text-lg whitespace-nowrap">Global CSS</span>
          ) : (
            <input
              type="text"
              value={e}
              onChange={(e) => t(e.target.value)}
              className="bg-transparent text-slate-200 font-medium text-lg focus:outline-hidden border-b border-transparent focus:border-blue-500 w-full md:w-3/4 min-w-0"
              placeholder="Chapter Title"
            />
          )}
        </div>
        {n && (
          <div className="flex flex-wrap items-center gap-2 min-w-0 order-last basis-full md:order-none md:basis-auto md:mr-auto">
            <div className="relative" ref={B}>
              <ToolbarTooltip label="CSS Templates">
                <button
                  onClick={() => P(!N)}
                  aria-label="CSS Templates"
                  aria-haspopup="menu"
                  aria-expanded={N}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 text-slate-300 rounded-sm hover:bg-slate-700 hover:text-white text-xs transition-colors border border-slate-700"
                >
                  <LayoutTemplateIcon size={14} />
                  <span className="hidden sm:inline">Templates</span>
                  <ChevronDownIcon size={12} />
                </button>
              </ToolbarTooltip>
              {N && (
                <div className="absolute top-full left-0 mt-2 w-56 max-w-[calc(100vw-2rem)] bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-1 z-40 max-h-[80vh] overflow-y-auto">
                  <div className="px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-700/50 mb-1">
                    Base Styles
                  </div>
                  {Object.entries(or).map(([e, t]) => (
                    <button
                      onClick={(t) => {
                        (t.preventDefault(), t.stopPropagation(), d(e), P(!1));
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-blue-600 hover:text-white transition-colors flex items-center justify-between group"
                      key={e}
                    >
                      {t.name}
                    </button>
                  ))}
                  {g.length > 0 && (
                    <>
                      <div className="px-3 py-2 text-[10px] font-bold text-indigo-400 uppercase tracking-wider border-b border-slate-700/50 mt-2 mb-1">
                        Custom Templates
                      </div>
                      {g.map((e) => (
                        <div className="relative group" key={e.id}>
                          <button
                            onClick={(t) => {
                              (t.preventDefault(), t.stopPropagation(), d(e.id), P(!1));
                            }}
                            className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors flex items-center justify-between pr-10"
                          >
                            <span className="truncate">{e.name}</span>
                          </button>
                          {y && (
                            <button
                              onClick={(t) => {
                                (t.stopPropagation(), y(e.id, e.name));
                              }}
                              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-red-400 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all hover:bg-black/20 rounded-sm"
                              title="Delete Template"
                            >
                              <TrashIcon size={12} />
                            </button>
                          )}
                        </div>
                      ))}
                    </>
                  )}
                  {x && (
                    <button
                      onClick={(e) => {
                        (e.preventDefault(), e.stopPropagation(), x(), P(!1));
                      }}
                      className="w-full text-left px-4 py-2 mt-1 text-sm text-indigo-300 hover:bg-indigo-600 hover:text-white transition-colors border-t border-slate-700/50 flex items-center gap-2"
                    >
                      <LayoutTemplateIcon size={14} />
                      {` Manage templates…`}
                    </button>
                  )}
                </div>
              )}
            </div>
            <ToolbarTooltip label="Save Template">
              <button
                onClick={_}
                aria-label="Save Template"
                className="flex items-center gap-2 px-3 py-1.5 bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 rounded-sm hover:bg-indigo-600/30 transition-colors text-xs font-medium"
              >
                <SaveIcon size={14} />
                <span className="hidden sm:inline">Save Template</span>
              </button>
            </ToolbarTooltip>
          </div>
        )}
        <div className="flex items-center gap-2 min-w-0 flex-wrap justify-end ml-auto md:ml-0">
          <div className="hidden xl:flex bg-slate-800 rounded-lg p-1">
            <ToolbarTooltip label={E && A ? `Undo: ${A}` : `Undo last action`} shortcut={[`mod`, `alt`, `z`]}>
              <button
                onClick={O}
                disabled={!E}
                aria-label="Undo last action"
                className="p-2 rounded-sm text-slate-400 enabled:hover:text-white enabled:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <RotateCcwIcon size={16} />
              </button>
            </ToolbarTooltip>
            <ToolbarTooltip label={D && M ? `Redo: ${M}` : `Redo`} shortcut={[`mod`, `alt`, `shift`, `z`]}>
              <button
                onClick={k}
                disabled={!D}
                aria-label="Redo last action"
                className="p-2 rounded-sm text-slate-400 enabled:hover:text-white enabled:hover:bg-slate-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <RotateCwIcon size={16} />
              </button>
            </ToolbarTooltip>
          </div>
          <ToolbarTooltip label="Revision history" className="hidden xl:inline-flex">
            <button
              onClick={h}
              aria-label="Revision history"
              className="rounded-sm border border-slate-700 bg-slate-800 p-2 text-slate-400 hover:bg-slate-700 hover:text-white"
            >
              <RotateCcwClockIcon size={16} />
            </button>
          </ToolbarTooltip>
          <div className="bg-slate-800 rounded-lg p-1 hidden md:flex mr-2 md:mr-4">
            <ToolbarTooltip label="Code View" shortcut={ui(`view.edit`)}>
              <button
                onClick={() => i(`edit`)}
                aria-label="Code View"
                className={`p-2 rounded-sm ${r === `edit` ? `bg-slate-700 text-blue-400` : `text-slate-400 hover:text-white`}`}
              >
                <CodeIcon size={16} />
              </button>
            </ToolbarTooltip>
            <ToolbarTooltip label="Split View" shortcut={ui(`view.split`)} className="hidden md:inline-flex">
              <button
                onClick={() => i(`split`)}
                aria-label="Split View"
                className={`p-2 rounded-sm ${r === `split` ? `bg-slate-700 text-blue-400` : `text-slate-400 hover:text-white`}`}
              >
                <SquareSplitHorizontalIcon size={16} />
              </button>
            </ToolbarTooltip>
            <ToolbarTooltip label="Preview" shortcut={ui(`view.preview`)}>
              <button
                onClick={() => i(`preview`)}
                aria-label="Preview"
                className={`p-2 rounded-sm ${r === `preview` ? `bg-slate-700 text-blue-400` : `text-slate-400 hover:text-white`}`}
              >
                <EyeIcon size={16} />
              </button>
            </ToolbarTooltip>
          </div>
          <ToolbarTooltip label="Reset Styles" className="hidden xl:inline-flex">
            <button
              onClick={f}
              aria-label="Reset Styles"
              className="flex items-center gap-2 px-2 md:px-3 py-1.5 bg-slate-800 text-slate-300 hover:text-red-300 rounded-sm hover:bg-slate-700 text-sm transition-colors border border-slate-700"
            >
              <EraserIcon size={16} />
              <span className="hidden md:inline">Reset</span>
            </button>
          </ToolbarTooltip>
          <ToolbarTooltip
            label="Regenerate Chapter Titles"
            shortcut={ui(`transform.regenerateTitles`)}
            className="hidden xl:inline-flex"
          >
            <button
              onClick={p}
              aria-label="Regenerate Chapter Titles"
              className="flex items-center gap-2 px-2 md:px-3 py-1.5 bg-slate-800 text-slate-300 rounded-sm hover:bg-slate-700 hover:text-white text-sm transition-colors border border-slate-700"
            >
              <ListTreeIcon size={16} />
              <span className="hidden md:inline">Titles</span>
            </button>
          </ToolbarTooltip>
          <ToolbarTooltip
            label={R ? `Format all chapters` : `Format`}
            shortcut={R ? void 0 : [`mod`, `shift`, `f`]}
            className="hidden xl:inline-flex"
          >
            <button
              onClick={(e) => s(e.ctrlKey || e.metaKey)}
              aria-label={R ? `Format all chapters` : `Format`}
              className={`flex items-center gap-2 px-2 md:px-3 py-1.5 rounded-sm text-sm transition-colors border ${R ? `bg-blue-600/20 text-blue-300 border-blue-500/30 hover:bg-blue-600/30` : `bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white`}`}
            >
              <PaintbrushIcon size={16} />
              <span className="hidden md:inline">{R ? `Format All` : `Format`}</span>
            </button>
          </ToolbarTooltip>
          {!n && (
            <ToolbarTooltip
              label={R ? `Auto paragraph all chapters` : `Auto Paragraph`}
              shortcut={R ? void 0 : [`mod`, `shift`, `p`]}
              className="hidden xl:inline-flex"
            >
              <button
                onClick={(e) => c(e.ctrlKey || e.metaKey)}
                aria-label={R ? `Auto paragraph all chapters` : `Auto Paragraph`}
                className={`flex items-center gap-2 px-2 md:px-3 py-1.5 rounded-sm text-sm transition-colors border ${R ? `bg-blue-600/20 text-blue-300 border-blue-500/30 hover:bg-blue-600/30` : `bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700 hover:text-white`}`}
              >
                <PilcrowIcon size={16} />
                <span className="hidden md:inline">{R ? `Auto P. All` : `Auto P.`}</span>
              </button>
            </ToolbarTooltip>
          )}
          {!n && (
            <ToolbarTooltip
              label="RegEx Replace"
              shortcut={ui(`transform.regexReplace`)}
              className="hidden xl:inline-flex"
            >
              <button
                onClick={l}
                aria-label="RegEx Replace"
                className="flex items-center gap-2 px-2 md:px-3 py-1.5 bg-slate-800 text-slate-300 rounded-sm hover:bg-slate-700 hover:text-white text-sm transition-colors border border-slate-700"
              >
                <SearchIcon size={16} />
                <span className="hidden md:inline">Replace</span>
              </button>
            </ToolbarTooltip>
          )}
          {!n && (
            <ToolbarTooltip
              label="Split Chapter"
              shortcut={ui(`transform.split`)}
              className="hidden xl:inline-flex"
            >
              <button
                onClick={u}
                aria-label="Split Chapter"
                className="flex items-center gap-2 px-2 md:px-3 py-1.5 bg-slate-800 text-slate-300 rounded-sm hover:bg-slate-700 hover:text-white text-sm transition-colors border border-slate-700"
              >
                <ScissorsIcon size={16} />
                <span className="hidden md:inline">Split</span>
              </button>
            </ToolbarTooltip>
          )}
          <div className="relative xl:hidden" ref={te}>
            <button
              onClick={() => L((e) => !e)}
              aria-label="More actions"
              aria-haspopup="menu"
              aria-expanded={I}
              className="flex h-9 w-9 items-center justify-center bg-slate-800 text-slate-300 rounded-sm hover:bg-slate-700 border border-slate-700"
            >
              <EllipsisVerticalIcon size={16} />
            </button>
            {I && (
              <div className="absolute right-0 top-full mt-2 w-64 max-w-[calc(100vw-2rem)] bg-slate-800 border border-slate-700 rounded-lg shadow-xl py-1 z-50">
                {ne.map((e, t) => (
                  <button
                    onClick={() => {
                      (L(!1), e.action());
                    }}
                    disabled={e.disabled}
                    className={`w-full text-left px-4 py-2.5 text-sm text-slate-300 enabled:hover:bg-slate-700 enabled:hover:text-white disabled:cursor-not-allowed disabled:opacity-40 flex items-center gap-3 transition-colors ${t === 3 ? `border-t border-slate-700 mt-1 pt-3` : ``}`}
                    key={e.label}
                  >
                    {e.icon}
                    {e.label}
                  </button>
                ))}
              </div>
            )}
          </div>
          <ToolbarTooltip label="Export" shortcut={ui(`project.export`)}>
            <button
              onClick={o}
              aria-label="Export"
              className="editor-export flex h-9 items-center gap-2 px-3 md:px-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
            >
              <UploadIcon size={16} />
              <span>Export</span>
            </button>
          </ToolbarTooltip>
        </div>
      </div>
    );
  },
  ToastNotification = ({ message: e, onDismiss: t, durationMs: r = 3500 }) => {
    const dismissRef = (0, React.useRef)(t);
    dismissRef.current = t;
    const [leaving, setLeaving] = (0, React.useState)(!1);
    (0, React.useEffect)(() => {
      if (!e) {
        setLeaving(!1);
        return;
      }
      setLeaving(!1);
      const fadeDelay = Math.max(0, r - 220);
      const fadeTimer = window.setTimeout(() => setLeaving(!0), fadeDelay);
      const closeTimer = window.setTimeout(() => dismissRef.current?.(), r);
      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(closeTimer);
      };
    }, [e, r]);
    return e ? (
      <>
        <style>{`
        @keyframes toast-slide-in {
          from { transform: translateX(120%); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes toast-fade-out {
          from { transform: translateX(0);   opacity: 1; }
          to   { transform: translateX(24%); opacity: 0; }
        }
        .toast-slide-in { animation: toast-slide-in 0.25s ease-out forwards; }
        .toast-fade-out { animation: toast-fade-out 0.22s ease-in forwards; pointer-events: none; }
      `}</style>
        <div
          role="status"
          aria-live="polite"
          className={`${leaving ? `toast-fade-out` : `toast-slide-in`} fixed bottom-20 left-4 right-4 md:bottom-6 md:left-auto md:right-6 z-50 md:max-w-sm flex items-start gap-3 bg-slate-800 border border-slate-700 rounded-lg shadow-2xl px-4 py-3 text-sm text-slate-200`}
        >
          <CircleCheckBigIcon size={18} className="text-green-400 shrink-0 mt-0.5" />
          <div className="flex-1 leading-snug">{e}</div>
          <button
            onClick={() => dismissRef.current?.()}
            aria-label="Dismiss notification"
            className="text-slate-500 hover:text-slate-200 shrink-0"
          >
            <XIcon size={14} />
          </button>
        </div>
      </>
    ) : null;
  },
  na = ({
    isOpen: e,
    onClose: t,
    onConfirm: r,
    onSecondary: onSecondary,
    title: i,
    message: a,
    type: o = `warning`,
    isAlert: s = !1,
    confirmText: c = `OK`,
    secondaryText: secondaryText,
    cancelText: l = `Cancel`,
  }) =>
    e ? (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center z-100 p-4">
        <div className={`bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full ${secondaryText ? `max-w-md` : `max-w-sm`} p-6 transform transition-all animate-in fade-in zoom-in-95 duration-200`}>
          <div className="flex flex-col items-center text-center">
            <div className="mb-4">
              {(() => {
                switch (o) {
                  case `warning`:
                    return <TriangleExclamationPointIcon className="text-amber-500" size={32} />;
                  case `error`:
                    return <TriangleExclamationPointIcon className="text-red-500" size={32} />;
                  case `success`:
                    return <CircleCheckBigIcon className="text-green-500" size={32} />;
                  default:
                    return <InfoIcon className="text-blue-500" size={32} />;
                }
              })()}
            </div>
            <h2 className="text-xl font-semibold text-white mb-2">{i}</h2>
            <p className="text-slate-400 text-sm mb-6">{a}</p>
            <div className={`flex ${secondaryText ? `flex-wrap justify-center gap-2` : `gap-3`} w-full`}>
              {!s && (
                <button
                  onClick={t}
                  className={`${secondaryText ? `px-3.5` : `flex-1 px-4`} py-2 border border-slate-700 hover:bg-slate-800 text-slate-300 rounded-lg text-sm font-medium transition-colors`}
                >
                  {l}
                </button>
              )}
              {!s && secondaryText && onSecondary && (
                <button
                  onClick={() => {
                    onSecondary();
                  }}
                  className="px-3.5 py-2 border border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-sm font-medium transition-colors"
                >
                  {secondaryText}
                </button>
              )}
              <button
                onClick={() => {
                  r();
                }}
                className={`${secondaryText ? `px-4` : `flex-1 px-4`} py-2 rounded-lg text-sm font-medium text-white transition-colors ${o === `error` ? `bg-red-600 hover:bg-red-500` : `bg-blue-600 hover:bg-blue-500`}`}
              >
                {c}
              </button>
            </div>
          </div>
        </div>
      </div>
    ) : null,
  ra = 88,
  ia = 5,
  ReplacePreviewModal = ({ isOpen: e, plan: t, onClose: n, onApply: r }) => {
    let [i, a] = (0, React.useState)(new Set()),
      [o, s] = (0, React.useState)(0),
      c = t?.rows ?? [],
      l = c.map((e) => e.id).join(`|`);
    if (
      ((0, React.useEffect)(() => {
        a(new Set(c.map((e) => e.id)));
      }, [l]),
        !e || !t)
    )
      return null;
    let d = Math.max(0, Math.floor(o / ra) - ia),
      f = Math.min(c.length, Math.ceil((o + 440) / ra) + ia),
      p = new Map();
    for (let e of c) {
      let t = p.get(e.chapterId) ?? [];
      (t.push(e.id), p.set(e.chapterId, t));
    }
    let m = (e) => {
      let t = p.get(e) ?? [];
      a((e) => {
        let n = new Set(e),
          r = t.every((e) => n.has(e));
        for (let e of t) r ? n.delete(e) : n.add(e);
        return n;
      });
    };
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-5xl">
        <header className="flex items-center justify-between border-b border-slate-800 p-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Replacement Preview</h2>
            <p className="text-xs text-slate-400">
              {i.size}
              {` of `}
              {c.length}
              {` replacements selected`}
            </p>
          </div>
          <button onClick={n} aria-label="Close replacement preview">
            <XIcon />
          </button>
        </header>
        {t.incomplete && (
          <div className="m-4 flex gap-2 rounded-sm border border-red-800 bg-red-950/30 p-3 text-sm text-red-200">
            <TriangleExclamationPointIcon />
            More than 20,000 matches. Narrow the query or scope before applying.
          </div>
        )}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 p-3">
          <button
            onClick={() => a(new Set(c.map((e) => e.id)))}
            className="rounded-sm bg-slate-800 px-2 py-1 text-xs"
          >
            <SquareCheckBigIcon className="mr-1 inline" size={13} />
            Select all
          </button>
          <button onClick={() => a(new Set())} className="rounded-sm bg-slate-800 px-2 py-1 text-xs">
            <SquareIcon className="mr-1 inline" size={13} />
            Clear
          </button>
          {Array.from(p).map(([e, t]) => (
            <button
              onClick={() => m(e)}
              className="rounded-sm border border-slate-700 px-2 py-1 text-xs"
              key={e}
            >
              {c.find((t) => t.chapterId === e)?.chapterTitle}
              {` (`}
              {t.filter((e) => i.has(e)).length}/{t.length})
            </button>
          ))}
        </div>
        <div
          className="relative overflow-y-auto"
          style={{
            height: 440,
          }}
          onScroll={(e) => s(e.currentTarget.scrollTop)}
        >
          <div
            style={{
              height: c.length * ra,
              position: `relative`,
            }}
          >
            {c.slice(d, f).map((e, t) => (
              <label
                className="absolute inset-x-0 flex gap-3 border-b border-slate-800 p-3 text-xs"
                style={{
                  height: ra,
                  transform: `translateY(${(d + t) * ra}px)`,
                }}
                key={e.id}
              >
                <input
                  type="checkbox"
                  checked={i.has(e.id)}
                  onChange={() =>
                    a((t) => {
                      let n = new Set(t);
                      return (n.has(e.id) ? n.delete(e.id) : n.add(e.id), n);
                    })
                  }
                />
                <span className="min-w-0 flex-1">
                  <strong className="text-slate-200">{e.chapterTitle}</strong>
                  <span className="block truncate text-slate-500">
                    {e.before}
                    <mark className="bg-amber-700/40 text-amber-100">{e.matchText || `∅`}</mark>
                    {e.after}
                  </span>
                  <span className="block truncate text-emerald-300">
                    {`→ `}
                    {e.replacement || `∅`}
                  </span>
                </span>
              </label>
            ))}
          </div>
        </div>
        <footer className="flex justify-end gap-2 border-t border-slate-800 p-4">
          <button onClick={n} className="px-4 py-2 text-sm text-slate-300">
            Cancel
          </button>
          <button
            disabled={t.incomplete || i.size === 0}
            onClick={() => r(i)}
            className="rounded-sm bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
          >
            Apply selected
          </button>
        </footer>
      </ModalShell>
    );
  },
  oa = `epub_saved_regexes`,
  sa = async () => {
    try {
      let e = await G.getRegexes();
      if (e.length === 0) {
        let t = localStorage.getItem(oa);
        if (t) {
          let n = JSON.parse(t);
          Array.isArray(n) &&
            n.length > 0 &&
            (await G.saveAllRegexes(n), localStorage.removeItem(oa), (e = n));
        }
      }
      return e;
    } catch {
      return [];
    }
  },
  ca = async (e) => {
    await G.saveAllRegexes(e);
  },
  ProjectPickerModal = ({ isOpen: e, onClose: t, onSelect: n, mode: r }) => {
    let [i, a] = (0, React.useState)([]),
      [o, s] = (0, React.useState)(!1),
      [l, u] = (0, React.useState)(!1),
      [d, f] = (0, React.useState)(null),
      [p, m] = (0, React.useState)(``),
      [h, g] = (0, React.useState)(``),
      [_, v] = (0, React.useState)(``);
    (0, React.useEffect)(() => {
      (async () => {
        if (e) {
          let e = await sa();
          (a(e), s(!1), u(!1), f(null), y());
        }
      })();
    }, [e]);
    let y = () => {
      (m(``), g(``), v(``));
    },
      b = async () => {
        if (!p.trim() || !h.trim()) return;
        let e = [...i];
        (d
          ? (e = e.map((e) =>
            e.id === d
              ? {
                ...e,
                name: p,
                find: h,
                replace: _,
              }
              : e,
          ))
          : e.push({
            id: crypto.randomUUID(),
            name: p,
            find: h,
            replace: _,
          }),
          a(e),
          await ca(e),
          s(!1),
          f(null),
          y());
      },
      x = (e) => {
        (m(e.name), g(e.find), v(e.replace), f(e.id), s(!0));
      },
      S = sr.filter((e) => e.kind === r),
      C = (e) => i.some((t) => t.name === e.name),
      w = async (e) => {
        if (C(e)) return;
        let t = [
          ...i,
          {
            id: crypto.randomUUID(),
            name: e.name,
            find: e.find,
            replace: e.replace,
          },
        ];
        (a(t), await ca(t));
      },
      T = async () => {
        let e = S.filter((e) => !C(e));
        if (e.length === 0) return;
        let t = [
          ...i,
          ...e.map((e) => ({
            id: crypto.randomUUID(),
            name: e.name,
            find: e.find,
            replace: e.replace,
          })),
        ];
        (a(t), await ca(t));
      },
      E = async (e) => {
        let t = i.filter((t) => t.id !== e);
        (a(t), await ca(t));
      };
    return e ? (
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-60 p-4">
        <div className="bg-slate-800 rounded-lg w-full max-w-2xl p-6 shadow-2xl border border-slate-700 max-h-[90vh] flex flex-col">
          <div className="flex justify-between items-center mb-4 shrink-0">
            <h2 className="text-xl font-semibold text-slate-100">Saved Regular Expressions</h2>
            <button onClick={t} className="text-slate-400 hover:text-white transition-colors">
              <XIcon size={24} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto min-h-0 space-y-4 pr-2">
            {o ? (
              <div className="bg-slate-900 border border-slate-700 rounded-lg p-4 space-y-4">
                <h3 className="text-sm font-medium text-slate-200">{d ? `Edit RegEx` : `Add New RegEx`}</h3>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Name</label>
                  <input
                    type="text"
                    value={p}
                    onChange={(e) => m(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-600 rounded-sm px-3 py-2 text-slate-200 focus:outline-hidden focus:border-indigo-500 text-sm"
                    placeholder="e.g. Chapter Titles"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Find (RegEx)</label>
                  <textarea
                    value={h}
                    onChange={(e) => g(e.target.value)}
                    rows={3}
                    spellCheck={!1}
                    className="w-full resize-y bg-slate-800 border border-slate-600 rounded-sm px-3 py-2 text-slate-200 focus:outline-hidden focus:border-indigo-500 font-mono text-sm"
                    placeholder={`e.g. <p>(Chapter \\d+)</p>`}
                  />
                </div>
                {r === `replace` && (
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Replace</label>
                    <textarea
                      value={_}
                      onChange={(e) => v(e.target.value)}
                      rows={3}
                      spellCheck={!1}
                      className="w-full resize-y bg-slate-800 border border-slate-600 rounded-sm px-3 py-2 text-slate-200 focus:outline-hidden focus:border-indigo-500 font-mono text-sm"
                      placeholder={`e.g. <h1>$1</h1>`}
                    />
                  </div>
                )}
                <div className="flex justify-end gap-2 pt-2">
                  <button
                    onClick={() => {
                      (s(!1), f(null), y());
                    }}
                    className="px-3 py-1.5 text-xs text-slate-300 hover:text-white transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={b}
                    disabled={!p.trim() || !h.trim()}
                    className="px-3 py-1.5 text-xs bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Save
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => s(!0)}
                    className="flex items-center justify-center gap-2 py-3 border-2 border-dashed border-slate-700 rounded-lg text-slate-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-colors"
                  >
                    <PlusIcon size={18} />
                    <span className="text-sm font-medium">Add New RegEx</span>
                  </button>
                  <button
                    onClick={() => u((e) => !e)}
                    className={`flex items-center justify-center gap-2 py-3 border-2 border-dashed rounded-lg transition-colors ${l ? `border-amber-500/50 text-amber-400` : `border-slate-700 text-slate-400 hover:text-amber-400 hover:border-amber-500/50`}`}
                  >
                    <SparklesIcon size={18} />
                    <span className="text-sm font-medium">Presets</span>
                  </button>
                </div>
                {l && (
                  <div className="bg-slate-900 border border-slate-700 rounded-lg overflow-hidden">
                    <div className="px-3 py-2 flex items-center justify-between border-b border-slate-700/50">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        {r === `split` ? `Chapter-split presets` : `Find & replace presets`}
                      </span>
                      <button
                        onClick={T}
                        disabled={S.every(C)}
                        className="text-[11px] font-medium text-amber-400 hover:text-amber-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                      >
                        Add All
                      </button>
                    </div>
                    {S.map((e) => {
                      let t = C(e);
                      return (
                        <div
                          className="px-3 py-2 flex items-center gap-3 border-b border-slate-800/60 last:border-b-0"
                          key={e.name}
                        >
                          <div className="flex-1 min-w-0">
                            <div className="text-sm text-slate-200 truncate">{e.name}</div>
                            <div className="text-xs text-slate-400 mt-0.5">{e.hint}</div>
                            <div className="text-[10px] text-slate-600 font-mono truncate mt-0.5">
                              {e.find}
                            </div>
                          </div>
                          <button
                            onClick={() => w(e)}
                            disabled={t}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-sm text-xs font-medium transition-colors shrink-0 ${t ? `bg-slate-800 text-slate-500 cursor-default` : `bg-amber-600/20 text-amber-400 hover:bg-amber-600/30`}`}
                          >
                            {t ? <CheckIcon size={14} /> : <PlusIcon size={14} />}
                            {t ? `Added` : `Add`}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
                {i.length === 0 ? (
                  <div className="text-center py-8 text-slate-500 text-sm">
                    No saved regular expressions yet.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {i.map((e) => (
                      <div
                        className="bg-slate-900 border border-slate-700 rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
                        key={e.id}
                      >
                        <div className="flex-1 min-w-0">
                          <h4 className="text-sm font-medium text-slate-200 truncate">{e.name}</h4>
                          <div className="text-xs text-slate-400 font-mono truncate mt-1">
                            {`Find: `}
                            {e.find}
                          </div>
                          {r === `replace` && e.replace && (
                            <div className="text-xs text-slate-400 font-mono truncate mt-0.5">
                              {`Replace: `}
                              {e.replace}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => {
                              (n(e.find, e.replace), t());
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 rounded-sm text-xs font-medium transition-colors"
                          >
                            <CheckIcon size={14} />
                            Use
                          </button>
                          <button
                            onClick={() => x(e)}
                            className="p-1.5 text-slate-400 hover:text-blue-400 transition-colors"
                            title="Edit"
                          >
                            <PenIcon size={16} />
                          </button>
                          <button
                            onClick={() => E(e.id)}
                            className="p-1.5 text-slate-400 hover:text-red-400 transition-colors"
                            title="Delete"
                          >
                            <TrashIcon size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    ) : null;
  },
  FindReplaceModal = ({ isOpen: e, onClose: t, onReplace: n }) => {
    let [r, i] = (0, React.useState)(``),
      [a, o] = (0, React.useState)(``),
      [s, c] = (0, React.useState)(`chapter`),
      [l, u] = (0, React.useState)(!1);
    return e ? (
      <>
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <h2 className="text-lg font-semibold text-slate-200">RegEx Replace</h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => u(!0)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-md transition-colors"
                  title="Saved RegEx"
                >
                  <BookOpenIcon size={14} />
                  Saved
                </button>
                <button onClick={t} className="text-slate-400 hover:text-white transition-colors ml-2">
                  <XIcon size={20} />
                </button>
              </div>
            </div>
            <form
              onSubmit={(e) => {
                (e.preventDefault(), r && (n(r, a, s), t()));
              }}
              className="p-4 space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Find (RegEx)</label>
                <textarea
                  value={r}
                  onChange={(e) => i(e.target.value)}
                  rows={3}
                  spellCheck={!1}
                  className="w-full resize-y bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-hidden focus:border-blue-500 font-mono text-sm"
                  placeholder={`e.g. <p>(.*?)</p>`}
                  required={!0}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Replace</label>
                <textarea
                  value={a}
                  onChange={(e) => o(e.target.value)}
                  rows={3}
                  spellCheck={!1}
                  className="w-full resize-y bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-hidden focus:border-blue-500 font-mono text-sm"
                  placeholder={`e.g. <div>$1</div>`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1">Scope</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="scope"
                      value="chapter"
                      checked={s === `chapter`}
                      onChange={() => c(`chapter`)}
                      className="text-blue-500 bg-slate-800 border-slate-700"
                    />
                    <span className="text-sm text-slate-300">Current Chapter</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="scope"
                      value="all"
                      checked={s === `all`}
                      onChange={() => c(`all`)}
                      className="text-blue-500 bg-slate-800 border-slate-700"
                    />
                    <span className="text-sm text-slate-300">All Chapters</span>
                  </label>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={t}
                  className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!r}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Replace
                </button>
              </div>
            </form>
          </div>
        </div>
        <ProjectPickerModal
          isOpen={l}
          onClose={() => u(!1)}
          onSelect={(e, t) => {
            (i(e), o(t));
          }}
          mode="replace"
        />
      </>
    ) : null;
  },
  CommandPalette = ({ isOpen: e, commands: t, onClose: n, onRun: r }) => {
    let [i, a] = (0, React.useState)(``),
      [o, s] = (0, React.useState)(0);
    (0, React.useEffect)(() => {
      e && (a(``), s(0));
    }, [e]);
    let c = (0, React.useMemo)(() => {
      let e = i.trim().toLowerCase();
      return t.filter(
        (t) =>
          t.visible &&
          (!e ||
            t.definition.label.toLowerCase().includes(e) ||
            t.definition.keywords.some((t) => t.includes(e))),
      );
    }, [t, i]);
    if (((0, React.useEffect)(() => s((e) => Math.min(e, Math.max(c.length - 1, 0))), [c.length]), !e))
      return null;
    let l = (e) => {
      e?.enabled && (r(e.definition.id), n());
    };
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-2xl">
        <div className="flex items-center gap-2 border-b border-slate-800 p-3">
          <SearchIcon size={18} className="text-slate-500" />
          <input
            autoFocus={!0}
            value={i}
            onChange={(e) => {
              (a(e.target.value), s(0));
            }}
            onKeyDown={(e) => {
              e.key === `ArrowDown`
                ? (e.preventDefault(), s((e) => Math.min(e + 1, c.length - 1)))
                : e.key === `ArrowUp`
                  ? (e.preventDefault(), s((e) => Math.max(e - 1, 0)))
                  : e.key === `Enter`
                    ? (e.preventDefault(), l(c[o]))
                    : e.key === `Escape` && n();
            }}
            placeholder="Type a command…"
            className="min-w-0 flex-1 bg-transparent text-base text-white outline-none"
          />
          <button onClick={n} aria-label="Close command palette">
            <XIcon />
          </button>
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-2">
          {c.map((e, t) => (
            <button
              disabled={!e.enabled}
              onMouseEnter={() => s(t)}
              onClick={() => l(e)}
              className={`flex w-full items-center gap-3 rounded-sm p-3 text-left ${t === o ? `bg-blue-950/60` : `hover:bg-slate-800`} disabled:opacity-50`}
              key={e.definition.id}
            >
              <span className="min-w-0 flex-1">
                <strong className="block text-sm text-white">{e.definition.label}</strong>
                <span className="text-xs text-slate-500">{e.enabled ? e.definition.category : e.reason}</span>
              </span>
              {e.definition.shortcut && (
                <kbd className="rounded-sm bg-slate-800 px-2 py-1 text-[10px] text-slate-300">
                  {li(e.definition.shortcut)}
                </kbd>
              )}
            </button>
          ))}
        </div>
      </ModalShell>
    );
  },
  KeyboardShortcutsModal = ({ isOpen: e, onClose: t }) => {
    if (!e) return null;
    let n = Array.from(new Set(si.filter((e) => e.shortcut).map((e) => e.category)));
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-3xl">
        <header className="flex items-center justify-between border-b border-slate-800 p-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Keyboard Shortcuts</h2>
            <p className="text-xs text-slate-400">Mod means Command on macOS and Ctrl elsewhere.</p>
          </div>
          <button onClick={t} aria-label="Close shortcuts">
            <XIcon />
          </button>
        </header>
        <div className="grid max-h-[70vh] gap-5 overflow-y-auto p-5 md:grid-cols-2">
          {n.map((e) => (
            <section key={e}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{e}</h3>
              <div className="space-y-1">
                {si
                  .filter((t) => t.category === e && t.shortcut)
                  .map((e) => (
                    <div
                      className="flex items-center justify-between rounded-sm bg-slate-950 px-3 py-2 text-sm"
                      key={e.id}
                    >
                      <span className="text-slate-300">{e.label}</span>
                      <kbd className="rounded-sm bg-slate-800 px-2 py-1 text-xs text-white">
                        {li(e.shortcut)}
                      </kbd>
                    </div>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </ModalShell>
    );
  },
  ImportTextModal = ({ isOpen: e, fileName: t, onCancel: n, onConfirm: r }) => {
    let [i, a] = (0, React.useState)(``),
      [o, s] = (0, React.useState)(!1);
    return (
      (0, React.useEffect)(() => {
        e && (a(``), s(!1));
      }, [e, t]),
      e ? (
        <ModalShell isOpen={e} maxWidth="sm:max-w-lg">
          <header className="flex items-center justify-between border-b border-slate-800 p-4">
            <div>
              <h2 className="font-semibold text-white">Describe image</h2>
              <p className="text-xs text-slate-400">{t}</p>
            </div>
            <button onClick={n} aria-label="Cancel image description">
              <XIcon />
            </button>
          </header>
          <div className="space-y-4 p-5">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={o} onChange={(e) => s(e.target.checked)} />
              Decorative image (empty alt text)
            </label>
            <label className="block text-sm text-slate-300">
              Alternative text
              <textarea
                aria-label="Image alternative text"
                disabled={o}
                value={i}
                onChange={(e) => a(e.target.value)}
                rows={4}
                className="mt-1 w-full rounded-sm border border-slate-700 bg-slate-950 p-2 text-white disabled:opacity-40"
              />
            </label>
            <p className="text-xs text-slate-500">
              Describe the purpose or information this occurrence contributes. Do not repeat nearby text.
            </p>
          </div>
          <footer className="flex justify-end gap-2 border-t border-slate-800 p-4">
            <button onClick={n} className="px-4 py-2 text-sm">
              Cancel
            </button>
            <button
              disabled={!o && !i.trim()}
              onClick={() =>
                r({
                  altText: i.trim(),
                  decorative: o,
                })
              }
              className="rounded-sm bg-blue-600 px-4 py-2 text-sm font-semibold text-white disabled:opacity-40"
            >
              Insert image
            </button>
          </footer>
        </ModalShell>
      ) : null
    );
  },
  ma = ({
    enabled: e,
    onEnabledChange: t,
    formats: n,
    onFormatsChange: r,
    previews: i,
    matchCount: a,
    error: o,
    source: s,
  }) => {
    let c = (0, React.useId)(),
      l = `w-full resize-y rounded-sm border border-slate-600 bg-slate-900 px-3 py-2 font-mono text-sm text-slate-200 focus:outline-hidden focus:border-indigo-500`;
    return (
      <section className="space-y-3 border-t border-slate-700 pt-3">
        <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={e}
            onChange={(e) => t(e.target.checked)}
            className="rounded-sm border-slate-600 bg-slate-900 text-indigo-500"
          />
          Advanced formatting
        </label>
        {e && (
          <>
            <div>
              <label htmlFor={`${c}-heading`} className="mb-1 block text-sm font-medium text-slate-300">
                Heading format (HTML)
              </label>
              <textarea
                id={`${c}-heading`}
                value={n.headingFormat}
                rows={3}
                spellCheck={!1}
                onChange={(e) =>
                  r({
                    ...n,
                    headingFormat: e.target.value,
                  })
                }
                className={l}
              />
              <p className="mt-1 text-xs text-slate-400">
                Replaces only the matched text
                {s === `ocr`
                  ? ` during Send to Book. OCR text stays unchanged; captured text is HTML-escaped.`
                  : ` at the start of each new chapter. Captured HTML is preserved.`}
              </p>
            </div>
            <div>
              <label htmlFor={`${c}-title`} className="mb-1 block text-sm font-medium text-slate-300">
                Chapter title format (text)
              </label>
              <textarea
                id={`${c}-title`}
                value={n.titleFormat}
                rows={2}
                spellCheck={!1}
                onChange={(e) =>
                  r({
                    ...n,
                    titleFormat: e.target.value,
                  })
                }
                className={l}
              />
              <p className="mt-1 text-xs text-slate-400">Used in the chapter list and table of contents.</p>
            </div>
            <p className="text-xs leading-relaxed text-slate-400">
              <code>$1</code>
              {`, `}
              <code>$2</code>
              {` … `}
              <code>$99</code>
              {` = captures · `}
              <code>{`$<name>`}</code>
              {` = named capture · `}
              <code>{`$&`}</code>
              {` = whole match · `}
              <code>$$</code>
              {` = literal $. Unmatched optional groups become empty text.`}
            </p>
          </>
        )}
        <p role={o ? `alert` : `status`} className={`text-xs ${o ? `text-red-400` : `text-slate-400`}`}>
          {o ??
            `${a} ${s === `ocr` ? `paragraph(s)` : `match(es)`}${s === `ocr` ? ` — existing chapter breaks will be replaced.` : ` in the selected scope.`}`}
        </p>
        {e && i.length > 0 && !o && (
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
              {`Preview · first `}
              {Math.min(i.length, 3)}
            </h3>
            {i.slice(0, 3).map((e, t) => (
              <div className="overflow-hidden rounded-sm border border-slate-700 bg-slate-950" key={t}>
                <div className="space-y-2 border-b border-slate-700 px-3 py-2">
                  <p className="text-xs font-medium text-slate-400">Matched text</p>
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs text-slate-300">
                    {e.match[0]}
                  </pre>
                  {e.match.length > 1 && (
                    <dl className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 text-xs">
                      {Array.from(e.match)
                        .slice(1)
                        .map((e, t) => (
                          <React.Fragment key={t}>
                            <dt className="font-mono text-indigo-400">${t + 1}</dt>
                            <dd className="min-w-0 whitespace-pre-wrap break-words text-slate-300">
                              {e === void 0 ? `(unmatched)` : e || `(empty)`}
                            </dd>
                          </React.Fragment>
                        ))}
                      {Object.entries(e.match.groups ?? {}).map(([e, t]) => (
                        <React.Fragment key={e}>
                          <dt className="font-mono text-indigo-400">{`$<${e}>`}</dt>
                          <dd className="min-w-0 whitespace-pre-wrap break-words text-slate-300">
                            {t === void 0 ? `(unmatched)` : t || `(empty)`}
                          </dd>
                        </React.Fragment>
                      ))}
                    </dl>
                  )}
                </div>
                <div className="space-y-2 px-3 py-2">
                  <p className="text-xs font-medium text-slate-400">Chapter title</p>
                  <p className="break-words text-sm text-slate-100">{e.title}</p>
                  <p className="text-xs font-medium text-slate-400">Heading HTML</p>
                  <pre className="whitespace-pre-wrap break-words font-mono text-xs text-slate-300">
                    {e.headingHtml || `(matched text removed)`}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    );
  },
  ha = {
    bold: `**`,
    italic: `*`,
    underline: `__`,
  },
  ga = [
    {
      token: `**`,
      kind: `bold`,
    },
    {
      token: `__`,
      kind: `underline`,
    },
    {
      token: `*`,
      kind: `italic`,
    },
  ],
  _a = (e) => e === void 0 || /\s/.test(e),
  va = (e, t, n) => {
    for (let r = n; r <= e.length - t.length; r++) {
      if (!e.startsWith(t, r) || _a(e[r - 1]) || r === n || [...e.slice(n, r)].every((e) => e === t[0]))
        continue;
      let i = r;
      for (; e.startsWith(t, i + 1);) i++;
      return i;
    }
    return -1;
  },
  ya = (e, t) => {
    let n = [],
      r = ``,
      i = 0;
    for (; i < e.length;) {
      let a = !1;
      if (e[i] === `*` || e[i] === `_`)
        for (let { token: o, kind: s } of ga) {
          if (s === t || !e.startsWith(o, i) || _a(e[i + o.length])) continue;
          let c = va(e, o, i + o.length);
          if (c !== -1) {
            ((r &&=
              (n.push({
                type: `text`,
                text: r,
              }),
                ``)),
              n.push({
                type: `mark`,
                kind: s,
                children: ya(e.slice(i + o.length, c), s),
              }),
              (i = c + o.length),
              (a = !0));
            break;
          }
        }
      a || ((r += e[i]), i++);
    }
    return (
      r &&
      n.push({
        type: `text`,
        text: r,
      }),
      n
    );
  },
  ba = (e) => ya(e, null),
  xa = {
    bold: [`<strong>`, `</strong>`],
    italic: [`<em>`, `</em>`],
    underline: [`<span style="text-decoration: underline;">`, `</span>`],
  },
  Sa = (e) =>
    e.map((e) => (e.type === `text` ? K(e.text) : xa[e.kind][0] + Sa(e.children) + xa[e.kind][1])).join(``),
  Ca = (e) => Sa(ba(e)),
  wa = (e) => e.map((e) => (e.type === `text` ? e.text : wa(e.children))).join(``),
  Ta = (e) => wa(ba(e)),
  Ea = (e, t, n, r) => {
    let i = ha[r],
      a = i.length,
      o = Math.max(0, Math.min(t, e.length)),
      s = Math.max(o, Math.min(n, e.length));
    if (o === s)
      return {
        text: e.slice(0, o) + i + i + e.slice(o),
        selStart: o + a,
        selEnd: o + a,
      };
    let c = o,
      l = s;
    for (; c < l && /\s/.test(e[c]);) c++;
    for (; l > c && /\s/.test(e[l - 1]);) l--;
    if (c === l)
      return {
        text: e,
        selStart: o,
        selEnd: s,
      };
    let u = e.slice(c, l),
      d = (t, n) => {
        let r = 0;
        for (let i = t; i >= 0 && i < e.length && e[i] === `*`; i += n) r++;
        return r;
      },
      f = r === `italic` && (d(c, 1) + d(c - 1, -1) === 2 || d(l - 1, -1) + d(l, 1) === 2);
    if (u.length >= 2 * a && u.startsWith(i) && u.endsWith(i) && !f)
      return {
        text: e.slice(0, c) + u.slice(a, -a) + e.slice(l),
        selStart: c,
        selEnd: l - 2 * a,
      };
    let p = r === `italic` && (d(c - 1, -1) === 2 || d(l, 1) === 2);
    return e.slice(Math.max(0, c - a), c) === i && e.slice(l, l + a) === i && !p
      ? {
        text: e.slice(0, c - a) + u + e.slice(l + a),
        selStart: c - a,
        selEnd: l - a,
      }
      : {
        text: e.slice(0, c) + i + u + i + e.slice(l),
        selStart: c + a,
        selEnd: l + a,
      };
  },
  Da = (e, t, n = {}) => {
    let r = (e) => (n.mapCapture ? n.mapCapture(e ?? ``) : (e ?? ``));
    return e.replace(/\$(\$|&|\d{1,2}|<[^>]*>)/g, (e, i) => {
      if (i === `$`) return `$`;
      if (i === `&`) return r(t[0]);
      if (i.startsWith(`<`)) {
        let e = i.slice(1, -1);
        if (t.groups && Object.prototype.hasOwnProperty.call(t.groups, e)) return r(t.groups[e]);
      } else {
        let e = Number(i);
        if (e >= 1 && e < t.length) return r(t[e]);
        if (i.length === 2) {
          let e = Number(i[0]);
          if (e >= 1 && e < t.length) return r(t[e]) + i[1];
        }
      }
      if (n.strict) throw Error(`Capture ${e} does not exist in this regular expression.`);
      return e;
    });
  },
  Oa = (e, t, n) => {
    if (!e[0].length) throw Error(`The regular expression must match text, not an empty position.`);
    let r = Da(t.titleFormat, e, {
      strict: !0,
      ...(n === `ocr`
        ? {
          mapCapture: Ta,
        }
        : {}),
    }),
      i = (n === `html` ? Et(r) : r).replace(/\s+/g, ` `).trim();
    if (!i) throw Error(`Chapter title format produces an empty title.`);
    return {
      match: e,
      title: i,
      headingHtml: Da(t.headingFormat, e, {
        strict: !0,
        ...(n === `ocr`
          ? {
            mapCapture: (e) => K(Ta(e)),
          }
          : {}),
      }),
    };
  },
  SplitChapterModal = ({ isOpen: e, onClose: t, onSplit: n, chapters: r, activeChapterId: i }) => {
    let [a, o] = (0, React.useState)(`<p>(ตอนที่ .*?)</p>`),
      [s, c] = (0, React.useState)(`current`),
      [l, u] = (0, React.useState)(!0),
      [d, f] = (0, React.useState)(!1),
      [p, m] = (0, React.useState)(!1),
      [h, g] = (0, React.useState)({
        headingFormat: `<h1>$1</h1>`,
        titleFormat: `$1`,
      }),
      _ = (0, React.useMemo)(() => {
        let t = [],
          n = 0;
        if (!e)
          return {
            previews: t,
            matchCount: n,
          };
        try {
          if (!a.trim()) throw Error(`Enter a regular expression to split chapters.`);
          let e = new RegExp(a, `g`);
          for (let a of r)
            if (s !== `current` || a.id === i)
              for (let r of a.content.matchAll(e)) {
                if (p && r[0].length === 0)
                  throw Error(
                    `Advanced splitting requires non-empty matches. Change the regular expression so every match contains text.`,
                  );
                if ((n++, p)) {
                  let e = Oa(r, h, `html`);
                  t.length < 3 && t.push(e);
                }
              }
          return {
            previews: t,
            matchCount: n,
          };
        } catch (e) {
          return {
            previews: t,
            matchCount: n,
            error: e instanceof Error ? e.message : `The regular expression or split formats are invalid.`,
          };
        }
      }, [e, a, s, r, i, p, h]),
      v = _.matchCount > 0 && !_.error;
    return e ? (
      <>
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="chapter-split-title"
            className="bg-slate-800 rounded-lg w-full max-w-2xl max-h-[90dvh] flex flex-col p-6 shadow-xl border border-slate-700"
          >
            <div className="flex justify-between items-center mb-4 shrink-0">
              <h2 id="chapter-split-title" className="text-xl font-semibold text-slate-100">
                Split Chapter
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => f(!0)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-indigo-400 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-md transition-colors"
                  title="Saved RegEx"
                >
                  <BookOpenIcon size={14} />
                  Saved
                </button>
                <button
                  onClick={t}
                  aria-label="Close split chapter dialog"
                  className="text-slate-400 hover:text-white transition-colors ml-2"
                >
                  <XIcon size={24} />
                </button>
              </div>
            </div>
            <div className="space-y-4 overflow-y-auto min-h-0">
              <div>
                <label
                  htmlFor="chapter-split-regex"
                  className="block text-sm font-medium text-slate-300 mb-1"
                >
                  Regular Expression
                </label>
                <textarea
                  id="chapter-split-regex"
                  value={a}
                  onChange={(e) => o(e.target.value)}
                  rows={4}
                  spellCheck={!1}
                  className="w-full resize-y bg-slate-900 border border-slate-600 rounded-sm px-3 py-2 text-slate-200 focus:outline-hidden focus:border-indigo-500 font-mono text-sm"
                  placeholder={`e.g. <p>(Chapter \\d+)</p>`}
                />
                <p className="text-xs text-slate-400 mt-2">
                  {p
                    ? `Each match starts a chapter. Heading HTML replaces only the matched text; the chapter title is formatted separately.`
                    : `The chapter will be split at every match of this RegEx. The matched text will become the start of the new chapter. If you use a capture group (parentheses), it will be used as the chapter title.`}
                </p>
              </div>
              <fieldset className="space-y-2 pt-2 border-t border-slate-700">
                <legend className="text-sm font-medium text-slate-300">Scope</legend>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                    <input
                      type="radio"
                      name="chapter-split-scope"
                      checked={s === `current`}
                      onChange={() => c(`current`)}
                      className="text-indigo-500 bg-slate-900 border-slate-600 focus:ring-indigo-500"
                    />
                    Current Chapter
                  </label>
                  <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                    <input
                      type="radio"
                      name="chapter-split-scope"
                      checked={s === `all`}
                      onChange={() => c(`all`)}
                      className="text-indigo-500 bg-slate-900 border-slate-600 focus:ring-indigo-500"
                    />
                    All Chapters
                  </label>
                </div>
              </fieldset>
              {(0, recoveredJsx.jsx)(ma, {
                enabled: p,
                onEnabledChange: m,
                formats: h,
                onFormatsChange: g,
                previews: _.previews,
                matchCount: _.matchCount,
                error: _.error,
                source: `html`,
              })}
              {!p && (
                <div className="pt-2">
                  <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={l}
                      onChange={(e) => u(e.target.checked)}
                      className="rounded-sm text-indigo-500 bg-slate-900 border-slate-600 focus:ring-indigo-500"
                    />
                    {`Convert matched tag to <h1>`}
                  </label>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3 mt-6 shrink-0">
              <button onClick={t} className="px-4 py-2 text-slate-300 hover:text-white transition-colors">
                Cancel
              </button>
              <button
                onClick={() => {
                  v && (n(a, s, l, p ? h : void 0), t());
                }}
                disabled={!v}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Split
              </button>
            </div>
          </div>
        </div>
        <ProjectPickerModal
          isOpen={d}
          onClose={() => f(!1)}
          onSelect={(e) => {
            o(e);
          }}
          mode="split"
        />
      </>
    ) : null;
  },
  SaveStyleTemplateModal = ({ isOpen: e, onClose: t, onSave: n, currentCss: r, currentFonts: i }) => {
    let [a, o] = (0, React.useState)(``);
    return e ? (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-70 flex items-center justify-center p-4">
        <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-slate-800">
            <h2 className="text-lg font-semibold text-slate-200">Save Custom Template</h2>
            <button onClick={t} className="text-slate-400 hover:text-white transition-colors">
              <XIcon size={20} />
            </button>
          </div>
          <form
            onSubmit={(e) => {
              (e.preventDefault(), a.trim() && (n(a.trim(), r, i), o(``), t()));
            }}
            className="p-4 space-y-4"
          >
            <div className="bg-slate-800/50 p-3 rounded-lg border border-slate-800 mb-2">
              <p className="text-xs text-slate-400 leading-relaxed">
                {`This will save your current `}
                <span className="text-indigo-400">Global CSS</span>
                {` and `}
                <span className="text-indigo-400">
                  {i.length}
                  {` font(s)`}
                </span>
                {` as a reusable template.`}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Template Name</label>
              <input
                autoFocus={!0}
                type="text"
                value={a}
                onChange={(e) => o(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-200 focus:outline-hidden focus:border-indigo-500 font-sans text-sm"
                placeholder="e.g. My Awesome Fantasy Style"
                required={!0}
              />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                type="button"
                onClick={t}
                className="px-4 py-2 text-sm text-slate-300 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!a.trim()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-900/20"
              >
                <SaveIcon size={16} />
                Save Template
              </button>
            </div>
          </form>
        </div>
      </div>
    ) : null;
  },
  ja = (e) => {
    let t = e.split(`.`).pop()?.toLowerCase() || `png`;
    return t === `jpg` || t === `jpeg`
      ? `image/jpeg`
      : t === `svg`
        ? `image/svg+xml`
        : t === `gif`
          ? `image/gif`
          : `image/png`;
  },
  Ma = (e, t) => {
    if (!t.has(e)) return e;
    let n = e.lastIndexOf(`.`),
      r = n === -1 ? e : e.slice(0, n),
      i = n === -1 ? `` : e.slice(n),
      a = 2;
    for (; t.has(`${r}_${a}${i}`);) a++;
    return `${r}_${a}${i}`;
  },
  Na = (e) =>
    new Promise((t, n) => {
      let r = new FileReader();
      ((r.onloadend = () => t(r.result.split(`,`)[1])), (r.onerror = () => n(r.error)), r.readAsDataURL(e));
    }),
  Pa = (e, t, n) => (t === n ? e : e.split(`../Images/${t}`).join(`../Images/${n}`));
async function Fa(e, t) {
  let n = e.filter((e) => e.url),
    r = [],
    i = n.length,
    a = 0;
  for (let e of n) {
    (a++, t?.((a / i) * 100, `Loading ${e.name}...`));
    try {
      let t = await fetch(e.url);
      if (!t.ok) continue;
      let n = t.headers.get(`content-type`);
      if (n && (n.includes(`text/html`) || n.includes(`text/plain`))) continue;
      let i = await t.blob(),
        a = i.type;
      if (!a || a === `application/octet-stream`) {
        let t = e.fileName.split(`.`).pop()?.toLowerCase();
        t === `ttf` ? (a = `font/ttf`) : t === `otf` && (a = `font/otf`);
      }
      let o = new FileReader(),
        s = await new Promise((e, t) => {
          ((o.onloadend = () => e(o.result.split(`,`)[1])),
            (o.onerror = () => t(o.error)),
            o.readAsDataURL(i));
        });
      r.push({
        id: crypto.randomUUID(),
        name: e.name,
        fileName: e.fileName,
        data: s,
        type: a || `font/ttf`,
        weight: e.weight,
        style: e.style,
      });
    } catch (t) {
      console.error(`Failed to fetch font ${e.name}:`, t);
    }
  }
  return r;
}
var Ia = () => ({
  id: crypto.randomUUID(),
  name: `New Template`,
  css: ``,
  fonts: [],
  chapterHtml: Dt,
  footnoteReference: Nt,
  footnoteBlock: At,
  footnoteItem: Mt,
  images: [],
  createdAt: Date.now(),
}),
  StyleTemplateModal = ({
    isOpen: e,
    onClose: t,
    userTemplates: n,
    bookImages: r,
    bookFonts: i,
    activeTemplateId: a,
    defaultTemplateId: s,
    onSaveTemplate: c,
    onDeleteTemplate: l,
    onApplyTemplate: u,
    onSetDefault: d,
    onExportTemplate: f,
    onImportTemplate: p,
  }) => {
    let [m, g] = (0, React.useState)(null),
      [_, v] = (0, React.useState)(null),
      [y, b] = (0, React.useState)(!1),
      [x, S] = (0, React.useState)(!1),
      [libraryFonts, setLibraryFonts] = (0, React.useState)([]),
      C = (0, React.useRef)(null),
      w = (0, React.useRef)(null),
      fontUploadRef = (0, React.useRef)(null);
    (0, React.useEffect)(() => {
      if (!e) return;
      const reload = () => { void G.getLibraryFonts().then(setLibraryFonts).catch(() => {}); };
      reload();
      window.addEventListener('ebook-drive-fonts-updated', reload);
      let channel = null;
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel('ebook-craft-fonts');
        channel.onmessage = reload;
      }
      return () => {
        window.removeEventListener('ebook-drive-fonts-updated', reload);
        channel?.close();
      };
    }, [e]);
    if (
      ((0, React.useEffect)(() => {
        if (!m) v(null);
        else if (m.kind === `user`) {
          let e = n.find((e) => e.id === m.id);
          v(
            e
              ? {
                ...e,
                fonts: [...e.fonts],
                images: [...(e.images ?? [])],
              }
              : null,
          );
        } else m.kind === `new` || v(null);
      }, [m, n]),
        !e)
    )
      return null;
    let T = (e) =>
      v(
        (t) =>
          t && {
            ...t,
            ...e,
          },
      ),
      E = (e) => {
        let t = `<img src="../Images/${e}" alt="${e}" style="width:100%" />`,
          n = C.current,
          r = _?.chapterHtml ?? ``;
        if (n) {
          let e = n.selectionStart ?? r.length,
            i = n.selectionEnd ?? r.length;
          T({
            chapterHtml: r.slice(0, e) + t + r.slice(i),
          });
        } else
          T({
            chapterHtml: r ? `${r}\n${t}` : t,
          });
      },
      D = (e) => {
        if (!_) return;
        let t = new Set((_.images ?? []).map((e) => e.fileName)),
          n = Ma(e.fileName, t);
        (T({
          images: [
            ...(_.images ?? []),
            {
              ...e,
              id: crypto.randomUUID(),
              fileName: n,
              isCover: !1,
            },
          ],
        }),
          b(!1));
      },
      O = async (e) => {
        if (!e || !_) return;
        let t = new Set((_.images ?? []).map((e) => e.fileName)),
          n = [];
        for (let r of Array.from(e))
          try {
            let e = await Na(r),
              i = Ma(r.name, t);
            (t.add(i),
              n.push({
                id: crypto.randomUUID(),
                fileName: i,
                data: e,
                type: ja(r.name),
                isCover: !1,
              }));
          } catch (e) {
            console.error(`Failed to read template image`, e);
          }
        (n.length &&
          T({
            images: [...(_.images ?? []), ...n],
          }),
          w.current && (w.current.value = ``));
      },
      k = (e) =>
        T({
          images: (_?.images ?? []).filter((t) => t.id !== e),
        }),
      A = () => {
        if (!_) return;
        let e = new Set(_.fonts.map((e) => e.fileName)),
          t = i
            .filter((t) => !e.has(t.fileName))
            .map((e) => ({
              ...e,
              id: crypto.randomUUID(),
            }));
        t.length &&
          T({
            fonts: [..._.fonts, ...t],
          });
      },
      j = (e) =>
        T({
          fonts: (_?.fonts ?? []).filter((t) => t.id !== e),
        }),
      M = () => {
        _ &&
          _.name.trim() &&
          (c({
            ..._,
            name: _.name.trim(),
          }),
            g({
              kind: `user`,
              id: _.id,
            }));
      },
      N = () => {
        (v(Ia()),
          g({
            kind: `new`,
          }));
      },
      P = async (e) => {
        let t = or[e],
          n = crypto.randomUUID();
        (v({
          id: n,
          name: `${t.name} copy`,
          css: t.css,
          fonts: [],
          chapterHtml: Dt,
          footnoteReference: Nt,
          footnoteBlock: At,
          footnoteItem: Mt,
          images: [],
          createdAt: Date.now(),
        }),
          g({
            kind: `new`,
          }));
        let r = t.requiredFonts ?? [];
        if (r.length) {
          S(!0);
          try {
            let e = await Fa(r);
            v((t) =>
              t && t.id === n
                ? {
                  ...t,
                  fonts: e,
                }
                : t,
            );
          } finally {
            S(!1);
          }
        }
      },
      F = (e) => {
        (v({
          ...e,
          id: crypto.randomUUID(),
          name: `${e.name} copy`,
          fonts: [...e.fonts],
          images: [...(e.images ?? [])],
          createdAt: Date.now(),
        }),
          g({
            kind: `new`,
          }));
      },
      I = (e) =>
        `w-full text-left px-3 py-2 rounded-sm text-sm flex items-center justify-between gap-2 transition-colors ${e ? `bg-indigo-600 text-white` : `text-slate-300 hover:bg-slate-800`}`;
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-5xl" zIndex="z-70">
        <header className="flex items-center justify-between p-4 border-b border-slate-800 shrink-0">
          <h2 className="text-lg font-semibold text-slate-200">Template Configuration</h2>
          <button onClick={t} className="text-slate-400 hover:text-white transition-colors">
            <XIcon size={20} />
          </button>
        </header>
        <div className="flex-1 min-h-0 flex flex-col sm:flex-row overflow-hidden">
          <aside className="sm:w-64 shrink-0 border-b sm:border-b-0 sm:border-r border-slate-800 flex flex-col min-h-0">
            <div className="flex items-center gap-2 p-2 border-b border-slate-800">
              <button
                onClick={N}
                className="flex-1 flex items-center justify-center gap-1 px-2 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-sm text-xs font-medium"
              >
                <PlusIcon size={14} />
                {` New`}
              </button>
              <button
                onClick={p}
                title="Import a template file"
                className="p-1.5 text-slate-400 hover:text-blue-400 border border-slate-700 rounded-sm"
              >
                <UploadIcon size={14} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto min-h-0 p-2 space-y-1">
              <div className="px-1 py-1 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                Base Styles
              </div>
              {Object.entries(or).map(([e, t]) => (
                <button
                  onClick={() =>
                    g({
                      kind: `builtin`,
                      key: e,
                    })
                  }
                  className={I(m?.kind === `builtin` && m.key === e)}
                  key={e}
                >
                  <span className="truncate">{t.name}</span>
                  {s === e && <StarIcon size={12} className="text-amber-400 shrink-0" fill="currentColor" />}
                </button>
              ))}
              <div className="px-1 py-1 mt-2 text-[10px] font-bold text-indigo-400 uppercase tracking-wider">
                Custom Templates
              </div>
              {n.length === 0 && <div className="px-2 py-1 text-xs text-slate-500">None yet.</div>}
              {n.map((e) => (
                <button
                  onClick={() =>
                    g({
                      kind: `user`,
                      id: e.id,
                    })
                  }
                  className={I(m?.kind === `user` && m.id === e.id)}
                  key={e.id}
                >
                  <span className="truncate">{e.name}</span>
                  <span className="flex items-center gap-1 shrink-0">
                    {a === e.id && <CheckIcon size={12} className="text-emerald-400" />}
                    {s === e.id && <StarIcon size={12} className="text-amber-400" fill="currentColor" />}
                  </span>
                </button>
              ))}
            </div>
          </aside>
          <section className="flex-1 min-h-0 overflow-y-auto p-4 space-y-4">
            {!m && (
              <p className="text-sm text-slate-500">Select a template on the left, or create a New one.</p>
            )}
            {m?.kind === `builtin` && (
              <div className="space-y-3">
                <h3 className="text-slate-200 font-medium">{or[m.key].name}</h3>
                <p className="text-xs text-slate-400">
                  Built-in styles are read-only. Duplicate to customize the New Chapter body and resources.
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => u(m.key)}
                    className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-sm text-xs"
                  >
                    Apply to book
                  </button>
                  <button
                    onClick={() => d(m.key)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1"
                  >
                    <StarIcon size={12} />
                    {` Set as default`}
                  </button>
                  <button
                    onClick={() => P(m.key)}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1"
                  >
                    <CopyIcon size={12} />
                    {` Duplicate`}
                  </button>
                </div>
              </div>
            )}
            {_ && (m?.kind === `user` || m?.kind === `new`) && (
              <>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={_.name}
                    onChange={(e) =>
                      T({
                        name: e.target.value,
                      })
                    }
                    placeholder="Template name"
                    className="flex-1 min-w-[140px] bg-slate-800 border border-slate-700 rounded-sm px-3 py-2 text-slate-200 text-sm focus:outline-hidden focus:border-indigo-500"
                  />
                  <button
                    onClick={M}
                    disabled={!_.name.trim()}
                    className="px-3 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-sm text-xs font-medium disabled:opacity-50"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => u(_.id)}
                    disabled={m.kind === `new`}
                    title={m.kind === `new` ? `Save the template first` : void 0}
                    className="px-3 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Apply
                  </button>
                  <button
                    onClick={() => d(_.id)}
                    disabled={m.kind === `new`}
                    title={m.kind === `new` ? `Save the template first` : `Set as default for new books`}
                    className="px-2 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <StarIcon size={14} />
                  </button>
                  {m.kind === `user` && (
                    <>
                      <button
                        onClick={() => F(_)}
                        title="Duplicate"
                        className="px-2 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs"
                      >
                        <CopyIcon size={14} />
                      </button>
                      <button
                        onClick={() => f(_)}
                        title="Export to file"
                        className="px-2 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs"
                      >
                        <DownloadIcon size={14} />
                      </button>
                      <button
                        onClick={() => l(_.id, _.name)}
                        title="Delete"
                        className="px-2 py-2 bg-slate-800 hover:bg-red-900/40 text-red-400 rounded-sm text-xs"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </>
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Global Styles (CSS)
                  </label>
                  <textarea
                    value={_.css}
                    onChange={(e) =>
                      T({
                        css: e.target.value,
                      })
                    }
                    spellCheck={!1}
                    className="w-full h-40 bg-slate-950 border border-slate-700 rounded-sm px-3 py-2 text-slate-200 text-xs font-mono focus:outline-hidden focus:border-indigo-500 resize-y"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    New Chapter body
                  </label>
                  <p className="text-[11px] text-slate-500 mb-1">
                    {`Placeholders: `}
                    <code className="text-indigo-400">{`{{n}}`}</code>
                    {` (chapter number), `}
                    <code className="text-indigo-400">{`{{title}}`}</code>
                    {` (chapter title), `}
                    <code className="text-indigo-400">{`{{content}}`}</code>
                    {` (imported text — put it where imported chapters' paragraphs should go).`}
                  </p>
                  <textarea
                    ref={C}
                    value={_.chapterHtml ?? ``}
                    onChange={(e) =>
                      T({
                        chapterHtml: e.target.value,
                      })
                    }
                    spellCheck={!1}
                    className="w-full h-40 bg-slate-950 border border-slate-700 rounded-sm px-3 py-2 text-slate-200 text-xs font-mono focus:outline-hidden focus:border-indigo-500 resize-y"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Footnote reference (in-text marker)
                  </label>
                  <p className="text-[11px] text-slate-500 mb-1">
                    {`Placeholder: `}
                    <code className="text-indigo-400">{`{{index}}`}</code>
                    {` (footnote number). Leave blank to use the default.`}
                  </p>
                  <textarea
                    value={_.footnoteReference ?? ``}
                    onChange={(e) =>
                      T({
                        footnoteReference: e.target.value,
                      })
                    }
                    spellCheck={!1}
                    className="w-full h-20 bg-slate-950 border border-slate-700 rounded-sm px-3 py-2 text-slate-200 text-xs font-mono focus:outline-hidden focus:border-indigo-500 resize-y"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Footnote block
                  </label>
                  <p className="text-[11px] text-slate-500 mb-1">
                    {`Placeholder: `}
                    <code className="text-indigo-400">{`{{items}}`}</code>
                    {` (where the footnote rows go; required only if you customize this field). Leave blank to use the default.`}
                  </p>
                  <textarea
                    value={_.footnoteBlock ?? ``}
                    onChange={(e) =>
                      T({
                        footnoteBlock: e.target.value,
                      })
                    }
                    spellCheck={!1}
                    className="w-full h-24 bg-slate-950 border border-slate-700 rounded-sm px-3 py-2 text-slate-200 text-xs font-mono focus:outline-hidden focus:border-indigo-500 resize-y"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                    Footnote item (repeated)
                  </label>
                  <p className="text-[11px] text-slate-500 mb-1">
                    {`Placeholders: `}
                    <code className="text-indigo-400">{`{{index}}`}</code>
                    {` (number), `}
                    <code className="text-indigo-400">{`{{text}}`}</code>
                    {` (note text). Leave blank to use the default.`}
                  </p>
                  <textarea
                    value={_.footnoteItem ?? ``}
                    onChange={(e) =>
                      T({
                        footnoteItem: e.target.value,
                      })
                    }
                    spellCheck={!1}
                    className="w-full h-28 bg-slate-950 border border-slate-700 rounded-sm px-3 py-2 text-slate-200 text-xs font-mono focus:outline-hidden focus:border-indigo-500 resize-y"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Template Resources
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => w.current?.click()}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1"
                      >
                        <UploadIcon size={12} />
                        {` Upload`}
                      </button>
                      <button
                        onClick={() => b((e) => !e)}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1"
                      >
                        <ImageIcon size={12} />
                        {` From book`}
                      </button>
                    </div>
                  </div>
                  <input
                    ref={w}
                    type="file"
                    accept="image/*"
                    multiple={!0}
                    className="hidden"
                    onChange={(e) => O(e.target.files)}
                  />
                  {y && (
                    <div className="mb-2 p-2 border border-slate-700 rounded-sm bg-slate-950 grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-32 overflow-y-auto">
                      {r.length === 0 && (
                        <span className="col-span-full text-xs text-slate-500">No images in this book.</span>
                      )}
                      {r.map((e) => (
                        <button
                          onClick={() => D(e)}
                          title={e.fileName}
                          className="aspect-square border border-slate-700 rounded-sm overflow-hidden hover:ring-2 hover:ring-indigo-500"
                          key={e.id}
                        >
                          <img
                            src={`data:${e.type};base64,${e.data}`}
                            alt={e.fileName}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                  {(_.images ?? []).length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No resources. Uploaded/added images can be inserted into the body via the + button; only
                      images the body references are added to a book on Add Chapter.
                    </p>
                  ) : (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {(_.images ?? []).map((e) => (
                        <div
                          className="border border-slate-700 rounded-sm p-2 bg-slate-950 flex flex-col gap-1"
                          key={e.id}
                        >
                          <div className="aspect-square overflow-hidden rounded-sm bg-slate-900 flex items-center justify-center">
                            <img
                              src={`data:${e.type};base64,${e.data}`}
                              alt={e.fileName}
                              className="max-w-full max-h-full object-contain"
                            />
                          </div>
                          <span className="text-[10px] text-slate-400 truncate" title={e.fileName}>
                            {e.fileName}
                          </span>
                          <div className="flex items-center justify-between">
                            <button
                              onClick={() => E(e.fileName)}
                              title="Insert into body"
                              className="p-1 text-slate-400 hover:text-indigo-400"
                            >
                              <PlusIcon size={12} />
                            </button>
                            <button
                              onClick={() => k(e.id)}
                              title="Remove"
                              className="p-1 text-slate-400 hover:text-red-400"
                            >
                              <TrashIcon size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1 gap-2 flex-wrap">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Fonts
                    </label>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => fontUploadRef.current?.click()}
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1"
                        title="Upload font file to this template and synced Font Library"
                      >
                        <UploadIcon size={12} />
                        {` Upload`}
                      </button>
                      <input
                        ref={fontUploadRef}
                        type="file"
                        accept=".ttf,.otf,.woff,.woff2"
                        multiple={!0}
                        className="hidden"
                        onChange={async (event) => {
                          const files = Array.from(event.target.files || []);
                          if (fontUploadRef.current) fontUploadRef.current.value = ``;
                          if (!files.length || !_) return;
                          const added = [];
                          const existing = new Set(_.fonts.map((item) => item.fileName.trim().toLowerCase()));
                          for (const file of files) {
                            const dataUrl = await new Promise((resolve, reject) => {
                              const reader = new FileReader();
                              reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
                              reader.onerror = () => reject(reader.error);
                              reader.readAsDataURL(file);
                            });
                            const record = {
                              id: crypto.randomUUID(),
                              name: file.name.replace(/\.[^/.]+$/, ``).replace(/\s+/g, ``),
                              fileName: file.name,
                              data: dataUrl.split(`,`)[1] || ``,
                              type: file.type || `font/ttf`,
                            };
                            if (!existing.has(record.fileName.trim().toLowerCase())) {
                              added.push(record);
                              existing.add(record.fileName.trim().toLowerCase());
                            }
                            await G.saveLibraryFont(record);
                          }
                          if (added.length) T({ fonts: [..._.fonts, ...added] });
                          const updatedLib = await G.getLibraryFonts().catch(() => null);
                          if (updatedLib) setLibraryFonts(updatedLib);
                          if (driveSync.snapshot().connected) void syncDriveNow();
                        }}
                      />
                      <button
                        onClick={A}
                        disabled={i.length === 0}
                        title={
                          i.length === 0
                            ? `The current book has no fonts`
                            : `Add the current book's fonts to this template`
                        }
                        className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <PlusIcon size={12} />
                        {` Add current book's fonts`}
                      </button>
                    </div>
                  </div>
                  {x && m?.kind === `new` ? (
                    <p className="text-[11px] text-indigo-400 mb-1">Loading fonts…</p>
                  ) : _.fonts.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      No fonts attached. Fonts are embedded in the template and travel with it on
                      export/import.
                    </p>
                  ) : (
                    <ul className="space-y-1">
                      {_.fonts.map((e) => (
                        <li
                          className="flex items-center justify-between gap-2 bg-slate-950 border border-slate-700 rounded-sm px-2 py-1"
                          key={e.id}
                        >
                          <span
                            className="text-xs text-slate-300 truncate"
                            title={`${e.name} — ${e.fileName}`}
                          >
                            {e.name}
                            {` `}
                            <span className="text-slate-500">({e.fileName})</span>
                          </span>
                          <button
                            onClick={() => j(e.id)}
                            title="Remove font"
                            className="p-1 text-slate-400 hover:text-red-400 shrink-0"
                          >
                            <TrashIcon size={12} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                  {libraryFonts.some(
                    (lf) => !_.fonts.some((tf) => tf.fileName.trim().toLowerCase() === lf.fileName.trim().toLowerCase()),
                  ) && (
                    <div className="mt-2 rounded-sm border border-slate-800 bg-slate-950/60 p-2">
                      <p className="text-[11px] text-slate-400 mb-1.5">
                        Available in synced Font Library (click to attach):
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {libraryFonts
                          .filter(
                            (lf) =>
                              !_.fonts.some(
                                (tf) => tf.fileName.trim().toLowerCase() === lf.fileName.trim().toLowerCase(),
                              ),
                          )
                          .map((lf) => (
                            <button
                              type="button"
                              key={lf.id}
                              onClick={() =>
                                T({
                                  fonts: [
                                    ..._.fonts,
                                    {
                                      id: crypto.randomUUID(),
                                      name: lf.name,
                                      fileName: lf.fileName,
                                      data: lf.data,
                                      type: lf.type || `font/ttf`,
                                    },
                                  ],
                                })
                              }
                              className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-sm text-xs flex items-center gap-1"
                              title={`Attach ${lf.fileName} from Font Library`}
                            >
                              <PlusIcon size={11} />
                              <span>{lf.name}</span>
                              <span className="text-slate-500">({lf.fileName})</span>
                            </button>
                          ))}
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </section>
        </div>
      </ModalShell>
    );
  },
  ExportBookModal = ({
    isOpen: e,
    onClose: t,
    onConfirm: i,
    isSecretMode: a,
    validationIssues: o = [],
    packageIssues: s = [],
    onGoToIssue: c,
    onFormatChange: l,
    selectedChapterIds: u = [],
    initialFormat: d = `epub`,
    author: f = ``,
    bookName: p = ``,
    chapterCount: m = 0,
    selectedChapterNumbers: h = [],
    filenameTemplate: g = cr,
    onFilenameTemplateChange: _,
  }) => {
    let [v, b] = (0, React.useState)(`epub`),
      [x, C] = (0, React.useState)(`html`),
      [w, T] = (0, React.useState)(!1),
      [D, O] = (0, React.useState)(50),
      [k, A] = (0, React.useState)(!1),
      [j, M] = (0, React.useState)(!1),
      [N, P] = (0, React.useState)(cr);
    ((0, React.useEffect)(() => {
      (e && u.length !== 0) || M(!1);
    }, [e, u.length]),
      (0, React.useEffect)(() => {
        if (!e) return;
        let t = d === `mangled` && !a ? `epub` : d;
        (b(t), l?.(t));
      }, [d, e, a]),
      (0, React.useEffect)(() => {
        e && P(fr(g));
      }, [g, e]));
    let F = (e) => {
      (b(e), l?.(e));
    };
    if (!e) return null;
    let I = o.filter((e) => e.level === `error`).length,
      L = o.filter((e) => e.level === `warning`).length,
      R = k ? o : o.slice(0, 4),
      z = j && h.length > 0 ? h : m > 0 ? [1, m] : [0],
      ee = {
        author: f,
        bookName: p,
        beginChapter: Math.min(...z),
        endChapter: Math.max(...z),
      },
      B = fr(N),
      te = hr(B, ee, v),
      ne = (e) =>
        e === `error` ? (
          <TriangleExclamationPointIcon size={13} className="text-red-400 shrink-0 mt-0.5" />
        ) : e === `warning` ? (
          <TriangleExclamationPointIcon size={13} className="text-amber-400 shrink-0 mt-0.5" />
        ) : (
          <InfoIcon size={13} className="text-slate-400 shrink-0 mt-0.5" />
        ),
      H = o.some((e) => e.level === `error`) || s.some((e) => e.level === `error`);
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-2xl">
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-slate-850 shrink-0">
          <h2 className="text-xl font-semibold text-white flex items-center gap-2">
            <DownloadIcon size={22} className="text-blue-500" />
            {` Export Book`}
          </h2>
          <button onClick={t} className="text-slate-400 hover:text-white transition-colors">
            <XIcon size={24} />
          </button>
        </div>
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          <div className="space-y-3">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-widest">
              Select Format
            </label>
            <div className={`grid gap-3 ${a ? `grid-cols-2` : `grid-cols-2 sm:grid-cols-3`}`}>
              <button
                onClick={() => F(`epub`)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${v === `epub` ? `bg-blue-600/10 border-blue-600 text-blue-100` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
              >
                <BookOpenIcon size={24} />
                <span className="text-sm font-semibold">Standard EPUB</span>
                <span className="text-[10px] text-center opacity-70">{`Final ebook format for readers & devices.`}</span>
              </button>
              <button
                onClick={() => F(`epub3`)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${v === `epub3` ? `bg-sky-600/10 border-sky-600 text-sky-100` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
              >
                <BookOpenIcon size={24} />
                <span className="text-sm font-semibold">EPUB 3</span>
                <span className="text-[10px] text-center opacity-70">{`Modern EPUB 3 with popup footnotes for Apple Books & Kobo.`}</span>
              </button>
              <button
                onClick={() => F(`kfx`)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${v === `kfx` ? `bg-purple-600/10 border-purple-600 text-purple-100` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
              >
                <TabletIcon size={24} />
                <span className="text-sm font-semibold">Kindle KFX</span>
                <span className="text-[10px] text-center opacity-70">{`Modern Kindle format with hyphenation & ligatures.`}</span>
              </button>
              <button
                onClick={() => F(`kepub`)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${v === `kepub` ? `bg-emerald-600/10 border-emerald-600 text-emerald-100` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
              >
                <TabletIcon size={24} />
                <span className="text-sm font-semibold">Kobo KEPUB</span>
                <span className="text-[10px] text-center opacity-70">{`Kobo format with sentence-level highlighting & bookmarks.`}</span>
              </button>
              <button
                onClick={() => F(`zip`)}
                className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${v === `zip` ? `bg-amber-600/10 border-amber-600 text-amber-100` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
              >
                <ArchiveIcon size={24} />
                <span className="text-sm font-semibold">Project ZIP</span>
                <span className="text-[10px] text-center opacity-70">{`Source files & metadata for future editing.`}</span>
              </button>
              {a && (
                <button
                  onClick={() => F(`mangled`)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${v === `mangled` ? `bg-red-600/10 border-red-600 text-red-100` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
                >
                  <BookOpenIcon size={24} />
                  <span className="text-sm font-semibold">Mangled EPUB</span>
                  <span className="text-[10px] text-center opacity-70">
                    Secret mode export with character shuffling.
                  </span>
                </button>
              )}
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="export-filename-preset"
                className="text-xs font-medium text-slate-500 uppercase tracking-widest"
              >
                File Name Preset
              </label>
              <button
                type="button"
                onClick={() => P(cr)}
                className="text-[11px] text-blue-400 hover:text-blue-300"
              >
                Reset default
              </button>
            </div>
            <input
              id="export-filename-preset"
              value={N}
              maxLength={240}
              onChange={(e) => P(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-200 outline-hidden focus:border-blue-500"
            />
            <p className="text-[11px] text-slate-500">
              {`Tokens: `}
              <code>{`{author}`}</code>
              {`, `}
              <code>{`{bookName}`}</code>
              {`, `}
              <code>{`{beginChapter}`}</code>
              {`, `}
              <code>{`{endChapter}`}</code>. The extension is added automatically.
            </p>
            <div className="rounded-sm border border-slate-800 bg-slate-950/60 px-3 py-2 text-xs text-slate-400">
              {`Preview: `}
              <span className="break-all text-slate-200">{te}</span>
            </div>
          </div>
          {v !== `zip` && (
            <label className="flex items-center gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={w}
                onChange={(event) => T(event.target.checked)}
                disabled={typeof Intl.Segmenter !== 'function'}
                className="accent-blue-500"
              />
              Thai word breaks
            </label>
          )}
          {v === `zip` && (
            <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
              <div className="p-4 bg-amber-900/10 border border-amber-900/30 rounded-lg">
                <p className="text-xs text-amber-200/80 leading-relaxed mb-3">
                  {`The Project ZIP stores the exact editable book in `}
                  <code className="bg-amber-900/40 px-1 rounded-sm">project.json</code>, with CSS and original
                  asset bytes. Choose the format for human-readable chapter inspection copies:
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => C(`html`)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg border transition-all text-xs font-medium ${x === `html` ? `bg-amber-600 border-amber-500 text-white` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
                  >
                    <CodeIcon size={14} />
                    {` HTML inspection`}
                  </button>
                  <button
                    onClick={() => C(`txt`)}
                    className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg border transition-all text-xs font-medium ${x === `txt` ? `bg-amber-600 border-amber-500 text-white` : `bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700`}`}
                  >
                    <FileTextIcon size={14} />
                    {` TXT inspection`}
                  </button>
                </div>
                <p className="text-[10px] text-amber-200/50 mt-2 italic text-center">
                  {x === `html`
                    ? `HTML inspection copies preserve chapter markup.`
                    : `TXT inspection copies are plain text; project.json remains lossless.`}
                </p>
              </div>
            </div>
          )}
          {v === `mangled` && (
            <div className="space-y-4 animate-in slide-in-from-top-2 duration-300">
              <div className="bg-red-900/10 rounded-lg p-4 border border-red-900/30">
                <label className="block text-sm font-medium text-red-200 mb-2">
                  Mangling Probability ({D}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={D}
                  style={{ '--slider-ratio': Math.max(0, Math.min(1, D / 100)) }}
                  onChange={(e) => O(parseInt(e.target.value))}
                  className="w-full accent-red-500"
                />
                <span className="block text-xs text-red-400/70 mt-2">
                  Controls the probability that characters within paragraphs will be shuffled.
                </span>
              </div>
            </div>
          )}
          {s.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-medium text-red-400 uppercase tracking-widest flex items-center gap-2">
                <TriangleExclamationPointIcon size={13} />
                {` Package Validation Failed`}
              </label>
              <div className="bg-red-950/20 border border-red-900/40 rounded-lg overflow-hidden">
                <div className="px-3 py-2 text-[11px] text-red-200/80 border-b border-red-900/40">
                  The generated EPUB did not pass standards validation. No file was saved. Fix the issues
                  below, or use "Export Anyway".
                </div>
                <ul className="divide-y divide-red-900/30 max-h-40 overflow-y-auto">
                  {s.map((e, t) => (
                    <li className="flex items-start gap-2 px-3 py-2 text-xs leading-snug" key={t}>
                      {ne(e.level)}
                      <span className="flex-1 text-slate-300">{e.message}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <FileCheckIcon size={13} />
              {` Pre-flight Checks`}
            </label>
            {o.length === 0 ? (
              <div className="flex items-center gap-2 p-3 bg-green-900/10 border border-green-900/30 rounded-lg text-xs text-green-300/90">
                <CircleCheckBigIcon size={15} className="shrink-0" />
                No issues found — your book looks ready to export.
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-800 rounded-lg overflow-hidden">
                <div className="px-3 py-2 text-[11px] text-slate-400 border-b border-slate-800 flex items-center gap-3">
                  {I > 0 && (
                    <span className="text-red-400 font-medium">
                      {I}
                      {` `}
                      {I === 1 ? `error` : `errors`}
                    </span>
                  )}
                  {L > 0 && (
                    <span className="text-amber-400 font-medium">
                      {L}
                      {` `}
                      {L === 1 ? `warning` : `warnings`}
                    </span>
                  )}
                  <span className="text-slate-600">
                    {I > 0 ? `· errors turn the button into "Export Anyway"` : `· these won't block export`}
                  </span>
                </div>
                <ul className="divide-y divide-slate-800/70 max-h-40 overflow-y-auto">
                  {R.map((e, t) => {
                    let n = !!e.chapterId && !!c;
                    return (
                      <li key={t}>
                        <button
                          type="button"
                          disabled={!n}
                          onClick={() => n && c(e)}
                          className={`w-full text-left flex items-start gap-2 px-3 py-2 text-xs leading-snug ${n ? `hover:bg-slate-800/60 cursor-pointer` : `cursor-default`}`}
                        >
                          {ne(e.level)}
                          <span className="flex-1 text-slate-300">{e.message}</span>
                          {n && <ChevronRightIcon size={13} className="text-slate-600 shrink-0 mt-0.5" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                {o.length > 4 && (
                  <button
                    onClick={() => A((e) => !e)}
                    className="w-full px-3 py-1.5 text-[11px] text-slate-400 hover:text-slate-200 border-t border-slate-800 transition-colors"
                  >
                    {k ? `Show less` : `Show all ${o.length} issues`}
                  </button>
                )}
              </div>
            )}
          </div>
          {u.length > 0 && (
            <label className="mb-3 flex items-center gap-2 rounded-sm border border-blue-800/50 bg-blue-950/20 p-2 text-xs text-blue-200">
              <input type="checkbox" checked={j} onChange={(e) => M(e.target.checked)} />
              {`Export only `}
              {u.length}
              {` selected chapter`}
              {u.length === 1 ? `` : `s`}
            </label>
          )}
          <div className="text-[10px] text-slate-500 flex items-center gap-2">
            <Settings2Icon size={12} />
            <span>
              {`Selected format: `}
              {v.toUpperCase()}
            </span>
            {v === `zip` && <span>({x === `html` ? `HTML Chapters` : `TXT Chapters`})</span>}
            {v === `mangled` && <span>({D}% Mangled)</span>}
          </div>
        </div>
        <div className="p-5 bg-slate-850 border-t border-slate-800 flex justify-end gap-3 shrink-0">
          <button
            onClick={t}
            className="px-5 py-2 text-slate-400 hover:text-white transition-colors text-sm font-medium"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              (B !== g && _?.(B),
                i({
                  addZeroWidth: w,
                  format: v,
                  zipInternalFormat: x,
                  mangledPercent: D,
                  filenameTemplate: B,
                  skipPackageValidation: s.length > 0 || void 0,
                  exportScope: j
                    ? {
                      kind: `selection`,
                      ids: u,
                    }
                    : {
                      kind: `book`,
                    },
                }));
            }}
            className={`px-8 py-2 rounded-lg text-sm font-semibold transition-all shadow-lg text-white ${H ? `bg-red-600 hover:bg-red-500 shadow-red-900/20` : v === `epub` ? `bg-blue-600 hover:bg-blue-500 shadow-blue-900/20` : v === `epub3` ? `bg-sky-600 hover:bg-sky-500 shadow-sky-900/20` : v === `kfx` ? `bg-purple-600 hover:bg-purple-500 shadow-purple-900/20` : v === `mangled` ? `bg-red-600 hover:bg-red-500 shadow-red-900/20` : `bg-amber-600 hover:bg-amber-500 shadow-amber-900/20`}`}
          >
            {H ? `Export Anyway` : `Export Now`}
          </button>
        </div>
      </ModalShell>
    );
  },
  za = e(hn(), 1);
function Ba(e) {
  return new Promise((t, n) => {
    let r = new FileReader();
    ((r.onerror = () => n(r.error ?? Error(`Failed to read blob`))),
      (r.onload = () => {
        let e = r.result,
          n = e.indexOf(`,`);
        t(n >= 0 ? e.slice(n + 1) : e);
      }),
      r.readAsDataURL(e));
  });
}
function Va(e) {
  let t = e.lastIndexOf(`.`);
  if (t < 0 || t === e.length - 1) return;
  let n = e.slice(t + 1).toLowerCase();
  return [
    {
      name: `${n.toUpperCase()} file`,
      extensions: [n],
    },
  ];
}
async function Ha() {
  if (!jr()) return null;
  try {
    return await q(`current_platform`);
  } catch {
    return null;
  }
}
async function Ua() {
  return (await Ha()) === `ios`;
}
async function Wa() {
  let e = await Ha();
  return e === `ios` || e === `macos`;
}
async function Ga() {
  return (await Ha()) === `android`;
}
var Ka = 3145728,
  qa = () =>
    globalThis.crypto?.randomUUID?.() ??
    `save-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
async function Ja(e) {
  let t = qa(),
    n = e instanceof Blob ? e.size : e.byteLength,
    r = (t, n) => (e instanceof Blob ? e.slice(t, n) : new Blob([e.subarray(t, n)]));
  try {
    let e = 0;
    do {
      let n = await Ba(r(e, e + Ka));
      (await q(`save_stage_append`, {
        token: t,
        chunkBase64: n,
        first: e === 0,
      }),
        (e += Ka));
    } while (e < n);
    return t;
  } catch (e) {
    throw (await Ya(t), e);
  }
}
async function Ya(e) {
  await q(`save_stage_discard`, {
    token: e,
  }).catch(() => { });
}
async function Xa(e, t) {
  return Za(await Ja(e), t);
}
async function Za(e, t) {
  try {
    let n = await gn({
      defaultPath: t,
      filters: Va(t),
    });
    return n
      ? (await q(`save_stage_commit`, {
        token: e,
        dest: n,
      }),
        !0)
      : (await Ya(e), !1);
  } catch (t) {
    throw (await Ya(e), t);
  }
}
async function Qa(e, t) {
  if (!jr()) return ((0, za.default)(e, t), !0);
  let n = await Ha();
  if (n === `android`) return Xa(e, t);
  let r = await Ba(e);
  if (n === `ios`)
    return (
      await q(`save_to_documents`, {
        filename: t,
        dataBase64: r,
      }),
      !0
    );
  let i = await gn({
    defaultPath: t,
    filters: Va(t),
  });
  return i
    ? (await q(`save_file`, {
      path: i,
      dataBase64: r,
    }),
      !0)
    : !1;
}
function $a(e, t) {
  if (e) {
    let n = t.find((t) => t.id === e);
    if (n)
      return {
        html: typeof n.chapterHtml == `string` && n.chapterHtml.trim() ? n.chapterHtml : jt,
        images: Array.isArray(n.images) ? [...n.images] : [],
      };
    if (or[e])
      return {
        html: jt,
        images: [],
      };
  }
  return {
    html: jt,
    images: [],
  };
}
var eo = /\{\{\s*items\s*\}\}/;
function to(e, t, n = 2) {
  let r = n === 3 ? pn : Rt;
  if (e) {
    let n = t.find((t) => t.id === e);
    if (n)
      return {
        reference:
          typeof n.footnoteReference == `string` && n.footnoteReference.trim()
            ? n.footnoteReference
            : r.reference,
        block: typeof n.footnoteBlock == `string` && eo.test(n.footnoteBlock) ? n.footnoteBlock : r.block,
        item: typeof n.footnoteItem == `string` && n.footnoteItem.trim() ? n.footnoteItem : r.item,
      };
  }
  return r;
}
function no(e, t) {
  return e
    .replace(/\{\{\s*n\s*\}\}/g, () => String(t.n))
    .replace(/\{\{\s*title\s*\}\}/g, () => t.title)
    .replace(/\{\{\s*content\s*\}\}/g, () => t.content ?? ``);
}
var ro = /^\s*<h1\b[^>]*>[\s\S]*?<\/h1>\s*/i,
  io = /\{\{\s*content\s*\}\}/;
function ao(e) {
  return e.replace(ro, ``);
}
function oo(e) {
  return io.test(e);
}
function so(e, t, n) {
  let r = new Set(t.map((e) => e.fileName)),
    i = [];
  for (let t of e)
    t &&
      typeof t.fileName == `string` &&
      !r.has(t.fileName) &&
      replaceAssetReferences(
        t.fileName,
        [
          {
            content: n,
          },
        ],
        ``,
      ).chapterCount !== 0 &&
      (r.add(t.fileName),
        i.push({
          id: t.id || crypto.randomUUID(),
          fileName: t.fileName,
          data: t.data,
          type: t.type,
          isCover: !1,
        }));
  return i.length ? [...t, ...i] : t;
}
function co(e, t, n, r) {
  let i = oo(e),
    a = r.map((t) =>
      i
        ? no(e, {
          n: t.n,
          title: t.title,
          content: ao(t.content),
        })
        : t.content,
    );
  return i
    ? {
      contents: a,
      images: so(
        t,
        n,
        a.join(`
`),
      ),
    }
    : {
      contents: a,
      images: n,
    };
}
var lo = /<h1\b[^>]*>([\s\S]*?)<\/h1>\s*/i;
function uo(e, t) {
  let n = lo.exec(e);
  return n
    ? {
      title:
        n[1]
          .replace(/<[^>]*>/g, ` `)
          .replace(/\s+/g, ` `)
          .trim() || t,
      content: e.slice(0, n.index) + e.slice(n.index + n[0].length),
    }
    : {
      title: t,
      content: e,
    };
}
function fo(e, t, n, r) {
  if (!oo(e))
    return {
      contents: r.map((e) => e.content),
      images: n,
      changed: !1,
    };
  let i = r.map((t) => {
    let n = uo(t.content, t.title);
    return no(e, {
      n: t.n,
      title: n.title,
      content: n.content,
    });
  });
  return {
    contents: i,
    images: so(
      t,
      n,
      i.join(`
`),
    ),
    changed: !0,
  };
}
function po(e, t, n) {
  let r = new Map(e.map((e) => [e.fileName, e])),
    i = new Set(e.map((e) => e.fileName)),
    a = [],
    o = n;
  for (let e of t) {
    if (
      !e ||
      typeof e.fileName != `string` ||
      replaceAssetReferences(
        e.fileName,
        [
          {
            content: o,
          },
        ],
        ``,
      ).chapterCount === 0
    )
      continue;
    let t = r.get(e.fileName);
    if (t) {
      if (t.data === e.data) continue;
      let n = Ma(e.fileName, i);
      i.add(n);
      let s = {
        id: crypto.randomUUID(),
        fileName: n,
        data: e.data,
        type: e.type,
        isCover: !1,
      };
      (a.push(s), r.set(n, s), (o = Pa(o, e.fileName, n)));
    } else {
      let t = {
        id: e.id || crypto.randomUUID(),
        fileName: e.fileName,
        data: e.data,
        type: e.type,
        isCover: !1,
      };
      (i.add(e.fileName), a.push(t), r.set(e.fileName, t));
    }
  }
  return {
    images: a.length ? [...e, ...a] : e,
    content: o,
  };
}
var mo = (e) =>
  !!e && typeof e.fileName == `string` && typeof e.data == `string` && typeof e.type == `string`;
function ho(e) {
  if (!e || typeof e.id != `string` || typeof e.css != `string`) return null;
  let t = {
    id: e.id,
    name: typeof e.name == `string` ? e.name : `Untitled Template`,
    css: e.css,
    fonts: Array.isArray(e.fonts) ? e.fonts : [],
    createdAt: typeof e.createdAt == `number` ? e.createdAt : Date.now(),
  };
  return (
    typeof e.chapterHtml == `string` && (t.chapterHtml = e.chapterHtml),
    typeof e.footnoteReference == `string` && (t.footnoteReference = e.footnoteReference),
    typeof e.footnoteBlock == `string` && (t.footnoteBlock = e.footnoteBlock),
    typeof e.footnoteItem == `string` && (t.footnoteItem = e.footnoteItem),
    Array.isArray(e.images) &&
    (t.images = e.images.filter(mo).map((e) => ({
      id: typeof e.id == `string` ? e.id : crypto.randomUUID(),
      fileName: e.fileName,
      data: e.data,
      type: e.type,
      isCover: !1,
    }))),
    t
  );
}
var go = (e) =>
  e
    .replace(/[^a-z0-9\-_]+/gi, `_`)
    .replace(/^_+|_+$/g, ``)
    .slice(0, 40) || `template`;
function _o(e) {
  return {
    app: `EpubCraft`,
    kind: `template`,
    version: 1,
    exportedAt: new Date().toISOString(),
    template: e,
  };
}
function vo(e) {
  let t;
  try {
    t = JSON.parse(e);
  } catch {
    throw Error(`Invalid template file: not valid JSON.`);
  }
  if (!t || t.app !== `EpubCraft` || t.kind !== `template`)
    throw Error(`This file does not look like an eBook Craft template export.`);
  if (typeof t.version != `number` || t.version > 1)
    throw Error(`Unsupported template export version: ${t.version}.`);
  let n = ho(t.template);
  if (!n) throw Error(`Template file is missing required fields.`);
  return n;
}
async function yo(e) {
  let t = _o(e),
    n = new Blob([JSON.stringify(t, null, 2)], {
      type: `application/json`,
    }),
    r = `epubcraft-template-${go(e.name)}.json`;
  return (await Qa(n, r)) === !1 ? null : r;
}
async function bo(e) {
  let t = vo(await e.text()),
    n = (await G.getTemplates()).some((e) => e.id === t.id);
  return (
    await G.saveTemplate(t),
    {
      template: t,
      updated: n,
    }
  );
}
var So = ({ has: e }) =>
  e ? (
    <>
      <CheckIcon size={16} className="mx-auto text-emerald-400" aria-hidden="true" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <MinusIcon size={16} className="mx-auto text-slate-600" aria-hidden="true" />
      <span className="sr-only">Not included</span>
    </>
  ),
  WebWelcomeModal = ({ isOpen: e, onClose: t }) => {
    let [n, r] = (0, React.useState)(!1),
      i = () => t(n),
      a = dn.filter((e) => e.note);
    return (
      <ModalShell isOpen={e} maxWidth="sm:max-w-3xl" onDismiss={i}>
        <header className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">
              {`Welcome to `}
              {ln.NAME}
            </h2>
            <p className="mt-0.5 text-sm text-slate-400">{`The web editor is free, forever. Compare it with the iOS & Mac and Windows apps for native tools.`}</p>
          </div>
          <button
            type="button"
            onClick={i}
            aria-label="Close"
            className="shrink-0 p-1 text-slate-500 hover:text-slate-200 transition-colors"
          >
            <XIcon size={18} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <table className="w-full table-fixed text-xs sm:text-sm">
            <thead>
              <tr className="text-[10px] sm:text-xs uppercase tracking-wide text-slate-500">
                <th scope="col" className="pb-2 text-left font-medium">
                  Feature
                </th>
                <th scope="col" className="w-10 sm:w-20 pb-2 text-center font-medium">
                  Web<span className="block text-[10px] normal-case text-slate-600">Free</span>
                </th>
                <th scope="col" className="w-16 sm:w-28 pb-2 text-center font-medium">
                  {`iOS & Mac`}
                  <span className="block text-[10px] normal-case text-slate-600">Paid</span>
                </th>
                <th scope="col" className="w-20 sm:w-28 pb-2 text-center font-medium">
                  Windows<span className="block text-[10px] normal-case text-slate-600">Free + paid OCR</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {dn.map((e) => (
                <tr className="border-t border-slate-800" key={e.feature}>
                  <td className="py-2 pr-3 text-slate-300">
                    {e.feature}
                    {e.note && <sup className="ml-0.5 text-slate-500">{a.indexOf(e) + 1}</sup>}
                  </td>
                  <td className="py-2 text-center">
                    <So has={e.web} />
                  </td>
                  <td className="py-2 text-center">
                    <So has={e.apple} />
                  </td>
                  <td className="py-2 text-center">
                    <So has={e.windows} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {a.length > 0 && (
            <ol className="mt-3 space-y-1 text-xs text-slate-500">
              {a.map((e, t) => (
                <li key={e.feature}>
                  <sup>{t + 1}</sup>
                  {` `}
                  {e.note}
                </li>
              ))}
            </ol>
          )}
          <p className="mt-4 flex items-start gap-2 rounded-sm border border-slate-800 bg-slate-850 px-3 py-2.5 text-xs text-slate-400">
            <LightbulbIcon size={14} className="mt-0.5 shrink-0 text-amber-400" aria-hidden="true" />
            <span>
              Have a text-based PDF?{` `}
              <button
                type="button"
                onClick={pickPdfForTextExport}
                className="font-medium text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors"
              >
                Convert it to TXT on this device
              </button>
              {` `}and import the text into your book.
            </span>
          </p>
        </div>
        <footer className="shrink-0 flex flex-col gap-3 border-t border-slate-800 bg-slate-850 px-5 py-4">
          <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={n}
              onChange={(e) => r(e.target.checked)}
              className="accent-indigo-500"
            />
            Don't show this again today
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            <button
              type="button"
              onClick={i}
              className="col-span-2 sm:col-span-1 px-3 py-2 text-sm text-slate-300 rounded-sm border border-slate-700 bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
            >
              Continue on web
            </button>
            <button
              type="button"
              disabled
              title={offlineLinkTitle}
              className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-white rounded-sm bg-indigo-600 hover:bg-indigo-500 transition-colors"
            >
              <TabletIcon size={14} className="shrink-0" aria-hidden="true" />
              Get it on the App Store
            </button>
            <button
              type="button"
              disabled
              title={offlineLinkTitle}
              className="flex items-center justify-center gap-2 px-3 py-2 text-sm font-medium text-white rounded-sm bg-sky-700 hover:bg-sky-600 transition-colors"
            >
              <MonitorIcon size={14} className="shrink-0" aria-hidden="true" />
              Get it for Windows
            </button>
          </div>
        </footer>
      </ModalShell>
    );
  },
  formatNumber = (e) => e.toLocaleString();
var Mo = (e) => {
  if (e.trim() === ``) return null;
  let t = Number(e);
  return Number.isFinite(t) && t > 0 ? Math.floor(t) : null;
},
  Ro = (e, t, n) => {
    if (![e, t, n].every((e) => Number.isFinite(e) && e > 0))
      throw Error(`OCR render dimensions and scale must be finite and positive`);
    let r = (n) => ({
      width: Math.max(1, Math.ceil(e * n)),
      height: Math.max(1, Math.ceil(t * n)),
      scale: n,
    }),
      i = (e) => {
        let t = r(e);
        return t.width <= 1e4 && t.height <= 1e4 && t.width * t.height <= 2e7;
      },
      a = Math.min(Math.min(6, Math.max(1, n)), 1e4 / e, 1e4 / t);
    if (i(a)) return r(a);
    let o = 0,
      s = a;
    for (; ;) {
      let e = o + (s - o) / 2;
      if (e === o || e === s) break;
      i(e) ? (o = e) : (s = e);
    }
    if (o <= 0) throw Error(`PDF dimensions cannot be rendered for OCR`);
    return r(o);
  },
  zo = (e, t, n) => ({
    sx: (t * e.left) / 100,
    sy: (n * e.top) / 100,
    sw: Math.max(1, t * (1 - (e.left + e.right) / 100)),
    sh: Math.max(1, n * (1 - (e.top + e.bottom) / 100)),
  }),
  Bo = (e, t, n, r) => {
    let i = zo(t, n, r);
    return {
      sx: i.sx + e.x * i.sw,
      sy: i.sy + e.y * i.sh,
      sw: Math.max(1, e.w * i.sw),
      sh: Math.max(1, e.h * i.sh),
    };
  },
  Vo = (e, t, n, r, i) => `${e}/${t}@${n}|${r.top},${r.bottom},${r.left},${r.right}|${i}`,
  Ho = 24,
  Uo = null,
  Wo = () =>
  (Uo ??= (async () => {
    let e = await bn(() => import(`./pdf-DC7WB6NT.js`), []),
      t = await bn(() => import(`./pdf.worker.min-UqOn5EDC.js`), []);
    return ((e.GlobalWorkerOptions.workerSrc = t.default), e);
  })()),
  pdfAssetUrl = (directory) => new URL(`/assets/pdfjs/${directory}/`, document.baseURI).href,
  localPdfResources = {
    wasmUrl: pdfAssetUrl('wasm'),
    cMapUrl: pdfAssetUrl('cmaps'),
    cMapPacked: true,
    standardFontDataUrl: pdfAssetUrl('standard_fonts'),
    iccUrl: pdfAssetUrl('iccs'),
  },
  Ko = new Map(),
  qo = (e, t) => {
    let n = Ko.get(e);
    return (
      n ||
      ((n = {
        doc: (async () => {
          let e = (await Wo()).getDocument({
            data: await t(),
            ...localPdfResources,
          });
          try {
            return await e.promise;
          } catch (t) {
            throw (await e.destroy().catch(() => { }), t);
          }
        })(),
        urls: new Map(),
        pending: new Map(),
        closed: !1,
      }),
        Ko.set(e, n)),
      n
    );
  };
async function savePdfText(file) {
  const pdf = await Wo();
  const task = pdf.getDocument({ data: await file.arrayBuffer(), ...localPdfResources });
  try {
    const document = await task.promise;
    const pages = [];
    for (let index = 1; index <= document.numPages; index++) {
      const page = await document.getPage(index);
      try {
        const { items } = await page.getTextContent();
        pages.push(items.map(item => 'str' in item ? item.str + (item.hasEOL ? '\n' : '') : '').join('').trim());
      } finally {
        page.cleanup();
      }
    }
    if (!pages.some(Boolean)) throw new Error('This PDF has no selectable text. Scanned pages require OCR.');
    const text = new Blob([pages.join('\n\n')], { type: 'text/plain;charset=utf-8' });
    await Qa(text, file.name.replace(/\.pdf$/i, '') + '.txt');
  } finally {
    await task.destroy();
  }
}

function pickPdfForTextExport() {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'application/pdf,.pdf';
  input.addEventListener('change', () => {
    const file = input.files?.[0];
    if (file) savePdfText(file).catch(error => window.alert(error.message || 'Could not convert this PDF.'));
  }, { once: true });
  input.click();
}

async function Jo(e, t, n, r, i) {
  let a = await e.doc;
  if (e.closed) throw Error(`project closed`);
  let o = await a.getPage(t + 1),
    s,
    c,
    l;
  try {
    let t = o.getViewport({
      scale: 1,
    }),
      a = i === `ocr` ? Ro(t.width, t.height, r) : void 0,
      u = o.getViewport({
        scale: a?.scale ?? r,
      });
    ((s = document.createElement(`canvas`)),
      (s.width = a?.width ?? Math.ceil(u.width)),
      (s.height = a?.height ?? Math.ceil(u.height)));
    let d = s.getContext(`2d`);
    if (!d) throw Error(`Could not create PDF render canvas`);
    if (
      (await o.render({
        canvas: s,
        canvasContext: d,
        viewport: u,
        background: `#ffffff`,
      }).promise,
        e.closed)
    )
      throw Error(`project closed`);
    let { sx: f, sy: p, sw: m, sh: h } = zo(n, s.width, s.height);
    if (f === 0 && p === 0 && Math.round(m) === s.width && Math.round(h) === s.height) l = s;
    else {
      ((c = document.createElement(`canvas`)),
        (c.width = Math.max(1, Math.round(m))),
        (c.height = Math.max(1, Math.round(h))));
      let e = c.getContext(`2d`);
      if (!e) throw Error(`Could not create cropped PDF canvas`);
      (e.drawImage(s, f, p, m, h, 0, 0, c.width, c.height), (l = c));
    }
    return l;
  } finally {
    (s && s !== l && (s.width = s.height = 0), c && c !== l && (c.width = c.height = 0), o.cleanup());
  }
}
var Yo = (e) =>
  new Promise((t, n) =>
    e.toBlob((e) => (e ? t(e) : n(Error(`page render produced no image`))), `image/jpeg`, 0.85),
  ),
  Xo = 0.95,
  Zo = {
    async inspect(e, t) {
      let n = qo(e, t);
      try {
        let e = await n.doc;
        if (n.closed) throw Error(`project closed`);
        if (!Number.isInteger(e.numPages) || e.numPages <= 0) throw Error(`PDF contains no pages`);
        let t = 0,
          r = new Set([0, Math.floor(e.numPages / 2), e.numPages - 1]);
        for (let n of r) {
          let r = await e.getPage(n + 1);
          try {
            let e = await r.getTextContent();
            for (let n of e.items)`str` in n && (t += n.str.length);
          } finally {
            r.cleanup();
          }
        }
        if (n.closed) throw Error(`project closed`);
        return {
          pageCount: e.numPages,
          hasTextLayer: t > 200,
        };
      } catch (t) {
        throw (Zo.closeProject(e), t);
      }
    },
    async recognitionImage(e, t, n, r) {
      let i = await Jo(qo(e, r), t, wr(n, t), n.ocrScale, `ocr`);
      try {
        let { width: e, height: t } = i;
        if (e < 50 || t < 50) throw Error(`Cropped OCR image must be at least 50 × 50 pixels`);
        let n = i.getContext(`2d`);
        if (!n) throw Error(`Could not read OCR image pixels`);
        let { data: r } = n.getImageData(0, 0, e, t);
        return {
          width: e,
          height: t,
          rgba: new Uint8Array(r.buffer, r.byteOffset, r.byteLength),
        };
      } finally {
        i.width = i.height = 0;
      }
    },
    async recognitionJpeg(e, t, n, r) {
      let i = await Jo(qo(e, r), t, wr(n, t), n.ocrScale, `ocr`);
      try {
        let { width: e, height: t } = i;
        if (e < 50 || t < 50) throw Error(`Cropped OCR image must be at least 50 × 50 pixels`);
        let n = i.toDataURL(`image/jpeg`, Xo);
        if (!n.startsWith(`data:image/jpeg;base64,`) || n.length === 23)
          throw Error(`page render produced no image`);
        return {
          width: e,
          height: t,
          jpegBase64: n.slice(23),
        };
      } finally {
        i.width = i.height = 0;
      }
    },
    async extractTextLayer(e, t, n) {
      let r = qo(e, n),
        i = await r.doc,
        a = [];
      for (let n of t) {
        if (r.closed) throw Error(`project closed`);
        if (!Number.isInteger(n) || n < 0 || n >= i.numPages) throw Error(`Invalid PDF page index: ${n}`);
        let t = await i.getPage(n + 1);
        try {
          let r = t.getViewport({
            scale: 1,
          }),
            i = await t.getTextContent(),
            o = [],
            s = ``,
            c,
            l = () => {
              let e = s.trim();
              (e && o.push(e), (s = ``), (c = void 0));
            };
          for (let e of i.items) {
            if (!(`str` in e)) continue;
            let t = e.transform[5];
            (c !== void 0 && Math.abs(t - c) > Math.max(1, Math.abs(e.height) / 2) && l(),
              (s += e.str),
              (c = t),
              e.hasEOL && l());
          }
          (l(),
            a.push({
              projectId: e,
              pageIndex: n,
              pageSize: {
                width: r.width,
                height: r.height,
              },
              lines: Ar(
                n,
                o.map((e, t) => ({
                  text: e,
                  bbox: [0.05, 0.05 + (0.9 * t) / o.length, 0.9, Math.min(0.9 / o.length, 0.03)],
                  confidence: 1,
                })),
              ),
            }));
        } finally {
          t.cleanup();
        }
      }
      if (r.closed) throw Error(`project closed`);
      return a;
    },
    async pageImageUrl(e, t, n, r, i, a) {
      let o = wr(n, t),
        s = Vo(e, t, i, o, r),
        c = qo(e, a),
        l = c.urls.get(s);
      if (l !== void 0) return (c.urls.delete(s), c.urls.set(s, l), l);
      let u = c.pending.get(s);
      if (u) return u;
      let d = (async () => {
        let e = await Jo(c, t, o, i),
          n;
        try {
          n = await Yo(e);
        } finally {
          e.width = e.height = 0;
        }
        let r = URL.createObjectURL(n);
        if (c.closed) throw (URL.revokeObjectURL(r), Error(`project closed`));
        for (c.urls.set(s, r); c.urls.size > Ho;) {
          let e = c.urls.entries().next().value;
          if (!e) break;
          (c.urls.delete(e[0]), URL.revokeObjectURL(e[1]));
        }
        return r;
      })();
      c.pending.set(s, d);
      try {
        return await d;
      } finally {
        c.pending.delete(s);
      }
    },
    async renderRegion(e, t, n, r, i) {
      let a = wr(r, t),
        o = await (await qo(e, i).doc).getPage(t + 1),
        s,
        c;
      try {
        let e = o.getViewport({
          scale: r.ocrScale,
        });
        ((s = document.createElement(`canvas`)),
          (s.width = Math.ceil(e.width)),
          (s.height = Math.ceil(e.height)),
          await o.render({
            canvas: s,
            canvasContext: s.getContext(`2d`),
            viewport: e,
          }).promise);
        let { sx: t, sy: i, sw: l, sh: u } = Bo(n, a, s.width, s.height);
        ((c = document.createElement(`canvas`)),
          (c.width = Math.max(1, Math.round(l))),
          (c.height = Math.max(1, Math.round(u))),
          c.getContext(`2d`).drawImage(s, t, i, l, u, 0, 0, c.width, c.height));
        let d = c.toDataURL(`image/jpeg`, 0.9);
        return d.slice(d.indexOf(`,`) + 1);
      } finally {
        (s && (s.width = s.height = 0), c && (c.width = c.height = 0), o.cleanup());
      }
    },
    closeProject(e) {
      let t = Ko.get(e);
      if (t) {
        ((t.closed = !0), Ko.delete(e));
        for (let e of t.urls.values()) URL.revokeObjectURL(e);
        t.doc.then((e) => e.loadingTask.destroy()).catch(() => { });
      }
    },
  },
  Qo = [
    `TRIAL_EXHAUSTED`,
    `TRIAL_UNAVAILABLE`,
    `TRIAL_RECONCILIATION_REQUIRED`,
    `INVALID_LICENSE`,
    `LICENSE_REVOKED`,
    `LICENSE_VERSION_MISMATCH`,
    `DEVICE_LIMIT_REACHED`,
    `DEVICE_MISMATCH`,
    `LICENSE_STORAGE_ERROR`,
    `LICENSE_CONFIGURATION_ERROR`,
    `LICENSE_BUSY`,
    `RATE_LIMITED`,
    `NOT_APPLICABLE`,
  ];
function $o(e) {
  if (!e || typeof e != `object`) return !1;
  let t = e;
  return (
    typeof t.code == `string` &&
    Qo.includes(t.code) &&
    typeof t.message == `string` &&
    t.message.length > 0 &&
    t.message.length <= 4096
  );
}
function es(e) {
  return $o(e)
    ? {
      code: e.code,
      message: e.message,
    }
    : {
      code: `TRIAL_UNAVAILABLE`,
      message: `The native licensing service could not complete the request. Restart eBook Craft and try again.`,
    };
}
async function ts(e, t) {
  try {
    return await q(e, t);
  } catch (e) {
    throw es(e);
  }
}
var ns = {
  getStatus() {
    return jr()
      ? ts(`license_get_status`)
      : Promise.resolve({
        kind: `not_applicable`,
      });
  },
  refreshTrial() {
    return jr()
      ? ts(`license_refresh_trial`)
      : Promise.resolve({
        kind: `not_applicable`,
      });
  },
  activate(e) {
    return jr()
      ? ts(`license_activate`, {
        licenseKey: e,
      })
      : Promise.resolve({
        kind: `not_applicable`,
      });
  },
  listActivations(e) {
    return jr()
      ? ts(`license_list_activations`, {
        licenseKey: e ?? null,
      })
      : Promise.reject({
        code: `NOT_APPLICABLE`,
        message: `Windows licensing does not apply in the browser.`,
      });
  },
  deactivate(e, t) {
    return jr()
      ? ts(`license_deactivate`, {
        activationId: e,
        licenseKey: t ?? null,
      })
      : Promise.resolve({
        kind: `not_applicable`,
      });
  },
  purchaseUrl() {
    return jr()
      ? ts(`license_purchase_url`)
      : Promise.reject({
        code: `NOT_APPLICABLE`,
        message: `Windows licensing does not apply in the browser.`,
      });
  },
  onChanged(e) {
    return jr() ? _n(`license://changed`, (t) => e(t.payload)) : Promise.resolve(() => { });
  },
},
  rs = class {
    constructor(e) {
      ((this.dependencies = e),
        (this.active = null),
        (this.pageDone = new Set()),
        (this.pageFailed = new Set()),
        (this.runDone = new Set()));
    }
    async onPageDone(e) {
      return (
        this.pageDone.add(e),
        () => {
          this.pageDone.delete(e);
        }
      );
    }
    async onPageFailed(e) {
      return (
        this.pageFailed.add(e),
        () => {
          this.pageFailed.delete(e);
        }
      );
    }
    async onRunDone(e) {
      return (
        this.runDone.add(e),
        () => {
          this.runDone.delete(e);
        }
      );
    }
    async run(e, t, n) {
      if (this.active) throw Error(`an OCR run is already in progress`);
      if (t.some((e) => !Number.isInteger(e) || e < 0))
        throw Error(`OCR page indexes must be nonnegative integers`);
      let r = [...new Set(t)],
        i = structuredClone(n),
        a = {
          projectId: e,
          cancelled: !1,
        };
      ((this.active = a), this.process(a, r, i));
    }
    async cancel() {
      this.active && (this.active.cancelled = !0);
    }
    cancelProject(e) {
      this.active?.projectId === e && (this.active.cancelled = !0);
    }
    publish(e, t) {
      for (let n of e)
        try {
          n(t);
        } catch (e) {
          console.error(`OCR event subscriber failed`, e);
        }
    }
    async process(e, t, n) {
      let r = [],
        i;
      try {
        for (let a of t) {
          if (e.cancelled) break;
          let t;
          try {
            if (((t = await this.dependencies.render(e.projectId, a, n)), e.cancelled)) break;
            let { width: r, height: i } = t,
              o = await this.dependencies.recognize(t);
            ((t = void 0),
              this.publish(this.pageDone, {
                projectId: e.projectId,
                pageIndex: a,
                pageSize: {
                  width: r,
                  height: i,
                },
                lines: Ar(a, o),
              }));
          } catch (t) {
            if ($o(t)) {
              i = es(t);
              break;
            }
            (r.push(a),
              this.publish(this.pageFailed, {
                projectId: e.projectId,
                pageIndex: a,
                error: t instanceof Error ? t.message : String(t),
              }));
          } finally {
            t = void 0;
          }
        }
      } finally {
        (this.active === e && (this.active = null),
          this.publish(this.runDone, {
            projectId: e.projectId,
            cancelled: !i && e.cancelled,
            failed: r.sort((e, t) => e - t),
            ...(i
              ? {
                blocked: i,
              }
              : {}),
          }));
      }
    }
  },
  is = null,
  as = () =>
  (is ??= Mr.capabilities().then((e) => ({
    canRunOcr: e.available,
    nativeRender: e.nativeRender,
    thaiSupported: e.thaiSupported,
    engine: e.engine,
    unavailableReason: e.unavailableReason,
    importAnyFile: e.engine === `openthai`,
  }))),
  os = {
    oneocr: new rs({
      render: (e, t, n) => Zo.recognitionImage(e, t, n, () => gs.readSourcePdf(e)),
      recognize: ({ width: e, height: t, rgba: n }) => Mr.recognizeImage(e, t, n),
    }),
    openthai: new rs({
      render: (e, t, n) => Zo.recognitionJpeg(e, t, n, () => gs.readSourcePdf(e)),
      recognize: ({ jpegBase64: e }) => Mr.recognizeEncoded(e),
    }),
  },
  ss = (e) => (e === `oneocr` || e === `openthai` ? os[e] : void 0),
  cs = (e) => {
    (os.oneocr.cancelProject(e), os.openthai.cancelProject(e));
  },
  ls = 3145728;
async function us(e, t) {
  if (t.size === 0) throw Error(`The PDF file is empty`);
  for (let n = 0; n < t.size; n += ls) {
    let r = await Ba(t.slice(n, n + ls));
    await Mr.appendSourcePdf(e, r, n === 0);
  }
}
var ds = 8388608;
async function fs(e) {
  let t = await q(`ocr_source_pdf_size`, {
    id: e,
  }),
    n = new Uint8Array(t),
    r = 0;
  for (; r < t;) {
    let i = Math.min(ds, t - r),
      a = new Uint8Array(
        await q(`ocr_read_source_pdf_chunk`, {
          id: e,
          offset: r,
          length: i,
        }),
      );
    if (a.length !== i) throw Error(`The source PDF changed while it was being read`);
    (n.set(a, r), (r += i));
  }
  return n;
}
var ps = (e) =>
  new Promise((t) => {
    let n = document.createElement(`input`);
    ((n.type = `file`),
      (n.accept = e),
      n.addEventListener(`change`, () => t(n.files?.[0] ?? null), {
        once: !0,
      }),
      n.addEventListener(`cancel`, () => t(null), {
        once: !0,
      }),
      n.click());
  });
async function ms(e, t, n) {
  let r = await t(e);
  try {
    let t = await n(e);
    return () => {
      (r(), t());
    };
  } catch (e) {
    throw (r(), e);
  }
}
async function hs(e) {
  let t = await Promise.all([e(os.oneocr), e(os.openthai)]);
  return () => {
    for (let e of t) e();
  };
}
var gs = {
  capabilities: as,
  async pickPdf() {
    if ((await as()).engine === `openthai`) {
      let e = await ps(`application/pdf,.pdf`);
      return e
        ? {
          name: e.name || `scan.pdf`,
          source: e,
        }
        : null;
    }
    let e = await Mr.pickPdf();
    if (!e) return null;
    let t = e.split(/[\\/]/).pop() || `scan.pdf`,
      n = t;
    if (e.startsWith(`file://`))
      try {
        n = decodeURIComponent(t);
      } catch { }
    return {
      name: n,
      source: e,
    };
  },
  async createProject(e, t) {
    let n = await as();
    if (!n.canRunOcr) throw Error(n.unavailableReason ?? `OCR is unavailable`);
    if (typeof t == `string`) {
      if (!ss(n.engine)) return Mr.createProject(e, t);
      await Mr.copySourcePdf(e, t);
    } else
      try {
        await us(e, t);
      } catch (t) {
        throw (await Mr.deleteProject(e).catch(() => { }), t);
      }
    try {
      return await Zo.inspect(e, () => gs.readSourcePdf(e));
    } catch (t) {
      throw (Zo.closeProject(e), await Mr.deleteProject(e).catch(() => { }), t);
    }
  },
  listProjects: () => Mr.listProjects(),
  loadProjectFile: (e) => Mr.loadProjectFile(e),
  saveProjectFile: (e, t, n) => Mr.saveProjectFile(e, t, n),
  async deleteProject(e) {
    (cs(e), Zo.closeProject(e), await Mr.deleteProject(e));
  },
  async importProject(e, t, n, r) {
    if ((await as()).engine === `openthai`) {
      let i = await Ja(t);
      try {
        await q(`ocr_import_project_staged`, {
          id: e,
          token: i,
          projectJson: n,
          metaJson: r,
        });
      } catch (e) {
        throw (await Ya(i), e);
      }
      return;
    }
    let i = await Ba(new Blob([t]));
    await q(`ocr_import_project`, {
      id: e,
      pdfBase64: i,
      projectJson: n,
      metaJson: r,
    });
  },
  async readSourcePdf(e) {
    if ((await as()).engine === `openthai`) return fs(e);
    let t = await q(`ocr_read_source_pdf`, {
      id: e,
    });
    return new Uint8Array(t);
  },
  async pageImageUrl(e, t, n, r, i = 2) {
    return (await as()).nativeRender
      ? Mr.pageImageUrl(e, t, n, r, i)
      : Zo.pageImageUrl(e, t, n, r, i, () => gs.readSourcePdf(e));
  },
  async renderRegion(e, t, n, r) {
    return (await as()).nativeRender
      ? Mr.renderRegion(e, t, n, r)
      : Zo.renderRegion(e, t, n, r, () => gs.readSourcePdf(e));
  },
  closeRender(e) {
    (cs(e), Zo.closeProject(e));
  },
  async run(e, t, n) {
    let r = await as();
    if (!r.canRunOcr) throw Error(r.unavailableReason ?? `OCR is unavailable`);
    let i = ss(r.engine);
    return i ? i.run(e, t, n) : Mr.run(e, t, n);
  },
  async cancel() {
    let e = await as();
    if (!e.canRunOcr) throw Error(e.unavailableReason ?? `OCR is unavailable`);
    let t = ss(e.engine);
    return t ? t.cancel() : Mr.cancel();
  },
  async extractTextLayer(e, t) {
    let n = await as();
    if (!n.canRunOcr) throw Error(n.unavailableReason ?? `OCR is unavailable`);
    return ss(n.engine) ? Zo.extractTextLayer(e, t, () => gs.readSourcePdf(e)) : Mr.extractTextLayer(e, t);
  },
  onPageDone: (e) => ms(e, (e) => hs((t) => t.onPageDone(e)), Mr.onPageDone),
  onPageFailed: (e) => ms(e, (e) => hs((t) => t.onPageFailed(e)), Mr.onPageFailed),
  onRunDone: (e) => ms(e, (e) => hs((t) => t.onRunDone(e)), Mr.onRunDone),
},
  _s = (e) => `${e}:project`,
  vs = (e) => `${e}:pdf`,
  ys = (e) => async () => {
    let t = await G.getOcrProjectFile(vs(e));
    if (!t) throw Error(`source.pdf not found in browser storage`);
    return new Uint8Array(await t.arrayBuffer());
  },
  bs = (e) => Error(`${e} is not available on this platform`);
async function xs(e, t, n) {
  (await G.putOcrProjectFile(_s(e), t), await G.putOcrProjectMeta(JSON.parse(n)));
}
var Ss = {
  async capabilities() {
    return {
      canRunOcr: !1,
      nativeRender: !1,
      thaiSupported: !1,
      engine: null,
    };
  },
  async pickPdf() {
    throw bs(`PDF import`);
  },
  async createProject() {
    throw bs(`PDF import`);
  },
  listProjects: () => G.getOcrProjectMetas(),
  async loadProjectFile(e) {
    let t = await G.getOcrProjectFile(_s(e));
    if (t === void 0) throw Error(`project not found`);
    return t;
  },
  saveProjectFile: xs,
  async deleteProject(e) {
    (Zo.closeProject(e), await G.deleteOcrProjectData(e));
  },
  async importProject(e, t, n, r) {
    await G.importOcrProjectData(
      JSON.parse(r),
      n,
      new Blob([t], {
        type: `application/pdf`,
      }),
    );
  },
  readSourcePdf: (e) => ys(e)(),
  pageImageUrl: (e, t, n, r, i = 2) => Zo.pageImageUrl(e, t, n, r, i, ys(e)),
  renderRegion: (e, t, n, r) => Zo.renderRegion(e, t, n, r, ys(e)),
  closeRender: (e) => Zo.closeProject(e),
  async run() {
    throw bs(`OCR`);
  },
  async cancel() { },
  async extractTextLayer() {
    throw bs(`text extraction`);
  },
  onPageDone: async () => () => { },
  onPageFailed: async () => () => { },
  onRunDone: async () => () => { },
},
  Cs = jr() ? gs : Ss,
  ws = {
    enhance: `light`,
    fingers: !1,
    layout: `single`,
  },
  Ts = {
    available: !1,
    camera: !1,
    mlFlatten: !1,
    fingers: !1,
    pageOutline: !1,
    tools: {
      regionRepair: !1,
      pageGuide: !1,
    },
  };
function Es(e, t, n) {
  return {
    version: 1,
    id: e,
    name: t,
    createdAt: n,
    updatedAt: n,
    settings: {
      ...ws,
    },
    captures: [],
  };
}
function Ds(e) {
  let t = (e) => String(e).padStart(2, `0`);
  return `Scan ${e.getFullYear()}-${t(e.getMonth() + 1)}-${t(e.getDate())} ${t(e.getHours())}.${t(e.getMinutes())}`;
}
function Os(e) {
  return (
    e
      .replace(/[\\/:*?"<>|\u0000-\u001f]+/g, `-`)
      .replace(/\s+/g, ` `)
      .replace(/^[\s.-]+|[\s.]+$/g, ``)
      .trim() || `Scan`
  );
}
var ks = (e) => e === `off` || e === `light` || e === `strong`,
  As = (e) => e === 0 || e === 90 || e === 180 || e === 270,
  js = (e) => typeof e == `number` && Number.isFinite(e) && e >= 0 && e <= 1;
function Ms(e) {
  return Array.isArray(e)
    ? e
      .filter(
        (e) =>
          !!e &&
          typeof e == `object` &&
          js(e.x0) &&
          js(e.y0) &&
          js(e.x1) &&
          js(e.y1) &&
          e.x1 > e.x0 &&
          e.y1 > e.y0,
      )
      .map((e) => ({
        x0: e.x0,
        y0: e.y0,
        x1: e.x1,
        y1: e.y1,
        ...(e.page === 1
          ? {
            page: 1,
          }
          : {}),
      }))
    : [];
}
var Ns = (e) => +(e.page === 1);
function Ps(e) {
  return e % 180 == 0 ? `x` : `y`;
}
function Fs(e, t) {
  return (((e + t) % 360) + 360) % 360;
}
function Is(e) {
  let t = {
    enhance: ks(e.settings?.enhance) ? e.settings.enhance : ws.enhance,
    fingers: e.settings?.fingers === !0,
    layout: e.settings?.layout === `spread` ? `spread` : `single`,
  },
    n = (e.captures ?? []).map((e) => {
      let t = e.overrides,
        n = e.layout === `spread`,
        r;
      if (t) {
        let e = {};
        (t.quad && (e.quad = t.quad),
          ks(t.enhance) && (e.enhance = t.enhance),
          As(t.rotate) && t.rotate !== 0 && (e.rotate = t.rotate),
          t.flatten === `off` && (e.flatten = `off`),
          typeof t.fingers == `boolean` && (e.fingers = t.fingers),
          n && js(t.gutter) && (e.gutter = t.gutter));
        let i = Ms(t.repairRegions);
        (i.length > 0 && (e.repairRegions = i), (r = Object.keys(e).length > 0 ? e : void 0));
      }
      let i = Array.isArray(e.pages) ? e.pages : [],
        a = {
          file: e.file,
          status: e.status === `processing` ? (i.length > 0 ? `done` : `pending`) : e.status,
          pages: i,
          rev: typeof e.rev == `number` ? e.rev : 0,
          addedAt: typeof e.addedAt == `number` ? e.addedAt : 0,
        };
      if (
        (e.error && a.status === `failed` && (a.error = e.error),
          n && (a.layout = `spread`),
          r && (a.overrides = r),
          Array.isArray(e.warnings))
      ) {
        let t = e.warnings.filter((e) => typeof e == `string`);
        t.length > 0 && (a.warnings = t);
      }
      return a;
    });
  return {
    ...e,
    settings: t,
    captures: n,
  };
}
function Ls(e, t) {
  let n = t.overrides,
    r = t.layout ?? `single`,
    i = {
      quad: n?.quad,
      enhance: n?.enhance ?? e.settings.enhance,
      rotate: n?.rotate ?? 0,
      flatten: n?.flatten ?? `auto`,
      fingers: n?.fingers ?? e.settings.fingers,
      repairRegions: n?.repairRegions ?? [],
      layout: r,
    };
  return (r === `spread` && n?.gutter !== void 0 && (i.gutter = n.gutter), i);
}
function Rs(e, t) {
  let n = new Set(t);
  return e.captures
    .filter((e) => n.has(e.file))
    .map((t) => ({
      file: t.file,
      settings: Ls(e, t),
    }));
}
function zs(e) {
  return e.captures.flatMap((e) => (e.status === `done` ? e.pages : []));
}
function Bs(e, t) {
  return e.captures.findIndex((e) => e.file === t) + 1;
}
function Vs(e) {
  return e.status === `done` && e.pages.length > 0 ? e.pages.length : e.layout === `spread` ? 2 : 1;
}
function Hs(e) {
  return e.captures.reduce((e, t) => e + Vs(t), 0);
}
function Us(e, t) {
  let n = 1;
  for (let r of e.captures) {
    let e = Vs(r);
    if (r.file === t)
      return {
        first: n,
        count: e,
      };
    n += e;
  }
  return {
    first: 0,
    count: 0,
  };
}
function Ws(e) {
  return e.count > 1 ? `${e.first}–${e.first + e.count - 1}` : `${e.first}`;
}
function Gs(e, t = !1) {
  let n = e.count > 1 ? `Pages` : `Page`;
  return `${t ? n.toLowerCase() : n} ${Ws(e)}`;
}
function Ks(e, t) {
  let n = e.captures.findIndex((e) => e.file === t);
  return n < 0 ? (e.captures[0]?.file ?? null) : (e.captures[n + 1]?.file ?? e.captures[n - 1]?.file ?? null);
}
function qs(e) {
  return e.captures
    .filter((e) => e.overrides?.enhance === void 0 || e.overrides?.fingers === void 0)
    .map((e) => e.file);
}
function Js(e) {
  let t = (t) => e.captures.filter((e) => e.status === t).length;
  return {
    total: e.captures.length,
    done: t(`done`),
    processing: t(`processing`),
    pending: t(`pending`),
    failed: t(`failed`),
  };
}
function Ys(e, t, n) {
  return {
    ...e,
    captures: e.captures.map((e) => (e.file === t ? n(e) : e)),
  };
}
function Xs(e, t, n, r, i = []) {
  return Ys(e, t, (e) => {
    let { warnings: t, ...a } = e,
      o = {
        ...a,
        status: `done`,
        pages: n,
        error: void 0,
        rev: Math.max(e.rev + 1, r),
      };
    return (i.length > 0 && (o.warnings = [...i]), o);
  });
}
function Zs(e, t, n) {
  return Ys(e, t, (e) => ({
    ...e,
    status: `failed`,
    error: n,
  }));
}
function Qs(e, t) {
  let n = new Set(t);
  return {
    ...e,
    captures: e.captures.map((e) =>
      n.has(e.file)
        ? {
          ...e,
          status: `processing`,
          error: void 0,
        }
        : e,
    ),
  };
}
function $s(e, t) {
  let n = new Set(t);
  return n.size === 0
    ? e
    : {
      ...e,
      captures: e.captures.map((e) =>
        n.has(e.file) && e.status === `processing`
          ? {
            ...e,
            status: e.pages.length > 0 ? `done` : `pending`,
          }
          : e,
      ),
    };
}
function ec(e, t, n) {
  let r =
    e.settings.layout === `spread`
      ? {
        layout: `spread`,
      }
      : {};
  return {
    ...e,
    captures: [
      ...e.captures,
      ...t.map((e) => ({
        file: e,
        status: `pending`,
        pages: [],
        rev: 0,
        addedAt: n,
        ...r,
      })),
    ],
  };
}
function tc(e, t, n, r) {
  return t === n || e.captures.some((e) => e.file === n) || !e.captures.some((e) => e.file === t)
    ? e
    : Ys(e, t, (e) => {
      let { quad: t, gutter: i, repairRegions: a, ...o } = e.overrides ?? {},
        s = {
          file: n,
          status: `pending`,
          pages: [],
          rev: 0,
          addedAt: r,
        };
      return (
        e.layout === `spread` && (s.layout = `spread`),
        Object.keys(o).length > 0 && (s.overrides = o),
        s
      );
    });
}
function nc(e, t) {
  let n = new Set(e.captures.map((e) => e.file));
  return t.filter((e) => !n.has(e));
}
function rc(e, t, n) {
  let r = e.captures.findIndex((e) => e.file === t),
    i = r + n;
  if (r < 0 || i < 0 || i >= e.captures.length) return e;
  let a = [...e.captures];
  return (
    ([a[r], a[i]] = [a[i], a[r]]),
    {
      ...e,
      captures: a,
    }
  );
}
function ic(e, t) {
  return {
    ...e,
    captures: e.captures.filter((e) => e.file !== t),
  };
}
var ac = (e, t) => e === t || (!!e && !!t && e.every((e, n) => e[0] === t[n][0] && e[1] === t[n][1]));
function oc(e, t) {
  return (
    !ac(e?.quad, t?.quad) ||
    (e?.flatten ?? `auto`) !== (t?.flatten ?? `auto`) ||
    (e?.rotate ?? 0) !== (t?.rotate ?? 0) ||
    e?.gutter !== t?.gutter
  );
}
function sc(e, t) {
  if (!t?.repairRegions || !oc(e, t) || e?.repairRegions !== t.repairRegions) return t;
  let { repairRegions: n, ...r } = t;
  return Object.keys(r).length > 0 ? r : void 0;
}
function cc(e, t, n) {
  return Ys(e, t, (e) => ({
    ...e,
    overrides: sc(e.overrides, n),
  }));
}
function lc(e, t, n) {
  return Ys(e, t, (e) => {
    if ((e.layout ?? `single`) === n) return e;
    let { layout: t, overrides: r, ...i } = e,
      { quad: a, gutter: o, repairRegions: s, ...c } = r ?? {},
      l = {
        ...i,
      };
    return (n === `spread` && (l.layout = `spread`), Object.keys(c).length > 0 && (l.overrides = c), l);
  });
}
function uc(e, t, n, r) {
  let i = e.captures.find((e) => e.file === t);
  if (!i) return e;
  let a = r;
  if ((i.layout ?? `single`) !== n && r?.repairRegions) {
    let { repairRegions: e, ...t } = r;
    a = Object.keys(t).length > 0 ? t : void 0;
  }
  return cc(lc(e, t, n), t, a);
}
function dc(e, t, n) {
  return Ys(e, t, (e) => {
    let { rotate: t = 0, ...r } = e.overrides ?? {},
      { gutter: i, ...a } = r,
      o = Ps(t) === Ps(n) ? r : a,
      s =
        n === 0
          ? o
          : {
            ...o,
            rotate: n,
          },
      c = sc(e.overrides, s);
    return {
      ...e,
      overrides: c && Object.keys(c).length > 0 ? c : void 0,
    };
  });
}
function fc(e) {
  return e < 1024
    ? `${e} B`
    : e < 1048576
      ? `${Math.round(e / 1024)} KB`
      : e < 1024 ** 3
        ? `${parseFloat((e / 1024 ** 2).toFixed(1))} MB`
        : `${parseFloat((e / 1024 ** 3).toFixed(2))} GB`;
}
var pc = [`jpg`, `jpeg`, `png`, `heic`, `heif`],
  mc = (e, t) =>
    new Promise((n) => {
      let r = document.createElement(`input`);
      ((r.type = `file`),
        (r.accept = e),
        (r.multiple = t),
        r.addEventListener(`change`, () => n(Array.from(r.files ?? [])), {
          once: !0,
        }),
        r.addEventListener(`cancel`, () => n([]), {
          once: !0,
        }),
        r.click());
    });
async function hc(e, t) {
  let n = await mn({
    multiple: t,
    filters: [
      {
        name: `Photos`,
        extensions: pc,
      },
    ],
  }),
    r = Array.isArray(n) ? n : typeof n == `string` ? [n] : [];
  return r.length === 0
    ? {
      stored: [],
      errors: [],
    }
    : {
      stored: await q(`scan_import_captures`, {
        id: e,
        paths: r,
      }),
      errors: [],
    };
}
async function gc(e, t) {
  let n = await mc(`image/jpeg,image/png`, t),
    r = {
      stored: [],
      errors: [],
    };
  for (let t of n)
    try {
      let n = await Ja(t);
      r.stored.push(
        await q(`scan_import_staged`, {
          id: e,
          token: n,
          name: t.name || `photo.jpg`,
        }),
      );
    } catch (e) {
      r.errors.push(String(e));
    }
  return r;
}
var _c = {
  async capabilities() {
    if (!jr())
      return {
        ...Ts,
      };
    try {
      let e = await q(`scan_capabilities`);
      return {
        ...Ts,
        ...e,
        tools: {
          ...Ts.tools,
          ...(e.tools ?? {}),
        },
      };
    } catch {
      return {
        ...Ts,
      };
    }
  },
  async pickAndImport(e, t) {
    return (await Ga()) ? gc(e, t.multiple) : hc(e, t.multiple);
  },
  createProject(e) {
    return q(`scan_create_project`, {
      id: e,
    });
  },
  saveProjectFile(e, t, n) {
    return q(`scan_save_project_file`, {
      id: e,
      projectJson: t,
      metaJson: n,
    });
  },
  loadProjectFile(e) {
    return q(`scan_load_project_file`, {
      id: e,
    });
  },
  listProjects() {
    return q(`scan_list_projects`);
  },
  deleteProject(e) {
    return q(`scan_delete_project`, {
      id: e,
    });
  },
  projectStats(e) {
    return q(`scan_project_stats`, {
      id: e,
    });
  },
  deleteCaptures(e) {
    return q(`scan_delete_captures`, {
      id: e,
    });
  },
  deleteCapture(e, t) {
    return q(`scan_delete_capture`, {
      id: e,
      file: t,
    });
  },
  async detectQuad(e, t) {
    return (
      (await q(`scan_detect_quad`, {
        projectId: e,
        file: t,
      })) ?? null
    );
  },
  async detectSplit(e, t, n) {
    let r = await q(`scan_detect_split`, {
      projectId: e,
      file: t,
      rotate: n,
    });
    return !r || typeof r.gutter != `number`
      ? null
      : {
        gutter: r.gutter,
        found: r.found === !0,
        quad: r.quad ?? null,
      };
  },
  process(e, t) {
    return q(`scan_process`, {
      projectId: e,
      jobs: t,
    });
  },
  cancel() {
    return q(`scan_cancel`);
  },
  startCapture(e, t = {}) {
    return q(`scan_capture_start`, {
      projectId: e,
      retakeOf: t.retakeOf ?? null,
      spread: t.spread === !0,
    });
  },
  listCaptures(e) {
    return q(`scan_list_captures`, {
      id: e,
    });
  },
  onCaptureAdded(e) {
    return _n(`scan://capture-added`, (t) => e(t.payload));
  },
  onCaptureSessionEnded(e) {
    return _n(`scan://capture-session-ended`, (t) => e(t.payload));
  },
  proposeRepair(e, t) {
    return q(`scan_propose_repair`, {
      projectId: e,
      page: t,
    });
  },
  async exportPdf(e, t, n) {
    if (await Ga()) {
      let r = qa();
      try {
        await q(`scan_assemble_pdf_staged`, {
          projectId: e,
          pages: t,
          token: r,
        });
      } catch (e) {
        throw (await Ya(r), e);
      }
      return Za(r, n);
    }
    let r = await q(`scan_assemble_pdf`, {
      projectId: e,
      pages: t,
    });
    return Qa(
      new Blob([r], {
        type: `application/pdf`,
      }),
      n,
    );
  },
  sendToOcr(e, t, n) {
    return q(`scan_send_to_ocr`, {
      scanProjectId: e,
      pages: t,
      ocrProjectId: n,
    });
  },
  onCaptureDone(e) {
    return _n(`scan://capture-done`, (t) => e(t.payload));
  },
  onCaptureFailed(e) {
    return _n(`scan://capture-failed`, (t) => e(t.payload));
  },
  onRunDone(e) {
    return _n(`scan://run-done`, (t) => e(t.payload));
  },
},
  vc =
    typeof navigator < `u` && /Android/i.test(navigator.userAgent)
      ? `http://scanpage.localhost`
      : `scanpage://localhost`;
function yc(e, t, n, r) {
  return `${vc}/${e}/${t}/${n}?v=${r}`;
}
function bc() {
  let [e, t] = (0, React.useState)({
    canRunOcr: !1,
    nativeRender: !1,
    thaiSupported: !1,
    engine: null,
  }),
    [n, r] = (0, React.useState)(Ts),
    [i, a] = (0, React.useState)(!1),
    [o, s] = (0, React.useState)(!1);
  return (
    (0, React.useEffect)(() => {
      Cs.capabilities().then(t);
    }, []),
    (0, React.useEffect)(() => {
      _c.capabilities().then(r);
    }, []),
    (0, React.useEffect)(() => {
      (Wa().then(a), Ga().then(s));
    }, []),
    {
      ocrCaps: e,
      scanCaps: n,
      isApple: i,
      isAndroid: o,
    }
  );
}
function xc() {
  let [e, t] = (0, React.useState)(null),
    [n, r] = (0, React.useState)(!1),
    [i, a] = (0, React.useState)(null),
    o = (0, React.useRef)(null),
    s = (0, React.useRef)(!1),
    c = (0, React.useRef)(!0),
    l = (0, React.useRef)(0),
    u = (0, React.useRef)(null),
    d = (0, React.useRef)(null),
    f = (0, React.useCallback)((e) => {
      (l.current++, (o.current = e), c.current && (t(e), a(`error` in e ? (e.error ?? null) : null)));
    }, []);
  (0, React.useEffect)(() => {
    c.current = !0;
    let e = !1,
      t;
    ns.onChanged((t) => {
      e || f(t);
    })
      .then((n) => {
        e ? n() : (t = n);
      })
      .catch((t) => {
        e || a(es(t));
      });
    let n = l.current,
      r = u.current ?? ns.getStatus();
    return (
      (u.current = r),
      r
        .then((t) => {
          !e && l.current === n && f(t);
        })
        .catch((t) => {
          !e &&
            l.current === n &&
            f({
              kind: `invalid`,
              error: es(t),
            });
        }),
      () => {
        ((e = !0), (c.current = !1), t?.());
      }
    );
  }, [f]);
  let p = (0, React.useCallback)(async (e, t) => {
    if (s.current)
      throw {
        code: `LICENSE_BUSY`,
        message: `Another license operation is in progress. Try again when it finishes.`,
      };
    ((s.current = !0), c.current && (r(!0), a(null)));
    try {
      let n = await e();
      return (c.current && t?.(n), n);
    } catch (e) {
      let t = es(e);
      throw (c.current && a(t), t);
    } finally {
      ((s.current = !1), c.current && r(!1));
    }
  }, []);
  return {
    status: e,
    busy: n,
    error: i,
    refresh: (0, React.useCallback)(() => {
      if (d.current) return d.current;
      let e = p(async () => {
        let e = o.current ?? (await (u.current ?? ns.getStatus()));
        return e.kind === `licensed` || e.kind === `not_applicable` ? e : ns.refreshTrial();
      }, f);
      d.current = e;
      let t = () => {
        d.current === e && (d.current = null);
      };
      return (e.then(t, t), e);
    }, [p, f]),
    activate: (0, React.useCallback)((e) => p(() => ns.activate(e), f), [p, f]),
    listActivations: (0, React.useCallback)((e) => p(() => ns.listActivations(e)), [p]),
    deactivate: (0, React.useCallback)((e, t) => p(() => ns.deactivate(e, t), f), [p, f]),
    buy: (0, React.useCallback)(
      () =>
        p(async () => {
          throw new Error(offlineLinkTitle);
        }),
      [p],
    ),
  };
}
var Sc = `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900`,
  Cc = `rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed ${Sc}`,
  wc = `button:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]`,
  LicenseModal = ({
    isOpen: e,
    onClose: t,
    status: n,
    busy: r,
    onActivate: i,
    onBuy: a,
    onRefresh: o,
    onListActivations: s,
    onDeactivate: c,
  }) => {
    let l = (0, React.useId)(),
      u = (0, React.useId)(),
      d = (0, React.useId)(),
      f = (0, React.useRef)(null),
      p = (0, React.useRef)(null),
      m = (0, React.useRef)(null),
      h = (0, React.useRef)(null),
      g = (0, React.useRef)(0),
      _ = (0, React.useRef)(!1),
      [v, y] = (0, React.useState)(!1),
      [b, x] = (0, React.useState)(``),
      [S, C] = (0, React.useState)(null),
      [w, T] = (0, React.useState)(null),
      [E, D] = (0, React.useState)(null),
      O = r || v,
      k = n?.kind !== `not_applicable`,
      A = e && k;
    ((0, React.useLayoutEffect)(() => {
      if (((g.current += 1), (_.current = !1), y(!1), !A)) {
        (x(``), C(null), T(null), D(null));
        return;
      }
      let e = document.activeElement instanceof HTMLElement ? document.activeElement : null,
        t = requestAnimationFrame(() => {
          let e = m.current;
          e && !e.disabled ? e.focus() : f.current?.querySelector(`button`)?.focus();
        });
      return () => {
        ((g.current += 1), cancelAnimationFrame(t), e?.isConnected && e.focus());
      };
    }, [A]),
      (0, React.useEffect)(() => {
        if (!E) return;
        let e = requestAnimationFrame(() => p.current?.querySelector(`button`)?.focus());
        return () => cancelAnimationFrame(e);
      }, [E]));
    let j = () => {
      (D(null),
        requestAnimationFrame(() => {
          let e = h.current;
          e && !e.disabled ? e.focus() : f.current?.querySelector(`button`)?.focus();
        }));
    },
      M = async (e) => {
        if (r || _.current) return;
        ((_.current = !0), y(!0), C(null));
        let t = g.current;
        try {
          await e();
        } catch (e) {
          t === g.current && C(es(e));
        } finally {
          t === g.current && ((_.current = !1), y(!1));
        }
      },
      N = () => {
        let e = b.trim();
        if (!e) return;
        let t = g.current;
        M(async () => {
          let n = await i(e);
          t === g.current && n.kind === `licensed` && (x(``), T(null));
        });
      },
      P = () => {
        let e = g.current;
        M(async () => {
          let t = await s(b.trim() || void 0);
          e === g.current && T(t);
        });
      },
      F = () => {
        if (!E || O) return;
        let e = E,
          t = b.trim() || void 0,
          n = g.current;
        (j(),
          M(async () => {
            (await c(e.activationId, t),
              n === g.current && T((t) => t?.filter((t) => t.activationId !== e.activationId) ?? null));
          }));
      },
      I = (e) => {
        if ((e.stopPropagation(), e.key === `Escape`)) (e.preventDefault(), E ? j() : t());
        else if (e.key === `Tab`) {
          let t = E ? p.current : f.current,
            n = Array.from(t?.querySelectorAll(wc) ?? []).filter((e) => e.getClientRects().length > 0),
            r = n[0],
            i = n[n.length - 1];
          r
            ? e.shiftKey && (document.activeElement === r || !n.includes(document.activeElement))
              ? (e.preventDefault(), i.focus())
              : e.shiftKey ||
              (document.activeElement !== i && n.includes(document.activeElement)) ||
              (e.preventDefault(), r.focus())
            : (e.preventDefault(), t?.focus());
        }
      },
      L = n?.kind === `trial` ? n : null,
      R = n?.kind === `licensed` ? n : null,
      z = n?.kind === `invalid` ? n.error : L?.error,
      ee = S ?? z,
      B = L?.used === L?.limit && L?.remaining === 0;
    return (
      <ModalShell isOpen={A} maxWidth="sm:max-w-xl" zIndex="z-90" onDismiss={t}>
        <div
          ref={f}
          role="dialog"
          aria-modal="true"
          aria-labelledby={l}
          tabIndex={-1}
          onKeyDown={I}
          onKeyUp={(e) => e.stopPropagation()}
          className="flex h-full min-h-0 flex-col overflow-hidden sm:h-auto sm:max-h-[90vh] outline-none"
        >
          <header className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-800 px-5 py-4">
            <h2 id={l} className="flex items-center gap-2 text-lg font-semibold text-white">
              <KeyRoundIcon size={20} className="text-indigo-400" aria-hidden="true" />
              License
            </h2>
            <button
              type="button"
              onClick={t}
              aria-label="Close license"
              className={`rounded-md p-2 text-slate-400 hover:bg-slate-800 hover:text-white ${Sc}`}
            >
              <XIcon size={20} aria-hidden="true" />
            </button>
          </header>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5 text-sm text-slate-300">
            <section aria-label="OCR entitlement" className="space-y-3">
              {R ? (
                <>
                  <h3 className="text-base font-semibold text-white">V4 lifetime license active</h3>
                  <p>Works offline on this device</p>
                  <p className="font-mono text-slate-400">
                    {`Key ending ···· `}
                    {R.keyHint}
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-base font-semibold text-white">
                    {L?.remaining == null
                      ? `Connect to check trial pages`
                      : `${L.remaining} / ${L.limit} OCR pages remaining`}
                  </h3>
                  {L?.remaining != null && (
                    <meter
                      aria-label="Trial OCR pages remaining"
                      min={0}
                      max={L.limit}
                      value={L.remaining}
                      className={`block h-3 w-full [&::-webkit-meter-bar]:border-0 [&::-webkit-meter-bar]:bg-slate-800 [&::-webkit-meter-bar]:bg-none [&::-webkit-meter-optimum-value]:bg-indigo-500 [&::-webkit-meter-optimum-value]:bg-none`}
                    />
                  )}
                  {L && !L.online && (
                    <p className="text-slate-400">
                      {L.remaining === null
                        ? `The trial requires an internet connection.`
                        : `Offline — showing the last checked balance. Connect and refresh before starting trial OCR.`}
                    </p>
                  )}
                  {B && ee?.code !== `TRIAL_EXHAUSTED` && (
                    <p className="text-amber-200">
                      Trial complete — activate a license to OCR more pages. Editing and export remain
                      available.
                    </p>
                  )}
                  {L && L.reserved > 0 && (
                    <p className="text-amber-200">
                      {L.reserved}
                      {` `}
                      {L.reserved === 1 ? `page is` : `pages are`}
                      {` held by unfinished or unconfirmed OCR operations and excluded from the remaining balance. Connect and refresh to reconcile them. If they stay held, contact seller support; reinstalling does not reset the trial.`}
                    </p>
                  )}
                </>
              )}
              <p className="text-xs leading-relaxed text-slate-400">
                Windows · Version 4.x · 2 devices · One-time purchase
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                Perpetual OCR use for Version 4.x on two activated Windows installations. Version 5 is not
                included. Online activation is required; paid OCR then works offline indefinitely. This
                entitlement does not change document ownership or OCR hardware support.
              </p>
            </section>
            {ee && (
              <div
                role="alert"
                className="space-y-2 break-words rounded-lg border border-amber-800/60 bg-amber-950/20 p-3 text-amber-200"
              >
                <p>{ee.message}</p>
                {ee.code === `DEVICE_LIMIT_REACHED` && (
                  <p>
                    Use Manage devices with the key you entered to free an old slot, then activate this
                    device.
                  </p>
                )}
              </div>
            )}
            <form
              onSubmit={(e) => {
                (e.preventDefault(), N());
              }}
              className="space-y-3"
            >
              <label htmlFor={u} className="block font-medium text-slate-200">
                License key
              </label>
              <input
                ref={m}
                id={u}
                type="text"
                value={b}
                onChange={(e) => {
                  (x(e.target.value), T(null), C(null));
                }}
                disabled={O}
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={!1}
                placeholder="EC4-…"
                className={`w-full min-w-0 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 font-mono text-sm text-white placeholder:text-slate-500 disabled:opacity-50 ${Sc}`}
              />
              <div className="flex flex-wrap gap-2">
                <button
                  type="submit"
                  disabled={O || !b.trim()}
                  className={`rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed ${Sc}`}
                >
                  Activate license
                </button>
                <button
                  type="button"
                  disabled={O}
                  onClick={() => {
                    M(a);
                  }}
                  className={Cc}
                >
                  Buy license
                </button>
              </div>
              <p className="text-xs leading-relaxed text-slate-400">
                After checkout, copy or download your key and paste it here. Keep a backup: license keys are
                not emailed automatically. Lost-key recovery is seller-assisted.
              </p>
            </form>
            <div className="flex flex-wrap gap-2">
              {!R && (
                <button
                  type="button"
                  disabled={O}
                  onClick={() => {
                    M(async () => {
                      await o();
                    });
                  }}
                  className={`inline-flex items-center gap-2 ${Cc}`}
                >
                  <RefreshCwIcon size={14} aria-hidden="true" />
                  Refresh trial status
                </button>
              )}
              <button ref={h} type="button" disabled={O || (!R && !b.trim())} onClick={P} className={Cc}>
                Manage devices
              </button>
            </div>
            {v && (
              <p role="status" className="text-xs text-slate-400">
                Contacting the licensing service… You can close this dialog and keep editing.
              </p>
            )}
            {w !== null && (
              <section aria-label="Activated devices" className="space-y-3 border-t border-slate-800 pt-4">
                <h3 className="font-medium text-white">
                  {`Activated Windows devices · `}
                  {w.length}
                  {` / 2`}
                </h3>
                {w.length === 0 && (
                  <p className="text-slate-400">
                    No active devices. Enter your key and activate this device when ready.
                  </p>
                )}
                <ul className="space-y-2">
                  {w.map((e) => (
                    <li
                      className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3"
                      key={e.activationId}
                    >
                      <div className="min-w-0 space-y-1">
                        <p className="font-mono text-slate-200">
                          {`Device ···· `}
                          {e.deviceHint}
                        </p>
                        <p className="text-xs text-slate-400">
                          {e.current ? `This device · ` : ``}
                          {`Activated `}
                          {new Date(e.createdAt * 1e3).toLocaleDateString()}
                        </p>
                      </div>
                      <button type="button" disabled={O} onClick={() => D(e)} className={Cc}>
                        Deactivate
                        <span className="sr-only">
                          {` device `}
                          {e.deviceHint}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
                <p className="text-xs leading-relaxed text-slate-400">
                  Deactivation frees an online activation slot. An old offline copy cannot be remotely
                  disabled and may continue to work with its existing certificate.
                </p>
              </section>
            )}
            <p className="border-t border-slate-800 pt-4 text-xs leading-relaxed text-slate-400">
              The 50-page trial is shared across all projects on this Windows installation. Each successful
              OCR operation counts, including reruns and successful blank pages. Failed OCR does not count.
              Image embedding, crop selection, previews and embedded-text extraction do not use trial pages.
              Editing and export always remain available.
            </p>
          </div>
          <footer className="flex shrink-0 justify-end border-t border-slate-800 px-5 py-3">
            <button type="button" onClick={t} className={Cc}>
              Close
            </button>
          </footer>
          {E && (
            <div
              ref={p}
              role="alertdialog"
              aria-modal="true"
              aria-labelledby={d}
              tabIndex={-1}
              className={`outline-none [&_button]:focus-visible:outline-2 [&_button]:focus-visible:outline-indigo-500 [&_button]:focus-visible:outline-offset-2`}
            >
              <span id={d} className="sr-only">
                Confirm device deactivation
              </span>
              {(0, recoveredJsx.jsx)(na, {
                isOpen: !0,
                onClose: j,
                onConfirm: F,
                title: E.current ? `Deactivate this device?` : `Deactivate this other device?`,
                message: E.current
                  ? `This device’s paid OCR is disabled before the online request is sent, including if the connection fails. Editing and export remain available. Deactivation frees a slot, but other offline copies cannot be remotely disabled.`
                  : `Free the activation slot for device ${E.deviceHint}? An old offline copy cannot be remotely disabled and may keep using its existing certificate.`,
                confirmText: `Deactivate`,
                cancelText: `Cancel`,
              })}
            </div>
          )}
        </div>
      </ModalShell>
    );
  };
function Ec(e, t) {
  let [n, r] = (0, React.useState)(e);
  return (
    (0, React.useEffect)(() => {
      let t = window.setTimeout(() => r(e), 500);
      return () => window.clearTimeout(t);
    }, [e]),
    {
      currentStats: (0, React.useMemo)(
        () =>
          t
            ? Qt(t.content)
            : {
              words: 0,
              characters: 0,
            },
        [t],
      ),
      bookStats: (0, React.useMemo)(() => {
        let e = 0,
          t = 0;
        for (let r of n) {
          let n = Qt(r.content);
          ((e += n.words), (t += n.characters));
        }
        return {
          words: e,
          characters: t,
        };
      }, [n]),
    }
  );
}
function Dc({
  activeChapterId: e,
  chapters: t,
  previewChapterId: n,
  setPreviewChapterId: r,
  syncState: i,
  setSyncState: a,
}) {
  ((0, React.useEffect)(() => {
    e && r(e);
  }, [e, r]),
    (0, React.useEffect)(() => {
      a((t) => (t?.source === `search` && t.chapterId === e ? t : null));
    }, [e, a]),
    (0, React.useEffect)(() => {
      !t.find((e) => e.id === n) && t.length > 0 && r(t[0].id);
    }, [t, n, r]));
  let o = (0, React.useCallback)(
    (t) => {
      e !== null &&
        a({
          line: t,
          source: `editor`,
          timestamp: Date.now(),
        });
    },
    [e, a],
  ),
    s = (0, React.useCallback)(
      (t) => {
        e !== null &&
          a({
            line: t,
            source: `preview`,
            timestamp: Date.now(),
          });
      },
      [e, a],
    );
  return {
    editorSyncRequest: (0, React.useMemo)(
      () =>
        e !== null && i && i.source !== `editor`
          ? {
            line: i.line,
            timestamp: i.timestamp,
            selection: i.selection,
          }
          : null,
      [e, i],
    ),
    previewSyncRequest: (0, React.useMemo)(
      () =>
        e !== null && i?.source === `editor`
          ? {
            line: i.line,
            timestamp: i.timestamp,
          }
          : null,
      [e, i],
    ),
    handleEditorLineChange: o,
    handlePreviewLineSelect: s,
  };
}
var Oc = 50;
function kc({ stateRef: e, setState: t, setToastMessage: n, bumpEditorVersion: r }) {
  let i = (0, React.useRef)({
    past: [],
    future: [],
  }),
    [a, o] = (0, React.useState)(0),
    s = (0, React.useCallback)(
      (t) => {
        let n = i.current;
        (n.past.push({
          label: t,
          snapshot: e.current,
        }),
          n.past.length > Oc && n.past.shift(),
          (n.future = []),
          o((e) => e + 1));
      },
      [e],
    ),
    c = (0, React.useCallback)(() => {
      ((i.current = {
        past: [],
        future: [],
      }),
        o((e) => e + 1));
    }, []),
    l = (0, React.useCallback)(() => {
      i.current.future.length > 0 && ((i.current.future = []), o((e) => e + 1));
    }, []),
    u = (0, React.useCallback)(() => {
      let a = i.current;
      if (a.past.length === 0) return;
      let s = a.past.pop();
      (a.future.push({
        label: s.label,
        snapshot: e.current,
      }),
        t(s.snapshot),
        r(),
        o((e) => e + 1),
        n(`Undid: ${s.label}`));
    }, [e, t, n, r]),
    d = (0, React.useCallback)(() => {
      let a = i.current;
      if (a.future.length === 0) return;
      let s = a.future.pop();
      (a.past.push({
        label: s.label,
        snapshot: e.current,
      }),
        t(s.snapshot),
        r(),
        o((e) => e + 1),
        n(`Redid: ${s.label}`));
    }, [e, t, n, r]),
    f = i.current.past.length > 0,
    p = i.current.future.length > 0;
  return {
    pushHistory: s,
    resetHistory: c,
    invalidateRedo: l,
    handleUndo: u,
    handleRedo: d,
    canUndo: f,
    canRedo: p,
    undoLabel: f ? i.current.past[i.current.past.length - 1].label : void 0,
    redoLabel: p ? i.current.future[i.current.future.length - 1].label : void 0,
  };
}
var Ac = async (e) =>
  !e || typeof Image > `u` || typeof document > `u`
    ? null
    : new Promise((t) => {
      let n = new Image();
      ((n.onload = () => {
        let e = document.createElement(`canvas`);
        ((e.width = 160), (e.height = 240));
        let r = e.getContext(`2d`);
        if (!r) {
          t(null);
          return;
        }
        ((r.fillStyle = `#ffffff`), r.fillRect(0, 0, e.width, e.height));
        let i = Math.min(e.width / n.naturalWidth, e.height / n.naturalHeight),
          a = Math.max(1, Math.round(n.naturalWidth * i)),
          o = Math.max(1, Math.round(n.naturalHeight * i));
        r.drawImage(n, Math.round((e.width - a) / 2), Math.round((e.height - o) / 2), a, o);
        try {
          t(e.toDataURL(`image/jpeg`, 0.82));
        } catch {
          t(null);
        }
      }),
        (n.onerror = () => t(null)),
        (n.src = e));
    }),
  jc = `lastProjectId`,
  Mc = 2592e6,
  Nc = (e, t, n) => {
    let r = structuredClone(n);
    return {
      id: crypto.randomUUID(),
      projectId: e,
      label: t,
      kind: `manual`,
      createdAt: Date.now(),
      byteSize: new TextEncoder().encode(JSON.stringify(r)).byteLength,
      state: r,
    };
  },
  Pc = (e) => [...e].sort((e, t) => t.lastOpenedAt - e.lastOpenedAt || t.updatedAt - e.updatedAt),
  Fc = async (e) => {
    let t = new Set(e.map((e) => e.id)),
      n = await G.getProjectIds(),
      r = [...e];
    for (let e of n) {
      if (t.has(e)) continue;
      let n = await G.getProject(e);
      if (!n) continue;
      let i = Tt(n);
      (await G.saveProjectMeta(i), r.push(i));
    }
    const entries = await G.getDriveSyncEntries();
    const outsideFolder = new Set(entries.filter(entry => entry.outsideFolder && !entry.revision).map(entry => entry.id));
    return r.filter(meta => !outsideFolder.has(meta.id));
  },
  Ic = async (e, t) => {
    if (!t)
      return {
        ...e,
        coverThumbnail: null,
        thumbnailStatus: `ready`,
      };
    let n = await Ac(t);
    return {
      ...e,
      coverThumbnail: n,
      thumbnailStatus: n ? `ready` : `failed`,
    };
  },
  projectLibrary = {
    deriveName(e) {
      return e.metadata?.title?.trim() || `Untitled Book`;
    },
    async list() {
      return Pc(
        (await Fc(await G.getProjectMetas())).filter((e) => e.archivedAt === null && e.trashedAt === null),
      );
    },
    async listAll() {
      return Pc(await Fc(await G.getProjectMetas()));
    },
    async load(e) {
      let t = await G.getProject(e);
      if (!t) return;
      let n = restoreBookState(t.state);
      if (JSON.stringify(n) === JSON.stringify(t.state)) return t;
      let r = await G.getProjectMeta(e),
        i = {
          ...t,
          state: n,
        },
        a = Tt(i, r);
      return ((i.name = a.name), await G.saveProjectAndMeta(i, a), i);
    },
    async create(e, t) {
      let n = Date.now(),
        r = restoreBookState(e),
        i = {
          id: crypto.randomUUID(),
          name: t?.trim() || this.deriveName(r),
          state: r,
          createdAt: n,
          updatedAt: n,
        },
        a = Tt(i);
      return (
        t?.trim() &&
        (a = {
          ...a,
          customName: t.trim(),
          name: t.trim(),
        }),
        (a = await Ic(a, r.coverImage)),
        (i.name = a.name),
        await G.saveProjectAndMeta(i, a),
        await this.setLastProjectId(i.id),
        i
      );
    },
    async save(e) {
      let [t, n] = await Promise.all([G.getProject(e.id), G.getProjectMeta(e.id)]),
        r = {
          ...e,
          state: restoreBookState(e.state),
        },
        i = Tt(r, n);
      const coverChanged = t?.state.coverImage !== r.state.coverImage;
      if (coverChanged || (r.state.coverImage && !i.coverThumbnail)) {
        i = await Ic(i, r.state.coverImage);
      }
      r.name = i.name;
      await G.saveProjectAndMeta(r, i);
      if (coverChanged && driveSync.snapshot().connected) void syncDriveNow();
    },
    async rename(e, t) {
      let n = await G.getProjectMeta(e);
      if (!n) throw Error(`Project not found.`);
      let r = t.trim(),
        i = {
          ...n,
          customName: r || null,
          name: r || n.title || `Untitled Book`,
        };
      return (await G.saveProjectMeta(i), i);
    },
    async duplicate(e) {
      let t = await this.load(e);
      if (!t) throw Error(`Project not found.`);
      let n = await G.getProjectMeta(e),
        r = structuredClone(t.state),
        i = zt();
      r.metadata = {
        ...r.metadata,
        title: `${r.metadata.title || `Untitled Book`} Copy`,
        identifiers: [i, ...r.metadata.identifiers.filter((e) => e.scheme !== `UUID`)],
        primaryIdentifierId: i.id,
      };
      let a = Date.now(),
        o = {
          id: crypto.randomUUID(),
          name: r.metadata.title,
          state: r,
          createdAt: a,
          updatedAt: a,
        },
        s = Tt(o);
      return (
        (s = {
          ...s,
          tags: n?.tags ? [...n.tags] : [],
          coverThumbnail: n?.coverThumbnail ?? null,
          thumbnailStatus: n?.thumbnailStatus ?? s.thumbnailStatus,
          pinnedAt: null,
          archivedAt: null,
          trashedAt: null,
          lastBackupAt: null,
          lastExports: {},
        }),
        await G.saveProjectAndMeta(o, s, Nc(o.id, `Duplicated project`, r)),
        o
      );
    },
    async setPinned(e, t) {
      let n = await G.getProjectMeta(e);
      if (!n) throw Error(`Project not found.`);
      let r = {
        ...n,
        pinnedAt: t ? Date.now() : null,
      };
      return (await G.saveProjectMeta(r), r);
    },
    async setArchived(e, t) {
      let n = await G.getProjectMeta(e);
      if (!n) throw Error(`Project not found.`);
      let r = {
        ...n,
        archivedAt: t ? Date.now() : null,
      };
      return (await G.saveProjectMeta(r), r);
    },
    async setTags(e, t) {
      let n = await G.getProjectMeta(e);
      if (!n) throw Error(`Project not found.`);
      let r = Array.from(new Set(t.map((e) => e.trim()).filter(Boolean))),
        i = {
          ...n,
          tags: r,
        };
      return (await G.saveProjectMeta(i), i);
    },
    async trash(e) {
      let t = await G.getProjectMeta(e);
      t &&
        (await G.saveProjectMeta({
          ...t,
          trashedAt: Date.now(),
          pinnedAt: null,
        }));
    },
    async trashAll() {
      let e = await this.listAll(),
        t = Date.now();
      await Promise.all(
        e
          .filter((e) => e.trashedAt === null)
          .map((e) =>
            G.saveProjectMeta({
              ...e,
              trashedAt: t,
              pinnedAt: null,
            }),
          ),
      );
    },
    async restoreFromTrash(e) {
      let t = await G.getProjectMeta(e);
      if (!t) throw Error(`Project not found.`);
      let n = {
        ...t,
        trashedAt: null,
      };
      return (await G.saveProjectMeta(n), n);
    },
    async emptyTrash() {
      let e = await this.listAll();
      for (let t of e) t.trashedAt !== null && (await G.deleteProjectPermanently(t.id));
    },
    async purgeExpiredTrash(e = Date.now()) {
      let t = e - Mc,
        n = await this.listAll();
      for (let e of n) e.trashedAt !== null && e.trashedAt <= t && (await G.deleteProjectPermanently(e.id));
    },
    async touchOpened(e, t = Date.now()) {
      let n = await G.getProjectMeta(e);
      if (!n) throw Error(`Project not found.`);
      let r = {
        ...n,
        lastOpenedAt: t,
      };
      return (await G.saveProjectMeta(r), r);
    },
    async recordExport(e, t, n = Date.now()) {
      let r = await G.getProjectMeta(e);
      if (!r) throw Error(`Project not found.`);
      let i = t === `epub` || t === `epub3` || t === `kfx` || t === `kepub`,
        a = {
          ...r,
          lastBackupAt: t === `zip` ? n : r.lastBackupAt,
          lastExports: i
            ? {
              ...r.lastExports,
              [t]: n,
            }
            : r.lastExports,
        };
      return (await G.saveProjectMeta(a), a);
    },
    async backfillPendingThumbnails() {
      let e = (await this.listAll()).filter((e) => e.thumbnailStatus === `pending`);
      for (let t of e) {
        let e = await G.getProject(t.id);
        if (!e) continue;
        let n = await Ic(t, e.state.coverImage),
          r = await G.getProjectMeta(t.id);
        r?.thumbnailStatus === `pending` &&
          (await G.saveProjectMeta({
            ...r,
            coverThumbnail: n.coverThumbnail,
            thumbnailStatus: n.thumbnailStatus,
          }));
      }
    },
    async getLastProjectId() {
      return G.getSetting(jc);
    },
    async setLastProjectId(e) {
      await G.setSetting(jc, e);
    },
  },
  Lc = 800;
function Rc(
  e,
  {
    captureLiveState: n,
    setState: r,
    setPreviewChapterId: i,
    setToastMessage: a,
    setIsSidebarOpen: o,
    bumpEditorVersion: s,
    resetHistory: c,
  },
) {
  let [l, u] = (0, React.useState)([]),
    [d, f] = (0, React.useState)(null),
    p = (0, React.useRef)(null),
    savedState = (0, React.useRef)(null),
    [m, h] = (0, React.useState)(!1),
    g = (0, React.useRef)(!1),
    [_, v] = (0, React.useState)(`idle`),
    [y, b] = (0, React.useState)(null),
    x = (0, React.useRef)(0),
    S = (0, React.useRef)(null),
    C = (0, React.useRef)(new Set()),
    w = (0, React.useRef)(!1),
    T = (0, React.useRef)(!1),
    [E, D] = (0, React.useState)(0),
    O = (0, React.useCallback)(() => {
      S.current !== null && (window.clearTimeout(S.current), (S.current = null));
    }, []),
    k = (0, React.useCallback)(() => {
      ((x.current += 1), v(`dirty`));
    }, []),
    A = (0, React.useCallback)(() => {
      ((T.current = !0), D((e) => e + 1));
    }, []),
    j = (0, React.useCallback)(
      (e) => {
        let t = restoreBookState(e.state);
        ((t.viewMode = sn(t.viewMode)),
          (p.current = {
            id: e.id,
            createdAt: e.createdAt,
          }),
          (savedState.current = JSON.stringify(t)),
          (w.current = !0),
          (T.current = !1),
          f(e.id),
          r(t),
          i(t.activeChapterId ?? t.chapters[0]?.id ?? `1`),
          s(),
          c(),
          v(`saved`),
          b(e.updatedAt));
      },
      [c, r, i, s],
    ),
    M = (0, React.useCallback)(async () => {
      let e = p.current;
      if (!e || C.current.has(e.id)) return;
      const state = n().state;
      const serialized = JSON.stringify(state);
      if (serialized === savedState.current) {
        v(`saved`);
        return;
      }
      let t = x.current;
      v(`saving`);
      try {
        const savedAt = Date.now();
        await projectLibrary.save({
          id: e.id,
          name: projectLibrary.deriveName(state),
          state,
          createdAt: e.createdAt,
          updatedAt: savedAt,
        });
        if (p.current !== e) return;
        savedState.current = serialized;
        b(savedAt);
        v(x.current === t ? `saved` : `dirty`);
      } catch (e) {
        (console.error(`Save failed`, e), v(`error`));
      }
    }, [n]),
    N = (0, React.useCallback)(
      async (e, t, n = !1) => {
        let a = {
          ...e,
          viewMode: sn(e.viewMode),
        };
        (O(), await M());
        let o = await projectLibrary.create(a, t);
        ((p.current = {
          id: o.id,
          createdAt: o.createdAt,
        }),
          (savedState.current = JSON.stringify(a)),
          (w.current = !0),
          n ? A() : (T.current = !1),
          f(o.id),
          r(a),
          i(a.activeChapterId ?? a.chapters[0]?.id ?? `1`),
          s(),
          c(),
          v(`saved`),
          b(o.updatedAt),
          u(await projectLibrary.list()));
      },
      [M, c, O, A, r, i, s],
    );
  ((0, React.useEffect)(() => {
    let e = !1;
    return (
      (async () => {
        try {
          await projectLibrary.purgeExpiredTrash();
          let projects = await projectLibrary.list();
          if (e) return;
          u(projects);
          let resumeId = null;
          try {
            resumeId = sessionStorage.getItem('ebookCraftActiveProjectId');
          } catch {}
          if (resumeId && projects.some((item) => item.id === resumeId)) {
            const record = await projectLibrary.load(resumeId);
            if (!e && record) {
              j(record);
              void projectLibrary.touchOpened(record.id).catch(() => {});
            }
          }
          projectLibrary.backfillPendingThumbnails().catch(() => { });
        } catch (e) {
          console.error(`Failed to initialize projects`, e);
        } finally {
          e || ((g.current = !0), h(!0));
        }
      })(),
      () => {
        e = !0;
      }
    );
  }, []),
    (0, React.useEffect)(() => {
      if (!m || !p.current) return;
      if (w.current) {
        w.current = !1;
        return;
      }
      k();
      let e = window.setTimeout(async () => {
        try {
          await M();
          u(await projectLibrary.list());
        } catch (e) {
          (console.error(`Autosave failed`, e), v(`error`));
        } finally {
          S.current = null;
        }
      }, Lc);
      return ((S.current = e), () => window.clearTimeout(e));
    }, [e, m, M]),
    (0, React.useEffect)(() => {
      let e = () => {
        if (g.current) void M();
      },
        t = () => {
          document.visibilityState === `hidden` && e();
        };
      return (
        window.addEventListener(`beforeunload`, e),
        document.addEventListener(`visibilitychange`, t),
        () => {
          (window.removeEventListener(`beforeunload`, e),
            document.removeEventListener(`visibilitychange`, t));
        }
      );
    }, [M]));
  let P = (0, React.useCallback)(
    async (e) => {
      if (e === p.current?.id) return true;
      (C.current.delete(e), O(), await M());
      let t = await projectLibrary.load(e);
      if (!t) {
        u(await projectLibrary.list());
        return false;
      }
      j(t);
      await projectLibrary.touchOpened(t.id);
      await projectLibrary.setLastProjectId(t.id);
      u(await projectLibrary.list());
      o(!1);
      return true;
    },
    [M, j, O, o],
  ),
    releaseCurrentProject = (0, React.useCallback)(() => {
      const emptyState = createBookState();
      p.current = null;
      savedState.current = null;
      T.current = false;
      f(null);
      r(emptyState);
      i(emptyState.chapters[0].id);
      s();
      c();
      v(`idle`);
      b(null);
    }, [c, r, i, s]),
    I = (0, React.useCallback)(async () => {
      u(await projectLibrary.list());
    }, []),
    L = (0, React.useCallback)(
      async () => {
        releaseCurrentProject();
        u(await projectLibrary.list());
      },
      [releaseCurrentProject],
    ),
    R = (0, React.useCallback)(
      async (e) => {
        let t = e === p.current?.id;
        (t && (O(), await M()), C.current.add(e));
        try {
          (await projectLibrary.trash(e), t ? await L(e) : await I());
        } catch (t) {
          throw (
            C.current.delete(e),
            console.error(`Move book to Trash failed`, t),
            a(`Failed to move book to Trash`),
            t
          );
        }
      },
      [O, L, I, M, a],
    ),
    z = (0, React.useCallback)(
      async (e, t) => {
        let n = t && e === p.current?.id;
        (n && (O(), await M()), await projectLibrary.setArchived(e, t), n ? await L(e) : await I());
      },
      [O, L, I, M],
    );
  (0, React.useEffect)(() => {
    const canPull = (id) => p.current?.id !== id ||
      (!w.current && savedState.current === JSON.stringify(n().state));
    const unregisterGuard = setDrivePullGuard(canPull);
    const refreshFromDrive = async (event) => {
      const current = p.current;
      const matchesCurrent = current && (!Array.isArray(event?.detail) || event.detail.includes(current.id));
      if (matchesCurrent) {
        const { project, meta, entry } = await G.getDriveSyncSnapshot(current.id);
        if (p.current === current && canPull(current.id)) {
          if (!project || entry?.outsideFolder || meta?.trashedAt != null || meta?.archivedAt != null) {
            O();
            releaseCurrentProject();
          } else {
            const state = restoreBookState(project.state);
            state.viewMode = sn(state.viewMode);
            if (JSON.stringify(state) !== savedState.current) {
              O();
              j(project);
            }
          }
        }
      }
      await projectLibrary.backfillPendingThumbnails();
      await I();
    };
    const onLibraryUpdate = (event) => {
      void refreshFromDrive(event).catch((error) => console.error('Could not refresh synced project', error));
    };
    window.addEventListener('ebook-drive-library-updated', onLibraryUpdate);
    let channel = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('ebook-craft-library');
      channel.onmessage = () => onLibraryUpdate(null);
    }
    return () => {
      window.removeEventListener('ebook-drive-library-updated', onLibraryUpdate);
      channel?.close();
      unregisterGuard();
    };
  }, [I, O, j, n, releaseCurrentProject]);
  return {
    projects: l,
    setProjects: u,
    currentProjectId: d,
    saveStatus: _,
    lastSavedAt: y,
    markDirty: k,
    hydrated: m,
    isPristineNewBookRef: T,
    pristineTick: E,
    applyProjectRecord: j,
    saveCurrentNow: M,
    cancelPendingAutosave: O,
    openStateAsNewProject: N,
    handleSwitchProject: P,
    handleCloseProject: (0, React.useCallback)(async (saveBeforeClose = true) => {
      O();
      if (saveBeforeClose) {
        await M();
        if (driveSync.snapshot().connected) void syncDriveNow();
      }
      releaseCurrentProject();
      await I();
    }, [O, M, releaseCurrentProject, I]),
    handleDeleteProject: R,
    handleClearAllBooks: (0, React.useCallback)(async () => {
      (O(), await M());
      let e = l.map((e) => e.id);
      for (let t of e) C.current.add(t);
      try {
        (await projectLibrary.trashAll(), releaseCurrentProject(), await I());
      } catch (t) {
        console.error(`Move all books to Trash failed`, t);
        for (let t of e) C.current.delete(t);
        throw (a(`Failed to move library to Trash`), t);
      }
    }, [l, O, I, M, releaseCurrentProject, a]),
    handleArchiveProject: z,
    refreshProjects: I,
  };
}
var zc = 104857600,
  revisionHistory = {
    async create(e, t, n, r) {
      let i = structuredClone(r),
        a = {
          id: crypto.randomUUID(),
          projectId: e,
          label: t.trim() || (n === `manual` ? `Checkpoint` : `Safety checkpoint`),
          kind: n,
          createdAt: Date.now(),
          byteSize: new TextEncoder().encode(JSON.stringify(i)).byteLength,
          state: i,
        };
      return (n === `automatic` ? await G.putAutomaticRevision(a, 20, zc) : await G.putProjectRevision(a), a);
    },
    async list(e) {
      return (await G.getProjectRevisions(e)).sort((e, t) => t.createdAt - e.createdAt);
    },
    async load(e) {
      return G.getProjectRevision(e);
    },
    async remove(e) {
      await G.deleteProjectRevision(e);
    },
  },
  Vc = (e, t) =>
    e.flatMap((e) => {
      let n = Vc(e.children, t);
      return e.target.chapterId === t
        ? [
          {
            ...e,
            target: {
              ...e.target,
            },
            children: n,
          },
        ]
        : n;
    });
function Hc({
  projectId: e,
  captureLiveState: t,
  stateVersionRef: n,
  editorVersionRef: r,
  setState: i,
  setToastMessage: a,
}) {
  let o = (0, React.useCallback)(
    async (o, s, c) => {
      if (!e) return !1;
      for (let l = 0; l < 2; l += 1) {
        let l = t(),
          u;
        try {
          u = await revisionHistory.create(e, o, `automatic`, l.state);
        } catch (e) {
          return (a(e instanceof Error ? e.message : `Could not create a safety checkpoint.`), !1);
        }
        if (n.current === l.stateVersion && r.current === l.editorVersion)
          return (c?.(), i(s(l.state)), !0);
        await revisionHistory.remove(u.id).catch(() => { });
      }
      return (a(`Book changed while creating the safety checkpoint.`), !1);
    },
    [t, r, e, i, a, n],
  ),
    s = (0, React.useCallback)(
      async (i) => {
        if (!e) return;
        let a = t(),
          o = await revisionHistory.create(e, i, `manual`, a.state);
        if (n.current !== a.stateVersion || r.current !== a.editorVersion)
          throw (await revisionHistory.remove(o.id), Error(`Book changed while creating the checkpoint.`));
        return o;
      },
      [t, r, e, n],
    ),
    c = (0, React.useCallback)((e) => o(`Restore book`, () => restoreBookState(e.state)), [o]),
    l = (0, React.useCallback)(
      (e) =>
        o(`Restore metadata`, (t) => ({
          ...t,
          metadata: structuredClone(e.state.metadata),
        })),
      [o],
    );
  return {
    runCheckpointedMutation: o,
    createManualCheckpoint: s,
    restoreBook: c,
    restoreChapter: (0, React.useCallback)(
      (e, t) =>
        o(`Restore chapter`, (n) => {
          let r = e.state.chapters.find((e) => e.id === t);
          if (!r) return n;
          let i = n.chapters.findIndex((e) => e.id === t),
            a = [...n.chapters];
          i >= 0
            ? (a[i] = structuredClone(r))
            : a.splice(Math.min(r.order - 1, a.length), 0, structuredClone(r));
          let o = Kt(n.navigation, [t]),
            s = Vc(e.state.navigation.toc, t),
            c = Jt(
              {
                ...o,
                toc: [...o.toc, ...s],
              },
              a,
            );
          return {
            ...n,
            chapters: a.map((e, t) => ({
              ...e,
              order: t + 1,
            })),
            navigation: c,
            activeChapterId: t,
          };
        }),
      [o],
    ),
    restoreMetadata: l,
    restoreAssets: (0, React.useCallback)(
      (e, t) =>
        o(`Restore assets`, (n) => {
          let r = new Set(t.imageIds ?? []),
            i = new Set(t.fontIds ?? []),
            a = e.state.images.filter((e) => r.has(e.id)),
            o = e.state.fonts.filter((e) => i.has(e.id));
          for (let e of a)
            if (n.images.some((t) => t.id !== e.id && t.fileName === e.fileName))
              throw Error(`Cannot restore image; filename already exists: ${e.fileName}`);
          for (let e of o)
            if (n.fonts.some((t) => t.id !== e.id && t.fileName === e.fileName))
              throw Error(`Cannot restore font; filename already exists: ${e.fileName}`);
          return {
            ...n,
            images: [...n.images.filter((e) => !r.has(e.id)), ...structuredClone(a)],
            fonts: [...n.fonts.filter((e) => !i.has(e.id)), ...structuredClone(o)],
            coverImage: t.cover ? e.state.coverImage : n.coverImage,
          };
        }),
      [o],
    ),
  };
}
var Uc = (e) =>
  e
    .replace(/&amp;/gi, `&`)
    .replace(/&quot;/gi, `"`)
    .replace(/&#39;|&apos;/gi, `'`)
    .replace(/&lt;/gi, `<`)
    .replace(/&gt;/gi, `>`),
  Wc = (e) => {
    if (/^(?:data:|https?:|blob:|#|\/\/)/i.test(e.trim())) return null;
    let t = Uc(e.trim()).split(/[?#]/, 1)[0].replace(/\\/g, `/`);
    try {
      t = decodeURIComponent(t);
    } catch { }
    return t.split(`/`).pop() || null;
  },
  Gc = (e, t) => {
    let n = /\balt\s*=\s*(["'])(.*?)\1/i.exec(e);
    if (!n) return `missing`;
    let r = Uc(n[2]).trim();
    if (!r) return `decorative`;
    let i = t.replace(/\.[^.]+$/, ``).toLowerCase();
    return /^(?:image|photo|picture|graphic|img)$/i.test(r) || r.toLowerCase() === i
      ? `placeholder`
      : `described`;
  },
  Kc = (e, t, n, r) => {
    let i = new Map();
    for (let e of t) {
      let t = e.name.trim().toLocaleLowerCase(),
        n = i.get(t) ?? [];
      (n.push(e), i.set(t, n));
    }
    let a = [],
      o = /\bfont-family\s*:\s*([^;}]+)/gi,
      s;
    for (; (s = o.exec(e));) {
      let e = s[1].split(`,`).map((e) => Uc(e.trim().replace(/^(["'])(.*)\1$/, `$2`)).toLocaleLowerCase());
      for (let t of e)
        for (let e of i.get(t) ?? [])
          a.push({
            assetKind: `font`,
            fileName: e.fileName,
            raw: s[1],
            source: n,
            ...(r
              ? {
                chapterId: r,
              }
              : {}),
            offset: s.index,
            length: s[0].length,
            resolved: !0,
            altState: `not-applicable`,
          });
    }
    return a;
  },
  qc = (e, t, n) => {
    let r = new Set(n.map((e) => e.fileName)),
      i = [],
      a = /<(img|image)\b[^>]*?\b(src|href|xlink:href)\s*=\s*(["'])(.*?)\3[^>]*>/gi,
      o;
    for (; (o = a.exec(e.content));) {
      let n = Wc(o[4]);
      n &&
        i.push({
          assetKind: `image`,
          fileName: n,
          raw: o[4],
          source: o[1].toLowerCase() === `image` ? `svg` : `html`,
          chapterId: e.id,
          offset: o.index,
          length: o[0].length,
          resolved: t.has(n),
          altState: o[1].toLowerCase() === `img` ? Gc(o[0], n) : `not-applicable`,
        });
    }
    let s = /url\(\s*(["']?)(.*?)\1\s*\)/gi,
      c;
    for (; (c = s.exec(e.content));) {
      let n = Wc(c[2]);
      if (!n) continue;
      let a = r.has(n) || /\.(?:ttf|otf|woff2?)$/i.test(n) ? `font` : `image`;
      i.push({
        assetKind: a,
        fileName: n,
        raw: c[2],
        source: `inline-css`,
        chapterId: e.id,
        offset: c.index,
        length: c[0].length,
        resolved: a === `font` ? r.has(n) : t.has(n),
        altState: `not-applicable`,
      });
    }
    return (i.push(...Kc(e.content, n, `inline-css`, e.id)), i);
  },
  Jc = (e) => {
    let t = new Set(e.images.map((e) => e.fileName)),
      n = new Set(e.fonts.map((e) => e.fileName)),
      r = e.chapters.flatMap((n) => qc(n, t, e.fonts)),
      i = /url\(\s*(["']?)(.*?)\1\s*\)/gi,
      a;
    for (; (a = i.exec(e.globalCss));) {
      let e = Wc(a[2]);
      if (!e) continue;
      let i = n.has(e) || /\.(?:ttf|otf|woff2?)$/i.test(e) ? `font` : `image`;
      r.push({
        assetKind: i,
        fileName: e,
        raw: a[2],
        source: `global-css`,
        offset: a.index,
        length: a[0].length,
        resolved: i === `font` ? n.has(e) : t.has(e),
        altState: `not-applicable`,
      });
    }
    r.push(...Kc(e.globalCss, e.fonts, `global-css`));
    let o = new Set(r.filter((e) => e.assetKind === `image`).map((e) => e.fileName)),
      s = new Set(r.filter((e) => e.assetKind === `font`).map((e) => e.fileName));
    return {
      references: r,
      missingImages: Array.from(
        new Set(r.filter((e) => e.assetKind === `image` && !e.resolved).map((e) => e.fileName)),
      ),
      missingFonts: Array.from(
        new Set(r.filter((e) => e.assetKind === `font` && !e.resolved).map((e) => e.fileName)),
      ),
      orphanImageIds: e.images.filter((e) => !e.isCover && !o.has(e.fileName)).map((e) => e.id),
      orphanFontIds: e.fonts.filter((e) => !s.has(e.fileName)).map((e) => e.id),
    };
  },
  Yc = (e, t, n) => {
    let r = Math.max(e.lastIndexOf(`/`), e.lastIndexOf(`\\`)),
      i = r >= 0 ? e.slice(0, r + 1) : ``,
      a = e.includes(`%`) ? encodeURIComponent(n) : n;
    return `${i}${e.includes(`&amp;`) ? a.replace(/&/g, `&amp;`) : a}${/([?#].*)$/.exec(e)?.[1] ?? ``}`;
  },
  Xc = (e, t, n) =>
    e
      .replace(/(\b(?:src|href|xlink:href)\s*=\s*)(["'])(.*?)\2/gi, (e, r, i, a) =>
        Wc(a) === t ? `${r}${i}${Yc(a, t, n)}${i}` : e,
      )
      .replace(/(url\(\s*)(["']?)(.*?)\2(\s*\))/gi, (e, r, i, a, o) =>
        Wc(a) === t ? `${r}${i}${Yc(a, t, n)}${i}${o}` : e,
      ),
  Zc = (e, t, n) => ({
    ...e,
    chapters: e.chapters.map((e) => ({
      ...e,
      content: Xc(e.content, t, n),
    })),
    globalCss: Xc(e.globalCss, t, n),
  }),
  Qc = (e) => {
    let t = e.toLowerCase();
    return t.endsWith(`.woff2`)
      ? `font/woff2`
      : t.endsWith(`.woff`)
        ? `font/woff`
        : t.endsWith(`.otf`)
          ? `font/otf`
          : `font/ttf`;
  };
function $c({ stateRef: e, setState: t, pushHistory: n, showAlert: r, runCheckpointedMutation: i }) {
  let a = (e, r) => {
    i ? i(e, r, () => n(e)) : (n(e), t(r));
  };
  return {
    addFont: (e) =>
      a(`Add font`, (t) => ({
        ...t,
        fonts: [...t.fonts, e],
      })),
    removeFont: (t) => {
      let n = e.current.fonts.find((e) => e.id === t);
      if (!n) return;
      let i = Jc(e.current).references.filter((e) => e.assetKind === `font` && e.fileName === n.fileName);
      i.length > 0
        ? r(
          `Font Is In Use`,
          `"${n.fileName}" has ${i.length} reference${i.length === 1 ? `` : `s`}. Remove or replace them first.`,
          `error`,
        )
        : a(`Remove font`, (e) => ({
          ...e,
          fonts: e.fonts.filter((e) => e.id !== t),
        }));
    },
    renameFont: (t, n) => {
      let i = n.trim(),
        o = e.current.fonts.find((e) => e.id === t);
      o &&
        i &&
        !i.includes(`/`) &&
        !i.includes(`\\`) &&
        (e.current.fonts.some((e) => e.id !== t && e.fileName === i)
          ? r(`Filename In Use`, `"${i}" already exists.`, `error`)
          : a(`Rename font`, (e) => {
            let n = Zc(e, o.fileName, i);
            return {
              ...n,
              fonts: n.fonts.map((e) =>
                e.id === t
                  ? {
                    ...e,
                    fileName: i,
                  }
                  : e,
              ),
            };
          }));
    },
    replaceFont: async (t, n) => {
      let r = e.current.fonts.find((e) => e.id === t);
      if (!r) return;
      let i = await Na(n),
        o = n.name.includes(`.`) ? n.name.slice(n.name.lastIndexOf(`.`)) : ``,
        s = `${r.fileName.replace(/\.[^.]+$/, ``)}${o}`;
      a(`Replace font`, (e) => {
        let a = r.fileName === s ? e : Zc(e, r.fileName, s);
        return {
          ...a,
          fonts: a.fonts.map((e) =>
            e.id === t
              ? {
                ...e,
                fileName: s,
                type: Qc(n.name),
                data: i,
              }
              : e,
          ),
        };
      });
    },
    cleanupOrphans: () => {
      let t = new Set(Jc(e.current).orphanFontIds);
      t.size !== 0 &&
        a(`Remove orphan fonts`, (e) => ({
          ...e,
          fonts: e.fonts.filter((e) => !t.has(e.id)),
        }));
    },
    consolidateDuplicates: () => {
      let t = new Map(),
        n = new Map();
      for (let r of e.current.fonts) {
        let e = `${r.data}\0${r.name}\0${r.weight ?? ``}\0${r.style ?? ``}`,
          i = t.get(e);
        i ? n.set(r.id, i) : t.set(e, r);
      }
      n.size !== 0 &&
        a(`Consolidate duplicate fonts`, (e) => {
          let t = e;
          for (let [r, i] of n) {
            let n = e.fonts.find((e) => e.id === r);
            n && (t = Zc(t, n.fileName, i.fileName));
          }
          return {
            ...t,
            fonts: t.fonts.filter((e) => !n.has(e.id)),
          };
        });
    },
  };
}
var el = (e) => {
  let t = new Map();
  return e.map((e) => {
    let n =
      e.category ?? (e.source === `package` ? `package` : e.source === `lint` ? `markup` : `metadata`),
      r =
        e.code ??
        `${e.source ?? `preflight`}-${e.message
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, `-`)
          .replace(/^-|-$/g, ``)
          .slice(0, 64)}`,
      i = e.subject ?? r,
      a = `${r}:${e.chapterId ?? `book`}:${i}`,
      o = t.get(a) ?? 0;
    return (
      t.set(a, o + 1),
      {
        ...e,
        code: r,
        category: n,
        subject: i,
        key: `${a}:${o}`,
      }
    );
  });
},
  tl = /<img\b[^>]*\bsrc\s*=\s*["']([^"']+)["'][^>]*>/gi,
  nl = /^cover(_\d+)?\.(jpe?g|png)$/i,
  rl = (e) =>
    e
      .replace(/&amp;/g, `&`)
      .replace(/&quot;/g, `"`)
      .replace(/&#39;/g, `'`)
      .replace(/&lt;/g, `<`)
      .replace(/&gt;/g, `>`),
  il = (e) => {
    try {
      return decodeURIComponent(e);
    } catch {
      return e;
    }
  },
  al = (e) => {
    let t = /^#([\da-f]{3}|[\da-f]{6})$/i.exec(e.trim());
    if (!t) return null;
    let n =
      t[1].length === 3
        ? t[1]
          .split(``)
          .map((e) => e + e)
          .join(``)
        : t[1];
    return [
      Number.parseInt(n.slice(0, 2), 16),
      Number.parseInt(n.slice(2, 4), 16),
      Number.parseInt(n.slice(4, 6), 16),
    ];
  },
  ol = (e, t) => {
    let n = (e) => {
      let [t, n, r] = e.map((e) => {
        let t = e / 255;
        return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
      });
      return 0.2126 * t + 0.7152 * n + 0.0722 * r;
    },
      r = n(e),
      i = n(t);
    return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
  };
function sl(e, t = {}) {
  let n = [],
    r = [],
    i = [],
    { metadata: a, chapters: o, images: s, coverImage: c } = e;
  o.length === 0 &&
    n.push({
      level: `error`,
      message: `The book has no chapters — there is nothing to export.`,
    });
  let l = a.title?.trim();
  l
    ? l === Wt.title &&
    r.push({
      level: `warning`,
      message: `Book title is still the default ("${Wt.title}").`,
    })
    : r.push({
      level: `warning`,
      message: `Book title is empty.`,
    });
  let u = Ot(a);
  (u
    ? u === `Unknown Author` &&
    r.push({
      level: `warning`,
      message: `Author is still the default ("${fn}").`,
    })
    : r.push({
      level: `warning`,
      message: `Author is empty.`,
    }),
    a.language?.trim() ||
    r.push({
      level: `warning`,
      message: `Language code is empty (e.g. "en" or "th").`,
    }),
    c ||
    r.push({
      level: `warning`,
      message: `No cover image is set. Most readers and stores expect one.`,
    }));
  let d = new Set(s.map((e) => e.fileName)),
    f = new Map();
  for (let e of o) {
    let t = e.title?.trim() || `Untitled`,
      n = /<img\b/i.test(e.content);
    (!Et(e.content).trim() &&
      !n &&
      r.push({
        level: `warning`,
        message: `Chapter "${t}" is empty.`,
        chapterId: e.id,
      }),
      e.title?.trim() ||
      r.push({
        level: `warning`,
        message: `A chapter has no title; it will appear blank in the table of contents.`,
        chapterId: e.id,
      }));
    let i = e.title?.trim().toLowerCase();
    (i && f.set(i, (f.get(i) || 0) + 1), (tl.lastIndex = 0));
    let a;
    for (; (a = tl.exec(e.content)) !== null;) {
      let n = a[1];
      if (/^(https?:|data:|mailto:|tel:)/i.test(n)) continue;
      let i = n.split(`/`).pop() || ``,
        o = rl(i),
        s = [i, o, il(i), il(o)],
        l = il(o),
        u = s.some((e) => d.has(e)),
        f = !!c && s.some((e) => nl.test(e));
      l &&
        !u &&
        !f &&
        r.push({
          level: `warning`,
          message: `Chapter "${t}" references a missing image "${l}".`,
          chapterId: e.id,
        });
    }
  }
  for (let [e, t] of f)
    t > 1 &&
      i.push({
        level: `info`,
        message: `${t} chapters share the title "${e}".`,
      });
  (a.identifiers.find((e) => e.id === a.primaryIdentifierId)?.value.trim() ||
    n.push({
      level: `error`,
      code: `identifier-primary-missing`,
      category: `metadata`,
      fixId: `generate-identifier`,
      message: `The book needs a stable primary publication identifier.`,
    }),
    a.language &&
    !/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(a.language) &&
    r.push({
      level: `warning`,
      code: `metadata-language-invalid`,
      category: `metadata`,
      message: `Book language "${a.language}" is not a valid language tag.`,
    }));
  let p = new Map(o.map((e) => [e.id, e])),
    m = new Map(
      o.map((e) => [
        e.id,
        new Set(Array.from(e.content.matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi), (e) => e[2])),
      ]),
    ),
    h = (e, t, i) => {
      let a = p.get(e.chapterId);
      a
        ? e.fragment &&
        !m.get(a.id)?.has(e.fragment) &&
        r.push({
          level: `warning`,
          code: `navigation-fragment-missing`,
          category: `links`,
          subject: i,
          chapterId: a.id,
          message: `${t} points to missing fragment "#${e.fragment}" in "${a.title}".`,
        })
        : n.push({
          level: `error`,
          code: `navigation-chapter-missing`,
          category: `structure`,
          subject: i,
          message: `${t} points to a deleted chapter.`,
        });
    },
    g = (e) => {
      for (let t of e)
        (t.label.trim() ||
          r.push({
            level: `warning`,
            code: `navigation-label-empty`,
            category: `structure`,
            subject: t.id,
            chapterId: t.target.chapterId,
            message: `A table-of-contents item has no label.`,
          }),
          h(t.target, `Table-of-contents item "${t.label || `Untitled`}"`, t.id),
          g(t.children));
    };
  g(e.navigation.toc);
  for (let t of e.navigation.landmarks) h(t.target, `Landmark "${t.label}"`, t.id);
  for (let t of e.navigation.pageList)
    (t.label.trim() ||
      r.push({
        level: `warning`,
        code: `page-list-label-empty`,
        category: `structure`,
        subject: t.id,
        chapterId: t.target.chapterId,
        message: `A page-list entry has no label.`,
      }),
      h(t.target, `Page-list entry "${t.label || `Untitled`}"`, t.id));
  e.navigation.landmarks.some((e) => e.type === `bodymatter`) ||
    r.push({
      level: `warning`,
      code: `landmark-bodymatter-missing`,
      category: `structure`,
      message: `The publication has no bodymatter landmark.`,
    });
  let _ = Jc(e);
  for (let e of _.missingImages)
    n.push({
      level: `error`,
      code: `asset-image-missing`,
      category: `assets`,
      subject: e,
      message: `Referenced image "${e}" is missing.`,
    });
  for (let e of _.missingFonts)
    r.push({
      level: `warning`,
      code: `asset-font-missing`,
      category: `assets`,
      subject: e,
      message: `Referenced font "${e}" is missing.`,
    });
  (_.orphanImageIds.length > 0 || _.orphanFontIds.length > 0) &&
    i.push({
      level: `info`,
      code: `asset-orphans`,
      category: `assets`,
      fixId: `remove-orphan-assets`,
      message: `${_.orphanImageIds.length} image(s) and ${_.orphanFontIds.length} font(s) are not referenced.`,
    });
  let v = e.fonts.map((e) => ({
    font: e,
    bytes: Math.floor(e.data.length * 0.75),
  }));
  for (let { font: e, bytes: t } of v)
    t > 2097152 &&
      r.push({
        level: `warning`,
        code: `font-size-large`,
        category: `assets`,
        subject: e.id,
        message: `Embedded font "${e.fileName}" is larger than 2 MB.`,
      });
  (v.reduce((e, t) => e + t.bytes, 0) > 10485760 &&
    r.push({
      level: `warning`,
      code: `font-size-total-large`,
      category: `assets`,
      message: `Embedded fonts total more than 10 MB.`,
    }),
    a.accessibility.accessModeSufficient.length > 0 &&
    a.accessibility.accessModes.length === 0 &&
    r.push({
      level: `warning`,
      code: `accessibility-mode-inconsistent`,
      category: `accessibility`,
      message: `Access-mode-sufficient declarations exist without any declared access mode.`,
    }),
    (t.epubVersion ?? 2) === 2 &&
    (a.direction !== 'default' || a.subtitle || a.accessibility.accessModes.length > 0) &&
    i.push({
      level: `info`,
      code: `metadata-epub3-only`,
      category: `compatibility`,
      message: `Reading direction, title refinements, and accessibility declarations are retained but only emitted in EPUB 3.`,
    }));
  let y = /([^{}]+)\{([^{}]+)\}/g,
    b;
  for (; (b = y.exec(e.globalCss));) {
    let e = /\bcolor\s*:\s*([^;]+)/i.exec(b[2]),
      t = /\bbackground-color\s*:\s*([^;]+)/i.exec(b[2]),
      n = e ? al(e[1]) : null,
      i = t ? al(t[1]) : null;
    n &&
      i &&
      ol(n, i) < 4.5 &&
      r.push({
        level: `warning`,
        code: `css-contrast-low`,
        category: `accessibility`,
        subject: b[1].trim(),
        message: `CSS rule "${b[1].trim()}" has explicit foreground/background contrast below 4.5:1. This is advisory, not certification.`,
      });
  }
  for (let e of Tl(o, {
    epubVersion: t.epubVersion ?? 2,
    analyses: t.analyses,
  }))
    e.level === `error` ? n.push(e) : e.level === `warning` ? r.push(e) : i.push(e);
  return el([...n, ...r, ...i]);
}
var cl = new Set([
  `area`,
  `base`,
  `br`,
  `col`,
  `embed`,
  `hr`,
  `img`,
  `input`,
  `link`,
  `meta`,
  `param`,
  `source`,
  `track`,
  `wbr`,
]),
  ll = new Set([
    `p`,
    `li`,
    `dt`,
    `dd`,
    `option`,
    `optgroup`,
    `tr`,
    `td`,
    `th`,
    `thead`,
    `tbody`,
    `tfoot`,
    `caption`,
    `colgroup`,
  ]),
  ul = {
    p: new Set(
      `address.article.aside.blockquote.details.div.dl.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.main.menu.nav.ol.p.pre.section.table.ul`.split(
        `.`,
      ),
    ),
    li: new Set([`li`]),
    dt: new Set([`dt`, `dd`]),
    dd: new Set([`dt`, `dd`]),
    option: new Set([`option`, `optgroup`]),
    optgroup: new Set([`optgroup`]),
    td: new Set([`td`, `th`, `tr`]),
    th: new Set([`td`, `th`, `tr`]),
    tr: new Set([`tr`]),
    thead: new Set([`tbody`, `tfoot`]),
    tbody: new Set([`tbody`, `tfoot`]),
  },
  dl = new Set([`script`, `style`]),
  fl = new Set([
    `font`,
    `center`,
    `marquee`,
    `strike`,
    `big`,
    `tt`,
    `basefont`,
    `blink`,
    `acronym`,
    `applet`,
    `dir`,
    `frame`,
    `frameset`,
    `noframes`,
  ]),
  pl = new Set([
    `align`,
    `bgcolor`,
    `background`,
    `valign`,
    `cellpadding`,
    `cellspacing`,
    `hspace`,
    `vspace`,
    `longdesc`,
    `char`,
    `charoff`,
    `frameborder`,
  ]),
  ml = {
    name: new Set([`a`, `img`]),
    summary: new Set([`table`]),
    type: new Set([`li`, `ul`]),
    profile: new Set([`head`]),
  },
  hl = new Set(
    `a.abbr.address.area.article.aside.audio.b.base.bdi.bdo.blockquote.body.br.button.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.head.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.link.main.map.mark.math.menu.meta.meter.nav.noscript.object.ol.optgroup.option.output.p.param.picture.pre.progress.q.rp.rt.ruby.s.samp.section.select.small.source.span.strong.style.sub.summary.sup.svg.table.tbody.td.template.textarea.tfoot.th.thead.time.title.tr.track.u.ul.var.video.wbr`.split(
      `.`,
    ),
  );
function gl(e) {
  let t = 0,
    n = -1;
  for (let r = 0; r < e.length; r++) {
    let i = e.charCodeAt(r),
      a = i <= 8 || (i >= 11 && i <= 12) || (i >= 14 && i <= 31) || i === 65534 || i === 65535;
    if (i >= 55296 && i <= 56319) {
      let t = e.charCodeAt(r + 1);
      if (t >= 56320 && t <= 57343) {
        r++;
        continue;
      }
      a = !0;
    } else i >= 56320 && i <= 57343 && (a = !0);
    a && (n === -1 && (n = r), t++);
  }
  return {
    count: t,
    first: n,
  };
}
var _l = /([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*(?:"([^"]*)"|'([^']*)')/g,
  vl = 20;
function yl(e, t) {
  _l.lastIndex = 0;
  let n;
  for (; (n = _l.exec(e)) !== null;) if (n[1].toLowerCase() === t) return n[2] ?? n[3] ?? ``;
  return null;
}
var bl = /^<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)/;
function xl(e, t) {
  let n = [],
    r = 0;
  for (; r < e.length;) {
    let i = e.indexOf(`<`, r);
    if (i === -1) break;
    if (e.startsWith(`<!--`, i)) {
      let n = e.indexOf(`-->`, i + 4);
      if (n === -1) {
        t(`error`, `has an unterminated comment ("<!--" without "-->").`, i, 4);
        break;
      }
      r = n + 3;
      continue;
    }
    if (e[i + 1] === `!` || e[i + 1] === `?`) {
      let t = e.indexOf(`>`, i);
      if (t === -1) break;
      r = t + 1;
      continue;
    }
    let a = bl.exec(e.slice(i, i + 120));
    if (!a) {
      r = i + 1;
      continue;
    }
    let o = i + a[0].length,
      s = null;
    for (; o < e.length;) {
      let t = e[o];
      if (s) t === s && (s = null);
      else if (t === `"` || t === `'`) s = t;
      else if (t === `>`) break;
      o++;
    }
    if (o >= e.length) {
      t(`error`, `has a tag <${a[2]} that is never closed with ">".`, i, a[0].length);
      break;
    }
    let c = e.slice(i, o + 1),
      l = a[2].toLowerCase();
    if (
      (n.push({
        kind: a[1] ? `close` : `open`,
        name: l,
        start: i,
        end: o + 1,
        selfClosing: /\/\s*>$/.test(c),
        raw: c,
      }),
        (r = o + 1),
        !a[1] && dl.has(l) && !/\/\s*>$/.test(c))
    ) {
      let a = RegExp(`</${l}\\s*>`, `i`),
        o = e.slice(r),
        s = a.exec(o);
      if (!s) {
        t(`error`, `has an unclosed <${l}> — everything after it is treated as ${l} content.`, i, c.length);
        break;
      }
      (n.push({
        kind: `close`,
        name: l,
        start: r + s.index,
        end: r + s.index + s[0].length,
        selfClosing: !1,
        raw: s[0],
      }),
        (r = r + s.index + s[0].length));
    }
  }
  return n;
}
function Sl(e, t) {
  let n = e.title?.trim() || `Untitled`,
    r = [],
    i = (t, i, a, o, s = `markup-source`, c = `markup`, l, u) => {
      r.push({
        level: t,
        code: s,
        category: c,
        subject: l,
        fixId: u,
        message: `Chapter "${n}" ${i}`,
        chapterId: e.id,
        offset: a,
        length: o,
        source: `lint`,
      });
    },
    a = gl(e.content);
  a.count > 0 &&
    i(
      `error`,
      `contains ${a.count} invalid XML character(s) (control characters) that would corrupt the EPUB.`,
      a.first,
      1,
    );
  let o = xl(e.content, i),
    s = [],
    c = new Set(),
    l = new Map(),
    u = [],
    d = new Set(),
    f = 0;
  for (let e of o)
    if (e.kind === `open`) {
      let n = yl(e.raw, `id`);
      if (
        (n &&
          (l.has(n)
            ? i(
              `error`,
              `has a duplicate id "${n}" — ids must be unique within a chapter.`,
              e.start,
              e.raw.length,
              `id-duplicate`,
              `markup`,
              n,
              `make-duplicate-ids-unique`,
            )
            : (l.set(n, e.start), c.add(n))),
          e.name === `a`)
      ) {
        let t = yl(e.raw, `name`);
        t && c.add(t);
        let r = yl(e.raw, `href`),
          a = /\b(?:epub:type\s*=\s*["'][^"']*\bnoteref\b|role\s*=\s*["']doc-noteref["'])/i.test(e.raw);
        r
          ? u.push({
            href: r,
            start: e.start,
            length: e.raw.length,
            isNoteref: a,
          })
          : !t &&
          !n &&
          i(
            `warning`,
            `contains an empty link with no destination.`,
            e.start,
            e.raw.length,
            `link-empty`,
            `links`,
          );
      }
      if (
        f === 0 &&
        (e.name === `script`
          ? i(
            `warning`,
            t === 3
              ? `contains <script> — scripts require properties="scripted" in the package and are poorly supported by e-readers; consider removing it.`
              : `contains <script> — EPUB 2 does not support scripting; readers will ignore it.`,
            e.start,
            e.raw.length,
          )
          : fl.has(e.name)
            ? i(
              `warning`,
              `uses obsolete element <${e.name}> — use CSS styling instead.`,
              e.start,
              e.raw.length,
              `markup-obsolete`,
              `compatibility`,
              e.name,
              `modernize-markup`,
            )
            : hl.has(e.name) ||
            e.name.includes(`:`) ||
            d.has(e.name) ||
            (d.add(e.name),
              i(
                `warning`,
                `uses unknown element <${e.name}> — possibly a typo; readers will ignore it.`,
                e.start,
                e.raw.length,
              )),
          t === 3)
      ) {
        _l.lastIndex = 0;
        let t;
        for (; (t = _l.exec(e.raw)) !== null;) {
          let n = t[1].toLowerCase();
          (pl.has(n) || ml[n]?.has(e.name)) &&
            i(
              `warning`,
              `uses attribute "${n}" on <${e.name}> — obsolete in EPUB 3 (XHTML5); use CSS instead.`,
              e.start,
              e.raw.length,
            );
        }
      }
      if (
        ((e.name === `svg` || e.name === `math`) && (e.selfClosing || f++, e.selfClosing)) ||
        cl.has(e.name)
      )
        continue;
      for (; s.length > 0;) {
        let t = ul[s[s.length - 1].name];
        if (t && t.has(e.name)) s.pop();
        else break;
      }
      if (e.selfClosing) {
        f === 0 &&
          i(
            `warning`,
            `uses self-closing syntax on non-void <${e.name}/> — HTML treats it as an opening tag, which can restructure your layout.`,
            e.start,
            e.raw.length,
          );
        continue;
      }
      s.push({
        name: e.name,
        start: e.start,
        length: e.raw.length,
      });
    } else {
      if (((e.name === `svg` || e.name === `math`) && (f = Math.max(0, f - 1)), cl.has(e.name))) {
        i(
          `warning`,
          `has a closing tag </${e.name}> for a void element — it will be dropped on export.`,
          e.start,
          e.raw.length,
        );
        continue;
      }
      let t = -1;
      for (let n = s.length - 1; n >= 0; n--)
        if (s[n].name === e.name) {
          t = n;
          break;
        }
      if (t === -1) {
        i(
          `error`,
          `has a stray closing tag </${e.name}> with no matching opening tag.`,
          e.start,
          e.raw.length,
        );
        continue;
      }
      for (let n = s.length - 1; n > t; n--) {
        let t = s[n];
        ll.has(t.name) ||
          i(
            `error`,
            `has a mis-nested <${t.name}> — it is still open when </${e.name}> closes.`,
            t.start,
            t.length,
          );
      }
      s.length = t;
    }
  for (let e of s)
    ll.has(e.name) ||
      i(
        `error`,
        `has a <${e.name}> that is never closed — the exporter will auto-close it, which can restructure your layout.`,
        e.start,
        e.length,
      );
  let p = 0;
  for (let e of o) {
    if (e.kind !== `open`) continue;
    let t = /^h([1-6])$/.exec(e.name);
    if (t) {
      let n = Number(t[1]);
      (p > 0 &&
        n > p + 1 &&
        i(
          `warning`,
          `skips from heading level ${p} to ${n}.`,
          e.start,
          e.raw.length,
          `heading-level-skipped`,
          `accessibility`,
        ),
        (p = n));
    }
    if (e.name === `img`) {
      let t = yl(e.raw, `alt`),
        n = yl(e.raw, `src`) || ``;
      t === null
        ? i(
          `error`,
          `has an image without an alt attribute.`,
          e.start,
          e.raw.length,
          `image-alt-missing`,
          `accessibility`,
          n,
        )
        : t &&
        (/^(?:image|photo|picture|graphic|img)$/i.test(t.trim()) ||
          t.trim().toLowerCase() === (n.split(`/`).pop() || ``).replace(/\.[^.]+$/, ``).toLowerCase()) &&
        i(
          `warning`,
          `uses placeholder alternative text "${t}".`,
          e.start,
          e.raw.length,
          `image-alt-placeholder`,
          `accessibility`,
          n,
        );
    }
    let n = yl(e.raw, `lang`) || yl(e.raw, `xml:lang`);
    (n &&
      !/^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/i.test(n) &&
      i(
        `warning`,
        `uses invalid language tag "${n}".`,
        e.start,
        e.raw.length,
        `language-invalid`,
        `accessibility`,
        n,
      ),
      /\b(?:epub:type\s*=\s*["'][^"']*\bpagebreak\b|role\s*=\s*["']doc-pagebreak["'])/i.test(e.raw) &&
      !/\b(?:aria-label|title)\s*=/i.test(e.raw) &&
      i(
        `warning`,
        `has an unlabeled page break.`,
        e.start,
        e.raw.length,
        `pagebreak-unlabeled`,
        `accessibility`,
      ));
  }
  let m = /<table\b[^>]*>[\s\S]*?<\/table\s*>/gi,
    h;
  for (; (h = m.exec(e.content));)
    /<th\b/i.test(h[0]) ||
      i(
        `warning`,
        `has a table without header cells.`,
        h.index,
        h[0].length,
        `table-header-missing`,
        `accessibility`,
      );
  let g = /<a\b[^>]*href\s*=\s*(["'])(.*?)\1[^>]*>([\s\S]*?)<\/a\s*>/gi,
    _;
  for (; (_ = g.exec(e.content));) {
    let e = _[3]
      .replace(/<[^>]+>/g, ``)
      .replace(/\s+/g, ` `)
      .trim();
    (!e || /^(?:click here|here|more|link|read more)$/i.test(e)) &&
      i(
        `warning`,
        `has an empty or ambiguous link label.`,
        _.index,
        _[0].length,
        `link-label-ambiguous`,
        `accessibility`,
      );
  }
  for (let e of u) {
    if (!e.isNoteref) continue;
    let t = e.href.startsWith(`#`) ? e.href.slice(1) : ``;
    t &&
      !c.has(t) &&
      i(
        `warning`,
        `has a footnote reference to missing note "#${t}".`,
        e.start,
        e.length,
        `footnote-target-missing`,
        `accessibility`,
        t,
      );
  }
  return {
    issues: r,
    anchorIds: c,
    links: u,
  };
}
function Cl(e, t, n) {
  let r = {
    error: 0,
    warning: 1,
    info: 2,
  },
    i = [...e].sort((e, t) => r[e.level] - r[t.level] || (e.offset ?? 0) - (t.offset ?? 0));
  if (i.length <= vl) return i;
  let a = i.slice(0, vl);
  return (
    a.push({
      level: `info`,
      message: `Chapter "${t}" has ${i.length - vl} more markup issue(s) not shown.`,
      chapterId: n,
      source: `lint`,
    }),
    a
  );
}
var wl = /\.x?html?$/i;
function Tl(e, t = {}) {
  let n = t.epubVersion ?? 2,
    r = e.map((e) => ({
      chapter: e,
      ...(t.analyses?.get(e.id) ?? Sl(e, n)),
    })),
    i = new Map();
  for (let e of r) {
    let t = {
      chapter: e.chapter,
      anchorIds: e.anchorIds,
    };
    for (let n of [
      e.chapter.originalFileName,
      e.chapter.originalFilePath,
      ...(e.chapter.originalFileAliases ?? []),
    ]) {
      if (!n) continue;
      let e = n.replace(/^\.\/+/, ``).replace(/\\/g, `/`);
      i.has(e) || i.set(e, t);
      let r = e.split(`/`).pop();
      r && !i.has(r) && i.set(r, t);
    }
  }
  let a = [];
  for (let e of r) {
    let t = e.chapter.title?.trim() || `Untitled`,
      n = (n, r, i) => {
        e.issues.push({
          level: `warning`,
          code: `link-target-broken`,
          category: `links`,
          message: `Chapter "${t}" ${n}`,
          chapterId: e.chapter.id,
          offset: r,
          length: i,
          source: `lint`,
        });
      };
    for (let t of e.links) {
      let r = t.href.trim();
      if (/^(https?:|mailto:|tel:|ftp:|data:)/i.test(r)) continue;
      let [a, o] = r.split(`#`);
      if (!a) {
        o && !e.anchorIds.has(o) && n(`links to missing anchor "#${o}".`, t.start, t.length);
        continue;
      }
      let s = a.replace(/^\.\/+/, ``).replace(/\\/g, `/`),
        c = s;
      try {
        c = decodeURIComponent(s);
      } catch { }
      let l = c.split(`/`).pop() || s.split(`/`).pop() || ``,
        u = i.get(c) ?? i.get(s) ?? i.get(l);
      u
        ? o &&
        !u.anchorIds.has(o) &&
        n(
          `links to missing anchor "#${o}" in chapter "${u.chapter.title?.trim() || `Untitled`}".`,
          t.start,
          t.length,
        )
        : wl.test(l) && n(`links to "${l}", which is not a chapter in this book.`, t.start, t.length);
    }
    a.push(...Cl(e.issues, t, e.chapter.id));
  }
  return el(a);
}
var El = 500,
  Dl = (e) => {
    let [t, n] = (0, React.useState)([]),
      [r, i] = (0, React.useState)(!0),
      a = (0, React.useRef)(new Map());
    (0, React.useEffect)(() => {
      i(!0);
      let t = window.setTimeout(() => {
        let t = new Map(),
          r = new Set(e.chapters.map((e) => e.id));
        for (let e of a.current.keys()) r.has(e) || a.current.delete(e);
        for (let n of e.chapters) {
          let r = a.current.get(n.id);
          if (r?.content === n.content && r.version === e.health.targetVersion) {
            t.set(n.id, r.analysis);
            continue;
          }
          let i = Sl(n, e.health.targetVersion);
          (a.current.set(n.id, {
            content: n.content,
            version: e.health.targetVersion,
            analysis: i,
          }),
            t.set(n.id, i));
        }
        (n(
          sl(e, {
            epubVersion: e.health.targetVersion,
            analyses: t,
          }),
        ),
          i(!1));
      }, El);
      return () => window.clearTimeout(t);
    }, [e]);
    let o = new Set(e.health.ignoredIssueKeys),
      s = t.filter((e) => !o.has(e.key));
    return {
      issues: s,
      allIssues: t,
      errorCount: s.filter((e) => e.level === `error`).length,
      warningCount: s.filter((e) => e.level === `warning`).length,
      pending: r,
    };
  };
function Ol({
  cancelPendingAutosave: e,
  saveCurrentNow: t,
  applyProjectRecord: n,
  setProjects: r,
  setToastMessage: i,
  returnToBook: a,
}) {
  return (0, React.useCallback)(
    async (o, s, c, l) => {
      try {
        if ((e(), await t(), c.mode === `new`)) {
          let e = restoreBookState({
            metadata: {
              ...Wt,
              title: s,
            },
            chapters: o,
            images: l,
            activeChapterId: o[0]?.id ?? null,
          }),
            t = await projectLibrary.create(e, s);
          (n(t), await projectLibrary.setLastProjectId(t.id), r(await projectLibrary.list()));
        } else {
          let e = await projectLibrary.load(c.projectId);
          if (!e) {
            i(`Target book not found`);
            return;
          }
          let t = e.state.chapters.length,
            a = new Set(e.state.images.map((e) => e.fileName)),
            s = l.filter((e) => !a.has(e.fileName)),
            u = {
              ...e,
              state: {
                ...e.state,
                chapters: [
                  ...e.state.chapters,
                  ...o.map((e, n) => ({
                    ...e,
                    order: t + n + 1,
                  })),
                ],
                images: [...e.state.images, ...s],
              },
              updatedAt: Date.now(),
            };
          (await projectLibrary.save(u),
            n(u),
            await projectLibrary.setLastProjectId(u.id),
            r(await projectLibrary.list()));
        }
        (a(), i(`Added ${o.length} chapter(s) from OCR`));
      } catch (e) {
        i(`Failed to send to book: ${e instanceof Error ? e.message : String(e)}`);
      }
    },
    [n, e, a, t, r, i],
  );
}
var kl = `welcomeAdDismissedDate`,
  Al = `welcomeAdShownThisSession`,
  jl = new Map(),
  Ml = {
    getItem(e) {
      try {
        return window.sessionStorage.getItem(e);
      } catch {
        return jl.get(e) ?? null;
      }
    },
    setItem(e, t) {
      try {
        window.sessionStorage.setItem(e, t);
      } catch {
        jl.set(e, t);
      }
    },
  };
function Nl(e) {
  let t = new Date(e),
    n = (e) => String(e).padStart(2, `0`);
  return `${t.getFullYear()}-${n(t.getMonth() + 1)}-${n(t.getDate())}`;
}
async function Pl(e = G, t = Ml, n = Date.now()) {
  try {
    return !t.getItem(Al) && (await e.getSetting(kl)) !== Nl(n);
  } catch (e) {
    return (console.warn(`welcome ad: eligibility check failed`, e), !1);
  }
}
function Fl(e = Ml) {
  try {
    e.setItem(Al, `1`);
  } catch (e) {
    console.warn(`welcome ad: failed to mark shown`, e);
  }
}
async function Il(e = G, t = Date.now()) {
  try {
    await e.setSetting(kl, Nl(t));
  } catch (e) {
    console.warn(`welcome ad: failed to suppress for today`, e);
  }
}
function Ll(e) {
  let [t, n] = (0, React.useState)(!1),
    [r, i] = (0, React.useState)(!1);
  return (
    (0, React.useEffect)(() => {
      if (!e) return;
      if (jr()) {
        i(!0);
        return;
      }
      let t = !1;
      return (
        Pl()
          .then((e) => {
            t || (e && (Fl(), n(!0)));
          })
          .finally(() => {
            t || i(!0);
          }),
        () => {
          t = !0;
        }
      );
    }, [e]),
    {
      isOpen: t,
      close: (0, React.useCallback)((e) => {
        (e && Il(), n(!1));
      }, []),
      ready: r,
    }
  );
}
var Rl = 2e4,
  zl = 40,
  Bl = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
function Vl(e, t) {
  let n = t.isRegex ? e : Bl(e),
    r = t.caseSensitive ? `g` : `gi`;
  try {
    return new RegExp(n, r + `u`);
  } catch {
    return new RegExp(n, r);
  }
}
function Hl(e, t, n) {
  let r = Math.max(0, t - zl),
    i = Math.min(e.length, n + zl),
    a = e.slice(r, t),
    o = a.lastIndexOf(`
`);
  o !== -1 && (a = a.slice(o + 1));
  let s = e.slice(n, i),
    c = s.indexOf(`
`);
  return (
    c !== -1 && (s = s.slice(0, c)),
    s.endsWith(`\r`) && (s = s.slice(0, -1)),
    {
      before: a,
      after: s,
    }
  );
}
function Ul(e, t, n) {
  if (!t)
    return {
      matches: [],
      capped: !1,
    };
  let r = Vl(t, n),
    i = [];
  for (let t of e) {
    let e = t.content;
    r.lastIndex = 0;
    let n = 1,
      a = 0,
      o;
    for (; (o = r.exec(e)) !== null;) {
      let s = o.index,
        c = s + o[0].length;
      for (let t = a; t < s; t++) e.charCodeAt(t) === 10 && n++;
      if (
        ((a = s),
          i.push({
            chapterId: t.id,
            chapterTitle: t.title,
            start: s,
            end: c,
            line: n,
            matchText: o[0],
            ...Hl(e, s, c),
          }),
          i.length >= 1e3)
      )
        return {
          matches: i,
          capped: !0,
        };
      if (o[0].length === 0) {
        let t = e.codePointAt(r.lastIndex);
        r.lastIndex += r.unicode && t !== void 0 && t > 65535 ? 2 : 1;
      }
    }
  }
  return {
    matches: i,
    capped: !1,
  };
}
function Wl(e, t, n, r, i) {
  if (e.slice(t.start, t.end) !== t.matchText) return null;
  if (i.isRegex) {
    let a = Vl(r, i),
      o = new RegExp(a.source, a.flags.replace(`g`, `y`));
    o.lastIndex = t.start;
    let s = o.exec(e);
    return !s || s[0] !== t.matchText ? null : ((o.lastIndex = t.start), e.replace(o, n));
  }
  return e.slice(0, t.start) + n + e.slice(t.end);
}
var Gl = (e, t, n, r) => {
  let i = new RegExp(n.source, n.flags.replace(`g`, `y`));
  i.lastIndex = t.index;
  let a = e.replace(i, r),
    o = e.length - t.index - t[0].length;
  return a.slice(t.index, a.length - o);
};
function Kl(e, t, n, r, i) {
  if (!t)
    return {
      rows: [],
      incomplete: !1,
    };
  let a = i.kind === `selected` ? new Set(i.ids) : null,
    o = i.kind === `current` ? e.slice(0, 1) : e.filter((e) => i.kind === `all` || a?.has(e.id)),
    s = [],
    c = Vl(t, n);
  for (let e of o) {
    c.lastIndex = 0;
    let t = 1,
      i = 0,
      a;
    for (; (a = c.exec(e.content));) {
      let o = a.index,
        l = o + a[0].length;
      for (let n = i; n < o; n += 1) e.content.charCodeAt(n) === 10 && (t += 1);
      if (
        ((i = o),
          s.push({
            id: `${e.id}:${o}:${s.length}`,
            chapterId: e.id,
            chapterTitle: e.title,
            start: o,
            end: l,
            line: t,
            before: Hl(e.content, o, l).before,
            after: Hl(e.content, o, l).after,
            matchText: a[0],
            replacement: n.isRegex ? Gl(e.content, a, c, r) : r,
          }),
          s.length > 2e4)
      )
        return {
          rows: s.slice(0, Rl),
          incomplete: !0,
        };
      if (a[0].length === 0) {
        let t = e.content.codePointAt(c.lastIndex);
        c.lastIndex += c.unicode && t !== void 0 && t > 65535 ? 2 : 1;
      }
    }
  }
  return {
    rows: s,
    incomplete: !1,
  };
}
function ql(e, t) {
  let n = new Map(e.map((e) => [e.id, e]));
  for (let r of t) {
    let t = n.get(r.chapterId);
    if (!t || t.content.slice(r.start, r.end) !== r.matchText)
      return {
        chapters: e,
        count: 0,
        stale: !0,
      };
  }
  let r = new Map();
  for (let e of t) {
    let t = r.get(e.chapterId) ?? [];
    (t.push(e), r.set(e.chapterId, t));
  }
  return {
    chapters: e.map((e) => {
      let t = r.get(e.id);
      if (!t) return e;
      let n = e.content;
      for (let e of [...t].sort((e, t) => t.start - e.start))
        n = n.slice(0, e.start) + e.replacement + n.slice(e.end);
      return {
        ...e,
        content: n,
      };
    }),
    count: t.length,
    stale: !1,
  };
}
var Jl = (e) => (e.length > 24 ? e.slice(0, 24) + `…` : e);
function Yl({
  stateRef: e,
  setState: t,
  setSyncState: n,
  setEditorMode: r,
  setIsSidebarOpen: i,
  setIsExportModalOpen: a,
  setPackageIssues: o,
  setToastMessage: s,
  pushHistory: c,
  remountVisualEditor: l,
}) {
  let u = (0, React.useCallback)(
    (e) => {
      (r(`source`),
        t((t) =>
          t.activeChapterId === e.chapterId
            ? t
            : {
              ...t,
              activeChapterId: e.chapterId,
            },
        ),
        n({
          line: e.line,
          source: `search`,
          timestamp: Date.now(),
          chapterId: e.chapterId,
          selection: {
            from: e.start,
            to: e.end,
            text: e.matchText,
          },
        }),
        window.innerWidth < 768 && i(!1));
    },
    [r, t, n, i],
  ),
    d = (0, React.useCallback)(
      (s) => {
        let { chapterId: c } = s;
        if (
          (a(!1),
            o([]),
            t((e) =>
              e.activeChapterId === c
                ? e
                : {
                  ...e,
                  activeChapterId: c,
                },
            ),
            r(`source`),
            s.offset == null)
        )
          return;
        let l = e.current.chapters.find((e) => e.id === c);
        if (!l) return;
        let u = Math.min(s.offset, l.content.length),
          d = Math.min(u + (s.length ?? 0), l.content.length),
          f = 1;
        for (let e = 0; e < u; e += 1) l.content.charCodeAt(e) === 10 && (f += 1);
        (n({
          line: f,
          source: `search`,
          timestamp: Date.now(),
          chapterId: c,
          selection: {
            from: u,
            to: d,
            text: l.content.slice(u, d),
          },
        }),
          window.innerWidth < 768 && i(!1));
      },
      [e, a, o, t, r, n, i],
    );
  return {
    handleJumpToMatch: u,
    handleGoToSource: d,
    handleGoToIssue: (0, React.useCallback)(
      (e) => {
        e.chapterId &&
          d({
            chapterId: e.chapterId,
            offset: e.offset,
            length: e.length,
          });
      },
      [d],
    ),
    handleReplaceMatch: (0, React.useCallback)(
      (n, r, i, a) => {
        let o = e.current.chapters.find((e) => e.id === n.chapterId);
        if (!o) return !1;
        let u = Wl(o.content, n, r, i, a);
        return u === null
          ? (s(`That match changed — results refreshed`), !1)
          : (c(`Replace "${Jl(i)}"`),
            t((e) => ({
              ...e,
              chapters: e.chapters.map((e) =>
                e.id === n.chapterId
                  ? {
                    ...e,
                    content: u,
                  }
                  : e,
              ),
            })),
            l(),
            s(`Replaced 1 match`),
            u.length - o.content.length + (n.end - n.start));
      },
      [e, s, c, t, l],
    ),
  };
}
function Xl({
  stateRef: e,
  setState: t,
  insertChapterImageRef: n,
  requestImageIntent: r,
  setIsImageManagerOpen: i,
  setToastMessage: a,
  pushHistory: o,
  runCheckpointedMutation: s,
  showAlert: c,
}) {
  let l = async (n) => {
    let r = await Na(n),
      i = ja(n.name),
      a = new Set(e.current.images.map((e) => e.fileName)),
      o = Ma(n.name, a),
      s = {
        id: crypto.randomUUID(),
        fileName: o,
        data: r,
        type: i,
      };
    return (
      t((e) => ({
        ...e,
        images: [...e.images, s],
      })),
      {
        path: `../Images/${o}`,
        dataUri: `data:${i};base64,${r}`,
      }
    );
  },
    u = async (e) => {
      let n = [];
      for (let t of e)
        try {
          n.push({
            name: t.name,
            data: await Na(t),
          });
        } catch (e) {
          console.error(`Failed to read image ${t.name}`, e);
        }
      n.length === 0
        ? c(`Add Failed`, `Could not read the selected image files.`, `error`)
        : (o(n.length === 1 ? `Add image` : `Add ${n.length} images`),
          t((e) => {
            let t = new Set(e.images.map((e) => e.fileName)),
              r = n.map(({ name: e, data: n }) => {
                let r = Ma(e, t);
                return (
                  t.add(r),
                  {
                    id: crypto.randomUUID(),
                    fileName: r,
                    data: n,
                    type: ja(e),
                  }
                );
              });
            return {
              ...e,
              images: [...e.images, ...r],
            };
          }),
          a(n.length === 1 ? `Added 1 image` : `Added ${n.length} images`));
    },
    d = (n) => {
      let r = e.current.images.find((e) => e.id === n);
      if (!r) return;
      let i = Jc(e.current).references.filter((e) => e.assetKind === `image` && e.fileName === r.fileName);
      i.length > 0 || r.isCover
        ? c(
          `Image Is In Use`,
          r.isCover
            ? `"${r.fileName}" is the cover image. Choose another cover before deleting it.`
            : `"${r.fileName}" has ${i.length} reference${i.length === 1 ? `` : `s`}. Remove or replace those occurrences first.`,
          `error`,
        )
        : (o(`Delete image`),
          t((e) => ({
            ...e,
            images: e.images.filter((e) => e.id !== n),
          })),
          a(`Deleted ${r.fileName}`));
    },
    f = async (t) => {
      let o = n.current;
      if (!e.current.activeChapterId || !o) {
        a(`Open a chapter to insert an image`);
        return;
      }
      let s = await r(t.fileName);
      s && (i(!1), o(t, s), a(`Inserted ${t.fileName}`));
    },
    p = (e, n) => {
      s ? s(e, n, () => o(e)) : (o(e), t(n));
    };
  return {
    handleAddImage: l,
    handleAddImagesFromManager: u,
    handleRemoveImage: d,
    handleInsertImage: f,
    renameImage: (t, n) => {
      let r = n.trim();
      if (!r || r.includes(`/`) || r.includes(`\\`) || r === `.` || r === `..`) {
        c(`Invalid Filename`, `Use a single image filename without folders.`, `error`);
        return;
      }
      let i = e.current.images.find((e) => e.id === t);
      i &&
        i.fileName !== r &&
        (e.current.images.some((e) => e.id !== t && e.fileName === r)
          ? c(`Filename In Use`, `"${r}" already exists.`, `error`)
          : p(`Rename image`, (e) => {
            let n = Zc(e, i.fileName, r);
            return {
              ...n,
              images: n.images.map((e) =>
                e.id === t
                  ? {
                    ...e,
                    fileName: r,
                  }
                  : e,
              ),
            };
          }));
    },
    replaceImage: async (t, n) => {
      let r = e.current.images.find((e) => e.id === t);
      if (!r) return;
      let i = await Na(n),
        a = ja(n.name),
        o = n.name.includes(`.`) ? n.name.slice(n.name.lastIndexOf(`.`)) : ``,
        s = r.fileName.replace(/\.[^.]+$/, ``),
        c = `${s}${o || r.fileName.slice(s.length)}`;
      p(`Replace image`, (e) => {
        let n = c === r.fileName ? e : Zc(e, r.fileName, c);
        return {
          ...n,
          images: n.images.map((e) =>
            e.id === t
              ? {
                ...e,
                fileName: c,
                type: a,
                data: i,
              }
              : e,
          ),
        };
      });
    },
    cleanupOrphans: () => {
      let t = Jc(e.current),
        n = new Set(t.orphanImageIds);
      n.size !== 0 &&
        p(`Remove orphan images`, (e) => ({
          ...e,
          images: e.images.filter((e) => !n.has(e.id)),
        }));
    },
    consolidateDuplicates: async () => {
      let t = new Map(),
        n = new Map();
      for (let r of e.current.images) {
        let e = Uint8Array.from(atob(r.data), (e) => e.charCodeAt(0)),
          i = await crypto.subtle.digest(`SHA-256`, e),
          a = Array.from(new Uint8Array(i), (e) => e.toString(16).padStart(2, `0`)).join(``),
          o = t.get(a);
        o ? n.set(r.id, o) : t.set(a, r);
      }
      n.size !== 0 &&
        p(`Consolidate duplicate images`, (e) => {
          let t = e;
          for (let [r, i] of n) {
            let n = e.images.find((e) => e.id === r);
            n && (t = Zc(t, n.fileName, i.fileName));
          }
          return {
            ...t,
            images: t.images
              .filter((e) => !n.has(e.id))
              .map((t) =>
                Array.from(n).some(([n, r]) => r.id === t.id && e.images.find((e) => e.id === n)?.isCover)
                  ? {
                    ...t,
                    isCover: !0,
                  }
                  : t,
              ),
          };
        });
    },
    setAsCover: (t, n) => {
      let r = e.current.images.find((e) => e.id === t);
      r &&
        p(`Set cover image`, (e) => ({
          ...e,
          coverImage: `data:${r.type};base64,${r.data}`,
          metadata: {
            ...e.metadata,
            coverAltText: n,
          },
          images: e.images.map((e) => ({
            ...e,
            isCover: e.id === t,
          })),
        }));
    },
  };
}
function Zl({
  state: e,
  setState: t,
  userTemplates: n,
  pushHistory: r,
  invalidateRedo: i,
  runCheckpointedMutation: a,
  remountVisualEditor: o,
  setIsMetadataOpen: s,
  showAlert: c,
  showConfirm: l,
}) {
  let u = (e, n, i = !1) => {
    a
      ? a(e, n, () => {
        (r(e), i && o?.());
      })
      : (r(e), t(n), i && o?.());
  },
    d = (i) => {
      r(`Add chapter`);
      let a = crypto.randomUUID().slice(0, 8),
        o = i === void 0 ? e.chapters.length : i + 1,
        s = e.chapters.length + 1,
        c = `Chapter ${s}`,
        l = $a(e.activeTemplateId ?? null, n),
        u = It(
          no(l.html, {
            n: s,
            title: c,
          }),
        );
      t((e) => {
        let t = po(e.images, l.images, u),
          n = {
            id: a,
            title: c,
            content: t.content,
            order: o + 1,
            matter: `bodymatter`,
            semantic: `chapter`,
            linear: !0,
            notes: ``,
          },
          r = [...e.chapters];
        r.splice(o, 0, n);
        let i = r.map((e, t) => ({
          ...e,
          order: t + 1,
        })),
          s = i[Math.max(0, o - 1)],
          d =
            s && s.id !== a
              ? Gt(e.navigation, s.id, n)
              : {
                ...e.navigation,
                toc: [
                  {
                    id: crypto.randomUUID(),
                    label: c,
                    labelMode: `derived`,
                    target: {
                      chapterId: a,
                    },
                    included: !0,
                    children: [],
                  },
                  ...e.navigation.toc,
                ],
              };
        return {
          ...e,
          chapters: i,
          navigation: d,
          images: t.images,
          activeChapterId: a,
        };
      });
    },
    f = () => {
      r(`Add chapter`);
      let i = crypto.randomUUID().slice(0, 8),
        a = `New Chapter`,
        o = $a(e.activeTemplateId ?? null, n),
        s = It(
          no(o.html, {
            n: 1,
            title: a,
          }),
        );
      t((e) => {
        let t = po(e.images, o.images, s),
          n = [
            {
              id: i,
              title: a,
              content: t.content,
              order: 0,
              matter: `bodymatter`,
              semantic: `chapter`,
              linear: !0,
              notes: ``,
            },
            ...e.chapters,
          ].map((e, t) => ({
            ...e,
            order: t + 1,
          }));
        return {
          ...e,
          chapters: n,
          images: t.images,
          activeChapterId: i,
          navigation: {
            ...e.navigation,
            toc: [
              {
                id: crypto.randomUUID(),
                label: a,
                labelMode: `derived`,
                target: {
                  chapterId: i,
                },
                included: !0,
                children: [],
              },
              ...e.navigation.toc,
            ],
          },
        };
      });
    },
    p = () => {
      if (!e.coverImage) {
        (c(`Missing Cover`, `Please set a cover image in Metadata first.`, `error`), s(!0));
        return;
      }
      r(`Add cover page`);
      let n = crypto.randomUUID().slice(0, 8),
        i = e.coverImage.startsWith(`data:image/png`),
        a = i ? `png` : `jpg`,
        o = i ? `image/png` : `image/jpeg`,
        l = `cover_page.${a}`,
        u = {
          id: crypto.randomUUID(),
          fileName: l,
          data: e.coverImage.split(`,`)[1],
          type: o,
        },
        d = `
<div style="height: 100vh; display: flex; justify-content: center; align-items: center; page-break-after: always;">
  <img src="../Images/${l}" alt="Cover" style="max-width: 100%; max-height: 100%; object-fit: contain;" />
</div>`,
        f = {
          id: n,
          title: `Cover`,
          content: It(d),
          order: 0,
          matter: `frontmatter`,
          semantic: `cover`,
          linear: !0,
          notes: ``,
        };
      t((e) => {
        let t = e.images.some((e) => e.fileName === l) ? e.images : [...e.images, u],
          r = [f, ...e.chapters].map((e, t) => ({
            ...e,
            order: t + 1,
          }));
        return {
          ...e,
          chapters: r,
          images: t,
          activeChapterId: n,
          navigation: {
            ...e.navigation,
            toc: [
              {
                id: crypto.randomUUID(),
                label: f.title,
                labelMode: `derived`,
                target: {
                  chapterId: n,
                },
                included: !0,
                children: [],
              },
              ...e.navigation.toc,
            ],
            landmarks: [
              {
                id: crypto.randomUUID(),
                type: `cover`,
                label: `Cover`,
                target: {
                  chapterId: n,
                },
              },
              ...e.navigation.landmarks.filter((e) => e.type !== `cover`),
            ],
          },
        };
      });
    },
    m = () => {
      r(`Add book info page`);
      let n = crypto.randomUUID().slice(0, 8),
        { title: i, publisher: a, description: o } = e.metadata,
        s = Ot(e.metadata),
        c = Bt(o),
        l = c ? (/<(?:p|h[1-3])>/.test(c) ? c : `<p>${c}</p>`) : `<p>No description available.</p>`,
        u = `
  <h1>${K(i)}</h1>
  <p style="text-indent:0; margin-top: 1em; font-size: 1.2em; text-align: center;"><strong>${K(s)}</strong></p>
  <p style="text-indent:0; margin-top: 0.5em; color: #666; text-align: center;">${K(a)}</p>
<hr style="margin: 3em 0; border: 0; border-top: 1px solid #eee;" />
<div style="text-align: justify; margin: 0 5%;">
  <h3>Synopsis</h3>
  ${l}
</div>`,
        d = {
          id: n,
          title: `Book Info`,
          content: It(u),
          order: 0,
          matter: `frontmatter`,
          semantic: `titlepage`,
          linear: !0,
          notes: ``,
        };
      t((e) => {
        let t = [d, ...e.chapters].map((e, t) => ({
          ...e,
          order: t + 1,
        }));
        return {
          ...e,
          chapters: t,
          activeChapterId: n,
          navigation: {
            ...e.navigation,
            toc: [
              {
                id: crypto.randomUUID(),
                label: d.title,
                labelMode: `derived`,
                target: {
                  chapterId: n,
                },
                included: !0,
                children: [],
              },
              ...e.navigation.toc,
            ],
            landmarks: [
              {
                id: crypto.randomUUID(),
                type: `titlepage`,
                label: `Title page`,
                target: {
                  chapterId: n,
                },
              },
              ...e.navigation.landmarks.filter((e) => e.type !== `titlepage`),
            ],
          },
        };
      });
    },
    h = (e, n) => {
      e !== n &&
        (r(`Reorder chapters`),
          t((t) => {
            let r = [...t.chapters],
              [i] = r.splice(e, 1);
            return (
              r.splice(n, 0, i),
              {
                ...t,
                chapters: r.map((e, t) => ({
                  ...e,
                  order: t + 1,
                })),
              }
            );
          }));
    },
    g = (n) => {
      e.chapters.length <= 1 ||
        l(
          `Delete Chapter`,
          `Are you sure you want to delete this chapter?`,
          () => {
            (r(`Delete chapter`),
              t((e) => {
                let t = e.chapters.filter((e) => e.id !== n);
                return {
                  ...e,
                  chapters: t,
                  navigation: Kt(e.navigation, [n]),
                  activeChapterId: e.activeChapterId === n ? t[0].id : e.activeChapterId,
                };
              }));
          },
          `error`,
        );
    },
    _ = (e) => {
      let t = new Set(e);
      t.size !== 0 &&
        u(
          `Duplicate chapters`,
          (e) => {
            let n = e.navigation,
              r = [];
            for (let i of e.chapters) {
              if ((r.push(i), !t.has(i.id))) continue;
              let { originalFileName: e, originalFilePath: a, originalFileAliases: o, ...s } = i,
                c = {
                  ...structuredClone(s),
                  id: crypto.randomUUID().slice(0, 8),
                  title: `${i.title} Copy`,
                  order: 0,
                };
              (r.push(c), (n = Gt(n, i.id, c)));
            }
            return {
              ...e,
              chapters: r.map((e, t) => ({
                ...e,
                order: t + 1,
              })),
              navigation: n,
            };
          },
          !0,
        );
    },
    v = (t) => {
      let n = new Set(t),
        r = e.chapters.flatMap((e, t) => (n.has(e.id) ? [t] : []));
      r.length < 2 || r.some((e, t) => t > 0 && e !== r[t - 1] + 1)
        ? c(`Cannot Merge`, `Select two or more contiguous chapters.`, `info`)
        : u(
          `Merge chapters`,
          (e) => {
            let t = e.chapters.filter((e) => n.has(e.id)),
              r = t[0];
            if (!r || t.length < 2) return e;
            let i = t.slice(1).map((e) => e.id),
              a = Array.from(
                new Set(
                  t.flatMap((e) =>
                    [e.originalFileName, e.originalFilePath, ...(e.originalFileAliases ?? [])].filter(
                      (e) => !!e,
                    ),
                  ),
                ),
              ),
              o = t.filter((e) => e.notes?.trim()).map((e) => `${e.title}\n${e.notes.trim()}`).join(`

`),
              s = t.map((e) => e.goalTarget).filter((e) => typeof e == `number`),
              c = {
                ...r,
                content: t.map((e) => e.content).join(`

`),
                notes: o,
                ...(s.length > 0
                  ? {
                    goalTarget: s.reduce((e, t) => e + t, 0),
                  }
                  : {}),
                originalFileAliases: a,
              },
              l = e.chapters
                .filter((e) => !i.includes(e.id))
                .map((e) => (e.id === r.id ? c : e))
                .map((e, t) => ({
                  ...e,
                  order: t + 1,
                }));
            return {
              ...e,
              chapters: l,
              activeChapterId: r.id,
              navigation: en(e.navigation, i, r.id),
            };
          },
          !0,
        );
    },
    y = (t) => {
      let n = new Set(t);
      n.size !== 0 &&
        (n.size >= e.chapters.length
          ? c(`Cannot Delete`, `A book must keep at least one chapter.`, `info`)
          : u(`Delete chapters`, (e) => {
            let t = e.chapters.findIndex((t) => t.id === e.activeChapterId),
              r = e.chapters
                .filter((e) => !n.has(e.id))
                .map((e, t) => ({
                  ...e,
                  order: t + 1,
                }));
            return {
              ...e,
              chapters: r,
              navigation: Kt(e.navigation, n),
              activeChapterId:
                e.activeChapterId && n.has(e.activeChapterId)
                  ? r[Math.min(Math.max(t, 0), r.length - 1)].id
                  : e.activeChapterId,
            };
          }));
    },
    b = (t, n) => {
      let r = new Set(t);
      if (e.chapters.filter((e) => r.has(e.id)).length === 0) return;
      let i = e.chapters.findIndex((e) => r.has(e.id)),
        a = e.chapters.filter((e) => !r.has(e.id)),
        o = n < 0 ? Math.max(0, i - 1) : Math.min(a.length, i + 1),
        s = e.chapters.slice(i + 1).some((e) => !r.has(e.id));
      (n < 0 && i === 0) ||
        (n > 0 && !s) ||
        u(`Move chapter block`, (e) => {
          let t = e.chapters.filter((e) => r.has(e.id)),
            n = e.chapters.filter((e) => !r.has(e.id));
          return (
            n.splice(o, 0, ...t),
            {
              ...e,
              chapters: n.map((e, t) => ({
                ...e,
                order: t + 1,
              })),
            }
          );
        });
    },
    x = (e, t) => {
      let n = new Set(e);
      t &&
        n.size !== 0 &&
        u(`Rename chapters`, (e) => {
          let r = 0;
          return {
            ...e,
            chapters: e.chapters.map((e) => {
              if (!n.has(e.id)) return e;
              r += 1;
              let i = t
                .replace(/\{\{n\}\}/g, String(r))
                .replace(/\{\{title\}\}/g, e.title)
                .replace(/\{\{original\}\}/g, e.originalFileName ?? e.title);
              return {
                ...e,
                title: i,
              };
            }),
          };
        });
    },
    S = (e, t) => {
      let n = new Set(e);
      n.size !== 0 &&
        u(`Classify chapters`, (e) => ({
          ...e,
          chapters: e.chapters.map((e) =>
            n.has(e.id)
              ? {
                ...e,
                ...t,
              }
              : e,
          ),
        }));
    },
    C = (0, React.useCallback)(
      (e, n) => {
        (i(),
          t((t) => ({
            ...t,
            chapters: t.chapters.map((t) =>
              t.id === e
                ? {
                  ...t,
                  content: n,
                }
                : t,
            ),
          })));
      },
      [i, t],
    );
  return {
    handleAddChapter: d,
    handlePrependChapter: f,
    handlePrependCover: p,
    handlePrependInfo: m,
    handleReorderChapters: h,
    handleDeleteChapter: g,
    duplicateChapters: _,
    mergeChapters: v,
    deleteChapters: y,
    moveChapterBlock: b,
    renameChapters: x,
    classifyChapters: S,
    updateChapterContentById: C,
    updateChapterContent: (t) => {
      e.activeChapterId && C(e.activeChapterId, t);
    },
    updateChapterTitle: (n) => {
      e.activeChapterId &&
        (i(),
          t((e) => ({
            ...e,
            chapters: e.chapters.map((t) =>
              t.id === e.activeChapterId
                ? {
                  ...t,
                  title: n,
                }
                : t,
            ),
          })));
    },
    updateChapterTitleById: (e, n) => {
      (i(),
        t((t) => ({
          ...t,
          chapters: t.chapters.map((t) =>
            t.id === e
              ? {
                ...t,
                title: n,
              }
              : t,
          ),
        })));
    },
    updateGlobalCss: (e) => {
      (i(),
        t((t) => ({
          ...t,
          globalCss: e,
        })));
    },
  };
}
function Ql(e) {
  let t = e.content.split(/\r?\n/),
    n = [],
    r = e.content.match(/<h1[^>]*>(.*?)<\/h1>/i),
    i = !!r,
    a = !1,
    o = e.title;
  i && r[1] && (o = r[1].replace(/<[^>]+>/g, ``).trim());
  for (let e of t) {
    let t = e.trim();
    if (t) {
      if (!i && !a) {
        let e = t.replace(/<[^>]+>/g, ``).trim();
        if (e) {
          (n.push(`<h1>${e}</h1>`), (a = !0), (o = e));
          continue;
        }
      }
      if (/^<\/?(p|h[1-6]|div|blockquote|ul|ol|li|table|figure|hr)([\s>])/i.test(t)) n.push(t);
      else {
        let e = t.replace(/<br\s*\/?>$/i, ``).trim();
        n.push(`<p>${e}</p>`);
      }
    }
  }
  return {
    ...e,
    content: n.join(`
`),
    title: o,
  };
}
function $l({
  state: e,
  setState: t,
  pushHistory: n,
  bumpEditorVersion: r,
  remountVisualEditor: i,
  runCheckpointedMutation: a,
  setToastMessage: o,
  showAlert: s,
  showConfirm: c,
}) {
  let l = (i, o, s) => {
    let c = o.kind === `selected` ? new Set(o.ids) : null;
    if (
      !e.chapters.some(
        (t) => o.kind === `all` || (o.kind === `current` && t.id === e.activeChapterId) || c?.has(t.id),
      )
    )
      return;
    let l = (e) => {
      let t = o.kind === `selected` ? new Set(o.ids) : null;
      return {
        ...e,
        chapters: e.chapters.map((n) =>
          o.kind === `all` || (o.kind === `current` && n.id === e.activeChapterId) || t?.has(n.id) ? s(n) : n,
        ),
      };
    };
    o.kind !== `current` && a
      ? a(i, l, () => {
        (n(i), r());
      })
      : (o.kind !== `current` || e.activeChapterId) && (n(i), t(l), r());
  };
  return {
    handleFormatContent: (
      e = {
        kind: `current`,
      },
    ) => {
      let t =
        e.kind === `all`
          ? `Format all chapters`
          : e.kind === `selected`
            ? `Format selected chapters`
            : `Format`;
      l(t, e, (e) => ({
        ...e,
        content: It(e.content),
      }));
    },
    handleAutoParagraph: (
      e = {
        kind: `current`,
      },
    ) => {
      let t =
        e.kind === `all`
          ? `Auto-paragraph all chapters`
          : e.kind === `selected`
            ? `Auto-paragraph selected chapters`
            : `Auto-paragraph`;
      l(t, e, Ql);
    },
    handleRegexReplace: (e, r, a) => {
      try {
        let o = new RegExp(e, `g`);
        (n(a === `all` ? `Replace text (all chapters)` : `Replace text`),
          t((e) => {
            let t = e.chapters.map((t) =>
              a === `chapter` && t.id !== e.activeChapterId
                ? t
                : {
                  ...t,
                  content: t.content.replace(o, r),
                },
            );
            return {
              ...e,
              chapters: t,
            };
          }),
          i());
      } catch (e) {
        s(`Invalid RegEx`, e.message || `The provided regular expression is invalid.`, `error`);
      }
    },
    handleSplitChapter: (i, a, o, c) => {
      try {
        let l = new RegExp(i, `g`),
          u = [],
          d = new Map(),
          f = !1;
        if (
          (e.chapters.forEach((t) => {
            if (a === `current` && t.id !== e.activeChapterId) {
              u.push(t);
              return;
            }
            let n = t.content,
              r = [...n.matchAll(l)];
            if (c && r.some((e) => e[0].length === 0))
              throw Error(
                `Advanced splitting requires non-empty matches. Change the regular expression so every match contains text.`,
              );
            if (r.length === 0) {
              u.push(t);
              return;
            }
            f = !0;
            let i = u.length,
              s = !1,
              p = () =>
                s
                  ? {
                    id: crypto.randomUUID().slice(0, 8),
                    matter: t.matter ?? `bodymatter`,
                    semantic: t.semantic ?? `chapter`,
                    linear: t.linear !== !1,
                    notes: ``,
                  }
                  : ((s = !0),
                  {
                    id: t.id,
                    matter: t.matter ?? `bodymatter`,
                    semantic: t.semantic ?? `chapter`,
                    linear: t.linear !== !1,
                    notes: t.notes ?? ``,
                    ...(typeof t.goalTarget == `number`
                      ? {
                        goalTarget: t.goalTarget,
                      }
                      : {}),
                    ...(t.originalFileName
                      ? {
                        originalFileName: t.originalFileName,
                      }
                      : {}),
                    ...(t.originalFilePath
                      ? {
                        originalFilePath: t.originalFilePath,
                      }
                      : {}),
                    ...(t.originalFileAliases
                      ? {
                        originalFileAliases: t.originalFileAliases,
                      }
                      : {}),
                  });
            if (r[0].index !== void 0 && r[0].index > 0) {
              let e = n.substring(0, r[0].index);
              e.trim() &&
                u.push({
                  title: t.title,
                  content: e,
                  ...p(),
                });
            }
            for (let e = 0; e < r.length; e++) {
              let t = r[e],
                i = r[e + 1],
                a = t.index,
                s = i ? i.index : n.length,
                l,
                d;
              if (c) {
                let r = Oa(t, c, `html`);
                ((l = r.title),
                  (d =
                    (e === 0 && !n.substring(0, a).trim() ? n.substring(0, a) : ``) +
                    r.headingHtml +
                    n.substring(a + t[0].length, s)));
              } else
                ((l = (t[1] || t[0]).replace(/<[^>]*>?/gm, ``).trim()),
                  (l ||= `Chapter ${u.length + 1}`),
                  (d = n.substring(a, s)),
                  o && (d = `<h1>${l}</h1>\n` + n.substring(a + t[0].length, s)));
              u.push({
                title: l,
                content: d,
                ...p(),
              });
            }
            d.set(t.id, {
              start: i,
              end: u.length,
            });
          }),
            !f)
        ) {
          s(`No matches`, `The provided RegEx did not match anything in the selected scope.`, `info`);
          return;
        }
        n(`Split chapters`);
        let p = u.map((e, t) => ({
          ...e,
          order: t + 1,
        })),
          m = new Map(Array.from(d, ([e, { start: t, end: n }]) => [e, p.slice(t, n)]));
        (t((e) => ({
          ...e,
          chapters: p,
          navigation: Jt(Ht(e.navigation, m), p),
          activeChapterId: p.find((t) => t.id === e.activeChapterId)?.id ?? p[0]?.id ?? null,
        })),
          r());
      } catch (e) {
        s(
          `Invalid split settings`,
          e.message || `The regular expression or split formats are invalid.`,
          `error`,
        );
      }
    },
    handleManualSplit: (i, a, o = !1) => {
      if (!e.activeChapterId || i.trim() === ``) return;
      if (a.trim() === ``) {
        s(
          `Nothing left to split`,
          `The selection covers the whole chapter. Leave some text in the current chapter.`,
          `info`,
        );
        return;
      }
      let c = (e) => e.replace(/<[^>]*>?/gm, ``).trim(),
        l = i.trim();
      if (o) {
        let e = l.split(`
`),
          t = e.findIndex((e) => e.trim() !== ``);
        if (t !== -1) {
          let n = c(e[t]);
          n &&
            ((e[t] = `<h1>${n}</h1>`),
              (l = e.join(`
`)));
        }
      }
      let u = ``,
        d = l.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i);
      (d && (u = c(d[1])),
        (u ||=
          c(l)
            .split(
              `
`,
            )
            .map((e) => e.trim())
            .find((e) => e !== ``) || ``),
        (u = u.slice(0, 60).trim() || `New Chapter`));
      let f = crypto.randomUUID().slice(0, 8);
      (n(`Split chapter`),
        t((e) => {
          let t = e.chapters.findIndex((t) => t.id === e.activeChapterId);
          if (t === -1) return e;
          let n = e.chapters[t],
            r = {
              id: f,
              title: u,
              content: l,
              order: 0,
              matter: n.matter ?? `bodymatter`,
              semantic: `chapter`,
              linear: n.linear !== !1,
              notes: ``,
            },
            i = [...e.chapters];
          ((i[t] = {
            ...n,
            content: a,
          }),
            i.splice(t, 0, r));
          let o = $t(e.navigation, n.id, r),
            s = Yt(o, n.id, a, f, l);
          return {
            ...e,
            chapters: i.map((e, t) => ({
              ...e,
              order: t + 1,
            })),
            navigation: s,
          };
        }),
        r());
    },
    handleResetStyles: () => {
      c(
        `Reset All Styles`,
        `Are you sure? This will remove all custom fonts, reset Global CSS, and strip all 'style' and 'class' attributes from every chapter.`,
        () => {
          (n(`Reset styles`),
            t((e) => ({
              ...e,
              globalCss: Vt,
              fonts: [],
              chapters: e.chapters.map((e) => ({
                ...e,
                content: Lt(e.content),
              })),
            })),
            r());
        },
        `error`,
      );
    },
    handleRegenerateChapterTitles: () => {
      c(
        `Regenerate Chapter Titles`,
        `Replace every chapter title with its first heading or line of text? Custom chapter titles will be overwritten.`,
        () => {
          n(`Regenerate chapter titles`);
          let e = (e) => e.replace(/<[^>]*>?/gm, ``).trim();
          (t((t) => ({
            ...t,
            chapters: t.chapters.map((t) => {
              let n = t.content.match(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/i),
                r = n ? e(n[1]) : ``;
              return (
                (r ||=
                  e(t.content)
                    .split(
                      `
`,
                    )
                    .map((e) => e.trim())
                    .find((e) => e !== ``) || ``),
                (r = r.slice(0, 60).trim()),
                r
                  ? {
                    ...t,
                    title: r,
                  }
                  : t
              );
            }),
          })),
            o(`Chapter titles regenerated from content`));
        },
      );
    },
  };
}
var eu = (e) =>
  e
    .replace(/[^a-z0-9\-_]+/gi, `_`)
    .replace(/^_+|_+$/g, ``)
    .slice(0, 40) || `settings`,
  tu = {
    async export() {
      let [e, t, n, r] = await Promise.all([
        G.getRegexes(),
        G.getTemplates(),
        G.getSetting(`defaultTemplateId`),
        xr.load(),
      ]);
      return {
        app: `EpubCraft`,
        version: 3,
        exportedAt: new Date().toISOString(),
        regexes: e,
        templates: t,
        defaultTemplateId: n ?? null,
        preferences: r,
      };
    },
    async downloadExport() {
      let e = await this.export(),
        t = JSON.stringify(e, null, 2),
        n = new Blob([t], {
          type: `application/json`,
        }),
        r = e.exportedAt.split(`T`)[0],
        i = `epubcraft-settings-${eu(r)}.json`,
        a = (await Qa(n, i)) !== !1;
      return {
        fileName: i,
        counts: {
          regexes: e.regexes.length,
          templates: e.templates.length,
        },
        saved: a,
      };
    },
    async importFromFile(e) {
      let t = await e.text(),
        n;
      try {
        n = JSON.parse(t);
      } catch {
        throw Error(`Invalid settings file: not valid JSON.`);
      }
      if (!n || n.app !== `EpubCraft`)
        throw Error(`This file does not look like an eBook Craft settings export.`);
      if (typeof n.version != `number` || n.version > 3)
        throw Error(`Unsupported settings export version: ${n.version}.`);
      let r = Array.isArray(n.regexes) ? n.regexes : [],
        i = Array.isArray(n.templates) ? n.templates : [],
        [a, o] = await Promise.all([G.getRegexes(), G.getTemplates()]),
        s = new Set(a.map((e) => e.id)),
        c = new Set(o.map((e) => e.id)),
        l = 0,
        u = 0;
      for (let e of r) {
        if (!e || typeof e.id != `string` || typeof e.find != `string`) continue;
        let t = {
          id: e.id,
          name: typeof e.name == `string` ? e.name : `Untitled`,
          find: e.find,
          replace: typeof e.replace == `string` ? e.replace : ``,
        };
        (await G.saveRegex(t), s.has(t.id) ? u++ : l++);
      }
      let d = 0,
        f = 0;
      for (let e of i) {
        let t = ho(e);
        t && (await G.saveTemplate(t), c.has(t.id) ? f++ : d++);
      }
      return (
        typeof n.defaultTemplateId == `string`
          ? await G.setSetting(`defaultTemplateId`, n.defaultTemplateId)
          : n.version >= 3 && n.defaultTemplateId === null && (await G.setSetting(`defaultTemplateId`, null)),
        n.version >= 3 &&
        n.preferences &&
        typeof n.preferences == `object` &&
        (await xr.save(br(n.preferences))),
        {
          regexesAdded: l,
          regexesUpdated: u,
          templatesAdded: d,
          templatesUpdated: f,
        }
      );
    },
  };
function nu({ setUserTemplates: e, setToastMessage: t, showAlert: n }) {
  let r = (0, React.useRef)(null);
  return {
    settingsImportInputRef: r,
    handleExportSettings: async () => {
      try {
        let { fileName: e, counts: n, saved: r } = await tu.downloadExport();
        if (r === !1) return;
        t(`Exported ${n.regexes} RegEx & ${n.templates} templates to ${e}`);
      } catch (e) {
        n(`Export Failed`, e?.message || `Failed to export settings.`, `error`);
      }
    },
    handleImportSettingsClick: () => {
      r.current?.click();
    },
    handleSettingsFilePicked: async (i) => {
      let a = i.target.files?.[0];
      if (a)
        try {
          let n = await tu.importFromFile(a);
          e(await G.getTemplates());
          let r = [];
          ((n.regexesAdded || n.regexesUpdated) &&
            r.push(`RegEx: +${n.regexesAdded} new, ${n.regexesUpdated} updated`),
            (n.templatesAdded || n.templatesUpdated) &&
            r.push(`Templates: +${n.templatesAdded} new, ${n.templatesUpdated} updated`),
            t(r.length > 0 ? `Imported settings (${r.join(`; `)})` : `Settings file contained no items.`));
        } catch (e) {
          n(`Import Failed`, e?.message || `Failed to import settings file.`, `error`);
        } finally {
          r.current && (r.current.value = ``);
        }
    },
  };
}
var ru = {
  decodeText: (e) => {
    try {
      return new TextDecoder(`utf-8`, {
        fatal: !0,
      }).decode(e);
    } catch {
      return;
    }
  },
};
function iu(e) {
  let t = new Map(),
    n = new Map();
  for (let r of e) {
    if (r.directory) continue;
    t.set(r.filename, r);
    let e = r.filename.toLowerCase();
    n.has(e) || n.set(e, r);
  }
  return {
    exact: t,
    lower: n,
  };
}
function au(e, t) {
  let n = t.startsWith(`/`) ? [t, t.replace(/^\/+/, ``)] : [t];
  for (let t of n) {
    let n = e.exact.get(t);
    if (n) return n;
    let r = e.lower.get(t.toLowerCase());
    if (r) return r;
  }
}
async function ou(e) {
  if (!e) return ``;
  let t = new yn();
  return (await e.getData?.(t)) || ``;
}
async function su(e, t) {
  if (!e) return ``;
  let n = await e.getData?.(new wn(t));
  return (n && n.split(`,`)[1]) || ``;
}
async function cu(e, t, n, r) {
  if (e.length === 0) return [];
  let i = Array(e.length),
    a = Math.max(1, Math.min(t, e.length)),
    o = 0,
    s = 0,
    c = Array.from(
      {
        length: a,
      },
      async () => {
        for (; ;) {
          let t = o++;
          if (t >= e.length) break;
          ((i[t] = await n(e[t], t)), s++, r?.(s, e.length));
        }
      },
    );
  return (await Promise.all(c), i);
}
function lu() {
  let e = (typeof navigator < `u` && navigator.hardwareConcurrency) || 4;
  return Math.max(1, Math.min(4, e));
}
function uu(e) {
  let t = 0,
    n = -1,
    r = ``;
  return (i, a, o = !1) => {
    if (!e) return;
    let s = Math.max(0, Math.min(100, Math.round(i))),
      c = Date.now(),
      l = o || s === 0 || s === 100 || (s !== n && c - t >= 80);
    (l || a !== r) && l && ((t = c), (n = s), (r = a), e(s, a));
  };
}
function du(e) {
  let t = e.toLowerCase();
  return t.endsWith(`jpg`) || t.endsWith(`jpeg`)
    ? `image/jpeg`
    : t.endsWith(`svg`)
      ? `image/svg+xml`
      : t.endsWith(`gif`)
        ? `image/gif`
        : `image/png`;
}
function fu(e, t) {
  let n = e.split(`/`);
  n.pop();
  let r = t.split(`/`);
  for (let e of r) e !== `.` && (e === `..` ? n.length > 0 && n.pop() : n.push(e));
  return n.join(`/`);
}
function pu(e) {
  let t = e
    .replace(
      /<(br|p|div|h\d|li|tr|blockquote|section|article)[^>]*>/gi,
      `
`,
    )
    .replace(
      /<\/(p|div|h\d|li|tr|table|blockquote|section|article)>/gi,
      `
`,
    );
  ((t = t.replace(/<[^>]+>/g, ``)),
    (t = t
      .replace(/&nbsp;/g, ` `)
      .replace(/&lt;/g, `<`)
      .replace(/&gt;/g, `>`)
      .replace(/&amp;/g, `&`)
      .replace(/&quot;/g, `"`)
      .replace(/&#39;/g, `'`)));
  let n = t
    .split(
      `
`,
    )
    .map((e) => e.replace(/[\uFEFF\u200B]/g, ``).trim())
    .filter((e) => e.length > 0);
  if (n.length === 0) return `<p></p>`;
  n.length >= 2 && n[0] === n[1] && n.splice(1, 1);
  let r = `<h1>${n.shift()}</h1>`;
  return (
    n.length > 0 &&
    (r += `\n<p>${n.join(`</p>
<p>`)}</p>`),
    It(r)
  );
}
function mu(e, t) {
  try {
    let t = new DOMParser().parseFromString(e, `text/html`),
      n = t.querySelectorAll(`h1, h2, h3`);
    if (n.length > 0)
      for (let e = 0; e < n.length; e++) {
        let t = n[e].textContent?.trim();
        if (t) return t;
      }
    let r = t.querySelector(`title`);
    if (r && r.textContent?.trim()) return r.textContent.trim();
    let i = t.querySelector(`p`);
    if (i && i.textContent?.trim()) {
      let e = i.textContent.trim();
      return e.length > 60 ? e.substring(0, 60) + `...` : e;
    }
    let a = t.body.textContent?.trim();
    if (a) {
      let e = a
        .split(
          `
`,
        )[0]
        .trim();
      if (e) return e.length > 60 ? e.substring(0, 60) + `...` : e;
    }
  } catch { }
  return t;
}
function hu(e) {
  return e
    .replace(/<[^>]+>/g, ``)
    .replace(/&nbsp;/g, ` `)
    .replace(/&lt;/g, `<`)
    .replace(/&gt;/g, `>`)
    .replace(/&amp;/g, `&`)
    .replace(/&quot;/g, `"`)
    .replace(/&#39;/g, `'`)
    .replace(/\s+/g, ` `)
    .trim();
}
function gu(e, t, n = ``) {
  let r = e.match(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/i);
  if (r) {
    let e = hu(r[1]);
    if (e) return e;
  }
  if (n) return n;
  let i = e.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  if (i) {
    let e = hu(i[1]);
    if (e) return e;
  }
  let a = e.match(/<p\b[^>]*>([\s\S]*?)<\/p>/i);
  if (a) {
    let e = hu(a[1]);
    if (e) return e.length > 60 ? e.substring(0, 60) + `...` : e;
  }
  return mu(e, t);
}
function _u(e) {
  return e
    .replace(/\*\*([^*\s](?:[^*\n]*?[^*\s])?)\*\*/g, `<strong>$1</strong>`)
    .replace(/\*([^*\s](?:[^*\n]*?[^*\s])?)\*/g, `<em>$1</em>`)
    .replace(/\b__([^_\s](?:[^_\n]*?[^_\s])?)__\b/g, `<strong>$1</strong>`)
    .replace(/\b_([^_\s](?:[^_\n]*?[^_\s])?)_\b/g, `<em>$1</em>`);
}
async function vu(e) {
  let t = pu(await e.text());
  e.name.toLowerCase().endsWith(`.md`) && (t = _u(t));
  let n = mu(t, e.name.replace(/\.[^/.]+$/, ``));
  return {
    chapters: [
      {
        id: crypto.randomUUID().slice(0, 8),
        title: n,
        content: t,
        order: 1,
        originalFileName: e.name,
      },
    ],
    globalCss: Vt,
    coverImage: null,
    fonts: [],
    images: [],
  };
}
async function yu(e) {
  let t = await e.text(),
    n = t.match(/<body[^>]*>([\s\S]*)<\/body>/i),
    r = n ? n[1] : t;
  ((r = r
    .replace(/<script[\s\S]*?<\/script>/gi, ``)
    .replace(/<style[\s\S]*?<\/style>/gi, ``)
    .trim()),
    (r ||= `<p></p>`));
  let i = It(r),
    a = mu(t, e.name.replace(/\.[^/.]+$/, ``));
  return {
    chapters: [
      {
        id: crypto.randomUUID().slice(0, 8),
        title: a,
        content: i,
        order: 1,
        originalFileName: e.name,
      },
    ],
    globalCss: Vt,
    coverImage: null,
    fonts: [],
    images: [],
  };
}
var bu = `li|aside|div|section|p`,
  xu = (e, t) => {
    let n = t.replace(/[.*+?^${}()|[\]\\:]/g, `\\$&`);
    return e.match(RegExp(`(?:^|\\s)${n}\\s*=\\s*(["'])([\\s\\S]*?)\\1`, `i`))?.[2];
  },
  Su = (e, t) => !!e && e.split(/\s+/).some((e) => t.includes(e.toLowerCase())),
  Cu = (e, t, n) => {
    let r = RegExp(`<(/?)${t}\\b[^>]*?(/?)>`, `gi`);
    r.lastIndex = n;
    let i = 1,
      a;
    for (; (a = r.exec(e)) !== null;)
      if (a[1]) {
        if ((--i, i === 0)) return r.lastIndex;
      } else a[2] || (i += 1);
    return -1;
  },
  wu = (e) =>
    Su(xu(e, `class`), [`footnotes`, `endnotes`]) ||
    Su(xu(e, `epub:type`), [`footnotes`, `endnotes`, `rearnotes`]) ||
    Su(xu(e, `role`), [`doc-endnotes`, `doc-footnotes`]),
  Tu = (e) =>
    Su(xu(e, `epub:type`), [`footnote`, `endnote`, `rearnote`]) ||
    Su(xu(e, `role`), [`doc-footnote`, `doc-endnote`]),
  Eu = (e, t) => t.some((t) => e >= t.start && e < t.end),
  Du = (e) => e.replace(/<[^>]*>/g, ``),
  Ou = (e, t, n) => {
    let r = Du(
      e.replace(/<a\b([^>]*)>[\s\S]*?<\/a>/gi, (e, t) => {
        let r = xu(t, `href`) ?? ``;
        return Su(xu(t, `class`), [`footnote-backref`, `footnote-back`]) ||
          Su(xu(t, `role`), [`doc-backlink`]) ||
          (r.startsWith(`#`) && n.has(r.slice(1)))
          ? ` `
          : e;
      }),
    )
      .replace(/\s+/g, ` `)
      .trim();
    if (t) {
      let e = t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
      r = r.replace(RegExp(`^${e}[.)]\\s+`), ``);
    }
    return r
      .replace(/&(?!(?:[a-z][a-z\d]*|#\d+|#x[\da-f]+);)/gi, `&amp;`)
      .replace(/"/g, `&quot;`)
      .replace(/'/g, `&#39;`)
      .replace(/</g, `&lt;`)
      .replace(/>/g, `&gt;`);
  },
  ku = (e) => `<span class="footnote" data-footnote="${e}">[*]</span>`,
  Au = (e) => {
    if (!/footnote|endnote|rearnote|doc-noteref/i.test(e)) return e;
    let t = [],
      n = /<(div|section|aside|ol|ul)\b([^>]*)>/gi,
      r;
    for (; (r = n.exec(e)) !== null;) {
      if (Eu(r.index, t) || !wu(r[2])) continue;
      let i = Cu(e, r[1], n.lastIndex);
      if (i < 0) return e;
      t.push({
        start: r.index,
        end: i,
        tag: r[1].toLowerCase(),
      });
    }
    let i = [],
      a = RegExp(`<(${bu})\\b([^>]*)>`, `gi`);
    for (; (r = a.exec(e)) !== null;) {
      let n = r[2],
        o = xu(n, `id`);
      if (!o || Eu(r.index, i)) continue;
      let s = r[1].toLowerCase();
      if (!Tu(n) && !(s === `li` && Eu(r.index, t))) continue;
      let c = a.lastIndex,
        l = Cu(e, s, c);
      if (l < 0) return e;
      let u = e.lastIndexOf(`<`, l - 1);
      i.push({
        start: r.index,
        end: l,
        id: o,
        inner: e.slice(c, u),
      });
    }
    if (i.length === 0) return e;
    let o = new Set(i.map((e) => e.id));
    if (o.size !== i.length) return e;
    let s = [],
      c = new Set(),
      l = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
    for (; (r = l.exec(e)) !== null;) {
      let n = r[1],
        a = xu(n, `href`) ?? ``;
      if (!a.startsWith(`#`) || !o.has(a.slice(1)) || Eu(r.index, i) || Eu(r.index, t)) continue;
      let u = r.index,
        d = l.lastIndex,
        f = e.slice(Math.max(0, u - 200), u).match(/<sup\b[^>]*>\s*$/i),
        p = e.slice(d, d + 20).match(/^\s*<\/sup>/i);
      (f && p && ((u -= f[0].length), (d += p[0].length)),
        s.push({
          start: u,
          end: d,
          id: a.slice(1),
          label: Du(r[2]).trim(),
        }));
      let m = xu(n, `id`);
      m && c.add(m);
    }
    let u = new Map();
    for (let t of s) {
      if (u.has(t.id)) return e;
      u.set(t.id, t);
    }
    if (u.size !== i.length) return e;
    let d = s.map((e) => {
      let t = i.find((t) => t.id === e.id);
      return {
        start: e.start,
        end: e.end,
        text: ku(Ou(t.inner, e.label, c)),
      };
    }),
      f = new Set();
    for (let n of t) {
      let t = i.filter((e) => e.start >= n.start && e.end <= n.end);
      if (t.length === 0) continue;
      let r = e.slice(n.start, n.end);
      for (let e of [...t].sort((e, t) => t.start - e.start))
        r = r.slice(0, e.start - n.start) + r.slice(e.end - n.start);
      Du(r).trim() === `` &&
        (d.push({
          start: n.start,
          end: n.end,
          text: ``,
        }),
          t.forEach((e) => f.add(e)));
    }
    for (let e of i)
      f.has(e) ||
        d.push({
          start: e.start,
          end: e.end,
          text: ``,
        });
    for (let t of d) if (t.text === ``) for (; t.start > 0 && /\s/.test(e[t.start - 1]);) --t.start;
    d.sort((e, t) => t.start - e.start);
    for (let t = 1; t < d.length; t++) if (d[t].end > d[t - 1].start) return e;
    let p = e;
    for (let e of d) p = p.slice(0, e.start) + e.text + p.slice(e.end);
    return p;
  };
function ju(e, t) {
  let n = e.parseFromString(t, `text/xml`);
  if (n.getElementsByTagName(`parsererror`).length === 0) return n;
  let r = t.replace(/&(?!(?:amp|lt|gt|apos|quot);|#\d+;|#x[0-9a-fA-F]+;)/g, `&amp;`),
    i = e.parseFromString(r, `text/xml`);
  return i.getElementsByTagName(`parsererror`).length === 0 ? i : n;
}
var Mu = [
  /<img\s+[^>]*src="([^"]+)"[^>]*>/gi,
  /<image\s+[^>]*xlink:href="([^"]+)"[^>]*>/gi,
  /<image\s+[^>]*href="([^"]+)"[^>]*>/gi,
];
async function Nu(e) {
  let t = await ou(e.entry),
    n = t.match(/<head[^>]*>([\s\S]*?)<\/head>/i)?.[1].match(/<title\b[^>]*>([\s\S]*?)<\/title>/i),
    r = n ? hu(n[1]) : ``,
    i = t.match(/<body\b([^>]*)>([\s\S]*)<\/body>/i),
    a =
      i?.[1]
        .match(/\b(?:epub:)?type\s*=\s*(["'])(.*?)\1/i)?.[2]
        ?.split(/\s+/)
        .filter(Boolean) ?? [];
  i && (t = i[2]);
  let o = new Set();
  Mu.forEach((e) => {
    e.lastIndex = 0;
    let n;
    for (; (n = e.exec(t)) !== null;) o.add(n[1]);
  });
  let s = [];
  for (let t of o) {
    let n = fu(e.itemHref, decodeURIComponent(t)),
      r = n.split(`/`).pop() || ``;
    r &&
      s.push({
        src: t,
        absolutePath: n,
        fileName: r,
      });
  }
  return {
    title: gu(t, `Chapter ${e.fallbackOrder}`, r),
    content: t,
    originalFileName: e.itemHref.split(`/`).pop(),
    originalFilePath: e.itemHref,
    bodyTypes: a,
    linear: e.linear,
    imageRefs: s,
  };
}
var Pu = `http://purl.org/dc/elements/1.1/`,
  Fu = `http://www.idpf.org/2007/opf`,
  Iu = (e) => (e ? Array.from(e.children) : []),
  Lu = (e, t) => (e.namespaceURI === Pu || e.prefix === `dc`) && (!t || e.localName === t),
  Ru = (e) => e?.textContent?.trim() ?? ``,
  zu = /^[a-z0-9]{3}$/i,
  Bu = (e, t, n, r) => {
    let i = e.getAttribute(`id`) || `${t}-${r + 1}`,
      a = (e) => n.find((t) => t.getAttribute(`refines`) === `#${i}` && t.getAttribute(`property`) === e),
      o =
        e.getAttributeNS(Fu, `role`) ||
        e.getAttribute(`opf:role`) ||
        e.getAttribute(`role`) ||
        Ru(a(`role`)) ||
        t,
      s = e.getAttributeNS(Fu, `file-as`) || e.getAttribute(`opf:file-as`) || Ru(a(`file-as`));
    return {
      id: i,
      name: Ru(e),
      role: zu.test(o) ? o.toLowerCase() : t,
      ...(s
        ? {
          fileAs: s,
        }
        : {}),
    };
  },
  Vu = {
    title: !0,
    creator: !0,
    contributor: !0,
    identifier: !0,
    subject: !0,
    rights: !0,
    publisher: !0,
    language: !0,
    description: !0,
    date: !0,
  },
  Hu = {
    role: !0,
    'file-as': !0,
    'title-type': !0,
    'display-seq': !0,
    'belongs-to-collection': !0,
    'collection-type': !0,
    'group-position': !0,
    edition: !0,
    'dcterms:modified': !0,
    'schema:accessMode': !0,
    'schema:accessModeSufficient': !0,
    'schema:accessibilityFeature': !0,
    'schema:accessibilityHazard': !0,
    'schema:accessibilitySummary': !0,
  },
  Uu = (e) => {
    if (Lu(e)) return Vu[e.localName] === !0;
    if (e.localName !== `meta`) return !1;
    let t = e.getAttribute(`property`) || ``,
      n = (e.getAttribute(`name`) || ``).toLowerCase();
    return (
      Hu[t] === !0 ||
      n === `cover` ||
      n === `calibre:series` ||
      n === `calibre:series_index` ||
      n === `created with` ||
      n.startsWith(`epubcraft`)
    );
  },
  Wu = (e) => {
    let t = e.documentElement,
      n = Iu(Array.from(e.getElementsByTagName(`*`)).find((e) => e.localName === `metadata`) ?? null),
      r = n.filter((e) => e.localName === `meta`),
      i = (e) => n.filter((t) => Lu(t, e)),
      a = (e, t) =>
        Ru(r.find((n) => n.getAttribute(`refines`) === `#${e}` && n.getAttribute(`property`) === t)),
      o = i(`title`).map((e, t) => {
        let n = e.getAttribute(`id`) || `title-${t + 1}`;
        return {
          id: n,
          value: Ru(e),
          type: a(n, `title-type`),
        };
      }),
      s = o.find((e) => e.type === `main`) ?? o[0],
      c = o.find((e) => e.type === `subtitle`),
      l = i(`identifier`).flatMap((e, t) => {
        let n = Ru(e);
        if (!n) return [];
        let r = (e.getAttributeNS(Fu, `scheme`) || e.getAttribute(`opf:scheme`) || ``).toUpperCase(),
          i = r === `UUID` || r === `ISBN` || r === `DOI` || r === `URI` || r === `OTHER` ? r : void 0;
        return [
          {
            id: e.getAttribute(`id`) || `identifier-${t + 1}`,
            value: n,
            ...(i
              ? {
                scheme: i,
              }
              : {}),
          },
        ];
      }),
      u = t.getAttribute(`unique-identifier`) || ``,
      d = l.some((e) => e.id === u) ? u : l[0]?.id,
      f = i(`creator`)
        .map((e, t) => Bu(e, `aut`, r, t))
        .filter((e) => e.name),
      p = i(`contributor`)
        .map((e, t) => Bu(e, `ctb`, r, t))
        .filter((e) => e.name),
      m = (e) =>
        r
          .filter((t) => t.getAttribute(`property`) === e)
          .map(Ru)
          .filter(Boolean),
      h = (e) => {
        let t = r.find((t) => (t.getAttribute(`name`) || ``).toLowerCase() === e.toLowerCase());
        return t?.getAttribute(`content`)?.trim() || Ru(t);
      },
      g = r.find((e) => e.getAttribute(`property`) === `belongs-to-collection`),
      _ = g?.getAttribute(`id`) || ``,
      v = Ru(g) || h(`calibre:series`),
      y = _ ? a(_, `collection-type`) : ``,
      b = (_ ? a(_, `group-position`) : ``) || h(`calibre:series_index`),
      x = b ? Number(b) : void 0,
      S = Array.from(e.getElementsByTagName(`*`)).find((e) => e.localName === `spine`),
      C = new XMLSerializer();
    return normalizeMetadata({
      title: s?.value || `Imported Book`,
      subtitle: c?.value || ``,
      sortTitle: s ? a(s.id, `file-as`) : ``,
      alternateTitles: o
        .filter((e) => e.id !== s?.id && e.id !== c?.id)
        .map((e) => e.value)
        .filter(Boolean),
      creators: f,
      contributors: p,
      identifiers: l,
      primaryIdentifierId: d,
      subjects: i(`subject`).map(Ru).filter(Boolean),
      rights: Ru(i(`rights`)[0]),
      language: Ru(i(`language`)[0]) || `en`,
      publisher: Ru(i(`publisher`)[0]),
      description: Ru(i(`description`)[0]),
      date: Ru(i(`date`)[0]) || new Date().toISOString().split(`T`)[0],
      edition: m(`edition`)[0] || h(`calibre:edition`) || ``,
      collection: v
        ? {
          name: v,
          type: y === `set` ? `set` : `series`,
          ...(Number.isFinite(x)
            ? {
              position: x,
            }
            : {}),
        }
        : null,
      direction: S?.getAttribute(`page-progression-direction`) || `default`,
      accessibility: {
        summary: m(`schema:accessibilitySummary`)[0] || ``,
        accessModes: m(`schema:accessMode`),
        accessModeSufficient: m(`schema:accessModeSufficient`).map((e) =>
          e
            .split(`,`)
            .map((e) => e.trim())
            .filter(Boolean),
        ),
        features: m(`schema:accessibilityFeature`),
        hazards: m(`schema:accessibilityHazard`),
      },
      coverAltText: ``,
      preservedOpfMetadata: n.filter((e) => !Uu(e)).map((e) => C.serializeToString(e)),
    });
  },
  Gu = (e) =>
    (e.getAttribute(`epub:type`) || e.getAttributeNS(`http://www.idpf.org/2007/ops`, `type`) || ``)
      .split(/\s+/)
      .filter(Boolean),
  Ku = (e) =>
    e
      ? Array.from(e.children)
        .filter((e) => e.localName === `li`)
        .flatMap((e) => {
          let t = Array.from(e.children).find((e) => e.localName === `a` || e.localName === `span`),
            n = Array.from(e.children).find((e) => e.localName === `ol`),
            r = (t?.localName === `a` && t.getAttribute(`href`)) || ``,
            i = t?.textContent?.replace(/\s+/g, ` `).trim() || ``,
            a = Ku(n);
          return r
            ? [
              {
                label: i,
                href: r,
                children: a,
              },
            ]
            : a;
        })
      : [],
  qu = (e) =>
    Array.from(e.children)
      .filter((e) => e.localName === `navPoint`)
      .flatMap((e) => {
        let t =
          Array.from(e.getElementsByTagName(`*`))
            .find((e) => e.localName === `text`)
            ?.textContent?.trim() || ``,
          n =
            Array.from(e.children)
              .find((e) => e.localName === `content`)
              ?.getAttribute(`src`) || ``,
          r = qu(e);
        return n
          ? [
            {
              label: t,
              href: n,
              children: r,
            },
          ]
          : r;
      }),
  Ju = (e, t, n) => {
    let r = e.indexOf(`#`),
      i = r >= 0 ? e.slice(0, r) : e,
      a = r >= 0 ? e.slice(r + 1) : ``,
      o = i;
    try {
      o = decodeURIComponent(i);
    } catch { }
    let s = i ? fu(t, o) : t,
      c = n.get(s);
    return c
      ? {
        chapterId: c,
        ...(a
          ? {
            fragment: a,
          }
          : {}),
      }
      : null;
  },
  Yu = (e, t, n) =>
    e.flatMap((e) => {
      let r = Ju(e.href, t, n);
      return r
        ? [
          {
            id: crypto.randomUUID(),
            label: e.label,
            labelMode: `custom`,
            target: r,
            included: !0,
            children: Yu(e.children, t, n),
          },
        ]
        : Yu(e.children, t, n);
    });
async function Xu(e, t) {
  let n = uu(t);
  n(5, `Reading EPUB structure...`, !0);
  let r = new Cn(new Tn(e), ru),
    i = iu(await r.getEntries()),
    a = au(i, `META-INF/container.xml`);
  if (!a) throw Error(`Invalid EPUB: Missing META-INF/container.xml`);
  let o = await ou(a),
    s = new DOMParser(),
    c = s.parseFromString(o, `text/xml`).getElementsByTagName(`rootfile`)[0];
  if (!c) throw Error(`Invalid EPUB: No rootfile found`);
  let l = c.getAttribute(`full-path`);
  if (!l) throw Error(`Invalid EPUB: No full-path in rootfile`);
  let u = au(i, l);
  if (!u) throw Error(`Invalid EPUB: Missing OPF file`);
  let d = await ou(u);
  n(10, `Parsing Metadata...`, !0);
  let f = ju(s, d),
    p = Wu(f),
    m = {},
    h = f.getElementsByTagName(`item`),
    g = ``;
  for (let e = 0; e < h.length; e++) {
    let t = h[e],
      n = t.getAttribute(`id`),
      r = t.getAttribute(`href`),
      i = t.getAttribute(`media-type`),
      a = t.getAttribute(`properties`);
    n &&
      r &&
      ((m[n] = {
        href: fu(l, decodeURIComponent(r)),
        mediaType: i || ``,
        properties: a?.split(/\s+/).filter(Boolean) ?? [],
      }),
        a && (a.includes(`cover-image`) || a.includes(`cover_image`)) && (g = n));
  }
  if (!g) {
    let e = f.getElementsByTagName(`meta`);
    for (let t = 0; t < e.length; t++) {
      let n = e[t];
      if (n.getAttribute(`name`) === `cover`) {
        g = n.getAttribute(`content`) || ``;
        break;
      }
    }
  }
  if (!g) {
    for (let e in m)
      if (e.toLowerCase().includes(`cover`) && m[e].mediaType.startsWith(`image`)) {
        g = e;
        break;
      }
  }
  let _ = ``;
  g && m[g] && (_ = m[g].href);
  let v = [],
    y = f.getElementsByTagName(`itemref`);
  for (let e = 0; e < y.length; e++) {
    let t = y[e].getAttribute(`idref`);
    t &&
      v.push({
        idref: t,
        linear: y[e].getAttribute(`linear`) !== `no`,
      });
  }
  let b = [],
    x = [],
    S = [];
  for (let e of v) {
    let t = m[e.idref];
    if (t && /\.(x?html|xml)$/i.test(t.href)) {
      let n = au(i, t.href);
      n &&
        S.push({
          itemHref: t.href,
          entry: n,
          fallbackOrder: S.length + 1,
          linear: e.linear,
        });
    }
  }
  let C = await cu(
    S,
    lu(),
    (e) => Nu(e),
    (e, t) => {
      let r = 15 + Math.round((e / t) * 60);
      n(r, `Processing chapter ${e} of ${t}...`);
    },
  ),
    w = new Set(),
    T = new Map(),
    E = new Map();
  for (let e of C) {
    let t = Ma(e.originalFilePath.split(`/`).pop() || `chapter.xhtml`, w);
    (w.add(t), T.set(e.originalFilePath, t), E.set(e.originalFilePath, crypto.randomUUID().slice(0, 8)));
  }
  let D = new Set(),
    O = new Map();
  for (let e of C)
    for (let t of e.imageRefs) {
      if (O.has(t.absolutePath)) continue;
      let e = Ma(t.fileName, D);
      (D.add(e), O.set(t.absolutePath, e));
    }
  let k = {
    cover: `cover`,
    titlepage: `titlepage`,
    'copyright-page': `copyright-page`,
    dedication: `dedication`,
    foreword: `foreword`,
    preface: `preface`,
    part: `part`,
    chapter: `chapter`,
    appendix: `appendix`,
    notes: `notes`,
    bibliography: `bibliography`,
    index: `index`,
    glossary: `glossary`,
    acknowledgments: `acknowledgments`,
    colophon: `colophon`,
  },
    A = {
      frontmatter: `frontmatter`,
      bodymatter: `bodymatter`,
      backmatter: `backmatter`,
    };
  C.forEach((e, t) => {
    let n = e.content;
    for (let t of e.imageRefs) n = n.split(t.src).join(`../Images/${O.get(t.absolutePath)}`);
    n = n.replace(/(\bhref\s*=\s*)(["'])(.*?)\2/gi, (t, n, r, i) => {
      if (!i || i.startsWith(`#`) || /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(i)) return t;
      let [a, o] = i.split(`#`, 2),
        s = a;
      try {
        s = decodeURIComponent(a);
      } catch { }
      let c = fu(e.originalFilePath, s),
        l = T.get(c);
      return l ? `${n}${r}${l}${o === void 0 ? `` : `#${o}`}${r}` : t;
    });
    let r = e.originalFilePath.split(`/`).pop() || ``,
      i = T.get(e.originalFilePath),
      a = Array.from(new Set([r, e.originalFilePath])).filter((e) => e && e !== i);
    b.push({
      id: E.get(e.originalFilePath),
      title: e.title,
      content: It(Au(n)),
      order: t + 1,
      matter: e.bodyTypes.map((e) => A[e]).find(Boolean) ?? `bodymatter`,
      semantic: e.bodyTypes.map((e) => k[e]).find(Boolean) ?? `chapter`,
      linear: e.linear,
      notes: ``,
      originalFileName: i,
      originalFilePath: e.originalFilePath,
      ...(a.length > 0
        ? {
          originalFileAliases: a,
        }
        : {}),
    });
  });
  let j = nn(b),
    M = Object.values(m).find((e) => e.properties.includes(`nav`));
  if (M) {
    let e = au(i, M.href);
    if (e) {
      let t = ju(s, await ou(e)),
        n = Array.from(t.getElementsByTagName(`*`)).filter((e) => e.localName === `nav`),
        r = (e) => n.find((t) => Gu(t).includes(e)),
        i = r(`toc`),
        a = Yu(Ku(i ? Array.from(i.children).find((e) => e.localName === `ol`) : void 0), M.href, E),
        o = Array.from(r(`landmarks`)?.getElementsByTagName(`*`) ?? [])
          .filter((e) => e.localName === `a`)
          .flatMap((e) => {
            let t = Ju(e.getAttribute(`href`) || ``, M.href, E),
              n = Gu(e)[0];
            return !t || (!k[n] && n !== `bodymatter` && n !== `toc`)
              ? []
              : [
                {
                  id: crypto.randomUUID(),
                  type: k[n] ?? n,
                  label: e.textContent?.replace(/\s+/g, ` `).trim() || ``,
                  target: t,
                },
              ];
          }),
        c = Array.from(r(`page-list`)?.getElementsByTagName(`*`) ?? [])
          .filter((e) => e.localName === `a`)
          .flatMap((e) => {
            let t = Ju(e.getAttribute(`href`) || ``, M.href, E);
            return t
              ? [
                {
                  id: crypto.randomUUID(),
                  label: e.textContent?.replace(/\s+/g, ` `).trim() || ``,
                  target: t,
                },
              ]
              : [];
          });
      j = {
        toc: a.length > 0 ? a : j.toc,
        landmarks: o,
        pageList: c,
      };
    }
  } else {
    let e = Object.values(m).find((e) => e.mediaType === `application/x-dtbncx+xml`),
      t = e ? au(i, e.href) : void 0;
    if (e && t) {
      let n = ju(s, await ou(t)),
        r = Array.from(n.getElementsByTagName(`*`)).find((e) => e.localName === `navMap`),
        i = r ? Yu(qu(r), e.href, E) : [],
        a = Array.from(n.getElementsByTagName(`*`))
          .filter((e) => e.localName === `pageTarget`)
          .flatMap((t) => {
            let n =
              Array.from(t.getElementsByTagName(`*`))
                .find((e) => e.localName === `text`)
                ?.textContent?.trim() || ``,
              r = Ju(
                Array.from(t.children)
                  .find((e) => e.localName === `content`)
                  ?.getAttribute(`src`) || ``,
                e.href,
                E,
              );
            return r
              ? [
                {
                  id: crypto.randomUUID(),
                  label: n,
                  target: r,
                },
              ]
              : [];
          });
      j = {
        toc: i.length > 0 ? i : j.toc,
        landmarks: [],
        pageList: a,
      };
    }
  }
  n(76, `Extracting images...`, !0);
  for (let [e, t] of O) {
    let n = au(i, e);
    if (n) {
      let r = du(e),
        i = await su(n, r),
        a = _ && e === _;
      x.push({
        id: crypto.randomUUID(),
        fileName: t,
        data: i,
        type: r,
        isCover: !!a,
      });
    }
  }
  n(80, `Extracting CSS and Fonts...`, !0);
  let N = ``,
    P = [],
    F = new Set();
  for (let e in m)
    if (m[e].mediaType === `text/css`) {
      let t = au(i, m[e].href);
      if (!t) continue;
      let n = await ou(t),
        r = /url\((?:['"]?)(.*?)(?:['"]?)\)/gi,
        a,
        o = new Set();
      for (; (a = r.exec(n)) !== null;) a[1] && o.add(a[1]);
      for (let t of o) {
        if (t.startsWith(`data:`) || t.startsWith(`http`)) continue;
        let r = fu(m[e].href, t),
          a = r.toLowerCase();
        if (a.endsWith(`.ttf`) || a.endsWith(`.otf`) || a.endsWith(`.woff`) || a.endsWith(`.woff2`)) {
          if (!F.has(r)) {
            let e = au(i, r);
            if (e) {
              let t = `font/ttf`;
              a.endsWith(`woff2`)
                ? (t = `font/woff2`)
                : a.endsWith(`woff`)
                  ? (t = `font/woff`)
                  : a.endsWith(`otf`) && (t = `font/otf`);
              let n = await su(e, t),
                i = r.split(`/`).pop() || `font.ttf`,
                o = i.split(`.`)[0];
              (P.push({
                id: crypto.randomUUID(),
                name: o,
                fileName: i,
                data: n,
                type: t,
              }),
                F.add(r));
            }
          }
          let e = r.split(`/`).pop();
          e && (n = n.split(t).join(`../Fonts/${e}`));
        }
      }
      N +=
        n +
        `
`;
    }
  n(95, `Extracting Cover...`, !0);
  let I = null;
  if (g && m[g]) {
    let e = au(i, m[g].href);
    if (e) {
      let t = m[g].mediaType || `image/jpeg`;
      I = `data:${t};base64,${await su(e, t)}`;
    }
  }
  return (
    await r.close(),
    n(100, `Import Complete`, !0),
    {
      metadata: p,
      chapters:
        b.length > 0
          ? b
          : [
            {
              id: `1`,
              title: `Start`,
              content: `<p>Empty</p>`,
              order: 1,
            },
          ],
      globalCss:
        N ||
        `/* Noto Sans Thai Template */
body {
  font-family: 'Noto Sans Thai', sans-serif;
}

@page {
  size: A4;
  margin-top: 1cm;
  margin-bottom: 0.8cm;
  margin-left: 0.8cm;
  margin-right: 0.8cm;
}

h1, h2, h3 {
  font-family: 'Noto Sans Thai', sans-serif;
  text-align: center;
  font-weight: 700;
  font-size: 2em;
  margin-top: 1em;
  margin-bottom: 1em;
}

p {
  font-family: 'Noto Sans Thai', sans-serif;
  font-weight: normal;
  font-style: normal;
  font-size: 1.2em;
  text-indent: 10mm;
  margin-top: 0.8em;
}

/* Footnotes Styling */
.footnotes {
  font-size: 0.9em;
  margin-top: 2em;
  padding-top: 1em;
}

.footnotes ol {
  padding-left: 1.5em;
}

.footnotes li {
  margin-bottom: 0.5em;
}

.footnote-ref {
  vertical-align: super;
  font-size: 0.75em;
  text-decoration: none;
  font-weight: bold;
}

.footnote-backref {
  text-decoration: none;
  margin-left: 0.3em;
  font-family: serif;
}

strong { font-weight: 700; }
em { font-style: normal; text-decoration: underline; }`,
      coverImage: I,
      fonts: P,
      images: x,
      navigation: j,
    }
  );
}
var Zu = `project.json`,
  Qu = (e) => (typeof e == `object` && e && !Array.isArray(e) ? e : null),
  $u = (e, t) => {
    if (
      typeof e != `string` ||
      e.length === 0 ||
      e.includes(`/`) ||
      e.includes(`\\`) ||
      e === `.` ||
      e === `..`
    )
      throw Error(`Invalid Project ZIP manifest: ${t} must be a safe file name.`);
    return e;
  },
  ed = (e) => {
    if (!e) return null;
    let t = /^data:([^;,]+);base64,/i.exec(e)?.[1]?.toLowerCase() || `image/jpeg`;
    return {
      fileName: `cover.${{
        'image/png': `png`,
        'image/gif': `gif`,
        'image/webp': `webp`,
        'image/svg+xml': `svg`,
        'image/jpeg': `jpg`,
      }[t] ?? `jpg`
        }`,
      type: t,
    };
  },
  td = (e) => {
    let { coverImage: t, fonts: n, images: r, ...i } = e,
      a = new Set(),
      o = n.map(({ data: e, ...t }) => {
        let n = Ma(cd(t.fileName), a);
        return (
          a.add(n),
          {
            ...t,
            fileName: n,
          }
        );
      });
    return {
      app: `EpubCraft`,
      version: 2,
      state: structuredClone(i),
      cover: ed(t),
      fonts: o,
      images: r.map(({ data: e, ...t }) => ({
        ...t,
      })),
    };
  },
  nd = (e) => JSON.stringify(e, null, 2),
  rd = (e) => {
    let t;
    try {
      t = JSON.parse(e);
    } catch {
      throw Error(`Invalid Project ZIP manifest: project.json is not valid JSON.`);
    }
    let n = Qu(t);
    if (!n || n.app !== `EpubCraft` || typeof n.version != `number`)
      throw Error(`Invalid Project ZIP manifest: app and version are required.`);
    if (n.version > 2)
      throw Error(
        `This Project ZIP uses manifest version ${n.version}; this eBook Craft supports up to version 2.`,
      );
    if (n.version !== 2) throw Error(`Unsupported Project ZIP manifest version ${n.version}.`);
    let r = Qu(n.state);
    if (!r) throw Error(`Invalid Project ZIP manifest: state is required.`);
    if (!Array.isArray(n.fonts) || !Array.isArray(n.images))
      throw Error(`Invalid Project ZIP manifest: fonts and images must be arrays.`);
    let i = n.cover === null ? null : Qu(n.cover),
      a = i
        ? {
          fileName: $u(i.fileName, `cover.fileName`),
          type: typeof i.type == `string` && i.type ? i.type : ja(String(i.fileName)),
        }
        : null;
    if (n.cover !== null && !i) throw Error(`Invalid Project ZIP manifest: cover must be an object or null.`);
    return {
      app: `EpubCraft`,
      version: 2,
      state: r,
      cover: a,
      fonts: n.fonts.map((e, t) => {
        let n = Qu(e);
        if (!n || typeof n.id != `string` || typeof n.name != `string`)
          throw Error(`Invalid Project ZIP manifest: fonts[${t}] is malformed.`);
        return {
          id: n.id,
          name: n.name,
          fileName: $u(n.fileName, `fonts[${t}].fileName`),
          type: typeof n.type == `string` ? n.type : `font/ttf`,
          ...(typeof n.weight == `string`
            ? {
              weight: n.weight,
            }
            : {}),
          ...(typeof n.style == `string`
            ? {
              style: n.style,
            }
            : {}),
        };
      }),
      images: n.images.map((e, t) => {
        let n = Qu(e);
        if (!n || typeof n.id != `string`)
          throw Error(`Invalid Project ZIP manifest: images[${t}] is malformed.`);
        return {
          id: n.id,
          fileName: $u(n.fileName, `images[${t}].fileName`),
          type: typeof n.type == `string` ? n.type : ja(String(n.fileName)),
          ...(n.isCover === !0
            ? {
              isCover: !0,
            }
            : {}),
        };
      }),
    };
  },
  id = `fonts.json`,
  ad = `Fonts/`,
  od = `images.json`,
  sd = `Images/`,
  cd = (e) => e.replace(/[<>:"/\\|?*\x00-\x1F]/g, `_`),
  ld = new Set([
    `font/ttf`,
    `font/otf`,
    `font/woff`,
    `font/woff2`,
    `font/sfnt`,
    `application/font-woff`,
    `application/x-font-ttf`,
    `application/x-font-opentype`,
    `application/vnd.ms-opentype`,
  ]),
  ud = (e) => {
    let t = e.split(`.`).pop()?.toLowerCase() ?? ``;
    return t === `woff2` ? `font/woff2` : t === `woff` ? `font/woff` : t === `otf` ? `font/otf` : `font/ttf`;
  },
  dd = (e) => !/[;{}'"\n\r]/.test(e),
  fd = (e) => (typeof e == `string` && e !== `` && dd(e) ? e : void 0),
  pd = (e) => {
    let t;
    try {
      t = JSON.parse(e);
    } catch {
      return [];
    }
    return Array.isArray(t) ? t.filter((e) => !!e && typeof e == `object`) : [];
  },
  md = (e) => (typeof e == `string` && e !== `` && !e.includes(`/`) && !e.includes(`\\`) ? e : void 0);
function hd(e) {
  let t = [];
  for (let n of pd(e)) {
    let e = md(n.fileName);
    if (!e) continue;
    let { name: r, type: i, weight: a, style: o } = n;
    typeof r == `string` &&
      r !== `` &&
      t.push({
        name: r,
        fileName: e,
        type: typeof i == `string` && ld.has(i) ? i : ud(e),
        weight: fd(a),
        style: fd(o),
      });
  }
  return t;
}
var gd = (e) => JSON.stringify(e, null, 2),
  _d = new Set([`image/png`, `image/jpeg`, `image/gif`, `image/webp`, `image/svg+xml`]);
function vd(e) {
  let t = [];
  for (let n of pd(e)) {
    let e = md(n.fileName);
    if (!e) continue;
    let { type: r, isCover: i } = n;
    t.push({
      fileName: e,
      type: typeof r == `string` && _d.has(r) ? r : ja(e),
      ...(i === !0
        ? {
          isCover: !0,
        }
        : {}),
    });
  }
  return t;
}
var yd = (e) => JSON.stringify(e, null, 2);
async function bd(e, t) {
  let n = uu(t);
  n(10, `Loading ZIP archive...`, !0);
  let r = new Cn(new Tn(e), ru),
    i = await r.getEntries(),
    a = iu(i),
    o = a.exact.get(Zu);
  if (o)
    try {
      n(15, `Reading project.json...`, !0);
      let e = rd(await ou(o)),
        t = await Promise.all(
          e.fonts.map(async (e) => {
            let t = `${ad}${e.fileName}`,
              n = a.exact.get(t);
            if (!n) throw Error(`Invalid Project ZIP: missing ${t}.`);
            let r = await su(n, e.type);
            return {
              ...e,
              data: r,
            };
          }),
        ),
        r = await Promise.all(
          e.images.map(async (e) => {
            let t = `${sd}${e.fileName}`,
              n = a.exact.get(t);
            if (!n) throw Error(`Invalid Project ZIP: missing ${t}.`);
            let r = await su(n, e.type);
            return {
              ...e,
              data: r,
            };
          }),
        ),
        i = null;
      if (e.cover) {
        let t = a.exact.get(e.cover.fileName);
        if (!t) throw Error(`Invalid Project ZIP: missing ${e.cover.fileName}.`);
        let n = await su(t, e.cover.type);
        i = `data:${e.cover.type};base64,${n}`;
      }
      return (
        n(100, `Finalizing...`, !0),
        restoreBookState({
          ...e.state,
          coverImage: i,
          fonts: t,
          images: r,
        })
      );
    } finally {
      await r.close();
    }
  let s,
    c = null,
    l = au(a, `metadata.txt`);
  if (l) {
    n(15, `Reading metadata.txt...`, !0);
    try {
      let e = await ou(l),
        t = JSON.parse(e);
      s = normalizeMetadata(t);
      if (typeof t.coverImage === 'string' && /^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(t.coverImage)) {
        c = t.coverImage;
      }
    } catch (e) {
      console.warn(`Failed to parse metadata.txt`, e);
    }
  }
  let u = /(^|\/)cover\.(jpe?g|png|gif|webp)$/i,
    d =
      i.find((e) => !e.directory && /^cover\.(jpe?g|png|gif|webp)$/i.test(e.filename)) ??
      i.find((e) => !e.directory && u.test(e.filename) && !e.filename.toLowerCase().startsWith(`images/`));
  if (d) {
    n(25, `Reading ${d.filename}...`, !0);
    let e = du(d.filename),
      t = await su(d, e);
    t && (c = `data:${e};base64,${t}`);
  }
  let f = Vt,
    p = i.find((e) => !e.directory && /(^|\/)global\.css$/i.test(e.filename));
  p && (n(28, `Reading ${p.filename}...`, !0), (f = await ou(p)));
  let m = [],
    h = au(a, id);
  if (h) {
    n(29, `Reading fonts...`, !0);
    for (let e of hd(await ou(h))) {
      let t = au(a, `${ad}${e.fileName}`);
      if (!t) continue;
      let n = await su(t, e.type);
      n &&
        m.push({
          id: crypto.randomUUID().slice(0, 8),
          name: e.name,
          fileName: e.fileName,
          type: e.type,
          data: n,
          ...(e.weight
            ? {
              weight: e.weight,
            }
            : {}),
          ...(e.style
            ? {
              style: e.style,
            }
            : {}),
        });
    }
  }
  let g = [],
    _ = au(a, od);
  if (_) {
    n(29, `Reading images...`, !0);
    for (let e of vd(await ou(_))) {
      let t = au(a, `${sd}${e.fileName}`);
      if (!t) continue;
      let n = await su(t, e.type);
      n &&
        g.push({
          id: crypto.randomUUID().slice(0, 8),
          fileName: e.fileName,
          type: e.type,
          data: n,
          ...(e.isCover
            ? {
              isCover: !0,
            }
            : {}),
        });
    }
  }
  let v = [],
    y = 1,
    b = i.filter(
      (e) =>
        !e.directory &&
        /\.(html|xhtml|htm|txt|md)$/i.test(e.filename) &&
        e.filename.toLowerCase() !== `metadata.txt`,
    ),
    x = new Intl.Collator(void 0, {
      numeric: !0,
      sensitivity: `base`,
    });
  b.sort((e, t) => x.compare(e.filename, t.filename));
  let S = b.length,
    C = 0;
  for (let e of b) {
    (C++, n(30 + Math.round((C / S) * 60), `Importing ${e.filename}...`));
    let t = pu(await ou(e));
    e.filename.toLowerCase().endsWith(`.md`) && (t = _u(t));
    let r = e.filename.split(`/`).pop() || `Untitled`,
      i = mu(t, r);
    v.push({
      id: crypto.randomUUID().slice(0, 8),
      title: i,
      content: t,
      order: y++,
      originalFileName: e.filename.split(`/`).pop(),
    });
  }
  (await r.close(), n(100, `Finalizing...`, !0));
  let w = {
    chapters: v,
    globalCss: f,
    fonts: m,
    images: g,
  };
  return (s && (w.metadata = s), c && (w.coverImage = c), w);
}
function xd(e) {
  return e
    .replace(/&lt;/g, `<`)
    .replace(/&gt;/g, `>`)
    .replace(/&quot;/g, `"`)
    .replace(/&apos;/g, `'`)
    .replace(/&#(\d+);/g, (e, t) => {
      let n = Number(t);
      return n <= 1114111 ? String.fromCodePoint(n) : e;
    })
    .replace(/&#x([0-9a-fA-F]+);/g, (e, t) => {
      let n = parseInt(t, 16);
      return n <= 1114111 ? String.fromCodePoint(n) : e;
    })
    .replace(/&amp;/g, `&`);
}
var Sd = /<w:t\b[^>]*>([\s\S]*?)<\/w:t>/g;
function Cd(e) {
  let t = ``,
    n;
  for (Sd.lastIndex = 0; (n = Sd.exec(e)) !== null;) t += xd(n[1]);
  return t;
}
var wd = {
  bold: !1,
  italic: !1,
  underline: !1,
},
  Td = new Set([`0`, `false`, `off`]),
  Ed = /<w:b(?=[\s/>])[^>]*>/,
  Dd = /<w:i(?=[\s/>])[^>]*>/,
  Od = /<w:u(?=[\s/>])[^>]*>/,
  kd = /\bw:val="([^"]*)"/;
function Ad(e, t, n) {
  let r = e.match(t);
  if (!r) return;
  let i = r[0].match(kd);
  if (!i) return !0;
  let a = i[1].toLowerCase();
  return !(Td.has(a) || a === n);
}
function jd(e, t = wd) {
  return {
    bold: Ad(e, Ed) ?? t.bold,
    italic: Ad(e, Dd) ?? t.italic,
    underline: Ad(e, Od, `none`) ?? t.underline,
  };
}
var Md = (e) => e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`),
  Nd = (e, t) => e.bold === t.bold && e.italic === t.italic && e.underline === t.underline,
  Pd = RegExp(`<w:r(?=[\\s>])[^>]*(?<!\\/)>([\\s\\S]*?)<\\/w:r>`, `g`),
  Fd = /<w:rPr\b[^>]*>([\s\S]*?)<\/w:rPr>/,
  Id = /<w:rPrChange\b[\s\S]*?<\/w:rPrChange>/g,
  Ld = /<w:rStyle\b[^>]*\bw:val="([^"]*)"/;
function Rd(e, t = new Map()) {
  let n = [],
    r;
  for (Pd.lastIndex = 0; (r = Pd.exec(e)) !== null;) {
    let e = r[1].replace(Id, ``),
      i = Cd(e);
    if (!i) continue;
    let a = e.match(Fd)?.[1] ?? ``,
      o = a.match(Ld)?.[1],
      s = jd(a, (o && t.get(o)) || wd),
      c = n[n.length - 1];
    c && Nd(c.fmt, s)
      ? (c.text += i)
      : n.push({
        text: i,
        fmt: s,
      });
  }
  for (; n.length && !(n[0].text = n[0].text.trimStart());) n.shift();
  for (; n.length && !(n[n.length - 1].text = n[n.length - 1].text.trimEnd());) n.pop();
  return n
    .map(({ text: e, fmt: t }) => {
      let n = Md(e);
      return (
        t.underline && (n = `<u>${n}</u>`),
        t.italic && (n = `<em>${n}</em>`),
        t.bold && (n = `<strong>${n}</strong>`),
        n
      );
    })
    .join(``);
}
function zd(e) {
  let t = e.match(/<w:pStyle\b[^>]*\bw:val="([^"]*)"/);
  return t ? t[1] : null;
}
var Bd = /<w:p\b[^>]*>([\s\S]*?)<\/w:p>/g;
function Vd(e, t = new Map()) {
  let n = [],
    r;
  for (Bd.lastIndex = 0; (r = Bd.exec(e)) !== null;) {
    let e = r[1];
    n.push({
      styleId: zd(e),
      text: Cd(e),
      html: Rd(e, t),
    });
  }
  return n;
}
var Hd = /<w:style\b[^>]*>([\s\S]*?)<\/w:style>/g;
function Ud(e) {
  let t = new Map(),
    n;
  for (Hd.lastIndex = 0; (n = Hd.exec(e)) !== null;) {
    let e = n[0],
      r = e.match(/<w:style\b[^>]*>/)[0];
    if (!/\bw:type="character"/.test(r)) continue;
    let i = r.match(/\bw:styleId="([^"]*)"/);
    if (!i) continue;
    let a = e.match(Fd)?.[1] ?? ``;
    t.set(i[1], jd(a));
  }
  return t;
}
function Wd(e) {
  let t = new Map(),
    n;
  for (Hd.lastIndex = 0; (n = Hd.exec(e)) !== null;) {
    let e = n[0],
      r = e.match(/<w:style\b[^>]*\bw:styleId="([^"]*)"/);
    if (!r) continue;
    let i = r[1],
      a = e.match(/<w:outlineLvl\b[^>]*\bw:val="(\d+)"/);
    if (a) {
      t.set(i, Number(a[1]));
      continue;
    }
    let o = e.match(/<w:name\b[^>]*\bw:val="heading\s+(\d+)"/i);
    o && t.set(i, Number(o[1]) - 1);
  }
  return t;
}
function Gd(e, t) {
  let n = null;
  for (let r of e) {
    if (r.styleId == null) continue;
    let e = t.get(r.styleId);
    e != null && (n == null || e < n) && (n = e);
  }
  return n;
}
function Kd(e, t, n) {
  let r = [],
    i = null,
    a = null,
    o = (e) => n != null && e.styleId != null && t.get(e.styleId) === n;
  for (let t of e)
    o(t)
      ? ((i = {
        title: t.text.trim(),
        bodyParagraphs: [],
        isIntro: !1,
      }),
        r.push(i))
      : t.text.trim().length !== 0 &&
      (i
        ? i.bodyParagraphs.push(t.html)
        : ((a ||= {
          title: ``,
          bodyParagraphs: [],
          isIntro: !0,
        }),
          a.bodyParagraphs.push(t.html)));
  return (a && a.bodyParagraphs.length > 0 && r.unshift(a), r);
}
function qd(e) {
  let t = (t) => {
    let n = e.match(t);
    if (!n) return;
    let r = xd(n[1]).trim();
    return r.length > 0 ? r : void 0;
  },
    n = t(/<dc:title\b[^>]*>([\s\S]*?)<\/dc:title>/),
    r = t(/<dc:creator\b[^>]*>([\s\S]*?)<\/dc:creator>/),
    i =
      t(/<dcterms:created\b[^>]*>([\s\S]*?)<\/dcterms:created>/) ??
      t(/<dc:date\b[^>]*>([\s\S]*?)<\/dc:date>/);
  return {
    title: n,
    creator: r,
    date: i ? i.split(`T`)[0] : void 0,
  };
}
async function Jd(e, t) {
  let n = uu(t);
  n(10, `Loading DOCX archive...`, !0);
  let r = new Cn(new Tn(e), ru),
    i = iu(await r.getEntries()),
    a,
    o,
    s;
  try {
    let e = au(i, `word/document.xml`);
    if (!e) throw Error(`Invalid DOCX: missing word/document.xml`);
    (n(15, `Reading document...`, !0),
      (a = await ou(e)),
      (o = await ou(au(i, `word/styles.xml`))),
      (s = await ou(au(i, `docProps/core.xml`))));
  } finally {
    await r.close();
  }
  n(40, `Parsing structure...`, !0);
  let c = Wd(o),
    l = Vd(a, Ud(o)),
    u = Kd(l, c, Gd(l, c));
  n(70, `Building chapters...`, !0);
  let d = e.name.replace(/\.[^/.]+$/, ``),
    f = qd(s),
    p = normalizeMetadata({
      title: f.title || d || `Imported Book`,
      creator: f.creator || `Unknown`,
      date: f.date || new Date().toISOString().split(`T`)[0],
    }),
    m = u.map((t, n) => {
      let r = t.bodyParagraphs.map((e) => `<p>${e}</p>`).join(`
`),
        i,
        a,
        o;
      return (
        t.isIntro
          ? ((i = r || `<p></p>`), (o = It(i)), (a = gu(o, `Introduction`)))
          : ((a = t.title || `Chapter ${n + 1}`), (i = `<h1>${K(a)}</h1>\n${r}`), (o = It(i))),
        {
          id: crypto.randomUUID().slice(0, 8),
          title: a,
          content: o,
          order: n + 1,
          originalFileName: e.name,
        }
      );
    });
  return (
    n(100, `Import Complete`, !0),
    {
      metadata: p,
      chapters:
        m.length > 0
          ? m
          : [
            {
              id: crypto.randomUUID().slice(0, 8),
              title: `Start`,
              content: `<p>Empty</p>`,
              order: 1,
            },
          ],
      globalCss: Vt,
      coverImage: null,
      fonts: [],
      images: [],
    }
  );
}
var Yd = class {
  static async importFile(e, t) {
    let n = e.name.toLowerCase();
    if (n.endsWith(`.epub`)) return Xu(e, t);
    if (n.endsWith(`.zip`)) return bd(e, t);
    if (n.endsWith(`.txt`) || n.endsWith(`.md`)) {
      t?.(50, `Reading text file...`);
      let n = await vu(e);
      return (t?.(100, `Done`), n);
    }
    if (n.endsWith(`.html`) || n.endsWith(`.htm`) || n.endsWith(`.xhtml`)) {
      t?.(50, `Reading HTML file...`);
      let n = await yu(e);
      return (t?.(100, `Done`), n);
    }
    if (n.endsWith(`.docx`)) return Jd(e, t);
    throw Error(`Unsupported file format`);
  }
  static async parseEpub(e, t) {
    return Xu(e, t);
  }
},
  Xd = (e) => {
    if (typeof DOMParser > `u` || typeof XMLSerializer > `u`) return e;
    try {
      let t = new DOMParser().parseFromString(`<!DOCTYPE html><body>${e}</body>`, `text/html`),
        n = new XMLSerializer().serializeToString(t.body).match(/^<body[^>]*>([\s\S]*)<\/body>$/i),
        r = n ? n[1] : e;
      return ((r = r.replace(/ xmlns="http:\/\/www\.w3\.org\/1999\/xhtml"/g, ``)), r);
    } catch (t) {
      return (console.warn(`Failed to convert HTML to XHTML:`, t), e);
    }
  };
var Qd = async (e) =>
  new Promise((t, n) => {
    let r = new Image();
    ((r.onload = () => {
      let e = document.createElement(`canvas`);
      ((e.width = r.width), (e.height = r.height));
      let i = e.getContext(`2d`);
      i
        ? ((i.fillStyle = `#FFFFFF`),
          i.fillRect(0, 0, e.width, e.height),
          i.drawImage(r, 0, 0),
          t(e.toDataURL(`image/jpeg`, 0.9)))
        : n(Error(`Canvas context failed`));
    }),
      (r.onerror = () => n(Error(`Failed to load image for conversion`))),
      (r.src = e));
  });
function $d(e, t) {
  let n = e.split(``);
  for (let e = 0; e < n.length; e++)
    if (Math.random() * 100 < t) {
      let t = Math.floor(Math.random() * n.length),
        r = n[e];
      ((n[e] = n[t]), (n[t] = r));
    }
  return n.join(``);
}
function ef(e, t) {
  if (t <= 0 || typeof DOMParser > `u`) return e;
  try {
    let n = new DOMParser().parseFromString(`<!DOCTYPE html><body>${e}</body>`, `text/html`),
      r = n.createTreeWalker(n.body, NodeFilter.SHOW_TEXT, {
        acceptNode(e) {
          let t = e.parentElement?.tagName.toLowerCase();
          return t === `script` || t === `style` || t === `title` || t === `noscript`
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT;
        },
      }),
      i;
    for (; (i = r.nextNode());)
      i.nodeValue && i.nodeValue.trim().length > 0 && (i.nodeValue = $d(i.nodeValue, t));
    let a = new XMLSerializer().serializeToString(n.body).match(/^<body[^>]*>([\s\S]*)<\/body>$/i);
    return a ? a[1] : e;
  } catch (t) {
    return (console.warn(`Failed to mangle HTML:`, t), e);
  }
}
var tf = (e, t, n, r, i = `bodymatter`, a = `chapter`) =>
  n === 3
    ? `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"${r}>
<head>
  <title>${K(e)}</title>
  <link href="../Styles/style.css" type="text/css" rel="stylesheet"/>
</head>
<body epub:type="${K(`${i} ${a}`)}">
  ${Xd(t)}
</body>
</html>`
    : `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.1//EN" "http://www.w3.org/TR/xhtml11/DTD/xhtml11.dtd">
<html xmlns:epub="http://www.idpf.org/2007/ops" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <title>${K(e)}</title>
  <link href="../Styles/style.css" type="text/css" rel="stylesheet"/>
</head>
<body>
  ${Xd(t)}
</body>
</html>`,
  nf = (e, t) =>
    e.replace(/href=(["'])(.*?)\1/gi, (e, n, r) => {
      if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r) || r.startsWith(`#`)) return e;
      let i = r.indexOf(`#`),
        a = i >= 0 ? r.slice(0, i) : r,
        o = i >= 0 ? r.slice(i + 1) : ``,
        s = a.replace(/^\.\/+/, ``).replace(/\\/g, `/`),
        c = s;
      try {
        c = decodeURIComponent(s);
      } catch { }
      let l = [c, s, c.split(`/`).pop() || ``, s.split(`/`).pop() || ``].map((e) => t.get(e)).find(Boolean);
      return l ? `href=${n}${l}${i >= 0 ? `#${o}` : ``}${n}` : e;
    }),
  rf = (e, t) =>
    t.length === 0
      ? e
      : `${t.map(
        (e) => `
@font-face {
  font-family: '${gi(e.name)}';
  src: url('../Fonts/${gi(e.fileName)}');${e.weight && _i(e.weight) ? `\n  font-weight: ${e.weight};` : ``}${e.style && _i(e.style) ? `\n  font-style: ${e.style};` : ``}
}`,
      ).join(`
`)}\n\n${e}`,
  af = class e {
    static async merge(t, n) {
      if (t.length < 2) throw Error(`At least 2 EPUB files are required to merge`);
      let r = {},
        i = [],
        a = [],
        o = new Set(),
        s = new Set(),
        c = [],
        l = [],
        u = [];
      for (let d = 0; d < t.length; d++) {
        let f = t[d],
          p = Math.round((d / t.length) * 90);
        n?.(p, `Parsing ${f.name}...`);
        let m;
        try {
          m = await Yd.parseEpub(f);
        } catch (e) {
          throw Error(`Failed to parse ${f.name}: ${e?.message || e}`);
        }
        let h = m.chapters || [],
          g = m.images || [],
          _ = e.renameCollidingChapters(h, s),
          v = new Map(h.map((e) => [e.id, crypto.randomUUID().slice(0, 8)]));
        if (d === 0) {
          r = {
            metadata: m.metadata,
            coverImage: m.coverImage ?? null,
            globalCss: m.globalCss,
            fonts: m.fonts || [],
          };
          for (let e of g)
            (a.push({
              ...e,
              id: crypto.randomUUID(),
            }),
              o.add(e.fileName));
          for (let t of h)
            i.push({
              ...t,
              id: v.get(t.id),
              content: e.applyChapterRenames(t.content, _),
              originalFileName: _.get(t.originalFileName ?? ``) ?? t.originalFileName,
              ...(t.originalFileName && _.has(t.originalFileName)
                ? {
                  originalFileAliases: Array.from(
                    new Set([...(t.originalFileAliases ?? []), t.originalFileName]),
                  ),
                }
                : {}),
              order: i.length + 1,
            });
        } else {
          let t = new Map();
          for (let n of g) {
            let r = n.fileName;
            (o.has(r) && ((r = e.uniqueImageName(n.fileName, o)), t.set(n.fileName, r)),
              a.push({
                ...n,
                id: crypto.randomUUID(),
                fileName: r,
                isCover: !1,
              }),
              o.add(r));
          }
          for (let n of h) {
            let r = n.content;
            for (let [e, n] of t) r = r.split(`../Images/${e}`).join(`../Images/${n}`);
            ((r = e.applyChapterRenames(r, _)),
              i.push({
                ...n,
                id: v.get(n.id),
                content: r,
                originalFileName: _.get(n.originalFileName ?? ``) ?? n.originalFileName,
                ...(n.originalFileName && _.has(n.originalFileName)
                  ? {
                    originalFileAliases: Array.from(
                      new Set([...(n.originalFileAliases ?? []), n.originalFileName]),
                    ),
                  }
                  : {}),
                order: i.length + 1,
              }));
          }
        }
        let y = m.navigation ?? nn(h),
          b = e.remapNavigation(y, v);
        (c.push(...b.toc), d === 0 && ((l = b.landmarks), (u = b.pageList)));
      }
      return (
        n?.(100, `Merge complete`),
        {
          ...r,
          images: a,
          chapters: i,
          navigation: {
            toc: c,
            landmarks: l,
            pageList: u,
          },
        }
      );
    }
    static remapNavigation(e, t) {
      let n = (e) =>
        e.flatMap((e) => {
          let r = t.get(e.target.chapterId);
          return r
            ? [
              {
                ...e,
                id: crypto.randomUUID(),
                target: {
                  ...e.target,
                  chapterId: r,
                },
                children: n(e.children),
              },
            ]
            : [];
        }),
        r = (e) =>
          e.flatMap((e) => {
            let n = t.get(e.target.chapterId);
            return n
              ? [
                {
                  ...e,
                  id: crypto.randomUUID(),
                  target: {
                    ...e.target,
                    chapterId: n,
                  },
                },
              ]
              : [];
          });
      return {
        toc: n(e.toc),
        landmarks: r(e.landmarks),
        pageList: r(e.pageList),
      };
    }
    static renameCollidingChapters(e, t) {
      let n = new Map();
      for (let r of e) {
        let e = r.originalFileName;
        if (e) {
          if (t.has(e)) {
            let r = Ma(e, t);
            (n.set(e, r), t.add(r));
          } else t.add(e);
        }
      }
      return n;
    }
    static applyChapterRenames(e, t) {
      return t.size === 0 ? e : nf(e, t);
    }
    static uniqueImageName(e, t) {
      let n = e.lastIndexOf(`.`),
        r = n > 0 ? e.slice(0, n) : e,
        i = n > 0 ? e.slice(n) : ``,
        a = 2,
        o = `${r}_${a}${i}`;
      for (; t.has(o);) (a++, (o = `${r}_${a}${i}`));
      return o;
    }
  };
function of({
  stateRef: e,
  openStateAsNewProject: t,
  setIsMergeModalOpen: n,
  setIsLoading: r,
  updateProgress: i,
  showAlert: a,
}) {
  let o = (0, React.useRef)(null),
    [s, c] = (0, React.useState)([]);
  return {
    mergeFileInputRef: o,
    mergeFiles: s,
    handleMergeClick: () => {
      o.current?.click();
    },
    handleMergeFilesPicked: (e) => {
      let t = Array.from(e.target.files || []);
      (o.current && (o.current.value = ``),
        t.length < 2
          ? a(`Not enough files`, `Select at least 2 EPUB files to merge.`, `info`)
          : (c(t), n(!0)));
    },
    handleMergeConfirm: async (o) => {
      if ((n(!1), o.length < 2))
        (a(`Not enough files`, `Select at least 2 EPUB files to merge.`, `info`), c([]));
      else {
        (r(!0), i(0, `Merging EPUBs...`));
        try {
          let n = await af.merge(o, i),
            r = restoreBookState({
              ...n,
              viewMode: e.current.viewMode,
            });
          await t(r, projectLibrary.deriveName(r));
        } catch (e) {
          a(`Merge Failed`, e?.message || `Failed to merge EPUBs. Please try again.`, `error`);
        } finally {
          (r(!1), c([]));
        }
      }
    },
    handleMergeCancel: () => {
      (n(!1), c([]));
    },
  };
}
var sf = (e) => `chapter_x${(e + 1).toString().padStart(5, `0`)}.xhtml`,
  cf = (e) => {
    let t = [];
    return (
      /<math\b/i.test(e) && t.push(`mathml`),
      (/<(?:img|audio|video|source|script|link|iframe|object)\b[^>]*\b(?:src|href|data)\s*=\s*(["'])https?:\/\//i.test(
        e,
      ) ||
        /url\(\s*(["']?)https?:\/\//i.test(e)) &&
      t.push(`remote-resources`),
      /<script\b|\son[a-z]+\s*=/i.test(e) && t.push(`scripted`),
      /<svg\b/i.test(e) && t.push(`svg`),
      t
    );
  },
  lf = (e, t, n) => {
    let r = new Set(),
      i = t.flatMap((e) =>
        r.has(e.fileName)
          ? []
          : (r.add(e.fileName),
            [`<item id="img_${e.id}" href="Images/${e.fileName}" media-type="${e.type}"/>`]),
      );
    return [
      ...e.chapters.map((e, t) => {
        let r = n === 3 ? cf(e.content) : [];
        return `<item id="ch_${e.id}" href="Text/${sf(t)}" media-type="application/xhtml+xml"${r.length > 0 ? ` properties="${r.join(` `)}"` : ``}/>`;
      }),
      ...e.fonts.map((e) => `<item id="font_${e.id}" href="Fonts/${e.fileName}" media-type="${e.type}"/>`),
      ...i,
    ].join(`
    `);
  },
  uf = (e) =>
    e.chapters.map((e) => `<itemref idref="ch_${e.id}"${e.linear === !1 ? ` linear="no"` : ``}/>`).join(`
    `),
  df = (e, t) =>
    el([
      {
        level: e,
        message: t,
        source: `package`,
        category: `package`,
        code: `package-${t
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, `-`)
          .replace(/^-|-$/g, ``)
          .slice(0, 64)}`,
      },
    ])[0],
  $ = (e) => df(`error`, e),
  ff = (e) => df(`warning`, e),
  pf = {
    xhtml: `application/xhtml+xml`,
    html: `application/xhtml+xml`,
    css: `text/css`,
    jpg: `image/jpeg`,
    jpeg: `image/jpeg`,
    png: `image/png`,
    gif: `image/gif`,
    svg: `image/svg+xml`,
    ncx: `application/x-dtbncx+xml`,
  };
function mf(e, t) {
  let n = new DOMParser().parseFromString(e, t),
    r = n.getElementsByTagName(`parsererror`);
  return r.length > 0
    ? {
      doc: n,
      error: (r[0].textContent || `XML parse error`).replace(/\s+/g, ` `).trim().slice(0, 160),
    }
    : {
      doc: n,
      error: null,
    };
}
function hf(e, t) {
  let n = t.split(`#`)[0].split(`?`)[0];
  try {
    n = decodeURIComponent(n);
  } catch { }
  let r = e === `` ? [] : e.split(`/`);
  for (let e of n.split(`/`)) e !== `` && e !== `.` && (e === `..` ? r.pop() : r.push(e));
  return r.join(`/`);
}
var gf = (e) => (e.includes(`/`) ? e.slice(0, e.lastIndexOf(`/`)) : ``);
async function _f(e) {
  let t = [],
    n = new Cn(new Tn(e), {
      useWebWorkers: !1,
    });
  try {
    let e = await n.getEntries(),
      r = e.filter((e) => !e.directory),
      i = new Map(r.map((e) => [e.filename, e])),
      a = (e) => i.get(e).getData(new yn());
    (e.length === 0 || e[0].filename !== `mimetype`) &&
      t.push($(`The "mimetype" file must be the first entry in the EPUB archive.`));
    let o = i.get(`mimetype`);
    if (!o) t.push($(`The archive has no "mimetype" file.`));
    else {
      o.compressionMethod !== 0 && t.push($(`The "mimetype" file must be stored uncompressed.`));
      let e = await a(`mimetype`);
      e !== `application/epub+zip` &&
        t.push(
          $(`The "mimetype" file must contain exactly "application/epub+zip" (found "${e.slice(0, 40)}").`),
        );
    }
    let s = null;
    if (!i.has(`META-INF/container.xml`)) t.push($(`Missing META-INF/container.xml.`));
    else {
      let { doc: e, error: n } = mf(await a(`META-INF/container.xml`), `text/xml`);
      if (n) t.push($(`META-INF/container.xml is not well-formed XML: ${n}`));
      else {
        let n = e.getElementsByTagName(`rootfile`)[0]?.getAttribute(`full-path`) || ``;
        n
          ? i.has(n)
            ? (s = n)
            : t.push($(`container.xml points at missing package file "${n}".`))
          : t.push($(`container.xml declares no rootfile.`));
      }
    }
    if (!s) return t;
    let c = gf(s),
      { doc: l, error: u } = mf(await a(s), `text/xml`);
    if (u) return (t.push($(`${s} is not well-formed XML: ${u}`)), t);
    let d = (l.documentElement.getAttribute(`version`) || `2.0`).startsWith(`3`),
      f = `http://purl.org/dc/elements/1.1/`,
      p = l.documentElement.getAttribute(`unique-identifier`) || ``,
      m = Array.from(l.getElementsByTagNameNS(f, `identifier`)).find((e) => e.getAttribute(`id`) === p);
    m || t.push($(`The package unique-identifier "${p}" does not match any dc:identifier.`));
    let h = (m?.textContent || ``).trim();
    (l.getElementsByTagNameNS(f, `title`)[0]?.textContent || ``).trim() ||
      t.push($(`Package metadata is missing dc:title.`));
    let g = (l.getElementsByTagNameNS(f, `language`)[0]?.textContent || ``).trim();
    if ((g || t.push($(`Package metadata is missing dc:language.`)), d))
      for (let e of Array.from(l.getElementsByTagName(`meta`))) {
        let n = e.getAttribute(`property`) || ``;
        if (!n.startsWith(`schema:access`)) continue;
        let r = e.textContent?.trim() || ``;
        (!r || (n === `schema:accessModeSufficient` && r.split(`,`).some((e) => !e.trim()))) &&
          t.push($(`OPF accessibility metadata "${n}" has invalid syntax.`));
      }
    let _ = Array.from(l.getElementsByTagName(`item`)).map((e) => ({
      id: e.getAttribute(`id`) || ``,
      href: e.getAttribute(`href`) || ``,
      mediaType: e.getAttribute(`media-type`) || ``,
      properties: e.getAttribute(`properties`) || ``,
      path: hf(c, e.getAttribute(`href`) || ``),
    })),
      v = new Map(_.map((e) => [e.id, e])),
      y = new Set(_.map((e) => e.path));
    for (let e of _)
      i.has(e.path) || t.push($(`Manifest item "${e.href}" points at a file that is not in the archive.`));
    for (let e of r)
      e.filename === `mimetype` ||
        e.filename.startsWith(`META-INF/`) ||
        e.filename === s ||
        y.has(e.filename) ||
        t.push($(`File "${e.filename}" is in the archive but not declared in the manifest.`));
    for (let e of _) {
      let n = pf[(e.path.split(`.`).pop() || ``).toLowerCase()];
      n &&
        n !== e.mediaType &&
        t.push(
          ff(`Manifest item "${e.href}" has media-type "${e.mediaType}" but its extension suggests "${n}".`),
        );
    }
    if (d) {
      let e = _.filter((e) => e.properties.split(/\s+/).includes(`nav`));
      if (e.length !== 1)
        t.push(
          $(
            `An EPUB 3 package must have exactly one manifest item with properties="nav" (found ${e.length}).`,
          ),
        );
      else if (i.has(e[0].path)) {
        let n = e[0].path,
          { doc: r, error: o } = mf(await a(n), `application/xhtml+xml`);
        if (o) t.push($(`${n} (navigation document) is not well-formed XHTML: ${o}`));
        else {
          let e = Array.from(r.getElementsByTagName(`nav`)).find((e) =>
            (e.getAttribute(`epub:type`) || ``).split(/\s+/).includes(`toc`),
          );
          if (!e) t.push($(`${n} has no <nav epub:type="toc"> element.`));
          else if (e.getElementsByTagName(`ol`).length === 0)
            t.push($(`${n}: the toc nav has no <ol> list.`));
          else {
            Array.from(e.getElementsByTagName(`a`)).some((e) => e.getAttribute(`href`)?.trim()) ||
              t.push($(`${n}: the toc nav has no navigation links.`));
            let r = gf(n);
            for (let a of Array.from(e.getElementsByTagName(`a`))) {
              let e = a.getAttribute(`href`) || ``;
              e &&
                !e.startsWith(`#`) &&
                (i.has(hf(r, e)) || t.push($(`${n}: toc entry points at missing file "${e}".`)));
            }
          }
        }
      }
      let n = Array.from(l.getElementsByTagName(`meta`)).filter(
        (e) => e.getAttribute(`property`) === `dcterms:modified`,
      );
      n.length === 1
        ? /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test((n[0].textContent || ``).trim()) ||
        t.push($(`dcterms:modified must be a UTC timestamp of the form CCYY-MM-DDThh:mm:ssZ.`))
        : t.push(
          $(
            `An EPUB 3 package must have exactly one <meta property="dcterms:modified"> (found ${n.length}).`,
          ),
        );
    }
    let b = l.getElementsByTagName(`spine`)[0];
    if (!b) t.push($(`The package has no spine.`));
    else {
      let e = b.getAttribute(`toc`) || ``,
        n = v.get(e);
      (!e && d) ||
        (n && n.mediaType === `application/x-dtbncx+xml`) ||
        t.push($(`The spine "toc" attribute ("${e}") does not reference the NCX manifest item.`));
      let r = Array.from(b.getElementsByTagName(`itemref`));
      r.length === 0 && t.push($(`The spine lists no content documents.`));
      for (let e of r) {
        let n = e.getAttribute(`idref`) || ``,
          r = v.get(n);
        r
          ? r.mediaType !== `application/xhtml+xml` &&
          t.push($(`Spine item "${n}" is not an XHTML content document (media-type "${r.mediaType}").`))
          : t.push($(`Spine itemref "${n}" has no matching manifest item.`));
      }
      if (n && i.has(n.path)) {
        let { doc: e, error: r } = mf(await a(n.path), `text/xml`);
        if (r) t.push($(`${n.path} (NCX) is not well-formed XML: ${r}`));
        else {
          let r = e.getElementsByTagName(`navMap`)[0];
          (r && r.getElementsByTagName(`navPoint`).length !== 0) ||
            t.push(
              $(`The NCX navMap has no navPoint entries. Build the table of contents before exporting.`),
            );
          let a = Array.from(e.getElementsByTagName(`meta`)).find(
            (e) => e.getAttribute(`name`) === `dtb:uid`,
          );
          h &&
            (a?.getAttribute(`content`) || ``) !== h &&
            t.push(ff(`The NCX dtb:uid does not match the package dc:identifier.`));
          let o = gf(n.path);
          for (let n of Array.from(e.getElementsByTagName(`content`))) {
            let e = n.getAttribute(`src`) || ``;
            e && !i.has(hf(o, e)) && t.push($(`NCX navPoint points at missing file "${e}".`));
          }
        }
      }
    }
    let x = _.filter((e) => e.mediaType === `application/xhtml+xml` && i.has(e.path)),
      S = [],
      C = new Map();
    for (let e of x) {
      let { doc: n, error: r } = mf(await a(e.path), `application/xhtml+xml`);
      if (r) {
        t.push($(`${e.path} is not well-formed XHTML: ${r}`));
        continue;
      }
      S.push({
        item: e,
        doc: n,
      });
      let i = new Set();
      for (let e of Array.from(n.querySelectorAll(`[id]`))) {
        let t = e.getAttribute(`id`);
        t && i.add(t);
      }
      if ((C.set(e.path, i), d)) {
        let r = n.documentElement.getAttribute(`lang`) || n.documentElement.getAttribute(`xml:lang`) || ``;
        r &&
          r.toLowerCase() !== g.toLowerCase() &&
          t.push(ff(`${e.path}: document language does not match package dc:language "${g}".`));
        let i = new Set(e.properties.split(/\s+/).filter(Boolean)),
          a = cf(new XMLSerializer().serializeToString(n));
        for (let n of a)
          i.has(n) || t.push($(`${e.path}: manifest item is missing required property "${n}".`));
      }
    }
    for (let { item: e, doc: n } of S) {
      let r = gf(e.path);
      for (let a of Array.from(n.getElementsByTagName(`img`))) {
        let n = a.getAttribute(`src`) || ``;
        n &&
          !/^(https?:|data:)/i.test(n) &&
          (i.has(hf(r, n)) || t.push($(`${e.path}: <img> points at missing file "${n}".`)));
      }
      for (let a of Array.from(n.getElementsByTagName(`link`))) {
        let n = a.getAttribute(`href`) || ``;
        n &&
          !/^(https?:|data:)/i.test(n) &&
          (i.has(hf(r, n)) || t.push($(`${e.path}: <link> points at missing file "${n}".`)));
      }
      for (let a of Array.from(n.getElementsByTagName(`a`))) {
        let n = a.getAttribute(`href`) || ``;
        if (!n || /^(https?:|mailto:|tel:|ftp:|data:)/i.test(n)) continue;
        let [o, s] = n.split(`#`);
        if (!o) {
          s && !C.get(e.path)?.has(s) && t.push(ff(`${e.path}: link points at missing anchor "#${s}".`));
          continue;
        }
        let c = hf(r, o);
        i.has(c)
          ? s &&
          C.has(c) &&
          !C.get(c).has(s) &&
          t.push(ff(`${e.path}: link points at missing anchor "#${s}" in "${o}".`))
          : t.push(ff(`${e.path}: link points at missing file "${n}".`));
      }
    }
    if (d) {
      let e = _.find((e) => e.properties.split(/\s+/).includes(`nav`)),
        n = S.find((t) => t.item.id === e?.id);
      if (n) {
        let e = gf(n.item.path),
          r = [`toc`, `landmarks`, `page-list`];
        for (let a of Array.from(n.doc.getElementsByTagName(`nav`))) {
          let o = (a.getAttribute(`epub:type`) || ``).split(/\s+/).find((e) => r.includes(e));
          if (o)
            for (let r of Array.from(a.getElementsByTagName(`a`))) {
              let a = r.getAttribute(`href`) || ``,
                [s, c] = a.split(`#`),
                l = s ? hf(e, s) : n.item.path;
              i.has(l)
                ? c &&
                C.has(l) &&
                !C.get(l).has(c) &&
                t.push($(`${n.item.path}: ${o} entry points at missing fragment "#${c}".`))
                : t.push($(`${n.item.path}: ${o} entry points at missing file "${a}".`));
            }
        }
      }
    }
    let w = Array.from(l.getElementsByTagName(`meta`)).find((e) => e.getAttribute(`name`) === `cover`);
    if (w) {
      let e = w.getAttribute(`content`) || ``;
      v.has(e) || t.push(ff(`OPF cover metadata points at missing manifest id "${e}".`));
    }
    return t;
  } finally {
    try {
      await n.close();
    } catch { }
  }
}
var vf = `application/epub+zip`,
  yf = `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
   <rootfiles>
      <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
   </rootfiles>
</container>`,
  bf = `<?xml version="1.0" encoding="utf-8"?>
<display_options>
  <platform name="*">
    <option name="specified-fonts">true</option>
    <option name="interactive">false</option>
    <option name="fixed-layout">false</option>
    <option name="open-to-spread">false</option>
    <option name="orientation-lock">none</option>
  </platform>
</display_options>`,
  xf = {
    title: !0,
    creator: !0,
    contributor: !0,
    identifier: !0,
    subject: !0,
    rights: !0,
    publisher: !0,
    language: !0,
    description: !0,
    date: !0,
  },
  Sf = {
    role: !0,
    'file-as': !0,
    'title-type': !0,
    'display-seq': !0,
    'belongs-to-collection': !0,
    'collection-type': !0,
    'group-position': !0,
    edition: !0,
    'dcterms:modified': !0,
    'schema:accessMode': !0,
    'schema:accessModeSufficient': !0,
    'schema:accessibilityFeature': !0,
    'schema:accessibilityHazard': !0,
    'schema:accessibilitySummary': !0,
  },
  Cf = (e) => {
    if ((e.namespaceURI === `http://purl.org/dc/elements/1.1/` || e.prefix === `dc`) && xf[e.localName])
      return !0;
    if (e.localName !== `meta`) return !1;
    let t = e.getAttribute(`property`) || ``,
      n = (e.getAttribute(`name`) || ``).toLowerCase();
    return (
      Sf[t] === !0 ||
      n === `cover` ||
      n === `calibre:series` ||
      n === `calibre:series_index` ||
      n === `calibre:edition` ||
      n === `created with` ||
      n.startsWith(`epubcraft`)
    );
  },
  wf = (e) => {
    if (typeof DOMParser > `u` || typeof XMLSerializer > `u`) return [];
    let t = new DOMParser(),
      n = new XMLSerializer();
    return e.flatMap((e) => {
      let r = t.parseFromString(
        `<metadata xmlns="http://www.idpf.org/2007/opf" xmlns:dc="http://purl.org/dc/elements/1.1/">${e}</metadata>`,
        `text/xml`,
      );
      if (r.getElementsByTagName(`parsererror`).length > 0) return [];
      let i = r.documentElement.firstElementChild;
      return !i || Cf(i) ? [] : [n.serializeToString(i)];
    });
  },
  Tf = (e, t) =>
    t.flatMap((t, n) => {
      let r = `${e}-${n + 1}`;
      return [
        `<dc:${e} id="${r}">${K(t.name)}</dc:${e}>`,
        `<meta refines="#${r}" property="role" scheme="marc:relators">${K(t.role)}</meta>`,
        ...(t.fileAs ? [`<meta refines="#${r}" property="file-as">${K(t.fileAs)}</meta>`] : []),
      ];
    }),
  Ef = (e, t) =>
    t.map(
      (t) =>
        `<dc:${e} opf:role="${K(t.role)}"${t.fileAs ? ` opf:file-as="${K(t.fileAs)}"` : ``}>${K(t.name)}</dc:${e}>`,
    ),
  Df = (e, t) => {
    let n = e.filter((e) => e !== t);
    return [
      `<dc:identifier id="BookId">${K(t.value)}</dc:identifier>`,
      ...n.map((e, t) => `<dc:identifier id="identifier-${t + 1}">${K(e.value)}</dc:identifier>`),
    ];
  },
  Of = (e, t) => {
    let n = (e, t) =>
      `<dc:identifier id="${t}"${e.scheme ? ` opf:scheme="${K(e.scheme)}"` : ``}>${K(e.value)}</dc:identifier>`;
    return [n(t, `BookId`), ...e.filter((e) => e !== t).map((e, t) => n(e, `identifier-${t + 1}`))];
  },
  kf = (e) =>
    e
      ? []
      : [
        `<meta name="Created with" content="${ln.GENERATOR}" />`,
        `<meta name="${ln.GENERATOR} version" content="${ln.VERSION}" />`,
      ],
  Af = (e) => {
    let t = e.state.metadata,
      n = un(t),
      r = [
        `<dc:title id="title-main">${K(t.title)}</dc:title>`,
        `<meta refines="#title-main" property="title-type">main</meta>`,
      ];
    (t.sortTitle && r.push(`<meta refines="#title-main" property="file-as">${K(t.sortTitle)}</meta>`),
      t.subtitle &&
      (r.push(`<dc:title id="title-subtitle">${K(t.subtitle)}</dc:title>`),
        r.push(`<meta refines="#title-subtitle" property="title-type">subtitle</meta>`)),
      t.alternateTitles.forEach((e, t) => {
        let n = `title-alternate-${t + 1}`;
        (r.push(`<dc:title id="${n}">${K(e)}</dc:title>`),
          r.push(`<meta refines="#${n}" property="title-type">expanded</meta>`));
      }),
      r.push(...Tf(`creator`, t.creators)),
      r.push(...Tf(`contributor`, t.contributors)),
      r.push(...Df(t.identifiers, n)),
      r.push(...t.subjects.map((e) => `<dc:subject>${K(e)}</dc:subject>`)),
      t.rights && r.push(`<dc:rights>${Bt(t.rights)}</dc:rights>`),
      t.publisher && r.push(`<dc:publisher>${K(t.publisher)}</dc:publisher>`),
      r.push(`<dc:language>${K(t.language)}</dc:language>`),
      t.description && r.push(`<dc:description>${Bt(t.description)}</dc:description>`),
      t.date && r.push(`<dc:date>${K(t.date)}</dc:date>`),
      t.edition && r.push(`<meta property="edition">${K(t.edition)}</meta>`),
      t.collection &&
      (r.push(`<meta id="collection-1" property="belongs-to-collection">${K(t.collection.name)}</meta>`),
        r.push(`<meta refines="#collection-1" property="collection-type">${t.collection.type}</meta>`),
        t.collection.position !== void 0 &&
        r.push(`<meta refines="#collection-1" property="group-position">${t.collection.position}</meta>`)));
    let i = t.accessibility;
    return (
      r.push(...i.accessModes.map((e) => `<meta property="schema:accessMode">${K(e)}</meta>`)),
      r.push(
        ...i.accessModeSufficient.map(
          (e) => `<meta property="schema:accessModeSufficient">${K(e.join(`,`))}</meta>`,
        ),
      ),
      r.push(...i.features.map((e) => `<meta property="schema:accessibilityFeature">${K(e)}</meta>`)),
      r.push(...i.hazards.map((e) => `<meta property="schema:accessibilityHazard">${K(e)}</meta>`)),
      i.summary && r.push(`<meta property="schema:accessibilitySummary">${Bt(i.summary)}</meta>`),
      r.push(`<meta property="dcterms:modified">${e.modifiedStamp}</meta>`),
      r.push(...kf(e.isMangled)),
      e.coverFileName && r.push(`<meta name="cover" content="cover_image" />`),
      r.push(...wf(t.preservedOpfMetadata)),
      r.join(`
    `)
    );
  },
  jf = (e) => {
    let t = e.state.metadata,
      n = un(t),
      r = [
        `<dc:title>${K(t.title)}</dc:title>`,
        ...Ef(`creator`, t.creators),
        ...Ef(`contributor`, t.contributors),
        ...Of(t.identifiers, n),
        ...t.subjects.map((e) => `<dc:subject>${K(e)}</dc:subject>`),
      ];
    return (
      t.rights && r.push(`<dc:rights>${Bt(t.rights)}</dc:rights>`),
      t.publisher && r.push(`<dc:publisher>${K(t.publisher)}</dc:publisher>`),
      r.push(`<dc:language>${K(t.language)}</dc:language>`),
      t.description && r.push(`<dc:description>${Bt(t.description)}</dc:description>`),
      t.date && r.push(`<dc:date>${K(t.date)}</dc:date>`),
      t.collection &&
      (r.push(`<meta name="calibre:series" content="${K(t.collection.name)}" />`),
        t.collection.position !== void 0 &&
        r.push(`<meta name="calibre:series_index" content="${t.collection.position}" />`)),
      t.edition && r.push(`<meta name="calibre:edition" content="${K(t.edition)}" />`),
      r.push(...kf(e.isMangled)),
      e.coverFileName && r.push(`<meta name="cover" content="cover_image" />`),
      r.push(...wf(t.preservedOpfMetadata)),
      r.join(`
    `)
    );
  },
  Mf = (e) => {
    let t = {
      cover: `cover`,
      titlepage: `title-page`,
      toc: `toc`,
      bodymatter: `text`,
      'copyright-page': `copyright-page`,
      preface: `preface`,
      notes: `notes`,
      bibliography: `bibliography`,
      index: `index`,
      glossary: `glossary`,
    },
      n = new Map(e.chapters.map((e, t) => [e.id, sf(t)])),
      r = qt(e).landmarks.flatMap((e) => {
        let r = t[e.type],
          i = n.get(e.target.chapterId);
        if (!r || !i) return [];
        let a = e.target.fragment ? `#${e.target.fragment}` : ``;
        return [`    <reference type="${r}" title="${K(e.label)}" href="Text/${i}${K(a)}"/>`];
      });
    return r.length > 0
      ? `<guide>\n${r.join(`
`)}\n  </guide>`
      : ``;
  },
  Nf = (e) => {
    let { state: t, epubVersion: n, langCode: r } = e,
      i = e.coverFileName
        ? `<item id="cover_image" href="Images/${e.coverFileName}" media-type="${e.coverMime}"${n === 3 ? ` properties="cover-image"` : ``}/>`
        : ``,
      a =
        n === 3 && t.metadata.direction !== 'default'
          ? ` page-progression-direction="${t.metadata.direction}"`
          : ``;
    return n === 3
      ? `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="3.0" prefix="marc: http://id.loc.gov/vocabulary/relators/ schema: http://schema.org/"${r ? ` xml:lang="${r}"` : ``}>
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/">
    ${Af(e)}
  </metadata>
  <manifest>
    <item id="nav" href="nav.xhtml" properties="nav" media-type="application/xhtml+xml"/>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
    <item id="style" href="Styles/style.css" media-type="text/css"/>
    ${i}
    ${e.manifestItems}
  </manifest>
  <spine toc="ncx"${a}>
    ${e.spineRefs}
  </spine>
</package>`
      : `<?xml version="1.0" encoding="utf-8"?>
<package xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:opf="http://www.idpf.org/2007/opf">
    ${jf(e)}
  </metadata>
  <manifest>
    <item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>
    <item id="style" href="Styles/style.css" media-type="text/css"/>
    ${i}
    ${e.manifestItems}
  </manifest>
  <spine toc="ncx">
    ${e.spineRefs}
  </spine>${e.guide ? `\n  ${e.guide}` : ``}
</package>`;
  },
  Pf = (e, t = 1) =>
    e.reduce((e, n) => Math.max(e, n.children.length > 0 ? Pf(n.children, t + 1) : t), Math.max(1, t)),
  Ff = (e) => {
    let t = qt(e),
      n = new Map(e.chapters.map((e, t) => [e.id, sf(t)])),
      r = 0,
      i = (e, t) =>
        e.flatMap((e) => {
          if (!e.included) return [];
          let a = n.get(e.target.chapterId);
          if (!a) return [];
          r += 1;
          let o = r,
            s = `  `.repeat(t),
            c = e.target.fragment ? `#${e.target.fragment}` : ``,
            l = i(e.children, t + 1);
          return [
            `${s}<navPoint id="navPoint-${o}" playOrder="${o}">
${s}  <navLabel><text>${K(e.label)}</text></navLabel>
${s}  <content src="Text/${a}${K(c)}"/>
${l ? `${l}\n` : ``}${s}</navPoint>`,
          ];
        }).join(`
`),
      a = i(t.toc, 2),
      o = t.pageList.flatMap((e) => {
        let t = n.get(e.target.chapterId);
        if (!t) return [];
        r += 1;
        let i = e.target.fragment ? `#${e.target.fragment}` : ``;
        return [
          `    <pageTarget id="pageTarget-${r}" type="normal" value="${K(e.label)}" playOrder="${r}">
      <navLabel><text>${K(e.label)}</text></navLabel>
      <content src="Text/${t}${K(i)}"/>
    </pageTarget>`,
        ];
      }).join(`
`),
      s = (e) =>
        e.flatMap((e) =>
          e.included
            ? [
              {
                ...e,
                children: s(e.children),
              },
            ]
            : [],
        ),
      c = Pf(s(t.toc));
    return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE ncx PUBLIC "-//NISO//DTD ncx 2005-1//EN" "http://www.daisy.org/z3986/2005/ncx-2005-1.dtd">
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1">
  <head>
    <meta name="dtb:uid" content="${K(un(e.metadata).value)}"/>
    <meta name="dtb:depth" content="${c}"/>
    <meta name="dtb:totalPageCount" content="${t.pageList.length}"/>
    <meta name="dtb:maxPageNumber" content="${t.pageList.length}"/>
  </head>
  <docTitle>
    <text>${K(e.metadata.title)}</text>
  </docTitle>
  <navMap>
${a}
  </navMap>${o
        ? `
  <pageList>
${o}
  </pageList>`
        : ``
      }
</ncx>`;
  },
  If = (e, t) => {
    let n = t.get(e.chapterId);
    return n ? `Text/${n}${e.fragment ? `#${e.fragment}` : ``}` : null;
  },
  Lf = (e, t, n) =>
    e.flatMap((e) => {
      if (!e.included) return [];
      let r = If(e.target, t);
      if (!r) return [];
      let i = `  `.repeat(n),
        a = Lf(e.children, t, n + 2);
      return [
        a
          ? `${i}<li><a href="${K(r)}">${K(e.label)}</a>\n${i}  <ol>\n${a}\n${i}  </ol>\n${i}</li>`
          : `${i}<li><a href="${K(r)}">${K(e.label)}</a></li>`,
      ];
    }).join(`
`),
  Rf = (e, t) => {
    let n = qt(e),
      r = new Map(e.chapters.map((e, t) => [e.id, sf(t)])),
      i = Lf(n.toc, r, 4),
      a = n.landmarks.flatMap((e) => {
        let t = If(e.target, r);
        return t ? [`        <li><a epub:type="${K(e.type)}" href="${K(t)}">${K(e.label)}</a></li>`] : [];
      }).join(`
`),
      o = n.pageList.flatMap((e) => {
        let t = If(e.target, r);
        return t ? [`        <li><a href="${K(t)}">${K(e.label)}</a></li>`] : [];
      }).join(`
`),
      s = a
        ? `
    <nav epub:type="landmarks" hidden="">
      <h1>Landmarks</h1>
      <ol>
${a}
      </ol>
    </nav>`
        : ``,
      c = o
        ? `
    <nav epub:type="page-list" hidden="">
      <h1>Pages</h1>
      <ol>
${o}
      </ol>
    </nav>`
        : ``;
    return `<?xml version="1.0" encoding="utf-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops"${t}>
  <head>
    <title>${K(e.metadata.title)}</title>
  </head>
  <body>
    <nav epub:type="toc" role="doc-toc">
      <h1>Table of Contents</h1>
      <ol>
${i}
      </ol>
    </nav>${s}${c}
  </body>
</html>`;
  },
  zf = (e) =>
    e === !1
      ? {
        cancelled: !0,
      }
      : {},
  Bf = class {
    static async generateEpub(e, t = {}, n) {
      if (t.format === `zip`) return this.generateProjectZip(e, t, n);
      n?.(5, `Initializing archive...`);
      let r = new xn(`application/epub+zip`),
        i = new Dn(r),
        a = new Set();
      try {
        let r = t.format === `epub3` ? 3 : 2,
          o = K(e.metadata.language?.trim() || ``),
          s = r === 3 && o ? ` xml:lang="${o}" lang="${o}"` : ``,
          c = t.footnoteTemplate ?? (r === 3 ? pn : void 0),
          l = async (e, t, n) => {
            a.has(e) ? console.warn(`Skipping duplicate file add: ${e}`) : (await i.add(e, t, n), a.add(e));
          },
          u = e.images.find((e) => e.isCover),
          d = e.coverImage ? e.images.filter((e) => !e.isCover) : e.images,
          f = ``,
          p = `image/jpeg`,
          m = !1,
          h = e.coverImage;
        if (e.coverImage) {
          n?.(8, `Processing cover...`);
          try {
            ((h = await Qd(e.coverImage)), (f = `cover.jpg`), (p = `image/jpeg`));
          } catch (t) {
            console.warn(`Failed to convert cover to JPEG`, t);
            let n = e.coverImage.match(/^data:image\/([a-z]+);base64,(.+)$/);
            if (n) {
              let e = n[1] === `jpeg` ? `jpg` : n[1];
              ((f = `cover.${e}`), e === `png` && (p = `image/png`));
            }
          }
        }
        (await l(`mimetype`, new En(vf), {
          level: 0,
          extendedTimestamp: !1,
          dataDescriptor: !1,
        }),
          await l(`META-INF/container.xml`, new En(yf)),
          await l(`META-INF/com.apple.ibooks.display-options.xml`, new En(bf)),
          n?.(15, `Processing styles...`));
        let g = rf(e.globalCss, e.fonts);
        if ((await l(`OEBPS/Styles/style.css`, new En(g)), e.fonts.length > 0)) {
          n?.(20, `Processing fonts...`);
          for (let t = 0; t < e.fonts.length; t++) {
            let n = e.fonts[t],
              r = `data:${n.type};base64,${n.data}`;
            await l(`OEBPS/Fonts/${n.fileName}`, new vn(r));
          }
        }
        if (d.length > 0) {
          let e = d.length;
          for (let t = 0; t < e; t++) {
            let r = d[t],
              i = 30 + Math.round((t / e) * 10);
            n?.(i, `Compressing: ${r.fileName.substring(0, 10)}...`);
            let o = `data:${r.type};base64,${r.data}`,
              s = `OEBPS/Images/${r.fileName}`;
            a.has(s) || (await l(s, new vn(o)));
          }
        }
        if (h && f) {
          let e = new Set([...a].filter((e) => e.startsWith(`OEBPS/Images/`)).map((e) => e.slice(13)));
          ((f = Ma(f, e)), (m = !!u && u.fileName !== f));
        }
        let _ = new Map();
        e.chapters.forEach((e, t) => {
          let n = sf(t),
            r = [e.originalFileName, e.originalFilePath, ...(e.originalFileAliases ?? [])];
          for (let e of r) {
            if (!e) continue;
            let t = e.replace(/^\.\/+/, ``).replace(/\\/g, `/`);
            _.has(t) || _.set(t, n);
            let r = t.split(`/`).pop();
            r && !_.has(r) && _.set(r, n);
          }
        });
        let v = e.chapters.length;
        for (let i = 0; i < v; i += 100) {
          let a = e.chapters.slice(i, i + 100),
            o = Math.min(i + 100, v),
            d = 40 + Math.round((i / v) * 40);
          n?.(d, `Compressing chapters ${i + 1}-${o}...`);
          let p = await Promise.all(
            a.map(async (e, n) => {
              let a = sf(i + n),
                o = e.content;
              if (((o = Pt(o, c)), m && u)) {
                let e = `../Images/${u.fileName}`,
                  t = `../Images/${f}`;
                o = o.split(e).join(t);
              }
              ((o = nf(o, _)),
                t.addZeroWidth && (o = addThaiWordBreaks(o)),
                t.format === `mangled` && t.mangledPercent && (o = ef(o, t.mangledPercent)));
              let l = tf(e.title, o, r, s, e.matter, e.semantic);
              return {
                path: `OEBPS/Text/${a}`,
                content: l,
              };
            }),
          );
          for (let e of p) await l(e.path, new En(e.content));
        }
        (h && f && (n?.(85, `Processing cover...`), await l(`OEBPS/Images/${f}`, new vn(h))),
          n?.(90, `Building manifests...`));
        let y = Nf({
          state: e,
          epubVersion: r,
          langCode: o,
          modifiedStamp: new Date().toISOString().replace(/\.\d+Z$/, `Z`),
          isMangled: t.format === `mangled`,
          coverFileName: f,
          coverMime: p,
          manifestItems: lf(e, d, r),
          spineRefs: uf(e),
          guide: Mf(e),
        });
        await l(`OEBPS/content.opf`, new En(y));
        let b = Ff(e);
        if ((await l(`OEBPS/toc.ncx`, new En(b)), r === 3)) {
          let t = Rf(e, s);
          await l(`OEBPS/nav.xhtml`, new En(t));
        }
        n?.(95, `Finalizing archive...`);
        let x = await i.close(),
          S = t.filenameChapterRange ?? {
            begin: +(e.chapters.length > 0),
            end: e.chapters.length,
          },
          C = pr(t.filenameTemplate ?? `[{author}] {bookName} {beginChapter}-{endChapter}`, {
            author: Ot(e.metadata),
            bookName: e.metadata.title,
            beginChapter: S.begin,
            endChapter: S.end,
          });
        if (t.format !== `mangled` && !t.skipPackageValidation) {
          n?.(96, `Validating EPUB...`);
          let e = [];
          try {
            e = await _f(x);
          } catch (e) {
            console.warn(`EPUB package validation failed to run:`, e);
          }
          if (e.some((e) => e.level === `error`))
            return {
              blocked: !0,
              issues: e,
            };
        }
        if (t.format === `kfx`) {
          n?.(97, `Converting to KFX...`);
          let { KfxConverter: e } = await bn(async () => {
            let { KfxConverter: e } = await import(`./kfxConverter.js`);
            return {
              KfxConverter: e,
            };
          }, []),
            t = await e.epubToKfx(x);
          n?.(100, `Saving file...`);
          let r = `${C}.kfx`,
            i = await Qa(t, r);
          return {
            filename: r,
            ...zf(i),
          };
        }
        if (t.format === `kepub`) {
          n?.(97, `Converting to KEPUB...`);
          let { KepubConverter: e } = await bn(
            async () => {
              let { KepubConverter: e } = await import(`./kepubConverter.js`);
              return {
                KepubConverter: e,
              };
            },
            __vite__mapDeps([2, 3, 1]),
          ),
            t = await e.epubToKepub(x);
          n?.(100, `Saving file...`);
          let r = `${C}.kepub.epub`,
            i = await Qa(t, r);
          return {
            filename: r,
            ...zf(i),
          };
        }
        n?.(100, `Saving file...`);
        let T = `${C}.epub`,
          E = await Qa(x, T);
        return {
          filename: T,
          ...zf(E),
        };
      } catch (e) {
        try {
          await i.close();
        } catch { }
        throw e;
      }
    }
    static async generateProjectZip(e, t = {}, n) {
      n?.(5, `Initializing Project Backup...`);
      let r = new xn(`application/zip`),
        i = new Dn(r);
      try {
        let r = td(e);
        (await i.add(Zu, new En(nd(r))),
          n?.(10, `Creating metadata.txt...`),
          await i.add(`metadata.txt`, new En(JSON.stringify(e.metadata, null, 2))));
        let a = e.chapters.length,
          o = t.zipInternalFormat || `html`,
          s = o === `html` ? `html` : `txt`;
        for (let t = 0; t < a; t += 100) {
          let r = e.chapters.slice(t, t + 100),
            c = Math.min(t + 100, a),
            l = 20 + Math.round((t / a) * 60);
          n?.(l, `Processing chapters ${t + 1}-${c}...`);
          let u = r.map((e, n) => {
            let r = t + n,
              i = cd(e.title);
            return {
              filename: `${(r + 1).toString().padStart(4, `0`)}_${i}.${s}`,
              content: o === `txt` ? Et(e.content) : e.content,
            };
          });
          for (let e of u) await i.add(e.filename, new En(e.content));
        }
        if ((await i.add(`global.css`, new En(e.globalCss)), r.fonts.length > 0)) {
          n?.(83, `Saving fonts...`);
          let t = [],
            a = new Set();
          for (let n of r.fonts) {
            if (
              cd(n.fileName) !== n.fileName ||
              n.fileName.includes(`/`) ||
              n.fileName.includes(`\\`) ||
              a.has(n.fileName)
            )
              throw Error(`Cannot back up unsafe or duplicate font filename: ${n.fileName}`);
            a.add(n.fileName);
            let r = e.fonts.find((e) => e.id === n.id);
            if (!r) throw Error(`Cannot back up missing font data: ${n.fileName}`);
            (await i.add(`${ad}${n.fileName}`, new vn(`data:${n.type};base64,${r.data}`)),
              t.push({
                name: n.name,
                fileName: n.fileName,
                type: n.type,
                weight: n.weight,
                style: n.style,
              }));
          }
          await i.add(id, new En(gd(t)));
        }
        if (r.images.length > 0) {
          n?.(84, `Saving images...`);
          let t = [],
            a = new Set();
          for (let n of r.images) {
            if (
              cd(n.fileName) !== n.fileName ||
              n.fileName.includes(`/`) ||
              n.fileName.includes(`\\`) ||
              a.has(n.fileName)
            )
              throw Error(`Cannot back up unsafe or duplicate image filename: ${n.fileName}`);
            a.add(n.fileName);
            let r = e.images.find((e) => e.id === n.id);
            if (!r) throw Error(`Cannot back up missing image data: ${n.fileName}`);
            (await i.add(`${sd}${n.fileName}`, new vn(`data:${n.type};base64,${r.data}`)),
              t.push({
                fileName: n.fileName,
                type: n.type,
                ...(n.isCover
                  ? {
                    isCover: !0,
                  }
                  : {}),
              }));
          }
          await i.add(od, new En(yd(t)));
        }
        (e.coverImage &&
          r.cover &&
          (n?.(85, `Saving cover...`), await i.add(r.cover.fileName, new vn(e.coverImage))),
          n?.(95, `Finalizing ZIP...`));
        let c = await i.close();
        n?.(100, `Saving backup...`);
        let l = t.filenameChapterRange ?? {
          begin: +(e.chapters.length > 0),
          end: e.chapters.length,
        },
          u = `${pr(t.filenameTemplate ?? `[{author}] {bookName} {beginChapter}-{endChapter}`, {
            author: Ot(e.metadata),
            bookName: e.metadata.title,
            beginChapter: l.begin,
            endChapter: l.end,
          })}.zip`;
        return {
          filename: u,
          ...zf(await Qa(c, u)),
        };
      } catch (e) {
        try {
          await i.close();
        } catch { }
        throw e;
      }
    }
  },
  Vf = 864e5,
  Hf = `reviewExportSuccessCount`,
  Uf = `reviewFirstUsedAt`,
  Wf = `reviewLastRequestAt`,
  Gf = `reviewLastPromptedVersion`;
async function Kf(e = G, t = Date.now()) {
  try {
    let n = (await e.getSetting(Hf)) ?? 0;
    (await e.setSetting(Hf, n + 1), (await e.getSetting(Uf)) === void 0 && (await e.setSetting(Uf, t)));
  } catch (e) {
    console.warn(`review prompt: failed to record export success`, e);
  }
}
async function qf(e, t = G, n = Date.now()) {
  try {
    if (((await t.getSetting(Hf)) ?? 0) < 3) return !1;
    let r = await t.getSetting(Uf);
    if (r === void 0 || n - r < 7 * Vf) return !1;
    let i = await t.getSetting(Wf);
    return !((i !== void 0 && n - i < 120 * Vf) || (await t.getSetting(Gf)) === e);
  } catch (e) {
    return (console.warn(`review prompt: eligibility check failed`, e), !1);
  }
}
async function Jf(e, t = G, n = Date.now()) {
  try {
    (await t.setSetting(Wf, n), await t.setSetting(Gf, e));
  } catch (e) {
    console.warn(`review prompt: failed to mark requested`, e);
  }
}
async function Xf() {
  try {
    if (!jr() || !(await Wa())) return;
    let { invoke: e } = await bn(
      async () => {
        let { invoke: e } = await import(`./vendor-D1sswPsf.js`).then((e) => e.c);
        return {
          invoke: e,
        };
      },
      __vite__mapDeps([0, 1]),
    );
    await e(`request_review`);
  } catch (e) {
    console.warn(`review prompt: request_review failed`, e);
  }
}
var Qf = (e) =>
  e === `zip`
    ? `Building Project ZIP...`
    : e === `kfx`
      ? `Building KFX...`
      : e === `kepub`
        ? `Building KEPUB...`
        : e === `epub3`
          ? `Building EPUB 3...`
          : `Building EPUB...`;
function $f({
  state: e,
  captureLiveState: t,
  currentProjectId: n,
  onExportSuccess: r,
  userTemplates: i,
  footnoteTemplate: a,
  validationIssues: o,
  setIsExportModalOpen: s,
  setPackageIssues: c,
  setIsLoading: l,
  updateProgress: u,
  setToastMessage: d,
  showAlert: f,
}) {
  let p = async () => {
    try {
      (await Kf(),
        (await qf(ln.VERSION)) &&
        (await Jf(ln.VERSION),
          setTimeout(() => {
            Xf();
          }, 2e3)));
    } catch { }
  };
  return {
    performExport: async (e) => {
      (s(!1), c([]), l(!0), u(0, Qf(e.format)));
      try {
        let l = t().state,
          m = {
            begin: +(l.chapters.length > 0),
            end: l.chapters.length,
          },
          h = l;
        if (e.exportScope?.kind === `selection`) {
          let t = new Set(e.exportScope.ids),
            n = l.chapters.filter((e) => t.has(e.id)),
            r = l.chapters.flatMap((e, n) => (t.has(e.id) ? [n + 1] : []));
          m =
            r.length > 0
              ? {
                begin: Math.min(...r),
                end: Math.max(...r),
              }
              : {
                begin: 0,
                end: 0,
              };
          let i = {
            ...l,
            chapters: n,
            navigation: Jt(l.navigation, n),
            activeChapterId: n[0]?.id ?? null,
          },
            a = Jc(i),
            o = new Set(a.references.filter((e) => e.assetKind === `image`).map((e) => e.fileName)),
            s = new Set(a.references.filter((e) => e.assetKind === `font`).map((e) => e.fileName));
          h = {
            ...i,
            images: l.images.filter((e) => e.isCover || o.has(e.fileName)),
            fonts: l.fonts.filter((e) => s.has(e.fileName)),
          };
        }
        let g = e.format === `epub3` ? to(h.activeTemplateId ?? null, i, 3) : a,
          _ = await Bf.generateEpub(
            h,
            {
              ...e,
              filenameChapterRange: m,
              footnoteTemplate: g,
            },
            u,
          );
        if (`blocked` in _ && _.blocked) {
          (c(_.issues), s(!0));
          return;
        }
        if (_.cancelled) return;
        d(
          (await Ua())
            ? `Saved ${_.filename} to the eBook Craft folder in the Files app.`
            : jr()
              ? `Saved ${_.filename}.`
              : `Saved ${_.filename} to your Downloads folder.`,
        );
        let v = e.format ?? `epub`;
        if (n)
          try {
            await projectLibrary.recordExport(n, v);
          } catch (e) {
            console.warn(`Could not update project export history`, e);
          }
        (r(v),
          e.skipPackageValidation || o.some((e) => e.level === `error`) || p());
      } catch {
        f(`Export Failed`, `Failed to export. Please try again.`, `error`);
      } finally {
        l(!1);
      }
    },
    handleExportClick: () => {
      (c([]), s(!0));
    },
  };
}
var ep = [`.epub`, `.zip`, `.txt`, `.md`, `.html`, `.htm`, `.xhtml`, `.docx`],
  tp = ep.join(`,`),
  np = (e, t) => e.toLowerCase().endsWith(`.zip`) && t.metadata !== void 0,
  rp = (e, t) => {
    let n = e.toLowerCase();
    return n.endsWith(`.epub`) || n.endsWith(`.docx`) || np(n, t);
  };
function ip({
  state: e,
  importAsNewProject,
  setState: t,
  stateRef: n,
  userTemplates: r,
  defaultTemplateIdRef: i,
  applyTemplate: a,
  openStateAsNewProject: o,
  pushHistory: s,
  bumpEditorVersion: c,
  setIsLoading: l,
  updateProgress: u,
  showAlert: d,
}) {
  let f = (0, React.useRef)(null),
    p = () => {
      let e = i.current;
      return e && (or[e] || r.some((t) => t.id === e)) ? e : `sarabunChula`;
    },
    m = async (i) => {
      (l(!0), u(0, `Starting Import...`));
      try {
        let l = i.name.toLowerCase(),
          d = await Yd.importFile(i, u),
          f = np(l, d);
        if (rp(l, d) || (importAsNewProject && d.chapters?.length)) {
          let e = restoreBookState({
            ...d,
            viewMode: n.current.viewMode,
          }),
            t =
              !f &&
              e.globalCss ===
              `/* Noto Sans Thai Template */
body {
  font-family: 'Noto Sans Thai', sans-serif;
}

@page {
  size: A4;
  margin-top: 1cm;
  margin-bottom: 0.8cm;
  margin-left: 0.8cm;
  margin-right: 0.8cm;
}

h1, h2, h3 {
  font-family: 'Noto Sans Thai', sans-serif;
  text-align: center;
  font-weight: 700;
  font-size: 2em;
  margin-top: 1em;
  margin-bottom: 1em;
}

p {
  font-family: 'Noto Sans Thai', sans-serif;
  font-weight: normal;
  font-style: normal;
  font-size: 1.2em;
  text-indent: 10mm;
  margin-top: 0.8em;
}

/* Footnotes Styling */
.footnotes {
  font-size: 0.9em;
  margin-top: 2em;
  padding-top: 1em;
}

.footnotes ol {
  padding-left: 1.5em;
}

.footnotes li {
  margin-bottom: 0.5em;
}

.footnote-ref {
  vertical-align: super;
  font-size: 0.75em;
  text-decoration: none;
  font-weight: bold;
}

.footnote-backref {
  text-decoration: none;
  margin-left: 0.3em;
  font-family: serif;
}

strong { font-weight: 700; }
em { font-style: normal; text-decoration: underline; }` &&
              e.fonts.length === 0;
          if (t) {
            let t = $a(p(), r),
              n = co(
                t.html,
                t.images,
                e.images,
                e.chapters.map((e, t) => ({
                  n: t + 1,
                  title: e.title,
                  content: e.content,
                })),
              );
            ((e.chapters = e.chapters.map((e, t) => ({
              ...e,
              content: It(n.contents[t]),
            }))),
              (e.images = n.images));
          }
          await o(e, projectLibrary.deriveName(e), t);
        } else if (d.chapters && d.chapters.length > 0) {
          let n =
            e.globalCss ===
            `/* Noto Sans Thai Template */
body {
  font-family: 'Noto Sans Thai', sans-serif;
}

@page {
  size: A4;
  margin-top: 1cm;
  margin-bottom: 0.8cm;
  margin-left: 0.8cm;
  margin-right: 0.8cm;
}

h1, h2, h3 {
  font-family: 'Noto Sans Thai', sans-serif;
  text-align: center;
  font-weight: 700;
  font-size: 2em;
  margin-top: 1em;
  margin-bottom: 1em;
}

p {
  font-family: 'Noto Sans Thai', sans-serif;
  font-weight: normal;
  font-style: normal;
  font-size: 1.2em;
  text-indent: 10mm;
  margin-top: 0.8em;
}

/* Footnotes Styling */
.footnotes {
  font-size: 0.9em;
  margin-top: 2em;
  padding-top: 1em;
}

.footnotes ol {
  padding-left: 1.5em;
}

.footnotes li {
  margin-bottom: 0.5em;
}

.footnote-ref {
  vertical-align: super;
  font-size: 0.75em;
  text-decoration: none;
  font-weight: bold;
}

.footnote-backref {
  text-decoration: none;
  margin-left: 0.3em;
  font-family: serif;
}

strong { font-weight: 700; }
em { font-style: normal; text-decoration: underline; }` &&
            e.fonts.length === 0 &&
            !e.activeTemplateId;
          s(`Import chapters`);
          let i = $a(p(), r);
          (t((e) => {
            let t = e.chapters.length > 0 ? Math.max(...e.chapters.map((e) => e.order)) : 0,
              n = co(
                i.html,
                i.images,
                e.images,
                d.chapters.map((e, n) => ({
                  n: t + n + 1,
                  title: e.title,
                  content: e.content,
                })),
              ),
              r = d.chapters.map((e, r) => ({
                ...e,
                id: crypto.randomUUID().slice(0, 8),
                order: t + r + 1,
                content: It(n.contents[r]),
              })),
              a = [...e.chapters, ...r];
            return {
              ...e,
              metadata: d.metadata
                ? {
                  ...e.metadata,
                  ...d.metadata,
                }
                : e.metadata,
              coverImage: d.coverImage || e.coverImage,
              images: n.images,
              chapters: a,
              navigation: Jt(e.navigation, a),
            };
          }),
            c(),
            n && a(p(), !1));
        }
      } catch {
        d(`Import Failed`, `Failed to import file. Please check the file format and try again.`, `error`);
      } finally {
        l(!1);
      }
    };
  return {
    fileInputRef: f,
    importBookFile: m,
    handleFileImport: async (e) => {
      let t = e.target.files?.[0];
      t && (await m(t), f.current && (f.current.value = ``));
    },
    openImportPicker: () => {
      f.current?.click();
    },
  };
}
function ap({
  state: e,
  setState: t,
  userTemplates: n,
  pushHistory: r,
  bumpEditorVersion: i,
  remountVisualEditor: a,
  setIsLoading: o,
  updateProgress: s,
}) {
  return async (c, l = !0) => {
    let u = or[c],
      d = [],
      f = [];
    if (!u) {
      let e = n.find((e) => e.id === c);
      e &&
        ((u = {
          name: e.name,
          css: e.css,
          requiredFonts: e.fonts.map((e) => ({
            name: e.name,
            url: ``,
            fileName: e.fileName,
          })),
        }),
          (d = e.fonts),
          (f = Array.isArray(e.images) ? e.images : []));
    }
    if (!u) return;
    l && r(`Apply template`);
    let p = $a(c, n),
      m = l && oo(p.html);
    (t((e) => {
      let t = po(e.images, f, u.css),
        n = e.chapters,
        r = t.images;
      if (m) {
        let t = fo(
          p.html,
          p.images,
          r,
          e.chapters.map((e, t) => ({
            n: t + 1,
            title: e.title,
            content: e.content,
          })),
        );
        ((n = e.chapters.map((e, n) => ({
          ...e,
          content: It(t.contents[n]),
        }))),
          (r = t.images));
      }
      return {
        ...e,
        globalCss: t.content,
        images: r,
        chapters: n,
        activeTemplateId: c,
      };
    }),
      e.activeChapterId === null ? i() : m && a());
    let h = e.fonts.filter((e) => u.requiredFonts?.some((t) => t.fileName === e.fileName)),
      g = [...h];
    if (d.length > 0)
      ((g = d),
        t((e) => ({
          ...e,
          fonts: g,
        })));
    else if (u.requiredFonts && u.requiredFonts.length > 0)
      try {
        (o(!0), s(0, `Loading Fonts...`));
        let e = await Fa(
          u.requiredFonts.filter((e) => e.url && !h.some((t) => t.fileName === e.fileName)),
          s,
        );
        t((t) => ({
          ...t,
          fonts: [...h, ...e],
        }));
      } catch (e) {
        console.error(`Error applying template fonts:`, e);
      } finally {
        o(!1);
      }
    else
      t((e) => ({
        ...e,
        fonts: [],
      }));
  };
}
function op({ setToastMessage: e, showAlert: t, showConfirm: n }) {
  let [r, i] = (0, React.useState)([]),
    [a, o] = (0, React.useState)(null),
    s = (0, React.useRef)(null),
    [c, l] = (0, React.useState)(!1),
    [u, d] = (0, React.useState)(!1),
    f = (0, React.useRef)(null);
  return (
    (0, React.useEffect)(() => {
      G.getTemplates()
        .then(i)
        .catch((e) => {
          console.error(`Failed to load user templates`, e);
        })
        .finally(() => d(!0));
    }, []),
    (0, React.useEffect)(() => {
      s.current = a;
    }, [a]),
    (0, React.useEffect)(() => {
      G.getSetting(`defaultTemplateId`)
        .then((e) => {
          e && o(e);
        })
        .catch(() => { })
        .finally(() => l(!0));
    }, []),
    (0, React.useEffect)(() => {
      const refreshTemplates = (event) => {
        const changedIds = Array.isArray(event?.detail) ? event.detail : null;
        void G.getTemplates()
          .then(async (templates) => {
            i(templates);
            if (s.current && changedIds?.includes(s.current) && !templates.some((item) => item.id === s.current)) {
              await G.setSetting(`defaultTemplateId`, null).catch(() => { });
              o(null);
            }
          })
          .catch((error) => {
            console.error(`Failed to refresh user templates`, error);
          });
      };
      window.addEventListener('ebook-drive-templates-updated', refreshTemplates);
      let channel = null;
      if (typeof BroadcastChannel !== 'undefined') {
        channel = new BroadcastChannel('ebook-craft-templates');
        channel.onmessage = () => refreshTemplates(null);
      }
      return () => {
        window.removeEventListener('ebook-drive-templates-updated', refreshTemplates);
        channel?.close();
      };
    }, []),
    {
      userTemplates: r,
      setUserTemplates: i,
      defaultTemplateId: a,
      defaultTemplateIdRef: s,
      settingsHydrated: c,
      templatesHydrated: u,
      templateImportInputRef: f,
      handleSaveTemplate: async (e, n, r) => {
        let a = {
          id: crypto.randomUUID(),
          name: e,
          css: n,
          fonts: r,
          chapterHtml: Dt,
          images: [],
          createdAt: Date.now(),
        };
        (await G.saveTemplate(a),
          i((e) => [...e, a]),
          t(`Template Saved`, `Template "${e}" has been saved successfully.`, `success`),
          driveSync.snapshot().connected && void syncDriveNow());
      },
      handleDeleteTemplate: async (e, t) => {
        n(
          `Delete Template`,
          `Are you sure you want to delete the template "${t}"?`,
          async () => {
            (await G.deleteTemplate(e),
              i((t) => t.filter((t) => t.id !== e)),
              s.current === e && (await G.setSetting(`defaultTemplateId`, null), o(null)),
              driveSync.snapshot().connected && void syncDriveNow());
          },
          `error`,
        );
      },
      handleSetDefaultTemplate: async (t) => {
        (await G.setSetting(`defaultTemplateId`, t), o(t), e(`Default template for new books updated`));
      },
      handleUpsertTemplate: async (n) => {
        try {
          (await G.saveTemplate(n),
            i((e) => (e.some((e) => e.id === n.id) ? e.map((e) => (e.id === n.id ? n : e)) : [...e, n])),
            e(`Template "${n.name}" saved`),
            driveSync.snapshot().connected && void syncDriveNow());
        } catch (e) {
          t(`Save Failed`, e?.message || `Failed to save template.`, `error`);
        }
      },
      handleExportTemplate: async (n) => {
        try {
          let t = await yo(n);
          if (t === null) return;
          e(`Exported template to ${t}`);
        } catch (e) {
          t(`Export Failed`, e?.message || `Failed to export template.`, `error`);
        }
      },
      handleImportTemplateClick: () => {
        f.current?.click();
      },
      handleTemplateFilePicked: async (n) => {
        let r = n.target.files?.[0];
        if (r)
          try {
            let { template: t, updated: n } = await bo(r),
              a = await G.getTemplates();
            (i(a),
              e(`${n ? `Updated` : `Imported`} template "${t.name}"`),
              driveSync.snapshot().connected && void syncDriveNow());
          } catch (e) {
            t(`Import Failed`, e?.message || `Failed to import template file.`, `error`);
          } finally {
            f.current && (f.current.value = ``);
          }
      },
    }
  );
}
function sp(e) {
  let t = (0, React.useRef)(e);
  (0, React.useEffect)(() => {
    t.current = e;
  });
  let n = (0, React.useCallback)((e) => {
    let n = t.current;
    if (n.disabled) return;
    let r = si.find((t) => t.shortcut && fi(e, t.shortcut));
    r && n.runCommand(r.id) && e.preventDefault();
  }, []);
  return (
    (0, React.useEffect)(
      () => (window.addEventListener(`keydown`, n), () => window.removeEventListener(`keydown`, n)),
      [n],
    ),
    {
      handleGlobalKeyDown: n,
    }
  );
}
var cp = (e, t) => (t === `characters` ? e.characters : e.words),
  lp = (e, t) => (t && t > 0 ? Math.max(0, Math.min(1, e / t)) : 0);
function up(e, t, n) {
  let [r, i] = (0, React.useState)(() => ({
    projectId: e,
    startedAt: Date.now(),
    stats: n,
  })),
    [a, o] = (0, React.useState)(() => Date.now());
  ((0, React.useEffect)(() => {
    let t = Date.now();
    (i({
      projectId: e,
      startedAt: t,
      stats: n,
    }),
      o(t));
  }, [e]),
    (0, React.useEffect)(() => {
      let e = window.setInterval(() => o(Date.now()), 1e3);
      return () => window.clearInterval(e);
    }, []));
  let s = (0, React.useCallback)(() => {
    let t = Date.now();
    (i({
      projectId: e,
      startedAt: t,
      stats: n,
    }),
      o(t));
  }, [n, e]);
  return (0, React.useMemo)(() => {
    let e = cp(n, t.metric),
      i = e - cp(r.stats, t.metric);
    return {
      startedAt: r.startedAt,
      elapsedMs: Math.max(0, a - r.startedAt),
      netProgress: i,
      target: t.sessionTarget,
      completion: lp(i, t.sessionTarget),
      manuscriptProgress: e,
      manuscriptTarget: t.manuscriptTarget,
      manuscriptCompletion: lp(e, t.manuscriptTarget),
      readingMinutes: n.words > 0 ? Math.ceil(n.words / 250) : 0,
      reset: s,
    };
  }, [r, n, t, a, s]);
}
var dp = (e) => e.split(/[\\/]/).pop() || e;
async function fp() {
  if (!jr()) return null;
  try {
    let e = await q(`take_pending_open_file`);
    if (!e) return null;
    let t = await q(`read_import_file`, {
      path: e,
    });
    return new File([t], dp(e));
  } catch (e) {
    return (console.error(`Open With: failed to read file`, e), null);
  }
}
function pp(e) {
  if (!jr()) return () => { };
  let t = _n(`open-with-pending`, async () => {
    let t = await fp();
    t && e(t);
  });
  return () => {
    t.then((e) => e());
  };
}
var mp = (e) => Array.from(e.dataTransfer?.types ?? []).includes(`Files`);
function hp({ enabled: e, importFile: t, hydrated: n, setAppMode: r, setToastMessage: i }) {
  let [a, o] = (0, React.useState)(!1),
    s = (0, React.useRef)(0),
    c = (0, React.useRef)({
      enabled: e,
      importFile: t,
    });
  c.current = {
    enabled: e,
    importFile: t,
  };
  let l = (0, React.useRef)(i);
  l.current = i;
  let u = (0, React.useRef)(r);
  return (
    (u.current = r),
    (0, React.useEffect)(() => {
      let e = (e) => {
        mp(e) && ((s.current += 1), c.current.enabled && o(!0));
      },
        t = (e) => {
          mp(e) && (e.preventDefault(), e.dataTransfer && (e.dataTransfer.dropEffect = `copy`));
        },
        n = (e) => {
          mp(e) && ((s.current = Math.max(0, s.current - 1)), s.current === 0 && o(!1));
        },
        r = (e) => {
          if (!mp(e)) return;
          (e.preventDefault(), (s.current = 0), o(!1));
          let { enabled: t, importFile: n } = c.current;
          if (!t) return;
          let r = Array.from(e.dataTransfer?.files ?? []),
            i = r.filter((e) => ep.some((t) => e.name.toLowerCase().endsWith(t)));
          i.length === 0
            ? l.current(`Nothing to import — drop an EPUB, ZIP, TXT, MD, HTML, or DOCX file`)
            : n(i[0]).then(() => {
              r.length > 1 && l.current(`Imported "${i[0].name}" — the other dropped files were skipped`);
            });
        };
      return (
        window.addEventListener(`dragenter`, e),
        window.addEventListener(`dragover`, t),
        window.addEventListener(`dragleave`, n),
        window.addEventListener(`drop`, r),
        () => {
          (window.removeEventListener(`dragenter`, e),
            window.removeEventListener(`dragover`, t),
            window.removeEventListener(`dragleave`, n),
            window.removeEventListener(`drop`, r));
        }
      );
    }, []),
    (0, React.useEffect)(() => {
      if (!n) return;
      let e = (e) => {
        (u.current(`book`), c.current.importFile(e));
      };
      return (
        fp().then((t) => {
          t && e(t);
        }),
        pp(e)
      );
    }, [n]),
    {
      isFileDragActive: a,
    }
  );
}
function gp() {
  let e = createBookState(),
    t = [
      {
        id: crypto.randomUUID(),
        title: `Welcome to eBook Craft`,
        order: 1,
        matter: `frontmatter`,
        semantic: `titlepage`,
        linear: !0,
        notes: `This private note demonstrates chapter planning without entering the EPUB.`,
        content: `<section epub:type="titlepage">
  <h1 id="welcome">The Lantern Library</h1>
  <p>A short, accessible eBook Craft sample.</p>
</section>`,
      },
      {
        id: crypto.randomUUID(),
        title: `The Reading Room`,
        order: 2,
        matter: `bodymatter`,
        semantic: `chapter`,
        linear: !0,
        notes: `Try Focus Writing, chapter goals, and Reader Preview on this chapter.`,
        goalTarget: 250,
        content: `<section epub:type="chapter">
  <h1 id="reading-room">The Reading Room</h1>
  <p>At dusk, Mina opened the library door and found every lantern already glowing.</p>
  <h2 id="next-steps">What to try next</h2>
  <ul>
    <li>Edit this paragraph in Source or Visual mode.</li>
    <li>Open the Outline and nest this heading.</li>
    <li>Use Book Health before exporting EPUB 3.</li>
  </ul>
  <p><a href="chapter_x00001.xhtml#welcome">Return to the title page</a></p>
</section>`,
      },
    ],
    n = nn(t);
  return (
    (n.landmarks = [
      {
        id: crypto.randomUUID(),
        type: `titlepage`,
        label: `Title Page`,
        target: {
          chapterId: t[0].id,
        },
      },
      {
        id: crypto.randomUUID(),
        type: `bodymatter`,
        label: `Start of Content`,
        target: {
          chapterId: t[1].id,
        },
      },
    ]),
    {
      ...e,
      metadata: {
        ...e.metadata,
        title: `The Lantern Library`,
        subtitle: `An eBook Craft Sample`,
        creators: [
          {
            id: crypto.randomUUID(),
            name: `eBook Craft`,
            role: `aut`,
          },
        ],
        description: `A two-chapter sample book demonstrating clean semantic EPUB markup.`,
        language: `en`,
        publisher: `eBook Craft`,
        subjects: [`Sample books`, `Digital publishing`],
        accessibility: {
          summary: `This publication contains text and structural navigation.`,
          accessModes: [`textual`],
          accessModeSufficient: [[`textual`]],
          features: [`structuralNavigation`, `tableOfContents`],
          hazards: [`none`],
        },
      },
      chapters: t,
      navigation: n,
      activeChapterId: t[0].id,
      viewMode: `edit`,
      health: {
        targetVersion: 3,
        ignoredIssueKeys: [],
      },
      onboarding: {
        dismissed: !0,
        startCenterShown: !0,
        previewVisited: !1,
        successfulExport: !1,
      },
    }
  );
}
var _p = [
  `cover`,
  `titlepage`,
  `copyright-page`,
  `dedication`,
  `foreword`,
  `preface`,
  `part`,
  `chapter`,
  `appendix`,
  `notes`,
  `bibliography`,
  `index`,
  `glossary`,
  `acknowledgments`,
  `colophon`,
],
  vp = [`frontmatter`, `bodymatter`, `backmatter`],
  yp = (e, t, n) =>
    e.map((e) =>
      e.id === t
        ? n(e)
        : {
          ...e,
          children: yp(e.children, t, n),
        },
    ),
  bp = (e, t) => {
    let n = null,
      r = [];
    for (let i of e) {
      if (i.id === t) {
        n = i;
        continue;
      }
      let e = bp(i.children, t);
      (!n && e.removed && (n = e.removed),
        r.push({
          ...i,
          children: e.nodes,
        }));
    }
    return {
      nodes: r,
      removed: n,
    };
  },
  xp = (e, t) =>
    e.flatMap((e) =>
      e.id === t
        ? e.children
        : [
          {
            ...e,
            children: xp(e.children, t),
          },
        ],
    ),
  Sp = (e, t, n, r) => {
    let i = [];
    for (let a of e)
      (a.id === t && r === `before` && i.push(n),
        a.id === t && r === `inside`
          ? i.push({
            ...a,
            children: [...a.children, n],
          })
          : i.push({
            ...a,
            children: Sp(a.children, t, n, r),
          }),
        a.id === t && r === `after` && i.push(n));
    return i;
  },
  Cp = (e, t, n, r) => {
    if (t === n) return e;
    let i = bp(e.toc, t);
    return i.removed
      ? {
        ...e,
        toc: Sp(i.nodes, n, i.removed, r),
      }
      : e;
  },
  wp = (e, t, n = null) => {
    for (let r of e) {
      if (r.id === t) return n;
      let e = wp(r.children, t, r);
      if (e) return e;
    }
    return null;
  },
  Tp = (e, t) => {
    if (e.some((e) => e.id === t)) return e;
    for (let n of e) {
      let e = Tp(n.children, t);
      if (e) return e;
    }
    return null;
  },
  BookNavigation = ({
    chapters: e,
    navigation: t,
    onBuildDefault: n,
    onNavigationChange: r,
    onChapterChange: i,
    onAddHeadingTarget: a,
    onGoToTarget: o,
  }) => {
    let [s, c] = (0, React.useState)(() => new Set(e.map((e) => e.id))),
      [l, u] = (0, React.useState)(null),
      [d, f] = (0, React.useState)(null),
      [p, m] = (0, React.useState)(``),
      h = (0, React.useMemo)(() => new Map(e.map((e) => [e.id, e])), [e]),
      g = (e, n) => {
        let i = Tp(t.toc, e.id);
        if (!i) return;
        let a = i[i.findIndex((t) => t.id === e.id) + n];
        a && r(Cp(t, e.id, a.id, n < 0 ? `before` : `after`), `Move outline item`);
      },
      _ = (e) => {
        let n = Tp(t.toc, e.id);
        if (!n) return;
        let i = n[n.findIndex((t) => t.id === e.id) - 1];
        i && r(Cp(t, e.id, i.id, `inside`), `Indent outline item`);
      },
      v = (e) => {
        let n = wp(t.toc, e.id);
        n && r(Cp(t, e.id, n.id, `after`), `Outdent outline item`);
      },
      y = (e, n) => {
        (f(null),
          p !== n &&
          r(
            {
              ...t,
              toc: yp(t.toc, e.id, (e) => ({
                ...e,
                labelMode: `custom`,
                label: p,
              })),
            },
            `Edit outline label`,
          ));
      },
      b = (e, n) => {
        let i = h.get(e.target.chapterId),
          a = rn(e, i);
        return (
          <div key={e.id}>
            <div
              draggable={!0}
              onDragStart={() => u(e.id)}
              onDragEnd={() => u(null)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(n) => {
                if ((n.preventDefault(), !l)) return;
                let i = n.currentTarget.getBoundingClientRect(),
                  a = (n.clientY - i.top) / Math.max(1, i.height),
                  o = a < 0.3 ? `before` : a > 0.7 ? `after` : `inside`;
                (r(Cp(t, l, e.id, o), `Reorder outline`), u(null));
              }}
              className="group flex items-center gap-1 border-b border-slate-800/70 py-1.5 pr-2 text-xs"
              style={{
                paddingLeft: `${8 + n * 14}px`,
              }}
            >
              <GripVerticalIcon size={13} className="shrink-0 text-slate-600" />
              <SelectionCheckbox
                ariaLabel={`Include ${a} in table of contents`}
                checked={e.included}
                onChange={(n) =>
                  r(
                    {
                      ...t,
                      toc: yp(t.toc, e.id, (e) => ({
                        ...e,
                        included: n.target.checked,
                      })),
                    },
                    `Toggle outline item`,
                  )
                }
              />
              {d === e.id ? (
                <>
                  <input
                    autoFocus={!0}
                    aria-label="Custom table of contents label"
                    className="min-w-0 flex-1 rounded-sm bg-slate-950 px-1 text-slate-200"
                    value={p}
                    onChange={(e) => m(e.target.value)}
                    onBlur={() => y(e, a)}
                    onKeyDown={(e) => {
                      (e.key === `Enter` && e.currentTarget.blur(), e.key === `Escape` && f(null));
                    }}
                  />
                  {e.labelMode === `custom` && (
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        (f(null),
                          r(
                            {
                              ...t,
                              toc: yp(t.toc, e.id, (e) => ({
                                ...e,
                                labelMode: `derived`,
                              })),
                            },
                            `Reset outline label`,
                          ));
                      }}
                      className="text-blue-400"
                    >
                      Reset
                    </button>
                  )}
                </>
              ) : (
                <button
                  onClick={() => {
                    (m(a), f(e.id));
                  }}
                  className="min-w-0 flex-1 truncate text-left text-slate-200"
                  title={`${a} — click to edit`}
                >
                  {a}
                </button>
              )}
              <button title="Move up" onClick={() => g(e, -1)} className="opacity-0 group-hover:opacity-100">
                ↑
              </button>
              <button title="Move down" onClick={() => g(e, 1)} className="opacity-0 group-hover:opacity-100">
                ↓
              </button>
              <button title="Indent" onClick={() => _(e)} className="opacity-0 group-hover:opacity-100">
                <CornerDownLeftIcon size={13} />
              </button>
              <button title="Outdent" onClick={() => v(e)} className="opacity-0 group-hover:opacity-100">
                <CornerUpLeftIcon size={13} />
              </button>
              <button
                onClick={() =>
                  o(e.target.chapterId, e.target.fragment && i ? on(i, e.target.fragment) : void 0)
                }
                className="text-blue-400"
              >
                Open
              </button>
              <button
                type="button"
                title={`Remove ${a} from table of contents`}
                aria-label={`Remove ${a} from table of contents`}
                onClick={() =>
                  r(
                    {
                      ...t,
                      toc: xp(t.toc, e.id),
                    },
                    `Remove outline item`,
                  )
                }
                className="shrink-0 text-slate-500 hover:text-red-400 focus-visible:text-red-400"
              >
                <TrashIcon size={13} />
              </button>
            </div>
            {e.children.map((e) => b(e, n + 1))}
          </div>
        );
      };
    return (
      <div className="h-full overflow-y-auto bg-slate-900 text-slate-300">
        <div className="border-b border-slate-800 p-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-white">Publication Outline</h2>
            <button onClick={n} className="rounded-sm bg-slate-800 px-2 py-1 text-[10px] text-blue-300">
              Build default TOC
            </button>
          </div>
          <p className="mt-1 text-[11px] text-slate-500">Drag before, inside, or after another item.</p>
        </div>
        <div>{t.toc.map((e) => b(e, 0))}</div>
        <div className="border-t border-slate-800">
          {e.map((e) => {
            let t = s.has(e.id),
              n = cn(e);
            return (
              <section className="border-b border-slate-800" key={e.id}>
                <div className="flex items-center gap-2 p-2">
                  <button
                    onClick={() =>
                      c((t) => {
                        let n = new Set(t);
                        return (n.has(e.id) ? n.delete(e.id) : n.add(e.id), n);
                      })
                    }
                  >
                    {t ? <ChevronDownIcon size={14} /> : <ChevronRightIcon size={14} />}
                  </button>
                  <button
                    onClick={() => o(e.id)}
                    className="min-w-0 flex-1 truncate text-left text-sm font-medium text-white"
                  >
                    {e.title}
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-1 px-2 pb-2">
                  <select
                    aria-label={`${e.title} matter`}
                    value={e.matter ?? `bodymatter`}
                    onChange={(t) =>
                      i(
                        e.id,
                        {
                          matter: t.target.value,
                        },
                        `Change chapter matter`,
                      )
                    }
                    className="rounded-sm bg-slate-950 p-1 text-[10px]"
                  >
                    {vp.map((e) => (
                      <option key={e}>{e}</option>
                    ))}
                  </select>
                  <select
                    aria-label={`${e.title} semantic`}
                    value={e.semantic ?? `chapter`}
                    onChange={(t) =>
                      i(
                        e.id,
                        {
                          semantic: t.target.value,
                        },
                        `Change chapter semantic`,
                      )
                    }
                    className="rounded-sm bg-slate-950 p-1 text-[10px]"
                  >
                    {_p.map((e) => (
                      <option key={e}>{e}</option>
                    ))}
                  </select>
                  <label className="flex items-center gap-1 text-[10px]">
                    <input
                      type="checkbox"
                      checked={e.linear !== !1}
                      onChange={(t) =>
                        i(
                          e.id,
                          {
                            linear: t.target.checked,
                          },
                          `Change spine linearity`,
                        )
                      }
                    />
                    {` Linear`}
                  </label>
                </div>
                {t && (
                  <div className="pb-2">
                    {n.map((t) => (
                      <div
                        className="flex items-center gap-2 py-1 pr-2 text-xs text-slate-400"
                        style={{
                          paddingLeft: `${24 + t.level * 8}px`,
                        }}
                        key={t.offset}
                      >
                        <button
                          onClick={() => o(e.id, t.offset)}
                          className="min-w-0 flex-1 truncate text-left"
                        >
                          {t.label}
                        </button>
                        <button
                          onClick={() => a(e.id, t.offset)}
                          title="Add heading to TOC"
                          className="text-blue-400"
                        >
                          <PlusIcon size={13} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      </div>
    );
  },
  Dp = (e, t, n) => {
    let r = /\bstyle\s*=\s*(["'])(.*?)\1/i.exec(e);
    if (r) {
      if (RegExp(`(?:^|;)\\s*${t}\\s*:`, `i`).test(r[2])) return e;
      let i = r[2].trim() && !r[2].trim().endsWith(`;`) ? `; ` : ``;
      return e.replace(r[0], `style=${r[1]}${r[2]}${i}${t}: ${n}${r[1]}`);
    }
    return e.replace(/\s*>$/, ` style="${t}: ${n}">`);
  },
  Op = (e) => {
    if (/^<\/center/i.test(e)) return `</div>`;
    if (/^<center\b/i.test(e)) return Dp(e.replace(/^<center\b/i, `<div`), `text-align`, `center`);
    if (/^<\/font/i.test(e)) return `</span>`;
    let t = e.replace(/^<font\b/i, `<span`),
      n = [
        [/\s+align\s*=\s*(["'])(.*?)\1/i, `text-align`, (e) => e],
        [/\s+bgcolor\s*=\s*(["'])(.*?)\1/i, `background-color`, (e) => e],
        [/\s+valign\s*=\s*(["'])(.*?)\1/i, `vertical-align`, (e) => e],
        [
          /\s+size\s*=\s*(["'])([1-7])\1/i,
          `font-size`,
          (e) =>
            ({
              1: `0.75em`,
              2: `0.875em`,
              3: `1em`,
              4: `1.125em`,
              5: `1.5em`,
              6: `2em`,
              7: `3em`,
            })[e] ?? `1em`,
        ],
        [/\s+color\s*=\s*(["'])(.*?)\1/i, `color`, (e) => e],
        [/\s+face\s*=\s*(["'])(.*?)\1/i, `font-family`, (e) => e],
      ];
    for (let [e, r, i] of n) {
      let n = e.exec(t);
      n && ((t = t.replace(n[0], ``)), (t = Dp(t, r, i(n[2]))));
    }
    return t;
  },
  kp = (e) => {
    let t = new Map();
    return e.replace(/(\bid\s*=\s*)(["'])(.*?)\2/gi, (e, n, r, i) => {
      let a = (t.get(i) ?? 0) + 1;
      return (t.set(i, a), a === 1 ? e : `${n}${r}${i}-${a}${r}`);
    });
  },
  Ap = (e) =>
    e.replace(/<\/?(?:center|font)\b[^>]*>|<[^>]+\b(?:align|bgcolor|valign)\s*=\s*(["']).*?\1[^>]*>/gi, Op),
  jp = (e, t) => {
    if (t === `generate-identifier`) {
      let t = zt();
      return {
        ...e,
        metadata: {
          ...e.metadata,
          identifiers: [t, ...e.metadata.identifiers],
          primaryIdentifierId: t.id,
        },
      };
    }
    if (t === `make-duplicate-ids-unique`)
      return {
        ...e,
        chapters: e.chapters.map((e) => ({
          ...e,
          content: kp(e.content),
        })),
      };
    if (t === `modernize-markup`)
      return {
        ...e,
        chapters: e.chapters.map((e) => ({
          ...e,
          content: Ap(e.content),
        })),
      };
    if (t === `remove-orphan-assets`) {
      let t = Jc(e),
        n = new Set(t.orphanImageIds),
        r = new Set(t.orphanFontIds);
      return {
        ...e,
        images: e.images.filter((e) => !n.has(e.id)),
        fonts: e.fonts.filter((e) => !r.has(e.id)),
      };
    }
    return e;
  },
  Mp = (e, t) => {
    let n = e.metadata.accessibility,
      r = t.filter((e) => e.category === `accessibility`);
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${K(e.metadata.title)} accessibility report</title><style>body{font:16px system-ui;max-width:60rem;margin:2rem auto;padding:0 1rem}table{border-collapse:collapse}th,td{border:1px solid #ccc;padding:.5rem;text-align:left}</style></head><body><h1>${K(e.metadata.title)} accessibility report</h1><p><strong>This report is advisory and is not accessibility certification.</strong></p><h2>Declared metadata</h2><dl><dt>Summary</dt><dd>${K(n.summary || `Not declared`)}</dd><dt>Access modes</dt><dd>${K(n.accessModes.join(`, `) || `Not declared`)}</dd><dt>Sufficient combinations</dt><dd>${K(n.accessModeSufficient.map((e) => e.join(`,`)).join(`; `) || `Not declared`)}</dd><dt>Features</dt><dd>${K(n.features.join(`, `) || `Not declared`)}</dd><dt>Hazards</dt><dd>${K(n.hazards.join(`, `) || `Not declared`)}</dd></dl><h2>Unresolved findings</h2>${r.length === 0 ? `<p>No unresolved accessibility findings.</p>` : `<table><thead><tr><th>Severity</th><th>Finding</th></tr></thead><tbody>${r.map((e) => `<tr><td>${e.level}</td><td>${K(e.message)}</td></tr>`).join(``)}</tbody></table>`}</body></html>`;
  },
  Np = (e) => Uint8Array.from(atob(e), (e) => e.charCodeAt(0)),
  Pp = async (e) => {
    let t =
      typeof e.arrayBuffer == `function`
        ? new Uint8Array(await e.arrayBuffer())
        : new Uint8Array(
          await new Promise((t, n) => {
            let r = new FileReader();
            ((r.onload = () => t(r.result)), (r.onerror = () => n(r.error)), r.readAsArrayBuffer(e));
          }),
        ),
      n = ``;
    for (let e of t) n += String.fromCharCode(e);
    return btoa(n);
  },
  Fp = (e) =>
    new Promise((t) => {
      let n = new Image();
      ((n.onload = () => t(n)), (n.onerror = () => t(null)), (n.src = `data:${e.type};base64,${e.data}`));
    }),
  Ip = (e, t, n) => new Promise((r) => e.toBlob(r, t, n)),
  Lp = (e) => Np(e.data).byteLength;
async function Rp(e, t, n) {
  let r = [],
    i = [],
    a = 0;
  for (let o = 0; o < e.length; o += 1) {
    let s = e[o],
      c = Np(s.data);
    if (s.type === `image/svg+xml`) {
      (r.push(s),
        i.push({
          id: s.id,
          status: `skipped`,
          reason: `SVG is resolution-independent`,
        }),
        n?.(o + 1, e.length));
      continue;
    }
    if (s.type === `image/gif` && c.filter((e) => e === 44).length > 1) {
      (r.push(s),
        i.push({
          id: s.id,
          status: `skipped`,
          reason: `Animated GIF`,
        }),
        n?.(o + 1, e.length));
      continue;
    }
    let l = await Fp(s);
    if (!l || !l.naturalWidth || !l.naturalHeight) {
      (r.push(s),
        i.push({
          id: s.id,
          status: `failed`,
          reason: `Image decode failed`,
        }),
        n?.(o + 1, e.length));
      continue;
    }
    let u = Math.min(1, t.maxDimension / Math.max(l.naturalWidth, l.naturalHeight));
    if (u === 1 && s.type === `image/png`) {
      (r.push(s),
        i.push({
          id: s.id,
          status: `skipped`,
          reason: `Already within PNG limit`,
        }),
        n?.(o + 1, e.length));
      continue;
    }
    let d = document.createElement(`canvas`);
    ((d.width = Math.max(1, Math.round(l.naturalWidth * u))),
      (d.height = Math.max(1, Math.round(l.naturalHeight * u))));
    let f = d.getContext(`2d`);
    if (!f) {
      (r.push(s),
        i.push({
          id: s.id,
          status: `failed`,
          reason: `Canvas unavailable`,
        }),
        n?.(o + 1, e.length));
      continue;
    }
    f.drawImage(l, 0, 0, d.width, d.height);
    let p = await Ip(d, s.type, s.type === `image/png` ? 1 : Math.min(0.95, Math.max(0.6, t.quality)));
    (p
      ? p.size >= c.byteLength
        ? (r.push(s),
          i.push({
            id: s.id,
            status: `skipped`,
            reason: `Optimized output was not smaller`,
          }))
        : (r.push({
          ...s,
          data: await Pp(p),
        }),
          (a += 1),
          i.push({
            id: s.id,
            status: `optimized`,
            reason: `Smaller output accepted`,
          }))
      : (r.push(s),
        i.push({
          id: s.id,
          status: `failed`,
          reason: `Image encode failed`,
        })),
      n?.(o + 1, e.length));
  }
  return {
    images: r,
    beforeBytes: e.reduce((e, t) => e + Lp(t), 0),
    afterBytes: r.reduce((e, t) => e + Lp(t), 0),
    accepted: a,
    details: i,
  };
}
var zp = ({
  hydrated: e,
  projectId: t,
  onboardingDismissed: n,
  startCenterShown: r,
  welcomeReady: i,
  welcomeOpen: a,
  shownProjectId: o,
}) => !(!e || !t || n || r || !i || a || o === t),
  Bp = 44,
  Vp = 250,
  Hp = 8,
  Up = 80,
  Wp = (e) => (e.length > Up ? e.slice(0, Up) + `…` : e),
  BookSearch = (0, React.memo)(({ chapters: e, onJumpToMatch: t, onReplaceMatch: n, onReplaceAll: r }) => {
    let [a, o] = (0, React.useState)(``),
      [s, c] = (0, React.useState)(``),
      [l, u] = (0, React.useState)(!1),
      [d, f] = (0, React.useState)(!1),
      [p, m] = (0, React.useState)(null),
      [h, g] = (0, React.useState)(null),
      [_, v] = (0, React.useState)(null),
      [y, b] = (0, React.useState)({
        top: 0,
        height: 600,
      }),
      x = (0, React.useRef)(null),
      S = (0, React.useRef)(null);
    (0, React.useEffect)(() => {
      let t = window.setTimeout(() => {
        if (!a)
          (m(null),
            g(null),
            v(null),
            (S.current = null),
            x.current &&
            b({
              top: x.current.scrollTop,
              height: x.current.clientHeight,
            }));
        else
          try {
            let t = Ul(e, a, {
              isRegex: l,
              caseSensitive: d,
            });
            (m({
              ...t,
              query: a,
              opts: {
                isRegex: l,
                caseSensitive: d,
              },
            }),
              g(null),
              x.current &&
              b({
                top: x.current.scrollTop,
                height: x.current.clientHeight,
              }));
            let n = S.current;
            if (((S.current = null), n)) {
              let r = new Map(e.map((e, t) => [e.id, t])),
                i = r.get(n.chapterId) ?? -1,
                a = t.matches.findIndex(
                  (e) =>
                    (r.get(e.chapterId) ?? -1) > i ||
                    (e.chapterId === n.chapterId && e.start >= n.fromOffset),
                );
              v(a === -1 ? null : a);
            } else v(null);
          } catch (e) {
            (m(null), g(e instanceof Error ? e.message : `Invalid pattern`), v(null), (S.current = null));
          }
      }, 300);
      return () => window.clearTimeout(t);
    }, [a, l, d, e]);
    let C = (0, React.useMemo)(() => {
      if (!p) return [];
      let e = new Map();
      for (let t of p.matches) e.set(t.chapterId, (e.get(t.chapterId) ?? 0) + 1);
      let t = [],
        n = null;
      return (
        p.matches.forEach((r, i) => {
          (r.chapterId !== n &&
            ((n = r.chapterId),
              t.push({
                kind: `header`,
                chapterId: r.chapterId,
                title: r.chapterTitle,
                count: e.get(r.chapterId) ?? 0,
              })),
            t.push({
              kind: `match`,
              match: r,
              index: i,
            }));
        }),
        t
      );
    }, [p]),
      w = (0, React.useMemo)(() => (p ? new Set(p.matches.map((e) => e.chapterId)).size : 0), [p]),
      {
        shouldVirtualize: T,
        first: E,
        last: O,
      } = rr({
        rowCount: C.length,
        rowHeight: Bp,
        scrollTop: y.top,
        viewportHeight: y.height,
        overscan: Hp,
        threshold: Vp,
      }),
      k = C.slice(E, O),
      A = (e) => {
        (v(e.index), t(e.match));
      },
      j = () => {
        try {
          let t = Ul(e, a, {
            isRegex: l,
            caseSensitive: d,
          });
          m({
            ...t,
            query: a,
            opts: {
              isRegex: l,
              caseSensitive: d,
            },
          });
        } catch { }
        v(null);
      },
      M = () => {
        if (_ === null || !p) return;
        let e = p.matches[_],
          t = n(e, s, p.query, p.opts);
        t === !1
          ? j()
          : (S.current = {
            chapterId: e.chapterId,
            fromOffset: e.start + t,
          });
      },
      N = (e) =>
        `p-1 rounded-sm transition-colors ${e ? `bg-slate-700 text-blue-400` : `text-slate-500 hover:text-slate-200`}`,
      P = (e, t) => {
        let n = T
          ? {
            height: Bp,
            transform: `translateY(${(E + t) * Bp}px)`,
          }
          : void 0,
          r = T ? `absolute inset-x-0 top-0` : ``;
        if (e.kind === `header`)
          return (
            <div
              style={n}
              className={`${r} flex items-end gap-2 px-3 pb-1 pt-3 text-xs font-semibold text-slate-400 truncate`}
              key={`h-${e.chapterId}`}
            >
              <span className="truncate">{e.title}</span>
              <span className="text-slate-600 shrink-0">{e.count}</span>
            </div>
          );
        let i = e.match;
        return (
          <button
            style={n}
            onClick={() => A(e)}
            className={`${r} w-full text-left px-3 py-1.5 text-xs leading-snug overflow-hidden transition-colors ${_ === e.index ? `bg-blue-600/30 text-slate-100` : `text-slate-400 hover:bg-slate-800`}`}
            key={`m-${e.index}`}
          >
            <span className="block truncate font-mono">
              {i.before}
              <mark className="bg-yellow-400/30 text-yellow-100 rounded-xs px-px">{Wp(i.matchText)}</mark>
              {i.after}
            </span>
          </button>
        );
      };
    return (
      <div className="flex flex-col h-full min-h-0">
        <div className="p-3 space-y-2 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-1 bg-slate-800 border border-slate-700 rounded-sm px-2 py-1.5 focus-within:border-blue-500">
            <input
              autoFocus={!0}
              value={a}
              onChange={(e) => o(e.target.value)}
              placeholder="Search all chapters…"
              className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-hidden min-w-0"
            />
            <button
              onClick={() => f(!d)}
              title="Match case"
              aria-label="Match case"
              aria-pressed={d}
              className={N(d)}
            >
              <CaseSensitiveIcon size={14} />
            </button>
            <button
              onClick={() => u(!l)}
              title="Regular expression"
              aria-label="Regular expression"
              aria-pressed={l}
              className={N(l)}
            >
              <RegexIcon size={14} />
            </button>
          </div>
          <input
            value={s}
            onChange={(e) => c(e.target.value)}
            placeholder="Replace with…"
            className="w-full bg-slate-800 border border-slate-700 rounded-sm px-2 py-1.5 text-sm text-slate-200 placeholder-slate-500 focus:outline-hidden focus:border-blue-500"
          />
          <div className="flex gap-2">
            <button
              onClick={M}
              disabled={_ === null}
              className="flex-1 py-1.5 text-xs rounded-sm bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Replace
            </button>
            <button
              onClick={() => p && r(p.query, p.opts, s)}
              disabled={!p || p.matches.length === 0}
              className="flex-1 py-1.5 text-xs rounded-sm bg-slate-800 border border-slate-700 text-slate-300 hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              Replace All
            </button>
          </div>
          {h && <p className="text-xs text-red-400 wrap-break-word">{h}</p>}
        </div>
        <div
          ref={x}
          onScroll={(e) =>
            b({
              top: e.currentTarget.scrollTop,
              height: e.currentTarget.clientHeight,
            })
          }
          className="flex-1 overflow-y-auto min-h-0"
        >
          {a && p && p.matches.length === 0 && !h && (
            <div className="flex flex-col items-center gap-2 text-slate-500 text-xs pt-8">
              <SearchXIcon size={18} />
              No matches
            </div>
          )}
          <div
            className={T ? `relative` : ``}
            style={
              T
                ? {
                  height: C.length * Bp,
                }
                : void 0
            }
          >
            {k.map((e, t) => P(e, t))}
          </div>
        </div>
        {p && p.matches.length > 0 && (
          <div className="px-3 py-1.5 border-t border-slate-800 text-[11px] text-slate-500 shrink-0">
            {p.matches.length}
            {` `}
            {p.matches.length === 1 ? `match` : `matches`}
            {` in `}
            {w}
            {` `}
            {w === 1 ? `chapter` : `chapters`}
            {p.capped && (
              <span className="text-amber-500">
                {` — showing first `}
                {1e3}
              </span>
            )}
          </div>
        )}
      </div>
    );
  });
BookSearch.displayName = `SearchPanel`;
var Kp = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`),
  qp = (e, t) => new RegExp(t.regex ? e : Kp(e), t.caseSensitive ? `g` : `gi`),
  Jp = (e, t, n) => {
    if (!t) return [];
    let r = qp(t, n),
      i = [];
    for (let t of e) {
      r.lastIndex = 0;
      let e;
      for (; (e = r.exec(t.text)) !== null;)
        e[0].length === 0
          ? r.lastIndex++
          : i.push({
            paragraphId: t.id,
            start: e.index,
            end: e.index + e[0].length,
          });
    }
    return i;
  },
  Yp = (e, t, n, r) => {
    if (!t)
      return {
        text: e,
        count: 0,
      };
    let i = qp(t, r),
      a = ``,
      o = 0,
      s = 0,
      c;
    for (; (c = i.exec(e)) !== null;)
      c[0].length === 0
        ? i.lastIndex++
        : ((a += e.slice(o, c.index) + (r.regex ? Da(n, c) : n)), (o = c.index + c[0].length), s++);
    return s === 0
      ? {
        text: e,
        count: 0,
      }
      : {
        text: a + e.slice(o),
        count: s,
      };
  },
  Xp = (e, t, n, r) => {
    let i = 0,
      a = new Set();
    return {
      paragraphs: e.map((e) => {
        let o = Yp(e.text, t, n, r);
        if (o.count === 0) return e;
        ((i += o.count), a.add(e.sourcePage));
        for (let t of e.sourceLineIds) a.add(Cr(t));
        return {
          ...e,
          text: o.text,
        };
      }),
      count: i,
      touchedPages: [...a],
    };
  },
  Zp = (e, t, n, r, i) => {
    let a = qp(n, i);
    a.lastIndex = t.start;
    let o = a.exec(e);
    return !o || o.index !== t.start || o.index + o[0].length !== t.end
      ? null
      : e.slice(0, t.start) + (i.regex ? Da(r, o) : r) + e.slice(t.end);
  },
  Qp = (e) =>
    `rounded-sm px-1.5 py-1 text-[11px] font-mono ${e ? `bg-indigo-600 text-white` : `bg-slate-800 text-slate-400 hover:bg-slate-700`}`,
  $p = ({ paragraphs: e, onJumpTo: t, onEditText: n, onReplaceAll: r, onClose: i }) => {
    let [a, o] = (0, React.useState)(``),
      [s, c] = (0, React.useState)(``),
      [l, u] = (0, React.useState)(!1),
      [d, f] = (0, React.useState)(!1),
      [p, m] = (0, React.useState)(-1),
      [h, g] = (0, React.useState)([]),
      _ = (0, React.useRef)(null);
    ((0, React.useEffect)(() => {
      _.current?.focus();
    }, []),
      (0, React.useEffect)(() => {
        sa().then(g);
      }, []));
    let v = (0, React.useMemo)(
      () => ({
        regex: d,
        caseSensitive: l,
      }),
      [d, l],
    ),
      { matches: y, error: b } = (0, React.useMemo)(() => {
        try {
          return {
            matches: Jp(e, a, v),
            error: !1,
          };
        } catch {
          return {
            matches: [],
            error: !0,
          };
        }
      }, [e, a, v]),
      x = y.length ? Math.max(0, Math.min(p, y.length - 1)) : -1,
      S = (n) => {
        let r = y[n];
        if (!r) return;
        let i = e.find((e) => e.id === r.paragraphId);
        i && t(r, Cr(i.sourceLineIds[0] ?? `p${i.sourcePage}-l0`));
      },
      C = () => {
        if (!y.length) return;
        let e = p < 0 ? 0 : (x + 1) % y.length;
        (m(e), S(e));
      },
      w = () => {
        if (!y.length) return;
        let e = p < 0 ? y.length - 1 : (x - 1 + y.length) % y.length;
        (m(e), S(e));
      },
      T = () => {
        if (!y.length) return;
        let t = y[x < 0 ? 0 : x],
          r = e.find((e) => e.id === t.paragraphId);
        if (!r) return;
        let i = Zp(r.text, t, a, s, v);
        i !== null && n(r.id, i);
      },
      E = () => m(-1);
    return (
      <div
        className="flex flex-wrap items-center gap-1.5 border-b border-slate-800 bg-slate-900 px-3 py-2"
        onKeyDown={(e) => {
          e.key === `Escape` && i();
        }}
      >
        <input
          ref={_}
          value={a}
          onChange={(e) => {
            (o(e.target.value), E());
          }}
          onKeyDown={(e) => {
            e.key === `Enter` && (e.preventDefault(), e.shiftKey ? w() : C());
          }}
          placeholder="Find"
          className={`w-44 rounded-sm border bg-slate-950 px-2 py-1 text-xs text-slate-200 outline-hidden ${b ? `border-red-500` : `border-slate-700 focus:border-indigo-500`}`}
        />
        <input
          value={s}
          onChange={(e) => c(e.target.value)}
          placeholder={d ? `Replace ($1 ok)` : `Replace`}
          className="w-40 rounded-sm border border-slate-700 bg-slate-950 px-2 py-1 text-xs text-slate-200 outline-hidden focus:border-indigo-500"
        />
        <button
          onClick={() => {
            (u((e) => !e), E());
          }}
          title="Case sensitive"
          aria-label="Case sensitive"
          aria-pressed={l}
          className={Qp(l)}
        >
          Aa
        </button>
        <button
          onClick={() => {
            (f((e) => !e), E());
          }}
          title="Regular expression"
          aria-label="Regular expression"
          aria-pressed={d}
          className={Qp(d)}
        >
          .*
        </button>
        <span className="min-w-14 text-center text-[11px] tabular-nums text-slate-500">
          {b ? `bad pattern` : `${y.length && p >= 0 ? x + 1 : 0} / ${y.length}`}
        </span>
        <button
          onClick={w}
          disabled={!y.length}
          title="Previous match (Shift+Enter)"
          aria-label="Previous match"
          className="rounded-sm p-1 text-slate-400 hover:bg-slate-800 disabled:opacity-40"
        >
          <ChevronUpIcon size={14} />
        </button>
        <button
          onClick={C}
          disabled={!y.length}
          title="Next match (Enter)"
          aria-label="Next match"
          className="rounded-sm p-1 text-slate-400 hover:bg-slate-800 disabled:opacity-40"
        >
          <ChevronDownIcon size={14} />
        </button>
        <button
          onClick={T}
          disabled={!y.length}
          className="rounded-sm bg-slate-800 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-700 disabled:opacity-40"
        >
          Replace
        </button>
        <button
          onClick={() => r(a, s, v)}
          disabled={!y.length}
          className="rounded-sm bg-slate-800 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-700 disabled:opacity-40"
        >
          All
        </button>
        {h.length > 0 && (
          <select
            value=""
            onChange={(e) => {
              let t = h.find((t) => t.id === e.target.value);
              t && (o(t.find), c(t.replace), f(!0), E());
            }}
            className="max-w-36 rounded-sm border border-slate-700 bg-slate-950 px-1 py-1 text-[11px] text-slate-400"
          >
            <option value="" disabled={!0}>
              Saved patterns…
            </option>
            {h.map((e) => (
              <option value={e.id} key={e.id}>
                {e.name}
              </option>
            ))}
          </select>
        )}
        <button
          onClick={i}
          title="Close (Esc)"
          aria-label="Close find bar"
          className="ml-auto rounded-sm p-1 text-slate-400 hover:bg-slate-800"
        >
          <XIcon size={14} />
        </button>
      </div>
    );
  },
  em = (e) => ({
    paragraphs: e.paragraphs,
    chapterBreaks: e.chapterBreaks,
    images: e.images,
    settings: e.settings,
    editedPages: e.pages.filter((e) => e.edited).map((e) => e.index),
  }),
  tm = (e, t) => {
    let n = new Set(t.editedPages);
    return {
      ...e,
      paragraphs: t.paragraphs,
      chapterBreaks: t.chapterBreaks,
      images: t.images,
      settings: t.settings,
      pages: e.pages.map((e) =>
        e.edited === n.has(e.index)
          ? e
          : {
            ...e,
            edited: n.has(e.index),
          },
      ),
    };
  },
  nm = (e, t = `Opened`) => ({
    entries: [
      {
        id: crypto.randomUUID(),
        label: t,
        at: e.updatedAt,
        snapshot: em(e),
      },
    ],
    index: 0,
  }),
  rm = (e, t) => {
    let n = e.entries.slice(0, e.index + 1),
      r = n[n.length - 1],
      i =
        t.coalesceKey && r?.coalesceKey === t.coalesceKey
          ? [
            ...n.slice(0, -1),
            {
              ...t,
              id: r.id,
            },
          ]
          : [...n, t],
      a = i.slice(Math.max(0, i.length - 20));
    return {
      entries: a,
      index: a.length - 1,
    };
  },
  im = (e) => e.index > 0,
  am = (e) => e.index < e.entries.length - 1,
  om = (e, t) => {
    let n = Math.max(0, Math.min(t, e.entries.length - 1));
    return {
      history: {
        ...e,
        index: n,
      },
      snapshot: e.entries[n].snapshot,
    };
  },
  sm = (e) => om(e, e.index - 1),
  cm = (e) => om(e, e.index + 1),
  lm = (e, t) => om(e, t),
  um = `.ocrproj`,
  dm = `project.json`,
  fm = `source.pdf`,
  pm = /^[A-Za-z0-9-]+$/;
async function mm(e, t) {
  let n = new Dn(new xn(`application/zip`));
  return (await n.add(dm, new En(e)), await n.add(fm, new Sn(t)), n.close());
}
async function hm(e) {
  let t = new Cn(new Tn(e)),
    n,
    r;
  try {
    let e;
    try {
      e = await t.getEntries();
    } catch {
      throw Error(`Not a valid OCR project archive (unreadable ZIP).`);
    }
    let i = e.filter((e) => !e.directory),
      a = i.find((e) => e.filename === dm),
      o = i.find((e) => e.filename === fm);
    if (!a || !o) throw Error(`Not an OCR project archive (missing project.json or source.pdf).`);
    ((n = await a.getData(new yn())), (r = await o.getData(new On())));
  } finally {
    await t.close().catch(() => { });
  }
  let i;
  try {
    i = JSON.parse(n);
  } catch {
    throw Error(`project.json is not valid JSON.`);
  }
  let a = i;
  if (!a || typeof a != `object`) throw Error(`project.json is missing required fields.`);
  if (a.version !== 1) throw Error(`This OCR project was created by a newer version of eBook Craft.`);
  if (typeof a.id != `string` || !pm.test(a.id)) throw Error(`project.json has an invalid project id.`);
  if (
    typeof a.name != `string` ||
    typeof a.pageCount != `number` ||
    !Array.isArray(a.pages) ||
    !Array.isArray(a.paragraphs)
  )
    throw Error(`project.json is missing required fields.`);
  return {
    project: a,
    projectJson: n,
    pdf: r,
  };
}
var gm = 1e3,
  _m = 1e4,
  vm = (e) => {
    let t = e;
    return (
      !!t &&
      typeof t.id == `string` &&
      typeof t.name == `string` &&
      typeof t.updatedAt == `number` &&
      typeof t.pageCount == `number`
    );
  },
  ym = (e) => {
    let t = {
      ...e,
      pages: e.pages.map((e) => ({
        index: e.index,
        status: `pending`,
        lines: [],
        edited: !1,
      })),
      paragraphs: [],
      chapterBreaks: [],
      images: [],
    };
    return {
      ...t,
      history: nm(t, `Reset project`),
    };
  },
  bm = (e) =>
    JSON.stringify({
      id: e.id,
      name: e.name,
      createdAt: e.createdAt,
      updatedAt: e.updatedAt,
      pageCount: e.pageCount,
    }),
  xm = 5e4,
  Sm = (e) => {
    if ((e.history?.entries.reduce((e, t) => e + t.snapshot.paragraphs.length, 0) ?? 0) <= xm)
      return JSON.stringify(e);
    let { history: t, ...n } = e;
    return JSON.stringify(n);
  },
  Cm = null,
  wm = null,
  Tm = null,
  Em = async () => {
    if (!wm) return;
    Tm = null;
    let e = {
      ...wm,
      updatedAt: Date.now(),
    };
    ((wm = null), await Cs.saveProjectFile(e.id, Sm(e), bm(e)));
  },
  Dm = {
    async list() {
      return (await Cs.listProjects()).filter(vm).sort((e, t) => t.updatedAt - e.updatedAt);
    },
    async create(e, t) {
      let n = crypto.randomUUID(),
        { pageCount: r, hasTextLayer: i } = await Cs.createProject(n, e),
        a = kr(n, t.replace(/\.pdf$/i, ``) || `Untitled Scan`, r, i, Date.now()),
        o = {
          ...a,
          history: nm(a),
        };
      try {
        await Cs.saveProjectFile(n, JSON.stringify(o), bm(o));
      } catch (e) {
        throw (Cs.closeRender(n), await Cs.deleteProject(n).catch(() => { }), e);
      }
      return o;
    },
    async createFromSource(e, t, n, r) {
      let i = kr(e, t || `Untitled Scan`, n, r, Date.now()),
        a = {
          ...i,
          history: nm(i),
        };
      return (await Cs.saveProjectFile(e, JSON.stringify(a), bm(a)), a);
    },
    async load(e) {
      let t = await Cs.loadProjectFile(e),
        n = JSON.parse(t);
      if (n.version !== 1) throw Error(`unsupported OCR project version: ${n.version}`);
      let r = {
        ...n,
        images: n.images ?? [],
      };
      return {
        ...r,
        history: n.history ?? nm(r),
      };
    },
    saveDebounced(e) {
      wm = e;
      let t = Date.now();
      ((Tm ??= t),
        Cm && clearTimeout(Cm),
        t - Tm >= _m
          ? ((Cm = null), Em())
          : (Cm = setTimeout(() => {
            ((Cm = null), Em());
          }, gm)));
    },
    async saveNow(e) {
      ((Cm &&= (clearTimeout(Cm), null)), (wm = e), await Em());
    },
    async exportProject(e) {
      let t = await Cs.loadProjectFile(e),
        { name: n } = JSON.parse(t);
      return Qa(await mm(t, await Cs.readSourcePdf(e)), `${cd(n || `ocr-project`)}${um}`);
    },
    async remove(e) {
      await Cs.deleteProject(e);
    },
    async importParsed(e, t) {
      let n = {
        ...e.project,
        images: e.project.images ?? [],
        updatedAt: Date.now(),
      };
      return (
        t === `new-id` &&
        (n = {
          ...n,
          id: crypto.randomUUID(),
          name: `${n.name} (imported)`,
        }),
        n.history ||
        (n = {
          ...n,
          history: nm(n),
        }),
        await Cs.importProject(n.id, e.pdf, Sm(n), bm(n)),
        n
      );
    },
  };
function Om(e, t) {
  let [n, r] = (0, React.useState)({
    src: ``,
    error: !1,
  });
  return (
    (0, React.useEffect)(() => {
      let t = !1;
      return (
        e().then(
          (e) => {
            t ||
              r({
                src: e,
                error: !1,
              });
          },
          () => {
            t ||
              r((e) => ({
                src: e.src,
                error: !0,
              }));
          },
        ),
        () => {
          t = !0;
        }
      );
    }, t),
    n
  );
}
var km = (e) => Math.min(1e4, Math.max(1e3, e)),
  Am = class {
    constructor(e, t) {
      ((this.onFlush = e), (this.intervalMs = t), (this.pending = new Map()), (this.timer = null));
    }
    add(e) {
      (this.pending.set(e.pageIndex, e),
        (this.timer ||= setTimeout(() => {
          ((this.timer = null), this.flushNow());
        }, this.intervalMs())));
    }
    flushNow() {
      if (((this.timer &&= (clearTimeout(this.timer), null)), this.pending.size === 0)) return;
      let e = [...this.pending.values()];
      (this.pending.clear(), this.onFlush(e));
    }
    clear() {
      ((this.timer &&= (clearTimeout(this.timer), null)), this.pending.clear());
    }
  },
  jm = /[฀-๿]/,
  Mm = (e) => !!e && jm.test(e),
  Nm = /[\p{Ps}\p{Pi}]$/u,
  Pm = /^[\p{Pe}\p{Pf},.!?;:，。！？、；：ฯ]/u,
  Fm = /\p{Script=Latin}[-‐‑]$/u,
  Im = (e) =>
    e.reduce((e, t) => {
      let n = t.trim();
      if (!n) return e;
      if (!e) return n;
      let r = e.endsWith(`­`);
      r && (e = e.slice(0, -1));
      let i = r || Nm.test(e) || Pm.test(n) || Fm.test(e) || (Mm(e[e.length - 1]) && Mm(n[0]));
      return e + (i ? `` : ` `) + n;
    }, ``),
  Lm = (e) =>
    e
      .replace(/[0-9๐-๙]+/g, `#`)
      .replace(/\s+/g, ` `)
      .trim(),
  Rm = (e) => {
    let t = [...e].sort((e, t) => e.bbox.y - t.bbox.y || e.bbox.x - t.bbox.x);
    for (let e = 0; e < t.length;) {
      let n = t[e],
        r = e + 1;
      for (; r < t.length && t[r].bbox.y - n.bbox.y <= Math.min(n.bbox.h, t[r].bbox.h) * 0.25;) r++;
      if (r - e > 1) {
        let n = t.slice(e, r).sort((e, t) => e.bbox.x - t.bbox.x || e.bbox.y - t.bbox.y);
        t.splice(e, n.length, ...n);
      }
      e = r;
    }
    return t;
  },
  zm = (e) => e.fragments ?? [e],
  Bm = (e) => e.bbox.w > 0 && e.bbox.h > 0 && !!e.text.trim(),
  Vm = (e) => e.bbox.x + e.bbox.w,
  Hm = (e, t) => Math.min(e.bbox.y + e.bbox.h, t.bbox.y + t.bbox.h) - Math.max(e.bbox.y, t.bbox.y),
  Um = (e, t) => {
    let n = Math.min(e.bbox.h, t.bbox.h);
    return Hm(e, t) >= 0.5 * n && Math.max(e.bbox.h, t.bbox.h) <= 2 * n;
  },
  Wm = (e) => {
    let t = e.filter(Bm),
      n = new Map();
    for (let e of t) {
      let r;
      for (let n of t)
        n === e ||
          n.bbox.x < Vm(e) - 0.01 ||
          n.bbox.x <= e.bbox.x ||
          !Um(e, n) ||
          ((!r || n.bbox.x < r.bbox.x) && (r = n));
      r && n.set(e, r);
    }
    let r = [];
    for (let [e, i] of n)
      t.some((t) => t !== e && n.get(t) === i && t.bbox.x > e.bbox.x) ||
        r.push({
          left: e,
          right: i,
          from: Vm(e),
          to: i.bbox.x,
        });
    let i = r.filter((e) => {
      let n = Math.min(e.from, e.to),
        i = Math.max(e.from, e.to),
        a = Math.max(e.left.bbox.h, e.right.bbox.h),
        o = (t) => t === e.left || t === e.right || Um(t, e.left) || Um(t, e.right),
        s = t.some(
          (t) =>
            !o(t) &&
            Math.abs(t.bbox.y - e.left.bbox.y) <= 3 * a &&
            t.bbox.x <= n + 0.005 &&
            Vm(t) >= i - 0.005,
        ),
        c = r.some(
          (t) =>
            t !== e &&
            !o(t.left) &&
            Math.min(i, Math.max(t.from, t.to)) > Math.max(n, Math.min(t.from, t.to)),
        );
      return s && !c;
    });
    if (!i.length) return e;
    let a = new Map(i.map((e) => [e.left, e.right])),
      o = new Set(i.map((e) => e.right)),
      s = [];
    for (let t of e) {
      if (o.has(t)) continue;
      let e = [t];
      for (let n = a.get(t); n; n = a.get(n)) e.push(n);
      if (e.length === 1) {
        s.push(t);
        continue;
      }
      let n = Math.min(...e.map((e) => e.bbox.x)),
        r = Math.min(...e.map((e) => e.bbox.y));
      s.push({
        id: t.id,
        text: e.map((e) => e.text.trim()).join(` `),
        bbox: {
          x: n,
          y: r,
          w: Math.max(...e.map(Vm)) - n,
          h: Math.max(...e.map((e) => e.bbox.y + e.bbox.h)) - r,
        },
        confidence: Math.min(...e.map((e) => e.confidence)),
        fragments: e,
      });
    }
    return s;
  },
  Gm = (e) => {
    let t = e.bbox.y + e.bbox.h / 2;
    return t < 0.15 ? `top` : t > 0.85 ? `bottom` : null;
  },
  Km = (e, t) => {
    let n = Rm(e),
      r = new Map();
    return (
      t.forEach((e, t) => {
        let i = (e) => {
          r.has(e.id) || r.set(e.id, t);
        };
        switch (e.type) {
          case `firstLines`:
            n.slice(0, e.count).forEach(i);
            break;
          case `lastLines`:
            n.slice(Math.max(0, n.length - e.count)).forEach(i);
            break;
          case `topMargin`:
            n.filter((t) => t.bbox.y + t.bbox.h <= e.percent / 100).forEach(i);
            break;
          case `bottomMargin`:
            n.filter((t) => t.bbox.y >= 1 - e.percent / 100).forEach(i);
            break;
          case `regex`: {
            let t;
            try {
              t = new RegExp(e.pattern, e.flags);
            } catch {
              return;
            }
            let r;
            switch (e.scope ?? `all`) {
              case `all`:
                break;
              case `first`:
                r = 0;
                break;
              case `second`:
                r = 1;
                break;
              case `secondLast`:
                r = n.length - 2;
                break;
              case `last`:
                r = n.length - 1;
            }
            if (r === void 0) for (let e of n) ((t.lastIndex = 0), t.test(e.text) && i(e));
            else {
              let e = n[r];
              e && t.test(e.text) && i(e);
            }
            break;
          }
          case `repeatedLine`:
            n.filter((t) => Gm(t) === e.band && Lm(t.text) === e.normalized).forEach(i);
        }
      }),
      {
        kept: n.filter((e) => !r.has(e.id)),
        dropped: n
          .filter((e) => r.has(e.id))
          .map((e) => ({
            line: e,
            ruleIndex: r.get(e.id),
          })),
      }
    );
  },
  qm = 3,
  Jm = (
    e,
    t = {
      minCoverage: 0.6,
    },
  ) => {
    let n = e.filter((e) => e.status === `done`);
    if (n.length < qm) return [];
    let r = new Map();
    for (let e of n)
      for (let t of e.lines) {
        let n = Gm(t);
        if (!n) continue;
        let i = Lm(t.text);
        if (!i) continue;
        let a = `${n}|${i}`,
          o = r.get(a) ?? {
            band: n,
            normalized: i,
            sample: t.text.trim(),
            pages: new Set(),
          };
        (o.pages.add(e.index), r.set(a, o));
      }
    return [...r.values()]
      .filter((e) => e.pages.size / n.length >= t.minCoverage)
      .sort((e, t) => (e.band === t.band ? 0 : e.band === `top` ? -1 : 1))
      .map(({ band: e, normalized: t, sample: n }) => ({
        type: `repeatedLine`,
        band: e,
        normalized: t,
        sample: n,
      }));
  },
  Ym = (e, t) => {
    if (e.length === 0) return 0;
    let n = [...e].sort((e, t) => e - t);
    if (n.length === 1) return n[0];
    let r = t * (n.length - 1),
      i = Math.floor(r),
      a = Math.min(i + 1, n.length - 1);
    return n[i] * (1 - (r - i)) + n[a] * (r - i);
  },
  Xm = (e) => {
    let t = [...e].sort((e, t) => e - t);
    return t.length ? t[Math.floor(t.length / 2)] : 0;
  },
  Zm = /^[\d๐-๙*†‡]{1,3}[\s.).]/,
  Qm = (e, t) => {
    let n;
    for (let r of e) r.bbox.y > t && Zm.test(r.text.trim()) && (!n || r.bbox.y < n.bbox.y) && (n = r);
    let r = e.filter(
      (e) => e.bbox.y < (n?.bbox.y ?? 1 / 0) && e.bbox.h > 0 && e.bbox.w > 0 && e.text.trim().length > 0,
    ),
      i = r.filter((e) => e.bbox.y <= t),
      a = i.length ? i : r,
      o = a.reduce((e, t) => Math.max(e, t.bbox.w), 0),
      s = a.filter((e) => e.bbox.w >= o * 0.7);
    return s.length === 1 && n && s[0].bbox.w < n.bbox.w * 0.7 ? 0 : Xm(s.map((e) => e.bbox.h));
  },
  $m = (e, t) => {
    let n = new Map(),
      r = Qm(e, t.footnoteBottomY);
    if (r <= 0) return n;
    let i = null,
      a = null;
    for (let o of e) {
      if (o.bbox.h <= 0 || o.bbox.h >= t.footnoteHeightFactor * r) {
        ((i = null), (a = null));
        continue;
      }
      if (o.bbox.y > t.footnoteBottomY && Zm.test(o.text.trim())) {
        ((i = o), (a = o), n.set(o.id, o.id));
        continue;
      }
      if (!i || !a) continue;
      let e = o.bbox.y - (a.bbox.y + a.bbox.h),
        s = Math.min(i.bbox.x + i.bbox.w, o.bbox.x + o.bbox.w) - Math.max(i.bbox.x, o.bbox.x);
      o.bbox.y - a.bbox.y < Math.min(a.bbox.h, o.bbox.h) * 0.5 ||
        e > Math.max(a.bbox.h, o.bbox.h) * 1.5 ||
        s < Math.min(i.bbox.w, o.bbox.w) * 0.5
        ? ((i = null), (a = null))
        : (n.set(o.id, i.id), (a = o));
    }
    return n;
  },
  eh = /^(\*\*|__|\*)/,
  th = (e) => {
    let t = e.match(eh)?.[0];
    if (t) {
      let n = e.slice(t.length);
      if (Zm.test(n)) return (t + n.replace(Zm, ``).trimStart()).trim();
    }
    return e.replace(Zm, ``).trim();
  },
  nh = /\[\^([a-z0-9]+)\]/g,
  rh = (e) => {
    let t = [],
      n = new RegExp(nh.source, `g`),
      r = 0,
      i;
    for (; (i = n.exec(e));)
      (i.index > r &&
        t.push({
          type: `text`,
          text: e.slice(r, i.index),
        }),
        t.push({
          type: `marker`,
          ref: i[1],
        }),
        (r = i.index + i[0].length));
    return (
      r < e.length &&
      t.push({
        type: `text`,
        text: e.slice(r),
      }),
      t
    );
  },
  ih = (e) => {
    let t = new Set(e.map((e) => e.markerRef).filter((e) => !!e)),
      n = 1;
    for (; t.has(`fn${n}`);) n++;
    return `fn${n}`;
  },
  ah = (e, t, n) => {
    let r = Math.max(0, Math.min(t, e.length));
    return `${e.slice(0, r)}[^${n}]${e.slice(r)}`;
  },
  oh = (e, t) =>
    rh(e)
      .map((e) => (e.type === `text` ? Ca(e.text) : (t(e.ref) ?? ``)))
      .join(``),
  sh = {
    gapFactor: 1.8,
    indentThreshold: 0.02,
    noIndentLeadingPercentile: 0.3,
    noIndentPitchFactor: 1.25,
    noIndentPitchGapFloor: 0.55,
    noIndentShortLineFactor: 0.8,
    noIndentShortGapFloor: 0.4,
    noIndentPageFrac: 0.12,
    headingIsolationFactor: 1.4,
    headingHeightFactor: 1.3,
    headingCenterTolerance: 0.06,
    headingShortLineFactor: 0.7,
    headingScoreThreshold: 2,
    footnoteBottomY: 0.75,
    footnoteHeightFactor: 0.8,
  },
  ch = 0.3,
  lh = (e, t, n, r = 2) => {
    let i = [...e].sort((e, n) => e.bbox.x - t * e.bbox.y - n.bbox.x + t * n.bbox.y);
    for (let e = 0; e < i.length; e++) {
      let a = e + 1,
        o = i[e].bbox.x - t * i[e].bbox.y;
      for (; a < i.length && i[a].bbox.x - t * i[a].bbox.y <= o + n;) a++;
      if (a - e >= r) return i.slice(e, a);
    }
    return i.length ? [i[0]] : [];
  },
  uh = (e, t = sh.indentThreshold) => {
    if (e.length < 3) return 0;
    let n = [...e].sort((e, t) => e.bbox.y - t.bbox.y),
      r =
        n.length <= 40
          ? n
          : Array.from(
            {
              length: 40,
            },
            (e, t) => n[Math.round((t * (n.length - 1)) / 39)],
          ),
      i = Xm(r.map((e) => e.bbox.h)),
      a = [];
    for (let e = 0; e < r.length; e++)
      for (let t = e + 1; t < r.length; t++) {
        let n = r[t].bbox.y - r[e].bbox.y;
        n > i * 1.5 && a.push((r[t].bbox.x - r[e].bbox.x) / n);
      }
    let o = [Xm(a)];
    if (r.length >= 6) {
      let e = [];
      for (let t = 0; t < 4; t++) {
        let n = r.slice(Math.floor((t * r.length) / 4), Math.floor(((t + 1) * r.length) / 4));
        e.push(n.reduce((e, t) => (e.bbox.x < t.bbox.x ? e : t)));
      }
      let n = Math.min(...e.map((e) => e.bbox.x)),
        a = e.filter((e) => e.bbox.x <= n + t * 3),
        s = [];
      for (let e = 0; e < a.length; e++)
        for (let t = e + 1; t < a.length; t++) {
          let n = a[t].bbox.y - a[e].bbox.y;
          n > i && s.push((a[t].bbox.x - a[e].bbox.x) / n);
        }
      s.length && o.push(Xm(s));
    }
    let s = Math.min(0.008, t * 0.4),
      c = Math.max(3, Math.ceil(r.length * 0.35)),
      l = lh(r, 0, s).length,
      u = 0;
    for (let e of o) {
      if (Math.abs(e) > ch || Math.abs(e) < 0.005) continue;
      let t = lh(r, e, s, c);
      if (t.length < c || t.length <= l) continue;
      let n = t.map((e) => e.bbox.y),
        a = Math.max(...n) - Math.min(...n);
      if (a < i * 2) continue;
      let o = t.map((e) => e.bbox.x + e.bbox.w);
      (Math.max(...o) - Math.min(...o) <= s && Math.abs(e) * a > s) || ((l = t.length), (u = e));
    }
    return u;
  },
  dh = (e, t = sh) => {
    let n = e.filter((e) => e.bbox.h > 0 && e.bbox.w > 0 && e.text.trim()),
      r = Xm(n.map((e) => e.bbox.h)),
      i = n.filter((e) => e.bbox.h < 1.3 * r),
      a = uh(i, t.indentThreshold),
      o = Ym(
        i.map((e) => e.bbox.w),
        0.8,
      ),
      s = i.filter((e) => e.bbox.w >= o * 0.7),
      c = Math.min(0.01, t.indentThreshold * 0.5),
      l = s.length
        ? Ym(
          s.map((e) => e.bbox.x + e.bbox.w - a * e.bbox.y),
          0.8,
        )
        : 0,
      u = lh(s, a, c),
      d = s.filter((e) => Math.abs(e.bbox.x + e.bbox.w - a * e.bbox.y - l) <= c);
    if (d.length >= 2) {
      let e = Math.min(...d.map((e) => e.bbox.x - a * e.bbox.y));
      u.length &&
        e < u[0].bbox.x - a * u[0].bbox.y - c &&
        (u = s.filter((t) => Math.abs(t.bbox.x - a * t.bbox.y - e) <= c));
    }
    let f = (e) => e.bbox.x - a * e.bbox.y,
      p = (e) => e.bbox.x + e.bbox.w - a * e.bbox.y,
      m = n.map(p).sort((e, t) => t - e),
      h = m.find((e, t) => t + 1 < m.length && e - m[t + 1] <= 2 * c),
      g = Rm(n),
      _ = (e, t) => t.bbox.y - e.bbox.y > r * 0.25 && t.bbox.y - (e.bbox.y + e.bbox.h) <= r * 0.6,
      v = lh(
        h === void 0
          ? []
          : g.filter((e, t) => {
            let n = g[t - 1];
            return !!n && i.includes(e) && p(n) >= h - 2 * c && _(n, e) && f(e) < f(n) - c;
          }),
        a,
        c,
      ),
      y = !1;
    if (v.length && (!u.length || f(v[0]) < f(u[0]) - c)) {
      let e = u.length ? Xm(u.map(f)) : 0,
        t = (t) => Math.abs(f(t) - e) <= c,
        n = g.some((e, n) => n > 0 && t(e) && t(g[n - 1]) && _(g[n - 1], e));
      (v.length >= 2 || !n) && ((u = v), (y = !0));
    }
    let b = Rm(i),
      x = u.length ? Xm(u.map((e) => e.bbox.x - a * e.bbox.y)) : 0,
      S = i.filter((e) => Math.abs(e.bbox.x - a * e.bbox.y - x) <= c);
    return {
      left: x,
      right: l,
      skew: a,
      lineHeight: r,
      leading: Ym(
        b
          .slice(1)
          .map((e, t) => e.bbox.y - b[t].bbox.y)
          .filter((e) => e > r * 0.25),
        t.noIndentLeadingPercentile,
      ),
      sampleCount:
        S.length >= 2 || y
          ? S.length
          : d.length >= 2 && d.some((e) => Math.abs(e.bbox.x - a * e.bbox.y - x) <= c)
            ? d.length
            : 0,
    };
  },
  fh = (e, t, n = sh) => {
    let r = n.headingIsolationFactor * t.medianPitch;
    if (!(t.pitchAbove >= r && t.pitchBelow >= r)) return !1;
    let i = e.bbox.h >= n.headingHeightFactor * t.medianH,
      a = e.bbox.w <= n.headingShortLineFactor * t.bodyWidth,
      o = Math.abs(e.bbox.x + e.bbox.w / 2 - (t.bodyCenter ?? 0.5)) <= n.headingCenterTolerance;
    return +!!i + +!!a + +!!o >= n.headingScoreThreshold;
  },
  ph = (e, t = sh) => {
    if (e.length < 3) return;
    let n = $m(Rm(e), t),
      r = e.filter((e) => !n.has(e.id) && e.bbox.h > 0 && e.bbox.w > 0),
      i = Xm(r.map((e) => e.bbox.h)),
      a = r.filter((e) => e.bbox.h < 1.3 * i),
      o = Ym(
        a.map((e) => e.bbox.w),
        0.8,
      ),
      s = Rm(a.filter((e) => e.bbox.w >= 0.7 * o));
    if (s.length < 2) return;
    let c = s
      .slice(1)
      .map((e, t) => e.bbox.y - s[t].bbox.y)
      .filter((e) => e > i * 0.25);
    if (!c.length) return;
    let l = Ym(
      s.map((e) => e.bbox.x),
      0.2,
    ),
      u = Ym(
        s.map((e) => e.bbox.x + e.bbox.w),
        0.8,
      );
    return {
      medianH: Xm(s.map((e) => e.bbox.h)),
      bodyWidth: o,
      bodyCenter: (l + u) / 2,
      medianPitch: Ym(c, 0.3),
    };
  },
  mh = (e, t, n, r) => {
    let i = new Map();
    if (!n || n.medianH <= 0 || n.medianPitch <= 0) return i;
    let a = (e) =>
      !t.has(e.id) &&
      e.bbox.h >= r.footnoteHeightFactor * n.medianH &&
      fh(
        e,
        {
          ...n,
          pitchAbove: 1 / 0,
          pitchBelow: 1 / 0,
        },
        r,
      );
    for (let t = 0; t < e.length; t++) {
      if (!a(e[t])) continue;
      let o = t;
      for (; t + 1 < e.length && a(e[t + 1]);) {
        let i = e[t],
          a = e[t + 1];
        if (
          !(
            Math.abs(i.bbox.x - a.bbox.x) <= r.indentThreshold ||
            Math.abs(i.bbox.x + i.bbox.w / 2 - a.bbox.x - a.bbox.w / 2) <= r.headingCenterTolerance
          ) ||
          a.bbox.y - i.bbox.y > 2.5 * n.medianPitch
        )
          break;
        t++;
      }
      let s = o ? e[o].bbox.y - e[o - 1].bbox.y : 1 / 0,
        c = t + 1 < e.length ? e[t + 1].bbox.y - e[t].bbox.y : 1 / 0,
        l = r.headingIsolationFactor * n.medianPitch;
      if (t - o < 3 && s >= l && c >= l) for (let n = o; n <= t; n++) i.set(e[n].id, e[o].id);
    }
    return i;
  },
  hh = (e, t = sh, n = !1, r = !1, i, a) => {
    if (e.length === 0) return [];
    let o = Rm(e),
      s = a ?? $m(o, t),
      c = n ? mh(o, s, i ?? ph(o, t), t) : new Map(),
      l = o.filter((e) => !s.has(e.id) && !c.has(e.id)),
      { left: u, right: d, skew: f, lineHeight: p, leading: m } = dh(l, t),
      h = (e) => e.bbox.x - f * e.bbox.y,
      g = l.filter((e) => h(e) > u + t.indentThreshold).length,
      _ = l.length > 0 && g / l.length >= t.noIndentPageFrac,
      v = [],
      y,
      b;
    return (
      o.forEach((e, n) => {
        let i = s.get(e.id),
          a = c.get(e.id),
          l = i ?? a,
          g = i === void 0 ? (a === void 0 ? `body` : `heading`) : `footnote`,
          x = n > 0 ? o[n - 1] : void 0,
          S = x ? e.bbox.y - (x.bbox.y + x.bbox.h) : 1 / 0,
          C = x ? e.bbox.y - x.bbox.y : 1 / 0,
          w = x !== void 0 && Math.abs(C) <= Math.min(x.bbox.h, e.bbox.h) * 0.25,
          T = g === `body` && !w && h(e) > u + t.indentThreshold,
          E = g === `body` && h(e) < u - t.indentThreshold,
          D = !w && x !== void 0 && E !== h(x) < u - t.indentThreshold,
          O = x !== void 0 && S > t.gapFactor * p,
          k = !1;
        if (r && g === `body` && !_ && x !== void 0 && !w) {
          let e =
            x.bbox.x + x.bbox.w - f * x.bbox.y - u < t.noIndentShortLineFactor * (d - u) &&
            S > t.noIndentShortGapFloor * p,
            n = m > 0 && C > t.noIndentPitchFactor * m && S > t.noIndentPitchGapFloor * p;
          k = e || n;
        }
        ((!y || y.kind !== g || b !== l || (g === `body` && (T || O || k || D))) &&
          ((y = {
            lines: [],
            kind: g,
            startsIndented: T,
          }),
            E && (y.boundaryReview = !0),
            (b = l),
            v.push(y)),
          y.lines.push(e));
      }),
      v
    );
  },
  gh = (e) => {
    let t = Xm(e.map((e) => e.bbox.h)),
      n = [];
    for (let r = 0; r < e.length; r++)
      for (let i = r + 1; i < e.length; i++) {
        let a = e[r],
          o = e[i];
        if (Math.abs(a.bbox.y - o.bbox.y) > Math.min(a.bbox.h, o.bbox.h)) continue;
        let s = a.bbox.x < o.bbox.x ? a : o,
          c = s === a ? o : a,
          l = s.bbox.x + s.bbox.w;
        if (Math.min(s.bbox.w, c.bbox.w) < 0.1 || c.bbox.x - l < Math.max(0.04, t * 1.5)) continue;
        let u = (l + c.bbox.x) / 2;
        n.some((e) => Math.abs(e - u) < 0.01) || n.push(u);
      }
    let r = [],
      i = !1;
    for (let a of n.sort((e, t) => e - t)) {
      let n = e.filter((e) => e.bbox.x + e.bbox.w <= a),
        o = e.filter((e) => e.bbox.x >= a);
      n.length &&
        o.length &&
        (Math.min(
          Math.max(...n.map((e) => e.bbox.y + e.bbox.h)),
          Math.max(...o.map((e) => e.bbox.y + e.bbox.h)),
        ) -
          Math.max(Math.min(...n.map((e) => e.bbox.y)), Math.min(...o.map((e) => e.bbox.y))) <
          t ||
          (n.length < 2 || o.length < 2
            ? (i ||= n.length + o.length > 2)
            : r.some((t) => !e.some((e) => e.bbox.x >= t && e.bbox.x + e.bbox.w <= a)) || r.push(a)));
    }
    return {
      cuts: r,
      ambiguous: i,
    };
  },
  _h = (e, t = sh, n = !1, r = !1, i) => {
    let a = Rm(Wm(e)),
      o = gh(a);
    if (!o.cuts.length) {
      let e = hh(a, t, n, r, i);
      if (o.ambiguous) for (let t of e) t.boundaryReview = !0;
      return e;
    }
    let s = (e) => {
      let t = 0;
      for (let n of o.cuts)
        if (e.bbox.x >= n) t++;
        else if (e.bbox.x + e.bbox.w > n) return -1;
        else break;
      return t;
    },
      c = Array.from(
        {
          length: o.cuts.length + 1,
        },
        () => [],
      ),
      l = [];
    for (let e of a) {
      let t = s(e);
      t < 0 ? l.push(e) : c[t].push(e);
    }
    let u = c.map((e) => $m(e, t)),
      d = c.map((e) => ph(e, t)),
      f = $m(a, t),
      p = i ?? ph(a, t),
      m = [],
      h = [],
      g = !1,
      _ = () => {
        if (h.length) {
          if (g) m.push(...hh(h, t, n, r, p, f));
          else
            for (let e = 0; e < c.length; e++) {
              let i = hh(
                h.filter((t) => s(t) === e),
                t,
                n,
                r,
                d[e],
                u[e],
              );
              for (let t of i) t.column = e;
              m.push(...i);
            }
          h = [];
        }
      };
    for (let e of a) {
      let t = s(e) < 0;
      (h.length && t !== g && _(), (g = t), h.push(e));
    }
    _();
    let v = l.some((e) =>
      c.some((t) =>
        t.some((t) => Math.min(e.bbox.y + e.bbox.h, t.bbox.y + t.bbox.h) > Math.max(e.bbox.y, t.bbox.y)),
      ),
    );
    if (o.ambiguous || v) for (let e of m) e.boundaryReview = !0;
    return m;
  },
  vh = 0,
  yh = () => `para-${++vh}-${Math.random().toString(36).slice(2, 8)}`,
  bh = (e, t, n) => ({
    id: yh(),
    text: Im(e.lines.map((e) => e.text)),
    kind: e.kind,
    sourcePage: t,
    seq: n,
    sourceLineIds: e.lines.flatMap(zm).map((e) => e.id),
    minConfidence: Math.min(...e.lines.flatMap(zm).map((e) => e.confidence)),
    ...(e.boundaryReview
      ? {
        boundaryReview: !0,
      }
      : {}),
  }),
  xh = (e) => (e.type === `para` ? e.para.id : e.image.id),
  Sh = (e) => e.rect.y + e.rect.h / 2,
  Ch = 1e5,
  wh = (e, t) => e * Ch + t,
  Th = (e, t, n) => {
    let r = new Map();
    for (let t of e) r.set(t.id, t.order ?? wh(t.sourcePage, t.seq));
    if (t.length === 0) return r;
    let i = [...e].sort((e, t) => r.get(e.id) - r.get(t.id)),
      a = new Map();
    for (let e of n) for (let t of e.lines) a.set(t.id, t.bbox.y);
    let o = (e) => {
      let t = Sh(e),
        n = -1,
        r = -1;
      if (
        (i.forEach((i, o) => {
          let s = i.sourceLineIds.filter((t) => Cr(t) === e.pageIndex);
          s.length !== 0 && (r === -1 && (r = o), s.some((e) => (a.get(e) ?? 1) < t) && (n = o));
        }),
          n >= 0)
      )
        return n + 1;
      if (r >= 0) return r;
      let o = i.findIndex((t) => t.sourcePage > e.pageIndex);
      return o === -1 ? i.length : o;
    },
      s = new Map();
    for (let e of t) {
      if (e.order !== void 0) {
        r.set(e.id, e.order);
        continue;
      }
      let t = o(e),
        n = s.get(t);
      n ? n.push(e) : s.set(t, [e]);
    }
    for (let [e, t] of s) {
      let n = e > 0 ? r.get(i[e - 1].id) : i.length ? r.get(i[0].id) - 1 : 0,
        a = e < i.length ? r.get(i[e].id) : i.length ? r.get(i[i.length - 1].id) + 1 : 1,
        o = t.sort((e, t) => e.pageIndex - t.pageIndex || Sh(e) - Sh(t));
      o.forEach((e, t) => r.set(e.id, n + ((a - n) * (t + 1)) / (o.length + 1)));
    }
    return r;
  },
  Eh = (e, t, n) => {
    let r = Th(e, t, n);
    return [
      ...e.map((e) => ({
        type: `para`,
        para: e,
      })),
      ...t.map((e) => ({
        type: `image`,
        image: e,
      })),
    ].sort((e, t) => {
      let n = r.get(xh(e)) - r.get(xh(t));
      if (n !== 0) return n;
      let i = xh(e),
        a = xh(t);
      return i < a ? -1 : +(i > a);
    });
  },
  Dh = (e, t, n, r, i) => {
    let a = Th(e, t, n),
      o = Eh(e, t, n),
      s = o.findIndex((e) => xh(e) === r);
    if (s === -1) return null;
    let c = i === `up` ? s - 1 : s + 1;
    if (c < 0 || c >= o.length) return null;
    let l = xh(o[c]),
      u = new Set(e.map((e) => e.id)),
      d = [r, l];
    return {
      paragraphIds: d.filter((e) => u.has(e)),
      imageIds: d.filter((e) => !u.has(e)),
      orders: {
        [r]: a.get(l),
        [l]: a.get(r),
      },
    };
  },
  Oh = (e, t, n, r) => {
    let i = Th(e, t, n),
      a = Eh(e, t, n),
      o = a.findIndex((e) => xh(e) === r),
      s = i.get(r) ?? 0;
    return o === -1 || o === a.length - 1 ? s + 0.5 : (s + i.get(xh(a[o + 1]))) / 2;
  },
  kh = (e, t) => {
    let n = new Set();
    for (let e of t) {
      n.add(e.sourcePage);
      for (let t of e.sourceLineIds) n.add(Cr(t));
    }
    return {
      ...e,
      pages: e.pages.map((e) =>
        n.has(e.index) && !e.edited
          ? {
            ...e,
            edited: !0,
          }
          : e,
      ),
    };
  },
  Ah = (e, t) => {
    let n = Eh(e.paragraphs, e.images, e.pages),
      r = n.findIndex((e) => e.type === `para` && e.para.id === t),
      i = n[r];
    if (!i || i.type !== `para`)
      return {
        project: e,
        error: `The paragraph is no longer available.`,
      };
    let a = n[r - 1];
    if (!a)
      return {
        project: e,
        error: `There is no previous paragraph to merge with.`,
      };
    if (a.type === `image`)
      return {
        project: e,
        error: `Cannot merge paragraphs across an image. Move the image first.`,
      };
    let o = i.para,
      s = a.para;
    if (s.kind !== o.kind)
      return {
        project: e,
        error: `Cannot merge paragraphs of different kinds. Change their kinds first.`,
      };
    if (e.chapterBreaks.some((e) => e.beforeParagraphId === t))
      return {
        project: e,
        error: `Cannot merge across a chapter break. Remove the chapter break first.`,
      };
    if (s.markerRef && o.markerRef && s.markerRef !== o.markerRef)
      return {
        project: e,
        error: `Cannot merge footnotes with different references.`,
      };
    let c = [...new Set([...s.sourceLineIds, ...o.sourceLineIds])],
      l = {
        ...s,
        text: Im([s.text, o.kind === `footnote` ? th(o.text) : o.text]),
        markerRef: s.markerRef ?? o.markerRef,
        sourceLineIds: c,
        minConfidence: Math.min(s.minConfidence, o.minConfidence),
        joinedAcrossPage:
          s.joinedAcrossPage ||
          o.joinedAcrossPage ||
          s.sourcePage !== o.sourcePage ||
          c.some((e) => Cr(e) !== s.sourcePage),
        reviewed: void 0,
        boundaryReview: void 0,
      };
    return {
      project: kh(
        {
          ...e,
          paragraphs: e.paragraphs.filter((e) => e.id !== t).map((e) => (e.id === s.id ? l : e)),
        },
        [s, o],
      ),
    };
  },
  jh = (e, t, n, r) => {
    let i = e.paragraphs.findIndex((e) => e.id === t);
    if (i === -1)
      return {
        project: e,
        error: `The paragraph is no longer available.`,
      };
    let a = e.paragraphs[i],
      o = a.text.slice(0, n).trim(),
      s = a.text.slice(n).trim();
    if (!Number.isInteger(n) || n <= 0 || n >= a.text.length || !o || !s)
      return {
        project: e,
        error: `Place the cursor inside the paragraph to split it into two non-empty parts.`,
      };
    for (let t of a.text.matchAll(new RegExp(nh.source, `g`)))
      if (n > t.index && n < t.index + t[0].length)
        return {
          project: e,
          error: `Cannot split inside a footnote reference. Move the cursor before or after it.`,
        };
    if (e.paragraphs.some((e) => e.id === r) || e.images.some((e) => e.id === r))
      return {
        project: e,
        error: `The new paragraph needs a unique identity.`,
      };
    let c = [...new Set(a.sourceLineIds)],
      l = {
        ...a,
        text: o,
        sourceLineIds: c,
        reviewed: void 0,
        boundaryReview: void 0,
      },
      u = {
        ...l,
        id: r,
        text: s,
        markerRef: void 0,
        sourceLineIds: [...c],
        seq: a.seq + 0.5,
        order: Oh(e.paragraphs, e.images, e.pages, t),
      };
    return {
      project: kh(
        {
          ...e,
          paragraphs: [...e.paragraphs.slice(0, i), l, u, ...e.paragraphs.slice(i + 1)],
        },
        [a],
      ),
    };
  },
  Mh = (e, t, n) => {
    let r = e
      .filter((e) => e.status === `done`)
      .sort((e, t) => e.index - t.index)
      .map((e) => ({
        ...e,
        lines: Km(e.lines, t.headerFooter).kept,
      })),
      i = {
        ...sh,
        ...t.headingTuning,
        ...t.blockParagraphTuning,
        ...t.footnoteTuning,
      },
      a = t.paragraphStyle === `block`,
      o = (e) => !!n && zm(e).some((e) => n.has(e.id)),
      s = new Map(r.map((e, t) => [e.index, t])),
      c = t.autoDetectHeadings ? r.map((e) => ph(Wm(e.lines), i)) : [],
      l = r.map((e, n) => {
        let r = c[n];
        for (let t = 1; !r && t <= 2; t++)
          for (let n of [e.index - t, e.index + t]) {
            let e = s.get(n);
            if (e !== void 0 && c[e]) {
              r = c[e];
              break;
            }
          }
        let l = _h(e.lines, i, t.autoDetectHeadings ?? !1, a, r),
          u = [];
        for (let e of l) {
          let t = 0;
          for (let n = 1; n < e.lines.length; n++)
            o(e.lines[n]) &&
              (u.push({
                ...e,
                lines: e.lines.slice(t, n),
                startsIndented: t === 0 && e.startsIndented,
              }),
                (t = n));
          u.push(
            t === 0
              ? e
              : {
                ...e,
                lines: e.lines.slice(t),
                startsIndented: !1,
              },
          );
        }
        let d = u.filter((e) => e.kind === `body`).flatMap((e) => e.lines);
        return {
          page: e,
          groups: u,
          body: d,
          geometry: dh(d, i),
          columns: u.some((e) => e.column !== void 0),
          top: d.length ? Math.min(...d.map((e) => e.bbox.y)) : 0,
          bottom: d.length ? Math.max(...d.map((e) => e.bbox.y + e.bbox.h)) : 0,
        };
      }),
      u = (e) => {
        let t = [];
        for (let n of [2, 4, 1, 3])
          for (let r of [e.page.index - n, e.page.index + n]) {
            let e = s.get(r);
            e !== void 0 && !l[e].columns && t.push(l[e]);
          }
        return t;
      },
      d = (e) => e.body.length >= 2 && e.geometry.sampleCount > 0,
      f = (e) => e.geometry.right - e.geometry.left,
      p = (e, t) => e.bbox.x - t.geometry.skew * e.bbox.y,
      m = (e, t, n) => {
        if (t.startsIndented) return `indented`;
        let r = n.find(d);
        if (!r) return d(e) ? `flush` : `unknown`;
        let a = t.lines[0],
          o = p(a, e),
          s = o - r.geometry.left;
        if (d(e))
          return Math.abs(f(e) - f(r)) <= i.indentThreshold || s <= i.indentThreshold ? `flush` : `unknown`;
        if (Math.abs(s) <= i.indentThreshold) return `flush`;
        let c = o + a.bbox.w - r.geometry.right;
        return s > i.indentThreshold && Math.abs(c) <= i.indentThreshold ? `indented` : `unknown`;
      },
      h = (e, t, n) => {
        let r = d(e) ? e : n.find(d);
        if (!r || f(r) <= 0) return;
        let a = d(e) ? e.geometry.left : t.bbox.x;
        return (d(e) ? p(t, e) + t.bbox.w : t.bbox.x + t.bbox.w) - a >= i.noIndentShortLineFactor * f(r);
      },
      g = (e, n, r, i) => {
        let a = i.filter((e) => e.geometry.sampleCount >= 4 && e.bottom - e.top >= 0.35),
          o = 0,
          s = 1;
        for (let e of t.headerFooter)
          (e.type === `topMargin` && (o = Math.max(o, e.percent / 100)),
            e.type === `bottomMargin` && (s = Math.min(s, 1 - e.percent / 100)));
        a.length &&
          ((o = Math.max(o, Math.min(...a.map((e) => e.top)))),
            (s = Math.min(s, Math.max(...a.map((e) => e.bottom)))));
        let c = e.groups.find((e) => e.kind === `footnote`)?.lines[0].bbox.y;
        c !== void 0 && c > e.bottom && (s = Math.min(s, c));
        let l = Math.max(e.geometry.lineHeight * 2, a.length ? e.geometry.leading * 2 : (s - o) * 0.18);
        return r === `top` ? n.bbox.y <= o + l : n.bbox.y + n.bbox.h >= s - l;
      },
      _ = [],
      v;
    for (let e of l) {
      let t = u(e),
        n = e.groups.findIndex((e) => e.kind === `body`),
        r;
      (e.groups.forEach((i, s) => {
        let c;
        if (
          s === n &&
          v !== void 0 &&
          e.page.index === v.page.page.index + 1 &&
          e.groups.slice(0, s).every((e) => e.kind === `footnote`) &&
          !o(i.lines[0]) &&
          v
        ) {
          let n = m(e, i, t);
          if (
            (n === `indented` &&
              !d(e) &&
              (i = {
                ...i,
                boundaryReview: !0,
              }),
              n !== `indented`)
          ) {
            let r = u(v.page),
              o = h(v.page, v.last, r),
              s = g(v.page, v.last, `bottom`, r) && g(e, i.lines[0], `top`, t),
              l = !e.columns && !v.page.columns && !i.boundaryReview && !v.paragraph.boundaryReview;
            if (n === `flush` && s && l && o === !0) {
              ((c = v.paragraph), (c.text = Im([c.text, ...i.lines.map((e) => e.text)])));
              let e = i.lines.flatMap(zm);
              (c.sourceLineIds.push(...e.map((e) => e.id)),
                (c.minConfidence = Math.min(c.minConfidence, ...e.map((e) => e.confidence))),
                (c.joinedAcrossPage = !0));
            } else
              (o === !1 && a) ||
                (i = {
                  ...i,
                  boundaryReview: !0,
                });
          }
        }
        (c || ((c = bh(i, e.page.index, s)), _.push(c)),
          i.kind === `body`
            ? (r = {
              paragraph: c,
              last: i.lines[i.lines.length - 1],
              page: e,
            })
            : i.kind === `heading` && (r = void 0));
      }),
        (v = r));
    }
    return _;
  },
  Nh = (e) => (e.minConfidence < 0.8 || e.boundaryReview === !0) && !e.reviewed,
  Ph = (e) => {
    let t = new Set(e.pages.filter((e) => e.edited).map((e) => e.index)),
      n = e.paragraphs
        .filter((e) => t.has(e.sourcePage) || e.sourceLineIds.some((e) => t.has(Cr(e))))
        .map((e) => ({
          ...e,
          sourceLineIds: [...e.sourceLineIds],
        })),
      r = new Set(n.flatMap((e) => e.sourceLineIds)),
      i = new Set(e.chapterBreaks.map((e) => e.beforeParagraphId)),
      a = new Set();
    for (let t of e.paragraphs) i.has(t.id) && t.sourceLineIds.length && a.add(t.sourceLineIds[0]);
    let o = Mh(
      e.pages
        .filter((e) => !t.has(e.index))
        .map((e) =>
          e.lines.some((e) => r.has(e.id))
            ? {
              ...e,
              lines: e.lines.filter((e) => !r.has(e.id)),
            }
            : e,
        ),
      e.settings,
      a,
    );
    return [...n, ...o].sort(
      (e, t) => (e.order ?? wh(e.sourcePage, e.seq)) - (t.order ?? wh(t.sourcePage, t.seq)),
    );
  },
  Fh = (e) => [e.sourcePage, ...e.sourceLineIds.map(Cr)],
  Ih = (e, t) => {
    let n = new Set(e.pages.filter((e) => e.edited).map((e) => e.index)),
      r = e.paragraphs.map(Fh).filter((e) => e.some((e) => n.has(e))),
      i = new Set([t]),
      a = !0;
    for (; a;) {
      a = !1;
      for (let e of r) if (e.some((e) => i.has(e))) for (let t of e) i.has(t) || (i.add(t), (a = !0));
    }
    return [...i].sort((e, t) => e - t);
  },
  Lh = (e, t) => t.some((t) => e.pages[t]?.edited),
  Rh = (e, t, n = new Set()) => {
    let r = [...n].some((e) => t.has(e));
    return {
      reset: r,
      project: {
        ...e,
        pages: e.pages.map((e) => {
          let i = t.get(e.index),
            a = r && n.has(e.index) && e.edited;
          if (!i && !a) return e;
          let o = i
            ? {
              ...e,
              status: `done`,
              lines: i,
            }
            : {
              ...e,
            };
          return (a && (o.edited = !1), o);
        }),
      },
    };
  },
  zh = (e, t, n) => {
    let r;
    try {
      r = new RegExp(t);
    } catch (e) {
      if (n) throw e;
      return [];
    }
    let i = [];
    for (let a of e) {
      let e = r.exec(a.text);
      if (e) {
        if (n) {
          let r = Oa(e, n, `ocr`);
          i.push({
            beforeParagraphId: a.id,
            title: r.title,
            formatting: {
              pattern: t,
              ...n,
            },
          });
        } else
          i.push({
            beforeParagraphId: a.id,
            title: Ta(e[1] ?? e[0]).trim(),
          });
      }
    }
    return i;
  },
  Bh = (e) =>
    e
      .filter((e) => e.kind === `heading`)
      .map((e) => ({
        beforeParagraphId: e.id,
        title: Ta(e.text).trim().slice(0, 40) || `บทใหม่`,
      })),
  Vh = (e, t, n) => {
    if (n.length === 0) return [];
    let r = new Map(e.map((e) => [e.id, e])),
      i = new Set(),
      a = new Map();
    for (let e of t) {
      i.add(e.id);
      let t = e.sourceLineIds[0];
      t !== void 0 && !a.has(t) && a.set(t, e.id);
    }
    let o = new Set(),
      s = [];
    for (let e of n) {
      let t = r.get(e.beforeParagraphId)?.sourceLineIds[0],
        n = i.has(e.beforeParagraphId) ? e.beforeParagraphId : t === void 0 ? void 0 : a.get(t);
      n === void 0 ||
        o.has(n) ||
        (o.add(n),
          s.push(
            n === e.beforeParagraphId
              ? e
              : {
                ...e,
                beforeParagraphId: n,
              },
          ));
    }
    return s;
  },
  Hh = (e, t) => {
    let n = new Map(t.map((e) => [e.beforeParagraphId, e])),
      r = [];
    for (let t of e) {
      let e = t.type === `para` ? n.get(t.para.id) : void 0;
      ((e !== void 0 || r.length === 0) &&
        r.push({
          title: e?.title ?? `บทนำ`,
          items: [],
          ...(e?.formatting
            ? {
              formatting: e.formatting,
            }
            : {}),
        }),
        r[r.length - 1].items.push(t));
    }
    return r;
  },
  Uh = (e) => `ocr-p${e.pageIndex + 1}-${e.id.slice(0, 6)}.jpg`,
  Wh = (e) =>
    e.map((e, t) => {
      let n = e.items.filter((e) => e.type === `para`).map((e) => e.para),
        r = n[0],
        i = e.formatting && r ? new RegExp(e.formatting.pattern).exec(r.text) : null,
        a =
          i && i[0].length > 0 && e.formatting
            ? {
              paragraphId: r.id,
              prefix: r.text.slice(0, i.index),
              suffix: r.text.slice(i.index + i[0].length),
              html: Oa(i, e.formatting, `ocr`).headingHtml,
            }
            : void 0,
        o = !e.formatting && r && Ta(r.text).trim() === e.title.trim(),
        s = o ? n[0].id : void 0,
        c = o ? n.slice(1) : n,
        l = c.filter((e) => e.kind === `body` && (!a || e.id !== a.paragraphId || a.prefix || a.suffix)),
        u = new Map();
      for (let e of l) u.set(e.sourcePage, e.id);
      let d = l.length ? l[l.length - 1].id : void 0,
        f = (e) => `<span class="footnote" data-footnote="${K(Ta(th(e.text)))}">[*]</span>`,
        p = new Map();
      for (let e of c)
        e.kind === `footnote` && e.markerRef && e.id !== a?.paragraphId && p.set(e.markerRef, e);
      let m = new Set(),
        h = (e) => {
          for (let t of rh(e)) {
            if (t.type !== `marker`) continue;
            let e = p.get(t.ref);
            e && m.add(e.id);
          }
        };
      for (let e of c)
        a && e.id === a.paragraphId ? (h(a.prefix), h(a.html), h(a.suffix)) : e.kind === `body` && h(e.text);
      let g = new Map(),
        _ = new Set();
      for (let e of c) {
        if (e.kind !== `footnote` || e.id === a?.paragraphId || m.has(e.id)) continue;
        let t = u.get(e.sourcePage) ?? d;
        if (t === void 0) {
          _.add(e.id);
          continue;
        }
        let n = f(e),
          r = g.get(t);
        r ? r.push(n) : g.set(t, [n]);
      }
      let v = new Set(),
        y = (e) => {
          let t = p.get(e);
          return !t || v.has(e) ? null : (v.add(e), f(t));
        },
        b = (e) => {
          if (e.type === `image`)
            return [
              `<p class="ocr-image"><img src="../Images/${Uh(e.image)}" style="max-width: 100%;" alt=""/></p>`,
            ];
          let t = e.para;
          if (t.id === s) return [];
          if (a && t.id === a.paragraphId) {
            let e = t.kind === `heading` ? `h2` : `p`,
              n = [],
              r = (g.get(t.id) ?? []).join(``);
            return (
              a.prefix && n.push(`<${e}>${oh(a.prefix, y)}${a.suffix ? `` : r}</${e}>`),
              n.push(
                rh(a.html)
                  .map((e) => (e.type === `text` ? e.text : (y(e.ref) ?? ``)))
                  .join(``),
              ),
              a.suffix && n.push(`<${e}>${oh(a.suffix, y)}${r}</${e}>`),
              n
            );
          }
          return t.kind === `heading`
            ? [`<h2>${Ca(t.text)}</h2>`]
            : t.kind === `footnote`
              ? m.has(t.id)
                ? []
                : _.has(t.id)
                  ? [`<p>${Ca(t.text)}</p>`]
                  : []
              : [`<p>${oh(t.text, y)}${(g.get(t.id) ?? []).join(``)}</p>`];
        };
      return {
        id: `ocr-${crypto.randomUUID().slice(0, 8)}-${t + 1}`,
        title: e.title,
        order: t + 1,
        content: [...(a ? [] : [`<h1>${K(e.title)}</h1>`]), ...e.items.flatMap(b)].join(`
`),
      };
    }),
  OcrProjectList = ({
    projects: e,
    thaiSupported: t,
    canRunOcr: n,
    unavailableReason: r,
    importAnyFile: i,
    onOpen: a,
    onCreate: o,
    onDelete: s,
    onExport: c,
    onImport: l,
    onBack: u,
    licenseControl: d,
  }) => (
    <div className="flex h-screen w-screen items-center justify-center bg-slate-950">
      <div className="w-full max-w-lg rounded-lg border border-slate-700 bg-slate-800 p-6 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-100">OCR Studio</h2>
          <button onClick={u} className="flex items-center gap-1 text-sm text-slate-400 hover:text-white">
            <ArrowLeftIcon size={16} />
            {` Book Editor`}
          </button>
        </div>
        {d}
        {n && !t && (
          <p className="mb-3 rounded-md bg-amber-500/10 px-3 py-2 text-xs text-amber-400">
            Thai recognition is unavailable with this OCR engine on this system.
          </p>
        )}
        {!n && r && <p className="mb-3 rounded-md bg-amber-500/10 px-3 py-2 text-xs text-amber-400">{r}</p>}
        {n && (
          <button
            onClick={o}
            className="mb-4 flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
          >
            <FilePlusCornerIcon size={16} />
            {` New project from PDF…`}
          </button>
        )}
        <label className="mb-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-slate-600 px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-slate-700">
          <UploadIcon size={16} />
          {` Import project (.ocrproj)…`}
          <input
            type="file"
            accept={i ? void 0 : `.ocrproj,.zip`}
            className="hidden"
            onChange={(e) => {
              let t = e.target.files?.[0];
              ((e.target.value = ``), t && l(t));
            }}
          />
        </label>
        <div className="max-h-80 space-y-1 overflow-y-auto">
          {e.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-500">
              {n
                ? `No OCR projects yet.`
                : `No OCR projects yet. Import a .ocrproj exported from another eBook Craft installation.`}
            </p>
          )}
          {e.map((e) => (
            <div
              className="group flex items-center justify-between rounded-md px-3 py-2 hover:bg-slate-700/60"
              key={e.id}
            >
              <button onClick={() => a(e.id)} className="flex-1 text-left">
                <div className="text-sm text-slate-200">{e.name}</div>
                <div className="text-xs text-slate-500">
                  {e.pageCount}
                  {` pages · `}
                  {new Date(e.updatedAt).toLocaleString()}
                </div>
              </button>
              <button
                onClick={() => c(e.id)}
                className="mr-1 text-slate-500 opacity-0 transition-opacity hover:text-indigo-300 group-hover:opacity-100"
                title="Export project (.ocrproj)"
                aria-label={`Export ${e.name}`}
              >
                <FileDownIcon size={15} />
              </button>
              <button
                onClick={() => s(e.id)}
                className="text-slate-500 opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                title="Delete project"
                aria-label={`Delete ${e.name}`}
              >
                <TrashIcon size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  Kh = {
    all: `All lines`,
    first: `First line`,
    second: `Second line`,
    secondLast: `Second-to-last line`,
    last: `Last line`,
  },
  qh = (e) => {
    switch (e.type) {
      case `firstLines`:
        return `Cut first ${e.count} line(s)`;
      case `lastLines`:
        return `Cut last ${e.count} line(s)`;
      case `topMargin`:
        return `Drop top ${e.percent}% of page`;
      case `bottomMargin`:
        return `Drop bottom ${e.percent}% of page`;
      case `regex`:
        return `Regex (${Kh[e.scope ?? `all`]}): ${e.pattern}`;
      case `repeatedLine`:
        return `Repeated ${e.band}: "${e.sample}"`;
    }
  },
  Jh = (e) => {
    let t = String(e).split(`.`)[1];
    return t ? t.length : 0;
  },
  Yh = ({ label: e, value: t, min: n, max: r, step: i, onChange: a, suffix: o = ``, title: s }) => (
    <label className="block text-xs text-slate-400" title={s}>
      <div className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate">{e}</span>
        <span className="shrink-0 tabular-nums text-slate-300">
          {t.toFixed(Jh(i))}
          {o}
        </span>
      </div>
      <input
        type="range"
        min={n}
        max={r}
        step={i}
        value={t}
        style={{ '--slider-ratio': r > n ? Math.max(0, Math.min(1, (t - n) / (r - n))) : 0 }}
        onChange={(e) => a(Number(e.target.value))}
        className="mt-1 w-full cursor-pointer accent-indigo-500"
      />
    </label>
  ),
  Xh = [
    {
      key: `noIndentPitchFactor`,
      label: `Pitch jump ×leading`,
      min: 1,
      max: 2,
      step: 0.05,
      hint: `A line whose spacing-above exceeds this × the typical in-paragraph line spacing starts a new paragraph. Lower = splits on smaller gaps (more paragraphs).`,
    },
    {
      key: `noIndentPitchGapFloor`,
      label: `Pitch gap floor ×height`,
      min: 0,
      max: 1.5,
      step: 0.05,
      hint: `The pitch-jump split also needs real whitespace above the line: gap > this × median line height. Higher = stricter (guards against tall-letter false jumps).`,
    },
    {
      key: `noIndentShortLineFactor`,
      label: `Short line < ×width`,
      min: 0.5,
      max: 0.95,
      step: 0.05,
      hint: `A previous line ending shorter than this × the page width counts as a ragged paragraph end. Higher = more lines treated as paragraph ends.`,
    },
    {
      key: `noIndentShortGapFloor`,
      label: `Short gap floor ×height`,
      min: 0,
      max: 1.5,
      step: 0.05,
      hint: `The short-line split also needs real whitespace: gap > this × median line height. Higher = stricter.`,
    },
    {
      key: `noIndentLeadingPercentile`,
      label: `Leading percentile`,
      min: 0.1,
      max: 0.5,
      step: 0.05,
      hint: `Where the typical in-paragraph line spacing is estimated from (a low percentile of line spacings, robust to the inter-paragraph gaps). Rarely needs changing.`,
    },
    {
      key: `noIndentPageFrac`,
      label: `Indent-page cutoff`,
      min: 0,
      max: 0.5,
      step: 0.01,
      hint: `If at least this fraction of a page's lines are indented, the page is treated as indented and block detection is skipped for it. Lower = block detection applies to more pages.`,
    },
  ],
  Zh = [
    {
      key: `headingIsolationFactor`,
      label: `Isolation ×pitch`,
      min: 1,
      max: 3,
      step: 0.1,
      hint: `Extra spacing above AND below the whole title block, relative to normal body spacing. Lower = catches more tightly spaced headings.`,
    },
    {
      key: `headingScoreThreshold`,
      label: `Signals required`,
      min: 1,
      max: 3,
      step: 1,
      hint: `How many of taller / short / centered must match. 3 = strictest (fewest headings).`,
    },
    {
      key: `headingHeightFactor`,
      label: `"Taller" ×median`,
      min: 1,
      max: 2.5,
      step: 0.05,
      hint: `Line height vs body-median height to count as taller. Lower = catches smaller headings.`,
    },
    {
      key: `headingShortLineFactor`,
      label: `"Short" ×width`,
      min: 0.3,
      max: 1,
      step: 0.05,
      hint: `Line width vs widest body-like line to count as short. Higher = counts wider lines as short.`,
    },
    {
      key: `headingCenterTolerance`,
      label: `"Centered" ±`,
      min: 0,
      max: 0.3,
      step: 0.01,
      hint: `Allowed distance of the line center from the body text-block center. Higher = catches off-center headings.`,
    },
  ],
  OcrSettingsPanel = ({
    project: e,
    running: t,
    canRunOcr: n,
    nativeRender: r,
    engine: i,
    onChangeSettings: a,
    onRun: o,
    onCancel: s,
    onExtractTextLayer: c,
    viewedPage: l,
    onRunPage: u,
    onReOcrAll: d,
    onReset: f,
    onOpenRange: p,
    className: h = `flex w-72`,
  }) => {
    let g = e.settings,
      [_, v] = (0, React.useState)(``),
      [y, x] = (0, React.useState)(`all`),
      [S, C] = (0, React.useState)(null),
      [w, T] = (0, React.useState)(!1),
      [D, O] = (0, React.useState)(null),
      A = e.pages.filter((e) => e.status !== `done`).map((e) => e.index),
      j = e.pageCount - A.length,
      M = e.pages.map((e) => e.index),
      N = (e) =>
        a({
          ...g,
          ...e,
        }),
      P = (e) =>
        N({
          headerFooter: [...g.headerFooter, e],
        }),
      I = (e) =>
        N({
          headerFooter: g.headerFooter.filter((t, n) => n !== e),
        }),
      L = g.pageCrops?.[l],
      R = (e) => {
        let t = {
          ...(g.pageCrops ?? {}),
        };
        (e ? (t[l] = e) : delete t[l],
          N({
            pageCrops: Object.keys(t).length ? t : void 0,
          }));
      },
      [z, ee] = (0, React.useState)(`odd`),
      [B, te] = (0, React.useState)({
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
      }),
      V = M.filter((e) => Tr(e, z)).length,
      H = Object.keys(g.pageCrops ?? {}).filter((e) => Tr(Number(e), z)).length;
    return (
      <aside
        className={`${h} shrink-0 flex-col gap-4 overflow-y-auto border-r border-slate-800 bg-slate-900 p-4 text-sm`}
      >
        {n && (
          <section>
            <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Run OCR</h3>
            {i === `oneocr` && (
              <p className="mb-2 text-xs text-slate-400">
                OneOCR — automatic language detection (including Thai).
              </p>
            )}
            {i === `openthai` && (
              <p className="mb-2 text-xs text-slate-400">
                OpenThai OCR — Thai and English, read on this device.
              </p>
            )}
            {e.hasTextLayer && (
              <button
                onClick={c}
                disabled={t}
                className="mb-2 flex w-full items-center justify-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-white hover:bg-emerald-500 disabled:opacity-50"
              >
                <FileTextIcon size={15} />
                {` Extract embedded text (no OCR)`}
              </button>
            )}
            {t ? (
              <button
                onClick={s}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-red-600 px-3 py-2 text-white hover:bg-red-500"
              >
                <SquareIcon size={15} />
                {` Stop`}
              </button>
            ) : (
              <button
                onClick={() => o(A)}
                disabled={A.length === 0}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                <PlayIcon size={15} />
                {` OCR `}
                {A.length === e.pageCount ? `all` : `remaining ${A.length}`}
                {` pages`}
              </button>
            )}
            <button
              onClick={() => u(l)}
              disabled={t}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-slate-600 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              <RotateCcwIcon size={13} />
              {` Re-OCR current page (`}
              {l + 1})
            </button>
            <button
              onClick={d}
              disabled={t || M.length === 0}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-slate-600 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              <RefreshCwIcon size={13} />
              {` Re-OCR all pages (`}
              {M.length})
            </button>
            <button
              onClick={p}
              disabled={t || M.length === 0}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-slate-600 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              <SlidersHorizontalIcon size={13} />
              {` OCR page range…`}
            </button>
            <button
              onClick={f}
              disabled={t}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-red-900/60 px-3 py-1.5 text-xs text-red-300 hover:bg-red-950/40 disabled:opacity-50"
            >
              <EraserIcon size={13} />
              {` Reset OCR project`}
            </button>
          </section>
        )}
        <section>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">Preprocessing</h3>
          <label
            className={`flex items-center gap-2 ${r ? `text-slate-300` : `text-slate-500`}`}
            title={
              r ? void 0 : `Auto-deskew is unavailable with this renderer; saved settings are preserved.`
            }
          >
            <input
              type="checkbox"
              checked={r && g.deskew}
              disabled={!r}
              onChange={(e) =>
                N({
                  deskew: e.target.checked,
                })
              }
            />
            Auto-deskew pages
          </label>
          {!r && (
            <p className="mt-1 text-[11px] text-slate-500">
              Auto-deskew is unavailable with this renderer; saved settings are preserved.
            </p>
          )}
          <div className="mt-2 space-y-2">
            {[`top`, `bottom`, `left`, `right`].map((e) => (
              <Yh
                label={`crop ${e}`}
                suffix="%"
                value={g.crop[e]}
                min={0}
                max={30}
                step={1}
                onChange={(t) =>
                  N({
                    crop: {
                      ...g.crop,
                      [e]: t,
                    },
                  })
                }
                key={e}
              />
            ))}
          </div>
          {n && (
            <p className="mt-1 text-[11px] text-slate-500">
              Changes apply to pages OCR'd afterwards — re-run pages to apply.
            </p>
          )}
          <div className="mt-3 border-t border-slate-800 pt-3">
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={!!L}
                onChange={(e) =>
                  R(
                    e.target.checked
                      ? {
                        ...g.crop,
                      }
                      : null,
                  )
                }
              />
              {`Override crop for page `}
              {l + 1}
            </label>
            {L && (
              <>
                <div className="mt-2 space-y-2">
                  {[`top`, `bottom`, `left`, `right`].map((e) => (
                    <Yh
                      label={`crop ${e}`}
                      suffix="%"
                      value={L[e]}
                      min={0}
                      max={30}
                      step={1}
                      onChange={(t) =>
                        R({
                          ...L,
                          [e]: t,
                        })
                      }
                      key={e}
                    />
                  ))}
                </div>
                <button
                  onClick={() => R(null)}
                  className="mt-2 text-[11px] text-slate-400 hover:text-slate-200"
                >
                  Clear override · use book crop
                </button>
                {n && (
                  <p className="mt-1 text-[11px] text-slate-500">
                    Overrides the book crop for this page only — re-OCR the page to apply.
                  </p>
                )}
              </>
            )}
          </div>
          <div className="mt-3 border-t border-slate-800 pt-3">
            <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">Bulk crop</span>
            <div className="mt-2 flex items-center gap-3 text-xs text-slate-300">
              <span className="text-slate-500">Pages:</span>
              {[`odd`, `even`, `all`].map((e) => (
                <label className="flex cursor-pointer items-center gap-1.5" key={e}>
                  <input type="radio" name="bulkCropScope" checked={z === e} onChange={() => ee(e)} />
                  {e}
                </label>
              ))}
            </div>
            <div className="mt-2 space-y-2">
              {[`top`, `bottom`, `left`, `right`].map((e) => (
                <Yh
                  label={`crop ${e}`}
                  suffix="%"
                  value={B[e]}
                  min={0}
                  max={30}
                  step={1}
                  onChange={(t) =>
                    te({
                      ...B,
                      [e]: t,
                    })
                  }
                  key={e}
                />
              ))}
            </div>
            <button
              onClick={() =>
                N({
                  pageCrops: Er(g.pageCrops, z, B, e.pageCount),
                })
              }
              disabled={V === 0}
              className="mt-2 flex w-full items-center justify-center rounded-md border border-slate-600 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              {`Apply to `}
              {V}
              {z === `all` ? `` : ` ${z}`}
              {` pages`}
            </button>
            <button
              onClick={() =>
                N({
                  pageCrops: Dr(g.pageCrops, z),
                })
              }
              disabled={H === 0}
              className="mt-2 flex w-full items-center justify-center rounded-md border border-slate-600 px-3 py-1.5 text-xs text-slate-300 hover:bg-slate-800 disabled:opacity-50"
            >
              {`Clear `}
              {H}
              {` override`}
              {H === 1 ? `` : `s`}
            </button>
            {n && (
              <p className="mt-1 text-[11px] text-slate-500">
                Stamps a per-page crop override on every page in scope — re-OCR pages to apply.
              </p>
            )}
          </div>
        </section>
        <section>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Header / footer removal
          </h3>
          <div className="space-y-1">
            {g.headerFooter.map((e, t) => (
              <div
                className="flex items-center justify-between rounded-sm bg-slate-800 px-2 py-1 text-xs text-slate-300"
                key={t}
              >
                <span className="truncate" title={qh(e)}>
                  {qh(e)}
                </span>
                <button onClick={() => I(t)} className="text-slate-500 hover:text-red-400">
                  <XIcon size={13} />
                </button>
              </div>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-1 text-xs">
            <button
              onClick={() =>
                P({
                  type: `firstLines`,
                  count: 1,
                })
              }
              className="rounded-sm bg-slate-800 px-2 py-1 hover:bg-slate-700"
            >
              + first line
            </button>
            <button
              onClick={() =>
                P({
                  type: `lastLines`,
                  count: 1,
                })
              }
              className="rounded-sm bg-slate-800 px-2 py-1 hover:bg-slate-700"
            >
              + last line
            </button>
            <button
              onClick={() =>
                P({
                  type: `topMargin`,
                  percent: 7,
                })
              }
              className="rounded-sm bg-slate-800 px-2 py-1 hover:bg-slate-700"
            >
              + top 7%
            </button>
            <button
              onClick={() =>
                P({
                  type: `bottomMargin`,
                  percent: 7,
                })
              }
              className="rounded-sm bg-slate-800 px-2 py-1 hover:bg-slate-700"
            >
              + bottom 7%
            </button>
          </div>
          <label className="mt-3 flex items-center gap-2 text-xs text-slate-400">
            Apply to
            <select
              value={y}
              onChange={(e) => x(e.target.value)}
              className="min-w-0 flex-1 rounded-sm bg-slate-800 px-2 py-1 text-slate-200"
            >
              {Object.entries(Kh).map(([e, t]) => (
                <option value={e} key={e}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-2 flex gap-1">
            <input
              aria-label="Removal regex"
              value={_}
              onChange={(e) => {
                (v(e.target.value), C(null));
              }}
              placeholder="regex e.g. ^หน้า \d+$"
              className="min-w-0 flex-1 rounded-sm bg-slate-800 px-2 py-1 text-xs text-slate-200"
            />
            <button
              onClick={() => T(!0)}
              title="Saved RegEx"
              className="rounded-sm bg-slate-700 px-2 py-1 text-xs hover:bg-slate-600"
            >
              <BookOpenIcon size={13} />
            </button>
            <button
              onClick={() => {
                let e = _.trim();
                if (e) {
                  try {
                    new RegExp(e);
                  } catch {
                    C(`Invalid regular expression`);
                    return;
                  }
                  (C(null),
                    P({
                      type: `regex`,
                      pattern: e,
                      scope: y,
                    }),
                    v(``));
                }
              }}
              className="rounded-sm bg-slate-700 px-2 py-1 text-xs hover:bg-slate-600"
            >
              Add
            </button>
          </div>
          {S && <p className="mt-1 text-[11px] text-red-400">{S}</p>}
          <p className="mt-1 text-[11px] text-slate-500">
            Matches remove whole lines. Positions use OCR reading order before any removal rules.
          </p>
          <ProjectPickerModal
            isOpen={w}
            onClose={() => T(!1)}
            onSelect={(e) => {
              (v(e), T(!1));
            }}
            mode="replace"
          />
          <button
            onClick={() => O(Jm(e.pages))}
            disabled={j < 3}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-md border border-indigo-500/40 px-3 py-1.5 text-xs text-indigo-300 hover:bg-indigo-500/10 disabled:opacity-40"
          >
            <WandSparklesIcon size={14} />
            {` Auto-detect repeated headers/footers`}
          </button>
          {D !== null && (
            <div className="mt-2 space-y-1">
              {D.length === 0 && <p className="text-xs text-slate-500">Nothing repeated found.</p>}
              {D.map((e, t) => (
                <div
                  className="flex items-center justify-between rounded-sm border border-slate-700 px-2 py-1 text-xs text-slate-300"
                  key={t}
                >
                  <span className="truncate">{qh(e)}</span>
                  <button
                    onClick={() => {
                      (P(e), O((e) => e.filter((e, n) => n !== t)));
                    }}
                    className="ml-2 shrink-0 text-indigo-400 hover:text-indigo-300"
                  >
                    Apply
                  </button>
                </div>
              ))}
            </div>
          )}
          <p className="mt-1 text-[11px] text-slate-500">
            Dropped lines are shown struck-through in the page view before you re-derive text.
          </p>
        </section>
        <section>
          <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <PilcrowIcon size={13} />
            {` Paragraphs`}
          </h3>
          <div className="space-y-1.5 text-slate-300">
            {[`indent`, `block`].map((e) => (
              <label className="flex items-start gap-2" key={e}>
                <input
                  type="radio"
                  name="paragraphStyle"
                  className="mt-0.5"
                  checked={(g.paragraphStyle ?? `indent`) === e}
                  onChange={() =>
                    N({
                      paragraphStyle: e,
                    })
                  }
                />
                <span>
                  {e === `indent` ? `Indented paragraphs` : `Block (no indent)`}
                  <span className="block text-[11px] text-slate-500">
                    {e === `indent`
                      ? `Paragraphs start with an indented first line (default).`
                      : `No indent — paragraphs split on the gap / short last line between them.`}
                  </span>
                </span>
              </label>
            ))}
          </div>
          {(g.paragraphStyle ?? `indent`) === `block` && (
            <div className="mt-3 space-y-2 rounded-sm border border-slate-800 p-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  Block tuning
                </span>
                <button
                  onClick={() =>
                    N({
                      blockParagraphTuning: void 0,
                    })
                  }
                  className="text-[11px] text-slate-400 hover:text-slate-200"
                >
                  Reset
                </button>
              </div>
              {Xh.map((e) => (
                <Yh
                  label={e.label}
                  title={e.hint}
                  value={g.blockParagraphTuning?.[e.key] ?? sh[e.key]}
                  min={e.min}
                  max={e.max}
                  step={e.step}
                  onChange={(t) =>
                    N({
                      blockParagraphTuning: {
                        ...g.blockParagraphTuning,
                        [e.key]: t,
                      },
                    })
                  }
                  key={e.key}
                />
              ))}
              <p className="text-[11px] text-slate-500">
                Changes re-derive text immediately. Lower pitch/short thresholds split more aggressively (and
                risk over-splitting).
              </p>
            </div>
          )}
        </section>
        <section>
          <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <NotebookTextIcon size={13} />
            {` Footnotes`}
          </h3>
          <div className="space-y-2 rounded-sm border border-slate-800 p-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                Sensitivity
              </span>
              <button
                onClick={() =>
                  N({
                    footnoteTuning: void 0,
                  })
                }
                aria-label="Reset footnote sensitivity"
                className="text-[11px] text-slate-400 hover:text-slate-200"
              >
                Reset
              </button>
            </div>
            <Yh
              label="Start below (% of page)"
              suffix="%"
              min={0}
              max={100}
              step={1}
              title="The first marked line must start below this percentage measured from the top. Lower = detects notes higher on the page."
              value={(g.footnoteTuning?.footnoteBottomY ?? sh.footnoteBottomY) * 100}
              onChange={(e) =>
                N({
                  footnoteTuning: {
                    ...g.footnoteTuning,
                    footnoteBottomY: e / 100,
                  },
                })
              }
            />
            <Yh
              label={`Line height < ×body`}
              min={0.3}
              max={1.2}
              step={0.05}
              title="Note lines must be shorter than this × the body-text line height. Higher = accepts larger note text, but may catch numbered body text."
              value={g.footnoteTuning?.footnoteHeightFactor ?? sh.footnoteHeightFactor}
              onChange={(e) =>
                N({
                  footnoteTuning: {
                    ...g.footnoteTuning,
                    footnoteHeightFactor: e,
                  },
                })
              }
            />
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            Notes still need a leading number or * † ‡ marker. Changes re-derive unedited pages immediately;
            edited pages are preserved. No OCR rerun needed.
          </p>
        </section>
        <section>
          <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
            <LetterHIcon size={13} />
            {` Chapters`}
          </h3>
          <label className="flex items-start gap-2 text-slate-300">
            <input
              type="checkbox"
              className="mt-0.5"
              checked={g.autoDetectHeadings ?? !1}
              onChange={(e) =>
                N({
                  autoDetectHeadings: e.target.checked,
                })
              }
            />
            <span>Auto-detect chapter headings</span>
          </label>
          <p className="mt-1 text-[11px] text-slate-500">
            Marks isolated title blocks of up to three lines as headings so "Auto" can split on them. Sparse
            pages can use nearby body text as a reference. Missed headings can still be marked by hand.
          </p>
          {(g.autoDetectHeadings ?? !1) && (
            <div className="mt-3 space-y-2 rounded-sm border border-slate-800 p-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                  Sensitivity
                </span>
                <button
                  onClick={() =>
                    N({
                      headingTuning: void 0,
                    })
                  }
                  className="text-[11px] text-slate-400 hover:text-slate-200"
                >
                  Reset
                </button>
              </div>
              {Zh.map((e) => (
                <Yh
                  label={e.label}
                  title={e.hint}
                  value={g.headingTuning?.[e.key] ?? sh[e.key]}
                  min={e.min}
                  max={e.max}
                  step={e.step}
                  onChange={(t) =>
                    N({
                      headingTuning: {
                        ...g.headingTuning,
                        [e.key]: t,
                      },
                    })
                  }
                  key={e.key}
                />
              ))}
              <p className="text-[11px] text-slate-500">
                Changes re-derive text immediately. Lower thresholds catch more (and risk false chapters).
              </p>
            </div>
          )}
        </section>
      </aside>
    );
  },
  OcrPagePreview = ({
    project: e,
    canRunOcr: t,
    pageIndex: n,
    settingsRev: r,
    highlightLineIds: i,
    images: a,
    onOpenCrop: o,
    onChangePage: s,
    onRetryPage: c,
    onSelectParagraph: l,
    className: u = `flex`,
  }) => {
    let d = e.pages[n],
      [f, p] = (0, React.useState)(!1),
      [m, h] = (0, React.useState)(null),
      [g, _] = (0, React.useState)(String(n + 1)),
      v = (0, React.useRef)(null),
      [y, b] = (0, React.useState)(`page`),
      [x, S] = (0, React.useState)({
        width: 0,
        height: 0,
      }),
      [C, w] = (0, React.useState)({
        width: 0,
        height: 0,
      });
    (0, React.useLayoutEffect)(() => {
      let e = v.current;
      if (!e) return;
      let t = () => {
        let t = getComputedStyle(e),
          n = Math.max(0, e.clientWidth - parseFloat(t.paddingLeft) - parseFloat(t.paddingRight)),
          r = Math.max(0, e.clientHeight - parseFloat(t.paddingTop) - parseFloat(t.paddingBottom));
        S((e) =>
          e.width === n && e.height === r
            ? e
            : {
              width: n,
              height: r,
            },
        );
      };
      t();
      let n = new ResizeObserver(t);
      return (n.observe(e), () => n.disconnect());
    }, []);
    let T = C.width > 0 ? x.width / C.width : 1,
      E = C.height > 0 ? Math.min(T, x.height / C.height) : T,
      D = y === `page` ? E : y === `width` ? T : y / 100,
      O = Math.round(D * 100),
      k = C.width > 0 && x.width > 0 ? Math.max(1, C.width * D) : void 0,
      A = (e) => {
        (b(e), v.current && ((v.current.scrollTop = 0), (v.current.scrollLeft = 0)));
      };
    (0, React.useEffect)(() => {
      _(String(n + 1));
    }, [n]);
    let j = () => {
      let t = g.trim(),
        r = Number(t);
      if (t === `` || !Number.isFinite(r) || !Number.isInteger(r)) {
        _(String(n + 1));
        return;
      }
      let i = Math.min(e.pageCount, Math.max(1, r));
      _(String(i));
      let a = i - 1;
      a !== n && s(a);
    },
      M = (0, React.useMemo)(() => {
        if (!d || d.status !== `done`) return new Set();
        let { dropped: t } = Km(d.lines, e.settings.headerFooter);
        return new Set(t.map((e) => e.line.id));
      }, [d, e.settings.headerFooter]),
      N = (0, React.useMemo)(() => {
        let t = new Map();
        for (let n of e.paragraphs) for (let e of n.sourceLineIds) t.set(e, n.id);
        return t;
      }, [e.paragraphs]),
      { src: P, error: F } = Om(() => Cs.pageImageUrl(e.id, n, e.settings, r), [e.id, n, e.settings, r]);
    (0, React.useEffect)(() => {
      p(!1);
    }, [P]);
    let I = !f && m !== null && m !== P;
    return (
      (0, React.useEffect)(() => {
        if (P && m === P)
          for (let t of [n + 1, n - 1, n + 2, n + 3])
            t < 0 ||
              t >= e.pageCount ||
              Cs.pageImageUrl(e.id, t, e.settings, r)
                .then((e) => {
                  new Image().src = e;
                })
                .catch(() => { });
      }, [m, P, n, e.id, e.settings, e.pageCount, r]),
      (
        <div className={`${u} min-w-0 flex-1 flex-col border-r border-slate-800 bg-slate-900/50`}>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 border-b border-slate-800 px-2 py-1.5 text-xs text-slate-400">
            <button
              onClick={() => s(Math.max(0, n - 1))}
              disabled={n === 0}
              className="rounded-sm px-2 py-0.5 hover:bg-slate-800 disabled:opacity-40"
            >
              ‹ prev
            </button>
            <span className="flex items-center gap-1 whitespace-nowrap">
              page
              <input
                aria-label="Jump to page"
                type="number"
                min={1}
                max={e.pageCount}
                step={1}
                value={g}
                onChange={(e) => _(e.target.value)}
                onBlur={j}
                onKeyDown={(e) => {
                  e.key === `Enter`
                    ? (e.preventDefault(), j())
                    : e.key === `Escape` && (e.preventDefault(), _(String(n + 1)));
                }}
                className="w-12 rounded-sm border border-slate-700 bg-slate-950 px-1 py-0.5 text-center tabular-nums text-slate-200 focus:border-indigo-500 focus:outline-none"
              />
              <span>
                {`/ `}
                {e.pageCount}
                {e.settings.pageCrops?.[n] ? ` · custom crop` : ``}
                {d?.status === `failed` ? ` — FAILED` : ``}
              </span>
            </span>
            {t && d?.status === `failed` && (
              <button
                onClick={() => c(n)}
                className="rounded-sm bg-red-500/20 px-2 py-0.5 text-red-300 hover:bg-red-500/30"
              >
                retry
              </button>
            )}
            {t && d?.status === `done` && (
              <button
                onClick={() => c(n)}
                className="rounded-sm bg-slate-800 px-2 py-0.5 text-slate-400 hover:bg-slate-700"
                title="Re-run OCR on this page with current settings"
              >
                re-OCR
              </button>
            )}
            <button
              onClick={o}
              disabled={f || F || !P}
              title="Embed an image cropped from this page"
              className="flex items-center gap-1 rounded-sm bg-slate-800 px-2 py-0.5 text-slate-400 hover:bg-slate-700 disabled:opacity-40"
            >
              <ImagePlusIcon size={12} />
              {` embed image`}
            </button>
            <button
              onClick={() => s(Math.min(e.pageCount - 1, n + 1))}
              disabled={n >= e.pageCount - 1}
              className="rounded-sm px-2 py-0.5 hover:bg-slate-800 disabled:opacity-40"
            >
              next ›
            </button>
          </div>
          <div
            role="group"
            aria-label="Page preview zoom"
            className="flex shrink-0 flex-wrap items-center justify-center gap-2 border-b border-slate-800 px-2 py-1 text-xs text-slate-400"
          >
            <button
              type="button"
              aria-label="Zoom out page preview"
              disabled={!C.width || O <= 10}
              onClick={() => A(Math.max(10, O - 25))}
              className="rounded-sm p-1 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-400 disabled:opacity-40"
            >
              <MinusIcon size={14} />
            </button>
            <label className="flex items-center gap-2">
              <span>Page zoom</span>
              <select
                aria-label="Page zoom"
                value={y}
                onChange={(e) =>
                  A(
                    e.target.value === `page` || e.target.value === `width`
                      ? e.target.value
                      : Number(e.target.value),
                  )
                }
                className="rounded-sm border border-slate-700 bg-slate-900 px-1 py-1 text-slate-200 focus-visible:outline-2 focus-visible:outline-indigo-400"
              >
                <option value="page">Fit page</option>
                <option value="width">Fit width</option>
                {[...new Set([25, 50, 75, 100, 125, 150, 200, 300, ...(typeof y == `number` ? [y] : [])])]
                  .sort((e, t) => e - t)
                  .map((e) => (
                    <option value={e} key={e}>
                      {e}%
                    </option>
                  ))}
              </select>
            </label>
            <button
              type="button"
              aria-label="Zoom in page preview"
              disabled={!C.width || O >= 300}
              onClick={() => A(Math.min(300, O + 25))}
              className="rounded-sm p-1 hover:bg-slate-700 focus-visible:outline-2 focus-visible:outline-indigo-400 disabled:opacity-40"
            >
              <PlusIcon size={14} />
            </button>
          </div>
          <div ref={v} className="min-h-0 flex-1 overflow-auto p-3">
            <div
              className="relative mx-auto"
              style={{
                width: k,
              }}
            >
              {f || F ? (
                <div className="flex aspect-[1/1.4] w-full items-center justify-center rounded-sm border border-dashed border-slate-700 text-xs text-slate-500">
                  Page image unavailable (source.pdf missing or unreadable) — text remains editable.
                </div>
              ) : P ? (
                <>
                  {I && (
                    <img
                      src={m}
                      alt=""
                      aria-hidden={!0}
                      draggable={!1}
                      className="block h-auto w-full select-none opacity-50"
                    />
                  )}
                  <img
                    src={P}
                    alt={`page ${n + 1}`}
                    draggable={!1}
                    onLoad={(e) => {
                      (h(P),
                        w({
                          width: e.currentTarget.naturalWidth,
                          height: e.currentTarget.naturalHeight,
                        }));
                    }}
                    onError={() => p(!0)}
                    className={
                      I ? `absolute inset-0 h-auto w-full select-none` : `block h-auto w-full select-none`
                    }
                  />
                </>
              ) : (
                <div className="aspect-[1/1.4] w-full rounded-sm border border-dashed border-slate-800" />
              )}
              {!I &&
                P &&
                d?.status === `done` &&
                d.lines.map((e) => {
                  let t = M.has(e.id),
                    r = i.has(e.id),
                    a = t ? void 0 : N.get(e.id);
                  return !t && !r && !a ? null : (
                    <div
                      title={e.text}
                      onClick={a ? () => l(a, n) : void 0}
                      className={`absolute border ${t ? `border-red-500/70 bg-red-500/15` : r ? `cursor-pointer border-indigo-400 bg-indigo-400/10` : `cursor-pointer border-transparent hover:border-indigo-400/60 hover:bg-indigo-400/10`}`}
                      style={{
                        left: `${e.bbox.x * 100}%`,
                        top: `${e.bbox.y * 100}%`,
                        width: `${e.bbox.w * 100}%`,
                        height: `${e.bbox.h * 100}%`,
                      }}
                      key={e.id}
                    >
                      {t && <div className="absolute left-0 top-1/2 h-px w-full bg-red-500/80" />}
                    </div>
                  );
                })}
              {!I &&
                P &&
                a
                  .filter((e) => e.pageIndex === n)
                  .map((e) => (
                    <div
                      title="Embedded image region"
                      className="pointer-events-none absolute border-2 border-emerald-500/70 bg-emerald-500/10"
                      style={{
                        left: `${e.rect.x * 100}%`,
                        top: `${e.rect.y * 100}%`,
                        width: `${e.rect.w * 100}%`,
                        height: `${e.rect.h * 100}%`,
                      }}
                      key={e.id}
                    />
                  ))}
            </div>
          </div>
        </div>
      )
    );
  },
  eg = 40,
  tg = (e) => Math.floor(e / 80),
  ng = (e) => Math.max(1, Math.ceil(e / 80)),
  rg = (e, t) => Math.max(0, Math.min(80, t - e * 80));
function ig(e, t) {
  let n = 0,
    r = 0;
  for (let [i, a] of t) a > 0 && ((n += a), (r += rg(i, e)));
  return r > 0 ? n / r : eg;
}
var ag = (e, t, n, r = ig(t, n)) => n.get(e) || rg(e, t) * r;
function og({ itemCount: e, scrollTop: t, viewportHeight: n, overscanPx: r, measured: i }) {
  if (e <= 400) return null;
  let a = ng(e),
    o = ig(e, i),
    s = t - r,
    c = t + n + r,
    l = a - 1,
    u = 0,
    d = 0;
  for (let t = 0; t < a; t++) {
    let n = d + ag(t, e, i, o);
    if ((n > s && d < c && (t < l && (l = t), t > u && (u = t)), d >= c)) break;
    d = n;
  }
  return l > u
    ? {
      first: a - 1,
      last: a - 1,
    }
    : {
      first: l,
      last: u,
    };
}
var sg = ({
  image: e,
  imageSrc: t,
  settingsRev: n,
  canMoveUp: r,
  canMoveDown: i,
  onMoveUp: a,
  onMoveDown: o,
  onDelete: s,
}) => {
  let { src: c } = Om(() => t(e.pageIndex), [t, e.pageIndex, n]),
    [l, u] = (0, React.useState)(0.72),
    d = e.rect;
  return (
    <div className="my-1 flex items-center gap-3 rounded-md border border-emerald-700/40 bg-slate-900 p-2">
      <div
        className="relative w-40 shrink-0 overflow-hidden rounded-sm border border-slate-700"
        style={{
          aspectRatio: `${(d.w / d.h) * l}`,
        }}
      >
        {c && (
          <img
            src={c}
            alt=""
            draggable={!1}
            onLoad={(e) => u(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight)}
            className="absolute max-w-none select-none"
            style={{
              width: `${100 / d.w}%`,
              left: `${-(d.x / d.w) * 100}%`,
              top: `${-(d.y / d.h) * 100}%`,
            }}
          />
        )}
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-2 text-xs text-slate-500">
        <ImageIcon size={14} className="shrink-0 text-emerald-500" />
        <span>Embedded image · p.{e.pageIndex + 1}</span>
      </div>
      <button
        title="Move up"
        aria-label="Move up"
        disabled={!r}
        onClick={a}
        className="rounded-sm p-1 text-slate-400 hover:bg-slate-800 disabled:opacity-40"
      >
        <ArrowUpIcon size={14} />
      </button>
      <button
        title="Move down"
        aria-label="Move down"
        disabled={!i}
        onClick={o}
        className="rounded-sm p-1 text-slate-400 hover:bg-slate-800 disabled:opacity-40"
      >
        <ArrowDownIcon size={14} />
      </button>
      <button
        title="Remove embedded image"
        aria-label="Remove embedded image"
        onClick={s}
        className="rounded-sm p-1 text-slate-400 hover:bg-slate-800 hover:text-red-400"
      >
        <TrashIcon size={14} />
      </button>
    </div>
  );
},
  cg = (e) => (e.length > 40 ? `${e.slice(0, 40)}…` : e || `(empty)`),
  lg = {
    bold: `font-bold`,
    italic: `italic`,
    underline: `underline`,
  },
  ug = (e, t) =>
    e.map((e, n) =>
      e.type === `text` ? (
        <React.Fragment key={`${t}${n}`}>{e.text}</React.Fragment>
      ) : (
        <span className={lg[e.kind]} key={`${t}${n}`}>
          {ug(e.children, `${t}${n}-`)}
        </span>
      ),
    ),
  dg = React.memo((e) => {
    let { items: t, chapterBreaks: n, focusedId: r, onFocus: i, highlightMatch: a, fontSize: o = 14 } = e,
      s = new Map(n.map((e) => [e.beforeParagraphId, e.title])),
      c = (0, React.useRef)(null),
      l = (0, React.useRef)(null),
      u = (0, React.useRef)(null),
      [d, f] = (0, React.useState)(null),
      [p, m] = (0, React.useState)({
        top: 0,
        viewport: 0,
      }),
      h = (0, React.useRef)(new Map()),
      g = (0, React.useRef)(new Map()),
      _ = (0, React.useRef)(null),
      v = (0, React.useRef)(null),
      y = og({
        itemCount: t.length,
        scrollTop: p.top,
        viewportHeight: p.viewport,
        overscanPx: 1200,
        measured: h.current,
      }),
      b = ig(t.length, h.current),
      x = (e) => {
        let t = e.currentTarget;
        m((e) =>
          e.top === t.scrollTop && e.viewport === t.clientHeight
            ? e
            : {
              top: t.scrollTop,
              viewport: t.clientHeight,
            },
        );
      };
    ((0, React.useLayoutEffect)(() => {
      let e = l.current;
      e &&
        m((t) =>
          t.viewport === e.clientHeight
            ? t
            : {
              ...t,
              viewport: e.clientHeight,
            },
        );
    }, [t.length]),
      (0, React.useLayoutEffect)(() => {
        let e = l.current;
        if (!e || v.current === o) return;
        let t = v.current === null;
        if (((v.current = o), t)) {
          e.style.setProperty(`--ocr-font-size`, `${o}px`);
          return;
        }
        let n = e.getBoundingClientRect().top,
          r = Array.from(e.querySelectorAll(`[data-para-id]`)).find(
            (e) => e.getBoundingClientRect().bottom > n,
          ),
          i = r?.getBoundingClientRect(),
          a = c.current,
          s = a ? a.scrollTop / (a.scrollHeight || 1) : 0;
        if ((e.style.setProperty(`--ocr-font-size`, `${o}px`), r && i)) {
          let e = i.top - n;
          _.current = {
            id: r.dataset.paraId,
            offset: e < 0 ? (e * r.getBoundingClientRect().height) / (i.height || 1) : e,
            passes: 0,
          };
        }
        (a && (a.scrollTop = s * a.scrollHeight),
          (S.current = null),
          h.current.clear(),
          g.current.clear(),
          m((e) => ({
            ...e,
          })));
      }, [o]),
      (0, React.useLayoutEffect)(() => {
        if (!y && !_.current) return;
        let e = l.current;
        if (!e) return;
        let t = e.getBoundingClientRect().top,
          n = 0;
        e.querySelectorAll(`[data-ocr-chunk]`).forEach((e) => {
          let r = Number(e.dataset.ocrChunk),
            i = e.offsetHeight,
            a = g.current.get(r);
          if (a !== void 0 && i !== a) {
            let r = e.getBoundingClientRect().top;
            r < t && (n += (i - a) * Math.min(1, (t - r) / (i || 1)));
          }
          (g.current.set(r, i), e.childElementCount > 0 && h.current.set(r, i));
        });
        let r = _.current;
        if (r) {
          let n = e.querySelector(`[data-para-id="${CSS.escape(r.id)}"]`);
          if (n) {
            let i = n.getBoundingClientRect().top - t - r.offset,
              a = e.scrollTop;
            ((e.scrollTop += i),
              r.passes++,
              (r.passes >= 6 || (r.passes > 1 && (Math.abs(i) < 1 || e.scrollTop === a))) &&
              (_.current = null),
              m((t) =>
                t.top === e.scrollTop && t.viewport === e.clientHeight
                  ? t
                  : {
                    top: e.scrollTop,
                    viewport: e.clientHeight,
                  },
              ));
          } else _.current = null;
        } else n !== 0 && (e.scrollTop += n);
      }));
    let S = (0, React.useRef)(null);
    ((0, React.useLayoutEffect)(() => {
      r &&
        (S.current = {
          id: r,
          lastPos: null,
          tries: 0,
        });
    }, [r]),
      (0, React.useLayoutEffect)(() => {
        a &&
          (S.current = {
            id: a.paragraphId,
            lastPos: null,
            tries: 0,
          });
      }, [a]),
      (0, React.useLayoutEffect)(() => {
        let e = S.current,
          t = l.current;
        if (!e || !t) return;
        let n = t.querySelector(`[data-para-id="${CSS.escape(e.id)}"]`);
        if (!n || e.tries >= 12) {
          S.current = null;
          return;
        }
        e.tries++;
        let r = t.getBoundingClientRect(),
          i = n.getBoundingClientRect(),
          a = i.top - r.top + t.scrollTop;
        e.lastPos !== null && Math.abs(a - e.lastPos) < 1
          ? (S.current = null)
          : ((e.lastPos = a),
            (i.top < r.top || i.bottom > r.bottom) &&
            n.scrollIntoView({
              block: `center`,
            }));
      }),
      (0, React.useEffect)(() => {
        c.current?.focus({
          preventScroll: !0,
        });
      }, [r]),
      (0, React.useEffect)(() => {
        if (!d) return;
        let e = (e) => {
          u.current && !u.current.contains(e.target) && f(null);
        };
        return (
          document.addEventListener(`mousedown`, e),
          () => document.removeEventListener(`mousedown`, e)
        );
      }, [d]),
      (0, React.useEffect)(() => {
        a && a.paragraphId === r && c.current && c.current.setSelectionRange(a.start, a.end);
      }, [a, r]));
    let C = (t, n, r) => {
      let i = c.current;
      if (!i) return;
      let a = Ea(n, i.selectionStart ?? 0, i.selectionEnd ?? 0, r);
      (e.onEditText(t, a.text),
        requestAnimationFrame(() => {
          let e = c.current;
          e && (e.focus(), e.setSelectionRange(a.selStart, a.selEnd));
        }));
    },
      w = [];
    {
      let e;
      for (let n of t) (w.push(e), n.type === `para` && (e = n.para));
    }
    let T = t.some((e) => e.type === `para`),
      E = new Set();
    for (let e of t)
      if (e.type === `para` && e.para.kind === `body`)
        for (let t of rh(e.para.text)) t.type === `marker` && E.add(t.ref);
    let D = (n, o) => {
      if (n.type === `image`)
        return (0, recoveredJsx.jsx)(
          sg,
          {
            image: n.image,
            imageSrc: e.imageSrc,
            settingsRev: e.settingsRev,
            canMoveUp: o > 0,
            canMoveDown: o < t.length - 1,
            onMoveUp: () => e.onMoveItem(n.image.id, `up`),
            onMoveDown: () => e.onMoveItem(n.image.id, `down`),
            onDelete: () => e.onDeleteImage(n.image.id),
          },
          n.image.id,
        );
      let l = n.para,
        p = w[o],
        m = p && p.sourcePage !== l.sourcePage,
        h = s.get(l.id),
        g = l.id === r;
      return (
        <React.Fragment key={l.id}>
          {h !== void 0 && (
            <div className="my-2 border-t-2 border-indigo-500/60 pt-1 text-xs font-semibold text-indigo-400">
              {`▼ `}
              {h}
            </div>
          )}
          {m && (
            <div className="my-1 flex items-center gap-2 text-[11px] text-slate-600">
              <div className="h-px flex-1 bg-slate-800" />
              {` p.`}
              {p.sourcePage + 1}
              {` → p.`}
              {l.sourcePage + 1}
              <button
                title="Join with previous paragraph (continuation across the page break)"
                aria-label="Join with previous paragraph on the boundary"
                onClick={() => e.onMergeWithPrevious(l.id)}
                className="hover:text-slate-300"
              >
                <Link2Icon size={12} />
              </button>
              <div className="h-px flex-1 bg-slate-800" />
            </div>
          )}
          {g ? (
            <div
              data-para-id={l.id}
              className={`rounded-md border ${Nh(l) ? `border-amber-400/70 bg-amber-400/10` : `border-indigo-500/60 bg-slate-900`}`}
            >
              {l.boundaryReview && !l.reviewed && (
                <div className="px-2 pt-1 text-[11px] text-amber-400">
                  Check paragraph boundaries against the page image.
                </div>
              )}
              <textarea
                ref={c}
                value={l.text}
                onChange={(t) => e.onEditText(l.id, t.target.value)}
                onKeyDown={(e) => {
                  if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
                  let t = e.key.toLowerCase(),
                    n = t === `b` ? `bold` : t === `i` ? `italic` : t === `u` ? `underline` : null;
                  n && (e.preventDefault(), C(l.id, l.text, n));
                }}
                rows={Math.max(2, Math.ceil(l.text.length / 80))}
                className={`block w-full resize-y bg-transparent p-2 leading-relaxed text-slate-200 outline-hidden ${l.kind === `body` ? `indent-[1.5em]` : ``}`}
                style={{
                  fontSize:
                    l.kind === `footnote`
                      ? `calc(var(--ocr-font-size, 14px) * 0.857142857)`
                      : `var(--ocr-font-size, 14px)`,
                  lineHeight: 1.625,
                }}
              />
              <div className="flex items-center gap-1 border-t border-slate-800 px-1 py-0.5 text-slate-400">
                <button
                  title="Merge with previous"
                  aria-label="Merge with previous"
                  onClick={() => e.onMergeWithPrevious(l.id)}
                  className="rounded-sm p-1 hover:bg-slate-800"
                >
                  <CornerUpLeftIcon size={14} />
                </button>
                <button
                  title="Move up"
                  aria-label="Move up"
                  disabled={o === 0}
                  onClick={() => e.onMoveItem(l.id, `up`)}
                  className="rounded-sm p-1 hover:bg-slate-800 disabled:opacity-40"
                >
                  <ArrowUpIcon size={14} />
                </button>
                <button
                  title="Move down"
                  aria-label="Move down"
                  disabled={o === t.length - 1}
                  onClick={() => e.onMoveItem(l.id, `down`)}
                  className="rounded-sm p-1 hover:bg-slate-800 disabled:opacity-40"
                >
                  <ArrowDownIcon size={14} />
                </button>
                <button
                  title="Split at cursor"
                  aria-label="Split at cursor"
                  onClick={() => {
                    let t = c.current;
                    t && e.onSplitAtCursor(l.id, t.selectionStart ?? 0);
                  }}
                  className="rounded-sm p-1 hover:bg-slate-800"
                >
                  <ScissorsIcon size={14} />
                </button>
                <button
                  title="Bold (⌘B)"
                  aria-label="Bold"
                  onClick={() => C(l.id, l.text, `bold`)}
                  className="rounded-sm p-1 hover:bg-slate-800"
                >
                  <LetterBIcon size={14} />
                </button>
                <button
                  title="Italic (⌘I)"
                  aria-label="Italic"
                  onClick={() => C(l.id, l.text, `italic`)}
                  className="rounded-sm p-1 hover:bg-slate-800"
                >
                  <ItalicIcon size={14} />
                </button>
                <button
                  title="Underline (⌘U)"
                  aria-label="Underline"
                  onClick={() => C(l.id, l.text, `underline`)}
                  className="rounded-sm p-1 hover:bg-slate-800"
                >
                  <UnderlineIcon size={14} />
                </button>
                <button
                  title={l.kind === `heading` ? `Make body text` : `Make heading`}
                  aria-label={l.kind === `heading` ? `Make body text` : `Make heading`}
                  onClick={() => e.onToggleHeading(l.id)}
                  className={`rounded-sm p-1 hover:bg-slate-800 ${l.kind === `heading` ? `text-indigo-400` : ``}`}
                >
                  <Heading2Icon size={14} />
                </button>
                <button
                  title={l.kind === `footnote` ? `Make body text` : `Make footnote`}
                  aria-label={l.kind === `footnote` ? `Make body text` : `Make footnote`}
                  onClick={() => e.onToggleFootnote(l.id)}
                  className={`rounded-sm p-1 hover:bg-slate-800 ${l.kind === `footnote` ? `text-indigo-400` : ``}`}
                >
                  <NotebookTextIcon size={14} />
                </button>
                {l.kind === `body` && e.footnotes.length > 0 && (
                  <div ref={u} className="relative">
                    <button
                      title="Insert footnote marker at cursor"
                      aria-label="Insert footnote marker at cursor"
                      onClick={() => {
                        let e = c.current;
                        f({
                          bodyId: l.id,
                          offset: e?.selectionStart ?? l.text.length,
                        });
                      }}
                      className={`rounded-sm p-1 hover:bg-slate-800 ${d?.bodyId === l.id ? `text-indigo-400` : ``}`}
                    >
                      <NotebookPenIcon size={14} />
                    </button>
                    {d && d.bodyId === l.id && (
                      <div className="absolute left-0 top-full z-20 mt-1 max-h-64 w-72 overflow-y-auto rounded-md border border-slate-700 bg-slate-900 p-1 shadow-lg">
                        <div className="px-2 py-1 text-[10px] uppercase tracking-wide text-slate-500">
                          Link a footnote
                        </div>
                        {[...e.footnotes]
                          .sort(
                            (e, t) =>
                              Math.abs(e.sourcePage - l.sourcePage) - Math.abs(t.sourcePage - l.sourcePage),
                          )
                          .map((t) => (
                            <button
                              onClick={() => {
                                (e.onInsertFootnoteMarker(l.id, d.offset, t.id), f(null));
                              }}
                              className="flex w-full items-start gap-2 rounded-sm px-2 py-1 text-left text-xs hover:bg-slate-800"
                              key={t.id}
                            >
                              <span className="shrink-0 text-[10px] text-slate-500">
                                p.{t.sourcePage + 1}
                              </span>
                              <span className="min-w-0 flex-1 text-slate-300">{cg(t.text)}</span>
                              {t.markerRef && (
                                <span className="shrink-0 text-[10px] text-indigo-400">{t.markerRef}</span>
                              )}
                            </button>
                          ))}
                        <button
                          onClick={() => f(null)}
                          className="mt-1 w-full rounded-sm px-2 py-1 text-center text-[11px] text-slate-500 hover:bg-slate-800"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {(() => {
                  let t = h !== void 0;
                  return (
                    <button
                      title={t ? `Remove chapter break` : `Start chapter here`}
                      aria-label={t ? `Remove chapter break` : `Start chapter here`}
                      onClick={() => e.onToggleChapterBreak(l.id)}
                      className={`rounded-sm p-1 hover:bg-slate-800 ${t ? `text-indigo-400` : ``}`}
                    >
                      {t ? <BookmarkMinusIcon size={14} /> : <BookmarkPlusIcon size={14} />}
                    </button>
                  );
                })()}
                {Nh(l) && (
                  <button
                    title="Mark as reviewed (text and paragraph boundaries look correct)"
                    aria-label="Mark as reviewed"
                    onClick={() => e.onMarkReviewed(l.id)}
                    className="rounded-sm p-1 text-amber-400 hover:bg-slate-800"
                  >
                    <CheckIcon size={14} />
                  </button>
                )}
                {l.joinedAcrossPage && (
                  <span title="Auto-joined across a page break" className="text-emerald-500">
                    <Link2OffIcon size={14} />
                  </span>
                )}
                <span className="ml-auto text-[10px] text-slate-600">
                  p.{l.sourcePage + 1}
                  {` · conf `}
                  {Math.round(l.minConfidence * 100)}%
                </span>
                <button
                  title="Delete paragraph"
                  aria-label="Delete paragraph"
                  onClick={() => e.onDelete(l.id)}
                  className="rounded-sm p-1 hover:bg-slate-800 hover:text-red-400"
                >
                  <TrashIcon size={14} />
                </button>
              </div>
            </div>
          ) : (
            <p
              data-para-id={l.id}
              title={
                l.boundaryReview && !l.reviewed
                  ? `Check paragraph boundaries against the page image`
                  : void 0
              }
              onClick={() => i(l.id, Cr(l.sourceLineIds[0] ?? `p${l.sourcePage}-l0`))}
              className={[
                `cursor-text rounded-sm px-2 py-1`,
                l.kind === `heading`
                  ? `text-center font-semibold text-slate-100`
                  : l.kind === `footnote`
                    ? `italic text-slate-400`
                    : `indent-[1.5em] text-slate-300`,
                Nh(l)
                  ? `border-l-2 border-amber-400 bg-amber-400/15 hover:bg-amber-400/25`
                  : `hover:bg-slate-900`,
              ].join(` `)}
              style={{
                fontSize:
                  l.kind === `footnote`
                    ? `calc(var(--ocr-font-size, 14px) * 0.857142857)`
                    : `var(--ocr-font-size, 14px)`,
                lineHeight: 1.625,
              }}
            >
              {l.kind === `footnote` && (
                <span className="mr-1.5 inline-flex items-center gap-1 rounded-sm bg-slate-800 px-1 py-0.5 text-[10px] not-italic text-slate-500">
                  เชิงอรรถ{l.markerRef && <span className="text-indigo-400">{l.markerRef}</span>}
                  {!(l.markerRef && E.has(l.markerRef)) && (
                    <span className="text-slate-600" title="No marker placed — appends at page end">
                      · ท้ายหน้า
                    </span>
                  )}
                </span>
              )}
              {(() => {
                if (!l.text) return <span className="italic text-slate-600">(empty)</span>;
                let e = a;
                return e && e.paragraphId === l.id && e.end <= l.text.length && e.start < e.end ? (
                  <>
                    {l.text.slice(0, e.start)}
                    <mark className="rounded-xs bg-amber-400/40 text-inherit">
                      {l.text.slice(e.start, e.end)}
                    </mark>
                    {l.text.slice(e.end)}
                  </>
                ) : (
                  rh(l.text).map((e, t) =>
                    e.type === `text` ? (
                      <React.Fragment key={t}>{ug(ba(e.text), `${t}-`)}</React.Fragment>
                    ) : (
                      <sup className="mx-0.5 text-[0.7em] font-semibold text-indigo-400" key={t}>
                        [*]
                      </sup>
                    ),
                  )
                );
              })()}
            </p>
          )}
        </React.Fragment>
      );
    },
      O = new Set();
    if (y)
      for (let e of [r, a?.paragraphId, _.current?.id]) {
        if (!e) continue;
        let n = t.findIndex((t) => t.type === `para` && t.para.id === e);
        n >= 0 && O.add(tg(n));
      }
    return (
      <div
        ref={l}
        onScroll={x}
        style={{
          overflowAnchor: `none`,
        }}
        className="flex min-w-0 flex-1 flex-col overflow-y-auto bg-slate-950 px-4 py-3"
      >
        {!T && <p className="m-auto text-sm text-slate-500">Run OCR to see text here.</p>}
        {y
          ? Array.from(
            {
              length: Math.ceil(t.length / 80),
            },
            (e, n) => {
              if (!((n >= y.first && n <= y.last) || O.has(n)))
                return (
                  <div
                    data-ocr-chunk={n}
                    className="shrink-0"
                    style={{
                      height: ag(n, t.length, h.current, b),
                    }}
                    key={n}
                  />
                );
              let r = n * 80;
              return (
                <div data-ocr-chunk={n} className="shrink-0" key={n}>
                  {t.slice(r, r + 80).map((e, t) => D(e, r + t))}
                </div>
              );
            },
          )
          : t.map((e, t) => D(e, t))}
      </div>
    );
  }),
  OcrChapterList = ({
    paragraphs: e,
    chapterBreaks: t,
    chapters: n,
    onJumpTo: r,
    onRemoveBreak: i,
    onRenameBreak: a,
    onOpenSplit: o,
    onAutoDetectChapters: s,
    onOpenSendToBook: c,
  }) => {
    let [l, u] = (0, React.useState)(null),
      [d, f] = (0, React.useState)(``),
      p = (e) => {
        (a(e, d), u(null));
      };
    return (
      <footer
        className="flex items-center gap-2 border-t border-slate-800 bg-slate-900 px-3 pt-2"
        style={{
          paddingBottom: `calc(0.5rem + env(safe-area-inset-bottom))`,
        }}
      >
        <button
          onClick={o}
          className="flex shrink-0 items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700"
        >
          <ScissorsIcon size={13} />
          {` Split chapters…`}
        </button>
        <button
          onClick={s}
          title="Detect chapters from headings"
          className="flex shrink-0 items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1.5 text-xs text-slate-300 hover:bg-slate-700"
        >
          <WandSparklesIcon size={13} />
          {` Auto`}
        </button>
        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto">
          {e.length > 0 &&
            n.map((e, n) => {
              let a = e.items.find((e) => e.type === `para`)?.para;
              if (!a) return null;
              let o = t.some((e) => e.beforeParagraphId === a.id);
              return (
                <span
                  className="flex shrink-0 items-center gap-1 rounded-full bg-slate-800 py-1 pl-3 pr-1 text-xs text-slate-300"
                  key={`${a.id}-${n}`}
                >
                  {o && l === a.id ? (
                    <input
                      autoFocus={!0}
                      value={d}
                      onChange={(e) => f(e.target.value)}
                      onBlur={() => p(a.id)}
                      onKeyDown={(e) => {
                        (e.key === `Enter` && (e.preventDefault(), p(a.id)), e.key === `Escape` && u(null));
                      }}
                      className="w-32 rounded-sm bg-slate-700 px-1 text-xs text-slate-100 outline-hidden"
                    />
                  ) : (
                    <button
                      onClick={() => r(a.id, a.sourcePage)}
                      onDoubleClick={
                        o
                          ? () => {
                            (f(e.title), u(a.id));
                          }
                          : void 0
                      }
                      className="hover:text-white"
                      title={o ? e.title + ` (Double-click to rename)` : e.title}
                    >
                      {n + 1}
                      {`. `}
                      {e.title.length > 24 ? `${e.title.slice(0, 24)}…` : e.title}
                      <span className="ml-1 text-slate-500">
                        ({e.items.filter((e) => e.type === `para`).length})
                      </span>
                    </button>
                  )}
                  {o ? (
                    <button
                      onClick={() => i(a.id)}
                      title="Remove this chapter break"
                      className="rounded-full p-0.5 text-slate-500 hover:text-red-400"
                    >
                      <XIcon size={12} />
                    </button>
                  ) : (
                    <span className="w-1" />
                  )}
                </span>
              );
            })}
        </div>
        <button
          onClick={c}
          disabled={e.length === 0}
          className="flex shrink-0 items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
        >
          <BookUp2Icon size={13} />
          {` Send to Book (`}
          {n.length})
        </button>
      </footer>
    );
  },
  OcrSplitChapterModal = ({ isOpen: e, onClose: t, onSplit: n, paragraphs: r }) => {
    let [i, a] = (0, React.useState)(`^(ตอนที่ .*)`),
      [o, s] = (0, React.useState)(!1),
      [c, l] = (0, React.useState)(!1),
      [u, d] = (0, React.useState)({
        headingFormat: `<h1>$1</h1>`,
        titleFormat: `$1`,
      }),
      {
        count: f,
        previews: p,
        error: m,
      } = (0, React.useMemo)(() => {
        let t = 0,
          n,
          a = [];
        if (!e)
          return {
            count: t,
            previews: a,
            error: n,
          };
        try {
          let e = new RegExp(i);
          for (let i of r) {
            let r = e.exec(i.text);
            if (r && (t++, c && !n))
              try {
                let e = Oa(r, u, `ocr`);
                a.length < 3 && a.push(e);
              } catch (e) {
                n = e instanceof Error ? e.message : String(e);
              }
          }
        } catch (e) {
          n = e instanceof Error ? e.message : String(e);
        }
        return {
          count: t,
          previews: a,
          error: n,
        };
      }, [e, r, i, c, u]);
    return e ? (
      <>
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ocr-split-title"
            className="max-h-[90dvh] w-full max-w-2xl flex flex-col rounded-lg border border-slate-700 bg-slate-800 p-6 shadow-xl"
          >
            <div className="mb-4 flex shrink-0 items-center justify-between">
              <h2 id="ocr-split-title" className="text-xl font-semibold text-slate-100">
                Split into Chapters
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => s(!0)}
                  className="flex items-center gap-1.5 rounded-md bg-indigo-500/10 px-2.5 py-1.5 text-xs font-medium text-indigo-400 hover:bg-indigo-500/20"
                >
                  <BookOpenIcon size={14} />
                  {` Saved`}
                </button>
                <button
                  onClick={t}
                  aria-label="Close split chapters dialog"
                  className="ml-2 text-slate-400 hover:text-white"
                >
                  <XIcon size={24} />
                </button>
              </div>
            </div>
            <div className="min-h-0 overflow-y-auto">
              <label htmlFor="ocr-split-pattern" className="mb-1 block text-sm font-medium text-slate-300">
                Paragraph regex{!c && ` (capture group 1 = title)`}
              </label>
              <textarea
                id="ocr-split-pattern"
                value={i}
                onChange={(e) => a(e.target.value)}
                rows={3}
                spellCheck={!1}
                className="w-full resize-y rounded-md border border-slate-600 bg-slate-900 px-3 py-2 font-mono text-sm text-slate-200"
              />
              <p className="mb-3 mt-2 text-xs text-slate-500">
                Matches the first occurrence in each paragraph. Existing breaks will be replaced; OCR text
                stays unchanged.
              </p>
              {(0, recoveredJsx.jsx)(ma, {
                enabled: c,
                onEnabledChange: l,
                formats: u,
                onFormatsChange: d,
                previews: p,
                matchCount: f,
                error: m,
                source: `ocr`,
              })}
            </div>
            <div className="mt-4 flex shrink-0 justify-end gap-2">
              <button onClick={t} className="rounded-md px-3 py-2 text-sm text-slate-400 hover:text-white">
                Cancel
              </button>
              <button
                onClick={() => {
                  (n(i, c ? u : void 0), t());
                }}
                disabled={!!m || f === 0}
                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                Split
              </button>
            </div>
          </div>
        </div>
        <ProjectPickerModal
          isOpen={o}
          onClose={() => s(!1)}
          onSelect={(e) => {
            (a(e), s(!1));
          }}
          mode="split"
        />
      </>
    ) : null;
  },
  OcrSendToBookModal = ({ isOpen: e, defaultTitle: t, chapterCount: n, onClose: r, onConfirm: i }) => {
    let [a, o] = (0, React.useState)(t),
      [s, c] = (0, React.useState)(`new`),
      [l, u] = (0, React.useState)([]),
      [d, f] = (0, React.useState)(``);
    return (
      (0, React.useEffect)(() => {
        e &&
          (o(t),
            projectLibrary.list().then((e) => {
              (u(e), f(e[0]?.id ?? ``));
            }));
      }, [e, t]),
      e ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg border border-slate-700 bg-slate-800 p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-100">
                {`Send `}
                {n}
                {` chapter(s) to Book`}
              </h2>
              <button onClick={r} className="text-slate-400 hover:text-white">
                <XIcon size={24} />
              </button>
            </div>
            <label className="flex items-center gap-2 py-1 text-sm text-slate-300">
              <input type="radio" checked={s === `new`} onChange={() => c(`new`)} />
              {` Create a new book`}
            </label>
            {s === `new` && (
              <input
                value={a}
                onChange={(e) => o(e.target.value)}
                placeholder="Book title"
                className="mb-2 ml-6 w-[calc(100%-1.5rem)] rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-200"
              />
            )}
            <label className="flex items-center gap-2 py-1 text-sm text-slate-300">
              <input
                type="radio"
                checked={s === `append`}
                onChange={() => c(`append`)}
                disabled={l.length === 0}
              />
              Append to an existing book
            </label>
            {s === `append` && (
              <select
                value={d}
                onChange={(e) => f(e.target.value)}
                className="mb-2 ml-6 w-[calc(100%-1.5rem)] rounded-md border border-slate-600 bg-slate-900 px-3 py-2 text-sm text-slate-200"
              >
                {l.map((e) => (
                  <option value={e.id} key={e.id}>
                    {e.name}
                  </option>
                ))}
              </select>
            )}
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={r} className="rounded-md px-3 py-2 text-sm text-slate-400 hover:text-white">
                Cancel
              </button>
              <button
                onClick={() =>
                  i(
                    a.trim() || t,
                    s === `new`
                      ? {
                        mode: `new`,
                      }
                      : {
                        mode: `append`,
                        projectId: d,
                      },
                  )
                }
                disabled={s === `append` && !d}
                className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      ) : null
    );
  },
  hg = 0.01,
  OcrCropModal = ({ isOpen: e, src: t, error: n = !1, pageNumber: r, onClose: i, onConfirm: a }) => {
    let o = (0, React.useRef)(null),
      s = (0, React.useRef)(null),
      [c, l] = (0, React.useState)(null),
      [u, d] = (0, React.useState)(null);
    (0, React.useEffect)(() => {
      e && (d(null), l(null), s.current?.focus());
    }, [e]);
    let f = (0, React.useCallback)((e) => {
      let t = o.current.getBoundingClientRect();
      return {
        x: Math.min(1, Math.max(0, (e.clientX - t.left) / t.width)),
        y: Math.min(1, Math.max(0, (e.clientY - t.top) / t.height)),
      };
    }, []);
    if (!e) return null;
    let p = (e) => {
      if (!t || n) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      let r = f(e);
      (l(r),
        d({
          x: r.x,
          y: r.y,
          w: 0,
          h: 0,
        }));
    },
      m = (e) => {
        if (!c) return;
        let t = f(e);
        d({
          x: Math.min(c.x, t.x),
          y: Math.min(c.y, t.y),
          w: Math.abs(t.x - c.x),
          h: Math.abs(t.y - c.y),
        });
      },
      h = () => l(null),
      g = !!u && u.w >= hg && u.h >= hg && !!t && !n;
    return (
      <div
        ref={s}
        className="fixed inset-0 z-50 flex flex-col bg-black/70 p-4 pt-[calc(1rem_+_env(safe-area-inset-top))] pb-[calc(1rem_+_env(safe-area-inset-bottom))]"
        tabIndex={-1}
        onKeyDown={(e) => {
          e.key === `Escape` && i();
        }}
      >
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between pb-2">
          <h2 className="text-sm font-semibold text-slate-100">
            {`Embed image — drag to select a region (page `}
            {r})
          </h2>
          <button onClick={i} aria-label="Close" className="text-slate-400 hover:text-white">
            <XIcon size={20} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-auto">
          <div
            ref={o}
            className="relative mx-auto w-full max-w-3xl cursor-crosshair touch-none select-none overflow-hidden"
            onPointerDown={p}
            onPointerMove={m}
            onPointerUp={h}
            onPointerCancel={h}
          >
            {n ? (
              <div className="flex aspect-[1/1.4] w-full items-center justify-center rounded-sm border border-dashed border-slate-700 text-xs text-slate-500">
                Page image unavailable — close and retry.
              </div>
            ) : t ? (
              <img src={t} alt={`page ${r}`} draggable={!1} className="block h-auto w-full" />
            ) : (
              <div className="aspect-[1/1.4] w-full rounded-sm border border-dashed border-slate-800" />
            )}
            {u && (
              <div
                className="pointer-events-none absolute border-2 border-emerald-400"
                style={{
                  left: `${u.x * 100}%`,
                  top: `${u.y * 100}%`,
                  width: `${u.w * 100}%`,
                  height: `${u.h * 100}%`,
                  boxShadow: `0 0 0 9999px rgba(0,0,0,0.55)`,
                }}
              />
            )}
          </div>
        </div>
        <div className="mx-auto flex w-full max-w-3xl items-center justify-end gap-2 pt-3">
          <button
            onClick={i}
            className="rounded-md bg-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-600"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              u && g && a(u);
            }}
            disabled={!g}
            className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            Embed image
          </button>
        </div>
      </div>
    );
  };
function _g(e, t) {
  let n = new Set(),
    r = [];
  for (let i of e.split(`,`)) {
    let e = i.trim();
    if (!e) continue;
    let a = /^(\d+)$/.exec(e);
    if (a) {
      vg(n, Number(a[1]), t);
      continue;
    }
    let o = /^(\d+)\s*-\s*(\d+)$/.exec(e);
    if (o) {
      let e = Math.min(Number(o[1]), Number(o[2])),
        r = Math.max(Number(o[1]), Number(o[2]));
      for (let i = e; i <= r; i++) vg(n, i, t);
    } else r.push(e);
  }
  return {
    pages: n,
    invalid: r,
  };
}
function vg(e, t, n) {
  t >= 1 && t <= n && e.add(t);
}
function yg(e, t, n, r) {
  return t.has(e) ? `skip` : !n && r.has(e - 1) ? `done` : null;
}
var bg = (e, t, n) => Math.max(t, Math.min(n, e)),
  OcrPageThumbnail = ({ page0: e, alt: t, srcForPage: n }) => {
    let { src: r } = Om(() => n(e), [n, e]);
    return r ? <img src={r} alt={t} className="h-full w-full object-cover" /> : null;
  },
  Sg = (e) => {
    let t = (0, React.useRef)(null),
      [n, r] = (0, React.useState)(!1);
    return (
      (0, React.useEffect)(() => {
        let e = new IntersectionObserver(([e]) => r(e.isIntersecting));
        return (e.observe(t.current), () => e.disconnect());
      }, []),
      (
        <div ref={t} className="h-full w-full">
          {n && <OcrPageThumbnail {...e} />}
        </div>
      )
    );
  },
  OcrPageRangeModal = ({
    isOpen: e,
    pageCount: t,
    doneIndexes: n,
    srcForPage: r,
    onClose: i,
    onConfirm: a,
  }) => {
    let o = (0, React.useRef)(null),
      [s, c] = (0, React.useState)(1),
      [l, u] = (0, React.useState)(t),
      [d, f] = (0, React.useState)(``),
      [p, m] = (0, React.useState)(!0);
    if (
      ((0, React.useEffect)(() => {
        e && (c(1), u(t), f(``), m(!0), o.current?.focus());
      }, [e, t]),
        !e)
    )
      return null;
    let h = (e) => {
      let n = bg(e, 1, t);
      (c(n), n > l && u(n));
    },
      g = (e) => {
        let n = bg(e, 1, t);
        (u(n), n < s && c(n));
      },
      { pages: _, invalid: v } = _g(d, t),
      y = [];
    for (let e = s; e <= l; e++) y.push(e);
    let b = y.filter((e) => yg(e, _, p, n) === null),
      x = (e) => (e === 1 ? `` : `s`);
    return (
      <div
        ref={o}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        tabIndex={-1}
        onKeyDown={(e) => {
          e.key === `Escape` && i();
        }}
      >
        <div className="flex max-h-full w-full max-w-3xl flex-col overflow-hidden rounded-lg bg-slate-900 shadow-xl">
          <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-4 py-3">
            <h2 className="text-sm font-semibold text-slate-100">
              {`OCR page range (of `}
              {t}
              {` pages)`}
            </h2>
            <button onClick={i} aria-label="Close" className="text-slate-400 hover:text-white">
              <XIcon size={20} />
            </button>
          </div>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
            <div>
              <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
                <label className="flex items-center gap-1">
                  Begin
                  <input
                    type="number"
                    min={1}
                    max={t}
                    value={s}
                    onChange={(e) => h(Number(e.target.value))}
                    className="w-16 rounded-sm bg-slate-800 px-1.5 py-1 text-right text-slate-200"
                  />
                </label>
                <label className="flex items-center gap-1">
                  End
                  <input
                    type="number"
                    min={1}
                    max={t}
                    value={l}
                    onChange={(e) => g(Number(e.target.value))}
                    className="w-16 rounded-sm bg-slate-800 px-1.5 py-1 text-right text-slate-200"
                  />
                </label>
              </div>
              <div className="dual-range">
                <input type="range" min={1} max={t} value={s} onChange={(e) => h(Number(e.target.value))} />
                <input type="range" min={1} max={t} value={l} onChange={(e) => g(Number(e.target.value))} />
              </div>
            </div>
            <div>
              <label className="block text-xs text-slate-400">
                Skip pages
                <input
                  value={d}
                  onChange={(e) => f(e.target.value)}
                  placeholder="e.g. 5, 12-14"
                  className="mt-1 w-full rounded-sm bg-slate-800 px-2 py-1 text-sm text-slate-200"
                />
              </label>
              {v.length > 0 && (
                <p className="mt-1 text-[11px] text-amber-400">
                  {`Couldn't read: `}
                  {v.join(`, `)}
                </p>
              )}
            </div>
            <label className="flex items-center gap-2 text-xs text-slate-300">
              <input type="checkbox" checked={p} onChange={(e) => m(e.target.checked)} />
              Include pages already OCR'd
            </label>
            <div className="flex gap-2 overflow-x-auto rounded-sm border border-slate-800 bg-slate-950 p-2">
              {y.map((e) => {
                let t = yg(e, _, p, n),
                  i = n.has(e - 1);
                return (
                  <div className="shrink-0 text-center" key={e}>
                    <div
                      className={`relative h-28 w-20 overflow-hidden rounded-sm border border-slate-700 bg-slate-800 ${t ? `opacity-30` : ``}`}
                    >
                      <Sg page0={e - 1} alt={`page ${e}`} srcForPage={r} />
                      {t && (
                        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                          <div className="h-0.5 w-[140%] rotate-[-20deg] bg-red-400/80" />
                        </div>
                      )}
                      {i && (
                        <span className="absolute right-0.5 top-0.5 rounded-sm bg-emerald-600 px-1 text-[9px] text-white">
                          ✓
                        </span>
                      )}
                    </div>
                    <span
                      className={`mt-0.5 block text-[10px] ${t ? `text-slate-600 line-through` : `text-slate-400`}`}
                    >
                      {e}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="flex shrink-0 items-center justify-between gap-2 border-t border-slate-800 px-4 py-3">
            <span className="text-xs text-slate-400">
              {`Will OCR `}
              {b.length}
              {` page`}
              {x(b.length)}
            </span>
            <div className="flex gap-2">
              <button
                onClick={i}
                className="rounded-md bg-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:bg-slate-600"
              >
                Cancel
              </button>
              <button
                onClick={() => a(b.map((e) => e - 1))}
                disabled={b.length === 0}
                className="rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {`OCR `}
                {b.length}
                {` page`}
                {x(b.length)}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  },
  wg = (e) =>
    new Date(e).toLocaleTimeString([], {
      hour: `2-digit`,
      minute: `2-digit`,
    }),
  Tg = ({ entries: e, currentIndex: t, onJumpTo: n, onClose: r }) => (
    <aside className="fixed inset-y-0 right-0 z-40 flex w-64 shrink-0 flex-col border-l border-slate-800 bg-slate-900 pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)] md:static md:z-auto md:pt-0 md:pb-0">
      <div className="flex items-center justify-between border-b border-slate-800 px-3 py-2">
        <span className="text-sm font-medium text-slate-200">History</span>
        <button
          onClick={r}
          aria-label="Close history"
          className="rounded-sm p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
        >
          <XIcon size={16} />
        </button>
      </div>
      <ol className="min-h-0 flex-1 overflow-y-auto py-1">
        {e
          .map((e, t) => ({
            entry: e,
            i: t,
          }))
          .reverse()
          .map(({ entry: e, i: r }) => {
            let i = r === t;
            return (
              <li key={e.id}>
                <button
                  onClick={() => n(r)}
                  aria-current={i ? !0 : void 0}
                  className={[
                    `flex w-full items-center justify-between gap-2 px-3 py-1.5 text-left text-sm`,
                    i
                      ? `bg-indigo-500/20 text-indigo-200`
                      : r > t
                        ? `text-slate-500 hover:bg-slate-800`
                        : `text-slate-300 hover:bg-slate-800`,
                  ].join(` `)}
                >
                  <span className="truncate">{e.label}</span>
                  <span className="shrink-0 text-[10px] text-slate-600">{i ? `current` : wg(e.at)}</span>
                </button>
              </li>
            );
          })}
      </ol>
    </aside>
  ),
  OcrImportConflictModal = ({ isOpen: e, projectName: t, onReplace: n, onKeepBoth: r, onCancel: i }) =>
    e ? (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={i}>
        <div
          className="w-full max-w-md rounded-lg border border-slate-700 bg-slate-800 p-5 shadow-xl animate-in fade-in zoom-in-95"
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Import conflict"
        >
          <div className="mb-2 flex items-center gap-2 text-amber-400">
            <TriangleExclamationPointIcon size={18} />
            <h3 className="text-base font-semibold text-slate-100">Project already exists</h3>
          </div>
          <p className="mb-4 text-sm text-slate-300">
            "{t}" matches a project already on this device. Replace it with the imported version, or keep
            both?
          </p>
          <div className="flex flex-wrap justify-end gap-2">
            <button onClick={i} className="rounded-md px-3 py-1.5 text-sm text-slate-400 hover:text-white">
              Cancel
            </button>
            <button
              onClick={r}
              className="rounded-md border border-slate-600 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-700"
            >
              Keep both
            </button>
            <button
              onClick={n}
              className="rounded-md bg-red-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-500"
            >
              Replace
            </button>
          </div>
        </div>
      </div>
    ) : null,
  Dg = (e, ...t) =>
    t.every((t) => e.pages[t]?.edited)
      ? e
      : {
        ...e,
        pages: e.pages.map((e) =>
          t.includes(e.index)
            ? {
              ...e,
              edited: !0,
            }
            : e,
        ),
      },
  Og = (e) => {
    if (!e) return ``;
    let t = e.linked.filter((t) => t !== e.page).map((e) => e + 1),
      n =
        t.length === 0
          ? ``
          : ` Page${t.length > 1 ? `s` : ``} ${t.join(`, `)} share${t.length > 1 ? `` : `s`} a paragraph with it, so ${t.length > 1 ? `their` : `its`} edits are replaced too.`;
    return `Page ${e.page + 1} has your edits. Re-OCR replaces them with freshly recognized text.${n} You can undo this afterwards.`;
  },
  OcrStudio = ({
    capabilities: e,
    licenseStatus: t,
    onRefreshLicense: n,
    onOpenLicense: r,
    licenseModalOpen: i,
    onBackToBook: a,
    onSendToBook: o,
    showToast: s,
    initialProjectId: c,
    textSize: l = 14,
    onTextSizeChange: u,
  }) => {
    let [d, f] = (0, React.useState)({
      metas: [],
      project: null,
      running: !1,
      focusedParagraphId: null,
      settingsRev: 0,
      viewedPage: 0,
      splitOpen: !1,
      sendOpen: !1,
      findOpen: !1,
      findHighlight: null,
      cropOpen: !1,
      rangeOpen: !1,
      historyOpen: !1,
      resetConfirmOpen: !1,
      reOcrAllConfirmOpen: !1,
      reOcrPageConfirm: null,
      deleteConfirmId: null,
      importPending: null,
    }),
      m = (0, React.useRef)(d);
    (0, React.useEffect)(() => {
      m.current = d;
    }, [d]);
    let h = (0, React.useRef)(null),
      [g, _] = (0, React.useState)(null),
      v = (0, React.useRef)({
        onRefreshLicense: n,
        onOpenLicense: r,
        showToast: s,
      });
    v.current = {
      onRefreshLicense: n,
      onOpenLicense: r,
      showToast: s,
    };
    let y = (0, React.useCallback)((e) => {
      h.current === e &&
        ((h.current = null),
          e.confirm?.(!1),
          (e.confirm = void 0),
          (m.current = {
            ...m.current,
            running: !1,
          }),
          f((e) => ({
            ...e,
            running: !1,
          })),
          _(null));
    }, []),
      b = (0, React.useRef)(!1);
    (0, React.useEffect)(() => {
      b.current ||
        ((b.current = !0), t?.kind !== `licensed` && t?.kind !== `not_applicable` && n().catch(() => { }));
    }, [t, n]);
    let [x, S] = (0, React.useState)(`text`),
      C = (0, React.useRef)(!1),
      w = (0, React.useCallback)(async () => {
        let e = await Dm.list();
        f((t) => ({
          ...t,
          metas: e,
        }));
      }, []);
    (0, React.useEffect)(() => {
      w();
    }, [w]);
    let E = (0, React.useCallback)((e, t = {}) => {
      let n = Date.now();
      f((r) => {
        if (!r.project) return r;
        let i = e(r.project);
        if (t.rebuild) {
          let e = Ph(i);
          i = {
            ...i,
            paragraphs: e,
            chapterBreaks: Vh(i.paragraphs, e, i.chapterBreaks),
          };
        }
        return i === r.project
          ? r
          : (t.history &&
            i.history &&
            (i = {
              ...i,
              history: rm(i.history, {
                id: crypto.randomUUID(),
                label: t.history.label,
                at: n,
                coalesceKey: t.history.coalesceKey,
                snapshot: em(i),
              }),
            }),
            (C.current = !0),
          {
            ...r,
            project: i,
          });
      });
    }, []),
      D = (0, React.useCallback)((e) => {
        f((t) => {
          if (!t.project?.history) return t;
          let { history: n, snapshot: r } = e(t.project.history);
          if (n.index === t.project.history.index) return t;
          let i = tm(t.project, r);
          return (
            (C.current = !0),
            {
              ...t,
              project: {
                ...i,
                history: n,
              },
              findHighlight: null,
              settingsRev: t.settingsRev + 1,
            }
          );
        });
      }, []),
      O = (0, React.useCallback)(() => D(sm), [D]),
      k = (0, React.useCallback)(() => D(cm), [D]),
      A = (0, React.useCallback)((e) => D((t) => lm(t, e)), [D]);
    (0, React.useEffect)(() => {
      d.running || (C.current && d.project && ((C.current = !1), Dm.saveDebounced(d.project)));
    }, [d.project, d.running]);
    let j = (0, React.useRef)(null);
    j.current ||= new Am(
      (e) => {
        let t = new Map(e.filter((e) => e.projectId === m.current.project?.id).map((e) => [e.pageIndex, e]));
        if (t.size === 0) return;
        let n = new Map([...t].map(([e, t]) => [e, t.lines])),
          r = h.current,
          i = new Set(r?.projectId === m.current.project?.id ? (r?.resetEdits ?? []) : []),
          a = [...i].some((e) => t.has(e)),
          o = a
            ? `Re-OCR page ${[...i]
              .filter((e) => t.has(e))
              .map((e) => e + 1)
              .join(`, `)}`
            : ``;
        E((e) => Rh(e, n, i).project, {
          rebuild: !0,
          history: a
            ? {
              label: o,
            }
            : null,
        });
      },
      () => km(m.current.project?.pageCount ?? 0),
    );
    let M = j.current;
    ((0, React.useEffect)(() => {
      let e = !1,
        t = [];
      return (
        Cs.onPageDone((e) => {
          m.current.project?.id === e.projectId && M.add(e);
        }).then((n) => {
          e ? n() : t.push(n);
        }),
        Cs.onPageFailed((e) => {
          m.current.project?.id === e.projectId &&
            E((t) => ({
              ...t,
              pages: t.pages.map((t) =>
                t.index === e.pageIndex
                  ? {
                    ...t,
                    status: `failed`,
                  }
                  : t,
              ),
            }));
        }).then((n) => {
          e ? n() : t.push(n);
        }),
        Cs.onRunDone((e) => {
          let t = h.current;
          if (!t?.dispatched || t.projectId !== e.projectId || m.current.project?.id !== e.projectId) return;
          (M.flushNow(), y(t));
          let n = v.current;
          e.blocked
            ? (n.showToast(e.blocked.message), n.onOpenLicense(), n.onRefreshLicense().catch(() => { }))
            : e.failed.length
              ? n.showToast(`OCR finished — ${e.failed.length} page(s) failed`)
              : e.cancelled || n.showToast(`OCR complete`);
        }).then((n) => {
          e ? n() : t.push(n);
        }),
        () => {
          let n = h.current;
          ((h.current = null),
            n?.confirm?.(!1),
            Cs.cancel().catch(() => { }),
            (e = !0),
            t.forEach((e) => e()),
            M.clear());
        }
      );
    }, [E, M, y]),
      (0, React.useEffect)(() => {
        let e = (e) => {
          if (i) return;
          let t = m.current.project;
          if (!t || !(e.metaKey || e.ctrlKey)) return;
          let n = e.key.toLowerCase();
          if (n === `f`)
            (e.preventDefault(),
              f((e) => ({
                ...e,
                findOpen: !0,
              })));
          else if (n === `z`) {
            let n = t.history;
            if (!n) return;
            (e.preventDefault(), e.shiftKey ? am(n) && k() : im(n) && O());
          }
        };
        return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
      }, [O, k, i]));
    let N = (0, React.useCallback)(async () => {
      try {
        let e = await Cs.pickPdf();
        if (!e) return;
        let t = await Dm.create(e.source, e.name);
        f((e) => ({
          ...e,
          project: t,
          focusedParagraphId: null,
          viewedPage: 0,
        }));
      } catch (e) {
        s(`Could not open PDF: ${e instanceof Error ? e.message : String(e)}`);
      }
    }, [s]),
      P = (0, React.useCallback)(
        async (e) => {
          try {
            let t = await Dm.load(e);
            f((e) => ({
              ...e,
              project: t,
              focusedParagraphId: null,
              viewedPage: 0,
            }));
          } catch (e) {
            s(`Could not load project: ${e instanceof Error ? e.message : String(e)}`);
          }
        },
        [s],
      );
    (0, React.useEffect)(() => {
      c && P(c);
    }, []);
    let F = (0, React.useCallback)(async () => {
      if (m.current.running) return;
      M.clear();
      let e = m.current.project;
      (e && (await Dm.saveNow(e), Cs.closeRender(e.id)),
        f((e) => ({
          ...e,
          project: null,
        })),
        w());
    }, [w, M]),
      I = (0, React.useCallback)((e) => {
        f((t) => ({
          ...t,
          deleteConfirmId: e,
        }));
      }, []),
      L = (0, React.useCallback)(async () => {
        let e = m.current.deleteConfirmId;
        (f((e) => ({
          ...e,
          deleteConfirmId: null,
        })),
          e && (Cs.closeRender(e), await Dm.remove(e), w()));
      }, [w]),
      R = (0, React.useCallback)(
        async (e) => {
          try {
            let t = m.current.project;
            (t?.id === e && (await Dm.saveNow(t)), (await Dm.exportProject(e)) && s(`Project exported`));
          } catch (e) {
            s(`Export failed: ${e instanceof Error ? e.message : String(e)}`);
          }
        },
        [s],
      ),
      z = (0, React.useCallback)(
        async (e, t) => {
          try {
            t === `keep-id` && Cs.closeRender(e.project.id);
            let n = await Dm.importParsed(e, t);
            (f((e) => ({
              ...e,
              project: n,
              focusedParagraphId: null,
              viewedPage: 0,
              settingsRev: e.settingsRev + 1,
            })),
              w(),
              s(`Project imported`));
          } catch (e) {
            s(`Import failed: ${e instanceof Error ? e.message : String(e)}`);
          }
        },
        [w, s],
      ),
      ee = (0, React.useCallback)(
        async (e) => {
          try {
            let t = await hm(e);
            if ((await Dm.list()).some((e) => e.id === t.project.id)) {
              f((e) => ({
                ...e,
                importPending: t,
              }));
              return;
            }
            await z(t, `keep-id`);
          } catch (e) {
            s(`Import failed: ${e instanceof Error ? e.message : String(e)}`);
          }
        },
        [z, s],
      ),
      te = (0, React.useCallback)(
        (e) => {
          let t = m.current.importPending;
          (f((e) => ({
            ...e,
            importPending: null,
          })),
            t && e && z(t, e));
        },
        [z],
      ),
      ne = (0, React.useCallback)(
        (e) => {
          let t = m.current.project?.settings;
          ((t && Or(t, e)) ||
            f((e) => ({
              ...e,
              settingsRev: e.settingsRev + 1,
            })),
            E(
              (t) => ({
                ...t,
                settings: e,
              }),
              {
                rebuild: !0,
                history: {
                  label: `Changed OCR settings`,
                },
              },
            ));
        },
        [E],
      ),
      V = (0, React.useCallback)(
        async (i, a = {}) => {
          let o = m.current.project;
          if (!o || i.length === 0 || m.current.running || h.current) return;
          if (!e.canRunOcr) {
            s(e.unavailableReason ?? `OCR is unavailable on this system.`);
            return;
          }
          let c = [...new Set(i)],
            l = {
              projectId: o.id,
              dispatched: !1,
              resetEdits: a.resetEdits,
            };
          ((h.current = l),
            (m.current = {
              ...m.current,
              running: !0,
            }),
            f((e) => ({
              ...e,
              running: !0,
            })));
          let u = () => h.current === l;
          try {
            let e = t;
            if ((!e || (e.kind !== `licensed` && e.kind !== `not_applicable`)) && ((e = await n()), !u()))
              return;
            let r = null;
            for (; e.kind !== `licensed` && e.kind !== `not_applicable`;) {
              if (e.kind === `invalid` || e.error) throw e.error;
              if (!e.online || e.remaining === null)
                throw {
                  code: `TRIAL_UNAVAILABLE`,
                  message: `Connect to check trial pages before starting OCR.`,
                };
              if (e.remaining <= 0)
                throw {
                  code: `TRIAL_EXHAUSTED`,
                  message: `Trial complete — activate a license to OCR more pages. Editing and export remain available.`,
                };
              if (r === e.remaining || (r === null && c.length <= e.remaining)) break;
              let t = e.remaining,
                i = await new Promise((e) => {
                  ((l.confirm = e),
                    _({
                      attempt: l,
                      requested: c.length,
                      remaining: t,
                    }));
                });
              if (!u()) return;
              if (!i) {
                y(l);
                return;
              }
              if (((r = t), (e = await n()), !u())) return;
            }
            if (!u() || ((l.dispatched = !0), await Cs.run(o.id, c, o.settings), !u())) return;
          } catch (e) {
            if (!u()) return;
            (y(l),
              !l.dispatched || $o(e)
                ? (s(es(e).message), r())
                : s(`OCR failed to start: ${e instanceof Error ? e.message : String(e)}`));
          }
        },
        [e.canRunOcr, e.unavailableReason, t, n, r, y, s],
      ),
      H = (0, React.useCallback)(() => {
        let e = h.current;
        e && !e.dispatched ? y(e) : Cs.cancel().catch(() => { });
      }, [y]),
      re = (0, React.useCallback)(() => {
        if (!g || h.current !== g.attempt) return;
        let e = g.attempt.confirm;
        ((g.attempt.confirm = void 0), _(null), e?.(!0));
      }, [g]);
    (0, React.useEffect)(() => {
      if (!g) return;
      let e = (e) => {
        e.key === `Escape` && (e.preventDefault(), e.stopImmediatePropagation(), H());
      };
      return (window.addEventListener(`keydown`, e, !0), () => window.removeEventListener(`keydown`, e, !0));
    }, [g, H]);
    let ie = (0, React.useCallback)(
      (e) => {
        let t = m.current.project;
        if (!t || m.current.running) return;
        let n = Ih(t, e);
        Lh(t, n)
          ? f((t) => ({
            ...t,
            reOcrPageConfirm: {
              page: e,
              linked: n,
            },
          }))
          : V([e]);
      },
      [V],
    ),
      ae = (0, React.useCallback)(() => {
        let e = m.current.reOcrPageConfirm;
        (f((e) => ({
          ...e,
          reOcrPageConfirm: null,
        })),
          e &&
          V([e.page], {
            resetEdits: e.linked,
          }));
      }, [V]),
      oe = (0, React.useCallback)(() => {
        m.current.running ||
          (m.current.project?.pages.length &&
            f((e) => ({
              ...e,
              reOcrAllConfirmOpen: !0,
            })));
      }, []),
      U = (0, React.useCallback)(() => {
        let e = m.current.project;
        (f((e) => ({
          ...e,
          reOcrAllConfirmOpen: !1,
        })),
          e && V(e.pages.map((e) => e.index)));
      }, [V]),
      se = (0, React.useCallback)(() => {
        m.current.running
          ? s(`Stop OCR before resetting`)
          : m.current.project &&
          f((e) => ({
            ...e,
            resetConfirmOpen: !0,
          }));
      }, [s]),
      ce = (0, React.useCallback)(() => {
        (f((e) =>
          e.project
            ? ((C.current = !0),
            {
              ...e,
              project: ym(e.project),
              focusedParagraphId: null,
              findHighlight: null,
              settingsRev: e.settingsRev + 1,
              resetConfirmOpen: !1,
            })
            : {
              ...e,
              resetConfirmOpen: !1,
            },
        ),
          s(`OCR project reset`));
      }, [s]),
      le = (0, React.useCallback)((e, t) => {
        f((n) => ({
          ...n,
          focusedParagraphId: e,
          viewedPage: t,
        }));
      }, []),
      ue = (0, React.useCallback)(
        (e, t) => {
          (f((t) =>
            t.findHighlight?.paragraphId === e
              ? {
                ...t,
                findHighlight: null,
              }
              : t,
          ),
            E(
              (n) =>
                Dg(
                  {
                    ...n,
                    paragraphs: n.paragraphs.map((n) =>
                      n.id === e
                        ? {
                          ...n,
                          text: t,
                          reviewed: !0,
                        }
                        : n,
                    ),
                  },
                  ...(n.paragraphs.find((t) => t.id === e)?.sourceLineIds.map(Cr) ?? []),
                ),
              {
                history: {
                  label: `Edited paragraph`,
                  coalesceKey: `edit:${e}`,
                },
              },
            ));
        },
        [E],
      ),
      de = (0, React.useCallback)(
        (e) => {
          E(
            (t) =>
              Dg(
                {
                  ...t,
                  paragraphs: t.paragraphs.map((t) =>
                    t.id === e
                      ? {
                        ...t,
                        reviewed: !0,
                      }
                      : t,
                  ),
                },
                ...(t.paragraphs.find((t) => t.id === e)?.sourceLineIds.map(Cr) ?? []),
              ),
            {
              history: {
                label: `Marked reviewed`,
              },
            },
          );
        },
        [E],
      ),
      fe = (0, React.useCallback)(
        (e) => {
          let t = m.current.project;
          if (!t) return;
          let n = Ah(t, e);
          n.error
            ? s(n.error)
            : (E((t) => Ah(t, e).project, {
              history: {
                label: `Merged paragraphs`,
              },
            }),
              f((e) => ({
                ...e,
                findHighlight: null,
              })));
        },
        [E, s],
      ),
      pe = (0, React.useCallback)(
        (e, t) => {
          let n = m.current.project;
          if (!n) return;
          let r = crypto.randomUUID(),
            i = jh(n, e, t, r);
          i.error
            ? s(i.error)
            : (E((n) => jh(n, e, t, r).project, {
              history: {
                label: `Split paragraph`,
              },
            }),
              f((e) => ({
                ...e,
                findHighlight: null,
              })));
        },
        [E, s],
      ),
      me = (0, React.useCallback)(
        (e) => {
          let t = m.current.project?.paragraphs.find((t) => t.id === e)?.kind === `heading`;
          E(
            (t) =>
              Dg(
                {
                  ...t,
                  paragraphs: t.paragraphs.map((t) =>
                    t.id === e
                      ? {
                        ...t,
                        kind: t.kind === `heading` ? `body` : `heading`,
                      }
                      : t,
                  ),
                },
                t.paragraphs.find((t) => t.id === e)?.sourcePage ?? -1,
              ),
            {
              history: {
                label: t ? `Made body text` : `Made heading`,
              },
            },
          );
        },
        [E],
      ),
      he = (0, React.useCallback)(
        (e) => {
          let t = m.current.project?.paragraphs.find((t) => t.id === e)?.kind === `footnote`;
          E(
            (t) =>
              Dg(
                {
                  ...t,
                  paragraphs: t.paragraphs.map((t) =>
                    t.id === e
                      ? {
                        ...t,
                        kind: t.kind === `footnote` ? `body` : `footnote`,
                      }
                      : t,
                  ),
                },
                t.paragraphs.find((t) => t.id === e)?.sourcePage ?? -1,
              ),
            {
              history: {
                label: t ? `Made body text` : `Made footnote`,
              },
            },
          );
        },
        [E],
      ),
      ge = (0, React.useCallback)(
        (e, t, n) => {
          E(
            (r) => {
              let i = r.paragraphs.find((t) => t.id === e),
                a = r.paragraphs.find((e) => e.id === n);
              if (!i || !a) return r;
              let o = a.markerRef ?? ih(r.paragraphs);
              return Dg(
                {
                  ...r,
                  paragraphs: r.paragraphs.map((r) =>
                    r.id === e
                      ? {
                        ...r,
                        text: ah(r.text, t, o),
                        reviewed: !0,
                      }
                      : r.id === n && !r.markerRef
                        ? {
                          ...r,
                          markerRef: o,
                        }
                        : r,
                  ),
                },
                ...i.sourceLineIds.map(Cr),
                ...a.sourceLineIds.map(Cr),
              );
            },
            {
              history: {
                label: `Inserted footnote marker`,
              },
            },
          );
        },
        [E],
      ),
      _e = (0, React.useMemo)(
        () => d.project?.paragraphs.filter((e) => e.kind === `footnote`) ?? [],
        [d.project?.paragraphs],
      ),
      ve = (0, React.useCallback)(
        (e) => {
          E(
            (t) =>
              Dg(
                {
                  ...t,
                  paragraphs: t.paragraphs.filter((t) => t.id !== e),
                  chapterBreaks: t.chapterBreaks.filter((t) => t.beforeParagraphId !== e),
                },
                ...(t.paragraphs.find((t) => t.id === e)?.sourceLineIds.map(Cr) ?? []),
              ),
            {
              history: {
                label: `Deleted paragraph`,
              },
            },
          );
        },
        [E],
      ),
      ye = (0, React.useCallback)((e, t) => {
        f((n) => ({
          ...n,
          viewedPage: t,
          findHighlight: e,
        }));
      }, []),
      be = (0, React.useCallback)(
        (e, t, n) => {
          let r = m.current.project;
          if (!r) return;
          let i = Xp(r.paragraphs, e, t, n);
          i.count === 0
            ? s(`No matches to replace`)
            : (E(
              (r) => {
                let i = Xp(r.paragraphs, e, t, n);
                return Dg(
                  {
                    ...r,
                    paragraphs: i.paragraphs,
                  },
                  ...i.touchedPages,
                );
              },
              {
                history: {
                  label: `Replaced ${i.count} occurrence${i.count === 1 ? `` : `s`}`,
                },
              },
            ),
              f((e) => ({
                ...e,
                findHighlight: null,
              })),
              s(`Replaced ${i.count} occurrence${i.count === 1 ? `` : `s`}`));
        },
        [E, s],
      ),
      xe = (0, React.useCallback)(() => {
        f((e) => ({
          ...e,
          findOpen: !1,
          findHighlight: null,
        }));
      }, []),
      Se = (0, React.useCallback)((e) => {
        let t = m.current.project;
        return t ? Cs.pageImageUrl(t.id, e, t.settings, m.current.settingsRev) : Promise.resolve(``);
      }, []),
      W = (0, React.useCallback)((e) => {
        let t = m.current.project;
        return t ? Cs.pageImageUrl(t.id, e, t.settings, m.current.settingsRev, 0.5) : Promise.resolve(``);
      }, []),
      Ce = (0, React.useCallback)(
        (e) => {
          let t = m.current.viewedPage,
            n = {
              id: crypto.randomUUID(),
              pageIndex: t,
              rect: e,
            };
          (f((e) => ({
            ...e,
            cropOpen: !1,
          })),
            E(
              (e) => ({
                ...e,
                images: [...e.images, n],
              }),
              {
                history: {
                  label: `Added image`,
                },
              },
            ));
        },
        [E],
      ),
      we = (0, React.useCallback)(
        (e) => {
          E(
            (t) => ({
              ...t,
              images: t.images.filter((t) => t.id !== e),
            }),
            {
              history: {
                label: `Removed image`,
              },
            },
          );
        },
        [E],
      ),
      Te = (0, React.useCallback)(
        (e, t) => {
          let n = m.current.project;
          if (!n) return;
          let r = Dh(n.paragraphs, n.images, n.pages, e, t);
          r &&
            E(
              (e) => {
                let t = r.paragraphIds
                  .map((t) => e.paragraphs.find((e) => e.id === t)?.sourcePage)
                  .filter((e) => e !== void 0);
                return Dg(
                  {
                    ...e,
                    paragraphs: e.paragraphs.map((e) =>
                      r.orders[e.id] === void 0
                        ? e
                        : {
                          ...e,
                          order: r.orders[e.id],
                        },
                    ),
                    images: e.images.map((e) =>
                      r.orders[e.id] === void 0
                        ? e
                        : {
                          ...e,
                          order: r.orders[e.id],
                        },
                    ),
                  },
                  ...t,
                );
              },
              {
                history: {
                  label: `Reordered`,
                },
              },
            );
        },
        [E],
      ),
      Ee = (0, React.useCallback)(
        (e, t) => {
          E(
            (n) => ({
              ...n,
              chapterBreaks: zh(n.paragraphs, e, t),
            }),
            {
              history: {
                label: `Split into chapters`,
              },
            },
          );
        },
        [E],
      ),
      De = (0, React.useCallback)(() => {
        let e = m.current.project;
        if (!e) return;
        let t = Bh(e.paragraphs);
        t.length === 0
          ? s(`No headings found — try the regex split`)
          : (E(
            (e) => ({
              ...e,
              chapterBreaks: Bh(e.paragraphs),
            }),
            {
              history: {
                label: `Detected chapters`,
              },
            },
          ),
            s(`${t.length} chapter${t.length === 1 ? `` : `s`} detected`));
      }, [E, s]),
      Oe = (0, React.useCallback)(
        (e) => {
          E(
            (t) => ({
              ...t,
              chapterBreaks: t.chapterBreaks.filter((t) => t.beforeParagraphId !== e),
            }),
            {
              history: {
                label: `Removed chapter break`,
              },
            },
          );
        },
        [E],
      ),
      ke = (0, React.useCallback)(
        (e) => {
          let t = m.current.project?.chapterBreaks.some((t) => t.beforeParagraphId === e) ?? !1;
          E(
            (t) => {
              if (t.chapterBreaks.some((t) => t.beforeParagraphId === e))
                return {
                  ...t,
                  chapterBreaks: t.chapterBreaks.filter((t) => t.beforeParagraphId !== e),
                };
              let n =
                Ta(t.paragraphs.find((t) => t.id === e)?.text ?? ``)
                  .trim()
                  .slice(0, 40) || `บทใหม่`;
              return {
                ...t,
                chapterBreaks: [
                  ...t.chapterBreaks,
                  {
                    beforeParagraphId: e,
                    title: n,
                  },
                ],
              };
            },
            {
              history: {
                label: t ? `Removed chapter break` : `Added chapter break`,
              },
            },
          );
        },
        [E],
      ),
      Ae = (0, React.useCallback)(
        (e, t) => {
          let n = t.trim();
          n &&
            E(
              (t) => ({
                ...t,
                chapterBreaks: t.chapterBreaks.map((t) =>
                  t.beforeParagraphId === e
                    ? {
                      ...t,
                      title: n,
                    }
                    : t,
                ),
              }),
              {
                history: {
                  label: `Renamed chapter`,
                },
              },
            );
        },
        [E],
      ),
      je = (0, React.useCallback)(
        async (e, t) => {
          let n = m.current.project;
          if (n)
            try {
              await Dm.saveNow(n);
              let r = Wh(Hh(Eh(n.paragraphs, n.images, n.pages), n.chapterBreaks)),
                i = [],
                a = n.images.length;
              for (let e of n.images) {
                s(`Cropping image ${i.length + 1} of ${a}…`);
                let t = await Cs.renderRegion(n.id, e.pageIndex, e.rect, n.settings);
                i.push({
                  id: e.id,
                  fileName: Uh(e),
                  data: t,
                  type: `image/jpeg`,
                });
              }
              await o(r, e, t, i);
            } catch (e) {
              s(`Failed to send to book: ${e instanceof Error ? e.message : String(e)}`);
            }
        },
        [o, s],
      ),
      Me = (0, React.useCallback)(async () => {
        let e = m.current.project;
        if (!e || m.current.running) return;
        f((e) => ({
          ...e,
          running: !0,
        }));
        let t = e.pages.filter((e) => e.status !== `done`).map((e) => e.index);
        try {
          let n = await Cs.extractTextLayer(e.id, t);
          (E(
            (e) => ({
              ...e,
              pages: e.pages.map((e) => {
                let t = n.find((t) => t.pageIndex === e.index);
                return t
                  ? {
                    ...e,
                    status: `done`,
                    lines: t.lines,
                  }
                  : e;
              }),
            }),
            {
              rebuild: !0,
            },
          ),
            s(`Extracted text from ${n.length} pages`));
        } catch (e) {
          s(`Text extraction failed: ${e instanceof Error ? e.message : String(e)}`);
        } finally {
          f((e) => ({
            ...e,
            running: !1,
          }));
        }
      }, [E, s]),
      Ne = (0, React.useMemo)(
        () => (d.project ? Eh(d.project.paragraphs, d.project.images, d.project.pages) : []),
        [d.project?.paragraphs, d.project?.images, d.project?.pages],
      ),
      Pe = (0, React.useMemo)(
        () => (d.project ? Hh(Ne, d.project.chapterBreaks) : []),
        [Ne, d.project?.chapterBreaks],
      ),
      Fe = (0, React.useMemo)(
        () =>
          Ne.flatMap((e) =>
            e.type === `para` && Nh(e.para)
              ? [
                {
                  id: e.para.id,
                  page: Cr(e.para.sourceLineIds[0] ?? `p${e.para.sourcePage}-l0`),
                },
              ]
              : [],
          ),
        [Ne],
      ),
      Ie = Om(
        () =>
          d.project && d.cropOpen
            ? Cs.pageImageUrl(d.project.id, d.viewedPage, d.project.settings, d.settingsRev)
            : Promise.resolve(``),
        [d.project?.id, d.project?.settings, d.cropOpen, d.viewedPage, d.settingsRev],
      );
    if (!d.project)
      return (
        <>
          <OcrProjectList
            projects={d.metas}
            thaiSupported={e.thaiSupported}
            canRunOcr={e.canRunOcr}
            unavailableReason={e.unavailableReason}
            importAnyFile={e.importAnyFile}
            onOpen={P}
            onCreate={N}
            onDelete={I}
            onExport={R}
            onImport={ee}
            onBack={a}
            licenseControl={<LicenseBadge status={t} onClick={r} className="mb-4" />}
          />
          {(0, recoveredJsx.jsx)(na, {
            isOpen: d.deleteConfirmId !== null,
            type: `error`,
            title: `Delete OCR project?`,
            message: `This permanently deletes the project and its files (including the source PDF). This cannot be undone.`,
            confirmText: `Delete`,
            cancelText: `Cancel`,
            onConfirm: L,
            onClose: () =>
              f((e) => ({
                ...e,
                deleteConfirmId: null,
              })),
          })}
          <OcrImportConflictModal
            isOpen={d.importPending !== null}
            projectName={d.importPending?.project.name ?? ``}
            onReplace={() => te(`keep-id`)}
            onKeepBoth={() => te(`new-id`)}
            onCancel={() => te(null)}
          />
        </>
      );
    let Le = d.project.paragraphs.find((e) => e.id === d.focusedParagraphId),
      Re = new Set((Le?.sourceLineIds ?? []).filter((e) => Cr(e) === d.viewedPage)),
      ze = d.project.pages.filter((e) => e.status === `done`).length;
    return (
      <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-950 text-slate-200">
        <header
          className="flex flex-wrap items-center gap-3 border-b border-slate-800 px-4 pb-2"
          style={{
            paddingTop: `calc(0.5rem + env(safe-area-inset-top))`,
          }}
        >
          <button
            onClick={F}
            disabled={d.running}
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-white disabled:opacity-50"
          >
            <ArrowLeftIcon size={16} />
            {` `}
            <span className="hidden sm:inline">Projects</span>
          </button>
          <span className="truncate text-sm font-medium text-slate-200">{d.project.name}</span>
          <button
            onClick={() => {
              (S(`text`),
                f((e) => ({
                  ...e,
                  findOpen: !e.findOpen,
                  findHighlight: null,
                })));
            }}
            title={`Find & replace (⌘F)`}
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-white"
          >
            <SearchIcon size={15} />
            {` `}
            <span className="hidden sm:inline">Find</span>
          </button>
          <button
            onClick={O}
            disabled={!d.project.history || !im(d.project.history)}
            title="Undo (⌘Z)"
            aria-label="Undo"
            className="flex items-center text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
          >
            <Undo2Icon size={15} />
          </button>
          <button
            onClick={k}
            disabled={!d.project.history || !am(d.project.history)}
            title="Redo (⌘⇧Z)"
            aria-label="Redo"
            className="flex items-center text-slate-400 hover:text-white disabled:opacity-30 disabled:hover:text-slate-400"
          >
            <Redo2Icon size={15} />
          </button>
          <button
            onClick={() =>
              f((e) => ({
                ...e,
                historyOpen: !e.historyOpen,
              }))
            }
            title="History"
            aria-label="Toggle history"
            className={`flex items-center gap-1 text-sm hover:text-white ${d.historyOpen ? `text-indigo-400` : `text-slate-400`}`}
          >
            <RotateCcwClockIcon size={15} />
            {` `}
            <span className="hidden sm:inline">History</span>
          </button>
          <button
            onClick={() => {
              R(d.project.id);
            }}
            title="Export project (.ocrproj)"
            aria-label="Export project"
            className="flex items-center gap-1 text-sm text-slate-400 hover:text-white"
          >
            <FileDownIcon size={15} />
            {` `}
            <span className="hidden sm:inline">Export</span>
          </button>
          <button
            onClick={() => {
              if (Fe.length === 0) return;
              let e = Fe.findIndex((e) => e.id === d.focusedParagraphId),
                t = Fe[(e + 1) % Fe.length];
              le(t.id, t.page);
            }}
            disabled={Fe.length === 0}
            title="Jump to next paragraph needing review"
            aria-label="Jump to next paragraph needing review"
            className="flex items-center gap-1 text-sm text-amber-400 hover:text-amber-300 disabled:text-slate-600 disabled:hover:text-slate-600"
          >
            <TriangleExclamationPointIcon size={15} />
            {` `}
            {Fe.length}
          </button>
          <span className="ml-auto text-xs text-slate-500">
            {ze}/{d.project.pageCount}
            {` pages OCR'd`}
          </span>
          <LicenseBadge status={t} onClick={r} />
        </header>
        <div className="flex shrink-0 border-b border-slate-800 md:hidden">
          {[
            [`settings`, `Settings`],
            [`page`, `Page`],
            [`text`, `Text`],
          ].map(([e, t]) => (
            <button
              onClick={() => S(e)}
              className={`flex-1 py-2 text-sm ${x === e ? `border-b-2 border-indigo-500 font-medium text-indigo-300` : `text-slate-400`}`}
              key={e}
            >
              {t}
            </button>
          ))}
        </div>
        <main className="flex min-h-0 flex-1">
          <OcrSettingsPanel
            className={x === `settings` ? `flex w-full md:w-72` : `hidden md:flex w-72`}
            project={d.project}
            running={d.running}
            canRunOcr={e.canRunOcr}
            nativeRender={e.nativeRender}
            engine={e.engine}
            onChangeSettings={ne}
            onRun={V}
            onCancel={H}
            onExtractTextLayer={Me}
            viewedPage={d.viewedPage}
            onRunPage={ie}
            onReOcrAll={oe}
            onReset={se}
            onOpenRange={() =>
              f((e) => ({
                ...e,
                rangeOpen: !0,
              }))
            }
          />
          <OcrPagePreview
            className={x === `page` ? `flex` : `hidden md:flex`}
            project={d.project}
            canRunOcr={e.canRunOcr}
            pageIndex={d.viewedPage}
            settingsRev={d.settingsRev}
            highlightLineIds={Re}
            images={d.project.images}
            onOpenCrop={() =>
              f((e) => ({
                ...e,
                cropOpen: !0,
              }))
            }
            onChangePage={(e) =>
              f((t) => ({
                ...t,
                viewedPage: e,
              }))
            }
            onRetryPage={ie}
            onSelectParagraph={le}
          />
          <div className={`${x === `text` ? `flex` : `hidden md:flex`} min-w-0 flex-1 flex-col`}>
            {u && (
              <div className="flex shrink-0 items-center justify-end border-b border-slate-800 px-3 py-1.5">
                <FontSizeStepper value={l} onChange={u} label="OCR text size" />
              </div>
            )}
            {d.findOpen && (
              <$p
                paragraphs={d.project.paragraphs}
                onJumpTo={ye}
                onEditText={ue}
                onReplaceAll={be}
                onClose={xe}
              />
            )}
            {(0, recoveredJsx.jsx)(dg, {
              fontSize: l,
              items: Ne,
              imageSrc: Se,
              settingsRev: d.settingsRev,
              onDeleteImage: we,
              onMoveItem: Te,
              chapterBreaks: d.project.chapterBreaks,
              focusedId: d.focusedParagraphId,
              highlightMatch: d.findHighlight,
              onFocus: le,
              onEditText: ue,
              onMergeWithPrevious: fe,
              onSplitAtCursor: pe,
              onToggleHeading: me,
              onToggleFootnote: he,
              footnotes: _e,
              onInsertFootnoteMarker: ge,
              onMarkReviewed: de,
              onToggleChapterBreak: ke,
              onDelete: ve,
            })}
          </div>
          {d.historyOpen && d.project.history && (
            <Tg
              entries={d.project.history.entries}
              currentIndex={d.project.history.index}
              onJumpTo={A}
              onClose={() =>
                f((e) => ({
                  ...e,
                  historyOpen: !1,
                }))
              }
            />
          )}
        </main>
        <OcrChapterList
          paragraphs={d.project.paragraphs}
          chapterBreaks={d.project.chapterBreaks}
          chapters={Pe}
          onJumpTo={le}
          onRemoveBreak={Oe}
          onRenameBreak={Ae}
          onOpenSplit={() =>
            f((e) => ({
              ...e,
              splitOpen: !0,
            }))
          }
          onAutoDetectChapters={De}
          onOpenSendToBook={() =>
            f((e) => ({
              ...e,
              sendOpen: !0,
            }))
          }
        />
        <OcrSplitChapterModal
          isOpen={d.splitOpen}
          onClose={() =>
            f((e) => ({
              ...e,
              splitOpen: !1,
            }))
          }
          onSplit={Ee}
          paragraphs={d.project.paragraphs}
        />
        <OcrSendToBookModal
          isOpen={d.sendOpen}
          defaultTitle={d.project.name}
          chapterCount={Pe.length}
          onClose={() =>
            f((e) => ({
              ...e,
              sendOpen: !1,
            }))
          }
          onConfirm={(e, t) => {
            (f((e) => ({
              ...e,
              sendOpen: !1,
            })),
              je(e, t));
          }}
        />
        <OcrCropModal
          isOpen={d.cropOpen}
          src={Ie.src}
          error={Ie.error}
          pageNumber={d.viewedPage + 1}
          onClose={() =>
            f((e) => ({
              ...e,
              cropOpen: !1,
            }))
          }
          onConfirm={Ce}
        />
        <OcrPageRangeModal
          isOpen={d.rangeOpen}
          pageCount={d.project.pageCount}
          doneIndexes={new Set(d.project.pages.filter((e) => e.status === `done`).map((e) => e.index))}
          srcForPage={W}
          onClose={() =>
            f((e) => ({
              ...e,
              rangeOpen: !1,
            }))
          }
          onConfirm={(e) => {
            (f((e) => ({
              ...e,
              rangeOpen: !1,
            })),
              V(e));
          }}
        />
        {(0, recoveredJsx.jsx)(na, {
          isOpen: g !== null,
          type: `warning`,
          title: `Trial OCR allowance`,
          message: g
            ? `This run requests ${g.requested} pages. The trial has ${g.remaining} pages left; OCR will stop when those ${g.remaining} successful pages are used.`
            : ``,
          confirmText: `Start trial OCR`,
          cancelText: `Cancel`,
          onConfirm: re,
          onClose: H,
        })}
        {(0, recoveredJsx.jsx)(na, {
          isOpen: d.resetConfirmOpen,
          type: `error`,
          title: `Reset OCR project?`,
          message: `This clears all OCR text, paragraphs, chapters, and embedded images, and sets every page back to "not OCR'd". The source PDF is kept. This cannot be undone.`,
          confirmText: `Reset project`,
          cancelText: `Cancel`,
          onConfirm: ce,
          onClose: () =>
            f((e) => ({
              ...e,
              resetConfirmOpen: !1,
            })),
        })}
        {(0, recoveredJsx.jsx)(na, {
          isOpen: d.reOcrAllConfirmOpen,
          type: `warning`,
          title: `Re-OCR all pages?`,
          message: `This re-runs OCR on all ${d.project.pageCount} page(s). Edited paragraphs are kept.`,
          confirmText: `Re-OCR all`,
          cancelText: `Cancel`,
          onConfirm: U,
          onClose: () =>
            f((e) => ({
              ...e,
              reOcrAllConfirmOpen: !1,
            })),
        })}
        {(0, recoveredJsx.jsx)(na, {
          isOpen: d.reOcrPageConfirm !== null,
          type: `warning`,
          title: `Re-OCR page ${(d.reOcrPageConfirm?.page ?? 0) + 1}?`,
          message: Og(d.reOcrPageConfirm),
          confirmText: `Re-OCR & replace`,
          cancelText: `Cancel`,
          onConfirm: ae,
          onClose: () =>
            f((e) => ({
              ...e,
              reOcrPageConfirm: null,
            })),
        })}
      </div>
    );
  },
  ScanProjectList = ({ projects: e, onOpen: t, onCreate: n, onDelete: r, onBack: i }) => (
    <div
      className="flex h-screen items-center justify-center bg-slate-950 p-4 text-slate-200"
      style={{
        paddingTop: `calc(1rem + env(safe-area-inset-top))`,
        paddingBottom: `calc(1rem + env(safe-area-inset-bottom))`,
      }}
    >
      <div className="flex max-h-full w-full max-w-lg flex-col rounded-lg border border-slate-700 bg-slate-900 p-6">
        <div className="mb-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">Scan Studio</h1>
          <button onClick={i} className="flex items-center gap-1 text-sm text-slate-400 hover:text-white">
            <ArrowLeftIcon size={16} />
            {` Book Editor`}
          </button>
        </div>
        <p className="mb-4 text-sm text-slate-400">
          Photograph a physical book one page — or one open two-page spread — at a time, then export a clean
          PDF or send it to OCR.
        </p>
        <button
          onClick={n}
          className="mb-4 flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
        >
          <CameraIcon size={16} />
          {` New scan project`}
        </button>
        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto">
          {e.length === 0 && <p className="py-4 text-center text-sm text-slate-500">No scan projects yet.</p>}
          {e.map((e) => (
            <div
              className="flex items-center gap-2 rounded-md border border-transparent px-2 py-1 hover:border-slate-700 hover:bg-slate-800"
              key={e.id}
            >
              <button
                onClick={() => t(e.id)}
                className="flex min-w-0 flex-1 items-center gap-3 py-1.5 text-left"
              >
                <FileTextIcon size={18} className="shrink-0 text-slate-500" />
                <span className="min-w-0">
                  <span className="block truncate text-sm">{e.name}</span>
                  <span className="block text-[11px] text-slate-500">
                    {e.pageCount}
                    {` page`}
                    {e.pageCount === 1 ? `` : `s`}
                    {` · `}
                    {new Date(e.updatedAt).toLocaleString()}
                  </span>
                </span>
              </button>
              <button
                onClick={() => r(e.id)}
                className="shrink-0 rounded-md p-2 text-slate-500 hover:bg-red-900/40 hover:text-red-400"
                title={`Delete ${e.name}`}
                aria-label={`Delete ${e.name}`}
              >
                <TrashIcon size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  ),
  jg = ({ project: e, capture: t, hasRaw: n }) => {
    if (t.pages.length > 0 && t.status !== `pending`) {
      let n = t.pages.length > 1;
      return (
        <>
          {t.pages.map((r) => (
            <img
              src={yc(e.id, `processed`, r, t.rev)}
              alt=""
              className={`h-full object-contain ${n ? `w-1/2` : `w-full`} ${t.status === `processing` ? `opacity-40` : ``}`}
              loading="lazy"
              draggable={!1}
              key={r}
            />
          ))}
        </>
      );
    }
    return n ? (
      <img
        src={yc(e.id, `captures`, t.file, t.addedAt)}
        alt=""
        className="h-full w-full object-contain opacity-40"
        loading="lazy"
        draggable={!1}
      />
    ) : (
      <ImageIcon size={22} className="text-slate-700" />
    );
  },
  Mg = ({ capture: e }) => {
    switch (e.status) {
      case `processing`:
        return (
          <span className="rounded-full bg-slate-950/80 p-1" title="Processing…">
            <LoaderCircleIcon size={14} className="animate-spin text-indigo-300" />
          </span>
        );
      case `failed`:
        return (
          <span className="rounded-full bg-slate-950/80 p-1" title={e.error ?? `Processing failed`}>
            <TriangleExclamationPointIcon size={14} className="text-amber-400" />
          </span>
        );
      case `pending`:
        return (
          <span className="rounded-full bg-slate-950/80 p-1" title="Waiting to be processed">
            <ClockIcon size={14} className="text-slate-400" />
          </span>
        );
      default:
        return null;
    }
  },
  ScanThumbnailList = ({
    project: e,
    selected: t,
    hasRaw: n,
    onSelect: r,
    onActivate: i,
    onMove: a,
    className: o = `flex w-56 flex-col`,
  }) => {
    let s = (0, React.useRef)(null);
    (0, React.useEffect)(() => {
      s.current?.scrollIntoView({
        block: `nearest`,
        inline: `nearest`,
      });
    }, [t]);
    let c = e.captures.length,
      l = 1,
      u = e.captures.map((e) => {
        let t = {
          first: l,
          count: Vs(e),
        };
        return ((l += t.count), t);
      });
    return (
      <aside className={`${o} gap-2 overflow-y-auto border-l border-slate-800 bg-slate-900 p-2`}>
        {c === 0 && (
          <p className="col-span-3 p-3 text-center text-xs text-slate-500">Your pages will appear here.</p>
        )}
        {e.captures.map((o, l) => {
          let d = t === o.file,
            f = o.overrides !== void 0;
          return (
            <div
              ref={d ? s : void 0}
              className={`relative shrink-0 rounded-md border-2 transition-colors ${d ? `border-indigo-500 bg-slate-800` : `border-transparent hover:border-slate-600`}`}
              key={o.file}
            >
              <button
                onClick={() => (d ? i(o.file) : r(o.file))}
                className="block w-full p-1 text-left"
                aria-label={Gs(u[l])}
                aria-current={d ? `true` : void 0}
              >
                <div className="flex aspect-[3/4] w-full items-center justify-center gap-px overflow-hidden rounded bg-slate-950">
                  {(0, recoveredJsx.jsx)(jg, {
                    project: e,
                    capture: o,
                    hasRaw: n(o.file),
                  })}
                </div>
                <span className="absolute left-2 top-2 rounded bg-slate-950/80 px-1.5 py-0.5 text-[11px] font-medium tabular-nums text-slate-200">
                  {Ws(u[l])}
                </span>
                <span className="absolute right-2 top-2">
                  <Mg capture={o} />
                </span>
                {f && (
                  <span
                    className="absolute bottom-2 left-2 h-2 w-2 rounded-full bg-indigo-400"
                    title="Adjusted by hand"
                  />
                )}
              </button>
              {d && c > 1 && (
                <div className="absolute bottom-2 right-2 flex gap-1">
                  <button
                    onClick={() => a(o.file, -1)}
                    disabled={l === 0}
                    title={u[l].count > 1 ? `Move pages earlier` : `Move page earlier`}
                    aria-label={u[l].count > 1 ? `Move pages earlier` : `Move page earlier`}
                    className="rounded-md bg-slate-950/85 p-1.5 text-slate-200 hover:bg-indigo-600 disabled:opacity-30"
                  >
                    <ChevronUpIcon size={15} />
                  </button>
                  <button
                    onClick={() => a(o.file, 1)}
                    disabled={l === c - 1}
                    title={u[l].count > 1 ? `Move pages later` : `Move page later`}
                    aria-label={u[l].count > 1 ? `Move pages later` : `Move page later`}
                    className="rounded-md bg-slate-950/85 p-1.5 text-slate-200 hover:bg-indigo-600 disabled:opacity-30"
                  >
                    <ChevronDownIcon size={15} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </aside>
    );
  },
  Pg = ({ onClick: e, disabled: t, title: n, danger: r, children: i }) => (
    <button
      onClick={e}
      disabled={t}
      title={n}
      aria-label={n}
      className={`flex h-9 min-w-9 items-center justify-center gap-1.5 rounded-md px-2 text-sm text-slate-300 disabled:opacity-35 ${r ? `hover:bg-red-950/60 hover:text-red-300` : `hover:bg-slate-800 hover:text-white`}`}
    >
      {i}
    </button>
  ),
  Fg = ({ showCamera: e, spread: t, onCapture: n, onImport: r, importing: i }) => (
    <div className="flex min-w-0 flex-1 items-center justify-center p-6">
      <div className="max-w-sm text-center">
        <h2 className="text-lg font-semibold text-slate-100">
          {`Add your first `}
          {t ? `pages` : `page`}
        </h2>
        <p className="mt-2 text-sm text-slate-400">
          {t
            ? `Photograph the open book, two pages per shot. Each photo is split at the spine, then the pages are straightened, cropped, and cleaned up automatically — you can fine-tune any photo afterwards.`
            : `Photograph one page per shot. Pages are straightened, cropped, and cleaned up automatically — you can fine-tune any page afterwards.`}
        </p>
        <div className="mt-5 flex flex-col gap-2">
          {e && (
            <button
              onClick={n}
              className="flex items-center justify-center gap-2 rounded-md bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
            >
              <CameraIcon size={16} />
              {` Capture pages`}
            </button>
          )}
          <button
            onClick={r}
            disabled={i}
            className={`flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm disabled:opacity-50 ${e ? `border border-slate-700 text-slate-200 hover:bg-slate-800` : `bg-indigo-600 font-medium text-white hover:bg-indigo-500`}`}
          >
            {i ? <LoaderCircleIcon size={16} className="animate-spin" /> : <ImagePlusIcon size={16} />}
            {` `}
            {i ? `Importing…` : `Import photos`}
          </button>
        </div>
        <ul className="mt-5 space-y-1 text-left text-xs text-slate-500">
          <li>
            {t
              ? `• Fill the frame with both pages, the book the right way up.`
              : `• Fill the frame with a single page.`}
          </li>
          <li>• Use even light and avoid shadows from your hands or phone.</li>
          <li>
            {`• Hold the camera parallel to the `}
            {t ? `book` : `page`}.
          </li>
        </ul>
      </div>
    </div>
  ),
  ScanPagePreview = (e) => {
    let { project: t, capture: n, pageNumber: r, span: i, totalPages: a, viewMode: o, hasRaw: s } = e,
      c = t.captures.length,
      l = i.count > 1,
      u = Gs(i, !0);
    if (c === 0) return <Fg {...e} />;
    if (!n)
      return (
        <div className="flex min-w-0 flex-1 items-center justify-center text-sm text-slate-500">
          Select a page.
        </div>
      );
    let d = n.status === `processing`,
      f = n.pages.length > 0 && n.status !== `pending`,
      p = (o === `original` || !f) && s,
      m = yc(t.id, `captures`, n.file, n.addedAt),
      h = `The original photo was deleted`;
    return (
      <div className="flex min-w-0 flex-1 flex-col bg-slate-950">
        <div className="flex shrink-0 flex-wrap items-center gap-1 border-b border-slate-800 bg-slate-900/60 px-2 py-1">
          <Pg onClick={e.onPrev} disabled={r <= 1} title="Previous photo (↑)">
            <ChevronLeftIcon size={18} />
          </Pg>
          <span className="min-w-[5.5rem] text-center text-sm tabular-nums text-slate-300">
            {Gs(i)}
            {` of `}
            {a}
          </span>
          <Pg onClick={e.onNext} disabled={r >= c} title="Next photo (↓)">
            <ChevronRightIcon size={18} />
          </Pg>
          <div
            className="mx-1 flex rounded-md border border-slate-700 p-0.5 text-xs"
            role="group"
            aria-label="View"
          >
            {[`processed`, `original`].map((t) => (
              <button
                onClick={() => e.onViewMode(t)}
                disabled={t === `original` ? !s : !f}
                className={`rounded px-2 py-1 capitalize disabled:opacity-35 ${(t === `original`) === p ? `bg-slate-700 text-white` : `text-slate-400 hover:text-slate-200`}`}
                key={t}
              >
                {t === `processed` ? `Result` : `Photo`}
              </button>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-0.5">
            <Pg onClick={() => e.onRotate(-90)} disabled={!s} title={s ? `Rotate left ([)` : h}>
              <RotateCcwIcon size={17} />
            </Pg>
            <Pg onClick={() => e.onRotate(90)} disabled={!s} title={s ? `Rotate right (])` : h}>
              <RotateCwIcon size={17} />
            </Pg>
            <Pg
              onClick={e.onAdjust}
              disabled={!s}
              title={
                s
                  ? l
                    ? `Adjust the split, corners & enhancement (E)`
                    : `Adjust corners & enhancement (E)`
                  : h
              }
            >
              <CropIcon size={17} />
              <span className="hidden lg:inline">Adjust</span>
            </Pg>
            <Pg
              onClick={e.onReprocess}
              disabled={!s || d}
              title={s ? `Re-process ${l ? `these pages` : `this page`}` : h}
            >
              <RefreshCwIcon size={17} />
            </Pg>
            <Pg
              onClick={e.onRetake}
              disabled={d || e.importing}
              title={
                e.showCamera
                  ? `Retake this photo — keeps its place in the book`
                  : `Replace this photo — keeps its place in the book`
              }
            >
              <SwitchCameraIcon size={17} />
              <span className="hidden lg:inline">{e.showCamera ? `Retake` : `Replace`}</span>
            </Pg>
            <Pg
              onClick={e.onDelete}
              disabled={d}
              title={`Delete ${l ? `these pages` : `this page`} (Del)`}
              danger={!0}
            >
              <TrashIcon size={17} />
            </Pg>
          </div>
        </div>
        <div className="relative flex min-h-0 flex-1 items-center justify-center gap-3 overflow-auto p-4">
          {p ? (
            <img
              src={m}
              alt={`Photo of ${u}`}
              className={`max-h-full max-w-full rounded shadow-lg ${d ? `opacity-50` : ``}`}
            />
          ) : f ? (
            n.pages.map((e, r) => (
              <img
                src={yc(t.id, `processed`, e, n.rev)}
                alt={`Page ${i.first + r}`}
                className={`max-h-full min-w-0 rounded bg-white shadow-lg ${n.pages.length > 1 ? `max-w-[50%]` : `max-w-full`} ${d ? `opacity-50` : ``}`}
                key={e}
              />
            ))
          ) : (
            <p className="text-sm text-slate-500">
              {`No image available for `}
              {l ? `these pages` : `this page`}.
            </p>
          )}
          {d && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <span className="flex items-center gap-2 rounded-full bg-slate-900/90 px-4 py-2 text-sm text-slate-200 shadow-lg">
                <LoaderCircleIcon size={16} className="animate-spin text-indigo-400" />
                {` Processing…`}
              </span>
            </div>
          )}
          {n.status === `pending` && (
            <div className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2">
              <span className="flex items-center gap-2 rounded-full bg-slate-900/90 px-3 py-1.5 text-xs text-slate-300 shadow-lg">
                <ClockIcon size={14} />
                {` Waiting to be processed`}
              </span>
            </div>
          )}
          {n.status === `done` && n.warnings && n.warnings.length > 0 && (
            <div
              className="absolute right-3 top-3 flex max-w-xs items-start gap-2 rounded-lg border border-amber-700/50 bg-slate-900/90 px-3 py-2 text-xs text-amber-200 shadow-lg"
              role="status"
            >
              <TriangleExclamationPointIcon size={14} className="mt-0.5 shrink-0 text-amber-400" />
              <ul className="space-y-0.5">
                {n.warnings.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}
          {n.status === `failed` && (
            <div className="absolute inset-x-4 bottom-4 mx-auto flex max-w-md items-start gap-3 rounded-lg border border-amber-700/60 bg-slate-900/95 p-3 shadow-lg">
              <TriangleExclamationPointIcon size={18} className="mt-0.5 shrink-0 text-amber-400" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-amber-200">
                  {l ? `These pages` : `This page`}
                  {` couldn’t be processed.`}
                </p>
                {n.error && <p className="mt-0.5 break-words text-xs text-slate-400">{n.error}</p>}
              </div>
              {s && (
                <button
                  onClick={e.onReprocess}
                  className="shrink-0 rounded-md bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-500"
                >
                  Retry
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    );
  },
  Lg = [
    {
      value: `off`,
      label: `Off`,
      hint: `Keep the original photo`,
    },
    {
      value: `light`,
      label: `Light`,
      hint: `White paper, crisp text, colors kept`,
    },
    {
      value: `strong`,
      label: `Strong`,
      hint: `Clean black-on-white grayscale`,
    },
  ],
  Rg = [
    {
      value: `single`,
      label: `1 page`,
      hint: `One page per photo. New pages are added at the end and processed automatically.`,
    },
    {
      value: `spread`,
      label: `2 pages`,
      hint: `An open book per photo, the right way up. Each photo is split at the spine into a left and a right page. Applies to photos you add from now on — change one photo in Adjust.`,
    },
  ],
  zg = ({ children: e }) => (
    <h3 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-400">
      {e}
    </h3>
  ),
  ScanSettingsPanel = ({
    settings: e,
    progress: t,
    running: n,
    stats: r,
    showCamera: i,
    mlFlatten: a,
    showFingers: o,
    pageOutline: s,
    applyDefaultsCount: c,
    onCapture: u,
    onImport: d,
    importing: f,
    onProcessPending: p,
    onRetryFailed: h,
    onReprocessAll: g,
    onCancel: _,
    onChangeSettings: v,
    onApplyDefaults: y,
    onDeleteRaws: b,
    className: x = `flex w-72`,
  }) => {
    let S = n || t.processing > 0;
    return (
      <aside
        className={`${x} shrink-0 flex-col gap-6 overflow-y-auto border-r border-slate-800 bg-slate-900 p-4`}
      >
        <section>
          {(0, recoveredJsx.jsx)(zg, {
            children: `Add pages`,
          })}
          <div className="mb-2 flex items-center gap-2">
            <span className="shrink-0 text-xs text-slate-400">Each photo has</span>
            <div
              className="grid flex-1 grid-cols-2 gap-1 rounded-md border border-slate-700 p-1"
              role="radiogroup"
              aria-label="Pages per photo"
            >
              {Rg.map((t) => (
                <button
                  role="radio"
                  aria-checked={e.layout === t.value}
                  onClick={() =>
                    v({
                      ...e,
                      layout: t.value,
                    })
                  }
                  className={`rounded px-2 py-1.5 text-sm ${e.layout === t.value ? `bg-indigo-600 font-medium text-white` : `text-slate-300 hover:bg-slate-800`}`}
                  key={t.value}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {i && (
              <button
                onClick={u}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2.5 text-sm font-medium text-white hover:bg-indigo-500"
              >
                <CameraIcon size={15} />
                {` Capture pages`}
              </button>
            )}
            <button
              onClick={d}
              disabled={f}
              className={`flex w-full items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm disabled:opacity-50 ${i ? `border border-slate-700 text-slate-200 hover:bg-slate-800` : `bg-indigo-600 font-medium text-white hover:bg-indigo-500`}`}
            >
              {f ? <LoaderCircleIcon size={15} className="animate-spin" /> : <ImagePlusIcon size={15} />}
              {` `}
              {f ? `Importing…` : `Import photos`}
            </button>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            {Rg.find((t) => t.value === e.layout)?.hint}
          </p>
        </section>
        <section>
          {(0, recoveredJsx.jsxs)(zg, {
            children: [<WandSparklesIcon size={13} />, ` Enhancement`],
          })}
          <div
            className="grid grid-cols-3 gap-1 rounded-md border border-slate-700 p-1"
            role="radiogroup"
            aria-label="Default enhancement"
          >
            {Lg.map((t) => (
              <button
                role="radio"
                aria-checked={e.enhance === t.value}
                onClick={() =>
                  v({
                    ...e,
                    enhance: t.value,
                  })
                }
                title={t.hint}
                className={`rounded px-2 py-1.5 text-sm ${e.enhance === t.value ? `bg-indigo-600 font-medium text-white` : `text-slate-300 hover:bg-slate-800`}`}
                key={t.value}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="mt-1.5 text-[11px] text-slate-500">
            {Lg.find((t) => t.value === e.enhance)?.hint}. Used for every page you haven’t adjusted by hand.
          </p>
          {o && (
            <label className="mt-3 flex cursor-pointer items-start gap-2 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={e.fingers}
                onChange={(t) =>
                  v({
                    ...e,
                    fingers: t.target.checked,
                  })
                }
                className="mt-0.5 h-4 w-4 accent-indigo-500"
              />
              <span>
                <span className="flex items-center gap-1.5">
                  <HandIcon size={13} />
                  {` Remove fingers`}
                </span>
                <span className="mt-0.5 block text-[11px] leading-relaxed text-slate-500">
                  Paints over fingers holding the page on blank margins. Fingers on text are left alone — text
                  under a finger can’t be recovered.
                </span>
              </span>
            </label>
          )}
          <p className="mt-3 text-[11px] text-slate-500">
            {`Curl flattening: `}
            {a ? `learned page model` : `automatic (text lines)`}. Turn it off, or repair areas such as
            fingers or stains, per page in Adjust.
          </p>
          {!s && !a && (
            <p className="mt-2 text-[11px] text-amber-300/90">
              Pages aren’t cropped automatically on this device — draw each page’s outline in Adjust.
            </p>
          )}
          {c > 0 && (
            <button
              onClick={y}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-indigo-500/60 bg-indigo-500/10 px-3 py-2 text-sm text-indigo-200 hover:bg-indigo-500/20"
            >
              <RefreshCwIcon size={14} />
              {` Apply to `}
              {c}
              {` existing page`}
              {c === 1 ? `` : `s`}
            </button>
          )}
        </section>
        <section>
          {(0, recoveredJsx.jsx)(zg, {
            children: `Processing`,
          })}
          {S ? (
            <button
              onClick={_}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-500"
            >
              <SquareIcon size={14} />
              {` Stop processing`}
            </button>
          ) : (
            <div className="space-y-2">
              {t.pending > 0 && (
                <button
                  onClick={p}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-500"
                >
                  <PlayIcon size={14} />
                  {` Process `}
                  {t.pending}
                  {` waiting`}
                </button>
              )}
              {t.failed > 0 && (
                <button
                  onClick={h}
                  className="flex w-full items-center justify-center gap-2 rounded-md border border-amber-600/70 px-3 py-2 text-sm text-amber-200 hover:bg-amber-950/40"
                >
                  <RotateCcwIcon size={14} />
                  {` Retry `}
                  {t.failed}
                  {` failed`}
                </button>
              )}
              <button
                onClick={g}
                disabled={t.total === 0}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50"
              >
                <RefreshCwIcon size={14} />
                {` Re-process all pages`}
              </button>
            </div>
          )}
        </section>
        <section className="mt-auto">
          {(0, recoveredJsx.jsxs)(zg, {
            children: [<HardDriveIcon size={13} />, ` Storage`],
          })}
          <p className="text-[11px] text-slate-500">
            {`Photos: `}
            {r ? fc(r.capturesBytes) : `…`}
            {` · Pages:`}
            {` `}
            {r ? fc(r.processedBytes) : `…`}
          </p>
          <button
            onClick={b}
            disabled={S || !r || r.capturesBytes === 0}
            className="mt-2 flex w-full items-center justify-center gap-2 rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-400 hover:bg-slate-800 hover:text-red-400 disabled:opacity-50"
          >
            <TrashIcon size={13} />
            {` Delete original photos`}
          </button>
          <p className="mt-1 text-[10px] text-slate-600">
            Frees space once you’re done. Pages stay and can still be exported, but can no longer be adjusted
            or re-processed.
          </p>
        </section>
      </aside>
    );
  },
  Vg = [
    [0.05, 0.05],
    [0.95, 0.05],
    [0.05, 0.95],
    [0.95, 0.95],
  ],
  Hg = [0, 1, 3, 2],
  Ug = [`top-left`, `top-right`, `bottom-left`, `bottom-right`],
  Wg = 0.01,
  Gg = 0.05,
  Kg = 0.05,
  qg = 0.95,
  Jg = (e) => Math.min(1, Math.max(0, e)),
  Yg = (e) => Math.min(qg, Math.max(Kg, e)),
  Xg = [`Left page`, `Right page`],
  Zg = {
    off: `Off`,
    light: `Light`,
    strong: `Strong`,
  },
  ScanCropModal = ({
    project: e,
    file: t,
    pageTitle: n,
    mlFlatten: r,
    showFingers: i,
    pageOutline: a,
    tools: o,
    onApply: s,
    onClose: l,
  }) => {
    let u = e.captures.find((e) => e.file === t),
      d = (0, React.useRef)(null),
      f = (0, React.useRef)(null),
      [p, m] = (0, React.useState)(null),
      [h, g] = (0, React.useState)(!1),
      _ = u ? Ls(e, u) : null,
      v = u?.layout ?? `single`,
      [y, b] = (0, React.useState)(v),
      [x, S] = (0, React.useState)(_?.quad ?? null),
      [w, T] = (0, React.useState)(_?.gutter ?? null),
      [E, D] = (0, React.useState)(_?.enhance ?? e.settings.enhance),
      [O, k] = (0, React.useState)(_?.rotate ?? 0),
      [A, j] = (0, React.useState)(_?.flatten ?? `auto`),
      [M, N] = (0, React.useState)(_?.fingers ?? e.settings.fingers),
      [P, I] = (0, React.useState)(_?.repairRegions ?? []),
      [L, R] = (0, React.useState)(`loading`),
      [z, ee] = (0, React.useState)(`loading`),
      [B, te] = (0, React.useState)(`outline`),
      [ne, V] = (0, React.useState)(0),
      [H, re] = (0, React.useState)(null),
      [ie, ae] = (0, React.useState)(null),
      [oe, U] = (0, React.useState)(!0),
      [se, ce] = (0, React.useState)(null);
    (0, React.useEffect)(() => {
      let n = !0;
      return (
        _c
          .detectQuad(e.id, t)
          .then((e) => n && R(e))
          .catch(() => n && R(null)),
        () => {
          n = !1;
        }
      );
    }, [e.id, t]);
    let le = y === `spread`,
      ue = Ps(O);
    (0, React.useEffect)(() => {
      if (!le) return;
      let n = !0;
      return (
        ee(`loading`),
        _c
          .detectSplit(e.id, t, ue === `x` ? 0 : 90)
          .then((e) => n && ee(e))
          .catch(() => n && ee(null)),
        () => {
          n = !1;
        }
      );
    }, [e.id, t, le, ue]);
    let de = z === `loading` ? null : z,
      fe = w ?? de?.gutter ?? 0.5,
      pe =
        !!_ &&
        (JSON.stringify(x) !== JSON.stringify(_.quad ?? null) ||
          O !== _.rotate ||
          A !== _.flatten ||
          y !== v ||
          (le ? w : null) !== (_.gutter ?? null)),
      me = () => {
        let t = {};
        if (
          (x && (t.quad = x),
            E !== e.settings.enhance && (t.enhance = E),
            O !== 0 && (t.rotate = O),
            A === `off` && (t.flatten = `off`),
            M !== e.settings.fingers && (t.fingers = M),
            le)
        ) {
          let e = w ?? (x && de ? de.gutter : null);
          e !== null && (t.gutter = e);
        }
        (P.length > 0 && !pe && (t.repairRegions = P), s(Object.keys(t).length > 0 ? t : void 0, y));
      },
      he = (0, React.useRef)(me);
    if (
      ((he.current = me),
        (0, React.useEffect)(() => {
          let e = (e) => {
            e.key === `Escape`
              ? (e.preventDefault(), e.stopImmediatePropagation(), l())
              : e.key === `Enter` &&
              !(e.target instanceof HTMLSelectElement) &&
              !(e.target instanceof HTMLButtonElement) &&
              (e.preventDefault(), e.stopImmediatePropagation(), he.current());
          };
          return (
            window.addEventListener(`keydown`, e, !0),
            () => window.removeEventListener(`keydown`, e, !0)
          );
        }, [l]),
        !u || !_)
    )
      return null;
    let ge = u.status === `done` ? u.pages : [],
      _e = +(ne === 1 && ge.length > 1),
      ve = ge[_e],
      ye = o.regionRepair && !!ve,
      xe = o.regionRepair
        ? ve
          ? pe
            ? `Apply the layout, split, outline, rotation or flattening changes first — they move the page`
            : void 0
          : `Process the page first — repair regions are drawn on the processed page`
        : `Region repair isn’t available on this device`,
      Se = le ? z === `loading` : L === `loading`,
      W = le ? (de?.quad ?? null) : L === `loading` ? null : L,
      Ce = x ?? W ?? Vg,
      we = x ? `custom` : Se ? `loading` : W ? `auto` : `none`,
      Te = (e) => {
        e !== y && (b(e), S(null), T(null));
      },
      Ee = (e) => {
        (k((t) => Fs(t, e)), T(null));
      },
      De = (e, t) => {
        let n = e.current.getBoundingClientRect();
        return [Jg((t.clientX - n.left) / n.width), Jg((t.clientY - n.top) / n.height)];
      },
      Oe = (e) => (t) => {
        (t.preventDefault(), t.currentTarget.setPointerCapture(t.pointerId), x || S(Ce), m(e));
      },
      ke = (e) => (t) => {
        if (p !== e) return;
        let n = De(d, t);
        S((t) => (t ?? Ce).map((t, r) => (r === e ? n : t)));
      },
      Ae = (e) => {
        (e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId),
          m(null));
      },
      je = (e) => {
        (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId), w === null && T(Yg(fe)), g(!0));
      },
      Me = (e) => {
        if (!h) return;
        let t = De(d, e);
        T(Yg(ue === `x` ? t[0] : t[1]));
      },
      Ne = (e) => {
        (e.currentTarget.hasPointerCapture(e.pointerId) && e.currentTarget.releasePointerCapture(e.pointerId),
          g(!1));
      },
      Pe = (e) => {
        let t = e.shiftKey ? 0.02 : 0.005,
          n = (
            ue === `x`
              ? {
                ArrowLeft: -t,
                ArrowRight: t,
              }
              : {
                ArrowUp: -t,
                ArrowDown: t,
              }
          )[e.key];
        n !== void 0 && (e.preventDefault(), e.stopPropagation(), T(Yg(fe + n)));
      },
      Fe = (e, t) => ({
        x0: Math.min(e[0], t[0]),
        y0: Math.min(e[1], t[1]),
        x1: Math.max(e[0], t[0]),
        y1: Math.max(e[1], t[1]),
      }),
      Ie = (e) =>
        _e === 1
          ? {
            ...e,
            page: 1,
          }
          : e,
      Le = (e, t) => e.x0 === t.x0 && e.y0 === t.y0 && e.x1 === t.x1 && e.y1 === t.y1 && Ns(e) === Ns(t),
      Re = (e) => {
        if (e.target !== e.currentTarget && !(e.target instanceof HTMLImageElement)) return;
        (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId));
        let t = De(f, e);
        ce({
          start: t,
          end: t,
        });
      },
      ze = (e) => {
        se &&
          ce({
            ...se,
            end: De(f, e),
          });
      },
      Be = (e) => {
        if (
          (e.currentTarget.hasPointerCapture(e.pointerId) &&
            e.currentTarget.releasePointerCapture(e.pointerId),
            !se)
        )
          return;
        let t = Ie(Fe(se.start, se.end));
        (ce(null), t.x1 - t.x0 >= Wg && t.y1 - t.y0 >= Wg && I((e) => [...e, t]));
      },
      Ve = () => {
        ve &&
          (re(`loading`),
            ae(null),
            _c
              .proposeRepair(e.id, ve)
              .then((e) => {
                (re({
                  boxes: e.boxes,
                  maskUrl: `data:image/png;base64,${e.maskPng}`,
                }),
                  I((t) => {
                    let n = e.boxes
                      .map(({ x0: e, y0: t, x1: n, y1: r }) =>
                        Ie({
                          x0: e,
                          y0: t,
                          x1: n,
                          y1: r,
                        }),
                      )
                      .filter((e) => !t.some((t) => Le(t, e)));
                    return n.length > 0 ? [...t, ...n] : t;
                  }));
              })
              .catch((e) => {
                (re(null), ae(String(e)));
              }));
      },
      He = (e) =>
        H && H !== `loading`
          ? (H.boxes.find((t) => t.x0 === e.x0 && t.y0 === e.y0 && t.x1 === e.x1 && t.y1 === e.y1)
            ?.contentFraction ?? 0)
          : 0,
      Ue = (e) => {
        e !== _e && (V(e), re(null), ae(null), ce(null));
      },
      We = P.map((e, t) => ({
        b: e,
        i: t,
      })).filter(({ b: e }) => Ns(e) === _e),
      Ke = Hg.map((e) => Ce[e])
        .map(([e, t]) => `${e * 100},${t * 100}`)
        .join(` `),
      qe = pe || E !== _.enhance || M !== _.fingers || JSON.stringify(P) !== JSON.stringify(_.repairRegions),
      Je =
        !x &&
        w === null &&
        E === e.settings.enhance &&
        O === 0 &&
        A === `auto` &&
        M === e.settings.fingers &&
        P.length === 0;
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-2 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label={`Adjust ${n}`}
        onMouseDown={(e) => e.target === e.currentTarget && l()}
      >
        <div className="flex max-h-full w-full max-w-4xl flex-col rounded-lg border border-slate-700 bg-slate-800 shadow-xl animate-in fade-in zoom-in-95">
          <div className="flex items-center gap-3 border-b border-slate-700 px-4 py-3">
            <h2 className="text-sm font-semibold">
              {`Adjust `}
              {n}
            </h2>
            <div className="flex rounded-md border border-slate-700 text-xs" role="tablist">
              <button
                role="tab"
                aria-selected={B === `outline`}
                onClick={() => te(`outline`)}
                className={`px-2.5 py-1 ${B === `outline` ? `bg-slate-700 text-slate-100` : `text-slate-400 hover:text-slate-200`}`}
              >
                Outline
              </button>
              <button
                role="tab"
                aria-selected={B === `repair`}
                onClick={() => te(`repair`)}
                disabled={!ye || pe}
                title={xe}
                className={`px-2.5 py-1 disabled:opacity-40 ${B === `repair` ? `bg-slate-700 text-slate-100` : `text-slate-400 hover:text-slate-200`}`}
              >
                Repair regions{P.length > 0 ? ` (${P.length})` : ``}
              </button>
            </div>
            {B === `outline` && (
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] ${we === `custom` ? `bg-indigo-500/20 text-indigo-200` : we === `auto` ? `bg-emerald-500/15 text-emerald-300` : `bg-slate-700 text-slate-300`}`}
              >
                {we === `custom` && (le ? `Custom book outline` : `Custom outline`)}
                {we === `auto` && (le ? `Auto-detected book outline` : `Auto-detected outline`)}
                {we === `none` &&
                  (le
                    ? `Each page outlined automatically`
                    : a
                      ? `No page detected`
                      : r
                        ? `Page found automatically`
                        : `Whole photo`)}
                {we === `loading` && (
                  <span className="flex items-center gap-1">
                    <LoaderCircleIcon size={11} className="animate-spin" />
                    {` Detecting page…`}
                  </span>
                )}
              </span>
            )}
            <button onClick={l} className="ml-auto text-slate-400 hover:text-slate-200" aria-label="Close">
              <XIcon size={20} />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-auto bg-slate-950 p-4">
            {B === `outline` ? (
              <>
                <div ref={d} className="relative mx-auto w-fit max-w-full touch-none select-none">
                  <img
                    src={yc(e.id, `captures`, t, u.addedAt)}
                    alt={`Photo of ${n}`}
                    className="block max-h-[60vh] max-w-full"
                    draggable={!1}
                  />
                  <svg
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <path
                      d={`M0,0 H100 V100 H0 Z M${Ke.split(` `).join(` L`)} Z`}
                      fill="rgba(2,6,23,0.55)"
                      fillRule="evenodd"
                    />
                    <polygon
                      points={Ke}
                      fill="none"
                      stroke={we === `custom` ? `#818cf8` : we === `auto` ? `#34d399` : `#94a3b8`}
                      strokeWidth="2"
                      strokeDasharray={we === `none` || we === `loading` ? `6 4` : void 0}
                      vectorEffect="non-scaling-stroke"
                    />
                  </svg>
                  {Ce.map(([e, t], n) => (
                    <button
                      onPointerDown={Oe(n)}
                      onPointerMove={ke(n)}
                      onPointerUp={Ae}
                      onPointerCancel={Ae}
                      onKeyDown={(e) => {
                        let t = e.shiftKey ? 0.02 : 0.005,
                          r = {
                            ArrowLeft: [-t, 0],
                            ArrowRight: [t, 0],
                            ArrowUp: [0, -t],
                            ArrowDown: [0, t],
                          }[e.key];
                        r &&
                          (e.preventDefault(),
                            e.stopPropagation(),
                            S((x ?? Ce).map((e, t) => (t === n ? [Jg(e[0] + r[0]), Jg(e[1] + r[1])] : e))));
                      }}
                      className="group absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-grab items-center justify-center rounded-full focus:outline-none active:cursor-grabbing"
                      style={{
                        left: `${e * 100}%`,
                        top: `${t * 100}%`,
                      }}
                      title="Drag to the page corner"
                      aria-label={`Move ${Ug[n]} corner`}
                      key={n}
                    >
                      <span
                        className={`h-3.5 w-3.5 rounded-full border-2 border-white shadow transition-transform group-focus-visible:ring-2 group-focus-visible:ring-white ${p === n ? `scale-150 bg-indigo-400` : `bg-indigo-500`}`}
                      />
                    </button>
                  ))}
                  {le && (
                    <button
                      onPointerDown={je}
                      onPointerMove={Me}
                      onPointerUp={Ne}
                      onPointerCancel={Ne}
                      onKeyDown={Pe}
                      className={`group absolute flex items-center justify-center focus:outline-none ${ue === `x` ? `inset-y-0 w-11 -translate-x-1/2 cursor-ew-resize` : `inset-x-0 h-11 -translate-y-1/2 cursor-ns-resize`}`}
                      style={
                        ue === `x`
                          ? {
                            left: `${fe * 100}%`,
                          }
                          : {
                            top: `${fe * 100}%`,
                          }
                      }
                      title="Drag onto the book’s spine"
                      aria-label="Move the split between the two pages"
                    >
                      <span
                        className={`rounded-full shadow group-focus-visible:ring-2 group-focus-visible:ring-white ${ue === `x` ? `h-full w-0.5` : `h-0.5 w-full`} ${w === null ? `bg-amber-400/50` : `bg-amber-400`}`}
                      />
                      <span
                        className={`absolute h-4 w-4 rounded-full border-2 border-white shadow transition-transform ${w === null ? `bg-amber-400/60` : `bg-amber-400`} ${h ? `scale-150` : ``}`}
                      />
                    </button>
                  )}
                </div>
                <p className="mt-3 text-center text-[11px] text-slate-500">
                  {le ? (
                    <>
                      Drag the amber line onto the book’s spine to choose where the photo is split
                      {w === null &&
                        (z === `loading`
                          ? ` (finding the spine…)`
                          : de && !de.found
                            ? ` (no spine found — it is split at the middle)`
                            : ` (now on the detected spine)`)}
                      . To cut the pages by hand, drag the four corners onto the corners of the whole open
                      book{r ? ` — a custom outline replaces the ML page flattening` : ``}. Rotate first if
                      the book isn’t the right way up.
                    </>
                  ) : (
                    <>
                      Drag the four corners onto the page’s corners. The page is cut exactly to the outline
                      and straightened{r ? ` (a custom outline replaces the ML page flattening)` : ``}.
                    </>
                  )}
                </p>
              </>
            ) : (
              ve && (
                <>
                  {ge.length > 1 && (
                    <div className="mb-3 flex justify-center">
                      <div
                        className="flex rounded-md border border-slate-700 text-xs"
                        role="tablist"
                        aria-label="Page to repair"
                      >
                        {Xg.map((e, t) => {
                          let n = P.filter((e) => Ns(e) === t).length;
                          return (
                            <button
                              role="tab"
                              aria-selected={_e === t}
                              onClick={() => Ue(t)}
                              className={`px-3 py-1 ${_e === t ? `bg-slate-700 text-slate-100` : `text-slate-400 hover:text-slate-200`}`}
                              key={e}
                            >
                              {e}
                              {n > 0 ? ` (${n})` : ``}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                  <div
                    ref={f}
                    className="relative mx-auto w-fit max-w-full cursor-crosshair touch-none select-none"
                    onPointerDown={Re}
                    onPointerMove={ze}
                    onPointerUp={Be}
                    onPointerCancel={() => ce(null)}
                  >
                    <img
                      src={yc(e.id, `processed`, ve, u.rev)}
                      alt={`Processed ${ge.length > 1 ? Xg[_e].toLowerCase() : n}`}
                      className="block max-h-[60vh] max-w-full"
                      draggable={!1}
                    />
                    {oe && H && H !== `loading` && (
                      <img
                        src={H.maskUrl}
                        alt=""
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        style={{
                          imageRendering: `pixelated`,
                        }}
                        draggable={!1}
                      />
                    )}
                    {[
                      ...We,
                      ...(se
                        ? [
                          {
                            b: Fe(se.start, se.end),
                            i: -1,
                          },
                        ]
                        : []),
                    ].map(({ b: e, i: t }, n) => {
                      let r = t < 0,
                        i = !r && He(e) > Gg;
                      return (
                        <div
                          className={`absolute border-2 ${r ? `border-dashed border-white` : i ? `border-amber-400 bg-amber-400/10` : `border-fuchsia-400 bg-fuchsia-400/10`}`}
                          style={{
                            left: `${e.x0 * 100}%`,
                            top: `${e.y0 * 100}%`,
                            width: `${(e.x1 - e.x0) * 100}%`,
                            height: `${(e.y1 - e.y0) * 100}%`,
                          }}
                          key={r ? `drawing` : t}
                        >
                          {!r && (
                            <button
                              onPointerDown={(e) => e.stopPropagation()}
                              onClick={() => I((e) => e.filter((e, n) => n !== t))}
                              className="absolute -right-2.5 -top-2.5 rounded-full bg-slate-900 p-0.5 text-slate-200 shadow hover:text-red-300"
                              aria-label={`Remove repair region ${n + 1}`}
                              title={i ? `Covers printed text — that text will be painted over` : `Remove`}
                            >
                              {i ? (
                                <TriangleExclamationPointIcon size={13} className="text-amber-300" />
                              ) : (
                                <XIcon size={13} />
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-400">
                    <span>Drag on the page to mark an area to repaint (a finger, a stain).</span>
                    {i && (
                      <button
                        onClick={Ve}
                        disabled={H === `loading`}
                        className="flex items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-slate-200 hover:bg-slate-700 disabled:opacity-50"
                      >
                        {H === `loading` ? (
                          <LoaderCircleIcon size={12} className="animate-spin" />
                        ) : (
                          <SparklesIcon size={12} />
                        )}
                        {` Suggest`}
                      </button>
                    )}
                    {H && H !== `loading` && (
                      <label className="flex items-center gap-1">
                        <input
                          type="checkbox"
                          checked={oe}
                          onChange={(e) => U(e.target.checked)}
                          className="h-3.5 w-3.5 accent-indigo-500"
                        />
                        Show what was detected (red: finger, blue: text)
                      </label>
                    )}
                    {We.length > 0 && (
                      <button
                        onClick={() => I((e) => e.filter((e) => Ns(e) !== _e))}
                        className="flex items-center gap-1 hover:text-slate-200"
                      >
                        <TrashIcon size={12} />
                        {` Clear all`}
                      </button>
                    )}
                  </div>
                  {H && H !== `loading` && H.boxes.length === 0 && (
                    <p className="mt-2 text-center text-[11px] text-slate-500">
                      Nothing detected — draw a box by hand.
                    </p>
                  )}
                  {ie && (
                    <p className="mt-2 text-center text-[11px] text-amber-300">
                      {`Couldn’t analyze the page: `}
                      {ie}
                    </p>
                  )}
                  <p className="mt-2 text-center text-[11px] text-slate-500">
                    Repaired areas are painted over with the surrounding paper color — anything under them,
                    including text, is not recovered. Reset or remove the boxes to get the original back.
                  </p>
                </>
              )
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-700 px-4 py-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Rotate</span>
              <button
                onClick={() => Ee(-90)}
                className="rounded-md border border-slate-700 p-1.5 hover:bg-slate-700"
                title="Rotate left"
                aria-label="Rotate left"
              >
                <RotateCcwIcon size={15} />
              </button>
              <button
                onClick={() => Ee(90)}
                className="rounded-md border border-slate-700 p-1.5 hover:bg-slate-700"
                title="Rotate right"
                aria-label="Rotate right"
              >
                <RotateCwIcon size={15} />
              </button>
              <span className="w-9 text-xs tabular-nums text-slate-400">{O}°</span>
            </div>
            <label
              className="flex items-center gap-2 text-sm"
              title="Two pages: the photo is an open book and is split at the spine"
            >
              <span className="text-slate-400">Pages in photo</span>
              <select
                value={y}
                onChange={(e) => Te(e.target.value)}
                className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="single">1</option>
                <option value="spread">2</option>
              </select>
            </label>
            <label className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Enhance</span>
              <select
                value={E}
                onChange={(e) => D(e.target.value)}
                className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none"
              >
                {Object.keys(Zg).map((t) => (
                  <option value={t} key={t}>
                    {Zg[t]}
                    {t === e.settings.enhance ? ` (default)` : ``}
                  </option>
                ))}
              </select>
            </label>
            <label
              className="flex items-center gap-2 text-sm"
              title={`Straighten curved lines of text near the book's spine`}
            >
              <span className="text-slate-400">Flatten curl</span>
              <select
                value={A}
                onChange={(e) => j(e.target.value)}
                className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-sm focus:border-indigo-500 focus:outline-none"
              >
                <option value="auto">{r ? `Auto (ML)` : `Auto`}</option>
                <option value="off">Off</option>
              </select>
            </label>
            {i && (
              <label
                className="flex items-center gap-2 text-sm"
                title={`Paint over fingers on blank margins. Text under a finger can't be recovered.`}
              >
                <input
                  type="checkbox"
                  checked={M}
                  onChange={(e) => N(e.target.checked)}
                  className="h-4 w-4 accent-indigo-500"
                />
                <span className="text-slate-400">Remove fingers</span>
              </label>
            )}
            <button
              onClick={() => {
                (S(null), T(null), D(e.settings.enhance), k(0), j(`auto`), N(e.settings.fingers), I([]));
              }}
              disabled={Je}
              className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200 disabled:opacity-40"
            >
              <Undo2Icon size={14} />
              {` Reset to automatic`}
            </button>
            <div className="ml-auto flex gap-2">
              <button
                onClick={l}
                className="rounded-md border border-slate-700 px-3 py-1.5 text-sm hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={me}
                className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-500"
                title="Enter"
              >
                {qe ? `Apply & re-process` : `Re-process`}
              </button>
            </div>
          </div>
          {pe && P.length > 0 && (
            <p className="border-t border-slate-700/60 px-4 py-2 text-[11px] text-amber-300">
              The repair regions will be cleared: this edit moves the page{v === `spread` || le ? `s` : ``}.
            </p>
          )}
        </div>
      </div>
    );
  },
  $g = 1e3;
function e_(e) {
  if (typeof e != `object` || !e) return !1;
  let t = e;
  return (
    typeof t.id == `string` &&
    typeof t.name == `string` &&
    typeof t.updatedAt == `number` &&
    typeof t.pageCount == `number`
  );
}
function t_(e) {
  return JSON.stringify({
    id: e.id,
    name: e.name,
    createdAt: e.createdAt,
    updatedAt: e.updatedAt,
    pageCount: zs(e).length,
  });
}
var n_ = null,
  r_ = null;
async function i_() {
  let e = r_;
  if (((r_ = null), !e)) return;
  let t = {
    ...e,
    updatedAt: Date.now(),
  };
  await _c.saveProjectFile(t.id, JSON.stringify(t), t_(t));
}
var a_ = {
  async list() {
    return (await _c.listProjects()).filter(e_).sort((e, t) => t.updatedAt - e.updatedAt);
  },
  async create(e) {
    let t = crypto.randomUUID();
    await _c.createProject(t);
    let n = Es(t, e || `Untitled scan`, Date.now());
    return (await _c.saveProjectFile(t, JSON.stringify(n), t_(n)), n);
  },
  async load(e) {
    let t = await _c.loadProjectFile(e),
      n = JSON.parse(t);
    if (n.version !== 1) throw Error(`unsupported scan project version: ${n.version}`);
    return Is(n);
  },
  saveDebounced(e) {
    ((r_ = e),
      n_ && clearTimeout(n_),
      (n_ = setTimeout(() => {
        ((n_ = null), i_());
      }, $g)));
  },
  async saveNow(e) {
    ((n_ &&= (clearTimeout(n_), null)), (r_ = e), await i_());
  },
  async remove(e) {
    await _c.deleteProject(e);
  },
},
  o_ = {
    metas: [],
    project: null,
    selected: null,
    running: !1,
    stats: null,
    rawFiles: null,
    viewMode: `processed`,
    defaultsPending: !1,
    editOpen: !1,
    deleteConfirmId: null,
    deleteCaptureFile: null,
    deleteRawsConfirm: !1,
    exporting: !1,
    importing: !1,
  },
  s_ = (e) => {
    let t = e;
    return !!t && (t.isContentEditable || [`INPUT`, `TEXTAREA`, `SELECT`].includes(t.tagName));
  },
  ScanStudio = ({ capabilities: e, onBackToBook: t, onSendToOcr: n, showToast: r }) => {
    let [i, a] = (0, React.useState)(o_),
      o = (0, React.useRef)(i);
    o.current = i;
    let [s, c] = (0, React.useState)(`page`),
      [l, u] = (0, React.useState)(null),
      d = (0, React.useRef)(r);
    d.current = r;
    let f = (0, React.useCallback)((e) => d.current(e), []),
      m = (0, React.useRef)(!1),
      h = (0, React.useRef)(new Set()),
      g = (0, React.useRef)(new Set()),
      _ = (0, React.useRef)(!1);
    (0, React.useEffect)(() => {
      i.project && _.current && ((_.current = !1), a_.saveDebounced(i.project));
    }, [i.project]);
    let v = (0, React.useCallback)((e) => {
      ((_.current = !0),
        a((t) =>
          t.project
            ? {
              ...t,
              project: e(t.project),
            }
            : t,
        ));
    }, []),
      y = (0, React.useCallback)((e) => {
        let t = e(o.current.rawFiles);
        ((o.current = {
          ...o.current,
          rawFiles: t,
        }),
          a((e) => ({
            ...e,
            rawFiles: t,
          })));
      }, []),
      b = (0, React.useCallback)((e) => i.rawFiles === null || i.rawFiles.has(e), [i.rawFiles]),
      x = (0, React.useCallback)(async () => {
        try {
          let e = await a_.list();
          a((t) => ({
            ...t,
            metas: e,
          }));
        } catch (e) {
          f(`Could not list scan projects: ${e}`);
        }
      }, [f]);
    (0, React.useEffect)(() => {
      x();
    }, [x]);
    let S = (0, React.useCallback)(async () => {
      let e = o.current.project;
      if (e)
        try {
          let t = await _c.projectStats(e.id);
          a((n) =>
            n.project?.id === e.id
              ? {
                ...n,
                stats: t,
              }
              : n,
          );
        } catch { }
    }, []);
    (0, React.useEffect)(() => {
      i.project?.id && S();
    }, [i.project?.id, S]);
    let C = (0, React.useCallback)(
      async (e, t) => {
        ((m.current = !0),
          (h.current = new Set(e)),
          a((e) => ({
            ...e,
            running: !0,
          })));
        try {
          await _c.process(t.id, Rs(t, e));
        } catch (t) {
          let n = String(t);
          if (/already in progress/i.test(n)) {
            ((h.current = new Set()), e.forEach((e) => g.current.add(e)));
            return;
          }
          ((h.current = new Set()),
            (m.current = !1),
            a((e) => ({
              ...e,
              running: !1,
            })),
            v((t) => $s(t, e)),
            f(`Could not start processing: ${n}`));
        }
      },
      [f, v],
    ),
      w = (0, React.useCallback)(
        (e, t) => {
          let n = t ?? o.current.project;
          if (!n) return;
          let r = new Set(n.captures.map((e) => e.file)),
            i = o.current.rawFiles,
            a = [...new Set(e)].filter((e) => r.has(e)),
            s = a.filter((e) => i === null || i.has(e)),
            c = a.length - s.length;
          (c > 0 &&
            f(`${c} page${c === 1 ? `` : `s`} can’t be re-processed — the original photo was deleted.`),
            s.length !== 0 && (v((e) => Qs(e, s)), m.current ? s.forEach((e) => g.current.add(e)) : C(s, n)));
        },
        [C, f, v],
      ),
      T = (0, React.useCallback)(
        (e, t) => {
          let n = o.current.project;
          if (!n) return null;
          let r = Date.now(),
            i = tc(n, e, t, r);
          return i === n
            ? null
            : ((o.current = {
              ...o.current,
              project: i,
            }),
              v((n) => tc(n, e, t, r)),
              g.current.delete(e),
              y((n) => {
                if (!n) return n;
                let r = new Set(n);
                return (r.delete(e), r.add(t), r);
              }),
              a((n) => ({
                ...n,
                selected: n.selected === e ? t : n.selected,
                viewMode: `processed`,
              })),
              _c.deleteCapture(n.id, e).catch((e) => f(`Could not delete the old photo: ${e}`)),
              i);
        },
        [y, f, v],
      ),
      E = (e) => (o.current.project?.captures ?? []).filter((t) => e(t.status)).map((e) => e.file),
      D = () => w(E((e) => e === `pending`)),
      O = () => w(E((e) => e === `failed`)),
      k = () => {
        let e = o.current.rawFiles;
        w(E((e) => e !== `processing`).filter((t) => e === null || e.has(t)));
      },
      A = () => {
        let e = [...g.current];
        (g.current.clear(),
          e.length > 0 && v((t) => $s(t, e)),
          m.current && _c.cancel().catch((e) => f(`Cancel failed: ${e}`)));
      };
    (0, React.useEffect)(() => {
      let e = !1,
        t = [],
        n = (n) =>
          void n.then((n) => {
            e ? n() : t.push(n);
          }),
        r = (e) => o.current.project?.id === e;
      return (
        n(
          _c.onCaptureDone((e) => {
            if (!r(e.projectId)) return;
            h.current.delete(e.file);
            let t = Date.now(),
              n = g.current.has(e.file);
            v((r) => {
              let i = Xs(r, e.file, e.pages, t, e.warnings ?? []);
              return n ? Qs(i, [e.file]) : i;
            });
          }),
        ),
        n(
          _c.onCaptureFailed((e) => {
            if (!r(e.projectId)) return;
            h.current.delete(e.file);
            let t = g.current.has(e.file);
            v((n) => {
              let r = Zs(n, e.file, e.error);
              return t ? Qs(r, [e.file]) : r;
            });
          }),
        ),
        n(
          _c.onCaptureAdded((e) => {
            if (!r(e.projectId)) return;
            if (e.replaces) {
              T(e.replaces, e.file);
              return;
            }
            y((t) => t && new Set([...t, e.file]));
            let t = Date.now();
            v((n) => (nc(n, [e.file]).length > 0 ? ec(n, [e.file], t) : n));
          }),
        ),
        n(
          _c.onCaptureSessionEnded((e) => {
            if (!r(e.projectId)) return;
            if (e.denied) {
              f(`Camera access is turned off — allow it in Settings, or import photos instead.`);
              return;
            }
            let t = o.current.project;
            if (!t) return;
            y((t) => t && new Set([...t, ...e.files]));
            let n = nc(t, e.files),
              i = Date.now(),
              s = n.length > 0 ? ec(t, n, i) : t;
            (n.length > 0 && v((e) => ec(e, nc(e, n), i)),
              e.files.length > 0 &&
              a((t) => ({
                ...t,
                selected: e.files[0],
                viewMode: `processed`,
              })),
              S());
            let c = new Set(e.files);
            w(
              s.captures.filter((e) => c.has(e.file) && e.status === `pending`).map((e) => e.file),
              s,
            );
          }),
        ),
        n(
          _c.onRunDone((e) => {
            let t = [...h.current].filter((e) => !g.current.has(e));
            ((h.current = new Set()), (m.current = !1));
            let n = o.current.project,
              r = n?.id === e.projectId;
            r && t.length > 0 && v((e) => $s(e, t));
            let i = [...g.current];
            (g.current.clear(),
              n && i.length > 0
                ? C(i, n)
                : a((e) => ({
                  ...e,
                  running: !1,
                })),
              r &&
              (S(),
                e.cancelled && i.length === 0
                  ? f(`Processing stopped.`)
                  : e.failed.length > 0 &&
                  f(`${e.failed.length} page${e.failed.length === 1 ? `` : `s`} could not be processed.`)));
          }),
        ),
        () => {
          ((e = !0), t.forEach((e) => e()));
        }
      );
    }, [v, S, f, w, C, y, T]);
    let j = async () => {
      try {
        let e = await a_.create(Ds(new Date()));
        a((t) => ({
          ...t,
          project: e,
          selected: null,
          stats: null,
          rawFiles: new Set(),
          viewMode: `processed`,
          defaultsPending: !1,
        }));
      } catch (e) {
        f(`Could not create project: ${e}`);
      }
    },
      M = async (e) => {
        try {
          let t = await a_.load(e),
            n = null;
          try {
            let r = await _c.listCaptures(e);
            n = new Set(r);
            let i = nc(t, r);
            i.length > 0 && ((t = ec(t, i, Date.now())), (_.current = !0));
          } catch { }
          a((e) => ({
            ...e,
            project: t,
            selected: t.captures[0]?.file ?? null,
            stats: null,
            rawFiles: n,
            viewMode: `processed`,
            defaultsPending: !1,
          }));
        } catch (e) {
          f(`Could not open project: ${e}`);
        }
      },
      N = async () => {
        let e = o.current.project,
          t = [...h.current, ...g.current];
        if (
          ((h.current = new Set()),
            g.current.clear(),
            m.current && _c.cancel().catch(() => { }),
            (_.current = !1),
            e)
        )
          try {
            await a_.saveNow($s(e, t));
          } catch (e) {
            f(`Save failed: ${e}`);
          }
        (u(null),
          a((e) => ({
            ...e,
            project: null,
            selected: null,
            stats: null,
            rawFiles: null,
            editOpen: !1,
            deleteCaptureFile: null,
            defaultsPending: !1,
          })),
          x());
      },
      F = async () => {
        let e = o.current.deleteConfirmId;
        if (e) {
          a((e) => ({
            ...e,
            deleteConfirmId: null,
          }));
          try {
            await a_.remove(e);
          } catch (e) {
            f(`Delete failed: ${e}`);
          }
          x();
        }
      },
      I = () => {
        let e = l?.trim();
        (u(null),
          e &&
          e !== o.current.project?.name &&
          v((t) => ({
            ...t,
            name: e,
          })));
      },
      L = (0, React.useRef)(!1),
      R = async (e) => {
        if (L.current) return null;
        ((L.current = !0),
          a((e) => ({
            ...e,
            importing: !0,
          })));
        try {
          return await e();
        } finally {
          ((L.current = !1),
            a((e) => ({
              ...e,
              importing: !1,
            })));
        }
      },
      z = (e, t) =>
        o.current.project?.id !== e.id &&
        (t > 0 &&
          f(
            `${t} photo${t === 1 ? ` was` : `s were`} added to “${e.name}”; open it to see ${t === 1 ? `it` : `them`}.`,
          ),
          !0),
      ee = async () => {
        let e = o.current.project;
        if (e)
          try {
            let t = await R(() =>
              _c.pickAndImport(e.id, {
                multiple: !0,
              }),
            );
            if (!t) return;
            let { stored: n, errors: r } = t;
            if (
              z(e, n.length) ||
              (r.length > 0 &&
                f(
                  r.length === 1
                    ? `Import failed: ${r[0]}`
                    : `${r.length} photos could not be added: ${r[0]}`,
                ),
                n.length === 0)
            )
              return;
            let i = Date.now(),
              s = ec(o.current.project ?? e, n, i);
            (v((e) => ec(e, n, i)),
              y((e) => e && new Set([...e, ...n])),
              a((e) => ({
                ...e,
                selected: n[0] ?? e.selected,
                viewMode: `processed`,
              })),
              S(),
              w(n, s));
          } catch (e) {
            f(`Import failed: ${e}`);
          }
      },
      B = () => {
        let e = o.current.project;
        e &&
          _c
            .startCapture(e.id, {
              spread: e.settings.layout === `spread`,
            })
            .catch((e) => f(`Could not open the camera: ${e}`));
      },
      te = (e) =>
        a((t) => ({
          ...t,
          selected: e,
        })),
      ne = (e) => {
        let { project: t, selected: n } = o.current;
        if (!t || t.captures.length === 0) return;
        let r = t.captures.findIndex((e) => e.file === n),
          i = Math.min(t.captures.length - 1, Math.max(0, r < 0 ? 0 : r + e));
        te(t.captures[i].file);
      },
      V = () => {
        let { project: e, selected: t, rawFiles: n } = o.current,
          r = e?.captures.find((e) => e.file === t);
        return !e || !r
          ? null
          : {
            project: e,
            capture: r,
            raw: n === null || n.has(r.file),
          };
      },
      H = (e) => {
        let t = V();
        if (!t || !t.raw) return;
        let { project: n, capture: r } = t,
          i = Fs(Ls(n, r).rotate, e),
          o = dc(n, r.file, i);
        (v((e) => dc(e, r.file, i)),
          a((e) => ({
            ...e,
            viewMode: `processed`,
          })),
          w([r.file], o));
      },
      re = () => {
        let e = V();
        e?.raw && w([e.capture.file], e.project);
      },
      ie = () => {
        V()?.raw &&
          a((e) => ({
            ...e,
            editOpen: !0,
          }));
      },
      ae = async () => {
        let t = V();
        if (!t || t.capture.status === `processing`) return;
        let { project: n, capture: r } = t;
        if (e.camera)
          _c.startCapture(n.id, {
            retakeOf: r.file,
            spread: r.layout === `spread`,
          }).catch((e) => f(`Could not open the camera: ${e}`));
        else
          try {
            let e = await R(() =>
              _c.pickAndImport(n.id, {
                multiple: !1,
              }),
            );
            if (!e) return;
            let { stored: t, errors: i } = e;
            if (z(n, t.length)) return;
            i.length > 0 && f(`Replace failed: ${i[0]}`);
            let [a] = t;
            if (!a) return;
            let o = T(r.file, a);
            (S(), o && w([a], o));
          } catch (e) {
            f(`Replace failed: ${e}`);
          }
      },
      U = () => {
        let e = V();
        e &&
          e.capture.status !== `processing` &&
          a((t) => ({
            ...t,
            deleteCaptureFile: e.capture.file,
          }));
      },
      se = async () => {
        let e = o.current.deleteCaptureFile,
          t = o.current.project;
        if (
          (a((e) => ({
            ...e,
            deleteCaptureFile: null,
          })),
            !e || !t)
        )
          return;
        try {
          await _c.deleteCapture(t.id, e);
        } catch (e) {
          f(`Delete failed: ${e}`);
          return;
        }
        g.current.delete(e);
        let n = Ks(t, e);
        (v((t) => ic(t, e)),
          y((t) => {
            if (!t) return t;
            let n = new Set(t);
            return (n.delete(e), n);
          }),
          a((t) => ({
            ...t,
            selected: t.selected === e ? n : t.selected,
          })),
          S());
      },
      ce = () => {
        let e = o.current.project;
        if (
          (a((e) => ({
            ...e,
            defaultsPending: !1,
          })),
            !e)
        )
          return;
        let t = new Set(qs(e));
        w(e.captures.filter((e) => t.has(e.file) && e.status === `done`).map((e) => e.file));
      },
      le = async () => {
        let e = o.current.project;
        if (!e) return;
        let t = zs(e);
        if (t.length !== 0) {
          a((e) => ({
            ...e,
            exporting: `pdf`,
          }));
          try {
            (await a_.saveNow(e),
              (await _c.exportPdf(e.id, t, `${Os(e.name)}.pdf`)) &&
              f(`Exported ${t.length} page${t.length === 1 ? `` : `s`}.`),
              S());
          } catch (e) {
            f(`Export failed: ${e}`);
          } finally {
            a((e) => ({
              ...e,
              exporting: !1,
            }));
          }
        }
      },
      ue = async () => {
        let e = o.current.project;
        if (!e) return;
        let t = zs(e);
        if (t.length !== 0) {
          a((e) => ({
            ...e,
            exporting: `ocr`,
          }));
          try {
            await a_.saveNow(e);
            let r = crypto.randomUUID(),
              { pageCount: i, hasTextLayer: a } = await _c.sendToOcr(e.id, t, r);
            (await Dm.createFromSource(r, e.name, i, a), n(r));
          } catch (e) {
            (f(`Send to OCR failed: ${e}`),
              a((e) => ({
                ...e,
                exporting: !1,
              })));
          }
        }
      },
      de = (0, React.useRef)({
        step: ne,
        handleRotate: H,
        openAdjust: ie,
        requestDelete: U,
      });
    if (
      ((de.current = {
        step: ne,
        handleRotate: H,
        openAdjust: ie,
        requestDelete: U,
      }),
        (0, React.useEffect)(() => {
          let e = (e) => {
            let t = o.current;
            if (
              !t.project ||
              t.editOpen ||
              t.deleteCaptureFile ||
              t.deleteRawsConfirm ||
              e.metaKey ||
              e.ctrlKey ||
              e.altKey ||
              s_(e.target)
            )
              return;
            let n = de.current,
              r = (t) => {
                (e.preventDefault(), t());
              };
            switch (e.key) {
              case `ArrowUp`:
              case `ArrowLeft`:
                return r(() => n.step(-1));
              case `ArrowDown`:
              case `ArrowRight`:
                return r(() => n.step(1));
              case `Delete`:
              case `Backspace`:
                return r(n.requestDelete);
              case `e`:
              case `E`:
                return r(n.openAdjust);
              case `[`:
                return r(() => n.handleRotate(-90));
              case `]`:
                return r(() => n.handleRotate(90));
            }
          };
          return (window.addEventListener(`keydown`, e), () => window.removeEventListener(`keydown`, e));
        }, []),
        !i.project)
    )
      return (
        <>
          <ScanProjectList
            projects={i.metas}
            onOpen={M}
            onCreate={j}
            onDelete={(e) =>
              a((t) => ({
                ...t,
                deleteConfirmId: e,
              }))
            }
            onBack={t}
          />
          {(0, recoveredJsx.jsx)(na, {
            isOpen: i.deleteConfirmId !== null,
            onClose: () =>
              a((e) => ({
                ...e,
                deleteConfirmId: null,
              })),
            onConfirm: F,
            title: `Delete scan project`,
            message: `This permanently deletes the project, its photos, and its processed pages.`,
            type: `error`,
            confirmText: `Delete`,
          })}
        </>
      );
    let fe = i.project,
      pe = Js(fe),
      me = zs(fe).length,
      he = i.running || pe.processing > 0,
      ge = fe.captures.find((e) => e.file === i.selected) ?? null,
      _e = ge ? Bs(fe, ge.file) : 0,
      ve = Us(fe, ge?.file ?? ``),
      ye = Hs(fe),
      be = Us(fe, i.deleteCaptureFile ?? ``),
      xe = i.defaultsPending
        ? (() => {
          let e = new Set(qs(fe));
          return fe.captures.filter((t) => e.has(t.file) && t.status === `done` && b(t.file)).length;
        })()
        : 0,
      Se = pe.done + pe.failed,
      W = he ? (
        <span className="flex items-center gap-2 text-xs text-slate-300">
          <LoaderCircleIcon size={13} className="animate-spin text-indigo-400" />
          <span className="tabular-nums">
            {`Processing · `}
            {pe.processing}
            {` left`}
          </span>
          <span className="hidden h-1.5 w-24 overflow-hidden rounded-full bg-slate-800 sm:block">
            <span
              className="block h-full bg-indigo-500 transition-all"
              style={{
                width: `${pe.total ? (Se / pe.total) * 100 : 0}%`,
              }}
            />
          </span>
        </span>
      ) : pe.failed > 0 ? (
        <button onClick={O} className="flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200">
          <TriangleExclamationPointIcon size={13} />
          {` `}
          {pe.failed}
          {` failed · Retry`}
        </button>
      ) : pe.pending > 0 ? (
        <button onClick={D} className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white">
          <ClockIcon size={13} />
          {` `}
          {pe.pending}
          {` waiting · Process`}
        </button>
      ) : pe.total > 0 ? (
        <span className="flex items-center gap-1.5 text-xs text-emerald-300">
          <CircleCheckIcon size={13} />
          {` `}
          {me}
          {` page`}
          {me === 1 ? `` : `s`}
          {` ready`}
        </span>
      ) : null;
    return (
      <div className="flex h-screen flex-col bg-slate-950 text-slate-200">
        <header
          className="flex items-center gap-3 border-b border-slate-800 bg-slate-900 px-3 py-2 sm:px-4"
          style={{
            paddingTop: `calc(0.5rem + env(safe-area-inset-top))`,
          }}
        >
          <button
            onClick={N}
            className="flex shrink-0 items-center gap-1.5 text-sm text-slate-400 hover:text-slate-200"
            title="Back to scan projects"
          >
            <ArrowLeftIcon size={16} />
            {` `}
            <span className="hidden sm:inline">Projects</span>
          </button>
          {l === null ? (
            <button
              onClick={() => u(fe.name)}
              className="group flex min-w-0 items-center gap-1.5 rounded px-1 text-sm font-medium hover:bg-slate-800"
              title="Rename project"
            >
              <span className="truncate">{fe.name}</span>
              <PencilIcon size={12} className="shrink-0 text-slate-500 group-hover:text-slate-300" />
            </button>
          ) : (
            <input
              autoFocus={!0}
              value={l}
              onChange={(e) => u(e.target.value)}
              onBlur={I}
              onKeyDown={(e) => {
                e.key === `Enter` ? I() : e.key === `Escape` && u(null);
              }}
              className="min-w-0 flex-1 rounded border border-indigo-500 bg-slate-950 px-2 py-0.5 text-sm focus:outline-none sm:max-w-xs"
              aria-label="Project name"
            />
          )}
          <div className="ml-auto shrink-0">{W}</div>
        </header>
        <div className="flex shrink-0 border-b border-slate-800 md:hidden">
          {[
            [`settings`, `Add & settings`],
            [`page`, `Page`],
            [`pages`, `Pages (${ye})`],
          ].map(([e, t]) => (
            <button
              onClick={() => c(e)}
              className={`flex-1 py-2 text-sm ${s === e ? `border-b-2 border-indigo-500 font-medium text-indigo-300` : `text-slate-400`}`}
              key={e}
            >
              {t}
            </button>
          ))}
        </div>
        <main className="flex min-h-0 flex-1">
          <ScanSettingsPanel
            className={s === `settings` ? `flex w-full md:w-72` : `hidden md:flex w-72`}
            settings={fe.settings}
            progress={pe}
            running={i.running}
            stats={i.stats}
            showCamera={e.camera}
            mlFlatten={e.mlFlatten}
            showFingers={e.fingers}
            pageOutline={e.pageOutline}
            applyDefaultsCount={xe}
            onCapture={B}
            onImport={ee}
            importing={i.importing}
            onProcessPending={D}
            onRetryFailed={O}
            onReprocessAll={k}
            onCancel={A}
            onChangeSettings={(e) => {
              let t = e.enhance !== fe.settings.enhance || e.fingers !== fe.settings.fingers;
              (v((t) => ({
                ...t,
                settings: e,
              })),
                t &&
                a((e) => ({
                  ...e,
                  defaultsPending: !0,
                })));
            }}
            onApplyDefaults={ce}
            onDeleteRaws={() =>
              a((e) => ({
                ...e,
                deleteRawsConfirm: !0,
              }))
            }
          />
          <div className={`${s === `page` ? `flex` : `hidden md:flex`} min-w-0 flex-1`}>
            <ScanPagePreview
              project={fe}
              capture={ge}
              pageNumber={_e}
              span={ve}
              totalPages={ye}
              spread={fe.settings.layout === `spread`}
              viewMode={i.viewMode}
              hasRaw={ge ? b(ge.file) : !1}
              showCamera={e.camera}
              onViewMode={(e) =>
                a((t) => ({
                  ...t,
                  viewMode: e,
                }))
              }
              onPrev={() => ne(-1)}
              onNext={() => ne(1)}
              onAdjust={ie}
              onRotate={H}
              onReprocess={re}
              onDelete={U}
              onRetake={() => void ae()}
              onCapture={B}
              onImport={ee}
              importing={i.importing}
            />
          </div>
          <ScanThumbnailList
            className={
              s === `pages`
                ? `grid w-full grid-cols-3 content-start md:flex md:w-56 md:flex-col`
                : `hidden md:flex md:w-56 md:flex-col`
            }
            project={fe}
            selected={i.selected}
            hasRaw={b}
            onSelect={(e) => {
              (te(e), s === `pages` && c(`page`));
            }}
            onActivate={() => s === `pages` && c(`page`)}
            onMove={(e, t) => v((n) => rc(n, e, t))}
          />
        </main>
        <footer
          className="flex items-center justify-end gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2 sm:px-4"
          style={{
            paddingBottom: `calc(0.5rem + env(safe-area-inset-bottom))`,
          }}
        >
          <span className="mr-auto hidden text-xs text-slate-500 sm:inline">
            {he
              ? `Export is available once processing finishes.`
              : me === 0
                ? `Add photos to get started.`
                : `${me} page${me === 1 ? `` : `s`} in the book.`}
          </span>
          <button
            onClick={le}
            disabled={me === 0 || he || i.exporting !== !1}
            className="flex items-center gap-2 rounded-md border border-slate-700 px-4 py-2 text-sm hover:bg-slate-800 disabled:opacity-50"
          >
            {i.exporting === `pdf` ? (
              <LoaderCircleIcon size={15} className="animate-spin" />
            ) : (
              <FileDownIcon size={15} />
            )}
            {` Export PDF`}
          </button>
          <button
            onClick={ue}
            disabled={me === 0 || he || i.exporting !== !1}
            className="flex items-center gap-2 rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"
          >
            {i.exporting === `ocr` ? (
              <LoaderCircleIcon size={15} className="animate-spin" />
            ) : (
              <SendIcon size={15} />
            )}
            {` Send to OCR`}
          </button>
        </footer>
        {i.editOpen && ge && (
          <ScanCropModal
            project={fe}
            file={ge.file}
            pageTitle={Gs(ve, !0)}
            mlFlatten={e.mlFlatten}
            showFingers={e.fingers}
            pageOutline={e.pageOutline}
            tools={e.tools}
            onClose={() =>
              a((e) => ({
                ...e,
                editOpen: !1,
              }))
            }
            onApply={(e, t) => {
              let n = o.current.project,
                r = ge.file;
              if (
                (a((e) => ({
                  ...e,
                  editOpen: !1,
                  viewMode: `processed`,
                })),
                  !n)
              )
                return;
              let i = (n) => uc(n, r, t, e),
                s = i(n);
              (v(i), w([r], s));
            }}
          />
        )}
        {(0, recoveredJsx.jsx)(na, {
          isOpen: i.deleteCaptureFile !== null,
          onClose: () =>
            a((e) => ({
              ...e,
              deleteCaptureFile: null,
            })),
          onConfirm: se,
          title: `Delete ${be.count > 0 ? Gs(be, !0) : `page`}?`,
          message:
            be.count > 1
              ? `Both pages and their original photo are removed from this project. This can’t be undone.`
              : `The page and its original photo are removed from this project. This can’t be undone.`,
          type: `error`,
          confirmText: be.count > 1 ? `Delete pages` : `Delete page`,
        })}
        {(0, recoveredJsx.jsx)(na, {
          isOpen: i.deleteRawsConfirm,
          onClose: () =>
            a((e) => ({
              ...e,
              deleteRawsConfirm: !1,
            })),
          onConfirm: async () => {
            a((e) => ({
              ...e,
              deleteRawsConfirm: !1,
            }));
            try {
              (await _c.deleteCaptures(fe.id), y(() => new Set()), f(`Original photos deleted.`), S());
            } catch (e) {
              f(`Delete failed: ${e}`);
            }
          },
          title: `Delete original photos`,
          message: `Processed pages are kept and can still be exported, but pages can no longer be adjusted, rotated, or re-processed. Do this only after you are happy with every page.`,
          type: `warning`,
          confirmText: `Delete photos`,
        })}
      </div>
    );
  },
  RevisionHistoryModal = React.lazy(() =>
    bn(() => import(`./RevisionHistoryModal.js`), __vite__mapDeps([4, 1, 5, 0, 6, 7])),
  ),
  MetadataModal = React.lazy(() => bn(() => import(`./MetadataModal.js`), __vite__mapDeps([8, 1, 5, 6, 7]))),
  FontManagerModal = React.lazy(() =>
    bn(() => import(`./FontManagerModal.js`), __vite__mapDeps([9, 1, 5, 7])),
  ),
  ImageManagerModal = React.lazy(() =>
    bn(() => import(`./ImageManagerModal.js`), __vite__mapDeps([10, 1, 5, 7])),
  ),
  ProjectLibraryModal = React.lazy(() =>
    bn(() => import(`./ProjectLibraryModal.js`), __vite__mapDeps([11, 1, 5, 7])),
  ),
  StartCenterModal = React.lazy(() =>
    bn(() => import(`./StartCenterModal.js`), __vite__mapDeps([12, 1, 5, 7])),
  );
export {
  React,
  bc,
  xc,
  gr,
  cr,
  _r,
  kc,
  xr,
  Dc,
  op,
  Rc,
  Hc,
  Dl,
  Ll,
  zp,
  Ol,
  Zl,
  ap,
  or,
  $l,
  Xl,
  $c,
  Yl,
  Kl,
  of,
  ip,
  hp,
  nu,
  to,
  sl,
  $f,
  si,
  sp,
  Ec,
  up,
  LicenseModal,
  ToastNotification,
  OcrStudio,
  ScanStudio,
  recoveredJsx,
  na,
  CommandPalette,
  KeyboardShortcutsModal,
  ReplacePreviewModal,
  ql,
  FindReplaceModal,
  ImportTextModal,
  SplitChapterModal,
  BookSidebar,
  jr,
  BookSearch,
  BookNavigation,
  jp,
  Mp,
  Qa,
  tp,
  EditorToolbar,
  SaveStyleTemplateModal,
  StyleTemplateModal,
  FontSizeStepper,
  VisualEditor,
  CodeEditor,
  ReaderPreview,
  MetadataModal,
  RevisionHistoryModal,
  ExportBookModal,
  FontManagerModal,
  ImageManagerModal,
  Rp,
  ProjectLibraryModal,
  StartCenterModal,
  gp,
  WebWelcomeModal,
  ReactDOM,
  formatNumber,
  Mo,
  replaceAssetReferences,
  projectLibrary,
  fu,
  ToolbarTooltip,
  revisionHistory,
  ou,
};
