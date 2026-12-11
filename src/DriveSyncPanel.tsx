import { driveSync, syncDriveNow } from './driveSync.js';
import { yn as loadReact } from './react-Be2hsI1Y.js';

const { useEffect, useRef, useState, useSyncExternalStore } = loadReact();
const buttonLayout = 'rounded-md border px-3 py-1.5 text-xs disabled:opacity-50';
const button = `${buttonLayout} border-slate-700 text-slate-200 hover:bg-slate-800`;

export function DriveSyncPanel() {
  const state = useSyncExternalStore(driveSync.subscribe, driveSync.snapshot);
  const [confirming, setConfirming] = useState(false);
  const [disconnecting, setDisconnecting] = useState(false);
  const confirmation = useRef<HTMLDialogElement>(null);
  const cancel = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = confirmation.current;
    if (!confirming || !dialog) return;
    dialog.showModal();
    cancel.current?.focus();
    return () => dialog.close();
  }, [confirming]);

  async function confirmDisconnect() {
    setDisconnecting(true);
    try {
      await driveSync.disconnect();
      setConfirming(false);
    } finally {
      setDisconnecting(false);
    }
  }
  const detail = state.message ?? (state.phase === 'checking'
    ? 'Checking local sync service…'
    : !state.configured ? 'Google Drive OAuth setup is required.'
    : !state.connected ? 'Connect Google Drive in this browser to sync all projects in this library.'
    : state.phase === 'syncing' ? 'Syncing projects…'
    : state.pending ? `${state.pending} project(s) waiting to sync.`
    : state.lastSync ? `Last checked at ${new Date(state.lastSync).toLocaleTimeString()}.`
    : 'Automatic project sync is enabled.');

  return (
    <section aria-label="Google Drive sync" className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-2.5 sm:px-5">
      <div className="min-w-0">
        <h3 className="text-xs font-semibold text-slate-200">Google Drive{state.connected && state.folderId ? ' · .eBookCraft_data' : ''}</h3>
        <p role="status" className="mt-0.5 break-words text-xs text-slate-400">{detail}</p>
      </div>
      {state.configured && (
        <div className="flex flex-wrap gap-2">
          {state.connected ? (
            <>
              <button type="button" className={button} disabled={state.phase === 'syncing'} onClick={() => void syncDriveNow()}>Sync now</button>
              <button type="button" className={button} disabled={state.phase === 'syncing' || disconnecting} onClick={() => setConfirming(true)}>Disconnect</button>
            </>
          ) : <button type="button" className={button} onClick={() => void driveSync.connect()}>Connect Google Drive</button>}
        </div>
      )}
      <dialog
        ref={confirmation}
        aria-labelledby="drive-disconnect-title"
        aria-describedby="drive-disconnect-description"
        className="drive-disconnect-dialog rounded-xl border border-slate-700 bg-slate-900 p-5 text-slate-200"
        onKeyDown={event => { if (event.key === 'Escape') event.stopPropagation(); }}
        onCancel={event => {
          event.preventDefault();
          if (!disconnecting) setConfirming(false);
        }}
      >
        <h3 id="drive-disconnect-title" className="text-base font-semibold">Disconnect Google Drive?</h3>
        <p id="drive-disconnect-description" className="mt-2 text-sm text-slate-300">
          Automatic sync will stop in this browser. Your local projects and Drive files stay where they are.
        </p>
        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button ref={cancel} type="button" className={button} disabled={disconnecting} onClick={() => setConfirming(false)}>Cancel</button>
          <button type="button" className={`${buttonLayout} destructive-confirm-button border-transparent`} disabled={disconnecting || state.phase === 'syncing'} onClick={() => void confirmDisconnect()}>
            {disconnecting ? 'Disconnecting…' : 'Disconnect Google Drive'}
          </button>
        </div>
      </dialog>
    </section>
  );
}
