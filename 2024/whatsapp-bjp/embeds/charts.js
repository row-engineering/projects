(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload"))
    return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
    a(i);
  new MutationObserver((i) => {
    for (const o of i)
      if (o.type === "childList")
        for (const r of o.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && a(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const o = {};
    return i.integrity && (o.integrity = i.integrity), i.referrerPolicy && (o.referrerPolicy = i.referrerPolicy), i.crossOrigin === "use-credentials" ? o.credentials = "include" : i.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin", o;
  }
  function a(i) {
    if (i.ep)
      return;
    i.ep = !0;
    const o = n(i);
    fetch(i.href, o);
  }
})();
function Y() {
}
const Oo = (e) => e;
function Wo(e, t) {
  for (const n in t)
    e[n] = t[n];
  return e;
}
function Ho(e) {
  return e();
}
function tr() {
  return /* @__PURE__ */ Object.create(null);
}
function Ue(e) {
  e.forEach(Ho);
}
function In(e) {
  return typeof e == "function";
}
function ee(e, t) {
  return e != e ? t == t : e !== t || e && typeof e == "object" || typeof e == "function";
}
function jl(e) {
  return Object.keys(e).length === 0;
}
function qo(e, ...t) {
  if (e == null)
    return Y;
  const n = e.subscribe(...t);
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
function v(e, t, n) {
  e.$$.on_destroy.push(qo(t, n));
}
function Le(e, t, n, a) {
  if (e) {
    const i = Yo(e, t, n, a);
    return e[0](i);
  }
}
function Yo(e, t, n, a) {
  return e[1] && a ? Wo(n.ctx.slice(), e[1](a(t))) : n.ctx;
}
function Ae(e, t, n, a) {
  if (e[2] && a) {
    const i = e[2](a(n));
    if (t.dirty === void 0)
      return i;
    if (typeof i == "object") {
      const o = [], r = Math.max(t.dirty.length, i.length);
      for (let l = 0; l < r; l += 1)
        o[l] = t.dirty[l] | i[l];
      return o;
    }
    return t.dirty | i;
  }
  return t.dirty;
}
function Ee(e, t, n, a, i, o) {
  if (i) {
    const r = Yo(t, n, a, o);
    e.p(r, i);
  }
}
function Be(e) {
  if (e.ctx.length > 32) {
    const t = [], n = e.ctx.length / 32;
    for (let a = 0; a < n; a++)
      t[a] = -1;
    return t;
  }
  return -1;
}
function V(e, t, n) {
  return e.set(n), t;
}
const Zo = typeof window < "u";
let Gl = Zo ? () => window.performance.now() : () => Date.now(), vi = Zo ? (e) => requestAnimationFrame(e) : Y;
const kt = /* @__PURE__ */ new Set();
function Ko(e) {
  kt.forEach((t) => {
    t.c(e) || (kt.delete(t), t.f());
  }), kt.size !== 0 && vi(Ko);
}
function Vl(e) {
  let t;
  return kt.size === 0 && vi(Ko), {
    promise: new Promise((n) => {
      kt.add(t = { c: e, f: n });
    }),
    abort() {
      kt.delete(t);
    }
  };
}
const Qo = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : global;
"WeakMap" in Qo;
function B(e, t) {
  e.appendChild(t);
}
function Xo(e) {
  if (!e)
    return document;
  const t = e.getRootNode ? e.getRootNode() : e.ownerDocument;
  return t && t.host ? t : e.ownerDocument;
}
function zl(e) {
  const t = x("style");
  return Ol(Xo(e), t), t.sheet;
}
function Ol(e, t) {
  return B(e.head || e, t), t.sheet;
}
function E(e, t, n) {
  e.insertBefore(t, n || null);
}
function A(e) {
  e.parentNode && e.parentNode.removeChild(e);
}
function ye(e, t) {
  for (let n = 0; n < e.length; n += 1)
    e[n] && e[n].d(t);
}
function x(e) {
  return document.createElement(e);
}
function me(e) {
  return document.createElementNS("http://www.w3.org/2000/svg", e);
}
function fe(e) {
  return document.createTextNode(e);
}
function q() {
  return fe(" ");
}
function Se() {
  return fe("");
}
function We(e, t, n, a) {
  return e.addEventListener(t, n, a), () => e.removeEventListener(t, n, a);
}
function p(e, t, n) {
  n == null ? e.removeAttribute(t) : e.getAttribute(t) !== n && e.setAttribute(t, n);
}
const Wl = ["width", "height"];
function nr(e, t) {
  const n = Object.getOwnPropertyDescriptors(e.__proto__);
  for (const a in t)
    t[a] == null ? e.removeAttribute(a) : a === "style" ? e.style.cssText = t[a] : a === "__value" ? e.value = e[a] = t[a] : n[a] && n[a].set && Wl.indexOf(a) === -1 ? e[a] = t[a] : p(e, a, t[a]);
}
function Hl(e) {
  return Array.from(e.childNodes);
}
function Ve(e, t) {
  t = "" + t, e.data !== t && (e.data = t);
}
function I(e, t, n, a) {
  n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n, a ? "important" : "");
}
let ya;
function ql() {
  if (ya === void 0) {
    ya = !1;
    try {
      typeof window < "u" && window.parent && window.parent.document;
    } catch {
      ya = !0;
    }
  }
  return ya;
}
function $o(e, t) {
  getComputedStyle(e).position === "static" && (e.style.position = "relative");
  const a = x("iframe");
  a.setAttribute("style", "display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;"), a.setAttribute("aria-hidden", "true"), a.tabIndex = -1;
  const i = ql();
  let o;
  return i ? (a.src = "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>", o = We(window, "message", (r) => {
    r.source === a.contentWindow && t();
  })) : (a.src = "about:blank", a.onload = () => {
    o = We(a.contentWindow, "resize", t), t();
  }), B(e, a), () => {
    (i || o && a.contentWindow) && o(), A(a);
  };
}
function Ta(e, t, n) {
  e.classList[n ? "add" : "remove"](t);
}
function Yl(e, t, { bubbles: n = !1, cancelable: a = !1 } = {}) {
  const i = document.createEvent("CustomEvent");
  return i.initCustomEvent(e, n, a, t), i;
}
const Ra = /* @__PURE__ */ new Map();
let La = 0;
function Zl(e) {
  let t = 5381, n = e.length;
  for (; n--; )
    t = (t << 5) - t ^ e.charCodeAt(n);
  return t >>> 0;
}
function Kl(e, t) {
  const n = { stylesheet: zl(t), rules: {} };
  return Ra.set(e, n), n;
}
function ar(e, t, n, a, i, o, r, l = 0) {
  const s = 16.666 / a;
  let u = `{
`;
  for (let y = 0; y <= 1; y += s) {
    const D = t + (n - t) * o(y);
    u += y * 100 + `%{${r(D, 1 - D)}}
`;
  }
  const d = u + `100% {${r(n, 1 - n)}}
}`, c = `__svelte_${Zl(d)}_${l}`, m = Xo(e), { stylesheet: g, rules: h } = Ra.get(m) || Kl(m, e);
  h[c] || (h[c] = !0, g.insertRule(`@keyframes ${c} ${d}`, g.cssRules.length));
  const b = e.style.animation || "";
  return e.style.animation = `${b ? `${b}, ` : ""}${c} ${a}ms linear ${i}ms 1 both`, La += 1, c;
}
function Ql(e, t) {
  const n = (e.style.animation || "").split(", "), a = n.filter(
    t ? (o) => o.indexOf(t) < 0 : (o) => o.indexOf("__svelte") === -1
    // remove all Svelte animations
  ), i = n.length - a.length;
  i && (e.style.animation = a.join(", "), La -= i, La || Xl());
}
function Xl() {
  vi(() => {
    La || (Ra.forEach((e) => {
      const { ownerNode: t } = e.stylesheet;
      t && A(t);
    }), Ra.clear());
  });
}
let bn;
function yn(e) {
  bn = e;
}
function ki() {
  if (!bn)
    throw new Error("Function called outside component initialization");
  return bn;
}
function Cn(e) {
  ki().$$.on_mount.push(e);
}
function $l(e, t) {
  return ki().$$.context.set(e, t), t;
}
function Ke(e) {
  return ki().$$.context.get(e);
}
const vt = [], Ge = [];
let Tt = [];
const ir = [], es = /* @__PURE__ */ Promise.resolve();
let Di = !1;
function ts() {
  Di || (Di = !0, es.then(el));
}
function qe(e) {
  Tt.push(e);
}
const fi = /* @__PURE__ */ new Set();
let Ct = 0;
function el() {
  if (Ct !== 0)
    return;
  const e = bn;
  do {
    try {
      for (; Ct < vt.length; ) {
        const t = vt[Ct];
        Ct++, yn(t), ns(t.$$);
      }
    } catch (t) {
      throw vt.length = 0, Ct = 0, t;
    }
    for (yn(null), vt.length = 0, Ct = 0; Ge.length; )
      Ge.pop()();
    for (let t = 0; t < Tt.length; t += 1) {
      const n = Tt[t];
      fi.has(n) || (fi.add(n), n());
    }
    Tt.length = 0;
  } while (vt.length);
  for (; ir.length; )
    ir.pop()();
  Di = !1, fi.clear(), yn(e);
}
function ns(e) {
  if (e.fragment !== null) {
    e.update(), Ue(e.before_update);
    const t = e.dirty;
    e.dirty = [-1], e.fragment && e.fragment.p(e.ctx, t), e.after_update.forEach(qe);
  }
}
function as(e) {
  const t = [], n = [];
  Tt.forEach((a) => e.indexOf(a) === -1 ? t.push(a) : n.push(a)), n.forEach((a) => a()), Tt = t;
}
let cn;
function is() {
  return cn || (cn = Promise.resolve(), cn.then(() => {
    cn = null;
  })), cn;
}
function di(e, t, n) {
  e.dispatchEvent(Yl(`${t ? "intro" : "outro"}${n}`));
}
const va = /* @__PURE__ */ new Set();
let Re;
function Va() {
  Re = {
    r: 0,
    c: [],
    p: Re
    // parent group
  };
}
function za() {
  Re.r || Ue(Re.c), Re = Re.p;
}
function F(e, t) {
  e && e.i && (va.delete(e), e.i(t));
}
function z(e, t, n, a) {
  if (e && e.o) {
    if (va.has(e))
      return;
    va.add(e), Re.c.push(() => {
      va.delete(e), a && (n && e.d(1), a());
    }), e.o(t);
  } else
    a && a();
}
const rs = { duration: 0 };
function rr(e, t, n, a) {
  const i = { direction: "both" };
  let o = t(e, n, i), r = a ? 0 : 1, l = null, s = null, u = null;
  function d() {
    u && Ql(e, u);
  }
  function c(g, h) {
    const b = g.b - r;
    return h *= Math.abs(b), {
      a: r,
      b: g.b,
      d: b,
      duration: h,
      start: g.start,
      end: g.start + h,
      group: g.group
    };
  }
  function m(g) {
    const { delay: h = 0, duration: b = 300, easing: y = Oo, tick: D = Y, css: C } = o || rs, T = {
      start: Gl() + h,
      b: g
    };
    g || (T.group = Re, Re.r += 1), l || s ? s = T : (C && (d(), u = ar(e, r, g, b, h, y, C)), g && D(0, 1), l = c(T, b), qe(() => di(e, g, "start")), Vl((U) => {
      if (s && U > s.start && (l = c(s, b), s = null, di(e, l.b, "start"), C && (d(), u = ar(e, r, l.b, l.duration, 0, y, o.css))), l) {
        if (U >= l.end)
          D(r = l.b, 1 - r), di(e, l.b, "end"), s || (l.b ? d() : --l.group.r || Ue(l.group.c)), l = null;
        else if (U >= l.start) {
          const L = U - l.start;
          r = l.a + l.d * y(L / l.duration), D(r, 1 - r);
        }
      }
      return !!(l || s);
    }));
  }
  return {
    run(g) {
      In(o) ? is().then(() => {
        o = o(i), m(g);
      }) : m(g);
    },
    end() {
      d(), l = s = null;
    }
  };
}
function tl(e, t) {
  e.d(1), t.delete(e.key);
}
function nl(e, t, n, a, i, o, r, l, s, u, d, c) {
  let m = e.length, g = o.length, h = m;
  const b = {};
  for (; h--; )
    b[e[h].key] = h;
  const y = [], D = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), T = [];
  for (h = g; h--; ) {
    const M = c(i, o, h), N = n(M);
    let k = r.get(N);
    k ? a && T.push(() => k.p(M, t)) : (k = u(N, M), k.c()), D.set(N, y[h] = k), N in b && C.set(N, Math.abs(h - b[N]));
  }
  const U = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set();
  function _(M) {
    F(M, 1), M.m(l, d), r.set(M.key, M), d = M.first, g--;
  }
  for (; m && g; ) {
    const M = y[g - 1], N = e[m - 1], k = M.key, w = N.key;
    M === N ? (d = M.first, m--, g--) : D.has(w) ? !r.has(k) || U.has(k) ? _(M) : L.has(w) ? m-- : C.get(k) > C.get(w) ? (L.add(k), _(M)) : (U.add(w), m--) : (s(N, r), m--);
  }
  for (; m--; ) {
    const M = e[m];
    D.has(M.key) || s(M, r);
  }
  for (; g; )
    _(y[g - 1]);
  return Ue(T), y;
}
function os(e, t) {
  const n = {}, a = {}, i = { $$scope: 1 };
  let o = e.length;
  for (; o--; ) {
    const r = e[o], l = t[o];
    if (l) {
      for (const s in r)
        s in l || (a[s] = 1);
      for (const s in l)
        i[s] || (n[s] = l[s], i[s] = 1);
      e[o] = l;
    } else
      for (const s in r)
        i[s] = 1;
  }
  for (const r in a)
    r in n || (n[r] = void 0);
  return n;
}
const ls = [
  "allowfullscreen",
  "allowpaymentrequest",
  "async",
  "autofocus",
  "autoplay",
  "checked",
  "controls",
  "default",
  "defer",
  "disabled",
  "formnovalidate",
  "hidden",
  "inert",
  "ismap",
  "loop",
  "multiple",
  "muted",
  "nomodule",
  "novalidate",
  "open",
  "playsinline",
  "readonly",
  "required",
  "reversed",
  "selected"
];
[...ls];
function $(e) {
  e && e.c();
}
function K(e, t, n, a) {
  const { fragment: i, after_update: o } = e.$$;
  i && i.m(t, n), a || qe(() => {
    const r = e.$$.on_mount.map(Ho).filter(In);
    e.$$.on_destroy ? e.$$.on_destroy.push(...r) : Ue(r), e.$$.on_mount = [];
  }), o.forEach(qe);
}
function Q(e, t) {
  const n = e.$$;
  n.fragment !== null && (as(n.after_update), Ue(n.on_destroy), n.fragment && n.fragment.d(t), n.on_destroy = n.fragment = null, n.ctx = []);
}
function ss(e, t) {
  e.$$.dirty[0] === -1 && (vt.push(e), ts(), e.$$.dirty.fill(0)), e.$$.dirty[t / 31 | 0] |= 1 << t % 31;
}
function ne(e, t, n, a, i, o, r, l = [-1]) {
  const s = bn;
  yn(e);
  const u = e.$$ = {
    fragment: null,
    ctx: [],
    // state
    props: o,
    update: Y,
    not_equal: i,
    bound: tr(),
    // lifecycle
    on_mount: [],
    on_destroy: [],
    on_disconnect: [],
    before_update: [],
    after_update: [],
    context: new Map(t.context || (s ? s.$$.context : [])),
    // everything else
    callbacks: tr(),
    dirty: l,
    skip_bound: !1,
    root: t.target || s.$$.root
  };
  r && r(u.root);
  let d = !1;
  if (u.ctx = n ? n(e, t.props || {}, (c, m, ...g) => {
    const h = g.length ? g[0] : m;
    return u.ctx && i(u.ctx[c], u.ctx[c] = h) && (!u.skip_bound && u.bound[c] && u.bound[c](h), d && ss(e, c)), m;
  }) : [], u.update(), d = !0, Ue(u.before_update), u.fragment = a ? a(u.ctx) : !1, t.target) {
    if (t.hydrate) {
      const c = Hl(t.target);
      u.fragment && u.fragment.l(c), c.forEach(A);
    } else
      u.fragment && u.fragment.c();
    t.intro && F(e.$$.fragment), K(e, t.target, t.anchor, t.customElement), el();
  }
  yn(s);
}
class ae {
  $destroy() {
    Q(this, 1), this.$destroy = Y;
  }
  $on(t, n) {
    if (!In(n))
      return Y;
    const a = this.$$.callbacks[t] || (this.$$.callbacks[t] = []);
    return a.push(n), () => {
      const i = a.indexOf(n);
      i !== -1 && a.splice(i, 1);
    };
  }
  $set(t) {
    this.$$set && !jl(t) && (this.$$.skip_bound = !0, this.$$set(t), this.$$.skip_bound = !1);
  }
}
var pa = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function us(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var cs = "Expected a function", or = 0 / 0, fs = "[object Symbol]", ds = /^\s+|\s+$/g, ms = /^[-+]0x[0-9a-f]+$/i, gs = /^0b[01]+$/i, hs = /^0o[0-7]+$/i, ys = parseInt, ps = typeof pa == "object" && pa && pa.Object === Object && pa, bs = typeof self == "object" && self && self.Object === Object && self, _s = ps || bs || Function("return this")(), Ns = Object.prototype, Ds = Ns.toString, Ss = Math.max, Is = Math.min, mi = function() {
  return _s.Date.now();
};
function Cs(e, t, n) {
  var a, i, o, r, l, s, u = 0, d = !1, c = !1, m = !0;
  if (typeof e != "function")
    throw new TypeError(cs);
  t = lr(t) || 0, Si(n) && (d = !!n.leading, c = "maxWait" in n, o = c ? Ss(lr(n.maxWait) || 0, t) : o, m = "trailing" in n ? !!n.trailing : m);
  function g(_) {
    var M = a, N = i;
    return a = i = void 0, u = _, r = e.apply(N, M), r;
  }
  function h(_) {
    return u = _, l = setTimeout(D, t), d ? g(_) : r;
  }
  function b(_) {
    var M = _ - s, N = _ - u, k = t - M;
    return c ? Is(k, o - N) : k;
  }
  function y(_) {
    var M = _ - s, N = _ - u;
    return s === void 0 || M >= t || M < 0 || c && N >= o;
  }
  function D() {
    var _ = mi();
    if (y(_))
      return C(_);
    l = setTimeout(D, b(_));
  }
  function C(_) {
    return l = void 0, m && a ? g(_) : (a = i = void 0, r);
  }
  function T() {
    l !== void 0 && clearTimeout(l), u = 0, a = s = i = l = void 0;
  }
  function U() {
    return l === void 0 ? r : C(mi());
  }
  function L() {
    var _ = mi(), M = y(_);
    if (a = arguments, i = this, s = _, M) {
      if (l === void 0)
        return h(s);
      if (c)
        return l = setTimeout(D, t), g(s);
    }
    return l === void 0 && (l = setTimeout(D, t)), r;
  }
  return L.cancel = T, L.flush = U, L;
}
function Si(e) {
  var t = typeof e;
  return !!e && (t == "object" || t == "function");
}
function Ms(e) {
  return !!e && typeof e == "object";
}
function ws(e) {
  return typeof e == "symbol" || Ms(e) && Ds.call(e) == fs;
}
function lr(e) {
  if (typeof e == "number")
    return e;
  if (ws(e))
    return or;
  if (Si(e)) {
    var t = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = Si(t) ? t + "" : t;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = e.replace(ds, "");
  var n = gs.test(e);
  return n || hs.test(e) ? ys(e.slice(2), n ? 2 : 8) : ms.test(e) ? or : +e;
}
var vs = Cs;
const sr = /* @__PURE__ */ us(vs), Mt = [];
function ks(e, t) {
  return {
    subscribe: J(e, t).subscribe
  };
}
function J(e, t = Y) {
  let n;
  const a = /* @__PURE__ */ new Set();
  function i(l) {
    if (ee(e, l) && (e = l, n)) {
      const s = !Mt.length;
      for (const u of a)
        u[1](), Mt.push(u, e);
      if (s) {
        for (let u = 0; u < Mt.length; u += 2)
          Mt[u][0](Mt[u + 1]);
        Mt.length = 0;
      }
    }
  }
  function o(l) {
    i(l(e));
  }
  function r(l, s = Y) {
    const u = [l, s];
    return a.add(u), a.size === 1 && (n = t(i) || Y), l(e), () => {
      a.delete(u), a.size === 0 && n && (n(), n = null);
    };
  }
  return { set: i, update: o, subscribe: r };
}
function Z(e, t, n) {
  const a = !Array.isArray(e), i = a ? [e] : e, o = t.length < 2;
  return ks(n, (r) => {
    let l = !1;
    const s = [];
    let u = 0, d = Y;
    const c = () => {
      if (u)
        return;
      d();
      const g = t(a ? s[0] : s, r);
      o ? r(g) : d = In(g) ? g : Y;
    }, m = i.map((g, h) => qo(g, (b) => {
      s[h] = b, u &= ~(1 << h), l && c();
    }, () => {
      u |= 1 << h;
    }));
    return l = !0, c(), function() {
      Ue(m), d(), l = !1;
    };
  });
}
const Ts = J(!1), Rs = J(!1), Ls = J(!1);
J(null);
J(!1);
J(null);
const { window: As } = Qo;
function Es(e) {
  let t, n;
  return {
    c: Y,
    m(a, i) {
      t || (n = We(As, "resize", function() {
        In(sr(
          /*onResize*/
          e[1],
          /*debounceDur*/
          e[0]
        )) && sr(
          /*onResize*/
          e[1],
          /*debounceDur*/
          e[0]
        ).apply(this, arguments);
      }), t = !0);
    },
    p(a, [i]) {
      e = a;
    },
    i: Y,
    o: Y,
    d(a) {
      t = !1, n();
    }
  };
}
function Bs(e, t, n) {
  let { debounceDur: a = 50 } = t, i;
  function o() {
    let l = parent !== window, s = null;
    return l && (s = document.referrer, Ls.set(!0)), s;
  }
  const r = () => {
    if (!window || !document)
      return;
    const l = document.body.clientHeight;
    i = o(), i && window.parent.postMessage(l, i);
  };
  return Cn(() => {
    if (!window || !document)
      return;
    r(), setTimeout(
      () => {
        r();
      },
      500
    );
    const l = new URLSearchParams(window.location.search);
    (l.get("dark") == "true" || l.get("dark") == "1") && document.documentElement.classList.add("dark");
  }), e.$$set = (l) => {
    "debounceDur" in l && n(0, a = l.debounceDur);
  }, [a, r];
}
class Us extends ae {
  constructor(t) {
    super(), ne(this, t, Bs, Es, ee, { debounceDur: 0 });
  }
}
function Ps(e) {
  return Cn(() => {
    const t = new URLSearchParams(window.location.search).get("fallbacks"), n = new URLSearchParams(window.location.search).get("animated"), a = document.getElementsByClassName("chart-container")[0];
    t && (document.body.classList.add("fallbacks"), a.classList.add("fallbacks"), Ts.set(!0)), n && (a.classList.add("fallbacks"), Rs.set(!0));
  }), [];
}
class Js extends ae {
  constructor(t) {
    super(), ne(this, t, Ps, null, ee, {});
  }
}
const ur = [
  {
    "Display Name": "Anil Sharma MLA 33-Mandi AC",
    Notes: "",
    Category: "Third-Party",
    Labelled: "location:hp-mandi, level:assembly, political-party:bjp, source:individuals",
    "Starting Name": "Anil Sharma MLA 33-Mandi AC",
    parentJID: "120363027764932395@g.us",
    id: "120363040441510180@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Jai Shree Ram",
    Notes: "",
    Category: "Third-Party",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Once again Modi government Community",
    Notes: "",
    Category: "Third-Party",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Modi government once again",
    Notes: "",
    Category: "Third-Party",
    Labelled: "location:hp-mandi, political-party:bjp, source:individuals",
    "Starting Name": "एक बार फिर से मोदी सरकार 🚩",
    parentJID: "120363027764932395@g.us",
    id: "anon.u2Ezjl5W5EMiYouDe96ZoRLtilp8MCs73RiELh7w67c.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Achievements, developments and schemes of Central Government BJP",
    Notes: "",
    Category: "Third-Party",
    Labelled: "political-party:bjp",
    "Starting Name": "केन्द्र सरकार की उपलब्धियां, विकास एवं योजनाएं BJP",
    parentJID: "120363027764932395@g.us",
    id: "120363040288437061@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Sabka Sath Sabka Vikas",
    Notes: `A slogan by Modi used during campaigning in 2014 which means with "Everyone's support, everyone's progress"`,
    Category: "Third-Party",
    Labelled: "location:hp-mandi, political-party:bjp, source:individuals",
    "Starting Name": "सबका साथ सबका विकास",
    parentJID: "120363027764932395@g.us",
    id: "anon.ZtAR3Gv3m1pG4pCcgfgxJL5JGjmO85vjErho4SxPim0.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Social and Religious Institutions - Assembly Constituency Mandi",
    Notes: "",
    Category: "Third-Party",
    Labelled: "category:unjoined, location:hp-mandi, level:assembly",
    "Starting Name": "सामाजिक एवं धार्मिक संस्थाएं - विधानसभा क्षेत्र मंडी",
    parentJID: "120363027764932395@g.us",
    id: "anon.MKlL_aKyWnHQA5tckBo7j_k83KQ7tvEjZvalnjBex98.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi towards peak 👑",
    Notes: "",
    Category: "Third-Party",
    Labelled: "location:hp-mandi, source:individuals",
    "Starting Name": "शिखर की ओर मंडी 👑",
    parentJID: "120363027764932395@g.us",
    id: "anon.HQ_Qb2TNPS44_Hexo5NNeoRwC6ih8i9KJZW5gBlbHog.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Assembly Mandi 17 Committees - Lok Sabha Elections 2024",
    Notes: "",
    Category: "Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:assembly, topic:internal",
    "Starting Name": "विधानसभा मंडी 17 समितियाँ - लोकसभा चुनाव 2024",
    parentJID: "120363027764932395@g.us",
    id: "120363142681241288@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Booth President-Assembly Constituency Mandi HP-33, BA-117",
    Notes: "",
    Category: "Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:sub-dist, level:booth",
    "Starting Name": "बूथ अध्यक्ष-विधानसभा क्षेत्र मंडी HP-33, BA-117",
    parentJID: "120363027764932395@g.us",
    id: "anon.A4GhdtqfHQUAf0zukgGjU5eGAjCTsiuoOcp3HowyqGM.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Booth caretaker- Assembly Constituency Mandi HP- 33, BP-117",
    Notes: "",
    Category: "Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:assembly, level:booth",
    "Starting Name": "बूथ पालक-विधानसभा क्षेत्र मंडी HP-33, BP-117",
    parentJID: "120363027764932395@g.us",
    id: "anon.t0YTDtulFgDkf4tMCotg5xvCXCcLssGoJ7tS2OycEeY.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Booth Level Agent-Assembly Constituency Mandi HP-33, BLA-117",
    Notes: "",
    Category: "Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:booth, level:assembly",
    "Starting Name": "बूथ लेवल एजेंट-विधानसभा क्षेत्र मंडी HP-33, BLA-117",
    parentJID: "120363027764932395@g.us",
    id: "anon.Ky4eOzhpSrfLkmkUNODGGPkunu2KOpI6ZjhaS0Rmwhs.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "IT Department Mandi district official",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Social Media department Mandi district official",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Twitter Team Mandi Sadar",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "Twitter Team Mandi Sadar",
    parentJID: "120363027764932395@g.us",
    id: "120363022633667174@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Municipal Corporation Mandi BJP MC",
    Notes: "",
    Category: "District",
    Labelled: "location:hp-mandi, level:municipal, political-party:bjp, source:individuals",
    "Starting Name": "नगर निगम मंडी भाजपा MC",
    parentJID: "120363171169888965@g.us",
    id: "anon.SlqAas1XRolt5hSy1px4CVk3-Wr3B_War0qR1wPvEeY.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Corporation Councilor BJPMC",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined",
    "Starting Name": "भाजपा निगम पार्षद BJPMC",
    parentJID: "120363171169888965@g.us",
    id: "anon.UasnaeW4tfnpw6c-X8OyOTsH_ClE7ElatuHyoqakMOw.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Scheduled Tribe Morcha District Mandi Official BJPSC",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:district, caste:scaste",
    "Starting Name": "भाजपा अनुसूचित जनजाति मोर्चा जिला मंडी Official BJPSC",
    parentJID: "120363182311501743@g.us",
    id: "120363206964127796@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Scheduled Caste Morcha District Mandi Official BJP SC",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:district, caste:scaste",
    "Starting Name": "भाजपा अनुसूचित जाति मोर्चा जिला मंडी Official BJP SC",
    parentJID: "120363182311501743@g.us",
    id: "120363220917368692@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Minority Morcha District Mandi Official BJP ASM",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP OBC Morcha District Mandi Official BJP OBC",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:district, caste:obc",
    "Starting Name": "भाजपा ओ०बी०सी० मोर्चा जिला मंडी Official BJP OBC",
    parentJID: "120363182311501743@g.us",
    id: "120363195213996123@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Kisan Morcha District Mandi Official BJP KM",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:district, topic:farmer",
    "Starting Name": "भाजपा किसान मोर्चा जिला मंडी Official BJP KM",
    parentJID: "120363182311501743@g.us",
    id: "120363220508119015@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Doctors Cell (AYUSH) District Mandi Official BJP CP",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Dev Samaj Cell District Mandi Official BJP DSP",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Panchayati Raj Cell District Mandi Official BJP PRP",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Ex-Servicemen Cell District Mandi Official BJP PSP",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:sub-dist, topic:internal",
    "Starting Name": "भाजपा पूर्व सैनिक प्रकोष्ठ मंडी मंडल Official BJP PSP",
    parentJID: "120363027764932395@g.us",
    id: "120363147582113505@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Intellectual Cell District Mandi Official BJP BP",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:sub-dist",
    "Starting Name": "भाजपा बुद्धिजीवी प्रकोष्ठ मंडी मंडल Official BJP BP",
    parentJID: "120363027764932395@g.us",
    id: "120363026194684266@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi District Official",
    Notes: "",
    Category: "District",
    Labelled: "location:hp-mandi, political-party:bjp, level:district, source:individuals, kind:announce",
    "Starting Name": "भाजपा मंडी जिला Official",
    parentJID: "120363182311501743@g.us",
    id: "120363166051808934@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi District Official Community",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mahila Morcha District Mandi Official MM",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:district, topic:women",
    "Starting Name": "भाजपा महिला मोर्चा जिला मंडी Official MM",
    parentJID: "120363182311501743@g.us",
    id: "anon.DYz8fQPa9HQa4pBJTwxIg4Y0vGT1eZCZvjkCwF07N5A.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Business Cell District Mandi Official BJP VP",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Cooperative Cell District Mandi Official BJP SP",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Cultural Cell District Mandi Official BJP SP",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Other backward Caste Wing District Mandi Official",
    Notes: "",
    Category: "District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Bharatiya Janata Yuva Morcha District Mandi Official BJYM",
    Notes: "",
    Category: "District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:district, topic:youth",
    "Starting Name": "भारतीय जनता युवा मोर्चा जिला मंडी Official BJYM",
    parentJID: "120363182311501743@g.us",
    id: "120363200677337924@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Banjar Assembly Teen Koti Saraj",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Balh Wing Schedule Caste ",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "B P banjar Sub district V C",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Banjar Sub-District",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Booth BLA Banajr Sub-District",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP IT Call Banjar Sub-District",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Booth care taker Banjar Sub-District",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Booth level agent Banjar Sub-District VC",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "lT Department Mandi Sub-District official BJP IT",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi Sub-District EM 32",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Social Media department Mandi Sub-District official",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Village/Urban Center President Official - BJP Mandi Sub-District SA32",
    Notes: "",
    Category: "Sub-District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:sub-dist, topic:internal",
    "Starting Name": "ग्राम/शहरी केंद्र अध्यक्ष Official - भाजपा मंडी मण्डल SA32",
    parentJID: "120363027764932395@g.us",
    id: "anon.0gOaYHSBRCGSiSp5TkvCwUaSww2kM4E2egrChSpHyxM.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Village/Urban Center President and Incharge Official - BJP Mandi Sub-District SA32",
    Notes: "",
    Category: "Sub-District",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:sub-dist, topic:internal",
    "Starting Name": "ग्राम/शहरी केंद्र अध्यक्ष एवं प्रभारी Official - भाजपा मंडी मंडल SA32",
    parentJID: "120363027764932395@g.us",
    id: "anon.1BQd3F0r0nE7vertTd2COnwbDpenmwZ2I6M0KfxVPVc.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Women power Mandi Sub-District MM",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Booth Tridev, BJP Mandi Sub-District official",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Scheduled Tribe Wing  Mandi Sub-District Official",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Scheduled Caste Wing  Mandi Sub-District Official",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP IT and Social Media Department Mandi Sub district Official BJP IT & SM",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP OBC Wing Mandi Sub-District Official BJP OBC",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Industrial Cell Mandi Sub-District Official BJP AP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Kisan Wing Mandi Sub-District Official BJP KM",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Doctors Cell (AYUSH) Mandi Sub-District Official BJP CP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Election Cell Mandi Sub-District Official BJP CP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Dev Samaj Cell Mandi Sub-District Official BJP DSP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Panchayati Raj Cell Mandi Sub-District Official BJP PRP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Tourism Cell Mandi Sub-District Official BJP PP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Former Employees Cell Mandi Sub-District Official BJP PKP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Ex-Servicemen Cell Mandi Sub-District Official BJP PSP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Training Cell Mandi Sub-District Official BJP PP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Intellectual Cell Mandi Sub-District Official BJP BP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi Sub-District Official",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi Sub-District Official Community",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi Sub-District Official2",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi Sub-District Official3",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi Sub-District worker BJP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Mandi Sub-District Officer Official OB 22",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Woman Wing Mandi Sub-District Official BJP MM",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Business Cell Mandi Sub-District Official BJP VP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Cooperative Cell Mandi Sub-District Official BJP SP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Cultural Cell Mandi Sub-District Official BJP SP",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Bharatiya Janata Youth Wing Mandi Sub-District Official BJYM",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Urban Zone Official Community Assembly Constituency Mandi-BJP Mandi Sub-District",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Information Group - BJP Mandi Sub-District Official",
    Notes: "",
    Category: "Sub-District",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "20. Palace Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "20. Palace शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.W-Ttx96RW0PJ0lGzmzjcym0wMzOQXUN8_aMioRKVJaY.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "21. Suhra Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "21. Suhra शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.XDXX_CIeDNQ5BnRf1HQrA9Zz0-JLeIwZGAMSr0xzMqc.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "22. Samkhetar Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "22. Samkhetar शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.d532bzXJ9t8EXluP-dnQcNFo62neJbqMNdlDWj0OTlo.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "23. Khaliar Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "23. Khaliar शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.KIjuZOQfosBFspf5ktilV45XEeJovGLSPEut5gZ3xUU.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "24. Bhagwahan Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "24. Bhagwahan शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.DZzUuhIP2317NTtUE0-RG-VqdqP2vaC9GcG7CV43YAE.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "25. Thanera Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "25. Thanera शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.MYE2xWDFk8fcjVirJos4TzQ5C4y_vrWug9y5k2Fm5bM.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "26. Mangwain Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "26. Mangwain शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.7gKQ1tDATFAkZiiy6C6S0gkeN8gasYE0cRqec3d0crY.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "27. Paddal Urban Center",
    Notes: "",
    Category: "Urban Center",
    Labelled: "category:unjoined, location:hp-mandi",
    "Starting Name": "27. Paddal शहरी केंद्र",
    parentJID: "120363171169888965@g.us",
    id: "anon.hHRh2YVkLLQI9IUG7QKCsjL6eRVABeCIqzHlev9b6Wc.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Behna Ward No. 14",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Behna Ward No. 14",
    parentJID: "120363171169888965@g.us",
    id: "anon.GTcnx5qo_P_6sXT1AL15_TgJQwW65yys3_cyIdDY02Q.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Bhagwahan Ward No. 12",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Bhagwahan Ward No. 12",
    parentJID: "120363171169888965@g.us",
    id: "anon.3TH1RLY0ZFVOkN_yvyZewlT6eAjqSijigOYHZk1wV_w.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Doundhi Ward No. 15",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Doundhi Ward No. 15",
    parentJID: "120363171169888965@g.us",
    id: "anon.gWEE22Y0YTPGX6dlOchZ0TIUdoAn3_2nYkti335Yyog.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Khaliar Ward No. 1",
    Notes: "",
    Category: "Ward",
    Labelled: "",
    "Starting Name": "Khaliar Ward No. 1",
    parentJID: "120363171169888965@g.us",
    id: "anon.iWSpQObKz41nTgROY2R4yk8s7xxecgS4F1H8UYf3wi4.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mangwain Ward No. 5",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Mangwain Ward No. 5",
    parentJID: "120363171169888965@g.us",
    id: "anon.HdnRKL779C5kxC7fh5lxR8od4ccBSlHNA769LPCRtrg.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Nela Ward No. 4",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Nela Ward No. 4",
    parentJID: "120363171169888965@g.us",
    id: "anon._lsI-4zvRJq8MRajcj4pgP9CJei5hOmaMGbGVSIu7w0.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Paddal Ward No. 3",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Paddal Ward No. 3",
    parentJID: "120363171169888965@g.us",
    id: "anon.t3LJNifGfiBN1wtwhR-uVO7i3WPTgZjFmo5WNhDOsMM.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Palace Colony-1 Ward No. 8",
    Notes: "",
    Category: "Ward",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Palace Colony-2 Ward No. 9",
    Notes: "",
    Category: "Ward",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Purani Mandi Ward No. 2",
    Notes: "",
    Category: "Ward",
    Labelled: "location:hp-mandi, level:ward, source:individuals",
    "Starting Name": "Purani Mandi Ward No. 2",
    parentJID: "120363171169888965@g.us",
    id: "anon.DLA_C3gmJKFtJLmfb3A9YoE-FFl3qcWqpetAQ0hhP90.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Samkhetar Ward No. 11",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Samkhetar Ward No. 11",
    parentJID: "120363171169888965@g.us",
    id: "anon.ejqDe0YnMbWDhLVFSf_L0qAGIU7b9w1iho0iO-iIWkU.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Sanyardh Ward No. 6",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Sanyardh Ward No. 6",
    parentJID: "120363171169888965@g.us",
    id: "anon.ceEkxML6XAghNpWWCi5ilXf55_8mYTRL3QuR53yE5Ak.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Suhra Ward No. 10",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Suhra Ward No. 10",
    parentJID: "120363171169888965@g.us",
    id: "anon.FMIL45ufA2h5aeCjcVB4WfNlHZ2cJ4tWxMMyQrYNvIE.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Talyahar Ward No. 7",
    Notes: "",
    Category: "Ward",
    Labelled: "category:unjoined, location:hp-mandi, level:ward",
    "Starting Name": "Talyahar Ward No. 7",
    parentJID: "120363171169888965@g.us",
    id: "anon.ws6_GOFhvZAnRaeqgqZf1LnGRPkKhUvymeSSO53fCHg.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Thanehra Ward No. 13",
    Notes: "",
    Category: "Ward",
    Labelled: "location:hp-mandi, source:individuals",
    "Starting Name": "Thanehra Ward No. 13",
    parentJID: "120363171169888965@g.us",
    id: "anon.m5nCrWBUJ5IbaTUdpOiZkBfEWkl6huBaRZkwU0TUWOU.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP booth president Banjar Vis",
    Notes: "",
    Category: "Booth",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 71 Khaliyar-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_71_Khaliyar-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.vJNHlBLZHR4FJ8xcgZXM8vryzl7F11P3-oJqLbnejV0.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 96 Mangwain-III",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_96_Mangwain-III",
    parentJID: "120363171169888965@g.us",
    id: "anon.1djza1MCydqSU9vv3qBxQlKVkGH7ISpfVhwFCRP9aL4.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 101 Nela",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_101_Nela",
    parentJID: "120363171169888965@g.us",
    id: "anon.gb29AIyW4p68OHZYsg6hvK4iNDyNUAyD-rfLeT2dym8.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 102 Shilha Kipad",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_102_Shilha_Kipad",
    parentJID: "120363171169888965@g.us",
    id: "120363043669848699@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 51 Chadyara",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_51_Chadyara",
    parentJID: "120363171169888965@g.us",
    id: "anon.12voN2_RQhvgVRnB3-jJBaFxO4L0TePnI-82wUraJZk.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 54 Madwahan",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_54_Madwahan",
    parentJID: "120363171169888965@g.us",
    id: "anon.JjGglpkniZJcRyc4gMRLkSKXDdnGxfHMtUTY-_-gKwI.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 55 Sanyardh",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_55_Sanyardh",
    parentJID: "120363171169888965@g.us",
    id: "anon.UiS3xioiDaqhNA6triqMuRBge0mthQ5NMDMn3PmvHHg.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 56 Panjehati",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_56_Panjehati",
    parentJID: "120363171169888965@g.us",
    id: "anon._o1X9ArCTErrMpvOzr6IcAnIcdSpcThqMrrc4MUuCRg.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 57 Talyahar-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_57_Talyahar-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.5aUbr063TFkEX-lwXOI9Kum4D00Qyu-EzHiyT3EIuO0.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 70 Bari",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_70_Bari",
    parentJID: "120363171169888965@g.us",
    id: "120363198915409675@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 72 Khaliyar-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_72_Khaliyar-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.mwyjjkwqYh9otAKpGLhqfMVTJ0L8YHYMEcV8y5AUVZk.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 73 Purani Mandi-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_73_Purani_Mandi-I",
    parentJID: "120363171169888965@g.us",
    id: "anon._YBnK_XE0aHhHdwdlJm4MzPNSn8_ZreOYfTZQ-s0R5k.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 74 Purani Mandi-II",
    Notes: "",
    Category: "Booth",
    Labelled: "location:hp-mandi, level:booth, source:individuals",
    "Starting Name": "Booth No_74_Purani_Mandi-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.WUEq2XJ2wS1159UX8COVs6ck9Tj5uqXmLG2ktHE3yfw.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 75 Palace Colony-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_75_Palace_Colony-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.YlXneZxNiI_ksutXi7mb9mLwHObQyP9urKV0waZjAXc.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 76 Palace Colony-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_76_Palace_Colony-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.bT0smTzjSvnj7SeNNiSuDPQUKEFDLWXMprzJouRdtxE.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 77 Palace Colony-III",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_77_Palace_Colony-III",
    parentJID: "120363171169888965@g.us",
    id: "anon.ltYhNkPtt4CaJYiysxBc0wB4xF_wplUO9zUWYpy4JnE.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 78 Palace Colony-IV",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_78_Palace_Colony-IV",
    parentJID: "120363171169888965@g.us",
    id: "anon.kg-ja2PflKGVOG7vITBKl-nHK-vKxvUT7ba5ZDob7LM.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 79 Suhara-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_79_Suhara-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.O0aN8d7BzSg6ygqzhMr5PVe3CTd6W5F8YCzvhA19z90.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 80 Suhara-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_80_Suhara-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.Qgf7tJVyVzmi-l6dourE0cloO0JzmTLbpEEZqQiZ1-k.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 81 Sain",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_81_Sain",
    parentJID: "120363171169888965@g.us",
    id: "anon.mmlu1453vq_cbGGFSaxk_CR0eaKBzdqI_nPi2IT3dRw.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 82 Samkhetar-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_82_Samkhetar-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.skOuXp3JRpDvjPyY6D77mSwRVQ9nGV9uhvQK_xZfBsU.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 83 Upper Suhara",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_83_Upper_Suhara",
    parentJID: "120363171169888965@g.us",
    id: "anon.MpvJpt6rr1QlkXphIkqcax1u_KFSqjn5vyIuzYF9TO4.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 84 Samkhetar-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_84_Samkhetar-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.Hm9kbZhwiUzezYpv8cJvPhrwsH2MZu3FUvqJy7EZF_s.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 85 Samkhetar-III",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_85_Samkhetar-III",
    parentJID: "120363171169888965@g.us",
    id: "anon.YOePeH1jT52ud2zSmP-uINPMSzkLXbpWus2nEjZp-6Y.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 86 Samkhetar-IV",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_86_Samkhetar-IV",
    parentJID: "120363171169888965@g.us",
    id: "anon.neh6PxGeh4sHptQkjIQMBZlhuCwXzh3caTl_CftdKuQ.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 87 Darmyana-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_87_Darmyana-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.fDGLGZ_YIT-yJ-Jugrl46WFcfDjKJbqr-0j2yqmu0t4.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 88 Darmyana-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_88_Darmyana-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.Q4Rsp9wrap48ujsu_Wo0nZochpXPW--3wIobagaTP_I.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 89 Lower Bhagwahan",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth_No_89_Lower_Bhagwahan",
    parentJID: "120363171169888965@g.us",
    id: "anon.Dd2322BatzNuz7_OZu6g2oXL5ABQDDzgKqYRY7ZWcO0.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 90 Upper Bhagwahan",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_90_Upper_Bhagwahan",
    parentJID: "120363171169888965@g.us",
    id: "anon.GQkW-qMtCckQEfR04l0L2icuc8b6GMGBmaztS7-KsHA.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 91 Thanera-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_91_Thanera-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.1C8OsLMn9MsjjqgeilTfGrXgDGO0BZTDYUZglzrFGoQ.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 92 Thanera-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_92_Thanera-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.KPeWF-ViUIMKvfS2DQaIaDT7Ws_4Rl6TSkN8XSP75jI.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 93 Thanera-III",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_93_Thanera-III",
    parentJID: "120363171169888965@g.us",
    id: "anon.1CdotHGzgErjsv3pZpOqCRHaUArzX8CFUia7KA9xWRA.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 94 Mangwain-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_94_Mangwain-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.ZgeUIe39E0d5ppsUUR-yo3qbtM3wbMfQleYERs69vec.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 95 Mangwain-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_95_Mangwain-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.utluozUseUzKmfuRDFeuIqJx0A8bhrn5FWK9c13M0wU.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 97 Paddal-I",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_97_Paddal-I",
    parentJID: "120363171169888965@g.us",
    id: "anon.1DzX6J3vuVEsOTRZG5X81ZknLCgb0kH1fEbuSo3th2I.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Mandi-33 Booth No. 98 Paddal-II",
    Notes: "",
    Category: "Booth",
    Labelled: "category:unjoined, level:booth, location:hp-mandi",
    "Starting Name": "Booth No_98_Paddal-II",
    parentJID: "120363171169888965@g.us",
    id: "anon.rmlKjRHj1tDVhY9OTOyT4tlR3QLF3yV48a4g61v63H4.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Tulshiram village bari",
    Notes: "",
    Category: "Village",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Panchayat Representative-Assembly Constituency Mandi 34-17-3",
    Notes: "",
    Category: "Village",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:assembly, level:gpanchayat",
    "Starting Name": "पंचायत प्रतिनिधि-विधानसभा क्षेत्र मंडी 34-17-3",
    parentJID: "120363027764932395@g.us",
    id: "anon.khIS532MNjeEm8rWaay8eVMo_riPU3N0DVDH2gvVtks.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Former Panchayat Representative-Assembly Constituency Mandi PP",
    Notes: "",
    Category: "Village",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, topic:internal, level:assembly",
    "Starting Name": "पूर्व पंचायत प्रतिनिधि-विधानसभा क्षेत्र मंडी PP",
    parentJID: "120363027764932395@g.us",
    id: "anon.WPTsoSD9YeDqPgOjElvYbi9tMnV6JVMuBZpkvyV6QmU.v001@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "BJP Village Center President",
    Notes: "",
    Category: "Village",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "",
    "Is Group": ""
  },
  {
    "Display Name": "Village Center Information Technology Tridev 32",
    Notes: "",
    Category: "Village",
    Labelled: "",
    "Starting Name": "",
    parentJID: "",
    id: "",
    "Is Community": "",
    "Is Group": ""
  }
];
function xs(e) {
  let t, n, a, i;
  const o = (
    /*#slots*/
    e[4].default
  ), r = Le(
    o,
    e,
    /*$$scope*/
    e[3],
    null
  );
  let l = [
    { class: "message-card" },
    /*dataAttrs*/
    e[2]
  ], s = {};
  for (let u = 0; u < l.length; u += 1)
    s = Wo(s, l[u]);
  return {
    c() {
      t = x("div"), r && r.c(), n = q(), a = x("span"), a.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 55 63" class="svelte-156pb0b"><path stroke-width="4" stroke-miterlimit="10" d="m2.19393,-2.54873c-0.5,17.2 9.3,33.3 22.3,40.6c12.9,7.3 23.3,8 26.7,8c0.3,0 0.5,0.5 0.2,0.7c-16,10.3 -36.7,15.2 -55.5,11.2" transform="rotate(-6.05356 23.7181 28.3967)"></path></svg>', p(a, "class", "whatsapp-msg__swoop svelte-156pb0b"), nr(t, s), I(
        t,
        "top",
        /*top*/
        e[0]
      ), I(
        t,
        "left",
        /*left*/
        e[1]
      ), Ta(t, "svelte-156pb0b", !0);
    },
    m(u, d) {
      E(u, t, d), r && r.m(t, null), B(t, n), B(t, a), i = !0;
    },
    p(u, [d]) {
      r && r.p && (!i || d & /*$$scope*/
      8) && Ee(
        r,
        o,
        u,
        /*$$scope*/
        u[3],
        i ? Ae(
          o,
          /*$$scope*/
          u[3],
          d,
          null
        ) : Be(
          /*$$scope*/
          u[3]
        ),
        null
      ), nr(t, s = os(l, [{ class: "message-card" }, d & /*dataAttrs*/
      4 && /*dataAttrs*/
      u[2]])), I(
        t,
        "top",
        /*top*/
        u[0]
      ), I(
        t,
        "left",
        /*left*/
        u[1]
      ), Ta(t, "svelte-156pb0b", !0);
    },
    i(u) {
      i || (F(r, u), i = !0);
    },
    o(u) {
      z(r, u), i = !1;
    },
    d(u) {
      u && A(t), r && r.d(u);
    }
  };
}
function Fs(e, t, n) {
  let { $$slots: a = {}, $$scope: i } = t, { top: o = "0px" } = t, { left: r = "0px" } = t, { dataAttrs: l = {} } = t;
  return e.$$set = (s) => {
    "top" in s && n(0, o = s.top), "left" in s && n(1, r = s.left), "dataAttrs" in s && n(2, l = s.dataAttrs), "$$scope" in s && n(3, i = s.$$scope);
  }, [o, r, l, i, a];
}
class js extends ae {
  constructor(t) {
    super(), ne(this, t, Fs, xs, ee, { top: 0, left: 1, dataAttrs: 2 });
  }
}
function cr(e, t, n) {
  const a = e.slice();
  return a[21] = t[n][0], a[22] = t[n][1], a;
}
function fr(e, t, n) {
  const a = e.slice();
  return a[25] = t[n], a[27] = n, a;
}
function dr(e, t, n) {
  const a = e.slice();
  return a[28] = t[n], a;
}
function mr(e, t, n) {
  const a = e.slice();
  return a[6] = t[n], a;
}
function gr(e, t, n) {
  const a = e.slice();
  return a[33] = t[n], a;
}
function hr(e) {
  let t, n, a, i, o, r;
  function l(...c) {
    return (
      /*func*/
      e[9](
        /*group*/
        e[33],
        ...c
      )
    );
  }
  function s(...c) {
    return (
      /*func_1*/
      e[10](
        /*group*/
        e[33],
        ...c
      )
    );
  }
  function u(...c) {
    return (
      /*click_handler*/
      e[11](
        /*group*/
        e[33],
        ...c
      )
    );
  }
  function d() {
    return (
      /*focus_handler*/
      e[12](
        /*group*/
        e[33]
      )
    );
  }
  return {
    c() {
      t = x("button"), p(t, "class", n = "group " + /*selectedGroup*/
      (e[0] === /*group*/
      e[33] && "active" || "") + " svelte-1c358oz"), p(
        t,
        "id",
        /*group*/
        e[33].id
      ), p(
        t,
        "data-category-label",
        /*grouping*/
        e[28].label
      ), p(
        t,
        "data-group",
        /*group*/
        e[33]["Display Name"]
      ), p(
        t,
        "data-notes",
        /*group*/
        e[33].Notes
      ), p(
        t,
        "data-category",
        /*group*/
        e[33].Category
      ), p(
        t,
        "data-tags",
        /*group*/
        e[33].Labelled
      ), p(t, "data-on", a = /*onTags*/
      e[2].filter(l).length > 0), p(t, "data-on-community", i = /*onCommunities*/
      e[1].filter(s).length > 0);
    },
    m(c, m) {
      E(c, t, m), o || (r = [
        We(t, "click", u),
        We(t, "focus", d),
        We(t, "mouseover", zs)
      ], o = !0);
    },
    p(c, m) {
      e = c, m[0] & /*selectedGroup*/
      1 && n !== (n = "group " + /*selectedGroup*/
      (e[0] === /*group*/
      e[33] && "active" || "") + " svelte-1c358oz") && p(t, "class", n), m[0] & /*onTags*/
      4 && a !== (a = /*onTags*/
      e[2].filter(l).length > 0) && p(t, "data-on", a), m[0] & /*onCommunities*/
      2 && i !== (i = /*onCommunities*/
      e[1].filter(s).length > 0) && p(t, "data-on-community", i);
    },
    d(c) {
      c && A(t), o = !1, Ue(r);
    }
  };
}
function yr(e) {
  let t, n = (
    /*groups*/
    e[6]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = hr(gr(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Se();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      E(i, t, o);
    },
    p(i, o) {
      if (o[0] & /*selectedGroup, topLevel, onTags, onCommunities*/
      39) {
        n = /*groups*/
        i[6];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = gr(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = hr(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      ye(a, i), i && A(t);
    }
  };
}
function pr(e) {
  let t, n, a = (
    /*grouping*/
    e[28].label + ""
  ), i, o, r, l, s = (
    /*grouping*/
    e[28].count + ""
  ), u, d, c, m, g, h = (
    /*grouping*/
    e[28].groups
  ), b = [];
  for (let y = 0; y < h.length; y += 1)
    b[y] = yr(mr(e, h, y));
  return {
    c() {
      t = x("section"), n = x("h3"), i = fe(a), o = q(), r = x("span"), l = fe("("), u = fe(s), d = fe(")"), c = q(), m = x("div");
      for (let y = 0; y < b.length; y += 1)
        b[y].c();
      g = q(), p(r, "class", "svelte-1c358oz"), p(n, "class", "svelte-1c358oz"), p(m, "class", "group-hierarchy svelte-1c358oz"), p(
        t,
        "data-category",
        /*grouping*/
        e[28].categories.join(",")
      ), p(
        t,
        "data-category-label",
        /*grouping*/
        e[28].label
      ), p(t, "class", "svelte-1c358oz");
    },
    m(y, D) {
      E(y, t, D), B(t, n), B(n, i), B(n, o), B(n, r), B(r, l), B(r, u), B(r, d), B(t, c), B(t, m);
      for (let C = 0; C < b.length; C += 1)
        b[C] && b[C].m(m, null);
      B(t, g);
    },
    p(y, D) {
      if (D[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      39) {
        h = /*grouping*/
        y[28].groups;
        let C;
        for (C = 0; C < h.length; C += 1) {
          const T = mr(y, h, C);
          b[C] ? b[C].p(T, D) : (b[C] = yr(T), b[C].c(), b[C].m(m, null));
        }
        for (; C < b.length; C += 1)
          b[C].d(1);
        b.length = h.length;
      }
    },
    d(y) {
      y && A(t), ye(b, y);
    }
  };
}
function br(e) {
  let t, n, a = (
    /*level*/
    e[25].heading + ""
  ), i, o, r, l, s = (
    /*level*/
    e[25].items
  ), u = [];
  for (let d = 0; d < s.length; d += 1)
    u[d] = pr(dr(e, s, d));
  return {
    c() {
      t = x("div"), n = x("h2"), i = fe(a), o = q(), r = x("div");
      for (let d = 0; d < u.length; d += 1)
        u[d].c();
      l = q(), p(n, "class", "level-heading svelte-1c358oz"), p(r, "class", "level svelte-1c358oz"), p(t, "class", "chart"), I(
        t,
        "margin-top",
        /*index*/
        e[27] === 0 ? "0" : "1.5rem"
      );
    },
    m(d, c) {
      E(d, t, c), B(t, n), B(n, i), B(t, o), B(t, r);
      for (let m = 0; m < u.length; m += 1)
        u[m] && u[m].m(r, null);
      B(t, l);
    },
    p(d, c) {
      if (c[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      39) {
        s = /*level*/
        d[25].items;
        let m;
        for (m = 0; m < s.length; m += 1) {
          const g = dr(d, s, m);
          u[m] ? u[m].p(g, c) : (u[m] = pr(g), u[m].c(), u[m].m(r, null));
        }
        for (; m < u.length; m += 1)
          u[m].d(1);
        u.length = s.length;
      }
    },
    d(d) {
      d && A(t), ye(u, d);
    }
  };
}
function _r(e) {
  let t, n, a, i, o, r, l;
  return r = new js({
    props: {
      top: `${/*groupY*/
      e[4]}px`,
      dataAttrs: {
        "data-category-label": (
          /*selectedGroup*/
          e[0].categoryLabel
        )
      },
      $$slots: { default: [Gs] },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      t = x("div"), n = x("section"), a = x("div"), o = q(), $(r.$$.fragment), p(a, "class", "group active svelte-1c358oz"), p(n, "data-category-label", i = /*selectedGroup*/
      e[0].categoryLabel), p(n, "class", "hidden-on-desktop svelte-1c358oz"), I(n, "width", "unset"), p(t, "class", "annotation-with-dot svelte-1c358oz");
    },
    m(s, u) {
      E(s, t, u), B(t, n), B(n, a), B(t, o), K(r, t, null), l = !0;
    },
    p(s, u) {
      (!l || u[0] & /*selectedGroup*/
      1 && i !== (i = /*selectedGroup*/
      s[0].categoryLabel)) && p(n, "data-category-label", i);
      const d = {};
      u[0] & /*groupY*/
      16 && (d.top = `${/*groupY*/
      s[4]}px`), u[0] & /*selectedGroup*/
      1 && (d.dataAttrs = {
        "data-category-label": (
          /*selectedGroup*/
          s[0].categoryLabel
        )
      }), u[0] & /*selectedGroup*/
      1 | u[1] & /*$$scope*/
      32 && (d.$$scope = { dirty: u, ctx: s }), r.$set(d);
    },
    i(s) {
      l || (F(r.$$.fragment, s), l = !0);
    },
    o(s) {
      z(r.$$.fragment, s), l = !1;
    },
    d(s) {
      s && A(t), Q(r);
    }
  };
}
function Nr(e) {
  let t, n = (
    /*value*/
    e[22] + ""
  ), a, i;
  return {
    c() {
      t = x("p"), a = fe(n), p(t, "data-key", i = /*key*/
      e[21]), p(t, "class", "svelte-1c358oz");
    },
    m(o, r) {
      E(o, t, r), B(t, a);
    },
    p(o, r) {
      r[0] & /*selectedGroup*/
      1 && n !== (n = /*value*/
      o[22] + "") && Ve(a, n), r[0] & /*selectedGroup*/
      1 && i !== (i = /*key*/
      o[21]) && p(t, "data-key", i);
    },
    d(o) {
      o && A(t);
    }
  };
}
function Dr(e) {
  let t = ["Display Name", "Notes"].includes(
    /*key*/
    e[21]
  ) && /*value*/
  e[22], n, a = t && Nr(e);
  return {
    c() {
      a && a.c(), n = Se();
    },
    m(i, o) {
      a && a.m(i, o), E(i, n, o);
    },
    p(i, o) {
      o[0] & /*selectedGroup*/
      1 && (t = ["Display Name", "Notes"].includes(
        /*key*/
        i[21]
      ) && /*value*/
      i[22]), t ? a ? a.p(i, o) : (a = Nr(i), a.c(), a.m(n.parentNode, n)) : a && (a.d(1), a = null);
    },
    d(i) {
      a && a.d(i), i && A(n);
    }
  };
}
function Gs(e) {
  let t, n = Object.entries(
    /*selectedGroup*/
    e[0]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Dr(cr(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Se();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      E(i, t, o);
    },
    p(i, o) {
      if (o[0] & /*selectedGroup*/
      1) {
        n = Object.entries(
          /*selectedGroup*/
          i[0]
        );
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = cr(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Dr(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      ye(a, i), i && A(t);
    }
  };
}
function Vs(e) {
  let t, n, a, i, o, r = (
    /*topLevel*/
    e[5]
  ), l = [];
  for (let u = 0; u < r.length; u += 1)
    l[u] = br(fr(e, r, u));
  let s = (
    /*hasSelectedGroup*/
    e[3] && _r(e)
  );
  return {
    c() {
      t = x("div"), n = x("div");
      for (let u = 0; u < l.length; u += 1)
        l[u].c();
      a = q(), i = x("div"), s && s.c(), p(n, "class", "charts svelte-1c358oz"), p(i, "class", "chart-annotation svelte-1c358oz"), p(t, "class", "chart-body svelte-1c358oz");
    },
    m(u, d) {
      E(u, t, d), B(t, n);
      for (let c = 0; c < l.length; c += 1)
        l[c] && l[c].m(n, null);
      B(t, a), B(t, i), s && s.m(i, null), o = !0;
    },
    p(u, d) {
      if (d[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      39) {
        r = /*topLevel*/
        u[5];
        let c;
        for (c = 0; c < r.length; c += 1) {
          const m = fr(u, r, c);
          l[c] ? l[c].p(m, d) : (l[c] = br(m), l[c].c(), l[c].m(n, null));
        }
        for (; c < l.length; c += 1)
          l[c].d(1);
        l.length = r.length;
      }
      /*hasSelectedGroup*/
      u[3] ? s ? (s.p(u, d), d[0] & /*hasSelectedGroup*/
      8 && F(s, 1)) : (s = _r(u), s.c(), F(s, 1), s.m(i, null)) : s && (Va(), z(s, 1, 1, () => {
        s = null;
      }), za());
    },
    i(u) {
      o || (F(s), o = !0);
    },
    o(u) {
      z(s), o = !1;
    },
    d(u) {
      u && A(t), ye(l, u), s && s.d();
    }
  };
}
const zs = () => {
};
function Os(e, t, n) {
  let a, i, o, r, l, s, u;
  const d = [
    {
      label: "Third-Party",
      categories: ["Third-Party"]
    },
    {
      label: "Constituency Level",
      categories: ["Constituency Level"]
    }
  ], c = [
    {
      label: "District",
      categories: ["District"]
    },
    {
      label: "Sub-District",
      categories: ["Sub-District"]
    },
    {
      label: "City or Ward",
      categories: ["Ward", "Urban Center", "Village"]
    },
    { label: "Booth", categories: ["Booth"] }
  ], m = [...d, ...c], g = ur.map((N) => ({
    ...N,
    id: N["Display Name"].replace(/ /g, "-"),
    categoryLabel: m.find(({ categories: k }) => k.includes(N.Category)).label,
    tags: N.Labelled.length && Object.fromEntries(N.Labelled.split(", ").map((k) => k.split(":"))) || {}
  })).reduce(
    ({ byCategory: N, byCommunity: k }, w) => (N[w.Category] = [...N[w.Category] || [], w], w.parentJID && (k[w.parentJID] = [...k[w.parentJID] || [], w]), { byCategory: N, byCommunity: k }),
    { byCategory: {}, byCommunity: {} }
  ), h = g.byCategory, b = g.byCommunity, y = ur.map(({ Labelled: N }) => N.split(",").map((k) => k.trim())).reduce((N, k) => [...N, ...k], []).filter((N) => N.length > 0).map((N) => {
    const [k, w] = N.split(":");
    return { label: N, key: k, value: w };
  }).reduce(
    (N, k) => ({
      ...N,
      [k.label]: {
        ...N[k.label] || k,
        count: ((N[k.label] || {}).count || 0) + 1
      }
    }),
    {}
  ), D = c.map((N) => ({
    ...N,
    groups: N.categories.map((k) => h[k])
  })).map((N) => ({
    ...N,
    count: N.groups.map((k) => k.length).reduce((k, w) => k + w, 0)
  })), C = d.map((N) => ({
    ...N,
    groups: N.categories.map((k) => h[k])
  })).map((N) => ({
    ...N,
    count: N.groups.map((k) => k.length).reduce((k, w) => k + w, 0)
  })), T = [
    {
      heading: "Targeted by geography",
      items: D
    },
    {
      heading: "Targeted by other",
      items: C
    }
  ];
  Cn(() => {
    var N;
    n(4, i = ((N = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : N.offsetTop) ?? 0);
  });
  const U = (N, k) => N.Labelled.includes(k), L = (N, k) => N.parentJID === k, _ = (N, k) => {
    n(0, a = N);
  }, M = (N) => {
    n(0, a = N);
  };
  return e.$$.update = () => {
    var N;
    e.$$.dirty[0] & /*selectedGroup*/
    1 && n(4, i = ((N = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : N.offsetTop) ?? 0), e.$$.dirty[0] & /*selectedGroup*/
    1 && n(3, o = Object.keys(a).length > 0), e.$$.dirty[0] & /*toggledTags*/
    256 && n(2, l = Object.entries(r).filter(([k, w]) => w).map(([k, w]) => k)), e.$$.dirty[0] & /*toggledCommunities*/
    128 && n(1, u = Object.entries(s).filter(([k, w]) => w).map(([k, w]) => k));
  }, n(0, a = g.byCategory.District[9]), n(8, r = Object.keys(y).map((N) => [N, !1])), n(7, s = Object.fromEntries(Object.keys(b).map((N) => [N, !1]))), [
    a,
    u,
    l,
    o,
    i,
    T,
    g,
    s,
    r,
    U,
    L,
    _,
    M
  ];
}
let Ws = class extends ae {
  constructor(t) {
    super(), ne(this, t, Os, Vs, ee, {}, null, [-1, -1]);
  }
};
const Hs = [
  {
    Date: "2024-01-09",
    "Non-viral": "266",
    "Viral -- Non RAM": "6",
    "Viral -- RAM": "11",
    "Viral -- Total": "17",
    Total: "283"
  },
  {
    Date: "2024-01-10",
    "Non-viral": "184",
    "Viral -- Non RAM": "10",
    "Viral -- RAM": "5",
    "Viral -- Total": "15",
    Total: "199"
  },
  {
    Date: "2024-01-11",
    "Non-viral": "348",
    "Viral -- Non RAM": "26",
    "Viral -- RAM": "3",
    "Viral -- Total": "29",
    Total: "377"
  },
  {
    Date: "2024-01-12",
    "Non-viral": "262",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "1",
    "Viral -- Total": "12",
    Total: "274"
  },
  {
    Date: "2024-01-13",
    "Non-viral": "390",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "1",
    "Viral -- Total": "12",
    Total: "402"
  },
  {
    Date: "2024-01-14",
    "Non-viral": "326",
    "Viral -- Non RAM": "13",
    "Viral -- RAM": "2",
    "Viral -- Total": "15",
    Total: "341"
  },
  {
    Date: "2024-01-15",
    "Non-viral": "379",
    "Viral -- Non RAM": "5",
    "Viral -- RAM": "1",
    "Viral -- Total": "6",
    Total: "385"
  },
  {
    Date: "2024-01-16",
    "Non-viral": "363",
    "Viral -- Non RAM": "29",
    "Viral -- RAM": "4",
    "Viral -- Total": "33",
    Total: "396"
  },
  {
    Date: "2024-01-17",
    "Non-viral": "190",
    "Viral -- Non RAM": "14",
    "Viral -- RAM": "13",
    "Viral -- Total": "27",
    Total: "217"
  },
  {
    Date: "2024-01-18",
    "Non-viral": "332",
    "Viral -- Non RAM": "12",
    "Viral -- RAM": "8",
    "Viral -- Total": "20",
    Total: "352"
  },
  {
    Date: "2024-01-19",
    "Non-viral": "218",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "5",
    "Viral -- Total": "16",
    Total: "234"
  },
  {
    Date: "2024-01-20",
    "Non-viral": "229",
    "Viral -- Non RAM": "19",
    "Viral -- RAM": "12",
    "Viral -- Total": "31",
    Total: "260"
  },
  {
    Date: "2024-01-21",
    "Non-viral": "330",
    "Viral -- Non RAM": "6",
    "Viral -- RAM": "69",
    "Viral -- Total": "75",
    Total: "405"
  },
  {
    Date: "2024-01-22",
    "Non-viral": "877",
    "Viral -- Non RAM": "13",
    "Viral -- RAM": "52",
    "Viral -- Total": "65",
    Total: "942"
  },
  {
    Date: "2024-01-23",
    "Non-viral": "271",
    "Viral -- Non RAM": "31",
    "Viral -- RAM": "35",
    "Viral -- Total": "66",
    Total: "337"
  },
  {
    Date: "2024-01-24",
    "Non-viral": "222",
    "Viral -- Non RAM": "15",
    "Viral -- RAM": "2",
    "Viral -- Total": "17",
    Total: "239"
  },
  {
    Date: "2024-01-25",
    "Non-viral": "250",
    "Viral -- Non RAM": "29",
    "Viral -- RAM": "11",
    "Viral -- Total": "40",
    Total: "290"
  },
  {
    Date: "2024-01-26",
    "Non-viral": "256",
    "Viral -- Non RAM": "34",
    "Viral -- RAM": "2",
    "Viral -- Total": "36",
    Total: "292"
  },
  {
    Date: "2024-01-27",
    "Non-viral": "181",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "2",
    "Viral -- Total": "13",
    Total: "194"
  },
  {
    Date: "2024-01-28",
    "Non-viral": "208",
    "Viral -- Non RAM": "27",
    "Viral -- RAM": "3",
    "Viral -- Total": "30",
    Total: "238"
  },
  {
    Date: "2024-01-29",
    "Non-viral": "163",
    "Viral -- Non RAM": "9",
    "Viral -- RAM": "3",
    "Viral -- Total": "12",
    Total: "175"
  },
  {
    Date: "2024-01-30",
    "Non-viral": "130",
    "Viral -- Non RAM": "18",
    "Viral -- RAM": "6",
    "Viral -- Total": "24",
    Total: "154"
  },
  {
    Date: "2024-01-31",
    "Non-viral": "262",
    "Viral -- Non RAM": "17",
    "Viral -- RAM": "2",
    "Viral -- Total": "19",
    Total: "281"
  },
  {
    Date: "2024-02-01",
    "Non-viral": "210",
    "Viral -- Non RAM": "32",
    "Viral -- RAM": "3",
    "Viral -- Total": "35",
    Total: "245"
  },
  {
    Date: "2024-02-02",
    "Non-viral": "149",
    "Viral -- Non RAM": "13",
    "Viral -- RAM": "2",
    "Viral -- Total": "15",
    Total: "164"
  },
  {
    Date: "2024-02-03",
    "Non-viral": "169",
    "Viral -- Non RAM": "16",
    "Viral -- RAM": "2",
    "Viral -- Total": "18",
    Total: "187"
  },
  {
    Date: "Grand Total",
    "Non-viral": "7165",
    "Viral -- Non RAM": "438",
    "Viral -- RAM": "260",
    "Viral -- Total": "698",
    Total: "7863"
  }
], qs = [
  {
    Date: "2024-01-09",
    "Viral -- Total": "17",
    "Viral -- Non RAM": "6",
    "Viral -- RAM": "11",
    Unknown: "0"
  },
  {
    Date: "2024-01-10",
    "Viral -- Total": "15",
    "Viral -- Non RAM": "10",
    "Viral -- RAM": "5",
    Unknown: "0"
  },
  {
    Date: "2024-01-11",
    "Viral -- Total": "29",
    "Viral -- Non RAM": "26",
    "Viral -- RAM": "3",
    Unknown: "0"
  },
  {
    Date: "2024-01-12",
    "Viral -- Total": "14",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "1",
    Unknown: "2"
  },
  {
    Date: "2024-01-13",
    "Viral -- Total": "24",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "1",
    Unknown: "12"
  },
  {
    Date: "2024-01-14",
    "Viral -- Total": "20",
    "Viral -- Non RAM": "13",
    "Viral -- RAM": "2",
    Unknown: "5"
  },
  {
    Date: "2024-01-15",
    "Viral -- Total": "8",
    "Viral -- Non RAM": "5",
    "Viral -- RAM": "1",
    Unknown: "2"
  },
  {
    Date: "2024-01-16",
    "Viral -- Total": "45",
    "Viral -- Non RAM": "29",
    "Viral -- RAM": "4",
    Unknown: "12"
  },
  {
    Date: "2024-01-17",
    "Viral -- Total": "27",
    "Viral -- Non RAM": "14",
    "Viral -- RAM": "13",
    Unknown: "0"
  },
  {
    Date: "2024-01-18",
    "Viral -- Total": "20",
    "Viral -- Non RAM": "12",
    "Viral -- RAM": "8",
    Unknown: "0"
  },
  {
    Date: "2024-01-19",
    "Viral -- Total": "16",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "5",
    Unknown: "0"
  },
  {
    Date: "2024-01-20",
    "Viral -- Total": "31",
    "Viral -- Non RAM": "19",
    "Viral -- RAM": "12",
    Unknown: "0"
  },
  {
    Date: "2024-01-21",
    "Viral -- Total": "75",
    "Viral -- Non RAM": "6",
    "Viral -- RAM": "69",
    Unknown: "0"
  },
  {
    Date: "2024-01-22",
    "Viral -- Total": "65",
    "Viral -- Non RAM": "13",
    "Viral -- RAM": "52",
    Unknown: "0"
  },
  {
    Date: "2024-01-23",
    "Viral -- Total": "66",
    "Viral -- Non RAM": "31",
    "Viral -- RAM": "35",
    Unknown: "0"
  },
  {
    Date: "2024-01-24",
    "Viral -- Total": "17",
    "Viral -- Non RAM": "15",
    "Viral -- RAM": "2",
    Unknown: "0"
  },
  {
    Date: "2024-01-25",
    "Viral -- Total": "40",
    "Viral -- Non RAM": "29",
    "Viral -- RAM": "11",
    Unknown: "0"
  },
  {
    Date: "2024-01-26",
    "Viral -- Total": "36",
    "Viral -- Non RAM": "34",
    "Viral -- RAM": "2",
    Unknown: "0"
  },
  {
    Date: "2024-01-27",
    "Viral -- Total": "14",
    "Viral -- Non RAM": "11",
    "Viral -- RAM": "2",
    Unknown: "1"
  },
  {
    Date: "2024-01-28",
    "Viral -- Total": "32",
    "Viral -- Non RAM": "27",
    "Viral -- RAM": "3",
    Unknown: "2"
  },
  {
    Date: "2024-01-29",
    "Viral -- Total": "9",
    "Viral -- Non RAM": "9",
    "Viral -- RAM": "0",
    Unknown: "0"
  },
  {
    Date: "2024-01-30",
    "Viral -- Total": "24",
    "Viral -- Non RAM": "18",
    "Viral -- RAM": "6",
    Unknown: "0"
  },
  {
    Date: "2024-01-31",
    "Viral -- Total": "19",
    "Viral -- Non RAM": "17",
    "Viral -- RAM": "2",
    Unknown: "0"
  },
  {
    Date: "2024-02-01",
    "Viral -- Total": "35",
    "Viral -- Non RAM": "32",
    "Viral -- RAM": "3",
    Unknown: "0"
  },
  {
    Date: "2024-02-02",
    "Viral -- Total": "15",
    "Viral -- Non RAM": "13",
    "Viral -- RAM": "2",
    Unknown: "0"
  },
  {
    Date: "2024-02-03",
    "Viral -- Total": "19",
    "Viral -- Non RAM": "16",
    "Viral -- RAM": "2",
    Unknown: "1"
  }
];
function Ys(e) {
  return e === 0 ? !0 : e;
}
function Fe(e) {
  return Ys(e) ? Array.isArray(e) ? (t) => e.map((n) => typeof n != "function" ? t[n] : n(t)) : typeof e != "function" ? (t) => t[e] : e : null;
}
function Zs(e) {
  const t = {};
  for (const n of e) {
    if (Object(n) !== n)
      throw new TypeError("iterable for fromEntries should yield objects");
    const { "0": a, "1": i } = n;
    Object.defineProperty(t, a, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: i
    });
  }
  return t;
}
function gi(e, t = {}) {
  return Zs(Object.entries(e).filter(([n, a]) => a !== void 0 && t[n] === void 0));
}
function Ks(e, t = 300) {
  let n;
  return (...a) => {
    clearTimeout(n), n = setTimeout(() => {
      e.apply(this, a);
    }, t);
  };
}
function pn(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Qs(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function al(e) {
  let t, n, a;
  e.length !== 2 ? (t = pn, n = (l, s) => pn(e(l), s), a = (l, s) => e(l) - s) : (t = e === pn || e === Qs ? e : Xs, n = e, a = e);
  function i(l, s, u = 0, d = l.length) {
    if (u < d) {
      if (t(s, s) !== 0)
        return d;
      do {
        const c = u + d >>> 1;
        n(l[c], s) < 0 ? u = c + 1 : d = c;
      } while (u < d);
    }
    return u;
  }
  function o(l, s, u = 0, d = l.length) {
    if (u < d) {
      if (t(s, s) !== 0)
        return d;
      do {
        const c = u + d >>> 1;
        n(l[c], s) <= 0 ? u = c + 1 : d = c;
      } while (u < d);
    }
    return u;
  }
  function r(l, s, u = 0, d = l.length) {
    const c = i(l, s, u, d - 1);
    return c > u && a(l[c - 1], s) > -a(l[c], s) ? c - 1 : c;
  }
  return { left: i, center: r, right: o };
}
function Xs() {
  return 0;
}
function $s(e) {
  return e === null ? NaN : +e;
}
const eu = al(pn), tu = eu.right;
al($s).center;
const nu = tu;
class Sr extends Map {
  constructor(t, n = ol) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null)
      for (const [a, i] of t)
        this.set(a, i);
  }
  get(t) {
    return super.get(Ii(this, t));
  }
  has(t) {
    return super.has(Ii(this, t));
  }
  set(t, n) {
    return super.set(il(this, t), n);
  }
  delete(t) {
    return super.delete(rl(this, t));
  }
}
class au extends Set {
  constructor(t, n = ol) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null)
      for (const a of t)
        this.add(a);
  }
  has(t) {
    return super.has(Ii(this, t));
  }
  add(t) {
    return super.add(il(this, t));
  }
  delete(t) {
    return super.delete(rl(this, t));
  }
}
function Ii({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) ? e.get(a) : n;
}
function il({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) ? e.get(a) : (e.set(a, n), n);
}
function rl({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) && (n = e.get(a), e.delete(a)), n;
}
function ol(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
const iu = Math.sqrt(50), ru = Math.sqrt(10), ou = Math.sqrt(2);
function Aa(e, t, n) {
  const a = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(a)), o = a / Math.pow(10, i), r = o >= iu ? 10 : o >= ru ? 5 : o >= ou ? 2 : 1;
  let l, s, u;
  return i < 0 ? (u = Math.pow(10, -i) / r, l = Math.round(e * u), s = Math.round(t * u), l / u < e && ++l, s / u > t && --s, u = -u) : (u = Math.pow(10, i) * r, l = Math.round(e / u), s = Math.round(t / u), l * u < e && ++l, s * u > t && --s), s < l && 0.5 <= n && n < 2 ? Aa(e, t, n * 2) : [l, s, u];
}
function lu(e, t, n) {
  if (t = +t, e = +e, n = +n, !(n > 0))
    return [];
  if (e === t)
    return [e];
  const a = t < e, [i, o, r] = a ? Aa(t, e, n) : Aa(e, t, n);
  if (!(o >= i))
    return [];
  const l = o - i + 1, s = new Array(l);
  if (a)
    if (r < 0)
      for (let u = 0; u < l; ++u)
        s[u] = (o - u) / -r;
    else
      for (let u = 0; u < l; ++u)
        s[u] = (o - u) * r;
  else if (r < 0)
    for (let u = 0; u < l; ++u)
      s[u] = (i + u) / -r;
  else
    for (let u = 0; u < l; ++u)
      s[u] = (i + u) * r;
  return s;
}
function Ci(e, t, n) {
  return t = +t, e = +e, n = +n, Aa(e, t, n)[2];
}
function su(e, t, n) {
  t = +t, e = +e, n = +n;
  const a = t < e, i = a ? Ci(t, e, n) : Ci(e, t, n);
  return (a ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function uu(e, t, n) {
  e = +e, t = +t, n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
  for (var a = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, o = new Array(i); ++a < i; )
    o[a] = e + a * n;
  return o;
}
function cu(e, t, n = {}) {
  if (!Array.isArray(e))
    throw new TypeError(
      `The first argument of calcUniques() must be an array. You passed in a ${typeof e}. If you got this error using the <LayerCake> component, consider passing a flat array to the \`flatData\` prop. More info: https://layercake.graphics/guide/#flatdata`
    );
  if (Array.isArray(t) || t === void 0 || t === null)
    throw new TypeError(
      "The second argument of calcUniques() must be an object with field names as keys as accessor functions as values."
    );
  const a = {}, i = Object.keys(t), o = i.length;
  let r, l, s, u, d, c, m;
  const g = e.length;
  for (r = 0; r < o; r += 1) {
    for (m = new au(), u = i[r], d = t[u], l = 0; l < g; l += 1)
      if (c = d(e[l]), Array.isArray(c)) {
        const b = c.length;
        for (s = 0; s < b; s += 1)
          m.add(c[s]);
      } else
        m.add(c);
    const h = Array.from(m);
    (n.sort === !0 || n[u] === !0) && h.sort(pn), a[u] = h;
  }
  return a;
}
function fu(e, t) {
  if (!Array.isArray(e))
    throw new TypeError(`The first argument of calcExtents() must be an array. You passed in a ${typeof e}. If you got this error using the <LayerCake> component, consider passing a flat array to the \`flatData\` prop. More info: https://layercake.graphics/guide/#flatdata`);
  if (Array.isArray(t) || t === void 0 || t === null)
    throw new TypeError("The second argument of calcExtents() must be an object with field names as keys as accessor functions as values.");
  const n = {}, a = Object.keys(t), i = a.length;
  let o, r, l, s, u, d, c, m;
  const g = e.length;
  for (o = 0; o < i; o += 1) {
    for (s = a[o], c = t[s], u = null, d = null, r = 0; r < g; r += 1)
      if (m = c(e[r]), Array.isArray(m)) {
        const h = m.length;
        for (l = 0; l < h; l += 1)
          m[l] !== !1 && m[l] !== void 0 && m[l] !== null && Number.isNaN(m[l]) === !1 && ((u === null || m[l] < u) && (u = m[l]), (d === null || m[l] > d) && (d = m[l]));
      } else
        m !== !1 && m !== void 0 && m !== null && Number.isNaN(m) === !1 && ((u === null || m < u) && (u = m), (d === null || m > d) && (d = m));
    n[s] = [u, d];
  }
  return n;
}
function gn(e, t) {
  return e.length !== t.length ? !1 : e.every((n) => t.includes(n));
}
function ll(e) {
  return !!(typeof e.bandwidth == "function" || gn(Object.keys(e), ["domain", "range", "unknown", "copy"]));
}
function du(e, t, n) {
  const a = Object.entries(n).reduce((o, [r, l]) => {
    const s = ll(l.scale) === !0 ? "ordinal" : "other";
    return o[s] || (o[s] = {}), o[s][r] = t[r], o;
  }, { ordinal: !1, other: !1 });
  let i = {};
  if (a.ordinal) {
    const o = Object.fromEntries(Object.entries(n).map(([r, l]) => [r, l.sort]));
    i = cu(e, a.ordinal, o);
  }
  return a.other && (i = { ...i, ...fu(e, a.other) }), i;
}
function mu(e = [], t) {
  return Array.isArray(t) === !0 ? t.map((n, a) => n === null ? e[a] : n) : e;
}
function ba(e) {
  return function([n, a]) {
    return typeof a == "function" && (a = a(n[e])), n ? mu(n[e], a) : a;
  };
}
function Oa(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
const Ir = Symbol("implicit");
function Ti() {
  var e = new Sr(), t = [], n = [], a = Ir;
  function i(o) {
    let r = e.get(o);
    if (r === void 0) {
      if (a !== Ir)
        return a;
      e.set(o, r = t.push(o) - 1);
    }
    return n[r % n.length];
  }
  return i.domain = function(o) {
    if (!arguments.length)
      return t.slice();
    t = [], e = new Sr();
    for (const r of o)
      e.has(r) || e.set(r, t.push(r) - 1);
    return i;
  }, i.range = function(o) {
    return arguments.length ? (n = Array.from(o), i) : n.slice();
  }, i.unknown = function(o) {
    return arguments.length ? (a = o, i) : a;
  }, i.copy = function() {
    return Ti(t, n).unknown(a);
  }, Oa.apply(i, arguments), i;
}
function sl() {
  var e = Ti().unknown(void 0), t = e.domain, n = e.range, a = 0, i = 1, o, r, l = !1, s = 0, u = 0, d = 0.5;
  delete e.unknown;
  function c() {
    var m = t().length, g = i < a, h = g ? i : a, b = g ? a : i;
    o = (b - h) / Math.max(1, m - s + u * 2), l && (o = Math.floor(o)), h += (b - h - o * (m - s)) * d, r = o * (1 - s), l && (h = Math.round(h), r = Math.round(r));
    var y = uu(m).map(function(D) {
      return h + o * D;
    });
    return n(g ? y.reverse() : y);
  }
  return e.domain = function(m) {
    return arguments.length ? (t(m), c()) : t();
  }, e.range = function(m) {
    return arguments.length ? ([a, i] = m, a = +a, i = +i, c()) : [a, i];
  }, e.rangeRound = function(m) {
    return [a, i] = m, a = +a, i = +i, l = !0, c();
  }, e.bandwidth = function() {
    return r;
  }, e.step = function() {
    return o;
  }, e.round = function(m) {
    return arguments.length ? (l = !!m, c()) : l;
  }, e.padding = function(m) {
    return arguments.length ? (s = Math.min(1, u = +m), c()) : s;
  }, e.paddingInner = function(m) {
    return arguments.length ? (s = Math.min(1, m), c()) : s;
  }, e.paddingOuter = function(m) {
    return arguments.length ? (u = +m, c()) : u;
  }, e.align = function(m) {
    return arguments.length ? (d = Math.max(0, Math.min(1, m)), c()) : d;
  }, e.copy = function() {
    return sl(t(), [a, i]).round(l).paddingInner(s).paddingOuter(u).align(d);
  }, Oa.apply(c(), arguments);
}
function Ri(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function ul(e, t) {
  var n = Object.create(e.prototype);
  for (var a in t)
    n[a] = t[a];
  return n;
}
function Mn() {
}
var _n = 0.7, Ea = 1 / _n, Rt = "\\s*([+-]?\\d+)\\s*", Nn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", we = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", gu = /^#([0-9a-f]{3,8})$/, hu = new RegExp(`^rgb\\(${Rt},${Rt},${Rt}\\)$`), yu = new RegExp(`^rgb\\(${we},${we},${we}\\)$`), pu = new RegExp(`^rgba\\(${Rt},${Rt},${Rt},${Nn}\\)$`), bu = new RegExp(`^rgba\\(${we},${we},${we},${Nn}\\)$`), _u = new RegExp(`^hsl\\(${Nn},${we},${we}\\)$`), Nu = new RegExp(`^hsla\\(${Nn},${we},${we},${Nn}\\)$`), Cr = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
};
Ri(Mn, Dn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Mr,
  // Deprecated! Use color.formatHex.
  formatHex: Mr,
  formatHex8: Du,
  formatHsl: Su,
  formatRgb: wr,
  toString: wr
});
function Mr() {
  return this.rgb().formatHex();
}
function Du() {
  return this.rgb().formatHex8();
}
function Su() {
  return cl(this).formatHsl();
}
function wr() {
  return this.rgb().formatRgb();
}
function Dn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = gu.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? vr(t) : n === 3 ? new de(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? _a(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? _a(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = hu.exec(e)) ? new de(t[1], t[2], t[3], 1) : (t = yu.exec(e)) ? new de(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = pu.exec(e)) ? _a(t[1], t[2], t[3], t[4]) : (t = bu.exec(e)) ? _a(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = _u.exec(e)) ? Rr(t[1], t[2] / 100, t[3] / 100, 1) : (t = Nu.exec(e)) ? Rr(t[1], t[2] / 100, t[3] / 100, t[4]) : Cr.hasOwnProperty(e) ? vr(Cr[e]) : e === "transparent" ? new de(NaN, NaN, NaN, 0) : null;
}
function vr(e) {
  return new de(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function _a(e, t, n, a) {
  return a <= 0 && (e = t = n = NaN), new de(e, t, n, a);
}
function Iu(e) {
  return e instanceof Mn || (e = Dn(e)), e ? (e = e.rgb(), new de(e.r, e.g, e.b, e.opacity)) : new de();
}
function Ba(e, t, n, a) {
  return arguments.length === 1 ? Iu(e) : new de(e, t, n, a ?? 1);
}
function de(e, t, n, a) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +a;
}
Ri(de, Ba, ul(Mn, {
  brighter(e) {
    return e = e == null ? Ea : Math.pow(Ea, e), new de(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? _n : Math.pow(_n, e), new de(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new de(He(this.r), He(this.g), He(this.b), Ua(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: kr,
  // Deprecated! Use color.formatHex.
  formatHex: kr,
  formatHex8: Cu,
  formatRgb: Tr,
  toString: Tr
}));
function kr() {
  return `#${Oe(this.r)}${Oe(this.g)}${Oe(this.b)}`;
}
function Cu() {
  return `#${Oe(this.r)}${Oe(this.g)}${Oe(this.b)}${Oe((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Tr() {
  const e = Ua(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${He(this.r)}, ${He(this.g)}, ${He(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Ua(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function He(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function Oe(e) {
  return e = He(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Rr(e, t, n, a) {
  return a <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new De(e, t, n, a);
}
function cl(e) {
  if (e instanceof De)
    return new De(e.h, e.s, e.l, e.opacity);
  if (e instanceof Mn || (e = Dn(e)), !e)
    return new De();
  if (e instanceof De)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, a = e.b / 255, i = Math.min(t, n, a), o = Math.max(t, n, a), r = NaN, l = o - i, s = (o + i) / 2;
  return l ? (t === o ? r = (n - a) / l + (n < a) * 6 : n === o ? r = (a - t) / l + 2 : r = (t - n) / l + 4, l /= s < 0.5 ? o + i : 2 - o - i, r *= 60) : l = s > 0 && s < 1 ? 0 : r, new De(r, l, s, e.opacity);
}
function Mu(e, t, n, a) {
  return arguments.length === 1 ? cl(e) : new De(e, t, n, a ?? 1);
}
function De(e, t, n, a) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +a;
}
Ri(De, Mu, ul(Mn, {
  brighter(e) {
    return e = e == null ? Ea : Math.pow(Ea, e), new De(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? _n : Math.pow(_n, e), new De(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, a = n + (n < 0.5 ? n : 1 - n) * t, i = 2 * n - a;
    return new de(
      hi(e >= 240 ? e - 240 : e + 120, i, a),
      hi(e, i, a),
      hi(e < 120 ? e + 240 : e - 120, i, a),
      this.opacity
    );
  },
  clamp() {
    return new De(Lr(this.h), Na(this.s), Na(this.l), Ua(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Ua(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Lr(this.h)}, ${Na(this.s) * 100}%, ${Na(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Lr(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Na(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function hi(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Li = (e) => () => e;
function wu(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function vu(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(a) {
    return Math.pow(e + a * t, n);
  };
}
function ku(e) {
  return (e = +e) == 1 ? fl : function(t, n) {
    return n - t ? vu(t, n, e) : Li(isNaN(t) ? n : t);
  };
}
function fl(e, t) {
  var n = t - e;
  return n ? wu(e, n) : Li(isNaN(e) ? t : e);
}
const Ar = function e(t) {
  var n = ku(t);
  function a(i, o) {
    var r = n((i = Ba(i)).r, (o = Ba(o)).r), l = n(i.g, o.g), s = n(i.b, o.b), u = fl(i.opacity, o.opacity);
    return function(d) {
      return i.r = r(d), i.g = l(d), i.b = s(d), i.opacity = u(d), i + "";
    };
  }
  return a.gamma = e, a;
}(1);
function Tu(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, a = t.slice(), i;
  return function(o) {
    for (i = 0; i < n; ++i)
      a[i] = e[i] * (1 - o) + t[i] * o;
    return a;
  };
}
function Ru(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Lu(e, t) {
  var n = t ? t.length : 0, a = e ? Math.min(n, e.length) : 0, i = new Array(a), o = new Array(n), r;
  for (r = 0; r < a; ++r)
    i[r] = Ai(e[r], t[r]);
  for (; r < n; ++r)
    o[r] = t[r];
  return function(l) {
    for (r = 0; r < a; ++r)
      o[r] = i[r](l);
    return o;
  };
}
function Au(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(a) {
    return n.setTime(e * (1 - a) + t * a), n;
  };
}
function Pa(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function Eu(e, t) {
  var n = {}, a = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? n[i] = Ai(e[i], t[i]) : a[i] = t[i];
  return function(o) {
    for (i in n)
      a[i] = n[i](o);
    return a;
  };
}
var Mi = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, yi = new RegExp(Mi.source, "g");
function Bu(e) {
  return function() {
    return e;
  };
}
function Uu(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Pu(e, t) {
  var n = Mi.lastIndex = yi.lastIndex = 0, a, i, o, r = -1, l = [], s = [];
  for (e = e + "", t = t + ""; (a = Mi.exec(e)) && (i = yi.exec(t)); )
    (o = i.index) > n && (o = t.slice(n, o), l[r] ? l[r] += o : l[++r] = o), (a = a[0]) === (i = i[0]) ? l[r] ? l[r] += i : l[++r] = i : (l[++r] = null, s.push({ i: r, x: Pa(a, i) })), n = yi.lastIndex;
  return n < t.length && (o = t.slice(n), l[r] ? l[r] += o : l[++r] = o), l.length < 2 ? s[0] ? Uu(s[0].x) : Bu(t) : (t = s.length, function(u) {
    for (var d = 0, c; d < t; ++d)
      l[(c = s[d]).i] = c.x(u);
    return l.join("");
  });
}
function Ai(e, t) {
  var n = typeof t, a;
  return t == null || n === "boolean" ? Li(t) : (n === "number" ? Pa : n === "string" ? (a = Dn(t)) ? (t = a, Ar) : Pu : t instanceof Dn ? Ar : t instanceof Date ? Au : Ru(t) ? Tu : Array.isArray(t) ? Lu : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Eu : Pa)(e, t);
}
function Ju(e, t) {
  return e = +e, t = +t, function(n) {
    return Math.round(e * (1 - n) + t * n);
  };
}
function xu(e) {
  return function() {
    return e;
  };
}
function Fu(e) {
  return +e;
}
var Er = [0, 1];
function Me(e) {
  return e;
}
function wi(e, t) {
  return (t -= e = +e) ? function(n) {
    return (n - e) / t;
  } : xu(isNaN(t) ? NaN : 0.5);
}
function ju(e, t) {
  var n;
  return e > t && (n = e, e = t, t = n), function(a) {
    return Math.max(e, Math.min(t, a));
  };
}
function Gu(e, t, n) {
  var a = e[0], i = e[1], o = t[0], r = t[1];
  return i < a ? (a = wi(i, a), o = n(r, o)) : (a = wi(a, i), o = n(o, r)), function(l) {
    return o(a(l));
  };
}
function Vu(e, t, n) {
  var a = Math.min(e.length, t.length) - 1, i = new Array(a), o = new Array(a), r = -1;
  for (e[a] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++r < a; )
    i[r] = wi(e[r], e[r + 1]), o[r] = n(t[r], t[r + 1]);
  return function(l) {
    var s = nu(e, l, 1, a) - 1;
    return o[s](i[s](l));
  };
}
function dl(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function ml() {
  var e = Er, t = Er, n = Ai, a, i, o, r = Me, l, s, u;
  function d() {
    var m = Math.min(e.length, t.length);
    return r !== Me && (r = ju(e[0], e[m - 1])), l = m > 2 ? Vu : Gu, s = u = null, c;
  }
  function c(m) {
    return m == null || isNaN(m = +m) ? o : (s || (s = l(e.map(a), t, n)))(a(r(m)));
  }
  return c.invert = function(m) {
    return r(i((u || (u = l(t, e.map(a), Pa)))(m)));
  }, c.domain = function(m) {
    return arguments.length ? (e = Array.from(m, Fu), d()) : e.slice();
  }, c.range = function(m) {
    return arguments.length ? (t = Array.from(m), d()) : t.slice();
  }, c.rangeRound = function(m) {
    return t = Array.from(m), n = Ju, d();
  }, c.clamp = function(m) {
    return arguments.length ? (r = m ? !0 : Me, d()) : r !== Me;
  }, c.interpolate = function(m) {
    return arguments.length ? (n = m, d()) : n;
  }, c.unknown = function(m) {
    return arguments.length ? (o = m, c) : o;
  }, function(m, g) {
    return a = m, i = g, d();
  };
}
function zu() {
  return ml()(Me, Me);
}
function Ou(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function Ja(e, t) {
  if ((n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e")) < 0)
    return null;
  var n, a = e.slice(0, n);
  return [
    a.length > 1 ? a[0] + a.slice(2) : a,
    +e.slice(n + 1)
  ];
}
function Lt(e) {
  return e = Ja(Math.abs(e)), e ? e[1] : NaN;
}
function Wu(e, t) {
  return function(n, a) {
    for (var i = n.length, o = [], r = 0, l = e[0], s = 0; i > 0 && l > 0 && (s + l + 1 > a && (l = Math.max(1, a - s)), o.push(n.substring(i -= l, i + l)), !((s += l + 1) > a)); )
      l = e[r = (r + 1) % e.length];
    return o.reverse().join(t);
  };
}
function Hu(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(n) {
      return e[+n];
    });
  };
}
var qu = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function xa(e) {
  if (!(t = qu.exec(e)))
    throw new Error("invalid format: " + e);
  var t;
  return new Ei({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10]
  });
}
xa.prototype = Ei.prototype;
function Ei(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
Ei.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Yu(e) {
  e:
    for (var t = e.length, n = 1, a = -1, i; n < t; ++n)
      switch (e[n]) {
        case ".":
          a = i = n;
          break;
        case "0":
          a === 0 && (a = n), i = n;
          break;
        default:
          if (!+e[n])
            break e;
          a > 0 && (a = 0);
          break;
      }
  return a > 0 ? e.slice(0, a) + e.slice(i + 1) : e;
}
var gl;
function Zu(e, t) {
  var n = Ja(e, t);
  if (!n)
    return e + "";
  var a = n[0], i = n[1], o = i - (gl = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, r = a.length;
  return o === r ? a : o > r ? a + new Array(o - r + 1).join("0") : o > 0 ? a.slice(0, o) + "." + a.slice(o) : "0." + new Array(1 - o).join("0") + Ja(e, Math.max(0, t + o - 1))[0];
}
function Br(e, t) {
  var n = Ja(e, t);
  if (!n)
    return e + "";
  var a = n[0], i = n[1];
  return i < 0 ? "0." + new Array(-i).join("0") + a : a.length > i + 1 ? a.slice(0, i + 1) + "." + a.slice(i + 1) : a + new Array(i - a.length + 2).join("0");
}
const Ur = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: Ou,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => Br(e * 100, t),
  r: Br,
  s: Zu,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function Pr(e) {
  return e;
}
var Jr = Array.prototype.map, xr = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function Ku(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? Pr : Wu(Jr.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", a = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", o = e.numerals === void 0 ? Pr : Hu(Jr.call(e.numerals, String)), r = e.percent === void 0 ? "%" : e.percent + "", l = e.minus === void 0 ? "−" : e.minus + "", s = e.nan === void 0 ? "NaN" : e.nan + "";
  function u(c) {
    c = xa(c);
    var m = c.fill, g = c.align, h = c.sign, b = c.symbol, y = c.zero, D = c.width, C = c.comma, T = c.precision, U = c.trim, L = c.type;
    L === "n" ? (C = !0, L = "g") : Ur[L] || (T === void 0 && (T = 12), U = !0, L = "g"), (y || m === "0" && g === "=") && (y = !0, m = "0", g = "=");
    var _ = b === "$" ? n : b === "#" && /[boxX]/.test(L) ? "0" + L.toLowerCase() : "", M = b === "$" ? a : /[%p]/.test(L) ? r : "", N = Ur[L], k = /[defgprs%]/.test(L);
    T = T === void 0 ? 6 : /[gprs]/.test(L) ? Math.max(1, Math.min(21, T)) : Math.max(0, Math.min(20, T));
    function w(P) {
      var se = _, X = M, ge, ke, pe;
      if (L === "c")
        X = N(P) + X, P = "";
      else {
        P = +P;
        var be = P < 0 || 1 / P < 0;
        if (P = isNaN(P) ? s : N(Math.abs(P), T), U && (P = Yu(P)), be && +P == 0 && h !== "+" && (be = !1), se = (be ? h === "(" ? h : l : h === "-" || h === "(" ? "" : h) + se, X = (L === "s" ? xr[8 + gl / 3] : "") + X + (be && h === "(" ? ")" : ""), k) {
          for (ge = -1, ke = P.length; ++ge < ke; )
            if (pe = P.charCodeAt(ge), 48 > pe || pe > 57) {
              X = (pe === 46 ? i + P.slice(ge + 1) : P.slice(ge)) + X, P = P.slice(0, ge);
              break;
            }
        }
      }
      C && !y && (P = t(P, 1 / 0));
      var _e = se.length + P.length + X.length, ue = _e < D ? new Array(D - _e + 1).join(m) : "";
      switch (C && y && (P = t(ue + P, ue.length ? D - X.length : 1 / 0), ue = ""), g) {
        case "<":
          P = se + P + X + ue;
          break;
        case "=":
          P = se + ue + P + X;
          break;
        case "^":
          P = ue.slice(0, _e = ue.length >> 1) + se + P + X + ue.slice(_e);
          break;
        default:
          P = ue + se + P + X;
          break;
      }
      return o(P);
    }
    return w.toString = function() {
      return c + "";
    }, w;
  }
  function d(c, m) {
    var g = u((c = xa(c), c.type = "f", c)), h = Math.max(-8, Math.min(8, Math.floor(Lt(m) / 3))) * 3, b = Math.pow(10, -h), y = xr[8 + h / 3];
    return function(D) {
      return g(b * D) + y;
    };
  }
  return {
    format: u,
    formatPrefix: d
  };
}
var Da, Bi, hl;
Qu({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function Qu(e) {
  return Da = Ku(e), Bi = Da.format, hl = Da.formatPrefix, Da;
}
function Xu(e) {
  return Math.max(0, -Lt(Math.abs(e)));
}
function $u(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Lt(t) / 3))) * 3 - Lt(Math.abs(e)));
}
function ec(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, Lt(t) - Lt(e)) + 1;
}
function tc(e, t, n, a) {
  var i = su(e, t, n), o;
  switch (a = xa(a ?? ",f"), a.type) {
    case "s": {
      var r = Math.max(Math.abs(e), Math.abs(t));
      return a.precision == null && !isNaN(o = $u(i, r)) && (a.precision = o), hl(a, r);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      a.precision == null && !isNaN(o = ec(i, Math.max(Math.abs(e), Math.abs(t)))) && (a.precision = o - (a.type === "e"));
      break;
    }
    case "f":
    case "%": {
      a.precision == null && !isNaN(o = Xu(i)) && (a.precision = o - (a.type === "%") * 2);
      break;
    }
  }
  return Bi(a);
}
function yl(e) {
  var t = e.domain;
  return e.ticks = function(n) {
    var a = t();
    return lu(a[0], a[a.length - 1], n ?? 10);
  }, e.tickFormat = function(n, a) {
    var i = t();
    return tc(i[0], i[i.length - 1], n ?? 10, a);
  }, e.nice = function(n) {
    n == null && (n = 10);
    var a = t(), i = 0, o = a.length - 1, r = a[i], l = a[o], s, u, d = 10;
    for (l < r && (u = r, r = l, l = u, u = i, i = o, o = u); d-- > 0; ) {
      if (u = Ci(r, l, n), u === s)
        return a[i] = r, a[o] = l, t(a);
      if (u > 0)
        r = Math.floor(r / u) * u, l = Math.ceil(l / u) * u;
      else if (u < 0)
        r = Math.ceil(r * u) / u, l = Math.floor(l * u) / u;
      else
        break;
      s = u;
    }
    return e;
  }, e;
}
function ka() {
  var e = zu();
  return e.copy = function() {
    return dl(e, ka());
  }, Oa.apply(e, arguments), yl(e);
}
function Fr(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function nc(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function ac(e) {
  return e < 0 ? -e * e : e * e;
}
function ic(e) {
  var t = e(Me, Me), n = 1;
  function a() {
    return n === 1 ? e(Me, Me) : n === 0.5 ? e(nc, ac) : e(Fr(n), Fr(1 / n));
  }
  return t.exponent = function(i) {
    return arguments.length ? (n = +i, a()) : n;
  }, yl(t);
}
function pl() {
  var e = ic(ml());
  return e.copy = function() {
    return dl(e, pl()).exponent(e.exponent());
  }, Oa.apply(e, arguments), e;
}
function rc() {
  return pl.apply(null, arguments).exponent(0.5);
}
const pi = /* @__PURE__ */ new Date(), bi = /* @__PURE__ */ new Date();
function ve(e, t, n, a) {
  function i(o) {
    return e(o = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+o)), o;
  }
  return i.floor = (o) => (e(o = /* @__PURE__ */ new Date(+o)), o), i.ceil = (o) => (e(o = new Date(o - 1)), t(o, 1), e(o), o), i.round = (o) => {
    const r = i(o), l = i.ceil(o);
    return o - r < l - o ? r : l;
  }, i.offset = (o, r) => (t(o = /* @__PURE__ */ new Date(+o), r == null ? 1 : Math.floor(r)), o), i.range = (o, r, l) => {
    const s = [];
    if (o = i.ceil(o), l = l == null ? 1 : Math.floor(l), !(o < r) || !(l > 0))
      return s;
    let u;
    do
      s.push(u = /* @__PURE__ */ new Date(+o)), t(o, l), e(o);
    while (u < o && o < r);
    return s;
  }, i.filter = (o) => ve((r) => {
    if (r >= r)
      for (; e(r), !o(r); )
        r.setTime(r - 1);
  }, (r, l) => {
    if (r >= r)
      if (l < 0)
        for (; ++l <= 0; )
          for (; t(r, -1), !o(r); )
            ;
      else
        for (; --l >= 0; )
          for (; t(r, 1), !o(r); )
            ;
  }), n && (i.count = (o, r) => (pi.setTime(+o), bi.setTime(+r), e(pi), e(bi), Math.floor(n(pi, bi))), i.every = (o) => (o = Math.floor(o), !isFinite(o) || !(o > 0) ? null : o > 1 ? i.filter(a ? (r) => a(r) % o === 0 : (r) => i.count(0, r) % o === 0) : i)), i;
}
const oc = 1e3, Ui = oc * 60, lc = Ui * 60, Sn = lc * 24, bl = Sn * 7, Pi = ve(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * Ui) / Sn,
  (e) => e.getDate() - 1
);
Pi.range;
const Ji = ve((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Sn, (e) => e.getUTCDate() - 1);
Ji.range;
const sc = ve((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Sn, (e) => Math.floor(e / Sn));
sc.range;
function Qe(e) {
  return ve((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setDate(t.getDate() + n * 7);
  }, (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * Ui) / bl);
}
const _l = Qe(0), Fa = Qe(1), uc = Qe(2), cc = Qe(3), At = Qe(4), fc = Qe(5), dc = Qe(6);
_l.range;
Fa.range;
uc.range;
cc.range;
At.range;
fc.range;
dc.range;
function Xe(e) {
  return ve((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setUTCDate(t.getUTCDate() + n * 7);
  }, (t, n) => (n - t) / bl);
}
const Nl = Xe(0), ja = Xe(1), mc = Xe(2), gc = Xe(3), Et = Xe(4), hc = Xe(5), yc = Xe(6);
Nl.range;
ja.range;
mc.range;
gc.range;
Et.range;
hc.range;
yc.range;
const Ye = ve((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Ye.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : ve((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, n) => {
  t.setFullYear(t.getFullYear() + n * e);
});
Ye.range;
const Ze = ve((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Ze.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : ve((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, n) => {
  t.setUTCFullYear(t.getUTCFullYear() + n * e);
});
Ze.range;
function _i(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Ni(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function fn(e, t, n) {
  return { y: e, m: t, d: n, H: 0, M: 0, S: 0, L: 0 };
}
function pc(e) {
  var t = e.dateTime, n = e.date, a = e.time, i = e.periods, o = e.days, r = e.shortDays, l = e.months, s = e.shortMonths, u = dn(i), d = mn(i), c = dn(o), m = mn(o), g = dn(r), h = mn(r), b = dn(l), y = mn(l), D = dn(s), C = mn(s), T = {
    a: be,
    A: _e,
    b: ue,
    B: Bt,
    c: null,
    d: Wr,
    e: Wr,
    f: jc,
    g: Kc,
    G: Xc,
    H: Jc,
    I: xc,
    j: Fc,
    L: Dl,
    m: Gc,
    M: Vc,
    p: Ut,
    q: Pt,
    Q: Yr,
    s: Zr,
    S: zc,
    u: Oc,
    U: Wc,
    V: Hc,
    w: qc,
    W: Yc,
    x: null,
    X: null,
    y: Zc,
    Y: Qc,
    Z: $c,
    "%": qr
  }, U = {
    a: $e,
    A: et,
    b: tt,
    B: nt,
    c: null,
    d: Hr,
    e: Hr,
    f: af,
    g: gf,
    G: yf,
    H: ef,
    I: tf,
    j: nf,
    L: Il,
    m: rf,
    M: of,
    p: Jt,
    q: xt,
    Q: Yr,
    s: Zr,
    S: lf,
    u: sf,
    U: uf,
    V: cf,
    w: ff,
    W: df,
    x: null,
    X: null,
    y: mf,
    Y: hf,
    Z: pf,
    "%": qr
  }, L = {
    a: w,
    A: P,
    b: se,
    B: X,
    c: ge,
    d: zr,
    e: zr,
    f: Ec,
    g: Vr,
    G: Gr,
    H: Or,
    I: Or,
    j: Tc,
    L: Ac,
    m: kc,
    M: Rc,
    p: k,
    q: vc,
    Q: Uc,
    s: Pc,
    S: Lc,
    u: Sc,
    U: Ic,
    V: Cc,
    w: Dc,
    W: Mc,
    x: ke,
    X: pe,
    y: Vr,
    Y: Gr,
    Z: wc,
    "%": Bc
  };
  T.x = _(n, T), T.X = _(a, T), T.c = _(t, T), U.x = _(n, U), U.X = _(a, U), U.c = _(t, U);
  function _(R, j) {
    return function(G) {
      var S = [], re = -1, H = 0, oe = R.length, le, Ie, Ft;
      for (G instanceof Date || (G = /* @__PURE__ */ new Date(+G)); ++re < oe; )
        R.charCodeAt(re) === 37 && (S.push(R.slice(H, re)), (Ie = jr[le = R.charAt(++re)]) != null ? le = R.charAt(++re) : Ie = le === "e" ? " " : "0", (Ft = j[le]) && (le = Ft(G, Ie)), S.push(le), H = re + 1);
      return S.push(R.slice(H, re)), S.join("");
    };
  }
  function M(R, j) {
    return function(G) {
      var S = fn(1900, void 0, 1), re = N(S, R, G += "", 0), H, oe;
      if (re != G.length)
        return null;
      if ("Q" in S)
        return new Date(S.Q);
      if ("s" in S)
        return new Date(S.s * 1e3 + ("L" in S ? S.L : 0));
      if (j && !("Z" in S) && (S.Z = 0), "p" in S && (S.H = S.H % 12 + S.p * 12), S.m === void 0 && (S.m = "q" in S ? S.q : 0), "V" in S) {
        if (S.V < 1 || S.V > 53)
          return null;
        "w" in S || (S.w = 1), "Z" in S ? (H = Ni(fn(S.y, 0, 1)), oe = H.getUTCDay(), H = oe > 4 || oe === 0 ? ja.ceil(H) : ja(H), H = Ji.offset(H, (S.V - 1) * 7), S.y = H.getUTCFullYear(), S.m = H.getUTCMonth(), S.d = H.getUTCDate() + (S.w + 6) % 7) : (H = _i(fn(S.y, 0, 1)), oe = H.getDay(), H = oe > 4 || oe === 0 ? Fa.ceil(H) : Fa(H), H = Pi.offset(H, (S.V - 1) * 7), S.y = H.getFullYear(), S.m = H.getMonth(), S.d = H.getDate() + (S.w + 6) % 7);
      } else
        ("W" in S || "U" in S) && ("w" in S || (S.w = "u" in S ? S.u % 7 : "W" in S ? 1 : 0), oe = "Z" in S ? Ni(fn(S.y, 0, 1)).getUTCDay() : _i(fn(S.y, 0, 1)).getDay(), S.m = 0, S.d = "W" in S ? (S.w + 6) % 7 + S.W * 7 - (oe + 5) % 7 : S.w + S.U * 7 - (oe + 6) % 7);
      return "Z" in S ? (S.H += S.Z / 100 | 0, S.M += S.Z % 100, Ni(S)) : _i(S);
    };
  }
  function N(R, j, G, S) {
    for (var re = 0, H = j.length, oe = G.length, le, Ie; re < H; ) {
      if (S >= oe)
        return -1;
      if (le = j.charCodeAt(re++), le === 37) {
        if (le = j.charAt(re++), Ie = L[le in jr ? j.charAt(re++) : le], !Ie || (S = Ie(R, G, S)) < 0)
          return -1;
      } else if (le != G.charCodeAt(S++))
        return -1;
    }
    return S;
  }
  function k(R, j, G) {
    var S = u.exec(j.slice(G));
    return S ? (R.p = d.get(S[0].toLowerCase()), G + S[0].length) : -1;
  }
  function w(R, j, G) {
    var S = g.exec(j.slice(G));
    return S ? (R.w = h.get(S[0].toLowerCase()), G + S[0].length) : -1;
  }
  function P(R, j, G) {
    var S = c.exec(j.slice(G));
    return S ? (R.w = m.get(S[0].toLowerCase()), G + S[0].length) : -1;
  }
  function se(R, j, G) {
    var S = D.exec(j.slice(G));
    return S ? (R.m = C.get(S[0].toLowerCase()), G + S[0].length) : -1;
  }
  function X(R, j, G) {
    var S = b.exec(j.slice(G));
    return S ? (R.m = y.get(S[0].toLowerCase()), G + S[0].length) : -1;
  }
  function ge(R, j, G) {
    return N(R, t, j, G);
  }
  function ke(R, j, G) {
    return N(R, n, j, G);
  }
  function pe(R, j, G) {
    return N(R, a, j, G);
  }
  function be(R) {
    return r[R.getDay()];
  }
  function _e(R) {
    return o[R.getDay()];
  }
  function ue(R) {
    return s[R.getMonth()];
  }
  function Bt(R) {
    return l[R.getMonth()];
  }
  function Ut(R) {
    return i[+(R.getHours() >= 12)];
  }
  function Pt(R) {
    return 1 + ~~(R.getMonth() / 3);
  }
  function $e(R) {
    return r[R.getUTCDay()];
  }
  function et(R) {
    return o[R.getUTCDay()];
  }
  function tt(R) {
    return s[R.getUTCMonth()];
  }
  function nt(R) {
    return l[R.getUTCMonth()];
  }
  function Jt(R) {
    return i[+(R.getUTCHours() >= 12)];
  }
  function xt(R) {
    return 1 + ~~(R.getUTCMonth() / 3);
  }
  return {
    format: function(R) {
      var j = _(R += "", T);
      return j.toString = function() {
        return R;
      }, j;
    },
    parse: function(R) {
      var j = M(R += "", !1);
      return j.toString = function() {
        return R;
      }, j;
    },
    utcFormat: function(R) {
      var j = _(R += "", U);
      return j.toString = function() {
        return R;
      }, j;
    },
    utcParse: function(R) {
      var j = M(R += "", !0);
      return j.toString = function() {
        return R;
      }, j;
    }
  };
}
var jr = { "-": "", _: " ", 0: "0" }, ie = /^\s*\d+/, bc = /^%/, _c = /[\\^$*+?|[\]().{}]/g;
function O(e, t, n) {
  var a = e < 0 ? "-" : "", i = (a ? -e : e) + "", o = i.length;
  return a + (o < n ? new Array(n - o + 1).join(t) + i : i);
}
function Nc(e) {
  return e.replace(_c, "\\$&");
}
function dn(e) {
  return new RegExp("^(?:" + e.map(Nc).join("|") + ")", "i");
}
function mn(e) {
  return new Map(e.map((t, n) => [t.toLowerCase(), n]));
}
function Dc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 1));
  return a ? (e.w = +a[0], n + a[0].length) : -1;
}
function Sc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 1));
  return a ? (e.u = +a[0], n + a[0].length) : -1;
}
function Ic(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.U = +a[0], n + a[0].length) : -1;
}
function Cc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.V = +a[0], n + a[0].length) : -1;
}
function Mc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.W = +a[0], n + a[0].length) : -1;
}
function Gr(e, t, n) {
  var a = ie.exec(t.slice(n, n + 4));
  return a ? (e.y = +a[0], n + a[0].length) : -1;
}
function Vr(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.y = +a[0] + (+a[0] > 68 ? 1900 : 2e3), n + a[0].length) : -1;
}
function wc(e, t, n) {
  var a = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
  return a ? (e.Z = a[1] ? 0 : -(a[2] + (a[3] || "00")), n + a[0].length) : -1;
}
function vc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 1));
  return a ? (e.q = a[0] * 3 - 3, n + a[0].length) : -1;
}
function kc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.m = a[0] - 1, n + a[0].length) : -1;
}
function zr(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.d = +a[0], n + a[0].length) : -1;
}
function Tc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 3));
  return a ? (e.m = 0, e.d = +a[0], n + a[0].length) : -1;
}
function Or(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.H = +a[0], n + a[0].length) : -1;
}
function Rc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.M = +a[0], n + a[0].length) : -1;
}
function Lc(e, t, n) {
  var a = ie.exec(t.slice(n, n + 2));
  return a ? (e.S = +a[0], n + a[0].length) : -1;
}
function Ac(e, t, n) {
  var a = ie.exec(t.slice(n, n + 3));
  return a ? (e.L = +a[0], n + a[0].length) : -1;
}
function Ec(e, t, n) {
  var a = ie.exec(t.slice(n, n + 6));
  return a ? (e.L = Math.floor(a[0] / 1e3), n + a[0].length) : -1;
}
function Bc(e, t, n) {
  var a = bc.exec(t.slice(n, n + 1));
  return a ? n + a[0].length : -1;
}
function Uc(e, t, n) {
  var a = ie.exec(t.slice(n));
  return a ? (e.Q = +a[0], n + a[0].length) : -1;
}
function Pc(e, t, n) {
  var a = ie.exec(t.slice(n));
  return a ? (e.s = +a[0], n + a[0].length) : -1;
}
function Wr(e, t) {
  return O(e.getDate(), t, 2);
}
function Jc(e, t) {
  return O(e.getHours(), t, 2);
}
function xc(e, t) {
  return O(e.getHours() % 12 || 12, t, 2);
}
function Fc(e, t) {
  return O(1 + Pi.count(Ye(e), e), t, 3);
}
function Dl(e, t) {
  return O(e.getMilliseconds(), t, 3);
}
function jc(e, t) {
  return Dl(e, t) + "000";
}
function Gc(e, t) {
  return O(e.getMonth() + 1, t, 2);
}
function Vc(e, t) {
  return O(e.getMinutes(), t, 2);
}
function zc(e, t) {
  return O(e.getSeconds(), t, 2);
}
function Oc(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function Wc(e, t) {
  return O(_l.count(Ye(e) - 1, e), t, 2);
}
function Sl(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? At(e) : At.ceil(e);
}
function Hc(e, t) {
  return e = Sl(e), O(At.count(Ye(e), e) + (Ye(e).getDay() === 4), t, 2);
}
function qc(e) {
  return e.getDay();
}
function Yc(e, t) {
  return O(Fa.count(Ye(e) - 1, e), t, 2);
}
function Zc(e, t) {
  return O(e.getFullYear() % 100, t, 2);
}
function Kc(e, t) {
  return e = Sl(e), O(e.getFullYear() % 100, t, 2);
}
function Qc(e, t) {
  return O(e.getFullYear() % 1e4, t, 4);
}
function Xc(e, t) {
  var n = e.getDay();
  return e = n >= 4 || n === 0 ? At(e) : At.ceil(e), O(e.getFullYear() % 1e4, t, 4);
}
function $c(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + O(t / 60 | 0, "0", 2) + O(t % 60, "0", 2);
}
function Hr(e, t) {
  return O(e.getUTCDate(), t, 2);
}
function ef(e, t) {
  return O(e.getUTCHours(), t, 2);
}
function tf(e, t) {
  return O(e.getUTCHours() % 12 || 12, t, 2);
}
function nf(e, t) {
  return O(1 + Ji.count(Ze(e), e), t, 3);
}
function Il(e, t) {
  return O(e.getUTCMilliseconds(), t, 3);
}
function af(e, t) {
  return Il(e, t) + "000";
}
function rf(e, t) {
  return O(e.getUTCMonth() + 1, t, 2);
}
function of(e, t) {
  return O(e.getUTCMinutes(), t, 2);
}
function lf(e, t) {
  return O(e.getUTCSeconds(), t, 2);
}
function sf(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function uf(e, t) {
  return O(Nl.count(Ze(e) - 1, e), t, 2);
}
function Cl(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? Et(e) : Et.ceil(e);
}
function cf(e, t) {
  return e = Cl(e), O(Et.count(Ze(e), e) + (Ze(e).getUTCDay() === 4), t, 2);
}
function ff(e) {
  return e.getUTCDay();
}
function df(e, t) {
  return O(ja.count(Ze(e) - 1, e), t, 2);
}
function mf(e, t) {
  return O(e.getUTCFullYear() % 100, t, 2);
}
function gf(e, t) {
  return e = Cl(e), O(e.getUTCFullYear() % 100, t, 2);
}
function hf(e, t) {
  return O(e.getUTCFullYear() % 1e4, t, 4);
}
function yf(e, t) {
  var n = e.getUTCDay();
  return e = n >= 4 || n === 0 ? Et(e) : Et.ceil(e), O(e.getUTCFullYear() % 1e4, t, 4);
}
function pf() {
  return "+0000";
}
function qr() {
  return "%";
}
function Yr(e) {
  return +e;
}
function Zr(e) {
  return Math.floor(+e / 1e3);
}
var wt, Ml;
bf({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function bf(e) {
  return wt = pc(e), wt.format, wt.parse, Ml = wt.utcFormat, wt.utcParse, wt;
}
const hn = {
  x: ka,
  y: ka,
  z: ka,
  r: rc
};
function _f(e) {
  return e.constant ? "symlog" : e.base ? "log" : e.exponent ? e.exponent() === 0.5 ? "sqrt" : "pow" : "other";
}
function Kr(e) {
  return e;
}
function Nf(e) {
  return (t) => Math.log(e * t);
}
function Df(e) {
  return (t) => e * Math.exp(t);
}
function Sf(e) {
  return (t) => Math.sign(t) * Math.log1p(Math.abs(t / e));
}
function If(e) {
  return (t) => Math.sign(t) * Math.expm1(Math.abs(t)) * e;
}
function Sa(e) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, e) : Math.pow(n, e);
  };
}
function Cf(e) {
  const t = _f(e);
  if (t === "log") {
    const n = Math.sign(e.domain()[0]);
    return { lift: Nf(n), ground: Df(n), scaleType: t };
  }
  return t === "pow" ? { lift: Sa(1), ground: Sa(1 / 1), scaleType: t } : t === "sqrt" ? { lift: Sa(0.5), ground: Sa(1 / 0.5), scaleType: t } : t === "symlog" ? { lift: Sf(1), ground: If(1), scaleType: t } : { lift: Kr, ground: Kr, scaleType: t };
}
function Ga(e) {
  return e.replace(/^\w/, (t) => t.toUpperCase());
}
function ce(e, t = "") {
  return `scale${Ga(t)}${Ga(e)}`;
}
function wl(e) {
  if (typeof e.bandwidth == "function")
    return typeof e.paddingInner == "function" ? ce("band") : ce("point");
  if (gn(Object.keys(e), ["domain", "range", "unknown", "copy"]))
    return ce("ordinal");
  let t = "";
  if (e.interpolator && (e.domain().length === 3 ? t = "diverging" : t = "sequential"), e.quantiles)
    return ce("quantile", t);
  if (e.thresholds)
    return ce("quantize", t);
  if (e.constant)
    return ce("symlog", t);
  if (e.base)
    return ce("log", t);
  if (e.exponent)
    return e.exponent() === 0.5 ? ce("sqrt", t) : ce("pow", t);
  if (gn(Object.keys(e), ["domain", "range", "invertExtent", "unknown", "copy"]))
    return ce("threshold");
  if (gn(Object.keys(e), ["invert", "range", "domain", "unknown", "copy", "ticks", "tickFormat", "nice"]))
    return ce("identity");
  if (gn(Object.keys(e), [
    "invert",
    "domain",
    "range",
    "rangeRound",
    "round",
    "clamp",
    "unknown",
    "copy",
    "ticks",
    "tickFormat",
    "nice"
  ]))
    return ce("radial");
  if (t)
    return ce(t);
  if (e.domain()[0] instanceof Date) {
    const n = /* @__PURE__ */ new Date();
    let a;
    return n.getDay = () => a = "time", n.getUTCDay = () => a = "utc", e.tickFormat(0, "%a")(n), ce(a);
  }
  return ce("linear");
}
const Mf = ["scaleThreshold", "scaleQuantile", "scaleQuantize", "scaleSequentialQuantile"];
function wf(e, t) {
  if (typeof e.range != "function")
    throw console.log(e), new Error("Scale method `range` must be a function");
  if (typeof e.domain != "function")
    throw new Error("Scale method `domain` must be a function");
  if (!Array.isArray(t) || Mf.includes(wl(e)) || ll(e) === !0)
    return e.domain();
  const { lift: n, ground: a } = Cf(e), i = e.domain()[0], o = Object.prototype.toString.call(i) === "[object Date]", [r, l] = e.domain().map((g) => n(o ? g.getTime() : g)), [s, u] = e.range(), d = t[0] || 0, c = t[1] || 0, m = (l - r) / (Math.abs(u - s) - d - c);
  return [r - d * m, c * m + l].map((g) => a(o ? new Date(g) : g));
}
function vf(e, t, n, a, i) {
  let o, r;
  return i === !0 ? (o = 0, r = 100) : (o = e === "r" ? 1 : 0, r = e === "y" ? n : e === "r" ? 25 : t), a === !0 ? [r, o] : [o, r];
}
function kf(e, t, n, a, i, o) {
  return i ? typeof i == "function" ? i({ width: t, height: n }) : i : vf(e, t, n, a, o);
}
function Ia(e) {
  return function([n, a, i, o, r, l, s, u, d, c]) {
    if (a === null)
      return null;
    const m = kf(e, s, u, l, d, c), g = n === hn[e] ? n() : n.copy();
    return g.domain(i), (!g.interpolator || typeof g.interpolator == "function" && g.interpolator().name.startsWith("identity")) && g.range(m), o && g.domain(wf(g, o)), (r === !0 || typeof r == "number") && (typeof g.nice == "function" ? g.nice(typeof r == "number" ? r : void 0) : console.error(`[Layer Cake] You set \`${e}Nice: true\` but the ${e}Scale does not have a \`.nice\` method. Ignoring...`)), g;
  };
}
function Ca([e, t]) {
  return (n) => {
    const a = e(n);
    return Array.isArray(a) ? a.map((i) => t(i)) : t(a);
  };
}
function Ma([e]) {
  if (typeof e == "function") {
    if (typeof e.range == "function")
      return e.range();
    console.error("[LayerCake] Your scale doesn't have a `.range` method?");
  }
  return null;
}
const he = "    ";
function Tf(e) {
  const { r: t, g: n, b: a, opacity: i } = Ba(e);
  return [t, n, a].every((o) => o >= 0 && o <= 255) ? { r: t, g: n, b: a, o: i } : !1;
}
function Rf({ r: e, g: t, b: n }) {
  return (0.2126 * e + 0.7152 * t + 0.0722 * n) / 255 > 0.6 ? "black" : "white";
}
function Lf(e) {
  console.log("/********* LayerCake Debug ************/"), console.log("Bounding box:"), Af(e.boundingBox), console.log("Data:"), console.log(he, e.data), e.flatData && (console.log("flatData:"), console.log(he, e.flatData)), console.log("Scales:"), Object.keys(e.activeGetters).forEach((t) => {
    Ef(t, e[`${t}Scale`], e[t]);
  }), console.log(`/************ End LayerCake Debug ***************/
`);
}
function Af(e) {
  Object.entries(e).forEach(([t, n]) => {
    console.log(`${he}${t}:`, n);
  });
}
function Ef(e, t, n) {
  const a = wl(t);
  console.log(`${he}${e}:`), console.log(`${he}${he}Accessor: "${n.toString()}"`), console.log(`${he}${he}Type: ${a}`), Qr(t, "domain"), Qr(t, "range", " ");
}
function Qr(e, t, n = "") {
  const a = e[t](), i = Uf(a);
  i ? Bf(i, t, a) : console.log(`${he}${he}${Ga(t)}:${n}`, a);
}
function Bf(e, t, n) {
  console.log(
    `${he}${he}${Ga(t)}:    %cArray%c(${n.length}) ` + e[0] + "%c ]",
    "color: #1377e4",
    "color: #737373",
    "color: #1478e4",
    ...e[1],
    "color: #1478e4"
  );
}
function Uf(e) {
  const t = [], n = e.map((a, i) => {
    const o = Tf(a);
    if (o !== !1) {
      t.push(o);
      const r = i === e.length - 1 ? " " : "";
      return `%c ${a}${r}`;
    }
    return a;
  });
  return t.length ? [
    `%c[ ${n.join(", ")}`,
    t.map(
      (a) => `background-color: rgba(${a.r}, ${a.g}, ${a.b}, ${a.o}); color:${Rf(a)};`
    )
  ] : null;
}
const Pf = (e) => ({
  element: e[0] & /*element*/
  4,
  width: e[1] & /*$width_d*/
  8,
  height: e[1] & /*$height_d*/
  16,
  aspectRatio: e[1] & /*$aspectRatio_d*/
  32,
  containerWidth: e[1] & /*$_containerWidth*/
  2,
  containerHeight: e[1] & /*$_containerHeight*/
  1,
  activeGetters: e[0] & /*$activeGetters_d*/
  1024,
  percentRange: e[1] & /*$_percentRange*/
  4,
  x: e[0] & /*$_x*/
  1073741824,
  y: e[0] & /*$_y*/
  536870912,
  z: e[0] & /*$_z*/
  268435456,
  r: e[0] & /*$_r*/
  134217728,
  custom: e[0] & /*$_custom*/
  16384,
  data: e[0] & /*$_data*/
  4096,
  xNice: e[0] & /*$_xNice*/
  67108864,
  yNice: e[0] & /*$_yNice*/
  33554432,
  zNice: e[0] & /*$_zNice*/
  16777216,
  rNice: e[0] & /*$_rNice*/
  8388608,
  xDomainSort: e[1] & /*$_xDomainSort*/
  64,
  yDomainSort: e[1] & /*$_yDomainSort*/
  128,
  zDomainSort: e[1] & /*$_zDomainSort*/
  256,
  rDomainSort: e[1] & /*$_rDomainSort*/
  512,
  xReverse: e[0] & /*$_xReverse*/
  4194304,
  yReverse: e[0] & /*$_yReverse*/
  2097152,
  zReverse: e[0] & /*$_zReverse*/
  1048576,
  rReverse: e[0] & /*$_rReverse*/
  524288,
  xPadding: e[0] & /*$_xPadding*/
  262144,
  yPadding: e[0] & /*$_yPadding*/
  131072,
  zPadding: e[0] & /*$_zPadding*/
  65536,
  rPadding: e[0] & /*$_rPadding*/
  32768,
  padding: e[1] & /*$padding_d*/
  1024,
  flatData: e[0] & /*$_flatData*/
  2048,
  extents: e[1] & /*$extents_d*/
  2048,
  xDomain: e[1] & /*$xDomain_d*/
  4096,
  yDomain: e[1] & /*$yDomain_d*/
  8192,
  zDomain: e[1] & /*$zDomain_d*/
  16384,
  rDomain: e[1] & /*$rDomain_d*/
  32768,
  xRange: e[1] & /*$xRange_d*/
  65536,
  yRange: e[1] & /*$yRange_d*/
  131072,
  zRange: e[1] & /*$zRange_d*/
  262144,
  rRange: e[1] & /*$rRange_d*/
  524288,
  config: e[0] & /*$_config*/
  8192,
  xScale: e[0] & /*$xScale_d*/
  512,
  xGet: e[1] & /*$xGet_d*/
  1048576,
  yScale: e[0] & /*$yScale_d*/
  256,
  yGet: e[1] & /*$yGet_d*/
  2097152,
  zScale: e[0] & /*$zScale_d*/
  128,
  zGet: e[1] & /*$zGet_d*/
  4194304,
  rScale: e[0] & /*$rScale_d*/
  64,
  rGet: e[1] & /*$rGet_d*/
  8388608
}), Xr = (e) => ({
  element: (
    /*element*/
    e[2]
  ),
  width: (
    /*$width_d*/
    e[34]
  ),
  height: (
    /*$height_d*/
    e[35]
  ),
  aspectRatio: (
    /*$aspectRatio_d*/
    e[36]
  ),
  containerWidth: (
    /*$_containerWidth*/
    e[32]
  ),
  containerHeight: (
    /*$_containerHeight*/
    e[31]
  ),
  activeGetters: (
    /*$activeGetters_d*/
    e[10]
  ),
  percentRange: (
    /*$_percentRange*/
    e[33]
  ),
  x: (
    /*$_x*/
    e[30]
  ),
  y: (
    /*$_y*/
    e[29]
  ),
  z: (
    /*$_z*/
    e[28]
  ),
  r: (
    /*$_r*/
    e[27]
  ),
  custom: (
    /*$_custom*/
    e[14]
  ),
  data: (
    /*$_data*/
    e[12]
  ),
  xNice: (
    /*$_xNice*/
    e[26]
  ),
  yNice: (
    /*$_yNice*/
    e[25]
  ),
  zNice: (
    /*$_zNice*/
    e[24]
  ),
  rNice: (
    /*$_rNice*/
    e[23]
  ),
  xDomainSort: (
    /*$_xDomainSort*/
    e[37]
  ),
  yDomainSort: (
    /*$_yDomainSort*/
    e[38]
  ),
  zDomainSort: (
    /*$_zDomainSort*/
    e[39]
  ),
  rDomainSort: (
    /*$_rDomainSort*/
    e[40]
  ),
  xReverse: (
    /*$_xReverse*/
    e[22]
  ),
  yReverse: (
    /*$_yReverse*/
    e[21]
  ),
  zReverse: (
    /*$_zReverse*/
    e[20]
  ),
  rReverse: (
    /*$_rReverse*/
    e[19]
  ),
  xPadding: (
    /*$_xPadding*/
    e[18]
  ),
  yPadding: (
    /*$_yPadding*/
    e[17]
  ),
  zPadding: (
    /*$_zPadding*/
    e[16]
  ),
  rPadding: (
    /*$_rPadding*/
    e[15]
  ),
  padding: (
    /*$padding_d*/
    e[41]
  ),
  flatData: (
    /*$_flatData*/
    e[11]
  ),
  extents: (
    /*$extents_d*/
    e[42]
  ),
  xDomain: (
    /*$xDomain_d*/
    e[43]
  ),
  yDomain: (
    /*$yDomain_d*/
    e[44]
  ),
  zDomain: (
    /*$zDomain_d*/
    e[45]
  ),
  rDomain: (
    /*$rDomain_d*/
    e[46]
  ),
  xRange: (
    /*$xRange_d*/
    e[47]
  ),
  yRange: (
    /*$yRange_d*/
    e[48]
  ),
  zRange: (
    /*$zRange_d*/
    e[49]
  ),
  rRange: (
    /*$rRange_d*/
    e[50]
  ),
  config: (
    /*$_config*/
    e[13]
  ),
  xScale: (
    /*$xScale_d*/
    e[9]
  ),
  xGet: (
    /*$xGet_d*/
    e[51]
  ),
  yScale: (
    /*$yScale_d*/
    e[8]
  ),
  yGet: (
    /*$yGet_d*/
    e[52]
  ),
  zScale: (
    /*$zScale_d*/
    e[7]
  ),
  zGet: (
    /*$zGet_d*/
    e[53]
  ),
  rScale: (
    /*$rScale_d*/
    e[6]
  ),
  rGet: (
    /*$rGet_d*/
    e[54]
  )
});
function $r(e) {
  let t, n, a;
  const i = (
    /*#slots*/
    e[165].default
  ), o = Le(
    i,
    e,
    /*$$scope*/
    e[164],
    Xr
  );
  return {
    c() {
      t = x("div"), o && o.c(), p(t, "class", "layercake-container svelte-vhzpsp"), qe(() => (
        /*div_elementresize_handler*/
        e[167].call(t)
      )), I(
        t,
        "position",
        /*position*/
        e[5]
      ), I(
        t,
        "top",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), I(
        t,
        "right",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), I(
        t,
        "bottom",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), I(
        t,
        "left",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), I(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[4] === !1 ? "none" : null
      );
    },
    m(r, l) {
      E(r, t, l), o && o.m(t, null), e[166](t), n = $o(
        t,
        /*div_elementresize_handler*/
        e[167].bind(t)
      ), a = !0;
    },
    p(r, l) {
      o && o.p && (!a || l[0] & /*element, $activeGetters_d, $_x, $_y, $_z, $_r, $_custom, $_data, $_xNice, $_yNice, $_zNice, $_rNice, $_xReverse, $_yReverse, $_zReverse, $_rReverse, $_xPadding, $_yPadding, $_zPadding, $_rPadding, $_flatData, $_config, $xScale_d, $yScale_d, $zScale_d, $rScale_d*/
      2147483588 | l[1] & /*$width_d, $height_d, $aspectRatio_d, $_containerWidth, $_containerHeight, $_percentRange, $_xDomainSort, $_yDomainSort, $_zDomainSort, $_rDomainSort, $padding_d, $extents_d, $xDomain_d, $yDomain_d, $zDomain_d, $rDomain_d, $xRange_d, $yRange_d, $zRange_d, $rRange_d, $xGet_d, $yGet_d, $zGet_d, $rGet_d*/
      16777215 | l[5] & /*$$scope*/
      512) && Ee(
        o,
        i,
        r,
        /*$$scope*/
        r[164],
        a ? Ae(
          i,
          /*$$scope*/
          r[164],
          l,
          Pf
        ) : Be(
          /*$$scope*/
          r[164]
        ),
        Xr
      ), l[0] & /*position*/
      32 && I(
        t,
        "position",
        /*position*/
        r[5]
      ), l[0] & /*position*/
      32 && I(
        t,
        "top",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && I(
        t,
        "right",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && I(
        t,
        "bottom",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && I(
        t,
        "left",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*pointerEvents*/
      16 && I(
        t,
        "pointer-events",
        /*pointerEvents*/
        r[4] === !1 ? "none" : null
      );
    },
    i(r) {
      a || (F(o, r), a = !0);
    },
    o(r) {
      z(o, r), a = !1;
    },
    d(r) {
      r && A(t), o && o.d(r), e[166](null), n();
    }
  };
}
function Jf(e) {
  let t, n, a = (
    /*ssr*/
    (e[3] === !0 || typeof window < "u") && $r(e)
  );
  return {
    c() {
      a && a.c(), t = Se();
    },
    m(i, o) {
      a && a.m(i, o), E(i, t, o), n = !0;
    },
    p(i, o) {
      /*ssr*/
      i[3] === !0 || typeof window < "u" ? a ? (a.p(i, o), o[0] & /*ssr*/
      8 && F(a, 1)) : (a = $r(i), a.c(), F(a, 1), a.m(t.parentNode, t)) : a && (Va(), z(a, 1, 1, () => {
        a = null;
      }), za());
    },
    i(i) {
      n || (F(a), n = !0);
    },
    o(i) {
      z(a), n = !1;
    },
    d(i) {
      a && a.d(i), i && A(t);
    }
  };
}
function xf(e, t, n) {
  let a, i, o, r, l, s, u, d, c, m, g, h, b, y, D, C, T, U, L, _, M, N, k, w, P, se, X, ge, ke, pe, be, _e, ue, Bt, Ut, Pt, $e, et, tt, nt, Jt, xt, R, j, G, S, re, H, oe, le, Ie, Ft, xi, Fi, ji, Gi, Vi, zi, Oi, Wi, Hi, qi, Yi, Zi, Ki, Qi, { $$slots: kl = {}, $$scope: Xi } = t;
  const Tl = Ks(Lf, 200);
  let { ssr: Wa = !1 } = t, { pointerEvents: $i = !0 } = t, { position: er = "relative" } = t, { percentRange: wn = !1 } = t, { width: Ha = void 0 } = t, { height: qa = void 0 } = t, { containerWidth: at = Ha || 100 } = t, { containerHeight: it = qa || 100 } = t, { element: vn = void 0 } = t, { x: rt = void 0 } = t, { y: ot = void 0 } = t, { z: lt = void 0 } = t, { r: st = void 0 } = t, { data: ut = [] } = t, { xDomain: ct = void 0 } = t, { yDomain: ft = void 0 } = t, { zDomain: dt = void 0 } = t, { rDomain: mt = void 0 } = t, { xNice: kn = !1 } = t, { yNice: Tn = !1 } = t, { zNice: Rn = !1 } = t, { rNice: Ln = !1 } = t, { xPadding: An = void 0 } = t, { yPadding: En = void 0 } = t, { zPadding: Bn = void 0 } = t, { rPadding: Un = void 0 } = t, { xScale: Pn = hn.x } = t, { yScale: jt = hn.y } = t, { zScale: Jn = hn.z } = t, { rScale: xn = hn.r } = t, { xRange: gt = void 0 } = t, { yRange: ht = void 0 } = t, { zRange: yt = void 0 } = t, { rRange: pt = void 0 } = t, { xReverse: Fn = !1 } = t, { yReverse: jn = void 0 } = t, { zReverse: Gn = !1 } = t, { rReverse: Vn = !1 } = t, { xDomainSort: Ya = !0 } = t, { yDomainSort: Za = !0 } = t, { zDomainSort: Ka = !0 } = t, { rDomainSort: Qa = !0 } = t, { padding: zn = {} } = t, { extents: On = {} } = t, { flatData: Gt = void 0 } = t, { custom: Wn = {} } = t, { debug: Xa = !1 } = t, $a = !1;
  Cn(() => {
    $a = !0;
  });
  const W = {}, Pe = J(wn);
  v(e, Pe, (f) => n(33, G = f));
  const bt = J(at);
  v(e, bt, (f) => n(32, j = f));
  const _t = J(it);
  v(e, _t, (f) => n(31, R = f));
  const Hn = J(gi(On));
  v(e, Hn, (f) => n(182, xt = f));
  const qn = J(ut);
  v(e, qn, (f) => n(12, m = f));
  const Vt = J(Gt || ut);
  v(e, Vt, (f) => n(11, c = f));
  const Yn = J(zn);
  v(e, Yn, (f) => n(181, Jt = f));
  const Nt = J(Fe(rt));
  v(e, Nt, (f) => n(30, nt = f));
  const Dt = J(Fe(ot));
  v(e, Dt, (f) => n(29, tt = f));
  const St = J(Fe(lt));
  v(e, St, (f) => n(28, et = f));
  const It = J(Fe(st));
  v(e, It, (f) => n(27, $e = f));
  const Zn = J(ct);
  v(e, Zn, (f) => n(180, Pt = f));
  const Kn = J(ft);
  v(e, Kn, (f) => n(179, Ut = f));
  const Qn = J(dt);
  v(e, Qn, (f) => n(178, Bt = f));
  const Xn = J(mt);
  v(e, Xn, (f) => n(177, ue = f));
  const zt = J(kn);
  v(e, zt, (f) => n(26, _e = f));
  const Ot = J(Tn);
  v(e, Ot, (f) => n(25, be = f));
  const Wt = J(Rn);
  v(e, Wt, (f) => n(24, pe = f));
  const Ht = J(Ln);
  v(e, Ht, (f) => n(23, ke = f));
  const qt = J(Fn);
  v(e, qt, (f) => n(22, ge = f));
  const Yt = J(a);
  v(e, Yt, (f) => n(21, X = f));
  const Zt = J(Gn);
  v(e, Zt, (f) => n(20, se = f));
  const Kt = J(Vn);
  v(e, Kt, (f) => n(19, P = f));
  const Qt = J(An);
  v(e, Qt, (f) => n(18, w = f));
  const Xt = J(En);
  v(e, Xt, (f) => n(17, k = f));
  const $t = J(Bn);
  v(e, $t, (f) => n(16, N = f));
  const en = J(Un);
  v(e, en, (f) => n(15, M = f));
  const $n = J(gt);
  v(e, $n, (f) => n(176, _ = f));
  const ea = J(ht);
  v(e, ea, (f) => n(175, L = f));
  const ta = J(yt);
  v(e, ta, (f) => n(174, U = f));
  const na = J(pt);
  v(e, na, (f) => n(173, T = f));
  const tn = J(Pn);
  v(e, tn, (f) => n(172, C = f));
  const nn = J(jt);
  v(e, nn, (f) => n(171, D = f));
  const an = J(Jn);
  v(e, an, (f) => n(170, y = f));
  const rn = J(xn);
  v(e, rn, (f) => n(169, b = f));
  const aa = J(Ya);
  v(e, aa, (f) => n(37, oe = f));
  const ia = J(Za);
  v(e, ia, (f) => n(38, le = f));
  const ra = J(Ka);
  v(e, ra, (f) => n(39, Ie = f));
  const oa = J(Qa);
  v(e, oa, (f) => n(40, Ft = f));
  const la = J(W);
  v(e, la, (f) => n(13, g = f));
  const sa = J(Wn);
  v(e, sa, (f) => n(14, h = f));
  const ua = Z([Nt, Dt, St, It], ([f, Te, Ce, te]) => {
    const ze = {};
    return f && (ze.x = f), Te && (ze.y = Te), Ce && (ze.z = Ce), te && (ze.r = te), ze;
  });
  v(e, ua, (f) => n(10, u = f));
  const ca = Z([Yn, bt, _t], ([f]) => Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, f));
  v(e, ca, (f) => n(41, xi = f));
  const fa = Z([bt, _t, ca], ([f, Te, Ce]) => {
    const te = {};
    return te.top = Ce.top, te.right = f - Ce.right, te.bottom = Te - Ce.bottom, te.left = Ce.left, te.width = te.right - te.left, te.height = te.bottom - te.top, te.width <= 0 && $a === !0 && console.warn("[LayerCake] Target div has zero or negative width. Did you forget to set an explicit width in CSS on the container?"), te.height <= 0 && $a === !0 && console.warn("[LayerCake] Target div has zero or negative height. Did you forget to set an explicit height in CSS on the container?"), te;
  });
  v(e, fa, (f) => n(163, d = f));
  const Je = Z([fa], ([f]) => f.width);
  v(e, Je, (f) => n(34, S = f));
  const xe = Z([fa], ([f]) => f.height);
  v(e, xe, (f) => n(35, re = f));
  const Ne = Z(
    [
      Vt,
      ua,
      Hn,
      tn,
      nn,
      rn,
      an,
      aa,
      ia,
      ra,
      oa
    ],
    ([
      f,
      Te,
      Ce,
      te,
      ze,
      Al,
      El,
      Bl,
      Ul,
      Pl,
      Jl
    ]) => {
      const xl = {
        x: { scale: te, sort: Bl },
        y: { scale: ze, sort: Ul },
        r: { scale: Al, sort: Jl },
        z: { scale: El, sort: Pl }
      }, ui = gi(Te, Ce), Fl = Object.fromEntries(Object.keys(ui).map((ci) => [ci, xl[ci]]));
      return Object.keys(ui).length > 0 ? { ...du(f, ui, Fl), ...Ce } : {};
    }
  );
  v(e, Ne, (f) => n(42, Fi = f));
  const da = Z([Ne, Zn], ba("x"));
  v(e, da, (f) => n(43, ji = f));
  const ma = Z([Ne, Kn], ba("y"));
  v(e, ma, (f) => n(44, Gi = f));
  const ga = Z([Ne, Qn], ba("z"));
  v(e, ga, (f) => n(45, Vi = f));
  const ha = Z([Ne, Xn], ba("r"));
  v(e, ha, (f) => n(46, zi = f));
  const on = Z(
    [
      tn,
      Ne,
      da,
      Qt,
      zt,
      qt,
      Je,
      xe,
      $n,
      Pe
    ],
    Ia("x")
  );
  v(e, on, (f) => n(9, s = f));
  const ei = Z([Nt, on], Ca);
  v(e, ei, (f) => n(51, Yi = f));
  const ln = Z(
    [
      nn,
      Ne,
      ma,
      Xt,
      Ot,
      Yt,
      Je,
      xe,
      ea,
      Pe
    ],
    Ia("y")
  );
  v(e, ln, (f) => n(8, l = f));
  const ti = Z([Dt, ln], Ca);
  v(e, ti, (f) => n(52, Zi = f));
  const sn = Z(
    [
      an,
      Ne,
      ga,
      $t,
      Wt,
      Zt,
      Je,
      xe,
      ta,
      Pe
    ],
    Ia("z")
  );
  v(e, sn, (f) => n(7, r = f));
  const ni = Z([St, sn], Ca);
  v(e, ni, (f) => n(53, Ki = f));
  const un = Z(
    [
      rn,
      Ne,
      ha,
      en,
      Ht,
      Kt,
      Je,
      xe,
      na,
      Pe
    ],
    Ia("r")
  );
  v(e, un, (f) => n(6, o = f));
  const ai = Z([It, un], Ca);
  v(e, ai, (f) => n(54, Qi = f));
  const ii = Z([on], Ma);
  v(e, ii, (f) => n(47, Oi = f));
  const ri = Z([ln], Ma);
  v(e, ri, (f) => n(48, Wi = f));
  const oi = Z([sn], Ma);
  v(e, oi, (f) => n(49, Hi = f));
  const li = Z([un], Ma);
  v(e, li, (f) => n(50, qi = f));
  const si = Z([Je, xe], ([f, Te]) => f / Te);
  v(e, si, (f) => n(36, H = f));
  function Rl(f) {
    Ge[f ? "unshift" : "push"](() => {
      vn = f, n(2, vn);
    });
  }
  function Ll() {
    at = this.clientWidth, it = this.clientHeight, n(0, at), n(1, it);
  }
  return e.$$set = (f) => {
    "ssr" in f && n(3, Wa = f.ssr), "pointerEvents" in f && n(4, $i = f.pointerEvents), "position" in f && n(5, er = f.position), "percentRange" in f && n(119, wn = f.percentRange), "width" in f && n(120, Ha = f.width), "height" in f && n(121, qa = f.height), "containerWidth" in f && n(0, at = f.containerWidth), "containerHeight" in f && n(1, it = f.containerHeight), "element" in f && n(2, vn = f.element), "x" in f && n(122, rt = f.x), "y" in f && n(123, ot = f.y), "z" in f && n(124, lt = f.z), "r" in f && n(125, st = f.r), "data" in f && n(126, ut = f.data), "xDomain" in f && n(127, ct = f.xDomain), "yDomain" in f && n(128, ft = f.yDomain), "zDomain" in f && n(129, dt = f.zDomain), "rDomain" in f && n(130, mt = f.rDomain), "xNice" in f && n(131, kn = f.xNice), "yNice" in f && n(132, Tn = f.yNice), "zNice" in f && n(133, Rn = f.zNice), "rNice" in f && n(134, Ln = f.rNice), "xPadding" in f && n(135, An = f.xPadding), "yPadding" in f && n(136, En = f.yPadding), "zPadding" in f && n(137, Bn = f.zPadding), "rPadding" in f && n(138, Un = f.rPadding), "xScale" in f && n(139, Pn = f.xScale), "yScale" in f && n(140, jt = f.yScale), "zScale" in f && n(141, Jn = f.zScale), "rScale" in f && n(142, xn = f.rScale), "xRange" in f && n(143, gt = f.xRange), "yRange" in f && n(144, ht = f.yRange), "zRange" in f && n(145, yt = f.zRange), "rRange" in f && n(146, pt = f.rRange), "xReverse" in f && n(147, Fn = f.xReverse), "yReverse" in f && n(148, jn = f.yReverse), "zReverse" in f && n(149, Gn = f.zReverse), "rReverse" in f && n(150, Vn = f.rReverse), "xDomainSort" in f && n(151, Ya = f.xDomainSort), "yDomainSort" in f && n(152, Za = f.yDomainSort), "zDomainSort" in f && n(153, Ka = f.zDomainSort), "rDomainSort" in f && n(154, Qa = f.rDomainSort), "padding" in f && n(155, zn = f.padding), "extents" in f && n(156, On = f.extents), "flatData" in f && n(157, Gt = f.flatData), "custom" in f && n(158, Wn = f.custom), "debug" in f && n(159, Xa = f.debug), "$$scope" in f && n(164, Xi = f.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty[4] & /*yReverse, yScale*/
    16842752 && n(162, a = typeof jn > "u" ? typeof jt.bandwidth != "function" : jn), e.$$.dirty[3] & /*x*/
    536870912 && rt && n(160, W.x = rt, W), e.$$.dirty[3] & /*y*/
    1073741824 && ot && n(160, W.y = ot, W), e.$$.dirty[4] & /*z*/
    1 && lt && n(160, W.z = lt, W), e.$$.dirty[4] & /*r*/
    2 && st && n(160, W.r = st, W), e.$$.dirty[4] & /*xDomain*/
    8 && ct && n(160, W.xDomain = ct, W), e.$$.dirty[4] & /*yDomain*/
    16 && ft && n(160, W.yDomain = ft, W), e.$$.dirty[4] & /*zDomain*/
    32 && dt && n(160, W.zDomain = dt, W), e.$$.dirty[4] & /*rDomain*/
    64 && mt && n(160, W.rDomain = mt, W), e.$$.dirty[4] & /*xRange*/
    524288 && gt && n(160, W.xRange = gt, W), e.$$.dirty[4] & /*yRange*/
    1048576 && ht && n(160, W.yRange = ht, W), e.$$.dirty[4] & /*zRange*/
    2097152 && yt && n(160, W.zRange = yt, W), e.$$.dirty[4] & /*rRange*/
    4194304 && pt && n(160, W.rRange = pt, W), e.$$.dirty[3] & /*percentRange*/
    67108864 && V(Pe, G = wn, G), e.$$.dirty[0] & /*containerWidth*/
    1 && V(bt, j = at, j), e.$$.dirty[0] & /*containerHeight*/
    2 && V(_t, R = it, R), e.$$.dirty[5] & /*extents*/
    2 && V(Hn, xt = gi(On), xt), e.$$.dirty[4] & /*data*/
    4 && V(qn, m = ut, m), e.$$.dirty[4] & /*data*/
    4 | e.$$.dirty[5] & /*flatData*/
    4 && V(Vt, c = Gt || ut, c), e.$$.dirty[5] & /*padding*/
    1 && V(Yn, Jt = zn, Jt), e.$$.dirty[3] & /*x*/
    536870912 && V(Nt, nt = Fe(rt), nt), e.$$.dirty[3] & /*y*/
    1073741824 && V(Dt, tt = Fe(ot), tt), e.$$.dirty[4] & /*z*/
    1 && V(St, et = Fe(lt), et), e.$$.dirty[4] & /*r*/
    2 && V(It, $e = Fe(st), $e), e.$$.dirty[4] & /*xDomain*/
    8 && V(Zn, Pt = ct, Pt), e.$$.dirty[4] & /*yDomain*/
    16 && V(Kn, Ut = ft, Ut), e.$$.dirty[4] & /*zDomain*/
    32 && V(Qn, Bt = dt, Bt), e.$$.dirty[4] & /*rDomain*/
    64 && V(Xn, ue = mt, ue), e.$$.dirty[4] & /*xNice*/
    128 && V(zt, _e = kn, _e), e.$$.dirty[4] & /*yNice*/
    256 && V(Ot, be = Tn, be), e.$$.dirty[4] & /*zNice*/
    512 && V(Wt, pe = Rn, pe), e.$$.dirty[4] & /*rNice*/
    1024 && V(Ht, ke = Ln, ke), e.$$.dirty[4] & /*xReverse*/
    8388608 && V(qt, ge = Fn, ge), e.$$.dirty[5] & /*yReverseValue*/
    128 && V(Yt, X = a, X), e.$$.dirty[4] & /*zReverse*/
    33554432 && V(Zt, se = Gn, se), e.$$.dirty[4] & /*rReverse*/
    67108864 && V(Kt, P = Vn, P), e.$$.dirty[4] & /*xPadding*/
    2048 && V(Qt, w = An, w), e.$$.dirty[4] & /*yPadding*/
    4096 && V(Xt, k = En, k), e.$$.dirty[4] & /*zPadding*/
    8192 && V($t, N = Bn, N), e.$$.dirty[4] & /*rPadding*/
    16384 && V(en, M = Un, M), e.$$.dirty[4] & /*xRange*/
    524288 && V($n, _ = gt, _), e.$$.dirty[4] & /*yRange*/
    1048576 && V(ea, L = ht, L), e.$$.dirty[4] & /*zRange*/
    2097152 && V(ta, U = yt, U), e.$$.dirty[4] & /*rRange*/
    4194304 && V(na, T = pt, T), e.$$.dirty[4] & /*xScale*/
    32768 && V(tn, C = Pn, C), e.$$.dirty[4] & /*yScale*/
    65536 && V(nn, D = jt, D), e.$$.dirty[4] & /*zScale*/
    131072 && V(an, y = Jn, y), e.$$.dirty[4] & /*rScale*/
    262144 && V(rn, b = xn, b), e.$$.dirty[5] & /*custom*/
    8 && V(sa, h = Wn, h), e.$$.dirty[5] & /*config*/
    32 && V(la, g = W, g), e.$$.dirty[5] & /*context*/
    64 && $l("LayerCake", i), e.$$.dirty[0] & /*ssr, $_data, $_flatData, $activeGetters_d, $xScale_d, $yScale_d, $zScale_d, $rScale_d*/
    8136 | e.$$.dirty[5] & /*$box_d, debug, flatData, config*/
    308 && d && Xa === !0 && (Wa === !0 || typeof window < "u") && Tl({
      data: m,
      flatData: typeof Gt < "u" ? c : null,
      boundingBox: d,
      activeGetters: u,
      x: W.x,
      y: W.y,
      z: W.z,
      r: W.r,
      xScale: s,
      yScale: l,
      zScale: r,
      rScale: o
    });
  }, n(161, i = {
    activeGetters: ua,
    width: Je,
    height: xe,
    percentRange: Pe,
    aspectRatio: si,
    containerWidth: bt,
    containerHeight: _t,
    x: Nt,
    y: Dt,
    z: St,
    r: It,
    custom: sa,
    data: qn,
    xNice: zt,
    yNice: Ot,
    zNice: Wt,
    rNice: Ht,
    xDomainSort: aa,
    yDomainSort: ia,
    zDomainSort: ra,
    rDomainSort: oa,
    xReverse: qt,
    yReverse: Yt,
    zReverse: Zt,
    rReverse: Kt,
    xPadding: Qt,
    yPadding: Xt,
    zPadding: $t,
    rPadding: en,
    padding: ca,
    flatData: Vt,
    extents: Ne,
    xDomain: da,
    yDomain: ma,
    zDomain: ga,
    rDomain: ha,
    xRange: ii,
    yRange: ri,
    zRange: oi,
    rRange: li,
    config: la,
    xScale: on,
    xGet: ei,
    yScale: ln,
    yGet: ti,
    zScale: sn,
    zGet: ni,
    rScale: un,
    rGet: ai
  }), [
    at,
    it,
    vn,
    Wa,
    $i,
    er,
    o,
    r,
    l,
    s,
    u,
    c,
    m,
    g,
    h,
    M,
    N,
    k,
    w,
    P,
    se,
    X,
    ge,
    ke,
    pe,
    be,
    _e,
    $e,
    et,
    tt,
    nt,
    R,
    j,
    G,
    S,
    re,
    H,
    oe,
    le,
    Ie,
    Ft,
    xi,
    Fi,
    ji,
    Gi,
    Vi,
    zi,
    Oi,
    Wi,
    Hi,
    qi,
    Yi,
    Zi,
    Ki,
    Qi,
    Pe,
    bt,
    _t,
    Hn,
    qn,
    Vt,
    Yn,
    Nt,
    Dt,
    St,
    It,
    Zn,
    Kn,
    Qn,
    Xn,
    zt,
    Ot,
    Wt,
    Ht,
    qt,
    Yt,
    Zt,
    Kt,
    Qt,
    Xt,
    $t,
    en,
    $n,
    ea,
    ta,
    na,
    tn,
    nn,
    an,
    rn,
    aa,
    ia,
    ra,
    oa,
    la,
    sa,
    ua,
    ca,
    fa,
    Je,
    xe,
    Ne,
    da,
    ma,
    ga,
    ha,
    on,
    ei,
    ln,
    ti,
    sn,
    ni,
    un,
    ai,
    ii,
    ri,
    oi,
    li,
    si,
    wn,
    Ha,
    qa,
    rt,
    ot,
    lt,
    st,
    ut,
    ct,
    ft,
    dt,
    mt,
    kn,
    Tn,
    Rn,
    Ln,
    An,
    En,
    Bn,
    Un,
    Pn,
    jt,
    Jn,
    xn,
    gt,
    ht,
    yt,
    pt,
    Fn,
    jn,
    Gn,
    Vn,
    Ya,
    Za,
    Ka,
    Qa,
    zn,
    On,
    Gt,
    Wn,
    Xa,
    W,
    i,
    a,
    d,
    Xi,
    kl,
    Rl,
    Ll
  ];
}
class Ff extends ae {
  constructor(t) {
    super(), ne(
      this,
      t,
      xf,
      Jf,
      ee,
      {
        ssr: 3,
        pointerEvents: 4,
        position: 5,
        percentRange: 119,
        width: 120,
        height: 121,
        containerWidth: 0,
        containerHeight: 1,
        element: 2,
        x: 122,
        y: 123,
        z: 124,
        r: 125,
        data: 126,
        xDomain: 127,
        yDomain: 128,
        zDomain: 129,
        rDomain: 130,
        xNice: 131,
        yNice: 132,
        zNice: 133,
        rNice: 134,
        xPadding: 135,
        yPadding: 136,
        zPadding: 137,
        rPadding: 138,
        xScale: 139,
        yScale: 140,
        zScale: 141,
        rScale: 142,
        xRange: 143,
        yRange: 144,
        zRange: 145,
        rRange: 146,
        xReverse: 147,
        yReverse: 148,
        zReverse: 149,
        rReverse: 150,
        xDomainSort: 151,
        yDomainSort: 152,
        zDomainSort: 153,
        rDomainSort: 154,
        padding: 155,
        extents: 156,
        flatData: 157,
        custom: 158,
        debug: 159
      },
      null,
      [-1, -1, -1, -1, -1, -1]
    );
  }
}
const jf = (e) => ({ element: e & /*element*/
1 }), eo = (e) => ({ element: (
  /*element*/
  e[0]
) });
function Gf(e) {
  let t, n;
  const a = (
    /*#slots*/
    e[11].default
  ), i = Le(
    a,
    e,
    /*$$scope*/
    e[10],
    eo
  );
  return {
    c() {
      t = x("div"), i && i.c(), p(t, "class", "layercake-layout-html svelte-1bu60uu"), p(
        t,
        "role",
        /*roleVal*/
        e[6]
      ), p(
        t,
        "aria-label",
        /*label*/
        e[3]
      ), p(
        t,
        "aria-labelledby",
        /*labelledBy*/
        e[4]
      ), p(
        t,
        "aria-describedby",
        /*describedBy*/
        e[5]
      ), I(
        t,
        "z-index",
        /*zIndex*/
        e[1]
      ), I(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[2] === !1 ? "none" : null
      ), I(
        t,
        "top",
        /*$padding*/
        e[7].top + "px"
      ), I(
        t,
        "right",
        /*$padding*/
        e[7].right + "px"
      ), I(
        t,
        "bottom",
        /*$padding*/
        e[7].bottom + "px"
      ), I(
        t,
        "left",
        /*$padding*/
        e[7].left + "px"
      );
    },
    m(o, r) {
      E(o, t, r), i && i.m(t, null), e[12](t), n = !0;
    },
    p(o, [r]) {
      i && i.p && (!n || r & /*$$scope, element*/
      1025) && Ee(
        i,
        a,
        o,
        /*$$scope*/
        o[10],
        n ? Ae(
          a,
          /*$$scope*/
          o[10],
          r,
          jf
        ) : Be(
          /*$$scope*/
          o[10]
        ),
        eo
      ), (!n || r & /*roleVal*/
      64) && p(
        t,
        "role",
        /*roleVal*/
        o[6]
      ), (!n || r & /*label*/
      8) && p(
        t,
        "aria-label",
        /*label*/
        o[3]
      ), (!n || r & /*labelledBy*/
      16) && p(
        t,
        "aria-labelledby",
        /*labelledBy*/
        o[4]
      ), (!n || r & /*describedBy*/
      32) && p(
        t,
        "aria-describedby",
        /*describedBy*/
        o[5]
      ), r & /*zIndex*/
      2 && I(
        t,
        "z-index",
        /*zIndex*/
        o[1]
      ), r & /*pointerEvents*/
      4 && I(
        t,
        "pointer-events",
        /*pointerEvents*/
        o[2] === !1 ? "none" : null
      ), r & /*$padding*/
      128 && I(
        t,
        "top",
        /*$padding*/
        o[7].top + "px"
      ), r & /*$padding*/
      128 && I(
        t,
        "right",
        /*$padding*/
        o[7].right + "px"
      ), r & /*$padding*/
      128 && I(
        t,
        "bottom",
        /*$padding*/
        o[7].bottom + "px"
      ), r & /*$padding*/
      128 && I(
        t,
        "left",
        /*$padding*/
        o[7].left + "px"
      );
    },
    i(o) {
      n || (F(i, o), n = !0);
    },
    o(o) {
      z(i, o), n = !1;
    },
    d(o) {
      o && A(t), i && i.d(o), e[12](null);
    }
  };
}
function Vf(e, t, n) {
  let a, i, { $$slots: o = {}, $$scope: r } = t;
  const { padding: l } = Ke("LayerCake");
  v(e, l, (y) => n(7, i = y));
  let { element: s = void 0 } = t, { zIndex: u = void 0 } = t, { pointerEvents: d = void 0 } = t, { role: c = void 0 } = t, { label: m = void 0 } = t, { labelledBy: g = void 0 } = t, { describedBy: h = void 0 } = t;
  function b(y) {
    Ge[y ? "unshift" : "push"](() => {
      s = y, n(0, s);
    });
  }
  return e.$$set = (y) => {
    "element" in y && n(0, s = y.element), "zIndex" in y && n(1, u = y.zIndex), "pointerEvents" in y && n(2, d = y.pointerEvents), "role" in y && n(9, c = y.role), "label" in y && n(3, m = y.label), "labelledBy" in y && n(4, g = y.labelledBy), "describedBy" in y && n(5, h = y.describedBy), "$$scope" in y && n(10, r = y.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*role, label, labelledBy, describedBy*/
    568 && n(6, a = c || (m || g || h ? "figure" : void 0));
  }, [
    s,
    u,
    d,
    m,
    g,
    h,
    a,
    i,
    l,
    c,
    r,
    o,
    b
  ];
}
class to extends ae {
  constructor(t) {
    super(), ne(this, t, Vf, Gf, ee, {
      element: 0,
      zIndex: 1,
      pointerEvents: 2,
      role: 9,
      label: 3,
      labelledBy: 4,
      describedBy: 5
    });
  }
}
const zf = (e) => ({ element: e & /*element*/
1 }), no = (e) => ({ element: (
  /*element*/
  e[0]
) }), Of = (e) => ({ element: e & /*element*/
1 }), ao = (e) => ({ element: (
  /*element*/
  e[0]
) }), Wf = (e) => ({ element: e & /*element*/
1 }), io = (e) => ({ element: (
  /*element*/
  e[0]
) });
function ro(e) {
  let t, n;
  return {
    c() {
      t = me("title"), n = fe(
        /*title*/
        e[8]
      );
    },
    m(a, i) {
      E(a, t, i), B(t, n);
    },
    p(a, i) {
      i & /*title*/
      256 && Ve(
        n,
        /*title*/
        a[8]
      );
    },
    d(a) {
      a && A(t);
    }
  };
}
function Hf(e) {
  let t, n = (
    /*title*/
    e[8] && ro(e)
  );
  return {
    c() {
      n && n.c(), t = Se();
    },
    m(a, i) {
      n && n.m(a, i), E(a, t, i);
    },
    p(a, i) {
      /*title*/
      a[8] ? n ? n.p(a, i) : (n = ro(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && A(t);
    }
  };
}
function qf(e) {
  let t, n, a, i, o;
  const r = (
    /*#slots*/
    e[16].title
  ), l = Le(
    r,
    e,
    /*$$scope*/
    e[15],
    io
  ), s = l || Hf(e), u = (
    /*#slots*/
    e[16].defs
  ), d = Le(
    u,
    e,
    /*$$scope*/
    e[15],
    ao
  ), c = (
    /*#slots*/
    e[16].default
  ), m = Le(
    c,
    e,
    /*$$scope*/
    e[15],
    no
  );
  return {
    c() {
      t = me("svg"), s && s.c(), n = me("defs"), d && d.c(), a = me("g"), m && m.c(), p(a, "class", "layercake-layout-svg_g"), p(a, "transform", i = "translate(" + /*$padding*/
      e[11].left + ", " + /*$padding*/
      e[11].top + ")"), p(t, "class", "layercake-layout-svg svelte-u84d8d"), p(
        t,
        "viewBox",
        /*viewBox*/
        e[4]
      ), p(
        t,
        "width",
        /*$containerWidth*/
        e[9]
      ), p(
        t,
        "height",
        /*$containerHeight*/
        e[10]
      ), p(
        t,
        "aria-label",
        /*label*/
        e[5]
      ), p(
        t,
        "aria-labelledby",
        /*labelledBy*/
        e[6]
      ), p(
        t,
        "aria-describedby",
        /*describedBy*/
        e[7]
      ), I(
        t,
        "z-index",
        /*zIndex*/
        e[2]
      ), I(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[3] === !1 ? "none" : null
      );
    },
    m(g, h) {
      E(g, t, h), s && s.m(t, null), B(t, n), d && d.m(n, null), B(t, a), m && m.m(a, null), e[17](a), e[18](t), o = !0;
    },
    p(g, [h]) {
      l ? l.p && (!o || h & /*$$scope, element*/
      32769) && Ee(
        l,
        r,
        g,
        /*$$scope*/
        g[15],
        o ? Ae(
          r,
          /*$$scope*/
          g[15],
          h,
          Wf
        ) : Be(
          /*$$scope*/
          g[15]
        ),
        io
      ) : s && s.p && (!o || h & /*title*/
      256) && s.p(g, o ? h : -1), d && d.p && (!o || h & /*$$scope, element*/
      32769) && Ee(
        d,
        u,
        g,
        /*$$scope*/
        g[15],
        o ? Ae(
          u,
          /*$$scope*/
          g[15],
          h,
          Of
        ) : Be(
          /*$$scope*/
          g[15]
        ),
        ao
      ), m && m.p && (!o || h & /*$$scope, element*/
      32769) && Ee(
        m,
        c,
        g,
        /*$$scope*/
        g[15],
        o ? Ae(
          c,
          /*$$scope*/
          g[15],
          h,
          zf
        ) : Be(
          /*$$scope*/
          g[15]
        ),
        no
      ), (!o || h & /*$padding*/
      2048 && i !== (i = "translate(" + /*$padding*/
      g[11].left + ", " + /*$padding*/
      g[11].top + ")")) && p(a, "transform", i), (!o || h & /*viewBox*/
      16) && p(
        t,
        "viewBox",
        /*viewBox*/
        g[4]
      ), (!o || h & /*$containerWidth*/
      512) && p(
        t,
        "width",
        /*$containerWidth*/
        g[9]
      ), (!o || h & /*$containerHeight*/
      1024) && p(
        t,
        "height",
        /*$containerHeight*/
        g[10]
      ), (!o || h & /*label*/
      32) && p(
        t,
        "aria-label",
        /*label*/
        g[5]
      ), (!o || h & /*labelledBy*/
      64) && p(
        t,
        "aria-labelledby",
        /*labelledBy*/
        g[6]
      ), (!o || h & /*describedBy*/
      128) && p(
        t,
        "aria-describedby",
        /*describedBy*/
        g[7]
      ), h & /*zIndex*/
      4 && I(
        t,
        "z-index",
        /*zIndex*/
        g[2]
      ), h & /*pointerEvents*/
      8 && I(
        t,
        "pointer-events",
        /*pointerEvents*/
        g[3] === !1 ? "none" : null
      );
    },
    i(g) {
      o || (F(s, g), F(d, g), F(m, g), o = !0);
    },
    o(g) {
      z(s, g), z(d, g), z(m, g), o = !1;
    },
    d(g) {
      g && A(t), s && s.d(g), d && d.d(g), m && m.d(g), e[17](null), e[18](null);
    }
  };
}
function Yf(e, t, n) {
  let a, i, o, { $$slots: r = {}, $$scope: l } = t, { element: s = void 0 } = t, { innerElement: u = void 0 } = t, { zIndex: d = void 0 } = t, { pointerEvents: c = void 0 } = t, { viewBox: m = void 0 } = t, { label: g = void 0 } = t, { labelledBy: h = void 0 } = t, { describedBy: b = void 0 } = t, { title: y = void 0 } = t;
  const { containerWidth: D, containerHeight: C, padding: T } = Ke("LayerCake");
  v(e, D, (_) => n(9, a = _)), v(e, C, (_) => n(10, i = _)), v(e, T, (_) => n(11, o = _));
  function U(_) {
    Ge[_ ? "unshift" : "push"](() => {
      u = _, n(1, u);
    });
  }
  function L(_) {
    Ge[_ ? "unshift" : "push"](() => {
      s = _, n(0, s);
    });
  }
  return e.$$set = (_) => {
    "element" in _ && n(0, s = _.element), "innerElement" in _ && n(1, u = _.innerElement), "zIndex" in _ && n(2, d = _.zIndex), "pointerEvents" in _ && n(3, c = _.pointerEvents), "viewBox" in _ && n(4, m = _.viewBox), "label" in _ && n(5, g = _.label), "labelledBy" in _ && n(6, h = _.labelledBy), "describedBy" in _ && n(7, b = _.describedBy), "title" in _ && n(8, y = _.title), "$$scope" in _ && n(15, l = _.$$scope);
  }, [
    s,
    u,
    d,
    c,
    m,
    g,
    h,
    b,
    y,
    a,
    i,
    o,
    D,
    C,
    T,
    l,
    r,
    U,
    L
  ];
}
class Zf extends ae {
  constructor(t) {
    super(), ne(this, t, Yf, qf, ee, {
      element: 0,
      innerElement: 1,
      zIndex: 2,
      pointerEvents: 3,
      viewBox: 4,
      label: 5,
      labelledBy: 6,
      describedBy: 7,
      title: 8
    });
  }
}
const Kf = (e) => ({ element: e & /*element*/
1 }), oo = (e) => ({ element: (
  /*element*/
  e[0]
) }), Qf = (e) => ({ element: e & /*element*/
1 }), lo = (e) => ({ element: (
  /*element*/
  e[0]
) }), Xf = (e) => ({ element: e & /*element*/
1 }), so = (e) => ({ element: (
  /*element*/
  e[0]
) });
function uo(e) {
  let t, n;
  return {
    c() {
      t = me("title"), n = fe(
        /*title*/
        e[7]
      );
    },
    m(a, i) {
      E(a, t, i), B(t, n);
    },
    p(a, i) {
      i & /*title*/
      128 && Ve(
        n,
        /*title*/
        a[7]
      );
    },
    d(a) {
      a && A(t);
    }
  };
}
function $f(e) {
  let t, n = (
    /*title*/
    e[7] && uo(e)
  );
  return {
    c() {
      n && n.c(), t = Se();
    },
    m(a, i) {
      n && n.m(a, i), E(a, t, i);
    },
    p(a, i) {
      /*title*/
      a[7] ? n ? n.p(a, i) : (n = uo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && A(t);
    }
  };
}
function ed(e) {
  let t, n, a;
  const i = (
    /*#slots*/
    e[12].title
  ), o = Le(
    i,
    e,
    /*$$scope*/
    e[11],
    so
  ), r = o || $f(e), l = (
    /*#slots*/
    e[12].defs
  ), s = Le(
    l,
    e,
    /*$$scope*/
    e[11],
    lo
  ), u = (
    /*#slots*/
    e[12].default
  ), d = Le(
    u,
    e,
    /*$$scope*/
    e[11],
    oo
  );
  return {
    c() {
      t = me("svg"), r && r.c(), n = me("defs"), s && s.c(), d && d.c(), p(
        t,
        "viewBox",
        /*viewBox*/
        e[1]
      ), p(t, "preserveAspectRatio", "none"), I(t, "right", "0px"), I(t, "bottom", "0px"), p(
        t,
        "aria-label",
        /*label*/
        e[4]
      ), p(
        t,
        "aria-labelledby",
        /*labelledBy*/
        e[5]
      ), p(
        t,
        "aria-describedby",
        /*describedBy*/
        e[6]
      ), p(t, "class", "svelte-6sm8ei"), I(
        t,
        "z-index",
        /*zIndex*/
        e[2]
      ), I(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[3] === !1 ? "none" : null
      ), I(
        t,
        "top",
        /*$padding*/
        e[8].top + "px"
      ), I(
        t,
        "left",
        /*$padding*/
        e[8].left + "px"
      ), I(t, "width", `calc(100% - ${/*$padding*/
      e[8].left + /*$padding*/
      e[8].right}px)`), I(t, "height", `calc(100% - ${/*$padding*/
      e[8].top + /*$padding*/
      e[8].bottom}px)`);
    },
    m(c, m) {
      E(c, t, m), r && r.m(t, null), B(t, n), s && s.m(n, null), d && d.m(t, null), e[13](t), a = !0;
    },
    p(c, [m]) {
      o ? o.p && (!a || m & /*$$scope, element*/
      2049) && Ee(
        o,
        i,
        c,
        /*$$scope*/
        c[11],
        a ? Ae(
          i,
          /*$$scope*/
          c[11],
          m,
          Xf
        ) : Be(
          /*$$scope*/
          c[11]
        ),
        so
      ) : r && r.p && (!a || m & /*title*/
      128) && r.p(c, a ? m : -1), s && s.p && (!a || m & /*$$scope, element*/
      2049) && Ee(
        s,
        l,
        c,
        /*$$scope*/
        c[11],
        a ? Ae(
          l,
          /*$$scope*/
          c[11],
          m,
          Qf
        ) : Be(
          /*$$scope*/
          c[11]
        ),
        lo
      ), d && d.p && (!a || m & /*$$scope, element*/
      2049) && Ee(
        d,
        u,
        c,
        /*$$scope*/
        c[11],
        a ? Ae(
          u,
          /*$$scope*/
          c[11],
          m,
          Kf
        ) : Be(
          /*$$scope*/
          c[11]
        ),
        oo
      ), (!a || m & /*viewBox*/
      2) && p(
        t,
        "viewBox",
        /*viewBox*/
        c[1]
      ), (!a || m & /*label*/
      16) && p(
        t,
        "aria-label",
        /*label*/
        c[4]
      ), (!a || m & /*labelledBy*/
      32) && p(
        t,
        "aria-labelledby",
        /*labelledBy*/
        c[5]
      ), (!a || m & /*describedBy*/
      64) && p(
        t,
        "aria-describedby",
        /*describedBy*/
        c[6]
      ), m & /*zIndex*/
      4 && I(
        t,
        "z-index",
        /*zIndex*/
        c[2]
      ), m & /*pointerEvents*/
      8 && I(
        t,
        "pointer-events",
        /*pointerEvents*/
        c[3] === !1 ? "none" : null
      ), m & /*$padding*/
      256 && I(
        t,
        "top",
        /*$padding*/
        c[8].top + "px"
      ), m & /*$padding*/
      256 && I(
        t,
        "left",
        /*$padding*/
        c[8].left + "px"
      ), m & /*$padding*/
      256 && I(t, "width", `calc(100% - ${/*$padding*/
      c[8].left + /*$padding*/
      c[8].right}px)`), m & /*$padding*/
      256 && I(t, "height", `calc(100% - ${/*$padding*/
      c[8].top + /*$padding*/
      c[8].bottom}px)`);
    },
    i(c) {
      a || (F(r, c), F(s, c), F(d, c), a = !0);
    },
    o(c) {
      z(r, c), z(s, c), z(d, c), a = !1;
    },
    d(c) {
      c && A(t), r && r.d(c), s && s.d(c), d && d.d(c), e[13](null);
    }
  };
}
function td(e, t, n) {
  let a, { $$slots: i = {}, $$scope: o } = t;
  const { padding: r } = Ke("LayerCake");
  v(e, r, (D) => n(8, a = D));
  let { element: l = void 0 } = t, { zIndex: s = void 0 } = t, { pointerEvents: u = void 0 } = t, { fixedAspectRatio: d = 1 } = t, { viewBox: c = `0 0 100 ${100 / d}` } = t, { label: m = void 0 } = t, { labelledBy: g = void 0 } = t, { describedBy: h = void 0 } = t, { title: b = void 0 } = t;
  function y(D) {
    Ge[D ? "unshift" : "push"](() => {
      l = D, n(0, l);
    });
  }
  return e.$$set = (D) => {
    "element" in D && n(0, l = D.element), "zIndex" in D && n(2, s = D.zIndex), "pointerEvents" in D && n(3, u = D.pointerEvents), "fixedAspectRatio" in D && n(10, d = D.fixedAspectRatio), "viewBox" in D && n(1, c = D.viewBox), "label" in D && n(4, m = D.label), "labelledBy" in D && n(5, g = D.labelledBy), "describedBy" in D && n(6, h = D.describedBy), "title" in D && n(7, b = D.title), "$$scope" in D && n(11, o = D.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*fixedAspectRatio*/
    1024 && n(1, c = `0 0 100 ${100 / d}`);
  }, [
    l,
    c,
    s,
    u,
    m,
    g,
    h,
    b,
    a,
    r,
    d,
    o,
    i,
    y
  ];
}
class nd extends ae {
  constructor(t) {
    super(), ne(this, t, td, ed, ee, {
      element: 0,
      zIndex: 2,
      pointerEvents: 3,
      fixedAspectRatio: 10,
      viewBox: 1,
      label: 4,
      labelledBy: 5,
      describedBy: 6,
      title: 7
    });
  }
}
function co(e, t = (n) => n) {
  const n = typeof t == "string" ? (a) => a[t] : t;
  if (Array.isArray(e) && Array.isArray(n(e[0]))) {
    let a = [];
    const i = e.length;
    for (let o = 0; o < i; o += 1)
      a = a.concat(n(e[o]));
    return a;
  }
  return e;
}
function wa(e) {
  return function() {
    return e;
  };
}
function ad(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function fo(e, t) {
  if ((r = e.length) > 1)
    for (var n = 1, a, i, o = e[t[0]], r, l = o.length; n < r; ++n)
      for (i = o, o = e[t[n]], a = 0; a < l; ++a)
        o[a][1] += o[a][0] = isNaN(i[a][1]) ? i[a][0] : i[a][1];
}
function mo(e) {
  for (var t = e.length, n = new Array(t); --t >= 0; )
    n[t] = t;
  return n;
}
function id(e, t) {
  return e[t];
}
function rd(e) {
  const t = [];
  return t.key = e, t;
}
function od() {
  var e = wa([]), t = mo, n = fo, a = id;
  function i(o) {
    var r = Array.from(e.apply(this, arguments), rd), l, s = r.length, u = -1, d;
    for (const c of o)
      for (l = 0, ++u; l < s; ++l)
        (r[l][u] = [0, +a(c, r[l].key, u, o)]).data = c;
    for (l = 0, d = ad(t(r)); l < s; ++l)
      r[d[l]].index = l;
    return n(r, d), r;
  }
  return i.keys = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : wa(Array.from(o)), i) : e;
  }, i.value = function(o) {
    return arguments.length ? (a = typeof o == "function" ? o : wa(+o), i) : a;
  }, i.order = function(o) {
    return arguments.length ? (t = o == null ? mo : typeof o == "function" ? o : wa(Array.from(o)), i) : t;
  }, i.offset = function(o) {
    return arguments.length ? (n = o ?? fo, i) : n;
  }, i;
}
function go(e, t, n) {
  const a = e.slice();
  return a[11] = t[n], a;
}
function ho(e, t, n) {
  const a = e.slice();
  return a[14] = t[n], a[16] = n, a;
}
function yo(e) {
  let t, n, a, i, o, r, l;
  return {
    c() {
      t = me("rect"), p(t, "class", "group-rect svelte-1tx4e8f"), p(
        t,
        "data-id",
        /*i*/
        e[16]
      ), p(t, "data-label", n = /*$z*/
      e[3](
        /*series*/
        e[11]
      )), p(t, "data-value", a = /*d*/
      e[14][1] - /*d*/
      e[14][0]), p(t, "x", i = /*$xGet*/
      e[0](
        /*d*/
        e[14]
      )[0]), p(t, "y", o = /*$yGet*/
      e[4](
        /*d*/
        e[14]
      )), p(t, "height", r = /*$yScale*/
      e[5].bandwidth()), p(t, "width", l = /*columnWidth*/
      e[1](
        /*d*/
        e[14]
      ));
    },
    m(s, u) {
      E(s, t, u);
    },
    p(s, u) {
      u & /*$z, $data*/
      12 && n !== (n = /*$z*/
      s[3](
        /*series*/
        s[11]
      )) && p(t, "data-label", n), u & /*$data*/
      4 && a !== (a = /*d*/
      s[14][1] - /*d*/
      s[14][0]) && p(t, "data-value", a), u & /*$xGet, $data*/
      5 && i !== (i = /*$xGet*/
      s[0](
        /*d*/
        s[14]
      )[0]) && p(t, "x", i), u & /*$yGet, $data*/
      20 && o !== (o = /*$yGet*/
      s[4](
        /*d*/
        s[14]
      )) && p(t, "y", o), u & /*$yScale*/
      32 && r !== (r = /*$yScale*/
      s[5].bandwidth()) && p(t, "height", r), u & /*columnWidth, $data*/
      6 && l !== (l = /*columnWidth*/
      s[1](
        /*d*/
        s[14]
      )) && p(t, "width", l);
    },
    d(s) {
      s && A(t);
    }
  };
}
function po(e) {
  let t, n = (
    /*series*/
    e[11]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = yo(ho(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Se();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      E(i, t, o);
    },
    p(i, o) {
      if (o & /*$z, $data, $xGet, $yGet, $yScale, columnWidth*/
      63) {
        n = /*series*/
        i[11];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = ho(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = yo(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      ye(a, i), i && A(t);
    }
  };
}
function ld(e) {
  let t, n = (
    /*$data*/
    e[2]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = po(go(e, n, i));
  return {
    c() {
      t = me("g");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      p(t, "class", "bar-group");
    },
    m(i, o) {
      E(i, t, o);
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(t, null);
    },
    p(i, [o]) {
      if (o & /*$data, $z, $xGet, $yGet, $yScale, columnWidth*/
      63) {
        n = /*$data*/
        i[2];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = go(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = po(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    i: Y,
    o: Y,
    d(i) {
      i && A(t), ye(a, i);
    }
  };
}
function sd(e, t, n) {
  let a, i, o, r, l, s;
  const { data: u, xGet: d, yGet: c, yScale: m, z: g } = Ke("LayerCake");
  return v(e, u, (h) => n(2, o = h)), v(e, d, (h) => n(0, i = h)), v(e, c, (h) => n(4, l = h)), v(e, m, (h) => n(5, s = h)), v(e, g, (h) => n(3, r = h)), e.$$.update = () => {
    e.$$.dirty & /*$xGet*/
    1 && n(1, a = (h) => {
      const b = i(h);
      return b[1] - b[0];
    });
  }, [i, a, o, r, l, s, u, d, c, m, g];
}
class ud extends ae {
  constructor(t) {
    super(), ne(this, t, sd, ld, ee, {});
  }
}
function bo(e, t, n) {
  const a = e.slice();
  a[19] = t[n], a[22] = n;
  const i = (
    /*$xScale*/
    a[8](
      /*tick*/
      a[19]
    )
  );
  return a[20] = i, a;
}
function _o(e) {
  let t;
  return {
    c() {
      t = x("div"), p(t, "class", "baseline svelte-esdt63"), I(t, "top", "100%"), I(t, "width", "100%");
    },
    m(n, a) {
      E(n, t, a);
    },
    d(n) {
      n && A(t);
    }
  };
}
function No(e) {
  let t, n = `${/*tickValPx*/
  e[20]}%`;
  return {
    c() {
      t = x("div"), p(t, "class", "gridline svelte-esdt63"), I(t, "top", "0"), I(t, "bottom", "0"), I(t, "left", n);
    },
    m(a, i) {
      E(a, t, i);
    },
    p(a, i) {
      i & /*$xScale, tickVals*/
      1280 && n !== (n = `${/*tickValPx*/
      a[20]}%`) && I(t, "left", n);
    },
    d(a) {
      a && A(t);
    }
  };
}
function Do(e) {
  let t, n = `${/*tickValPx*/
  e[20] + /*halfBand*/
  e[9]}%`, a = `${/*tickLen*/
  e[11]}px`, i = `${-/*tickLen*/
  e[11] - /*tickGutter*/
  e[5]}px`;
  return {
    c() {
      t = x("div"), p(t, "class", "tick-mark svelte-esdt63"), I(t, "left", n), I(t, "height", a), I(t, "bottom", i);
    },
    m(o, r) {
      E(o, t, r);
    },
    p(o, r) {
      r & /*$xScale, tickVals, halfBand*/
      1792 && n !== (n = `${/*tickValPx*/
      o[20] + /*halfBand*/
      o[9]}%`) && I(t, "left", n), r & /*tickLen*/
      2048 && a !== (a = `${/*tickLen*/
      o[11]}px`) && I(t, "height", a), r & /*tickLen, tickGutter*/
      2080 && i !== (i = `${-/*tickLen*/
      o[11] - /*tickGutter*/
      o[5]}px`) && I(t, "bottom", i);
    },
    d(o) {
      o && A(t);
    }
  };
}
function So(e, t) {
  let n, a, i, o, r, l, s = (
    /*format*/
    t[4](
      /*tick*/
      t[19]
    ) + ""
  ), u, d = `${/*tickLen*/
  t[11]}px`, c = `translate(calc(-50% + ${/*dx*/
  t[6]}px), ${/*dy*/
  t[7]}px)`, m, g, h = `${/*tickValPx*/
  t[20] + /*halfBand*/
  t[9]}%`, b = (
    /*baseline*/
    t[2] === !0 && _o()
  ), y = (
    /*gridlines*/
    t[1] === !0 && No(t)
  ), D = (
    /*tickMarks*/
    t[0] === !0 && Do(t)
  );
  return {
    key: e,
    first: null,
    c() {
      n = Se(), b && b.c(), a = q(), y && y.c(), i = q(), D && D.c(), o = q(), r = x("div"), l = x("div"), u = fe(s), m = q(), p(l, "class", "text svelte-esdt63"), I(l, "top", d), I(l, "transform", c), p(r, "class", g = "tick tick-" + /*i*/
      t[22] + " svelte-esdt63"), I(r, "top", "calc(100% + " + /*tickGutter*/
      t[5] + "px)"), I(r, "left", h), this.first = n;
    },
    m(C, T) {
      E(C, n, T), b && b.m(C, T), E(C, a, T), y && y.m(C, T), E(C, i, T), D && D.m(C, T), E(C, o, T), E(C, r, T), B(r, l), B(l, u), B(r, m);
    },
    p(C, T) {
      t = C, /*baseline*/
      t[2] === !0 ? b || (b = _o(), b.c(), b.m(a.parentNode, a)) : b && (b.d(1), b = null), /*gridlines*/
      t[1] === !0 ? y ? y.p(t, T) : (y = No(t), y.c(), y.m(i.parentNode, i)) : y && (y.d(1), y = null), /*tickMarks*/
      t[0] === !0 ? D ? D.p(t, T) : (D = Do(t), D.c(), D.m(o.parentNode, o)) : D && (D.d(1), D = null), T & /*format, tickVals*/
      1040 && s !== (s = /*format*/
      t[4](
        /*tick*/
        t[19]
      ) + "") && Ve(u, s), T & /*tickLen*/
      2048 && d !== (d = `${/*tickLen*/
      t[11]}px`) && I(l, "top", d), T & /*dx, dy*/
      192 && c !== (c = `translate(calc(-50% + ${/*dx*/
      t[6]}px), ${/*dy*/
      t[7]}px)`) && I(l, "transform", c), T & /*tickVals*/
      1024 && g !== (g = "tick tick-" + /*i*/
      t[22] + " svelte-esdt63") && p(r, "class", g), T & /*tickGutter*/
      32 && I(r, "top", "calc(100% + " + /*tickGutter*/
      t[5] + "px)"), (T & /*tickGutter*/
      32 || T & /*$xScale, tickVals, halfBand, tickGutter*/
      1824 && h !== (h = `${/*tickValPx*/
      t[20] + /*halfBand*/
      t[9]}%`)) && I(r, "left", h);
    },
    d(C) {
      C && A(n), b && b.d(C), C && A(a), y && y.d(C), C && A(i), D && D.d(C), C && A(o), C && A(r);
    }
  };
}
function cd(e) {
  let t, n = [], a = /* @__PURE__ */ new Map(), i = (
    /*tickVals*/
    e[10]
  );
  const o = (r) => (
    /*tick*/
    r[19]
  );
  for (let r = 0; r < i.length; r += 1) {
    let l = bo(e, i, r), s = o(l);
    a.set(s, n[r] = So(s, l));
  }
  return {
    c() {
      t = x("div");
      for (let r = 0; r < n.length; r += 1)
        n[r].c();
      p(t, "class", "axis x-axis svelte-esdt63"), Ta(
        t,
        "snapLabels",
        /*snapLabels*/
        e[3]
      );
    },
    m(r, l) {
      E(r, t, l);
      for (let s = 0; s < n.length; s += 1)
        n[s] && n[s].m(t, null);
    },
    p(r, [l]) {
      l & /*tickVals, tickGutter, $xScale, halfBand, tickLen, dx, dy, format, tickMarks, gridlines, baseline*/
      4087 && (i = /*tickVals*/
      r[10], n = nl(n, l, o, 1, r, i, a, t, tl, So, null, bo)), l & /*snapLabels*/
      8 && Ta(
        t,
        "snapLabels",
        /*snapLabels*/
        r[3]
      );
    },
    i: Y,
    o: Y,
    d(r) {
      r && A(t);
      for (let l = 0; l < n.length; l += 1)
        n[l].d();
    }
  };
}
function fd(e, t, n) {
  let a, i, o, r, l;
  const { width: s, height: u, xScale: d, yRange: c } = Ke("LayerCake");
  v(e, d, (_) => n(8, l = _));
  let { tickMarks: m = !1 } = t, { gridlines: g = !0 } = t, { tickMarkLength: h = 6 } = t, { baseline: b = !1 } = t, { snapLabels: y = !1 } = t, { format: D = (_) => _ } = t, { ticks: C = void 0 } = t, { tickGutter: T = 0 } = t, { dx: U = 0 } = t, { dy: L = 1 } = t;
  return e.$$set = (_) => {
    "tickMarks" in _ && n(0, m = _.tickMarks), "gridlines" in _ && n(1, g = _.gridlines), "tickMarkLength" in _ && n(13, h = _.tickMarkLength), "baseline" in _ && n(2, b = _.baseline), "snapLabels" in _ && n(3, y = _.snapLabels), "format" in _ && n(4, D = _.format), "ticks" in _ && n(14, C = _.ticks), "tickGutter" in _ && n(5, T = _.tickGutter), "dx" in _ && n(6, U = _.dx), "dy" in _ && n(7, L = _.dy);
  }, e.$$.update = () => {
    e.$$.dirty & /*tickMarks, tickMarkLength*/
    8193 && n(11, a = m === !0 ? h ?? 6 : 0), e.$$.dirty & /*$xScale*/
    256 && n(15, i = typeof l.bandwidth == "function"), e.$$.dirty & /*ticks, isBandwidth, $xScale*/
    49408 && n(10, o = Array.isArray(C) ? C : i ? l.domain() : typeof C == "function" ? C(l.ticks()) : l.ticks(C)), e.$$.dirty & /*isBandwidth, $xScale*/
    33024 && n(9, r = i ? l.bandwidth() / 2 : 0);
  }, [
    m,
    g,
    b,
    y,
    D,
    T,
    U,
    L,
    l,
    r,
    o,
    a,
    d,
    h,
    C,
    i
  ];
}
class dd extends ae {
  constructor(t) {
    super(), ne(this, t, fd, cd, ee, {
      tickMarks: 0,
      gridlines: 1,
      tickMarkLength: 13,
      baseline: 2,
      snapLabels: 3,
      format: 4,
      ticks: 14,
      tickGutter: 5,
      dx: 6,
      dy: 7
    });
  }
}
function Io(e, t, n) {
  const a = e.slice();
  a[23] = t[n], a[26] = n;
  const i = (
    /*$yScale*/
    a[11](
      /*tick*/
      a[23]
    )
  );
  return a[24] = i, a;
}
function Co(e) {
  let t, n = `${/*x1*/
  e[14]}px`;
  return {
    c() {
      t = x("div"), p(t, "class", "gridline svelte-dsmw7q"), I(t, "top", "0"), I(t, "left", n), I(t, "right", "0px");
    },
    m(a, i) {
      E(a, t, i);
    },
    p(a, i) {
      i & /*x1*/
      16384 && n !== (n = `${/*x1*/
      a[14]}px`) && I(t, "left", n);
    },
    d(a) {
      a && A(t);
    }
  };
}
function Mo(e) {
  let t, n = `${/*x1*/
  e[14]}px`, a = `${/*tickLen*/
  e[9]}px`;
  return {
    c() {
      t = x("div"), p(t, "class", "tick-mark svelte-dsmw7q"), I(t, "top", "0"), I(t, "left", n), I(t, "width", a);
    },
    m(i, o) {
      E(i, t, o);
    },
    p(i, o) {
      o & /*x1*/
      16384 && n !== (n = `${/*x1*/
      i[14]}px`) && I(t, "left", n), o & /*tickLen*/
      512 && a !== (a = `${/*tickLen*/
      i[9]}px`) && I(t, "width", a);
    },
    d(i) {
      i && A(t);
    }
  };
}
function wo(e, t) {
  let n, a, i, o, r = (
    /*format*/
    t[4](
      /*tick*/
      t[23]
    ) + ""
  ), l, s = `${/*widestTickLen*/
  t[10]}px`, u = `${-/*widestTickLen*/
  t[10] - /*tickGutter*/
  t[5] - /*labelPosition*/
  (t[1] === "even" ? (
    /*tickLen*/
    t[9]
  ) : 0)}px`, d = `translate(${/*dx*/
  t[6] + /*labelPosition*/
  (t[1] === "even" ? -3 : 0)}px,
        calc(-50% + ${/*dy*/
  t[7] + /*labelPosition*/
  (t[1] === "above" || /*snapBaselineLabel*/
  t[2] === !0 && /*tickValPerc*/
  t[24] === /*maxTickValPerc*/
  t[12] ? -3 : 4)}px))`, c, m, g = (
    /*gridlines*/
    t[3] === !0 && Co(t)
  ), h = (
    /*tickMarks*/
    t[0] === !0 && Mo(t)
  );
  return {
    key: e,
    first: null,
    c() {
      n = x("div"), g && g.c(), a = q(), h && h.c(), i = q(), o = x("div"), l = fe(r), c = q(), p(o, "class", "text svelte-dsmw7q"), I(o, "top", "0"), I(
        o,
        "text-align",
        /*labelPosition*/
        t[1] === "even" ? "right" : "left"
      ), I(o, "width", s), I(o, "left", u), I(o, "transform", d), p(n, "class", m = "tick tick-" + /*i*/
      t[26] + " svelte-dsmw7q"), I(
        n,
        "left",
        /*$xRange*/
        t[15][0] + "%"
      ), I(
        n,
        "top",
        /*tickValPerc*/
        t[24] + /*halfBand*/
        t[13] + "%"
      ), this.first = n;
    },
    m(b, y) {
      E(b, n, y), g && g.m(n, null), B(n, a), h && h.m(n, null), B(n, i), B(n, o), B(o, l), B(n, c);
    },
    p(b, y) {
      t = b, /*gridlines*/
      t[3] === !0 ? g ? g.p(t, y) : (g = Co(t), g.c(), g.m(n, a)) : g && (g.d(1), g = null), /*tickMarks*/
      t[0] === !0 ? h ? h.p(t, y) : (h = Mo(t), h.c(), h.m(n, i)) : h && (h.d(1), h = null), y & /*format, tickVals*/
      272 && r !== (r = /*format*/
      t[4](
        /*tick*/
        t[23]
      ) + "") && Ve(l, r), y & /*labelPosition*/
      2 && I(
        o,
        "text-align",
        /*labelPosition*/
        t[1] === "even" ? "right" : "left"
      ), y & /*widestTickLen*/
      1024 && s !== (s = `${/*widestTickLen*/
      t[10]}px`) && I(o, "width", s), y & /*widestTickLen, tickGutter, labelPosition, tickLen*/
      1570 && u !== (u = `${-/*widestTickLen*/
      t[10] - /*tickGutter*/
      t[5] - /*labelPosition*/
      (t[1] === "even" ? (
        /*tickLen*/
        t[9]
      ) : 0)}px`) && I(o, "left", u), y & /*dx, labelPosition, dy, snapBaselineLabel, $yScale, tickVals, maxTickValPerc*/
      6598 && d !== (d = `translate(${/*dx*/
      t[6] + /*labelPosition*/
      (t[1] === "even" ? -3 : 0)}px,
        calc(-50% + ${/*dy*/
      t[7] + /*labelPosition*/
      (t[1] === "above" || /*snapBaselineLabel*/
      t[2] === !0 && /*tickValPerc*/
      t[24] === /*maxTickValPerc*/
      t[12] ? -3 : 4)}px))`) && I(o, "transform", d), y & /*tickVals*/
      256 && m !== (m = "tick tick-" + /*i*/
      t[26] + " svelte-dsmw7q") && p(n, "class", m), y & /*$xRange*/
      32768 && I(
        n,
        "left",
        /*$xRange*/
        t[15][0] + "%"
      ), y & /*$yScale, tickVals, halfBand*/
      10496 && I(
        n,
        "top",
        /*tickValPerc*/
        t[24] + /*halfBand*/
        t[13] + "%"
      );
    },
    d(b) {
      b && A(n), g && g.d(), h && h.d();
    }
  };
}
function md(e) {
  let t, n = [], a = /* @__PURE__ */ new Map(), i = (
    /*tickVals*/
    e[8]
  );
  const o = (r) => (
    /*tick*/
    r[23]
  );
  for (let r = 0; r < i.length; r += 1) {
    let l = Io(e, i, r), s = o(l);
    a.set(s, n[r] = wo(s, l));
  }
  return {
    c() {
      t = x("div");
      for (let r = 0; r < n.length; r += 1)
        n[r].c();
      p(t, "class", "axis y-axis svelte-dsmw7q");
    },
    m(r, l) {
      E(r, t, l);
      for (let s = 0; s < n.length; s += 1)
        n[s] && n[s].m(t, null);
    },
    p(r, [l]) {
      l & /*tickVals, $xRange, $yScale, halfBand, labelPosition, widestTickLen, tickGutter, tickLen, dx, dy, snapBaselineLabel, maxTickValPerc, format, x1, tickMarks, gridlines*/
      65535 && (i = /*tickVals*/
      r[8], n = nl(n, l, o, 1, r, i, a, t, tl, wo, null, Io));
    },
    i: Y,
    o: Y,
    d(r) {
      r && A(t);
      for (let l = 0; l < n.length; l += 1)
        n[l].d();
    }
  };
}
function gd(e, t, n) {
  let a, i, o, r, l, s, u, d, c;
  const { xRange: m, yScale: g } = Ke("LayerCake");
  v(e, m, (w) => n(15, c = w)), v(e, g, (w) => n(11, d = w));
  let { tickMarks: h = !1 } = t, { labelPosition: b = "even" } = t, { snapBaselineLabel: y = !1 } = t, { gridlines: D = !0 } = t, { tickMarkLength: C = void 0 } = t, { format: T = (w) => w } = t, { ticks: U = 4 } = t, { tickGutter: L = 0 } = t, { dx: _ = 0 } = t, { dy: M = -3 } = t, { charPixelWidth: N = 7.25 } = t;
  function k(w, P) {
    return P === "," || P === "." ? w + N * 0.5 : w + N;
  }
  return e.$$set = (w) => {
    "tickMarks" in w && n(0, h = w.tickMarks), "labelPosition" in w && n(1, b = w.labelPosition), "snapBaselineLabel" in w && n(2, y = w.snapBaselineLabel), "gridlines" in w && n(3, D = w.gridlines), "tickMarkLength" in w && n(18, C = w.tickMarkLength), "format" in w && n(4, T = w.format), "ticks" in w && n(19, U = w.ticks), "tickGutter" in w && n(5, L = w.tickGutter), "dx" in w && n(6, _ = w.dx), "dy" in w && n(7, M = w.dy), "charPixelWidth" in w && n(20, N = w.charPixelWidth);
  }, e.$$.update = () => {
    e.$$.dirty & /*$yScale*/
    2048 && n(21, a = typeof d.bandwidth == "function"), e.$$.dirty & /*ticks, isBandwidth, $yScale*/
    2623488 && n(8, i = Array.isArray(U) ? U : a ? d.domain() : typeof U == "function" ? U(d.ticks()) : d.ticks(U)), e.$$.dirty & /*tickVals, format*/
    272 && n(10, r = Math.max(10, Math.max(...i.map((w) => T(w).toString().split("").reduce(k, 0))))), e.$$.dirty & /*tickMarks, labelPosition, tickMarkLength, widestTickLen*/
    263171 && n(9, o = h === !0 ? b === "above" ? C ?? r : C ?? 6 : 0), e.$$.dirty & /*tickGutter, labelPosition, widestTickLen, tickLen*/
    1570 && n(14, l = -L - (b === "above" ? r : o)), e.$$.dirty & /*isBandwidth, $yScale*/
    2099200 && n(13, s = a ? d.bandwidth() / 2 : 0), e.$$.dirty & /*tickVals, $yScale*/
    2304 && n(12, u = Math.max(...i.map(d)));
  }, [
    h,
    b,
    y,
    D,
    T,
    L,
    _,
    M,
    i,
    o,
    r,
    d,
    u,
    s,
    l,
    c,
    m,
    g,
    C,
    U,
    N,
    a
  ];
}
class hd extends ae {
  constructor(t) {
    super(), ne(this, t, gd, md, ee, {
      tickMarks: 0,
      labelPosition: 1,
      snapBaselineLabel: 2,
      gridlines: 3,
      tickMarkLength: 18,
      format: 4,
      ticks: 19,
      tickGutter: 5,
      dx: 6,
      dy: 7,
      charPixelWidth: 20
    });
  }
}
function vo(e, t, n) {
  const a = e.slice();
  return a[4] = t[n], a[6] = n, a;
}
function ko(e) {
  let t, n = (
    /*getText*/
    e[1](
      /*d*/
      e[4]
    ) + ""
  ), a, i;
  return {
    c() {
      t = x("div"), a = fe(n), p(t, "class", "layercake-annotation svelte-q5rggz"), p(
        t,
        "data-id",
        /*i*/
        e[6]
      ), p(t, "style", i = /*fillStyle*/
      e[2](
        /*d*/
        e[4]
      ));
    },
    m(o, r) {
      E(o, t, r), B(t, a);
    },
    p(o, r) {
      r & /*getText, annotations*/
      3 && n !== (n = /*getText*/
      o[1](
        /*d*/
        o[4]
      ) + "") && Ve(a, n), r & /*fillStyle, annotations*/
      5 && i !== (i = /*fillStyle*/
      o[2](
        /*d*/
        o[4]
      )) && p(t, "style", i);
    },
    d(o) {
      o && A(t);
    }
  };
}
function yd(e) {
  let t, n = (
    /*annotations*/
    e[0]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = ko(vo(e, n, i));
  return {
    c() {
      t = x("div");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      p(t, "class", "layercake-annotations");
    },
    m(i, o) {
      E(i, t, o);
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(t, null);
    },
    p(i, [o]) {
      if (o & /*fillStyle, annotations, getText*/
      7) {
        n = /*annotations*/
        i[0];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = vo(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = ko(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    i: Y,
    o: Y,
    d(i) {
      i && A(t), ye(a, i);
    }
  };
}
function pd(e, t, n) {
  let a;
  const i = ["top", "right", "bottom", "left"];
  let { annotations: o = [] } = t, { getText: r = (l) => l.text } = t;
  return e.$$set = (l) => {
    "annotations" in l && n(0, o = l.annotations), "getText" in l && n(1, r = l.getText);
  }, n(2, a = (l) => {
    let s = "";
    return i.forEach((u) => {
      l[u] && (s += `${u}:${l[u]};`);
    }), s;
  }), [o, r, a];
}
class bd extends ae {
  constructor(t) {
    super(), ne(this, t, pd, yd, ee, { annotations: 0, getText: 1 });
  }
}
function To(e, t, n, a) {
  return e ? typeof e == "number" ? e : e.indexOf("%") > -1 ? +e.replace("%", "") / 100 * (t ? a : n) : +e.replace("px", "") : 0;
}
function _d(e) {
  const t = e.getBoundingClientRect(), n = e.parentNode.getBoundingClientRect();
  return {
    top: t.top - n.top,
    right: t.right - n.left,
    bottom: t.bottom - n.top,
    left: t.left - n.left,
    width: t.width,
    height: t.height
  };
}
function Nd() {
  let e = Math.PI, t = !0, n = (r) => r[0], a = (r) => r[1];
  function i(r, l) {
    return Math.sqrt(Math.pow(r, 2) + Math.pow(l, 2));
  }
  function o(r) {
    r = r.map((c, m) => [n.call(r, c, m), a.call(r, c, m)]);
    const l = i(r[1][0] - r[0][0], r[1][1] - r[0][1]), s = l / (2 * Math.tan(e / 2)), u = i(s, l / 2);
    return "M " + r[0][0] + "," + r[0][1] + " a " + u + "," + u + " 0 0," + (t ? "1" : "0") + " " + (r[1][0] - r[0][0]) + "," + (r[1][1] - r[0][1]);
  }
  return o.angle = function(l) {
    return arguments.length ? (e = Math.min(Math.max(l, 1e-6), Math.PI - 1e-6), o) : e;
  }, o.clockwise = function(l) {
    return arguments.length ? (t = !!l, o) : t;
  }, o.x = function(l) {
    return arguments.length ? (n = l, o) : n;
  }, o.y = function(l) {
    return arguments.length ? (a = l, o) : a;
  }, o;
}
function Ro(e, t, n) {
  const a = e.slice();
  return a[13] = t[n], a[15] = n, a;
}
function Lo(e, t, n) {
  const a = e.slice();
  return a[16] = t[n], a;
}
function Ao(e) {
  let t, n = (
    /*annotations*/
    e[0]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Uo(Ro(e, n, i));
  return {
    c() {
      t = me("g");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      p(t, "class", "swoops svelte-4vr5vs");
    },
    m(i, o) {
      E(i, t, o);
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(t, null);
    },
    p(i, o) {
      if (o & /*annotations, d*/
      5) {
        n = /*annotations*/
        i[0];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = Ro(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Uo(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      i && A(t), ye(a, i);
    }
  };
}
function Eo(e) {
  let t, n = (
    /*anno*/
    e[13].arrows
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Bo(Lo(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Se();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      E(i, t, o);
    },
    p(i, o) {
      if (o & /*d, annotations*/
      5) {
        n = /*anno*/
        i[13].arrows;
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = Lo(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Bo(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      ye(a, i), i && A(t);
    }
  };
}
function Bo(e) {
  let t, n;
  return {
    c() {
      t = me("path"), p(t, "marker-end", "url(#arrowhead)"), p(t, "d", n = /*d*/
      e[2](
        /*anno*/
        e[13],
        /*i*/
        e[15],
        /*arrow*/
        e[16]
      )), p(t, "class", "svelte-4vr5vs");
    },
    m(a, i) {
      E(a, t, i);
    },
    p(a, i) {
      i & /*d, annotations*/
      5 && n !== (n = /*d*/
      a[2](
        /*anno*/
        a[13],
        /*i*/
        a[15],
        /*arrow*/
        a[16]
      )) && p(t, "d", n);
    },
    d(a) {
      a && A(t);
    }
  };
}
function Uo(e) {
  let t, n = (
    /*anno*/
    e[13].arrows && Eo(e)
  );
  return {
    c() {
      n && n.c(), t = Se();
    },
    m(a, i) {
      n && n.m(a, i), E(a, t, i);
    },
    p(a, i) {
      /*anno*/
      a[13].arrows ? n ? n.p(a, i) : (n = Eo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && A(t);
    }
  };
}
function Dd(e) {
  let t, n = (
    /*annotations*/
    e[0].length && Ao(e)
  );
  return {
    c() {
      t = me("g"), n && n.c();
    },
    m(a, i) {
      E(a, t, i), n && n.m(t, null), e[10](t);
    },
    p(a, [i]) {
      /*annotations*/
      a[0].length ? n ? n.p(a, i) : (n = Ao(a), n.c(), n.m(t, null)) : n && (n.d(1), n = null);
    },
    i: Y,
    o: Y,
    d(a) {
      a && A(t), n && n.d(), e[10](null);
    }
  };
}
function Sd(e, t, n) {
  let a, i, { annotations: o = [] } = t, { containerClass: r = ".chart-container" } = t, { annotationClass: l = ".layercake-annotation" } = t, s;
  const { width: u, height: d } = Ke("LayerCake");
  v(e, u, (y) => n(9, i = y)), v(e, d, (y) => n(8, a = y));
  const c = [
    {
      dimension: "width",
      css: "left",
      position: "x"
    },
    {
      dimension: "height",
      css: "top",
      position: "y"
    }
  ];
  let m = (y, D, C) => "", g;
  Cn(() => {
    n(7, g = Array.from(s.closest(r).querySelectorAll(l)));
  });
  function h(y, D) {
    return (C, T, U) => {
      const L = g[T], _ = _d(L), M = U.source.anchor.split("-").map((w, P) => (w === "middle" ? _[c[P].css] + _[c[P].dimension] / 2 : _[w]) + To(U.source[`d${c[P].position}`], T, _.width, _.height)), N = typeof U.clockwise > "u" ? !0 : U.clockwise, k = [U.target.x, U.target.y].map((w, P) => To(w, P, y, D));
      return Nd().angle(Math.PI / 2).clockwise(N).x((w) => w[0]).y((w) => w[1])([M, k]);
    };
  }
  function b(y) {
    Ge[y ? "unshift" : "push"](() => {
      s = y, n(1, s);
    });
  }
  return e.$$set = (y) => {
    "annotations" in y && n(0, o = y.annotations), "containerClass" in y && n(5, r = y.containerClass), "annotationClass" in y && n(6, l = y.annotationClass);
  }, e.$$.update = () => {
    e.$$.dirty & /*annotationEls, $width, $height*/
    896 && g && g.length && n(2, m = h(i, a));
  }, [
    o,
    s,
    m,
    u,
    d,
    r,
    l,
    g,
    a,
    i,
    b
  ];
}
class Id extends ae {
  constructor(t) {
    super(), ne(this, t, Sd, Dd, ee, {
      annotations: 0,
      containerClass: 5,
      annotationClass: 6
    });
  }
}
function Cd(e) {
  let t, n;
  return {
    c() {
      t = me("marker"), n = me("path"), p(n, "d", "M-6,-6 L 0,0 L -6,6"), p(
        n,
        "fill",
        /*fill*/
        e[0]
      ), p(
        n,
        "stroke",
        /*stroke*/
        e[1]
      ), p(n, "class", "svelte-1nsg3od"), p(t, "id", "arrowhead"), p(t, "viewBox", "-10 -10 20 20"), p(t, "markerWidth", "17"), p(t, "markerHeight", "17"), p(t, "orient", "auto");
    },
    m(a, i) {
      E(a, t, i), B(t, n);
    },
    p(a, [i]) {
      i & /*fill*/
      1 && p(
        n,
        "fill",
        /*fill*/
        a[0]
      ), i & /*stroke*/
      2 && p(
        n,
        "stroke",
        /*stroke*/
        a[1]
      );
    },
    i: Y,
    o: Y,
    d(a) {
      a && A(t);
    }
  };
}
function Md(e, t, n) {
  let { fill: a = "#000" } = t, { stroke: i = "#000" } = t;
  return e.$$set = (o) => {
    "fill" in o && n(0, a = o.fill), "stroke" in o && n(1, i = o.stroke);
  }, [a, i];
}
class wd extends ae {
  constructor(t) {
    super(), ne(this, t, Md, Cd, ee, { fill: 0, stroke: 1 });
  }
}
function vd(e) {
  let t, n, a, i;
  return t = new dd({
    props: {
      baseline: !1,
      snapLabels: !0,
      format: (
        /*formatLabelX*/
        e[7]
      )
    }
  }), a = new hd({
    props: {
      gridlines: !1,
      format: (
        /*formatLabelY*/
        e[8]
      )
    }
  }), {
    c() {
      $(t.$$.fragment), n = q(), $(a.$$.fragment);
    },
    m(o, r) {
      K(t, o, r), E(o, n, r), K(a, o, r), i = !0;
    },
    p: Y,
    i(o) {
      i || (F(t.$$.fragment, o), F(a.$$.fragment, o), i = !0);
    },
    o(o) {
      z(t.$$.fragment, o), z(a.$$.fragment, o), i = !1;
    },
    d(o) {
      Q(t, o), o && A(n), Q(a, o);
    }
  };
}
function kd(e) {
  let t, n;
  return t = new ud({}), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Po(e) {
  let t, n;
  return t = new bd({
    props: { annotations: (
      /*annotations*/
      e[1]
    ) }
  }), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    p(a, i) {
      const o = {};
      i & /*annotations*/
      2 && (o.annotations = /*annotations*/
      a[1]), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Td(e) {
  let t, n, a = (
    /*annotations*/
    e[1].length && Po(e)
  );
  return {
    c() {
      a && a.c(), t = Se();
    },
    m(i, o) {
      a && a.m(i, o), E(i, t, o), n = !0;
    },
    p(i, o) {
      /*annotations*/
      i[1].length ? a ? (a.p(i, o), o & /*annotations*/
      2 && F(a, 1)) : (a = Po(i), a.c(), F(a, 1), a.m(t.parentNode, t)) : a && (Va(), z(a, 1, 1, () => {
        a = null;
      }), za());
    },
    i(i) {
      n || (F(a), n = !0);
    },
    o(i) {
      z(a), n = !1;
    },
    d(i) {
      a && a.d(i), i && A(t);
    }
  };
}
function Rd(e) {
  let t, n;
  return t = new Id({
    props: { annotations: (
      /*annotations*/
      e[1]
    ) }
  }), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    p(a, i) {
      const o = {};
      i & /*annotations*/
      2 && (o.annotations = /*annotations*/
      a[1]), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Ld(e) {
  let t, n;
  return t = new wd({}), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Ad(e) {
  let t, n, a, i, o, r, l, s;
  return t = new to({
    props: {
      $$slots: { default: [vd] },
      $$scope: { ctx: e }
    }
  }), a = new nd({
    props: {
      $$slots: { default: [kd] },
      $$scope: { ctx: e }
    }
  }), o = new to({
    props: {
      $$slots: { default: [Td] },
      $$scope: { ctx: e }
    }
  }), l = new Zf({
    props: {
      $$slots: {
        defs: [Ld],
        default: [Rd]
      },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      $(t.$$.fragment), n = q(), $(a.$$.fragment), i = q(), $(o.$$.fragment), r = q(), $(l.$$.fragment);
    },
    m(u, d) {
      K(t, u, d), E(u, n, d), K(a, u, d), E(u, i, d), K(o, u, d), E(u, r, d), K(l, u, d), s = !0;
    },
    p(u, d) {
      const c = {};
      d & /*$$scope*/
      4096 && (c.$$scope = { dirty: d, ctx: u }), t.$set(c);
      const m = {};
      d & /*$$scope*/
      4096 && (m.$$scope = { dirty: d, ctx: u }), a.$set(m);
      const g = {};
      d & /*$$scope, annotations*/
      4098 && (g.$$scope = { dirty: d, ctx: u }), o.$set(g);
      const h = {};
      d & /*$$scope, annotations*/
      4098 && (h.$$scope = { dirty: d, ctx: u }), l.$set(h);
    },
    i(u) {
      s || (F(t.$$.fragment, u), F(a.$$.fragment, u), F(o.$$.fragment, u), F(l.$$.fragment, u), s = !0);
    },
    o(u) {
      z(t.$$.fragment, u), z(a.$$.fragment, u), z(o.$$.fragment, u), z(l.$$.fragment, u), s = !1;
    },
    d(u) {
      Q(t, u), u && A(n), Q(a, u), u && A(i), Q(o, u), u && A(r), Q(l, u);
    }
  };
}
function Ed(e) {
  let t, n, a;
  return n = new Ff({
    props: {
      percentRange: !0,
      padding: { top: 0, right: 0, bottom: 20, left: 45 },
      y: (
        /*func*/
        e[11]
      ),
      x: (
        /*yKey*/
        e[6]
      ),
      z: Bd,
      yScale: sl().paddingInner(0.15),
      yDomain: (
        /*yDomain*/
        e[5]
      ),
      zScale: Ti(),
      zDomain: (
        /*seriesNames*/
        e[3]
      ),
      flatData: co(
        /*series*/
        e[4]
      ),
      data: (
        /*series*/
        e[4]
      ),
      custom: { references: (
        /*references*/
        e[2]
      ) },
      $$slots: { default: [Ad] },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      t = x("div"), $(n.$$.fragment), p(t, "class", "chart-container svelte-a7g5n");
    },
    m(i, o) {
      E(i, t, o), K(n, t, null), a = !0;
    },
    p(i, [o]) {
      const r = {};
      o & /*xKey*/
      1 && (r.y = /*func*/
      i[11]), o & /*yDomain*/
      32 && (r.yDomain = /*yDomain*/
      i[5]), o & /*seriesNames*/
      8 && (r.zDomain = /*seriesNames*/
      i[3]), o & /*series*/
      16 && (r.flatData = co(
        /*series*/
        i[4]
      )), o & /*series*/
      16 && (r.data = /*series*/
      i[4]), o & /*references*/
      4 && (r.custom = { references: (
        /*references*/
        i[2]
      ) }), o & /*$$scope, annotations*/
      4098 && (r.$$scope = { dirty: o, ctx: i }), n.$set(r);
    },
    i(i) {
      a || (F(n.$$.fragment, i), a = !0);
    },
    o(i) {
      z(n.$$.fragment, i), a = !1;
    },
    d(i) {
      i && A(t), Q(n);
    }
  };
}
const Bd = "key";
function Ud(e, t, n) {
  let a, i, o, r, { data: l = [] } = t, { xKey: s = "" } = t, { annotations: u = [] } = t, { references: d = [] } = t;
  const c = [0, 1], m = Bi("~s"), g = Ml("%b %-d"), h = (b) => b.data[s];
  return e.$$set = (b) => {
    "data" in b && n(9, l = b.data), "xKey" in b && n(0, s = b.xKey), "annotations" in b && n(1, u = b.annotations), "references" in b && n(2, d = b.references);
  }, e.$$.update = () => {
    e.$$.dirty & /*data, xKey*/
    513 && n(5, a = l.map((b) => b[s])), e.$$.dirty & /*data, xKey*/
    513 && n(3, i = Object.keys(l[0] || {}).filter((b) => b !== s)), e.$$.dirty & /*data, seriesNames*/
    520 && l.forEach((b) => {
      i.forEach((y) => {
        b[y] = +b[y];
      });
    }), e.$$.dirty & /*seriesNames*/
    8 && n(10, o = od().keys(i)), e.$$.dirty & /*stackData, data*/
    1536 && n(4, r = o(l));
  }, [
    s,
    u,
    d,
    i,
    r,
    a,
    c,
    m,
    g,
    l,
    o,
    h
  ];
}
class Pd extends ae {
  constructor(t) {
    super(), ne(this, t, Ud, Ed, ee, {
      data: 9,
      xKey: 0,
      annotations: 1,
      references: 2
    });
  }
}
const Jd = [
  {
    text: "Inauguration Day - Jan. 22",
    top: "35%",
    left: "45%",
    arrows: [
      {
        source: {
          anchor: "right-bottom",
          dy: -7,
          dx: 5
        },
        target: {
          x: "80%",
          y: "52%"
        }
      }
    ]
  }
], xd = [
  {
    text: "Inauguration Day - Jan. 22",
    top: "35%",
    left: "45%",
    arrows: [
      {
        source: {
          anchor: "right-bottom",
          dy: -7,
          dx: 5
        },
        target: {
          x: "80%",
          y: "52%"
        }
      }
    ]
  }
], Fd = [
  {
    text: "Inauguration Day - Jan. 22",
    top: "35%",
    left: "45%",
    arrows: [
      {
        source: {
          anchor: "right-bottom",
          dy: -7,
          dx: 5
        },
        target: {
          x: "80%",
          y: "52%"
        }
      }
    ]
  }
], jd = [
  {
    text: "Inauguration Day - Jan. 22",
    top: "35%",
    left: "45%",
    arrows: [
      {
        source: {
          anchor: "right-bottom",
          dy: -7,
          dx: 5
        },
        target: {
          x: "80%",
          y: "52%"
        }
      }
    ]
  }
], Gd = {
  all: Jd,
  virality: xd,
  viral: Fd,
  ramness: jd
};
function Jo(e, { delay: t = 0, duration: n = 400, easing: a = Oo } = {}) {
  const i = +getComputedStyle(e).opacity;
  return {
    delay: t,
    duration: n,
    easing: a,
    css: (o) => `opacity: ${o * i}`
  };
}
function xo(e, t, n) {
  const a = e.slice();
  return a[20] = t[n], a;
}
function Fo(e, t, n) {
  const a = e.slice();
  return a[23] = t[n], a;
}
function jo(e) {
  let t, n = (
    /*slides*/
    e[4]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Go(Fo(e, n, i));
  return {
    c() {
      t = x("ul");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      p(t, "class", "slider-menu svelte-7jexku");
    },
    m(i, o) {
      E(i, t, o);
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(t, null);
    },
    p(i, o) {
      if (o & /*slides, layer*/
      18) {
        n = /*slides*/
        i[4];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = Fo(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Go(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      i && A(t), ye(a, i);
    }
  };
}
function Go(e) {
  let t, n = (
    /*item*/
    e[23].label + ""
  ), a, i, o, r, l;
  function s() {
    return (
      /*click_handler*/
      e[10](
        /*item*/
        e[23]
      )
    );
  }
  return {
    c() {
      t = x("li"), a = fe(n), i = q(), p(t, "class", o = /*item*/
      e[23].type + " " + /*item*/
      (e[23].type === /*layer*/
      e[1] && "active" || "") + " svelte-7jexku");
    },
    m(u, d) {
      E(u, t, d), B(t, a), B(t, i), r || (l = We(t, "click", s), r = !0);
    },
    p(u, d) {
      e = u, d & /*slides*/
      16 && n !== (n = /*item*/
      e[23].label + "") && Ve(a, n), d & /*slides, layer*/
      18 && o !== (o = /*item*/
      e[23].type + " " + /*item*/
      (e[23].type === /*layer*/
      e[1] && "active" || "") + " svelte-7jexku") && p(t, "class", o);
    },
    d(u) {
      u && A(t), r = !1, l();
    }
  };
}
function Vo(e) {
  let t, n, a, i = (
    /*legendItems*/
    e[2]
  ), o = [];
  for (let r = 0; r < i.length; r += 1)
    o[r] = zo(xo(e, i, r));
  return {
    c() {
      t = x("div");
      for (let r = 0; r < o.length; r += 1)
        o[r].c();
      p(t, "class", "legend svelte-7jexku");
    },
    m(r, l) {
      E(r, t, l);
      for (let s = 0; s < o.length; s += 1)
        o[s] && o[s].m(t, null);
      a = !0;
    },
    p(r, l) {
      if (l & /*legendItems*/
      4) {
        i = /*legendItems*/
        r[2];
        let s;
        for (s = 0; s < i.length; s += 1) {
          const u = xo(r, i, s);
          o[s] ? o[s].p(u, l) : (o[s] = zo(u), o[s].c(), o[s].m(t, null));
        }
        for (; s < o.length; s += 1)
          o[s].d(1);
        o.length = i.length;
      }
    },
    i(r) {
      a || (qe(() => {
        a && (n || (n = rr(t, Jo, { duration: 200, delay: 200 }, !0)), n.run(1));
      }), a = !0);
    },
    o(r) {
      n || (n = rr(t, Jo, { duration: 200, delay: 200 }, !1)), n.run(0), a = !1;
    },
    d(r) {
      r && A(t), ye(o, r), r && n && n.end();
    }
  };
}
function zo(e) {
  let t, n, a, i, o, r = (
    /*legend*/
    e[20] + ""
  ), l, s;
  return {
    c() {
      t = x("div"), n = x("span"), i = q(), o = x("span"), l = fe(r), s = q(), p(n, "class", "swatch svelte-7jexku"), p(n, "data-label", a = /*legend*/
      e[20]), p(o, "class", "label"), p(t, "class", "legend-item");
    },
    m(u, d) {
      E(u, t, d), B(t, n), B(t, i), B(t, o), B(o, l), B(t, s);
    },
    p(u, d) {
      d & /*legendItems*/
      4 && a !== (a = /*legend*/
      u[20]) && p(n, "data-label", a), d & /*legendItems*/
      4 && r !== (r = /*legend*/
      u[20] + "") && Ve(l, r);
    },
    d(u) {
      u && A(t);
    }
  };
}
function Vd(e) {
  let t, n, a, i, o, r = !/*focusedMode*/
  e[0] && jo(e), l = (
    /*legendItems*/
    e[2].length > 1 && Vo(e)
  );
  return i = new Pd({
    props: {
      data: (
        /*dataset*/
        e[6][
          /*layer*/
          e[1]
        ]
      ),
      xKey: je,
      annotations: (
        /*annotations*/
        e[3]
      ),
      references: (
        /*references*/
        e[5]
      )
    }
  }), {
    c() {
      t = x("div"), r && r.c(), n = q(), l && l.c(), a = q(), $(i.$$.fragment), p(t, "class", "slide svelte-7jexku");
    },
    m(s, u) {
      E(s, t, u), r && r.m(t, null), B(t, n), l && l.m(t, null), E(s, a, u), K(i, s, u), o = !0;
    },
    p(s, [u]) {
      /*focusedMode*/
      s[0] ? r && (r.d(1), r = null) : r ? r.p(s, u) : (r = jo(s), r.c(), r.m(t, n)), /*legendItems*/
      s[2].length > 1 ? l ? (l.p(s, u), u & /*legendItems*/
      4 && F(l, 1)) : (l = Vo(s), l.c(), F(l, 1), l.m(t, null)) : l && (Va(), z(l, 1, 1, () => {
        l = null;
      }), za());
      const d = {};
      u & /*layer*/
      2 && (d.data = /*dataset*/
      s[6][
        /*layer*/
        s[1]
      ]), u & /*annotations*/
      8 && (d.annotations = /*annotations*/
      s[3]), i.$set(d);
    },
    i(s) {
      o || (F(l), F(i.$$.fragment, s), o = !0);
    },
    o(s) {
      z(l), z(i.$$.fragment, s), o = !1;
    },
    d(s) {
      s && A(t), r && r.d(), l && l.d(), s && A(a), Q(i, s);
    }
  };
}
const je = "Date";
function zd() {
  let e = parent !== window, t = null;
  return e && (t = document.referrer), t;
}
function Od(e, t, n) {
  let a, i, o, r, l, s;
  const u = Hs.map((M, N) => ({
    ...M,
    ...qs.find(({ Date: k }) => k === M.Date)
  })), d = [
    {
      label: "Pre-Inauguration Period",
      duration: [/* @__PURE__ */ new Date("2024-01-14"), /* @__PURE__ */ new Date("2024-01-21")]
    },
    {
      label: "Inauguration Period",
      duration: [/* @__PURE__ */ new Date("2024-01-21"), /* @__PURE__ */ new Date("2024-01-24")]
    },
    {
      label: "Post-Inauguration Period",
      duration: [/* @__PURE__ */ new Date("2024-01-24"), /* @__PURE__ */ new Date("2024-01-30")]
    },
    {
      label: "Inauguration Day",
      duration: [/* @__PURE__ */ new Date("2024-01-22"), /* @__PURE__ */ new Date("2024-01-23")]
    }
  ], c = u.filter((M) => M.Date !== "Grand Total").map((M) => ({ ...M, [je]: new Date(M.Date) })), m = c.map((M) => ({
    [je]: M.Date,
    Total: M.Total * 1,
    "Less than 2 forwards": 0,
    "Highly forwarded": 0
  })), g = c.map((M) => ({
    [je]: M.Date,
    "Less than 2 forwards": M["Non-viral"] * 1,
    "Highly forwarded": M["Viral -- Total"] * 1,
    Unknown: 0
  })), h = c.map((M) => ({
    [je]: M.Date,
    "Highly forwarded": M["Viral -- Total"] * 1,
    "Not related to RAM": 0,
    Unknown: 0
  })), b = c.map((M) => ({
    [je]: M.Date,
    "Related to RAM": M["Viral -- RAM"] * 1,
    "Not related to RAM": M["Viral -- Non RAM"] * 1,
    Unknown: M.Unknown * 1
  })), y = {
    all: m,
    virality: g,
    viral: h,
    ramness: b
  }, D = [
    {
      type: "all",
      label: "All messages",
      annotation: "lakdj flaksjd flkajsd lkfjklajsdfas"
    },
    {
      type: "virality",
      label: "By forwards",
      annotation: "asdfasdf asdfasdf asdf asdf"
    },
    {
      type: "viral",
      label: "Only highly forwarded messages",
      annotation: "asdfasdf asdfasdf asdf asdf"
    },
    {
      type: "ramness",
      label: "By RAM-relatedness",
      annotation: "asfalsdf alksdfj lkajs df"
    }
  ];
  let { focusedSlides: C = Object.keys(y) } = t, { focusedMode: T = "" } = t, U;
  const L = () => {
    !window || !document || setTimeout(
      () => {
        const M = document.body.clientHeight;
        U = zd(), U && window.parent.postMessage(M, U);
      },
      200
    );
  }, _ = (M) => {
    n(1, i = M.type);
  };
  return e.$$set = (M) => {
    "focusedSlides" in M && n(7, C = M.focusedSlides), "focusedMode" in M && n(0, T = M.focusedMode);
  }, e.$$.update = () => {
    e.$$.dirty & /*focusedSlides*/
    128 && n(4, a = C.map((M) => D.find(({ type: N }) => N === M))), e.$$.dirty & /*focusedMode, focusedSlides*/
    129 && n(1, i = T || C[0]), e.$$.dirty & /*layer*/
    2 && n(9, o = y[i]), e.$$.dirty & /*activeData*/
    512 && n(8, r = o.reduce(
      (M, N) => ({
        ...M,
        ...Object.fromEntries(Object.entries(N).map(([k, w]) => [k, k === je && w || (M[k] || 0) + w]))
      }),
      {}
    )), e.$$.dirty & /*layer*/
    2 && n(3, l = Gd[i]), e.$$.dirty & /*activeTotals*/
    256 && n(2, s = Object.entries(r).filter(([M, N]) => M !== je && N !== 0).map(([M, N]) => M));
  }, L(), [
    T,
    i,
    s,
    l,
    a,
    d,
    y,
    C,
    r,
    o,
    _
  ];
}
class Wd extends ae {
  constructor(t) {
    super(), ne(this, t, Od, Vd, ee, { focusedSlides: 7, focusedMode: 0 });
  }
}
function Hd(e) {
  let t, n;
  return t = new Wd({
    props: {
      focusedSlides: ["viral", "ramness"],
      focusedMode: (
        /*focusedMode*/
        e[0]
      )
    }
  }), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    p(a, [i]) {
      const o = {};
      i & /*focusedMode*/
      1 && (o.focusedMode = /*focusedMode*/
      a[0]), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function qd(e, t, n) {
  let { focusedMode: a = "" } = t;
  return e.$$set = (i) => {
    "focusedMode" in i && n(0, a = i.focusedMode);
  }, [a];
}
class vl extends ae {
  constructor(t) {
    super(), ne(this, t, qd, Hd, ee, { focusedMode: 0 });
  }
}
function Yd(e) {
  let t, n;
  return t = new Ws({}), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Zd(e) {
  let t, n;
  return t = new vl({ props: { focusedMode: "ramness" } }), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Kd(e) {
  let t, n;
  return t = new vl({ props: { focusedMode: "viral" } }), {
    c() {
      $(t.$$.fragment);
    },
    m(a, i) {
      K(t, a, i), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      z(t.$$.fragment, a), n = !1;
    },
    d(a) {
      Q(t, a);
    }
  };
}
function Qd(e) {
  let t, n, a, i, o, r, l, s, u, d, c, m, g, h, b, y, D;
  t = new Js({}), a = new Us({});
  const C = [Kd, Zd, Yd], T = [];
  function U(L, _) {
    return (
      /*chart*/
      L[1] === "messages-forwarded" ? 0 : (
        /*chart*/
        L[1] === "messages-ram-mentions" ? 1 : (
          /*chart*/
          L[1] === "groups" ? 2 : -1
        )
      )
    );
  }
  return ~(c = U(e)) && (m = T[c] = C[c](e)), {
    c() {
      $(t.$$.fragment), n = q(), $(a.$$.fragment), i = q(), o = x("main"), r = x("div"), l = x("h1"), l.textContent = `${/*activeChartMeta*/
      e[2].title}`, s = q(), u = x("h2"), u.textContent = `${/*activeChartMeta*/
      e[2].subtitle}`, d = q(), m && m.c(), g = q(), h = x("div"), b = x("span"), b.textContent = `${/*activeChartMeta*/
      e[2].footer}`, p(l, "class", "chart-title"), p(u, "class", "chart-subtitle"), p(r, "class", "heading-container svelte-1a10khq"), p(h, "class", "footer"), p(o, "class", "chart-container svelte-1a10khq"), qe(() => (
        /*main_elementresize_handler*/
        e[3].call(o)
      ));
    },
    m(L, _) {
      K(t, L, _), E(L, n, _), K(a, L, _), E(L, i, _), E(L, o, _), B(o, r), B(r, l), B(r, s), B(r, u), B(o, d), ~c && T[c].m(o, null), B(o, g), B(o, h), B(h, b), y = $o(
        o,
        /*main_elementresize_handler*/
        e[3].bind(o)
      ), D = !0;
    },
    p: Y,
    i(L) {
      D || (F(t.$$.fragment, L), F(a.$$.fragment, L), F(m), D = !0);
    },
    o(L) {
      z(t.$$.fragment, L), z(a.$$.fragment, L), z(m), D = !1;
    },
    d(L) {
      Q(t, L), L && A(n), Q(a, L), L && A(i), L && A(o), ~c && T[c].d(), y();
    }
  };
}
function Xd(e, t, n) {
  const i = new URLSearchParams(window.location.search).get("chart") || "messages-forwarded", o = {
    "messages-forwarded": {
      title: "Messages sent between January 9 and February 3, 2024",
      subtitle: "Messages forwarded more than 2 times",
      footer: `
        Data: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac
        egestas ipsum, ac interdum diam. Integer quis nulla scelerisque, gravida
        ante eu, congue eros. Sed mollis metus sed ipsum faucibus, at cursus
        ligula lacinia. Nulla a orci mollis, scelerisque massa id, tristique
        magna. Aenean aliquet dapibus massa non pretium. Mauris accumsan
        consectetur porta. Nulla egestas lectus ac vehicula gravida. Sed tincidunt
        varius ante, ac dapibus dui vestibulum vel. Curabitur facilisis lectus
        urna, vel vestibulum lacus rhoncus nec. Suspendisse iaculis ligula
        vehicula consequat tincidunt. Cras varius lobortis ipsum, non porta purus
        tempor non. Duis vel varius massa, at pulvinar quam.
      `
    },
    "messages-ram-mentions": {
      title: "Messages sent between January 9 and February 3, 2024",
      subtitle: "Messages forwarded more than 2 times by RAM mention",
      footer: `
        Data: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac
        egestas ipsum, ac interdum diam. Integer quis nulla scelerisque, gravida
        ante eu, congue eros. Sed mollis metus sed ipsum faucibus, at cursus
        ligula lacinia. Nulla a orci mollis, scelerisque massa id, tristique
        magna. Aenean aliquet dapibus massa non pretium. Mauris accumsan
        consectetur porta. Nulla egestas lectus ac vehicula gravida. Sed tincidunt
        varius ante, ac dapibus dui vestibulum vel. Curabitur facilisis lectus
        urna, vel vestibulum lacus rhoncus nec. Suspendisse iaculis ligula
        vehicula consequat tincidunt. Cras varius lobortis ipsum, non porta purus
        tempor non. Duis vel varius massa, at pulvinar quam.
      `
    },
    groups: {
      title: "BJP Groups and how they reach voters",
      subtitle: "How BJP groups are organized",
      footer: `
        Data: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer ac
        egestas ipsum, ac interdum diam. Integer quis nulla scelerisque, gravida
        ante eu, congue eros. Sed mollis metus sed ipsum faucibus, at cursus
        ligula lacinia. Nulla a orci mollis, scelerisque massa id, tristique
        magna. Aenean aliquet dapibus massa non pretium. Mauris accumsan
        consectetur porta. Nulla egestas lectus ac vehicula gravida. Sed tincidunt
        varius ante, ac dapibus dui vestibulum vel. Curabitur facilisis lectus
        urna, vel vestibulum lacus rhoncus nec. Suspendisse iaculis ligula
        vehicula consequat tincidunt. Cras varius lobortis ipsum, non porta purus
        tempor non. Duis vel varius massa, at pulvinar quam.
      `
    },
    error: { title: "", subtitle: "", footer: "" }
  }, r = o[i] || o.error;
  let l;
  function s() {
    l = this.clientWidth, n(0, l);
  }
  return [l, i, r, s];
}
class $d extends ae {
  constructor(t) {
    super(), ne(this, t, Xd, Qd, ee, {});
  }
}
new $d({
  target: document.getElementById("app")
});
