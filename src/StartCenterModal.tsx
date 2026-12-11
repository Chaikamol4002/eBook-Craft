// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import './rolldown-runtime-XKyaHtl9.js';
import {
  F as ScanLineIcon,
  Nt as FilePlusIcon,
  _t as LayersIcon,
  a as UploadIcon,
  n as XIcon,
  on as CameraIcon,
  t as o,
  un as BookOpenIcon,
  yn as c,
} from './react-Be2hsI1Y.js';
import { t as ModalShell } from './ModalShell.js';
c();
var u = o(),
  StartAction = ({ icon: e, title: t, description: n, onClick: r, primary: i = !1 }) => (
    <button
      type="button"
      onClick={r}
      className={`flex min-h-28 flex-col items-start rounded-xl border p-4 text-left transition-colors ${i ? `border-blue-500/50 bg-blue-600/10 hover:bg-blue-600/20` : `border-slate-700 bg-slate-950/50 hover:border-slate-600 hover:bg-slate-800`}`}
    >
      <span className={i ? `text-blue-400` : `text-slate-400`}>{e}</span>
      <span className="mt-3 text-sm font-semibold text-slate-100">{t}</span>
      <span className="mt-1 text-xs leading-5 text-slate-500">{n}</span>
    </button>
  ),
  StartCenterModal = ({
    isOpen: o,
    onClose: c,
    onNewBook: f,
    onImport: p,
    onMerge: m,
    onOpenSample: h,
    showOcr: g,
    onOpenOcr: _,
    showScan: v,
    onOpenScan: y,
  }) => {
    let b = (e) => {
      (c(), e());
    };
    return (
      <ModalShell isOpen={o} maxWidth="sm:max-w-3xl" onDismiss={c}>
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-800 px-5 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-100">Start your book</h2>
            <p className="mt-1 text-sm text-slate-500">
              Begin with a blank project, existing files, or the bundled sample.
            </p>
          </div>
          <button
            type="button"
            onClick={c}
            aria-label="Close start center"
            className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <XIcon size={19} />
          </button>
        </header>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <StartAction
              primary={!0}
              icon={<FilePlusIcon size={22} />}
              title="Create a blank book"
              description="Start with one chapter and your default template."
              onClick={() => b(f)}
            />
            <StartAction
              icon={<UploadIcon size={22} />}
              title="Import a book or document"
              description="Open EPUB, Project ZIP, DOCX, TXT, or Markdown."
              onClick={() => b(p)}
            />
            <StartAction
              icon={<LayersIcon size={22} />}
              title="Merge EPUBs"
              description="Combine several EPUB files in a controlled order."
              onClick={() => b(m)}
            />
            <StartAction
              icon={<BookOpenIcon size={22} />}
              title="Open sample book"
              description="Explore a separate two-chapter accessible sample."
              onClick={() => b(h)}
            />
            {g && (
              <StartAction
                icon={<ScanLineIcon size={22} />}
                title="OCR Studio"
                description="Extract editable text from an existing PDF."
                onClick={() => b(_)}
              />
            )}
            {v && (
              <StartAction
                icon={<CameraIcon size={22} />}
                title="Scan Studio"
                description="Capture or clean page photographs before OCR."
                onClick={() => b(y)}
              />
            )}
          </div>
        </div>
        <footer className="shrink-0 border-t border-slate-800 px-5 py-3 text-right">
          <button
            type="button"
            onClick={c}
            className="rounded-md px-3 py-2 text-sm text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            Continue editing
          </button>
        </footer>
      </ModalShell>
    );
  };
export { StartCenterModal as default };
