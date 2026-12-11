// @ts-nocheck
// Recovered from the deployed EpubCraft 4.3.5 module.
function e(e) {
  let t = c(e, _.__wbindgen_malloc),
    r = g,
    i = _.epub_to_kfx(t, r);
  if (i[3]) throw u(i[2]);
  var a = n(i[0], i[1]).slice();
  return (_.__wbindgen_free(i[0], i[1] * 1, 1), a);
}
function t() {
  return {
    __proto__: null,
    './boko_bg.js': {
      __proto__: null,
      __wbg___wbindgen_throw_be289d5034ed271b: function (e, t) {
        throw Error(a(e, t));
      },
      __wbg_error_7534b8e9a36f1ab4: function (e, t) {
        let n, r;
        try {
          ((n = e), (r = t), console.error(a(e, t)));
        } finally {
          _.__wbindgen_free(n, r, 1);
        }
      },
      __wbg_new_8a6f238a6ece86ea: function () {
        return Error();
      },
      __wbg_now_a3af9a2f4bbaa4d1: function () {
        return Date.now();
      },
      __wbg_stack_0ed75d68575b0f3c: function (e, t) {
        let n = t.stack,
          r = l(n, _.__wbindgen_malloc, _.__wbindgen_realloc),
          a = g;
        (i().setInt32(e + 4, a, !0), i().setInt32(e + 0, r, !0));
      },
      __wbindgen_cast_0000000000000001: function (e, t) {
        return a(e, t);
      },
      __wbindgen_init_externref_table: function () {
        let e = _.__wbindgen_externrefs,
          t = e.grow(4);
        (e.set(0, void 0), e.set(t + 0, void 0), e.set(t + 1, null), e.set(t + 2, !0), e.set(t + 3, !1));
      },
    },
  };
}
function n(e, t) {
  return ((e >>>= 0), s().subarray(e / 1, e / 1 + t));
}
var r = null;
function i() {
  return (
    (r === null ||
      r.buffer.detached === !0 ||
      (r.buffer.detached === void 0 && r.buffer !== _.memory.buffer)) &&
      (r = new DataView(_.memory.buffer)),
    r
  );
}
function a(e, t) {
  return ((e >>>= 0), m(e, t));
}
var o = null;
function s() {
  return ((o === null || o.byteLength === 0) && (o = new Uint8Array(_.memory.buffer)), o);
}
function c(e, t) {
  let n = t(e.length * 1, 1) >>> 0;
  return (s().set(e, n / 1), (g = e.length), n);
}
function l(e, t, n) {
  if (n === void 0) {
    let n = h.encode(e),
      r = t(n.length, 1) >>> 0;
    return (
      s()
        .subarray(r, r + n.length)
        .set(n),
      (g = n.length),
      r
    );
  }
  let r = e.length,
    i = t(r, 1) >>> 0,
    a = s(),
    o = 0;
  for (; o < r; o++) {
    let t = e.charCodeAt(o);
    if (t > 127) break;
    a[i + o] = t;
  }
  if (o !== r) {
    (o !== 0 && (e = e.slice(o)), (i = n(i, r, (r = o + e.length * 3), 1) >>> 0));
    let t = s().subarray(i + o, i + r),
      a = h.encodeInto(e, t);
    ((o += a.written), (i = n(i, r, o, 1) >>> 0));
  }
  return ((g = o), i);
}
function u(e) {
  let t = _.__wbindgen_externrefs.get(e);
  return (_.__externref_table_dealloc(e), t);
}
var d = new TextDecoder(`utf-8`, {
  ignoreBOM: !0,
  fatal: !0,
});
d.decode();
var f = 2146435072,
  p = 0;
function m(e, t) {
  return (
    (p += t),
    p >= f &&
      ((d = new TextDecoder(`utf-8`, {
        ignoreBOM: !0,
        fatal: !0,
      })),
      d.decode(),
      (p = t)),
    d.decode(s().subarray(e, e + t))
  );
}
var h = new TextEncoder();
`encodeInto` in h ||
  (h.encodeInto = function (e, t) {
    let n = h.encode(e);
    return (
      t.set(n),
      {
        read: e.length,
        written: n.length,
      }
    );
  });
var g = 0,
  _;
function v(e, t) {
  return ((_ = e.exports), (r = null), (o = null), _.__wbindgen_start(), _);
}
async function y(e, t) {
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
async function b(e) {
  if (_ !== void 0) return _;
  (e !== void 0 &&
    (Object.getPrototypeOf(e) === Object.prototype
      ? ({ module_or_path: e } = e)
      : console.warn(
          `using deprecated parameters for the initialization function; pass a single object instead`,
        )),
    e === void 0 && (e = new URL(`/assets/boko_bg-B4Gy5Do1.wasm`, `` + import.meta.url)));
  let n = t();
  (typeof e == `string` ||
    (typeof Request == `function` && e instanceof Request) ||
    (typeof URL == `function` && e instanceof URL)) &&
    (e = fetch(e));
  let { instance: r, module: i } = await y(await e, n);
  return v(r, i);
}
var x = null,
  S = () => (
    (x ||= b().catch((e) => {
      throw ((x = null), e);
    })),
    x
  ),
  C = {
    async epubToKfx(t) {
      await S();
      let n = new Uint8Array(await t.arrayBuffer()),
        r = new Uint8Array(e(n));
      return new Blob([r], {
        type: `application/x-kfx-ebook`,
      });
    },
  };
export { C as KfxConverter };
