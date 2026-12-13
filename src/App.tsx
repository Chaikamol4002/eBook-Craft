// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import {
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
  ReactDOM,
} from './editorCore.js';
import { n as createBookState, o as nn, a as Ut, C as Ot } from './bookState.js';
import { ProgressOverlay } from './ProgressOverlay.js';
import { Ft as FileDownIcon, n as XIcon, Kt as CodeIcon, Lt as EyeIcon } from './react-Be2hsI1Y.js';
import { GettingStarted } from './GettingStarted.js';
import { BookHealth } from './BookHealth.js';
import { WritingSession } from './WritingSession.js';
import { EditorStatusBar } from './EditorStatusBar.js';
import { MergeBooksModal } from './MergeBooksModal.js';
import { dismissBootLoader } from './bootLoader.js';
function App() {
  let [e, t] = (0, React.useState)(createBookState),
    [n, r] = (0, React.useState)(`book`),
    [i, a] = (0, React.useState)(null),
    { ocrCaps: o, scanCaps: s, isApple: c, isAndroid: l } = bc(),
    u = xc(),
    [d, f] = (0, React.useState)(!1),
    m = (0, React.useCallback)(() => f(!0), []),
    h = (0, React.useCallback)(() => f(!1), []),
    g = (0, React.useRef)(e),
    _ = (0, React.useRef)(0),
    v = (0, React.useRef)(e);
  (0, React.useEffect)(() => {
    ((g.current = e), v.current !== e && ((v.current = e), (_.current += 1)));
  }, [e]);
  let [y, b] = (0, React.useState)(`1`),
    [x, C] = (0, React.useState)(!1),
    [newBookDraft, setNewBookDraft] = (0, React.useState)(null),
    [T, E] = (0, React.useState)(!1),
    [D, O] = (0, React.useState)(!1),
    [k, A] = (0, React.useState)(!1),
    [j, M] = (0, React.useState)(!1),
    [N, P] = (0, React.useState)(2),
    [F, I] = (0, React.useState)(!1),
    [L, R] = (0, React.useState)(!1),
    [z, ee] = (0, React.useState)(!1),
    [B, te] = (0, React.useState)(() => {
      try {
        return !sessionStorage.getItem('ebookCraftActiveProjectId');
      } catch {
        return true;
      }
    }),
    [ne, V] = (0, React.useState)(!1),
    H = (0, React.useRef)(null),
    [re, ie] = (0, React.useState)([]),
    [ae, oe] = (0, React.useState)(null),
    [U, se] = (0, React.useState)(!1),
    [ce, le] = (0, React.useState)(null),
    [ue, de] = (0, React.useState)(!1),
    [fe, pe] = (0, React.useState)(!1),
    [me, he] = (0, React.useState)(!1),
    [ge, _e] = (0, React.useState)({
      isOpen: !1,
      title: ``,
      message: ``,
      onConfirm: () => {},
      isAlert: !1,
    }),
    [ve, ye] = (0, React.useState)(gr),
    [be, xe] = (0, React.useState)(cr),
    [Se, W] = (0, React.useState)(null),
    dismissToast = (0, React.useCallback)(() => W(null), []),
    [Ce, we] = (0, React.useState)(`chapters`),
    [Te, Ee] = (0, React.useState)(_r),
    [De, Oe] = (0, React.useState)(() => new Set()),
    [ke, Ae] = (0, React.useState)(!1),
    [je, Me] = (0, React.useState)(``),
    [Ne, Pe] = (0, React.useState)(0),
    [Fe, Ie] = (0, React.useState)(!1),
    [Le, Re] = (0, React.useState)(!1),
    [ze, Be] = (0, React.useState)(`source`),
    [Ve, He] = (0, React.useState)(14),
    [Ue, We] = (0, React.useState)(100),
    [Ke, qe] = (0, React.useState)(14),
    [Je, Ye] = (0, React.useState)(!1),
    [Xe, Ze] = (0, React.useState)(!0),
    Qe = (0, React.useRef)(ze);
  (0, React.useEffect)(() => {
    Qe.current = ze;
  }, [ze]);
  let [$e, et] = (0, React.useState)(null),
    tt = (0, React.useCallback)((e, t) => {
      (Pe(e), Me(t));
    }, []),
    nt = (0, React.useCallback)((e, t, n, r = `warning`, confirmText, secondaryText, onSecondary) => {
      _e({
        isOpen: !0,
        title: e,
        message: t,
        onConfirm: () => {
          (n(),
            _e((e) => ({
              ...e,
              isOpen: !1,
            })));
        },
        onSecondary: onSecondary
          ? () => {
              (onSecondary(),
                _e((e) => ({
                  ...e,
                  isOpen: !1,
                })));
            }
          : void 0,
        isAlert: !1,
        type: r,
        confirmText,
        secondaryText,
      });
    }, []),
    rt = (0, React.useCallback)((e, t, n = `info`) => {
      _e({
        isOpen: !0,
        title: e,
        message: t,
        onConfirm: () =>
          _e((e) => ({
            ...e,
            isOpen: !1,
          })),
        isAlert: !0,
        type: n,
      });
    }, []),
    it = (0, React.useRef)(Date.now()).current,
    [at, ot] = (0, React.useState)(it),
    st = (0, React.useRef)(it),
    ct = (0, React.useCallback)(() => {
      let e = Date.now();
      ((st.current = e), ot(e));
    }, []),
    lt = (0, React.useCallback)(() => {
      Qe.current === `visual` && ct();
    }, [ct]),
    {
      pushHistory: ut,
      resetHistory: dt,
      invalidateRedo: ft,
      handleUndo: pt,
      handleRedo: mt,
      canUndo: ht,
      canRedo: gt,
      undoLabel: _t,
      redoLabel: vt,
    } = kc({
      stateRef: g,
      setState: t,
      setToastMessage: W,
      bumpEditorVersion: ct,
    }),
    yt = (0, React.useRef)(null),
    bt = (0, React.useRef)(null),
    xt = (0, React.useCallback)(
      (e) =>
        new Promise((t) => {
          (bt.current?.(null), (bt.current = t), le(e));
        }),
      [],
    ),
    St = (0, React.useRef)(null),
    Ct = (0, React.useCallback)(() => {
      let e = g.current,
        n = St.current?.flush();
      if (n) {
        let r = e.chapters.findIndex((e) => e.id === n.chapterId);
        if (r >= 0 && e.chapters[r].content !== n.content) {
          let i = [...e.chapters];
          ((i[r] = {
            ...i[r],
            content: n.content,
          }),
            (e = {
              ...e,
              chapters: i,
            }),
            (g.current = e),
            (v.current = e),
            (_.current += 1),
            t(e));
        }
      }
      return {
        state: structuredClone(e),
        stateVersion: _.current,
        editorVersion: st.current,
      };
    }, []),
    [wt, Tt] = (0, React.useState)(!1),
    G = new URLSearchParams(window.location.search).get(`secret`) === `true`;
  (0, React.useEffect)(() => {
    window.innerWidth < 768 &&
      t((e) => ({
        ...e,
        viewMode: `edit`,
      }));
  }, []);
  let Et = (0, React.useCallback)((e) => {
      (Be(e),
        xr
          .update({
            editorMode: e,
          })
          .catch(() => {}));
    }, []),
    Dt = (0, React.useCallback)((e) => {
      (He(e),
        xr
          .update({
            editorFontSize: e,
          })
          .catch(() => {
            W(`Could not save editor text size.`);
          }));
    }, []),
    K = (0, React.useCallback)((e) => {
      (We(e),
        xr
          .update({
            visualEditorZoom: e,
          })
          .catch(() => {
            W(`Could not save visual editor zoom.`);
          }));
    }, []),
    kt = (0, React.useCallback)((e) => {
      (qe(e),
        xr
          .update({
            ocrFontSize: e,
          })
          .catch(() => {
            W(`Could not save OCR text size.`);
          }));
    }, []),
    At = (0, React.useCallback)((e) => {
      (Ze(e),
        xr
          .update({
            wordWrap: e,
          })
          .catch(() => {}));
    }, []),
    jt = (0, React.useCallback)(() => {
      let e = !Le;
      (Re(e),
        xr
          .update({
            sidebarCollapsed: e,
          })
          .catch(() => {}));
    }, [Le]),
    Mt = (0, React.useCallback)((e) => {
      (Ee(e),
        we((t) => (e.includes(t) ? t : e[0])),
        xr
          .update({
            sidebarTabs: e,
          })
          .catch(() => {
            W(`Could not save sidebar tabs.`);
          }));
    }, []),
    Nt = (0, React.useCallback)((e) => {
      (ye(e),
        xr
          .update({
            preview: e,
          })
          .catch(() => {}));
    }, []),
    Pt = (0, React.useCallback)((e) => {
      t((t) => ({
        ...t,
        viewMode: e,
        ...(e === `preview`
          ? {
              onboarding: {
                ...t.onboarding,
                previewVisited: !0,
              },
            }
          : {}),
      }));
    }, []),
    Ft = (0, React.useCallback)((e) => {
      (Ye(e),
        xr
          .update({
            typewriterMode: e,
          })
          .catch(() => {}));
    }, []),
    {
      editorSyncRequest: It,
      previewSyncRequest: Lt,
      handleEditorLineChange: Rt,
      handlePreviewLineSelect: zt,
    } = Dc({
      activeChapterId: e.activeChapterId,
      chapters: e.chapters,
      previewChapterId: y,
      setPreviewChapterId: b,
      syncState: $e,
      setSyncState: et,
    }),
    {
      userTemplates: Bt,
      setUserTemplates: Vt,
      defaultTemplateId: Ht,
      defaultTemplateIdRef: Wt,
      settingsHydrated: Gt,
      templatesHydrated: Kt,
      templateImportInputRef: qt,
      handleSaveTemplate: Jt,
      handleDeleteTemplate: Yt,
      handleSetDefaultTemplate: Xt,
      handleUpsertTemplate: Zt,
      handleExportTemplate: Qt,
      handleImportTemplateClick: $t,
      handleTemplateFilePicked: en,
    } = op({
      setToastMessage: W,
      showAlert: rt,
      showConfirm: nt,
    });
  (0, React.useEffect)(() => {
    xr.load()
      .then((e) => {
        (Be(e.editorMode),
          He(e.editorFontSize),
          We(e.visualEditorZoom),
          qe(e.ocrFontSize),
          Re(e.sidebarCollapsed),
          Ee(e.sidebarTabs),
          we((t) => (e.sidebarTabs.includes(t) ? t : e.sidebarTabs[0])),
          ye(e.preview),
          Ye(e.typewriterMode),
          e.wordWrap !== null && Ze(e.wordWrap),
          xe(e.exportFilenameTemplate));
      })
      .catch(() => {});
  }, []);
  let {
      projects: rn,
      setProjects: an,
      currentProjectId: on,
      saveStatus: sn,
      lastSavedAt: cn,
      markDirty: ln,
      hydrated: un,
      isPristineNewBookRef: dn,
      pristineTick: fn,
      applyProjectRecord: pn,
      saveCurrentNow: mn,
      cancelPendingAutosave: hn,
      openStateAsNewProject: q,
      handleSwitchProject: gn,
      handleCloseProject,
      handleDeleteProject: _n,
      handleClearAllBooks: vn,
      handleArchiveProject: yn,
      refreshProjects: bn,
    } = Rc(e, {
      captureLiveState: Ct,
      setState: t,
      setPreviewChapterId: b,
      setToastMessage: W,
      setIsSidebarOpen: Ie,
      bumpEditorVersion: ct,
      resetHistory: dt,
    }),
    xn = (0, React.useCallback)(
      (e) => {
        let t = rn.find((t) => t.id === e);
        nt(
          `Move Book to Trash`,
          `Move “${t?.name || `this book`}” to Trash? It can be restored for 30 days.`,
          () => {
            _n(e);
          },
          `error`,
          `Move to Trash`,
        );
      },
      [_n, rn, nt],
    ),
    Sn = (0, React.useCallback)(() => {
      nt(
        `Move All Books to Trash`,
        `Move every book that is not already trashed into Trash? They can be restored for 30 days.`,
        () => {
          vn();
        },
        `warning`,
      );
    }, [vn, nt]),
    Cn = Hc({
      projectId: on,
      captureLiveState: Ct,
      stateVersionRef: _,
      editorVersionRef: st,
      setState: t,
      setToastMessage: W,
    }),
    wn = Dl(e);
  ((0, React.useEffect)(() => {
    Oe(new Set());
  }, [on]),
    (0, React.useEffect)(() => {
      let t = new Set(e.chapters.map((e) => e.id));
      Oe((e) => {
        let n = new Set([...e].filter((e) => t.has(e)));
        return n.size === e.size ? e : n;
      });
    }, [e.chapters]));
  const libraryOpen = B || !on;
  (0, React.useEffect)(() => {
    if (!un) return;
    let cancelled = false;
    (async () => {
      if (libraryOpen) {
        await import('./ProjectLibraryModal.js').catch(() => {});
      }
      if (!cancelled) dismissBootLoader();
    })();
    return () => {
      cancelled = true;
    };
  }, [un, libraryOpen]);
  (0, React.useEffect)(() => {
    if (!un) return;
    try {
      if (on) {
        sessionStorage.setItem('ebookCraftActiveProjectId', on);
      } else {
        sessionStorage.removeItem('ebookCraftActiveProjectId');
      }
    } catch {}
  }, [un, on]);
  const requestLeaveProject = (0, React.useCallback)(() => {
    if (!on) {
      te(!0);
      return;
    }
    const activeBook = rn.find((item) => item.id === on);
    nt(
      `Close Project?`,
      `Do you want to save and close “${activeBook?.name || e.metadata.title || `this project`}” and return to Project Library?`,
      () => {
        void handleCloseProject(true).then(() => te(!0));
      },
      `info`,
      `Save and Close`,
    );
  }, [on, rn, e.metadata.title, nt, handleCloseProject]);
  (0, React.useEffect)(() => {
    e.onboarding.dismissed
      ? V(!1)
      : !libraryOpen && zp({
          hydrated: un,
          projectId: on,
          onboardingDismissed: e.onboarding.dismissed,
          startCenterShown: e.onboarding.startCenterShown,
          welcomeReady: !0,
          welcomeOpen: !1,
          shownProjectId: H.current,
        }) &&
        ((H.current = on),
        t((e) =>
          e.onboarding.startCenterShown
            ? e
            : {
                ...e,
                onboarding: {
                  ...e.onboarding,
                  startCenterShown: !0,
                },
              },
        ),
        V(!0));
  }, [on, un, libraryOpen, e.onboarding.dismissed, e.onboarding.startCenterShown]);
  let En = Ol({
      cancelPendingAutosave: hn,
      saveCurrentNow: mn,
      applyProjectRecord: pn,
      setProjects: an,
      setToastMessage: W,
      returnToBook: (0, React.useCallback)(() => r(`book`), []),
    }),
    Dn = () => {
      setNewBookDraft(createBookState());
    },
    {
      handleAddChapter: On,
      handlePrependChapter: kn,
      handlePrependCover: An,
      handlePrependInfo: jn,
      handleReorderChapters: Mn,
      handleDeleteChapter: Nn,
      duplicateChapters: Pn,
      mergeChapters: Fn,
      deleteChapters: In,
      moveChapterBlock: Ln,
      renameChapters: Rn,
      classifyChapters: zn,
      updateChapterContentById: J,
      updateChapterContent: Bn,
      updateChapterTitle: Vn,
      updateChapterTitleById: Hn,
      updateGlobalCss: Un,
    } = Zl({
      state: e,
      setState: t,
      userTemplates: Bt,
      pushHistory: ut,
      invalidateRedo: ft,
      runCheckpointedMutation: Cn.runCheckpointedMutation,
      remountVisualEditor: lt,
      setIsMetadataOpen: C,
      showAlert: rt,
      showConfirm: nt,
    }),
    Wn = ap({
      state: e,
      setState: t,
      userTemplates: Bt,
      pushHistory: ut,
      bumpEditorVersion: ct,
      remountVisualEditor: lt,
      setIsLoading: Ae,
      updateProgress: tt,
    });
  (0, React.useEffect)(() => {
    if (
      un &&
      Gt &&
      Kt &&
      dn.current &&
      e.fonts.length === 0 &&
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
em { font-style: normal; text-decoration: underline; }`
    ) {
      dn.current = !1;
      let e = Wt.current,
        t = e && (or[e] || Bt.some((t) => t.id === e)) ? e : `sarabunChula`;
      Wn(t, !1);
    }
  }, [un, Gt, Kt, fn, e.fonts.length, e.globalCss]);
  let {
      handleFormatContent: Gn,
      handleAutoParagraph: Kn,
      handleRegexReplace: qn,
      handleSplitChapter: Jn,
      handleManualSplit: Yn,
      handleResetStyles: Xn,
      handleRegenerateChapterTitles: Zn,
    } = $l({
      state: e,
      setState: t,
      pushHistory: ut,
      runCheckpointedMutation: Cn.runCheckpointedMutation,
      bumpEditorVersion: ct,
      remountVisualEditor: lt,
      setToastMessage: W,
      showAlert: rt,
      showConfirm: nt,
    }),
    {
      handleAddImage: Qn,
      handleAddImagesFromManager: $n,
      handleRemoveImage: er,
      handleInsertImage: tr,
      renameImage: nr,
      replaceImage: rr,
      cleanupOrphans: ir,
      consolidateDuplicates: ar,
      setAsCover: sr,
    } = Xl({
      stateRef: g,
      setState: t,
      insertChapterImageRef: yt,
      requestImageIntent: xt,
      setIsImageManagerOpen: O,
      setToastMessage: W,
      pushHistory: ut,
      runCheckpointedMutation: Cn.runCheckpointedMutation,
      showAlert: rt,
    }),
    lr = $c({
      stateRef: g,
      setState: t,
      pushHistory: ut,
      showAlert: rt,
      runCheckpointedMutation: Cn.runCheckpointedMutation,
    }),
    {
      handleJumpToMatch: ur,
      handleGoToSource: dr,
      handleGoToIssue: fr,
      handleReplaceMatch: pr,
    } = Yl({
      stateRef: g,
      setState: t,
      setSyncState: et,
      setEditorMode: Be,
      setIsSidebarOpen: Ie,
      setIsExportModalOpen: A,
      setPackageIssues: ie,
      setToastMessage: W,
      pushHistory: ut,
      remountVisualEditor: lt,
    }),
    mr = (0, React.useCallback)((e, t, n) => {
      try {
        oe(
          Kl(g.current.chapters, e, t, n, {
            kind: `all`,
          }),
        );
      } catch (e) {
        W(e instanceof Error ? e.message : `Invalid replacement pattern.`);
      }
    }, []),
    {
      mergeFileInputRef: hr,
      mergeFiles: vr,
      handleMergeClick: yr,
      handleMergeFilesPicked: br,
      handleMergeConfirm: Sr,
      handleMergeCancel: Cr,
    } = of({
      stateRef: g,
      openStateAsNewProject: q,
      setIsMergeModalOpen: Tt,
      setIsLoading: Ae,
      updateProgress: tt,
      showAlert: rt,
    }),
    {
      fileInputRef: wr,
      importBookFile: Tr,
      handleFileImport: Er,
      openImportPicker: Dr,
    } = ip({
      state: e,
      importAsNewProject: libraryOpen,
      setState: t,
      stateRef: g,
      userTemplates: Bt,
      defaultTemplateIdRef: Wt,
      applyTemplate: Wn,
      openStateAsNewProject: async (...args) => {
        await q(...args);
        te(false);
      },
      pushHistory: ut,
      bumpEditorVersion: ct,
      setIsLoading: Ae,
      updateProgress: tt,
      showAlert: libraryOpen ? (_title, message) => W(message) : rt,
    }),
    { isFileDragActive: Or } = hp({
      enabled: n === `book` && !libraryOpen && !newBookDraft && !ke,
      importFile: Tr,
      hydrated: un,
      setAppMode: r,
      setToastMessage: W,
    }),
    {
      settingsImportInputRef: kr,
      handleExportSettings: Ar,
      handleImportSettingsClick: Mr,
      handleSettingsFilePicked: Pr,
    } = nu({
      setUserTemplates: Vt,
      setToastMessage: W,
      showAlert: rt,
    }),
    Fr = (0, React.useMemo)(() => to(e.activeTemplateId ?? null, Bt), [e.activeTemplateId, Bt]),
    Ir = (0, React.useMemo)(
      () =>
        k
          ? sl(e, {
              epubVersion: N,
            })
          : [],
      [k, e, N],
    ),
    { performExport: Lr, handleExportClick: Rr } = $f({
      state: e,
      captureLiveState: Ct,
      currentProjectId: on,
      onExportSuccess: (e) => {
        (t((t) => ({
          ...t,
          lastExportFormat: e,
          onboarding: {
            ...t.onboarding,
            successfulExport: !0,
          },
        })),
          bn());
      },
      userTemplates: Bt,
      footnoteTemplate: Fr,
      validationIssues: Ir,
      setIsExportModalOpen: A,
      setPackageIssues: ie,
      setIsLoading: Ae,
      updateProgress: tt,
      setToastMessage: W,
      showAlert: rt,
    }),
    zr =
      ge.isOpen ||
      d ||
      x ||
      T ||
      D ||
      k ||
      ue ||
      U ||
      fe ||
      me ||
      wt ||
      j ||
      libraryOpen ||
      newBookDraft !== null ||
      ne ||
      ae !== null ||
      ce !== null,
    Br = () =>
      g.current.activeChapterId
        ? (Ct(), ee(!0), Ie(!1), window.requestAnimationFrame(() => St.current?.focus()), !0)
        : !1,
    Vr = () => ee(!1);
  (0, React.useEffect)(() => {
    if (!z) return;
    if (!e.activeChapterId) {
      ee(!1);
      return;
    }
    let t = (e) => {
      e.key !== `Escape` || zr || F || L || (e.preventDefault(), ee(!1));
    };
    return (window.addEventListener(`keydown`, t), () => window.removeEventListener(`keydown`, t));
  }, [zr, F, L, z, e.activeChapterId]);
  let Ur = (t) => {
      switch ((t !== `command.palette` && t !== `command.shortcuts` && Ct(), t)) {
        case `command.palette`:
          return (I(!0), !0);
        case `command.shortcuts`:
          return (R(!0), !0);
        case `project.new`:
          return (Dn(), !0);
        case `project.import`:
          return (Dr(), !0);
        case `project.merge`:
          return (yr(), !0);
        case `project.library`:
          return (te(!0), !0);
        case `project.export`:
          return (Rr(), !0);
        case `book.metadata`:
          return (C(!0), !0);
        case `book.images`:
          return (O(!0), !0);
        case `book.fonts`:
          return (E(!0), !0);
        case `book.templates`:
          return (he(!0), !0);
        case `book.revisions`:
          return (M(!0), !0);
        case `book.resetStyles`:
          return (Xn(), !0);
        case `sidebar.chapters`:
          return (we(`chapters`), Ie(!0), !0);
        case `sidebar.outline`:
          return (we(`outline`), Ie(!0), !0);
        case `sidebar.search`:
          return (we(`search`), Ie(!0), Re(!1), !0);
        case `sidebar.health`:
          return (we(`health`), Ie(!0), !0);
        case `sidebar.writing`:
          return (we(`writing`), Ie(!0), !0);
        case `chapter.add`:
          return (On(), !0);
        case `chapter.duplicate`:
          return (
            Pn(De.size > 0 ? [...De] : e.activeChapterId ? [e.activeChapterId] : []),
            e.activeChapterId !== null
          );
        case `chapter.delete`:
          return (
            In(De.size > 0 ? [...De] : e.activeChapterId ? [e.activeChapterId] : []),
            e.activeChapterId !== null
          );
        case `chapter.merge`:
          return (Fn([...De]), De.size >= 2);
        case `transform.format`:
          return (
            Gn({
              kind: `current`,
            }),
            e.activeChapterId !== null
          );
        case `transform.autoParagraph`:
          return (
            Kn({
              kind: `current`,
            }),
            e.activeChapterId !== null
          );
        case `transform.regexReplace`:
          return e.activeChapterId ? (se(!0), !0) : !1;
        case `transform.split`:
          return (de(!0), e.activeChapterId !== null);
        case `transform.regenerateTitles`:
          return (Zn(), !0);
        case `view.edit`:
          return (Pt(`edit`), !0);
        case `view.split`:
          return (Pt(`split`), !0);
        case `view.preview`:
          return (Pt(`preview`), !0);
        case `preview.linkTest`:
          return (Pt(`preview`), !0);
        case `writing.focus`:
          return Br();
        default:
          return t.startsWith(`editor.`) ? (St.current?.execute(t) ?? !1) : !1;
      }
    },
    Wr = (0, React.useMemo)(
      () =>
        si.map((t) => {
          let n = t.scope === `chapter` || t.id === `writing.focus`,
            r = t.id === `chapter.merge`,
            i = (!n || e.activeChapterId !== null) && (!r || De.size >= 2);
          return {
            definition: t,
            visible: !0,
            enabled: i,
            ...(i
              ? {}
              : {
                  reason: r ? `Select at least two chapters` : `Open a chapter`,
                }),
          };
        }),
      [De, e.activeChapterId],
    ),
    { handleGlobalKeyDown: Gr } = sp({
      runCommand: Ur,
      disabled: zr || F || L,
    }),
    Kr = e.chapters.find((t) => t.id === e.activeChapterId),
    qr = e.chapters.find((e) => e.id === y) || e.chapters[0],
    { currentStats: Jr, bookStats: Yr } = Ec(e.chapters, Kr),
    Xr = up(on, e.writingGoal, Yr),
    Zr = (
      <LicenseModal
        isOpen={d && u.status?.kind !== `not_applicable`}
        onClose={h}
        status={u.status}
        busy={u.busy}
        onActivate={u.activate}
        onBuy={u.buy}
        onRefresh={u.refresh}
        onListActivations={u.listActivations}
        onDeactivate={u.deactivate}
      />
    );
  return n === `ocr` ? (
    <>
      <ToastNotification message={Se} onDismiss={dismissToast} />
      {Zr}
      <OcrStudio
        capabilities={o}
        textSize={Ke}
        onTextSizeChange={kt}
        onBackToBook={() => {
          (r(`book`), a(null));
        }}
        onSendToBook={En}
        showToast={W}
        initialProjectId={i ?? void 0}
        licenseStatus={u.status}
        onRefreshLicense={u.refresh}
        onOpenLicense={m}
        licenseModalOpen={d}
        key={i ?? `default`}
      />
    </>
  ) : n === `scan` ? (
    <>
      <ToastNotification message={Se} onDismiss={dismissToast} />
      <ScanStudio
        capabilities={s}
        onBackToBook={() => r(`book`)}
        onSendToOcr={(e) => {
          (a(e), r(`ocr`));
        }}
        showToast={W}
      />
    </>
  ) : (
    <div className="editor-workspace flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-200">
      {Zr}
      <ProgressOverlay isOpen={ke} message={je} progress={Ne} />
      {Or && (
        <div className="fixed inset-0 z-90 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center animate-in fade-in duration-150">
          <div className="border-2 border-dashed border-blue-500/70 rounded-2xl bg-slate-900/80 px-10 py-8 flex flex-col items-center gap-3 text-center animate-in zoom-in-95">
            <FileDownIcon size={40} className="text-blue-400" />
            <p className="text-lg font-semibold text-slate-100">Drop to import</p>
            <p className="text-sm text-slate-400">{`EPUB & DOCX open as a new book · TXT/MD add chapters`}</p>
          </div>
        </div>
      )}
      <ToastNotification message={Se} onDismiss={dismissToast} />
      {(0, recoveredJsx.jsx)(na, {
        isOpen: ge.isOpen,
        onClose: () =>
          _e((e) => ({
            ...e,
            isOpen: !1,
          })),
        onConfirm: ge.onConfirm,
        onSecondary: ge.onSecondary,
        title: ge.title,
        message: ge.message,
        type: ge.type,
        isAlert: ge.isAlert,
        confirmText: ge.confirmText,
        secondaryText: ge.secondaryText,
      })}
      <CommandPalette
        isOpen={F}
        commands={Wr}
        onClose={() => I(!1)}
        onRun={(e) => {
          Ur(e);
        }}
      />
      <KeyboardShortcutsModal isOpen={L} onClose={() => R(!1)} />
      <ReplacePreviewModal
        isOpen={ae !== null}
        plan={ae}
        onClose={() => oe(null)}
        onApply={(e) => {
          if (!ae) return;
          let t = ae.rows.filter((t) => e.has(t.id));
          ql(Ct().state.chapters, t).stale
            ? (W(`Book changed. Replacement preview refreshed; review it again.`), oe(null))
            : Cn.runCheckpointedMutation(
                `Replace ${t.length} selected matches`,
                (e) => {
                  let n = ql(e.chapters, t);
                  return n.stale
                    ? e
                    : {
                        ...e,
                        chapters: n.chapters,
                      };
                },
                () => {
                  (ut(`Replace ${t.length} selected matches`), lt());
                },
              ).then((e) => {
                e && (W(`Replaced ${t.length} ${t.length === 1 ? `match` : `matches`}`), oe(null));
              });
        }}
      />
      <FindReplaceModal isOpen={U} onClose={() => se(!1)} onReplace={qn} />
      <ImportTextModal
        isOpen={ce !== null}
        fileName={ce ?? ``}
        onCancel={() => {
          (bt.current?.(null), (bt.current = null), le(null));
        }}
        onConfirm={(e) => {
          (bt.current?.(e), (bt.current = null), le(null));
        }}
      />
      <SplitChapterModal
        isOpen={ue}
        onClose={() => de(!1)}
        onSplit={Jn}
        chapters={e.chapters}
        activeChapterId={e.activeChapterId}
      />
      <div className={z || !on ? `hidden` : `contents`} inert={libraryOpen || newBookDraft !== null}>
        <BookSidebar
          state={e}
          onAddChapter={On}
          onReorderChapters={Mn}
          onSelectChapter={(e) =>
            t((t) => ({
              ...t,
              activeChapterId: e,
            }))
          }
          onSelectGlobalCss={() =>
            t((e) => ({
              ...e,
              activeChapterId: null,
            }))
          }
          onDeleteChapter={Nn}
          onRenameChapter={Hn}
          onOpenMetadata={() => C(!0)}
          onOpenGettingStarted={() => {
            ((H.current = on),
              t((e) => ({
                ...e,
                onboarding: {
                  ...e.onboarding,
                  dismissed: !1,
                },
              })),
              we(`chapters`),
              Ie(!0));
          }}
          onOpenFonts={() => E(!0)}
          onOpenImages={() => O(!0)}
          onImportClick={Dr}
          onOpenLibrary={() => te(!0)}
          onLeaveProject={requestLeaveProject}
          onMergeClick={yr}
          onNewBook={Dn}
          onPrependChapter={kn}
          onPrependCover={An}
          onPrependInfo={jn}
          onExportSettings={Ar}
          onImportSettings={Mr}
          onOpenTemplateConfig={() => he(!0)}
          projects={rn}
          currentProjectId={on}
          onSwitchProject={gn}
          onDeleteProject={xn}
          selectedChapterIds={De}
          onDuplicateSelected={(e) => {
            (Pn(e), Oe(new Set()));
          }}
          onMergeSelected={(e) => {
            Fn(e);
          }}
          onDeleteSelected={(e) => {
            (In(e), Oe(new Set()));
          }}
          onMoveSelected={(e, t) => Ln(e, t)}
          onRenameSelected={(e, t) => Rn(e, t)}
          onFormatSelected={(e) =>
            Gn({
              kind: `selected`,
              ids: e,
            })
          }
          onAutoParagraphSelected={(e) =>
            Kn({
              kind: `selected`,
              ids: e,
            })
          }
          onSelectedChapterIdsChange={Oe}
          onClearAllBooks={Sn}
          gettingStartedPanel={
            <GettingStarted
              state={e}
              onDismiss={() =>
                t((e) => ({
                  ...e,
                  onboarding: {
                    ...e.onboarding,
                    dismissed: !0,
                  },
                }))
              }
              onIdentify={() => C(!0)}
              onContent={Dr}
              onCover={() => C(!0)}
              onPreview={() => {
                (Pt(`preview`), Ie(!1));
              }}
              onExport={Rr}
            />
          }
          isOpen={Fe}
          onClose={() => Ie(!1)}
          isCollapsed={Le}
          onToggleCollapsed={jt}
          isSecretMode={G}
          showOcrStudio={!0}
          onOpenOcrStudio={() => {
            (a(null), r(`ocr`));
          }}
          showScanStudio={s.available}
          onOpenScanStudio={() => r(`scan`)}
          licenseStatus={u.status}
          onOpenLicense={m}
          hideDonate={c || l}
          showRateApp={c}
          showAppStoreLink={!jr()}
          showWindowsLink={!jr()}
          showPdfConverterLink={!jr()}
          onRateApp={() => {
            W(`App Store reviews are unavailable in the offline edition.`);
          }}
          activeTab={Ce}
          onTabChange={we}
          tabs={Te}
          onTabsChange={Mt}
          searchPanel={
            <BookSearch chapters={e.chapters} onJumpToMatch={ur} onReplaceMatch={pr} onReplaceAll={mr} />
          }
          outlinePanel={
            <BookNavigation
              chapters={e.chapters}
              navigation={e.navigation}
              onBuildDefault={() => {
                let e = nn(g.current.chapters);
                nt(
                  `Build Default TOC`,
                  `Replace the current outline with ${e.toc.length} chapter entries?`,
                  () => {
                    Cn.runCheckpointedMutation(
                      `Build default TOC`,
                      (e) => ({
                        ...e,
                        navigation: {
                          ...e.navigation,
                          toc: nn(e.chapters).toc,
                        },
                      }),
                      () => ut(`Build default TOC`),
                    );
                  },
                  `warning`,
                );
              }}
              onNavigationChange={(e, t) => {
                Cn.runCheckpointedMutation(
                  t,
                  (t) => ({
                    ...t,
                    navigation: e,
                  }),
                  () => ut(t),
                );
              }}
              onChapterChange={(e, t, n) => {
                Cn.runCheckpointedMutation(
                  n,
                  (n) => ({
                    ...n,
                    chapters: n.chapters.map((n) =>
                      n.id === e
                        ? {
                            ...n,
                            ...t,
                          }
                        : n,
                    ),
                  }),
                  () => ut(n),
                );
              }}
              onAddHeadingTarget={(e, t) => {
                let n = g.current.chapters.find((t) => t.id === e);
                if (!n) return;
                let r = Ut(n, t);
                r &&
                  Cn.runCheckpointedMutation(
                    `Add heading to outline`,
                    (t) => ({
                      ...t,
                      chapters: t.chapters.map((t) => (t.id === e ? r.chapter : t)),
                      navigation: {
                        ...t.navigation,
                        toc: [
                          ...t.navigation.toc,
                          {
                            id: crypto.randomUUID(),
                            label: r.label,
                            labelMode: `custom`,
                            target: {
                              chapterId: e,
                              fragment: r.id,
                            },
                            included: !0,
                            children: [],
                          },
                        ],
                      },
                    }),
                    () => {
                      (ut(`Add heading to outline`), r.chapter !== n && lt());
                    },
                  );
              }}
              onGoToTarget={(e, t) => {
                dr({
                  chapterId: e,
                  offset: t,
                  length: t === void 0 ? void 0 : 1,
                });
              }}
            />
          }
          healthPanel={
            <BookHealth
              issues={wn.issues}
              allIssues={wn.allIssues}
              pending={wn.pending}
              targetVersion={e.health.targetVersion}
              onTargetVersionChange={(e) =>
                t((t) => ({
                  ...t,
                  health: {
                    ...t.health,
                    targetVersion: e,
                  },
                }))
              }
              onGoToIssue={fr}
              onIgnore={(e) =>
                t((t) => ({
                  ...t,
                  health: {
                    ...t.health,
                    ignoredIssueKeys: t.health.ignoredIssueKeys.includes(e)
                      ? t.health.ignoredIssueKeys.filter((t) => t !== e)
                      : [...t.health.ignoredIssueKeys, e],
                  },
                }))
              }
              onFix={(e) => {
                Cn.runCheckpointedMutation(
                  `Book Health: ${e}`,
                  (t) => jp(t, e),
                  () => {
                    (ut(`Book Health: ${e}`), lt());
                  },
                );
              }}
              onExportReport={() => {
                let e = Ct().state,
                  t = Mp(e, wn.issues),
                  n = e.metadata.title.replace(/[<>:"/\\|?*\x00-\x1F]/g, `_`).trim() || `book`;
                Qa(
                  new Blob([t], {
                    type: `text/html;charset=utf-8`,
                  }),
                  `${n}-accessibility-report.html`,
                ).catch(() => W(`Could not save the accessibility report.`));
              }}
            />
          }
          writingPanel={
            <WritingSession
              activeChapter={Kr}
              currentStats={Jr}
              bookStats={Yr}
              goal={e.writingGoal}
              session={Xr}
              typewriterMode={Je}
              onGoalChange={(e) => {
                (ft(),
                  t((t) => ({
                    ...t,
                    writingGoal: e,
                  })));
              }}
              onTypewriterModeChange={Ft}
              onEnterFocus={() => {
                Br();
              }}
              onNotesChange={(e, n) => {
                (ft(),
                  t((t) => ({
                    ...t,
                    chapters: t.chapters.map((t) =>
                      t.id === e
                        ? {
                            ...t,
                            notes: n,
                          }
                        : t,
                    ),
                  })));
              }}
              onChapterGoalChange={(e, n) => {
                (ft(),
                  t((t) => ({
                    ...t,
                    chapters: t.chapters.map((t) => {
                      if (t.id !== e) return t;
                      let r = {
                        ...t,
                      };
                      return (n === null ? delete r.goalTarget : (r.goalTarget = n), r);
                    }),
                  })));
              }}
            />
          }
        />
      </div>
      <input type="file" ref={wr} className="hidden" accept={tp} onChange={Er} />
      <input type="file" ref={hr} className="hidden" accept=".epub" multiple={!0} onChange={br} />
      <input type="file" ref={kr} className="hidden" accept=".json,application/json" onChange={Pr} />
      <input type="file" ref={qt} className="hidden" accept=".json,application/json" onChange={en} />
      <div className={on ? "flex-1 min-w-0 flex flex-col h-full overflow-hidden" : "hidden"} inert={libraryOpen || newBookDraft !== null}>
        <div className={z ? `hidden` : `contents`}>
          <EditorToolbar
            title={Kr?.title || ``}
            onTitleChange={Vn}
            isCssMode={e.activeChapterId === null}
            viewMode={e.viewMode}
            onViewModeChange={Pt}
            onExport={Rr}
            onFormat={(e) =>
              Gn(
                e
                  ? {
                      kind: `all`,
                    }
                  : {
                      kind: `current`,
                    },
              )
            }
            onAutoParagraph={(e) =>
              Kn(
                e
                  ? {
                      kind: `all`,
                    }
                  : {
                      kind: `current`,
                    },
              )
            }
            onRegexReplace={() => se(!0)}
            onSplitChapter={() => de(!0)}
            onApplyTemplate={Wn}
            onResetStyles={Xn}
            onRegenerateChapterTitles={Zn}
            onToggleSidebar={() => Ie(!Fe)}
            onOpenRevisions={() => M(!0)}
            userTemplates={Bt}
            onSaveTemplate={() => pe(!0)}
            onDeleteTemplate={Yt}
            onManageTemplates={() => he(!0)}
            canUndo={ht}
            canRedo={gt}
            onUndo={pt}
            onRedo={mt}
            undoLabel={_t}
            redoLabel={vt}
          />
        </div>
        <SaveStyleTemplateModal
          isOpen={fe}
          onClose={() => pe(!1)}
          onSave={Jt}
          currentCss={e.globalCss}
          currentFonts={e.fonts}
        />
        <StyleTemplateModal
          isOpen={me}
          onClose={() => he(!1)}
          userTemplates={Bt}
          bookImages={e.images}
          bookFonts={e.fonts}
          activeTemplateId={e.activeTemplateId ?? null}
          defaultTemplateId={Ht}
          onSaveTemplate={Zt}
          onDeleteTemplate={Yt}
          onApplyTemplate={Wn}
          onSetDefault={Xt}
          onExportTemplate={Qt}
          onImportTemplate={$t}
        />
        {z && (
          <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-800 bg-slate-900 px-3 py-2">
            <div className="min-w-0">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-blue-400">
                Focus writing
              </span>
              <p className="truncate text-sm text-slate-300">{Kr?.title || `Chapter`}</p>
            </div>
            <button
              type="button"
              onClick={Vr}
              className="flex shrink-0 items-center gap-1.5 rounded-md border border-slate-700 px-2.5 py-1.5 text-xs text-slate-300 hover:border-slate-600 hover:bg-slate-800 hover:text-white"
            >
              <XIcon size={14} />
              {` Exit`}
            </button>
          </div>
        )}
        <div className="flex-1 flex overflow-hidden relative">
          <div
            className={`${z ? `w-full` : e.viewMode === `preview` ? `hidden` : e.viewMode === `split` ? `editor-split-pane w-full` : `w-full`} h-full min-w-0 border-r border-slate-800 relative`}
          >
            <div className="flex h-full min-h-0 flex-col">
              <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-b border-slate-700 bg-slate-800 px-2 py-1">
                {e.activeChapterId && ze === `visual` ? (
                  <FontSizeStepper
                    label="Editor zoom"
                    value={Ue}
                    onChange={K}
                    min={75}
                    max={200}
                    step={25}
                    defaultValue={100}
                    unit="%"
                  />
                ) : (
                  <FontSizeStepper value={Ve} onChange={Dt} />
                )}
              </div>
              <div className="min-h-0 flex-1">
                {e.activeChapterId && ze === `visual` ? (
                  <VisualEditor
                    content={Kr?.content || ``}
                    chapterId={e.activeChapterId}
                    editorCommandRef={St}
                    onDirty={ln}
                    hideToolbar={z}
                    typewriterMode={Je}
                    displayZoom={Ue}
                    onChange={(t) => J(e.activeChapterId, t)}
                    images={e.images}
                    globalCss={e.globalCss}
                    fonts={e.fonts}
                    onError={W}
                    editorMode={ze}
                    onEditorModeChange={Et}
                    onAppKeyDown={Gr}
                    onAddImage={Qn}
                    requestImageIntent={xt}
                    insertImageRef={yt}
                    key={`${e.activeChapterId}-${at}`}
                  />
                ) : (
                  <CodeEditor
                    editorCommandRef={St}
                    onDirty={ln}
                    hideToolbar={z}
                    typewriterMode={Je}
                    fontSize={Ve}
                    wordWrap={Xe}
                    onWordWrapChange={At}
                    content={e.activeChapterId ? Kr?.content || `` : e.globalCss}
                    onChange={e.activeChapterId ? Bn : Un}
                    mode={e.activeChapterId ? `html` : `css`}
                    onAddImage={Qn}
                    requestImageIntent={xt}
                    insertImageRef={yt}
                    onLineChange={Rt}
                    syncRequest={It}
                    onSplit={Yn}
                    editorMode={e.activeChapterId ? ze : void 0}
                    onEditorModeChange={Et}
                    key={`${e.activeChapterId || `css`}-${at}`}
                  />
                )}
              </div>
            </div>
          </div>
          <div
            className={`${z || e.viewMode === `edit` ? `hidden` : e.viewMode === `split` ? `editor-split-pane hidden md:block` : `w-full`} h-full min-w-0`}
          >
            <ReaderPreview
              chapters={e.chapters}
              chapterId={qr?.id ?? e.chapters[0]?.id ?? ``}
              onChapterChange={(e) => {
                (b(e),
                  t((e) => ({
                    ...e,
                    onboarding: {
                      ...e.onboarding,
                      previewVisited: !0,
                    },
                  })));
              }}
              metadataDirection={e.metadata.direction}
              cssContent={e.globalCss}
              fonts={e.fonts}
              images={e.images}
              navigation={e.navigation}
              preferences={ve}
              onPreferencesChange={Nt}
              onLineSelected={zt}
              syncRequest={Lt}
              onBrokenLink={(e) =>
                dr({
                  chapterId: e.sourceChapterId,
                  offset: e.offset,
                  length: 1,
                })
              }
              onExternalLink={() => W(`External links are unavailable in the offline editor.`)}
              footnoteTemplate={Fr}
            />
          </div>
        </div>
        <div className={`${z ? `hidden` : `md:hidden`} editor-mobile-nav shrink-0 flex border-t border-slate-800 bg-slate-900`}>
          <button
            onClick={() => Pt(`edit`)}
            aria-pressed={e.viewMode !== `preview`}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-colors ${e.viewMode === `preview` ? `text-slate-400` : `text-blue-400 bg-slate-800`}`}
          >
            <CodeIcon size={16} />
            {` Edit`}
          </button>
          <button
            onClick={() => Pt(`preview`)}
            aria-pressed={e.viewMode === `preview`}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium transition-colors ${e.viewMode === `preview` ? `text-blue-400 bg-slate-800` : `text-slate-400`}`}
          >
            <EyeIcon size={16} />
            {` Preview`}
          </button>
        </div>
        <EditorStatusBar
          currentLabel={Kr?.title || ``}
          currentWords={Jr.words}
          currentChars={Jr.characters}
          bookWords={Yr.words}
          bookChars={Yr.characters}
          chapterCount={e.chapters.length}
          isCssMode={e.activeChapterId === null}
          cssChars={e.globalCss.length}
          saveStatus={sn}
          lastSavedAt={cn}
          readingMinutes={Xr.readingMinutes}
          goalMetric={e.writingGoal.metric}
          manuscriptProgress={Xr.manuscriptProgress}
          manuscriptTarget={Xr.manuscriptTarget}
          sessionProgress={Xr.netProgress}
          sessionTarget={Xr.target}
          sessionElapsedMs={Xr.elapsedMs}
        />
      </div>
      {x && (
        <React.Suspense fallback={null}>
          <MetadataModal
            isOpen={x}
            onClose={() => C(!1)}
            metadata={e.metadata}
            currentCover={e.coverImage}
            onSave={(e, t) => {
              Cn.runCheckpointedMutation(
                `Edit metadata`,
                (n) => ({
                  ...n,
                  metadata: e,
                  coverImage: t,
                  images: t
                    ? n.images
                    : n.images.map((e) =>
                        e.isCover
                          ? {
                              ...e,
                              isCover: !1,
                            }
                          : e,
                      ),
                }),
                () => ut(`Edit metadata`),
              );
            }}
          />
        </React.Suspense>
      )}
      <React.Suspense fallback={null}>
        <RevisionHistoryModal
          isOpen={j}
          projectId={on}
          currentState={e}
          onClose={() => M(!1)}
          onCreate={Cn.createManualCheckpoint}
          onRestoreBook={Cn.restoreBook}
          onRestoreChapter={Cn.restoreChapter}
          onRestoreMetadata={Cn.restoreMetadata}
          onRestoreAssets={Cn.restoreAssets}
          onError={(e) => W(e)}
        />
      </React.Suspense>
      {k && (
        <ExportBookModal
          selectedChapterIds={[...De]}
          author={Ot(e.metadata)}
          bookName={e.metadata.title}
          chapterCount={e.chapters.length}
          selectedChapterNumbers={e.chapters.flatMap((e, t) => (De.has(e.id) ? [t + 1] : []))}
          filenameTemplate={be}
          onFilenameTemplateChange={(e) => {
            (xe(e),
              xr
                .update({
                  exportFilenameTemplate: e,
                })
                .catch(() => {
                  W(`Could not save the filename preset.`);
                }));
          }}
          isOpen={k}
          onClose={() => {
            (A(!1), ie([]));
          }}
          onConfirm={Lr}
          isSecretMode={G}
          initialFormat={e.lastExportFormat}
          validationIssues={Ir}
          packageIssues={re}
          onGoToIssue={fr}
          onFormatChange={(e) => P(e === `epub3` ? 3 : 2)}
        />
      )}
      {T && (
        <React.Suspense fallback={null}>
          <FontManagerModal
            isOpen={T}
            onClose={() => E(!1)}
            fonts={e.fonts}
            onAddFont={lr.addFont}
            onRemoveFont={lr.removeFont}
            onRenameFont={lr.renameFont}
            onReplaceFont={(e, t) => {
              lr.replaceFont(e, t);
            }}
            onCleanupOrphans={lr.cleanupOrphans}
            onConsolidateDuplicates={lr.consolidateDuplicates}
            globalCss={e.globalCss}
            onUpdateCss={Un}
          />
        </React.Suspense>
      )}
      {D && (
        <React.Suspense fallback={null}>
          <ImageManagerModal
            isOpen={D}
            onClose={() => O(!1)}
            images={e.images}
            chapters={e.chapters}
            onRenameImage={nr}
            onReplaceImage={(e, t) => {
              rr(e, t);
            }}
            onSetCover={sr}
            onCleanupOrphans={ir}
            onConsolidateDuplicates={() => {
              ar();
            }}
            onOptimize={() => {
              (async () => {
                (Ae(!0), Me(`Optimizing images…`));
                try {
                  let e = await Rp(
                    g.current.images,
                    {
                      maxDimension: 1600,
                      quality: 0.85,
                    },
                    (e, t) => Pe(Math.round((e / Math.max(t, 1)) * 100)),
                  );
                  if (e.accepted === 0) {
                    W(`No smaller image output was available.`);
                    return;
                  }
                  nt(
                    `Apply Image Optimization`,
                    `Reduce embedded images from ${e.beforeBytes.toLocaleString()} to ${e.afterBytes.toLocaleString()} bytes? ${e.accepted} image(s) will change.`,
                    () => {
                      Cn.runCheckpointedMutation(
                        `Optimize images`,
                        (t) => {
                          let n = new Map(e.images.map((e) => [e.id, e])),
                            r = t.images.map((e) => n.get(e.id) ?? e),
                            i = r.find((e) => e.isCover);
                          return {
                            ...t,
                            images: r,
                            coverImage: i ? `data:${i.type};base64,${i.data}` : t.coverImage,
                          };
                        },
                        () => ut(`Optimize images`),
                      );
                    },
                    `warning`,
                  );
                } finally {
                  Ae(!1);
                }
              })();
            }}
            globalCss={e.globalCss}
            canInsert={e.activeChapterId !== null}
            onAddImages={$n}
            onRemoveImage={er}
            onInsertImage={tr}
          />
        </React.Suspense>
      )}
      {libraryOpen && un && (
        <div className="contents" inert={newBookDraft !== null}>
          <React.Suspense fallback={null}>
            <ProjectLibraryModal
              isOpen={libraryOpen}
              currentProjectId={on}
              onClose={on ? () => te(false) : undefined}
              onNewBook={Dn}
              onImport={Dr}
              onOpenProject={async (id) => {
                if (await gn(id)) te(false);
              }}
              onArchiveProject={yn}
              onTrashProject={_n}
              onOpenRevisions={async (e) => {
                if (await gn(e)) {
                  te(false);
                  M(true);
                }
              }}
              onChanged={bn}
              onError={W}
            />
          </React.Suspense>
        </div>
      )}
      {newBookDraft && (
        <React.Suspense fallback={null}>
          <MetadataModal
            isOpen
            createProject
            onClose={() => setNewBookDraft(null)}
            metadata={newBookDraft.metadata}
            currentCover={newBookDraft.coverImage}
            onSave={async (metadata, coverImage) => {
              await q({
                ...newBookDraft,
                metadata,
                coverImage,
                onboarding: { ...newBookDraft.onboarding, startCenterShown: true },
              }, undefined, true);
              V(false);
              te(false);
            }}
          />
        </React.Suspense>
      )}
      <MergeBooksModal isOpen={wt} files={vr} onClose={Cr} onConfirm={Sr} />
      {ne && !newBookDraft && !libraryOpen && (
        <React.Suspense fallback={null}>
          <StartCenterModal
            isOpen={ne}
            onClose={() => V(!1)}
            onNewBook={() => {
              H.current = on;
            }}
            onImport={Dr}
            onMerge={yr}
            onOpenSample={() => {
              q(gp(), `The Lantern Library`);
            }}
            showOcr={!0}
            onOpenOcr={() => {
              (a(null), r(`ocr`));
            }}
            showScan={s.available}
            onOpenScan={() => r(`scan`)}
          />
        </React.Suspense>
      )}
    </div>
  );
}
function mountApp(root: HTMLElement) {
  ReactDOM.createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
export {
  replaceAssetReferences as a,
  projectLibrary as i,
  fu as n,
  ToolbarTooltip as o,
  revisionHistory as r,
  ou as t,
} from './editorCore.js';
export { mountApp };
