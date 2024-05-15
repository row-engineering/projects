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
function H() {
}
const Ho = (e) => e;
function Yo(e, t) {
  for (const n in t)
    e[n] = t[n];
  return e;
}
function qo(e) {
  return e();
}
function ir() {
  return /* @__PURE__ */ Object.create(null);
}
function Te(e) {
  e.forEach(qo);
}
function In(e) {
  return typeof e == "function";
}
function ae(e, t) {
  return e != e ? t == t : e !== t || e && typeof e == "object" || typeof e == "function";
}
function jl(e) {
  return Object.keys(e).length === 0;
}
function Zo(e, ...t) {
  if (e == null)
    return H;
  const n = e.subscribe(...t);
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
function w(e, t, n) {
  e.$$.on_destroy.push(Zo(t, n));
}
function Be(e, t, n, a) {
  if (e) {
    const i = Ko(e, t, n, a);
    return e[0](i);
  }
}
function Ko(e, t, n, a) {
  return e[1] && a ? Yo(n.ctx.slice(), e[1](a(t))) : n.ctx;
}
function Ue(e, t, n, a) {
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
function Pe(e, t, n, a, i, o) {
  if (i) {
    const r = Ko(t, n, a, o);
    e.p(r, i);
  }
}
function Je(e) {
  if (e.ctx.length > 32) {
    const t = [], n = e.ctx.length / 32;
    for (let a = 0; a < n; a++)
      t[a] = -1;
    return t;
  }
  return -1;
}
function W(e, t, n) {
  return e.set(n), t;
}
const Qo = typeof window < "u";
let xl = Qo ? () => window.performance.now() : () => Date.now(), Ri = Qo ? (e) => requestAnimationFrame(e) : H;
const kt = /* @__PURE__ */ new Set();
function Xo(e) {
  kt.forEach((t) => {
    t.c(e) || (kt.delete(t), t.f());
  }), kt.size !== 0 && Ri(Xo);
}
function zl(e) {
  let t;
  return kt.size === 0 && Ri(Xo), {
    promise: new Promise((n) => {
      kt.add(t = { c: e, f: n });
    }),
    abort() {
      kt.delete(t);
    }
  };
}
const $o = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : global;
"WeakMap" in $o;
function E(e, t) {
  e.appendChild(t);
}
function el(e) {
  if (!e)
    return document;
  const t = e.getRootNode ? e.getRootNode() : e.ownerDocument;
  return t && t.host ? t : e.ownerDocument;
}
function Ol(e) {
  const t = j("style");
  return Wl(el(e), t), t.sheet;
}
function Wl(e, t) {
  return E(e.head || e, t), t.sheet;
}
function A(e, t, n) {
  e.insertBefore(t, n || null);
}
function L(e) {
  e.parentNode && e.parentNode.removeChild(e);
}
function be(e, t) {
  for (let n = 0; n < e.length; n += 1)
    e[n] && e[n].d(t);
}
function j(e) {
  return document.createElement(e);
}
function X(e) {
  return document.createElementNS("http://www.w3.org/2000/svg", e);
}
function he(e) {
  return document.createTextNode(e);
}
function Z() {
  return he(" ");
}
function Re() {
  return he("");
}
function Me(e, t, n, a) {
  return e.addEventListener(t, n, a), () => e.removeEventListener(t, n, a);
}
function h(e, t, n) {
  n == null ? e.removeAttribute(t) : e.getAttribute(t) !== n && e.setAttribute(t, n);
}
const Hl = ["width", "height"];
function rr(e, t) {
  const n = Object.getOwnPropertyDescriptors(e.__proto__);
  for (const a in t)
    t[a] == null ? e.removeAttribute(a) : a === "style" ? e.style.cssText = t[a] : a === "__value" ? e.value = e[a] = t[a] : n[a] && n[a].set && Hl.indexOf(a) === -1 ? e[a] = t[a] : h(e, a, t[a]);
}
function Yl(e) {
  return Array.from(e.childNodes);
}
function Oe(e, t) {
  t = "" + t, e.data !== t && (e.data = t);
}
function S(e, t, n, a) {
  n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n, a ? "important" : "");
}
let ba;
function ql() {
  if (ba === void 0) {
    ba = !1;
    try {
      typeof window < "u" && window.parent && window.parent.document;
    } catch {
      ba = !0;
    }
  }
  return ba;
}
function Ha(e, t) {
  getComputedStyle(e).position === "static" && (e.style.position = "relative");
  const a = j("iframe");
  a.setAttribute("style", "display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;"), a.setAttribute("aria-hidden", "true"), a.tabIndex = -1;
  const i = ql();
  let o;
  return i ? (a.src = "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>", o = Me(window, "message", (r) => {
    r.source === a.contentWindow && t();
  })) : (a.src = "about:blank", a.onload = () => {
    o = Me(a.contentWindow, "resize", t), t();
  }), E(e, a), () => {
    (i || o && a.contentWindow) && o(), L(a);
  };
}
function La(e, t, n) {
  e.classList[n ? "add" : "remove"](t);
}
function Zl(e, t, { bubbles: n = !1, cancelable: a = !1 } = {}) {
  const i = document.createEvent("CustomEvent");
  return i.initCustomEvent(e, n, a, t), i;
}
class Kl {
  constructor(t = !1) {
    this.is_svg = !1, this.is_svg = t, this.e = this.n = null;
  }
  c(t) {
    this.h(t);
  }
  m(t, n, a = null) {
    this.e || (this.is_svg ? this.e = X(n.nodeName) : this.e = j(n.nodeType === 11 ? "TEMPLATE" : n.nodeName), this.t = n.tagName !== "TEMPLATE" ? n : n.content, this.c(t)), this.i(a);
  }
  h(t) {
    this.e.innerHTML = t, this.n = Array.from(this.e.nodeName === "TEMPLATE" ? this.e.content.childNodes : this.e.childNodes);
  }
  i(t) {
    for (let n = 0; n < this.n.length; n += 1)
      A(this.t, this.n[n], t);
  }
  p(t) {
    this.d(), this.h(t), this.i(this.a);
  }
  d() {
    this.n.forEach(L);
  }
}
const Aa = /* @__PURE__ */ new Map();
let Ea = 0;
function Ql(e) {
  let t = 5381, n = e.length;
  for (; n--; )
    t = (t << 5) - t ^ e.charCodeAt(n);
  return t >>> 0;
}
function Xl(e, t) {
  const n = { stylesheet: Ol(t), rules: {} };
  return Aa.set(e, n), n;
}
function or(e, t, n, a, i, o, r, l = 0) {
  const u = 16.666 / a;
  let s = `{
`;
  for (let p = 0; p <= 1; p += u) {
    const N = t + (n - t) * o(p);
    s += p * 100 + `%{${r(N, 1 - N)}}
`;
  }
  const c = s + `100% {${r(n, 1 - n)}}
}`, f = `__svelte_${Ql(c)}_${l}`, m = el(e), { stylesheet: g, rules: y } = Aa.get(m) || Xl(m, e);
  y[f] || (y[f] = !0, g.insertRule(`@keyframes ${f} ${c}`, g.cssRules.length));
  const _ = e.style.animation || "";
  return e.style.animation = `${_ ? `${_}, ` : ""}${f} ${a}ms linear ${i}ms 1 both`, Ea += 1, f;
}
function $l(e, t) {
  const n = (e.style.animation || "").split(", "), a = n.filter(
    t ? (o) => o.indexOf(t) < 0 : (o) => o.indexOf("__svelte") === -1
    // remove all Svelte animations
  ), i = n.length - a.length;
  i && (e.style.animation = a.join(", "), Ea -= i, Ea || es());
}
function es() {
  Ri(() => {
    Ea || (Aa.forEach((e) => {
      const { ownerNode: t } = e.stylesheet;
      t && L(t);
    }), Aa.clear());
  });
}
let bn;
function yn(e) {
  bn = e;
}
function Li() {
  if (!bn)
    throw new Error("Function called outside component initialization");
  return bn;
}
function Cn(e) {
  Li().$$.on_mount.push(e);
}
function ts(e, t) {
  return Li().$$.context.set(e, t), t;
}
function Ke(e) {
  return Li().$$.context.get(e);
}
const vt = [], ze = [];
let Tt = [];
const lr = [], ns = /* @__PURE__ */ Promise.resolve();
let Ci = !1;
function as() {
  Ci || (Ci = !0, ns.then(tl));
}
function ke(e) {
  Tt.push(e);
}
const gi = /* @__PURE__ */ new Set();
let Ct = 0;
function tl() {
  if (Ct !== 0)
    return;
  const e = bn;
  do {
    try {
      for (; Ct < vt.length; ) {
        const t = vt[Ct];
        Ct++, yn(t), is(t.$$);
      }
    } catch (t) {
      throw vt.length = 0, Ct = 0, t;
    }
    for (yn(null), vt.length = 0, Ct = 0; ze.length; )
      ze.pop()();
    for (let t = 0; t < Tt.length; t += 1) {
      const n = Tt[t];
      gi.has(n) || (gi.add(n), n());
    }
    Tt.length = 0;
  } while (vt.length);
  for (; lr.length; )
    lr.pop()();
  Ci = !1, gi.clear(), yn(e);
}
function is(e) {
  if (e.fragment !== null) {
    e.update(), Te(e.before_update);
    const t = e.dirty;
    e.dirty = [-1], e.fragment && e.fragment.p(e.ctx, t), e.after_update.forEach(ke);
  }
}
function rs(e) {
  const t = [], n = [];
  Tt.forEach((a) => e.indexOf(a) === -1 ? t.push(a) : n.push(a)), n.forEach((a) => a()), Tt = t;
}
let cn;
function os() {
  return cn || (cn = Promise.resolve(), cn.then(() => {
    cn = null;
  })), cn;
}
function hi(e, t, n) {
  e.dispatchEvent(Zl(`${t ? "intro" : "outro"}${n}`));
}
const Ta = /* @__PURE__ */ new Set();
let Ee;
function wn() {
  Ee = {
    r: 0,
    c: [],
    p: Ee
    // parent group
  };
}
function Mn() {
  Ee.r || Te(Ee.c), Ee = Ee.p;
}
function G(e, t) {
  e && e.i && (Ta.delete(e), e.i(t));
}
function x(e, t, n, a) {
  if (e && e.o) {
    if (Ta.has(e))
      return;
    Ta.add(e), Ee.c.push(() => {
      Ta.delete(e), a && (n && e.d(1), a());
    }), e.o(t);
  } else
    a && a();
}
const ls = { duration: 0 };
function Ba(e, t, n, a) {
  const i = { direction: "both" };
  let o = t(e, n, i), r = a ? 0 : 1, l = null, u = null, s = null;
  function c() {
    s && $l(e, s);
  }
  function f(g, y) {
    const _ = g.b - r;
    return y *= Math.abs(_), {
      a: r,
      b: g.b,
      d: _,
      duration: y,
      start: g.start,
      end: g.start + y,
      group: g.group
    };
  }
  function m(g) {
    const { delay: y = 0, duration: _ = 300, easing: p = Ho, tick: N = H, css: C } = o || ls, M = {
      start: xl() + y,
      b: g
    };
    g || (M.group = Ee, Ee.r += 1), l || u ? u = M : (C && (c(), s = or(e, r, g, _, y, p, C)), g && N(0, 1), l = f(M, _), ke(() => hi(e, g, "start")), zl((v) => {
      if (u && v > u.start && (l = f(u, _), u = null, hi(e, l.b, "start"), C && (c(), s = or(e, r, l.b, l.duration, 0, p, o.css))), l) {
        if (v >= l.end)
          N(r = l.b, 1 - r), hi(e, l.b, "end"), u || (l.b ? c() : --l.group.r || Te(l.group.c)), l = null;
        else if (v >= l.start) {
          const U = v - l.start;
          r = l.a + l.d * p(U / l.duration), N(r, 1 - r);
        }
      }
      return !!(l || u);
    }));
  }
  return {
    run(g) {
      In(o) ? os().then(() => {
        o = o(i), m(g);
      }) : m(g);
    },
    end() {
      c(), l = u = null;
    }
  };
}
function nl(e, t) {
  e.d(1), t.delete(e.key);
}
function al(e, t, n, a, i, o, r, l, u, s, c, f) {
  let m = e.length, g = o.length, y = m;
  const _ = {};
  for (; y--; )
    _[e[y].key] = y;
  const p = [], N = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), M = [];
  for (y = g; y--; ) {
    const I = f(i, o, y), F = n(I);
    let B = r.get(F);
    B ? a && M.push(() => B.p(I, t)) : (B = s(F, I), B.c()), N.set(F, p[y] = B), F in _ && C.set(F, Math.abs(y - _[F]));
  }
  const v = /* @__PURE__ */ new Set(), U = /* @__PURE__ */ new Set();
  function b(I) {
    G(I, 1), I.m(l, c), r.set(I.key, I), c = I.first, g--;
  }
  for (; m && g; ) {
    const I = p[g - 1], F = e[m - 1], B = I.key, T = F.key;
    I === F ? (c = I.first, m--, g--) : N.has(T) ? !r.has(B) || v.has(B) ? b(I) : U.has(T) ? m-- : C.get(B) > C.get(T) ? (U.add(B), b(I)) : (v.add(T), m--) : (u(F, r), m--);
  }
  for (; m--; ) {
    const I = e[m];
    N.has(I.key) || u(I, r);
  }
  for (; g; )
    b(p[g - 1]);
  return Te(M), p;
}
function ss(e, t) {
  const n = {}, a = {}, i = { $$scope: 1 };
  let o = e.length;
  for (; o--; ) {
    const r = e[o], l = t[o];
    if (l) {
      for (const u in r)
        u in l || (a[u] = 1);
      for (const u in l)
        i[u] || (n[u] = l[u], i[u] = 1);
      e[o] = l;
    } else
      for (const u in r)
        i[u] = 1;
  }
  for (const r in a)
    r in n || (n[r] = void 0);
  return n;
}
const us = [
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
[...us];
function ne(e) {
  e && e.c();
}
function ee(e, t, n, a) {
  const { fragment: i, after_update: o } = e.$$;
  i && i.m(t, n), a || ke(() => {
    const r = e.$$.on_mount.map(qo).filter(In);
    e.$$.on_destroy ? e.$$.on_destroy.push(...r) : Te(r), e.$$.on_mount = [];
  }), o.forEach(ke);
}
function te(e, t) {
  const n = e.$$;
  n.fragment !== null && (rs(n.after_update), Te(n.on_destroy), n.fragment && n.fragment.d(t), n.on_destroy = n.fragment = null, n.ctx = []);
}
function cs(e, t) {
  e.$$.dirty[0] === -1 && (vt.push(e), as(), e.$$.dirty.fill(0)), e.$$.dirty[t / 31 | 0] |= 1 << t % 31;
}
function ie(e, t, n, a, i, o, r, l = [-1]) {
  const u = bn;
  yn(e);
  const s = e.$$ = {
    fragment: null,
    ctx: [],
    // state
    props: o,
    update: H,
    not_equal: i,
    bound: ir(),
    // lifecycle
    on_mount: [],
    on_destroy: [],
    on_disconnect: [],
    before_update: [],
    after_update: [],
    context: new Map(t.context || (u ? u.$$.context : [])),
    // everything else
    callbacks: ir(),
    dirty: l,
    skip_bound: !1,
    root: t.target || u.$$.root
  };
  r && r(s.root);
  let c = !1;
  if (s.ctx = n ? n(e, t.props || {}, (f, m, ...g) => {
    const y = g.length ? g[0] : m;
    return s.ctx && i(s.ctx[f], s.ctx[f] = y) && (!s.skip_bound && s.bound[f] && s.bound[f](y), c && cs(e, f)), m;
  }) : [], s.update(), c = !0, Te(s.before_update), s.fragment = a ? a(s.ctx) : !1, t.target) {
    if (t.hydrate) {
      const f = Yl(t.target);
      s.fragment && s.fragment.l(f), f.forEach(L);
    } else
      s.fragment && s.fragment.c();
    t.intro && G(e.$$.fragment), ee(e, t.target, t.anchor, t.customElement), tl();
  }
  yn(u);
}
class re {
  $destroy() {
    te(this, 1), this.$destroy = H;
  }
  $on(t, n) {
    if (!In(n))
      return H;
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
var _a = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function fs(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var ds = "Expected a function", sr = 0 / 0, ms = "[object Symbol]", gs = /^\s+|\s+$/g, hs = /^[-+]0x[0-9a-f]+$/i, ys = /^0b[01]+$/i, ps = /^0o[0-7]+$/i, bs = parseInt, _s = typeof _a == "object" && _a && _a.Object === Object && _a, Ns = typeof self == "object" && self && self.Object === Object && self, Ds = _s || Ns || Function("return this")(), Ss = Object.prototype, Is = Ss.toString, Cs = Math.max, ws = Math.min, yi = function() {
  return Ds.Date.now();
};
function Ms(e, t, n) {
  var a, i, o, r, l, u, s = 0, c = !1, f = !1, m = !0;
  if (typeof e != "function")
    throw new TypeError(ds);
  t = ur(t) || 0, wi(n) && (c = !!n.leading, f = "maxWait" in n, o = f ? Cs(ur(n.maxWait) || 0, t) : o, m = "trailing" in n ? !!n.trailing : m);
  function g(b) {
    var I = a, F = i;
    return a = i = void 0, s = b, r = e.apply(F, I), r;
  }
  function y(b) {
    return s = b, l = setTimeout(N, t), c ? g(b) : r;
  }
  function _(b) {
    var I = b - u, F = b - s, B = t - I;
    return f ? ws(B, o - F) : B;
  }
  function p(b) {
    var I = b - u, F = b - s;
    return u === void 0 || I >= t || I < 0 || f && F >= o;
  }
  function N() {
    var b = yi();
    if (p(b))
      return C(b);
    l = setTimeout(N, _(b));
  }
  function C(b) {
    return l = void 0, m && a ? g(b) : (a = i = void 0, r);
  }
  function M() {
    l !== void 0 && clearTimeout(l), s = 0, a = u = i = l = void 0;
  }
  function v() {
    return l === void 0 ? r : C(yi());
  }
  function U() {
    var b = yi(), I = p(b);
    if (a = arguments, i = this, u = b, I) {
      if (l === void 0)
        return y(u);
      if (f)
        return l = setTimeout(N, t), g(u);
    }
    return l === void 0 && (l = setTimeout(N, t)), r;
  }
  return U.cancel = M, U.flush = v, U;
}
function wi(e) {
  var t = typeof e;
  return !!e && (t == "object" || t == "function");
}
function vs(e) {
  return !!e && typeof e == "object";
}
function ks(e) {
  return typeof e == "symbol" || vs(e) && Is.call(e) == ms;
}
function ur(e) {
  if (typeof e == "number")
    return e;
  if (ks(e))
    return sr;
  if (wi(e)) {
    var t = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = wi(t) ? t + "" : t;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = e.replace(gs, "");
  var n = ys.test(e);
  return n || ps.test(e) ? bs(e.slice(2), n ? 2 : 8) : hs.test(e) ? sr : +e;
}
var Ts = Ms;
const cr = /* @__PURE__ */ fs(Ts), wt = [];
function Rs(e, t) {
  return {
    subscribe: V(e, t).subscribe
  };
}
function V(e, t = H) {
  let n;
  const a = /* @__PURE__ */ new Set();
  function i(l) {
    if (ae(e, l) && (e = l, n)) {
      const u = !wt.length;
      for (const s of a)
        s[1](), wt.push(s, e);
      if (u) {
        for (let s = 0; s < wt.length; s += 2)
          wt[s][0](wt[s + 1]);
        wt.length = 0;
      }
    }
  }
  function o(l) {
    i(l(e));
  }
  function r(l, u = H) {
    const s = [l, u];
    return a.add(s), a.size === 1 && (n = t(i) || H), l(e), () => {
      a.delete(s), a.size === 0 && n && (n(), n = null);
    };
  }
  return { set: i, update: o, subscribe: r };
}
function $(e, t, n) {
  const a = !Array.isArray(e), i = a ? [e] : e, o = t.length < 2;
  return Rs(n, (r) => {
    let l = !1;
    const u = [];
    let s = 0, c = H;
    const f = () => {
      if (s)
        return;
      c();
      const g = t(a ? u[0] : u, r);
      o ? r(g) : c = In(g) ? g : H;
    }, m = i.map((g, y) => Zo(g, (_) => {
      u[y] = _, s &= ~(1 << y), l && f();
    }, () => {
      s |= 1 << y;
    }));
    return l = !0, f(), function() {
      Te(m), c(), l = !1;
    };
  });
}
const Ls = V(!1), As = V(!1), Es = V(!1);
V(null);
V(!1);
V(null);
const { window: Bs } = $o;
function Us(e) {
  let t, n;
  return {
    c: H,
    m(a, i) {
      t || (n = Me(Bs, "resize", function() {
        In(cr(
          /*onResize*/
          e[1],
          /*debounceDur*/
          e[0]
        )) && cr(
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
    i: H,
    o: H,
    d(a) {
      t = !1, n();
    }
  };
}
function Ps(e, t, n) {
  let { debounceDur: a = 50 } = t, i;
  function o() {
    let l = parent !== window, u = null;
    return l && (u = document.referrer, Es.set(!0)), u;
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
class Js extends re {
  constructor(t) {
    super(), ie(this, t, Ps, Us, ae, { debounceDur: 0 });
  }
}
function Gs(e) {
  return Cn(() => {
    const t = new URLSearchParams(window.location.search).get("fallbacks"), n = new URLSearchParams(window.location.search).get("animated"), a = document.getElementsByClassName("chart-container")[0];
    t && (document.body.classList.add("fallbacks"), a.classList.add("fallbacks"), Ls.set(!0)), n && (a.classList.add("fallbacks"), As.set(!0));
  }), [];
}
class Fs extends re {
  constructor(t) {
    super(), ie(this, t, Gs, null, ae, {});
  }
}
const fr = [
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
    "Display Name": "Banjar Assembly Teen Koti Saraj",
    Notes: "",
    Category: "Assembly Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:assembly, topic:internal",
    "Starting Name": "विधानसभा मंडी 17 समितियाँ - लोकसभा चुनाव 2024",
    parentJID: "120363027764932395@g.us",
    id: "120363142681241288@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Balh Wing Schedule Caste ",
    Notes: "",
    Category: "Assembly Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:assembly, topic:internal",
    "Starting Name": "विधानसभा मंडी 17 समितियाँ - लोकसभा चुनाव 2024",
    parentJID: "120363027764932395@g.us",
    id: "120363142681241288@g.us",
    "Is Community": "FALSE",
    "Is Group": "TRUE"
  },
  {
    "Display Name": "Assembly Mandi 17 Committees - Lok Sabha Elections 2024",
    Notes: "",
    Category: "Parliamentary Constituency Level",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:assembly, topic:internal",
    "Starting Name": "विधानसभा मंडी 17 समितियाँ - लोकसभा चुनाव 2024",
    parentJID: "120363027764932395@g.us",
    id: "120363142681241288@g.us",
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
    "Display Name": "Booth President-Assembly Constituency Mandi HP-33, BA-117",
    Notes: "",
    Category: "Booth",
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
    Category: "Booth",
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
    Category: "Booth",
    Labelled: "category:unjoined, location:hp-mandi, political-party:bjp, level:booth, level:assembly",
    "Starting Name": "बूथ लेवल एजेंट-विधानसभा क्षेत्र मंडी HP-33, BLA-117",
    parentJID: "120363027764932395@g.us",
    id: "anon.Ky4eOzhpSrfLkmkUNODGGPkunu2KOpI6ZjhaS0Rmwhs.v001@g.us",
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
function Ua(e, { delay: t = 0, duration: n = 400, easing: a = Ho } = {}) {
  const i = +getComputedStyle(e).opacity;
  return {
    delay: t,
    duration: n,
    easing: a,
    css: (o) => `opacity: ${o * i}`
  };
}
function Vs(e) {
  let t, n, a, i;
  const o = (
    /*#slots*/
    e[7].default
  ), r = Be(
    o,
    e,
    /*$$scope*/
    e[6],
    null
  );
  let l = [
    { class: "message-card" },
    /*dataAttrs*/
    e[2]
  ], u = {};
  for (let s = 0; s < l.length; s += 1)
    u = Yo(u, l[s]);
  return {
    c() {
      t = j("div"), r && r.c(), rr(t, u), ke(() => (
        /*div_elementresize_handler*/
        e[8].call(t)
      )), S(
        t,
        "top",
        /*top*/
        e[0] + "px"
      ), S(
        t,
        "left",
        /*left*/
        e[1] + "px"
      ), S(
        t,
        "transform",
        /*offsetDirection*/
        e[4] === "right" ? "translateX(-100%)" : ""
      ), La(t, "svelte-phpfob", !0);
    },
    m(s, c) {
      A(s, t, c), r && r.m(t, null), n = Ha(
        t,
        /*div_elementresize_handler*/
        e[8].bind(t)
      ), i = !0;
    },
    p(s, [c]) {
      r && r.p && (!i || c & /*$$scope*/
      64) && Pe(
        r,
        o,
        s,
        /*$$scope*/
        s[6],
        i ? Ue(
          o,
          /*$$scope*/
          s[6],
          c,
          null
        ) : Je(
          /*$$scope*/
          s[6]
        ),
        null
      ), rr(t, u = ss(l, [{ class: "message-card" }, c & /*dataAttrs*/
      4 && /*dataAttrs*/
      s[2]])), S(
        t,
        "top",
        /*top*/
        s[0] + "px"
      ), S(
        t,
        "left",
        /*left*/
        s[1] + "px"
      ), S(
        t,
        "transform",
        /*offsetDirection*/
        s[4] === "right" ? "translateX(-100%)" : ""
      ), La(t, "svelte-phpfob", !0);
    },
    i(s) {
      i || (G(r, s), ke(() => {
        i && (a || (a = Ba(t, Ua, { duration: 150 }, !0)), a.run(1));
      }), i = !0);
    },
    o(s) {
      x(r, s), a || (a = Ba(t, Ua, { duration: 150 }, !1)), a.run(0), i = !1;
    },
    d(s) {
      s && L(t), r && r.d(s), n(), s && a && a.end();
    }
  };
}
function js(e, t, n) {
  let a, { $$slots: i = {}, $$scope: o } = t, { top: r = 0 } = t, { left: l = 0 } = t, { dataAttrs: u = {} } = t, { chartWidth: s } = t, c;
  function f() {
    c = this.clientWidth, n(3, c);
  }
  return e.$$set = (m) => {
    "top" in m && n(0, r = m.top), "left" in m && n(1, l = m.left), "dataAttrs" in m && n(2, u = m.dataAttrs), "chartWidth" in m && n(5, s = m.chartWidth), "$$scope" in m && n(6, o = m.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*width, left, chartWidth*/
    42 && n(4, a = c + l > s ? "right" : "left");
  }, [
    r,
    l,
    u,
    c,
    a,
    s,
    o,
    i,
    f
  ];
}
class xs extends re {
  constructor(t) {
    super(), ie(this, t, js, Vs, ae, {
      top: 0,
      left: 1,
      dataAttrs: 2,
      chartWidth: 5
    });
  }
}
function zs(e) {
  let t, n, a, i, o, r, l, u;
  return {
    c() {
      t = X("svg"), n = X("g"), a = X("path"), i = X("path"), o = X("path"), r = X("path"), l = X("path"), u = X("path"), h(a, "class", "group-icon-path svelte-nti5ym"), h(a, "d", `M369.5,368.9c0,72.1,58.7,130.8,130.8,130.8S631,441,631,368.9c0-72.1-58.7-130.8-130.8-130.8
		S369.5,296.8,369.5,368.9z`), h(i, "class", "group-icon-path svelte-nti5ym"), h(i, "d", `M500.3,513.4C371.1,513.4,266,618.5,266,747.7c0,8.2,6.7,14.9,14.9,14.9h438.8c0.1,0,0.2,0,0.3,0
		c8.2,0,14.9-6.6,14.9-14.9c0-1-0.1-2.1-0.3-3.1C732.8,616.9,628.4,513.4,500.3,513.4z`), h(o, "class", "group-icon-path svelte-nti5ym"), h(o, "d", `M668.4,427.3c0,62.2,50.6,112.9,112.9,112.9c62.2,0,112.9-50.6,112.9-112.9s-50.6-112.9-112.9-112.9
		S668.4,365.1,668.4,427.3z`), h(r, "class", "group-icon-path svelte-nti5ym"), h(r, "d", `M781.3,547.3c-27.9,0-54.8,5.6-80.1,16.7c-4.3,1.9-7.5,5.7-8.5,10.2c-1.1,4.6,0.1,9.4,3.2,13
		c35,41.2,54.3,93.6,54.3,147.7c0,4-0.1,8.1-0.3,12c-0.2,4.1,1.2,8.1,4,11c2.8,3,6.7,4.6,10.8,4.6h202.3c8.2,0,14.9-6.6,14.9-14.9
		C981.7,637.2,891.8,547.3,781.3,547.3z`), h(l, "class", "group-icon-path svelte-nti5ym"), h(l, "d", `M219.2,540.2c62.3,0,112.9-50.6,112.9-112.9s-50.6-112.9-112.9-112.9S106.3,365,106.3,427.3
		S157,540.2,219.2,540.2z`), h(u, "class", "group-icon-path svelte-nti5ym"), h(u, "d", `M304.7,587.2c3-3.6,4.2-8.4,3.1-13c-1.1-4.6-4.2-8.4-8.5-10.2c-25.3-11.1-52.2-16.7-80.1-16.7
		c-110.6,0-200.5,89.9-200.5,200.4c0,8.2,6.7,14.9,14.9,14.9h202.3c4.1,0,8-1.7,10.8-4.6c2.8-3,4.3-7,4-11.1c-0.2-4-0.3-7.9-0.3-12
		C250.4,680.8,269.7,628.3,304.7,587.2z`), h(t, "version", "1.1"), h(t, "id", "Layer_1"), h(t, "xmlns", "http://www.w3.org/2000/svg"), h(t, "xmlns:xlink", "http://www.w3.org/1999/xlink"), h(t, "x", "0px"), h(t, "y", "0px"), h(t, "viewBox", "0 0 1000 1000"), S(t, "enable-background", "new 0 0 1000 1000"), h(t, "xml:space", "preserve"), h(
        t,
        "height",
        /*height*/
        e[0]
      );
    },
    m(s, c) {
      A(s, t, c), E(t, n), E(n, a), E(n, i), E(n, o), E(n, r), E(n, l), E(n, u);
    },
    p(s, [c]) {
      c & /*height*/
      1 && h(
        t,
        "height",
        /*height*/
        s[0]
      );
    },
    i: H,
    o: H,
    d(s) {
      s && L(t);
    }
  };
}
function Os(e, t, n) {
  let { height: a = "1rem" } = t;
  return e.$$set = (i) => {
    "height" in i && n(0, a = i.height);
  }, [a];
}
class Ws extends re {
  constructor(t) {
    super(), ie(this, t, Os, zs, ae, { height: 0 });
  }
}
function pn(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Hs(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function il(e) {
  let t, n, a;
  e.length !== 2 ? (t = pn, n = (l, u) => pn(e(l), u), a = (l, u) => e(l) - u) : (t = e === pn || e === Hs ? e : Ys, n = e, a = e);
  function i(l, u, s = 0, c = l.length) {
    if (s < c) {
      if (t(u, u) !== 0)
        return c;
      do {
        const f = s + c >>> 1;
        n(l[f], u) < 0 ? s = f + 1 : c = f;
      } while (s < c);
    }
    return s;
  }
  function o(l, u, s = 0, c = l.length) {
    if (s < c) {
      if (t(u, u) !== 0)
        return c;
      do {
        const f = s + c >>> 1;
        n(l[f], u) <= 0 ? s = f + 1 : c = f;
      } while (s < c);
    }
    return s;
  }
  function r(l, u, s = 0, c = l.length) {
    const f = i(l, u, s, c - 1);
    return f > s && a(l[f - 1], u) > -a(l[f], u) ? f - 1 : f;
  }
  return { left: i, center: r, right: o };
}
function Ys() {
  return 0;
}
function qs(e) {
  return e === null ? NaN : +e;
}
const Zs = il(pn), Ks = Zs.right;
il(qs).center;
const Qs = Ks;
class dr extends Map {
  constructor(t, n = ll) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null)
      for (const [a, i] of t)
        this.set(a, i);
  }
  get(t) {
    return super.get(Mi(this, t));
  }
  has(t) {
    return super.has(Mi(this, t));
  }
  set(t, n) {
    return super.set(rl(this, t), n);
  }
  delete(t) {
    return super.delete(ol(this, t));
  }
}
class Xs extends Set {
  constructor(t, n = ll) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null)
      for (const a of t)
        this.add(a);
  }
  has(t) {
    return super.has(Mi(this, t));
  }
  add(t) {
    return super.add(rl(this, t));
  }
  delete(t) {
    return super.delete(ol(this, t));
  }
}
function Mi({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) ? e.get(a) : n;
}
function rl({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) ? e.get(a) : (e.set(a, n), n);
}
function ol({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) && (n = e.get(a), e.delete(a)), n;
}
function ll(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
const $s = Math.sqrt(50), eu = Math.sqrt(10), tu = Math.sqrt(2);
function Pa(e, t, n) {
  const a = (t - e) / Math.max(0, n), i = Math.floor(Math.log10(a)), o = a / Math.pow(10, i), r = o >= $s ? 10 : o >= eu ? 5 : o >= tu ? 2 : 1;
  let l, u, s;
  return i < 0 ? (s = Math.pow(10, -i) / r, l = Math.round(e * s), u = Math.round(t * s), l / s < e && ++l, u / s > t && --u, s = -s) : (s = Math.pow(10, i) * r, l = Math.round(e / s), u = Math.round(t / s), l * s < e && ++l, u * s > t && --u), u < l && 0.5 <= n && n < 2 ? Pa(e, t, n * 2) : [l, u, s];
}
function nu(e, t, n) {
  if (t = +t, e = +e, n = +n, !(n > 0))
    return [];
  if (e === t)
    return [e];
  const a = t < e, [i, o, r] = a ? Pa(t, e, n) : Pa(e, t, n);
  if (!(o >= i))
    return [];
  const l = o - i + 1, u = new Array(l);
  if (a)
    if (r < 0)
      for (let s = 0; s < l; ++s)
        u[s] = (o - s) / -r;
    else
      for (let s = 0; s < l; ++s)
        u[s] = (o - s) * r;
  else if (r < 0)
    for (let s = 0; s < l; ++s)
      u[s] = (i + s) / -r;
  else
    for (let s = 0; s < l; ++s)
      u[s] = (i + s) * r;
  return u;
}
function vi(e, t, n) {
  return t = +t, e = +e, n = +n, Pa(e, t, n)[2];
}
function au(e, t, n) {
  t = +t, e = +e, n = +n;
  const a = t < e, i = a ? vi(t, e, n) : vi(e, t, n);
  return (a ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function iu(e, t, n) {
  e = +e, t = +t, n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
  for (var a = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, o = new Array(i); ++a < i; )
    o[a] = e + a * n;
  return o;
}
function mr(e, t, n) {
  const a = e.slice();
  return a[26] = t[n][0], a[27] = t[n][1], a;
}
function gr(e, t, n) {
  const a = e.slice();
  return a[30] = t[n], a[32] = n, a;
}
function hr(e, t, n) {
  const a = e.slice();
  return a[33] = t[n], a;
}
function yr(e, t, n) {
  const a = e.slice();
  return a[8] = t[n], a;
}
function pr(e, t, n) {
  const a = e.slice();
  return a[38] = t[n], a;
}
function br(e) {
  let t, n, a, i, o, r;
  function l(...f) {
    return (
      /*func*/
      e[12](
        /*group*/
        e[38],
        ...f
      )
    );
  }
  function u(...f) {
    return (
      /*func_1*/
      e[13](
        /*group*/
        e[38],
        ...f
      )
    );
  }
  function s() {
    return (
      /*focus_handler*/
      e[14](
        /*group*/
        e[38]
      )
    );
  }
  function c() {
    return (
      /*mouseenter_handler*/
      e[15](
        /*group*/
        e[38]
      )
    );
  }
  return {
    c() {
      t = j("button"), h(t, "class", n = "group " + /*selectedGroup*/
      (e[0] === /*group*/
      e[38] && "active" || "") + " svelte-casufp"), h(
        t,
        "id",
        /*group*/
        e[38].id
      ), h(
        t,
        "data-category-label",
        /*grouping*/
        e[33].label
      ), h(
        t,
        "data-group",
        /*group*/
        e[38]["Display Name"]
      ), h(
        t,
        "data-notes",
        /*group*/
        e[38].Notes
      ), h(
        t,
        "data-category",
        /*group*/
        e[38].Category
      ), h(
        t,
        "data-tags",
        /*group*/
        e[38].Labelled
      ), h(t, "data-on", a = /*onTags*/
      e[3].filter(l).length > 0), h(t, "data-on-community", i = /*onCommunities*/
      e[2].filter(u).length > 0), S(t, "pointer-events", "auto");
    },
    m(f, m) {
      A(f, t, m), o || (r = [
        Me(t, "click", su),
        Me(t, "focus", s),
        Me(t, "mouseenter", c)
      ], o = !0);
    },
    p(f, m) {
      e = f, m[0] & /*selectedGroup*/
      1 && n !== (n = "group " + /*selectedGroup*/
      (e[0] === /*group*/
      e[38] && "active" || "") + " svelte-casufp") && h(t, "class", n), m[0] & /*onTags*/
      8 && a !== (a = /*onTags*/
      e[3].filter(l).length > 0) && h(t, "data-on", a), m[0] & /*onCommunities*/
      4 && i !== (i = /*onCommunities*/
      e[2].filter(u).length > 0) && h(t, "data-on-community", i);
    },
    d(f) {
      f && L(t), o = !1, Te(r);
    }
  };
}
function _r(e) {
  let t, n = (
    /*groups*/
    e[8]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = br(pr(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Re();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      A(i, t, o);
    },
    p(i, o) {
      if (o[0] & /*selectedGroup, topLevel, onTags, onCommunities*/
      141) {
        n = /*groups*/
        i[8];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = pr(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = br(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      be(a, i), i && L(t);
    }
  };
}
function Nr(e) {
  let t, n, a = (
    /*grouping*/
    e[33].label + ""
  ), i, o, r, l, u = (
    /*grouping*/
    e[33].count + ""
  ), s, c, f, m, g, y, _, p = (
    /*grouping*/
    e[33].groups
  ), N = [];
  for (let C = 0; C < p.length; C += 1)
    N[C] = _r(yr(e, p, C));
  return {
    c() {
      t = j("section"), n = j("h3"), i = he(a), o = Z(), r = j("span"), l = he("("), s = he(u), c = he(")"), f = Z(), m = j("div");
      for (let C = 0; C < N.length; C += 1)
        N[C].c();
      g = Z(), h(r, "class", "svelte-casufp"), h(n, "class", "svelte-casufp"), h(m, "class", "group-hierarchy svelte-casufp"), h(
        t,
        "data-category",
        /*grouping*/
        e[33].categories.join(",")
      ), h(
        t,
        "data-category-label",
        /*grouping*/
        e[33].label
      ), h(t, "class", "svelte-casufp");
    },
    m(C, M) {
      A(C, t, M), E(t, n), E(n, i), E(n, o), E(n, r), E(r, l), E(r, s), E(r, c), E(t, f), E(t, m);
      for (let v = 0; v < N.length; v += 1)
        N[v] && N[v].m(m, null);
      E(t, g), y || (_ = [
        Me(
          n,
          "click",
          /*click_handler*/
          e[11]
        ),
        Me(n, "keydown", lu),
        Me(
          m,
          "mouseleave",
          /*mouseleave_handler*/
          e[16]
        )
      ], y = !0);
    },
    p(C, M) {
      if (M[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      141) {
        p = /*grouping*/
        C[33].groups;
        let v;
        for (v = 0; v < p.length; v += 1) {
          const U = yr(C, p, v);
          N[v] ? N[v].p(U, M) : (N[v] = _r(U), N[v].c(), N[v].m(m, null));
        }
        for (; v < N.length; v += 1)
          N[v].d(1);
        N.length = p.length;
      }
    },
    d(C) {
      C && L(t), be(N, C), y = !1, Te(_);
    }
  };
}
function Dr(e) {
  let t, n, a = (
    /*level*/
    e[30].heading + ""
  ), i, o, r, l, u = (
    /*level*/
    e[30].items
  ), s = [];
  for (let c = 0; c < u.length; c += 1)
    s[c] = Nr(hr(e, u, c));
  return {
    c() {
      t = j("div"), n = j("h2"), i = he(a), o = Z(), r = j("div");
      for (let c = 0; c < s.length; c += 1)
        s[c].c();
      l = Z(), h(n, "class", "level-heading svelte-casufp"), h(r, "class", "level svelte-casufp"), h(t, "class", "chart"), S(
        t,
        "margin-top",
        /*index*/
        e[32] === 0 ? "0" : "1.5rem"
      );
    },
    m(c, f) {
      A(c, t, f), E(t, n), E(n, i), E(t, o), E(t, r);
      for (let m = 0; m < s.length; m += 1)
        s[m] && s[m].m(r, null);
      E(t, l);
    },
    p(c, f) {
      if (f[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      141) {
        u = /*level*/
        c[30].items;
        let m;
        for (m = 0; m < u.length; m += 1) {
          const g = hr(c, u, m);
          s[m] ? s[m].p(g, f) : (s[m] = Nr(g), s[m].c(), s[m].m(r, null));
        }
        for (; m < s.length; m += 1)
          s[m].d(1);
        s.length = u.length;
      }
    },
    d(c) {
      c && L(t), be(s, c);
    }
  };
}
function Sr(e) {
  let t, n;
  return t = new xs({
    props: {
      chartWidth: (
        /*chartWidth*/
        e[1]
      ),
      top: (
        /*groupY*/
        e[6]
      ),
      left: (
        /*groupX*/
        e[5]
      ),
      dataAttrs: {
        "data-category-label": (
          /*selectedGroup*/
          e[0].categoryLabel
        )
      },
      $$slots: { default: [ru] },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    p(a, i) {
      const o = {};
      i[0] & /*chartWidth*/
      2 && (o.chartWidth = /*chartWidth*/
      a[1]), i[0] & /*groupY*/
      64 && (o.top = /*groupY*/
      a[6]), i[0] & /*groupX*/
      32 && (o.left = /*groupX*/
      a[5]), i[0] & /*selectedGroup*/
      1 && (o.dataAttrs = {
        "data-category-label": (
          /*selectedGroup*/
          a[0].categoryLabel
        )
      }), i[0] & /*selectedGroup*/
      1 | i[1] & /*$$scope*/
      1024 && (o.$$scope = { dirty: i, ctx: a }), t.$set(o);
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function Ir(e) {
  let t, n = (
    /*value*/
    e[27] + ""
  ), a, i;
  return {
    c() {
      t = j("p"), a = he(n), h(t, "data-key", i = /*key*/
      e[26]), h(t, "class", "svelte-casufp");
    },
    m(o, r) {
      A(o, t, r), E(t, a);
    },
    p(o, r) {
      r[0] & /*selectedGroup*/
      1 && n !== (n = /*value*/
      o[27] + "") && Oe(a, n), r[0] & /*selectedGroup*/
      1 && i !== (i = /*key*/
      o[26]) && h(t, "data-key", i);
    },
    d(o) {
      o && L(t);
    }
  };
}
function Cr(e) {
  let t = ["Display Name", "Notes"].includes(
    /*key*/
    e[26]
  ) && /*value*/
  e[27], n, a = t && Ir(e);
  return {
    c() {
      a && a.c(), n = Re();
    },
    m(i, o) {
      a && a.m(i, o), A(i, n, o);
    },
    p(i, o) {
      o[0] & /*selectedGroup*/
      1 && (t = ["Display Name", "Notes"].includes(
        /*key*/
        i[26]
      ) && /*value*/
      i[27]), t ? a ? a.p(i, o) : (a = Ir(i), a.c(), a.m(n.parentNode, n)) : a && (a.d(1), a = null);
    },
    d(i) {
      a && a.d(i), i && L(n);
    }
  };
}
function ru(e) {
  let t, n, a, i, o;
  n = new Ws({});
  let r = Object.entries(
    /*selectedGroup*/
    e[0]
  ), l = [];
  for (let u = 0; u < r.length; u += 1)
    l[u] = Cr(mr(e, r, u));
  return {
    c() {
      t = j("div"), ne(n.$$.fragment), a = Z(), i = j("div");
      for (let u = 0; u < l.length; u += 1)
        l[u].c();
      h(t, "class", "message-icon"), h(i, "class", "message-body");
    },
    m(u, s) {
      A(u, t, s), ee(n, t, null), A(u, a, s), A(u, i, s);
      for (let c = 0; c < l.length; c += 1)
        l[c] && l[c].m(i, null);
      o = !0;
    },
    p(u, s) {
      if (s[0] & /*selectedGroup*/
      1) {
        r = Object.entries(
          /*selectedGroup*/
          u[0]
        );
        let c;
        for (c = 0; c < r.length; c += 1) {
          const f = mr(u, r, c);
          l[c] ? l[c].p(f, s) : (l[c] = Cr(f), l[c].c(), l[c].m(i, null));
        }
        for (; c < l.length; c += 1)
          l[c].d(1);
        l.length = r.length;
      }
    },
    i(u) {
      o || (G(n.$$.fragment, u), o = !0);
    },
    o(u) {
      x(n.$$.fragment, u), o = !1;
    },
    d(u) {
      u && L(t), te(n), u && L(a), u && L(i), be(l, u);
    }
  };
}
function ou(e) {
  let t, n, a, i, o, r = (
    /*topLevel*/
    e[7]
  ), l = [];
  for (let s = 0; s < r.length; s += 1)
    l[s] = Dr(gr(e, r, s));
  let u = (
    /*hasSelectedGroup*/
    e[4] && Sr(e)
  );
  return {
    c() {
      t = j("div"), n = j("div");
      for (let s = 0; s < l.length; s += 1)
        l[s].c();
      a = Z(), u && u.c(), h(n, "class", "charts svelte-casufp"), h(t, "class", "chart-body svelte-casufp"), ke(() => (
        /*div1_elementresize_handler*/
        e[17].call(t)
      ));
    },
    m(s, c) {
      A(s, t, c), E(t, n);
      for (let f = 0; f < l.length; f += 1)
        l[f] && l[f].m(n, null);
      E(t, a), u && u.m(t, null), i = Ha(
        t,
        /*div1_elementresize_handler*/
        e[17].bind(t)
      ), o = !0;
    },
    p(s, c) {
      if (c[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      141) {
        r = /*topLevel*/
        s[7];
        let f;
        for (f = 0; f < r.length; f += 1) {
          const m = gr(s, r, f);
          l[f] ? l[f].p(m, c) : (l[f] = Dr(m), l[f].c(), l[f].m(n, null));
        }
        for (; f < l.length; f += 1)
          l[f].d(1);
        l.length = r.length;
      }
      /*hasSelectedGroup*/
      s[4] ? u ? (u.p(s, c), c[0] & /*hasSelectedGroup*/
      16 && G(u, 1)) : (u = Sr(s), u.c(), G(u, 1), u.m(t, null)) : u && (wn(), x(u, 1, 1, () => {
        u = null;
      }), Mn());
    },
    i(s) {
      o || (G(u), o = !0);
    },
    o(s) {
      x(u), o = !1;
    },
    d(s) {
      s && L(t), be(l, s), u && u.d(), i();
    }
  };
}
const lu = () => null, su = (e) => {
};
function uu(e, t, n) {
  let a, i, o, r, l, u, s, c;
  const f = [
    {
      label: "Third-Party",
      categories: ["Third-Party"]
    },
    {
      label: "Assembly Constituency Level",
      categories: ["Assembly Constituency Level"]
    },
    {
      label: "Parliamentary Constituency Level",
      categories: ["Parliamentary Constituency Level"]
    }
  ], m = [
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
      categories: ["Ward", "Urban Center"]
    },
    {
      label: "Village",
      categories: ["Village"]
    },
    { label: "Booth", categories: ["Booth"] }
  ], g = [...f, ...m], y = fr.map((k) => ({
    ...k,
    id: k["Display Name"].replace(/ /g, "-"),
    categoryLabel: g.find(({ categories: P }) => P.includes(k.Category)).label,
    tags: k.Labelled.length && Object.fromEntries(k.Labelled.split(", ").map((P) => P.split(":"))) || {}
  })).reduce(
    ({ byCategory: k, byCommunity: P }, K) => (k[K.Category] = [...k[K.Category] || [], K], K.parentJID && (P[K.parentJID] = [...P[K.parentJID] || [], K]), { byCategory: k, byCommunity: P }),
    { byCategory: {}, byCommunity: {} }
  ), _ = y.byCategory, p = y.byCommunity, N = fr.map(({ Labelled: k }) => k.split(",").map((P) => P.trim())).reduce((k, P) => [...k, ...P], []).filter((k) => k.length > 0).map((k) => {
    const [P, K] = k.split(":");
    return { label: k, key: P, value: K };
  }).reduce(
    (k, P) => ({
      ...k,
      [P.label]: {
        ...k[P.label] || P,
        count: ((k[P.label] || {}).count || 0) + 1
      }
    }),
    {}
  ), C = m.map((k) => ({
    ...k,
    groups: k.categories.map((P) => _[P])
  })).map((k) => ({
    ...k,
    count: k.groups.map((P) => P.length).reduce((P, K) => P + K, 0)
  })), M = f.map((k) => ({
    ...k,
    groups: k.categories.map((P) => _[P])
  })).map((k) => ({
    ...k,
    count: k.groups.map((P) => P.length).reduce((P, K) => P + K, 0)
  })), v = [
    {
      heading: "Groups by geography",
      items: C
    },
    {
      heading: "Other groups",
      items: M
    }
  ];
  Cn(() => {
    var k, P;
    n(6, i = ((k = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : k.offsetTop) ?? 0), n(5, o = ((P = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : P.offsetLeft) ?? 0);
  });
  let U;
  const b = () => {
    n(0, a = {});
  }, I = (k, P) => k.Labelled.includes(P), F = (k, P) => k.parentJID === P, B = (k) => {
    n(0, a = k);
  }, T = (k) => {
    n(0, a = k);
  }, J = () => {
    n(0, a = {});
  };
  function se() {
    U = this.clientWidth, n(1, U);
  }
  return e.$$.update = () => {
    var k, P;
    e.$$.dirty[0] & /*selectedGroup*/
    1 && n(6, i = ((k = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : k.offsetTop) ?? 0), e.$$.dirty[0] & /*selectedGroup*/
    1 && n(5, o = ((P = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : P.offsetLeft) ?? 0), e.$$.dirty[0] & /*selectedGroup*/
    1 && n(4, r = Object.keys(a).length > 0), e.$$.dirty[0] & /*toggledTags*/
    1024 && n(3, u = Object.entries(l).filter(([K, ue]) => ue).map(([K, ue]) => K)), e.$$.dirty[0] & /*toggledCommunities*/
    512 && n(2, c = Object.entries(s).filter(([K, ue]) => ue).map(([K, ue]) => K));
  }, n(0, a = {}), n(10, l = Object.keys(N).map((k) => [k, !1])), n(9, s = Object.fromEntries(Object.keys(p).map((k) => [k, !1]))), [
    a,
    U,
    c,
    u,
    r,
    o,
    i,
    v,
    y,
    s,
    l,
    b,
    I,
    F,
    B,
    T,
    J,
    se
  ];
}
let cu = class extends re {
  constructor(t) {
    super(), ie(this, t, uu, ou, ae, {}, null, [-1, -1]);
  }
};
const fu = [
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
], du = [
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
function mu(e) {
  return e === 0 ? !0 : e;
}
function je(e) {
  return mu(e) ? Array.isArray(e) ? (t) => e.map((n) => typeof n != "function" ? t[n] : n(t)) : typeof e != "function" ? (t) => t[e] : e : null;
}
function gu(e) {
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
function pi(e, t = {}) {
  return gu(Object.entries(e).filter(([n, a]) => a !== void 0 && t[n] === void 0));
}
function hu(e, t = 300) {
  let n;
  return (...a) => {
    clearTimeout(n), n = setTimeout(() => {
      e.apply(this, a);
    }, t);
  };
}
function yu(e, t, n = {}) {
  if (!Array.isArray(e))
    throw new TypeError(
      `The first argument of calcUniques() must be an array. You passed in a ${typeof e}. If you got this error using the <LayerCake> component, consider passing a flat array to the \`flatData\` prop. More info: https://layercake.graphics/guide/#flatdata`
    );
  if (Array.isArray(t) || t === void 0 || t === null)
    throw new TypeError(
      "The second argument of calcUniques() must be an object with field names as keys as accessor functions as values."
    );
  const a = {}, i = Object.keys(t), o = i.length;
  let r, l, u, s, c, f, m;
  const g = e.length;
  for (r = 0; r < o; r += 1) {
    for (m = new Xs(), s = i[r], c = t[s], l = 0; l < g; l += 1)
      if (f = c(e[l]), Array.isArray(f)) {
        const _ = f.length;
        for (u = 0; u < _; u += 1)
          m.add(f[u]);
      } else
        m.add(f);
    const y = Array.from(m);
    (n.sort === !0 || n[s] === !0) && y.sort(pn), a[s] = y;
  }
  return a;
}
function pu(e, t) {
  if (!Array.isArray(e))
    throw new TypeError(`The first argument of calcExtents() must be an array. You passed in a ${typeof e}. If you got this error using the <LayerCake> component, consider passing a flat array to the \`flatData\` prop. More info: https://layercake.graphics/guide/#flatdata`);
  if (Array.isArray(t) || t === void 0 || t === null)
    throw new TypeError("The second argument of calcExtents() must be an object with field names as keys as accessor functions as values.");
  const n = {}, a = Object.keys(t), i = a.length;
  let o, r, l, u, s, c, f, m;
  const g = e.length;
  for (o = 0; o < i; o += 1) {
    for (u = a[o], f = t[u], s = null, c = null, r = 0; r < g; r += 1)
      if (m = f(e[r]), Array.isArray(m)) {
        const y = m.length;
        for (l = 0; l < y; l += 1)
          m[l] !== !1 && m[l] !== void 0 && m[l] !== null && Number.isNaN(m[l]) === !1 && ((s === null || m[l] < s) && (s = m[l]), (c === null || m[l] > c) && (c = m[l]));
      } else
        m !== !1 && m !== void 0 && m !== null && Number.isNaN(m) === !1 && ((s === null || m < s) && (s = m), (c === null || m > c) && (c = m));
    n[u] = [s, c];
  }
  return n;
}
function gn(e, t) {
  return e.length !== t.length ? !1 : e.every((n) => t.includes(n));
}
function sl(e) {
  return !!(typeof e.bandwidth == "function" || gn(Object.keys(e), ["domain", "range", "unknown", "copy"]));
}
function bu(e, t, n) {
  const a = Object.entries(n).reduce((o, [r, l]) => {
    const u = sl(l.scale) === !0 ? "ordinal" : "other";
    return o[u] || (o[u] = {}), o[u][r] = t[r], o;
  }, { ordinal: !1, other: !1 });
  let i = {};
  if (a.ordinal) {
    const o = Object.fromEntries(Object.entries(n).map(([r, l]) => [r, l.sort]));
    i = yu(e, a.ordinal, o);
  }
  return a.other && (i = { ...i, ...pu(e, a.other) }), i;
}
function _u(e = [], t) {
  return Array.isArray(t) === !0 ? t.map((n, a) => n === null ? e[a] : n) : e;
}
function Na(e) {
  return function([n, a]) {
    return typeof a == "function" && (a = a(n[e])), n ? _u(n[e], a) : a;
  };
}
function Ya(e, t) {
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
const wr = Symbol("implicit");
function Ai() {
  var e = new dr(), t = [], n = [], a = wr;
  function i(o) {
    let r = e.get(o);
    if (r === void 0) {
      if (a !== wr)
        return a;
      e.set(o, r = t.push(o) - 1);
    }
    return n[r % n.length];
  }
  return i.domain = function(o) {
    if (!arguments.length)
      return t.slice();
    t = [], e = new dr();
    for (const r of o)
      e.has(r) || e.set(r, t.push(r) - 1);
    return i;
  }, i.range = function(o) {
    return arguments.length ? (n = Array.from(o), i) : n.slice();
  }, i.unknown = function(o) {
    return arguments.length ? (a = o, i) : a;
  }, i.copy = function() {
    return Ai(t, n).unknown(a);
  }, Ya.apply(i, arguments), i;
}
function ul() {
  var e = Ai().unknown(void 0), t = e.domain, n = e.range, a = 0, i = 1, o, r, l = !1, u = 0, s = 0, c = 0.5;
  delete e.unknown;
  function f() {
    var m = t().length, g = i < a, y = g ? i : a, _ = g ? a : i;
    o = (_ - y) / Math.max(1, m - u + s * 2), l && (o = Math.floor(o)), y += (_ - y - o * (m - u)) * c, r = o * (1 - u), l && (y = Math.round(y), r = Math.round(r));
    var p = iu(m).map(function(N) {
      return y + o * N;
    });
    return n(g ? p.reverse() : p);
  }
  return e.domain = function(m) {
    return arguments.length ? (t(m), f()) : t();
  }, e.range = function(m) {
    return arguments.length ? ([a, i] = m, a = +a, i = +i, f()) : [a, i];
  }, e.rangeRound = function(m) {
    return [a, i] = m, a = +a, i = +i, l = !0, f();
  }, e.bandwidth = function() {
    return r;
  }, e.step = function() {
    return o;
  }, e.round = function(m) {
    return arguments.length ? (l = !!m, f()) : l;
  }, e.padding = function(m) {
    return arguments.length ? (u = Math.min(1, s = +m), f()) : u;
  }, e.paddingInner = function(m) {
    return arguments.length ? (u = Math.min(1, m), f()) : u;
  }, e.paddingOuter = function(m) {
    return arguments.length ? (s = +m, f()) : s;
  }, e.align = function(m) {
    return arguments.length ? (c = Math.max(0, Math.min(1, m)), f()) : c;
  }, e.copy = function() {
    return ul(t(), [a, i]).round(l).paddingInner(u).paddingOuter(s).align(c);
  }, Ya.apply(f(), arguments);
}
function Ei(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function cl(e, t) {
  var n = Object.create(e.prototype);
  for (var a in t)
    n[a] = t[a];
  return n;
}
function vn() {
}
var _n = 0.7, Ja = 1 / _n, Rt = "\\s*([+-]?\\d+)\\s*", Nn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ve = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Nu = /^#([0-9a-f]{3,8})$/, Du = new RegExp(`^rgb\\(${Rt},${Rt},${Rt}\\)$`), Su = new RegExp(`^rgb\\(${ve},${ve},${ve}\\)$`), Iu = new RegExp(`^rgba\\(${Rt},${Rt},${Rt},${Nn}\\)$`), Cu = new RegExp(`^rgba\\(${ve},${ve},${ve},${Nn}\\)$`), wu = new RegExp(`^hsl\\(${Nn},${ve},${ve}\\)$`), Mu = new RegExp(`^hsla\\(${Nn},${ve},${ve},${Nn}\\)$`), Mr = {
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
Ei(vn, Dn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: vr,
  // Deprecated! Use color.formatHex.
  formatHex: vr,
  formatHex8: vu,
  formatHsl: ku,
  formatRgb: kr,
  toString: kr
});
function vr() {
  return this.rgb().formatHex();
}
function vu() {
  return this.rgb().formatHex8();
}
function ku() {
  return fl(this).formatHsl();
}
function kr() {
  return this.rgb().formatRgb();
}
function Dn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = Nu.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Tr(t) : n === 3 ? new ye(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? Da(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? Da(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Du.exec(e)) ? new ye(t[1], t[2], t[3], 1) : (t = Su.exec(e)) ? new ye(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Iu.exec(e)) ? Da(t[1], t[2], t[3], t[4]) : (t = Cu.exec(e)) ? Da(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = wu.exec(e)) ? Ar(t[1], t[2] / 100, t[3] / 100, 1) : (t = Mu.exec(e)) ? Ar(t[1], t[2] / 100, t[3] / 100, t[4]) : Mr.hasOwnProperty(e) ? Tr(Mr[e]) : e === "transparent" ? new ye(NaN, NaN, NaN, 0) : null;
}
function Tr(e) {
  return new ye(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function Da(e, t, n, a) {
  return a <= 0 && (e = t = n = NaN), new ye(e, t, n, a);
}
function Tu(e) {
  return e instanceof vn || (e = Dn(e)), e ? (e = e.rgb(), new ye(e.r, e.g, e.b, e.opacity)) : new ye();
}
function Ga(e, t, n, a) {
  return arguments.length === 1 ? Tu(e) : new ye(e, t, n, a ?? 1);
}
function ye(e, t, n, a) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +a;
}
Ei(ye, Ga, cl(vn, {
  brighter(e) {
    return e = e == null ? Ja : Math.pow(Ja, e), new ye(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? _n : Math.pow(_n, e), new ye(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new ye(Ye(this.r), Ye(this.g), Ye(this.b), Fa(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Rr,
  // Deprecated! Use color.formatHex.
  formatHex: Rr,
  formatHex8: Ru,
  formatRgb: Lr,
  toString: Lr
}));
function Rr() {
  return `#${He(this.r)}${He(this.g)}${He(this.b)}`;
}
function Ru() {
  return `#${He(this.r)}${He(this.g)}${He(this.b)}${He((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Lr() {
  const e = Fa(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Ye(this.r)}, ${Ye(this.g)}, ${Ye(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Fa(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Ye(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function He(e) {
  return e = Ye(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Ar(e, t, n, a) {
  return a <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Se(e, t, n, a);
}
function fl(e) {
  if (e instanceof Se)
    return new Se(e.h, e.s, e.l, e.opacity);
  if (e instanceof vn || (e = Dn(e)), !e)
    return new Se();
  if (e instanceof Se)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, a = e.b / 255, i = Math.min(t, n, a), o = Math.max(t, n, a), r = NaN, l = o - i, u = (o + i) / 2;
  return l ? (t === o ? r = (n - a) / l + (n < a) * 6 : n === o ? r = (a - t) / l + 2 : r = (t - n) / l + 4, l /= u < 0.5 ? o + i : 2 - o - i, r *= 60) : l = u > 0 && u < 1 ? 0 : r, new Se(r, l, u, e.opacity);
}
function Lu(e, t, n, a) {
  return arguments.length === 1 ? fl(e) : new Se(e, t, n, a ?? 1);
}
function Se(e, t, n, a) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +a;
}
Ei(Se, Lu, cl(vn, {
  brighter(e) {
    return e = e == null ? Ja : Math.pow(Ja, e), new Se(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? _n : Math.pow(_n, e), new Se(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, a = n + (n < 0.5 ? n : 1 - n) * t, i = 2 * n - a;
    return new ye(
      bi(e >= 240 ? e - 240 : e + 120, i, a),
      bi(e, i, a),
      bi(e < 120 ? e + 240 : e - 120, i, a),
      this.opacity
    );
  },
  clamp() {
    return new Se(Er(this.h), Sa(this.s), Sa(this.l), Fa(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Fa(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Er(this.h)}, ${Sa(this.s) * 100}%, ${Sa(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Er(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Sa(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function bi(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Bi = (e) => () => e;
function Au(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Eu(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(a) {
    return Math.pow(e + a * t, n);
  };
}
function Bu(e) {
  return (e = +e) == 1 ? dl : function(t, n) {
    return n - t ? Eu(t, n, e) : Bi(isNaN(t) ? n : t);
  };
}
function dl(e, t) {
  var n = t - e;
  return n ? Au(e, n) : Bi(isNaN(e) ? t : e);
}
const Br = function e(t) {
  var n = Bu(t);
  function a(i, o) {
    var r = n((i = Ga(i)).r, (o = Ga(o)).r), l = n(i.g, o.g), u = n(i.b, o.b), s = dl(i.opacity, o.opacity);
    return function(c) {
      return i.r = r(c), i.g = l(c), i.b = u(c), i.opacity = s(c), i + "";
    };
  }
  return a.gamma = e, a;
}(1);
function Uu(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, a = t.slice(), i;
  return function(o) {
    for (i = 0; i < n; ++i)
      a[i] = e[i] * (1 - o) + t[i] * o;
    return a;
  };
}
function Pu(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Ju(e, t) {
  var n = t ? t.length : 0, a = e ? Math.min(n, e.length) : 0, i = new Array(a), o = new Array(n), r;
  for (r = 0; r < a; ++r)
    i[r] = Ui(e[r], t[r]);
  for (; r < n; ++r)
    o[r] = t[r];
  return function(l) {
    for (r = 0; r < a; ++r)
      o[r] = i[r](l);
    return o;
  };
}
function Gu(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(a) {
    return n.setTime(e * (1 - a) + t * a), n;
  };
}
function Va(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function Fu(e, t) {
  var n = {}, a = {}, i;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (i in t)
    i in e ? n[i] = Ui(e[i], t[i]) : a[i] = t[i];
  return function(o) {
    for (i in n)
      a[i] = n[i](o);
    return a;
  };
}
var ki = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, _i = new RegExp(ki.source, "g");
function Vu(e) {
  return function() {
    return e;
  };
}
function ju(e) {
  return function(t) {
    return e(t) + "";
  };
}
function xu(e, t) {
  var n = ki.lastIndex = _i.lastIndex = 0, a, i, o, r = -1, l = [], u = [];
  for (e = e + "", t = t + ""; (a = ki.exec(e)) && (i = _i.exec(t)); )
    (o = i.index) > n && (o = t.slice(n, o), l[r] ? l[r] += o : l[++r] = o), (a = a[0]) === (i = i[0]) ? l[r] ? l[r] += i : l[++r] = i : (l[++r] = null, u.push({ i: r, x: Va(a, i) })), n = _i.lastIndex;
  return n < t.length && (o = t.slice(n), l[r] ? l[r] += o : l[++r] = o), l.length < 2 ? u[0] ? ju(u[0].x) : Vu(t) : (t = u.length, function(s) {
    for (var c = 0, f; c < t; ++c)
      l[(f = u[c]).i] = f.x(s);
    return l.join("");
  });
}
function Ui(e, t) {
  var n = typeof t, a;
  return t == null || n === "boolean" ? Bi(t) : (n === "number" ? Va : n === "string" ? (a = Dn(t)) ? (t = a, Br) : xu : t instanceof Dn ? Br : t instanceof Date ? Gu : Pu(t) ? Uu : Array.isArray(t) ? Ju : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Fu : Va)(e, t);
}
function zu(e, t) {
  return e = +e, t = +t, function(n) {
    return Math.round(e * (1 - n) + t * n);
  };
}
function Ou(e) {
  return function() {
    return e;
  };
}
function Wu(e) {
  return +e;
}
var Ur = [0, 1];
function we(e) {
  return e;
}
function Ti(e, t) {
  return (t -= e = +e) ? function(n) {
    return (n - e) / t;
  } : Ou(isNaN(t) ? NaN : 0.5);
}
function Hu(e, t) {
  var n;
  return e > t && (n = e, e = t, t = n), function(a) {
    return Math.max(e, Math.min(t, a));
  };
}
function Yu(e, t, n) {
  var a = e[0], i = e[1], o = t[0], r = t[1];
  return i < a ? (a = Ti(i, a), o = n(r, o)) : (a = Ti(a, i), o = n(o, r)), function(l) {
    return o(a(l));
  };
}
function qu(e, t, n) {
  var a = Math.min(e.length, t.length) - 1, i = new Array(a), o = new Array(a), r = -1;
  for (e[a] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++r < a; )
    i[r] = Ti(e[r], e[r + 1]), o[r] = n(t[r], t[r + 1]);
  return function(l) {
    var u = Qs(e, l, 1, a) - 1;
    return o[u](i[u](l));
  };
}
function ml(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function gl() {
  var e = Ur, t = Ur, n = Ui, a, i, o, r = we, l, u, s;
  function c() {
    var m = Math.min(e.length, t.length);
    return r !== we && (r = Hu(e[0], e[m - 1])), l = m > 2 ? qu : Yu, u = s = null, f;
  }
  function f(m) {
    return m == null || isNaN(m = +m) ? o : (u || (u = l(e.map(a), t, n)))(a(r(m)));
  }
  return f.invert = function(m) {
    return r(i((s || (s = l(t, e.map(a), Va)))(m)));
  }, f.domain = function(m) {
    return arguments.length ? (e = Array.from(m, Wu), c()) : e.slice();
  }, f.range = function(m) {
    return arguments.length ? (t = Array.from(m), c()) : t.slice();
  }, f.rangeRound = function(m) {
    return t = Array.from(m), n = zu, c();
  }, f.clamp = function(m) {
    return arguments.length ? (r = m ? !0 : we, c()) : r !== we;
  }, f.interpolate = function(m) {
    return arguments.length ? (n = m, c()) : n;
  }, f.unknown = function(m) {
    return arguments.length ? (o = m, f) : o;
  }, function(m, g) {
    return a = m, i = g, c();
  };
}
function Zu() {
  return gl()(we, we);
}
function Ku(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function ja(e, t) {
  if ((n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e")) < 0)
    return null;
  var n, a = e.slice(0, n);
  return [
    a.length > 1 ? a[0] + a.slice(2) : a,
    +e.slice(n + 1)
  ];
}
function Lt(e) {
  return e = ja(Math.abs(e)), e ? e[1] : NaN;
}
function Qu(e, t) {
  return function(n, a) {
    for (var i = n.length, o = [], r = 0, l = e[0], u = 0; i > 0 && l > 0 && (u + l + 1 > a && (l = Math.max(1, a - u)), o.push(n.substring(i -= l, i + l)), !((u += l + 1) > a)); )
      l = e[r = (r + 1) % e.length];
    return o.reverse().join(t);
  };
}
function Xu(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(n) {
      return e[+n];
    });
  };
}
var $u = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function xa(e) {
  if (!(t = $u.exec(e)))
    throw new Error("invalid format: " + e);
  var t;
  return new Pi({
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
xa.prototype = Pi.prototype;
function Pi(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
Pi.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function ec(e) {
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
var hl;
function tc(e, t) {
  var n = ja(e, t);
  if (!n)
    return e + "";
  var a = n[0], i = n[1], o = i - (hl = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, r = a.length;
  return o === r ? a : o > r ? a + new Array(o - r + 1).join("0") : o > 0 ? a.slice(0, o) + "." + a.slice(o) : "0." + new Array(1 - o).join("0") + ja(e, Math.max(0, t + o - 1))[0];
}
function Pr(e, t) {
  var n = ja(e, t);
  if (!n)
    return e + "";
  var a = n[0], i = n[1];
  return i < 0 ? "0." + new Array(-i).join("0") + a : a.length > i + 1 ? a.slice(0, i + 1) + "." + a.slice(i + 1) : a + new Array(i - a.length + 2).join("0");
}
const Jr = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: Ku,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => Pr(e * 100, t),
  r: Pr,
  s: tc,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function Gr(e) {
  return e;
}
var Fr = Array.prototype.map, Vr = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function nc(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? Gr : Qu(Fr.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", a = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", o = e.numerals === void 0 ? Gr : Xu(Fr.call(e.numerals, String)), r = e.percent === void 0 ? "%" : e.percent + "", l = e.minus === void 0 ? "−" : e.minus + "", u = e.nan === void 0 ? "NaN" : e.nan + "";
  function s(f) {
    f = xa(f);
    var m = f.fill, g = f.align, y = f.sign, _ = f.symbol, p = f.zero, N = f.width, C = f.comma, M = f.precision, v = f.trim, U = f.type;
    U === "n" ? (C = !0, U = "g") : Jr[U] || (M === void 0 && (M = 12), v = !0, U = "g"), (p || m === "0" && g === "=") && (p = !0, m = "0", g = "=");
    var b = _ === "$" ? n : _ === "#" && /[boxX]/.test(U) ? "0" + U.toLowerCase() : "", I = _ === "$" ? a : /[%p]/.test(U) ? r : "", F = Jr[U], B = /[defgprs%]/.test(U);
    M = M === void 0 ? 6 : /[gprs]/.test(U) ? Math.max(1, Math.min(21, M)) : Math.max(0, Math.min(20, M));
    function T(J) {
      var se = b, k = I, P, K, ue;
      if (U === "c")
        k = F(J) + k, J = "";
      else {
        J = +J;
        var _e = J < 0 || 1 / J < 0;
        if (J = isNaN(J) ? u : F(Math.abs(J), M), v && (J = ec(J)), _e && +J == 0 && y !== "+" && (_e = !1), se = (_e ? y === "(" ? y : l : y === "-" || y === "(" ? "" : y) + se, k = (U === "s" ? Vr[8 + hl / 3] : "") + k + (_e && y === "(" ? ")" : ""), B) {
          for (P = -1, K = J.length; ++P < K; )
            if (ue = J.charCodeAt(P), 48 > ue || ue > 57) {
              k = (ue === 46 ? i + J.slice(P + 1) : J.slice(P)) + k, J = J.slice(0, P);
              break;
            }
        }
      }
      C && !p && (J = t(J, 1 / 0));
      var Ne = se.length + J.length + k.length, me = Ne < N ? new Array(N - Ne + 1).join(m) : "";
      switch (C && p && (J = t(me + J, me.length ? N - k.length : 1 / 0), me = ""), g) {
        case "<":
          J = se + J + k + me;
          break;
        case "=":
          J = se + me + J + k;
          break;
        case "^":
          J = me.slice(0, Ne = me.length >> 1) + se + J + k + me.slice(Ne);
          break;
        default:
          J = me + se + J + k;
          break;
      }
      return o(J);
    }
    return T.toString = function() {
      return f + "";
    }, T;
  }
  function c(f, m) {
    var g = s((f = xa(f), f.type = "f", f)), y = Math.max(-8, Math.min(8, Math.floor(Lt(m) / 3))) * 3, _ = Math.pow(10, -y), p = Vr[8 + y / 3];
    return function(N) {
      return g(_ * N) + p;
    };
  }
  return {
    format: s,
    formatPrefix: c
  };
}
var Ia, Ji, yl;
ac({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function ac(e) {
  return Ia = nc(e), Ji = Ia.format, yl = Ia.formatPrefix, Ia;
}
function ic(e) {
  return Math.max(0, -Lt(Math.abs(e)));
}
function rc(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Lt(t) / 3))) * 3 - Lt(Math.abs(e)));
}
function oc(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, Lt(t) - Lt(e)) + 1;
}
function lc(e, t, n, a) {
  var i = au(e, t, n), o;
  switch (a = xa(a ?? ",f"), a.type) {
    case "s": {
      var r = Math.max(Math.abs(e), Math.abs(t));
      return a.precision == null && !isNaN(o = rc(i, r)) && (a.precision = o), yl(a, r);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      a.precision == null && !isNaN(o = oc(i, Math.max(Math.abs(e), Math.abs(t)))) && (a.precision = o - (a.type === "e"));
      break;
    }
    case "f":
    case "%": {
      a.precision == null && !isNaN(o = ic(i)) && (a.precision = o - (a.type === "%") * 2);
      break;
    }
  }
  return Ji(a);
}
function pl(e) {
  var t = e.domain;
  return e.ticks = function(n) {
    var a = t();
    return nu(a[0], a[a.length - 1], n ?? 10);
  }, e.tickFormat = function(n, a) {
    var i = t();
    return lc(i[0], i[i.length - 1], n ?? 10, a);
  }, e.nice = function(n) {
    n == null && (n = 10);
    var a = t(), i = 0, o = a.length - 1, r = a[i], l = a[o], u, s, c = 10;
    for (l < r && (s = r, r = l, l = s, s = i, i = o, o = s); c-- > 0; ) {
      if (s = vi(r, l, n), s === u)
        return a[i] = r, a[o] = l, t(a);
      if (s > 0)
        r = Math.floor(r / s) * s, l = Math.ceil(l / s) * s;
      else if (s < 0)
        r = Math.ceil(r * s) / s, l = Math.floor(l * s) / s;
      else
        break;
      u = s;
    }
    return e;
  }, e;
}
function Ra() {
  var e = Zu();
  return e.copy = function() {
    return ml(e, Ra());
  }, Ya.apply(e, arguments), pl(e);
}
function jr(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function sc(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function uc(e) {
  return e < 0 ? -e * e : e * e;
}
function cc(e) {
  var t = e(we, we), n = 1;
  function a() {
    return n === 1 ? e(we, we) : n === 0.5 ? e(sc, uc) : e(jr(n), jr(1 / n));
  }
  return t.exponent = function(i) {
    return arguments.length ? (n = +i, a()) : n;
  }, pl(t);
}
function bl() {
  var e = cc(gl());
  return e.copy = function() {
    return ml(e, bl()).exponent(e.exponent());
  }, Ya.apply(e, arguments), e;
}
function fc() {
  return bl.apply(null, arguments).exponent(0.5);
}
const Ni = /* @__PURE__ */ new Date(), Di = /* @__PURE__ */ new Date();
function Le(e, t, n, a) {
  function i(o) {
    return e(o = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+o)), o;
  }
  return i.floor = (o) => (e(o = /* @__PURE__ */ new Date(+o)), o), i.ceil = (o) => (e(o = new Date(o - 1)), t(o, 1), e(o), o), i.round = (o) => {
    const r = i(o), l = i.ceil(o);
    return o - r < l - o ? r : l;
  }, i.offset = (o, r) => (t(o = /* @__PURE__ */ new Date(+o), r == null ? 1 : Math.floor(r)), o), i.range = (o, r, l) => {
    const u = [];
    if (o = i.ceil(o), l = l == null ? 1 : Math.floor(l), !(o < r) || !(l > 0))
      return u;
    let s;
    do
      u.push(s = /* @__PURE__ */ new Date(+o)), t(o, l), e(o);
    while (s < o && o < r);
    return u;
  }, i.filter = (o) => Le((r) => {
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
  }), n && (i.count = (o, r) => (Ni.setTime(+o), Di.setTime(+r), e(Ni), e(Di), Math.floor(n(Ni, Di))), i.every = (o) => (o = Math.floor(o), !isFinite(o) || !(o > 0) ? null : o > 1 ? i.filter(a ? (r) => a(r) % o === 0 : (r) => i.count(0, r) % o === 0) : i)), i;
}
const dc = 1e3, Gi = dc * 60, mc = Gi * 60, Sn = mc * 24, _l = Sn * 7, Fi = Le(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * Gi) / Sn,
  (e) => e.getDate() - 1
);
Fi.range;
const Vi = Le((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Sn, (e) => e.getUTCDate() - 1);
Vi.range;
const gc = Le((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Sn, (e) => Math.floor(e / Sn));
gc.range;
function Qe(e) {
  return Le((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setDate(t.getDate() + n * 7);
  }, (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * Gi) / _l);
}
const Nl = Qe(0), za = Qe(1), hc = Qe(2), yc = Qe(3), At = Qe(4), pc = Qe(5), bc = Qe(6);
Nl.range;
za.range;
hc.range;
yc.range;
At.range;
pc.range;
bc.range;
function Xe(e) {
  return Le((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setUTCDate(t.getUTCDate() + n * 7);
  }, (t, n) => (n - t) / _l);
}
const Dl = Xe(0), Oa = Xe(1), _c = Xe(2), Nc = Xe(3), Et = Xe(4), Dc = Xe(5), Sc = Xe(6);
Dl.range;
Oa.range;
_c.range;
Nc.range;
Et.range;
Dc.range;
Sc.range;
const qe = Le((e) => {
  e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
  e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
qe.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : Le((t) => {
  t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, n) => {
  t.setFullYear(t.getFullYear() + n * e);
});
qe.range;
const Ze = Le((e) => {
  e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Ze.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : Le((t) => {
  t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, n) => {
  t.setUTCFullYear(t.getUTCFullYear() + n * e);
});
Ze.range;
function Si(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Ii(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function fn(e, t, n) {
  return { y: e, m: t, d: n, H: 0, M: 0, S: 0, L: 0 };
}
function Ic(e) {
  var t = e.dateTime, n = e.date, a = e.time, i = e.periods, o = e.days, r = e.shortDays, l = e.months, u = e.shortMonths, s = dn(i), c = mn(i), f = dn(o), m = mn(o), g = dn(r), y = mn(r), _ = dn(l), p = mn(l), N = dn(u), C = mn(u), M = {
    a: _e,
    A: Ne,
    b: me,
    B: Bt,
    c: null,
    d: Yr,
    e: Yr,
    f: Hc,
    g: nf,
    G: rf,
    H: zc,
    I: Oc,
    j: Wc,
    L: Sl,
    m: Yc,
    M: qc,
    p: Ut,
    q: Pt,
    Q: Kr,
    s: Qr,
    S: Zc,
    u: Kc,
    U: Qc,
    V: Xc,
    w: $c,
    W: ef,
    x: null,
    X: null,
    y: tf,
    Y: af,
    Z: of,
    "%": Zr
  }, v = {
    a: $e,
    A: et,
    b: tt,
    B: nt,
    c: null,
    d: qr,
    e: qr,
    f: cf,
    g: Nf,
    G: Sf,
    H: lf,
    I: sf,
    j: uf,
    L: Cl,
    m: ff,
    M: df,
    p: Jt,
    q: Gt,
    Q: Kr,
    s: Qr,
    S: mf,
    u: gf,
    U: hf,
    V: yf,
    w: pf,
    W: bf,
    x: null,
    X: null,
    y: _f,
    Y: Df,
    Z: If,
    "%": Zr
  }, U = {
    a: T,
    A: J,
    b: se,
    B: k,
    c: P,
    d: Wr,
    e: Wr,
    f: Fc,
    g: Or,
    G: zr,
    H: Hr,
    I: Hr,
    j: Uc,
    L: Gc,
    m: Bc,
    M: Pc,
    p: B,
    q: Ec,
    Q: jc,
    s: xc,
    S: Jc,
    u: kc,
    U: Tc,
    V: Rc,
    w: vc,
    W: Lc,
    x: K,
    X: ue,
    y: Or,
    Y: zr,
    Z: Ac,
    "%": Vc
  };
  M.x = b(n, M), M.X = b(a, M), M.c = b(t, M), v.x = b(n, v), v.X = b(a, v), v.c = b(t, v);
  function b(R, z) {
    return function(O) {
      var D = [], ce = -1, Q = 0, fe = R.length, de, Ie, Ft;
      for (O instanceof Date || (O = /* @__PURE__ */ new Date(+O)); ++ce < fe; )
        R.charCodeAt(ce) === 37 && (D.push(R.slice(Q, ce)), (Ie = xr[de = R.charAt(++ce)]) != null ? de = R.charAt(++ce) : Ie = de === "e" ? " " : "0", (Ft = z[de]) && (de = Ft(O, Ie)), D.push(de), Q = ce + 1);
      return D.push(R.slice(Q, ce)), D.join("");
    };
  }
  function I(R, z) {
    return function(O) {
      var D = fn(1900, void 0, 1), ce = F(D, R, O += "", 0), Q, fe;
      if (ce != O.length)
        return null;
      if ("Q" in D)
        return new Date(D.Q);
      if ("s" in D)
        return new Date(D.s * 1e3 + ("L" in D ? D.L : 0));
      if (z && !("Z" in D) && (D.Z = 0), "p" in D && (D.H = D.H % 12 + D.p * 12), D.m === void 0 && (D.m = "q" in D ? D.q : 0), "V" in D) {
        if (D.V < 1 || D.V > 53)
          return null;
        "w" in D || (D.w = 1), "Z" in D ? (Q = Ii(fn(D.y, 0, 1)), fe = Q.getUTCDay(), Q = fe > 4 || fe === 0 ? Oa.ceil(Q) : Oa(Q), Q = Vi.offset(Q, (D.V - 1) * 7), D.y = Q.getUTCFullYear(), D.m = Q.getUTCMonth(), D.d = Q.getUTCDate() + (D.w + 6) % 7) : (Q = Si(fn(D.y, 0, 1)), fe = Q.getDay(), Q = fe > 4 || fe === 0 ? za.ceil(Q) : za(Q), Q = Fi.offset(Q, (D.V - 1) * 7), D.y = Q.getFullYear(), D.m = Q.getMonth(), D.d = Q.getDate() + (D.w + 6) % 7);
      } else
        ("W" in D || "U" in D) && ("w" in D || (D.w = "u" in D ? D.u % 7 : "W" in D ? 1 : 0), fe = "Z" in D ? Ii(fn(D.y, 0, 1)).getUTCDay() : Si(fn(D.y, 0, 1)).getDay(), D.m = 0, D.d = "W" in D ? (D.w + 6) % 7 + D.W * 7 - (fe + 5) % 7 : D.w + D.U * 7 - (fe + 6) % 7);
      return "Z" in D ? (D.H += D.Z / 100 | 0, D.M += D.Z % 100, Ii(D)) : Si(D);
    };
  }
  function F(R, z, O, D) {
    for (var ce = 0, Q = z.length, fe = O.length, de, Ie; ce < Q; ) {
      if (D >= fe)
        return -1;
      if (de = z.charCodeAt(ce++), de === 37) {
        if (de = z.charAt(ce++), Ie = U[de in xr ? z.charAt(ce++) : de], !Ie || (D = Ie(R, O, D)) < 0)
          return -1;
      } else if (de != O.charCodeAt(D++))
        return -1;
    }
    return D;
  }
  function B(R, z, O) {
    var D = s.exec(z.slice(O));
    return D ? (R.p = c.get(D[0].toLowerCase()), O + D[0].length) : -1;
  }
  function T(R, z, O) {
    var D = g.exec(z.slice(O));
    return D ? (R.w = y.get(D[0].toLowerCase()), O + D[0].length) : -1;
  }
  function J(R, z, O) {
    var D = f.exec(z.slice(O));
    return D ? (R.w = m.get(D[0].toLowerCase()), O + D[0].length) : -1;
  }
  function se(R, z, O) {
    var D = N.exec(z.slice(O));
    return D ? (R.m = C.get(D[0].toLowerCase()), O + D[0].length) : -1;
  }
  function k(R, z, O) {
    var D = _.exec(z.slice(O));
    return D ? (R.m = p.get(D[0].toLowerCase()), O + D[0].length) : -1;
  }
  function P(R, z, O) {
    return F(R, t, z, O);
  }
  function K(R, z, O) {
    return F(R, n, z, O);
  }
  function ue(R, z, O) {
    return F(R, a, z, O);
  }
  function _e(R) {
    return r[R.getDay()];
  }
  function Ne(R) {
    return o[R.getDay()];
  }
  function me(R) {
    return u[R.getMonth()];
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
    return u[R.getUTCMonth()];
  }
  function nt(R) {
    return l[R.getUTCMonth()];
  }
  function Jt(R) {
    return i[+(R.getUTCHours() >= 12)];
  }
  function Gt(R) {
    return 1 + ~~(R.getUTCMonth() / 3);
  }
  return {
    format: function(R) {
      var z = b(R += "", M);
      return z.toString = function() {
        return R;
      }, z;
    },
    parse: function(R) {
      var z = I(R += "", !1);
      return z.toString = function() {
        return R;
      }, z;
    },
    utcFormat: function(R) {
      var z = b(R += "", v);
      return z.toString = function() {
        return R;
      }, z;
    },
    utcParse: function(R) {
      var z = I(R += "", !0);
      return z.toString = function() {
        return R;
      }, z;
    }
  };
}
var xr = { "-": "", _: " ", 0: "0" }, le = /^\s*\d+/, Cc = /^%/, wc = /[\\^$*+?|[\]().{}]/g;
function Y(e, t, n) {
  var a = e < 0 ? "-" : "", i = (a ? -e : e) + "", o = i.length;
  return a + (o < n ? new Array(n - o + 1).join(t) + i : i);
}
function Mc(e) {
  return e.replace(wc, "\\$&");
}
function dn(e) {
  return new RegExp("^(?:" + e.map(Mc).join("|") + ")", "i");
}
function mn(e) {
  return new Map(e.map((t, n) => [t.toLowerCase(), n]));
}
function vc(e, t, n) {
  var a = le.exec(t.slice(n, n + 1));
  return a ? (e.w = +a[0], n + a[0].length) : -1;
}
function kc(e, t, n) {
  var a = le.exec(t.slice(n, n + 1));
  return a ? (e.u = +a[0], n + a[0].length) : -1;
}
function Tc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.U = +a[0], n + a[0].length) : -1;
}
function Rc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.V = +a[0], n + a[0].length) : -1;
}
function Lc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.W = +a[0], n + a[0].length) : -1;
}
function zr(e, t, n) {
  var a = le.exec(t.slice(n, n + 4));
  return a ? (e.y = +a[0], n + a[0].length) : -1;
}
function Or(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.y = +a[0] + (+a[0] > 68 ? 1900 : 2e3), n + a[0].length) : -1;
}
function Ac(e, t, n) {
  var a = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
  return a ? (e.Z = a[1] ? 0 : -(a[2] + (a[3] || "00")), n + a[0].length) : -1;
}
function Ec(e, t, n) {
  var a = le.exec(t.slice(n, n + 1));
  return a ? (e.q = a[0] * 3 - 3, n + a[0].length) : -1;
}
function Bc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.m = a[0] - 1, n + a[0].length) : -1;
}
function Wr(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.d = +a[0], n + a[0].length) : -1;
}
function Uc(e, t, n) {
  var a = le.exec(t.slice(n, n + 3));
  return a ? (e.m = 0, e.d = +a[0], n + a[0].length) : -1;
}
function Hr(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.H = +a[0], n + a[0].length) : -1;
}
function Pc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.M = +a[0], n + a[0].length) : -1;
}
function Jc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.S = +a[0], n + a[0].length) : -1;
}
function Gc(e, t, n) {
  var a = le.exec(t.slice(n, n + 3));
  return a ? (e.L = +a[0], n + a[0].length) : -1;
}
function Fc(e, t, n) {
  var a = le.exec(t.slice(n, n + 6));
  return a ? (e.L = Math.floor(a[0] / 1e3), n + a[0].length) : -1;
}
function Vc(e, t, n) {
  var a = Cc.exec(t.slice(n, n + 1));
  return a ? n + a[0].length : -1;
}
function jc(e, t, n) {
  var a = le.exec(t.slice(n));
  return a ? (e.Q = +a[0], n + a[0].length) : -1;
}
function xc(e, t, n) {
  var a = le.exec(t.slice(n));
  return a ? (e.s = +a[0], n + a[0].length) : -1;
}
function Yr(e, t) {
  return Y(e.getDate(), t, 2);
}
function zc(e, t) {
  return Y(e.getHours(), t, 2);
}
function Oc(e, t) {
  return Y(e.getHours() % 12 || 12, t, 2);
}
function Wc(e, t) {
  return Y(1 + Fi.count(qe(e), e), t, 3);
}
function Sl(e, t) {
  return Y(e.getMilliseconds(), t, 3);
}
function Hc(e, t) {
  return Sl(e, t) + "000";
}
function Yc(e, t) {
  return Y(e.getMonth() + 1, t, 2);
}
function qc(e, t) {
  return Y(e.getMinutes(), t, 2);
}
function Zc(e, t) {
  return Y(e.getSeconds(), t, 2);
}
function Kc(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function Qc(e, t) {
  return Y(Nl.count(qe(e) - 1, e), t, 2);
}
function Il(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? At(e) : At.ceil(e);
}
function Xc(e, t) {
  return e = Il(e), Y(At.count(qe(e), e) + (qe(e).getDay() === 4), t, 2);
}
function $c(e) {
  return e.getDay();
}
function ef(e, t) {
  return Y(za.count(qe(e) - 1, e), t, 2);
}
function tf(e, t) {
  return Y(e.getFullYear() % 100, t, 2);
}
function nf(e, t) {
  return e = Il(e), Y(e.getFullYear() % 100, t, 2);
}
function af(e, t) {
  return Y(e.getFullYear() % 1e4, t, 4);
}
function rf(e, t) {
  var n = e.getDay();
  return e = n >= 4 || n === 0 ? At(e) : At.ceil(e), Y(e.getFullYear() % 1e4, t, 4);
}
function of(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + Y(t / 60 | 0, "0", 2) + Y(t % 60, "0", 2);
}
function qr(e, t) {
  return Y(e.getUTCDate(), t, 2);
}
function lf(e, t) {
  return Y(e.getUTCHours(), t, 2);
}
function sf(e, t) {
  return Y(e.getUTCHours() % 12 || 12, t, 2);
}
function uf(e, t) {
  return Y(1 + Vi.count(Ze(e), e), t, 3);
}
function Cl(e, t) {
  return Y(e.getUTCMilliseconds(), t, 3);
}
function cf(e, t) {
  return Cl(e, t) + "000";
}
function ff(e, t) {
  return Y(e.getUTCMonth() + 1, t, 2);
}
function df(e, t) {
  return Y(e.getUTCMinutes(), t, 2);
}
function mf(e, t) {
  return Y(e.getUTCSeconds(), t, 2);
}
function gf(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function hf(e, t) {
  return Y(Dl.count(Ze(e) - 1, e), t, 2);
}
function wl(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? Et(e) : Et.ceil(e);
}
function yf(e, t) {
  return e = wl(e), Y(Et.count(Ze(e), e) + (Ze(e).getUTCDay() === 4), t, 2);
}
function pf(e) {
  return e.getUTCDay();
}
function bf(e, t) {
  return Y(Oa.count(Ze(e) - 1, e), t, 2);
}
function _f(e, t) {
  return Y(e.getUTCFullYear() % 100, t, 2);
}
function Nf(e, t) {
  return e = wl(e), Y(e.getUTCFullYear() % 100, t, 2);
}
function Df(e, t) {
  return Y(e.getUTCFullYear() % 1e4, t, 4);
}
function Sf(e, t) {
  var n = e.getUTCDay();
  return e = n >= 4 || n === 0 ? Et(e) : Et.ceil(e), Y(e.getUTCFullYear() % 1e4, t, 4);
}
function If() {
  return "+0000";
}
function Zr() {
  return "%";
}
function Kr(e) {
  return +e;
}
function Qr(e) {
  return Math.floor(+e / 1e3);
}
var Mt, Ml;
Cf({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function Cf(e) {
  return Mt = Ic(e), Mt.format, Mt.parse, Ml = Mt.utcFormat, Mt.utcParse, Mt;
}
const hn = {
  x: Ra,
  y: Ra,
  z: Ra,
  r: fc
};
function wf(e) {
  return e.constant ? "symlog" : e.base ? "log" : e.exponent ? e.exponent() === 0.5 ? "sqrt" : "pow" : "other";
}
function Xr(e) {
  return e;
}
function Mf(e) {
  return (t) => Math.log(e * t);
}
function vf(e) {
  return (t) => e * Math.exp(t);
}
function kf(e) {
  return (t) => Math.sign(t) * Math.log1p(Math.abs(t / e));
}
function Tf(e) {
  return (t) => Math.sign(t) * Math.expm1(Math.abs(t)) * e;
}
function Ca(e) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, e) : Math.pow(n, e);
  };
}
function Rf(e) {
  const t = wf(e);
  if (t === "log") {
    const n = Math.sign(e.domain()[0]);
    return { lift: Mf(n), ground: vf(n), scaleType: t };
  }
  return t === "pow" ? { lift: Ca(1), ground: Ca(1 / 1), scaleType: t } : t === "sqrt" ? { lift: Ca(0.5), ground: Ca(1 / 0.5), scaleType: t } : t === "symlog" ? { lift: kf(1), ground: Tf(1), scaleType: t } : { lift: Xr, ground: Xr, scaleType: t };
}
function Wa(e) {
  return e.replace(/^\w/, (t) => t.toUpperCase());
}
function ge(e, t = "") {
  return `scale${Wa(t)}${Wa(e)}`;
}
function vl(e) {
  if (typeof e.bandwidth == "function")
    return typeof e.paddingInner == "function" ? ge("band") : ge("point");
  if (gn(Object.keys(e), ["domain", "range", "unknown", "copy"]))
    return ge("ordinal");
  let t = "";
  if (e.interpolator && (e.domain().length === 3 ? t = "diverging" : t = "sequential"), e.quantiles)
    return ge("quantile", t);
  if (e.thresholds)
    return ge("quantize", t);
  if (e.constant)
    return ge("symlog", t);
  if (e.base)
    return ge("log", t);
  if (e.exponent)
    return e.exponent() === 0.5 ? ge("sqrt", t) : ge("pow", t);
  if (gn(Object.keys(e), ["domain", "range", "invertExtent", "unknown", "copy"]))
    return ge("threshold");
  if (gn(Object.keys(e), ["invert", "range", "domain", "unknown", "copy", "ticks", "tickFormat", "nice"]))
    return ge("identity");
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
    return ge("radial");
  if (t)
    return ge(t);
  if (e.domain()[0] instanceof Date) {
    const n = /* @__PURE__ */ new Date();
    let a;
    return n.getDay = () => a = "time", n.getUTCDay = () => a = "utc", e.tickFormat(0, "%a")(n), ge(a);
  }
  return ge("linear");
}
const Lf = ["scaleThreshold", "scaleQuantile", "scaleQuantize", "scaleSequentialQuantile"];
function Af(e, t) {
  if (typeof e.range != "function")
    throw console.log(e), new Error("Scale method `range` must be a function");
  if (typeof e.domain != "function")
    throw new Error("Scale method `domain` must be a function");
  if (!Array.isArray(t) || Lf.includes(vl(e)) || sl(e) === !0)
    return e.domain();
  const { lift: n, ground: a } = Rf(e), i = e.domain()[0], o = Object.prototype.toString.call(i) === "[object Date]", [r, l] = e.domain().map((g) => n(o ? g.getTime() : g)), [u, s] = e.range(), c = t[0] || 0, f = t[1] || 0, m = (l - r) / (Math.abs(s - u) - c - f);
  return [r - c * m, f * m + l].map((g) => a(o ? new Date(g) : g));
}
function Ef(e, t, n, a, i) {
  let o, r;
  return i === !0 ? (o = 0, r = 100) : (o = e === "r" ? 1 : 0, r = e === "y" ? n : e === "r" ? 25 : t), a === !0 ? [r, o] : [o, r];
}
function Bf(e, t, n, a, i, o) {
  return i ? typeof i == "function" ? i({ width: t, height: n }) : i : Ef(e, t, n, a, o);
}
function wa(e) {
  return function([n, a, i, o, r, l, u, s, c, f]) {
    if (a === null)
      return null;
    const m = Bf(e, u, s, l, c, f), g = n === hn[e] ? n() : n.copy();
    return g.domain(i), (!g.interpolator || typeof g.interpolator == "function" && g.interpolator().name.startsWith("identity")) && g.range(m), o && g.domain(Af(g, o)), (r === !0 || typeof r == "number") && (typeof g.nice == "function" ? g.nice(typeof r == "number" ? r : void 0) : console.error(`[Layer Cake] You set \`${e}Nice: true\` but the ${e}Scale does not have a \`.nice\` method. Ignoring...`)), g;
  };
}
function Ma([e, t]) {
  return (n) => {
    const a = e(n);
    return Array.isArray(a) ? a.map((i) => t(i)) : t(a);
  };
}
function va([e]) {
  if (typeof e == "function") {
    if (typeof e.range == "function")
      return e.range();
    console.error("[LayerCake] Your scale doesn't have a `.range` method?");
  }
  return null;
}
const pe = "    ";
function Uf(e) {
  const { r: t, g: n, b: a, opacity: i } = Ga(e);
  return [t, n, a].every((o) => o >= 0 && o <= 255) ? { r: t, g: n, b: a, o: i } : !1;
}
function Pf({ r: e, g: t, b: n }) {
  return (0.2126 * e + 0.7152 * t + 0.0722 * n) / 255 > 0.6 ? "black" : "white";
}
function Jf(e) {
  console.log("/********* LayerCake Debug ************/"), console.log("Bounding box:"), Gf(e.boundingBox), console.log("Data:"), console.log(pe, e.data), e.flatData && (console.log("flatData:"), console.log(pe, e.flatData)), console.log("Scales:"), Object.keys(e.activeGetters).forEach((t) => {
    Ff(t, e[`${t}Scale`], e[t]);
  }), console.log(`/************ End LayerCake Debug ***************/
`);
}
function Gf(e) {
  Object.entries(e).forEach(([t, n]) => {
    console.log(`${pe}${t}:`, n);
  });
}
function Ff(e, t, n) {
  const a = vl(t);
  console.log(`${pe}${e}:`), console.log(`${pe}${pe}Accessor: "${n.toString()}"`), console.log(`${pe}${pe}Type: ${a}`), $r(t, "domain"), $r(t, "range", " ");
}
function $r(e, t, n = "") {
  const a = e[t](), i = jf(a);
  i ? Vf(i, t, a) : console.log(`${pe}${pe}${Wa(t)}:${n}`, a);
}
function Vf(e, t, n) {
  console.log(
    `${pe}${pe}${Wa(t)}:    %cArray%c(${n.length}) ` + e[0] + "%c ]",
    "color: #1377e4",
    "color: #737373",
    "color: #1478e4",
    ...e[1],
    "color: #1478e4"
  );
}
function jf(e) {
  const t = [], n = e.map((a, i) => {
    const o = Uf(a);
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
      (a) => `background-color: rgba(${a.r}, ${a.g}, ${a.b}, ${a.o}); color:${Pf(a)};`
    )
  ] : null;
}
const xf = (e) => ({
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
}), eo = (e) => ({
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
function to(e) {
  let t, n, a;
  const i = (
    /*#slots*/
    e[165].default
  ), o = Be(
    i,
    e,
    /*$$scope*/
    e[164],
    eo
  );
  return {
    c() {
      t = j("div"), o && o.c(), h(t, "class", "layercake-container svelte-vhzpsp"), ke(() => (
        /*div_elementresize_handler*/
        e[167].call(t)
      )), S(
        t,
        "position",
        /*position*/
        e[5]
      ), S(
        t,
        "top",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), S(
        t,
        "right",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), S(
        t,
        "bottom",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), S(
        t,
        "left",
        /*position*/
        e[5] === "absolute" ? "0" : null
      ), S(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[4] === !1 ? "none" : null
      );
    },
    m(r, l) {
      A(r, t, l), o && o.m(t, null), e[166](t), n = Ha(
        t,
        /*div_elementresize_handler*/
        e[167].bind(t)
      ), a = !0;
    },
    p(r, l) {
      o && o.p && (!a || l[0] & /*element, $activeGetters_d, $_x, $_y, $_z, $_r, $_custom, $_data, $_xNice, $_yNice, $_zNice, $_rNice, $_xReverse, $_yReverse, $_zReverse, $_rReverse, $_xPadding, $_yPadding, $_zPadding, $_rPadding, $_flatData, $_config, $xScale_d, $yScale_d, $zScale_d, $rScale_d*/
      2147483588 | l[1] & /*$width_d, $height_d, $aspectRatio_d, $_containerWidth, $_containerHeight, $_percentRange, $_xDomainSort, $_yDomainSort, $_zDomainSort, $_rDomainSort, $padding_d, $extents_d, $xDomain_d, $yDomain_d, $zDomain_d, $rDomain_d, $xRange_d, $yRange_d, $zRange_d, $rRange_d, $xGet_d, $yGet_d, $zGet_d, $rGet_d*/
      16777215 | l[5] & /*$$scope*/
      512) && Pe(
        o,
        i,
        r,
        /*$$scope*/
        r[164],
        a ? Ue(
          i,
          /*$$scope*/
          r[164],
          l,
          xf
        ) : Je(
          /*$$scope*/
          r[164]
        ),
        eo
      ), l[0] & /*position*/
      32 && S(
        t,
        "position",
        /*position*/
        r[5]
      ), l[0] & /*position*/
      32 && S(
        t,
        "top",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && S(
        t,
        "right",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && S(
        t,
        "bottom",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && S(
        t,
        "left",
        /*position*/
        r[5] === "absolute" ? "0" : null
      ), l[0] & /*pointerEvents*/
      16 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        r[4] === !1 ? "none" : null
      );
    },
    i(r) {
      a || (G(o, r), a = !0);
    },
    o(r) {
      x(o, r), a = !1;
    },
    d(r) {
      r && L(t), o && o.d(r), e[166](null), n();
    }
  };
}
function zf(e) {
  let t, n, a = (
    /*ssr*/
    (e[3] === !0 || typeof window < "u") && to(e)
  );
  return {
    c() {
      a && a.c(), t = Re();
    },
    m(i, o) {
      a && a.m(i, o), A(i, t, o), n = !0;
    },
    p(i, o) {
      /*ssr*/
      i[3] === !0 || typeof window < "u" ? a ? (a.p(i, o), o[0] & /*ssr*/
      8 && G(a, 1)) : (a = to(i), a.c(), G(a, 1), a.m(t.parentNode, t)) : a && (wn(), x(a, 1, 1, () => {
        a = null;
      }), Mn());
    },
    i(i) {
      n || (G(a), n = !0);
    },
    o(i) {
      x(a), n = !1;
    },
    d(i) {
      a && a.d(i), i && L(t);
    }
  };
}
function Of(e, t, n) {
  let a, i, o, r, l, u, s, c, f, m, g, y, _, p, N, C, M, v, U, b, I, F, B, T, J, se, k, P, K, ue, _e, Ne, me, Bt, Ut, Pt, $e, et, tt, nt, Jt, Gt, R, z, O, D, ce, Q, fe, de, Ie, Ft, ji, xi, zi, Oi, Wi, Hi, Yi, qi, Zi, Ki, Qi, Xi, $i, er, { $$slots: Tl = {}, $$scope: tr } = t;
  const Rl = hu(Jf, 200);
  let { ssr: qa = !1 } = t, { pointerEvents: nr = !0 } = t, { position: ar = "relative" } = t, { percentRange: kn = !1 } = t, { width: Za = void 0 } = t, { height: Ka = void 0 } = t, { containerWidth: at = Za || 100 } = t, { containerHeight: it = Ka || 100 } = t, { element: Tn = void 0 } = t, { x: rt = void 0 } = t, { y: ot = void 0 } = t, { z: lt = void 0 } = t, { r: st = void 0 } = t, { data: ut = [] } = t, { xDomain: ct = void 0 } = t, { yDomain: ft = void 0 } = t, { zDomain: dt = void 0 } = t, { rDomain: mt = void 0 } = t, { xNice: Rn = !1 } = t, { yNice: Ln = !1 } = t, { zNice: An = !1 } = t, { rNice: En = !1 } = t, { xPadding: Bn = void 0 } = t, { yPadding: Un = void 0 } = t, { zPadding: Pn = void 0 } = t, { rPadding: Jn = void 0 } = t, { xScale: Gn = hn.x } = t, { yScale: Vt = hn.y } = t, { zScale: Fn = hn.z } = t, { rScale: Vn = hn.r } = t, { xRange: gt = void 0 } = t, { yRange: ht = void 0 } = t, { zRange: yt = void 0 } = t, { rRange: pt = void 0 } = t, { xReverse: jn = !1 } = t, { yReverse: xn = void 0 } = t, { zReverse: zn = !1 } = t, { rReverse: On = !1 } = t, { xDomainSort: Qa = !0 } = t, { yDomainSort: Xa = !0 } = t, { zDomainSort: $a = !0 } = t, { rDomainSort: ei = !0 } = t, { padding: Wn = {} } = t, { extents: Hn = {} } = t, { flatData: jt = void 0 } = t, { custom: Yn = {} } = t, { debug: ti = !1 } = t, ni = !1;
  Cn(() => {
    ni = !0;
  });
  const q = {}, Ge = V(kn);
  w(e, Ge, (d) => n(33, O = d));
  const bt = V(at);
  w(e, bt, (d) => n(32, z = d));
  const _t = V(it);
  w(e, _t, (d) => n(31, R = d));
  const qn = V(pi(Hn));
  w(e, qn, (d) => n(182, Gt = d));
  const Zn = V(ut);
  w(e, Zn, (d) => n(12, m = d));
  const xt = V(jt || ut);
  w(e, xt, (d) => n(11, f = d));
  const Kn = V(Wn);
  w(e, Kn, (d) => n(181, Jt = d));
  const Nt = V(je(rt));
  w(e, Nt, (d) => n(30, nt = d));
  const Dt = V(je(ot));
  w(e, Dt, (d) => n(29, tt = d));
  const St = V(je(lt));
  w(e, St, (d) => n(28, et = d));
  const It = V(je(st));
  w(e, It, (d) => n(27, $e = d));
  const Qn = V(ct);
  w(e, Qn, (d) => n(180, Pt = d));
  const Xn = V(ft);
  w(e, Xn, (d) => n(179, Ut = d));
  const $n = V(dt);
  w(e, $n, (d) => n(178, Bt = d));
  const ea = V(mt);
  w(e, ea, (d) => n(177, me = d));
  const zt = V(Rn);
  w(e, zt, (d) => n(26, Ne = d));
  const Ot = V(Ln);
  w(e, Ot, (d) => n(25, _e = d));
  const Wt = V(An);
  w(e, Wt, (d) => n(24, ue = d));
  const Ht = V(En);
  w(e, Ht, (d) => n(23, K = d));
  const Yt = V(jn);
  w(e, Yt, (d) => n(22, P = d));
  const qt = V(a);
  w(e, qt, (d) => n(21, k = d));
  const Zt = V(zn);
  w(e, Zt, (d) => n(20, se = d));
  const Kt = V(On);
  w(e, Kt, (d) => n(19, J = d));
  const Qt = V(Bn);
  w(e, Qt, (d) => n(18, T = d));
  const Xt = V(Un);
  w(e, Xt, (d) => n(17, B = d));
  const $t = V(Pn);
  w(e, $t, (d) => n(16, F = d));
  const en = V(Jn);
  w(e, en, (d) => n(15, I = d));
  const ta = V(gt);
  w(e, ta, (d) => n(176, b = d));
  const na = V(ht);
  w(e, na, (d) => n(175, U = d));
  const aa = V(yt);
  w(e, aa, (d) => n(174, v = d));
  const ia = V(pt);
  w(e, ia, (d) => n(173, M = d));
  const tn = V(Gn);
  w(e, tn, (d) => n(172, C = d));
  const nn = V(Vt);
  w(e, nn, (d) => n(171, N = d));
  const an = V(Fn);
  w(e, an, (d) => n(170, p = d));
  const rn = V(Vn);
  w(e, rn, (d) => n(169, _ = d));
  const ra = V(Qa);
  w(e, ra, (d) => n(37, fe = d));
  const oa = V(Xa);
  w(e, oa, (d) => n(38, de = d));
  const la = V($a);
  w(e, la, (d) => n(39, Ie = d));
  const sa = V(ei);
  w(e, sa, (d) => n(40, Ft = d));
  const ua = V(q);
  w(e, ua, (d) => n(13, g = d));
  const ca = V(Yn);
  w(e, ca, (d) => n(14, y = d));
  const fa = $([Nt, Dt, St, It], ([d, Ae, Ce, oe]) => {
    const We = {};
    return d && (We.x = d), Ae && (We.y = Ae), Ce && (We.z = Ce), oe && (We.r = oe), We;
  });
  w(e, fa, (d) => n(10, s = d));
  const da = $([Kn, bt, _t], ([d]) => Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, d));
  w(e, da, (d) => n(41, ji = d));
  const ma = $([bt, _t, da], ([d, Ae, Ce]) => {
    const oe = {};
    return oe.top = Ce.top, oe.right = d - Ce.right, oe.bottom = Ae - Ce.bottom, oe.left = Ce.left, oe.width = oe.right - oe.left, oe.height = oe.bottom - oe.top, oe.width <= 0 && ni === !0 && console.warn("[LayerCake] Target div has zero or negative width. Did you forget to set an explicit width in CSS on the container?"), oe.height <= 0 && ni === !0 && console.warn("[LayerCake] Target div has zero or negative height. Did you forget to set an explicit height in CSS on the container?"), oe;
  });
  w(e, ma, (d) => n(163, c = d));
  const Fe = $([ma], ([d]) => d.width);
  w(e, Fe, (d) => n(34, D = d));
  const Ve = $([ma], ([d]) => d.height);
  w(e, Ve, (d) => n(35, ce = d));
  const De = $(
    [
      xt,
      fa,
      qn,
      tn,
      nn,
      rn,
      an,
      ra,
      oa,
      la,
      sa
    ],
    ([
      d,
      Ae,
      Ce,
      oe,
      We,
      El,
      Bl,
      Ul,
      Pl,
      Jl,
      Gl
    ]) => {
      const Fl = {
        x: { scale: oe, sort: Ul },
        y: { scale: We, sort: Pl },
        r: { scale: El, sort: Gl },
        z: { scale: Bl, sort: Jl }
      }, di = pi(Ae, Ce), Vl = Object.fromEntries(Object.keys(di).map((mi) => [mi, Fl[mi]]));
      return Object.keys(di).length > 0 ? { ...bu(d, di, Vl), ...Ce } : {};
    }
  );
  w(e, De, (d) => n(42, xi = d));
  const ga = $([De, Qn], Na("x"));
  w(e, ga, (d) => n(43, zi = d));
  const ha = $([De, Xn], Na("y"));
  w(e, ha, (d) => n(44, Oi = d));
  const ya = $([De, $n], Na("z"));
  w(e, ya, (d) => n(45, Wi = d));
  const pa = $([De, ea], Na("r"));
  w(e, pa, (d) => n(46, Hi = d));
  const on = $(
    [
      tn,
      De,
      ga,
      Qt,
      zt,
      Yt,
      Fe,
      Ve,
      ta,
      Ge
    ],
    wa("x")
  );
  w(e, on, (d) => n(9, u = d));
  const ai = $([Nt, on], Ma);
  w(e, ai, (d) => n(51, Qi = d));
  const ln = $(
    [
      nn,
      De,
      ha,
      Xt,
      Ot,
      qt,
      Fe,
      Ve,
      na,
      Ge
    ],
    wa("y")
  );
  w(e, ln, (d) => n(8, l = d));
  const ii = $([Dt, ln], Ma);
  w(e, ii, (d) => n(52, Xi = d));
  const sn = $(
    [
      an,
      De,
      ya,
      $t,
      Wt,
      Zt,
      Fe,
      Ve,
      aa,
      Ge
    ],
    wa("z")
  );
  w(e, sn, (d) => n(7, r = d));
  const ri = $([St, sn], Ma);
  w(e, ri, (d) => n(53, $i = d));
  const un = $(
    [
      rn,
      De,
      pa,
      en,
      Ht,
      Kt,
      Fe,
      Ve,
      ia,
      Ge
    ],
    wa("r")
  );
  w(e, un, (d) => n(6, o = d));
  const oi = $([It, un], Ma);
  w(e, oi, (d) => n(54, er = d));
  const li = $([on], va);
  w(e, li, (d) => n(47, Yi = d));
  const si = $([ln], va);
  w(e, si, (d) => n(48, qi = d));
  const ui = $([sn], va);
  w(e, ui, (d) => n(49, Zi = d));
  const ci = $([un], va);
  w(e, ci, (d) => n(50, Ki = d));
  const fi = $([Fe, Ve], ([d, Ae]) => d / Ae);
  w(e, fi, (d) => n(36, Q = d));
  function Ll(d) {
    ze[d ? "unshift" : "push"](() => {
      Tn = d, n(2, Tn);
    });
  }
  function Al() {
    at = this.clientWidth, it = this.clientHeight, n(0, at), n(1, it);
  }
  return e.$$set = (d) => {
    "ssr" in d && n(3, qa = d.ssr), "pointerEvents" in d && n(4, nr = d.pointerEvents), "position" in d && n(5, ar = d.position), "percentRange" in d && n(119, kn = d.percentRange), "width" in d && n(120, Za = d.width), "height" in d && n(121, Ka = d.height), "containerWidth" in d && n(0, at = d.containerWidth), "containerHeight" in d && n(1, it = d.containerHeight), "element" in d && n(2, Tn = d.element), "x" in d && n(122, rt = d.x), "y" in d && n(123, ot = d.y), "z" in d && n(124, lt = d.z), "r" in d && n(125, st = d.r), "data" in d && n(126, ut = d.data), "xDomain" in d && n(127, ct = d.xDomain), "yDomain" in d && n(128, ft = d.yDomain), "zDomain" in d && n(129, dt = d.zDomain), "rDomain" in d && n(130, mt = d.rDomain), "xNice" in d && n(131, Rn = d.xNice), "yNice" in d && n(132, Ln = d.yNice), "zNice" in d && n(133, An = d.zNice), "rNice" in d && n(134, En = d.rNice), "xPadding" in d && n(135, Bn = d.xPadding), "yPadding" in d && n(136, Un = d.yPadding), "zPadding" in d && n(137, Pn = d.zPadding), "rPadding" in d && n(138, Jn = d.rPadding), "xScale" in d && n(139, Gn = d.xScale), "yScale" in d && n(140, Vt = d.yScale), "zScale" in d && n(141, Fn = d.zScale), "rScale" in d && n(142, Vn = d.rScale), "xRange" in d && n(143, gt = d.xRange), "yRange" in d && n(144, ht = d.yRange), "zRange" in d && n(145, yt = d.zRange), "rRange" in d && n(146, pt = d.rRange), "xReverse" in d && n(147, jn = d.xReverse), "yReverse" in d && n(148, xn = d.yReverse), "zReverse" in d && n(149, zn = d.zReverse), "rReverse" in d && n(150, On = d.rReverse), "xDomainSort" in d && n(151, Qa = d.xDomainSort), "yDomainSort" in d && n(152, Xa = d.yDomainSort), "zDomainSort" in d && n(153, $a = d.zDomainSort), "rDomainSort" in d && n(154, ei = d.rDomainSort), "padding" in d && n(155, Wn = d.padding), "extents" in d && n(156, Hn = d.extents), "flatData" in d && n(157, jt = d.flatData), "custom" in d && n(158, Yn = d.custom), "debug" in d && n(159, ti = d.debug), "$$scope" in d && n(164, tr = d.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty[4] & /*yReverse, yScale*/
    16842752 && n(162, a = typeof xn > "u" ? typeof Vt.bandwidth != "function" : xn), e.$$.dirty[3] & /*x*/
    536870912 && rt && n(160, q.x = rt, q), e.$$.dirty[3] & /*y*/
    1073741824 && ot && n(160, q.y = ot, q), e.$$.dirty[4] & /*z*/
    1 && lt && n(160, q.z = lt, q), e.$$.dirty[4] & /*r*/
    2 && st && n(160, q.r = st, q), e.$$.dirty[4] & /*xDomain*/
    8 && ct && n(160, q.xDomain = ct, q), e.$$.dirty[4] & /*yDomain*/
    16 && ft && n(160, q.yDomain = ft, q), e.$$.dirty[4] & /*zDomain*/
    32 && dt && n(160, q.zDomain = dt, q), e.$$.dirty[4] & /*rDomain*/
    64 && mt && n(160, q.rDomain = mt, q), e.$$.dirty[4] & /*xRange*/
    524288 && gt && n(160, q.xRange = gt, q), e.$$.dirty[4] & /*yRange*/
    1048576 && ht && n(160, q.yRange = ht, q), e.$$.dirty[4] & /*zRange*/
    2097152 && yt && n(160, q.zRange = yt, q), e.$$.dirty[4] & /*rRange*/
    4194304 && pt && n(160, q.rRange = pt, q), e.$$.dirty[3] & /*percentRange*/
    67108864 && W(Ge, O = kn, O), e.$$.dirty[0] & /*containerWidth*/
    1 && W(bt, z = at, z), e.$$.dirty[0] & /*containerHeight*/
    2 && W(_t, R = it, R), e.$$.dirty[5] & /*extents*/
    2 && W(qn, Gt = pi(Hn), Gt), e.$$.dirty[4] & /*data*/
    4 && W(Zn, m = ut, m), e.$$.dirty[4] & /*data*/
    4 | e.$$.dirty[5] & /*flatData*/
    4 && W(xt, f = jt || ut, f), e.$$.dirty[5] & /*padding*/
    1 && W(Kn, Jt = Wn, Jt), e.$$.dirty[3] & /*x*/
    536870912 && W(Nt, nt = je(rt), nt), e.$$.dirty[3] & /*y*/
    1073741824 && W(Dt, tt = je(ot), tt), e.$$.dirty[4] & /*z*/
    1 && W(St, et = je(lt), et), e.$$.dirty[4] & /*r*/
    2 && W(It, $e = je(st), $e), e.$$.dirty[4] & /*xDomain*/
    8 && W(Qn, Pt = ct, Pt), e.$$.dirty[4] & /*yDomain*/
    16 && W(Xn, Ut = ft, Ut), e.$$.dirty[4] & /*zDomain*/
    32 && W($n, Bt = dt, Bt), e.$$.dirty[4] & /*rDomain*/
    64 && W(ea, me = mt, me), e.$$.dirty[4] & /*xNice*/
    128 && W(zt, Ne = Rn, Ne), e.$$.dirty[4] & /*yNice*/
    256 && W(Ot, _e = Ln, _e), e.$$.dirty[4] & /*zNice*/
    512 && W(Wt, ue = An, ue), e.$$.dirty[4] & /*rNice*/
    1024 && W(Ht, K = En, K), e.$$.dirty[4] & /*xReverse*/
    8388608 && W(Yt, P = jn, P), e.$$.dirty[5] & /*yReverseValue*/
    128 && W(qt, k = a, k), e.$$.dirty[4] & /*zReverse*/
    33554432 && W(Zt, se = zn, se), e.$$.dirty[4] & /*rReverse*/
    67108864 && W(Kt, J = On, J), e.$$.dirty[4] & /*xPadding*/
    2048 && W(Qt, T = Bn, T), e.$$.dirty[4] & /*yPadding*/
    4096 && W(Xt, B = Un, B), e.$$.dirty[4] & /*zPadding*/
    8192 && W($t, F = Pn, F), e.$$.dirty[4] & /*rPadding*/
    16384 && W(en, I = Jn, I), e.$$.dirty[4] & /*xRange*/
    524288 && W(ta, b = gt, b), e.$$.dirty[4] & /*yRange*/
    1048576 && W(na, U = ht, U), e.$$.dirty[4] & /*zRange*/
    2097152 && W(aa, v = yt, v), e.$$.dirty[4] & /*rRange*/
    4194304 && W(ia, M = pt, M), e.$$.dirty[4] & /*xScale*/
    32768 && W(tn, C = Gn, C), e.$$.dirty[4] & /*yScale*/
    65536 && W(nn, N = Vt, N), e.$$.dirty[4] & /*zScale*/
    131072 && W(an, p = Fn, p), e.$$.dirty[4] & /*rScale*/
    262144 && W(rn, _ = Vn, _), e.$$.dirty[5] & /*custom*/
    8 && W(ca, y = Yn, y), e.$$.dirty[5] & /*config*/
    32 && W(ua, g = q, g), e.$$.dirty[5] & /*context*/
    64 && ts("LayerCake", i), e.$$.dirty[0] & /*ssr, $_data, $_flatData, $activeGetters_d, $xScale_d, $yScale_d, $zScale_d, $rScale_d*/
    8136 | e.$$.dirty[5] & /*$box_d, debug, flatData, config*/
    308 && c && ti === !0 && (qa === !0 || typeof window < "u") && Rl({
      data: m,
      flatData: typeof jt < "u" ? f : null,
      boundingBox: c,
      activeGetters: s,
      x: q.x,
      y: q.y,
      z: q.z,
      r: q.r,
      xScale: u,
      yScale: l,
      zScale: r,
      rScale: o
    });
  }, n(161, i = {
    activeGetters: fa,
    width: Fe,
    height: Ve,
    percentRange: Ge,
    aspectRatio: fi,
    containerWidth: bt,
    containerHeight: _t,
    x: Nt,
    y: Dt,
    z: St,
    r: It,
    custom: ca,
    data: Zn,
    xNice: zt,
    yNice: Ot,
    zNice: Wt,
    rNice: Ht,
    xDomainSort: ra,
    yDomainSort: oa,
    zDomainSort: la,
    rDomainSort: sa,
    xReverse: Yt,
    yReverse: qt,
    zReverse: Zt,
    rReverse: Kt,
    xPadding: Qt,
    yPadding: Xt,
    zPadding: $t,
    rPadding: en,
    padding: da,
    flatData: xt,
    extents: De,
    xDomain: ga,
    yDomain: ha,
    zDomain: ya,
    rDomain: pa,
    xRange: li,
    yRange: si,
    zRange: ui,
    rRange: ci,
    config: ua,
    xScale: on,
    xGet: ai,
    yScale: ln,
    yGet: ii,
    zScale: sn,
    zGet: ri,
    rScale: un,
    rGet: oi
  }), [
    at,
    it,
    Tn,
    qa,
    nr,
    ar,
    o,
    r,
    l,
    u,
    s,
    f,
    m,
    g,
    y,
    I,
    F,
    B,
    T,
    J,
    se,
    k,
    P,
    K,
    ue,
    _e,
    Ne,
    $e,
    et,
    tt,
    nt,
    R,
    z,
    O,
    D,
    ce,
    Q,
    fe,
    de,
    Ie,
    Ft,
    ji,
    xi,
    zi,
    Oi,
    Wi,
    Hi,
    Yi,
    qi,
    Zi,
    Ki,
    Qi,
    Xi,
    $i,
    er,
    Ge,
    bt,
    _t,
    qn,
    Zn,
    xt,
    Kn,
    Nt,
    Dt,
    St,
    It,
    Qn,
    Xn,
    $n,
    ea,
    zt,
    Ot,
    Wt,
    Ht,
    Yt,
    qt,
    Zt,
    Kt,
    Qt,
    Xt,
    $t,
    en,
    ta,
    na,
    aa,
    ia,
    tn,
    nn,
    an,
    rn,
    ra,
    oa,
    la,
    sa,
    ua,
    ca,
    fa,
    da,
    ma,
    Fe,
    Ve,
    De,
    ga,
    ha,
    ya,
    pa,
    on,
    ai,
    ln,
    ii,
    sn,
    ri,
    un,
    oi,
    li,
    si,
    ui,
    ci,
    fi,
    kn,
    Za,
    Ka,
    rt,
    ot,
    lt,
    st,
    ut,
    ct,
    ft,
    dt,
    mt,
    Rn,
    Ln,
    An,
    En,
    Bn,
    Un,
    Pn,
    Jn,
    Gn,
    Vt,
    Fn,
    Vn,
    gt,
    ht,
    yt,
    pt,
    jn,
    xn,
    zn,
    On,
    Qa,
    Xa,
    $a,
    ei,
    Wn,
    Hn,
    jt,
    Yn,
    ti,
    q,
    i,
    a,
    c,
    tr,
    Tl,
    Ll,
    Al
  ];
}
class Wf extends re {
  constructor(t) {
    super(), ie(
      this,
      t,
      Of,
      zf,
      ae,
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
const Hf = (e) => ({ element: e & /*element*/
1 }), no = (e) => ({ element: (
  /*element*/
  e[0]
) });
function Yf(e) {
  let t, n;
  const a = (
    /*#slots*/
    e[11].default
  ), i = Be(
    a,
    e,
    /*$$scope*/
    e[10],
    no
  );
  return {
    c() {
      t = j("div"), i && i.c(), h(t, "class", "layercake-layout-html svelte-1bu60uu"), h(
        t,
        "role",
        /*roleVal*/
        e[6]
      ), h(
        t,
        "aria-label",
        /*label*/
        e[3]
      ), h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        e[4]
      ), h(
        t,
        "aria-describedby",
        /*describedBy*/
        e[5]
      ), S(
        t,
        "z-index",
        /*zIndex*/
        e[1]
      ), S(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[2] === !1 ? "none" : null
      ), S(
        t,
        "top",
        /*$padding*/
        e[7].top + "px"
      ), S(
        t,
        "right",
        /*$padding*/
        e[7].right + "px"
      ), S(
        t,
        "bottom",
        /*$padding*/
        e[7].bottom + "px"
      ), S(
        t,
        "left",
        /*$padding*/
        e[7].left + "px"
      );
    },
    m(o, r) {
      A(o, t, r), i && i.m(t, null), e[12](t), n = !0;
    },
    p(o, [r]) {
      i && i.p && (!n || r & /*$$scope, element*/
      1025) && Pe(
        i,
        a,
        o,
        /*$$scope*/
        o[10],
        n ? Ue(
          a,
          /*$$scope*/
          o[10],
          r,
          Hf
        ) : Je(
          /*$$scope*/
          o[10]
        ),
        no
      ), (!n || r & /*roleVal*/
      64) && h(
        t,
        "role",
        /*roleVal*/
        o[6]
      ), (!n || r & /*label*/
      8) && h(
        t,
        "aria-label",
        /*label*/
        o[3]
      ), (!n || r & /*labelledBy*/
      16) && h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        o[4]
      ), (!n || r & /*describedBy*/
      32) && h(
        t,
        "aria-describedby",
        /*describedBy*/
        o[5]
      ), r & /*zIndex*/
      2 && S(
        t,
        "z-index",
        /*zIndex*/
        o[1]
      ), r & /*pointerEvents*/
      4 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        o[2] === !1 ? "none" : null
      ), r & /*$padding*/
      128 && S(
        t,
        "top",
        /*$padding*/
        o[7].top + "px"
      ), r & /*$padding*/
      128 && S(
        t,
        "right",
        /*$padding*/
        o[7].right + "px"
      ), r & /*$padding*/
      128 && S(
        t,
        "bottom",
        /*$padding*/
        o[7].bottom + "px"
      ), r & /*$padding*/
      128 && S(
        t,
        "left",
        /*$padding*/
        o[7].left + "px"
      );
    },
    i(o) {
      n || (G(i, o), n = !0);
    },
    o(o) {
      x(i, o), n = !1;
    },
    d(o) {
      o && L(t), i && i.d(o), e[12](null);
    }
  };
}
function qf(e, t, n) {
  let a, i, { $$slots: o = {}, $$scope: r } = t;
  const { padding: l } = Ke("LayerCake");
  w(e, l, (p) => n(7, i = p));
  let { element: u = void 0 } = t, { zIndex: s = void 0 } = t, { pointerEvents: c = void 0 } = t, { role: f = void 0 } = t, { label: m = void 0 } = t, { labelledBy: g = void 0 } = t, { describedBy: y = void 0 } = t;
  function _(p) {
    ze[p ? "unshift" : "push"](() => {
      u = p, n(0, u);
    });
  }
  return e.$$set = (p) => {
    "element" in p && n(0, u = p.element), "zIndex" in p && n(1, s = p.zIndex), "pointerEvents" in p && n(2, c = p.pointerEvents), "role" in p && n(9, f = p.role), "label" in p && n(3, m = p.label), "labelledBy" in p && n(4, g = p.labelledBy), "describedBy" in p && n(5, y = p.describedBy), "$$scope" in p && n(10, r = p.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*role, label, labelledBy, describedBy*/
    568 && n(6, a = f || (m || g || y ? "figure" : void 0));
  }, [
    u,
    s,
    c,
    m,
    g,
    y,
    a,
    i,
    l,
    f,
    r,
    o,
    _
  ];
}
class ao extends re {
  constructor(t) {
    super(), ie(this, t, qf, Yf, ae, {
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
const Zf = (e) => ({ element: e & /*element*/
1 }), io = (e) => ({ element: (
  /*element*/
  e[0]
) }), Kf = (e) => ({ element: e & /*element*/
1 }), ro = (e) => ({ element: (
  /*element*/
  e[0]
) }), Qf = (e) => ({ element: e & /*element*/
1 }), oo = (e) => ({ element: (
  /*element*/
  e[0]
) });
function lo(e) {
  let t, n;
  return {
    c() {
      t = X("title"), n = he(
        /*title*/
        e[8]
      );
    },
    m(a, i) {
      A(a, t, i), E(t, n);
    },
    p(a, i) {
      i & /*title*/
      256 && Oe(
        n,
        /*title*/
        a[8]
      );
    },
    d(a) {
      a && L(t);
    }
  };
}
function Xf(e) {
  let t, n = (
    /*title*/
    e[8] && lo(e)
  );
  return {
    c() {
      n && n.c(), t = Re();
    },
    m(a, i) {
      n && n.m(a, i), A(a, t, i);
    },
    p(a, i) {
      /*title*/
      a[8] ? n ? n.p(a, i) : (n = lo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && L(t);
    }
  };
}
function $f(e) {
  let t, n, a, i, o;
  const r = (
    /*#slots*/
    e[16].title
  ), l = Be(
    r,
    e,
    /*$$scope*/
    e[15],
    oo
  ), u = l || Xf(e), s = (
    /*#slots*/
    e[16].defs
  ), c = Be(
    s,
    e,
    /*$$scope*/
    e[15],
    ro
  ), f = (
    /*#slots*/
    e[16].default
  ), m = Be(
    f,
    e,
    /*$$scope*/
    e[15],
    io
  );
  return {
    c() {
      t = X("svg"), u && u.c(), n = X("defs"), c && c.c(), a = X("g"), m && m.c(), h(a, "class", "layercake-layout-svg_g"), h(a, "transform", i = "translate(" + /*$padding*/
      e[11].left + ", " + /*$padding*/
      e[11].top + ")"), h(t, "class", "layercake-layout-svg svelte-u84d8d"), h(
        t,
        "viewBox",
        /*viewBox*/
        e[4]
      ), h(
        t,
        "width",
        /*$containerWidth*/
        e[9]
      ), h(
        t,
        "height",
        /*$containerHeight*/
        e[10]
      ), h(
        t,
        "aria-label",
        /*label*/
        e[5]
      ), h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        e[6]
      ), h(
        t,
        "aria-describedby",
        /*describedBy*/
        e[7]
      ), S(
        t,
        "z-index",
        /*zIndex*/
        e[2]
      ), S(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[3] === !1 ? "none" : null
      );
    },
    m(g, y) {
      A(g, t, y), u && u.m(t, null), E(t, n), c && c.m(n, null), E(t, a), m && m.m(a, null), e[17](a), e[18](t), o = !0;
    },
    p(g, [y]) {
      l ? l.p && (!o || y & /*$$scope, element*/
      32769) && Pe(
        l,
        r,
        g,
        /*$$scope*/
        g[15],
        o ? Ue(
          r,
          /*$$scope*/
          g[15],
          y,
          Qf
        ) : Je(
          /*$$scope*/
          g[15]
        ),
        oo
      ) : u && u.p && (!o || y & /*title*/
      256) && u.p(g, o ? y : -1), c && c.p && (!o || y & /*$$scope, element*/
      32769) && Pe(
        c,
        s,
        g,
        /*$$scope*/
        g[15],
        o ? Ue(
          s,
          /*$$scope*/
          g[15],
          y,
          Kf
        ) : Je(
          /*$$scope*/
          g[15]
        ),
        ro
      ), m && m.p && (!o || y & /*$$scope, element*/
      32769) && Pe(
        m,
        f,
        g,
        /*$$scope*/
        g[15],
        o ? Ue(
          f,
          /*$$scope*/
          g[15],
          y,
          Zf
        ) : Je(
          /*$$scope*/
          g[15]
        ),
        io
      ), (!o || y & /*$padding*/
      2048 && i !== (i = "translate(" + /*$padding*/
      g[11].left + ", " + /*$padding*/
      g[11].top + ")")) && h(a, "transform", i), (!o || y & /*viewBox*/
      16) && h(
        t,
        "viewBox",
        /*viewBox*/
        g[4]
      ), (!o || y & /*$containerWidth*/
      512) && h(
        t,
        "width",
        /*$containerWidth*/
        g[9]
      ), (!o || y & /*$containerHeight*/
      1024) && h(
        t,
        "height",
        /*$containerHeight*/
        g[10]
      ), (!o || y & /*label*/
      32) && h(
        t,
        "aria-label",
        /*label*/
        g[5]
      ), (!o || y & /*labelledBy*/
      64) && h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        g[6]
      ), (!o || y & /*describedBy*/
      128) && h(
        t,
        "aria-describedby",
        /*describedBy*/
        g[7]
      ), y & /*zIndex*/
      4 && S(
        t,
        "z-index",
        /*zIndex*/
        g[2]
      ), y & /*pointerEvents*/
      8 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        g[3] === !1 ? "none" : null
      );
    },
    i(g) {
      o || (G(u, g), G(c, g), G(m, g), o = !0);
    },
    o(g) {
      x(u, g), x(c, g), x(m, g), o = !1;
    },
    d(g) {
      g && L(t), u && u.d(g), c && c.d(g), m && m.d(g), e[17](null), e[18](null);
    }
  };
}
function e1(e, t, n) {
  let a, i, o, { $$slots: r = {}, $$scope: l } = t, { element: u = void 0 } = t, { innerElement: s = void 0 } = t, { zIndex: c = void 0 } = t, { pointerEvents: f = void 0 } = t, { viewBox: m = void 0 } = t, { label: g = void 0 } = t, { labelledBy: y = void 0 } = t, { describedBy: _ = void 0 } = t, { title: p = void 0 } = t;
  const { containerWidth: N, containerHeight: C, padding: M } = Ke("LayerCake");
  w(e, N, (b) => n(9, a = b)), w(e, C, (b) => n(10, i = b)), w(e, M, (b) => n(11, o = b));
  function v(b) {
    ze[b ? "unshift" : "push"](() => {
      s = b, n(1, s);
    });
  }
  function U(b) {
    ze[b ? "unshift" : "push"](() => {
      u = b, n(0, u);
    });
  }
  return e.$$set = (b) => {
    "element" in b && n(0, u = b.element), "innerElement" in b && n(1, s = b.innerElement), "zIndex" in b && n(2, c = b.zIndex), "pointerEvents" in b && n(3, f = b.pointerEvents), "viewBox" in b && n(4, m = b.viewBox), "label" in b && n(5, g = b.label), "labelledBy" in b && n(6, y = b.labelledBy), "describedBy" in b && n(7, _ = b.describedBy), "title" in b && n(8, p = b.title), "$$scope" in b && n(15, l = b.$$scope);
  }, [
    u,
    s,
    c,
    f,
    m,
    g,
    y,
    _,
    p,
    a,
    i,
    o,
    N,
    C,
    M,
    l,
    r,
    v,
    U
  ];
}
class t1 extends re {
  constructor(t) {
    super(), ie(this, t, e1, $f, ae, {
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
const n1 = (e) => ({ element: e & /*element*/
1 }), so = (e) => ({ element: (
  /*element*/
  e[0]
) }), a1 = (e) => ({ element: e & /*element*/
1 }), uo = (e) => ({ element: (
  /*element*/
  e[0]
) }), i1 = (e) => ({ element: e & /*element*/
1 }), co = (e) => ({ element: (
  /*element*/
  e[0]
) });
function fo(e) {
  let t, n;
  return {
    c() {
      t = X("title"), n = he(
        /*title*/
        e[7]
      );
    },
    m(a, i) {
      A(a, t, i), E(t, n);
    },
    p(a, i) {
      i & /*title*/
      128 && Oe(
        n,
        /*title*/
        a[7]
      );
    },
    d(a) {
      a && L(t);
    }
  };
}
function r1(e) {
  let t, n = (
    /*title*/
    e[7] && fo(e)
  );
  return {
    c() {
      n && n.c(), t = Re();
    },
    m(a, i) {
      n && n.m(a, i), A(a, t, i);
    },
    p(a, i) {
      /*title*/
      a[7] ? n ? n.p(a, i) : (n = fo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && L(t);
    }
  };
}
function o1(e) {
  let t, n, a;
  const i = (
    /*#slots*/
    e[12].title
  ), o = Be(
    i,
    e,
    /*$$scope*/
    e[11],
    co
  ), r = o || r1(e), l = (
    /*#slots*/
    e[12].defs
  ), u = Be(
    l,
    e,
    /*$$scope*/
    e[11],
    uo
  ), s = (
    /*#slots*/
    e[12].default
  ), c = Be(
    s,
    e,
    /*$$scope*/
    e[11],
    so
  );
  return {
    c() {
      t = X("svg"), r && r.c(), n = X("defs"), u && u.c(), c && c.c(), h(
        t,
        "viewBox",
        /*viewBox*/
        e[1]
      ), h(t, "preserveAspectRatio", "none"), S(t, "right", "0px"), S(t, "bottom", "0px"), h(
        t,
        "aria-label",
        /*label*/
        e[4]
      ), h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        e[5]
      ), h(
        t,
        "aria-describedby",
        /*describedBy*/
        e[6]
      ), h(t, "class", "svelte-6sm8ei"), S(
        t,
        "z-index",
        /*zIndex*/
        e[2]
      ), S(
        t,
        "pointer-events",
        /*pointerEvents*/
        e[3] === !1 ? "none" : null
      ), S(
        t,
        "top",
        /*$padding*/
        e[8].top + "px"
      ), S(
        t,
        "left",
        /*$padding*/
        e[8].left + "px"
      ), S(t, "width", `calc(100% - ${/*$padding*/
      e[8].left + /*$padding*/
      e[8].right}px)`), S(t, "height", `calc(100% - ${/*$padding*/
      e[8].top + /*$padding*/
      e[8].bottom}px)`);
    },
    m(f, m) {
      A(f, t, m), r && r.m(t, null), E(t, n), u && u.m(n, null), c && c.m(t, null), e[13](t), a = !0;
    },
    p(f, [m]) {
      o ? o.p && (!a || m & /*$$scope, element*/
      2049) && Pe(
        o,
        i,
        f,
        /*$$scope*/
        f[11],
        a ? Ue(
          i,
          /*$$scope*/
          f[11],
          m,
          i1
        ) : Je(
          /*$$scope*/
          f[11]
        ),
        co
      ) : r && r.p && (!a || m & /*title*/
      128) && r.p(f, a ? m : -1), u && u.p && (!a || m & /*$$scope, element*/
      2049) && Pe(
        u,
        l,
        f,
        /*$$scope*/
        f[11],
        a ? Ue(
          l,
          /*$$scope*/
          f[11],
          m,
          a1
        ) : Je(
          /*$$scope*/
          f[11]
        ),
        uo
      ), c && c.p && (!a || m & /*$$scope, element*/
      2049) && Pe(
        c,
        s,
        f,
        /*$$scope*/
        f[11],
        a ? Ue(
          s,
          /*$$scope*/
          f[11],
          m,
          n1
        ) : Je(
          /*$$scope*/
          f[11]
        ),
        so
      ), (!a || m & /*viewBox*/
      2) && h(
        t,
        "viewBox",
        /*viewBox*/
        f[1]
      ), (!a || m & /*label*/
      16) && h(
        t,
        "aria-label",
        /*label*/
        f[4]
      ), (!a || m & /*labelledBy*/
      32) && h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        f[5]
      ), (!a || m & /*describedBy*/
      64) && h(
        t,
        "aria-describedby",
        /*describedBy*/
        f[6]
      ), m & /*zIndex*/
      4 && S(
        t,
        "z-index",
        /*zIndex*/
        f[2]
      ), m & /*pointerEvents*/
      8 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        f[3] === !1 ? "none" : null
      ), m & /*$padding*/
      256 && S(
        t,
        "top",
        /*$padding*/
        f[8].top + "px"
      ), m & /*$padding*/
      256 && S(
        t,
        "left",
        /*$padding*/
        f[8].left + "px"
      ), m & /*$padding*/
      256 && S(t, "width", `calc(100% - ${/*$padding*/
      f[8].left + /*$padding*/
      f[8].right}px)`), m & /*$padding*/
      256 && S(t, "height", `calc(100% - ${/*$padding*/
      f[8].top + /*$padding*/
      f[8].bottom}px)`);
    },
    i(f) {
      a || (G(r, f), G(u, f), G(c, f), a = !0);
    },
    o(f) {
      x(r, f), x(u, f), x(c, f), a = !1;
    },
    d(f) {
      f && L(t), r && r.d(f), u && u.d(f), c && c.d(f), e[13](null);
    }
  };
}
function l1(e, t, n) {
  let a, { $$slots: i = {}, $$scope: o } = t;
  const { padding: r } = Ke("LayerCake");
  w(e, r, (N) => n(8, a = N));
  let { element: l = void 0 } = t, { zIndex: u = void 0 } = t, { pointerEvents: s = void 0 } = t, { fixedAspectRatio: c = 1 } = t, { viewBox: f = `0 0 100 ${100 / c}` } = t, { label: m = void 0 } = t, { labelledBy: g = void 0 } = t, { describedBy: y = void 0 } = t, { title: _ = void 0 } = t;
  function p(N) {
    ze[N ? "unshift" : "push"](() => {
      l = N, n(0, l);
    });
  }
  return e.$$set = (N) => {
    "element" in N && n(0, l = N.element), "zIndex" in N && n(2, u = N.zIndex), "pointerEvents" in N && n(3, s = N.pointerEvents), "fixedAspectRatio" in N && n(10, c = N.fixedAspectRatio), "viewBox" in N && n(1, f = N.viewBox), "label" in N && n(4, m = N.label), "labelledBy" in N && n(5, g = N.labelledBy), "describedBy" in N && n(6, y = N.describedBy), "title" in N && n(7, _ = N.title), "$$scope" in N && n(11, o = N.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*fixedAspectRatio*/
    1024 && n(1, f = `0 0 100 ${100 / c}`);
  }, [
    l,
    f,
    u,
    s,
    m,
    g,
    y,
    _,
    a,
    r,
    c,
    o,
    i,
    p
  ];
}
class s1 extends re {
  constructor(t) {
    super(), ie(this, t, l1, o1, ae, {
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
function mo(e, t = (n) => n) {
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
function ka(e) {
  return function() {
    return e;
  };
}
function u1(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function go(e, t) {
  if ((r = e.length) > 1)
    for (var n = 1, a, i, o = e[t[0]], r, l = o.length; n < r; ++n)
      for (i = o, o = e[t[n]], a = 0; a < l; ++a)
        o[a][1] += o[a][0] = isNaN(i[a][1]) ? i[a][0] : i[a][1];
}
function ho(e) {
  for (var t = e.length, n = new Array(t); --t >= 0; )
    n[t] = t;
  return n;
}
function c1(e, t) {
  return e[t];
}
function f1(e) {
  const t = [];
  return t.key = e, t;
}
function d1() {
  var e = ka([]), t = ho, n = go, a = c1;
  function i(o) {
    var r = Array.from(e.apply(this, arguments), f1), l, u = r.length, s = -1, c;
    for (const f of o)
      for (l = 0, ++s; l < u; ++l)
        (r[l][s] = [0, +a(f, r[l].key, s, o)]).data = f;
    for (l = 0, c = u1(t(r)); l < u; ++l)
      r[c[l]].index = l;
    return n(r, c), r;
  }
  return i.keys = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : ka(Array.from(o)), i) : e;
  }, i.value = function(o) {
    return arguments.length ? (a = typeof o == "function" ? o : ka(+o), i) : a;
  }, i.order = function(o) {
    return arguments.length ? (t = o == null ? ho : typeof o == "function" ? o : ka(Array.from(o)), i) : t;
  }, i.offset = function(o) {
    return arguments.length ? (n = o ?? go, i) : n;
  }, i;
}
function yo(e, t, n) {
  const a = e.slice();
  return a[11] = t[n], a;
}
function po(e, t, n) {
  const a = e.slice();
  return a[14] = t[n], a[16] = n, a;
}
function bo(e) {
  let t, n, a, i, o, r, l;
  return {
    c() {
      t = X("rect"), h(t, "class", "group-rect svelte-1c5krpz"), h(
        t,
        "data-id",
        /*i*/
        e[16]
      ), h(t, "data-label", n = /*$z*/
      e[3](
        /*series*/
        e[11]
      )), h(t, "data-value", a = /*d*/
      e[14][1] - /*d*/
      e[14][0]), h(t, "x", i = /*$xGet*/
      e[0](
        /*d*/
        e[14]
      )[0]), h(t, "y", o = /*$yGet*/
      e[4](
        /*d*/
        e[14]
      )), h(t, "height", r = /*$yScale*/
      e[5].bandwidth()), h(t, "width", l = /*columnWidth*/
      e[1](
        /*d*/
        e[14]
      ));
    },
    m(u, s) {
      A(u, t, s);
    },
    p(u, s) {
      s & /*$z, $data*/
      12 && n !== (n = /*$z*/
      u[3](
        /*series*/
        u[11]
      )) && h(t, "data-label", n), s & /*$data*/
      4 && a !== (a = /*d*/
      u[14][1] - /*d*/
      u[14][0]) && h(t, "data-value", a), s & /*$xGet, $data*/
      5 && i !== (i = /*$xGet*/
      u[0](
        /*d*/
        u[14]
      )[0]) && h(t, "x", i), s & /*$yGet, $data*/
      20 && o !== (o = /*$yGet*/
      u[4](
        /*d*/
        u[14]
      )) && h(t, "y", o), s & /*$yScale*/
      32 && r !== (r = /*$yScale*/
      u[5].bandwidth()) && h(t, "height", r), s & /*columnWidth, $data*/
      6 && l !== (l = /*columnWidth*/
      u[1](
        /*d*/
        u[14]
      )) && h(t, "width", l);
    },
    d(u) {
      u && L(t);
    }
  };
}
function _o(e) {
  let t, n = (
    /*series*/
    e[11]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = bo(po(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Re();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      A(i, t, o);
    },
    p(i, o) {
      if (o & /*$z, $data, $xGet, $yGet, $yScale, columnWidth*/
      63) {
        n = /*series*/
        i[11];
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = po(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = bo(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      be(a, i), i && L(t);
    }
  };
}
function m1(e) {
  let t, n = (
    /*$data*/
    e[2]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = _o(yo(e, n, i));
  return {
    c() {
      t = X("g");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      h(t, "class", "bar-group");
    },
    m(i, o) {
      A(i, t, o);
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
          const l = yo(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = _o(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    i: H,
    o: H,
    d(i) {
      i && L(t), be(a, i);
    }
  };
}
function g1(e, t, n) {
  let a, i, o, r, l, u;
  const { data: s, xGet: c, yGet: f, yScale: m, z: g } = Ke("LayerCake");
  return w(e, s, (y) => n(2, o = y)), w(e, c, (y) => n(0, i = y)), w(e, f, (y) => n(4, l = y)), w(e, m, (y) => n(5, u = y)), w(e, g, (y) => n(3, r = y)), e.$$.update = () => {
    e.$$.dirty & /*$xGet*/
    1 && n(1, a = (y) => {
      const _ = i(y);
      return _[1] - _[0];
    });
  }, [i, a, o, r, l, u, s, c, f, m, g];
}
class h1 extends re {
  constructor(t) {
    super(), ie(this, t, g1, m1, ae, {});
  }
}
function No(e, t, n) {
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
function Do(e) {
  let t;
  return {
    c() {
      t = j("div"), h(t, "class", "baseline svelte-esdt63"), S(t, "top", "100%"), S(t, "width", "100%");
    },
    m(n, a) {
      A(n, t, a);
    },
    d(n) {
      n && L(t);
    }
  };
}
function So(e) {
  let t, n = `${/*tickValPx*/
  e[20]}%`;
  return {
    c() {
      t = j("div"), h(t, "class", "gridline svelte-esdt63"), S(t, "top", "0"), S(t, "bottom", "0"), S(t, "left", n);
    },
    m(a, i) {
      A(a, t, i);
    },
    p(a, i) {
      i & /*$xScale, tickVals*/
      1280 && n !== (n = `${/*tickValPx*/
      a[20]}%`) && S(t, "left", n);
    },
    d(a) {
      a && L(t);
    }
  };
}
function Io(e) {
  let t, n = `${/*tickValPx*/
  e[20] + /*halfBand*/
  e[9]}%`, a = `${/*tickLen*/
  e[11]}px`, i = `${-/*tickLen*/
  e[11] - /*tickGutter*/
  e[5]}px`;
  return {
    c() {
      t = j("div"), h(t, "class", "tick-mark svelte-esdt63"), S(t, "left", n), S(t, "height", a), S(t, "bottom", i);
    },
    m(o, r) {
      A(o, t, r);
    },
    p(o, r) {
      r & /*$xScale, tickVals, halfBand*/
      1792 && n !== (n = `${/*tickValPx*/
      o[20] + /*halfBand*/
      o[9]}%`) && S(t, "left", n), r & /*tickLen*/
      2048 && a !== (a = `${/*tickLen*/
      o[11]}px`) && S(t, "height", a), r & /*tickLen, tickGutter*/
      2080 && i !== (i = `${-/*tickLen*/
      o[11] - /*tickGutter*/
      o[5]}px`) && S(t, "bottom", i);
    },
    d(o) {
      o && L(t);
    }
  };
}
function Co(e, t) {
  let n, a, i, o, r, l, u = (
    /*format*/
    t[4](
      /*tick*/
      t[19]
    ) + ""
  ), s, c = `${/*tickLen*/
  t[11]}px`, f = `translate(calc(-50% + ${/*dx*/
  t[6]}px), ${/*dy*/
  t[7]}px)`, m, g, y = `${/*tickValPx*/
  t[20] + /*halfBand*/
  t[9]}%`, _ = (
    /*baseline*/
    t[2] === !0 && Do()
  ), p = (
    /*gridlines*/
    t[1] === !0 && So(t)
  ), N = (
    /*tickMarks*/
    t[0] === !0 && Io(t)
  );
  return {
    key: e,
    first: null,
    c() {
      n = Re(), _ && _.c(), a = Z(), p && p.c(), i = Z(), N && N.c(), o = Z(), r = j("div"), l = j("div"), s = he(u), m = Z(), h(l, "class", "text svelte-esdt63"), S(l, "top", c), S(l, "transform", f), h(r, "class", g = "tick tick-" + /*i*/
      t[22] + " svelte-esdt63"), S(r, "top", "calc(100% + " + /*tickGutter*/
      t[5] + "px)"), S(r, "left", y), this.first = n;
    },
    m(C, M) {
      A(C, n, M), _ && _.m(C, M), A(C, a, M), p && p.m(C, M), A(C, i, M), N && N.m(C, M), A(C, o, M), A(C, r, M), E(r, l), E(l, s), E(r, m);
    },
    p(C, M) {
      t = C, /*baseline*/
      t[2] === !0 ? _ || (_ = Do(), _.c(), _.m(a.parentNode, a)) : _ && (_.d(1), _ = null), /*gridlines*/
      t[1] === !0 ? p ? p.p(t, M) : (p = So(t), p.c(), p.m(i.parentNode, i)) : p && (p.d(1), p = null), /*tickMarks*/
      t[0] === !0 ? N ? N.p(t, M) : (N = Io(t), N.c(), N.m(o.parentNode, o)) : N && (N.d(1), N = null), M & /*format, tickVals*/
      1040 && u !== (u = /*format*/
      t[4](
        /*tick*/
        t[19]
      ) + "") && Oe(s, u), M & /*tickLen*/
      2048 && c !== (c = `${/*tickLen*/
      t[11]}px`) && S(l, "top", c), M & /*dx, dy*/
      192 && f !== (f = `translate(calc(-50% + ${/*dx*/
      t[6]}px), ${/*dy*/
      t[7]}px)`) && S(l, "transform", f), M & /*tickVals*/
      1024 && g !== (g = "tick tick-" + /*i*/
      t[22] + " svelte-esdt63") && h(r, "class", g), M & /*tickGutter*/
      32 && S(r, "top", "calc(100% + " + /*tickGutter*/
      t[5] + "px)"), (M & /*tickGutter*/
      32 || M & /*$xScale, tickVals, halfBand, tickGutter*/
      1824 && y !== (y = `${/*tickValPx*/
      t[20] + /*halfBand*/
      t[9]}%`)) && S(r, "left", y);
    },
    d(C) {
      C && L(n), _ && _.d(C), C && L(a), p && p.d(C), C && L(i), N && N.d(C), C && L(o), C && L(r);
    }
  };
}
function y1(e) {
  let t, n = [], a = /* @__PURE__ */ new Map(), i = (
    /*tickVals*/
    e[10]
  );
  const o = (r) => (
    /*tick*/
    r[19]
  );
  for (let r = 0; r < i.length; r += 1) {
    let l = No(e, i, r), u = o(l);
    a.set(u, n[r] = Co(u, l));
  }
  return {
    c() {
      t = j("div");
      for (let r = 0; r < n.length; r += 1)
        n[r].c();
      h(t, "class", "axis x-axis svelte-esdt63"), La(
        t,
        "snapLabels",
        /*snapLabels*/
        e[3]
      );
    },
    m(r, l) {
      A(r, t, l);
      for (let u = 0; u < n.length; u += 1)
        n[u] && n[u].m(t, null);
    },
    p(r, [l]) {
      l & /*tickVals, tickGutter, $xScale, halfBand, tickLen, dx, dy, format, tickMarks, gridlines, baseline*/
      4087 && (i = /*tickVals*/
      r[10], n = al(n, l, o, 1, r, i, a, t, nl, Co, null, No)), l & /*snapLabels*/
      8 && La(
        t,
        "snapLabels",
        /*snapLabels*/
        r[3]
      );
    },
    i: H,
    o: H,
    d(r) {
      r && L(t);
      for (let l = 0; l < n.length; l += 1)
        n[l].d();
    }
  };
}
function p1(e, t, n) {
  let a, i, o, r, l;
  const { width: u, height: s, xScale: c, yRange: f } = Ke("LayerCake");
  w(e, c, (b) => n(8, l = b));
  let { tickMarks: m = !1 } = t, { gridlines: g = !0 } = t, { tickMarkLength: y = 6 } = t, { baseline: _ = !1 } = t, { snapLabels: p = !1 } = t, { format: N = (b) => b } = t, { ticks: C = void 0 } = t, { tickGutter: M = 0 } = t, { dx: v = 0 } = t, { dy: U = 1 } = t;
  return e.$$set = (b) => {
    "tickMarks" in b && n(0, m = b.tickMarks), "gridlines" in b && n(1, g = b.gridlines), "tickMarkLength" in b && n(13, y = b.tickMarkLength), "baseline" in b && n(2, _ = b.baseline), "snapLabels" in b && n(3, p = b.snapLabels), "format" in b && n(4, N = b.format), "ticks" in b && n(14, C = b.ticks), "tickGutter" in b && n(5, M = b.tickGutter), "dx" in b && n(6, v = b.dx), "dy" in b && n(7, U = b.dy);
  }, e.$$.update = () => {
    e.$$.dirty & /*tickMarks, tickMarkLength*/
    8193 && n(11, a = m === !0 ? y ?? 6 : 0), e.$$.dirty & /*$xScale*/
    256 && n(15, i = typeof l.bandwidth == "function"), e.$$.dirty & /*ticks, isBandwidth, $xScale*/
    49408 && n(10, o = Array.isArray(C) ? C : i ? l.domain() : typeof C == "function" ? C(l.ticks()) : l.ticks(C)), e.$$.dirty & /*isBandwidth, $xScale*/
    33024 && n(9, r = i ? l.bandwidth() / 2 : 0);
  }, [
    m,
    g,
    _,
    p,
    N,
    M,
    v,
    U,
    l,
    r,
    o,
    a,
    c,
    y,
    C,
    i
  ];
}
class b1 extends re {
  constructor(t) {
    super(), ie(this, t, p1, y1, ae, {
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
function wo(e, t, n) {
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
function Mo(e) {
  let t, n = `${/*x1*/
  e[14]}px`;
  return {
    c() {
      t = j("div"), h(t, "class", "gridline svelte-dsmw7q"), S(t, "top", "0"), S(t, "left", n), S(t, "right", "0px");
    },
    m(a, i) {
      A(a, t, i);
    },
    p(a, i) {
      i & /*x1*/
      16384 && n !== (n = `${/*x1*/
      a[14]}px`) && S(t, "left", n);
    },
    d(a) {
      a && L(t);
    }
  };
}
function vo(e) {
  let t, n = `${/*x1*/
  e[14]}px`, a = `${/*tickLen*/
  e[9]}px`;
  return {
    c() {
      t = j("div"), h(t, "class", "tick-mark svelte-dsmw7q"), S(t, "top", "0"), S(t, "left", n), S(t, "width", a);
    },
    m(i, o) {
      A(i, t, o);
    },
    p(i, o) {
      o & /*x1*/
      16384 && n !== (n = `${/*x1*/
      i[14]}px`) && S(t, "left", n), o & /*tickLen*/
      512 && a !== (a = `${/*tickLen*/
      i[9]}px`) && S(t, "width", a);
    },
    d(i) {
      i && L(t);
    }
  };
}
function ko(e, t) {
  let n, a, i, o, r = (
    /*format*/
    t[4](
      /*tick*/
      t[23]
    ) + ""
  ), l, u = `${/*widestTickLen*/
  t[10]}px`, s = `${-/*widestTickLen*/
  t[10] - /*tickGutter*/
  t[5] - /*labelPosition*/
  (t[1] === "even" ? (
    /*tickLen*/
    t[9]
  ) : 0)}px`, c = `translate(${/*dx*/
  t[6] + /*labelPosition*/
  (t[1] === "even" ? -3 : 0)}px,
        calc(-50% + ${/*dy*/
  t[7] + /*labelPosition*/
  (t[1] === "above" || /*snapBaselineLabel*/
  t[2] === !0 && /*tickValPerc*/
  t[24] === /*maxTickValPerc*/
  t[12] ? -3 : 4)}px))`, f, m, g = (
    /*gridlines*/
    t[3] === !0 && Mo(t)
  ), y = (
    /*tickMarks*/
    t[0] === !0 && vo(t)
  );
  return {
    key: e,
    first: null,
    c() {
      n = j("div"), g && g.c(), a = Z(), y && y.c(), i = Z(), o = j("div"), l = he(r), f = Z(), h(o, "class", "text svelte-dsmw7q"), S(o, "top", "0"), S(
        o,
        "text-align",
        /*labelPosition*/
        t[1] === "even" ? "right" : "left"
      ), S(o, "width", u), S(o, "left", s), S(o, "transform", c), h(n, "class", m = "tick tick-" + /*i*/
      t[26] + " svelte-dsmw7q"), S(
        n,
        "left",
        /*$xRange*/
        t[15][0] + "%"
      ), S(
        n,
        "top",
        /*tickValPerc*/
        t[24] + /*halfBand*/
        t[13] + "%"
      ), this.first = n;
    },
    m(_, p) {
      A(_, n, p), g && g.m(n, null), E(n, a), y && y.m(n, null), E(n, i), E(n, o), E(o, l), E(n, f);
    },
    p(_, p) {
      t = _, /*gridlines*/
      t[3] === !0 ? g ? g.p(t, p) : (g = Mo(t), g.c(), g.m(n, a)) : g && (g.d(1), g = null), /*tickMarks*/
      t[0] === !0 ? y ? y.p(t, p) : (y = vo(t), y.c(), y.m(n, i)) : y && (y.d(1), y = null), p & /*format, tickVals*/
      272 && r !== (r = /*format*/
      t[4](
        /*tick*/
        t[23]
      ) + "") && Oe(l, r), p & /*labelPosition*/
      2 && S(
        o,
        "text-align",
        /*labelPosition*/
        t[1] === "even" ? "right" : "left"
      ), p & /*widestTickLen*/
      1024 && u !== (u = `${/*widestTickLen*/
      t[10]}px`) && S(o, "width", u), p & /*widestTickLen, tickGutter, labelPosition, tickLen*/
      1570 && s !== (s = `${-/*widestTickLen*/
      t[10] - /*tickGutter*/
      t[5] - /*labelPosition*/
      (t[1] === "even" ? (
        /*tickLen*/
        t[9]
      ) : 0)}px`) && S(o, "left", s), p & /*dx, labelPosition, dy, snapBaselineLabel, $yScale, tickVals, maxTickValPerc*/
      6598 && c !== (c = `translate(${/*dx*/
      t[6] + /*labelPosition*/
      (t[1] === "even" ? -3 : 0)}px,
        calc(-50% + ${/*dy*/
      t[7] + /*labelPosition*/
      (t[1] === "above" || /*snapBaselineLabel*/
      t[2] === !0 && /*tickValPerc*/
      t[24] === /*maxTickValPerc*/
      t[12] ? -3 : 4)}px))`) && S(o, "transform", c), p & /*tickVals*/
      256 && m !== (m = "tick tick-" + /*i*/
      t[26] + " svelte-dsmw7q") && h(n, "class", m), p & /*$xRange*/
      32768 && S(
        n,
        "left",
        /*$xRange*/
        t[15][0] + "%"
      ), p & /*$yScale, tickVals, halfBand*/
      10496 && S(
        n,
        "top",
        /*tickValPerc*/
        t[24] + /*halfBand*/
        t[13] + "%"
      );
    },
    d(_) {
      _ && L(n), g && g.d(), y && y.d();
    }
  };
}
function _1(e) {
  let t, n = [], a = /* @__PURE__ */ new Map(), i = (
    /*tickVals*/
    e[8]
  );
  const o = (r) => (
    /*tick*/
    r[23]
  );
  for (let r = 0; r < i.length; r += 1) {
    let l = wo(e, i, r), u = o(l);
    a.set(u, n[r] = ko(u, l));
  }
  return {
    c() {
      t = j("div");
      for (let r = 0; r < n.length; r += 1)
        n[r].c();
      h(t, "class", "axis y-axis svelte-dsmw7q");
    },
    m(r, l) {
      A(r, t, l);
      for (let u = 0; u < n.length; u += 1)
        n[u] && n[u].m(t, null);
    },
    p(r, [l]) {
      l & /*tickVals, $xRange, $yScale, halfBand, labelPosition, widestTickLen, tickGutter, tickLen, dx, dy, snapBaselineLabel, maxTickValPerc, format, x1, tickMarks, gridlines*/
      65535 && (i = /*tickVals*/
      r[8], n = al(n, l, o, 1, r, i, a, t, nl, ko, null, wo));
    },
    i: H,
    o: H,
    d(r) {
      r && L(t);
      for (let l = 0; l < n.length; l += 1)
        n[l].d();
    }
  };
}
function N1(e, t, n) {
  let a, i, o, r, l, u, s, c, f;
  const { xRange: m, yScale: g } = Ke("LayerCake");
  w(e, m, (T) => n(15, f = T)), w(e, g, (T) => n(11, c = T));
  let { tickMarks: y = !1 } = t, { labelPosition: _ = "even" } = t, { snapBaselineLabel: p = !1 } = t, { gridlines: N = !0 } = t, { tickMarkLength: C = void 0 } = t, { format: M = (T) => T } = t, { ticks: v = 4 } = t, { tickGutter: U = 0 } = t, { dx: b = 0 } = t, { dy: I = -3 } = t, { charPixelWidth: F = 7.25 } = t;
  function B(T, J) {
    return J === "," || J === "." ? T + F * 0.5 : T + F;
  }
  return e.$$set = (T) => {
    "tickMarks" in T && n(0, y = T.tickMarks), "labelPosition" in T && n(1, _ = T.labelPosition), "snapBaselineLabel" in T && n(2, p = T.snapBaselineLabel), "gridlines" in T && n(3, N = T.gridlines), "tickMarkLength" in T && n(18, C = T.tickMarkLength), "format" in T && n(4, M = T.format), "ticks" in T && n(19, v = T.ticks), "tickGutter" in T && n(5, U = T.tickGutter), "dx" in T && n(6, b = T.dx), "dy" in T && n(7, I = T.dy), "charPixelWidth" in T && n(20, F = T.charPixelWidth);
  }, e.$$.update = () => {
    e.$$.dirty & /*$yScale*/
    2048 && n(21, a = typeof c.bandwidth == "function"), e.$$.dirty & /*ticks, isBandwidth, $yScale*/
    2623488 && n(8, i = Array.isArray(v) ? v : a ? c.domain() : typeof v == "function" ? v(c.ticks()) : c.ticks(v)), e.$$.dirty & /*tickVals, format*/
    272 && n(10, r = Math.max(10, Math.max(...i.map((T) => M(T).toString().split("").reduce(B, 0))))), e.$$.dirty & /*tickMarks, labelPosition, tickMarkLength, widestTickLen*/
    263171 && n(9, o = y === !0 ? _ === "above" ? C ?? r : C ?? 6 : 0), e.$$.dirty & /*tickGutter, labelPosition, widestTickLen, tickLen*/
    1570 && n(14, l = -U - (_ === "above" ? r : o)), e.$$.dirty & /*isBandwidth, $yScale*/
    2099200 && n(13, u = a ? c.bandwidth() / 2 : 0), e.$$.dirty & /*tickVals, $yScale*/
    2304 && n(12, s = Math.max(...i.map(c)));
  }, [
    y,
    _,
    p,
    N,
    M,
    U,
    b,
    I,
    i,
    o,
    r,
    c,
    s,
    u,
    l,
    f,
    m,
    g,
    C,
    v,
    F,
    a
  ];
}
class D1 extends re {
  constructor(t) {
    super(), ie(this, t, N1, _1, ae, {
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
function To(e, t, n) {
  const a = e.slice();
  return a[4] = t[n], a[6] = n, a;
}
function Ro(e) {
  let t, n = (
    /*getText*/
    e[1](
      /*d*/
      e[4]
    ) + ""
  ), a, i;
  return {
    c() {
      t = j("div"), a = he(n), h(t, "class", "layercake-annotation svelte-q5rggz"), h(
        t,
        "data-id",
        /*i*/
        e[6]
      ), h(t, "style", i = /*fillStyle*/
      e[2](
        /*d*/
        e[4]
      ));
    },
    m(o, r) {
      A(o, t, r), E(t, a);
    },
    p(o, r) {
      r & /*getText, annotations*/
      3 && n !== (n = /*getText*/
      o[1](
        /*d*/
        o[4]
      ) + "") && Oe(a, n), r & /*fillStyle, annotations*/
      5 && i !== (i = /*fillStyle*/
      o[2](
        /*d*/
        o[4]
      )) && h(t, "style", i);
    },
    d(o) {
      o && L(t);
    }
  };
}
function S1(e) {
  let t, n = (
    /*annotations*/
    e[0]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Ro(To(e, n, i));
  return {
    c() {
      t = j("div");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      h(t, "class", "layercake-annotations");
    },
    m(i, o) {
      A(i, t, o);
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
          const l = To(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Ro(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    i: H,
    o: H,
    d(i) {
      i && L(t), be(a, i);
    }
  };
}
function I1(e, t, n) {
  let a;
  const i = ["top", "right", "bottom", "left"];
  let { annotations: o = [] } = t, { getText: r = (l) => l.text } = t;
  return e.$$set = (l) => {
    "annotations" in l && n(0, o = l.annotations), "getText" in l && n(1, r = l.getText);
  }, n(2, a = (l) => {
    let u = "";
    return i.forEach((s) => {
      l[s] && (u += `${s}:${l[s]};`);
    }), u;
  }), [o, r, a];
}
class C1 extends re {
  constructor(t) {
    super(), ie(this, t, I1, S1, ae, { annotations: 0, getText: 1 });
  }
}
function Lo(e, t, n, a) {
  return e ? typeof e == "number" ? e : e.indexOf("%") > -1 ? +e.replace("%", "") / 100 * (t ? a : n) : +e.replace("px", "") : 0;
}
function w1(e) {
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
function M1() {
  let e = Math.PI, t = !0, n = (r) => r[0], a = (r) => r[1];
  function i(r, l) {
    return Math.sqrt(Math.pow(r, 2) + Math.pow(l, 2));
  }
  function o(r) {
    r = r.map((f, m) => [n.call(r, f, m), a.call(r, f, m)]);
    const l = i(r[1][0] - r[0][0], r[1][1] - r[0][1]), u = l / (2 * Math.tan(e / 2)), s = i(u, l / 2);
    return "M " + r[0][0] + "," + r[0][1] + " a " + s + "," + s + " 0 0," + (t ? "1" : "0") + " " + (r[1][0] - r[0][0]) + "," + (r[1][1] - r[0][1]);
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
function Ao(e, t, n) {
  const a = e.slice();
  return a[13] = t[n], a[15] = n, a;
}
function Eo(e, t, n) {
  const a = e.slice();
  return a[16] = t[n], a;
}
function Bo(e) {
  let t, n = (
    /*annotations*/
    e[0]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Jo(Ao(e, n, i));
  return {
    c() {
      t = X("g");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      h(t, "class", "swoops svelte-4vr5vs");
    },
    m(i, o) {
      A(i, t, o);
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
          const l = Ao(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Jo(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      i && L(t), be(a, i);
    }
  };
}
function Uo(e) {
  let t, n = (
    /*anno*/
    e[13].arrows
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = Po(Eo(e, n, i));
  return {
    c() {
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      t = Re();
    },
    m(i, o) {
      for (let r = 0; r < a.length; r += 1)
        a[r] && a[r].m(i, o);
      A(i, t, o);
    },
    p(i, o) {
      if (o & /*d, annotations*/
      5) {
        n = /*anno*/
        i[13].arrows;
        let r;
        for (r = 0; r < n.length; r += 1) {
          const l = Eo(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = Po(l), a[r].c(), a[r].m(t.parentNode, t));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      be(a, i), i && L(t);
    }
  };
}
function Po(e) {
  let t, n;
  return {
    c() {
      t = X("path"), h(t, "marker-end", "url(#arrowhead)"), h(t, "d", n = /*d*/
      e[2](
        /*anno*/
        e[13],
        /*i*/
        e[15],
        /*arrow*/
        e[16]
      )), h(t, "class", "svelte-4vr5vs");
    },
    m(a, i) {
      A(a, t, i);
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
      )) && h(t, "d", n);
    },
    d(a) {
      a && L(t);
    }
  };
}
function Jo(e) {
  let t, n = (
    /*anno*/
    e[13].arrows && Uo(e)
  );
  return {
    c() {
      n && n.c(), t = Re();
    },
    m(a, i) {
      n && n.m(a, i), A(a, t, i);
    },
    p(a, i) {
      /*anno*/
      a[13].arrows ? n ? n.p(a, i) : (n = Uo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && L(t);
    }
  };
}
function v1(e) {
  let t, n = (
    /*annotations*/
    e[0].length && Bo(e)
  );
  return {
    c() {
      t = X("g"), n && n.c();
    },
    m(a, i) {
      A(a, t, i), n && n.m(t, null), e[10](t);
    },
    p(a, [i]) {
      /*annotations*/
      a[0].length ? n ? n.p(a, i) : (n = Bo(a), n.c(), n.m(t, null)) : n && (n.d(1), n = null);
    },
    i: H,
    o: H,
    d(a) {
      a && L(t), n && n.d(), e[10](null);
    }
  };
}
function k1(e, t, n) {
  let a, i, { annotations: o = [] } = t, { containerClass: r = ".chart-container" } = t, { annotationClass: l = ".layercake-annotation" } = t, u;
  const { width: s, height: c } = Ke("LayerCake");
  w(e, s, (p) => n(9, i = p)), w(e, c, (p) => n(8, a = p));
  const f = [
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
  let m = (p, N, C) => "", g;
  Cn(() => {
    n(7, g = Array.from(u.closest(r).querySelectorAll(l)));
  });
  function y(p, N) {
    return (C, M, v) => {
      const U = g[M], b = w1(U), I = v.source.anchor.split("-").map((T, J) => (T === "middle" ? b[f[J].css] + b[f[J].dimension] / 2 : b[T]) + Lo(v.source[`d${f[J].position}`], M, b.width, b.height)), F = typeof v.clockwise > "u" ? !0 : v.clockwise, B = [v.target.x, v.target.y].map((T, J) => Lo(T, J, p, N));
      return M1().angle(Math.PI / 2).clockwise(F).x((T) => T[0]).y((T) => T[1])([I, B]);
    };
  }
  function _(p) {
    ze[p ? "unshift" : "push"](() => {
      u = p, n(1, u);
    });
  }
  return e.$$set = (p) => {
    "annotations" in p && n(0, o = p.annotations), "containerClass" in p && n(5, r = p.containerClass), "annotationClass" in p && n(6, l = p.annotationClass);
  }, e.$$.update = () => {
    e.$$.dirty & /*annotationEls, $width, $height*/
    896 && g && g.length && n(2, m = y(i, a));
  }, [
    o,
    u,
    m,
    s,
    c,
    r,
    l,
    g,
    a,
    i,
    _
  ];
}
class T1 extends re {
  constructor(t) {
    super(), ie(this, t, k1, v1, ae, {
      annotations: 0,
      containerClass: 5,
      annotationClass: 6
    });
  }
}
function R1(e) {
  let t, n;
  return {
    c() {
      t = X("marker"), n = X("path"), h(n, "d", "M-6,-6 L 0,0 L -6,6"), h(
        n,
        "fill",
        /*fill*/
        e[0]
      ), h(
        n,
        "stroke",
        /*stroke*/
        e[1]
      ), h(n, "class", "svelte-1nsg3od"), h(t, "id", "arrowhead"), h(t, "viewBox", "-10 -10 20 20"), h(t, "markerWidth", "17"), h(t, "markerHeight", "17"), h(t, "orient", "auto");
    },
    m(a, i) {
      A(a, t, i), E(t, n);
    },
    p(a, [i]) {
      i & /*fill*/
      1 && h(
        n,
        "fill",
        /*fill*/
        a[0]
      ), i & /*stroke*/
      2 && h(
        n,
        "stroke",
        /*stroke*/
        a[1]
      );
    },
    i: H,
    o: H,
    d(a) {
      a && L(t);
    }
  };
}
function L1(e, t, n) {
  let { fill: a = "#000" } = t, { stroke: i = "#000" } = t;
  return e.$$set = (o) => {
    "fill" in o && n(0, a = o.fill), "stroke" in o && n(1, i = o.stroke);
  }, [a, i];
}
class A1 extends re {
  constructor(t) {
    super(), ie(this, t, L1, R1, ae, { fill: 0, stroke: 1 });
  }
}
function E1(e) {
  let t, n, a, i;
  return t = new b1({
    props: {
      baseline: !1,
      snapLabels: !0,
      format: (
        /*formatLabelX*/
        e[7]
      )
    }
  }), a = new D1({
    props: {
      gridlines: !1,
      format: (
        /*formatLabelY*/
        e[8]
      )
    }
  }), {
    c() {
      ne(t.$$.fragment), n = Z(), ne(a.$$.fragment);
    },
    m(o, r) {
      ee(t, o, r), A(o, n, r), ee(a, o, r), i = !0;
    },
    p: H,
    i(o) {
      i || (G(t.$$.fragment, o), G(a.$$.fragment, o), i = !0);
    },
    o(o) {
      x(t.$$.fragment, o), x(a.$$.fragment, o), i = !1;
    },
    d(o) {
      te(t, o), o && L(n), te(a, o);
    }
  };
}
function B1(e) {
  let t, n;
  return t = new h1({}), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function Go(e) {
  let t, n;
  return t = new C1({
    props: { annotations: (
      /*annotations*/
      e[1]
    ) }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    p(a, i) {
      const o = {};
      i & /*annotations*/
      2 && (o.annotations = /*annotations*/
      a[1]), t.$set(o);
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function U1(e) {
  let t, n, a = (
    /*annotations*/
    e[1].length && Go(e)
  );
  return {
    c() {
      a && a.c(), t = Re();
    },
    m(i, o) {
      a && a.m(i, o), A(i, t, o), n = !0;
    },
    p(i, o) {
      /*annotations*/
      i[1].length ? a ? (a.p(i, o), o & /*annotations*/
      2 && G(a, 1)) : (a = Go(i), a.c(), G(a, 1), a.m(t.parentNode, t)) : a && (wn(), x(a, 1, 1, () => {
        a = null;
      }), Mn());
    },
    i(i) {
      n || (G(a), n = !0);
    },
    o(i) {
      x(a), n = !1;
    },
    d(i) {
      a && a.d(i), i && L(t);
    }
  };
}
function P1(e) {
  let t, n;
  return t = new T1({
    props: { annotations: (
      /*annotations*/
      e[1]
    ) }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    p(a, i) {
      const o = {};
      i & /*annotations*/
      2 && (o.annotations = /*annotations*/
      a[1]), t.$set(o);
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function J1(e) {
  let t, n;
  return t = new A1({}), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function G1(e) {
  let t, n, a, i, o, r, l, u;
  return t = new ao({
    props: {
      $$slots: { default: [E1] },
      $$scope: { ctx: e }
    }
  }), a = new s1({
    props: {
      $$slots: { default: [B1] },
      $$scope: { ctx: e }
    }
  }), o = new ao({
    props: {
      $$slots: { default: [U1] },
      $$scope: { ctx: e }
    }
  }), l = new t1({
    props: {
      $$slots: {
        defs: [J1],
        default: [P1]
      },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      ne(t.$$.fragment), n = Z(), ne(a.$$.fragment), i = Z(), ne(o.$$.fragment), r = Z(), ne(l.$$.fragment);
    },
    m(s, c) {
      ee(t, s, c), A(s, n, c), ee(a, s, c), A(s, i, c), ee(o, s, c), A(s, r, c), ee(l, s, c), u = !0;
    },
    p(s, c) {
      const f = {};
      c & /*$$scope*/
      4096 && (f.$$scope = { dirty: c, ctx: s }), t.$set(f);
      const m = {};
      c & /*$$scope*/
      4096 && (m.$$scope = { dirty: c, ctx: s }), a.$set(m);
      const g = {};
      c & /*$$scope, annotations*/
      4098 && (g.$$scope = { dirty: c, ctx: s }), o.$set(g);
      const y = {};
      c & /*$$scope, annotations*/
      4098 && (y.$$scope = { dirty: c, ctx: s }), l.$set(y);
    },
    i(s) {
      u || (G(t.$$.fragment, s), G(a.$$.fragment, s), G(o.$$.fragment, s), G(l.$$.fragment, s), u = !0);
    },
    o(s) {
      x(t.$$.fragment, s), x(a.$$.fragment, s), x(o.$$.fragment, s), x(l.$$.fragment, s), u = !1;
    },
    d(s) {
      te(t, s), s && L(n), te(a, s), s && L(i), te(o, s), s && L(r), te(l, s);
    }
  };
}
function F1(e) {
  let t, n, a;
  return n = new Wf({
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
      z: V1,
      yScale: ul().paddingInner(0.15),
      yDomain: (
        /*yDomain*/
        e[5]
      ),
      zScale: Ai(),
      zDomain: (
        /*seriesNames*/
        e[3]
      ),
      flatData: mo(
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
      $$slots: { default: [G1] },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      t = j("div"), ne(n.$$.fragment), h(t, "class", "chart-container svelte-a7g5n");
    },
    m(i, o) {
      A(i, t, o), ee(n, t, null), a = !0;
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
      16 && (r.flatData = mo(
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
      a || (G(n.$$.fragment, i), a = !0);
    },
    o(i) {
      x(n.$$.fragment, i), a = !1;
    },
    d(i) {
      i && L(t), te(n);
    }
  };
}
const V1 = "key";
function j1(e, t, n) {
  let a, i, o, r, { data: l = [] } = t, { xKey: u = "" } = t, { annotations: s = [] } = t, { references: c = [] } = t;
  const f = [0, 1], m = Ji("~s"), g = Ml("%b %-d"), y = (_) => _.data[u];
  return e.$$set = (_) => {
    "data" in _ && n(9, l = _.data), "xKey" in _ && n(0, u = _.xKey), "annotations" in _ && n(1, s = _.annotations), "references" in _ && n(2, c = _.references);
  }, e.$$.update = () => {
    e.$$.dirty & /*data, xKey*/
    513 && n(5, a = l.map((_) => _[u])), e.$$.dirty & /*data, xKey*/
    513 && n(3, i = Object.keys(l[0] || {}).filter((_) => _ !== u)), e.$$.dirty & /*data, seriesNames*/
    520 && l.forEach((_) => {
      i.forEach((p) => {
        _[p] = +_[p];
      });
    }), e.$$.dirty & /*seriesNames*/
    8 && n(10, o = d1().keys(i)), e.$$.dirty & /*stackData, data*/
    1536 && n(4, r = o(l));
  }, [
    u,
    s,
    c,
    i,
    r,
    a,
    f,
    m,
    g,
    l,
    o,
    y
  ];
}
class x1 extends re {
  constructor(t) {
    super(), ie(this, t, j1, F1, ae, {
      data: 9,
      xKey: 0,
      annotations: 1,
      references: 2
    });
  }
}
const z1 = [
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
], O1 = [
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
], W1 = [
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
], H1 = [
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
], Y1 = {
  all: z1,
  virality: O1,
  viral: W1,
  ramness: H1
};
function Fo(e, t, n) {
  const a = e.slice();
  return a[20] = t[n], a;
}
function Vo(e, t, n) {
  const a = e.slice();
  return a[23] = t[n], a;
}
function jo(e) {
  let t, n, a, i = !/*focusedMode*/
  e[0] && xo(e), o = (
    /*legendItems*/
    e[2].length > 1 && Oo(e)
  );
  return {
    c() {
      t = j("div"), i && i.c(), n = Z(), o && o.c(), h(t, "class", "slide svelte-1ghlag8");
    },
    m(r, l) {
      A(r, t, l), i && i.m(t, null), E(t, n), o && o.m(t, null), a = !0;
    },
    p(r, l) {
      /*focusedMode*/
      r[0] ? i && (i.d(1), i = null) : i ? i.p(r, l) : (i = xo(r), i.c(), i.m(t, n)), /*legendItems*/
      r[2].length > 1 ? o ? (o.p(r, l), l & /*legendItems*/
      4 && G(o, 1)) : (o = Oo(r), o.c(), G(o, 1), o.m(t, null)) : o && (wn(), x(o, 1, 1, () => {
        o = null;
      }), Mn());
    },
    i(r) {
      a || (G(o), a = !0);
    },
    o(r) {
      x(o), a = !1;
    },
    d(r) {
      r && L(t), i && i.d(), o && o.d();
    }
  };
}
function xo(e) {
  let t, n = (
    /*slides*/
    e[4]
  ), a = [];
  for (let i = 0; i < n.length; i += 1)
    a[i] = zo(Vo(e, n, i));
  return {
    c() {
      t = j("ul");
      for (let i = 0; i < a.length; i += 1)
        a[i].c();
      h(t, "class", "slider-menu svelte-1ghlag8");
    },
    m(i, o) {
      A(i, t, o);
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
          const l = Vo(i, n, r);
          a[r] ? a[r].p(l, o) : (a[r] = zo(l), a[r].c(), a[r].m(t, null));
        }
        for (; r < a.length; r += 1)
          a[r].d(1);
        a.length = n.length;
      }
    },
    d(i) {
      i && L(t), be(a, i);
    }
  };
}
function zo(e) {
  let t, n = (
    /*item*/
    e[23].label + ""
  ), a, i, o, r, l;
  function u() {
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
      t = j("li"), a = he(n), i = Z(), h(t, "class", o = /*item*/
      e[23].type + " " + /*item*/
      (e[23].type === /*layer*/
      e[1] && "active" || "") + " svelte-1ghlag8");
    },
    m(s, c) {
      A(s, t, c), E(t, a), E(t, i), r || (l = Me(t, "click", u), r = !0);
    },
    p(s, c) {
      e = s, c & /*slides*/
      16 && n !== (n = /*item*/
      e[23].label + "") && Oe(a, n), c & /*slides, layer*/
      18 && o !== (o = /*item*/
      e[23].type + " " + /*item*/
      (e[23].type === /*layer*/
      e[1] && "active" || "") + " svelte-1ghlag8") && h(t, "class", o);
    },
    d(s) {
      s && L(t), r = !1, l();
    }
  };
}
function Oo(e) {
  let t, n, a, i = (
    /*legendItems*/
    e[2]
  ), o = [];
  for (let r = 0; r < i.length; r += 1)
    o[r] = Wo(Fo(e, i, r));
  return {
    c() {
      t = j("div");
      for (let r = 0; r < o.length; r += 1)
        o[r].c();
      h(t, "class", "legend svelte-1ghlag8");
    },
    m(r, l) {
      A(r, t, l);
      for (let u = 0; u < o.length; u += 1)
        o[u] && o[u].m(t, null);
      a = !0;
    },
    p(r, l) {
      if (l & /*legendItems*/
      4) {
        i = /*legendItems*/
        r[2];
        let u;
        for (u = 0; u < i.length; u += 1) {
          const s = Fo(r, i, u);
          o[u] ? o[u].p(s, l) : (o[u] = Wo(s), o[u].c(), o[u].m(t, null));
        }
        for (; u < o.length; u += 1)
          o[u].d(1);
        o.length = i.length;
      }
    },
    i(r) {
      a || (ke(() => {
        a && (n || (n = Ba(t, Ua, { duration: 200, delay: 200 }, !0)), n.run(1));
      }), a = !0);
    },
    o(r) {
      n || (n = Ba(t, Ua, { duration: 200, delay: 200 }, !1)), n.run(0), a = !1;
    },
    d(r) {
      r && L(t), be(o, r), r && n && n.end();
    }
  };
}
function Wo(e) {
  let t, n, a, i, o, r = (
    /*legend*/
    e[20] + ""
  ), l, u;
  return {
    c() {
      t = j("div"), n = j("span"), i = Z(), o = j("span"), l = he(r), u = Z(), h(n, "class", "swatch svelte-1ghlag8"), h(n, "data-label", a = /*legend*/
      e[20]), h(o, "class", "label"), h(t, "class", "legend-item");
    },
    m(s, c) {
      A(s, t, c), E(t, n), E(t, i), E(t, o), E(o, l), E(t, u);
    },
    p(s, c) {
      c & /*legendItems*/
      4 && a !== (a = /*legend*/
      s[20]) && h(n, "data-label", a), c & /*legendItems*/
      4 && r !== (r = /*legend*/
      s[20] + "") && Oe(l, r);
    },
    d(s) {
      s && L(t);
    }
  };
}
function q1(e) {
  let t, n, a, i = (
    /*legendItems*/
    e[2].length > 1 && jo(e)
  );
  return n = new x1({
    props: {
      data: (
        /*dataset*/
        e[6][
          /*layer*/
          e[1]
        ]
      ),
      xKey: xe,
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
      i && i.c(), t = Z(), ne(n.$$.fragment);
    },
    m(o, r) {
      i && i.m(o, r), A(o, t, r), ee(n, o, r), a = !0;
    },
    p(o, [r]) {
      /*legendItems*/
      o[2].length > 1 ? i ? (i.p(o, r), r & /*legendItems*/
      4 && G(i, 1)) : (i = jo(o), i.c(), G(i, 1), i.m(t.parentNode, t)) : i && (wn(), x(i, 1, 1, () => {
        i = null;
      }), Mn());
      const l = {};
      r & /*layer*/
      2 && (l.data = /*dataset*/
      o[6][
        /*layer*/
        o[1]
      ]), r & /*annotations*/
      8 && (l.annotations = /*annotations*/
      o[3]), n.$set(l);
    },
    i(o) {
      a || (G(i), G(n.$$.fragment, o), a = !0);
    },
    o(o) {
      x(i), x(n.$$.fragment, o), a = !1;
    },
    d(o) {
      i && i.d(o), o && L(t), te(n, o);
    }
  };
}
const xe = "Date";
function Z1() {
  let e = parent !== window, t = null;
  return e && (t = document.referrer), t;
}
function K1(e, t, n) {
  let a, i, o, r, l, u;
  const s = fu.map((I, F) => ({
    ...I,
    ...du.find(({ Date: B }) => B === I.Date)
  })), c = [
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
  ], f = s.filter((I) => I.Date !== "Grand Total").map((I) => ({ ...I, [xe]: new Date(I.Date) })), m = f.map((I) => ({
    [xe]: I.Date,
    Total: I.Total * 1,
    "Less than 2 forwards": 0,
    "Highly forwarded": 0
  })), g = f.map((I) => ({
    [xe]: I.Date,
    "Less than 2 forwards": I["Non-viral"] * 1,
    "Highly forwarded": I["Viral -- Total"] * 1,
    Unknown: 0
  })), y = f.map((I) => ({
    [xe]: I.Date,
    "Highly forwarded": I["Viral -- Total"] * 1,
    "Not related to Ram Temple": 0,
    Unknown: 0
  })), _ = f.map((I) => ({
    [xe]: I.Date,
    "Related to Ram Temple": I["Viral -- RAM"] * 1,
    "Not related to Ram Temple": I["Viral -- Non RAM"] * 1,
    Unknown: I.Unknown * 1
  })), p = {
    all: m,
    virality: g,
    viral: y,
    ramness: _
  }, N = [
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
  let { focusedSlides: C = Object.keys(p) } = t, { focusedMode: M = "" } = t, v;
  const U = () => {
    !window || !document || setTimeout(
      () => {
        const I = document.body.clientHeight;
        v = Z1(), v && window.parent.postMessage(I, v);
      },
      200
    );
  }, b = (I) => {
    n(1, i = I.type);
  };
  return e.$$set = (I) => {
    "focusedSlides" in I && n(7, C = I.focusedSlides), "focusedMode" in I && n(0, M = I.focusedMode);
  }, e.$$.update = () => {
    e.$$.dirty & /*focusedSlides*/
    128 && n(4, a = C.map((I) => N.find(({ type: F }) => F === I))), e.$$.dirty & /*focusedMode, focusedSlides*/
    129 && n(1, i = M || C[0]), e.$$.dirty & /*layer*/
    2 && n(9, o = p[i]), e.$$.dirty & /*activeData*/
    512 && n(8, r = o.reduce(
      (I, F) => ({
        ...I,
        ...Object.fromEntries(Object.entries(F).map(([B, T]) => [B, B === xe && T || (I[B] || 0) + T]))
      }),
      {}
    )), e.$$.dirty & /*layer*/
    2 && n(3, l = Y1[i]), e.$$.dirty & /*activeTotals*/
    256 && n(2, u = Object.entries(r).filter(([I, F]) => I !== xe && F !== 0).map(([I, F]) => I));
  }, U(), [
    M,
    i,
    u,
    l,
    a,
    c,
    p,
    C,
    r,
    o,
    b
  ];
}
class Q1 extends re {
  constructor(t) {
    super(), ie(this, t, K1, q1, ae, { focusedSlides: 7, focusedMode: 0 });
  }
}
function X1(e) {
  let t, n;
  return t = new Q1({
    props: {
      focusedSlides: ["viral", "ramness"],
      focusedMode: (
        /*focusedMode*/
        e[0]
      )
    }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    p(a, [i]) {
      const o = {};
      i & /*focusedMode*/
      1 && (o.focusedMode = /*focusedMode*/
      a[0]), t.$set(o);
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function $1(e, t, n) {
  let { focusedMode: a = "" } = t;
  return e.$$set = (i) => {
    "focusedMode" in i && n(0, a = i.focusedMode);
  }, [a];
}
class kl extends re {
  constructor(t) {
    super(), ie(this, t, $1, X1, ae, { focusedMode: 0 });
  }
}
function ed(e) {
  let t, n;
  return {
    c() {
      t = X("svg"), n = X("path"), h(n, "d", "m999.6 526.8c0-4.8008-2.3984-28.801-24-52.801-22.801-26.398-58.801-40.801-105.6-44.398-4.8008-7.1992-10.801-14.398-20.398-21.602-26.398-20.398-67.199-31.199-120-32.398-4.8008-6-13.199-13.199-22.801-20.398-24-16.801-54-26.398-91.199-30v-97.203c0-9.6016 1.1992-50.398-26.398-79.199-12-13.199-34.801-28.801-73.199-28.801-39.602 0-62.398 15.602-75.602 28.801-25.199 27.602-25.199 63.602-25.199 72v343.2c-22.801-24-48-50.398-62.398-60-30-22.801-86.398-10.801-118.8 13.199-31.199 22.801-42 57.602-30 91.199 21.602 60 75.602 120 88.801 134.4 12 22.801 66 122.4 114 158.4 25.199 19.199 44.398 98.398 49.199 148.8l2.3984 26.398h453.6v-118.8c6-16.801 20.398-52.801 36-69.602 37.199-37.199 49.199-130.8 49.199-159.6l-0.003906-200.39zm-58.801 199.2c0 34.801-14.398 100.8-32.398 118.8-31.199 31.199-50.398 91.199-51.602 97.199l-1.1992 3.6016v69.602l-343.2-0.003906c-2.3984-13.199-4.8008-30-9.6016-48-14.398-57.602-33.602-94.801-58.801-114-34.801-26.398-84-111.6-99.602-142.8l-4.7969-7.2031c0-1.1992-58.801-61.199-79.199-116.4-2.3984-7.1992-2.3984-13.199 6-21.602 15.602-14.398 45.602-18 52.801-15.602 18 14.398 73.199 73.199 104.4 108l51.602 57.602v-497.99c0-4.8008 1.1992-20.398 9.6016-28.801 6-7.1992 16.801-10.801 32.398-10.801 13.199 0 22.801 3.6016 30 9.6016 9.6016 10.801 10.801 30 10.801 37.199v310.8h58.801v-151.2c54 6 69.602 28.801 72 32.398l2.3984 6v112.8h58.801v-99.602c50.398 4.8008 69.602 20.398 74.398 27.602v114h58.801v-87.602c51.602 7.1992 60 34.801 61.199 40.801v195.6z"), h(t, "width", "16"), h(t, "height", "16"), h(t, "version", "1.1"), h(t, "viewBox", "0 0 1200 1200"), h(t, "xmlns", "http://www.w3.org/2000/svg"), h(t, "fill", "var(--text)");
    },
    m(a, i) {
      A(a, t, i), E(t, n);
    },
    p: H,
    i: H,
    o: H,
    d(a) {
      a && L(t);
    }
  };
}
class td extends re {
  constructor(t) {
    super(), ie(this, t, null, ed, ae, {});
  }
}
function nd(e) {
  let t, n, a, i, o;
  return n = new td({}), {
    c() {
      t = j("div"), ne(n.$$.fragment), a = Z(), i = j("p"), i.textContent = `${/*activeChartMeta*/
      e[2].interact}`, h(i, "class", "svelte-1fd46ha"), h(t, "class", "chart-instruction svelte-1fd46ha");
    },
    m(r, l) {
      A(r, t, l), ee(n, t, null), E(t, a), E(t, i), o = !0;
    },
    p: H,
    i(r) {
      o || (G(n.$$.fragment, r), o = !0);
    },
    o(r) {
      x(n.$$.fragment, r), o = !1;
    },
    d(r) {
      r && L(t), te(n);
    }
  };
}
function ad(e) {
  let t, n;
  return t = new cu({}), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function id(e) {
  let t, n;
  return t = new kl({ props: { focusedMode: "ramness" } }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function rd(e) {
  let t, n;
  return t = new kl({ props: { focusedMode: "viral" } }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, i) {
      ee(t, a, i), n = !0;
    },
    i(a) {
      n || (G(t.$$.fragment, a), n = !0);
    },
    o(a) {
      x(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function od(e) {
  let t, n, a, i, o, r, l, u, s, c, f = (
    /*activeChartMeta*/
    e[2].subtitle + ""
  ), m, g, y, _, p, N, C, M, v;
  t = new Fs({}), a = new Js({});
  let U = (
    /*activeChartMeta*/
    e[2].interact && nd(e)
  );
  const b = [rd, id, ad], I = [];
  function F(B, T) {
    return (
      /*chart*/
      B[1] === "messages-forwarded" ? 0 : (
        /*chart*/
        B[1] === "messages-ram-mentions" ? 1 : (
          /*chart*/
          B[1] === "groups" ? 2 : -1
        )
      )
    );
  }
  return ~(y = F(e)) && (_ = I[y] = b[y](e)), {
    c() {
      ne(t.$$.fragment), n = Z(), ne(a.$$.fragment), i = Z(), o = j("main"), r = j("div"), l = j("h1"), l.textContent = `${/*activeChartMeta*/
      e[2].title}`, u = Z(), s = j("div"), c = new Kl(!1), m = Z(), U && U.c(), g = Z(), _ && _.c(), p = Z(), N = j("div"), C = j("span"), C.textContent = `${/*activeChartMeta*/
      e[2].footer}`, h(l, "class", "chart-title"), c.a = m, h(s, "class", "chart-subtitle"), h(r, "class", "heading-container svelte-1fd46ha"), h(N, "class", "footer"), h(o, "class", "chart-container svelte-1fd46ha"), ke(() => (
        /*main_elementresize_handler*/
        e[3].call(o)
      ));
    },
    m(B, T) {
      ee(t, B, T), A(B, n, T), ee(a, B, T), A(B, i, T), A(B, o, T), E(o, r), E(r, l), E(r, u), E(r, s), c.m(f, s), E(s, m), U && U.m(s, null), E(o, g), ~y && I[y].m(o, null), E(o, p), E(o, N), E(N, C), M = Ha(
        o,
        /*main_elementresize_handler*/
        e[3].bind(o)
      ), v = !0;
    },
    p(B, [T]) {
      /*activeChartMeta*/
      B[2].interact && U.p(B, T);
    },
    i(B) {
      v || (G(t.$$.fragment, B), G(a.$$.fragment, B), G(U), G(_), v = !0);
    },
    o(B) {
      x(t.$$.fragment, B), x(a.$$.fragment, B), x(U), x(_), v = !1;
    },
    d(B) {
      te(t, B), B && L(n), te(a, B), B && L(i), B && L(o), U && U.d(), ~y && I[y].d(), M();
    }
  };
}
function ld(e, t, n) {
  const i = new URLSearchParams(window.location.search).get("chart") || "messages-forwarded", o = {
    "messages-forwarded": {
      title: "An uptick in messaging",
      subtitle: `
      <p>The daily number of messages forwarded two or more times, showing a peak around the Ram Temple inauguration.</p>
      `,
      footer: `
      Note: This analysis is based on messages from 20 WhatsApp groups observed by Digital Witness Lab and Rest of World.
      `
    },
    "messages-ram-mentions": {
      title: "A focus on the Ram Temple",
      subtitle: `
      <p>The daily breakdown of messages forwarded two or more times, showing the proportion related to the Ram Temple.</p>`,
      footer: `
      Note: Messages are categorized as “unknown” in cases where the Digital Witness Lab could not retrieve their media and therefore could not label them.
      `
    },
    groups: {
      title: "How the BJP organizes its WhatsApp machine",
      subtitle: `
      <p>In Mandi, the BJP creates WhatsApp groups based on factors including geography and identity characteristics, with some groups covering a whole district and others aimed at a single voting booth. This breakdown shows the geographical hierarchy of groups observed by Digital Witness Lab and Rest of World.</p>
      `,
      interact: "Click on the dots to see group names.",
      footer: `
      Notes: This visualization includes groups observed by Rest of World in five WhatsApp Communities created by the BJP. Geographic groups and constituency-level groups were labeled based on their names. Third-party groups were labeled as such based on interviews with BJP workers.
      `
    },
    error: { title: "", subtitle: "", footer: "" }
  }, r = o[i] || o.error;
  let l;
  function u() {
    l = this.clientWidth, n(0, l);
  }
  return [l, i, r, u];
}
class sd extends re {
  constructor(t) {
    super(), ie(this, t, ld, od, ae, {});
  }
}
new sd({
  target: document.getElementById("app")
});
