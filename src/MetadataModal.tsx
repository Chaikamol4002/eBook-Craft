// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { r as e } from './rolldown-runtime-XKyaHtl9.js';
import {
  J as PilcrowIcon,
  W as PlusIcon,
  a as UploadIcon,
  d as TrashIcon,
  ht as LetterBIcon,
  i as WandSparklesIcon,
  n as XIcon,
  t as c,
  yn as l,
  yt as ItalicIcon,
} from './react-Be2hsI1Y.js';
import { i as d } from './bookState.js';
import { t as ModalShell } from './ModalShell.js';
var p = e(l(), 1),
  m = c(),
  inputClass = `w-full rounded-sm border border-slate-700 bg-slate-950 p-2 text-white focus:border-blue-500 focus:outline-hidden`,
  labelClass = `mb-1 block text-xs font-medium text-slate-400`,
  actionClass = `flex items-center gap-1 rounded-sm px-2 py-1 text-xs text-slate-300 hover:bg-slate-700 hover:text-white focus:outline-hidden focus:ring-1 focus:ring-blue-500`,
  CREATOR_ROLES = [
    [`aut`, `Author`],
    [`edt`, `Editor`],
    [`trl`, `Translator`],
    [`ill`, `Illustrator`],
    [`ctb`, `Contributor`],
    [`pbl`, `Publisher`],
  ],
  createContributor = (e) => ({
    id: crypto.randomUUID(),
    name: ``,
    role: e,
  }),
  createIdentifier = () => ({
    id: crypto.randomUUID(),
    value: ``,
    scheme: `OTHER`,
  }),
  descriptionToParagraphs = (e) =>
    e.split(/(<p\b[^>]*>[\s\S]*?<\/p\s*>)/gi).flatMap((e) => {
      let t = e.trim();
      return t
        ? /^<p\b[^>]*>[\s\S]*<\/p\s*>$/i.test(t)
          ? [t]
          : e
              .split(/\r?\n/)
              .map((e) => e.trim())
              .filter(Boolean)
              .map((e) => `<p>${e}</p>`)
        : [];
    }).join(`
`),
  MetadataModal = ({ metadata: e, isOpen: c, onClose: l, onSave: S, currentCover: C, createProject = false }) => {
    const [saving, setSaving] = p.useState(false);
    const [readingCover, setReadingCover] = p.useState(false);
    const [errorMessage, setErrorMessage] = p.useState('');
    let [w, T] = (0, p.useState)(`basic`),
      [E, D] = (0, p.useState)(e),
      [O, k] = (0, p.useState)(C),
      A = (0, p.useRef)(null);
    if (
      ((0, p.useEffect)(() => {
        c && (T(`basic`), D(structuredClone(e)), k(C));
      }, [c, e, C]),
      !c)
    )
      return null;
    const saveMetadata = async () => {
      if (saving || readingCover) return;
      setSaving(true);
      setErrorMessage('');
      try {
        await S(d(E), O);
        l();
      } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : 'Could not save this book.');
      } finally {
        setSaving(false);
      }
    };
    let j = (e, t) => {
        D((n) => ({
          ...n,
          [e]: t,
        }));
      },
      M = (e, t, n) =>
        j(
          e,
          E[e].map((e) =>
            e.id === t
              ? {
                  ...e,
                  ...n,
                }
              : e,
          ),
        ),
      N = (e, t) =>
        j(
          `identifiers`,
          E.identifiers.map((n) =>
            n.id === e
              ? {
                  ...n,
                  ...t,
                }
              : n,
          ),
        ),
      P = (e, t) => {
        let n = () => {
          (A.current?.focus(), A.current?.setSelectionRange(e, t));
        };
        typeof requestAnimationFrame == `function` ? requestAnimationFrame(n) : queueMicrotask(n);
      },
      F = (e, t) => {
        let n = A.current;
        if (!n) return;
        let r = n.selectionStart,
          i = n.selectionEnd,
          a = E.description;
        (j(`description`, `${a.slice(0, r)}${e}${a.slice(r, i)}${t}${a.slice(i)}`),
          P(r + e.length, i + e.length));
      };
    return (
      <ModalShell isOpen={c} maxWidth="sm:max-w-5xl" zIndex={createProject ? 'z-60' : undefined}
        onDismiss={createProject && !saving ? l : undefined}>
        <header className="flex shrink-0 items-center justify-between border-b border-slate-800 p-5">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {createProject ? 'New eBook | Book Metadata' : 'Book Metadata'}
            </h2>
            <p className="text-xs text-slate-400">
              {createProject ? 'Set up your book before creating the project.' : 'Publication metadata is embedded in EPUB exports.'}
            </p>
          </div>
          <button onClick={l} disabled={saving} aria-label="Close metadata" className="text-slate-400 hover:text-white disabled:opacity-50">
            <XIcon />
          </button>
        </header>
        <nav className="flex shrink-0 border-b border-slate-800 px-5" aria-label="Metadata sections">
          {[`basic`, `publishing`, `accessibility`].map((e) => (
            <button
              onClick={() => T(e)}
              className={`border-b-2 px-4 py-3 text-sm capitalize ${w === e ? `border-blue-500 text-blue-300` : `border-transparent text-slate-400 hover:text-white`}`}
              key={e}
            >
              {e}
            </button>
          ))}
        </nav>
        <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overscroll-contain p-5" role="region" aria-label="Metadata fields" tabIndex={0} inert={saving}>
          {w === `basic` && (
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-1">
                <label className="flex flex-col gap-1">
                  <span className={labelClass}>Title</span>
                  <input
                    className={inputClass}
                    value={E.title}
                    onChange={(e) => j(`title`, e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className={labelClass}>Subtitle</span>
                  <input
                    className={inputClass}
                    value={E.subtitle}
                    onChange={(e) => j(`subtitle`, e.target.value)}
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className={labelClass}>Alternate titles (one per line)</span>
                  <textarea
                    className={inputClass}
                    rows={3}
                    value={E.alternateTitles.join(`
`)}
                    onChange={(e) =>
                      j(
                        `alternateTitles`,
                        e.target.value.split(`
`),
                      )
                    }
                  />
                </label>
                <section>
                  <div className="mb-2 flex items-center justify-between">
                    <span className={labelClass}>Creators</span>
                    <button
                      onClick={() => j(`creators`, [...E.creators, createContributor(`aut`)])}
                      className="text-xs text-blue-300"
                    >
                      <PlusIcon className="inline" size={14} />
                      {` Add creator`}
                    </button>
                  </div>
                  <div className="space-y-2">
                    {E.creators.map((e) => (
                      <div
                        className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] gap-2 rounded-sm border border-slate-800 p-2 sm:grid-cols-[minmax(0,1fr)_7rem_minmax(0,1fr)_auto]"
                        key={e.id}
                      >
                        <input
                          aria-label="Creator name"
                          className={`${inputClass} col-span-2 sm:col-span-1`}
                          placeholder="Name"
                          value={e.name}
                          onChange={(t) =>
                            M(`creators`, e.id, {
                              name: t.target.value,
                            })
                          }
                        />
                        <select
                          aria-label="Creator role"
                          className={inputClass}
                          value={e.role}
                          onChange={(t) =>
                            M(`creators`, e.id, {
                              role: t.target.value,
                            })
                          }
                        >
                          {CREATOR_ROLES.map(([e, t]) => (
                            <option value={e} key={e}>
                              {t}
                            </option>
                          ))}
                        </select>
                        <input
                          aria-label="Creator sort name"
                          className={inputClass}
                          placeholder="Sort as"
                          value={e.fileAs ?? ``}
                          onChange={(t) =>
                            M(`creators`, e.id, {
                              fileAs: t.target.value || void 0,
                            })
                          }
                        />
                        <button
                          aria-label="Remove creator"
                          onClick={() =>
                            j(
                              `creators`,
                              E.creators.filter((t) => t.id !== e.id),
                            )
                          }
                          className="col-start-3 row-start-1 text-red-400 sm:col-auto sm:row-auto"
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
                <div className="grid grid-cols-2 gap-3">
                  <label>
                    <span className={labelClass}>Language</span>
                    <input
                      className={inputClass}
                      value={E.language}
                      onChange={(e) => j(`language`, e.target.value)}
                    />
                  </label>
                  <label>
                    <span className={labelClass}>Publication date</span>
                    <input
                      type="date"
                      className={inputClass}
                      value={E.date}
                      onChange={(e) => j(`date`, e.target.value)}
                    />
                  </label>
                </div>
                <label>
                  <span className={labelClass}>Publisher</span>
                  <input
                    className={inputClass}
                    value={E.publisher}
                    onChange={(e) => j(`publisher`, e.target.value)}
                  />
                </label>
                <div className="mt-2">
                  <label htmlFor="book-description" className={labelClass}>
                    Description
                  </label>
                  <div
                    role="toolbar"
                    aria-label="Description formatting"
                    className="flex flex-wrap items-center gap-1 rounded-t-sm border border-slate-700 bg-slate-900 p-1"
                  >
                    <button
                      type="button"
                      aria-label="Paragraph"
                      title={`Wrap selection in <p>`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => F(`<p>`, `</p>`)}
                      className={actionClass}
                    >
                      <PilcrowIcon size={14} />
                      {` Paragraph`}
                    </button>
                    <button
                      type="button"
                      aria-label="Bold"
                      title={`Wrap selection in <strong>`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => F(`<strong>`, `</strong>`)}
                      className={actionClass}
                    >
                      <LetterBIcon size={14} />
                      {` Bold`}
                    </button>
                    <button
                      type="button"
                      aria-label="Italic"
                      title={`Wrap selection in <em>`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => F(`<em>`, `</em>`)}
                      className={actionClass}
                    >
                      <ItalicIcon size={14} />
                      {` Italic`}
                    </button>
                    <span className="mx-1 h-4 w-px bg-slate-700" />
                    <button
                      type="button"
                      aria-label="Auto paragraph"
                      title={`Wrap each unformatted line in <p>`}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        let e = descriptionToParagraphs(E.description);
                        (j(`description`, e), P(e.length, e.length));
                      }}
                      className={actionClass}
                    >
                      <WandSparklesIcon size={14} />
                      {` Auto paragraph`}
                    </button>
                  </div>
                  <textarea
                    id="book-description"
                    ref={A}
                    aria-describedby="book-description-help"
                    className="w-full rounded-b-sm border border-t-0 border-slate-700 bg-slate-950 p-2 text-white focus:border-blue-500 focus:outline-hidden"
                    rows={7}
                    value={E.description}
                    onChange={(e) => j(`description`, e.target.value)}
                  />
                  <p
                    id="book-description-help"
                    className="mt-1 text-[11px] text-slate-500"
                  >{`Supported markup: <p>, <strong>, and <em>.`}</p>
                </div>
              </div>
              <div className="space-y-3">
                <span className={labelClass}>Cover image</span>
                <div className="relative flex min-h-72 items-center justify-center rounded-lg border-2 border-dashed border-slate-700 bg-slate-950 p-4">
                  {O ? (
                    <>
                      <img src={O} alt="Cover preview" className="max-h-72 max-w-full rounded-sm" />
                      <button
                        onClick={() => k(null)}
                        aria-label="Remove cover"
                        className="absolute right-2 top-2 rounded-full bg-red-600 p-1 text-white"
                      >
                        <XIcon size={14} />
                      </button>
                    </>
                  ) : (
                    <label className="cursor-pointer text-center text-sm text-slate-400">
                      <UploadIcon className="mx-auto mb-2" />
                      Choose cover
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          let t = e.target.files?.[0];
                          if (!t) return;
                          let n = new FileReader();
                          setReadingCover(true);
                          setErrorMessage('');
                          n.onload = () => k(n.result);
                          n.onerror = () => setErrorMessage('Could not read the cover image. Choose another file.');
                          n.onloadend = () => setReadingCover(false);
                          n.readAsDataURL(t);
                        }}
                        disabled={readingCover}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>
                <label>
                  <span className={labelClass}>Cover alternative text</span>
                  <textarea
                    className={inputClass}
                    rows={3}
                    value={E.coverAltText}
                    onChange={(e) => j(`coverAltText`, e.target.value)}
                    placeholder="Describe the cover for readers who cannot see it"
                  />
                </label>
              </div>
            </div>
          )}
          {w === `publishing` && (
            <div className="space-y-6">
              <section>
                <div className="mb-2 flex items-center justify-between">
                  <span className={labelClass}>Identifiers</span>
                  <button
                    onClick={() => {
                      let e = createIdentifier();
                      j(`identifiers`, [...E.identifiers, e]);
                    }}
                    className="text-xs text-blue-300"
                  >
                    <PlusIcon className="inline" size={14} />
                    {` Add identifier`}
                  </button>
                </div>
                <div className="space-y-2">
                  {E.identifiers.map((e) => (
                    <div
                      className="grid grid-cols-[auto_8rem_1fr_auto] items-center gap-2 rounded-sm border border-slate-800 p-2"
                      key={e.id}
                    >
                      <input
                        type="radio"
                        name="primaryIdentifier"
                        aria-label={`Use ${e.value || `identifier`} as primary`}
                        checked={E.primaryIdentifierId === e.id}
                        onChange={() => j(`primaryIdentifierId`, e.id)}
                      />
                      <select
                        className={inputClass}
                        value={e.scheme ?? `OTHER`}
                        onChange={(t) =>
                          N(e.id, {
                            scheme: t.target.value,
                          })
                        }
                      >
                        {[`UUID`, `ISBN`, `DOI`, `URI`, `OTHER`].map((e) => (
                          <option key={e}>{e}</option>
                        ))}
                      </select>
                      <input
                        aria-label="Identifier value"
                        className={inputClass}
                        value={e.value}
                        onChange={(t) =>
                          N(e.id, {
                            value: t.target.value,
                          })
                        }
                      />
                      <button
                        aria-label="Remove identifier"
                        disabled={E.identifiers.length === 1}
                        onClick={() =>
                          j(
                            `identifiers`,
                            E.identifiers.filter((t) => t.id !== e.id),
                          )
                        }
                        className="text-red-400 disabled:opacity-30"
                      >
                        <TrashIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  <span className={labelClass}>Sort title</span>
                  <input
                    className={inputClass}
                    value={E.sortTitle}
                    onChange={(e) => j(`sortTitle`, e.target.value)}
                  />
                </label>
                <label>
                  <span className={labelClass}>Reading direction</span>
                  <select
                    className={inputClass}
                    value={E.direction}
                    onChange={(e) => j(`direction`, e.target.value)}
                  >
                    <option value="default">Default</option>
                    <option value="ltr">Left to right</option>
                    <option value="rtl">Right to left</option>
                  </select>
                </label>
              </div>
              <section>
                <div className="mb-2 flex items-center justify-between">
                  <span className={labelClass}>Contributors</span>
                  <button
                    onClick={() => j(`contributors`, [...E.contributors, createContributor(`edt`)])}
                    className="text-xs text-blue-300"
                  >
                    <PlusIcon className="inline" size={14} />
                    {` Add contributor`}
                  </button>
                </div>
                <div className="space-y-2">
                  {E.contributors.map((e) => (
                    <div
                      className="grid grid-cols-[1fr_8rem_1fr_auto] gap-2 rounded-sm border border-slate-800 p-2"
                      key={e.id}
                    >
                      <input
                        className={inputClass}
                        placeholder="Name"
                        value={e.name}
                        onChange={(t) =>
                          M(`contributors`, e.id, {
                            name: t.target.value,
                          })
                        }
                      />
                      <select
                        className={inputClass}
                        value={e.role}
                        onChange={(t) =>
                          M(`contributors`, e.id, {
                            role: t.target.value,
                          })
                        }
                      >
                        {CREATOR_ROLES.map(([e, t]) => (
                          <option value={e} key={e}>
                            {t}
                          </option>
                        ))}
                      </select>
                      <input
                        className={inputClass}
                        placeholder="Sort as"
                        value={e.fileAs ?? ``}
                        onChange={(t) =>
                          M(`contributors`, e.id, {
                            fileAs: t.target.value || void 0,
                          })
                        }
                      />
                      <button
                        aria-label="Remove contributor"
                        onClick={() =>
                          j(
                            `contributors`,
                            E.contributors.filter((t) => t.id !== e.id),
                          )
                        }
                        className="text-red-400"
                      >
                        <TrashIcon size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </section>
              <label>
                <span className={labelClass}>Subjects (one per line)</span>
                <textarea
                  className={inputClass}
                  rows={3}
                  value={E.subjects.join(`
`)}
                  onChange={(e) =>
                    j(
                      `subjects`,
                      e.target.value.split(`
`),
                    )
                  }
                />
              </label>
              <label>
                <span className={labelClass}>Rights</span>
                <textarea
                  className={inputClass}
                  rows={3}
                  value={E.rights}
                  onChange={(e) => j(`rights`, e.target.value)}
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  <span className={labelClass}>Edition</span>
                  <input
                    className={inputClass}
                    value={E.edition}
                    onChange={(e) => j(`edition`, e.target.value)}
                  />
                </label>
                <label>
                  <span className={labelClass}>Collection / series</span>
                  <input
                    className={inputClass}
                    value={E.collection?.name ?? ``}
                    onChange={(e) =>
                      j(
                        `collection`,
                        e.target.value
                          ? {
                              name: e.target.value,
                              type: E.collection?.type ?? `series`,
                              position: E.collection?.position,
                            }
                          : null,
                      )
                    }
                  />
                </label>
              </div>
              {E.collection && (
                <div className="grid grid-cols-2 gap-4">
                  <label>
                    <span className={labelClass}>Collection type</span>
                    <select
                      className={inputClass}
                      value={E.collection.type}
                      onChange={(e) =>
                        j(`collection`, {
                          ...E.collection,
                          type: e.target.value,
                        })
                      }
                    >
                      <option value="series">Series</option>
                      <option value="set">Set</option>
                    </select>
                  </label>
                  <label>
                    <span className={labelClass}>Position</span>
                    <input
                      type="number"
                      min="0"
                      step="0.1"
                      className={inputClass}
                      value={E.collection.position ?? ``}
                      onChange={(e) =>
                        j(`collection`, {
                          ...E.collection,
                          position: e.target.value === `` ? void 0 : Number(e.target.value),
                        })
                      }
                    />
                  </label>
                </div>
              )}
            </div>
          )}
          {w === `accessibility` && (
            <div className="space-y-5">
              <div className="rounded-sm border border-amber-800/50 bg-amber-950/20 p-3 text-xs text-amber-200">
                Declare only properties you have verified. This metadata is advisory and is not accessibility
                certification.
              </div>
              <label>
                <span className={labelClass}>Accessibility summary</span>
                <textarea
                  className={inputClass}
                  rows={4}
                  value={E.accessibility.summary}
                  onChange={(e) =>
                    j(`accessibility`, {
                      ...E.accessibility,
                      summary: e.target.value,
                    })
                  }
                />
              </label>
              <label>
                <span className={labelClass}>Access modes (one per line)</span>
                <textarea
                  className={inputClass}
                  rows={3}
                  value={E.accessibility.accessModes.join(`
`)}
                  onChange={(e) =>
                    j(`accessibility`, {
                      ...E.accessibility,
                      accessModes: e.target.value
                        .split(
                          `
`,
                        )
                        .filter(Boolean),
                    })
                  }
                />
              </label>
              <label>
                <span className={labelClass}>
                  Sufficient access-mode alternatives (one combination per line, comma-separated)
                </span>
                <textarea
                  className={inputClass}
                  rows={4}
                  value={E.accessibility.accessModeSufficient.map((e) => e.join(`,`)).join(`
`)}
                  onChange={(e) =>
                    j(`accessibility`, {
                      ...E.accessibility,
                      accessModeSufficient: e.target.value
                        .split(
                          `
`,
                        )
                        .filter(Boolean)
                        .map((e) =>
                          e
                            .split(`,`)
                            .map((e) => e.trim())
                            .filter(Boolean),
                        ),
                    })
                  }
                />
              </label>
              <div className="grid gap-4 md:grid-cols-2">
                <label>
                  <span className={labelClass}>Accessibility features (one per line)</span>
                  <textarea
                    className={inputClass}
                    rows={5}
                    value={E.accessibility.features.join(`
`)}
                    onChange={(e) =>
                      j(`accessibility`, {
                        ...E.accessibility,
                        features: e.target.value
                          .split(
                            `
`,
                          )
                          .filter(Boolean),
                      })
                    }
                  />
                </label>
                <label>
                  <span className={labelClass}>Hazards (one per line)</span>
                  <textarea
                    className={inputClass}
                    rows={5}
                    value={E.accessibility.hazards.join(`
`)}
                    onChange={(e) =>
                      j(`accessibility`, {
                        ...E.accessibility,
                        hazards: e.target.value
                          .split(
                            `
`,
                          )
                          .filter(Boolean),
                      })
                    }
                  />
                </label>
              </div>
            </div>
          )}
        </div>
        {errorMessage && <p role="alert" className="shrink-0 px-4 pb-2 text-sm text-red-300">{errorMessage}</p>}
        <footer className="flex shrink-0 justify-end gap-3 border-t border-slate-800 p-4">
          <button onClick={l} disabled={saving} className="rounded-sm px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 disabled:opacity-50">
            Cancel
          </button>
          <button
            onClick={() => void saveMetadata()}
            disabled={saving || readingCover}
            className="rounded-sm bg-blue-600 px-5 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
          >
            {saving ? (createProject ? 'Creating…' : 'Saving…') : createProject ? 'Create eBook' : 'Save metadata'}
          </button>
        </footer>
      </ModalShell>
    );
  };
export { MetadataModal as default };
