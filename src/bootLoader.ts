const bootStartedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
const MIN_BOOT_DISPLAY_MS = 420;
let dismissed = false;

function syncSliderRatio(input: HTMLInputElement) {
  if (input.type !== 'range' || input.parentElement?.classList.contains('dual-range')) return;
  const min = input.min === '' ? 0 : Number(input.min);
  const max = input.max === '' ? 100 : Number(input.max);
  const val = Number(input.value);
  const ratio = max > min ? Math.max(0, Math.min(1, (val - min) / (max - min))) : 0;
  input.style.setProperty('--slider-ratio', String(ratio));
}

export function initBootLoader() {
  const onRangeEvent = (event: Event) => {
    if (event.target instanceof HTMLInputElement) syncSliderRatio(event.target);
  };
  document.addEventListener('input', onRangeEvent, true);
  document.addEventListener('change', onRangeEvent, true);

  const statusEl = document.getElementById('app-boot-status');
  if (statusEl) {
    let hasActiveProject = false;
    try {
      hasActiveProject = Boolean(sessionStorage.getItem('ebookCraftActiveProjectId'));
    } catch {}
    statusEl.textContent = hasActiveProject ? 'Reloading project…' : 'Loading library…';
  }
  // Safety fallback so the loader can never stay stuck if an unexpected runtime error occurs.
  window.setTimeout(() => {
    dismissBootLoader(0);
  }, 4000);
}

export function dismissBootLoader(minDurationMs = MIN_BOOT_DISPLAY_MS) {
  if (dismissed) return;
  const loader = document.getElementById('app-boot-loader');
  if (!loader) {
    dismissed = true;
    return;
  }
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  const elapsed = now - bootStartedAt;
  const remaining = Math.max(0, minDurationMs - elapsed);

  window.setTimeout(() => {
    if (dismissed) return;
    dismissed = true;
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        loader.classList.add('is-leaving');
        window.setTimeout(() => {
          loader.remove();
        }, 400);
      });
    });
  }, remaining);
}
