(function() {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload"))
    return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]'))
    a(r);
  new MutationObserver((r) => {
    for (const o of r)
      if (o.type === "childList")
        for (const i of o.addedNodes)
          i.tagName === "LINK" && i.rel === "modulepreload" && a(i);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(r) {
    const o = {};
    return r.integrity && (o.integrity = r.integrity), r.referrerPolicy && (o.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? o.credentials = "include" : r.crossOrigin === "anonymous" ? o.credentials = "omit" : o.credentials = "same-origin", o;
  }
  function a(r) {
    if (r.ep)
      return;
    r.ep = !0;
    const o = n(r);
    fetch(r.href, o);
  }
})();
function q() {
}
const Wo = (e) => e;
function Ho(e, t) {
  for (const n in t)
    e[n] = t[n];
  return e;
}
function Yo(e) {
  return e();
}
function ri() {
  return /* @__PURE__ */ Object.create(null);
}
function Te(e) {
  e.forEach(Yo);
}
function In(e) {
  return typeof e == "function";
}
function ae(e, t) {
  return e != e ? t == t : e !== t || e && typeof e == "object" || typeof e == "function";
}
function Fl(e) {
  return Object.keys(e).length === 0;
}
function qo(e, ...t) {
  if (e == null)
    return q;
  const n = e.subscribe(...t);
  return n.unsubscribe ? () => n.unsubscribe() : n;
}
function C(e, t, n) {
  e.$$.on_destroy.push(qo(t, n));
}
function Be(e, t, n, a) {
  if (e) {
    const r = Zo(e, t, n, a);
    return e[0](r);
  }
}
function Zo(e, t, n, a) {
  return e[1] && a ? Ho(n.ctx.slice(), e[1](a(t))) : n.ctx;
}
function Ue(e, t, n, a) {
  if (e[2] && a) {
    const r = e[2](a(n));
    if (t.dirty === void 0)
      return r;
    if (typeof r == "object") {
      const o = [], i = Math.max(t.dirty.length, r.length);
      for (let l = 0; l < i; l += 1)
        o[l] = t.dirty[l] | r[l];
      return o;
    }
    return t.dirty | r;
  }
  return t.dirty;
}
function Pe(e, t, n, a, r, o) {
  if (r) {
    const i = Zo(t, n, a, o);
    e.p(i, r);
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
function O(e, t, n) {
  return e.set(n), t;
}
const Ko = typeof window < "u";
let xl = Ko ? () => window.performance.now() : () => Date.now(), Rr = Ko ? (e) => requestAnimationFrame(e) : q;
const kt = /* @__PURE__ */ new Set();
function Qo(e) {
  kt.forEach((t) => {
    t.c(e) || (kt.delete(t), t.f());
  }), kt.size !== 0 && Rr(Qo);
}
function Vl(e) {
  let t;
  return kt.size === 0 && Rr(Qo), {
    promise: new Promise((n) => {
      kt.add(t = { c: e, f: n });
    }),
    abort() {
      kt.delete(t);
    }
  };
}
const Xo = typeof window < "u" ? window : typeof globalThis < "u" ? globalThis : global;
"WeakMap" in Xo;
function E(e, t) {
  e.appendChild(t);
}
function $o(e) {
  if (!e)
    return document;
  const t = e.getRootNode ? e.getRootNode() : e.ownerDocument;
  return t && t.host ? t : e.ownerDocument;
}
function zl(e) {
  const t = G("style");
  return Ol($o(e), t), t.sheet;
}
function Ol(e, t) {
  return E(e.head || e, t), t.sheet;
}
function A(e, t, n) {
  e.insertBefore(t, n || null);
}
function R(e) {
  e.parentNode && e.parentNode.removeChild(e);
}
function be(e, t) {
  for (let n = 0; n < e.length; n += 1)
    e[n] && e[n].d(t);
}
function G(e) {
  return document.createElement(e);
}
function $(e) {
  return document.createElementNS("http://www.w3.org/2000/svg", e);
}
function he(e) {
  return document.createTextNode(e);
}
function Q() {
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
const Wl = ["width", "height"];
function ii(e, t) {
  const n = Object.getOwnPropertyDescriptors(e.__proto__);
  for (const a in t)
    t[a] == null ? e.removeAttribute(a) : a === "style" ? e.style.cssText = t[a] : a === "__value" ? e.value = e[a] = t[a] : n[a] && n[a].set && Wl.indexOf(a) === -1 ? e[a] = t[a] : h(e, a, t[a]);
}
function Hl(e) {
  return Array.from(e.childNodes);
}
function Oe(e, t) {
  t = "" + t, e.data !== t && (e.data = t);
}
function S(e, t, n, a) {
  n == null ? e.style.removeProperty(t) : e.style.setProperty(t, n, a ? "important" : "");
}
let ya;
function Yl() {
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
function Oa(e, t) {
  getComputedStyle(e).position === "static" && (e.style.position = "relative");
  const a = G("iframe");
  a.setAttribute("style", "display: block; position: absolute; top: 0; left: 0; width: 100%; height: 100%; overflow: hidden; border: 0; opacity: 0; pointer-events: none; z-index: -1;"), a.setAttribute("aria-hidden", "true"), a.tabIndex = -1;
  const r = Yl();
  let o;
  return r ? (a.src = "data:text/html,<script>onresize=function(){parent.postMessage(0,'*')}<\/script>", o = Me(window, "message", (i) => {
    i.source === a.contentWindow && t();
  })) : (a.src = "about:blank", a.onload = () => {
    o = Me(a.contentWindow, "resize", t), t();
  }), E(e, a), () => {
    (r || o && a.contentWindow) && o(), R(a);
  };
}
function Ta(e, t, n) {
  e.classList[n ? "add" : "remove"](t);
}
function ql(e, t, { bubbles: n = !1, cancelable: a = !1 } = {}) {
  const r = document.createEvent("CustomEvent");
  return r.initCustomEvent(e, n, a, t), r;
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
function oi(e, t, n, a, r, o, i, l = 0) {
  const s = 16.666 / a;
  let u = `{
`;
  for (let p = 0; p <= 1; p += s) {
    const D = t + (n - t) * o(p);
    u += p * 100 + `%{${i(D, 1 - D)}}
`;
  }
  const c = u + `100% {${i(n, 1 - n)}}
}`, f = `__svelte_${Zl(c)}_${l}`, d = $o(e), { stylesheet: g, rules: y } = Ra.get(d) || Kl(d, e);
  y[f] || (y[f] = !0, g.insertRule(`@keyframes ${f} ${c}`, g.cssRules.length));
  const N = e.style.animation || "";
  return e.style.animation = `${N ? `${N}, ` : ""}${f} ${a}ms linear ${r}ms 1 both`, La += 1, f;
}
function Ql(e, t) {
  const n = (e.style.animation || "").split(", "), a = n.filter(
    t ? (o) => o.indexOf(t) < 0 : (o) => o.indexOf("__svelte") === -1
    // remove all Svelte animations
  ), r = n.length - a.length;
  r && (e.style.animation = a.join(", "), La -= r, La || Xl());
}
function Xl() {
  Rr(() => {
    La || (Ra.forEach((e) => {
      const { ownerNode: t } = e.stylesheet;
      t && R(t);
    }), Ra.clear());
  });
}
let bn;
function yn(e) {
  bn = e;
}
function Lr() {
  if (!bn)
    throw new Error("Function called outside component initialization");
  return bn;
}
function wn(e) {
  Lr().$$.on_mount.push(e);
}
function $l(e, t) {
  return Lr().$$.context.set(e, t), t;
}
function Ke(e) {
  return Lr().$$.context.get(e);
}
const vt = [], ze = [];
let Tt = [];
const li = [], es = /* @__PURE__ */ Promise.resolve();
let wr = !1;
function ts() {
  wr || (wr = !0, es.then(el));
}
function ke(e) {
  Tt.push(e);
}
const gr = /* @__PURE__ */ new Set();
let wt = 0;
function el() {
  if (wt !== 0)
    return;
  const e = bn;
  do {
    try {
      for (; wt < vt.length; ) {
        const t = vt[wt];
        wt++, yn(t), ns(t.$$);
      }
    } catch (t) {
      throw vt.length = 0, wt = 0, t;
    }
    for (yn(null), vt.length = 0, wt = 0; ze.length; )
      ze.pop()();
    for (let t = 0; t < Tt.length; t += 1) {
      const n = Tt[t];
      gr.has(n) || (gr.add(n), n());
    }
    Tt.length = 0;
  } while (vt.length);
  for (; li.length; )
    li.pop()();
  wr = !1, gr.clear(), yn(e);
}
function ns(e) {
  if (e.fragment !== null) {
    e.update(), Te(e.before_update);
    const t = e.dirty;
    e.dirty = [-1], e.fragment && e.fragment.p(e.ctx, t), e.after_update.forEach(ke);
  }
}
function as(e) {
  const t = [], n = [];
  Tt.forEach((a) => e.indexOf(a) === -1 ? t.push(a) : n.push(a)), n.forEach((a) => a()), Tt = t;
}
let cn;
function rs() {
  return cn || (cn = Promise.resolve(), cn.then(() => {
    cn = null;
  })), cn;
}
function hr(e, t, n) {
  e.dispatchEvent(ql(`${t ? "intro" : "outro"}${n}`));
}
const va = /* @__PURE__ */ new Set();
let Ee;
function Wa() {
  Ee = {
    r: 0,
    c: [],
    p: Ee
    // parent group
  };
}
function Ha() {
  Ee.r || Te(Ee.c), Ee = Ee.p;
}
function F(e, t) {
  e && e.i && (va.delete(e), e.i(t));
}
function V(e, t, n, a) {
  if (e && e.o) {
    if (va.has(e))
      return;
    va.add(e), Ee.c.push(() => {
      va.delete(e), a && (n && e.d(1), a());
    }), e.o(t);
  } else
    a && a();
}
const is = { duration: 0 };
function Aa(e, t, n, a) {
  const r = { direction: "both" };
  let o = t(e, n, r), i = a ? 0 : 1, l = null, s = null, u = null;
  function c() {
    u && Ql(e, u);
  }
  function f(g, y) {
    const N = g.b - i;
    return y *= Math.abs(N), {
      a: i,
      b: g.b,
      d: N,
      duration: y,
      start: g.start,
      end: g.start + y,
      group: g.group
    };
  }
  function d(g) {
    const { delay: y = 0, duration: N = 300, easing: p = Wo, tick: D = q, css: w } = o || is, M = {
      start: xl() + y,
      b: g
    };
    g || (M.group = Ee, Ee.r += 1), l || s ? s = M : (w && (c(), u = oi(e, i, g, N, y, p, w)), g && D(0, 1), l = f(M, N), ke(() => hr(e, g, "start")), Vl((k) => {
      if (s && k > s.start && (l = f(s, N), s = null, hr(e, l.b, "start"), w && (c(), u = oi(e, i, l.b, l.duration, 0, p, o.css))), l) {
        if (k >= l.end)
          D(i = l.b, 1 - i), hr(e, l.b, "end"), s || (l.b ? c() : --l.group.r || Te(l.group.c)), l = null;
        else if (k >= l.start) {
          const P = k - l.start;
          i = l.a + l.d * p(P / l.duration), D(i, 1 - i);
        }
      }
      return !!(l || s);
    }));
  }
  return {
    run(g) {
      In(o) ? rs().then(() => {
        o = o(r), d(g);
      }) : d(g);
    },
    end() {
      c(), l = s = null;
    }
  };
}
function tl(e, t) {
  e.d(1), t.delete(e.key);
}
function nl(e, t, n, a, r, o, i, l, s, u, c, f) {
  let d = e.length, g = o.length, y = d;
  const N = {};
  for (; y--; )
    N[e[y].key] = y;
  const p = [], D = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), M = [];
  for (y = g; y--; ) {
    const _ = f(r, o, y), U = n(_);
    let W = i.get(U);
    W ? a && M.push(() => W.p(_, t)) : (W = u(U, _), W.c()), D.set(U, p[y] = W), U in N && w.set(U, Math.abs(y - N[U]));
  }
  const k = /* @__PURE__ */ new Set(), P = /* @__PURE__ */ new Set();
  function b(_) {
    F(_, 1), _.m(l, c), i.set(_.key, _), c = _.first, g--;
  }
  for (; d && g; ) {
    const _ = p[g - 1], U = e[d - 1], W = _.key, L = U.key;
    _ === U ? (c = _.first, d--, g--) : D.has(L) ? !i.has(W) || k.has(W) ? b(_) : P.has(L) ? d-- : w.get(W) > w.get(L) ? (P.add(W), b(_)) : (k.add(L), d--) : (s(U, i), d--);
  }
  for (; d--; ) {
    const _ = e[d];
    D.has(_.key) || s(_, i);
  }
  for (; g; )
    b(p[g - 1]);
  return Te(M), p;
}
function os(e, t) {
  const n = {}, a = {}, r = { $$scope: 1 };
  let o = e.length;
  for (; o--; ) {
    const i = e[o], l = t[o];
    if (l) {
      for (const s in i)
        s in l || (a[s] = 1);
      for (const s in l)
        r[s] || (n[s] = l[s], r[s] = 1);
      e[o] = l;
    } else
      for (const s in i)
        r[s] = 1;
  }
  for (const i in a)
    i in n || (n[i] = void 0);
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
function ne(e) {
  e && e.c();
}
function ee(e, t, n, a) {
  const { fragment: r, after_update: o } = e.$$;
  r && r.m(t, n), a || ke(() => {
    const i = e.$$.on_mount.map(Yo).filter(In);
    e.$$.on_destroy ? e.$$.on_destroy.push(...i) : Te(i), e.$$.on_mount = [];
  }), o.forEach(ke);
}
function te(e, t) {
  const n = e.$$;
  n.fragment !== null && (as(n.after_update), Te(n.on_destroy), n.fragment && n.fragment.d(t), n.on_destroy = n.fragment = null, n.ctx = []);
}
function ss(e, t) {
  e.$$.dirty[0] === -1 && (vt.push(e), ts(), e.$$.dirty.fill(0)), e.$$.dirty[t / 31 | 0] |= 1 << t % 31;
}
function re(e, t, n, a, r, o, i, l = [-1]) {
  const s = bn;
  yn(e);
  const u = e.$$ = {
    fragment: null,
    ctx: [],
    // state
    props: o,
    update: q,
    not_equal: r,
    bound: ri(),
    // lifecycle
    on_mount: [],
    on_destroy: [],
    on_disconnect: [],
    before_update: [],
    after_update: [],
    context: new Map(t.context || (s ? s.$$.context : [])),
    // everything else
    callbacks: ri(),
    dirty: l,
    skip_bound: !1,
    root: t.target || s.$$.root
  };
  i && i(u.root);
  let c = !1;
  if (u.ctx = n ? n(e, t.props || {}, (f, d, ...g) => {
    const y = g.length ? g[0] : d;
    return u.ctx && r(u.ctx[f], u.ctx[f] = y) && (!u.skip_bound && u.bound[f] && u.bound[f](y), c && ss(e, f)), d;
  }) : [], u.update(), c = !0, Te(u.before_update), u.fragment = a ? a(u.ctx) : !1, t.target) {
    if (t.hydrate) {
      const f = Hl(t.target);
      u.fragment && u.fragment.l(f), f.forEach(R);
    } else
      u.fragment && u.fragment.c();
    t.intro && F(e.$$.fragment), ee(e, t.target, t.anchor, t.customElement), el();
  }
  yn(s);
}
class ie {
  $destroy() {
    te(this, 1), this.$destroy = q;
  }
  $on(t, n) {
    if (!In(n))
      return q;
    const a = this.$$.callbacks[t] || (this.$$.callbacks[t] = []);
    return a.push(n), () => {
      const r = a.indexOf(n);
      r !== -1 && a.splice(r, 1);
    };
  }
  $set(t) {
    this.$$set && !Fl(t) && (this.$$.skip_bound = !0, this.$$set(t), this.$$.skip_bound = !1);
  }
}
var pa = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function us(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var cs = "Expected a function", si = 0 / 0, fs = "[object Symbol]", ds = /^\s+|\s+$/g, ms = /^[-+]0x[0-9a-f]+$/i, gs = /^0b[01]+$/i, hs = /^0o[0-7]+$/i, ys = parseInt, ps = typeof pa == "object" && pa && pa.Object === Object && pa, bs = typeof self == "object" && self && self.Object === Object && self, _s = ps || bs || Function("return this")(), Ns = Object.prototype, Ds = Ns.toString, Ss = Math.max, Is = Math.min, yr = function() {
  return _s.Date.now();
};
function ws(e, t, n) {
  var a, r, o, i, l, s, u = 0, c = !1, f = !1, d = !0;
  if (typeof e != "function")
    throw new TypeError(cs);
  t = ui(t) || 0, Cr(n) && (c = !!n.leading, f = "maxWait" in n, o = f ? Ss(ui(n.maxWait) || 0, t) : o, d = "trailing" in n ? !!n.trailing : d);
  function g(b) {
    var _ = a, U = r;
    return a = r = void 0, u = b, i = e.apply(U, _), i;
  }
  function y(b) {
    return u = b, l = setTimeout(D, t), c ? g(b) : i;
  }
  function N(b) {
    var _ = b - s, U = b - u, W = t - _;
    return f ? Is(W, o - U) : W;
  }
  function p(b) {
    var _ = b - s, U = b - u;
    return s === void 0 || _ >= t || _ < 0 || f && U >= o;
  }
  function D() {
    var b = yr();
    if (p(b))
      return w(b);
    l = setTimeout(D, N(b));
  }
  function w(b) {
    return l = void 0, d && a ? g(b) : (a = r = void 0, i);
  }
  function M() {
    l !== void 0 && clearTimeout(l), u = 0, a = s = r = l = void 0;
  }
  function k() {
    return l === void 0 ? i : w(yr());
  }
  function P() {
    var b = yr(), _ = p(b);
    if (a = arguments, r = this, s = b, _) {
      if (l === void 0)
        return y(s);
      if (f)
        return l = setTimeout(D, t), g(s);
    }
    return l === void 0 && (l = setTimeout(D, t)), i;
  }
  return P.cancel = M, P.flush = k, P;
}
function Cr(e) {
  var t = typeof e;
  return !!e && (t == "object" || t == "function");
}
function Cs(e) {
  return !!e && typeof e == "object";
}
function Ms(e) {
  return typeof e == "symbol" || Cs(e) && Ds.call(e) == fs;
}
function ui(e) {
  if (typeof e == "number")
    return e;
  if (Ms(e))
    return si;
  if (Cr(e)) {
    var t = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = Cr(t) ? t + "" : t;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = e.replace(ds, "");
  var n = gs.test(e);
  return n || hs.test(e) ? ys(e.slice(2), n ? 2 : 8) : ms.test(e) ? si : +e;
}
var vs = ws;
const ci = /* @__PURE__ */ us(vs), Ct = [];
function ks(e, t) {
  return {
    subscribe: j(e, t).subscribe
  };
}
function j(e, t = q) {
  let n;
  const a = /* @__PURE__ */ new Set();
  function r(l) {
    if (ae(e, l) && (e = l, n)) {
      const s = !Ct.length;
      for (const u of a)
        u[1](), Ct.push(u, e);
      if (s) {
        for (let u = 0; u < Ct.length; u += 2)
          Ct[u][0](Ct[u + 1]);
        Ct.length = 0;
      }
    }
  }
  function o(l) {
    r(l(e));
  }
  function i(l, s = q) {
    const u = [l, s];
    return a.add(u), a.size === 1 && (n = t(r) || q), l(e), () => {
      a.delete(u), a.size === 0 && n && (n(), n = null);
    };
  }
  return { set: r, update: o, subscribe: i };
}
function X(e, t, n) {
  const a = !Array.isArray(e), r = a ? [e] : e, o = t.length < 2;
  return ks(n, (i) => {
    let l = !1;
    const s = [];
    let u = 0, c = q;
    const f = () => {
      if (u)
        return;
      c();
      const g = t(a ? s[0] : s, i);
      o ? i(g) : c = In(g) ? g : q;
    }, d = r.map((g, y) => qo(g, (N) => {
      s[y] = N, u &= ~(1 << y), l && f();
    }, () => {
      u |= 1 << y;
    }));
    return l = !0, f(), function() {
      Te(d), c(), l = !1;
    };
  });
}
const Ts = j(!1), Rs = j(!1), Ls = j(!1);
j(null);
j(!1);
j(null);
const { window: As } = Xo;
function Es(e) {
  let t, n;
  return {
    c: q,
    m(a, r) {
      t || (n = Me(As, "resize", function() {
        In(ci(
          /*onResize*/
          e[1],
          /*debounceDur*/
          e[0]
        )) && ci(
          /*onResize*/
          e[1],
          /*debounceDur*/
          e[0]
        ).apply(this, arguments);
      }), t = !0);
    },
    p(a, [r]) {
      e = a;
    },
    i: q,
    o: q,
    d(a) {
      t = !1, n();
    }
  };
}
function Bs(e, t, n) {
  let { debounceDur: a = 50 } = t, r;
  function o() {
    let l = parent !== window, s = null;
    return l && (s = document.referrer, Ls.set(!0)), s;
  }
  const i = () => {
    if (!window || !document)
      return;
    const l = document.body.clientHeight;
    r = o(), r && window.parent.postMessage(l, r);
  };
  return wn(() => {
    if (!window || !document)
      return;
    i(), setTimeout(
      () => {
        i();
      },
      500
    );
    const l = new URLSearchParams(window.location.search);
    (l.get("dark") == "true" || l.get("dark") == "1") && document.documentElement.classList.add("dark");
  }), e.$$set = (l) => {
    "debounceDur" in l && n(0, a = l.debounceDur);
  }, [a, i];
}
class Us extends ie {
  constructor(t) {
    super(), re(this, t, Bs, Es, ae, { debounceDur: 0 });
  }
}
function Ps(e) {
  return wn(() => {
    const t = new URLSearchParams(window.location.search).get("fallbacks"), n = new URLSearchParams(window.location.search).get("animated"), a = document.getElementsByClassName("chart-container")[0];
    t && (document.body.classList.add("fallbacks"), a.classList.add("fallbacks"), Ts.set(!0)), n && (a.classList.add("fallbacks"), Rs.set(!0));
  }), [];
}
class Js extends ie {
  constructor(t) {
    super(), re(this, t, Ps, null, ae, {});
  }
}
const fi = [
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
function Ea(e, { delay: t = 0, duration: n = 400, easing: a = Wo } = {}) {
  const r = +getComputedStyle(e).opacity;
  return {
    delay: t,
    duration: n,
    easing: a,
    css: (o) => `opacity: ${o * r}`
  };
}
function js(e) {
  let t, n, a, r;
  const o = (
    /*#slots*/
    e[7].default
  ), i = Be(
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
  ], s = {};
  for (let u = 0; u < l.length; u += 1)
    s = Ho(s, l[u]);
  return {
    c() {
      t = G("div"), i && i.c(), ii(t, s), ke(() => (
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
      ), Ta(t, "svelte-1k2pvyk", !0);
    },
    m(u, c) {
      A(u, t, c), i && i.m(t, null), n = Oa(
        t,
        /*div_elementresize_handler*/
        e[8].bind(t)
      ), r = !0;
    },
    p(u, [c]) {
      i && i.p && (!r || c & /*$$scope*/
      64) && Pe(
        i,
        o,
        u,
        /*$$scope*/
        u[6],
        r ? Ue(
          o,
          /*$$scope*/
          u[6],
          c,
          null
        ) : Je(
          /*$$scope*/
          u[6]
        ),
        null
      ), ii(t, s = os(l, [{ class: "message-card" }, c & /*dataAttrs*/
      4 && /*dataAttrs*/
      u[2]])), S(
        t,
        "top",
        /*top*/
        u[0] + "px"
      ), S(
        t,
        "left",
        /*left*/
        u[1] + "px"
      ), S(
        t,
        "transform",
        /*offsetDirection*/
        u[4] === "right" ? "translateX(-100%)" : ""
      ), Ta(t, "svelte-1k2pvyk", !0);
    },
    i(u) {
      r || (F(i, u), ke(() => {
        r && (a || (a = Aa(t, Ea, { duration: 150 }, !0)), a.run(1));
      }), r = !0);
    },
    o(u) {
      V(i, u), a || (a = Aa(t, Ea, { duration: 150 }, !1)), a.run(0), r = !1;
    },
    d(u) {
      u && R(t), i && i.d(u), n(), u && a && a.end();
    }
  };
}
function Gs(e, t, n) {
  let a, { $$slots: r = {}, $$scope: o } = t, { top: i = 0 } = t, { left: l = 0 } = t, { dataAttrs: s = {} } = t, { chartWidth: u } = t, c;
  function f() {
    c = this.clientWidth, n(3, c);
  }
  return e.$$set = (d) => {
    "top" in d && n(0, i = d.top), "left" in d && n(1, l = d.left), "dataAttrs" in d && n(2, s = d.dataAttrs), "chartWidth" in d && n(5, u = d.chartWidth), "$$scope" in d && n(6, o = d.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*width, left, chartWidth*/
    42 && n(4, a = c + l > u ? "right" : "left");
  }, [
    i,
    l,
    s,
    c,
    a,
    u,
    o,
    r,
    f
  ];
}
class Fs extends ie {
  constructor(t) {
    super(), re(this, t, Gs, js, ae, {
      top: 0,
      left: 1,
      dataAttrs: 2,
      chartWidth: 5
    });
  }
}
function xs(e) {
  let t, n, a, r, o, i, l, s;
  return {
    c() {
      t = $("svg"), n = $("g"), a = $("path"), r = $("path"), o = $("path"), i = $("path"), l = $("path"), s = $("path"), h(a, "class", "group-icon-path svelte-nti5ym"), h(a, "d", `M369.5,368.9c0,72.1,58.7,130.8,130.8,130.8S631,441,631,368.9c0-72.1-58.7-130.8-130.8-130.8
		S369.5,296.8,369.5,368.9z`), h(r, "class", "group-icon-path svelte-nti5ym"), h(r, "d", `M500.3,513.4C371.1,513.4,266,618.5,266,747.7c0,8.2,6.7,14.9,14.9,14.9h438.8c0.1,0,0.2,0,0.3,0
		c8.2,0,14.9-6.6,14.9-14.9c0-1-0.1-2.1-0.3-3.1C732.8,616.9,628.4,513.4,500.3,513.4z`), h(o, "class", "group-icon-path svelte-nti5ym"), h(o, "d", `M668.4,427.3c0,62.2,50.6,112.9,112.9,112.9c62.2,0,112.9-50.6,112.9-112.9s-50.6-112.9-112.9-112.9
		S668.4,365.1,668.4,427.3z`), h(i, "class", "group-icon-path svelte-nti5ym"), h(i, "d", `M781.3,547.3c-27.9,0-54.8,5.6-80.1,16.7c-4.3,1.9-7.5,5.7-8.5,10.2c-1.1,4.6,0.1,9.4,3.2,13
		c35,41.2,54.3,93.6,54.3,147.7c0,4-0.1,8.1-0.3,12c-0.2,4.1,1.2,8.1,4,11c2.8,3,6.7,4.6,10.8,4.6h202.3c8.2,0,14.9-6.6,14.9-14.9
		C981.7,637.2,891.8,547.3,781.3,547.3z`), h(l, "class", "group-icon-path svelte-nti5ym"), h(l, "d", `M219.2,540.2c62.3,0,112.9-50.6,112.9-112.9s-50.6-112.9-112.9-112.9S106.3,365,106.3,427.3
		S157,540.2,219.2,540.2z`), h(s, "class", "group-icon-path svelte-nti5ym"), h(s, "d", `M304.7,587.2c3-3.6,4.2-8.4,3.1-13c-1.1-4.6-4.2-8.4-8.5-10.2c-25.3-11.1-52.2-16.7-80.1-16.7
		c-110.6,0-200.5,89.9-200.5,200.4c0,8.2,6.7,14.9,14.9,14.9h202.3c4.1,0,8-1.7,10.8-4.6c2.8-3,4.3-7,4-11.1c-0.2-4-0.3-7.9-0.3-12
		C250.4,680.8,269.7,628.3,304.7,587.2z`), h(t, "version", "1.1"), h(t, "id", "Layer_1"), h(t, "xmlns", "http://www.w3.org/2000/svg"), h(t, "xmlns:xlink", "http://www.w3.org/1999/xlink"), h(t, "x", "0px"), h(t, "y", "0px"), h(t, "viewBox", "0 0 1000 1000"), S(t, "enable-background", "new 0 0 1000 1000"), h(t, "xml:space", "preserve"), h(
        t,
        "height",
        /*height*/
        e[0]
      );
    },
    m(u, c) {
      A(u, t, c), E(t, n), E(n, a), E(n, r), E(n, o), E(n, i), E(n, l), E(n, s);
    },
    p(u, [c]) {
      c & /*height*/
      1 && h(
        t,
        "height",
        /*height*/
        u[0]
      );
    },
    i: q,
    o: q,
    d(u) {
      u && R(t);
    }
  };
}
function Vs(e, t, n) {
  let { height: a = "1rem" } = t;
  return e.$$set = (r) => {
    "height" in r && n(0, a = r.height);
  }, [a];
}
class zs extends ie {
  constructor(t) {
    super(), re(this, t, Vs, xs, ae, { height: 0 });
  }
}
function pn(e, t) {
  return e == null || t == null ? NaN : e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Os(e, t) {
  return e == null || t == null ? NaN : t < e ? -1 : t > e ? 1 : t >= e ? 0 : NaN;
}
function al(e) {
  let t, n, a;
  e.length !== 2 ? (t = pn, n = (l, s) => pn(e(l), s), a = (l, s) => e(l) - s) : (t = e === pn || e === Os ? e : Ws, n = e, a = e);
  function r(l, s, u = 0, c = l.length) {
    if (u < c) {
      if (t(s, s) !== 0)
        return c;
      do {
        const f = u + c >>> 1;
        n(l[f], s) < 0 ? u = f + 1 : c = f;
      } while (u < c);
    }
    return u;
  }
  function o(l, s, u = 0, c = l.length) {
    if (u < c) {
      if (t(s, s) !== 0)
        return c;
      do {
        const f = u + c >>> 1;
        n(l[f], s) <= 0 ? u = f + 1 : c = f;
      } while (u < c);
    }
    return u;
  }
  function i(l, s, u = 0, c = l.length) {
    const f = r(l, s, u, c - 1);
    return f > u && a(l[f - 1], s) > -a(l[f], s) ? f - 1 : f;
  }
  return { left: r, center: i, right: o };
}
function Ws() {
  return 0;
}
function Hs(e) {
  return e === null ? NaN : +e;
}
const Ys = al(pn), qs = Ys.right;
al(Hs).center;
const Zs = qs;
class di extends Map {
  constructor(t, n = ol) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null)
      for (const [a, r] of t)
        this.set(a, r);
  }
  get(t) {
    return super.get(Mr(this, t));
  }
  has(t) {
    return super.has(Mr(this, t));
  }
  set(t, n) {
    return super.set(rl(this, t), n);
  }
  delete(t) {
    return super.delete(il(this, t));
  }
}
class Ks extends Set {
  constructor(t, n = ol) {
    if (super(), Object.defineProperties(this, { _intern: { value: /* @__PURE__ */ new Map() }, _key: { value: n } }), t != null)
      for (const a of t)
        this.add(a);
  }
  has(t) {
    return super.has(Mr(this, t));
  }
  add(t) {
    return super.add(rl(this, t));
  }
  delete(t) {
    return super.delete(il(this, t));
  }
}
function Mr({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) ? e.get(a) : n;
}
function rl({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) ? e.get(a) : (e.set(a, n), n);
}
function il({ _intern: e, _key: t }, n) {
  const a = t(n);
  return e.has(a) && (n = e.get(a), e.delete(a)), n;
}
function ol(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
const Qs = Math.sqrt(50), Xs = Math.sqrt(10), $s = Math.sqrt(2);
function Ba(e, t, n) {
  const a = (t - e) / Math.max(0, n), r = Math.floor(Math.log10(a)), o = a / Math.pow(10, r), i = o >= Qs ? 10 : o >= Xs ? 5 : o >= $s ? 2 : 1;
  let l, s, u;
  return r < 0 ? (u = Math.pow(10, -r) / i, l = Math.round(e * u), s = Math.round(t * u), l / u < e && ++l, s / u > t && --s, u = -u) : (u = Math.pow(10, r) * i, l = Math.round(e / u), s = Math.round(t / u), l * u < e && ++l, s * u > t && --s), s < l && 0.5 <= n && n < 2 ? Ba(e, t, n * 2) : [l, s, u];
}
function eu(e, t, n) {
  if (t = +t, e = +e, n = +n, !(n > 0))
    return [];
  if (e === t)
    return [e];
  const a = t < e, [r, o, i] = a ? Ba(t, e, n) : Ba(e, t, n);
  if (!(o >= r))
    return [];
  const l = o - r + 1, s = new Array(l);
  if (a)
    if (i < 0)
      for (let u = 0; u < l; ++u)
        s[u] = (o - u) / -i;
    else
      for (let u = 0; u < l; ++u)
        s[u] = (o - u) * i;
  else if (i < 0)
    for (let u = 0; u < l; ++u)
      s[u] = (r + u) / -i;
  else
    for (let u = 0; u < l; ++u)
      s[u] = (r + u) * i;
  return s;
}
function vr(e, t, n) {
  return t = +t, e = +e, n = +n, Ba(e, t, n)[2];
}
function tu(e, t, n) {
  t = +t, e = +e, n = +n;
  const a = t < e, r = a ? vr(t, e, n) : vr(e, t, n);
  return (a ? -1 : 1) * (r < 0 ? 1 / -r : r);
}
function nu(e, t, n) {
  e = +e, t = +t, n = (r = arguments.length) < 2 ? (t = e, e = 0, 1) : r < 3 ? 1 : +n;
  for (var a = -1, r = Math.max(0, Math.ceil((t - e) / n)) | 0, o = new Array(r); ++a < r; )
    o[a] = e + a * n;
  return o;
}
function mi(e, t, n) {
  const a = e.slice();
  return a[26] = t[n][0], a[27] = t[n][1], a;
}
function gi(e, t, n) {
  const a = e.slice();
  return a[30] = t[n], a[32] = n, a;
}
function hi(e, t, n) {
  const a = e.slice();
  return a[33] = t[n], a;
}
function yi(e, t, n) {
  const a = e.slice();
  return a[8] = t[n], a;
}
function pi(e, t, n) {
  const a = e.slice();
  return a[38] = t[n], a;
}
function bi(e) {
  let t, n, a, r, o, i;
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
  function s(...f) {
    return (
      /*func_1*/
      e[13](
        /*group*/
        e[38],
        ...f
      )
    );
  }
  function u() {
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
      t = G("button"), h(t, "class", n = "group " + /*selectedGroup*/
      (e[0] === /*group*/
      e[38] && "active" || "") + " svelte-5j0hnw"), h(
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
      e[3].filter(l).length > 0), h(t, "data-on-community", r = /*onCommunities*/
      e[2].filter(s).length > 0), S(t, "pointer-events", "auto");
    },
    m(f, d) {
      A(f, t, d), o || (i = [
        Me(t, "click", ou),
        Me(t, "focus", u),
        Me(t, "mouseenter", c)
      ], o = !0);
    },
    p(f, d) {
      e = f, d[0] & /*selectedGroup*/
      1 && n !== (n = "group " + /*selectedGroup*/
      (e[0] === /*group*/
      e[38] && "active" || "") + " svelte-5j0hnw") && h(t, "class", n), d[0] & /*onTags*/
      8 && a !== (a = /*onTags*/
      e[3].filter(l).length > 0) && h(t, "data-on", a), d[0] & /*onCommunities*/
      4 && r !== (r = /*onCommunities*/
      e[2].filter(s).length > 0) && h(t, "data-on-community", r);
    },
    d(f) {
      f && R(t), o = !1, Te(i);
    }
  };
}
function _i(e) {
  let t, n = (
    /*groups*/
    e[8]
  ), a = [];
  for (let r = 0; r < n.length; r += 1)
    a[r] = bi(pi(e, n, r));
  return {
    c() {
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      t = Re();
    },
    m(r, o) {
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(r, o);
      A(r, t, o);
    },
    p(r, o) {
      if (o[0] & /*selectedGroup, topLevel, onTags, onCommunities*/
      141) {
        n = /*groups*/
        r[8];
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = pi(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = bi(l), a[i].c(), a[i].m(t.parentNode, t));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    d(r) {
      be(a, r), r && R(t);
    }
  };
}
function Ni(e) {
  let t, n, a = (
    /*grouping*/
    e[33].label + ""
  ), r, o, i, l, s = (
    /*grouping*/
    e[33].count + ""
  ), u, c, f, d, g, y, N, p = (
    /*grouping*/
    e[33].groups
  ), D = [];
  for (let w = 0; w < p.length; w += 1)
    D[w] = _i(yi(e, p, w));
  return {
    c() {
      t = G("section"), n = G("h3"), r = he(a), o = Q(), i = G("span"), l = he("("), u = he(s), c = he(")"), f = Q(), d = G("div");
      for (let w = 0; w < D.length; w += 1)
        D[w].c();
      g = Q(), h(i, "class", "svelte-5j0hnw"), h(n, "class", "svelte-5j0hnw"), h(d, "class", "group-hierarchy svelte-5j0hnw"), h(
        t,
        "data-category",
        /*grouping*/
        e[33].categories.join(",")
      ), h(
        t,
        "data-category-label",
        /*grouping*/
        e[33].label
      ), h(t, "class", "svelte-5j0hnw");
    },
    m(w, M) {
      A(w, t, M), E(t, n), E(n, r), E(n, o), E(n, i), E(i, l), E(i, u), E(i, c), E(t, f), E(t, d);
      for (let k = 0; k < D.length; k += 1)
        D[k] && D[k].m(d, null);
      E(t, g), y || (N = [
        Me(
          n,
          "click",
          /*click_handler*/
          e[11]
        ),
        Me(n, "keydown", iu),
        Me(
          d,
          "mouseleave",
          /*mouseleave_handler*/
          e[16]
        )
      ], y = !0);
    },
    p(w, M) {
      if (M[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      141) {
        p = /*grouping*/
        w[33].groups;
        let k;
        for (k = 0; k < p.length; k += 1) {
          const P = yi(w, p, k);
          D[k] ? D[k].p(P, M) : (D[k] = _i(P), D[k].c(), D[k].m(d, null));
        }
        for (; k < D.length; k += 1)
          D[k].d(1);
        D.length = p.length;
      }
    },
    d(w) {
      w && R(t), be(D, w), y = !1, Te(N);
    }
  };
}
function Di(e) {
  let t, n, a = (
    /*level*/
    e[30].heading + ""
  ), r, o, i, l, s = (
    /*level*/
    e[30].items
  ), u = [];
  for (let c = 0; c < s.length; c += 1)
    u[c] = Ni(hi(e, s, c));
  return {
    c() {
      t = G("div"), n = G("h2"), r = he(a), o = Q(), i = G("div");
      for (let c = 0; c < u.length; c += 1)
        u[c].c();
      l = Q(), h(n, "class", "level-heading svelte-5j0hnw"), h(i, "class", "level svelte-5j0hnw"), h(t, "class", "chart"), S(
        t,
        "margin-top",
        /*index*/
        e[32] === 0 ? "0" : "1.5rem"
      );
    },
    m(c, f) {
      A(c, t, f), E(t, n), E(n, r), E(t, o), E(t, i);
      for (let d = 0; d < u.length; d += 1)
        u[d] && u[d].m(i, null);
      E(t, l);
    },
    p(c, f) {
      if (f[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      141) {
        s = /*level*/
        c[30].items;
        let d;
        for (d = 0; d < s.length; d += 1) {
          const g = hi(c, s, d);
          u[d] ? u[d].p(g, f) : (u[d] = Ni(g), u[d].c(), u[d].m(i, null));
        }
        for (; d < u.length; d += 1)
          u[d].d(1);
        u.length = s.length;
      }
    },
    d(c) {
      c && R(t), be(u, c);
    }
  };
}
function Si(e) {
  let t, n;
  return t = new Fs({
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
      $$slots: { default: [au] },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    p(a, r) {
      const o = {};
      r[0] & /*chartWidth*/
      2 && (o.chartWidth = /*chartWidth*/
      a[1]), r[0] & /*groupY*/
      64 && (o.top = /*groupY*/
      a[6]), r[0] & /*groupX*/
      32 && (o.left = /*groupX*/
      a[5]), r[0] & /*selectedGroup*/
      1 && (o.dataAttrs = {
        "data-category-label": (
          /*selectedGroup*/
          a[0].categoryLabel
        )
      }), r[0] & /*selectedGroup*/
      1 | r[1] & /*$$scope*/
      1024 && (o.$$scope = { dirty: r, ctx: a }), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function Ii(e) {
  let t, n = (
    /*value*/
    e[27] + ""
  ), a, r;
  return {
    c() {
      t = G("p"), a = he(n), h(t, "data-key", r = /*key*/
      e[26]), h(t, "class", "svelte-5j0hnw");
    },
    m(o, i) {
      A(o, t, i), E(t, a);
    },
    p(o, i) {
      i[0] & /*selectedGroup*/
      1 && n !== (n = /*value*/
      o[27] + "") && Oe(a, n), i[0] & /*selectedGroup*/
      1 && r !== (r = /*key*/
      o[26]) && h(t, "data-key", r);
    },
    d(o) {
      o && R(t);
    }
  };
}
function wi(e) {
  let t = ["Display Name", "Notes"].includes(
    /*key*/
    e[26]
  ) && /*value*/
  e[27], n, a = t && Ii(e);
  return {
    c() {
      a && a.c(), n = Re();
    },
    m(r, o) {
      a && a.m(r, o), A(r, n, o);
    },
    p(r, o) {
      o[0] & /*selectedGroup*/
      1 && (t = ["Display Name", "Notes"].includes(
        /*key*/
        r[26]
      ) && /*value*/
      r[27]), t ? a ? a.p(r, o) : (a = Ii(r), a.c(), a.m(n.parentNode, n)) : a && (a.d(1), a = null);
    },
    d(r) {
      a && a.d(r), r && R(n);
    }
  };
}
function au(e) {
  let t, n, a, r, o;
  n = new zs({});
  let i = Object.entries(
    /*selectedGroup*/
    e[0]
  ), l = [];
  for (let s = 0; s < i.length; s += 1)
    l[s] = wi(mi(e, i, s));
  return {
    c() {
      t = G("div"), ne(n.$$.fragment), a = Q(), r = G("div");
      for (let s = 0; s < l.length; s += 1)
        l[s].c();
      h(t, "class", "message-icon"), h(r, "class", "message-body");
    },
    m(s, u) {
      A(s, t, u), ee(n, t, null), A(s, a, u), A(s, r, u);
      for (let c = 0; c < l.length; c += 1)
        l[c] && l[c].m(r, null);
      o = !0;
    },
    p(s, u) {
      if (u[0] & /*selectedGroup*/
      1) {
        i = Object.entries(
          /*selectedGroup*/
          s[0]
        );
        let c;
        for (c = 0; c < i.length; c += 1) {
          const f = mi(s, i, c);
          l[c] ? l[c].p(f, u) : (l[c] = wi(f), l[c].c(), l[c].m(r, null));
        }
        for (; c < l.length; c += 1)
          l[c].d(1);
        l.length = i.length;
      }
    },
    i(s) {
      o || (F(n.$$.fragment, s), o = !0);
    },
    o(s) {
      V(n.$$.fragment, s), o = !1;
    },
    d(s) {
      s && R(t), te(n), s && R(a), s && R(r), be(l, s);
    }
  };
}
function ru(e) {
  let t, n, a, r, o, i = (
    /*topLevel*/
    e[7]
  ), l = [];
  for (let u = 0; u < i.length; u += 1)
    l[u] = Di(gi(e, i, u));
  let s = (
    /*hasSelectedGroup*/
    e[4] && Si(e)
  );
  return {
    c() {
      t = G("div"), n = G("div");
      for (let u = 0; u < l.length; u += 1)
        l[u].c();
      a = Q(), s && s.c(), h(n, "class", "charts svelte-5j0hnw"), h(t, "class", "chart-body svelte-5j0hnw"), ke(() => (
        /*div1_elementresize_handler*/
        e[17].call(t)
      ));
    },
    m(u, c) {
      A(u, t, c), E(t, n);
      for (let f = 0; f < l.length; f += 1)
        l[f] && l[f].m(n, null);
      E(t, a), s && s.m(t, null), r = Oa(
        t,
        /*div1_elementresize_handler*/
        e[17].bind(t)
      ), o = !0;
    },
    p(u, c) {
      if (c[0] & /*topLevel, selectedGroup, onTags, onCommunities*/
      141) {
        i = /*topLevel*/
        u[7];
        let f;
        for (f = 0; f < i.length; f += 1) {
          const d = gi(u, i, f);
          l[f] ? l[f].p(d, c) : (l[f] = Di(d), l[f].c(), l[f].m(n, null));
        }
        for (; f < l.length; f += 1)
          l[f].d(1);
        l.length = i.length;
      }
      /*hasSelectedGroup*/
      u[4] ? s ? (s.p(u, c), c[0] & /*hasSelectedGroup*/
      16 && F(s, 1)) : (s = Si(u), s.c(), F(s, 1), s.m(t, null)) : s && (Wa(), V(s, 1, 1, () => {
        s = null;
      }), Ha());
    },
    i(u) {
      o || (F(s), o = !0);
    },
    o(u) {
      V(s), o = !1;
    },
    d(u) {
      u && R(t), be(l, u), s && s.d(), r();
    }
  };
}
const iu = () => null, ou = (e) => {
};
function lu(e, t, n) {
  let a, r, o, i, l, s, u, c;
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
  ], d = [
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
  ], g = [...f, ...d], y = fi.map((v) => ({
    ...v,
    id: v["Display Name"].replace(/ /g, "-"),
    categoryLabel: g.find(({ categories: B }) => B.includes(v.Category)).label,
    tags: v.Labelled.length && Object.fromEntries(v.Labelled.split(", ").map((B) => B.split(":"))) || {}
  })).reduce(
    ({ byCategory: v, byCommunity: B }, Z) => (v[Z.Category] = [...v[Z.Category] || [], Z], Z.parentJID && (B[Z.parentJID] = [...B[Z.parentJID] || [], Z]), { byCategory: v, byCommunity: B }),
    { byCategory: {}, byCommunity: {} }
  ), N = y.byCategory, p = y.byCommunity, D = fi.map(({ Labelled: v }) => v.split(",").map((B) => B.trim())).reduce((v, B) => [...v, ...B], []).filter((v) => v.length > 0).map((v) => {
    const [B, Z] = v.split(":");
    return { label: v, key: B, value: Z };
  }).reduce(
    (v, B) => ({
      ...v,
      [B.label]: {
        ...v[B.label] || B,
        count: ((v[B.label] || {}).count || 0) + 1
      }
    }),
    {}
  ), w = d.map((v) => ({
    ...v,
    groups: v.categories.map((B) => N[B])
  })).map((v) => ({
    ...v,
    count: v.groups.map((B) => B.length).reduce((B, Z) => B + Z, 0)
  })), M = f.map((v) => ({
    ...v,
    groups: v.categories.map((B) => N[B])
  })).map((v) => ({
    ...v,
    count: v.groups.map((B) => B.length).reduce((B, Z) => B + Z, 0)
  })), k = [
    {
      heading: "Groups by geography",
      items: w
    },
    {
      heading: "Other groups",
      items: M
    }
  ];
  wn(() => {
    var v, B;
    n(6, r = ((v = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : v.offsetTop) ?? 0), n(5, o = ((B = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : B.offsetLeft) ?? 0);
  });
  let P;
  const b = () => {
    n(0, a = {});
  }, _ = (v, B) => v.Labelled.includes(B), U = (v, B) => v.parentJID === B, W = (v) => {
    n(0, a = v);
  }, L = (v) => {
    n(0, a = v);
  }, J = () => {
    n(0, a = {});
  };
  function se() {
    P = this.clientWidth, n(1, P);
  }
  return e.$$.update = () => {
    var v, B;
    e.$$.dirty[0] & /*selectedGroup*/
    1 && n(6, r = ((v = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : v.offsetTop) ?? 0), e.$$.dirty[0] & /*selectedGroup*/
    1 && n(5, o = ((B = document == null ? void 0 : document.getElementById(`${a.id}`)) == null ? void 0 : B.offsetLeft) ?? 0), e.$$.dirty[0] & /*selectedGroup*/
    1 && n(4, i = Object.keys(a).length > 0), e.$$.dirty[0] & /*toggledTags*/
    1024 && n(3, s = Object.entries(l).filter(([Z, ue]) => ue).map(([Z, ue]) => Z)), e.$$.dirty[0] & /*toggledCommunities*/
    512 && n(2, c = Object.entries(u).filter(([Z, ue]) => ue).map(([Z, ue]) => Z));
  }, n(0, a = {}), n(10, l = Object.keys(D).map((v) => [v, !1])), n(9, u = Object.fromEntries(Object.keys(p).map((v) => [v, !1]))), [
    a,
    P,
    c,
    s,
    i,
    o,
    r,
    k,
    y,
    u,
    l,
    b,
    _,
    U,
    W,
    L,
    J,
    se
  ];
}
let su = class extends ie {
  constructor(t) {
    super(), re(this, t, lu, ru, ae, {}, null, [-1, -1]);
  }
};
const uu = [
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
], cu = [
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
function fu(e) {
  return e === 0 ? !0 : e;
}
function xe(e) {
  return fu(e) ? Array.isArray(e) ? (t) => e.map((n) => typeof n != "function" ? t[n] : n(t)) : typeof e != "function" ? (t) => t[e] : e : null;
}
function du(e) {
  const t = {};
  for (const n of e) {
    if (Object(n) !== n)
      throw new TypeError("iterable for fromEntries should yield objects");
    const { "0": a, "1": r } = n;
    Object.defineProperty(t, a, {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      value: r
    });
  }
  return t;
}
function pr(e, t = {}) {
  return du(Object.entries(e).filter(([n, a]) => a !== void 0 && t[n] === void 0));
}
function mu(e, t = 300) {
  let n;
  return (...a) => {
    clearTimeout(n), n = setTimeout(() => {
      e.apply(this, a);
    }, t);
  };
}
function gu(e, t, n = {}) {
  if (!Array.isArray(e))
    throw new TypeError(
      `The first argument of calcUniques() must be an array. You passed in a ${typeof e}. If you got this error using the <LayerCake> component, consider passing a flat array to the \`flatData\` prop. More info: https://layercake.graphics/guide/#flatdata`
    );
  if (Array.isArray(t) || t === void 0 || t === null)
    throw new TypeError(
      "The second argument of calcUniques() must be an object with field names as keys as accessor functions as values."
    );
  const a = {}, r = Object.keys(t), o = r.length;
  let i, l, s, u, c, f, d;
  const g = e.length;
  for (i = 0; i < o; i += 1) {
    for (d = new Ks(), u = r[i], c = t[u], l = 0; l < g; l += 1)
      if (f = c(e[l]), Array.isArray(f)) {
        const N = f.length;
        for (s = 0; s < N; s += 1)
          d.add(f[s]);
      } else
        d.add(f);
    const y = Array.from(d);
    (n.sort === !0 || n[u] === !0) && y.sort(pn), a[u] = y;
  }
  return a;
}
function hu(e, t) {
  if (!Array.isArray(e))
    throw new TypeError(`The first argument of calcExtents() must be an array. You passed in a ${typeof e}. If you got this error using the <LayerCake> component, consider passing a flat array to the \`flatData\` prop. More info: https://layercake.graphics/guide/#flatdata`);
  if (Array.isArray(t) || t === void 0 || t === null)
    throw new TypeError("The second argument of calcExtents() must be an object with field names as keys as accessor functions as values.");
  const n = {}, a = Object.keys(t), r = a.length;
  let o, i, l, s, u, c, f, d;
  const g = e.length;
  for (o = 0; o < r; o += 1) {
    for (s = a[o], f = t[s], u = null, c = null, i = 0; i < g; i += 1)
      if (d = f(e[i]), Array.isArray(d)) {
        const y = d.length;
        for (l = 0; l < y; l += 1)
          d[l] !== !1 && d[l] !== void 0 && d[l] !== null && Number.isNaN(d[l]) === !1 && ((u === null || d[l] < u) && (u = d[l]), (c === null || d[l] > c) && (c = d[l]));
      } else
        d !== !1 && d !== void 0 && d !== null && Number.isNaN(d) === !1 && ((u === null || d < u) && (u = d), (c === null || d > c) && (c = d));
    n[s] = [u, c];
  }
  return n;
}
function gn(e, t) {
  return e.length !== t.length ? !1 : e.every((n) => t.includes(n));
}
function ll(e) {
  return !!(typeof e.bandwidth == "function" || gn(Object.keys(e), ["domain", "range", "unknown", "copy"]));
}
function yu(e, t, n) {
  const a = Object.entries(n).reduce((o, [i, l]) => {
    const s = ll(l.scale) === !0 ? "ordinal" : "other";
    return o[s] || (o[s] = {}), o[s][i] = t[i], o;
  }, { ordinal: !1, other: !1 });
  let r = {};
  if (a.ordinal) {
    const o = Object.fromEntries(Object.entries(n).map(([i, l]) => [i, l.sort]));
    r = gu(e, a.ordinal, o);
  }
  return a.other && (r = { ...r, ...hu(e, a.other) }), r;
}
function pu(e = [], t) {
  return Array.isArray(t) === !0 ? t.map((n, a) => n === null ? e[a] : n) : e;
}
function ba(e) {
  return function([n, a]) {
    return typeof a == "function" && (a = a(n[e])), n ? pu(n[e], a) : a;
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
const Ci = Symbol("implicit");
function Ar() {
  var e = new di(), t = [], n = [], a = Ci;
  function r(o) {
    let i = e.get(o);
    if (i === void 0) {
      if (a !== Ci)
        return a;
      e.set(o, i = t.push(o) - 1);
    }
    return n[i % n.length];
  }
  return r.domain = function(o) {
    if (!arguments.length)
      return t.slice();
    t = [], e = new di();
    for (const i of o)
      e.has(i) || e.set(i, t.push(i) - 1);
    return r;
  }, r.range = function(o) {
    return arguments.length ? (n = Array.from(o), r) : n.slice();
  }, r.unknown = function(o) {
    return arguments.length ? (a = o, r) : a;
  }, r.copy = function() {
    return Ar(t, n).unknown(a);
  }, Ya.apply(r, arguments), r;
}
function sl() {
  var e = Ar().unknown(void 0), t = e.domain, n = e.range, a = 0, r = 1, o, i, l = !1, s = 0, u = 0, c = 0.5;
  delete e.unknown;
  function f() {
    var d = t().length, g = r < a, y = g ? r : a, N = g ? a : r;
    o = (N - y) / Math.max(1, d - s + u * 2), l && (o = Math.floor(o)), y += (N - y - o * (d - s)) * c, i = o * (1 - s), l && (y = Math.round(y), i = Math.round(i));
    var p = nu(d).map(function(D) {
      return y + o * D;
    });
    return n(g ? p.reverse() : p);
  }
  return e.domain = function(d) {
    return arguments.length ? (t(d), f()) : t();
  }, e.range = function(d) {
    return arguments.length ? ([a, r] = d, a = +a, r = +r, f()) : [a, r];
  }, e.rangeRound = function(d) {
    return [a, r] = d, a = +a, r = +r, l = !0, f();
  }, e.bandwidth = function() {
    return i;
  }, e.step = function() {
    return o;
  }, e.round = function(d) {
    return arguments.length ? (l = !!d, f()) : l;
  }, e.padding = function(d) {
    return arguments.length ? (s = Math.min(1, u = +d), f()) : s;
  }, e.paddingInner = function(d) {
    return arguments.length ? (s = Math.min(1, d), f()) : s;
  }, e.paddingOuter = function(d) {
    return arguments.length ? (u = +d, f()) : u;
  }, e.align = function(d) {
    return arguments.length ? (c = Math.max(0, Math.min(1, d)), f()) : c;
  }, e.copy = function() {
    return sl(t(), [a, r]).round(l).paddingInner(s).paddingOuter(u).align(c);
  }, Ya.apply(f(), arguments);
}
function Er(e, t, n) {
  e.prototype = t.prototype = n, n.constructor = e;
}
function ul(e, t) {
  var n = Object.create(e.prototype);
  for (var a in t)
    n[a] = t[a];
  return n;
}
function Cn() {
}
var _n = 0.7, Ua = 1 / _n, Rt = "\\s*([+-]?\\d+)\\s*", Nn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", ve = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", bu = /^#([0-9a-f]{3,8})$/, _u = new RegExp(`^rgb\\(${Rt},${Rt},${Rt}\\)$`), Nu = new RegExp(`^rgb\\(${ve},${ve},${ve}\\)$`), Du = new RegExp(`^rgba\\(${Rt},${Rt},${Rt},${Nn}\\)$`), Su = new RegExp(`^rgba\\(${ve},${ve},${ve},${Nn}\\)$`), Iu = new RegExp(`^hsl\\(${Nn},${ve},${ve}\\)$`), wu = new RegExp(`^hsla\\(${Nn},${ve},${ve},${Nn}\\)$`), Mi = {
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
Er(Cn, Dn, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: vi,
  // Deprecated! Use color.formatHex.
  formatHex: vi,
  formatHex8: Cu,
  formatHsl: Mu,
  formatRgb: ki,
  toString: ki
});
function vi() {
  return this.rgb().formatHex();
}
function Cu() {
  return this.rgb().formatHex8();
}
function Mu() {
  return cl(this).formatHsl();
}
function ki() {
  return this.rgb().formatRgb();
}
function Dn(e) {
  var t, n;
  return e = (e + "").trim().toLowerCase(), (t = bu.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? Ti(t) : n === 3 ? new ye(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? _a(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? _a(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = _u.exec(e)) ? new ye(t[1], t[2], t[3], 1) : (t = Nu.exec(e)) ? new ye(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Du.exec(e)) ? _a(t[1], t[2], t[3], t[4]) : (t = Su.exec(e)) ? _a(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = Iu.exec(e)) ? Ai(t[1], t[2] / 100, t[3] / 100, 1) : (t = wu.exec(e)) ? Ai(t[1], t[2] / 100, t[3] / 100, t[4]) : Mi.hasOwnProperty(e) ? Ti(Mi[e]) : e === "transparent" ? new ye(NaN, NaN, NaN, 0) : null;
}
function Ti(e) {
  return new ye(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function _a(e, t, n, a) {
  return a <= 0 && (e = t = n = NaN), new ye(e, t, n, a);
}
function vu(e) {
  return e instanceof Cn || (e = Dn(e)), e ? (e = e.rgb(), new ye(e.r, e.g, e.b, e.opacity)) : new ye();
}
function Pa(e, t, n, a) {
  return arguments.length === 1 ? vu(e) : new ye(e, t, n, a ?? 1);
}
function ye(e, t, n, a) {
  this.r = +e, this.g = +t, this.b = +n, this.opacity = +a;
}
Er(ye, Pa, ul(Cn, {
  brighter(e) {
    return e = e == null ? Ua : Math.pow(Ua, e), new ye(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? _n : Math.pow(_n, e), new ye(this.r * e, this.g * e, this.b * e, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new ye(Ye(this.r), Ye(this.g), Ye(this.b), Ja(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ri,
  // Deprecated! Use color.formatHex.
  formatHex: Ri,
  formatHex8: ku,
  formatRgb: Li,
  toString: Li
}));
function Ri() {
  return `#${He(this.r)}${He(this.g)}${He(this.b)}`;
}
function ku() {
  return `#${He(this.r)}${He(this.g)}${He(this.b)}${He((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Li() {
  const e = Ja(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${Ye(this.r)}, ${Ye(this.g)}, ${Ye(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function Ja(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function Ye(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function He(e) {
  return e = Ye(e), (e < 16 ? "0" : "") + e.toString(16);
}
function Ai(e, t, n, a) {
  return a <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new Se(e, t, n, a);
}
function cl(e) {
  if (e instanceof Se)
    return new Se(e.h, e.s, e.l, e.opacity);
  if (e instanceof Cn || (e = Dn(e)), !e)
    return new Se();
  if (e instanceof Se)
    return e;
  e = e.rgb();
  var t = e.r / 255, n = e.g / 255, a = e.b / 255, r = Math.min(t, n, a), o = Math.max(t, n, a), i = NaN, l = o - r, s = (o + r) / 2;
  return l ? (t === o ? i = (n - a) / l + (n < a) * 6 : n === o ? i = (a - t) / l + 2 : i = (t - n) / l + 4, l /= s < 0.5 ? o + r : 2 - o - r, i *= 60) : l = s > 0 && s < 1 ? 0 : i, new Se(i, l, s, e.opacity);
}
function Tu(e, t, n, a) {
  return arguments.length === 1 ? cl(e) : new Se(e, t, n, a ?? 1);
}
function Se(e, t, n, a) {
  this.h = +e, this.s = +t, this.l = +n, this.opacity = +a;
}
Er(Se, Tu, ul(Cn, {
  brighter(e) {
    return e = e == null ? Ua : Math.pow(Ua, e), new Se(this.h, this.s, this.l * e, this.opacity);
  },
  darker(e) {
    return e = e == null ? _n : Math.pow(_n, e), new Se(this.h, this.s, this.l * e, this.opacity);
  },
  rgb() {
    var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, a = n + (n < 0.5 ? n : 1 - n) * t, r = 2 * n - a;
    return new ye(
      br(e >= 240 ? e - 240 : e + 120, r, a),
      br(e, r, a),
      br(e < 120 ? e + 240 : e - 120, r, a),
      this.opacity
    );
  },
  clamp() {
    return new Se(Ei(this.h), Na(this.s), Na(this.l), Ja(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const e = Ja(this.opacity);
    return `${e === 1 ? "hsl(" : "hsla("}${Ei(this.h)}, ${Na(this.s) * 100}%, ${Na(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
  }
}));
function Ei(e) {
  return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function Na(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function br(e, t, n) {
  return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
const Br = (e) => () => e;
function Ru(e, t) {
  return function(n) {
    return e + n * t;
  };
}
function Lu(e, t, n) {
  return e = Math.pow(e, n), t = Math.pow(t, n) - e, n = 1 / n, function(a) {
    return Math.pow(e + a * t, n);
  };
}
function Au(e) {
  return (e = +e) == 1 ? fl : function(t, n) {
    return n - t ? Lu(t, n, e) : Br(isNaN(t) ? n : t);
  };
}
function fl(e, t) {
  var n = t - e;
  return n ? Ru(e, n) : Br(isNaN(e) ? t : e);
}
const Bi = function e(t) {
  var n = Au(t);
  function a(r, o) {
    var i = n((r = Pa(r)).r, (o = Pa(o)).r), l = n(r.g, o.g), s = n(r.b, o.b), u = fl(r.opacity, o.opacity);
    return function(c) {
      return r.r = i(c), r.g = l(c), r.b = s(c), r.opacity = u(c), r + "";
    };
  }
  return a.gamma = e, a;
}(1);
function Eu(e, t) {
  t || (t = []);
  var n = e ? Math.min(t.length, e.length) : 0, a = t.slice(), r;
  return function(o) {
    for (r = 0; r < n; ++r)
      a[r] = e[r] * (1 - o) + t[r] * o;
    return a;
  };
}
function Bu(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function Uu(e, t) {
  var n = t ? t.length : 0, a = e ? Math.min(n, e.length) : 0, r = new Array(a), o = new Array(n), i;
  for (i = 0; i < a; ++i)
    r[i] = Ur(e[i], t[i]);
  for (; i < n; ++i)
    o[i] = t[i];
  return function(l) {
    for (i = 0; i < a; ++i)
      o[i] = r[i](l);
    return o;
  };
}
function Pu(e, t) {
  var n = /* @__PURE__ */ new Date();
  return e = +e, t = +t, function(a) {
    return n.setTime(e * (1 - a) + t * a), n;
  };
}
function ja(e, t) {
  return e = +e, t = +t, function(n) {
    return e * (1 - n) + t * n;
  };
}
function Ju(e, t) {
  var n = {}, a = {}, r;
  (e === null || typeof e != "object") && (e = {}), (t === null || typeof t != "object") && (t = {});
  for (r in t)
    r in e ? n[r] = Ur(e[r], t[r]) : a[r] = t[r];
  return function(o) {
    for (r in n)
      a[r] = n[r](o);
    return a;
  };
}
var kr = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, _r = new RegExp(kr.source, "g");
function ju(e) {
  return function() {
    return e;
  };
}
function Gu(e) {
  return function(t) {
    return e(t) + "";
  };
}
function Fu(e, t) {
  var n = kr.lastIndex = _r.lastIndex = 0, a, r, o, i = -1, l = [], s = [];
  for (e = e + "", t = t + ""; (a = kr.exec(e)) && (r = _r.exec(t)); )
    (o = r.index) > n && (o = t.slice(n, o), l[i] ? l[i] += o : l[++i] = o), (a = a[0]) === (r = r[0]) ? l[i] ? l[i] += r : l[++i] = r : (l[++i] = null, s.push({ i, x: ja(a, r) })), n = _r.lastIndex;
  return n < t.length && (o = t.slice(n), l[i] ? l[i] += o : l[++i] = o), l.length < 2 ? s[0] ? Gu(s[0].x) : ju(t) : (t = s.length, function(u) {
    for (var c = 0, f; c < t; ++c)
      l[(f = s[c]).i] = f.x(u);
    return l.join("");
  });
}
function Ur(e, t) {
  var n = typeof t, a;
  return t == null || n === "boolean" ? Br(t) : (n === "number" ? ja : n === "string" ? (a = Dn(t)) ? (t = a, Bi) : Fu : t instanceof Dn ? Bi : t instanceof Date ? Pu : Bu(t) ? Eu : Array.isArray(t) ? Uu : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? Ju : ja)(e, t);
}
function xu(e, t) {
  return e = +e, t = +t, function(n) {
    return Math.round(e * (1 - n) + t * n);
  };
}
function Vu(e) {
  return function() {
    return e;
  };
}
function zu(e) {
  return +e;
}
var Ui = [0, 1];
function Ce(e) {
  return e;
}
function Tr(e, t) {
  return (t -= e = +e) ? function(n) {
    return (n - e) / t;
  } : Vu(isNaN(t) ? NaN : 0.5);
}
function Ou(e, t) {
  var n;
  return e > t && (n = e, e = t, t = n), function(a) {
    return Math.max(e, Math.min(t, a));
  };
}
function Wu(e, t, n) {
  var a = e[0], r = e[1], o = t[0], i = t[1];
  return r < a ? (a = Tr(r, a), o = n(i, o)) : (a = Tr(a, r), o = n(o, i)), function(l) {
    return o(a(l));
  };
}
function Hu(e, t, n) {
  var a = Math.min(e.length, t.length) - 1, r = new Array(a), o = new Array(a), i = -1;
  for (e[a] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++i < a; )
    r[i] = Tr(e[i], e[i + 1]), o[i] = n(t[i], t[i + 1]);
  return function(l) {
    var s = Zs(e, l, 1, a) - 1;
    return o[s](r[s](l));
  };
}
function dl(e, t) {
  return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function ml() {
  var e = Ui, t = Ui, n = Ur, a, r, o, i = Ce, l, s, u;
  function c() {
    var d = Math.min(e.length, t.length);
    return i !== Ce && (i = Ou(e[0], e[d - 1])), l = d > 2 ? Hu : Wu, s = u = null, f;
  }
  function f(d) {
    return d == null || isNaN(d = +d) ? o : (s || (s = l(e.map(a), t, n)))(a(i(d)));
  }
  return f.invert = function(d) {
    return i(r((u || (u = l(t, e.map(a), ja)))(d)));
  }, f.domain = function(d) {
    return arguments.length ? (e = Array.from(d, zu), c()) : e.slice();
  }, f.range = function(d) {
    return arguments.length ? (t = Array.from(d), c()) : t.slice();
  }, f.rangeRound = function(d) {
    return t = Array.from(d), n = xu, c();
  }, f.clamp = function(d) {
    return arguments.length ? (i = d ? !0 : Ce, c()) : i !== Ce;
  }, f.interpolate = function(d) {
    return arguments.length ? (n = d, c()) : n;
  }, f.unknown = function(d) {
    return arguments.length ? (o = d, f) : o;
  }, function(d, g) {
    return a = d, r = g, c();
  };
}
function Yu() {
  return ml()(Ce, Ce);
}
function qu(e) {
  return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function Ga(e, t) {
  if ((n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e")) < 0)
    return null;
  var n, a = e.slice(0, n);
  return [
    a.length > 1 ? a[0] + a.slice(2) : a,
    +e.slice(n + 1)
  ];
}
function Lt(e) {
  return e = Ga(Math.abs(e)), e ? e[1] : NaN;
}
function Zu(e, t) {
  return function(n, a) {
    for (var r = n.length, o = [], i = 0, l = e[0], s = 0; r > 0 && l > 0 && (s + l + 1 > a && (l = Math.max(1, a - s)), o.push(n.substring(r -= l, r + l)), !((s += l + 1) > a)); )
      l = e[i = (i + 1) % e.length];
    return o.reverse().join(t);
  };
}
function Ku(e) {
  return function(t) {
    return t.replace(/[0-9]/g, function(n) {
      return e[+n];
    });
  };
}
var Qu = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Fa(e) {
  if (!(t = Qu.exec(e)))
    throw new Error("invalid format: " + e);
  var t;
  return new Pr({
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
Fa.prototype = Pr.prototype;
function Pr(e) {
  this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
Pr.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Xu(e) {
  e:
    for (var t = e.length, n = 1, a = -1, r; n < t; ++n)
      switch (e[n]) {
        case ".":
          a = r = n;
          break;
        case "0":
          a === 0 && (a = n), r = n;
          break;
        default:
          if (!+e[n])
            break e;
          a > 0 && (a = 0);
          break;
      }
  return a > 0 ? e.slice(0, a) + e.slice(r + 1) : e;
}
var gl;
function $u(e, t) {
  var n = Ga(e, t);
  if (!n)
    return e + "";
  var a = n[0], r = n[1], o = r - (gl = Math.max(-8, Math.min(8, Math.floor(r / 3))) * 3) + 1, i = a.length;
  return o === i ? a : o > i ? a + new Array(o - i + 1).join("0") : o > 0 ? a.slice(0, o) + "." + a.slice(o) : "0." + new Array(1 - o).join("0") + Ga(e, Math.max(0, t + o - 1))[0];
}
function Pi(e, t) {
  var n = Ga(e, t);
  if (!n)
    return e + "";
  var a = n[0], r = n[1];
  return r < 0 ? "0." + new Array(-r).join("0") + a : a.length > r + 1 ? a.slice(0, r + 1) + "." + a.slice(r + 1) : a + new Array(r - a.length + 2).join("0");
}
const Ji = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: qu,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => Pi(e * 100, t),
  r: Pi,
  s: $u,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16)
};
function ji(e) {
  return e;
}
var Gi = Array.prototype.map, Fi = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function ec(e) {
  var t = e.grouping === void 0 || e.thousands === void 0 ? ji : Zu(Gi.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", a = e.currency === void 0 ? "" : e.currency[1] + "", r = e.decimal === void 0 ? "." : e.decimal + "", o = e.numerals === void 0 ? ji : Ku(Gi.call(e.numerals, String)), i = e.percent === void 0 ? "%" : e.percent + "", l = e.minus === void 0 ? "−" : e.minus + "", s = e.nan === void 0 ? "NaN" : e.nan + "";
  function u(f) {
    f = Fa(f);
    var d = f.fill, g = f.align, y = f.sign, N = f.symbol, p = f.zero, D = f.width, w = f.comma, M = f.precision, k = f.trim, P = f.type;
    P === "n" ? (w = !0, P = "g") : Ji[P] || (M === void 0 && (M = 12), k = !0, P = "g"), (p || d === "0" && g === "=") && (p = !0, d = "0", g = "=");
    var b = N === "$" ? n : N === "#" && /[boxX]/.test(P) ? "0" + P.toLowerCase() : "", _ = N === "$" ? a : /[%p]/.test(P) ? i : "", U = Ji[P], W = /[defgprs%]/.test(P);
    M = M === void 0 ? 6 : /[gprs]/.test(P) ? Math.max(1, Math.min(21, M)) : Math.max(0, Math.min(20, M));
    function L(J) {
      var se = b, v = _, B, Z, ue;
      if (P === "c")
        v = U(J) + v, J = "";
      else {
        J = +J;
        var _e = J < 0 || 1 / J < 0;
        if (J = isNaN(J) ? s : U(Math.abs(J), M), k && (J = Xu(J)), _e && +J == 0 && y !== "+" && (_e = !1), se = (_e ? y === "(" ? y : l : y === "-" || y === "(" ? "" : y) + se, v = (P === "s" ? Fi[8 + gl / 3] : "") + v + (_e && y === "(" ? ")" : ""), W) {
          for (B = -1, Z = J.length; ++B < Z; )
            if (ue = J.charCodeAt(B), 48 > ue || ue > 57) {
              v = (ue === 46 ? r + J.slice(B + 1) : J.slice(B)) + v, J = J.slice(0, B);
              break;
            }
        }
      }
      w && !p && (J = t(J, 1 / 0));
      var Ne = se.length + J.length + v.length, me = Ne < D ? new Array(D - Ne + 1).join(d) : "";
      switch (w && p && (J = t(me + J, me.length ? D - v.length : 1 / 0), me = ""), g) {
        case "<":
          J = se + J + v + me;
          break;
        case "=":
          J = se + me + J + v;
          break;
        case "^":
          J = me.slice(0, Ne = me.length >> 1) + se + J + v + me.slice(Ne);
          break;
        default:
          J = me + se + J + v;
          break;
      }
      return o(J);
    }
    return L.toString = function() {
      return f + "";
    }, L;
  }
  function c(f, d) {
    var g = u((f = Fa(f), f.type = "f", f)), y = Math.max(-8, Math.min(8, Math.floor(Lt(d) / 3))) * 3, N = Math.pow(10, -y), p = Fi[8 + y / 3];
    return function(D) {
      return g(N * D) + p;
    };
  }
  return {
    format: u,
    formatPrefix: c
  };
}
var Da, Jr, hl;
tc({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function tc(e) {
  return Da = ec(e), Jr = Da.format, hl = Da.formatPrefix, Da;
}
function nc(e) {
  return Math.max(0, -Lt(Math.abs(e)));
}
function ac(e, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Lt(t) / 3))) * 3 - Lt(Math.abs(e)));
}
function rc(e, t) {
  return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, Lt(t) - Lt(e)) + 1;
}
function ic(e, t, n, a) {
  var r = tu(e, t, n), o;
  switch (a = Fa(a ?? ",f"), a.type) {
    case "s": {
      var i = Math.max(Math.abs(e), Math.abs(t));
      return a.precision == null && !isNaN(o = ac(r, i)) && (a.precision = o), hl(a, i);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      a.precision == null && !isNaN(o = rc(r, Math.max(Math.abs(e), Math.abs(t)))) && (a.precision = o - (a.type === "e"));
      break;
    }
    case "f":
    case "%": {
      a.precision == null && !isNaN(o = nc(r)) && (a.precision = o - (a.type === "%") * 2);
      break;
    }
  }
  return Jr(a);
}
function yl(e) {
  var t = e.domain;
  return e.ticks = function(n) {
    var a = t();
    return eu(a[0], a[a.length - 1], n ?? 10);
  }, e.tickFormat = function(n, a) {
    var r = t();
    return ic(r[0], r[r.length - 1], n ?? 10, a);
  }, e.nice = function(n) {
    n == null && (n = 10);
    var a = t(), r = 0, o = a.length - 1, i = a[r], l = a[o], s, u, c = 10;
    for (l < i && (u = i, i = l, l = u, u = r, r = o, o = u); c-- > 0; ) {
      if (u = vr(i, l, n), u === s)
        return a[r] = i, a[o] = l, t(a);
      if (u > 0)
        i = Math.floor(i / u) * u, l = Math.ceil(l / u) * u;
      else if (u < 0)
        i = Math.ceil(i * u) / u, l = Math.floor(l * u) / u;
      else
        break;
      s = u;
    }
    return e;
  }, e;
}
function ka() {
  var e = Yu();
  return e.copy = function() {
    return dl(e, ka());
  }, Ya.apply(e, arguments), yl(e);
}
function xi(e) {
  return function(t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function oc(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function lc(e) {
  return e < 0 ? -e * e : e * e;
}
function sc(e) {
  var t = e(Ce, Ce), n = 1;
  function a() {
    return n === 1 ? e(Ce, Ce) : n === 0.5 ? e(oc, lc) : e(xi(n), xi(1 / n));
  }
  return t.exponent = function(r) {
    return arguments.length ? (n = +r, a()) : n;
  }, yl(t);
}
function pl() {
  var e = sc(ml());
  return e.copy = function() {
    return dl(e, pl()).exponent(e.exponent());
  }, Ya.apply(e, arguments), e;
}
function uc() {
  return pl.apply(null, arguments).exponent(0.5);
}
const Nr = /* @__PURE__ */ new Date(), Dr = /* @__PURE__ */ new Date();
function Le(e, t, n, a) {
  function r(o) {
    return e(o = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+o)), o;
  }
  return r.floor = (o) => (e(o = /* @__PURE__ */ new Date(+o)), o), r.ceil = (o) => (e(o = new Date(o - 1)), t(o, 1), e(o), o), r.round = (o) => {
    const i = r(o), l = r.ceil(o);
    return o - i < l - o ? i : l;
  }, r.offset = (o, i) => (t(o = /* @__PURE__ */ new Date(+o), i == null ? 1 : Math.floor(i)), o), r.range = (o, i, l) => {
    const s = [];
    if (o = r.ceil(o), l = l == null ? 1 : Math.floor(l), !(o < i) || !(l > 0))
      return s;
    let u;
    do
      s.push(u = /* @__PURE__ */ new Date(+o)), t(o, l), e(o);
    while (u < o && o < i);
    return s;
  }, r.filter = (o) => Le((i) => {
    if (i >= i)
      for (; e(i), !o(i); )
        i.setTime(i - 1);
  }, (i, l) => {
    if (i >= i)
      if (l < 0)
        for (; ++l <= 0; )
          for (; t(i, -1), !o(i); )
            ;
      else
        for (; --l >= 0; )
          for (; t(i, 1), !o(i); )
            ;
  }), n && (r.count = (o, i) => (Nr.setTime(+o), Dr.setTime(+i), e(Nr), e(Dr), Math.floor(n(Nr, Dr))), r.every = (o) => (o = Math.floor(o), !isFinite(o) || !(o > 0) ? null : o > 1 ? r.filter(a ? (i) => a(i) % o === 0 : (i) => r.count(0, i) % o === 0) : r)), r;
}
const cc = 1e3, jr = cc * 60, fc = jr * 60, Sn = fc * 24, bl = Sn * 7, Gr = Le(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * jr) / Sn,
  (e) => e.getDate() - 1
);
Gr.range;
const Fr = Le((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Sn, (e) => e.getUTCDate() - 1);
Fr.range;
const dc = Le((e) => {
  e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
  e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / Sn, (e) => Math.floor(e / Sn));
dc.range;
function Qe(e) {
  return Le((t) => {
    t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setDate(t.getDate() + n * 7);
  }, (t, n) => (n - t - (n.getTimezoneOffset() - t.getTimezoneOffset()) * jr) / bl);
}
const _l = Qe(0), xa = Qe(1), mc = Qe(2), gc = Qe(3), At = Qe(4), hc = Qe(5), yc = Qe(6);
_l.range;
xa.range;
mc.range;
gc.range;
At.range;
hc.range;
yc.range;
function Xe(e) {
  return Le((t) => {
    t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
  }, (t, n) => {
    t.setUTCDate(t.getUTCDate() + n * 7);
  }, (t, n) => (n - t) / bl);
}
const Nl = Xe(0), Va = Xe(1), pc = Xe(2), bc = Xe(3), Et = Xe(4), _c = Xe(5), Nc = Xe(6);
Nl.range;
Va.range;
pc.range;
bc.range;
Et.range;
_c.range;
Nc.range;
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
function Sr(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return t.setFullYear(e.y), t;
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function Ir(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return t.setUTCFullYear(e.y), t;
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function fn(e, t, n) {
  return { y: e, m: t, d: n, H: 0, M: 0, S: 0, L: 0 };
}
function Dc(e) {
  var t = e.dateTime, n = e.date, a = e.time, r = e.periods, o = e.days, i = e.shortDays, l = e.months, s = e.shortMonths, u = dn(r), c = mn(r), f = dn(o), d = mn(o), g = dn(i), y = mn(i), N = dn(l), p = mn(l), D = dn(s), w = mn(s), M = {
    a: _e,
    A: Ne,
    b: me,
    B: Bt,
    c: null,
    d: Yi,
    e: Yi,
    f: Oc,
    g: ef,
    G: nf,
    H: xc,
    I: Vc,
    j: zc,
    L: Dl,
    m: Wc,
    M: Hc,
    p: Ut,
    q: Pt,
    Q: Ki,
    s: Qi,
    S: Yc,
    u: qc,
    U: Zc,
    V: Kc,
    w: Qc,
    W: Xc,
    x: null,
    X: null,
    y: $c,
    Y: tf,
    Z: af,
    "%": Zi
  }, k = {
    a: $e,
    A: et,
    b: tt,
    B: nt,
    c: null,
    d: qi,
    e: qi,
    f: sf,
    g: bf,
    G: Nf,
    H: rf,
    I: of,
    j: lf,
    L: Il,
    m: uf,
    M: cf,
    p: Jt,
    q: jt,
    Q: Ki,
    s: Qi,
    S: ff,
    u: df,
    U: mf,
    V: gf,
    w: hf,
    W: yf,
    x: null,
    X: null,
    y: pf,
    Y: _f,
    Z: Df,
    "%": Zi
  }, P = {
    a: L,
    A: J,
    b: se,
    B: v,
    c: B,
    d: Wi,
    e: Wi,
    f: Jc,
    g: Oi,
    G: zi,
    H: Hi,
    I: Hi,
    j: Ec,
    L: Pc,
    m: Ac,
    M: Bc,
    p: W,
    q: Lc,
    Q: Gc,
    s: Fc,
    S: Uc,
    u: Mc,
    U: vc,
    V: kc,
    w: Cc,
    W: Tc,
    x: Z,
    X: ue,
    y: Oi,
    Y: zi,
    Z: Rc,
    "%": jc
  };
  M.x = b(n, M), M.X = b(a, M), M.c = b(t, M), k.x = b(n, k), k.X = b(a, k), k.c = b(t, k);
  function b(T, x) {
    return function(z) {
      var I = [], ce = -1, K = 0, fe = T.length, de, Ie, Gt;
      for (z instanceof Date || (z = /* @__PURE__ */ new Date(+z)); ++ce < fe; )
        T.charCodeAt(ce) === 37 && (I.push(T.slice(K, ce)), (Ie = Vi[de = T.charAt(++ce)]) != null ? de = T.charAt(++ce) : Ie = de === "e" ? " " : "0", (Gt = x[de]) && (de = Gt(z, Ie)), I.push(de), K = ce + 1);
      return I.push(T.slice(K, ce)), I.join("");
    };
  }
  function _(T, x) {
    return function(z) {
      var I = fn(1900, void 0, 1), ce = U(I, T, z += "", 0), K, fe;
      if (ce != z.length)
        return null;
      if ("Q" in I)
        return new Date(I.Q);
      if ("s" in I)
        return new Date(I.s * 1e3 + ("L" in I ? I.L : 0));
      if (x && !("Z" in I) && (I.Z = 0), "p" in I && (I.H = I.H % 12 + I.p * 12), I.m === void 0 && (I.m = "q" in I ? I.q : 0), "V" in I) {
        if (I.V < 1 || I.V > 53)
          return null;
        "w" in I || (I.w = 1), "Z" in I ? (K = Ir(fn(I.y, 0, 1)), fe = K.getUTCDay(), K = fe > 4 || fe === 0 ? Va.ceil(K) : Va(K), K = Fr.offset(K, (I.V - 1) * 7), I.y = K.getUTCFullYear(), I.m = K.getUTCMonth(), I.d = K.getUTCDate() + (I.w + 6) % 7) : (K = Sr(fn(I.y, 0, 1)), fe = K.getDay(), K = fe > 4 || fe === 0 ? xa.ceil(K) : xa(K), K = Gr.offset(K, (I.V - 1) * 7), I.y = K.getFullYear(), I.m = K.getMonth(), I.d = K.getDate() + (I.w + 6) % 7);
      } else
        ("W" in I || "U" in I) && ("w" in I || (I.w = "u" in I ? I.u % 7 : "W" in I ? 1 : 0), fe = "Z" in I ? Ir(fn(I.y, 0, 1)).getUTCDay() : Sr(fn(I.y, 0, 1)).getDay(), I.m = 0, I.d = "W" in I ? (I.w + 6) % 7 + I.W * 7 - (fe + 5) % 7 : I.w + I.U * 7 - (fe + 6) % 7);
      return "Z" in I ? (I.H += I.Z / 100 | 0, I.M += I.Z % 100, Ir(I)) : Sr(I);
    };
  }
  function U(T, x, z, I) {
    for (var ce = 0, K = x.length, fe = z.length, de, Ie; ce < K; ) {
      if (I >= fe)
        return -1;
      if (de = x.charCodeAt(ce++), de === 37) {
        if (de = x.charAt(ce++), Ie = P[de in Vi ? x.charAt(ce++) : de], !Ie || (I = Ie(T, z, I)) < 0)
          return -1;
      } else if (de != z.charCodeAt(I++))
        return -1;
    }
    return I;
  }
  function W(T, x, z) {
    var I = u.exec(x.slice(z));
    return I ? (T.p = c.get(I[0].toLowerCase()), z + I[0].length) : -1;
  }
  function L(T, x, z) {
    var I = g.exec(x.slice(z));
    return I ? (T.w = y.get(I[0].toLowerCase()), z + I[0].length) : -1;
  }
  function J(T, x, z) {
    var I = f.exec(x.slice(z));
    return I ? (T.w = d.get(I[0].toLowerCase()), z + I[0].length) : -1;
  }
  function se(T, x, z) {
    var I = D.exec(x.slice(z));
    return I ? (T.m = w.get(I[0].toLowerCase()), z + I[0].length) : -1;
  }
  function v(T, x, z) {
    var I = N.exec(x.slice(z));
    return I ? (T.m = p.get(I[0].toLowerCase()), z + I[0].length) : -1;
  }
  function B(T, x, z) {
    return U(T, t, x, z);
  }
  function Z(T, x, z) {
    return U(T, n, x, z);
  }
  function ue(T, x, z) {
    return U(T, a, x, z);
  }
  function _e(T) {
    return i[T.getDay()];
  }
  function Ne(T) {
    return o[T.getDay()];
  }
  function me(T) {
    return s[T.getMonth()];
  }
  function Bt(T) {
    return l[T.getMonth()];
  }
  function Ut(T) {
    return r[+(T.getHours() >= 12)];
  }
  function Pt(T) {
    return 1 + ~~(T.getMonth() / 3);
  }
  function $e(T) {
    return i[T.getUTCDay()];
  }
  function et(T) {
    return o[T.getUTCDay()];
  }
  function tt(T) {
    return s[T.getUTCMonth()];
  }
  function nt(T) {
    return l[T.getUTCMonth()];
  }
  function Jt(T) {
    return r[+(T.getUTCHours() >= 12)];
  }
  function jt(T) {
    return 1 + ~~(T.getUTCMonth() / 3);
  }
  return {
    format: function(T) {
      var x = b(T += "", M);
      return x.toString = function() {
        return T;
      }, x;
    },
    parse: function(T) {
      var x = _(T += "", !1);
      return x.toString = function() {
        return T;
      }, x;
    },
    utcFormat: function(T) {
      var x = b(T += "", k);
      return x.toString = function() {
        return T;
      }, x;
    },
    utcParse: function(T) {
      var x = _(T += "", !0);
      return x.toString = function() {
        return T;
      }, x;
    }
  };
}
var Vi = { "-": "", _: " ", 0: "0" }, le = /^\s*\d+/, Sc = /^%/, Ic = /[\\^$*+?|[\]().{}]/g;
function H(e, t, n) {
  var a = e < 0 ? "-" : "", r = (a ? -e : e) + "", o = r.length;
  return a + (o < n ? new Array(n - o + 1).join(t) + r : r);
}
function wc(e) {
  return e.replace(Ic, "\\$&");
}
function dn(e) {
  return new RegExp("^(?:" + e.map(wc).join("|") + ")", "i");
}
function mn(e) {
  return new Map(e.map((t, n) => [t.toLowerCase(), n]));
}
function Cc(e, t, n) {
  var a = le.exec(t.slice(n, n + 1));
  return a ? (e.w = +a[0], n + a[0].length) : -1;
}
function Mc(e, t, n) {
  var a = le.exec(t.slice(n, n + 1));
  return a ? (e.u = +a[0], n + a[0].length) : -1;
}
function vc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.U = +a[0], n + a[0].length) : -1;
}
function kc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.V = +a[0], n + a[0].length) : -1;
}
function Tc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.W = +a[0], n + a[0].length) : -1;
}
function zi(e, t, n) {
  var a = le.exec(t.slice(n, n + 4));
  return a ? (e.y = +a[0], n + a[0].length) : -1;
}
function Oi(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.y = +a[0] + (+a[0] > 68 ? 1900 : 2e3), n + a[0].length) : -1;
}
function Rc(e, t, n) {
  var a = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
  return a ? (e.Z = a[1] ? 0 : -(a[2] + (a[3] || "00")), n + a[0].length) : -1;
}
function Lc(e, t, n) {
  var a = le.exec(t.slice(n, n + 1));
  return a ? (e.q = a[0] * 3 - 3, n + a[0].length) : -1;
}
function Ac(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.m = a[0] - 1, n + a[0].length) : -1;
}
function Wi(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.d = +a[0], n + a[0].length) : -1;
}
function Ec(e, t, n) {
  var a = le.exec(t.slice(n, n + 3));
  return a ? (e.m = 0, e.d = +a[0], n + a[0].length) : -1;
}
function Hi(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.H = +a[0], n + a[0].length) : -1;
}
function Bc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.M = +a[0], n + a[0].length) : -1;
}
function Uc(e, t, n) {
  var a = le.exec(t.slice(n, n + 2));
  return a ? (e.S = +a[0], n + a[0].length) : -1;
}
function Pc(e, t, n) {
  var a = le.exec(t.slice(n, n + 3));
  return a ? (e.L = +a[0], n + a[0].length) : -1;
}
function Jc(e, t, n) {
  var a = le.exec(t.slice(n, n + 6));
  return a ? (e.L = Math.floor(a[0] / 1e3), n + a[0].length) : -1;
}
function jc(e, t, n) {
  var a = Sc.exec(t.slice(n, n + 1));
  return a ? n + a[0].length : -1;
}
function Gc(e, t, n) {
  var a = le.exec(t.slice(n));
  return a ? (e.Q = +a[0], n + a[0].length) : -1;
}
function Fc(e, t, n) {
  var a = le.exec(t.slice(n));
  return a ? (e.s = +a[0], n + a[0].length) : -1;
}
function Yi(e, t) {
  return H(e.getDate(), t, 2);
}
function xc(e, t) {
  return H(e.getHours(), t, 2);
}
function Vc(e, t) {
  return H(e.getHours() % 12 || 12, t, 2);
}
function zc(e, t) {
  return H(1 + Gr.count(qe(e), e), t, 3);
}
function Dl(e, t) {
  return H(e.getMilliseconds(), t, 3);
}
function Oc(e, t) {
  return Dl(e, t) + "000";
}
function Wc(e, t) {
  return H(e.getMonth() + 1, t, 2);
}
function Hc(e, t) {
  return H(e.getMinutes(), t, 2);
}
function Yc(e, t) {
  return H(e.getSeconds(), t, 2);
}
function qc(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function Zc(e, t) {
  return H(_l.count(qe(e) - 1, e), t, 2);
}
function Sl(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? At(e) : At.ceil(e);
}
function Kc(e, t) {
  return e = Sl(e), H(At.count(qe(e), e) + (qe(e).getDay() === 4), t, 2);
}
function Qc(e) {
  return e.getDay();
}
function Xc(e, t) {
  return H(xa.count(qe(e) - 1, e), t, 2);
}
function $c(e, t) {
  return H(e.getFullYear() % 100, t, 2);
}
function ef(e, t) {
  return e = Sl(e), H(e.getFullYear() % 100, t, 2);
}
function tf(e, t) {
  return H(e.getFullYear() % 1e4, t, 4);
}
function nf(e, t) {
  var n = e.getDay();
  return e = n >= 4 || n === 0 ? At(e) : At.ceil(e), H(e.getFullYear() % 1e4, t, 4);
}
function af(e) {
  var t = e.getTimezoneOffset();
  return (t > 0 ? "-" : (t *= -1, "+")) + H(t / 60 | 0, "0", 2) + H(t % 60, "0", 2);
}
function qi(e, t) {
  return H(e.getUTCDate(), t, 2);
}
function rf(e, t) {
  return H(e.getUTCHours(), t, 2);
}
function of(e, t) {
  return H(e.getUTCHours() % 12 || 12, t, 2);
}
function lf(e, t) {
  return H(1 + Fr.count(Ze(e), e), t, 3);
}
function Il(e, t) {
  return H(e.getUTCMilliseconds(), t, 3);
}
function sf(e, t) {
  return Il(e, t) + "000";
}
function uf(e, t) {
  return H(e.getUTCMonth() + 1, t, 2);
}
function cf(e, t) {
  return H(e.getUTCMinutes(), t, 2);
}
function ff(e, t) {
  return H(e.getUTCSeconds(), t, 2);
}
function df(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function mf(e, t) {
  return H(Nl.count(Ze(e) - 1, e), t, 2);
}
function wl(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? Et(e) : Et.ceil(e);
}
function gf(e, t) {
  return e = wl(e), H(Et.count(Ze(e), e) + (Ze(e).getUTCDay() === 4), t, 2);
}
function hf(e) {
  return e.getUTCDay();
}
function yf(e, t) {
  return H(Va.count(Ze(e) - 1, e), t, 2);
}
function pf(e, t) {
  return H(e.getUTCFullYear() % 100, t, 2);
}
function bf(e, t) {
  return e = wl(e), H(e.getUTCFullYear() % 100, t, 2);
}
function _f(e, t) {
  return H(e.getUTCFullYear() % 1e4, t, 4);
}
function Nf(e, t) {
  var n = e.getUTCDay();
  return e = n >= 4 || n === 0 ? Et(e) : Et.ceil(e), H(e.getUTCFullYear() % 1e4, t, 4);
}
function Df() {
  return "+0000";
}
function Zi() {
  return "%";
}
function Ki(e) {
  return +e;
}
function Qi(e) {
  return Math.floor(+e / 1e3);
}
var Mt, Cl;
Sf({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
function Sf(e) {
  return Mt = Dc(e), Mt.format, Mt.parse, Cl = Mt.utcFormat, Mt.utcParse, Mt;
}
const hn = {
  x: ka,
  y: ka,
  z: ka,
  r: uc
};
function If(e) {
  return e.constant ? "symlog" : e.base ? "log" : e.exponent ? e.exponent() === 0.5 ? "sqrt" : "pow" : "other";
}
function Xi(e) {
  return e;
}
function wf(e) {
  return (t) => Math.log(e * t);
}
function Cf(e) {
  return (t) => e * Math.exp(t);
}
function Mf(e) {
  return (t) => Math.sign(t) * Math.log1p(Math.abs(t / e));
}
function vf(e) {
  return (t) => Math.sign(t) * Math.expm1(Math.abs(t)) * e;
}
function Sa(e) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, e) : Math.pow(n, e);
  };
}
function kf(e) {
  const t = If(e);
  if (t === "log") {
    const n = Math.sign(e.domain()[0]);
    return { lift: wf(n), ground: Cf(n), scaleType: t };
  }
  return t === "pow" ? { lift: Sa(1), ground: Sa(1 / 1), scaleType: t } : t === "sqrt" ? { lift: Sa(0.5), ground: Sa(1 / 0.5), scaleType: t } : t === "symlog" ? { lift: Mf(1), ground: vf(1), scaleType: t } : { lift: Xi, ground: Xi, scaleType: t };
}
function za(e) {
  return e.replace(/^\w/, (t) => t.toUpperCase());
}
function ge(e, t = "") {
  return `scale${za(t)}${za(e)}`;
}
function Ml(e) {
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
const Tf = ["scaleThreshold", "scaleQuantile", "scaleQuantize", "scaleSequentialQuantile"];
function Rf(e, t) {
  if (typeof e.range != "function")
    throw console.log(e), new Error("Scale method `range` must be a function");
  if (typeof e.domain != "function")
    throw new Error("Scale method `domain` must be a function");
  if (!Array.isArray(t) || Tf.includes(Ml(e)) || ll(e) === !0)
    return e.domain();
  const { lift: n, ground: a } = kf(e), r = e.domain()[0], o = Object.prototype.toString.call(r) === "[object Date]", [i, l] = e.domain().map((g) => n(o ? g.getTime() : g)), [s, u] = e.range(), c = t[0] || 0, f = t[1] || 0, d = (l - i) / (Math.abs(u - s) - c - f);
  return [i - c * d, f * d + l].map((g) => a(o ? new Date(g) : g));
}
function Lf(e, t, n, a, r) {
  let o, i;
  return r === !0 ? (o = 0, i = 100) : (o = e === "r" ? 1 : 0, i = e === "y" ? n : e === "r" ? 25 : t), a === !0 ? [i, o] : [o, i];
}
function Af(e, t, n, a, r, o) {
  return r ? typeof r == "function" ? r({ width: t, height: n }) : r : Lf(e, t, n, a, o);
}
function Ia(e) {
  return function([n, a, r, o, i, l, s, u, c, f]) {
    if (a === null)
      return null;
    const d = Af(e, s, u, l, c, f), g = n === hn[e] ? n() : n.copy();
    return g.domain(r), (!g.interpolator || typeof g.interpolator == "function" && g.interpolator().name.startsWith("identity")) && g.range(d), o && g.domain(Rf(g, o)), (i === !0 || typeof i == "number") && (typeof g.nice == "function" ? g.nice(typeof i == "number" ? i : void 0) : console.error(`[Layer Cake] You set \`${e}Nice: true\` but the ${e}Scale does not have a \`.nice\` method. Ignoring...`)), g;
  };
}
function wa([e, t]) {
  return (n) => {
    const a = e(n);
    return Array.isArray(a) ? a.map((r) => t(r)) : t(a);
  };
}
function Ca([e]) {
  if (typeof e == "function") {
    if (typeof e.range == "function")
      return e.range();
    console.error("[LayerCake] Your scale doesn't have a `.range` method?");
  }
  return null;
}
const pe = "    ";
function Ef(e) {
  const { r: t, g: n, b: a, opacity: r } = Pa(e);
  return [t, n, a].every((o) => o >= 0 && o <= 255) ? { r: t, g: n, b: a, o: r } : !1;
}
function Bf({ r: e, g: t, b: n }) {
  return (0.2126 * e + 0.7152 * t + 0.0722 * n) / 255 > 0.6 ? "black" : "white";
}
function Uf(e) {
  console.log("/********* LayerCake Debug ************/"), console.log("Bounding box:"), Pf(e.boundingBox), console.log("Data:"), console.log(pe, e.data), e.flatData && (console.log("flatData:"), console.log(pe, e.flatData)), console.log("Scales:"), Object.keys(e.activeGetters).forEach((t) => {
    Jf(t, e[`${t}Scale`], e[t]);
  }), console.log(`/************ End LayerCake Debug ***************/
`);
}
function Pf(e) {
  Object.entries(e).forEach(([t, n]) => {
    console.log(`${pe}${t}:`, n);
  });
}
function Jf(e, t, n) {
  const a = Ml(t);
  console.log(`${pe}${e}:`), console.log(`${pe}${pe}Accessor: "${n.toString()}"`), console.log(`${pe}${pe}Type: ${a}`), $i(t, "domain"), $i(t, "range", " ");
}
function $i(e, t, n = "") {
  const a = e[t](), r = Gf(a);
  r ? jf(r, t, a) : console.log(`${pe}${pe}${za(t)}:${n}`, a);
}
function jf(e, t, n) {
  console.log(
    `${pe}${pe}${za(t)}:    %cArray%c(${n.length}) ` + e[0] + "%c ]",
    "color: #1377e4",
    "color: #737373",
    "color: #1478e4",
    ...e[1],
    "color: #1478e4"
  );
}
function Gf(e) {
  const t = [], n = e.map((a, r) => {
    const o = Ef(a);
    if (o !== !1) {
      t.push(o);
      const i = r === e.length - 1 ? " " : "";
      return `%c ${a}${i}`;
    }
    return a;
  });
  return t.length ? [
    `%c[ ${n.join(", ")}`,
    t.map(
      (a) => `background-color: rgba(${a.r}, ${a.g}, ${a.b}, ${a.o}); color:${Bf(a)};`
    )
  ] : null;
}
const Ff = (e) => ({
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
  const r = (
    /*#slots*/
    e[165].default
  ), o = Be(
    r,
    e,
    /*$$scope*/
    e[164],
    eo
  );
  return {
    c() {
      t = G("div"), o && o.c(), h(t, "class", "layercake-container svelte-vhzpsp"), ke(() => (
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
    m(i, l) {
      A(i, t, l), o && o.m(t, null), e[166](t), n = Oa(
        t,
        /*div_elementresize_handler*/
        e[167].bind(t)
      ), a = !0;
    },
    p(i, l) {
      o && o.p && (!a || l[0] & /*element, $activeGetters_d, $_x, $_y, $_z, $_r, $_custom, $_data, $_xNice, $_yNice, $_zNice, $_rNice, $_xReverse, $_yReverse, $_zReverse, $_rReverse, $_xPadding, $_yPadding, $_zPadding, $_rPadding, $_flatData, $_config, $xScale_d, $yScale_d, $zScale_d, $rScale_d*/
      2147483588 | l[1] & /*$width_d, $height_d, $aspectRatio_d, $_containerWidth, $_containerHeight, $_percentRange, $_xDomainSort, $_yDomainSort, $_zDomainSort, $_rDomainSort, $padding_d, $extents_d, $xDomain_d, $yDomain_d, $zDomain_d, $rDomain_d, $xRange_d, $yRange_d, $zRange_d, $rRange_d, $xGet_d, $yGet_d, $zGet_d, $rGet_d*/
      16777215 | l[5] & /*$$scope*/
      512) && Pe(
        o,
        r,
        i,
        /*$$scope*/
        i[164],
        a ? Ue(
          r,
          /*$$scope*/
          i[164],
          l,
          Ff
        ) : Je(
          /*$$scope*/
          i[164]
        ),
        eo
      ), l[0] & /*position*/
      32 && S(
        t,
        "position",
        /*position*/
        i[5]
      ), l[0] & /*position*/
      32 && S(
        t,
        "top",
        /*position*/
        i[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && S(
        t,
        "right",
        /*position*/
        i[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && S(
        t,
        "bottom",
        /*position*/
        i[5] === "absolute" ? "0" : null
      ), l[0] & /*position*/
      32 && S(
        t,
        "left",
        /*position*/
        i[5] === "absolute" ? "0" : null
      ), l[0] & /*pointerEvents*/
      16 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        i[4] === !1 ? "none" : null
      );
    },
    i(i) {
      a || (F(o, i), a = !0);
    },
    o(i) {
      V(o, i), a = !1;
    },
    d(i) {
      i && R(t), o && o.d(i), e[166](null), n();
    }
  };
}
function xf(e) {
  let t, n, a = (
    /*ssr*/
    (e[3] === !0 || typeof window < "u") && to(e)
  );
  return {
    c() {
      a && a.c(), t = Re();
    },
    m(r, o) {
      a && a.m(r, o), A(r, t, o), n = !0;
    },
    p(r, o) {
      /*ssr*/
      r[3] === !0 || typeof window < "u" ? a ? (a.p(r, o), o[0] & /*ssr*/
      8 && F(a, 1)) : (a = to(r), a.c(), F(a, 1), a.m(t.parentNode, t)) : a && (Wa(), V(a, 1, 1, () => {
        a = null;
      }), Ha());
    },
    i(r) {
      n || (F(a), n = !0);
    },
    o(r) {
      V(a), n = !1;
    },
    d(r) {
      a && a.d(r), r && R(t);
    }
  };
}
function Vf(e, t, n) {
  let a, r, o, i, l, s, u, c, f, d, g, y, N, p, D, w, M, k, P, b, _, U, W, L, J, se, v, B, Z, ue, _e, Ne, me, Bt, Ut, Pt, $e, et, tt, nt, Jt, jt, T, x, z, I, ce, K, fe, de, Ie, Gt, xr, Vr, zr, Or, Wr, Hr, Yr, qr, Zr, Kr, Qr, Xr, $r, ei, { $$slots: kl = {}, $$scope: ti } = t;
  const Tl = mu(Uf, 200);
  let { ssr: qa = !1 } = t, { pointerEvents: ni = !0 } = t, { position: ai = "relative" } = t, { percentRange: Mn = !1 } = t, { width: Za = void 0 } = t, { height: Ka = void 0 } = t, { containerWidth: at = Za || 100 } = t, { containerHeight: rt = Ka || 100 } = t, { element: vn = void 0 } = t, { x: it = void 0 } = t, { y: ot = void 0 } = t, { z: lt = void 0 } = t, { r: st = void 0 } = t, { data: ut = [] } = t, { xDomain: ct = void 0 } = t, { yDomain: ft = void 0 } = t, { zDomain: dt = void 0 } = t, { rDomain: mt = void 0 } = t, { xNice: kn = !1 } = t, { yNice: Tn = !1 } = t, { zNice: Rn = !1 } = t, { rNice: Ln = !1 } = t, { xPadding: An = void 0 } = t, { yPadding: En = void 0 } = t, { zPadding: Bn = void 0 } = t, { rPadding: Un = void 0 } = t, { xScale: Pn = hn.x } = t, { yScale: Ft = hn.y } = t, { zScale: Jn = hn.z } = t, { rScale: jn = hn.r } = t, { xRange: gt = void 0 } = t, { yRange: ht = void 0 } = t, { zRange: yt = void 0 } = t, { rRange: pt = void 0 } = t, { xReverse: Gn = !1 } = t, { yReverse: Fn = void 0 } = t, { zReverse: xn = !1 } = t, { rReverse: Vn = !1 } = t, { xDomainSort: Qa = !0 } = t, { yDomainSort: Xa = !0 } = t, { zDomainSort: $a = !0 } = t, { rDomainSort: er = !0 } = t, { padding: zn = {} } = t, { extents: On = {} } = t, { flatData: xt = void 0 } = t, { custom: Wn = {} } = t, { debug: tr = !1 } = t, nr = !1;
  wn(() => {
    nr = !0;
  });
  const Y = {}, je = j(Mn);
  C(e, je, (m) => n(33, z = m));
  const bt = j(at);
  C(e, bt, (m) => n(32, x = m));
  const _t = j(rt);
  C(e, _t, (m) => n(31, T = m));
  const Hn = j(pr(On));
  C(e, Hn, (m) => n(182, jt = m));
  const Yn = j(ut);
  C(e, Yn, (m) => n(12, d = m));
  const Vt = j(xt || ut);
  C(e, Vt, (m) => n(11, f = m));
  const qn = j(zn);
  C(e, qn, (m) => n(181, Jt = m));
  const Nt = j(xe(it));
  C(e, Nt, (m) => n(30, nt = m));
  const Dt = j(xe(ot));
  C(e, Dt, (m) => n(29, tt = m));
  const St = j(xe(lt));
  C(e, St, (m) => n(28, et = m));
  const It = j(xe(st));
  C(e, It, (m) => n(27, $e = m));
  const Zn = j(ct);
  C(e, Zn, (m) => n(180, Pt = m));
  const Kn = j(ft);
  C(e, Kn, (m) => n(179, Ut = m));
  const Qn = j(dt);
  C(e, Qn, (m) => n(178, Bt = m));
  const Xn = j(mt);
  C(e, Xn, (m) => n(177, me = m));
  const zt = j(kn);
  C(e, zt, (m) => n(26, Ne = m));
  const Ot = j(Tn);
  C(e, Ot, (m) => n(25, _e = m));
  const Wt = j(Rn);
  C(e, Wt, (m) => n(24, ue = m));
  const Ht = j(Ln);
  C(e, Ht, (m) => n(23, Z = m));
  const Yt = j(Gn);
  C(e, Yt, (m) => n(22, B = m));
  const qt = j(a);
  C(e, qt, (m) => n(21, v = m));
  const Zt = j(xn);
  C(e, Zt, (m) => n(20, se = m));
  const Kt = j(Vn);
  C(e, Kt, (m) => n(19, J = m));
  const Qt = j(An);
  C(e, Qt, (m) => n(18, L = m));
  const Xt = j(En);
  C(e, Xt, (m) => n(17, W = m));
  const $t = j(Bn);
  C(e, $t, (m) => n(16, U = m));
  const en = j(Un);
  C(e, en, (m) => n(15, _ = m));
  const $n = j(gt);
  C(e, $n, (m) => n(176, b = m));
  const ea = j(ht);
  C(e, ea, (m) => n(175, P = m));
  const ta = j(yt);
  C(e, ta, (m) => n(174, k = m));
  const na = j(pt);
  C(e, na, (m) => n(173, M = m));
  const tn = j(Pn);
  C(e, tn, (m) => n(172, w = m));
  const nn = j(Ft);
  C(e, nn, (m) => n(171, D = m));
  const an = j(Jn);
  C(e, an, (m) => n(170, p = m));
  const rn = j(jn);
  C(e, rn, (m) => n(169, N = m));
  const aa = j(Qa);
  C(e, aa, (m) => n(37, fe = m));
  const ra = j(Xa);
  C(e, ra, (m) => n(38, de = m));
  const ia = j($a);
  C(e, ia, (m) => n(39, Ie = m));
  const oa = j(er);
  C(e, oa, (m) => n(40, Gt = m));
  const la = j(Y);
  C(e, la, (m) => n(13, g = m));
  const sa = j(Wn);
  C(e, sa, (m) => n(14, y = m));
  const ua = X([Nt, Dt, St, It], ([m, Ae, we, oe]) => {
    const We = {};
    return m && (We.x = m), Ae && (We.y = Ae), we && (We.z = we), oe && (We.r = oe), We;
  });
  C(e, ua, (m) => n(10, u = m));
  const ca = X([qn, bt, _t], ([m]) => Object.assign({ top: 0, right: 0, bottom: 0, left: 0 }, m));
  C(e, ca, (m) => n(41, xr = m));
  const fa = X([bt, _t, ca], ([m, Ae, we]) => {
    const oe = {};
    return oe.top = we.top, oe.right = m - we.right, oe.bottom = Ae - we.bottom, oe.left = we.left, oe.width = oe.right - oe.left, oe.height = oe.bottom - oe.top, oe.width <= 0 && nr === !0 && console.warn("[LayerCake] Target div has zero or negative width. Did you forget to set an explicit width in CSS on the container?"), oe.height <= 0 && nr === !0 && console.warn("[LayerCake] Target div has zero or negative height. Did you forget to set an explicit height in CSS on the container?"), oe;
  });
  C(e, fa, (m) => n(163, c = m));
  const Ge = X([fa], ([m]) => m.width);
  C(e, Ge, (m) => n(34, I = m));
  const Fe = X([fa], ([m]) => m.height);
  C(e, Fe, (m) => n(35, ce = m));
  const De = X(
    [
      Vt,
      ua,
      Hn,
      tn,
      nn,
      rn,
      an,
      aa,
      ra,
      ia,
      oa
    ],
    ([
      m,
      Ae,
      we,
      oe,
      We,
      Al,
      El,
      Bl,
      Ul,
      Pl,
      Jl
    ]) => {
      const jl = {
        x: { scale: oe, sort: Bl },
        y: { scale: We, sort: Ul },
        r: { scale: Al, sort: Jl },
        z: { scale: El, sort: Pl }
      }, dr = pr(Ae, we), Gl = Object.fromEntries(Object.keys(dr).map((mr) => [mr, jl[mr]]));
      return Object.keys(dr).length > 0 ? { ...yu(m, dr, Gl), ...we } : {};
    }
  );
  C(e, De, (m) => n(42, Vr = m));
  const da = X([De, Zn], ba("x"));
  C(e, da, (m) => n(43, zr = m));
  const ma = X([De, Kn], ba("y"));
  C(e, ma, (m) => n(44, Or = m));
  const ga = X([De, Qn], ba("z"));
  C(e, ga, (m) => n(45, Wr = m));
  const ha = X([De, Xn], ba("r"));
  C(e, ha, (m) => n(46, Hr = m));
  const on = X(
    [
      tn,
      De,
      da,
      Qt,
      zt,
      Yt,
      Ge,
      Fe,
      $n,
      je
    ],
    Ia("x")
  );
  C(e, on, (m) => n(9, s = m));
  const ar = X([Nt, on], wa);
  C(e, ar, (m) => n(51, Qr = m));
  const ln = X(
    [
      nn,
      De,
      ma,
      Xt,
      Ot,
      qt,
      Ge,
      Fe,
      ea,
      je
    ],
    Ia("y")
  );
  C(e, ln, (m) => n(8, l = m));
  const rr = X([Dt, ln], wa);
  C(e, rr, (m) => n(52, Xr = m));
  const sn = X(
    [
      an,
      De,
      ga,
      $t,
      Wt,
      Zt,
      Ge,
      Fe,
      ta,
      je
    ],
    Ia("z")
  );
  C(e, sn, (m) => n(7, i = m));
  const ir = X([St, sn], wa);
  C(e, ir, (m) => n(53, $r = m));
  const un = X(
    [
      rn,
      De,
      ha,
      en,
      Ht,
      Kt,
      Ge,
      Fe,
      na,
      je
    ],
    Ia("r")
  );
  C(e, un, (m) => n(6, o = m));
  const or = X([It, un], wa);
  C(e, or, (m) => n(54, ei = m));
  const lr = X([on], Ca);
  C(e, lr, (m) => n(47, Yr = m));
  const sr = X([ln], Ca);
  C(e, sr, (m) => n(48, qr = m));
  const ur = X([sn], Ca);
  C(e, ur, (m) => n(49, Zr = m));
  const cr = X([un], Ca);
  C(e, cr, (m) => n(50, Kr = m));
  const fr = X([Ge, Fe], ([m, Ae]) => m / Ae);
  C(e, fr, (m) => n(36, K = m));
  function Rl(m) {
    ze[m ? "unshift" : "push"](() => {
      vn = m, n(2, vn);
    });
  }
  function Ll() {
    at = this.clientWidth, rt = this.clientHeight, n(0, at), n(1, rt);
  }
  return e.$$set = (m) => {
    "ssr" in m && n(3, qa = m.ssr), "pointerEvents" in m && n(4, ni = m.pointerEvents), "position" in m && n(5, ai = m.position), "percentRange" in m && n(119, Mn = m.percentRange), "width" in m && n(120, Za = m.width), "height" in m && n(121, Ka = m.height), "containerWidth" in m && n(0, at = m.containerWidth), "containerHeight" in m && n(1, rt = m.containerHeight), "element" in m && n(2, vn = m.element), "x" in m && n(122, it = m.x), "y" in m && n(123, ot = m.y), "z" in m && n(124, lt = m.z), "r" in m && n(125, st = m.r), "data" in m && n(126, ut = m.data), "xDomain" in m && n(127, ct = m.xDomain), "yDomain" in m && n(128, ft = m.yDomain), "zDomain" in m && n(129, dt = m.zDomain), "rDomain" in m && n(130, mt = m.rDomain), "xNice" in m && n(131, kn = m.xNice), "yNice" in m && n(132, Tn = m.yNice), "zNice" in m && n(133, Rn = m.zNice), "rNice" in m && n(134, Ln = m.rNice), "xPadding" in m && n(135, An = m.xPadding), "yPadding" in m && n(136, En = m.yPadding), "zPadding" in m && n(137, Bn = m.zPadding), "rPadding" in m && n(138, Un = m.rPadding), "xScale" in m && n(139, Pn = m.xScale), "yScale" in m && n(140, Ft = m.yScale), "zScale" in m && n(141, Jn = m.zScale), "rScale" in m && n(142, jn = m.rScale), "xRange" in m && n(143, gt = m.xRange), "yRange" in m && n(144, ht = m.yRange), "zRange" in m && n(145, yt = m.zRange), "rRange" in m && n(146, pt = m.rRange), "xReverse" in m && n(147, Gn = m.xReverse), "yReverse" in m && n(148, Fn = m.yReverse), "zReverse" in m && n(149, xn = m.zReverse), "rReverse" in m && n(150, Vn = m.rReverse), "xDomainSort" in m && n(151, Qa = m.xDomainSort), "yDomainSort" in m && n(152, Xa = m.yDomainSort), "zDomainSort" in m && n(153, $a = m.zDomainSort), "rDomainSort" in m && n(154, er = m.rDomainSort), "padding" in m && n(155, zn = m.padding), "extents" in m && n(156, On = m.extents), "flatData" in m && n(157, xt = m.flatData), "custom" in m && n(158, Wn = m.custom), "debug" in m && n(159, tr = m.debug), "$$scope" in m && n(164, ti = m.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty[4] & /*yReverse, yScale*/
    16842752 && n(162, a = typeof Fn > "u" ? typeof Ft.bandwidth != "function" : Fn), e.$$.dirty[3] & /*x*/
    536870912 && it && n(160, Y.x = it, Y), e.$$.dirty[3] & /*y*/
    1073741824 && ot && n(160, Y.y = ot, Y), e.$$.dirty[4] & /*z*/
    1 && lt && n(160, Y.z = lt, Y), e.$$.dirty[4] & /*r*/
    2 && st && n(160, Y.r = st, Y), e.$$.dirty[4] & /*xDomain*/
    8 && ct && n(160, Y.xDomain = ct, Y), e.$$.dirty[4] & /*yDomain*/
    16 && ft && n(160, Y.yDomain = ft, Y), e.$$.dirty[4] & /*zDomain*/
    32 && dt && n(160, Y.zDomain = dt, Y), e.$$.dirty[4] & /*rDomain*/
    64 && mt && n(160, Y.rDomain = mt, Y), e.$$.dirty[4] & /*xRange*/
    524288 && gt && n(160, Y.xRange = gt, Y), e.$$.dirty[4] & /*yRange*/
    1048576 && ht && n(160, Y.yRange = ht, Y), e.$$.dirty[4] & /*zRange*/
    2097152 && yt && n(160, Y.zRange = yt, Y), e.$$.dirty[4] & /*rRange*/
    4194304 && pt && n(160, Y.rRange = pt, Y), e.$$.dirty[3] & /*percentRange*/
    67108864 && O(je, z = Mn, z), e.$$.dirty[0] & /*containerWidth*/
    1 && O(bt, x = at, x), e.$$.dirty[0] & /*containerHeight*/
    2 && O(_t, T = rt, T), e.$$.dirty[5] & /*extents*/
    2 && O(Hn, jt = pr(On), jt), e.$$.dirty[4] & /*data*/
    4 && O(Yn, d = ut, d), e.$$.dirty[4] & /*data*/
    4 | e.$$.dirty[5] & /*flatData*/
    4 && O(Vt, f = xt || ut, f), e.$$.dirty[5] & /*padding*/
    1 && O(qn, Jt = zn, Jt), e.$$.dirty[3] & /*x*/
    536870912 && O(Nt, nt = xe(it), nt), e.$$.dirty[3] & /*y*/
    1073741824 && O(Dt, tt = xe(ot), tt), e.$$.dirty[4] & /*z*/
    1 && O(St, et = xe(lt), et), e.$$.dirty[4] & /*r*/
    2 && O(It, $e = xe(st), $e), e.$$.dirty[4] & /*xDomain*/
    8 && O(Zn, Pt = ct, Pt), e.$$.dirty[4] & /*yDomain*/
    16 && O(Kn, Ut = ft, Ut), e.$$.dirty[4] & /*zDomain*/
    32 && O(Qn, Bt = dt, Bt), e.$$.dirty[4] & /*rDomain*/
    64 && O(Xn, me = mt, me), e.$$.dirty[4] & /*xNice*/
    128 && O(zt, Ne = kn, Ne), e.$$.dirty[4] & /*yNice*/
    256 && O(Ot, _e = Tn, _e), e.$$.dirty[4] & /*zNice*/
    512 && O(Wt, ue = Rn, ue), e.$$.dirty[4] & /*rNice*/
    1024 && O(Ht, Z = Ln, Z), e.$$.dirty[4] & /*xReverse*/
    8388608 && O(Yt, B = Gn, B), e.$$.dirty[5] & /*yReverseValue*/
    128 && O(qt, v = a, v), e.$$.dirty[4] & /*zReverse*/
    33554432 && O(Zt, se = xn, se), e.$$.dirty[4] & /*rReverse*/
    67108864 && O(Kt, J = Vn, J), e.$$.dirty[4] & /*xPadding*/
    2048 && O(Qt, L = An, L), e.$$.dirty[4] & /*yPadding*/
    4096 && O(Xt, W = En, W), e.$$.dirty[4] & /*zPadding*/
    8192 && O($t, U = Bn, U), e.$$.dirty[4] & /*rPadding*/
    16384 && O(en, _ = Un, _), e.$$.dirty[4] & /*xRange*/
    524288 && O($n, b = gt, b), e.$$.dirty[4] & /*yRange*/
    1048576 && O(ea, P = ht, P), e.$$.dirty[4] & /*zRange*/
    2097152 && O(ta, k = yt, k), e.$$.dirty[4] & /*rRange*/
    4194304 && O(na, M = pt, M), e.$$.dirty[4] & /*xScale*/
    32768 && O(tn, w = Pn, w), e.$$.dirty[4] & /*yScale*/
    65536 && O(nn, D = Ft, D), e.$$.dirty[4] & /*zScale*/
    131072 && O(an, p = Jn, p), e.$$.dirty[4] & /*rScale*/
    262144 && O(rn, N = jn, N), e.$$.dirty[5] & /*custom*/
    8 && O(sa, y = Wn, y), e.$$.dirty[5] & /*config*/
    32 && O(la, g = Y, g), e.$$.dirty[5] & /*context*/
    64 && $l("LayerCake", r), e.$$.dirty[0] & /*ssr, $_data, $_flatData, $activeGetters_d, $xScale_d, $yScale_d, $zScale_d, $rScale_d*/
    8136 | e.$$.dirty[5] & /*$box_d, debug, flatData, config*/
    308 && c && tr === !0 && (qa === !0 || typeof window < "u") && Tl({
      data: d,
      flatData: typeof xt < "u" ? f : null,
      boundingBox: c,
      activeGetters: u,
      x: Y.x,
      y: Y.y,
      z: Y.z,
      r: Y.r,
      xScale: s,
      yScale: l,
      zScale: i,
      rScale: o
    });
  }, n(161, r = {
    activeGetters: ua,
    width: Ge,
    height: Fe,
    percentRange: je,
    aspectRatio: fr,
    containerWidth: bt,
    containerHeight: _t,
    x: Nt,
    y: Dt,
    z: St,
    r: It,
    custom: sa,
    data: Yn,
    xNice: zt,
    yNice: Ot,
    zNice: Wt,
    rNice: Ht,
    xDomainSort: aa,
    yDomainSort: ra,
    zDomainSort: ia,
    rDomainSort: oa,
    xReverse: Yt,
    yReverse: qt,
    zReverse: Zt,
    rReverse: Kt,
    xPadding: Qt,
    yPadding: Xt,
    zPadding: $t,
    rPadding: en,
    padding: ca,
    flatData: Vt,
    extents: De,
    xDomain: da,
    yDomain: ma,
    zDomain: ga,
    rDomain: ha,
    xRange: lr,
    yRange: sr,
    zRange: ur,
    rRange: cr,
    config: la,
    xScale: on,
    xGet: ar,
    yScale: ln,
    yGet: rr,
    zScale: sn,
    zGet: ir,
    rScale: un,
    rGet: or
  }), [
    at,
    rt,
    vn,
    qa,
    ni,
    ai,
    o,
    i,
    l,
    s,
    u,
    f,
    d,
    g,
    y,
    _,
    U,
    W,
    L,
    J,
    se,
    v,
    B,
    Z,
    ue,
    _e,
    Ne,
    $e,
    et,
    tt,
    nt,
    T,
    x,
    z,
    I,
    ce,
    K,
    fe,
    de,
    Ie,
    Gt,
    xr,
    Vr,
    zr,
    Or,
    Wr,
    Hr,
    Yr,
    qr,
    Zr,
    Kr,
    Qr,
    Xr,
    $r,
    ei,
    je,
    bt,
    _t,
    Hn,
    Yn,
    Vt,
    qn,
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
    Yt,
    qt,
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
    ra,
    ia,
    oa,
    la,
    sa,
    ua,
    ca,
    fa,
    Ge,
    Fe,
    De,
    da,
    ma,
    ga,
    ha,
    on,
    ar,
    ln,
    rr,
    sn,
    ir,
    un,
    or,
    lr,
    sr,
    ur,
    cr,
    fr,
    Mn,
    Za,
    Ka,
    it,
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
    Ft,
    Jn,
    jn,
    gt,
    ht,
    yt,
    pt,
    Gn,
    Fn,
    xn,
    Vn,
    Qa,
    Xa,
    $a,
    er,
    zn,
    On,
    xt,
    Wn,
    tr,
    Y,
    r,
    a,
    c,
    ti,
    kl,
    Rl,
    Ll
  ];
}
class zf extends ie {
  constructor(t) {
    super(), re(
      this,
      t,
      Vf,
      xf,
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
const Of = (e) => ({ element: e & /*element*/
1 }), no = (e) => ({ element: (
  /*element*/
  e[0]
) });
function Wf(e) {
  let t, n;
  const a = (
    /*#slots*/
    e[11].default
  ), r = Be(
    a,
    e,
    /*$$scope*/
    e[10],
    no
  );
  return {
    c() {
      t = G("div"), r && r.c(), h(t, "class", "layercake-layout-html svelte-1bu60uu"), h(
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
    m(o, i) {
      A(o, t, i), r && r.m(t, null), e[12](t), n = !0;
    },
    p(o, [i]) {
      r && r.p && (!n || i & /*$$scope, element*/
      1025) && Pe(
        r,
        a,
        o,
        /*$$scope*/
        o[10],
        n ? Ue(
          a,
          /*$$scope*/
          o[10],
          i,
          Of
        ) : Je(
          /*$$scope*/
          o[10]
        ),
        no
      ), (!n || i & /*roleVal*/
      64) && h(
        t,
        "role",
        /*roleVal*/
        o[6]
      ), (!n || i & /*label*/
      8) && h(
        t,
        "aria-label",
        /*label*/
        o[3]
      ), (!n || i & /*labelledBy*/
      16) && h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        o[4]
      ), (!n || i & /*describedBy*/
      32) && h(
        t,
        "aria-describedby",
        /*describedBy*/
        o[5]
      ), i & /*zIndex*/
      2 && S(
        t,
        "z-index",
        /*zIndex*/
        o[1]
      ), i & /*pointerEvents*/
      4 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        o[2] === !1 ? "none" : null
      ), i & /*$padding*/
      128 && S(
        t,
        "top",
        /*$padding*/
        o[7].top + "px"
      ), i & /*$padding*/
      128 && S(
        t,
        "right",
        /*$padding*/
        o[7].right + "px"
      ), i & /*$padding*/
      128 && S(
        t,
        "bottom",
        /*$padding*/
        o[7].bottom + "px"
      ), i & /*$padding*/
      128 && S(
        t,
        "left",
        /*$padding*/
        o[7].left + "px"
      );
    },
    i(o) {
      n || (F(r, o), n = !0);
    },
    o(o) {
      V(r, o), n = !1;
    },
    d(o) {
      o && R(t), r && r.d(o), e[12](null);
    }
  };
}
function Hf(e, t, n) {
  let a, r, { $$slots: o = {}, $$scope: i } = t;
  const { padding: l } = Ke("LayerCake");
  C(e, l, (p) => n(7, r = p));
  let { element: s = void 0 } = t, { zIndex: u = void 0 } = t, { pointerEvents: c = void 0 } = t, { role: f = void 0 } = t, { label: d = void 0 } = t, { labelledBy: g = void 0 } = t, { describedBy: y = void 0 } = t;
  function N(p) {
    ze[p ? "unshift" : "push"](() => {
      s = p, n(0, s);
    });
  }
  return e.$$set = (p) => {
    "element" in p && n(0, s = p.element), "zIndex" in p && n(1, u = p.zIndex), "pointerEvents" in p && n(2, c = p.pointerEvents), "role" in p && n(9, f = p.role), "label" in p && n(3, d = p.label), "labelledBy" in p && n(4, g = p.labelledBy), "describedBy" in p && n(5, y = p.describedBy), "$$scope" in p && n(10, i = p.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*role, label, labelledBy, describedBy*/
    568 && n(6, a = f || (d || g || y ? "figure" : void 0));
  }, [
    s,
    u,
    c,
    d,
    g,
    y,
    a,
    r,
    l,
    f,
    i,
    o,
    N
  ];
}
class ao extends ie {
  constructor(t) {
    super(), re(this, t, Hf, Wf, ae, {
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
const Yf = (e) => ({ element: e & /*element*/
1 }), ro = (e) => ({ element: (
  /*element*/
  e[0]
) }), qf = (e) => ({ element: e & /*element*/
1 }), io = (e) => ({ element: (
  /*element*/
  e[0]
) }), Zf = (e) => ({ element: e & /*element*/
1 }), oo = (e) => ({ element: (
  /*element*/
  e[0]
) });
function lo(e) {
  let t, n;
  return {
    c() {
      t = $("title"), n = he(
        /*title*/
        e[8]
      );
    },
    m(a, r) {
      A(a, t, r), E(t, n);
    },
    p(a, r) {
      r & /*title*/
      256 && Oe(
        n,
        /*title*/
        a[8]
      );
    },
    d(a) {
      a && R(t);
    }
  };
}
function Kf(e) {
  let t, n = (
    /*title*/
    e[8] && lo(e)
  );
  return {
    c() {
      n && n.c(), t = Re();
    },
    m(a, r) {
      n && n.m(a, r), A(a, t, r);
    },
    p(a, r) {
      /*title*/
      a[8] ? n ? n.p(a, r) : (n = lo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && R(t);
    }
  };
}
function Qf(e) {
  let t, n, a, r, o;
  const i = (
    /*#slots*/
    e[16].title
  ), l = Be(
    i,
    e,
    /*$$scope*/
    e[15],
    oo
  ), s = l || Kf(e), u = (
    /*#slots*/
    e[16].defs
  ), c = Be(
    u,
    e,
    /*$$scope*/
    e[15],
    io
  ), f = (
    /*#slots*/
    e[16].default
  ), d = Be(
    f,
    e,
    /*$$scope*/
    e[15],
    ro
  );
  return {
    c() {
      t = $("svg"), s && s.c(), n = $("defs"), c && c.c(), a = $("g"), d && d.c(), h(a, "class", "layercake-layout-svg_g"), h(a, "transform", r = "translate(" + /*$padding*/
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
      A(g, t, y), s && s.m(t, null), E(t, n), c && c.m(n, null), E(t, a), d && d.m(a, null), e[17](a), e[18](t), o = !0;
    },
    p(g, [y]) {
      l ? l.p && (!o || y & /*$$scope, element*/
      32769) && Pe(
        l,
        i,
        g,
        /*$$scope*/
        g[15],
        o ? Ue(
          i,
          /*$$scope*/
          g[15],
          y,
          Zf
        ) : Je(
          /*$$scope*/
          g[15]
        ),
        oo
      ) : s && s.p && (!o || y & /*title*/
      256) && s.p(g, o ? y : -1), c && c.p && (!o || y & /*$$scope, element*/
      32769) && Pe(
        c,
        u,
        g,
        /*$$scope*/
        g[15],
        o ? Ue(
          u,
          /*$$scope*/
          g[15],
          y,
          qf
        ) : Je(
          /*$$scope*/
          g[15]
        ),
        io
      ), d && d.p && (!o || y & /*$$scope, element*/
      32769) && Pe(
        d,
        f,
        g,
        /*$$scope*/
        g[15],
        o ? Ue(
          f,
          /*$$scope*/
          g[15],
          y,
          Yf
        ) : Je(
          /*$$scope*/
          g[15]
        ),
        ro
      ), (!o || y & /*$padding*/
      2048 && r !== (r = "translate(" + /*$padding*/
      g[11].left + ", " + /*$padding*/
      g[11].top + ")")) && h(a, "transform", r), (!o || y & /*viewBox*/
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
      o || (F(s, g), F(c, g), F(d, g), o = !0);
    },
    o(g) {
      V(s, g), V(c, g), V(d, g), o = !1;
    },
    d(g) {
      g && R(t), s && s.d(g), c && c.d(g), d && d.d(g), e[17](null), e[18](null);
    }
  };
}
function Xf(e, t, n) {
  let a, r, o, { $$slots: i = {}, $$scope: l } = t, { element: s = void 0 } = t, { innerElement: u = void 0 } = t, { zIndex: c = void 0 } = t, { pointerEvents: f = void 0 } = t, { viewBox: d = void 0 } = t, { label: g = void 0 } = t, { labelledBy: y = void 0 } = t, { describedBy: N = void 0 } = t, { title: p = void 0 } = t;
  const { containerWidth: D, containerHeight: w, padding: M } = Ke("LayerCake");
  C(e, D, (b) => n(9, a = b)), C(e, w, (b) => n(10, r = b)), C(e, M, (b) => n(11, o = b));
  function k(b) {
    ze[b ? "unshift" : "push"](() => {
      u = b, n(1, u);
    });
  }
  function P(b) {
    ze[b ? "unshift" : "push"](() => {
      s = b, n(0, s);
    });
  }
  return e.$$set = (b) => {
    "element" in b && n(0, s = b.element), "innerElement" in b && n(1, u = b.innerElement), "zIndex" in b && n(2, c = b.zIndex), "pointerEvents" in b && n(3, f = b.pointerEvents), "viewBox" in b && n(4, d = b.viewBox), "label" in b && n(5, g = b.label), "labelledBy" in b && n(6, y = b.labelledBy), "describedBy" in b && n(7, N = b.describedBy), "title" in b && n(8, p = b.title), "$$scope" in b && n(15, l = b.$$scope);
  }, [
    s,
    u,
    c,
    f,
    d,
    g,
    y,
    N,
    p,
    a,
    r,
    o,
    D,
    w,
    M,
    l,
    i,
    k,
    P
  ];
}
class $f extends ie {
  constructor(t) {
    super(), re(this, t, Xf, Qf, ae, {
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
const e1 = (e) => ({ element: e & /*element*/
1 }), so = (e) => ({ element: (
  /*element*/
  e[0]
) }), t1 = (e) => ({ element: e & /*element*/
1 }), uo = (e) => ({ element: (
  /*element*/
  e[0]
) }), n1 = (e) => ({ element: e & /*element*/
1 }), co = (e) => ({ element: (
  /*element*/
  e[0]
) });
function fo(e) {
  let t, n;
  return {
    c() {
      t = $("title"), n = he(
        /*title*/
        e[7]
      );
    },
    m(a, r) {
      A(a, t, r), E(t, n);
    },
    p(a, r) {
      r & /*title*/
      128 && Oe(
        n,
        /*title*/
        a[7]
      );
    },
    d(a) {
      a && R(t);
    }
  };
}
function a1(e) {
  let t, n = (
    /*title*/
    e[7] && fo(e)
  );
  return {
    c() {
      n && n.c(), t = Re();
    },
    m(a, r) {
      n && n.m(a, r), A(a, t, r);
    },
    p(a, r) {
      /*title*/
      a[7] ? n ? n.p(a, r) : (n = fo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && R(t);
    }
  };
}
function r1(e) {
  let t, n, a;
  const r = (
    /*#slots*/
    e[12].title
  ), o = Be(
    r,
    e,
    /*$$scope*/
    e[11],
    co
  ), i = o || a1(e), l = (
    /*#slots*/
    e[12].defs
  ), s = Be(
    l,
    e,
    /*$$scope*/
    e[11],
    uo
  ), u = (
    /*#slots*/
    e[12].default
  ), c = Be(
    u,
    e,
    /*$$scope*/
    e[11],
    so
  );
  return {
    c() {
      t = $("svg"), i && i.c(), n = $("defs"), s && s.c(), c && c.c(), h(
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
    m(f, d) {
      A(f, t, d), i && i.m(t, null), E(t, n), s && s.m(n, null), c && c.m(t, null), e[13](t), a = !0;
    },
    p(f, [d]) {
      o ? o.p && (!a || d & /*$$scope, element*/
      2049) && Pe(
        o,
        r,
        f,
        /*$$scope*/
        f[11],
        a ? Ue(
          r,
          /*$$scope*/
          f[11],
          d,
          n1
        ) : Je(
          /*$$scope*/
          f[11]
        ),
        co
      ) : i && i.p && (!a || d & /*title*/
      128) && i.p(f, a ? d : -1), s && s.p && (!a || d & /*$$scope, element*/
      2049) && Pe(
        s,
        l,
        f,
        /*$$scope*/
        f[11],
        a ? Ue(
          l,
          /*$$scope*/
          f[11],
          d,
          t1
        ) : Je(
          /*$$scope*/
          f[11]
        ),
        uo
      ), c && c.p && (!a || d & /*$$scope, element*/
      2049) && Pe(
        c,
        u,
        f,
        /*$$scope*/
        f[11],
        a ? Ue(
          u,
          /*$$scope*/
          f[11],
          d,
          e1
        ) : Je(
          /*$$scope*/
          f[11]
        ),
        so
      ), (!a || d & /*viewBox*/
      2) && h(
        t,
        "viewBox",
        /*viewBox*/
        f[1]
      ), (!a || d & /*label*/
      16) && h(
        t,
        "aria-label",
        /*label*/
        f[4]
      ), (!a || d & /*labelledBy*/
      32) && h(
        t,
        "aria-labelledby",
        /*labelledBy*/
        f[5]
      ), (!a || d & /*describedBy*/
      64) && h(
        t,
        "aria-describedby",
        /*describedBy*/
        f[6]
      ), d & /*zIndex*/
      4 && S(
        t,
        "z-index",
        /*zIndex*/
        f[2]
      ), d & /*pointerEvents*/
      8 && S(
        t,
        "pointer-events",
        /*pointerEvents*/
        f[3] === !1 ? "none" : null
      ), d & /*$padding*/
      256 && S(
        t,
        "top",
        /*$padding*/
        f[8].top + "px"
      ), d & /*$padding*/
      256 && S(
        t,
        "left",
        /*$padding*/
        f[8].left + "px"
      ), d & /*$padding*/
      256 && S(t, "width", `calc(100% - ${/*$padding*/
      f[8].left + /*$padding*/
      f[8].right}px)`), d & /*$padding*/
      256 && S(t, "height", `calc(100% - ${/*$padding*/
      f[8].top + /*$padding*/
      f[8].bottom}px)`);
    },
    i(f) {
      a || (F(i, f), F(s, f), F(c, f), a = !0);
    },
    o(f) {
      V(i, f), V(s, f), V(c, f), a = !1;
    },
    d(f) {
      f && R(t), i && i.d(f), s && s.d(f), c && c.d(f), e[13](null);
    }
  };
}
function i1(e, t, n) {
  let a, { $$slots: r = {}, $$scope: o } = t;
  const { padding: i } = Ke("LayerCake");
  C(e, i, (D) => n(8, a = D));
  let { element: l = void 0 } = t, { zIndex: s = void 0 } = t, { pointerEvents: u = void 0 } = t, { fixedAspectRatio: c = 1 } = t, { viewBox: f = `0 0 100 ${100 / c}` } = t, { label: d = void 0 } = t, { labelledBy: g = void 0 } = t, { describedBy: y = void 0 } = t, { title: N = void 0 } = t;
  function p(D) {
    ze[D ? "unshift" : "push"](() => {
      l = D, n(0, l);
    });
  }
  return e.$$set = (D) => {
    "element" in D && n(0, l = D.element), "zIndex" in D && n(2, s = D.zIndex), "pointerEvents" in D && n(3, u = D.pointerEvents), "fixedAspectRatio" in D && n(10, c = D.fixedAspectRatio), "viewBox" in D && n(1, f = D.viewBox), "label" in D && n(4, d = D.label), "labelledBy" in D && n(5, g = D.labelledBy), "describedBy" in D && n(6, y = D.describedBy), "title" in D && n(7, N = D.title), "$$scope" in D && n(11, o = D.$$scope);
  }, e.$$.update = () => {
    e.$$.dirty & /*fixedAspectRatio*/
    1024 && n(1, f = `0 0 100 ${100 / c}`);
  }, [
    l,
    f,
    s,
    u,
    d,
    g,
    y,
    N,
    a,
    i,
    c,
    o,
    r,
    p
  ];
}
class o1 extends ie {
  constructor(t) {
    super(), re(this, t, i1, r1, ae, {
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
    const r = e.length;
    for (let o = 0; o < r; o += 1)
      a = a.concat(n(e[o]));
    return a;
  }
  return e;
}
function Ma(e) {
  return function() {
    return e;
  };
}
function l1(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function go(e, t) {
  if ((i = e.length) > 1)
    for (var n = 1, a, r, o = e[t[0]], i, l = o.length; n < i; ++n)
      for (r = o, o = e[t[n]], a = 0; a < l; ++a)
        o[a][1] += o[a][0] = isNaN(r[a][1]) ? r[a][0] : r[a][1];
}
function ho(e) {
  for (var t = e.length, n = new Array(t); --t >= 0; )
    n[t] = t;
  return n;
}
function s1(e, t) {
  return e[t];
}
function u1(e) {
  const t = [];
  return t.key = e, t;
}
function c1() {
  var e = Ma([]), t = ho, n = go, a = s1;
  function r(o) {
    var i = Array.from(e.apply(this, arguments), u1), l, s = i.length, u = -1, c;
    for (const f of o)
      for (l = 0, ++u; l < s; ++l)
        (i[l][u] = [0, +a(f, i[l].key, u, o)]).data = f;
    for (l = 0, c = l1(t(i)); l < s; ++l)
      i[c[l]].index = l;
    return n(i, c), i;
  }
  return r.keys = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : Ma(Array.from(o)), r) : e;
  }, r.value = function(o) {
    return arguments.length ? (a = typeof o == "function" ? o : Ma(+o), r) : a;
  }, r.order = function(o) {
    return arguments.length ? (t = o == null ? ho : typeof o == "function" ? o : Ma(Array.from(o)), r) : t;
  }, r.offset = function(o) {
    return arguments.length ? (n = o ?? go, r) : n;
  }, r;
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
  let t, n, a, r, o, i, l;
  return {
    c() {
      t = $("rect"), h(t, "class", "group-rect svelte-1c5krpz"), h(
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
      e[14][0]), h(t, "x", r = /*$xGet*/
      e[0](
        /*d*/
        e[14]
      )[0]), h(t, "y", o = /*$yGet*/
      e[4](
        /*d*/
        e[14]
      )), h(t, "height", i = /*$yScale*/
      e[5].bandwidth()), h(t, "width", l = /*columnWidth*/
      e[1](
        /*d*/
        e[14]
      ));
    },
    m(s, u) {
      A(s, t, u);
    },
    p(s, u) {
      u & /*$z, $data*/
      12 && n !== (n = /*$z*/
      s[3](
        /*series*/
        s[11]
      )) && h(t, "data-label", n), u & /*$data*/
      4 && a !== (a = /*d*/
      s[14][1] - /*d*/
      s[14][0]) && h(t, "data-value", a), u & /*$xGet, $data*/
      5 && r !== (r = /*$xGet*/
      s[0](
        /*d*/
        s[14]
      )[0]) && h(t, "x", r), u & /*$yGet, $data*/
      20 && o !== (o = /*$yGet*/
      s[4](
        /*d*/
        s[14]
      )) && h(t, "y", o), u & /*$yScale*/
      32 && i !== (i = /*$yScale*/
      s[5].bandwidth()) && h(t, "height", i), u & /*columnWidth, $data*/
      6 && l !== (l = /*columnWidth*/
      s[1](
        /*d*/
        s[14]
      )) && h(t, "width", l);
    },
    d(s) {
      s && R(t);
    }
  };
}
function _o(e) {
  let t, n = (
    /*series*/
    e[11]
  ), a = [];
  for (let r = 0; r < n.length; r += 1)
    a[r] = bo(po(e, n, r));
  return {
    c() {
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      t = Re();
    },
    m(r, o) {
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(r, o);
      A(r, t, o);
    },
    p(r, o) {
      if (o & /*$z, $data, $xGet, $yGet, $yScale, columnWidth*/
      63) {
        n = /*series*/
        r[11];
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = po(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = bo(l), a[i].c(), a[i].m(t.parentNode, t));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    d(r) {
      be(a, r), r && R(t);
    }
  };
}
function f1(e) {
  let t, n = (
    /*$data*/
    e[2]
  ), a = [];
  for (let r = 0; r < n.length; r += 1)
    a[r] = _o(yo(e, n, r));
  return {
    c() {
      t = $("g");
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      h(t, "class", "bar-group");
    },
    m(r, o) {
      A(r, t, o);
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(t, null);
    },
    p(r, [o]) {
      if (o & /*$data, $z, $xGet, $yGet, $yScale, columnWidth*/
      63) {
        n = /*$data*/
        r[2];
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = yo(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = _o(l), a[i].c(), a[i].m(t, null));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    i: q,
    o: q,
    d(r) {
      r && R(t), be(a, r);
    }
  };
}
function d1(e, t, n) {
  let a, r, o, i, l, s;
  const { data: u, xGet: c, yGet: f, yScale: d, z: g } = Ke("LayerCake");
  return C(e, u, (y) => n(2, o = y)), C(e, c, (y) => n(0, r = y)), C(e, f, (y) => n(4, l = y)), C(e, d, (y) => n(5, s = y)), C(e, g, (y) => n(3, i = y)), e.$$.update = () => {
    e.$$.dirty & /*$xGet*/
    1 && n(1, a = (y) => {
      const N = r(y);
      return N[1] - N[0];
    });
  }, [r, a, o, i, l, s, u, c, f, d, g];
}
class m1 extends ie {
  constructor(t) {
    super(), re(this, t, d1, f1, ae, {});
  }
}
function No(e, t, n) {
  const a = e.slice();
  a[19] = t[n], a[22] = n;
  const r = (
    /*$xScale*/
    a[8](
      /*tick*/
      a[19]
    )
  );
  return a[20] = r, a;
}
function Do(e) {
  let t;
  return {
    c() {
      t = G("div"), h(t, "class", "baseline svelte-esdt63"), S(t, "top", "100%"), S(t, "width", "100%");
    },
    m(n, a) {
      A(n, t, a);
    },
    d(n) {
      n && R(t);
    }
  };
}
function So(e) {
  let t, n = `${/*tickValPx*/
  e[20]}%`;
  return {
    c() {
      t = G("div"), h(t, "class", "gridline svelte-esdt63"), S(t, "top", "0"), S(t, "bottom", "0"), S(t, "left", n);
    },
    m(a, r) {
      A(a, t, r);
    },
    p(a, r) {
      r & /*$xScale, tickVals*/
      1280 && n !== (n = `${/*tickValPx*/
      a[20]}%`) && S(t, "left", n);
    },
    d(a) {
      a && R(t);
    }
  };
}
function Io(e) {
  let t, n = `${/*tickValPx*/
  e[20] + /*halfBand*/
  e[9]}%`, a = `${/*tickLen*/
  e[11]}px`, r = `${-/*tickLen*/
  e[11] - /*tickGutter*/
  e[5]}px`;
  return {
    c() {
      t = G("div"), h(t, "class", "tick-mark svelte-esdt63"), S(t, "left", n), S(t, "height", a), S(t, "bottom", r);
    },
    m(o, i) {
      A(o, t, i);
    },
    p(o, i) {
      i & /*$xScale, tickVals, halfBand*/
      1792 && n !== (n = `${/*tickValPx*/
      o[20] + /*halfBand*/
      o[9]}%`) && S(t, "left", n), i & /*tickLen*/
      2048 && a !== (a = `${/*tickLen*/
      o[11]}px`) && S(t, "height", a), i & /*tickLen, tickGutter*/
      2080 && r !== (r = `${-/*tickLen*/
      o[11] - /*tickGutter*/
      o[5]}px`) && S(t, "bottom", r);
    },
    d(o) {
      o && R(t);
    }
  };
}
function wo(e, t) {
  let n, a, r, o, i, l, s = (
    /*format*/
    t[4](
      /*tick*/
      t[19]
    ) + ""
  ), u, c = `${/*tickLen*/
  t[11]}px`, f = `translate(calc(-50% + ${/*dx*/
  t[6]}px), ${/*dy*/
  t[7]}px)`, d, g, y = `${/*tickValPx*/
  t[20] + /*halfBand*/
  t[9]}%`, N = (
    /*baseline*/
    t[2] === !0 && Do()
  ), p = (
    /*gridlines*/
    t[1] === !0 && So(t)
  ), D = (
    /*tickMarks*/
    t[0] === !0 && Io(t)
  );
  return {
    key: e,
    first: null,
    c() {
      n = Re(), N && N.c(), a = Q(), p && p.c(), r = Q(), D && D.c(), o = Q(), i = G("div"), l = G("div"), u = he(s), d = Q(), h(l, "class", "text svelte-esdt63"), S(l, "top", c), S(l, "transform", f), h(i, "class", g = "tick tick-" + /*i*/
      t[22] + " svelte-esdt63"), S(i, "top", "calc(100% + " + /*tickGutter*/
      t[5] + "px)"), S(i, "left", y), this.first = n;
    },
    m(w, M) {
      A(w, n, M), N && N.m(w, M), A(w, a, M), p && p.m(w, M), A(w, r, M), D && D.m(w, M), A(w, o, M), A(w, i, M), E(i, l), E(l, u), E(i, d);
    },
    p(w, M) {
      t = w, /*baseline*/
      t[2] === !0 ? N || (N = Do(), N.c(), N.m(a.parentNode, a)) : N && (N.d(1), N = null), /*gridlines*/
      t[1] === !0 ? p ? p.p(t, M) : (p = So(t), p.c(), p.m(r.parentNode, r)) : p && (p.d(1), p = null), /*tickMarks*/
      t[0] === !0 ? D ? D.p(t, M) : (D = Io(t), D.c(), D.m(o.parentNode, o)) : D && (D.d(1), D = null), M & /*format, tickVals*/
      1040 && s !== (s = /*format*/
      t[4](
        /*tick*/
        t[19]
      ) + "") && Oe(u, s), M & /*tickLen*/
      2048 && c !== (c = `${/*tickLen*/
      t[11]}px`) && S(l, "top", c), M & /*dx, dy*/
      192 && f !== (f = `translate(calc(-50% + ${/*dx*/
      t[6]}px), ${/*dy*/
      t[7]}px)`) && S(l, "transform", f), M & /*tickVals*/
      1024 && g !== (g = "tick tick-" + /*i*/
      t[22] + " svelte-esdt63") && h(i, "class", g), M & /*tickGutter*/
      32 && S(i, "top", "calc(100% + " + /*tickGutter*/
      t[5] + "px)"), (M & /*tickGutter*/
      32 || M & /*$xScale, tickVals, halfBand, tickGutter*/
      1824 && y !== (y = `${/*tickValPx*/
      t[20] + /*halfBand*/
      t[9]}%`)) && S(i, "left", y);
    },
    d(w) {
      w && R(n), N && N.d(w), w && R(a), p && p.d(w), w && R(r), D && D.d(w), w && R(o), w && R(i);
    }
  };
}
function g1(e) {
  let t, n = [], a = /* @__PURE__ */ new Map(), r = (
    /*tickVals*/
    e[10]
  );
  const o = (i) => (
    /*tick*/
    i[19]
  );
  for (let i = 0; i < r.length; i += 1) {
    let l = No(e, r, i), s = o(l);
    a.set(s, n[i] = wo(s, l));
  }
  return {
    c() {
      t = G("div");
      for (let i = 0; i < n.length; i += 1)
        n[i].c();
      h(t, "class", "axis x-axis svelte-esdt63"), Ta(
        t,
        "snapLabels",
        /*snapLabels*/
        e[3]
      );
    },
    m(i, l) {
      A(i, t, l);
      for (let s = 0; s < n.length; s += 1)
        n[s] && n[s].m(t, null);
    },
    p(i, [l]) {
      l & /*tickVals, tickGutter, $xScale, halfBand, tickLen, dx, dy, format, tickMarks, gridlines, baseline*/
      4087 && (r = /*tickVals*/
      i[10], n = nl(n, l, o, 1, i, r, a, t, tl, wo, null, No)), l & /*snapLabels*/
      8 && Ta(
        t,
        "snapLabels",
        /*snapLabels*/
        i[3]
      );
    },
    i: q,
    o: q,
    d(i) {
      i && R(t);
      for (let l = 0; l < n.length; l += 1)
        n[l].d();
    }
  };
}
function h1(e, t, n) {
  let a, r, o, i, l;
  const { width: s, height: u, xScale: c, yRange: f } = Ke("LayerCake");
  C(e, c, (b) => n(8, l = b));
  let { tickMarks: d = !1 } = t, { gridlines: g = !0 } = t, { tickMarkLength: y = 6 } = t, { baseline: N = !1 } = t, { snapLabels: p = !1 } = t, { format: D = (b) => b } = t, { ticks: w = void 0 } = t, { tickGutter: M = 0 } = t, { dx: k = 0 } = t, { dy: P = 1 } = t;
  return e.$$set = (b) => {
    "tickMarks" in b && n(0, d = b.tickMarks), "gridlines" in b && n(1, g = b.gridlines), "tickMarkLength" in b && n(13, y = b.tickMarkLength), "baseline" in b && n(2, N = b.baseline), "snapLabels" in b && n(3, p = b.snapLabels), "format" in b && n(4, D = b.format), "ticks" in b && n(14, w = b.ticks), "tickGutter" in b && n(5, M = b.tickGutter), "dx" in b && n(6, k = b.dx), "dy" in b && n(7, P = b.dy);
  }, e.$$.update = () => {
    e.$$.dirty & /*tickMarks, tickMarkLength*/
    8193 && n(11, a = d === !0 ? y ?? 6 : 0), e.$$.dirty & /*$xScale*/
    256 && n(15, r = typeof l.bandwidth == "function"), e.$$.dirty & /*ticks, isBandwidth, $xScale*/
    49408 && n(10, o = Array.isArray(w) ? w : r ? l.domain() : typeof w == "function" ? w(l.ticks()) : l.ticks(w)), e.$$.dirty & /*isBandwidth, $xScale*/
    33024 && n(9, i = r ? l.bandwidth() / 2 : 0);
  }, [
    d,
    g,
    N,
    p,
    D,
    M,
    k,
    P,
    l,
    i,
    o,
    a,
    c,
    y,
    w,
    r
  ];
}
class y1 extends ie {
  constructor(t) {
    super(), re(this, t, h1, g1, ae, {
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
function Co(e, t, n) {
  const a = e.slice();
  a[23] = t[n], a[26] = n;
  const r = (
    /*$yScale*/
    a[11](
      /*tick*/
      a[23]
    )
  );
  return a[24] = r, a;
}
function Mo(e) {
  let t, n = `${/*x1*/
  e[14]}px`;
  return {
    c() {
      t = G("div"), h(t, "class", "gridline svelte-dsmw7q"), S(t, "top", "0"), S(t, "left", n), S(t, "right", "0px");
    },
    m(a, r) {
      A(a, t, r);
    },
    p(a, r) {
      r & /*x1*/
      16384 && n !== (n = `${/*x1*/
      a[14]}px`) && S(t, "left", n);
    },
    d(a) {
      a && R(t);
    }
  };
}
function vo(e) {
  let t, n = `${/*x1*/
  e[14]}px`, a = `${/*tickLen*/
  e[9]}px`;
  return {
    c() {
      t = G("div"), h(t, "class", "tick-mark svelte-dsmw7q"), S(t, "top", "0"), S(t, "left", n), S(t, "width", a);
    },
    m(r, o) {
      A(r, t, o);
    },
    p(r, o) {
      o & /*x1*/
      16384 && n !== (n = `${/*x1*/
      r[14]}px`) && S(t, "left", n), o & /*tickLen*/
      512 && a !== (a = `${/*tickLen*/
      r[9]}px`) && S(t, "width", a);
    },
    d(r) {
      r && R(t);
    }
  };
}
function ko(e, t) {
  let n, a, r, o, i = (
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
  ) : 0)}px`, c = `translate(${/*dx*/
  t[6] + /*labelPosition*/
  (t[1] === "even" ? -3 : 0)}px,
        calc(-50% + ${/*dy*/
  t[7] + /*labelPosition*/
  (t[1] === "above" || /*snapBaselineLabel*/
  t[2] === !0 && /*tickValPerc*/
  t[24] === /*maxTickValPerc*/
  t[12] ? -3 : 4)}px))`, f, d, g = (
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
      n = G("div"), g && g.c(), a = Q(), y && y.c(), r = Q(), o = G("div"), l = he(i), f = Q(), h(o, "class", "text svelte-dsmw7q"), S(o, "top", "0"), S(
        o,
        "text-align",
        /*labelPosition*/
        t[1] === "even" ? "right" : "left"
      ), S(o, "width", s), S(o, "left", u), S(o, "transform", c), h(n, "class", d = "tick tick-" + /*i*/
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
    m(N, p) {
      A(N, n, p), g && g.m(n, null), E(n, a), y && y.m(n, null), E(n, r), E(n, o), E(o, l), E(n, f);
    },
    p(N, p) {
      t = N, /*gridlines*/
      t[3] === !0 ? g ? g.p(t, p) : (g = Mo(t), g.c(), g.m(n, a)) : g && (g.d(1), g = null), /*tickMarks*/
      t[0] === !0 ? y ? y.p(t, p) : (y = vo(t), y.c(), y.m(n, r)) : y && (y.d(1), y = null), p & /*format, tickVals*/
      272 && i !== (i = /*format*/
      t[4](
        /*tick*/
        t[23]
      ) + "") && Oe(l, i), p & /*labelPosition*/
      2 && S(
        o,
        "text-align",
        /*labelPosition*/
        t[1] === "even" ? "right" : "left"
      ), p & /*widestTickLen*/
      1024 && s !== (s = `${/*widestTickLen*/
      t[10]}px`) && S(o, "width", s), p & /*widestTickLen, tickGutter, labelPosition, tickLen*/
      1570 && u !== (u = `${-/*widestTickLen*/
      t[10] - /*tickGutter*/
      t[5] - /*labelPosition*/
      (t[1] === "even" ? (
        /*tickLen*/
        t[9]
      ) : 0)}px`) && S(o, "left", u), p & /*dx, labelPosition, dy, snapBaselineLabel, $yScale, tickVals, maxTickValPerc*/
      6598 && c !== (c = `translate(${/*dx*/
      t[6] + /*labelPosition*/
      (t[1] === "even" ? -3 : 0)}px,
        calc(-50% + ${/*dy*/
      t[7] + /*labelPosition*/
      (t[1] === "above" || /*snapBaselineLabel*/
      t[2] === !0 && /*tickValPerc*/
      t[24] === /*maxTickValPerc*/
      t[12] ? -3 : 4)}px))`) && S(o, "transform", c), p & /*tickVals*/
      256 && d !== (d = "tick tick-" + /*i*/
      t[26] + " svelte-dsmw7q") && h(n, "class", d), p & /*$xRange*/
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
    d(N) {
      N && R(n), g && g.d(), y && y.d();
    }
  };
}
function p1(e) {
  let t, n = [], a = /* @__PURE__ */ new Map(), r = (
    /*tickVals*/
    e[8]
  );
  const o = (i) => (
    /*tick*/
    i[23]
  );
  for (let i = 0; i < r.length; i += 1) {
    let l = Co(e, r, i), s = o(l);
    a.set(s, n[i] = ko(s, l));
  }
  return {
    c() {
      t = G("div");
      for (let i = 0; i < n.length; i += 1)
        n[i].c();
      h(t, "class", "axis y-axis svelte-dsmw7q");
    },
    m(i, l) {
      A(i, t, l);
      for (let s = 0; s < n.length; s += 1)
        n[s] && n[s].m(t, null);
    },
    p(i, [l]) {
      l & /*tickVals, $xRange, $yScale, halfBand, labelPosition, widestTickLen, tickGutter, tickLen, dx, dy, snapBaselineLabel, maxTickValPerc, format, x1, tickMarks, gridlines*/
      65535 && (r = /*tickVals*/
      i[8], n = nl(n, l, o, 1, i, r, a, t, tl, ko, null, Co));
    },
    i: q,
    o: q,
    d(i) {
      i && R(t);
      for (let l = 0; l < n.length; l += 1)
        n[l].d();
    }
  };
}
function b1(e, t, n) {
  let a, r, o, i, l, s, u, c, f;
  const { xRange: d, yScale: g } = Ke("LayerCake");
  C(e, d, (L) => n(15, f = L)), C(e, g, (L) => n(11, c = L));
  let { tickMarks: y = !1 } = t, { labelPosition: N = "even" } = t, { snapBaselineLabel: p = !1 } = t, { gridlines: D = !0 } = t, { tickMarkLength: w = void 0 } = t, { format: M = (L) => L } = t, { ticks: k = 4 } = t, { tickGutter: P = 0 } = t, { dx: b = 0 } = t, { dy: _ = -3 } = t, { charPixelWidth: U = 7.25 } = t;
  function W(L, J) {
    return J === "," || J === "." ? L + U * 0.5 : L + U;
  }
  return e.$$set = (L) => {
    "tickMarks" in L && n(0, y = L.tickMarks), "labelPosition" in L && n(1, N = L.labelPosition), "snapBaselineLabel" in L && n(2, p = L.snapBaselineLabel), "gridlines" in L && n(3, D = L.gridlines), "tickMarkLength" in L && n(18, w = L.tickMarkLength), "format" in L && n(4, M = L.format), "ticks" in L && n(19, k = L.ticks), "tickGutter" in L && n(5, P = L.tickGutter), "dx" in L && n(6, b = L.dx), "dy" in L && n(7, _ = L.dy), "charPixelWidth" in L && n(20, U = L.charPixelWidth);
  }, e.$$.update = () => {
    e.$$.dirty & /*$yScale*/
    2048 && n(21, a = typeof c.bandwidth == "function"), e.$$.dirty & /*ticks, isBandwidth, $yScale*/
    2623488 && n(8, r = Array.isArray(k) ? k : a ? c.domain() : typeof k == "function" ? k(c.ticks()) : c.ticks(k)), e.$$.dirty & /*tickVals, format*/
    272 && n(10, i = Math.max(10, Math.max(...r.map((L) => M(L).toString().split("").reduce(W, 0))))), e.$$.dirty & /*tickMarks, labelPosition, tickMarkLength, widestTickLen*/
    263171 && n(9, o = y === !0 ? N === "above" ? w ?? i : w ?? 6 : 0), e.$$.dirty & /*tickGutter, labelPosition, widestTickLen, tickLen*/
    1570 && n(14, l = -P - (N === "above" ? i : o)), e.$$.dirty & /*isBandwidth, $yScale*/
    2099200 && n(13, s = a ? c.bandwidth() / 2 : 0), e.$$.dirty & /*tickVals, $yScale*/
    2304 && n(12, u = Math.max(...r.map(c)));
  }, [
    y,
    N,
    p,
    D,
    M,
    P,
    b,
    _,
    r,
    o,
    i,
    c,
    u,
    s,
    l,
    f,
    d,
    g,
    w,
    k,
    U,
    a
  ];
}
class _1 extends ie {
  constructor(t) {
    super(), re(this, t, b1, p1, ae, {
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
  ), a, r;
  return {
    c() {
      t = G("div"), a = he(n), h(t, "class", "layercake-annotation svelte-q5rggz"), h(
        t,
        "data-id",
        /*i*/
        e[6]
      ), h(t, "style", r = /*fillStyle*/
      e[2](
        /*d*/
        e[4]
      ));
    },
    m(o, i) {
      A(o, t, i), E(t, a);
    },
    p(o, i) {
      i & /*getText, annotations*/
      3 && n !== (n = /*getText*/
      o[1](
        /*d*/
        o[4]
      ) + "") && Oe(a, n), i & /*fillStyle, annotations*/
      5 && r !== (r = /*fillStyle*/
      o[2](
        /*d*/
        o[4]
      )) && h(t, "style", r);
    },
    d(o) {
      o && R(t);
    }
  };
}
function N1(e) {
  let t, n = (
    /*annotations*/
    e[0]
  ), a = [];
  for (let r = 0; r < n.length; r += 1)
    a[r] = Ro(To(e, n, r));
  return {
    c() {
      t = G("div");
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      h(t, "class", "layercake-annotations");
    },
    m(r, o) {
      A(r, t, o);
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(t, null);
    },
    p(r, [o]) {
      if (o & /*fillStyle, annotations, getText*/
      7) {
        n = /*annotations*/
        r[0];
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = To(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = Ro(l), a[i].c(), a[i].m(t, null));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    i: q,
    o: q,
    d(r) {
      r && R(t), be(a, r);
    }
  };
}
function D1(e, t, n) {
  let a;
  const r = ["top", "right", "bottom", "left"];
  let { annotations: o = [] } = t, { getText: i = (l) => l.text } = t;
  return e.$$set = (l) => {
    "annotations" in l && n(0, o = l.annotations), "getText" in l && n(1, i = l.getText);
  }, n(2, a = (l) => {
    let s = "";
    return r.forEach((u) => {
      l[u] && (s += `${u}:${l[u]};`);
    }), s;
  }), [o, i, a];
}
class S1 extends ie {
  constructor(t) {
    super(), re(this, t, D1, N1, ae, { annotations: 0, getText: 1 });
  }
}
function Lo(e, t, n, a) {
  return e ? typeof e == "number" ? e : e.indexOf("%") > -1 ? +e.replace("%", "") / 100 * (t ? a : n) : +e.replace("px", "") : 0;
}
function I1(e) {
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
function w1() {
  let e = Math.PI, t = !0, n = (i) => i[0], a = (i) => i[1];
  function r(i, l) {
    return Math.sqrt(Math.pow(i, 2) + Math.pow(l, 2));
  }
  function o(i) {
    i = i.map((f, d) => [n.call(i, f, d), a.call(i, f, d)]);
    const l = r(i[1][0] - i[0][0], i[1][1] - i[0][1]), s = l / (2 * Math.tan(e / 2)), u = r(s, l / 2);
    return "M " + i[0][0] + "," + i[0][1] + " a " + u + "," + u + " 0 0," + (t ? "1" : "0") + " " + (i[1][0] - i[0][0]) + "," + (i[1][1] - i[0][1]);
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
  for (let r = 0; r < n.length; r += 1)
    a[r] = Jo(Ao(e, n, r));
  return {
    c() {
      t = $("g");
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      h(t, "class", "swoops svelte-4vr5vs");
    },
    m(r, o) {
      A(r, t, o);
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(t, null);
    },
    p(r, o) {
      if (o & /*annotations, d*/
      5) {
        n = /*annotations*/
        r[0];
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = Ao(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = Jo(l), a[i].c(), a[i].m(t, null));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    d(r) {
      r && R(t), be(a, r);
    }
  };
}
function Uo(e) {
  let t, n = (
    /*anno*/
    e[13].arrows
  ), a = [];
  for (let r = 0; r < n.length; r += 1)
    a[r] = Po(Eo(e, n, r));
  return {
    c() {
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      t = Re();
    },
    m(r, o) {
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(r, o);
      A(r, t, o);
    },
    p(r, o) {
      if (o & /*d, annotations*/
      5) {
        n = /*anno*/
        r[13].arrows;
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = Eo(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = Po(l), a[i].c(), a[i].m(t.parentNode, t));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    d(r) {
      be(a, r), r && R(t);
    }
  };
}
function Po(e) {
  let t, n;
  return {
    c() {
      t = $("path"), h(t, "marker-end", "url(#arrowhead)"), h(t, "d", n = /*d*/
      e[2](
        /*anno*/
        e[13],
        /*i*/
        e[15],
        /*arrow*/
        e[16]
      )), h(t, "class", "svelte-4vr5vs");
    },
    m(a, r) {
      A(a, t, r);
    },
    p(a, r) {
      r & /*d, annotations*/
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
      a && R(t);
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
    m(a, r) {
      n && n.m(a, r), A(a, t, r);
    },
    p(a, r) {
      /*anno*/
      a[13].arrows ? n ? n.p(a, r) : (n = Uo(a), n.c(), n.m(t.parentNode, t)) : n && (n.d(1), n = null);
    },
    d(a) {
      n && n.d(a), a && R(t);
    }
  };
}
function C1(e) {
  let t, n = (
    /*annotations*/
    e[0].length && Bo(e)
  );
  return {
    c() {
      t = $("g"), n && n.c();
    },
    m(a, r) {
      A(a, t, r), n && n.m(t, null), e[10](t);
    },
    p(a, [r]) {
      /*annotations*/
      a[0].length ? n ? n.p(a, r) : (n = Bo(a), n.c(), n.m(t, null)) : n && (n.d(1), n = null);
    },
    i: q,
    o: q,
    d(a) {
      a && R(t), n && n.d(), e[10](null);
    }
  };
}
function M1(e, t, n) {
  let a, r, { annotations: o = [] } = t, { containerClass: i = ".chart-container" } = t, { annotationClass: l = ".layercake-annotation" } = t, s;
  const { width: u, height: c } = Ke("LayerCake");
  C(e, u, (p) => n(9, r = p)), C(e, c, (p) => n(8, a = p));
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
  let d = (p, D, w) => "", g;
  wn(() => {
    n(7, g = Array.from(s.closest(i).querySelectorAll(l)));
  });
  function y(p, D) {
    return (w, M, k) => {
      const P = g[M], b = I1(P), _ = k.source.anchor.split("-").map((L, J) => (L === "middle" ? b[f[J].css] + b[f[J].dimension] / 2 : b[L]) + Lo(k.source[`d${f[J].position}`], M, b.width, b.height)), U = typeof k.clockwise > "u" ? !0 : k.clockwise, W = [k.target.x, k.target.y].map((L, J) => Lo(L, J, p, D));
      return w1().angle(Math.PI / 2).clockwise(U).x((L) => L[0]).y((L) => L[1])([_, W]);
    };
  }
  function N(p) {
    ze[p ? "unshift" : "push"](() => {
      s = p, n(1, s);
    });
  }
  return e.$$set = (p) => {
    "annotations" in p && n(0, o = p.annotations), "containerClass" in p && n(5, i = p.containerClass), "annotationClass" in p && n(6, l = p.annotationClass);
  }, e.$$.update = () => {
    e.$$.dirty & /*annotationEls, $width, $height*/
    896 && g && g.length && n(2, d = y(r, a));
  }, [
    o,
    s,
    d,
    u,
    c,
    i,
    l,
    g,
    a,
    r,
    N
  ];
}
class v1 extends ie {
  constructor(t) {
    super(), re(this, t, M1, C1, ae, {
      annotations: 0,
      containerClass: 5,
      annotationClass: 6
    });
  }
}
function k1(e) {
  let t, n;
  return {
    c() {
      t = $("marker"), n = $("path"), h(n, "d", "M-6,-6 L 0,0 L -6,6"), h(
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
    m(a, r) {
      A(a, t, r), E(t, n);
    },
    p(a, [r]) {
      r & /*fill*/
      1 && h(
        n,
        "fill",
        /*fill*/
        a[0]
      ), r & /*stroke*/
      2 && h(
        n,
        "stroke",
        /*stroke*/
        a[1]
      );
    },
    i: q,
    o: q,
    d(a) {
      a && R(t);
    }
  };
}
function T1(e, t, n) {
  let { fill: a = "#000" } = t, { stroke: r = "#000" } = t;
  return e.$$set = (o) => {
    "fill" in o && n(0, a = o.fill), "stroke" in o && n(1, r = o.stroke);
  }, [a, r];
}
class R1 extends ie {
  constructor(t) {
    super(), re(this, t, T1, k1, ae, { fill: 0, stroke: 1 });
  }
}
function L1(e) {
  let t, n, a, r;
  return t = new y1({
    props: {
      baseline: !1,
      snapLabels: !0,
      format: (
        /*formatLabelX*/
        e[7]
      )
    }
  }), a = new _1({
    props: {
      gridlines: !1,
      format: (
        /*formatLabelY*/
        e[8]
      )
    }
  }), {
    c() {
      ne(t.$$.fragment), n = Q(), ne(a.$$.fragment);
    },
    m(o, i) {
      ee(t, o, i), A(o, n, i), ee(a, o, i), r = !0;
    },
    p: q,
    i(o) {
      r || (F(t.$$.fragment, o), F(a.$$.fragment, o), r = !0);
    },
    o(o) {
      V(t.$$.fragment, o), V(a.$$.fragment, o), r = !1;
    },
    d(o) {
      te(t, o), o && R(n), te(a, o);
    }
  };
}
function A1(e) {
  let t, n;
  return t = new m1({}), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function jo(e) {
  let t, n;
  return t = new S1({
    props: { annotations: (
      /*annotations*/
      e[1]
    ) }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    p(a, r) {
      const o = {};
      r & /*annotations*/
      2 && (o.annotations = /*annotations*/
      a[1]), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function E1(e) {
  let t, n, a = (
    /*annotations*/
    e[1].length && jo(e)
  );
  return {
    c() {
      a && a.c(), t = Re();
    },
    m(r, o) {
      a && a.m(r, o), A(r, t, o), n = !0;
    },
    p(r, o) {
      /*annotations*/
      r[1].length ? a ? (a.p(r, o), o & /*annotations*/
      2 && F(a, 1)) : (a = jo(r), a.c(), F(a, 1), a.m(t.parentNode, t)) : a && (Wa(), V(a, 1, 1, () => {
        a = null;
      }), Ha());
    },
    i(r) {
      n || (F(a), n = !0);
    },
    o(r) {
      V(a), n = !1;
    },
    d(r) {
      a && a.d(r), r && R(t);
    }
  };
}
function B1(e) {
  let t, n;
  return t = new v1({
    props: { annotations: (
      /*annotations*/
      e[1]
    ) }
  }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    p(a, r) {
      const o = {};
      r & /*annotations*/
      2 && (o.annotations = /*annotations*/
      a[1]), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function U1(e) {
  let t, n;
  return t = new R1({}), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function P1(e) {
  let t, n, a, r, o, i, l, s;
  return t = new ao({
    props: {
      $$slots: { default: [L1] },
      $$scope: { ctx: e }
    }
  }), a = new o1({
    props: {
      $$slots: { default: [A1] },
      $$scope: { ctx: e }
    }
  }), o = new ao({
    props: {
      $$slots: { default: [E1] },
      $$scope: { ctx: e }
    }
  }), l = new $f({
    props: {
      $$slots: {
        defs: [U1],
        default: [B1]
      },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      ne(t.$$.fragment), n = Q(), ne(a.$$.fragment), r = Q(), ne(o.$$.fragment), i = Q(), ne(l.$$.fragment);
    },
    m(u, c) {
      ee(t, u, c), A(u, n, c), ee(a, u, c), A(u, r, c), ee(o, u, c), A(u, i, c), ee(l, u, c), s = !0;
    },
    p(u, c) {
      const f = {};
      c & /*$$scope*/
      4096 && (f.$$scope = { dirty: c, ctx: u }), t.$set(f);
      const d = {};
      c & /*$$scope*/
      4096 && (d.$$scope = { dirty: c, ctx: u }), a.$set(d);
      const g = {};
      c & /*$$scope, annotations*/
      4098 && (g.$$scope = { dirty: c, ctx: u }), o.$set(g);
      const y = {};
      c & /*$$scope, annotations*/
      4098 && (y.$$scope = { dirty: c, ctx: u }), l.$set(y);
    },
    i(u) {
      s || (F(t.$$.fragment, u), F(a.$$.fragment, u), F(o.$$.fragment, u), F(l.$$.fragment, u), s = !0);
    },
    o(u) {
      V(t.$$.fragment, u), V(a.$$.fragment, u), V(o.$$.fragment, u), V(l.$$.fragment, u), s = !1;
    },
    d(u) {
      te(t, u), u && R(n), te(a, u), u && R(r), te(o, u), u && R(i), te(l, u);
    }
  };
}
function J1(e) {
  let t, n, a;
  return n = new zf({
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
      z: j1,
      yScale: sl().paddingInner(0.15),
      yDomain: (
        /*yDomain*/
        e[5]
      ),
      zScale: Ar(),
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
      $$slots: { default: [P1] },
      $$scope: { ctx: e }
    }
  }), {
    c() {
      t = G("div"), ne(n.$$.fragment), h(t, "class", "chart-container svelte-a7g5n");
    },
    m(r, o) {
      A(r, t, o), ee(n, t, null), a = !0;
    },
    p(r, [o]) {
      const i = {};
      o & /*xKey*/
      1 && (i.y = /*func*/
      r[11]), o & /*yDomain*/
      32 && (i.yDomain = /*yDomain*/
      r[5]), o & /*seriesNames*/
      8 && (i.zDomain = /*seriesNames*/
      r[3]), o & /*series*/
      16 && (i.flatData = mo(
        /*series*/
        r[4]
      )), o & /*series*/
      16 && (i.data = /*series*/
      r[4]), o & /*references*/
      4 && (i.custom = { references: (
        /*references*/
        r[2]
      ) }), o & /*$$scope, annotations*/
      4098 && (i.$$scope = { dirty: o, ctx: r }), n.$set(i);
    },
    i(r) {
      a || (F(n.$$.fragment, r), a = !0);
    },
    o(r) {
      V(n.$$.fragment, r), a = !1;
    },
    d(r) {
      r && R(t), te(n);
    }
  };
}
const j1 = "key";
function G1(e, t, n) {
  let a, r, o, i, { data: l = [] } = t, { xKey: s = "" } = t, { annotations: u = [] } = t, { references: c = [] } = t;
  const f = [0, 1], d = Jr("~s"), g = Cl("%b %-d"), y = (N) => N.data[s];
  return e.$$set = (N) => {
    "data" in N && n(9, l = N.data), "xKey" in N && n(0, s = N.xKey), "annotations" in N && n(1, u = N.annotations), "references" in N && n(2, c = N.references);
  }, e.$$.update = () => {
    e.$$.dirty & /*data, xKey*/
    513 && n(5, a = l.map((N) => N[s])), e.$$.dirty & /*data, xKey*/
    513 && n(3, r = Object.keys(l[0] || {}).filter((N) => N !== s)), e.$$.dirty & /*data, seriesNames*/
    520 && l.forEach((N) => {
      r.forEach((p) => {
        N[p] = +N[p];
      });
    }), e.$$.dirty & /*seriesNames*/
    8 && n(10, o = c1().keys(r)), e.$$.dirty & /*stackData, data*/
    1536 && n(4, i = o(l));
  }, [
    s,
    u,
    c,
    r,
    i,
    a,
    f,
    d,
    g,
    l,
    o,
    y
  ];
}
class F1 extends ie {
  constructor(t) {
    super(), re(this, t, G1, J1, ae, {
      data: 9,
      xKey: 0,
      annotations: 1,
      references: 2
    });
  }
}
const x1 = [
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
], V1 = [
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
], z1 = [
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
], W1 = {
  all: x1,
  virality: V1,
  viral: z1,
  ramness: O1
};
function Go(e, t, n) {
  const a = e.slice();
  return a[20] = t[n], a;
}
function Fo(e, t, n) {
  const a = e.slice();
  return a[23] = t[n], a;
}
function xo(e) {
  let t, n = (
    /*slides*/
    e[4]
  ), a = [];
  for (let r = 0; r < n.length; r += 1)
    a[r] = Vo(Fo(e, n, r));
  return {
    c() {
      t = G("ul");
      for (let r = 0; r < a.length; r += 1)
        a[r].c();
      h(t, "class", "slider-menu svelte-1ghlag8");
    },
    m(r, o) {
      A(r, t, o);
      for (let i = 0; i < a.length; i += 1)
        a[i] && a[i].m(t, null);
    },
    p(r, o) {
      if (o & /*slides, layer*/
      18) {
        n = /*slides*/
        r[4];
        let i;
        for (i = 0; i < n.length; i += 1) {
          const l = Fo(r, n, i);
          a[i] ? a[i].p(l, o) : (a[i] = Vo(l), a[i].c(), a[i].m(t, null));
        }
        for (; i < a.length; i += 1)
          a[i].d(1);
        a.length = n.length;
      }
    },
    d(r) {
      r && R(t), be(a, r);
    }
  };
}
function Vo(e) {
  let t, n = (
    /*item*/
    e[23].label + ""
  ), a, r, o, i, l;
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
      t = G("li"), a = he(n), r = Q(), h(t, "class", o = /*item*/
      e[23].type + " " + /*item*/
      (e[23].type === /*layer*/
      e[1] && "active" || "") + " svelte-1ghlag8");
    },
    m(u, c) {
      A(u, t, c), E(t, a), E(t, r), i || (l = Me(t, "click", s), i = !0);
    },
    p(u, c) {
      e = u, c & /*slides*/
      16 && n !== (n = /*item*/
      e[23].label + "") && Oe(a, n), c & /*slides, layer*/
      18 && o !== (o = /*item*/
      e[23].type + " " + /*item*/
      (e[23].type === /*layer*/
      e[1] && "active" || "") + " svelte-1ghlag8") && h(t, "class", o);
    },
    d(u) {
      u && R(t), i = !1, l();
    }
  };
}
function zo(e) {
  let t, n, a, r = (
    /*legendItems*/
    e[2]
  ), o = [];
  for (let i = 0; i < r.length; i += 1)
    o[i] = Oo(Go(e, r, i));
  return {
    c() {
      t = G("div");
      for (let i = 0; i < o.length; i += 1)
        o[i].c();
      h(t, "class", "legend svelte-1ghlag8");
    },
    m(i, l) {
      A(i, t, l);
      for (let s = 0; s < o.length; s += 1)
        o[s] && o[s].m(t, null);
      a = !0;
    },
    p(i, l) {
      if (l & /*legendItems*/
      4) {
        r = /*legendItems*/
        i[2];
        let s;
        for (s = 0; s < r.length; s += 1) {
          const u = Go(i, r, s);
          o[s] ? o[s].p(u, l) : (o[s] = Oo(u), o[s].c(), o[s].m(t, null));
        }
        for (; s < o.length; s += 1)
          o[s].d(1);
        o.length = r.length;
      }
    },
    i(i) {
      a || (ke(() => {
        a && (n || (n = Aa(t, Ea, { duration: 200, delay: 200 }, !0)), n.run(1));
      }), a = !0);
    },
    o(i) {
      n || (n = Aa(t, Ea, { duration: 200, delay: 200 }, !1)), n.run(0), a = !1;
    },
    d(i) {
      i && R(t), be(o, i), i && n && n.end();
    }
  };
}
function Oo(e) {
  let t, n, a, r, o, i = (
    /*legend*/
    e[20] + ""
  ), l, s;
  return {
    c() {
      t = G("div"), n = G("span"), r = Q(), o = G("span"), l = he(i), s = Q(), h(n, "class", "swatch svelte-1ghlag8"), h(n, "data-label", a = /*legend*/
      e[20]), h(o, "class", "label"), h(t, "class", "legend-item");
    },
    m(u, c) {
      A(u, t, c), E(t, n), E(t, r), E(t, o), E(o, l), E(t, s);
    },
    p(u, c) {
      c & /*legendItems*/
      4 && a !== (a = /*legend*/
      u[20]) && h(n, "data-label", a), c & /*legendItems*/
      4 && i !== (i = /*legend*/
      u[20] + "") && Oe(l, i);
    },
    d(u) {
      u && R(t);
    }
  };
}
function H1(e) {
  let t, n, a, r, o, i = !/*focusedMode*/
  e[0] && xo(e), l = (
    /*legendItems*/
    e[2].length > 1 && zo(e)
  );
  return r = new F1({
    props: {
      data: (
        /*dataset*/
        e[6][
          /*layer*/
          e[1]
        ]
      ),
      xKey: Ve,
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
      t = G("div"), i && i.c(), n = Q(), l && l.c(), a = Q(), ne(r.$$.fragment), h(t, "class", "slide svelte-1ghlag8");
    },
    m(s, u) {
      A(s, t, u), i && i.m(t, null), E(t, n), l && l.m(t, null), A(s, a, u), ee(r, s, u), o = !0;
    },
    p(s, [u]) {
      /*focusedMode*/
      s[0] ? i && (i.d(1), i = null) : i ? i.p(s, u) : (i = xo(s), i.c(), i.m(t, n)), /*legendItems*/
      s[2].length > 1 ? l ? (l.p(s, u), u & /*legendItems*/
      4 && F(l, 1)) : (l = zo(s), l.c(), F(l, 1), l.m(t, null)) : l && (Wa(), V(l, 1, 1, () => {
        l = null;
      }), Ha());
      const c = {};
      u & /*layer*/
      2 && (c.data = /*dataset*/
      s[6][
        /*layer*/
        s[1]
      ]), u & /*annotations*/
      8 && (c.annotations = /*annotations*/
      s[3]), r.$set(c);
    },
    i(s) {
      o || (F(l), F(r.$$.fragment, s), o = !0);
    },
    o(s) {
      V(l), V(r.$$.fragment, s), o = !1;
    },
    d(s) {
      s && R(t), i && i.d(), l && l.d(), s && R(a), te(r, s);
    }
  };
}
const Ve = "Date";
function Y1() {
  let e = parent !== window, t = null;
  return e && (t = document.referrer), t;
}
function q1(e, t, n) {
  let a, r, o, i, l, s;
  const u = uu.map((_, U) => ({
    ..._,
    ...cu.find(({ Date: W }) => W === _.Date)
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
  ], f = u.filter((_) => _.Date !== "Grand Total").map((_) => ({ ..._, [Ve]: new Date(_.Date) })), d = f.map((_) => ({
    [Ve]: _.Date,
    Total: _.Total * 1,
    "Less than 2 forwards": 0,
    "Highly forwarded": 0
  })), g = f.map((_) => ({
    [Ve]: _.Date,
    "Less than 2 forwards": _["Non-viral"] * 1,
    "Highly forwarded": _["Viral -- Total"] * 1,
    Unknown: 0
  })), y = f.map((_) => ({
    [Ve]: _.Date,
    "Highly forwarded": _["Viral -- Total"] * 1,
    "Not related to Ram Temple": 0,
    Unknown: 0
  })), N = f.map((_) => ({
    [Ve]: _.Date,
    "Related to Ram Temple": _["Viral -- RAM"] * 1,
    "Not related to Ram Temple": _["Viral -- Non RAM"] * 1,
    Unknown: _.Unknown * 1
  })), p = {
    all: d,
    virality: g,
    viral: y,
    ramness: N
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
  let { focusedSlides: w = Object.keys(p) } = t, { focusedMode: M = "" } = t, k;
  const P = () => {
    !window || !document || setTimeout(
      () => {
        const _ = document.body.clientHeight;
        k = Y1(), k && window.parent.postMessage(_, k);
      },
      200
    );
  }, b = (_) => {
    n(1, r = _.type);
  };
  return e.$$set = (_) => {
    "focusedSlides" in _ && n(7, w = _.focusedSlides), "focusedMode" in _ && n(0, M = _.focusedMode);
  }, e.$$.update = () => {
    e.$$.dirty & /*focusedSlides*/
    128 && n(4, a = w.map((_) => D.find(({ type: U }) => U === _))), e.$$.dirty & /*focusedMode, focusedSlides*/
    129 && n(1, r = M || w[0]), e.$$.dirty & /*layer*/
    2 && n(9, o = p[r]), e.$$.dirty & /*activeData*/
    512 && n(8, i = o.reduce(
      (_, U) => ({
        ..._,
        ...Object.fromEntries(Object.entries(U).map(([W, L]) => [W, W === Ve && L || (_[W] || 0) + L]))
      }),
      {}
    )), e.$$.dirty & /*layer*/
    2 && n(3, l = W1[r]), e.$$.dirty & /*activeTotals*/
    256 && n(2, s = Object.entries(i).filter(([_, U]) => _ !== Ve && U !== 0).map(([_, U]) => _));
  }, P(), [
    M,
    r,
    s,
    l,
    a,
    c,
    p,
    w,
    i,
    o,
    b
  ];
}
class Z1 extends ie {
  constructor(t) {
    super(), re(this, t, q1, H1, ae, { focusedSlides: 7, focusedMode: 0 });
  }
}
function K1(e) {
  let t, n;
  return t = new Z1({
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
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    p(a, [r]) {
      const o = {};
      r & /*focusedMode*/
      1 && (o.focusedMode = /*focusedMode*/
      a[0]), t.$set(o);
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function Q1(e, t, n) {
  let { focusedMode: a = "" } = t;
  return e.$$set = (r) => {
    "focusedMode" in r && n(0, a = r.focusedMode);
  }, [a];
}
class vl extends ie {
  constructor(t) {
    super(), re(this, t, Q1, K1, ae, { focusedMode: 0 });
  }
}
function X1(e) {
  let t;
  return {
    c() {
      t = G("div"), t.innerHTML = `<svg width="16" height="16" version="1.1" viewBox="0 0 1200 1200" xmlns="http://www.w3.org/2000/svg"><path d="m999.6 526.8c0-4.8008-2.3984-28.801-24-52.801-22.801-26.398-58.801-40.801-105.6-44.398-4.8008-7.1992-10.801-14.398-20.398-21.602-26.398-20.398-67.199-31.199-120-32.398-4.8008-6-13.199-13.199-22.801-20.398-24-16.801-54-26.398-91.199-30v-97.203c0-9.6016 1.1992-50.398-26.398-79.199-12-13.199-34.801-28.801-73.199-28.801-39.602 0-62.398 15.602-75.602 28.801-25.199 27.602-25.199 63.602-25.199 72v343.2c-22.801-24-48-50.398-62.398-60-30-22.801-86.398-10.801-118.8 13.199-31.199 22.801-42 57.602-30 91.199 21.602 60 75.602 120 88.801 134.4 12 22.801 66 122.4 114 158.4 25.199 19.199 44.398 98.398 49.199 148.8l2.3984 26.398h453.6v-118.8c6-16.801 20.398-52.801 36-69.602 37.199-37.199 49.199-130.8 49.199-159.6l-0.003906-200.39zm-58.801 199.2c0 34.801-14.398 100.8-32.398 118.8-31.199 31.199-50.398 91.199-51.602 97.199l-1.1992 3.6016v69.602l-343.2-0.003906c-2.3984-13.199-4.8008-30-9.6016-48-14.398-57.602-33.602-94.801-58.801-114-34.801-26.398-84-111.6-99.602-142.8l-4.7969-7.2031c0-1.1992-58.801-61.199-79.199-116.4-2.3984-7.1992-2.3984-13.199 6-21.602 15.602-14.398 45.602-18 52.801-15.602 18 14.398 73.199 73.199 104.4 108l51.602 57.602v-497.99c0-4.8008 1.1992-20.398 9.6016-28.801 6-7.1992 16.801-10.801 32.398-10.801 13.199 0 22.801 3.6016 30 9.6016 9.6016 10.801 10.801 30 10.801 37.199v310.8h58.801v-151.2c54 6 69.602 28.801 72 32.398l2.3984 6v112.8h58.801v-99.602c50.398 4.8008 69.602 20.398 74.398 27.602v114h58.801v-87.602c51.602 7.1992 60 34.801 61.199 40.801v195.6z"></path></svg> 
        <h3 class="chart-subtitle" style="padding-top: 3px">Click on the dots to see group names</h3>`, h(t, "class", ""), S(t, "margin-top", ".5rem"), S(t, "display", "flex"), S(t, "align-items", "center"), S(t, "gap", "3px");
    },
    m(n, a) {
      A(n, t, a);
    },
    d(n) {
      n && R(t);
    }
  };
}
function $1(e) {
  let t, n;
  return t = new su({}), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function ed(e) {
  let t, n;
  return t = new vl({ props: { focusedMode: "ramness" } }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function td(e) {
  let t, n;
  return t = new vl({ props: { focusedMode: "viral" } }), {
    c() {
      ne(t.$$.fragment);
    },
    m(a, r) {
      ee(t, a, r), n = !0;
    },
    i(a) {
      n || (F(t.$$.fragment, a), n = !0);
    },
    o(a) {
      V(t.$$.fragment, a), n = !1;
    },
    d(a) {
      te(t, a);
    }
  };
}
function nd(e) {
  let t, n, a, r, o, i, l, s, u, c, f, d, g, y, N, p, D, w;
  t = new Js({}), a = new Us({});
  let M = (
    /*chart*/
    e[1] === "groups" && X1()
  );
  const k = [td, ed, $1], P = [];
  function b(_, U) {
    return (
      /*chart*/
      _[1] === "messages-forwarded" ? 0 : (
        /*chart*/
        _[1] === "messages-ram-mentions" ? 1 : (
          /*chart*/
          _[1] === "groups" ? 2 : -1
        )
      )
    );
  }
  return ~(d = b(e)) && (g = P[d] = k[d](e)), {
    c() {
      ne(t.$$.fragment), n = Q(), ne(a.$$.fragment), r = Q(), o = G("main"), i = G("div"), l = G("h1"), l.textContent = `${/*activeChartMeta*/
      e[2].title}`, s = Q(), u = G("h2"), u.textContent = `${/*activeChartMeta*/
      e[2].subtitle}`, c = Q(), M && M.c(), f = Q(), g && g.c(), y = Q(), N = G("div"), p = G("span"), p.textContent = `${/*activeChartMeta*/
      e[2].footer}`, h(l, "class", "chart-title"), h(u, "class", "chart-subtitle"), h(i, "class", "heading-container svelte-1a10khq"), h(N, "class", "footer"), h(o, "class", "chart-container svelte-1a10khq"), ke(() => (
        /*main_elementresize_handler*/
        e[3].call(o)
      ));
    },
    m(_, U) {
      ee(t, _, U), A(_, n, U), ee(a, _, U), A(_, r, U), A(_, o, U), E(o, i), E(i, l), E(i, s), E(i, u), E(i, c), M && M.m(i, null), E(o, f), ~d && P[d].m(o, null), E(o, y), E(o, N), E(N, p), D = Oa(
        o,
        /*main_elementresize_handler*/
        e[3].bind(o)
      ), w = !0;
    },
    p: q,
    i(_) {
      w || (F(t.$$.fragment, _), F(a.$$.fragment, _), F(g), w = !0);
    },
    o(_) {
      V(t.$$.fragment, _), V(a.$$.fragment, _), V(g), w = !1;
    },
    d(_) {
      te(t, _), _ && R(n), te(a, _), _ && R(r), _ && R(o), M && M.d(), ~d && P[d].d(), D();
    }
  };
}
function ad(e, t, n) {
  const r = new URLSearchParams(window.location.search).get("chart") || "messages-forwarded", o = {
    "messages-forwarded": {
      title: "An uptick in messaging",
      subtitle: "The daily number of messages forwarded two or more times, showing a peak around the Ram Temple inauguration.",
      footer: `
      Note: This analysis is based on messages from 20 WhatsApp groups observed by Digital Witness Lab and Rest of World.
      `
    },
    "messages-ram-mentions": {
      title: "A focus on the Ram Temple",
      subtitle: "The daily breakdown of messages forwarded two or more times, showing the proportion related to the Ram Temple.",
      footer: `
      Note: Some messages that were missing media or were not retrievable during the analysis are labeled “unknown.”
      `
    },
    groups: {
      title: "How the BJP organizes its WhatsApp machine",
      subtitle: "In Mandi, the BJP creates WhatsApp groups based on factors including geography and identity characteristics, with some groups covering a whole district and others aimed at a single voting booth. This breakdown shows the geographical hierarchy of groups observed by Digital Witness Lab and Rest of World.",
      footer: `
      Notes: This visualization includes groups observed by Rest of World in five WhatsApp Communities created by the BJP. Geographic groups and constituency-level groups were labeled based on their names. Third-party groups were labeled as such based on interviews with BJP workers.
      `
    },
    error: { title: "", subtitle: "", footer: "" }
  }, i = o[r] || o.error;
  let l;
  function s() {
    l = this.clientWidth, n(0, l);
  }
  return [l, r, i, s];
}
class rd extends ie {
  constructor(t) {
    super(), re(this, t, ad, nd, ae, {});
  }
}
new rd({
  target: document.getElementById("app")
});
