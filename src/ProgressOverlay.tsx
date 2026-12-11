// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { st as LoaderCircleIcon } from './react-Be2hsI1Y.js';
var ProgressOverlay = ({ isOpen: e, message: t, progress: n }) =>
  e ? (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-xs flex items-center justify-center z-100 p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-xl shadow-2xl p-8 max-w-sm w-full text-center">
        <div className="relative inline-flex items-center justify-center mb-4">
          <LoaderCircleIcon size={48} className="text-blue-500 animate-spin" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">{t}</h3>
        <div className="w-full bg-slate-800 rounded-full h-2.5 mb-2 overflow-hidden">
          <div
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-300 ease-out"
            style={{
              width: `${Math.max(5, n)}%`,
            }}
          />
        </div>
        <p className="text-slate-400 text-sm font-mono">{Math.round(n)}%</p>
      </div>
    </div>
  ) : null;
export { ProgressOverlay };
