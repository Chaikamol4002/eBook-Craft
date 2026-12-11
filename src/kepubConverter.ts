// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
import { i as e, l as t, n, r, s as i, t as a, u as o } from './zip-BvQTxxW0.js';
import { n as s, t as c } from './App.js';
function l(e) {
  let t = h(e, C.__wbindgen_malloc),
    n = S,
    r = C.epub_to_kepub(t, n);
  if (r[3]) throw g(r[2]);
  var i = d(r[0], r[1]).slice();
  return (C.__wbindgen_free(r[0], r[1] * 1, 1), i);
}
function u() {
  return {
    __proto__: null,
    './rs_kepubify_bg.js': {
      __proto__: null,
      __wbg_Error_fdd633d4bb5dd76a: function (e, t) {
        return Error(f(e, t));
      },
      __wbindgen_init_externref_table: function () {
        let e = C.__wbindgen_externrefs,
          t = e.grow(4);
        (e.set(0, void 0), e.set(t + 0, void 0), e.set(t + 1, null), e.set(t + 2, !0), e.set(t + 3, !1));
      },
    },
  };
}
function d(e, t) {
  return ((e >>>= 0), m().subarray(e / 1, e / 1 + t));
}
function f(e, t) {
  return b(e >>> 0, t);
}
var p = null;
function m() {
  return ((p === null || p.byteLength === 0) && (p = new Uint8Array(C.memory.buffer)), p);
}
function h(e, t) {
  let n = t(e.length * 1, 1) >>> 0;
  return (m().set(e, n / 1), (S = e.length), n);
}
function g(e) {
  let t = C.__wbindgen_externrefs.get(e);
  return (C.__externref_table_dealloc(e), t);
}
var _ = new TextDecoder(`utf-8`, {
  ignoreBOM: !0,
  fatal: !0,
});
_.decode();
var v = 2146435072,
  y = 0;
function b(e, t) {
  return (
    (y += t),
    y >= v &&
      ((_ = new TextDecoder(`utf-8`, {
        ignoreBOM: !0,
        fatal: !0,
      })),
      _.decode(),
      (y = t)),
    _.decode(m().subarray(e, e + t))
  );
}
var x = new TextEncoder();
`encodeInto` in x ||
  (x.encodeInto = function (e, t) {
    let n = x.encode(e);
    return (
      t.set(n),
      {
        read: e.length,
        written: n.length,
      }
    );
  });
var S = 0,
  C;
function w(e, t) {
  return ((C = e.exports), (p = null), C.__wbindgen_start(), C);
}
async function T(e, t) {
  if (typeof Response == `function` && e instanceof Response) {
    if (typeof WebAssembly.instantiateStreaming == `function`)
      try {
        return await WebAssembly.instantiateStreaming(e, t);
      } catch (t) {
        if (e.ok && n(e.type) && e.headers.get(`Content-Type`) !== `application/wasm`)
          console.warn(
            '`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n',
            t,
          );
        else throw t;
      }
    let r = await e.arrayBuffer();
    return await WebAssembly.instantiate(r, t);
  }
  {
    let n = await WebAssembly.instantiate(e, t);
    return n instanceof WebAssembly.Instance
      ? {
          instance: n,
          module: e,
        }
      : n;
  }
  function n(e) {
    switch (e) {
      case `basic`:
      case `cors`:
      case `default`:
        return !0;
    }
    return !1;
  }
}
async function E(e) {
  if (C !== void 0) return C;
  (e !== void 0 &&
    (Object.getPrototypeOf(e) === Object.prototype
      ? ({ module_or_path: e } = e)
      : console.warn(
          `using deprecated parameters for the initialization function; pass a single object instead`,
        )),
    e === void 0 && (e = new URL(`/assets/rs_kepubify_bg-BZ5DQOQL.wasm`, `` + import.meta.url)));
  let t = u();
  (typeof e == `string` ||
    (typeof Request == `function` && e instanceof Request) ||
    (typeof URL == `function` && e instanceof URL)) &&
    (e = fetch(e));
  let { instance: n, module: r } = await T(await e, t);
  return w(n, r);
}
var D = null,
  O = () => (
    (D ||= E().catch((e) => {
      throw ((D = null), e);
    })),
    D
  ),
  k = `kepubify-titlepage-dummy.xhtml`,
  A = `<!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" lang="en"><head><title></title></head><body><p style="text-align: center; margin: 4em 0; font-size: .7em; font-style: italic;">Page intentionally left blank by kepubify.</p></body></html>`;
function j(e) {
  let t = new DOMParser().parseFromString(e, `application/xml`);
  if (t.getElementsByTagName(`parsererror`).length)
    throw Error(`Cannot prepare Kobo titlepage: invalid package or chapter XML.`);
  return t;
}
function M(e) {
  let t = j(e).getElementsByTagNameNS(`*`, `body`)[0];
  return t
    ? (t.querySelectorAll(`style, script, title, desc`).forEach((e) => e.remove()),
      !t.textContent?.trim() &&
        t.querySelectorAll(`img, image`).length === 1 &&
        !t.querySelector(`audio, video, iframe, object`))
    : !1;
}
async function N(l) {
  let u = new n(new r(l), {
    useWebWorkers: !1,
  });
  try {
    let n = await u.getEntries(),
      r = new Map(n.filter((e) => !e.directory).map((e) => [e.filename, e])),
      d = j(await c(r.get(`META-INF/container.xml`)))
        .getElementsByTagNameNS(`*`, `rootfile`)[0]
        ?.getAttribute(`full-path`);
    if (!d || !r.has(d)) throw Error(`Cannot find Kobo package document.`);
    let f = j(await c(r.get(d))),
      p = f.getElementsByTagNameNS(`*`, `manifest`)[0],
      m = f.getElementsByTagNameNS(`*`, `spine`)[0];
    if (!p || !m) throw Error(`Kobo package is missing its manifest or spine.`);
    let h = Array.from(p.children),
      g = Array.from(m.children);
    if (!g.length) return l;
    let _ = (e) => {
        let t = (e.getAttribute(`href`) || ``).split(`#`)[0].split(`?`)[0];
        return s(d, decodeURIComponent(t));
      },
      v = h.find((e) => e.getAttribute(`id`) === g[0].getAttribute(`idref`));
    if (!v) throw Error(`Cannot find the first Kobo spine document.`);
    let y = [...r.keys()].filter((e) => e.split(`/`).pop() === k),
      b = s(d, k),
      x = y.find((e) => e !== b) || y[0],
      S = _(v);
    if (
      (S.split(`/`).pop() !== k && M(await c(r.get(S)))) ||
      (S === x && y.length === 1 && g[0].getAttribute(`linear`) !== `no`)
    )
      return l;
    let C = x ? h.find((e) => _(e) === x) : h.find((e) => _(e).split(`/`).pop() === k),
      w = x || (C ? _(C) : b),
      T = new Set(y.filter((e) => e !== w));
    for (let e of h)
      T.has(_(e)) &&
        (g.filter((t) => t.getAttribute(`idref`) === e.getAttribute(`id`)).forEach((e) => e.remove()),
        e.remove());
    if (!C) {
      let e = new Set(h.map((e) => e.getAttribute(`id`))),
        t = `kepubify-titlepage-dummy`;
      for (let n = 2; e.has(t); n++) t = `kepubify-titlepage-dummy-${n}`;
      ((C = f.createElementNS(p.namespaceURI, `item`)), C.setAttribute(`id`, t));
      let n = d.split(`/`).slice(0, -1),
        r = w.split(`/`);
      for (; n.length && n[0] === r[0];) (n.shift(), r.shift());
      (C.setAttribute(`href`, `../`.repeat(n.length) + r.map(encodeURIComponent).join(`/`)),
        C.setAttribute(`media-type`, `application/xhtml+xml`),
        p.appendChild(C));
    }
    let E = C.getAttribute(`id`);
    if (h.some((e) => e !== C && e.getAttribute(`id`) === E)) {
      g.find((e) => e.getAttribute(`idref`) === E)?.remove();
      let e = new Set(h.map((e) => e.getAttribute(`id`))),
        t = 2;
      for (; e.has(`kepubify-titlepage-dummy-${t}`);) t++;
      ((E = `kepubify-titlepage-dummy-${t}`), C.setAttribute(`id`, E));
    }
    let D = g.filter((e) => e.getAttribute(`idref`) === E),
      O = D.shift() || f.createElementNS(m.namespaceURI, `itemref`);
    (O.setAttribute(`idref`, E),
      O.removeAttribute(`linear`),
      D.forEach((e) => e.remove()),
      m.insertBefore(O, m.firstChild));
    let N = new a(new e(`application/epub+zip`), {
      useWebWorkers: !1,
    });
    await N.add(`mimetype`, new i(`application/epub+zip`), {
      level: 0,
    });
    for (let e of n)
      if (!(e.filename === `mimetype` || T.has(e.filename))) {
        if (e.filename === d) await N.add(d, new i(new XMLSerializer().serializeToString(f)));
        else if (e.directory)
          await N.add(e.filename, void 0, {
            directory: !0,
          });
        else {
          let n = await e.getData(new o(), {
            passThrough: !0,
          });
          await N.add(e.filename, new t(n), {
            passThrough: !0,
            compressionMethod: e.compressionMethod,
            uncompressedSize: e.uncompressedSize,
            crc32: e.crc32,
          });
        }
      }
    return (r.has(w) || (await N.add(w, new i(A))), await N.close());
  } finally {
    await u.close();
  }
}
var P = {
  async epubToKepub(e) {
    await O();
    let t = new Uint8Array(await e.arrayBuffer()),
      n = new Uint8Array(l(t));
    return N(
      new Blob([n], {
        type: `application/epub+zip`,
      }),
    );
  },
};
export { P as KepubConverter };
