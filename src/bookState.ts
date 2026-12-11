// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
var DEFAULT_BOOK_CSS = `/* Noto Sans Thai Template */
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
  FIRST_CHAPTER_HTML = `<h1>Chapter 1</h1>
<p>Start writing your book here...</p>`,
  NEW_CHAPTER_HTML = `<h1>{{title}}</h1>
<p>Start writing your book here...</p>`,
  FOOTNOTE_REFERENCE = `<sup class="footnote-marker"><a href="#fn{{index}}" class="footnote-ref" id="fnref{{index}}">{{index}}</a></sup>`,
  FOOTNOTE_BLOCK = `
<div class="footnotes" epub:type="footnotes">
  <hr/>
  <ol>
{{items}}  </ol>
</div>`,
  FOOTNOTE_ITEM = `    <li id="fn{{index}}" epub:type="footnote">
      {{text}} <a href="#fnref{{index}}" class="footnote-backref" title="Go back to text">↩</a>
    </li>
`,
  STANDARD_FOOTNOTE_TEMPLATE = {
    reference: FOOTNOTE_REFERENCE,
    block: FOOTNOTE_BLOCK,
    item: FOOTNOTE_ITEM,
  },
  EPUB3_FOOTNOTE_TEMPLATE = {
    reference: `<sup class="footnote-marker"><a href="#fn{{index}}" class="footnote-ref" id="fnref{{index}}" epub:type="noteref" role="doc-noteref">{{index}}</a></sup>`,
    block: `
<section class="footnotes" epub:type="footnotes">
  <hr/>
{{items}}</section>`,
    item: `  <aside id="fn{{index}}" class="footnote" epub:type="footnote" role="doc-footnote">
    <p>{{index}}. {{text}} <a href="#fnref{{index}}" class="footnote-backref" role="doc-backlink" title="Go back to text">↩</a></p>
  </aside>
`,
  },
  c = `  `,
  l = new Set([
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
    `!doctype`,
  ]),
  u = /<([a-zA-Z][a-zA-Z0-9:-]*)(?:\s[^>]*)?>/g,
  d = /<\/([a-zA-Z][a-zA-Z0-9:-]*)>/g,
  formatHtml = (e) => {
    let t = [],
      n = 0,
      r = `PRE_STASH`;
    for (; e.includes(r);) r += `_`;
    let i = [];
    e.replace(/<pre\b[^>]*>[\s\S]*?<\/pre>/gi, (e) => {
      let t = `${r}${i.length}${r}`;
      return (i.push(e), t);
    })
      .replace(/\n/g, ` `)
      .replace(/[\t ]+/g, ` `)
      .replace(
        />\s*</g,
        `>
<`,
      )
      .trim()
      .split(
        `
`,
      )
      .forEach((e) => {
        let r = e.trim();
        if (!r) return;
        u.lastIndex = 0;
        let i,
          a = 0;
        for (; (i = u.exec(r)) !== null;) {
          let e = i[1].toLowerCase(),
            t = i[0];
          !l.has(e) && !t.endsWith(`/>`) && a++;
        }
        d.lastIndex = 0;
        let o = 0;
        for (; d.exec(r) !== null;) o++;
        let s = r.match(/^<\//);
        if ((s && (n = Math.max(0, n - 1)), t.push(c.repeat(n) + r), s)) {
          let e = Math.max(0, o - 1);
          n += a - e;
        } else n += a - o;
        n < 0 && (n = 0);
      });
    let a = t
      .join(
        `
`,
      )
      .trim();
    return (
      i.forEach((e, t) => {
        a = a.replace(`${r}${t}${r}`, () => e);
      }),
      a
    );
  },
  escapeHtml = (e) =>
    e.replace(/[<>&'"]/g, (e) => {
      switch (e) {
        case `<`:
          return `&lt;`;
        case `>`:
          return `&gt;`;
        case `&`:
          return `&amp;`;
        case `'`:
          return `&apos;`;
        case `"`:
          return `&quot;`;
        default:
          return e;
      }
    }),
  m = (e) => {
    let t = RegExp(`<(/?)(p|b|strong|em|h1|h2|h3)\\b[^>]*?(/?)>`, `gi`),
      n = (e) =>
        e.replace(/[<>&'"]/g, (e) => {
          switch (e) {
            case `<`:
              return `&lt;`;
            case `>`:
              return `&gt;`;
            case `&`:
              return `&amp;`;
            case `'`:
              return `&apos;`;
            case `"`:
              return `&quot;`;
            default:
              return e;
          }
        }),
      r = [],
      i = [];
    for (let n of e.matchAll(t)) {
      let e = n[1] === `/` ? `close` : n[3] === `/` ? `self` : `open`,
        t = {
          index: n.index ?? 0,
          length: n[0].length,
          name: n[2].toLowerCase(),
          kind: e,
          raw: n[0],
          survives: !1,
        },
        a = r.length;
      (r.push(t),
        e === `self`
          ? (t.survives = !0)
          : e === `open`
            ? i.push(a)
            : i.length > 0 &&
              r[i[i.length - 1]].name === t.name &&
              ((r[i.pop()].survives = !0), (t.survives = !0)));
    }
    let a = ``,
      o = 0;
    for (let t of r)
      ((a += n(e.slice(o, t.index))),
        t.survives
          ? (a += t.kind === `close` ? `</${t.name}>` : t.kind === `self` ? `<${t.name}/>` : `<${t.name}>`)
          : (a += n(t.raw)),
        (o = t.index + t.length));
    return ((a += n(e.slice(o))), a);
  },
  stripInlineStyles = (e) => {
    let t = e.replace(/\s+(style|class)\s*=\s*(["'])[\s\S]*?\2/gi, ``);
    return ((t = t.replace(/<span>(.*?)<\/span>/gi, `$1`)), t);
  },
  htmlToPlainText = (e) => {
    if (!e) return ``;
    let t = e
      .replace(
        /<h[1-6][^>]*>(.*?)<\/h[1-6]>/gi,
        `$1

`,
      )
      .replace(
        /<p[^>]*>(.*?)<\/p>/gi,
        `$1

`,
      )
      .replace(
        /<div[^>]*>(.*?)<\/div>/gi,
        `$1

`,
      )
      .replace(
        /<li[^>]*>(.*?)<\/li>/gi,
        `• $1
`,
      )
      .replace(
        /<br\s*\/?>/gi,
        `
`,
      );
    return (
      (t = t.replace(/<[^>]+>/g, ``)),
      (t = t
        .replace(/&nbsp;/g, ` `)
        .replace(/&lt;/g, `<`)
        .replace(/&gt;/g, `>`)
        .replace(/&amp;/g, `&`)
        .replace(/&quot;/g, `"`)
        .replace(/&#39;/g, `'`)),
      (t = t.replace(/[ \t]+/g, ` `)),
      (t = t.replace(
        /\n\s*\n\s*\n/g,
        `

`,
      )),
      t.trim()
    );
  },
  _ = (e) => {
    let t = e.trim();
    return {
      words: t ? t.split(/\s+/).filter(Boolean).length : 0,
      characters: t.replace(/\s+/g, ``).length,
    };
  },
  v = (e) => _(htmlToPlainText(e)),
  y = /\{\{\s*items\s*\}\}/,
  b = (e, t) => {
    let n = e;
    return (
      t.index !== void 0 && (n = n.replace(/\{\{\s*index\s*\}\}/g, () => String(t.index))),
      t.items !== void 0 && (n = n.replace(/\{\{\s*items\s*\}\}/g, () => t.items)),
      t.text !== void 0 && (n = n.replace(/\{\{\s*text\s*\}\}/g, () => t.text)),
      n
    );
  },
  x = (e, t = STANDARD_FOOTNOTE_TEMPLATE) => {
    let n = /<span\s+[^>]*class=["']footnote["'][^>]*data-footnote=["']([^"']*)["'][^>]*>.*?<\/span>/gi,
      r = [],
      a = e.replace(n, (e, n) => {
        let i = r.length + 1;
        return (
          r.push(n),
          b(t.reference, {
            index: i,
          })
        );
      });
    if (r.length > 0) {
      let e = r
          .map((e, n) =>
            b(t.item, {
              index: n + 1,
              text: e,
            }),
          )
          .join(``),
        n = y.test(t.block) ? t.block : FOOTNOTE_BLOCK;
      a += b(n, {
        items: e,
      });
    }
    return a;
  },
  S = `script, style, iframe, object, embed, base, meta, link`,
  C = new Set([`src`, `href`, `xlink:href`, `action`, `formaction`, `data`, `srcdoc`]);
function w(e) {
  let t = new DOMParser().parseFromString(e, `text/html`);
  return (
    t.querySelectorAll(S).forEach((e) => e.remove()),
    t.querySelectorAll(`*`).forEach((e) => {
      for (let t of Array.from(e.attributes)) {
        let n = t.name.toLowerCase();
        (/^on/.test(n) ||
          n === `srcdoc` ||
          (C.has(n) && /^\s*javascript:/i.test(t.value.replace(/[\t\n\r]/g, ``)))) &&
          e.removeAttribute(t.name);
      }
      let t = e.getAttribute(`style`);
      t && /javascript:/i.test(t.replace(/[\t\n\r]/g, ``)) && e.removeAttribute(`style`);
    }),
    t.body.innerHTML
  );
}
var T = (e) => e.replace(/&/g, `&amp;`).replace(/</g, `&lt;`).replace(/>/g, `&gt;`);
function plainTextToParagraphs(e) {
  return e
    .split(/\r?\n/)
    .map((e) => e.trim())
    .filter((e) => e.length > 0)
    .map((e) => `<p>${T(e)}</p>`).join(`
`);
}
var D = (e) => {
    let t = globalThis.crypto?.randomUUID?.();
    return t ? `${e}-${t}` : `${e}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  },
  createIdentifier = () => {
    let e =
      globalThis.crypto?.randomUUID?.() ??
      `${Date.now().toString(16)}-${Math.random().toString(16).slice(2)}`;
    return {
      id: `identifier-${e}`,
      value: `urn:uuid:${e}`,
      scheme: `UUID`,
    };
  },
  k = (e, t) => (typeof e == `string` && e.trim() ? e.trim().toLowerCase() : t),
  A = (e, t, n) => {
    let r = (Array.isArray(e) ? e : []).flatMap((e) => {
      if (!e || typeof e != `object`) return [];
      let n = e,
        r = typeof n.name == `string` ? n.name.trim() : ``;
      if (!r) return [];
      let i = typeof n.fileAs == `string` && n.fileAs.trim() ? n.fileAs.trim() : void 0;
      return [
        {
          id: typeof n.id == `string` && n.id.trim() ? n.id : D(`contributor`),
          name: r,
          role: k(n.role, t),
          ...(i
            ? {
                fileAs: i,
              }
            : {}),
        },
      ];
    });
    if (r.length > 0) return r;
    let i = typeof n == `string` ? n.trim() : ``;
    return i
      ? [
          {
            id: D(`creator`),
            name: i,
            role: t,
          },
        ]
      : [];
  },
  ee = (e) =>
    /^urn:uuid:/i.test(e)
      ? `UUID`
      : /^(?:urn:isbn:)?(?:97[89])?\d{9}[\dX]$/i.test(e.replace(/[\s-]/g, ``))
        ? `ISBN`
        : /^10\.\d{4,9}\//.test(e)
          ? `DOI`
          : /^[a-z][a-z\d+.-]*:/i.test(e)
            ? `URI`
            : `OTHER`,
  te = (e, t) => {
    let n = Array.isArray(e) ? e : [],
      r = new Set(),
      i = n.flatMap((e) => {
        if (!e || typeof e != `object`) return [];
        let t = e,
          n = typeof t.value == `string` ? t.value.trim() : ``;
        if (!n) return [];
        let i = typeof t.id == `string` && t.id.trim() ? t.id.trim() : D(`identifier`);
        for (; r.has(i);) i = D(`identifier`);
        r.add(i);
        let a =
          t.scheme === `UUID` ||
          t.scheme === `ISBN` ||
          t.scheme === `DOI` ||
          t.scheme === `URI` ||
          t.scheme === `OTHER`
            ? t.scheme
            : ee(n);
        return [
          {
            id: i,
            value: n,
            scheme: a,
          },
        ];
      });
    i.length === 0 && i.push(createIdentifier());
    let a = typeof t == `string` ? t : ``;
    return {
      identifiers: i,
      primaryIdentifierId: i.some((e) => e.id === a) ? a : i[0].id,
    };
  },
  ne = (e) => e.creators.find((e) => e.name.trim())?.name.trim() ?? ``,
  re = (e) =>
    e.identifiers.find((t) => t.id === e.primaryIdentifierId) ?? e.identifiers[0] ?? createIdentifier(),
  APP_INFO = {
    NAME: `eBook Craft`,
    VERSION: `4.3.5`,
    GENERATOR: `eBook Craft`,
  },
  FEATURE_COMPARISON = [
    {
      feature: `EPUB 2.0.2 & EPUB 3.0 export`,
      web: !0,
      apple: !0,
      windows: !0,
    },
    {
      feature: `KFX (Kindle) & KEPUB (Kobo) export`,
      web: !0,
      apple: !0,
      windows: !0,
    },
    {
      feature: `Merge EPUBs, CSS templates, saved RegEx`,
      web: !0,
      apple: !0,
      windows: !0,
    },
    {
      feature: `Visual + source editing, footnotes, lint`,
      web: !0,
      apple: !0,
      windows: !0,
    },
    {
      feature: `OCR Studio — scanned PDF to editable text`,
      web: !1,
      apple: !0,
      windows: !0,
      note: `Windows x64 requires a compatible OneOCR runtime (not included). Try 50 successful OCR operations; further OCR needs a paid Windows license. Editing and export stay free.`,
    },
    {
      feature: `Scan Studio — photograph to clean pages`,
      web: !1,
      apple: !0,
      windows: !1,
      note: `Camera capture on iPhone & iPad; Mac imports existing photos.`,
    },
    {
      feature: `Open .epub straight from the file manager`,
      web: !1,
      apple: !0,
      windows: !0,
      note: `Mac and Windows only.`,
    },
    {
      feature: `Choose where files save (native dialog)`,
      web: !1,
      apple: !0,
      windows: !0,
    },
    {
      feature: `Works offline after install`,
      web: !1,
      apple: !0,
      windows: !0,
      note: `Windows trial OCR requires internet. Paid Windows OCR works offline after online activation; Mac/iOS OCR works offline.`,
    },
  ],
  DEFAULT_AUTHOR = `Unknown Author`,
  DEFAULT_METADATA = {
    title: `Untitled Book`,
    subtitle: ``,
    sortTitle: ``,
    alternateTitles: [],
    creators: [],
    contributors: [],
    identifiers: [],
    primaryIdentifierId: ``,
    subjects: [],
    description: `A new book created with eBook Craft.`,
    language: `en`,
    publisher: `Self-Published`,
    date: new Date().toISOString().split(`T`)[0],
    rights: ``,
    edition: ``,
    collection: null,
    direction: `default`,
    accessibility: {
      summary: ``,
      accessModes: [],
      accessModeSufficient: [],
      features: [],
      hazards: [],
    },
    coverAltText: ``,
    preservedOpfMetadata: [],
  },
  P = (e) =>
    `${e}-${globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}`,
  F = (e) =>
    e
      .replace(/<[^>]*>/g, ``)
      .replace(/&nbsp;/gi, ` `)
      .replace(/&amp;/gi, `&`)
      .replace(/&lt;/gi, `<`)
      .replace(/&gt;/gi, `>`)
      .replace(/&quot;/gi, `"`)
      .replace(/&#39;|&apos;/gi, `'`)
      .replace(/\s+/g, ` `)
      .trim(),
  I = (e, t = `Untitled Chapter`) => ({
    id: P(`toc`),
    label: e.title?.trim() || t,
    labelMode: `derived`,
    target: {
      chapterId: e.id,
    },
    included: !0,
    children: [],
  }),
  createNavigation = (e) => {
    let t = e.find((e) => (e.matter ?? `bodymatter`) === `bodymatter`) ?? e[0];
    return {
      toc: e.map((e, t) => I(e, `Chapter ${t + 1}`)),
      landmarks: t
        ? [
            {
              id: P(`landmark`),
              type: `bodymatter`,
              label: `Start of Content`,
              target: {
                chapterId: t.id,
              },
            },
          ]
        : [],
      pageList: [],
    };
  },
  R = (e, t, n, r) => {
    if (!Array.isArray(e)) return [];
    let i = [];
    for (let a of e) {
      if (!a || typeof a != `object` || r.has(a)) continue;
      let e = a,
        o = e.target;
      if (!o || typeof o.chapterId != `string` || !t.has(o.chapterId)) continue;
      let s = typeof e.id == `string` && e.id.trim() ? e.id : P(`toc`);
      if (n.has(s)) continue;
      n.add(s);
      let c = new Set(r);
      (c.add(a),
        i.push({
          id: s,
          label: typeof e.label == `string` ? e.label : ``,
          labelMode: e.labelMode === `custom` ? `custom` : `derived`,
          target: {
            chapterId: o.chapterId,
            ...(typeof o.fragment == `string` && o.fragment
              ? {
                  fragment: o.fragment,
                }
              : {}),
          },
          included: e.included !== !1,
          children: R(e.children, t, n, c),
        }));
    }
    return i;
  },
  z = (e, t, n) => {
    if (!Array.isArray(e)) return [];
    let r = new Set();
    return e.flatMap((e) => {
      if (!e || typeof e != `object`) return [];
      let i = e;
      if (!i.target || typeof i.target.chapterId != `string` || !t.has(i.target.chapterId)) return [];
      let a = typeof i.id == `string` && i.id.trim() ? i.id : P(n);
      if (r.has(a)) return [];
      r.add(a);
      let o = {
        id: a,
        label: typeof i.label == `string` ? i.label : ``,
        target: {
          chapterId: i.target.chapterId,
          ...(typeof i.target.fragment == `string` && i.target.fragment
            ? {
                fragment: i.target.fragment,
              }
            : {}),
        },
      };
      if (n === `page`) return [o];
      let s = new Set([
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
        `bodymatter`,
        `toc`,
      ]);
      return [
        {
          ...o,
          type: s.has(i.type ?? ``) ? i.type : `bodymatter`,
        },
      ];
    });
  },
  B = (e, t = new Set()) => {
    for (let n of e) (t.add(n.target.chapterId), B(n.children, t));
    return t;
  },
  V = (e, t) => {
    let n = createNavigation(t),
      r = new Set(t.map((e) => e.id)),
      i = R(e?.toc, r, new Set(), new Set()),
      a = i.length > 0 ? i : n.toc,
      o = B(a);
    for (let e of t) o.has(e.id) || a.push(I(e));
    return {
      toc: a,
      landmarks: e?.landmarks === void 0 ? n.landmarks : z(e.landmarks, r, `landmark`),
      pageList: e?.pageList === void 0 ? n.pageList : z(e.pageList, r, `page`),
    };
  },
  getNavigationLabel = (e, t) => {
    if (e.labelMode === `custom`) return e.label;
    if (e.target.fragment && t) {
      let n = getChapterHeadings(t).find((t) => t.id === e.target.fragment);
      if (n) return n.label;
    }
    return t?.title?.trim() || e.label.trim() || `Untitled Chapter`;
  },
  U = (e, t) =>
    e.map((e) => ({
      ...e,
      label: getNavigationLabel(e, t.get(e.target.chapterId)),
      target: {
        ...e.target,
      },
      children: U(e.children, t),
    })),
  W = (e) => {
    let t = new Map(e.chapters.map((e) => [e.id, e]));
    return {
      toc: U(e.navigation.toc, t),
      landmarks: e.navigation.landmarks.map((e) => ({
        ...e,
        target: {
          ...e.target,
        },
      })),
      pageList: e.navigation.pageList.map((e) => ({
        ...e,
        target: {
          ...e.target,
        },
      })),
    };
  },
  getChapterHeadings = (e) => {
    let t = [],
      n = /<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1\s*>/gi,
      r;
    for (; (r = n.exec(e.content));) {
      let e = /\bid\s*=\s*(["'])(.*?)\1/i.exec(r[2]);
      t.push({
        label: F(r[3]) || `Heading ${t.length + 1}`,
        ...(e?.[2]
          ? {
              id: e[2],
            }
          : {}),
        offset: r.index,
        level: Number(r[1]),
      });
    }
    return t;
  },
  K = (e, t) => {
    let n = [t];
    try {
      let e = decodeURIComponent(t);
      e !== t && n.push(e);
    } catch {}
    for (let t of n) {
      let n = t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`),
        r = RegExp(`<[^>]*\\bid\\s*=\\s*(["'])${n}\\1[^>]*>`, `i`).exec(e.content);
      if (r?.index !== void 0) return r.index;
    }
  },
  q = (e) =>
    e
      .normalize(`NFKD`)
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, `-`)
      .replace(/^-|-$/g, ``) || `heading`,
  ensureHeadingId = (e, t) => {
    let n = getChapterHeadings(e).find((e) => e.offset === t);
    if (!n) return null;
    if (n.id)
      return {
        chapter: e,
        id: n.id,
        label: n.label,
      };
    let r = new Set(Array.from(e.content.matchAll(/\bid\s*=\s*(["'])(.*?)\1/gi), (e) => e[2])),
      i = q(n.label),
      a = i;
    for (let e = 2; r.has(a); e += 1) a = `${i}-${e}`;
    let o = e.content.indexOf(`>`, t);
    return o < 0
      ? null
      : {
          chapter: {
            ...e,
            content: `${e.content.slice(0, o)} id="${a}"${e.content.slice(o)}`,
          },
          id: a,
          label: n.label,
        };
  },
  Y = (e, t) =>
    e.flatMap((e) => {
      let n = t({
        ...e,
        target: {
          ...e.target,
        },
        children: Y(e.children, t),
      });
      return n ? [n] : [];
    }),
  ae = (e, t, n) => {
    let r = (e) => {
      let i = [];
      for (let a of e) {
        let e = {
          ...a,
          target: {
            ...a.target,
          },
          children: r(a.children),
        };
        (i.push(e), a.target.chapterId === t && !a.target.fragment && i.push(I(n)));
      }
      return i;
    };
    return {
      ...e,
      toc: r(e.toc),
    };
  },
  oe = (e, t, n) => {
    let r = (e) => {
      let i = [];
      for (let a of e)
        (a.target.chapterId === t && !a.target.fragment && i.push(I(n)),
          i.push({
            ...a,
            target: {
              ...a.target,
            },
            children: r(a.children),
          }));
      return i;
    };
    return {
      ...e,
      toc: r(e.toc),
    };
  },
  se = (e, t) => {
    let n = new Set(t);
    return {
      toc: Y(e.toc, (e) => (n.has(e.target.chapterId) ? null : e)),
      landmarks: e.landmarks.filter((e) => !n.has(e.target.chapterId)),
      pageList: e.pageList.filter((e) => !n.has(e.target.chapterId)),
    };
  },
  ce = (e, t, n) => {
    let r = new Set(t),
      i = (e) =>
        r.has(e.target.chapterId)
          ? {
              ...e,
              target: {
                ...e.target,
                chapterId: n,
              },
            }
          : e;
    return {
      toc: Y(e.toc, (e) => i(e)),
      landmarks: e.landmarks.map(i),
      pageList: e.pageList.map(i),
    };
  },
  X = (e, t) => {
    let n = t.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`);
    return RegExp(`\\bid\\s*=\\s*(["'])${n}\\1`, `i`).test(e);
  },
  Z = (e, t) => {
    let n = (e) => {
        let n = e.target.fragment;
        if (!n) return e;
        let r = t.get(e.target.chapterId)?.find((e) => X(e.content, n));
        return r && r.id !== e.target.chapterId
          ? {
              ...e,
              target: {
                ...e.target,
                chapterId: r.id,
              },
            }
          : e;
      },
      r = (e) =>
        e.flatMap((e) => {
          let i = {
              ...n(e),
              children: r(e.children),
            },
            a = t.get(e.target.chapterId);
          return !a || e.target.fragment
            ? [i]
            : [
                i,
                ...a.slice(1).map((t) => ({
                  ...I(t),
                  included: e.included,
                })),
              ];
        });
    return {
      toc: r(e.toc),
      landmarks: e.landmarks.map(n),
      pageList: e.pageList.map(n),
    };
  },
  le = (e, t, n, r, i) => {
    let a = (e) => {
      let a = e.target.chapterId === t ? e.target.fragment : void 0;
      if (!a) return e;
      let o = X(n, a),
        s = X(i, a);
      return !o && s
        ? {
            ...e,
            target: {
              ...e.target,
              chapterId: r,
            },
          }
        : e;
    };
    return {
      toc: Y(e.toc, (e) => a(e)),
      landmarks: e.landmarks.map(a),
      pageList: e.pageList.map(a),
    };
  },
  normalizeMetadata = (e = {}) => {
    let t = A(e.creators, `aut`, e.creator),
      n = A(e.contributors, `ctb`),
      r = te(e.identifiers, e.primaryIdentifierId),
      i = e.accessibility && typeof e.accessibility == `object` ? e.accessibility : {},
      a = e.collection && typeof e.collection == `object` ? e.collection : null,
      o = typeof a?.name == `string` ? a.name : ``;
    return {
      title: typeof e.title == `string` ? e.title : DEFAULT_METADATA.title,
      subtitle: typeof e.subtitle == `string` ? e.subtitle : ``,
      sortTitle: typeof e.sortTitle == `string` ? e.sortTitle : ``,
      alternateTitles: Array.isArray(e.alternateTitles)
        ? e.alternateTitles.filter((e) => typeof e == `string`)
        : [],
      creators: t.length > 0 ? t : A([], `aut`, DEFAULT_AUTHOR),
      contributors: n,
      ...r,
      subjects: Array.isArray(e.subjects) ? e.subjects.filter((e) => typeof e == `string`) : [],
      description: typeof e.description == `string` ? e.description : DEFAULT_METADATA.description,
      language: typeof e.language == `string` ? e.language : DEFAULT_METADATA.language,
      publisher: typeof e.publisher == `string` ? e.publisher : DEFAULT_METADATA.publisher,
      date: typeof e.date == `string` ? e.date : DEFAULT_METADATA.date,
      rights: typeof e.rights == `string` ? e.rights : ``,
      edition: typeof e.edition == `string` ? e.edition : ``,
      collection: o
        ? {
            name: o,
            type: a?.type === `set` ? `set` : `series`,
            ...(typeof a?.position == `number`
              ? {
                  position: a.position,
                }
              : {}),
          }
        : null,
      direction: e.direction === `ltr` || e.direction === `rtl` ? e.direction : `default`,
      accessibility: {
        summary: typeof i.summary == `string` ? i.summary : ``,
        accessModes: Array.isArray(i.accessModes) ? i.accessModes.filter((e) => typeof e == `string`) : [],
        accessModeSufficient: Array.isArray(i.accessModeSufficient)
          ? i.accessModeSufficient.flatMap((e) =>
              Array.isArray(e) ? [e.filter((e) => typeof e == `string`)] : [],
            )
          : [],
        features: Array.isArray(i.features) ? i.features.filter((e) => typeof e == `string`) : [],
        hazards: Array.isArray(i.hazards) ? i.hazards.filter((e) => typeof e == `string`) : [],
      },
      coverAltText: typeof e.coverAltText == `string` ? e.coverAltText : ``,
      preservedOpfMetadata: Array.isArray(e.preservedOpfMetadata)
        ? e.preservedOpfMetadata.filter((e) => typeof e == `string`)
        : [],
    };
  },
  createBookState = () => {
    let n = [
      {
        id: `1`,
        title: `Chapter 1`,
        content: formatHtml(FIRST_CHAPTER_HTML),
        order: 1,
        matter: `bodymatter`,
        semantic: `chapter`,
        linear: !0,
        notes: ``,
      },
    ];
    return {
      metadata: normalizeMetadata(),
      chapters: n,
      globalCss: DEFAULT_BOOK_CSS,
      coverImage: null,
      fonts: [],
      images: [],
      activeChapterId: `1`,
      viewMode: `split`,
      activeTemplateId: null,
      navigation: createNavigation(n),
      writingGoal: {
        metric: `words`,
        manuscriptTarget: null,
        sessionTarget: null,
      },
      onboarding: {
        dismissed: !1,
        startCenterShown: !1,
        previewVisited: !1,
        successfulExport: !1,
      },
      health: {
        targetVersion: 2,
        ignoredIssueKeys: [],
      },
      lastExportFormat: `epub`,
    };
  },
  ue = (e) => (typeof window < `u` && window.innerWidth < 768 ? `edit` : e),
  restoreBookState = (t) => {
    let n = createBookState();
    if (!t) return n;
    let r = t,
      i =
        Array.isArray(r.chapters) && r.chapters.length > 0
          ? r.chapters.map((e, t) => ({
              ...e,
              order: t + 1,
              matter: e.matter === `frontmatter` || e.matter === `backmatter` ? e.matter : `bodymatter`,
              semantic: e.semantic ?? `chapter`,
              linear: e.linear !== !1,
              notes: typeof e.notes == `string` ? e.notes : ``,
              ...(typeof e.goalTarget == `number`
                ? {
                    goalTarget: e.goalTarget,
                  }
                : {}),
              ...(Array.isArray(e.originalFileAliases)
                ? {
                    originalFileAliases: e.originalFileAliases.filter((e) => typeof e == `string`),
                  }
                : {}),
            }))
          : n.chapters,
      a = new Set(i.map((e) => e.id)),
      o =
        r.activeChapterId === null
          ? null
          : r.activeChapterId && a.has(r.activeChapterId)
            ? r.activeChapterId
            : i[0].id,
      s = r.viewMode === `edit` || r.viewMode === `preview` || r.viewMode === `split` ? r.viewMode : `split`,
      c = r.writingGoal,
      l = r.health,
      u = r.onboarding;
    return {
      metadata: normalizeMetadata(r.metadata ?? {}),
      chapters: i,
      globalCss: typeof r.globalCss == `string` ? r.globalCss : DEFAULT_BOOK_CSS,
      coverImage: r.coverImage ?? null,
      fonts: Array.isArray(r.fonts) ? r.fonts : [],
      images: Array.isArray(r.images) ? r.images : [],
      activeChapterId: o,
      viewMode: s,
      activeTemplateId: typeof r.activeTemplateId == `string` ? r.activeTemplateId : null,
      navigation: V(r.navigation, i),
      writingGoal: {
        metric: c?.metric === `characters` ? `characters` : `words`,
        manuscriptTarget: typeof c?.manuscriptTarget == `number` ? c.manuscriptTarget : null,
        sessionTarget: typeof c?.sessionTarget == `number` ? c.sessionTarget : null,
      },
      onboarding: {
        dismissed: typeof u?.dismissed != `boolean` || u.dismissed,
        startCenterShown: typeof u?.startCenterShown != `boolean` || u.startCenterShown,
        previewVisited: u?.previewVisited === !0,
        successfulExport: u?.successfulExport === !0,
      },
      health: {
        targetVersion: l?.targetVersion === 3 ? 3 : 2,
        ignoredIssueKeys: Array.isArray(l?.ignoredIssueKeys)
          ? l.ignoredIssueKeys.filter((e) => typeof e == `string`)
          : [],
      },
      lastExportFormat:
        r.lastExportFormat === `epub3` ||
        r.lastExportFormat === `kfx` ||
        r.lastExportFormat === `kepub` ||
        r.lastExportFormat === `zip` ||
        r.lastExportFormat === `mangled`
          ? r.lastExportFormat
          : `epub`,
    };
  };
export {
  htmlToPlainText as A,
  FIRST_CHAPTER_HTML as B,
  ne as C,
  escapeHtml as D,
  T as E,
  FOOTNOTE_BLOCK as F,
  NEW_CHAPTER_HTML as H,
  FOOTNOTE_ITEM as I,
  FOOTNOTE_REFERENCE as L,
  x as M,
  w as N,
  formatHtml as O,
  stripInlineStyles as P,
  STANDARD_FOOTNOTE_TEMPLATE as R,
  createIdentifier as S,
  m as T,
  DEFAULT_BOOK_CSS as V,
  Z as _,
  ensureHeadingId as a,
  DEFAULT_METADATA as b,
  ae as c,
  se as d,
  W as f,
  V as g,
  le as h,
  normalizeMetadata as i,
  plainTextToParagraphs as j,
  v as k,
  oe as l,
  ce as m,
  createBookState as n,
  createNavigation as o,
  getNavigationLabel as p,
  restoreBookState as r,
  K as s,
  ue as t,
  getChapterHeadings as u,
  APP_INFO as v,
  re as w,
  FEATURE_COMPARISON as x,
  DEFAULT_AUTHOR as y,
  EPUB3_FOOTNOTE_TEMPLATE as z,
};
