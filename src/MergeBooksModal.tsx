// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { React } from './editorCore.js';
import { _t as LayersIcon, n as XIcon, kt as GripVerticalIcon, d as TrashIcon } from './react-Be2hsI1Y.js';
var MergeBooksModal = ({ isOpen: e, files: t, onClose: n, onConfirm: r }) => {
  let [i, a] = (0, React.useState)([]),
    [o, s] = (0, React.useState)(null),
    [c, l] = (0, React.useState)(null);
  if (
    ((0, React.useEffect)(() => {
      if (e) {
        let e = new Intl.Collator(void 0, {
          numeric: !0,
          sensitivity: `base`,
        });
        (a([...t].sort((t, n) => e.compare(t.name, n.name))), s(null), l(null));
      }
    }, [e, t]),
    !e)
  )
    return null;
  let u = (e, t) => {
      (s(t), (e.dataTransfer.effectAllowed = `move`));
    },
    d = (e, t) => {
      (e.preventDefault(), o !== null && t !== c && l(t));
    },
    f = (e, t) => {
      (e.preventDefault(),
        o !== null &&
          o !== t &&
          a((e) => {
            let n = [...e],
              [r] = n.splice(o, 1);
            return (n.splice(t, 0, r), n);
          }),
        s(null),
        l(null));
    },
    p = (e) => {
      a((t) => t.filter((t, n) => n !== e));
    },
    m = i.length >= 2;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-lg shadow-xl w-full max-w-lg flex flex-col max-h-[80vh]">
        <div className="flex items-center justify-between p-4 border-b border-slate-800 shrink-0">
          <h2 className="font-semibold text-slate-100 flex items-center gap-2">
            <LayersIcon size={18} className="text-blue-400" />
            Merge EPUBs
          </h2>
          <button onClick={n} className="text-slate-400 hover:text-white p-1" title="Close">
            <XIcon size={18} />
          </button>
        </div>
        <div className="px-4 pt-3 pb-2 text-xs text-slate-400 shrink-0">{`Files will be merged in this order. Metadata & cover come from the first file.`}</div>
        <div className="flex-1 overflow-y-auto px-2 pb-2 min-h-0" onMouseLeave={() => l(null)}>
          {i.length === 0 ? (
            <div className="text-center text-slate-500 text-sm py-8">No files selected.</div>
          ) : (
            <div className="space-y-0.5">
              {i.map((e, t) => (
                <div
                  draggable={!0}
                  onDragStart={(e) => u(e, t)}
                  onDragOver={(e) => d(e, t)}
                  onDrop={(e) => f(e, t)}
                  className={`group flex items-center gap-2 px-2 py-2 text-sm rounded-sm border-t-2 border-transparent ${c === t ? `border-t-blue-400` : ``} text-slate-300 hover:bg-slate-800`}
                  key={`${e.name}-${e.size}-${e.lastModified}`}
                >
                  <div className="cursor-grab text-slate-600 hover:text-slate-300">
                    <GripVerticalIcon size={14} />
                  </div>
                  <span className="text-slate-500 text-xs w-6 shrink-0 select-none">{t + 1}.</span>
                  <span className="truncate flex-1 select-none" title={e.name}>
                    {e.name}
                  </span>
                  <button
                    onClick={() => p(t)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-red-400 transition-opacity"
                    title="Remove from list"
                  >
                    <TrashIcon size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center justify-end gap-2 p-4 border-t border-slate-800 shrink-0">
          <button onClick={n} className="px-3 py-1.5 text-sm text-slate-300 hover:text-white">
            Cancel
          </button>
          <button
            onClick={() => r(i)}
            disabled={!m}
            className="px-3 py-1.5 text-sm rounded-sm bg-blue-600 hover:bg-blue-500 text-white disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed"
          >
            {`Merge `}
            {i.length}
            {` file`}
            {i.length === 1 ? `` : `s`}
          </button>
        </div>
      </div>
    </div>
  );
};
export { MergeBooksModal };
