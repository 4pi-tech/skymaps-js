import { defineComponent as Uc, onMounted as Hc, openBlock as ne, createElementBlock as ee, createCommentVNode as xe, pushScopeId as Bc, popScopeId as Yc, createElementVNode as Qc } from "vue";
import Vc from "axios";
import { strFromU8 as Zc, decompressSync as Wc } from "fflate";
import { DEG2RAD as on, juliandays as Xc, coordinates as $c } from "aa-js";
var p = {
  version: "3.5.17"
}, Ss = [].slice, Yt = function(t) {
  return Ss.call(t);
}, dt = window.document;
function ks(t) {
  return t && (t.ownerDocument || t.document || t).documentElement;
}
function yn(t) {
  return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
}
if (dt)
  try {
    Yt(dt.documentElement.childNodes)[0].nodeType;
  } catch {
    Yt = function(n) {
      for (var e = n.length, r = new Array(e); e--; )
        r[e] = n[e];
      return r;
    };
  }
Date.now || (Date.now = function() {
  return +/* @__PURE__ */ new Date();
});
if (dt)
  try {
    dt.createElement("DIV").style.setProperty("opacity", 0, "");
  } catch {
    var Se = (void 0).Element.prototype, Kc = Se.setAttribute, Jc = Se.setAttributeNS, Ao = (void 0).CSSStyleDeclaration.prototype, tf = Ao.setProperty;
    Se.setAttribute = function(n, e) {
      Kc.call(this, n, e + "");
    }, Se.setAttributeNS = function(n, e, r) {
      Jc.call(this, n, e, r + "");
    }, Ao.setProperty = function(n, e, r) {
      tf.call(this, n, e + "", r);
    };
  }
p.ascending = Jn;
function Jn(t, n) {
  return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
p.descending = function(t, n) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
};
p.min = function(t, n) {
  var e = -1, r = t.length, a, i;
  if (arguments.length === 1) {
    for (; ++e < r; )
      if ((i = t[e]) != null && i >= i) {
        a = i;
        break;
      }
    for (; ++e < r; )
      (i = t[e]) != null && a > i && (a = i);
  } else {
    for (; ++e < r; )
      if ((i = n.call(t, t[e], e)) != null && i >= i) {
        a = i;
        break;
      }
    for (; ++e < r; )
      (i = n.call(t, t[e], e)) != null && a > i && (a = i);
  }
  return a;
};
p.max = function(t, n) {
  var e = -1, r = t.length, a, i;
  if (arguments.length === 1) {
    for (; ++e < r; )
      if ((i = t[e]) != null && i >= i) {
        a = i;
        break;
      }
    for (; ++e < r; )
      (i = t[e]) != null && i > a && (a = i);
  } else {
    for (; ++e < r; )
      if ((i = n.call(t, t[e], e)) != null && i >= i) {
        a = i;
        break;
      }
    for (; ++e < r; )
      (i = n.call(t, t[e], e)) != null && i > a && (a = i);
  }
  return a;
};
p.extent = function(t, n) {
  var e = -1, r = t.length, a, i, u;
  if (arguments.length === 1) {
    for (; ++e < r; )
      if ((i = t[e]) != null && i >= i) {
        a = u = i;
        break;
      }
    for (; ++e < r; )
      (i = t[e]) != null && (a > i && (a = i), u < i && (u = i));
  } else {
    for (; ++e < r; )
      if ((i = n.call(t, t[e], e)) != null && i >= i) {
        a = u = i;
        break;
      }
    for (; ++e < r; )
      (i = n.call(t, t[e], e)) != null && (a > i && (a = i), u < i && (u = i));
  }
  return [a, u];
};
function An(t) {
  return t === null ? NaN : +t;
}
function Kt(t) {
  return !isNaN(t);
}
p.sum = function(t, n) {
  var e = 0, r = t.length, a, i = -1;
  if (arguments.length === 1)
    for (; ++i < r; )
      Kt(a = +t[i]) && (e += a);
  else
    for (; ++i < r; )
      Kt(a = +n.call(t, t[i], i)) && (e += a);
  return e;
};
p.mean = function(t, n) {
  var e = 0, r = t.length, a, i = -1, u = r;
  if (arguments.length === 1)
    for (; ++i < r; )
      Kt(a = An(t[i])) ? e += a : --u;
  else
    for (; ++i < r; )
      Kt(a = An(n.call(t, t[i], i))) ? e += a : --u;
  if (u)
    return e / u;
};
p.quantile = function(t, n) {
  var e = (t.length - 1) * n + 1, r = Math.floor(e), a = +t[r - 1], i = e - r;
  return i ? a + i * (t[r] - a) : a;
};
p.median = function(t, n) {
  var e = [], r = t.length, a, i = -1;
  if (arguments.length === 1)
    for (; ++i < r; )
      Kt(a = An(t[i])) && e.push(a);
  else
    for (; ++i < r; )
      Kt(a = An(n.call(t, t[i], i))) && e.push(a);
  if (e.length)
    return p.quantile(e.sort(Jn), 0.5);
};
p.variance = function(t, n) {
  var e = t.length, r = 0, a, i, u = 0, o = -1, s = 0;
  if (arguments.length === 1)
    for (; ++o < e; )
      Kt(a = An(t[o])) && (i = a - r, r += i / ++s, u += i * (a - r));
  else
    for (; ++o < e; )
      Kt(a = An(n.call(t, t[o], o))) && (i = a - r, r += i / ++s, u += i * (a - r));
  if (s > 1)
    return u / (s - 1);
};
p.deviation = function() {
  var t = p.variance.apply(this, arguments);
  return t && Math.sqrt(t);
};
function Ps(t) {
  return {
    left: function(n, e, r, a) {
      for (arguments.length < 3 && (r = 0), arguments.length < 4 && (a = n.length); r < a; ) {
        var i = r + a >>> 1;
        t(n[i], e) < 0 ? r = i + 1 : a = i;
      }
      return r;
    },
    right: function(n, e, r, a) {
      for (arguments.length < 3 && (r = 0), arguments.length < 4 && (a = n.length); r < a; ) {
        var i = r + a >>> 1;
        t(n[i], e) > 0 ? a = i : r = i + 1;
      }
      return r;
    }
  };
}
var Es = Ps(Jn);
p.bisectLeft = Es.left;
p.bisect = p.bisectRight = Es.right;
p.bisector = function(t) {
  return Ps(t.length === 1 ? function(n, e) {
    return Jn(t(n), e);
  } : t);
};
p.shuffle = function(t, n, e) {
  (r = arguments.length) < 3 && (e = t.length, r < 2 && (n = 0));
  for (var r = e - n, a, i; r; )
    i = Math.random() * r-- | 0, a = t[r + n], t[r + n] = t[i + n], t[i + n] = a;
  return t;
};
p.permute = function(t, n) {
  for (var e = n.length, r = new Array(e); e--; )
    r[e] = t[n[e]];
  return r;
};
p.pairs = function(t) {
  for (var n = 0, e = t.length - 1, r = t[0], a = new Array(e < 0 ? 0 : e); n < e; )
    a[n] = [r, r = t[++n]];
  return a;
};
p.transpose = function(t) {
  if (!(i = t.length))
    return [];
  for (var n = -1, e = p.min(t, nf), r = new Array(e); ++n < e; )
    for (var a = -1, i, u = r[n] = new Array(i); ++a < i; )
      u[a] = t[a][n];
  return r;
};
function nf(t) {
  return t.length;
}
p.zip = function() {
  return p.transpose(arguments);
};
p.keys = function(t) {
  var n = [];
  for (var e in t)
    n.push(e);
  return n;
};
p.values = function(t) {
  var n = [];
  for (var e in t)
    n.push(t[e]);
  return n;
};
p.entries = function(t) {
  var n = [];
  for (var e in t)
    n.push({
      key: e,
      value: t[e]
    });
  return n;
};
p.merge = function(t) {
  for (var n = t.length, e, r = -1, a = 0, i, u; ++r < n; )
    a += t[r].length;
  for (i = new Array(a); --n >= 0; )
    for (u = t[n], e = u.length; --e >= 0; )
      i[--a] = u[e];
  return i;
};
var Q = Math.abs;
p.range = function(t, n, e) {
  if (arguments.length < 3 && (e = 1, arguments.length < 2 && (n = t, t = 0)), (n - t) / e === 1 / 0)
    throw new Error("infinite range");
  var r = [], a = ef(Q(e)), i = -1, u;
  if (t *= a, n *= a, e *= a, e < 0)
    for (; (u = t + e * ++i) > n; )
      r.push(u / a);
  else
    for (; (u = t + e * ++i) < n; )
      r.push(u / a);
  return r;
};
function ef(t) {
  for (var n = 1; t * n % 1; )
    n *= 10;
  return n;
}
function zs(t, n) {
  for (var e in n)
    Object.defineProperty(t.prototype, e, {
      value: n[e],
      enumerable: !1
    });
}
p.map = function(t, n) {
  var e = new Jt();
  if (t instanceof Jt)
    t.forEach(function(o, s) {
      e.set(o, s);
    });
  else if (Array.isArray(t)) {
    var r = -1, a = t.length, i;
    if (arguments.length === 1)
      for (; ++r < a; )
        e.set(r, t[r]);
    else
      for (; ++r < a; )
        e.set(n.call(t, i = t[r], r), i);
  } else
    for (var u in t)
      e.set(u, t[u]);
  return e;
};
function Jt() {
  this._ = /* @__PURE__ */ Object.create(null);
}
var rf = "__proto__", ba = "\0";
zs(Jt, {
  has: As,
  get: function(t) {
    return this._[pe(t)];
  },
  set: function(t, n) {
    return this._[pe(t)] = n;
  },
  remove: qs,
  keys: Ns,
  values: function() {
    var t = [];
    for (var n in this._)
      t.push(this._[n]);
    return t;
  },
  entries: function() {
    var t = [];
    for (var n in this._)
      t.push({
        key: nr(n),
        value: this._[n]
      });
    return t;
  },
  size: Ts,
  empty: Ls,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, nr(n), this._[n]);
  }
});
function pe(t) {
  return (t += "") === rf || t[0] === ba ? ba + t : t;
}
function nr(t) {
  return (t += "")[0] === ba ? t.slice(1) : t;
}
function As(t) {
  return pe(t) in this._;
}
function qs(t) {
  return (t = pe(t)) in this._ && delete this._[t];
}
function Ns() {
  var t = [];
  for (var n in this._)
    t.push(nr(n));
  return t;
}
function Ts() {
  var t = 0;
  for (var n in this._)
    ++t;
  return t;
}
function Ls() {
  for (var t in this._)
    return !1;
  return !0;
}
p.nest = function() {
  var t = {}, n = [], e = [], r, a;
  function i(o, s, l) {
    if (l >= n.length)
      return a ? a.call(t, s) : r ? s.sort(r) : s;
    for (var c = -1, f = s.length, h = n[l++], g, M, d, v = new Jt(), m; ++c < f; )
      (m = v.get(g = h(M = s[c]))) ? m.push(M) : v.set(g, [M]);
    return o ? (M = o(), d = function(b, y) {
      M.set(b, i(o, y, l));
    }) : (M = {}, d = function(b, y) {
      M[b] = i(o, y, l);
    }), v.forEach(d), M;
  }
  function u(o, s) {
    if (s >= n.length)
      return o;
    var l = [], c = e[s++];
    return o.forEach(function(f, h) {
      l.push({
        key: f,
        values: u(h, s)
      });
    }), c ? l.sort(function(f, h) {
      return c(f.key, h.key);
    }) : l;
  }
  return t.map = function(o, s) {
    return i(s, o, 0);
  }, t.entries = function(o) {
    return u(i(p.map, o, 0), 0);
  }, t.key = function(o) {
    return n.push(o), t;
  }, t.sortKeys = function(o) {
    return e[n.length - 1] = o, t;
  }, t.sortValues = function(o) {
    return r = o, t;
  }, t.rollup = function(o) {
    return a = o, t;
  }, t;
};
p.set = function(t) {
  var n = new Ni();
  if (t)
    for (var e = 0, r = t.length; e < r; ++e)
      n.add(t[e]);
  return n;
};
function Ni() {
  this._ = /* @__PURE__ */ Object.create(null);
}
zs(Ni, {
  has: As,
  add: function(t) {
    return this._[pe(t += "")] = !0, t;
  },
  remove: qs,
  values: Ns,
  size: Ts,
  empty: Ls,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, nr(n));
  }
});
p.behavior = {};
function ot(t) {
  return t;
}
p.rebind = function(t, n) {
  for (var e = 1, r = arguments.length, a; ++e < r; )
    t[a = arguments[e]] = af(t, n, n[a]);
  return t;
};
function af(t, n, e) {
  return function() {
    var r = e.apply(n, arguments);
    return r === n ? t : r;
  };
}
function Ti(t, n) {
  if (n in t)
    return n;
  n = n.charAt(0).toUpperCase() + n.slice(1);
  for (var e = 0, r = qo.length; e < r; ++e) {
    var a = qo[e] + n;
    if (a in t)
      return a;
  }
}
var qo = ["webkit", "ms", "moz", "Moz", "o", "O"];
function at() {
}
p.dispatch = function() {
  for (var t = new Li(), n = -1, e = arguments.length; ++n < e; )
    t[arguments[n]] = Ds(t);
  return t;
};
function Li() {
}
Li.prototype.on = function(t, n) {
  var e = t.indexOf("."), r = "";
  if (e >= 0 && (r = t.slice(e + 1), t = t.slice(0, e)), t)
    return arguments.length < 2 ? this[t].on(r) : this[t].on(r, n);
  if (arguments.length === 2) {
    if (n == null)
      for (t in this)
        this.hasOwnProperty(t) && this[t].on(r, null);
    return this;
  }
};
function Ds(t) {
  var n = [], e = new Jt();
  function r() {
    for (var a = n, i = -1, u = a.length, o; ++i < u; )
      (o = a[i].on) && o.apply(this, arguments);
    return t;
  }
  return r.on = function(a, i) {
    var u = e.get(a), o;
    return arguments.length < 2 ? u && u.on : (u && (u.on = null, n = n.slice(0, o = n.indexOf(u)).concat(n.slice(o + 1)), e.remove(a)), i && n.push(e.set(a, {
      on: i
    })), t);
  }, r;
}
p.event = null;
function un() {
  p.event.preventDefault();
}
function Di() {
  for (var t = p.event, n; n = t.sourceEvent; )
    t = n;
  return t;
}
function Ci(t) {
  for (var n = new Li(), e = 0, r = arguments.length; ++e < r; )
    n[arguments[e]] = Ds(n);
  return n.of = function(a, i) {
    return function(u) {
      try {
        var o = u.sourceEvent = p.event;
        u.target = t, p.event = u, n[u.type].apply(a, i);
      } finally {
        p.event = o;
      }
    };
  }, n;
}
p.requote = function(t) {
  return t.replace(of, "\\$&");
};
var of = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Nr = {}.__proto__ ? function(t, n) {
  t.__proto__ = n;
} : function(t, n) {
  for (var e in n)
    t[e] = n[e];
};
function hn(t) {
  return Nr(t, $), t;
}
var Ri = function(t, n) {
  return n.querySelector(t);
}, Ii = function(t, n) {
  return n.querySelectorAll(t);
}, er = function(t, n) {
  var e = t.matches || t[Ti(t, "matchesSelector")];
  return er = function(r, a) {
    return e.call(r, a);
  }, er(t, n);
};
typeof Sizzle == "function" && (Ri = function(t, n) {
  return Sizzle(t, n)[0] || null;
}, Ii = Sizzle, er = Sizzle.matchesSelector);
p.selection = function() {
  return p.select(dt.documentElement);
};
var $ = p.selection.prototype = [];
$.select = function(t) {
  var n = [], e, r, a, i;
  t = ji(t);
  for (var u = -1, o = this.length; ++u < o; ) {
    n.push(e = []), e.parentNode = (a = this[u]).parentNode;
    for (var s = -1, l = a.length; ++s < l; )
      (i = a[s]) ? (e.push(r = t.call(i, i.__data__, s, u)), r && "__data__" in i && (r.__data__ = i.__data__)) : e.push(null);
  }
  return hn(n);
};
function ji(t) {
  return typeof t == "function" ? t : function() {
    return Ri(t, this);
  };
}
$.selectAll = function(t) {
  var n = [], e, r;
  t = Cs(t);
  for (var a = -1, i = this.length; ++a < i; )
    for (var u = this[a], o = -1, s = u.length; ++o < s; )
      (r = u[o]) && (n.push(e = Yt(t.call(r, r.__data__, o, a))), e.parentNode = r);
  return hn(n);
};
function Cs(t) {
  return typeof t == "function" ? t : function() {
    return Ii(t, this);
  };
}
var xa = "http://www.w3.org/1999/xhtml", Hr = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: xa,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
p.ns = {
  prefix: Hr,
  qualify: function(t) {
    var n = t.indexOf(":"), e = t;
    return n >= 0 && (e = t.slice(0, n)) !== "xmlns" && (t = t.slice(n + 1)), Hr.hasOwnProperty(e) ? {
      space: Hr[e],
      local: t
    } : t;
  }
};
$.attr = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node();
      return t = p.ns.qualify(t), t.local ? e.getAttributeNS(t.space, t.local) : e.getAttribute(t);
    }
    for (n in t)
      this.each(No(n, t[n]));
    return this;
  }
  return this.each(No(t, n));
};
function No(t, n) {
  t = p.ns.qualify(t);
  function e() {
    this.removeAttribute(t);
  }
  function r() {
    this.removeAttributeNS(t.space, t.local);
  }
  function a() {
    this.setAttribute(t, n);
  }
  function i() {
    this.setAttributeNS(t.space, t.local, n);
  }
  function u() {
    var s = n.apply(this, arguments);
    s == null ? this.removeAttribute(t) : this.setAttribute(t, s);
  }
  function o() {
    var s = n.apply(this, arguments);
    s == null ? this.removeAttributeNS(t.space, t.local) : this.setAttributeNS(t.space, t.local, s);
  }
  return n == null ? t.local ? r : e : typeof n == "function" ? t.local ? o : u : t.local ? i : a;
}
function To(t) {
  return t.trim().replace(/\s+/g, " ");
}
$.classed = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node(), r = (t = Is(t)).length, a = -1;
      if (n = e.classList) {
        for (; ++a < r; )
          if (!n.contains(t[a]))
            return !1;
      } else
        for (n = e.getAttribute("class"); ++a < r; )
          if (!Rs(t[a]).test(n))
            return !1;
      return !0;
    }
    for (n in t)
      this.each(Lo(n, t[n]));
    return this;
  }
  return this.each(Lo(t, n));
};
function Rs(t) {
  return new RegExp("(?:^|\\s+)" + p.requote(t) + "(?:\\s+|$)", "g");
}
function Is(t) {
  return (t + "").trim().split(/^|\s+/);
}
function Lo(t, n) {
  t = Is(t).map(uf);
  var e = t.length;
  function r() {
    for (var i = -1; ++i < e; )
      t[i](this, n);
  }
  function a() {
    for (var i = -1, u = n.apply(this, arguments); ++i < e; )
      t[i](this, u);
  }
  return typeof n == "function" ? a : r;
}
function uf(t) {
  var n = Rs(t);
  return function(e, r) {
    if (a = e.classList)
      return r ? a.add(t) : a.remove(t);
    var a = e.getAttribute("class") || "";
    r ? (n.lastIndex = 0, n.test(a) || e.setAttribute("class", To(a + " " + t))) : e.setAttribute("class", To(a.replace(n, " ")));
  };
}
$.style = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = "");
      for (e in t)
        this.each(Do(e, t[e], n));
      return this;
    }
    if (r < 2) {
      var a = this.node();
      return yn(a).getComputedStyle(a, null).getPropertyValue(t);
    }
    e = "";
  }
  return this.each(Do(t, n, e));
};
function Do(t, n, e) {
  function r() {
    this.style.removeProperty(t);
  }
  function a() {
    this.style.setProperty(t, n, e);
  }
  function i() {
    var u = n.apply(this, arguments);
    u == null ? this.style.removeProperty(t) : this.style.setProperty(t, u, e);
  }
  return n == null ? r : typeof n == "function" ? i : a;
}
$.property = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string")
      return this.node()[t];
    for (n in t)
      this.each(Co(n, t[n]));
    return this;
  }
  return this.each(Co(t, n));
};
function Co(t, n) {
  function e() {
    delete this[t];
  }
  function r() {
    this[t] = n;
  }
  function a() {
    var i = n.apply(this, arguments);
    i == null ? delete this[t] : this[t] = i;
  }
  return n == null ? e : typeof n == "function" ? a : r;
}
$.text = function(t) {
  return arguments.length ? this.each(typeof t == "function" ? function() {
    var n = t.apply(this, arguments);
    this.textContent = n ?? "";
  } : t == null ? function() {
    this.textContent = "";
  } : function() {
    this.textContent = t;
  }) : this.node().textContent;
};
$.html = function(t) {
  return arguments.length ? this.each(typeof t == "function" ? function() {
    var n = t.apply(this, arguments);
    this.innerHTML = n ?? "";
  } : t == null ? function() {
    this.innerHTML = "";
  } : function() {
    this.innerHTML = t;
  }) : this.node().innerHTML;
};
$.append = function(t) {
  return t = js(t), this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
};
function js(t) {
  function n() {
    var r = this.ownerDocument, a = this.namespaceURI;
    return a === xa && r.documentElement.namespaceURI === xa ? r.createElement(t) : r.createElementNS(a, t);
  }
  function e() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  }
  return typeof t == "function" ? t : (t = p.ns.qualify(t)).local ? e : n;
}
$.insert = function(t, n) {
  return t = js(t), n = ji(n), this.select(function() {
    return this.insertBefore(t.apply(this, arguments), n.apply(this, arguments) || null);
  });
};
$.remove = function() {
  return this.each(sf);
};
function sf() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
$.data = function(t, n) {
  var e = -1, r = this.length, a, i;
  if (!arguments.length) {
    for (t = new Array(r = (a = this[0]).length); ++e < r; )
      (i = a[e]) && (t[e] = i.__data__);
    return t;
  }
  function u(c, f) {
    var h, g = c.length, M = f.length, d = Math.min(g, M), v = new Array(M), m = new Array(M), b = new Array(g), y, x;
    if (n) {
      var P = new Jt(), _ = new Array(g), w;
      for (h = -1; ++h < g; )
        (y = c[h]) && (P.has(w = n.call(y, y.__data__, h)) ? b[h] = y : P.set(w, y), _[h] = w);
      for (h = -1; ++h < M; )
        (y = P.get(w = n.call(f, x = f[h], h))) ? y !== !0 && (v[h] = y, y.__data__ = x) : m[h] = Br(x), P.set(w, !0);
      for (h = -1; ++h < g; )
        h in _ && P.get(_[h]) !== !0 && (b[h] = c[h]);
    } else {
      for (h = -1; ++h < d; )
        y = c[h], x = f[h], y ? (y.__data__ = x, v[h] = y) : m[h] = Br(x);
      for (; h < M; ++h)
        m[h] = Br(f[h]);
      for (; h < g; ++h)
        b[h] = c[h];
    }
    m.update = v, m.parentNode = v.parentNode = b.parentNode = c.parentNode, o.push(m), s.push(v), l.push(b);
  }
  var o = Fs([]), s = hn([]), l = hn([]);
  if (typeof t == "function")
    for (; ++e < r; )
      u(a = this[e], t.call(a, a.parentNode.__data__, e));
  else
    for (; ++e < r; )
      u(a = this[e], t);
  return s.enter = function() {
    return o;
  }, s.exit = function() {
    return l;
  }, s;
};
function Br(t) {
  return {
    __data__: t
  };
}
$.datum = function(t) {
  return arguments.length ? this.property("__data__", t) : this.property("__data__");
};
$.filter = function(t) {
  var n = [], e, r, a;
  typeof t != "function" && (t = Os(t));
  for (var i = 0, u = this.length; i < u; i++) {
    n.push(e = []), e.parentNode = (r = this[i]).parentNode;
    for (var o = 0, s = r.length; o < s; o++)
      (a = r[o]) && t.call(a, a.__data__, o, i) && e.push(a);
  }
  return hn(n);
};
function Os(t) {
  return function() {
    return er(this, t);
  };
}
$.order = function() {
  for (var t = -1, n = this.length; ++t < n; )
    for (var e = this[t], r = e.length - 1, a = e[r], i; --r >= 0; )
      (i = e[r]) && (a && a !== i.nextSibling && a.parentNode.insertBefore(i, a), a = i);
  return this;
};
$.sort = function(t) {
  t = lf.apply(this, arguments);
  for (var n = -1, e = this.length; ++n < e; )
    this[n].sort(t);
  return this.order();
};
function lf(t) {
  return arguments.length || (t = Jn), function(n, e) {
    return n && e ? t(n.__data__, e.__data__) : !n - !e;
  };
}
$.each = function(t) {
  return tn(this, function(n, e, r) {
    t.call(n, n.__data__, e, r);
  });
};
function tn(t, n) {
  for (var e = 0, r = t.length; e < r; e++)
    for (var a = t[e], i = 0, u = a.length, o; i < u; i++)
      (o = a[i]) && n(o, i, e);
  return t;
}
$.call = function(t) {
  var n = Yt(arguments);
  return t.apply(n[0] = this, n), this;
};
$.empty = function() {
  return !this.node();
};
$.node = function() {
  for (var t = 0, n = this.length; t < n; t++)
    for (var e = this[t], r = 0, a = e.length; r < a; r++) {
      var i = e[r];
      if (i)
        return i;
    }
  return null;
};
$.size = function() {
  var t = 0;
  return tn(this, function() {
    ++t;
  }), t;
};
function Fs(t) {
  return Nr(t, en), t;
}
var en = [];
p.selection.enter = Fs;
p.selection.enter.prototype = en;
en.append = $.append;
en.empty = $.empty;
en.node = $.node;
en.call = $.call;
en.size = $.size;
en.select = function(t) {
  for (var n = [], e, r, a, i, u, o = -1, s = this.length; ++o < s; ) {
    a = (i = this[o]).update, n.push(e = []), e.parentNode = i.parentNode;
    for (var l = -1, c = i.length; ++l < c; )
      (u = i[l]) ? (e.push(a[l] = r = t.call(i.parentNode, u.__data__, l, o)), r.__data__ = u.__data__) : e.push(null);
  }
  return hn(n);
};
en.insert = function(t, n) {
  return arguments.length < 2 && (n = cf(this)), $.insert.call(this, t, n);
};
function cf(t) {
  var n, e;
  return function(r, a, i) {
    var u = t[i].update, o = u.length, s;
    for (i != e && (e = i, n = 0), a >= n && (n = a + 1); !(s = u[n]) && ++n < o; )
      return s;
  };
}
p.select = function(t) {
  var n;
  return typeof t == "string" ? (n = [Ri(t, dt)], n.parentNode = dt.documentElement) : (n = [t], n.parentNode = ks(t)), hn([n]);
};
p.selectAll = function(t) {
  var n;
  return typeof t == "string" ? (n = Yt(Ii(t, dt)), n.parentNode = dt.documentElement) : (n = Yt(t), n.parentNode = null), hn([n]);
};
$.on = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = !1);
      for (e in t)
        this.each(Ro(e, t[e], n));
      return this;
    }
    if (r < 2)
      return (r = this.node()["__on" + t]) && r._;
    e = !1;
  }
  return this.each(Ro(t, n, e));
};
function Ro(t, n, e) {
  var r = "__on" + t, a = t.indexOf("."), i = Gs;
  a > 0 && (t = t.slice(0, a));
  var u = Sa.get(t);
  u && (t = u, i = ff);
  function o() {
    var c = this[r];
    c && (this.removeEventListener(t, c, c.$), delete this[r]);
  }
  function s() {
    var c = i(n, Yt(arguments));
    o.call(this), this.addEventListener(t, this[r] = c, c.$ = e), c._ = n;
  }
  function l() {
    var c = new RegExp("^__on([^.]+)" + p.requote(t) + "$"), f;
    for (var h in this)
      if (f = h.match(c)) {
        var g = this[h];
        this.removeEventListener(f[1], g, g.$), delete this[h];
      }
  }
  return a ? n ? s : o : n ? at : l;
}
var Sa = p.map({
  mouseenter: "mouseover",
  mouseleave: "mouseout"
});
dt && Sa.forEach(function(t) {
  "on" + t in dt && Sa.remove(t);
});
function Gs(t, n) {
  return function(e) {
    var r = p.event;
    p.event = e, n[0] = this.__data__;
    try {
      t.apply(this, n);
    } finally {
      p.event = r;
    }
  };
}
function ff(t, n) {
  var e = Gs(t, n);
  return function(r) {
    var a = this, i = r.relatedTarget;
    (!i || i !== a && !(i.compareDocumentPosition(a) & 8)) && e.call(a, r);
  };
}
var xn, hf = 0;
function rr(t) {
  var n = ".dragsuppress-" + ++hf, e = "click" + n, r = p.select(yn(t)).on("touchmove" + n, un).on("dragstart" + n, un).on("selectstart" + n, un);
  if (xn == null && (xn = "onselectstart" in t ? !1 : Ti(t.style, "userSelect")), xn) {
    var a = ks(t).style, i = a[xn];
    a[xn] = "none";
  }
  return function(u) {
    if (r.on(n, null), xn && (a[xn] = i), u) {
      var o = function() {
        r.on(e, null);
      };
      r.on(e, function() {
        un(), o();
      }, !0), setTimeout(o, 0);
    }
  };
}
p.mouse = function(t) {
  return Oi(t, Di());
};
var Yr = window.navigator && /WebKit/.test(window.navigator.userAgent) ? -1 : 0;
function Oi(t, n) {
  n.changedTouches && (n = n.changedTouches[0]);
  var e = t.ownerSVGElement || t;
  if (e.createSVGPoint) {
    var r = e.createSVGPoint();
    if (Yr < 0) {
      var a = yn(t);
      if (a.scrollX || a.scrollY) {
        e = p.select("body").append("svg").style({
          position: "absolute",
          top: 0,
          left: 0,
          margin: 0,
          padding: 0,
          border: "none"
        }, "important");
        var i = e[0][0].getScreenCTM();
        Yr = !(i.f || i.e), e.remove();
      }
    }
    return Yr ? (r.x = n.pageX, r.y = n.pageY) : (r.x = n.clientX, r.y = n.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
  }
  var u = t.getBoundingClientRect();
  return [n.clientX - u.left - t.clientLeft, n.clientY - u.top - t.clientTop];
}
p.touch = function(t, n, e) {
  if (arguments.length < 3 && (e = n, n = Di().changedTouches), n) {
    for (var r = 0, a = n.length, i; r < a; ++r)
      if ((i = n[r]).identifier === e)
        return Oi(t, i);
  }
};
p.behavior.drag = function() {
  var t = Ci(a, "drag", "dragstart", "dragend"), n = null, e = i(at, p.mouse, yn, "mousemove", "mouseup"), r = i(gf, p.touch, ot, "touchmove", "touchend");
  function a() {
    this.on("mousedown.drag", e).on("touchstart.drag", r);
  }
  function i(u, o, s, l, c) {
    return function() {
      var f = this, h = p.event.target.correspondingElement || p.event.target, g = f.parentNode, M = t.of(f, arguments), d = 0, v = u(), m = ".drag" + (v == null ? "" : "-" + v), b, y = p.select(s(h)).on(l + m, _).on(c + m, w), x = rr(h), P = o(g, v);
      n ? (b = n.apply(f, arguments), b = [b.x - P[0], b.y - P[1]]) : b = [0, 0], M({
        type: "dragstart"
      });
      function _() {
        var S = o(g, v), z, T;
        S && (z = S[0] - P[0], T = S[1] - P[1], d |= z | T, P = S, M({
          type: "drag",
          x: S[0] + b[0],
          y: S[1] + b[1],
          dx: z,
          dy: T
        }));
      }
      function w() {
        o(g, v) && (y.on(l + m, null).on(c + m, null), x(d), M({
          type: "dragend"
        }));
      }
    };
  }
  return a.origin = function(u) {
    return arguments.length ? (n = u, a) : n;
  }, p.rebind(a, t, "on");
};
function gf() {
  return p.event.changedTouches[0].identifier;
}
p.touches = function(t, n) {
  return arguments.length < 2 && (n = Di().touches), n ? Yt(n).map(function(e) {
    var r = Oi(t, e);
    return r.identifier = e.identifier, r;
  }) : [];
};
var O = 1e-6, ar = O * O, V = Math.PI, zt = 2 * V, pf = zt - O, et = V / 2, Y = V / 180, nt = 180 / V;
function Us(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function ka(t, n, e) {
  return (n[0] - t[0]) * (e[1] - t[1]) - (n[1] - t[1]) * (e[0] - t[0]);
}
function Hs(t) {
  return t > 1 ? 0 : t < -1 ? V : Math.acos(t);
}
function gn(t) {
  return t > 1 ? et : t < -1 ? -et : Math.asin(t);
}
function df(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function Io(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function Mf(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
function jo(t) {
  return (t = Math.sin(t / 2)) * t;
}
var re = Math.SQRT2, Qr = 2, Oo = 4;
p.interpolateZoom = function(t, n) {
  var e = t[0], r = t[1], a = t[2], i = n[0], u = n[1], o = n[2], s = i - e, l = u - r, c = s * s + l * l, f, h;
  if (c < ar)
    h = Math.log(o / a) / re, f = function(b) {
      return [e + b * s, r + b * l, a * Math.exp(re * b * h)];
    };
  else {
    var g = Math.sqrt(c), M = (o * o - a * a + Oo * c) / (2 * a * Qr * g), d = (o * o - a * a - Oo * c) / (2 * o * Qr * g), v = Math.log(Math.sqrt(M * M + 1) - M), m = Math.log(Math.sqrt(d * d + 1) - d);
    h = (m - v) / re, f = function(b) {
      var y = b * h, x = Io(v), P = a / (Qr * g) * (x * Mf(re * y + v) - df(v));
      return [e + P * s, r + P * l, a * x / Io(re * y + v)];
    };
  }
  return f.duration = h * 1e3, f;
};
p.behavior.zoom = function() {
  var t = {
    x: 0,
    y: 0,
    k: 1
  }, n, e, r, a = [960, 500], i = Fo, u = 250, o = 0, s = "mousedown.zoom", l = "mousemove.zoom", c = "mouseup.zoom", f, h = "touchstart.zoom", g, M = Ci(y, "zoomstart", "zoom", "zoomend"), d, v, m, b;
  Vr || (Vr = "onwheel" in dt ? (ke = function() {
    return -p.event.deltaY * (p.event.deltaMode ? 120 : 1);
  }, "wheel") : "onmousewheel" in dt ? (ke = function() {
    return p.event.wheelDelta;
  }, "mousewheel") : (ke = function() {
    return -p.event.detail;
  }, "MozMousePixelScroll"));
  function y(N) {
    N.on(s, R).on(Vr + ".zoom", D).on("dblclick.zoom", C).on(h, A);
  }
  y.event = function(N) {
    N.each(function() {
      var I = M.of(this, arguments), F = t;
      zn ? p.select(this).transition().each("start.zoom", function() {
        t = this.__chart__ || {
          x: 0,
          y: 0,
          k: 1
        }, T(I);
      }).tween("zoom:zoom", function() {
        var H = a[0], B = a[1], X = e ? e[0] : H / 2, K = e ? e[1] : B / 2, ft = p.interpolateZoom([(X - t.x) / t.k, (K - t.y) / t.k, H / t.k], [(X - F.x) / F.k, (K - F.y) / F.k, H / F.k]);
        return function(Mt) {
          var ht = ft(Mt), yt = H / ht[2];
          this.__chart__ = t = {
            x: X - ht[0] * yt,
            y: K - ht[1] * yt,
            k: yt
          }, q(I);
        };
      }).each("interrupt.zoom", function() {
        L(I);
      }).each("end.zoom", function() {
        L(I);
      }) : (this.__chart__ = t, T(I), q(I), L(I));
    });
  }, y.translate = function(N) {
    return arguments.length ? (t = {
      x: +N[0],
      y: +N[1],
      k: t.k
    }, z(), y) : [t.x, t.y];
  }, y.scale = function(N) {
    return arguments.length ? (t = {
      x: t.x,
      y: t.y,
      k: null
    }, _(+N), z(), y) : t.k;
  }, y.scaleExtent = function(N) {
    return arguments.length ? (i = N == null ? Fo : [+N[0], +N[1]], y) : i;
  }, y.center = function(N) {
    return arguments.length ? (r = N && [+N[0], +N[1]], y) : r;
  }, y.size = function(N) {
    return arguments.length ? (a = N && [+N[0], +N[1]], y) : a;
  }, y.duration = function(N) {
    return arguments.length ? (u = +N, y) : u;
  }, y.x = function(N) {
    return arguments.length ? (v = N, d = N.copy(), t = {
      x: 0,
      y: 0,
      k: 1
    }, y) : v;
  }, y.y = function(N) {
    return arguments.length ? (b = N, m = N.copy(), t = {
      x: 0,
      y: 0,
      k: 1
    }, y) : b;
  };
  function x(N) {
    return [(N[0] - t.x) / t.k, (N[1] - t.y) / t.k];
  }
  function P(N) {
    return [N[0] * t.k + t.x, N[1] * t.k + t.y];
  }
  function _(N) {
    t.k = Math.max(i[0], Math.min(i[1], N));
  }
  function w(N, I) {
    I = P(I), t.x += N[0] - I[0], t.y += N[1] - I[1];
  }
  function S(N, I, F, H) {
    N.__chart__ = {
      x: t.x,
      y: t.y,
      k: t.k
    }, _(Math.pow(2, H)), w(e = I, F), N = p.select(N), u > 0 && (N = N.transition().duration(u)), N.call(y.event);
  }
  function z() {
    v && v.domain(d.range().map(function(N) {
      return (N - t.x) / t.k;
    }).map(d.invert)), b && b.domain(m.range().map(function(N) {
      return (N - t.y) / t.k;
    }).map(m.invert));
  }
  function T(N) {
    o++ || N({
      type: "zoomstart"
    });
  }
  function q(N) {
    z(), N({
      type: "zoom",
      scale: t.k,
      translate: [t.x, t.y]
    });
  }
  function L(N) {
    --o || (N({
      type: "zoomend"
    }), e = null);
  }
  function R() {
    var N = this, I = M.of(N, arguments), F = 0, H = p.select(yn(N)).on(l, K).on(c, ft), B = x(p.mouse(N)), X = rr(N);
    Xe.call(N), T(I);
    function K() {
      F = 1, w(p.mouse(N), B), q(I);
    }
    function ft() {
      H.on(l, null).on(c, null), X(F), L(I);
    }
  }
  function A() {
    var N = this, I = M.of(N, arguments), F = {}, H = 0, B, X = ".zoom-" + p.event.changedTouches[0].identifier, K = "touchmove" + X, ft = "touchend" + X, Mt = [], ht = p.select(N), yt = rr(N);
    _t(), T(I), ht.on(s, null).on(h, _t);
    function lt() {
      var Tt = p.touches(N);
      return B = t.k, Tt.forEach(function(ut) {
        ut.identifier in F && (F[ut.identifier] = x(ut));
      }), Tt;
    }
    function _t() {
      var Tt = p.event.target;
      p.select(Tt).on(K, wn).on(ft, Gc), Mt.push(Tt);
      for (var ut = p.event.changedTouches, At = 0, Ft = ut.length; At < Ft; ++At)
        F[ut[At].identifier] = null;
      var qt = lt(), In = Date.now();
      if (qt.length === 1) {
        if (In - g < 500) {
          var bn = qt[0];
          S(N, bn, F[bn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), un();
        }
        g = In;
      } else if (qt.length > 1) {
        var bn = qt[0], rn = qt[1], be = bn[0] - rn[0], zo = bn[1] - rn[1];
        H = be * be + zo * zo;
      }
    }
    function wn() {
      var Tt = p.touches(N), ut, At, Ft, qt;
      Xe.call(N);
      for (var In = 0, bn = Tt.length; In < bn; ++In, qt = null)
        if (Ft = Tt[In], qt = F[Ft.identifier]) {
          if (At)
            break;
          ut = Ft, At = qt;
        }
      if (qt) {
        var rn = (rn = Ft[0] - ut[0]) * rn + (rn = Ft[1] - ut[1]) * rn, be = H && Math.sqrt(rn / H);
        ut = [(ut[0] + Ft[0]) / 2, (ut[1] + Ft[1]) / 2], At = [(At[0] + qt[0]) / 2, (At[1] + qt[1]) / 2], _(be * B);
      }
      g = null, w(ut, At), q(I);
    }
    function Gc() {
      if (p.event.touches.length) {
        for (var Tt = p.event.changedTouches, ut = 0, At = Tt.length; ut < At; ++ut)
          delete F[Tt[ut].identifier];
        for (var Ft in F)
          return void lt();
      }
      p.selectAll(Mt).on(X, null), ht.on(s, R).on(h, A), yt(), L(I);
    }
  }
  function D() {
    var N = M.of(this, arguments);
    f ? clearTimeout(f) : (Xe.call(this), n = x(e = r || p.mouse(this)), T(N)), f = setTimeout(function() {
      f = null, L(N);
    }, 50), un(), _(Math.pow(2, ke() * 2e-3) * t.k), w(e, n), q(N);
  }
  function C() {
  }
  return p.rebind(y, M, "on");
};
var Fo = [0, 1 / 0], ke, Vr;
p.color = Dn;
function Dn() {
}
Dn.prototype.toString = function() {
  return this.rgb() + "";
};
p.hsl = Ut;
function Ut(t, n, e) {
  return this instanceof Ut ? (this.h = +t, this.s = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Ut ? new Ut(t.h, t.s, t.l) : Ws("" + t, Xs, Ut) : new Ut(t, n, e);
}
var Fi = Ut.prototype = new Dn();
Fi.brighter = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new Ut(this.h, this.s, this.l / t);
};
Fi.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new Ut(this.h, this.s, t * this.l);
};
Fi.rgb = function() {
  return Gi(this.h, this.s, this.l);
};
function Gi(t, n, e) {
  var r, a;
  t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, n = isNaN(n) || n < 0 ? 0 : n > 1 ? 1 : n, e = e < 0 ? 0 : e > 1 ? 1 : e, a = e <= 0.5 ? e * (1 + n) : e + n - e * n, r = 2 * e - a;
  function i(o) {
    return o > 360 ? o -= 360 : o < 0 && (o += 360), o < 60 ? r + (a - r) * o / 60 : o < 180 ? a : o < 240 ? r + (a - r) * (240 - o) / 60 : r;
  }
  function u(o) {
    return Math.round(i(o) * 255);
  }
  return new wt(u(t + 120), u(t), u(t - 120));
}
p.hcl = Dt;
function Dt(t, n, e) {
  return this instanceof Dt ? (this.h = +t, this.c = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Dt ? new Dt(t.h, t.c, t.l) : t instanceof Ct ? Go(t.l, t.a, t.b) : Go((t = $s((t = p.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Dt(t, n, e);
}
var Ui = Dt.prototype = new Dn();
Ui.brighter = function(t) {
  return new Dt(this.h, this.c, Math.min(100, this.l + Tr * (arguments.length ? t : 1)));
};
Ui.darker = function(t) {
  return new Dt(this.h, this.c, Math.max(0, this.l - Tr * (arguments.length ? t : 1)));
};
Ui.rgb = function() {
  return Hi(this.h, this.c, this.l).rgb();
};
function Hi(t, n, e) {
  return isNaN(t) && (t = 0), isNaN(n) && (n = 0), new Ct(e, Math.cos(t *= Y) * n, Math.sin(t) * n);
}
p.lab = Ct;
function Ct(t, n, e) {
  return this instanceof Ct ? (this.l = +t, this.a = +n, void (this.b = +e)) : arguments.length < 2 ? t instanceof Ct ? new Ct(t.l, t.a, t.b) : t instanceof Dt ? Hi(t.h, t.c, t.l) : $s((t = wt(t)).r, t.g, t.b) : new Ct(t, n, e);
}
var Tr = 18, Bs = 0.95047, Ys = 1, Qs = 1.08883, Bi = Ct.prototype = new Dn();
Bi.brighter = function(t) {
  return new Ct(Math.min(100, this.l + Tr * (arguments.length ? t : 1)), this.a, this.b);
};
Bi.darker = function(t) {
  return new Ct(Math.max(0, this.l - Tr * (arguments.length ? t : 1)), this.a, this.b);
};
Bi.rgb = function() {
  return Vs(this.l, this.a, this.b);
};
function Vs(t, n, e) {
  var r = (t + 16) / 116, a = r + n / 500, i = r - e / 200;
  return a = Zr(a) * Bs, r = Zr(r) * Ys, i = Zr(i) * Qs, new wt(Xr(3.2404542 * a - 1.5371385 * r - 0.4985314 * i), Xr(-0.969266 * a + 1.8760108 * r + 0.041556 * i), Xr(0.0556434 * a - 0.2040259 * r + 1.0572252 * i));
}
function Go(t, n, e) {
  return t > 0 ? new Dt(Math.atan2(e, n) * nt, Math.sqrt(n * n + e * e), t) : new Dt(NaN, NaN, t);
}
function Zr(t) {
  return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
}
function Wr(t) {
  return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
}
function Xr(t) {
  return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
}
p.rgb = wt;
function wt(t, n, e) {
  return this instanceof wt ? (this.r = ~~t, this.g = ~~n, void (this.b = ~~e)) : arguments.length < 2 ? t instanceof wt ? new wt(t.r, t.g, t.b) : Ws("" + t, wt, Gi) : new wt(t, n, e);
}
function Zs(t) {
  return new wt(t >> 16, t >> 8 & 255, t & 255);
}
function Lr(t) {
  return Zs(t) + "";
}
var Dr = wt.prototype = new Dn();
Dr.brighter = function(t) {
  t = Math.pow(0.7, arguments.length ? t : 1);
  var n = this.r, e = this.g, r = this.b, a = 30;
  return !n && !e && !r ? new wt(a, a, a) : (n && n < a && (n = a), e && e < a && (e = a), r && r < a && (r = a), new wt(Math.min(255, n / t), Math.min(255, e / t), Math.min(255, r / t)));
};
Dr.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new wt(t * this.r, t * this.g, t * this.b);
};
Dr.hsl = function() {
  return Xs(this.r, this.g, this.b);
};
Dr.toString = function() {
  return "#" + Fn(this.r) + Fn(this.g) + Fn(this.b);
};
function Fn(t) {
  return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
}
function Ws(t, n, e) {
  var r = 0, a = 0, i = 0, u, o, s;
  if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
    switch (o = u[2].split(","), u[1]) {
      case "hsl":
        return e(parseFloat(o[0]), parseFloat(o[1]) / 100, parseFloat(o[2]) / 100);
      case "rgb":
        return n(Kr(o[0]), Kr(o[1]), Kr(o[2]));
    }
  return (s = ir.get(t)) ? n(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, a = s & 240, a = a >> 4 | a, i = s & 15, i = i << 4 | i) : t.length === 7 && (r = (s & 16711680) >> 16, a = (s & 65280) >> 8, i = s & 255)), n(r, a, i));
}
function Xs(t, n, e) {
  var r = Math.min(t /= 255, n /= 255, e /= 255), a = Math.max(t, n, e), i = a - r, u, o, s = (a + r) / 2;
  return i ? (o = s < 0.5 ? i / (a + r) : i / (2 - a - r), t == a ? u = (n - e) / i + (n < e ? 6 : 0) : n == a ? u = (e - t) / i + 2 : u = (t - n) / i + 4, u *= 60) : (u = NaN, o = s > 0 && s < 1 ? 0 : u), new Ut(u, o, s);
}
function $s(t, n, e) {
  t = $r(t), n = $r(n), e = $r(e);
  var r = Wr((0.4124564 * t + 0.3575761 * n + 0.1804375 * e) / Bs), a = Wr((0.2126729 * t + 0.7151522 * n + 0.072175 * e) / Ys), i = Wr((0.0193339 * t + 0.119192 * n + 0.9503041 * e) / Qs);
  return Ct(116 * a - 16, 500 * (r - a), 200 * (a - i));
}
function $r(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function Kr(t) {
  var n = parseFloat(t);
  return t.charAt(t.length - 1) === "%" ? Math.round(n * 2.55) : n;
}
var ir = p.map({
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
});
ir.forEach(function(t, n) {
  ir.set(t, Zs(n));
});
function J(t) {
  return typeof t == "function" ? t : function() {
    return t;
  };
}
p.functor = J;
p.xhr = Yi(ot);
function Yi(t) {
  return function(n, e, r) {
    return arguments.length === 2 && typeof e == "function" && (r = e, e = null), Cr(n, e, t, r);
  };
}
function Cr(t, n, e, r) {
  var a = {}, i = p.dispatch("beforesend", "progress", "load", "error"), u = {}, o = new XMLHttpRequest(), s = null;
  window.XDomainRequest && !("withCredentials" in o) && /^(http(s)?:)?\/\//.test(t) && (o = new XDomainRequest()), "onload" in o ? o.onload = o.onerror = l : o.onreadystatechange = function() {
    o.readyState > 3 && l();
  };
  function l() {
    var c = o.status, f;
    if (!c && mf(o) || c >= 200 && c < 300 || c === 304) {
      try {
        f = e.call(a, o);
      } catch (h) {
        i.error.call(a, h);
        return;
      }
      i.load.call(a, f);
    } else
      i.error.call(a, o);
  }
  return o.onprogress = function(c) {
    var f = p.event;
    p.event = c;
    try {
      i.progress.call(a, o);
    } finally {
      p.event = f;
    }
  }, a.header = function(c, f) {
    return c = (c + "").toLowerCase(), arguments.length < 2 ? u[c] : (f == null ? delete u[c] : u[c] = f + "", a);
  }, a.mimeType = function(c) {
    return arguments.length ? (n = c == null ? null : c + "", a) : n;
  }, a.responseType = function(c) {
    return arguments.length ? (s = c, a) : s;
  }, a.response = function(c) {
    return e = c, a;
  }, ["get", "post"].forEach(function(c) {
    a[c] = function() {
      return a.send.apply(a, [c].concat(Yt(arguments)));
    };
  }), a.send = function(c, f, h) {
    if (arguments.length === 2 && typeof f == "function" && (h = f, f = null), o.open(c, t, !0), n != null && !("accept" in u) && (u.accept = n + ",*/*"), o.setRequestHeader)
      for (var g in u)
        o.setRequestHeader(g, u[g]);
    return n != null && o.overrideMimeType && o.overrideMimeType(n), s != null && (o.responseType = s), h != null && a.on("error", h).on("load", function(M) {
      h(null, M);
    }), i.beforesend.call(a, o), o.send(f ?? null), a;
  }, a.abort = function() {
    return o.abort(), a;
  }, p.rebind(a, i, "on"), r == null ? a : a.get(vf(r));
}
function vf(t) {
  return t.length === 1 ? function(n, e) {
    t(n == null ? e : null);
  } : t;
}
function mf(t) {
  var n = t.responseType;
  return n && n !== "text" ? t.response : t.responseText;
}
p.dsv = function(t, n) {
  var e = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
  function a(l, c, f) {
    arguments.length < 3 && (f = c, c = null);
    var h = Cr(l, n, c == null ? i : u(c), f);
    return h.row = function(g) {
      return arguments.length ? h.response((c = g) == null ? i : u(g)) : c;
    }, h;
  }
  function i(l) {
    return a.parse(l.responseText);
  }
  function u(l) {
    return function(c) {
      return a.parse(c.responseText, l);
    };
  }
  a.parse = function(l, c) {
    var f;
    return a.parseRows(l, function(h, g) {
      if (f)
        return f(h, g - 1);
      var M = new Function("d", "return {" + h.map(function(d, v) {
        return JSON.stringify(d) + ": d[" + v + "]";
      }).join(",") + "}");
      f = c ? function(d, v) {
        return c(M(d), v);
      } : M;
    });
  }, a.parseRows = function(l, c) {
    var f = {}, h = {}, g = [], M = l.length, d = 0, v = 0, m, b;
    function y() {
      if (d >= M)
        return h;
      if (b)
        return b = !1, f;
      var P = d;
      if (l.charCodeAt(P) === 34) {
        for (var _ = P; _++ < M; )
          if (l.charCodeAt(_) === 34) {
            if (l.charCodeAt(_ + 1) !== 34)
              break;
            ++_;
          }
        d = _ + 2;
        var w = l.charCodeAt(_ + 1);
        return w === 13 ? (b = !0, l.charCodeAt(_ + 2) === 10 && ++d) : w === 10 && (b = !0), l.slice(P + 1, _).replace(/""/g, '"');
      }
      for (; d < M; ) {
        var w = l.charCodeAt(d++), S = 1;
        if (w === 10)
          b = !0;
        else if (w === 13)
          b = !0, l.charCodeAt(d) === 10 && (++d, ++S);
        else if (w !== r)
          continue;
        return l.slice(P, d - S);
      }
      return l.slice(P);
    }
    for (; (m = y()) !== h; ) {
      for (var x = []; m !== f && m !== h; )
        x.push(m), m = y();
      c && (x = c(x, v++)) == null || g.push(x);
    }
    return g;
  }, a.format = function(l) {
    if (Array.isArray(l[0]))
      return a.formatRows(l);
    var c = new Ni(), f = [];
    return l.forEach(function(h) {
      for (var g in h)
        c.has(g) || f.push(c.add(g));
    }), [f.map(s).join(t)].concat(l.map(function(h) {
      return f.map(function(g) {
        return s(h[g]);
      }).join(t);
    })).join(`
`);
  }, a.formatRows = function(l) {
    return l.map(o).join(`
`);
  };
  function o(l) {
    return l.map(s).join(t);
  }
  function s(l) {
    return e.test(l) ? '"' + l.replace(/\"/g, '""') + '"' : l;
  }
  return a;
};
p.csv = p.dsv(",", "text/csv");
p.tsv = p.dsv("	", "text/tab-separated-values");
var or, Ve, ur, sr, Ks = window[Ti(window, "requestAnimationFrame")] || function(t) {
  setTimeout(t, 17);
};
p.timer = function() {
  lr.apply(this, arguments);
};
function lr(t, n, e) {
  var r = arguments.length;
  r < 2 && (n = 0), r < 3 && (e = Date.now());
  var a = e + n, i = {
    c: t,
    t: a,
    n: null
  };
  return Ve ? Ve.n = i : or = i, Ve = i, ur || (sr = clearTimeout(sr), ur = 1, Ks(Pa)), i;
}
function Pa() {
  var t = Js(), n = tl() - t;
  n > 24 ? (isFinite(n) && (clearTimeout(sr), sr = setTimeout(Pa, n)), ur = 0) : (ur = 1, Ks(Pa));
}
p.timer.flush = function() {
  Js(), tl();
};
function Js() {
  for (var t = Date.now(), n = or; n; )
    t >= n.t && n.c(t - n.t) && (n.c = null), n = n.n;
  return t;
}
function tl() {
  for (var t, n = or, e = 1 / 0; n; )
    n.c ? (n.t < e && (e = n.t), n = (t = n).n) : n = t ? t.n = n.n : or = n.n;
  return Ve = t, e;
}
function Ea(t, n) {
  return n - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
}
p.round = function(t, n) {
  return n ? Math.round(t * (n = Math.pow(10, n))) / n : Math.round(t);
};
var yf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(_f);
p.formatPrefix = function(t, n) {
  var e = 0;
  return (t = +t) && (t < 0 && (t *= -1), n && (t = p.round(t, Ea(t, n))), e = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), e = Math.max(-24, Math.min(24, Math.floor((e - 1) / 3) * 3))), yf[8 + e / 3];
};
function _f(t, n) {
  var e = Math.pow(10, Q(8 - n) * 3);
  return {
    scale: n > 8 ? function(r) {
      return r / e;
    } : function(r) {
      return r * e;
    },
    symbol: t
  };
}
function wf(t) {
  var n = t.decimal, e = t.thousands, r = t.grouping, a = t.currency, i = r && e ? function(u, o) {
    for (var s = u.length, l = [], c = 0, f = r[0], h = 0; s > 0 && f > 0 && (h + f + 1 > o && (f = Math.max(1, o - h)), l.push(u.substring(s -= f, s + f)), !((h += f + 1) > o)); )
      f = r[c = (c + 1) % r.length];
    return l.reverse().join(e);
  } : ot;
  return function(u) {
    var o = nl.exec(u), s = o[1] || " ", l = o[2] || ">", c = o[3] || "-", f = o[4] || "", h = o[5], g = +o[6], M = o[7], d = o[8], v = o[9], m = 1, b = "", y = "", x = !1, P = !0;
    switch (d && (d = +d.substring(1)), (h || s === "0" && l === "=") && (h = s = "0", l = "="), v) {
      case "n":
        M = !0, v = "g";
        break;
      case "%":
        m = 100, y = "%", v = "f";
        break;
      case "p":
        m = 100, y = "%", v = "r";
        break;
      case "b":
      case "o":
      case "x":
      case "X":
        f === "#" && (b = "0" + v.toLowerCase());
      case "c":
        P = !1;
      case "d":
        x = !0, d = 0;
        break;
      case "s":
        m = -1, v = "r";
        break;
    }
    f === "$" && (b = a[0], y = a[1]), v == "r" && !d && (v = "g"), d != null && (v == "g" ? d = Math.max(1, Math.min(21, d)) : (v == "e" || v == "f") && (d = Math.max(0, Math.min(20, d)))), v = bf.get(v) || xf;
    var _ = h && M;
    return function(w) {
      var S = y;
      if (x && w % 1)
        return "";
      var z = w < 0 || w === 0 && 1 / w < 0 ? (w = -w, "-") : c === "-" ? "" : c;
      if (m < 0) {
        var T = p.formatPrefix(w, d);
        w = T.scale(w), S = T.symbol + y;
      } else
        w *= m;
      w = v(w, d);
      var q = w.lastIndexOf("."), L, R;
      if (q < 0) {
        var A = P ? w.lastIndexOf("e") : -1;
        A < 0 ? (L = w, R = "") : (L = w.substring(0, A), R = w.substring(A));
      } else
        L = w.substring(0, q), R = n + w.substring(q + 1);
      !h && M && (L = i(L, 1 / 0));
      var D = b.length + L.length + R.length + (_ ? 0 : z.length), C = D < g ? new Array(D = g - D + 1).join(s) : "";
      return _ && (L = i(C + L, C.length ? g - R.length : 1 / 0)), z += b, w = L + R, (l === "<" ? z + w + C : l === ">" ? C + z + w : l === "^" ? C.substring(0, D >>= 1) + z + w + C.substring(D) : z + (_ ? w : C + w)) + S;
    };
  };
}
var nl = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, bf = p.map({
  b: function(t) {
    return t.toString(2);
  },
  c: function(t) {
    return String.fromCharCode(t);
  },
  o: function(t) {
    return t.toString(8);
  },
  x: function(t) {
    return t.toString(16);
  },
  X: function(t) {
    return t.toString(16).toUpperCase();
  },
  g: function(t, n) {
    return t.toPrecision(n);
  },
  e: function(t, n) {
    return t.toExponential(n);
  },
  f: function(t, n) {
    return t.toFixed(n);
  },
  r: function(t, n) {
    return (t = p.round(t, Ea(t, n))).toFixed(Math.max(0, Math.min(20, Ea(t * (1 + 1e-15), n))));
  }
});
function xf(t) {
  return t + "";
}
var G = p.time = {}, ct = Date;
function Wt() {
  this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
}
Wt.prototype = {
  getDate: function() {
    return this._.getUTCDate();
  },
  getDay: function() {
    return this._.getUTCDay();
  },
  getFullYear: function() {
    return this._.getUTCFullYear();
  },
  getHours: function() {
    return this._.getUTCHours();
  },
  getMilliseconds: function() {
    return this._.getUTCMilliseconds();
  },
  getMinutes: function() {
    return this._.getUTCMinutes();
  },
  getMonth: function() {
    return this._.getUTCMonth();
  },
  getSeconds: function() {
    return this._.getUTCSeconds();
  },
  getTime: function() {
    return this._.getTime();
  },
  getTimezoneOffset: function() {
    return 0;
  },
  valueOf: function() {
    return this._.valueOf();
  },
  setDate: function() {
    Vt.setUTCDate.apply(this._, arguments);
  },
  setDay: function() {
    Vt.setUTCDay.apply(this._, arguments);
  },
  setFullYear: function() {
    Vt.setUTCFullYear.apply(this._, arguments);
  },
  setHours: function() {
    Vt.setUTCHours.apply(this._, arguments);
  },
  setMilliseconds: function() {
    Vt.setUTCMilliseconds.apply(this._, arguments);
  },
  setMinutes: function() {
    Vt.setUTCMinutes.apply(this._, arguments);
  },
  setMonth: function() {
    Vt.setUTCMonth.apply(this._, arguments);
  },
  setSeconds: function() {
    Vt.setUTCSeconds.apply(this._, arguments);
  },
  setTime: function() {
    Vt.setTime.apply(this._, arguments);
  }
};
var Vt = Date.prototype;
function Cn(t, n, e) {
  function r(l) {
    var c = t(l), f = i(c, 1);
    return l - c < f - l ? c : f;
  }
  function a(l) {
    return n(l = t(new ct(l - 1)), 1), l;
  }
  function i(l, c) {
    return n(l = new ct(+l), c), l;
  }
  function u(l, c, f) {
    var h = a(l), g = [];
    if (f > 1)
      for (; h < c; )
        e(h) % f || g.push(/* @__PURE__ */ new Date(+h)), n(h, 1);
    else
      for (; h < c; )
        g.push(/* @__PURE__ */ new Date(+h)), n(h, 1);
    return g;
  }
  function o(l, c, f) {
    try {
      ct = Wt;
      var h = new Wt();
      return h._ = l, u(h, c, f);
    } finally {
      ct = Date;
    }
  }
  t.floor = t, t.round = r, t.ceil = a, t.offset = i, t.range = u;
  var s = t.utc = Pe(t);
  return s.floor = s, s.round = Pe(r), s.ceil = Pe(a), s.offset = Pe(i), s.range = o, t;
}
function Pe(t) {
  return function(n, e) {
    try {
      ct = Wt;
      var r = new Wt();
      return r._ = n, t(r, e)._;
    } finally {
      ct = Date;
    }
  };
}
G.year = Cn(function(t) {
  return t = G.day(t), t.setMonth(0, 1), t;
}, function(t, n) {
  t.setFullYear(t.getFullYear() + n);
}, function(t) {
  return t.getFullYear();
});
G.years = G.year.range;
G.years.utc = G.year.utc.range;
G.day = Cn(function(t) {
  var n = new ct(2e3, 0);
  return n.setFullYear(t.getFullYear(), t.getMonth(), t.getDate()), n;
}, function(t, n) {
  t.setDate(t.getDate() + n);
}, function(t) {
  return t.getDate() - 1;
});
G.days = G.day.range;
G.days.utc = G.day.utc.range;
G.dayOfYear = function(t) {
  var n = G.year(t);
  return Math.floor((t - n - (t.getTimezoneOffset() - n.getTimezoneOffset()) * 6e4) / 864e5);
};
["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].forEach(function(t, n) {
  n = 7 - n;
  var e = G[t] = Cn(function(r) {
    return (r = G.day(r)).setDate(r.getDate() - (r.getDay() + n) % 7), r;
  }, function(r, a) {
    r.setDate(r.getDate() + Math.floor(a) * 7);
  }, function(r) {
    var a = G.year(r).getDay();
    return Math.floor((G.dayOfYear(r) + (a + n) % 7) / 7) - (a !== n);
  });
  G[t + "s"] = e.range, G[t + "s"].utc = e.utc.range, G[t + "OfYear"] = function(r) {
    var a = G.year(r).getDay();
    return Math.floor((G.dayOfYear(r) + (a + n) % 7) / 7);
  };
});
G.week = G.sunday;
G.weeks = G.sunday.range;
G.weeks.utc = G.sunday.utc.range;
G.weekOfYear = G.sundayOfYear;
function Sf(t) {
  var n = t.dateTime, e = t.date, r = t.time, a = t.periods, i = t.days, u = t.shortDays, o = t.months, s = t.shortMonths;
  function l(A) {
    var D = A.length;
    function C(N) {
      for (var I = [], F = -1, H = 0, B, X, K; ++F < D; )
        A.charCodeAt(F) === 37 && (I.push(A.slice(H, F)), (X = Uo[B = A.charAt(++F)]) != null && (B = A.charAt(++F)), (K = x[B]) && (B = K(N, X ?? (B === "e" ? " " : "0"))), I.push(B), H = F + 1);
      return I.push(A.slice(H, F)), I.join("");
    }
    return C.parse = function(N) {
      var I = {
        y: 1900,
        m: 0,
        d: 1,
        H: 0,
        M: 0,
        S: 0,
        L: 0,
        Z: null
      }, F = c(I, A, N, 0);
      if (F != N.length)
        return null;
      "p" in I && (I.H = I.H % 12 + I.p * 12);
      var H = I.Z != null && ct !== Wt, B = new (H ? Wt : ct)();
      return "j" in I ? B.setFullYear(I.y, 0, I.j) : "W" in I || "U" in I ? ("w" in I || (I.w = "W" in I ? 1 : 0), B.setFullYear(I.y, 0, 1), B.setFullYear(I.y, 0, "W" in I ? (I.w + 6) % 7 + I.W * 7 - (B.getDay() + 5) % 7 : I.w + I.U * 7 - (B.getDay() + 6) % 7)) : B.setFullYear(I.y, I.m, I.d), B.setHours(I.H + (I.Z / 100 | 0), I.M + I.Z % 100, I.S, I.L), H ? B._ : B;
    }, C.toString = function() {
      return A;
    }, C;
  }
  function c(A, D, C, N) {
    for (var I, F, H, B = 0, X = D.length, K = C.length; B < X; ) {
      if (N >= K)
        return -1;
      if (I = D.charCodeAt(B++), I === 37) {
        if (H = D.charAt(B++), F = P[H in Uo ? D.charAt(B++) : H], !F || (N = F(A, C, N)) < 0)
          return -1;
      } else if (I != C.charCodeAt(N++))
        return -1;
    }
    return N;
  }
  l.utc = function(A) {
    var D = l(A);
    function C(N) {
      try {
        ct = Wt;
        var I = new ct();
        return I._ = N, D(I);
      } finally {
        ct = Date;
      }
    }
    return C.parse = function(N) {
      try {
        ct = Wt;
        var I = D.parse(N);
        return I && I._;
      } finally {
        ct = Date;
      }
    }, C.toString = D.toString, C;
  }, l.multi = l.utc.multi = Of;
  var f = p.map(), h = Ee(i), g = ze(i), M = Ee(u), d = ze(u), v = Ee(o), m = ze(o), b = Ee(s), y = ze(s);
  a.forEach(function(A, D) {
    f.set(A.toLowerCase(), D);
  });
  var x = {
    a: function(A) {
      return u[A.getDay()];
    },
    A: function(A) {
      return i[A.getDay()];
    },
    b: function(A) {
      return s[A.getMonth()];
    },
    B: function(A) {
      return o[A.getMonth()];
    },
    c: l(n),
    d: function(A, D) {
      return vt(A.getDate(), D, 2);
    },
    e: function(A, D) {
      return vt(A.getDate(), D, 2);
    },
    H: function(A, D) {
      return vt(A.getHours(), D, 2);
    },
    I: function(A, D) {
      return vt(A.getHours() % 12 || 12, D, 2);
    },
    j: function(A, D) {
      return vt(1 + G.dayOfYear(A), D, 3);
    },
    L: function(A, D) {
      return vt(A.getMilliseconds(), D, 3);
    },
    m: function(A, D) {
      return vt(A.getMonth() + 1, D, 2);
    },
    M: function(A, D) {
      return vt(A.getMinutes(), D, 2);
    },
    p: function(A) {
      return a[+(A.getHours() >= 12)];
    },
    S: function(A, D) {
      return vt(A.getSeconds(), D, 2);
    },
    U: function(A, D) {
      return vt(G.sundayOfYear(A), D, 2);
    },
    w: function(A) {
      return A.getDay();
    },
    W: function(A, D) {
      return vt(G.mondayOfYear(A), D, 2);
    },
    x: l(e),
    X: l(r),
    y: function(A, D) {
      return vt(A.getFullYear() % 100, D, 2);
    },
    Y: function(A, D) {
      return vt(A.getFullYear() % 1e4, D, 4);
    },
    Z: If,
    "%": function() {
      return "%";
    }
  }, P = {
    a: _,
    A: w,
    b: S,
    B: z,
    c: T,
    d: Bo,
    e: Bo,
    H: Yo,
    I: Yo,
    j: Lf,
    L: Rf,
    m: Tf,
    M: Df,
    p: R,
    S: Cf,
    U: Pf,
    w: kf,
    W: Ef,
    x: q,
    X: L,
    y: Af,
    Y: zf,
    Z: qf,
    "%": jf
  };
  function _(A, D, C) {
    M.lastIndex = 0;
    var N = M.exec(D.slice(C));
    return N ? (A.w = d.get(N[0].toLowerCase()), C + N[0].length) : -1;
  }
  function w(A, D, C) {
    h.lastIndex = 0;
    var N = h.exec(D.slice(C));
    return N ? (A.w = g.get(N[0].toLowerCase()), C + N[0].length) : -1;
  }
  function S(A, D, C) {
    b.lastIndex = 0;
    var N = b.exec(D.slice(C));
    return N ? (A.m = y.get(N[0].toLowerCase()), C + N[0].length) : -1;
  }
  function z(A, D, C) {
    v.lastIndex = 0;
    var N = v.exec(D.slice(C));
    return N ? (A.m = m.get(N[0].toLowerCase()), C + N[0].length) : -1;
  }
  function T(A, D, C) {
    return c(A, x.c.toString(), D, C);
  }
  function q(A, D, C) {
    return c(A, x.x.toString(), D, C);
  }
  function L(A, D, C) {
    return c(A, x.X.toString(), D, C);
  }
  function R(A, D, C) {
    var N = f.get(D.slice(C, C += 2).toLowerCase());
    return N == null ? -1 : (A.p = N, C);
  }
  return l;
}
var Uo = {
  "-": "",
  _: " ",
  0: "0"
}, rt = /^\s*\d+/, Ho = /^%/;
function vt(t, n, e) {
  var r = t < 0 ? "-" : "", a = (r ? -t : t) + "", i = a.length;
  return r + (i < e ? new Array(e - i + 1).join(n) + a : a);
}
function Ee(t) {
  return new RegExp("^(?:" + t.map(p.requote).join("|") + ")", "i");
}
function ze(t) {
  for (var n = new Jt(), e = -1, r = t.length; ++e < r; )
    n.set(t[e].toLowerCase(), e);
  return n;
}
function kf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 1));
  return r ? (t.w = +r[0], e + r[0].length) : -1;
}
function Pf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e));
  return r ? (t.U = +r[0], e + r[0].length) : -1;
}
function Ef(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e));
  return r ? (t.W = +r[0], e + r[0].length) : -1;
}
function zf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 4));
  return r ? (t.y = +r[0], e + r[0].length) : -1;
}
function Af(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.y = Nf(+r[0]), e + r[0].length) : -1;
}
function qf(t, n, e) {
  return /^[+-]\d{4}$/.test(n = n.slice(e, e + 5)) ? (t.Z = -n, e + 5) : -1;
}
function Nf(t) {
  return t + (t > 68 ? 1900 : 2e3);
}
function Tf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.m = r[0] - 1, e + r[0].length) : -1;
}
function Bo(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.d = +r[0], e + r[0].length) : -1;
}
function Lf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 3));
  return r ? (t.j = +r[0], e + r[0].length) : -1;
}
function Yo(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.H = +r[0], e + r[0].length) : -1;
}
function Df(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.M = +r[0], e + r[0].length) : -1;
}
function Cf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.S = +r[0], e + r[0].length) : -1;
}
function Rf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 3));
  return r ? (t.L = +r[0], e + r[0].length) : -1;
}
function If(t) {
  var n = t.getTimezoneOffset(), e = n > 0 ? "-" : "+", r = Q(n) / 60 | 0, a = Q(n) % 60;
  return e + vt(r, "0", 2) + vt(a, "0", 2);
}
function jf(t, n, e) {
  Ho.lastIndex = 0;
  var r = Ho.exec(n.slice(e, e + 1));
  return r ? e + r[0].length : -1;
}
function Of(t) {
  for (var n = t.length, e = -1; ++e < n; )
    t[e][0] = this(t[e][0]);
  return function(r) {
    for (var a = 0, i = t[a]; !i[1](r); )
      i = t[++a];
    return i[0](r);
  };
}
p.locale = function(t) {
  return {
    numberFormat: wf(t),
    timeFormat: Sf(t)
  };
};
var el = p.locale({
  decimal: ".",
  thousands: ",",
  grouping: [3],
  currency: ["$", ""],
  dateTime: "%a %b %e %X %Y",
  date: "%m/%d/%Y",
  time: "%H:%M:%S",
  periods: ["AM", "PM"],
  days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  shortMonths: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
});
p.format = el.numberFormat;
p.geo = {};
function Qi() {
}
Qi.prototype = {
  s: 0,
  t: 0,
  add: function(t) {
    Qo(t, this.t, Ae), Qo(Ae.s, this.s, this), this.s ? this.t += Ae.t : this.s = Ae.t;
  },
  reset: function() {
    this.s = this.t = 0;
  },
  valueOf: function() {
    return this.s;
  }
};
var Ae = new Qi();
function Qo(t, n, e) {
  var r = e.s = t + n, a = r - t, i = r - a;
  e.t = t - i + (n - a);
}
p.geo.stream = function(t, n) {
  t && Vo.hasOwnProperty(t.type) ? Vo[t.type](t, n) : cr(t, n);
};
function cr(t, n) {
  t && Zo.hasOwnProperty(t.type) && Zo[t.type](t, n);
}
var Vo = {
  Feature: function(t, n) {
    cr(t.geometry, n);
  },
  FeatureCollection: function(t, n) {
    for (var e = t.features, r = -1, a = e.length; ++r < a; )
      cr(e[r].geometry, n);
  }
}, Zo = {
  Sphere: function(t, n) {
    n.sphere();
  },
  Point: function(t, n) {
    t = t.coordinates, n.point(t[0], t[1], t[2]);
  },
  MultiPoint: function(t, n) {
    for (var e = t.coordinates, r = -1, a = e.length; ++r < a; )
      t = e[r], n.point(t[0], t[1], t[2]);
  },
  LineString: function(t, n) {
    za(t.coordinates, n, 0);
  },
  MultiLineString: function(t, n) {
    for (var e = t.coordinates, r = -1, a = e.length; ++r < a; )
      za(e[r], n, 0);
  },
  Polygon: function(t, n) {
    Wo(t.coordinates, n);
  },
  MultiPolygon: function(t, n) {
    for (var e = t.coordinates, r = -1, a = e.length; ++r < a; )
      Wo(e[r], n);
  },
  GeometryCollection: function(t, n) {
    for (var e = t.geometries, r = -1, a = e.length; ++r < a; )
      cr(e[r], n);
  }
};
function za(t, n, e) {
  var r = -1, a = t.length - e, i;
  for (n.lineStart(); ++r < a; )
    i = t[r], n.point(i[0], i[1], i[2]);
  n.lineEnd();
}
function Wo(t, n) {
  var e = -1, r = t.length;
  for (n.polygonStart(); ++e < r; )
    za(t[e], n, 1);
  n.polygonEnd();
}
p.geo.area = function(t) {
  return fr = 0, p.geo.stream(t, Pt), fr;
};
var fr, En = new Qi(), Pt = {
  sphere: function() {
    fr += 4 * V;
  },
  point: at,
  lineStart: at,
  lineEnd: at,
  polygonStart: function() {
    En.reset(), Pt.lineStart = Ff;
  },
  polygonEnd: function() {
    var t = 2 * En;
    fr += t < 0 ? 4 * V + t : t, Pt.lineStart = Pt.lineEnd = Pt.point = at;
  }
};
function Ff() {
  var t, n, e, r, a;
  Pt.point = function(u, o) {
    Pt.point = i, e = (t = u) * Y, r = Math.cos(o = (n = o) * Y / 2 + V / 4), a = Math.sin(o);
  };
  function i(u, o) {
    u *= Y, o = o * Y / 2 + V / 4;
    var s = u - e, l = s >= 0 ? 1 : -1, c = l * s, f = Math.cos(o), h = Math.sin(o), g = a * h, M = r * f + g * Math.cos(c), d = g * l * Math.sin(c);
    En.add(Math.atan2(d, M)), e = u, r = f, a = h;
  }
  Pt.lineEnd = function() {
    i(t, n);
  };
}
function qn(t) {
  var n = t[0], e = t[1], r = Math.cos(e);
  return [r * Math.cos(n), r * Math.sin(n), Math.sin(e)];
}
function qe(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
}
function Bn(t, n) {
  return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
}
function Jr(t, n) {
  t[0] += n[0], t[1] += n[1], t[2] += n[2];
}
function Ne(t, n) {
  return [t[0] * n, t[1] * n, t[2] * n];
}
function hr(t) {
  var n = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
  t[0] /= n, t[1] /= n, t[2] /= n;
}
function gr(t) {
  return [Math.atan2(t[1], t[0]), gn(t[2])];
}
function Ze(t, n) {
  return Q(t[0] - n[0]) < O && Q(t[1] - n[1]) < O;
}
p.geo.bounds = /* @__PURE__ */ function() {
  var t, n, e, r, a, i, u, o, s, l, c, f = {
    point: h,
    lineStart: M,
    lineEnd: d,
    polygonStart: function() {
      f.point = v, f.lineStart = m, f.lineEnd = b, s = 0, Pt.polygonStart();
    },
    polygonEnd: function() {
      Pt.polygonEnd(), f.point = h, f.lineStart = M, f.lineEnd = d, En < 0 ? (t = -(e = 180), n = -(r = 90)) : s > O ? r = 90 : s < -O && (n = -90), c[0] = t, c[1] = e;
    }
  };
  function h(_, w) {
    l.push(c = [t = _, e = _]), w < n && (n = w), w > r && (r = w);
  }
  function g(_, w) {
    var S = qn([_ * Y, w * Y]);
    if (o) {
      var z = Bn(o, S), T = [z[1], -z[0], 0], q = Bn(T, z);
      hr(q), q = gr(q);
      var L = _ - a, R = L > 0 ? 1 : -1, A = q[0] * nt * R, D = Q(L) > 180;
      if (D ^ (R * a < A && A < R * _)) {
        var C = q[1] * nt;
        C > r && (r = C);
      } else if (A = (A + 360) % 360 - 180, D ^ (R * a < A && A < R * _)) {
        var C = -q[1] * nt;
        C < n && (n = C);
      } else
        w < n && (n = w), w > r && (r = w);
      D ? _ < a ? y(t, _) > y(t, e) && (e = _) : y(_, e) > y(t, e) && (t = _) : e >= t ? (_ < t && (t = _), _ > e && (e = _)) : _ > a ? y(t, _) > y(t, e) && (e = _) : y(_, e) > y(t, e) && (t = _);
    } else
      h(_, w);
    o = S, a = _;
  }
  function M() {
    f.point = g;
  }
  function d() {
    c[0] = t, c[1] = e, f.point = h, o = null;
  }
  function v(_, w) {
    if (o) {
      var S = _ - a;
      s += Q(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
    } else
      i = _, u = w;
    Pt.point(_, w), g(_, w);
  }
  function m() {
    Pt.lineStart();
  }
  function b() {
    v(i, u), Pt.lineEnd(), Q(s) > O && (t = -(e = 180)), c[0] = t, c[1] = e, o = null;
  }
  function y(_, w) {
    return (w -= _) < 0 ? w + 360 : w;
  }
  function x(_, w) {
    return _[0] - w[0];
  }
  function P(_, w) {
    return w[0] <= w[1] ? w[0] <= _ && _ <= w[1] : _ < w[0] || w[1] < _;
  }
  return function(_) {
    r = e = -(t = n = 1 / 0), l = [], p.geo.stream(_, f);
    var w = l.length;
    if (w) {
      l.sort(x);
      for (var S = 1, z = l[0], T, q = [z]; S < w; ++S)
        T = l[S], P(T[0], z) || P(T[1], z) ? (y(z[0], T[1]) > y(z[0], z[1]) && (z[1] = T[1]), y(T[0], z[1]) > y(z[0], z[1]) && (z[0] = T[0])) : q.push(z = T);
      for (var L = -1 / 0, R, w = q.length - 1, S = 0, z = q[w], T; S <= w; z = T, ++S)
        T = q[S], (R = y(z[1], T[0])) > L && (L = R, t = T[0], e = z[1]);
    }
    return l = c = null, t === 1 / 0 || n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, n], [e, r]];
  };
}();
p.geo.centroid = function(t) {
  oe = pr = Nn = Tn = Xt = pn = dn = Bt = Yn = Qn = sn = 0, p.geo.stream(t, Lt);
  var n = Yn, e = Qn, r = sn, a = n * n + e * e + r * r;
  return a < ar && (n = pn, e = dn, r = Bt, pr < O && (n = Nn, e = Tn, r = Xt), a = n * n + e * e + r * r, a < ar) ? [NaN, NaN] : [Math.atan2(e, n) * nt, gn(r / Math.sqrt(a)) * nt];
};
var oe, pr, Nn, Tn, Xt, pn, dn, Bt, Yn, Qn, sn, Lt = {
  sphere: at,
  point: Vi,
  lineStart: Xo,
  lineEnd: rl,
  polygonStart: function() {
    Lt.lineStart = Gf;
  },
  polygonEnd: function() {
    Lt.lineStart = Xo;
  }
};
function Vi(t, n) {
  t *= Y;
  var e = Math.cos(n *= Y);
  de(e * Math.cos(t), e * Math.sin(t), Math.sin(n));
}
function de(t, n, e) {
  ++oe, Nn += (t - Nn) / oe, Tn += (n - Tn) / oe, Xt += (e - Xt) / oe;
}
function Xo() {
  var t, n, e;
  Lt.point = function(a, i) {
    a *= Y;
    var u = Math.cos(i *= Y);
    t = u * Math.cos(a), n = u * Math.sin(a), e = Math.sin(i), Lt.point = r, de(t, n, e);
  };
  function r(a, i) {
    a *= Y;
    var u = Math.cos(i *= Y), o = u * Math.cos(a), s = u * Math.sin(a), l = Math.sin(i), c = Math.atan2(Math.sqrt((c = n * l - e * s) * c + (c = e * o - t * l) * c + (c = t * s - n * o) * c), t * o + n * s + e * l);
    pr += c, pn += c * (t + (t = o)), dn += c * (n + (n = s)), Bt += c * (e + (e = l)), de(t, n, e);
  }
}
function rl() {
  Lt.point = Vi;
}
function Gf() {
  var t, n, e, r, a;
  Lt.point = function(u, o) {
    t = u, n = o, Lt.point = i, u *= Y;
    var s = Math.cos(o *= Y);
    e = s * Math.cos(u), r = s * Math.sin(u), a = Math.sin(o), de(e, r, a);
  }, Lt.lineEnd = function() {
    i(t, n), Lt.lineEnd = rl, Lt.point = Vi;
  };
  function i(u, o) {
    u *= Y;
    var s = Math.cos(o *= Y), l = s * Math.cos(u), c = s * Math.sin(u), f = Math.sin(o), h = r * f - a * c, g = a * l - e * f, M = e * c - r * l, d = Math.sqrt(h * h + g * g + M * M), v = e * l + r * c + a * f, m = d && -Hs(v) / d, b = Math.atan2(d, v);
    Yn += m * h, Qn += m * g, sn += m * M, pr += b, pn += b * (e + (e = l)), dn += b * (r + (r = c)), Bt += b * (a + (a = f)), de(e, r, a);
  }
}
function al(t, n) {
  function e(r, a) {
    return r = t(r, a), n(r[0], r[1]);
  }
  return t.invert && n.invert && (e.invert = function(r, a) {
    return r = n.invert(r, a), r && t.invert(r[0], r[1]);
  }), e;
}
function ve() {
  return !0;
}
function il(t, n, e, r, a) {
  var i = [], u = [];
  if (t.forEach(function(d) {
    if (!((v = d.length - 1) <= 0)) {
      var v, m = d[0], b = d[v];
      if (Ze(m, b)) {
        a.lineStart();
        for (var y = 0; y < v; ++y)
          a.point((m = d[y])[0], m[1]);
        a.lineEnd();
        return;
      }
      var x = new Te(m, d, null, !0), P = new Te(m, null, x, !1);
      x.o = P, i.push(x), u.push(P), x = new Te(b, d, null, !1), P = new Te(b, null, x, !0), x.o = P, i.push(x), u.push(P);
    }
  }), u.sort(n), $o(i), $o(u), !!i.length) {
    for (var o = 0, s = e, l = u.length; o < l; ++o)
      u[o].e = s = !s;
    for (var c = i[0], f, h; ; ) {
      for (var g = c, M = !0; g.v; )
        if ((g = g.n) === c)
          return;
      f = g.z, a.lineStart();
      do {
        if (g.v = g.o.v = !0, g.e) {
          if (M)
            for (var o = 0, l = f.length; o < l; ++o)
              a.point((h = f[o])[0], h[1]);
          else
            r(g.x, g.n.x, 1, a);
          g = g.n;
        } else {
          if (M) {
            f = g.p.z;
            for (var o = f.length - 1; o >= 0; --o)
              a.point((h = f[o])[0], h[1]);
          } else
            r(g.x, g.p.x, -1, a);
          g = g.p;
        }
        g = g.o, f = g.z, M = !M;
      } while (!g.v);
      a.lineEnd();
    }
  }
}
function $o(t) {
  if (n = t.length) {
    for (var n, e = 0, r = t[0], a; ++e < n; )
      r.n = a = t[e], a.p = r, r = a;
    r.n = a = t[0], a.p = r;
  }
}
function Te(t, n, e, r) {
  this.x = t, this.z = n, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function ol(t, n, e, r) {
  return function(a, i) {
    var u = n(i), o = a.invert(r[0], r[1]), s = {
      point: l,
      lineStart: f,
      lineEnd: h,
      polygonStart: function() {
        s.point = y, s.lineStart = x, s.lineEnd = P, g = [], m = [];
      },
      polygonEnd: function() {
        s.point = l, s.lineStart = f, s.lineEnd = h, g = p.merge(g);
        var _ = Vf(o, m);
        g.length ? (v || (i.polygonStart(), v = !0), il(g, Hf, _, e, i)) : _ && (v || (i.polygonStart(), v = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), v && (i.polygonEnd(), v = !1), g = m = null;
      },
      sphere: function() {
        i.polygonStart(), i.lineStart(), e(null, null, 1, i), i.lineEnd(), i.polygonEnd();
      }
    };
    function l(_, w) {
      var S = a(_, w);
      t(_ = S[0], w = S[1]) && i.point(_, w);
    }
    function c(_, w) {
      var S = a(_, w);
      u.point(S[0], S[1]);
    }
    function f() {
      s.point = c, u.lineStart();
    }
    function h() {
      s.point = l, u.lineEnd();
    }
    var g, M = ul(), d = n(M), v = !1, m, b;
    function y(_, w) {
      b.push([_, w]);
      var S = a(_, w);
      d.point(S[0], S[1]);
    }
    function x() {
      d.lineStart(), b = [];
    }
    function P() {
      y(b[0][0], b[0][1]), d.lineEnd();
      var _ = d.clean(), w = M.buffer(), S, z = w.length;
      if (b.pop(), m.push(b), b = null, !!z) {
        if (_ & 1) {
          S = w[0];
          var z = S.length - 1, T = -1, q;
          if (z > 0) {
            for (v || (i.polygonStart(), v = !0), i.lineStart(); ++T < z; )
              i.point((q = S[T])[0], q[1]);
            i.lineEnd();
          }
          return;
        }
        z > 1 && _ & 2 && w.push(w.pop().concat(w.shift())), g.push(w.filter(Uf));
      }
    }
    return s;
  };
}
function Uf(t) {
  return t.length > 1;
}
function ul() {
  var t = [], n;
  return {
    lineStart: function() {
      t.push(n = []);
    },
    point: function(e, r) {
      n.push([e, r]);
    },
    lineEnd: at,
    buffer: function() {
      var e = t;
      return t = [], n = null, e;
    },
    rejoin: function() {
      t.length > 1 && t.push(t.pop().concat(t.shift()));
    }
  };
}
function Hf(t, n) {
  return ((t = t.x)[0] < 0 ? t[1] - et - O : et - t[1]) - ((n = n.x)[0] < 0 ? n[1] - et - O : et - n[1]);
}
var Ko = ol(ve, Bf, Qf, [-V, -V / 2]);
function Bf(t) {
  var n = NaN, e = NaN, r = NaN, a;
  return {
    lineStart: function() {
      t.lineStart(), a = 1;
    },
    point: function(i, u) {
      var o = i > 0 ? V : -V, s = Q(i - n);
      Q(s - V) < O ? (t.point(n, e = (e + u) / 2 > 0 ? et : -et), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), t.point(i, e), a = 0) : r !== o && s >= V && (Q(n - r) < O && (n -= r * O), Q(i - o) < O && (i -= o * O), e = Yf(n, e, i, u), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), a = 0), t.point(n = i, e = u), r = o;
    },
    lineEnd: function() {
      t.lineEnd(), n = e = NaN;
    },
    clean: function() {
      return 2 - a;
    }
  };
}
function Yf(t, n, e, r) {
  var a, i, u = Math.sin(t - e);
  return Q(u) > O ? Math.atan((Math.sin(n) * (i = Math.cos(r)) * Math.sin(e) - Math.sin(r) * (a = Math.cos(n)) * Math.sin(t)) / (a * i * u)) : (n + r) / 2;
}
function Qf(t, n, e, r) {
  var a;
  if (t == null)
    a = e * et, r.point(-V, a), r.point(0, a), r.point(V, a), r.point(V, 0), r.point(V, -a), r.point(0, -a), r.point(-V, -a), r.point(-V, 0), r.point(-V, a);
  else if (Q(t[0] - n[0]) > O) {
    var i = t[0] < n[0] ? V : -V;
    a = e * i / 2, r.point(-i, a), r.point(0, a), r.point(i, a);
  } else
    r.point(n[0], n[1]);
}
function Vf(t, n) {
  var e = t[0], r = t[1], a = [Math.sin(e), -Math.cos(e), 0], i = 0, u = 0;
  En.reset();
  for (var o = 0, s = n.length; o < s; ++o) {
    var l = n[o], c = l.length;
    if (c)
      for (var f = l[0], h = f[0], g = f[1] / 2 + V / 4, M = Math.sin(g), d = Math.cos(g), v = 1; ; ) {
        v === c && (v = 0), t = l[v];
        var m = t[0], b = t[1] / 2 + V / 4, y = Math.sin(b), x = Math.cos(b), P = m - h, _ = P >= 0 ? 1 : -1, w = _ * P, S = w > V, z = M * y;
        if (En.add(Math.atan2(z * _ * Math.sin(w), d * x + z * Math.cos(w))), i += S ? P + _ * zt : P, S ^ h >= e ^ m >= e) {
          var T = Bn(qn(f), qn(t));
          hr(T);
          var q = Bn(a, T);
          hr(q);
          var L = (S ^ P >= 0 ? -1 : 1) * gn(q[2]);
          (r > L || r === L && (T[0] || T[1])) && (u += S ^ P >= 0 ? 1 : -1);
        }
        if (!v++)
          break;
        h = m, M = y, d = x, f = t;
      }
  }
  return (i < -O || i < O && En < -O) ^ u & 1;
}
function Zf(t) {
  var n = Math.cos(t), e = n > 0, r = Q(n) > O, a = Na(t, 6 * Y);
  return ol(i, u, a, e ? [0, -t] : [-V, t - V]);
  function i(l, c) {
    return Math.cos(l) * Math.cos(c) > n;
  }
  function u(l) {
    var c, f, h, g, M;
    return {
      lineStart: function() {
        g = h = !1, M = 1;
      },
      point: function(d, v) {
        var m = [d, v], b, y = i(d, v), x = e ? y ? 0 : s(d, v) : y ? s(d + (d < 0 ? V : -V), v) : 0;
        if (!c && (g = h = y) && l.lineStart(), y !== h && (b = o(c, m), (Ze(c, b) || Ze(m, b)) && (m[0] += O, m[1] += O, y = i(m[0], m[1]))), y !== h)
          M = 0, y ? (l.lineStart(), b = o(m, c), l.point(b[0], b[1])) : (b = o(c, m), l.point(b[0], b[1]), l.lineEnd()), c = b;
        else if (r && c && e ^ y) {
          var P;
          !(x & f) && (P = o(m, c, !0)) && (M = 0, e ? (l.lineStart(), l.point(P[0][0], P[0][1]), l.point(P[1][0], P[1][1]), l.lineEnd()) : (l.point(P[1][0], P[1][1]), l.lineEnd(), l.lineStart(), l.point(P[0][0], P[0][1])));
        }
        y && (!c || !Ze(c, m)) && l.point(m[0], m[1]), c = m, h = y, f = x;
      },
      lineEnd: function() {
        h && l.lineEnd(), c = null;
      },
      clean: function() {
        return M | (g && h) << 1;
      }
    };
  }
  function o(l, c, f) {
    var h = qn(l), g = qn(c), M = [1, 0, 0], d = Bn(h, g), v = qe(d, d), m = d[0], b = v - m * m;
    if (!b)
      return !f && l;
    var y = n * v / b, x = -n * m / b, P = Bn(M, d), _ = Ne(M, y), w = Ne(d, x);
    Jr(_, w);
    var S = P, z = qe(_, S), T = qe(S, S), q = z * z - T * (qe(_, _) - 1);
    if (!(q < 0)) {
      var L = Math.sqrt(q), R = Ne(S, (-z - L) / T);
      if (Jr(R, _), R = gr(R), !f)
        return R;
      var A = l[0], D = c[0], C = l[1], N = c[1], I;
      D < A && (I = A, A = D, D = I);
      var F = D - A, H = Q(F - V) < O, B = H || F < O;
      if (!H && N < C && (I = C, C = N, N = I), B ? H ? C + N > 0 ^ R[1] < (Q(R[0] - A) < O ? C : N) : C <= R[1] && R[1] <= N : F > V ^ (A <= R[0] && R[0] <= D)) {
        var X = Ne(S, (-z + L) / T);
        return Jr(X, _), [R, gr(X)];
      }
    }
  }
  function s(l, c) {
    var f = e ? t : V - t, h = 0;
    return l < -f ? h |= 1 : l > f && (h |= 2), c < -f ? h |= 4 : c > f && (h |= 8), h;
  }
}
function sl(t, n, e, r) {
  return function(a) {
    var i = a.a, u = a.b, o = i.x, s = i.y, l = u.x, c = u.y, f = 0, h = 1, g = l - o, M = c - s, d;
    if (d = t - o, !(!g && d > 0)) {
      if (d /= g, g < 0) {
        if (d < f)
          return;
        d < h && (h = d);
      } else if (g > 0) {
        if (d > h)
          return;
        d > f && (f = d);
      }
      if (d = e - o, !(!g && d < 0)) {
        if (d /= g, g < 0) {
          if (d > h)
            return;
          d > f && (f = d);
        } else if (g > 0) {
          if (d < f)
            return;
          d < h && (h = d);
        }
        if (d = n - s, !(!M && d > 0)) {
          if (d /= M, M < 0) {
            if (d < f)
              return;
            d < h && (h = d);
          } else if (M > 0) {
            if (d > h)
              return;
            d > f && (f = d);
          }
          if (d = r - s, !(!M && d < 0)) {
            if (d /= M, M < 0) {
              if (d > h)
                return;
              d > f && (f = d);
            } else if (M > 0) {
              if (d < f)
                return;
              d < h && (h = d);
            }
            return f > 0 && (a.a = {
              x: o + f * g,
              y: s + f * M
            }), h < 1 && (a.b = {
              x: o + h * g,
              y: s + h * M
            }), a;
          }
        }
      }
    }
  };
}
var Le = 1e9;
p.geo.clipExtent = function() {
  var t, n, e, r, a, i, u = {
    stream: function(o) {
      return a && (a.valid = !1), a = i(o), a.valid = !0, a;
    },
    extent: function(o) {
      return arguments.length ? (i = ll(t = +o[0][0], n = +o[0][1], e = +o[1][0], r = +o[1][1]), a && (a.valid = !1, a = null), u) : [[t, n], [e, r]];
    }
  };
  return u.extent([[0, 0], [960, 500]]);
};
function ll(t, n, e, r) {
  return function(o) {
    var s = o, l = ul(), c = sl(t, n, e, r), f, h, g, M = {
      point: b,
      lineStart: q,
      lineEnd: L,
      polygonStart: function() {
        o = l, f = [], h = [], T = !0;
      },
      polygonEnd: function() {
        o = s, f = p.merge(f);
        var A = d([t, r]), D = T && A, C = f.length;
        (D || C) && (o.polygonStart(), D && (o.lineStart(), v(null, null, 1, o), o.lineEnd()), C && il(f, i, A, v, o), o.polygonEnd()), f = h = g = null;
      }
    };
    function d(A) {
      for (var D = 0, C = h.length, N = A[1], I = 0; I < C; ++I)
        for (var F = 1, H = h[I], B = H.length, X = H[0], K; F < B; ++F)
          K = H[F], X[1] <= N ? K[1] > N && ka(X, K, A) > 0 && ++D : K[1] <= N && ka(X, K, A) < 0 && --D, X = K;
      return D !== 0;
    }
    function v(A, D, C, N) {
      var I = 0, F = 0;
      if (A == null || (I = a(A, C)) !== (F = a(D, C)) || u(A, D) < 0 ^ C > 0)
        do
          N.point(I === 0 || I === 3 ? t : e, I > 1 ? r : n);
        while ((I = (I + C + 4) % 4) !== F);
      else
        N.point(D[0], D[1]);
    }
    function m(A, D) {
      return t <= A && A <= e && n <= D && D <= r;
    }
    function b(A, D) {
      m(A, D) && o.point(A, D);
    }
    var y, x, P, _, w, S, z, T;
    function q() {
      M.point = R, h && h.push(g = []), z = !0, S = !1, _ = w = NaN;
    }
    function L() {
      f && (R(y, x), P && S && l.rejoin(), f.push(l.buffer())), M.point = b, S && o.lineEnd();
    }
    function R(A, D) {
      A = Math.max(-Le, Math.min(Le, A)), D = Math.max(-Le, Math.min(Le, D));
      var C = m(A, D);
      if (h && g.push([A, D]), z)
        y = A, x = D, P = C, z = !1, C && (o.lineStart(), o.point(A, D));
      else if (C && S)
        o.point(A, D);
      else {
        var N = {
          a: {
            x: _,
            y: w
          },
          b: {
            x: A,
            y: D
          }
        };
        c(N) ? (S || (o.lineStart(), o.point(N.a.x, N.a.y)), o.point(N.b.x, N.b.y), C || o.lineEnd(), T = !1) : C && (o.lineStart(), o.point(A, D), T = !1);
      }
      _ = A, w = D, S = C;
    }
    return M;
  };
  function a(o, s) {
    return Q(o[0] - t) < O ? s > 0 ? 0 : 3 : Q(o[0] - e) < O ? s > 0 ? 2 : 1 : Q(o[1] - n) < O ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
  }
  function i(o, s) {
    return u(o.x, s.x);
  }
  function u(o, s) {
    var l = a(o, 1), c = a(s, 1);
    return l !== c ? l - c : l === 0 ? s[1] - o[1] : l === 1 ? o[0] - s[0] : l === 2 ? o[1] - s[1] : s[0] - o[0];
  }
}
function Zi(t) {
  var n = 0, e = V / 3, r = Wi(t), a = r(n, e);
  return a.parallels = function(i) {
    return arguments.length ? r(n = i[0] * V / 180, e = i[1] * V / 180) : [n / V * 180, e / V * 180];
  }, a;
}
function Jo(t, n) {
  var e = Math.sin(t), r = (e + Math.sin(n)) / 2, a = 1 + e * (2 * r - e), i = Math.sqrt(a) / r;
  function u(o, s) {
    var l = Math.sqrt(a - 2 * r * Math.sin(s)) / r;
    return [l * Math.sin(o *= r), i - l * Math.cos(o)];
  }
  return u.invert = function(o, s) {
    var l = i - s;
    return [Math.atan2(o, l) / r, gn((a - (o * o + l * l) * r * r) / (2 * r))];
  }, u;
}
(p.geo.conicEqualArea = function() {
  return Zi(Jo);
}).raw = Jo;
p.geo.albers = function() {
  return p.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
};
p.geo.albersUsa = function() {
  var t = p.geo.albers(), n = p.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), e = p.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, a = {
    point: function(l, c) {
      r = [l, c];
    }
  }, i, u, o;
  function s(l) {
    var c = l[0], f = l[1];
    return r = null, i(c, f), r || (u(c, f), r) || o(c, f), r;
  }
  return s.invert = function(l) {
    var c = t.scale(), f = t.translate(), h = (l[0] - f[0]) / c, g = (l[1] - f[1]) / c;
    return (g >= 0.12 && g < 0.234 && h >= -0.425 && h < -0.214 ? n : g >= 0.166 && g < 0.234 && h >= -0.214 && h < -0.115 ? e : t).invert(l);
  }, s.stream = function(l) {
    var c = t.stream(l), f = n.stream(l), h = e.stream(l);
    return {
      point: function(g, M) {
        c.point(g, M), f.point(g, M), h.point(g, M);
      },
      sphere: function() {
        c.sphere(), f.sphere(), h.sphere();
      },
      lineStart: function() {
        c.lineStart(), f.lineStart(), h.lineStart();
      },
      lineEnd: function() {
        c.lineEnd(), f.lineEnd(), h.lineEnd();
      },
      polygonStart: function() {
        c.polygonStart(), f.polygonStart(), h.polygonStart();
      },
      polygonEnd: function() {
        c.polygonEnd(), f.polygonEnd(), h.polygonEnd();
      }
    };
  }, s.precision = function(l) {
    return arguments.length ? (t.precision(l), n.precision(l), e.precision(l), s) : t.precision();
  }, s.scale = function(l) {
    return arguments.length ? (t.scale(l), n.scale(l * 0.35), e.scale(l), s.translate(t.translate())) : t.scale();
  }, s.translate = function(l) {
    if (!arguments.length)
      return t.translate();
    var c = t.scale(), f = +l[0], h = +l[1];
    return i = t.translate(l).clipExtent([[f - 0.455 * c, h - 0.238 * c], [f + 0.455 * c, h + 0.238 * c]]).stream(a).point, u = n.translate([f - 0.307 * c, h + 0.201 * c]).clipExtent([[f - 0.425 * c + O, h + 0.12 * c + O], [f - 0.214 * c - O, h + 0.234 * c - O]]).stream(a).point, o = e.translate([f - 0.205 * c, h + 0.212 * c]).clipExtent([[f - 0.214 * c + O, h + 0.166 * c + O], [f - 0.115 * c - O, h + 0.234 * c - O]]).stream(a).point, s;
  }, s.scale(1070);
};
var Aa, qa, ln = {
  point: at,
  lineStart: at,
  lineEnd: at,
  polygonStart: function() {
    qa = 0, ln.lineStart = Wf;
  },
  polygonEnd: function() {
    ln.lineStart = ln.lineEnd = ln.point = at, Aa += Q(qa / 2);
  }
};
function Wf() {
  var t, n, e, r;
  ln.point = function(i, u) {
    ln.point = a, t = e = i, n = r = u;
  };
  function a(i, u) {
    qa += r * i - e * u, e = i, r = u;
  }
  ln.lineEnd = function() {
    a(t, n);
  };
}
var dr, Mr, vr, mr, Xf = {
  point: $f,
  lineStart: at,
  lineEnd: at,
  polygonStart: at,
  polygonEnd: at
};
function $f(t, n) {
  t < dr && (dr = t), t > vr && (vr = t), n < Mr && (Mr = n), n > mr && (mr = n);
}
function Kf() {
  var t = tu(4.5), n = [], e = {
    point: r,
    lineStart: function() {
      e.point = a;
    },
    lineEnd: u,
    polygonStart: function() {
      e.lineEnd = o;
    },
    polygonEnd: function() {
      e.lineEnd = u, e.point = r;
    },
    pointRadius: function(s) {
      return t = tu(s), e;
    },
    result: function() {
      if (n.length) {
        var s = n.join("");
        return n = [], s;
      }
    }
  };
  function r(s, l) {
    n.push("M", s, ",", l, t);
  }
  function a(s, l) {
    n.push("M", s, ",", l), e.point = i;
  }
  function i(s, l) {
    n.push("L", s, ",", l);
  }
  function u() {
    e.point = r;
  }
  function o() {
    n.push("Z");
  }
  return e;
}
function tu(t) {
  return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
}
var Rt = {
  point: Ln,
  lineStart: nu,
  lineEnd: eu,
  polygonStart: function() {
    Rt.lineStart = Jf;
  },
  polygonEnd: function() {
    Rt.point = Ln, Rt.lineStart = nu, Rt.lineEnd = eu;
  }
};
function Ln(t, n) {
  Nn += t, Tn += n, ++Xt;
}
function nu() {
  var t, n;
  Rt.point = function(r, a) {
    Rt.point = e, Ln(t = r, n = a);
  };
  function e(r, a) {
    var i = r - t, u = a - n, o = Math.sqrt(i * i + u * u);
    pn += o * (t + r) / 2, dn += o * (n + a) / 2, Bt += o, Ln(t = r, n = a);
  }
}
function eu() {
  Rt.point = Ln;
}
function Jf() {
  var t, n, e, r;
  Rt.point = function(i, u) {
    Rt.point = a, Ln(t = e = i, n = r = u);
  };
  function a(i, u) {
    var o = i - e, s = u - r, l = Math.sqrt(o * o + s * s);
    pn += l * (e + i) / 2, dn += l * (r + u) / 2, Bt += l, l = r * i - e * u, Yn += l * (e + i), Qn += l * (r + u), sn += l * 3, Ln(e = i, r = u);
  }
  Rt.lineEnd = function() {
    a(t, n);
  };
}
function th(t) {
  var n = 4.5, e = {
    point: r,
    lineStart: function() {
      e.point = a;
    },
    lineEnd: u,
    polygonStart: function() {
      e.lineEnd = o;
    },
    polygonEnd: function() {
      e.lineEnd = u, e.point = r;
    },
    pointRadius: function(s) {
      return n = s, e;
    },
    result: at
  };
  function r(s, l) {
    t.moveTo(s + n, l), t.arc(s, l, n, 0, zt);
  }
  function a(s, l) {
    t.moveTo(s, l), e.point = i;
  }
  function i(s, l) {
    t.lineTo(s, l);
  }
  function u() {
    e.point = r;
  }
  function o() {
    t.closePath();
  }
  return e;
}
function cl(t) {
  var n = 0.5, e = Math.cos(30 * Y), r = 16;
  function a(s) {
    return (r ? u : i)(s);
  }
  function i(s) {
    return hl(s, function(l, c) {
      l = t(l, c), s.point(l[0], l[1]);
    });
  }
  function u(s) {
    var l, c, f, h, g, M, d, v, m, b, y, x, P = {
      point: _,
      lineStart: w,
      lineEnd: z,
      polygonStart: function() {
        s.polygonStart(), P.lineStart = T;
      },
      polygonEnd: function() {
        s.polygonEnd(), P.lineStart = w;
      }
    };
    function _(R, A) {
      R = t(R, A), s.point(R[0], R[1]);
    }
    function w() {
      v = NaN, P.point = S, s.lineStart();
    }
    function S(R, A) {
      var D = qn([R, A]), C = t(R, A);
      o(v, m, d, b, y, x, v = C[0], m = C[1], d = R, b = D[0], y = D[1], x = D[2], r, s), s.point(v, m);
    }
    function z() {
      P.point = _, s.lineEnd();
    }
    function T() {
      w(), P.point = q, P.lineEnd = L;
    }
    function q(R, A) {
      S(l = R, A), c = v, f = m, h = b, g = y, M = x, P.point = S;
    }
    function L() {
      o(v, m, d, b, y, x, c, f, l, h, g, M, r, s), P.lineEnd = z, z();
    }
    return P;
  }
  function o(s, l, c, f, h, g, M, d, v, m, b, y, x, P) {
    var _ = M - s, w = d - l, S = _ * _ + w * w;
    if (S > 4 * n && x--) {
      var z = f + m, T = h + b, q = g + y, L = Math.sqrt(z * z + T * T + q * q), R = Math.asin(q /= L), A = Q(Q(q) - 1) < O || Q(c - v) < O ? (c + v) / 2 : Math.atan2(T, z), D = t(A, R), C = D[0], N = D[1], I = C - s, F = N - l, H = w * I - _ * F;
      (H * H / S > n || Q((_ * I + w * F) / S - 0.5) > 0.3 || f * m + h * b + g * y < e) && (o(s, l, c, f, h, g, C, N, A, z /= L, T /= L, q, x, P), P.point(C, N), o(C, N, A, z, T, q, M, d, v, m, b, y, x, P));
    }
  }
  return a.precision = function(s) {
    return arguments.length ? (r = (n = s * s) > 0 && 16, a) : Math.sqrt(n);
  }, a;
}
p.geo.path = function() {
  var t = 4.5, n, e, r, a, i;
  function u(s) {
    return s && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!i || !i.valid) && (i = r(a)), p.geo.stream(s, i)), a.result();
  }
  u.area = function(s) {
    return Aa = 0, p.geo.stream(s, r(ln)), Aa;
  }, u.centroid = function(s) {
    return Nn = Tn = Xt = pn = dn = Bt = Yn = Qn = sn = 0, p.geo.stream(s, r(Rt)), sn ? [Yn / sn, Qn / sn] : Bt ? [pn / Bt, dn / Bt] : Xt ? [Nn / Xt, Tn / Xt] : [NaN, NaN];
  }, u.bounds = function(s) {
    return vr = mr = -(dr = Mr = 1 / 0), p.geo.stream(s, r(Xf)), [[dr, Mr], [vr, mr]];
  }, u.projection = function(s) {
    return arguments.length ? (r = (n = s) ? s.stream || nh(s) : ot, o()) : n;
  }, u.context = function(s) {
    return arguments.length ? (a = (e = s) == null ? new Kf() : new th(s), typeof t != "function" && a.pointRadius(t), o()) : e;
  }, u.pointRadius = function(s) {
    return arguments.length ? (t = typeof s == "function" ? s : (a.pointRadius(+s), +s), u) : t;
  };
  function o() {
    return i = null, u;
  }
  return u.projection(p.geo.albersUsa()).context(null);
};
function nh(t) {
  var n = cl(function(e, r) {
    return t([e * nt, r * nt]);
  });
  return function(e) {
    return gl(n(e));
  };
}
p.geo.transform = function(t) {
  return {
    stream: function(n) {
      var e = new fl(n);
      for (var r in t)
        e[r] = t[r];
      return e;
    }
  };
};
function fl(t) {
  this.stream = t;
}
fl.prototype = {
  point: function(t, n) {
    this.stream.point(t, n);
  },
  sphere: function() {
    this.stream.sphere();
  },
  lineStart: function() {
    this.stream.lineStart();
  },
  lineEnd: function() {
    this.stream.lineEnd();
  },
  polygonStart: function() {
    this.stream.polygonStart();
  },
  polygonEnd: function() {
    this.stream.polygonEnd();
  }
};
function hl(t, n) {
  return {
    point: n,
    sphere: function() {
      t.sphere();
    },
    lineStart: function() {
      t.lineStart();
    },
    lineEnd: function() {
      t.lineEnd();
    },
    polygonStart: function() {
      t.polygonStart();
    },
    polygonEnd: function() {
      t.polygonEnd();
    }
  };
}
p.geo.projection = _n;
p.geo.projectionMutator = Wi;
function _n(t) {
  return Wi(function() {
    return t;
  })();
}
function Wi(t) {
  var n, e, r, a = cl(function(S, z) {
    return S = n(S, z), [S[0] * i + g, M - S[1] * i];
  }), i = 150, u = 480, o = 250, s = 0, l = 0, c = 0, f = 0, h = 0, g, M, d = Ko, v = ot, m = null, b = null, y;
  function x(S) {
    return S = r(S[0] * Y, S[1] * Y), [S[0] * i + g, M - S[1] * i];
  }
  function P(S) {
    return S = r.invert((S[0] - g) / i, (M - S[1]) / i), S && [S[0] * nt, S[1] * nt];
  }
  x.stream = function(S) {
    return y && (y.valid = !1), y = gl(d(e, a(v(S)))), y.valid = !0, y;
  }, x.clipAngle = function(S) {
    return arguments.length ? (d = S == null ? (m = S, Ko) : Zf((m = +S) * Y), w()) : m;
  }, x.clipExtent = function(S) {
    return arguments.length ? (b = S, v = S ? ll(S[0][0], S[0][1], S[1][0], S[1][1]) : ot, w()) : b;
  }, x.scale = function(S) {
    return arguments.length ? (i = +S, _()) : i;
  }, x.translate = function(S) {
    return arguments.length ? (u = +S[0], o = +S[1], _()) : [u, o];
  }, x.center = function(S) {
    return arguments.length ? (s = S[0] % 360 * Y, l = S[1] % 360 * Y, _()) : [s * nt, l * nt];
  }, x.rotate = function(S) {
    return arguments.length ? (c = S[0] % 360 * Y, f = S[1] % 360 * Y, h = S.length > 2 ? S[2] % 360 * Y : 0, _()) : [c * nt, f * nt, h * nt];
  }, p.rebind(x, a, "precision");
  function _() {
    r = al(e = Xi(c, f, h), n);
    var S = n(s, l);
    return g = u - S[0] * i, M = o + S[1] * i, w();
  }
  function w() {
    return y && (y.valid = !1, y = null), x;
  }
  return function() {
    return n = t.apply(this, arguments), x.invert = n.invert && P, _();
  };
}
function gl(t) {
  return hl(t, function(n, e) {
    t.point(n * Y, e * Y);
  });
}
function ce(t, n) {
  return [t, n];
}
(p.geo.equirectangular = function() {
  return _n(ce);
}).raw = ce.invert = ce;
p.geo.rotation = function(t) {
  t = Xi(t[0] % 360 * Y, t[1] * Y, t.length > 2 ? t[2] * Y : 0);
  function n(e) {
    return e = t(e[0] * Y, e[1] * Y), e[0] *= nt, e[1] *= nt, e;
  }
  return n.invert = function(e) {
    return e = t.invert(e[0] * Y, e[1] * Y), e[0] *= nt, e[1] *= nt, e;
  }, n;
};
function pl(t, n) {
  return [t > V ? t - zt : t < -V ? t + zt : t, n];
}
pl.invert = ce;
function Xi(t, n, e) {
  return t ? n || e ? al(au(t), iu(n, e)) : au(t) : n || e ? iu(n, e) : pl;
}
function ru(t) {
  return function(n, e) {
    return n += t, [n > V ? n - zt : n < -V ? n + zt : n, e];
  };
}
function au(t) {
  var n = ru(t);
  return n.invert = ru(-t), n;
}
function iu(t, n) {
  var e = Math.cos(t), r = Math.sin(t), a = Math.cos(n), i = Math.sin(n);
  function u(o, s) {
    var l = Math.cos(s), c = Math.cos(o) * l, f = Math.sin(o) * l, h = Math.sin(s), g = h * e + c * r;
    return [Math.atan2(f * a - g * i, c * e - h * r), gn(g * a + f * i)];
  }
  return u.invert = function(o, s) {
    var l = Math.cos(s), c = Math.cos(o) * l, f = Math.sin(o) * l, h = Math.sin(s), g = h * a - f * i;
    return [Math.atan2(f * a + h * i, c * e + g * r), gn(g * e - c * r)];
  }, u;
}
p.geo.circle = function() {
  var t = [0, 0], n, e = 6, r;
  function a() {
    var i = typeof t == "function" ? t.apply(this, arguments) : t, u = Xi(-i[0] * Y, -i[1] * Y, 0).invert, o = [];
    return r(null, null, 1, {
      point: function(s, l) {
        o.push(s = u(s, l)), s[0] *= nt, s[1] *= nt;
      }
    }), {
      type: "Polygon",
      coordinates: [o]
    };
  }
  return a.origin = function(i) {
    return arguments.length ? (t = i, a) : t;
  }, a.angle = function(i) {
    return arguments.length ? (r = Na((n = +i) * Y, e * Y), a) : n;
  }, a.precision = function(i) {
    return arguments.length ? (r = Na(n * Y, (e = +i) * Y), a) : e;
  }, a.angle(90);
};
function Na(t, n) {
  var e = Math.cos(t), r = Math.sin(t);
  return function(a, i, u, o) {
    var s = u * n;
    a != null ? (a = ou(e, a), i = ou(e, i), (u > 0 ? a < i : a > i) && (a += u * zt)) : (a = t + u * zt, i = t - 0.5 * s);
    for (var l, c = a; u > 0 ? c > i : c < i; c -= s)
      o.point((l = gr([e, -r * Math.cos(c), -r * Math.sin(c)]))[0], l[1]);
  };
}
function ou(t, n) {
  var e = qn(n);
  e[0] -= t, hr(e);
  var r = Hs(-e[1]);
  return ((-e[2] < 0 ? -r : r) + 2 * Math.PI - O) % (2 * Math.PI);
}
p.geo.distance = function(t, n) {
  var e = (n[0] - t[0]) * Y, r = t[1] * Y, a = n[1] * Y, i = Math.sin(e), u = Math.cos(e), o = Math.sin(r), s = Math.cos(r), l = Math.sin(a), c = Math.cos(a), f;
  return Math.atan2(Math.sqrt((f = c * i) * f + (f = s * l - o * c * u) * f), o * l + s * c * u);
};
p.geo.graticule = function() {
  var t, n, e, r, a, i, u, o, s = 10, l = s, c = 90, f = 360, h, g, M, d, v = 2.5;
  function m() {
    return {
      type: "MultiLineString",
      coordinates: b()
    };
  }
  function b() {
    return p.range(Math.ceil(r / c) * c, e, c).map(M).concat(p.range(Math.ceil(o / f) * f, u, f).map(d)).concat(p.range(Math.ceil(n / s) * s, t, s).filter(function(y) {
      return Q(y % c) > O;
    }).map(h)).concat(p.range(Math.ceil(i / l) * l, a, l).filter(function(y) {
      return Q(y % f) > O;
    }).map(g));
  }
  return m.lines = function() {
    return b().map(function(y) {
      return {
        type: "LineString",
        coordinates: y
      };
    });
  }, m.outline = function() {
    return {
      type: "Polygon",
      coordinates: [M(r).concat(d(u).slice(1), M(e).reverse().slice(1), d(o).reverse().slice(1))]
    };
  }, m.extent = function(y) {
    return arguments.length ? m.majorExtent(y).minorExtent(y) : m.minorExtent();
  }, m.majorExtent = function(y) {
    return arguments.length ? (r = +y[0][0], e = +y[1][0], o = +y[0][1], u = +y[1][1], r > e && (y = r, r = e, e = y), o > u && (y = o, o = u, u = y), m.precision(v)) : [[r, o], [e, u]];
  }, m.minorExtent = function(y) {
    return arguments.length ? (n = +y[0][0], t = +y[1][0], i = +y[0][1], a = +y[1][1], n > t && (y = n, n = t, t = y), i > a && (y = i, i = a, a = y), m.precision(v)) : [[n, i], [t, a]];
  }, m.step = function(y) {
    return arguments.length ? m.majorStep(y).minorStep(y) : m.minorStep();
  }, m.majorStep = function(y) {
    return arguments.length ? (c = +y[0], f = +y[1], m) : [c, f];
  }, m.minorStep = function(y) {
    return arguments.length ? (s = +y[0], l = +y[1], m) : [s, l];
  }, m.precision = function(y) {
    return arguments.length ? (v = +y, h = uu(i, a, 90), g = su(n, t, v), M = uu(o, u, 90), d = su(r, e, v), m) : v;
  }, m.majorExtent([[-180, -90 + O], [180, 90 - O]]).minorExtent([[-180, -80 - O], [180, 80 + O]]);
};
function uu(t, n, e) {
  var r = p.range(t, n - O, e).concat(n);
  return function(a) {
    return r.map(function(i) {
      return [a, i];
    });
  };
}
function su(t, n, e) {
  var r = p.range(t, n - O, e).concat(n);
  return function(a) {
    return r.map(function(i) {
      return [i, a];
    });
  };
}
function $i(t) {
  return t.source;
}
function Ki(t) {
  return t.target;
}
p.geo.greatArc = function() {
  var t = $i, n, e = Ki, r;
  function a() {
    return {
      type: "LineString",
      coordinates: [n || t.apply(this, arguments), r || e.apply(this, arguments)]
    };
  }
  return a.distance = function() {
    return p.geo.distance(n || t.apply(this, arguments), r || e.apply(this, arguments));
  }, a.source = function(i) {
    return arguments.length ? (t = i, n = typeof i == "function" ? null : i, a) : t;
  }, a.target = function(i) {
    return arguments.length ? (e = i, r = typeof i == "function" ? null : i, a) : e;
  }, a.precision = function() {
    return arguments.length ? a : 0;
  }, a;
};
p.geo.interpolate = function(t, n) {
  return eh(t[0] * Y, t[1] * Y, n[0] * Y, n[1] * Y);
};
function eh(t, n, e, r) {
  var a = Math.cos(n), i = Math.sin(n), u = Math.cos(r), o = Math.sin(r), s = a * Math.cos(t), l = a * Math.sin(t), c = u * Math.cos(e), f = u * Math.sin(e), h = 2 * Math.asin(Math.sqrt(jo(r - n) + a * u * jo(e - t))), g = 1 / Math.sin(h), M = h ? function(d) {
    var v = Math.sin(d *= h) * g, m = Math.sin(h - d) * g, b = m * s + v * c, y = m * l + v * f, x = m * i + v * o;
    return [Math.atan2(y, b) * nt, Math.atan2(x, Math.sqrt(b * b + y * y)) * nt];
  } : function() {
    return [t * nt, n * nt];
  };
  return M.distance = h, M;
}
p.geo.length = function(t) {
  return Ta = 0, p.geo.stream(t, jn), Ta;
};
var Ta, jn = {
  sphere: at,
  point: at,
  lineStart: rh,
  lineEnd: at,
  polygonStart: at,
  polygonEnd: at
};
function rh() {
  var t, n, e;
  jn.point = function(a, i) {
    t = a * Y, n = Math.sin(i *= Y), e = Math.cos(i), jn.point = r;
  }, jn.lineEnd = function() {
    jn.point = jn.lineEnd = at;
  };
  function r(a, i) {
    var u = Math.sin(i *= Y), o = Math.cos(i), s = Q((a *= Y) - t), l = Math.cos(s);
    Ta += Math.atan2(Math.sqrt((s = o * Math.sin(s)) * s + (s = e * u - n * o * l) * s), n * u + e * o * l), t = a, n = u, e = o;
  }
}
function me(t, n) {
  function e(r, a) {
    var i = Math.cos(r), u = Math.cos(a), o = t(i * u);
    return [o * u * Math.sin(r), o * Math.sin(a)];
  }
  return e.invert = function(r, a) {
    var i = Math.sqrt(r * r + a * a), u = n(i), o = Math.sin(u), s = Math.cos(u);
    return [Math.atan2(r * o, i * s), Math.asin(i && a * o / i)];
  }, e;
}
var lu = me(function(t) {
  return Math.sqrt(2 / (1 + t));
}, function(t) {
  return 2 * Math.asin(t / 2);
});
(p.geo.azimuthalEqualArea = function() {
  return _n(lu);
}).raw = lu;
var cu = me(function(t) {
  var n = Math.acos(t);
  return n && n / Math.sin(n);
}, ot);
(p.geo.azimuthalEquidistant = function() {
  return _n(cu);
}).raw = cu;
function fu(t, n) {
  var e = Math.cos(t), r = function(o) {
    return Math.tan(V / 4 + o / 2);
  }, a = t === n ? Math.sin(t) : Math.log(e / Math.cos(n)) / Math.log(r(n) / r(t)), i = e * Math.pow(r(t), a) / a;
  if (!a)
    return yr;
  function u(o, s) {
    i > 0 ? s < -et + O && (s = -et + O) : s > et - O && (s = et - O);
    var l = i / Math.pow(r(s), a);
    return [l * Math.sin(a * o), i - l * Math.cos(a * o)];
  }
  return u.invert = function(o, s) {
    var l = i - s, c = Us(a) * Math.sqrt(o * o + l * l);
    return [Math.atan2(o, l) / a, 2 * Math.atan(Math.pow(i / c, 1 / a)) - et];
  }, u;
}
(p.geo.conicConformal = function() {
  return Zi(fu);
}).raw = fu;
function hu(t, n) {
  var e = Math.cos(t), r = t === n ? Math.sin(t) : (e - Math.cos(n)) / (n - t), a = e / r + t;
  if (Q(r) < O)
    return ce;
  function i(u, o) {
    var s = a - o;
    return [s * Math.sin(r * u), a - s * Math.cos(r * u)];
  }
  return i.invert = function(u, o) {
    var s = a - o;
    return [Math.atan2(u, s) / r, a - Us(r) * Math.sqrt(u * u + s * s)];
  }, i;
}
(p.geo.conicEquidistant = function() {
  return Zi(hu);
}).raw = hu;
var gu = me(function(t) {
  return 1 / t;
}, Math.atan);
(p.geo.gnomonic = function() {
  return _n(gu);
}).raw = gu;
function yr(t, n) {
  return [t, Math.log(Math.tan(V / 4 + n / 2))];
}
yr.invert = function(t, n) {
  return [t, 2 * Math.atan(Math.exp(n)) - et];
};
function dl(t) {
  var n = _n(t), e = n.scale, r = n.translate, a = n.clipExtent, i;
  return n.scale = function() {
    var u = e.apply(n, arguments);
    return u === n ? i ? n.clipExtent(null) : n : u;
  }, n.translate = function() {
    var u = r.apply(n, arguments);
    return u === n ? i ? n.clipExtent(null) : n : u;
  }, n.clipExtent = function(u) {
    var o = a.apply(n, arguments);
    if (o === n) {
      if (i = u == null) {
        var s = V * e(), l = r();
        a([[l[0] - s, l[1] - s], [l[0] + s, l[1] + s]]);
      }
    } else
      i && (o = null);
    return o;
  }, n.clipExtent(null);
}
(p.geo.mercator = function() {
  return dl(yr);
}).raw = yr;
var pu = me(function() {
  return 1;
}, Math.asin);
(p.geo.orthographic = function() {
  return _n(pu);
}).raw = pu;
var du = me(function(t) {
  return 1 / (1 + t);
}, function(t) {
  return 2 * Math.atan(t);
});
(p.geo.stereographic = function() {
  return _n(du);
}).raw = du;
function La(t, n) {
  return [Math.log(Math.tan(V / 4 + n / 2)), -t];
}
La.invert = function(t, n) {
  return [-n, 2 * Math.atan(Math.exp(t)) - et];
};
(p.geo.transverseMercator = function() {
  var t = dl(La), n = t.center, e = t.rotate;
  return t.center = function(r) {
    return r ? n([-r[1], r[0]]) : (r = n(), [r[1], -r[0]]);
  }, t.rotate = function(r) {
    return r ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]);
}).raw = La;
p.geom = {};
function Vn(t) {
  return t[0];
}
function ye(t) {
  return t[1];
}
p.geom.hull = function(t) {
  var n = Vn, e = ye;
  if (arguments.length)
    return r(t);
  function r(a) {
    if (a.length < 3)
      return [];
    var i = J(n), u = J(e), o, s = a.length, l = [], c = [];
    for (o = 0; o < s; o++)
      l.push([+i.call(this, a[o], o), +u.call(this, a[o], o), o]);
    for (l.sort(ah), o = 0; o < s; o++)
      c.push([l[o][0], -l[o][1]]);
    var f = Mu(l), h = Mu(c), g = h[0] === f[0], M = h[h.length - 1] === f[f.length - 1], d = [];
    for (o = f.length - 1; o >= 0; --o)
      d.push(a[l[f[o]][2]]);
    for (o = +g; o < h.length - M; ++o)
      d.push(a[l[h[o]][2]]);
    return d;
  }
  return r.x = function(a) {
    return arguments.length ? (n = a, r) : n;
  }, r.y = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r;
};
function Mu(t) {
  for (var n = t.length, e = [0, 1], r = 2, a = 2; a < n; a++) {
    for (; r > 1 && ka(t[e[r - 2]], t[e[r - 1]], t[a]) <= 0; )
      --r;
    e[r++] = a;
  }
  return e.slice(0, r);
}
function ah(t, n) {
  return t[0] - n[0] || t[1] - n[1];
}
p.geom.polygon = function(t) {
  return Nr(t, Rr), t;
};
var Rr = p.geom.polygon.prototype = [];
Rr.area = function() {
  for (var t = -1, n = this.length, e, r = this[n - 1], a = 0; ++t < n; )
    e = r, r = this[t], a += e[1] * r[0] - e[0] * r[1];
  return a * 0.5;
};
Rr.centroid = function(t) {
  var n = -1, e = this.length, r = 0, a = 0, i, u = this[e - 1], o;
  for (arguments.length || (t = -1 / (6 * this.area())); ++n < e; )
    i = u, u = this[n], o = i[0] * u[1] - u[0] * i[1], r += (i[0] + u[0]) * o, a += (i[1] + u[1]) * o;
  return [r * t, a * t];
};
Rr.clip = function(t) {
  for (var n, e = vu(t), r = -1, a = this.length - vu(this), i, u, o = this[a - 1], s, l, c; ++r < a; ) {
    for (n = t.slice(), t.length = 0, s = this[r], l = n[(u = n.length - e) - 1], i = -1; ++i < u; )
      c = n[i], ta(c, o, s) ? (ta(l, o, s) || t.push(Da(l, c, o, s)), t.push(c)) : ta(l, o, s) && t.push(Da(l, c, o, s)), l = c;
    e && t.push(t[0]), o = s;
  }
  return t;
};
function ta(t, n, e) {
  return (e[0] - n[0]) * (t[1] - n[1]) < (e[1] - n[1]) * (t[0] - n[0]);
}
function Da(t, n, e, r) {
  var a = t[0], i = e[0], u = n[0] - a, o = r[0] - i, s = t[1], l = e[1], c = n[1] - s, f = r[1] - l, h = (o * (s - l) - f * (a - i)) / (f * u - o * c);
  return [a + h * u, s + h * c];
}
function vu(t) {
  var n = t[0], e = t[t.length - 1];
  return !(n[0] - e[0] || n[1] - e[1]);
}
var Gn, Pn, Un, Ml = [], Ji, Me, vl = [];
function ih() {
  Ir(this), this.edge = this.site = this.circle = null;
}
function mu(t) {
  var n = Ml.pop() || new ih();
  return n.site = t, n;
}
function na(t) {
  Hn(t), Un.remove(t), Ml.push(t), Ir(t);
}
function oh(t) {
  var n = t.circle, e = n.x, r = n.cy, a = {
    x: e,
    y: r
  }, i = t.P, u = t.N, o = [t];
  na(t);
  for (var s = i; s.circle && Q(e - s.circle.x) < O && Q(r - s.circle.cy) < O; )
    i = s.P, o.unshift(s), na(s), s = i;
  o.unshift(s), Hn(s);
  for (var l = u; l.circle && Q(e - l.circle.x) < O && Q(r - l.circle.cy) < O; )
    u = l.N, o.push(l), na(l), l = u;
  o.push(l), Hn(l);
  var c = o.length, f;
  for (f = 1; f < c; ++f)
    l = o[f], s = o[f - 1], _r(l.edge, s.site, l.site, a);
  s = o[0], l = o[c - 1], l.edge = ue(s.site, l.site, null, a), On(s), On(l);
}
function uh(t) {
  for (var n = t.x, e = t.y, r, a, i, u, o = Un._; o; )
    if (i = ml(o, e) - n, i > O)
      o = o.L;
    else if (u = n - sh(o, e), u > O) {
      if (!o.R) {
        r = o;
        break;
      }
      o = o.R;
    } else {
      i > -O ? (r = o.P, a = o) : u > -O ? (r = o, a = o.N) : r = a = o;
      break;
    }
  var s = mu(t);
  if (Un.insert(r, s), !(!r && !a)) {
    if (r === a) {
      Hn(r), a = mu(r.site), Un.insert(s, a), s.edge = a.edge = ue(r.site, s.site), On(r), On(a);
      return;
    }
    if (!a) {
      s.edge = ue(r.site, s.site);
      return;
    }
    Hn(r), Hn(a);
    var l = r.site, c = l.x, f = l.y, h = t.x - c, g = t.y - f, M = a.site, d = M.x - c, v = M.y - f, m = 2 * (h * v - g * d), b = h * h + g * g, y = d * d + v * v, x = {
      x: (v * b - g * y) / m + c,
      y: (h * y - d * b) / m + f
    };
    _r(a.edge, l, M, x), s.edge = ue(l, t, null, x), a.edge = ue(t, M, null, x), On(r), On(a);
  }
}
function ml(t, n) {
  var e = t.site, r = e.x, a = e.y, i = a - n;
  if (!i)
    return r;
  var u = t.P;
  if (!u)
    return -1 / 0;
  e = u.site;
  var o = e.x, s = e.y, l = s - n;
  if (!l)
    return o;
  var c = o - r, f = 1 / i - 1 / l, h = c / l;
  return f ? (-h + Math.sqrt(h * h - 2 * f * (c * c / (-2 * l) - s + l / 2 + a - i / 2))) / f + r : (r + o) / 2;
}
function sh(t, n) {
  var e = t.N;
  if (e)
    return ml(e, n);
  var r = t.site;
  return r.y === n ? r.x : 1 / 0;
}
function yl(t) {
  this.site = t, this.edges = [];
}
yl.prototype.prepare = function() {
  for (var t = this.edges, n = t.length, e; n--; )
    e = t[n].edge, (!e.b || !e.a) && t.splice(n, 1);
  return t.sort(_l), t.length;
};
function lh(t) {
  for (var n = t[0][0], e = t[1][0], r = t[0][1], a = t[1][1], i, u, o, s, l = Pn, c = l.length, f, h, g, M, d, v; c--; )
    if (f = l[c], !(!f || !f.prepare()))
      for (g = f.edges, M = g.length, h = 0; h < M; )
        v = g[h].end(), o = v.x, s = v.y, d = g[++h % M].start(), i = d.x, u = d.y, (Q(o - i) > O || Q(s - u) > O) && (g.splice(h, 0, new wr(gh(f.site, v, Q(o - n) < O && a - s > O ? {
          x: n,
          y: Q(i - n) < O ? u : a
        } : Q(s - a) < O && e - o > O ? {
          x: Q(u - a) < O ? i : e,
          y: a
        } : Q(o - e) < O && s - r > O ? {
          x: e,
          y: Q(i - e) < O ? u : r
        } : Q(s - r) < O && o - n > O ? {
          x: Q(u - r) < O ? i : n,
          y: r
        } : null), f.site, null)), ++M);
}
function _l(t, n) {
  return n.angle - t.angle;
}
function ch() {
  Ir(this), this.x = this.y = this.arc = this.site = this.cy = null;
}
function On(t) {
  var n = t.P, e = t.N;
  if (!(!n || !e)) {
    var r = n.site, a = t.site, i = e.site;
    if (r !== i) {
      var u = a.x, o = a.y, s = r.x - u, l = r.y - o, c = i.x - u, v = i.y - o, f = 2 * (s * v - l * c);
      if (!(f >= -ar)) {
        var h = s * s + l * l, g = c * c + v * v, M = (v * h - l * g) / f, d = (s * g - c * h) / f, v = d + o, m = vl.pop() || new ch();
        m.arc = t, m.site = a, m.x = M + u, m.y = v + Math.sqrt(M * M + d * d), m.cy = v, t.circle = m;
        for (var b = null, y = Me._; y; )
          if (m.y < y.y || m.y === y.y && m.x <= y.x)
            if (y.L)
              y = y.L;
            else {
              b = y.P;
              break;
            }
          else if (y.R)
            y = y.R;
          else {
            b = y;
            break;
          }
        Me.insert(b, m), b || (Ji = m);
      }
    }
  }
}
function Hn(t) {
  var n = t.circle;
  n && (n.P || (Ji = n.N), Me.remove(n), vl.push(n), Ir(n), t.circle = null);
}
function fh(t) {
  for (var n = Gn, e = sl(t[0][0], t[0][1], t[1][0], t[1][1]), r = n.length, a; r--; )
    a = n[r], (!hh(a, t) || !e(a) || Q(a.a.x - a.b.x) < O && Q(a.a.y - a.b.y) < O) && (a.a = a.b = null, n.splice(r, 1));
}
function hh(t, n) {
  var e = t.b;
  if (e)
    return !0;
  var r = t.a, a = n[0][0], i = n[1][0], u = n[0][1], o = n[1][1], s = t.l, l = t.r, c = s.x, f = s.y, h = l.x, g = l.y, M = (c + h) / 2, d = (f + g) / 2, v, m;
  if (g === f) {
    if (M < a || M >= i)
      return;
    if (c > h) {
      if (!r)
        r = {
          x: M,
          y: u
        };
      else if (r.y >= o)
        return;
      e = {
        x: M,
        y: o
      };
    } else {
      if (!r)
        r = {
          x: M,
          y: o
        };
      else if (r.y < u)
        return;
      e = {
        x: M,
        y: u
      };
    }
  } else if (v = (c - h) / (g - f), m = d - v * M, v < -1 || v > 1)
    if (c > h) {
      if (!r)
        r = {
          x: (u - m) / v,
          y: u
        };
      else if (r.y >= o)
        return;
      e = {
        x: (o - m) / v,
        y: o
      };
    } else {
      if (!r)
        r = {
          x: (o - m) / v,
          y: o
        };
      else if (r.y < u)
        return;
      e = {
        x: (u - m) / v,
        y: u
      };
    }
  else if (f < g) {
    if (!r)
      r = {
        x: a,
        y: v * a + m
      };
    else if (r.x >= i)
      return;
    e = {
      x: i,
      y: v * i + m
    };
  } else {
    if (!r)
      r = {
        x: i,
        y: v * i + m
      };
    else if (r.x < a)
      return;
    e = {
      x: a,
      y: v * a + m
    };
  }
  return t.a = r, t.b = e, !0;
}
function wl(t, n) {
  this.l = t, this.r = n, this.a = this.b = null;
}
function ue(t, n, e, r) {
  var a = new wl(t, n);
  return Gn.push(a), e && _r(a, t, n, e), r && _r(a, n, t, r), Pn[t.i].edges.push(new wr(a, t, n)), Pn[n.i].edges.push(new wr(a, n, t)), a;
}
function gh(t, n, e) {
  var r = new wl(t, null);
  return r.a = n, r.b = e, Gn.push(r), r;
}
function _r(t, n, e, r) {
  !t.a && !t.b ? (t.a = r, t.l = n, t.r = e) : t.l === e ? t.b = r : t.a = r;
}
function wr(t, n, e) {
  var r = t.a, a = t.b;
  this.edge = t, this.site = n, this.angle = e ? Math.atan2(e.y - n.y, e.x - n.x) : t.l === n ? Math.atan2(a.x - r.x, r.y - a.y) : Math.atan2(r.x - a.x, a.y - r.y);
}
wr.prototype = {
  start: function() {
    return this.edge.l === this.site ? this.edge.a : this.edge.b;
  },
  end: function() {
    return this.edge.l === this.site ? this.edge.b : this.edge.a;
  }
};
function Ca() {
  this._ = null;
}
function Ir(t) {
  t.U = t.C = t.L = t.R = t.P = t.N = null;
}
Ca.prototype = {
  insert: function(t, n) {
    var e, r, a;
    if (t) {
      if (n.P = t, n.N = t.N, t.N && (t.N.P = n), t.N = n, t.R) {
        for (t = t.R; t.L; )
          t = t.L;
        t.L = n;
      } else
        t.R = n;
      e = t;
    } else
      this._ ? (t = yu(this._), n.P = null, n.N = t, t.P = t.L = n, e = t) : (n.P = n.N = null, this._ = n, e = null);
    for (n.L = n.R = null, n.U = e, n.C = !0, t = n; e && e.C; )
      r = e.U, e === r.L ? (a = r.R, a && a.C ? (e.C = a.C = !1, r.C = !0, t = r) : (t === e.R && (ae(this, e), t = e, e = t.U), e.C = !1, r.C = !0, ie(this, r))) : (a = r.L, a && a.C ? (e.C = a.C = !1, r.C = !0, t = r) : (t === e.L && (ie(this, e), t = e, e = t.U), e.C = !1, r.C = !0, ae(this, r))), e = t.U;
    this._.C = !1;
  },
  remove: function(t) {
    t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
    var n = t.U, e, r = t.L, a = t.R, i, u;
    if (r ? a ? i = yu(a) : i = r : i = a, n ? n.L === t ? n.L = i : n.R = i : this._ = i, r && a ? (u = i.C, i.C = t.C, i.L = r, r.U = i, i !== a ? (n = i.U, i.U = t.U, t = i.R, n.L = t, i.R = a, a.U = i) : (i.U = n, n = i, t = i.R)) : (u = t.C, t = i), t && (t.U = n), !u) {
      if (t && t.C) {
        t.C = !1;
        return;
      }
      do {
        if (t === this._)
          break;
        if (t === n.L) {
          if (e = n.R, e.C && (e.C = !1, n.C = !0, ae(this, n), e = n.R), e.L && e.L.C || e.R && e.R.C) {
            (!e.R || !e.R.C) && (e.L.C = !1, e.C = !0, ie(this, e), e = n.R), e.C = n.C, n.C = e.R.C = !1, ae(this, n), t = this._;
            break;
          }
        } else if (e = n.L, e.C && (e.C = !1, n.C = !0, ie(this, n), e = n.L), e.L && e.L.C || e.R && e.R.C) {
          (!e.L || !e.L.C) && (e.R.C = !1, e.C = !0, ae(this, e), e = n.L), e.C = n.C, n.C = e.L.C = !1, ie(this, n), t = this._;
          break;
        }
        e.C = !0, t = n, n = n.U;
      } while (!t.C);
      t && (t.C = !1);
    }
  }
};
function ae(t, n) {
  var e = n, r = n.R, a = e.U;
  a ? a.L === e ? a.L = r : a.R = r : t._ = r, r.U = a, e.U = r, e.R = r.L, e.R && (e.R.U = e), r.L = e;
}
function ie(t, n) {
  var e = n, r = n.L, a = e.U;
  a ? a.L === e ? a.L = r : a.R = r : t._ = r, r.U = a, e.U = r, e.L = r.R, e.L && (e.L.U = e), r.R = e;
}
function yu(t) {
  for (; t.L; )
    t = t.L;
  return t;
}
function ea(t, n) {
  var e = t.sort(ph).pop(), r, a, i;
  for (Gn = [], Pn = new Array(t.length), Un = new Ca(), Me = new Ca(); ; )
    if (i = Ji, e && (!i || e.y < i.y || e.y === i.y && e.x < i.x))
      (e.x !== r || e.y !== a) && (Pn[e.i] = new yl(e), uh(e), r = e.x, a = e.y), e = t.pop();
    else if (i)
      oh(i.arc);
    else
      break;
  n && (fh(n), lh(n));
  var u = {
    cells: Pn,
    edges: Gn
  };
  return Un = Me = Gn = Pn = null, u;
}
function ph(t, n) {
  return n.y - t.y || n.x - t.x;
}
p.geom.voronoi = function(t) {
  var n = Vn, e = ye, r = n, a = e, i = De;
  if (t)
    return u(t);
  function u(s) {
    var l = new Array(s.length), c = i[0][0], f = i[0][1], h = i[1][0], g = i[1][1];
    return ea(o(s), i).cells.forEach(function(M, d) {
      var v = M.edges, m = M.site, b = l[d] = v.length ? v.map(function(y) {
        var x = y.start();
        return [x.x, x.y];
      }) : m.x >= c && m.x <= h && m.y >= f && m.y <= g ? [[c, g], [h, g], [h, f], [c, f]] : [];
      b.point = s[d];
    }), l;
  }
  function o(s) {
    return s.map(function(l, c) {
      return {
        x: Math.round(r(l, c) / O) * O,
        y: Math.round(a(l, c) / O) * O,
        i: c
      };
    });
  }
  return u.links = function(s) {
    return ea(o(s)).edges.filter(function(l) {
      return l.l && l.r;
    }).map(function(l) {
      return {
        source: s[l.l.i],
        target: s[l.r.i]
      };
    });
  }, u.triangles = function(s) {
    var l = [];
    return ea(o(s)).cells.forEach(function(c, f) {
      for (var h = c.site, g = c.edges.sort(_l), M = -1, d = g.length, v, m = g[d - 1].edge, b = m.l === h ? m.r : m.l; ++M < d; )
        v = b, m = g[M].edge, b = m.l === h ? m.r : m.l, f < v.i && f < b.i && dh(h, v, b) < 0 && l.push([s[f], s[v.i], s[b.i]]);
    }), l;
  }, u.x = function(s) {
    return arguments.length ? (r = J(n = s), u) : n;
  }, u.y = function(s) {
    return arguments.length ? (a = J(e = s), u) : e;
  }, u.clipExtent = function(s) {
    return arguments.length ? (i = s ?? De, u) : i === De ? null : i;
  }, u.size = function(s) {
    return arguments.length ? u.clipExtent(s && [[0, 0], s]) : i === De ? null : i && i[1];
  }, u;
};
var De = [[-1e6, -1e6], [1e6, 1e6]];
function dh(t, n, e) {
  return (t.x - e.x) * (n.y - t.y) - (t.x - n.x) * (e.y - t.y);
}
p.geom.delaunay = function(t) {
  return p.geom.voronoi().triangles(t);
};
p.geom.quadtree = function(t, n, e, r, a) {
  var i = Vn, u = ye, o;
  if (o = arguments.length)
    return i = Mh, u = vh, o === 3 && (a = e, r = n, e = n = 0), s(t);
  function s(l) {
    var c, f = J(i), h = J(u), g, M, d, v, m, b, y, x;
    if (n != null)
      m = n, b = e, y = r, x = a;
    else if (y = x = -(m = b = 1 / 0), g = [], M = [], v = l.length, o)
      for (d = 0; d < v; ++d)
        c = l[d], c.x < m && (m = c.x), c.y < b && (b = c.y), c.x > y && (y = c.x), c.y > x && (x = c.y), g.push(c.x), M.push(c.y);
    else
      for (d = 0; d < v; ++d) {
        var P = +f(c = l[d], d), _ = +h(c, d);
        P < m && (m = P), _ < b && (b = _), P > y && (y = P), _ > x && (x = _), g.push(P), M.push(_);
      }
    var w = y - m, S = x - b;
    w > S ? x = b + w : y = m + S;
    function z(L, R, A, D, C, N, I, F) {
      if (!(isNaN(A) || isNaN(D)))
        if (L.leaf) {
          var H = L.x, B = L.y;
          if (H != null)
            if (Q(H - A) + Q(B - D) < 0.01)
              T(L, R, A, D, C, N, I, F);
            else {
              var X = L.point;
              L.x = L.y = L.point = null, T(L, X, H, B, C, N, I, F), T(L, R, A, D, C, N, I, F);
            }
          else
            L.x = A, L.y = D, L.point = R;
        } else
          T(L, R, A, D, C, N, I, F);
    }
    function T(L, R, A, D, C, N, I, F) {
      var H = (C + I) * 0.5, B = (N + F) * 0.5, X = A >= H, K = D >= B, ft = K << 1 | X;
      L.leaf = !1, L = L.nodes[ft] || (L.nodes[ft] = _u()), X ? C = H : I = H, K ? N = B : F = B, z(L, R, A, D, C, N, I, F);
    }
    var q = _u();
    if (q.add = function(L) {
      z(q, L, +f(L, ++d), +h(L, d), m, b, y, x);
    }, q.visit = function(L) {
      se(L, q, m, b, y, x);
    }, q.find = function(L) {
      return mh(q, L[0], L[1], m, b, y, x);
    }, d = -1, n == null) {
      for (; ++d < v; )
        z(q, l[d], g[d], M[d], m, b, y, x);
      --d;
    } else
      l.forEach(q.add);
    return g = M = l = c = null, q;
  }
  return s.x = function(l) {
    return arguments.length ? (i = l, s) : i;
  }, s.y = function(l) {
    return arguments.length ? (u = l, s) : u;
  }, s.extent = function(l) {
    return arguments.length ? (l == null ? n = e = r = a = null : (n = +l[0][0], e = +l[0][1], r = +l[1][0], a = +l[1][1]), s) : n == null ? null : [[n, e], [r, a]];
  }, s.size = function(l) {
    return arguments.length ? (l == null ? n = e = r = a = null : (n = e = 0, r = +l[0], a = +l[1]), s) : n == null ? null : [r - n, a - e];
  }, s;
};
function Mh(t) {
  return t.x;
}
function vh(t) {
  return t.y;
}
function _u() {
  return {
    leaf: !0,
    nodes: [],
    point: null,
    x: null,
    y: null
  };
}
function se(t, n, e, r, a, i) {
  if (!t(n, e, r, a, i)) {
    var u = (e + a) * 0.5, o = (r + i) * 0.5, s = n.nodes;
    s[0] && se(t, s[0], e, r, u, o), s[1] && se(t, s[1], u, r, a, o), s[2] && se(t, s[2], e, o, u, i), s[3] && se(t, s[3], u, o, a, i);
  }
}
function mh(t, n, e, r, a, i, u) {
  var o = 1 / 0, s;
  return function l(c, f, h, g, M) {
    if (!(f > i || h > u || g < r || M < a)) {
      if (d = c.point) {
        var d, v = n - c.x, m = e - c.y, b = v * v + m * m;
        if (b < o) {
          var y = Math.sqrt(o = b);
          r = n - y, a = e - y, i = n + y, u = e + y, s = d;
        }
      }
      for (var x = c.nodes, P = (f + g) * 0.5, _ = (h + M) * 0.5, w = n >= P, S = e >= _, z = S << 1 | w, T = z + 4; z < T; ++z)
        if (c = x[z & 3])
          switch (z & 3) {
            case 0:
              l(c, f, h, P, _);
              break;
            case 1:
              l(c, P, h, g, _);
              break;
            case 2:
              l(c, f, _, P, M);
              break;
            case 3:
              l(c, P, _, g, M);
              break;
          }
    }
  }(t, r, a, i, u), s;
}
p.interpolateRgb = Ra;
function Ra(t, n) {
  t = p.rgb(t), n = p.rgb(n);
  var e = t.r, r = t.g, a = t.b, i = n.r - e, u = n.g - r, o = n.b - a;
  return function(s) {
    return "#" + Fn(Math.round(e + i * s)) + Fn(Math.round(r + u * s)) + Fn(Math.round(a + o * s));
  };
}
p.interpolateObject = bl;
function bl(t, n) {
  var e = {}, r = {}, a;
  for (a in t)
    a in n ? e[a] = Rn(t[a], n[a]) : r[a] = t[a];
  for (a in n)
    a in t || (r[a] = n[a]);
  return function(i) {
    for (a in e)
      r[a] = e[a](i);
    return r;
  };
}
p.interpolateNumber = nn;
function nn(t, n) {
  return t = +t, n = +n, function(e) {
    return t * (1 - e) + n * e;
  };
}
p.interpolateString = xl;
function xl(t, n) {
  var e = Ia.lastIndex = ra.lastIndex = 0, r, a, i, u = -1, o = [], s = [];
  for (t = t + "", n = n + ""; (r = Ia.exec(t)) && (a = ra.exec(n)); )
    (i = a.index) > e && (i = n.slice(e, i), o[u] ? o[u] += i : o[++u] = i), (r = r[0]) === (a = a[0]) ? o[u] ? o[u] += a : o[++u] = a : (o[++u] = null, s.push({
      i: u,
      x: nn(r, a)
    })), e = ra.lastIndex;
  return e < n.length && (i = n.slice(e), o[u] ? o[u] += i : o[++u] = i), o.length < 2 ? s[0] ? (n = s[0].x, function(l) {
    return n(l) + "";
  }) : function() {
    return n;
  } : (n = s.length, function(l) {
    for (var c = 0, f; c < n; ++c)
      o[(f = s[c]).i] = f.x(l);
    return o.join("");
  });
}
var Ia = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ra = new RegExp(Ia.source, "g");
p.interpolate = Rn;
function Rn(t, n) {
  for (var e = p.interpolators.length, r; --e >= 0 && !(r = p.interpolators[e](t, n)); )
    return r;
}
p.interpolators = [function(t, n) {
  var e = typeof n;
  return (e === "string" ? ir.has(n.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(n) ? Ra : xl : n instanceof Dn ? Ra : Array.isArray(n) ? br : e === "object" && isNaN(n) ? bl : nn)(t, n);
}];
p.interpolateArray = br;
function br(t, n) {
  var e = [], r = [], a = t.length, i = n.length, u = Math.min(t.length, n.length), o;
  for (o = 0; o < u; ++o)
    e.push(Rn(t[o], n[o]));
  for (; o < a; ++o)
    r[o] = t[o];
  for (; o < i; ++o)
    r[o] = n[o];
  return function(s) {
    for (o = 0; o < u; ++o)
      r[o] = e[o](s);
    return r;
  };
}
var Sl = function() {
  return ot;
}, yh = p.map({
  linear: Sl,
  poly: kh,
  quad: function() {
    return bh;
  },
  cubic: function() {
    return xh;
  },
  sin: function() {
    return Ph;
  },
  exp: function() {
    return Eh;
  },
  circle: function() {
    return zh;
  },
  elastic: Ah,
  back: qh,
  bounce: function() {
    return Nh;
  }
}), _h = p.map({
  in: ot,
  out: wu,
  "in-out": bu,
  "out-in": function(t) {
    return bu(wu(t));
  }
});
p.ease = function(t) {
  var n = t.indexOf("-"), e = n >= 0 ? t.slice(0, n) : t, r = n >= 0 ? t.slice(n + 1) : "in";
  return e = yh.get(e) || Sl, r = _h.get(r) || ot, wh(r(e.apply(null, Ss.call(arguments, 1))));
};
function wh(t) {
  return function(n) {
    return n <= 0 ? 0 : n >= 1 ? 1 : t(n);
  };
}
function wu(t) {
  return function(n) {
    return 1 - t(1 - n);
  };
}
function bu(t) {
  return function(n) {
    return 0.5 * (n < 0.5 ? t(2 * n) : 2 - t(2 - 2 * n));
  };
}
function bh(t) {
  return t * t;
}
function xh(t) {
  return t * t * t;
}
function Sh(t) {
  if (t <= 0)
    return 0;
  if (t >= 1)
    return 1;
  var n = t * t, e = n * t;
  return 4 * (t < 0.5 ? e : 3 * (t - n) + e - 0.75);
}
function kh(t) {
  return function(n) {
    return Math.pow(n, t);
  };
}
function Ph(t) {
  return 1 - Math.cos(t * et);
}
function Eh(t) {
  return Math.pow(2, 10 * (t - 1));
}
function zh(t) {
  return 1 - Math.sqrt(1 - t * t);
}
function Ah(t, n) {
  var e;
  return arguments.length < 2 && (n = 0.45), arguments.length ? e = n / zt * Math.asin(1 / t) : (t = 1, e = n / 4), function(r) {
    return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - e) * zt / n);
  };
}
function qh(t) {
  return t || (t = 1.70158), function(n) {
    return n * n * ((t + 1) * n - t);
  };
}
function Nh(t) {
  return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
}
p.interpolateHcl = Th;
function Th(t, n) {
  t = p.hcl(t), n = p.hcl(n);
  var e = t.h, r = t.c, a = t.l, i = n.h - e, u = n.c - r, o = n.l - a;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.c : r), isNaN(i) ? (i = 0, e = isNaN(e) ? n.h : e) : i > 180 ? i -= 360 : i < -180 && (i += 360), function(s) {
    return Hi(e + i * s, r + u * s, a + o * s) + "";
  };
}
p.interpolateHsl = Lh;
function Lh(t, n) {
  t = p.hsl(t), n = p.hsl(n);
  var e = t.h, r = t.s, a = t.l, i = n.h - e, u = n.s - r, o = n.l - a;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.s : r), isNaN(i) ? (i = 0, e = isNaN(e) ? n.h : e) : i > 180 ? i -= 360 : i < -180 && (i += 360), function(s) {
    return Gi(e + i * s, r + u * s, a + o * s) + "";
  };
}
p.interpolateLab = Dh;
function Dh(t, n) {
  t = p.lab(t), n = p.lab(n);
  var e = t.l, r = t.a, a = t.b, i = n.l - e, u = n.a - r, o = n.b - a;
  return function(s) {
    return Vs(e + i * s, r + u * s, a + o * s) + "";
  };
}
p.interpolateRound = kl;
function kl(t, n) {
  return n -= t, function(e) {
    return Math.round(t + n * e);
  };
}
p.transform = function(t) {
  var n = dt.createElementNS(p.ns.prefix.svg, "g");
  return (p.transform = function(e) {
    if (e != null) {
      n.setAttribute("transform", e);
      var r = n.transform.baseVal.consolidate();
    }
    return new Pl(r ? r.matrix : Rh);
  })(t);
};
function Pl(t) {
  var n = [t.a, t.b], e = [t.c, t.d], r = xu(n), a = El(n, e), i = xu(Ch(e, n, -a)) || 0;
  n[0] * e[1] < e[0] * n[1] && (n[0] *= -1, n[1] *= -1, r *= -1, a *= -1), this.rotate = (r ? Math.atan2(n[1], n[0]) : Math.atan2(-e[0], e[1])) * nt, this.translate = [t.e, t.f], this.scale = [r, i], this.skew = i ? Math.atan2(a, i) * nt : 0;
}
Pl.prototype.toString = function() {
  return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
};
function El(t, n) {
  return t[0] * n[0] + t[1] * n[1];
}
function xu(t) {
  var n = Math.sqrt(El(t, t));
  return n && (t[0] /= n, t[1] /= n), n;
}
function Ch(t, n, e) {
  return t[0] += e * n[0], t[1] += e * n[1], t;
}
var Rh = {
  a: 1,
  b: 0,
  c: 0,
  d: 1,
  e: 0,
  f: 0
};
p.interpolateTransform = zl;
function Zn(t) {
  return t.length ? t.pop() + "," : "";
}
function Ih(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var a = e.push("translate(", null, ",", null, ")");
    r.push({
      i: a - 4,
      x: nn(t[0], n[0])
    }, {
      i: a - 2,
      x: nn(t[1], n[1])
    });
  } else
    (n[0] || n[1]) && e.push("translate(" + n + ")");
}
function jh(t, n, e, r) {
  t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), r.push({
    i: e.push(Zn(e) + "rotate(", null, ")") - 2,
    x: nn(t, n)
  })) : n && e.push(Zn(e) + "rotate(" + n + ")");
}
function Oh(t, n, e, r) {
  t !== n ? r.push({
    i: e.push(Zn(e) + "skewX(", null, ")") - 2,
    x: nn(t, n)
  }) : n && e.push(Zn(e) + "skewX(" + n + ")");
}
function Fh(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var a = e.push(Zn(e) + "scale(", null, ",", null, ")");
    r.push({
      i: a - 4,
      x: nn(t[0], n[0])
    }, {
      i: a - 2,
      x: nn(t[1], n[1])
    });
  } else
    (n[0] !== 1 || n[1] !== 1) && e.push(Zn(e) + "scale(" + n + ")");
}
function zl(t, n) {
  var e = [], r = [];
  return t = p.transform(t), n = p.transform(n), Ih(t.translate, n.translate, e, r), jh(t.rotate, n.rotate, e, r), Oh(t.skew, n.skew, e, r), Fh(t.scale, n.scale, e, r), t = n = null, function(a) {
    for (var i = -1, u = r.length, o; ++i < u; )
      e[(o = r[i]).i] = o.x(a);
    return e.join("");
  };
}
function Gh(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return (e - t) / n;
  };
}
function Uh(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return Math.max(0, Math.min(1, (e - t) / n));
  };
}
p.layout = {};
p.layout.bundle = function() {
  return function(t) {
    for (var n = [], e = -1, r = t.length; ++e < r; )
      n.push(Hh(t[e]));
    return n;
  };
};
function Hh(t) {
  for (var n = t.source, e = t.target, r = Bh(n, e), a = [n]; n !== r; )
    n = n.parent, a.push(n);
  for (var i = a.length; e !== r; )
    a.splice(i, 0, e), e = e.parent;
  return a;
}
function Su(t) {
  for (var n = [], e = t.parent; e != null; )
    n.push(t), t = e, e = e.parent;
  return n.push(t), n;
}
function Bh(t, n) {
  if (t === n)
    return t;
  for (var e = Su(t), r = Su(n), a = e.pop(), i = r.pop(), u = null; a === i; )
    u = a, a = e.pop(), i = r.pop();
  return u;
}
p.layout.chord = function() {
  var t = {}, n, e, r, a, i = 0, u, o, s;
  function l() {
    var f = {}, h = [], g = p.range(a), M = [], d, v, m, b, y;
    for (n = [], e = [], d = 0, b = -1; ++b < a; ) {
      for (v = 0, y = -1; ++y < a; )
        v += r[b][y];
      h.push(v), M.push(p.range(a)), d += v;
    }
    for (u && g.sort(function(q, L) {
      return u(h[q], h[L]);
    }), o && M.forEach(function(q, L) {
      q.sort(function(R, A) {
        return o(r[L][R], r[L][A]);
      });
    }), d = (zt - i * a) / d, v = 0, b = -1; ++b < a; ) {
      for (m = v, y = -1; ++y < a; ) {
        var x = g[b], P = M[x][y], _ = r[x][P], w = v, S = v += _ * d;
        f[x + "-" + P] = {
          index: x,
          subindex: P,
          startAngle: w,
          endAngle: S,
          value: _
        };
      }
      e[x] = {
        index: x,
        startAngle: m,
        endAngle: v,
        value: h[x]
      }, v += i;
    }
    for (b = -1; ++b < a; )
      for (y = b - 1; ++y < a; ) {
        var z = f[b + "-" + y], T = f[y + "-" + b];
        (z.value || T.value) && n.push(z.value < T.value ? {
          source: T,
          target: z
        } : {
          source: z,
          target: T
        });
      }
    s && c();
  }
  function c() {
    n.sort(function(f, h) {
      return s((f.source.value + f.target.value) / 2, (h.source.value + h.target.value) / 2);
    });
  }
  return t.matrix = function(f) {
    return arguments.length ? (a = (r = f) && r.length, n = e = null, t) : r;
  }, t.padding = function(f) {
    return arguments.length ? (i = f, n = e = null, t) : i;
  }, t.sortGroups = function(f) {
    return arguments.length ? (u = f, n = e = null, t) : u;
  }, t.sortSubgroups = function(f) {
    return arguments.length ? (o = f, n = null, t) : o;
  }, t.sortChords = function(f) {
    return arguments.length ? (s = f, n && c(), t) : s;
  }, t.chords = function() {
    return n || l(), n;
  }, t.groups = function() {
    return e || l(), e;
  }, t;
};
p.layout.force = function() {
  var t = {}, n = p.dispatch("start", "tick", "end"), e, r = [1, 1], a, i, u = 0.9, o = Wh, s = Xh, l = -30, c = $h, f = 0.1, h = 0.64, g = [], M = [], d, v, m;
  function b(x) {
    return function(P, _, w, S) {
      if (P.point !== x) {
        var z = P.cx - x.x, T = P.cy - x.y, q = S - _, L = z * z + T * T;
        if (q * q / h < L) {
          if (L < c) {
            var R = P.charge / L;
            x.px -= z * R, x.py -= T * R;
          }
          return !0;
        }
        if (P.point && L && L < c) {
          var R = P.pointCharge / L;
          x.px -= z * R, x.py -= T * R;
        }
      }
      return !P.charge;
    };
  }
  t.tick = function() {
    if ((i *= 0.99) < 5e-3)
      return e = null, n.end({
        type: "end",
        alpha: i = 0
      }), !0;
    var x = g.length, P = M.length, _, w, S, z, T, q, L, R, A;
    for (w = 0; w < P; ++w)
      S = M[w], z = S.source, T = S.target, R = T.x - z.x, A = T.y - z.y, (q = R * R + A * A) && (q = i * v[w] * ((q = Math.sqrt(q)) - d[w]) / q, R *= q, A *= q, T.x -= R * (L = z.weight + T.weight ? z.weight / (z.weight + T.weight) : 0.5), T.y -= A * L, z.x += R * (L = 1 - L), z.y += A * L);
    if ((L = i * f) && (R = r[0] / 2, A = r[1] / 2, w = -1, L))
      for (; ++w < x; )
        S = g[w], S.x += (R - S.x) * L, S.y += (A - S.y) * L;
    if (l)
      for (Al(_ = p.geom.quadtree(g), i, m), w = -1; ++w < x; )
        (S = g[w]).fixed || _.visit(b(S));
    for (w = -1; ++w < x; )
      S = g[w], S.fixed ? (S.x = S.px, S.y = S.py) : (S.x -= (S.px - (S.px = S.x)) * u, S.y -= (S.py - (S.py = S.y)) * u);
    n.tick({
      type: "tick",
      alpha: i
    });
  }, t.nodes = function(x) {
    return arguments.length ? (g = x, t) : g;
  }, t.links = function(x) {
    return arguments.length ? (M = x, t) : M;
  }, t.size = function(x) {
    return arguments.length ? (r = x, t) : r;
  }, t.linkDistance = function(x) {
    return arguments.length ? (o = typeof x == "function" ? x : +x, t) : o;
  }, t.distance = t.linkDistance, t.linkStrength = function(x) {
    return arguments.length ? (s = typeof x == "function" ? x : +x, t) : s;
  }, t.friction = function(x) {
    return arguments.length ? (u = +x, t) : u;
  }, t.charge = function(x) {
    return arguments.length ? (l = typeof x == "function" ? x : +x, t) : l;
  }, t.chargeDistance = function(x) {
    return arguments.length ? (c = x * x, t) : Math.sqrt(c);
  }, t.gravity = function(x) {
    return arguments.length ? (f = +x, t) : f;
  }, t.theta = function(x) {
    return arguments.length ? (h = x * x, t) : Math.sqrt(h);
  }, t.alpha = function(x) {
    return arguments.length ? (x = +x, i ? x > 0 ? i = x : (e.c = null, e.t = NaN, e = null, n.end({
      type: "end",
      alpha: i = 0
    })) : x > 0 && (n.start({
      type: "start",
      alpha: i = x
    }), e = lr(t.tick)), t) : i;
  }, t.start = function() {
    var x, P = g.length, _ = M.length, w = r[0], S = r[1], z, T;
    for (x = 0; x < P; ++x)
      (T = g[x]).index = x, T.weight = 0;
    for (x = 0; x < _; ++x)
      T = M[x], typeof T.source == "number" && (T.source = g[T.source]), typeof T.target == "number" && (T.target = g[T.target]), ++T.source.weight, ++T.target.weight;
    for (x = 0; x < P; ++x)
      T = g[x], isNaN(T.x) && (T.x = q("x", w)), isNaN(T.y) && (T.y = q("y", S)), isNaN(T.px) && (T.px = T.x), isNaN(T.py) && (T.py = T.y);
    if (d = [], typeof o == "function")
      for (x = 0; x < _; ++x)
        d[x] = +o.call(this, M[x], x);
    else
      for (x = 0; x < _; ++x)
        d[x] = o;
    if (v = [], typeof s == "function")
      for (x = 0; x < _; ++x)
        v[x] = +s.call(this, M[x], x);
    else
      for (x = 0; x < _; ++x)
        v[x] = s;
    if (m = [], typeof l == "function")
      for (x = 0; x < P; ++x)
        m[x] = +l.call(this, g[x], x);
    else
      for (x = 0; x < P; ++x)
        m[x] = l;
    function q(L, R) {
      if (!z) {
        for (z = new Array(P), C = 0; C < P; ++C)
          z[C] = [];
        for (C = 0; C < _; ++C) {
          var A = M[C];
          z[A.source.index].push(A.target), z[A.target.index].push(A.source);
        }
      }
      for (var D = z[x], C = -1, N = D.length, I; ++C < N; )
        if (!isNaN(I = D[C][L]))
          return I;
      return Math.random() * R;
    }
    return t.resume();
  }, t.resume = function() {
    return t.alpha(0.1);
  }, t.stop = function() {
    return t.alpha(0);
  }, t.drag = function() {
    if (a || (a = p.behavior.drag().origin(ot).on("dragstart.force", Yh).on("drag.force", y).on("dragend.force", Qh)), !arguments.length)
      return a;
    this.on("mouseover.force", Vh).on("mouseout.force", Zh).call(a);
  };
  function y(x) {
    x.px = p.event.x, x.py = p.event.y, t.resume();
  }
  return p.rebind(t, n, "on");
};
function Yh(t) {
  t.fixed |= 2;
}
function Qh(t) {
  t.fixed &= -7;
}
function Vh(t) {
  t.fixed |= 4, t.px = t.x, t.py = t.y;
}
function Zh(t) {
  t.fixed &= -5;
}
function Al(t, n, e) {
  var r = 0, a = 0;
  if (t.charge = 0, !t.leaf)
    for (var i = t.nodes, u = i.length, o = -1, s; ++o < u; )
      s = i[o], s != null && (Al(s, n, e), t.charge += s.charge, r += s.charge * s.cx, a += s.charge * s.cy);
  if (t.point) {
    t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
    var l = n * e[t.point.index];
    t.charge += t.pointCharge = l, r += l * t.point.x, a += l * t.point.y;
  }
  t.cx = r / t.charge, t.cy = a / t.charge;
}
var Wh = 20, Xh = 1, $h = 1 / 0;
p.layout.hierarchy = function() {
  var t = t0, n = Kh, e = Jh;
  function r(a) {
    var i = [a], u = [], o;
    for (a.depth = 0; (o = i.pop()) != null; )
      if (u.push(o), (l = n.call(r, o, o.depth)) && (s = l.length)) {
        for (var s, l, c; --s >= 0; )
          i.push(c = l[s]), c.parent = o, c.depth = o.depth + 1;
        e && (o.value = 0), o.children = l;
      } else
        e && (o.value = +e.call(r, o, o.depth) || 0), delete o.children;
    return Ht(a, function(f) {
      var h, g;
      t && (h = f.children) && h.sort(t), e && (g = f.parent) && (g.value += f.value);
    }), u;
  }
  return r.sort = function(a) {
    return arguments.length ? (t = a, r) : t;
  }, r.children = function(a) {
    return arguments.length ? (n = a, r) : n;
  }, r.value = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r.revalue = function(a) {
    return e && (le(a, function(i) {
      i.children && (i.value = 0);
    }), Ht(a, function(i) {
      var u;
      i.children || (i.value = +e.call(r, i, i.depth) || 0), (u = i.parent) && (u.value += i.value);
    })), a;
  }, r;
};
function _e(t, n) {
  return p.rebind(t, n, "sort", "children", "value"), t.nodes = t, t.links = n0, t;
}
function le(t, n) {
  for (var e = [t]; (t = e.pop()) != null; )
    if (n(t), (a = t.children) && (r = a.length))
      for (var r, a; --r >= 0; )
        e.push(a[r]);
}
function Ht(t, n) {
  for (var e = [t], r = []; (t = e.pop()) != null; )
    if (r.push(t), (u = t.children) && (i = u.length))
      for (var a = -1, i, u; ++a < i; )
        e.push(u[a]);
  for (; (t = r.pop()) != null; )
    n(t);
}
function Kh(t) {
  return t.children;
}
function Jh(t) {
  return t.value;
}
function t0(t, n) {
  return n.value - t.value;
}
function n0(t) {
  return p.merge(t.map(function(n) {
    return (n.children || []).map(function(e) {
      return {
        source: n,
        target: e
      };
    });
  }));
}
p.layout.partition = function() {
  var t = p.layout.hierarchy(), n = [1, 1];
  function e(i, u, o, s) {
    var l = i.children;
    if (i.x = u, i.y = i.depth * s, i.dx = o, i.dy = s, l && (f = l.length)) {
      var c = -1, f, h, g;
      for (o = i.value ? o / i.value : 0; ++c < f; )
        e(h = l[c], u, g = h.value * o, s), u += g;
    }
  }
  function r(i) {
    var u = i.children, o = 0;
    if (u && (l = u.length))
      for (var s = -1, l; ++s < l; )
        o = Math.max(o, r(u[s]));
    return 1 + o;
  }
  function a(i, u) {
    var o = t.call(this, i, u);
    return e(o[0], 0, n[0], n[1] / r(o[0])), o;
  }
  return a.size = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, _e(a, t);
};
p.layout.pie = function() {
  var t = Number, n = ku, e = 0, r = zt, a = 0;
  function i(u) {
    var o = u.length, s = u.map(function(b, y) {
      return +t.call(i, b, y);
    }), l = +(typeof e == "function" ? e.apply(this, arguments) : e), c = (typeof r == "function" ? r.apply(this, arguments) : r) - l, f = Math.min(Math.abs(c) / o, +(typeof a == "function" ? a.apply(this, arguments) : a)), h = f * (c < 0 ? -1 : 1), g = p.sum(s), M = g ? (c - o * h) / g : 0, d = p.range(o), v = [], m;
    return n != null && d.sort(n === ku ? function(b, y) {
      return s[y] - s[b];
    } : function(b, y) {
      return n(u[b], u[y]);
    }), d.forEach(function(b) {
      v[b] = {
        data: u[b],
        value: m = s[b],
        startAngle: l,
        endAngle: l += m * M + h,
        padAngle: f
      };
    }), v;
  }
  return i.value = function(u) {
    return arguments.length ? (t = u, i) : t;
  }, i.sort = function(u) {
    return arguments.length ? (n = u, i) : n;
  }, i.startAngle = function(u) {
    return arguments.length ? (e = u, i) : e;
  }, i.endAngle = function(u) {
    return arguments.length ? (r = u, i) : r;
  }, i.padAngle = function(u) {
    return arguments.length ? (a = u, i) : a;
  }, i;
};
var ku = {};
p.layout.stack = function() {
  var t = ot, n = ja, e = Oa, r = a0, a = e0, i = r0;
  function u(o, s) {
    if (!(M = o.length))
      return o;
    var l = o.map(function(b, y) {
      return t.call(u, b, y);
    }), c = l.map(function(b) {
      return b.map(function(y, x) {
        return [a.call(u, y, x), i.call(u, y, x)];
      });
    }), f = n.call(u, c, s);
    l = p.permute(l, f), c = p.permute(c, f);
    var h = e.call(u, c, s), g = l[0].length, M, d, v, m;
    for (v = 0; v < g; ++v)
      for (r.call(u, l[0][v], m = h[v], c[0][v][1]), d = 1; d < M; ++d)
        r.call(u, l[d][v], m += c[d - 1][v][1], c[d][v][1]);
    return o;
  }
  return u.values = function(o) {
    return arguments.length ? (t = o, u) : t;
  }, u.order = function(o) {
    return arguments.length ? (n = typeof o == "function" ? o : i0.get(o) || ja, u) : n;
  }, u.offset = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : o0.get(o) || Oa, u) : e;
  }, u.x = function(o) {
    return arguments.length ? (a = o, u) : a;
  }, u.y = function(o) {
    return arguments.length ? (i = o, u) : i;
  }, u.out = function(o) {
    return arguments.length ? (r = o, u) : r;
  }, u;
};
function e0(t) {
  return t.x;
}
function r0(t) {
  return t.y;
}
function a0(t, n, e) {
  t.y0 = n, t.y = e;
}
var i0 = p.map({
  "inside-out": function(t) {
    var n = t.length, e, r, a = t.map(u0), i = t.map(s0), u = p.range(n).sort(function(f, h) {
      return a[f] - a[h];
    }), o = 0, s = 0, l = [], c = [];
    for (e = 0; e < n; ++e)
      r = u[e], o < s ? (o += i[r], l.push(r)) : (s += i[r], c.push(r));
    return c.reverse().concat(l);
  },
  reverse: function(t) {
    return p.range(t.length).reverse();
  },
  default: ja
}), o0 = p.map({
  silhouette: function(t) {
    var n = t.length, e = t[0].length, r = [], a = 0, i, u, o, s = [];
    for (u = 0; u < e; ++u) {
      for (i = 0, o = 0; i < n; i++)
        o += t[i][u][1];
      o > a && (a = o), r.push(o);
    }
    for (u = 0; u < e; ++u)
      s[u] = (a - r[u]) / 2;
    return s;
  },
  wiggle: function(t) {
    var n = t.length, e = t[0], r = e.length, a, i, u, o, s, l, c, f, h, g = [];
    for (g[0] = f = h = 0, i = 1; i < r; ++i) {
      for (a = 0, o = 0; a < n; ++a)
        o += t[a][i][1];
      for (a = 0, s = 0, c = e[i][0] - e[i - 1][0]; a < n; ++a) {
        for (u = 0, l = (t[a][i][1] - t[a][i - 1][1]) / (2 * c); u < a; ++u)
          l += (t[u][i][1] - t[u][i - 1][1]) / c;
        s += l * t[a][i][1];
      }
      g[i] = f -= o ? s / o * c : 0, f < h && (h = f);
    }
    for (i = 0; i < r; ++i)
      g[i] -= h;
    return g;
  },
  expand: function(t) {
    var n = t.length, e = t[0].length, r = 1 / n, a, i, u, o = [];
    for (i = 0; i < e; ++i) {
      for (a = 0, u = 0; a < n; a++)
        u += t[a][i][1];
      if (u)
        for (a = 0; a < n; a++)
          t[a][i][1] /= u;
      else
        for (a = 0; a < n; a++)
          t[a][i][1] = r;
    }
    for (i = 0; i < e; ++i)
      o[i] = 0;
    return o;
  },
  zero: Oa
});
function ja(t) {
  return p.range(t.length);
}
function Oa(t) {
  for (var n = -1, e = t[0].length, r = []; ++n < e; )
    r[n] = 0;
  return r;
}
function u0(t) {
  for (var n = 1, e = 0, r = t[0][1], a, i = t.length; n < i; ++n)
    (a = t[n][1]) > r && (e = n, r = a);
  return e;
}
function s0(t) {
  return t.reduce(l0, 0);
}
function l0(t, n) {
  return t + n[1];
}
p.layout.histogram = function() {
  var t = !0, n = Number, e = f0, r = c0;
  function a(i, h) {
    for (var o = [], s = i.map(n, this), l = e.call(this, s, h), c = r.call(this, l, s, h), f, h = -1, g = s.length, M = c.length - 1, d = t ? 1 : 1 / g, v; ++h < M; )
      f = o[h] = [], f.dx = c[h + 1] - (f.x = c[h]), f.y = 0;
    if (M > 0)
      for (h = -1; ++h < g; )
        v = s[h], v >= l[0] && v <= l[1] && (f = o[p.bisect(c, v, 1, M) - 1], f.y += d, f.push(i[h]));
    return o;
  }
  return a.value = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, a.range = function(i) {
    return arguments.length ? (e = J(i), a) : e;
  }, a.bins = function(i) {
    return arguments.length ? (r = typeof i == "number" ? function(u) {
      return ql(u, i);
    } : J(i), a) : r;
  }, a.frequency = function(i) {
    return arguments.length ? (t = !!i, a) : t;
  }, a;
};
function c0(t, n) {
  return ql(t, Math.ceil(Math.log(n.length) / Math.LN2 + 1));
}
function ql(t, n) {
  for (var e = -1, r = +t[0], a = (t[1] - r) / n, i = []; ++e <= n; )
    i[e] = a * e + r;
  return i;
}
function f0(t) {
  return [p.min(t), p.max(t)];
}
p.layout.pack = function() {
  var t = p.layout.hierarchy().sort(h0), n = 0, e = [1, 1], r;
  function a(i, u) {
    var o = t.call(this, i, u), s = o[0], l = e[0], c = e[1], f = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
      return r;
    };
    if (s.x = s.y = 0, Ht(s, function(g) {
      g.r = +f(g.value);
    }), Ht(s, zu), n) {
      var h = n * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / c)) / 2;
      Ht(s, function(g) {
        g.r += h;
      }), Ht(s, zu), Ht(s, function(g) {
        g.r -= h;
      });
    }
    return Nl(s, l / 2, c / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / c)), o;
  }
  return a.size = function(i) {
    return arguments.length ? (e = i, a) : e;
  }, a.radius = function(i) {
    return arguments.length ? (r = i == null || typeof i == "function" ? i : +i, a) : r;
  }, a.padding = function(i) {
    return arguments.length ? (n = +i, a) : n;
  }, _e(a, t);
};
function h0(t, n) {
  return t.value - n.value;
}
function aa(t, n) {
  var e = t._pack_next;
  t._pack_next = n, n._pack_prev = t, n._pack_next = e, e._pack_prev = n;
}
function Pu(t, n) {
  t._pack_next = n, n._pack_prev = t;
}
function Eu(t, n) {
  var e = n.x - t.x, r = n.y - t.y, a = t.r + n.r;
  return 0.999 * a * a > e * e + r * r;
}
function zu(t) {
  if (!(n = t.children) || !(h = n.length))
    return;
  var n, e = 1 / 0, r = -1 / 0, a = 1 / 0, i = -1 / 0, u, o, s, l, c, f, h;
  function g(x) {
    e = Math.min(x.x - x.r, e), r = Math.max(x.x + x.r, r), a = Math.min(x.y - x.r, a), i = Math.max(x.y + x.r, i);
  }
  if (n.forEach(g0), u = n[0], u.x = -u.r, u.y = 0, g(u), h > 1 && (o = n[1], o.x = o.r, o.y = 0, g(o), h > 2))
    for (s = n[2], Au(u, o, s), g(s), aa(u, s), u._pack_prev = s, aa(s, o), o = u._pack_next, l = 3; l < h; l++) {
      Au(u, o, s = n[l]);
      var M = 0, d = 1, v = 1;
      for (c = o._pack_next; c !== o; c = c._pack_next, d++)
        if (Eu(c, s)) {
          M = 1;
          break;
        }
      if (M == 1)
        for (f = u._pack_prev; f !== c._pack_prev && !Eu(f, s); f = f._pack_prev, v++)
          ;
      M ? (d < v || d == v && o.r < u.r ? Pu(u, o = c) : Pu(u = f, o), l--) : (aa(u, s), o = s, g(s));
    }
  var m = (e + r) / 2, b = (a + i) / 2, y = 0;
  for (l = 0; l < h; l++)
    s = n[l], s.x -= m, s.y -= b, y = Math.max(y, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
  t.r = y, n.forEach(p0);
}
function g0(t) {
  t._pack_next = t._pack_prev = t;
}
function p0(t) {
  delete t._pack_next, delete t._pack_prev;
}
function Nl(t, n, e, r) {
  var a = t.children;
  if (t.x = n += r * t.x, t.y = e += r * t.y, t.r *= r, a)
    for (var i = -1, u = a.length; ++i < u; )
      Nl(a[i], n, e, r);
}
function Au(t, n, e) {
  var r = t.r + e.r, a = n.x - t.x, i = n.y - t.y;
  if (r && (a || i)) {
    var u = n.r + e.r, o = a * a + i * i;
    u *= u, r *= r;
    var s = 0.5 + (r - u) / (2 * o), l = Math.sqrt(Math.max(0, 2 * u * (r + o) - (r -= o) * r - u * u)) / (2 * o);
    e.x = t.x + s * a + l * i, e.y = t.y + s * i - l * a;
  } else
    e.x = t.x + r, e.y = t.y;
}
p.layout.tree = function() {
  var t = p.layout.hierarchy().sort(null).value(null), n = Tl, e = [1, 1], r = null;
  function a(c, f) {
    var h = t.call(this, c, f), g = h[0], M = i(g);
    if (Ht(M, u), M.parent.m = -M.z, le(M, o), r)
      le(g, l);
    else {
      var d = g, v = g, m = g;
      le(g, function(P) {
        P.x < d.x && (d = P), P.x > v.x && (v = P), P.depth > m.depth && (m = P);
      });
      var b = n(d, v) / 2 - d.x, y = e[0] / (v.x + n(v, d) / 2 + b), x = e[1] / (m.depth || 1);
      le(g, function(P) {
        P.x = (P.x + b) * y, P.y = P.depth * x;
      });
    }
    return h;
  }
  function i(c) {
    for (var f = {
      A: null,
      children: [c]
    }, h = [f], g; (g = h.pop()) != null; )
      for (var M = g.children, d, v = 0, m = M.length; v < m; ++v)
        h.push((M[v] = d = {
          _: M[v],
          parent: g,
          children: (d = M[v].children) && d.slice() || [],
          A: null,
          a: null,
          z: 0,
          m: 0,
          c: 0,
          s: 0,
          t: null,
          i: v
        }).a = d);
    return f.children[0];
  }
  function u(c) {
    var f = c.children, h = c.parent.children, g = c.i ? h[c.i - 1] : null;
    if (f.length) {
      M0(c);
      var M = (f[0].z + f[f.length - 1].z) / 2;
      g ? (c.z = g.z + n(c._, g._), c.m = c.z - M) : c.z = M;
    } else
      g && (c.z = g.z + n(c._, g._));
    c.parent.A = s(c, g, c.parent.A || h[0]);
  }
  function o(c) {
    c._.x = c.z + c.parent.m, c.m += c.parent.m;
  }
  function s(c, f, h) {
    if (f) {
      for (var g = c, M = c, d = f, v = g.parent.children[0], m = g.m, b = M.m, y = d.m, x = v.m, P; d = oa(d), g = ia(g), d && g; )
        v = ia(v), M = oa(M), M.a = c, P = d.z + y - g.z - m + n(d._, g._), P > 0 && (d0(v0(d, c, h), c, P), m += P, b += P), y += d.m, m += g.m, x += v.m, b += M.m;
      d && !oa(M) && (M.t = d, M.m += y - b), g && !ia(v) && (v.t = g, v.m += m - x, h = c);
    }
    return h;
  }
  function l(c) {
    c.x *= e[0], c.y = c.depth * e[1];
  }
  return a.separation = function(c) {
    return arguments.length ? (n = c, a) : n;
  }, a.size = function(c) {
    return arguments.length ? (r = (e = c) == null ? l : null, a) : r ? null : e;
  }, a.nodeSize = function(c) {
    return arguments.length ? (r = (e = c) == null ? null : l, a) : r ? e : null;
  }, _e(a, t);
};
function Tl(t, n) {
  return t.parent == n.parent ? 1 : 2;
}
function ia(t) {
  var n = t.children;
  return n.length ? n[0] : t.t;
}
function oa(t) {
  var n = t.children, e;
  return (e = n.length) ? n[e - 1] : t.t;
}
function d0(t, n, e) {
  var r = e / (n.i - t.i);
  n.c -= r, n.s += e, t.c += r, n.z += e, n.m += e;
}
function M0(t) {
  for (var n = 0, e = 0, r = t.children, a = r.length, i; --a >= 0; )
    i = r[a], i.z += n, i.m += n, n += i.s + (e += i.c);
}
function v0(t, n, e) {
  return t.a.parent === n.parent ? t.a : e;
}
p.layout.cluster = function() {
  var t = p.layout.hierarchy().sort(null).value(null), n = Tl, e = [1, 1], r = !1;
  function a(i, u) {
    var o = t.call(this, i, u), s = o[0], l, c = 0;
    Ht(s, function(d) {
      var v = d.children;
      v && v.length ? (d.x = y0(v), d.y = m0(v)) : (d.x = l ? c += n(d, l) : 0, d.y = 0, l = d);
    });
    var f = Ll(s), h = Dl(s), g = f.x - n(f, h) / 2, M = h.x + n(h, f) / 2;
    return Ht(s, r ? function(d) {
      d.x = (d.x - s.x) * e[0], d.y = (s.y - d.y) * e[1];
    } : function(d) {
      d.x = (d.x - g) / (M - g) * e[0], d.y = (1 - (s.y ? d.y / s.y : 1)) * e[1];
    }), o;
  }
  return a.separation = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, a.size = function(i) {
    return arguments.length ? (r = (e = i) == null, a) : r ? null : e;
  }, a.nodeSize = function(i) {
    return arguments.length ? (r = (e = i) != null, a) : r ? e : null;
  }, _e(a, t);
};
function m0(t) {
  return 1 + p.max(t, function(n) {
    return n.y;
  });
}
function y0(t) {
  return t.reduce(function(n, e) {
    return n + e.x;
  }, 0) / t.length;
}
function Ll(t) {
  var n = t.children;
  return n && n.length ? Ll(n[0]) : t;
}
function Dl(t) {
  var n = t.children, e;
  return n && (e = n.length) ? Dl(n[e - 1]) : t;
}
p.layout.treemap = function() {
  var t = p.layout.hierarchy(), n = Math.round, e = [1, 1], r = null, a = ua, i = !1, u, o = "squarify", s = 0.5 * (1 + Math.sqrt(5));
  function l(d, v) {
    for (var m = -1, b = d.length, y, x; ++m < b; )
      x = (y = d[m]).value * (v < 0 ? 0 : v), y.area = isNaN(x) || x <= 0 ? 0 : x;
  }
  function c(d) {
    var v = d.children;
    if (v && v.length) {
      var m = a(d), b = [], y = v.slice(), x, P = 1 / 0, _, w = o === "slice" ? m.dx : o === "dice" ? m.dy : o === "slice-dice" ? d.depth & 1 ? m.dy : m.dx : Math.min(m.dx, m.dy), S;
      for (l(y, m.dx * m.dy / d.value), b.area = 0; (S = y.length) > 0; )
        b.push(x = y[S - 1]), b.area += x.area, o !== "squarify" || (_ = h(b, w)) <= P ? (y.pop(), P = _) : (b.area -= b.pop().area, g(b, w, m, !1), w = Math.min(m.dx, m.dy), b.length = b.area = 0, P = 1 / 0);
      b.length && (g(b, w, m, !0), b.length = b.area = 0), v.forEach(c);
    }
  }
  function f(d) {
    var v = d.children;
    if (v && v.length) {
      var m = a(d), b = v.slice(), y, x = [];
      for (l(b, m.dx * m.dy / d.value), x.area = 0; y = b.pop(); )
        x.push(y), x.area += y.area, y.z != null && (g(x, y.z ? m.dx : m.dy, m, !b.length), x.length = x.area = 0);
      v.forEach(f);
    }
  }
  function h(d, v) {
    for (var m = d.area, b, y = 0, x = 1 / 0, P = -1, _ = d.length; ++P < _; )
      (b = d[P].area) && (b < x && (x = b), b > y && (y = b));
    return m *= m, v *= v, m ? Math.max(v * y * s / m, m / (v * x * s)) : 1 / 0;
  }
  function g(d, v, m, b) {
    var y = -1, x = d.length, P = m.x, _ = m.y, w = v ? n(d.area / v) : 0, S;
    if (v == m.dx) {
      for ((b || w > m.dy) && (w = m.dy); ++y < x; )
        S = d[y], S.x = P, S.y = _, S.dy = w, P += S.dx = Math.min(m.x + m.dx - P, w ? n(S.area / w) : 0);
      S.z = !0, S.dx += m.x + m.dx - P, m.y += w, m.dy -= w;
    } else {
      for ((b || w > m.dx) && (w = m.dx); ++y < x; )
        S = d[y], S.x = P, S.y = _, S.dx = w, _ += S.dy = Math.min(m.y + m.dy - _, w ? n(S.area / w) : 0);
      S.z = !1, S.dy += m.y + m.dy - _, m.x += w, m.dx -= w;
    }
  }
  function M(d) {
    var v = u || t(d), m = v[0];
    return m.x = m.y = 0, m.value ? (m.dx = e[0], m.dy = e[1]) : m.dx = m.dy = 0, u && t.revalue(m), l([m], m.dx * m.dy / m.value), (u ? f : c)(m), i && (u = v), v;
  }
  return M.size = function(d) {
    return arguments.length ? (e = d, M) : e;
  }, M.padding = function(d) {
    if (!arguments.length)
      return r;
    function v(y) {
      var x = d.call(M, y, y.depth);
      return x == null ? ua(y) : qu(y, typeof x == "number" ? [x, x, x, x] : x);
    }
    function m(y) {
      return qu(y, d);
    }
    var b;
    return a = (r = d) == null ? ua : (b = typeof d) == "function" ? v : (b === "number" && (d = [d, d, d, d]), m), M;
  }, M.round = function(d) {
    return arguments.length ? (n = d ? Math.round : Number, M) : n != Number;
  }, M.sticky = function(d) {
    return arguments.length ? (i = d, u = null, M) : i;
  }, M.ratio = function(d) {
    return arguments.length ? (s = d, M) : s;
  }, M.mode = function(d) {
    return arguments.length ? (o = d + "", M) : o;
  }, _e(M, t);
};
function ua(t) {
  return {
    x: t.x,
    y: t.y,
    dx: t.dx,
    dy: t.dy
  };
}
function qu(t, n) {
  var e = t.x + n[3], r = t.y + n[0], a = t.dx - n[1] - n[3], i = t.dy - n[0] - n[2];
  return a < 0 && (e += a / 2, a = 0), i < 0 && (r += i / 2, i = 0), {
    x: e,
    y: r,
    dx: a,
    dy: i
  };
}
p.random = {
  normal: function(t, n) {
    var e = arguments.length;
    return e < 2 && (n = 1), e < 1 && (t = 0), function() {
      var r, a, i;
      do
        r = Math.random() * 2 - 1, a = Math.random() * 2 - 1, i = r * r + a * a;
      while (!i || i > 1);
      return t + n * r * Math.sqrt(-2 * Math.log(i) / i);
    };
  },
  logNormal: function() {
    var t = p.random.normal.apply(p, arguments);
    return function() {
      return Math.exp(t());
    };
  },
  bates: function(t) {
    var n = p.random.irwinHall(t);
    return function() {
      return n() / t;
    };
  },
  irwinHall: function(t) {
    return function() {
      for (var n = 0, e = 0; e < t; e++)
        n += Math.random();
      return n;
    };
  }
};
p.scale = {};
function Wn(t) {
  var n = t[0], e = t[t.length - 1];
  return n < e ? [n, e] : [e, n];
}
function We(t) {
  return t.rangeExtent ? t.rangeExtent() : Wn(t.range());
}
function _0(t, n, e, r) {
  var a = e(t[0], t[1]), i = r(n[0], n[1]);
  return function(u) {
    return i(a(u));
  };
}
function xr(t, n) {
  var e = 0, r = t.length - 1, a = t[e], i = t[r], u;
  return i < a && (u = e, e = r, r = u, u = a, a = i, i = u), t[e] = n.floor(a), t[r] = n.ceil(i), t;
}
function Nu(t) {
  return t ? {
    floor: function(n) {
      return Math.floor(n / t) * t;
    },
    ceil: function(n) {
      return Math.ceil(n / t) * t;
    }
  } : w0;
}
var w0 = {
  floor: ot,
  ceil: ot
};
function b0(t, n, e, r) {
  var a = [], i = [], u = 0, o = Math.min(t.length, n.length) - 1;
  for (t[o] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++u <= o; )
    a.push(e(t[u - 1], t[u])), i.push(r(n[u - 1], n[u]));
  return function(s) {
    var l = p.bisect(t, s, 1, o) - 1;
    return i[l](a[l](s));
  };
}
p.scale.linear = function() {
  return Cl([0, 1], [0, 1], Rn, !1);
};
function Cl(t, n, e, r) {
  var a, i;
  function u() {
    var s = Math.min(t.length, n.length) > 2 ? b0 : _0, l = r ? Uh : Gh;
    return a = s(t, n, l, e), i = s(n, t, l, Rn), o;
  }
  function o(s) {
    return a(s);
  }
  return o.invert = function(s) {
    return i(s);
  }, o.domain = function(s) {
    return arguments.length ? (t = s.map(Number), u()) : t;
  }, o.range = function(s) {
    return arguments.length ? (n = s, u()) : n;
  }, o.rangeRound = function(s) {
    return o.range(s).interpolate(kl);
  }, o.clamp = function(s) {
    return arguments.length ? (r = s, u()) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (e = s, u()) : e;
  }, o.ticks = function(s) {
    return no(t, s);
  }, o.tickFormat = function(s, l) {
    return eo(t, s, l);
  }, o.nice = function(s) {
    return Rl(t, s), u();
  }, o.copy = function() {
    return Cl(t, n, e, r);
  }, u();
}
function to(t, n) {
  return p.rebind(t, n, "range", "rangeRound", "interpolate", "clamp");
}
function Rl(t, n) {
  return xr(t, Nu(Xn(t, n)[2])), xr(t, Nu(Xn(t, n)[2])), t;
}
function Xn(t, n) {
  n == null && (n = 10);
  var e = Wn(t), r = e[1] - e[0], a = Math.pow(10, Math.floor(Math.log(r / n) / Math.LN10)), i = n / r * a;
  return i <= 0.15 ? a *= 10 : i <= 0.35 ? a *= 5 : i <= 0.75 && (a *= 2), e[0] = Math.ceil(e[0] / a) * a, e[1] = Math.floor(e[1] / a) * a + a * 0.5, e[2] = a, e;
}
function no(t, n) {
  return p.range.apply(p, Xn(t, n));
}
function eo(t, n, e) {
  var r = Xn(t, n);
  if (e) {
    var a = nl.exec(e);
    if (a.shift(), a[8] === "s") {
      var i = p.formatPrefix(Math.max(Q(r[0]), Q(r[1])));
      return a[7] || (a[7] = "." + Sr(i.scale(r[2]))), a[8] = "f", e = p.format(a.join("")), function(u) {
        return e(i.scale(u)) + i.symbol;
      };
    }
    a[7] || (a[7] = "." + S0(a[8], r)), e = a.join("");
  } else
    e = ",." + Sr(r[2]) + "f";
  return p.format(e);
}
var x0 = {
  s: 1,
  g: 1,
  p: 1,
  r: 1,
  e: 1
};
function Sr(t) {
  return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
}
function S0(t, n) {
  var e = Sr(n[2]);
  return t in x0 ? Math.abs(e - Sr(Math.max(Q(n[0]), Q(n[1])))) + +(t !== "e") : e - (t === "%") * 2;
}
p.scale.log = function() {
  return Il(p.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
};
function Il(t, n, e, r) {
  function a(o) {
    return (e ? Math.log(o < 0 ? 0 : o) : -Math.log(o > 0 ? 0 : -o)) / Math.log(n);
  }
  function i(o) {
    return e ? Math.pow(n, o) : -Math.pow(n, -o);
  }
  function u(o) {
    return t(a(o));
  }
  return u.invert = function(o) {
    return i(t.invert(o));
  }, u.domain = function(o) {
    return arguments.length ? (e = o[0] >= 0, t.domain((r = o.map(Number)).map(a)), u) : r;
  }, u.base = function(o) {
    return arguments.length ? (n = +o, t.domain(r.map(a)), u) : n;
  }, u.nice = function() {
    var o = xr(r.map(a), e ? Math : k0);
    return t.domain(o), r = o.map(i), u;
  }, u.ticks = function() {
    var o = Wn(r), s = [], l = o[0], c = o[1], f = Math.floor(a(l)), h = Math.ceil(a(c)), g = n % 1 ? 2 : n;
    if (isFinite(h - f)) {
      if (e) {
        for (; f < h; f++)
          for (var M = 1; M < g; M++)
            s.push(i(f) * M);
        s.push(i(f));
      } else
        for (s.push(i(f)); f++ < h; )
          for (var M = g - 1; M > 0; M--)
            s.push(i(f) * M);
      for (f = 0; s[f] < l; f++)
        ;
      for (h = s.length; s[h - 1] > c; h--)
        ;
      s = s.slice(f, h);
    }
    return s;
  }, u.tickFormat = function(o, s) {
    if (!arguments.length)
      return Tu;
    arguments.length < 2 ? s = Tu : typeof s != "function" && (s = p.format(s));
    var l = Math.max(1, n * o / u.ticks().length);
    return function(c) {
      var f = c / i(Math.round(a(c)));
      return f * n < n - 0.5 && (f *= n), f <= l ? s(c) : "";
    };
  }, u.copy = function() {
    return Il(t.copy(), n, e, r);
  }, to(u, t);
}
var Tu = p.format(".0e"), k0 = {
  floor: function(t) {
    return -Math.ceil(-t);
  },
  ceil: function(t) {
    return -Math.floor(-t);
  }
};
p.scale.pow = function() {
  return jl(p.scale.linear(), 1, [0, 1]);
};
function jl(t, n, e) {
  var r = Ce(n), a = Ce(1 / n);
  function i(u) {
    return t(r(u));
  }
  return i.invert = function(u) {
    return a(t.invert(u));
  }, i.domain = function(u) {
    return arguments.length ? (t.domain((e = u.map(Number)).map(r)), i) : e;
  }, i.ticks = function(u) {
    return no(e, u);
  }, i.tickFormat = function(u, o) {
    return eo(e, u, o);
  }, i.nice = function(u) {
    return i.domain(Rl(e, u));
  }, i.exponent = function(u) {
    return arguments.length ? (r = Ce(n = u), a = Ce(1 / n), t.domain(e.map(r)), i) : n;
  }, i.copy = function() {
    return jl(t.copy(), n, e);
  }, to(i, t);
}
function Ce(t) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t);
  };
}
p.scale.sqrt = function() {
  return p.scale.pow().exponent(0.5);
};
p.scale.ordinal = function() {
  return Ol([], {
    t: "range",
    a: [[]]
  });
};
function Ol(t, n) {
  var e, r, a;
  function i(o) {
    return r[((e.get(o) || (n.t === "range" ? e.set(o, t.push(o)) : NaN)) - 1) % r.length];
  }
  function u(o, s) {
    return p.range(t.length).map(function(l) {
      return o + s * l;
    });
  }
  return i.domain = function(o) {
    if (!arguments.length)
      return t;
    t = [], e = new Jt();
    for (var s = -1, l = o.length, c; ++s < l; )
      e.has(c = o[s]) || e.set(c, t.push(c));
    return i[n.t].apply(i, n.a);
  }, i.range = function(o) {
    return arguments.length ? (r = o, a = 0, n = {
      t: "range",
      a: arguments
    }, i) : r;
  }, i.rangePoints = function(o, s) {
    arguments.length < 2 && (s = 0);
    var l = o[0], c = o[1], f = t.length < 2 ? (l = (l + c) / 2, 0) : (c - l) / (t.length - 1 + s);
    return r = u(l + f * s / 2, f), a = 0, n = {
      t: "rangePoints",
      a: arguments
    }, i;
  }, i.rangeRoundPoints = function(o, s) {
    arguments.length < 2 && (s = 0);
    var l = o[0], c = o[1], f = t.length < 2 ? (l = c = Math.round((l + c) / 2), 0) : (c - l) / (t.length - 1 + s) | 0;
    return r = u(l + Math.round(f * s / 2 + (c - l - (t.length - 1 + s) * f) / 2), f), a = 0, n = {
      t: "rangeRoundPoints",
      a: arguments
    }, i;
  }, i.rangeBands = function(o, s, l) {
    arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
    var c = o[1] < o[0], f = o[c - 0], h = o[1 - c], g = (h - f) / (t.length - s + 2 * l);
    return r = u(f + g * l, g), c && r.reverse(), a = g * (1 - s), n = {
      t: "rangeBands",
      a: arguments
    }, i;
  }, i.rangeRoundBands = function(o, s, l) {
    arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
    var c = o[1] < o[0], f = o[c - 0], h = o[1 - c], g = Math.floor((h - f) / (t.length - s + 2 * l));
    return r = u(f + Math.round((h - f - (t.length - s) * g) / 2), g), c && r.reverse(), a = Math.round(g * (1 - s)), n = {
      t: "rangeRoundBands",
      a: arguments
    }, i;
  }, i.rangeBand = function() {
    return a;
  }, i.rangeExtent = function() {
    return Wn(n.a[0]);
  }, i.copy = function() {
    return Ol(t, n);
  }, i.domain(t);
}
p.scale.category10 = function() {
  return p.scale.ordinal().range(P0);
};
p.scale.category20 = function() {
  return p.scale.ordinal().range(E0);
};
p.scale.category20b = function() {
  return p.scale.ordinal().range(z0);
};
p.scale.category20c = function() {
  return p.scale.ordinal().range(A0);
};
var P0 = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Lr), E0 = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Lr), z0 = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Lr), A0 = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Lr);
p.scale.quantile = function() {
  return Fl([], []);
};
function Fl(t, n) {
  var e;
  function r() {
    var i = 0, u = n.length;
    for (e = []; ++i < u; )
      e[i - 1] = p.quantile(t, i / u);
    return a;
  }
  function a(i) {
    if (!isNaN(i = +i))
      return n[p.bisect(e, i)];
  }
  return a.domain = function(i) {
    return arguments.length ? (t = i.map(An).filter(Kt).sort(Jn), r()) : t;
  }, a.range = function(i) {
    return arguments.length ? (n = i, r()) : n;
  }, a.quantiles = function() {
    return e;
  }, a.invertExtent = function(i) {
    return i = n.indexOf(i), i < 0 ? [NaN, NaN] : [i > 0 ? e[i - 1] : t[0], i < e.length ? e[i] : t[t.length - 1]];
  }, a.copy = function() {
    return Fl(t, n);
  }, r();
}
p.scale.quantize = function() {
  return Gl(0, 1, [0, 1]);
};
function Gl(t, n, e) {
  var r, a;
  function i(o) {
    return e[Math.max(0, Math.min(a, Math.floor(r * (o - t))))];
  }
  function u() {
    return r = e.length / (n - t), a = e.length - 1, i;
  }
  return i.domain = function(o) {
    return arguments.length ? (t = +o[0], n = +o[o.length - 1], u()) : [t, n];
  }, i.range = function(o) {
    return arguments.length ? (e = o, u()) : e;
  }, i.invertExtent = function(o) {
    return o = e.indexOf(o), o = o < 0 ? NaN : o / r + t, [o, o + 1 / r];
  }, i.copy = function() {
    return Gl(t, n, e);
  }, u();
}
p.scale.threshold = function() {
  return Ul([0.5], [0, 1]);
};
function Ul(t, n) {
  function e(r) {
    if (r <= r)
      return n[p.bisect(t, r)];
  }
  return e.domain = function(r) {
    return arguments.length ? (t = r, e) : t;
  }, e.range = function(r) {
    return arguments.length ? (n = r, e) : n;
  }, e.invertExtent = function(r) {
    return r = n.indexOf(r), [t[r - 1], t[r]];
  }, e.copy = function() {
    return Ul(t, n);
  }, e;
}
p.scale.identity = function() {
  return Hl([0, 1]);
};
function Hl(t) {
  function n(e) {
    return +e;
  }
  return n.invert = n, n.domain = n.range = function(e) {
    return arguments.length ? (t = e.map(n), n) : t;
  }, n.ticks = function(e) {
    return no(t, e);
  }, n.tickFormat = function(e, r) {
    return eo(t, e, r);
  }, n.copy = function() {
    return Hl(t);
  }, n;
}
p.svg = {};
function q0() {
  return 0;
}
p.svg.arc = function() {
  var t = N0, n = T0, e = q0, r = Re, a = Bl, i = Yl, u = L0;
  function o() {
    var l = Math.max(0, +t.apply(this, arguments)), c = Math.max(0, +n.apply(this, arguments)), f = a.apply(this, arguments) - et, h = i.apply(this, arguments) - et, g = Math.abs(h - f), M = f > h ? 0 : 1;
    if (c < l && (d = c, c = l, l = d), g >= pf)
      return s(c, M) + (l ? s(l, 1 - M) : "") + "Z";
    var d, v, m, b, y = 0, x = 0, P, _, w, S, z, T, q, L, R = [];
    if ((b = (+u.apply(this, arguments) || 0) / 2) && (m = r === Re ? Math.sqrt(l * l + c * c) : +r.apply(this, arguments), M || (x *= -1), c && (x = gn(m / c * Math.sin(b))), l && (y = gn(m / l * Math.sin(b)))), c) {
      P = c * Math.cos(f + x), _ = c * Math.sin(f + x), w = c * Math.cos(h - x), S = c * Math.sin(h - x);
      var A = Math.abs(h - f - 2 * x) <= V ? 0 : 1;
      if (x && Ie(P, _, w, S) === M ^ A) {
        var D = (f + h) / 2;
        P = c * Math.cos(D), _ = c * Math.sin(D), w = S = null;
      }
    } else
      P = _ = 0;
    if (l) {
      z = l * Math.cos(h - y), T = l * Math.sin(h - y), q = l * Math.cos(f + y), L = l * Math.sin(f + y);
      var C = Math.abs(f - h + 2 * y) <= V ? 0 : 1;
      if (y && Ie(z, T, q, L) === 1 - M ^ C) {
        var N = (f + h) / 2;
        z = l * Math.cos(N), T = l * Math.sin(N), q = L = null;
      }
    } else
      z = T = 0;
    if (g > O && (d = Math.min(Math.abs(c - l) / 2, +e.apply(this, arguments))) > 1e-3) {
      v = l < c ^ M ? 0 : 1;
      var I = d, F = d;
      if (g < V) {
        var H = q == null ? [z, T] : w == null ? [P, _] : Da([P, _], [q, L], [w, S], [z, T]), B = P - H[0], X = _ - H[1], K = w - H[0], ft = S - H[1], Mt = 1 / Math.sin(Math.acos((B * K + X * ft) / (Math.sqrt(B * B + X * X) * Math.sqrt(K * K + ft * ft))) / 2), ht = Math.sqrt(H[0] * H[0] + H[1] * H[1]);
        F = Math.min(d, (l - ht) / (Mt - 1)), I = Math.min(d, (c - ht) / (Mt + 1));
      }
      if (w != null) {
        var yt = je(q == null ? [z, T] : [q, L], [P, _], c, I, M), lt = je([w, S], [z, T], c, I, M);
        d === I ? R.push("M", yt[0], "A", I, ",", I, " 0 0,", v, " ", yt[1], "A", c, ",", c, " 0 ", 1 - M ^ Ie(yt[1][0], yt[1][1], lt[1][0], lt[1][1]), ",", M, " ", lt[1], "A", I, ",", I, " 0 0,", v, " ", lt[0]) : R.push("M", yt[0], "A", I, ",", I, " 0 1,", v, " ", lt[0]);
      } else
        R.push("M", P, ",", _);
      if (q != null) {
        var _t = je([P, _], [q, L], l, -F, M), wn = je([z, T], w == null ? [P, _] : [w, S], l, -F, M);
        d === F ? R.push("L", wn[0], "A", F, ",", F, " 0 0,", v, " ", wn[1], "A", l, ",", l, " 0 ", M ^ Ie(wn[1][0], wn[1][1], _t[1][0], _t[1][1]), ",", 1 - M, " ", _t[1], "A", F, ",", F, " 0 0,", v, " ", _t[0]) : R.push("L", wn[0], "A", F, ",", F, " 0 0,", v, " ", _t[0]);
      } else
        R.push("L", z, ",", T);
    } else
      R.push("M", P, ",", _), w != null && R.push("A", c, ",", c, " 0 ", A, ",", M, " ", w, ",", S), R.push("L", z, ",", T), q != null && R.push("A", l, ",", l, " 0 ", C, ",", 1 - M, " ", q, ",", L);
    return R.push("Z"), R.join("");
  }
  function s(l, c) {
    return "M0," + l + "A" + l + "," + l + " 0 1," + c + " 0," + -l + "A" + l + "," + l + " 0 1," + c + " 0," + l;
  }
  return o.innerRadius = function(l) {
    return arguments.length ? (t = J(l), o) : t;
  }, o.outerRadius = function(l) {
    return arguments.length ? (n = J(l), o) : n;
  }, o.cornerRadius = function(l) {
    return arguments.length ? (e = J(l), o) : e;
  }, o.padRadius = function(l) {
    return arguments.length ? (r = l == Re ? Re : J(l), o) : r;
  }, o.startAngle = function(l) {
    return arguments.length ? (a = J(l), o) : a;
  }, o.endAngle = function(l) {
    return arguments.length ? (i = J(l), o) : i;
  }, o.padAngle = function(l) {
    return arguments.length ? (u = J(l), o) : u;
  }, o.centroid = function() {
    var l = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2, c = (+a.apply(this, arguments) + +i.apply(this, arguments)) / 2 - et;
    return [Math.cos(c) * l, Math.sin(c) * l];
  }, o;
};
var Re = "auto";
function N0(t) {
  return t.innerRadius;
}
function T0(t) {
  return t.outerRadius;
}
function Bl(t) {
  return t.startAngle;
}
function Yl(t) {
  return t.endAngle;
}
function L0(t) {
  return t && t.padAngle;
}
function Ie(t, n, e, r) {
  return (t - e) * n - (n - r) * t > 0 ? 0 : 1;
}
function je(t, n, e, r, a) {
  var i = t[0] - n[0], u = t[1] - n[1], o = (a ? r : -r) / Math.sqrt(i * i + u * u), s = o * u, l = -o * i, c = t[0] + s, f = t[1] + l, h = n[0] + s, g = n[1] + l, M = (c + h) / 2, d = (f + g) / 2, v = h - c, m = g - f, b = v * v + m * m, y = e - r, x = c * g - h * f, P = (m < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * b - x * x)), _ = (x * m - v * P) / b, w = (-x * v - m * P) / b, S = (x * m + v * P) / b, z = (-x * v + m * P) / b, T = _ - M, q = w - d, L = S - M, R = z - d;
  return T * T + q * q > L * L + R * R && (_ = S, w = z), [[_ - s, w - l], [_ * e / y, w * e / y]];
}
function Ql(t) {
  var n = Vn, e = ye, r = ve, a = It, i = a.key, u = 0.7;
  function o(s) {
    var l = [], c = [], f = -1, h = s.length, g, M = J(n), d = J(e);
    function v() {
      l.push("M", a(t(c), u));
    }
    for (; ++f < h; )
      r.call(this, g = s[f], f) ? c.push([+M.call(this, g, f), +d.call(this, g, f)]) : c.length && (v(), c = []);
    return c.length && v(), l.length ? l.join("") : null;
  }
  return o.x = function(s) {
    return arguments.length ? (n = s, o) : n;
  }, o.y = function(s) {
    return arguments.length ? (e = s, o) : e;
  }, o.defined = function(s) {
    return arguments.length ? (r = s, o) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (typeof s == "function" ? i = a = s : i = (a = ro.get(s) || It).key, o) : i;
  }, o.tension = function(s) {
    return arguments.length ? (u = s, o) : u;
  }, o;
}
p.svg.line = function() {
  return Ql(ot);
};
var ro = p.map({
  linear: It,
  "linear-closed": Vl,
  step: D0,
  "step-before": ao,
  "step-after": io,
  basis: Zl,
  "basis-open": j0,
  "basis-closed": O0,
  bundle: F0,
  cardinal: I0,
  "cardinal-open": C0,
  "cardinal-closed": R0,
  monotone: H0
});
ro.forEach(function(t, n) {
  n.key = t, n.closed = /-closed$/.test(t);
});
function It(t) {
  return t.length > 1 ? t.join("L") : t + "Z";
}
function Vl(t) {
  return t.join("L") + "Z";
}
function D0(t) {
  for (var n = 0, e = t.length, r = t[0], a = [r[0], ",", r[1]]; ++n < e; )
    a.push("H", (r[0] + (r = t[n])[0]) / 2, "V", r[1]);
  return e > 1 && a.push("H", r[0]), a.join("");
}
function ao(t) {
  for (var n = 0, e = t.length, r = t[0], a = [r[0], ",", r[1]]; ++n < e; )
    a.push("V", (r = t[n])[1], "H", r[0]);
  return a.join("");
}
function io(t) {
  for (var n = 0, e = t.length, r = t[0], a = [r[0], ",", r[1]]; ++n < e; )
    a.push("H", (r = t[n])[0], "V", r[1]);
  return a.join("");
}
function C0(t, n) {
  return t.length < 4 ? It(t) : t[1] + jr(t.slice(1, -1), oo(t, n));
}
function R0(t, n) {
  return t.length < 3 ? Vl(t) : t[0] + jr((t.push(t[0]), t), oo([t[t.length - 2]].concat(t, [t[1]]), n));
}
function I0(t, n) {
  return t.length < 3 ? It(t) : t[0] + jr(t, oo(t, n));
}
function jr(t, n) {
  if (n.length < 1 || t.length != n.length && t.length != n.length + 2)
    return It(t);
  var e = t.length != n.length, r = "", a = t[0], i = t[1], u = n[0], o = u, s = 1;
  if (e && (r += "Q" + (i[0] - u[0] * 2 / 3) + "," + (i[1] - u[1] * 2 / 3) + "," + i[0] + "," + i[1], a = t[1], s = 2), n.length > 1) {
    o = n[1], i = t[s], s++, r += "C" + (a[0] + u[0]) + "," + (a[1] + u[1]) + "," + (i[0] - o[0]) + "," + (i[1] - o[1]) + "," + i[0] + "," + i[1];
    for (var l = 2; l < n.length; l++, s++)
      i = t[s], o = n[l], r += "S" + (i[0] - o[0]) + "," + (i[1] - o[1]) + "," + i[0] + "," + i[1];
  }
  if (e) {
    var c = t[s];
    r += "Q" + (i[0] + o[0] * 2 / 3) + "," + (i[1] + o[1] * 2 / 3) + "," + c[0] + "," + c[1];
  }
  return r;
}
function oo(t, n) {
  for (var e = [], r = (1 - n) / 2, a, i = t[0], u = t[1], o = 1, s = t.length; ++o < s; )
    a = i, i = u, u = t[o], e.push([r * (u[0] - a[0]), r * (u[1] - a[1])]);
  return e;
}
function Zl(t) {
  if (t.length < 3)
    return It(t);
  var n = 1, e = t.length, r = t[0], a = r[0], i = r[1], u = [a, a, a, (r = t[1])[0]], o = [i, i, i, r[1]], s = [a, ",", i, "L", Nt(Mn, u), ",", Nt(Mn, o)];
  for (t.push(t[e - 1]); ++n <= e; )
    r = t[n], u.shift(), u.push(r[0]), o.shift(), o.push(r[1]), uo(s, u, o);
  return t.pop(), s.push("L", r), s.join("");
}
function j0(t) {
  if (t.length < 4)
    return It(t);
  for (var n = [], e = -1, r = t.length, a, i = [0], u = [0]; ++e < 3; )
    a = t[e], i.push(a[0]), u.push(a[1]);
  for (n.push(Nt(Mn, i) + "," + Nt(Mn, u)), --e; ++e < r; )
    a = t[e], i.shift(), i.push(a[0]), u.shift(), u.push(a[1]), uo(n, i, u);
  return n.join("");
}
function O0(t) {
  for (var n, e = -1, r = t.length, a = r + 4, i, u = [], o = []; ++e < 4; )
    i = t[e % r], u.push(i[0]), o.push(i[1]);
  for (n = [Nt(Mn, u), ",", Nt(Mn, o)], --e; ++e < a; )
    i = t[e % r], u.shift(), u.push(i[0]), o.shift(), o.push(i[1]), uo(n, u, o);
  return n.join("");
}
function F0(t, n) {
  var e = t.length - 1;
  if (e)
    for (var r = t[0][0], a = t[0][1], i = t[e][0] - r, u = t[e][1] - a, o = -1, s, l; ++o <= e; )
      s = t[o], l = o / e, s[0] = n * s[0] + (1 - n) * (r + l * i), s[1] = n * s[1] + (1 - n) * (a + l * u);
  return Zl(t);
}
function Nt(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3];
}
var Lu = [0, 2 / 3, 1 / 3, 0], Du = [0, 1 / 3, 2 / 3, 0], Mn = [0, 1 / 6, 2 / 3, 1 / 6];
function uo(t, n, e) {
  t.push("C", Nt(Lu, n), ",", Nt(Lu, e), ",", Nt(Du, n), ",", Nt(Du, e), ",", Nt(Mn, n), ",", Nt(Mn, e));
}
function Fa(t, n) {
  return (n[1] - t[1]) / (n[0] - t[0]);
}
function G0(t) {
  for (var n = 0, e = t.length - 1, r = [], a = t[0], i = t[1], u = r[0] = Fa(a, i); ++n < e; )
    r[n] = (u + (u = Fa(a = i, i = t[n + 1]))) / 2;
  return r[n] = u, r;
}
function U0(t) {
  for (var n = [], e, r, a, i, u = G0(t), o = -1, s = t.length - 1; ++o < s; )
    e = Fa(t[o], t[o + 1]), Q(e) < O ? u[o] = u[o + 1] = 0 : (r = u[o] / e, a = u[o + 1] / e, i = r * r + a * a, i > 9 && (i = e * 3 / Math.sqrt(i), u[o] = i * r, u[o + 1] = i * a));
  for (o = -1; ++o <= s; )
    i = (t[Math.min(s, o + 1)][0] - t[Math.max(0, o - 1)][0]) / (6 * (1 + u[o] * u[o])), n.push([i || 0, u[o] * i || 0]);
  return n;
}
function H0(t) {
  return t.length < 3 ? It(t) : t[0] + jr(t, U0(t));
}
p.svg.line.radial = function() {
  var t = Ql(Wl);
  return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
};
function Wl(t) {
  for (var n, e = -1, r = t.length, a, i; ++e < r; )
    n = t[e], a = n[0], i = n[1] - et, n[0] = a * Math.cos(i), n[1] = a * Math.sin(i);
  return t;
}
function Xl(t) {
  var n = Vn, e = Vn, r = 0, a = ye, i = ve, u = It, o = u.key, s = u, l = "L", c = 0.7;
  function f(h) {
    var g = [], M = [], d = [], v = -1, m = h.length, b, y = J(n), x = J(r), P = n === e ? function() {
      return w;
    } : J(e), _ = r === a ? function() {
      return S;
    } : J(a), w, S;
    function z() {
      g.push("M", u(t(d), c), l, s(t(M.reverse()), c), "Z");
    }
    for (; ++v < m; )
      i.call(this, b = h[v], v) ? (M.push([w = +y.call(this, b, v), S = +x.call(this, b, v)]), d.push([+P.call(this, b, v), +_.call(this, b, v)])) : M.length && (z(), M = [], d = []);
    return M.length && z(), g.length ? g.join("") : null;
  }
  return f.x = function(h) {
    return arguments.length ? (n = e = h, f) : e;
  }, f.x0 = function(h) {
    return arguments.length ? (n = h, f) : n;
  }, f.x1 = function(h) {
    return arguments.length ? (e = h, f) : e;
  }, f.y = function(h) {
    return arguments.length ? (r = a = h, f) : a;
  }, f.y0 = function(h) {
    return arguments.length ? (r = h, f) : r;
  }, f.y1 = function(h) {
    return arguments.length ? (a = h, f) : a;
  }, f.defined = function(h) {
    return arguments.length ? (i = h, f) : i;
  }, f.interpolate = function(h) {
    return arguments.length ? (typeof h == "function" ? o = u = h : o = (u = ro.get(h) || It).key, s = u.reverse || u, l = u.closed ? "M" : "L", f) : o;
  }, f.tension = function(h) {
    return arguments.length ? (c = h, f) : c;
  }, f;
}
ao.reverse = io;
io.reverse = ao;
p.svg.area = function() {
  return Xl(ot);
};
p.svg.area.radial = function() {
  var t = Xl(Wl);
  return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
};
p.svg.chord = function() {
  var t = $i, n = Ki, e = B0, r = Bl, a = Yl;
  function i(c, f) {
    var h = u(this, t, c, f), g = u(this, n, c, f);
    return "M" + h.p0 + s(h.r, h.p1, h.a1 - h.a0) + (o(h, g) ? l(h.r, h.p1, h.r, h.p0) : l(h.r, h.p1, g.r, g.p0) + s(g.r, g.p1, g.a1 - g.a0) + l(g.r, g.p1, h.r, h.p0)) + "Z";
  }
  function u(c, f, h, g) {
    var M = f.call(c, h, g), d = e.call(c, M, g), v = r.call(c, M, g) - et, m = a.call(c, M, g) - et;
    return {
      r: d,
      a0: v,
      a1: m,
      p0: [d * Math.cos(v), d * Math.sin(v)],
      p1: [d * Math.cos(m), d * Math.sin(m)]
    };
  }
  function o(c, f) {
    return c.a0 == f.a0 && c.a1 == f.a1;
  }
  function s(c, f, h) {
    return "A" + c + "," + c + " 0 " + +(h > V) + ",1 " + f;
  }
  function l(c, f, h, g) {
    return "Q 0,0 " + g;
  }
  return i.radius = function(c) {
    return arguments.length ? (e = J(c), i) : e;
  }, i.source = function(c) {
    return arguments.length ? (t = J(c), i) : t;
  }, i.target = function(c) {
    return arguments.length ? (n = J(c), i) : n;
  }, i.startAngle = function(c) {
    return arguments.length ? (r = J(c), i) : r;
  }, i.endAngle = function(c) {
    return arguments.length ? (a = J(c), i) : a;
  }, i;
};
function B0(t) {
  return t.radius;
}
p.svg.diagonal = function() {
  var t = $i, n = Ki, e = $l;
  function r(a, i) {
    var u = t.call(this, a, i), o = n.call(this, a, i), s = (u.y + o.y) / 2, l = [u, {
      x: u.x,
      y: s
    }, {
      x: o.x,
      y: s
    }, o];
    return l = l.map(e), "M" + l[0] + "C" + l[1] + " " + l[2] + " " + l[3];
  }
  return r.source = function(a) {
    return arguments.length ? (t = J(a), r) : t;
  }, r.target = function(a) {
    return arguments.length ? (n = J(a), r) : n;
  }, r.projection = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r;
};
function $l(t) {
  return [t.x, t.y];
}
p.svg.diagonal.radial = function() {
  var t = p.svg.diagonal(), n = $l, e = t.projection;
  return t.projection = function(r) {
    return arguments.length ? e(Y0(n = r)) : n;
  }, t;
};
function Y0(t) {
  return function() {
    var n = t.apply(this, arguments), e = n[0], r = n[1] - et;
    return [e * Math.cos(r), e * Math.sin(r)];
  };
}
p.svg.symbol = function() {
  var t = V0, n = Q0;
  function e(r, a) {
    return (Jl.get(t.call(this, r, a)) || Kl)(n.call(this, r, a));
  }
  return e.type = function(r) {
    return arguments.length ? (t = J(r), e) : t;
  }, e.size = function(r) {
    return arguments.length ? (n = J(r), e) : n;
  }, e;
};
function Q0() {
  return 64;
}
function V0() {
  return "circle";
}
function Kl(t) {
  var n = Math.sqrt(t / V);
  return "M0," + n + "A" + n + "," + n + " 0 1,1 0," + -n + "A" + n + "," + n + " 0 1,1 0," + n + "Z";
}
var Jl = p.map({
  circle: Kl,
  cross: function(t) {
    var n = Math.sqrt(t / 5) / 2;
    return "M" + -3 * n + "," + -n + "H" + -n + "V" + -3 * n + "H" + n + "V" + -n + "H" + 3 * n + "V" + n + "H" + n + "V" + 3 * n + "H" + -n + "V" + n + "H" + -3 * n + "Z";
  },
  diamond: function(t) {
    var n = Math.sqrt(t / (2 * Cu)), e = n * Cu;
    return "M0," + -n + "L" + e + ",0 0," + n + " " + -e + ",0Z";
  },
  square: function(t) {
    var n = Math.sqrt(t) / 2;
    return "M" + -n + "," + -n + "L" + n + "," + -n + " " + n + "," + n + " " + -n + "," + n + "Z";
  },
  "triangle-down": function(t) {
    var n = Math.sqrt(t / Oe), e = n * Oe / 2;
    return "M0," + e + "L" + n + "," + -e + " " + -n + "," + -e + "Z";
  },
  "triangle-up": function(t) {
    var n = Math.sqrt(t / Oe), e = n * Oe / 2;
    return "M0," + -e + "L" + n + "," + e + " " + -n + "," + e + "Z";
  }
});
p.svg.symbolTypes = Jl.keys();
var Oe = Math.sqrt(3), Cu = Math.tan(30 * Y);
$.transition = function(t) {
  for (var n = zn || ++nc, e = lo(t), r = [], a, i, u = $e || {
    time: Date.now(),
    ease: Sh,
    delay: 0,
    duration: 250
  }, o = -1, s = this.length; ++o < s; ) {
    r.push(a = []);
    for (var l = this[o], c = -1, f = l.length; ++c < f; )
      (i = l[c]) && Or(i, c, e, n, u), a.push(i);
  }
  return we(r, e, n);
};
$.interrupt = function(t) {
  return this.each(t == null ? Xe : tc(lo(t)));
};
var Xe = tc(lo());
function tc(t) {
  return function() {
    var n, e, r;
    (n = this[t]) && (r = n[e = n.active]) && (r.timer.c = null, r.timer.t = NaN, --n.count ? delete n[e] : delete this[t], n.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
  };
}
function we(t, n, e) {
  return Nr(t, it), t.namespace = n, t.id = e, t;
}
var it = [], nc = 0, zn, $e;
it.call = $.call;
it.empty = $.empty;
it.node = $.node;
it.size = $.size;
p.transition = function(t, n) {
  return t && t.transition ? zn ? t.transition(n) : t : p.selection().transition(t);
};
p.transition.prototype = it;
it.select = function(t) {
  var n = this.id, e = this.namespace, r = [], a, i, u;
  t = ji(t);
  for (var o = -1, s = this.length; ++o < s; ) {
    r.push(a = []);
    for (var l = this[o], c = -1, f = l.length; ++c < f; )
      (u = l[c]) && (i = t.call(u, u.__data__, c, o)) ? ("__data__" in u && (i.__data__ = u.__data__), Or(i, c, e, n, u[e][n]), a.push(i)) : a.push(null);
  }
  return we(r, e, n);
};
it.selectAll = function(t) {
  var n = this.id, e = this.namespace, r = [], a, i, u, o, s;
  t = Cs(t);
  for (var l = -1, c = this.length; ++l < c; )
    for (var f = this[l], h = -1, g = f.length; ++h < g; )
      if (u = f[h]) {
        s = u[e][n], i = t.call(u, u.__data__, h, l), r.push(a = []);
        for (var M = -1, d = i.length; ++M < d; )
          (o = i[M]) && Or(o, M, e, n, s), a.push(o);
      }
  return we(r, e, n);
};
it.filter = function(t) {
  var n = [], e, r, a;
  typeof t != "function" && (t = Os(t));
  for (var i = 0, u = this.length; i < u; i++) {
    n.push(e = []);
    for (var r = this[i], o = 0, s = r.length; o < s; o++)
      (a = r[o]) && t.call(a, a.__data__, o, i) && e.push(a);
  }
  return we(n, this.namespace, this.id);
};
it.tween = function(t, n) {
  var e = this.id, r = this.namespace;
  return arguments.length < 2 ? this.node()[r][e].tween.get(t) : tn(this, n == null ? function(a) {
    a[r][e].tween.remove(t);
  } : function(a) {
    a[r][e].tween.set(t, n);
  });
};
function so(t, n, e, r) {
  var a = t.id, i = t.namespace;
  return tn(t, typeof e == "function" ? function(u, o, s) {
    u[i][a].tween.set(n, r(e.call(u, u.__data__, o, s)));
  } : (e = r(e), function(u) {
    u[i][a].tween.set(n, e);
  }));
}
it.attr = function(t, n) {
  if (arguments.length < 2) {
    for (n in t)
      this.attr(n, t[n]);
    return this;
  }
  var e = t == "transform" ? zl : Rn, r = p.ns.qualify(t);
  function a() {
    this.removeAttribute(r);
  }
  function i() {
    this.removeAttributeNS(r.space, r.local);
  }
  function u(s) {
    return s == null ? a : (s += "", function() {
      var l = this.getAttribute(r), c;
      return l !== s && (c = e(l, s), function(f) {
        this.setAttribute(r, c(f));
      });
    });
  }
  function o(s) {
    return s == null ? i : (s += "", function() {
      var l = this.getAttributeNS(r.space, r.local), c;
      return l !== s && (c = e(l, s), function(f) {
        this.setAttributeNS(r.space, r.local, c(f));
      });
    });
  }
  return so(this, "attr." + t, n, r.local ? o : u);
};
it.attrTween = function(t, n) {
  var e = p.ns.qualify(t);
  function r(i, u) {
    var o = n.call(this, i, u, this.getAttribute(e));
    return o && function(s) {
      this.setAttribute(e, o(s));
    };
  }
  function a(i, u) {
    var o = n.call(this, i, u, this.getAttributeNS(e.space, e.local));
    return o && function(s) {
      this.setAttributeNS(e.space, e.local, o(s));
    };
  }
  return this.tween("attr." + t, e.local ? a : r);
};
it.style = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = "");
      for (e in t)
        this.style(e, t[e], n);
      return this;
    }
    e = "";
  }
  function a() {
    this.style.removeProperty(t);
  }
  function i(u) {
    return u == null ? a : (u += "", function() {
      var o = yn(this).getComputedStyle(this, null).getPropertyValue(t), s;
      return o !== u && (s = Rn(o, u), function(l) {
        this.style.setProperty(t, s(l), e);
      });
    });
  }
  return so(this, "style." + t, n, i);
};
it.styleTween = function(t, n, e) {
  arguments.length < 3 && (e = "");
  function r(a, i) {
    var u = n.call(this, a, i, yn(this).getComputedStyle(this, null).getPropertyValue(t));
    return u && function(o) {
      this.style.setProperty(t, u(o), e);
    };
  }
  return this.tween("style." + t, r);
};
it.text = function(t) {
  return so(this, "text", t, Z0);
};
function Z0(t) {
  return t == null && (t = ""), function() {
    this.textContent = t;
  };
}
it.remove = function() {
  var t = this.namespace;
  return this.each("end.transition", function() {
    var n;
    this[t].count < 2 && (n = this.parentNode) && n.removeChild(this);
  });
};
it.ease = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].ease : (typeof t != "function" && (t = p.ease.apply(p, arguments)), tn(this, function(r) {
    r[e][n].ease = t;
  }));
};
it.delay = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].delay : tn(this, typeof t == "function" ? function(r, a, i) {
    r[e][n].delay = +t.call(r, r.__data__, a, i);
  } : (t = +t, function(r) {
    r[e][n].delay = t;
  }));
};
it.duration = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].duration : tn(this, typeof t == "function" ? function(r, a, i) {
    r[e][n].duration = Math.max(1, t.call(r, r.__data__, a, i));
  } : (t = Math.max(1, t), function(r) {
    r[e][n].duration = t;
  }));
};
it.each = function(t, n) {
  var e = this.id, r = this.namespace;
  if (arguments.length < 2) {
    var a = $e, i = zn;
    try {
      zn = e, tn(this, function(u, o, s) {
        $e = u[r][e], t.call(u, u.__data__, o, s);
      });
    } finally {
      $e = a, zn = i;
    }
  } else
    tn(this, function(u) {
      var o = u[r][e];
      (o.event || (o.event = p.dispatch("start", "end", "interrupt"))).on(t, n);
    });
  return this;
};
it.transition = function() {
  for (var t = this.id, n = ++nc, e = this.namespace, r = [], a, i, u, o, s = 0, l = this.length; s < l; s++) {
    r.push(a = []);
    for (var i = this[s], c = 0, f = i.length; c < f; c++)
      (u = i[c]) && (o = u[e][t], Or(u, c, e, n, {
        time: o.time,
        ease: o.ease,
        delay: o.delay + o.duration,
        duration: o.duration
      })), a.push(u);
  }
  return we(r, e, n);
};
function lo(t) {
  return t == null ? "__transition__" : "__transition_" + t + "__";
}
function Or(t, n, e, r, a) {
  var i = t[e] || (t[e] = {
    active: 0,
    count: 0
  }), u = i[r], o, s, l, c, f;
  function h(d) {
    var v = u.delay;
    if (s.t = v + o, v <= d)
      return g(d - v);
    s.c = g;
  }
  function g(d) {
    var v = i.active, m = i[v];
    m && (m.timer.c = null, m.timer.t = NaN, --i.count, delete i[v], m.event && m.event.interrupt.call(t, t.__data__, m.index));
    for (var b in i)
      if (+b < r) {
        var y = i[b];
        y.timer.c = null, y.timer.t = NaN, --i.count, delete i[b];
      }
    s.c = M, lr(function() {
      return s.c && M(d || 1) && (s.c = null, s.t = NaN), 1;
    }, 0, o), i.active = r, u.event && u.event.start.call(t, t.__data__, n), f = [], u.tween.forEach(function(x, P) {
      (P = P.call(t, t.__data__, n)) && f.push(P);
    }), c = u.ease, l = u.duration;
  }
  function M(d) {
    for (var v = d / l, m = c(v), b = f.length; b > 0; )
      f[--b].call(t, m);
    if (v >= 1)
      return u.event && u.event.end.call(t, t.__data__, n), --i.count ? delete i[r] : delete t[e], 1;
  }
  u || (o = a.time, s = lr(h, 0, o), u = i[r] = {
    tween: new Jt(),
    time: o,
    timer: s,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    index: n
  }, a = null, ++i.count);
}
p.svg.axis = function() {
  var t = p.scale.linear(), n = Ru, e = 6, r = 6, a = 3, i = [10], u = null, o;
  function s(l) {
    l.each(function() {
      var c = p.select(this), f = this.__chart__ || t, h = this.__chart__ = t.copy(), g = u ?? (h.ticks ? h.ticks.apply(h, i) : h.domain()), M = o ?? (h.tickFormat ? h.tickFormat.apply(h, i) : ot), d = c.selectAll(".tick").data(g, h), v = d.enter().insert("g", ".domain").attr("class", "tick").style("opacity", O), m = p.transition(d.exit()).style("opacity", O).remove(), b = p.transition(d.order()).style("opacity", 1), y = Math.max(e, 0) + a, x, P = We(h), _ = c.selectAll(".domain").data([0]), w = (_.enter().append("path").attr("class", "domain"), p.transition(_));
      v.append("line"), v.append("text");
      var S = v.select("line"), z = b.select("line"), T = d.select("text").text(M), q = v.select("text"), L = b.select("text"), R = n === "top" || n === "left" ? -1 : 1, A, D, C, N;
      if (n === "bottom" || n === "top" ? (x = X0, A = "x", C = "y", D = "x2", N = "y2", T.attr("dy", R < 0 ? "0em" : ".71em").style("text-anchor", "middle"), w.attr("d", "M" + P[0] + "," + R * r + "V0H" + P[1] + "V" + R * r)) : (x = $0, A = "y", C = "x", D = "y2", N = "x2", T.attr("dy", ".32em").style("text-anchor", R < 0 ? "end" : "start"), w.attr("d", "M" + R * r + "," + P[0] + "H0V" + P[1] + "H" + R * r)), S.attr(N, R * e), q.attr(C, R * y), z.attr(D, 0).attr(N, R * e), L.attr(A, 0).attr(C, R * y), h.rangeBand) {
        var I = h, F = I.rangeBand() / 2;
        f = h = function(H) {
          return I(H) + F;
        };
      } else
        f.rangeBand ? f = h : m.call(x, h, f);
      v.call(x, f, h), b.call(x, h, h);
    });
  }
  return s.scale = function(l) {
    return arguments.length ? (t = l, s) : t;
  }, s.orient = function(l) {
    return arguments.length ? (n = l in W0 ? l + "" : Ru, s) : n;
  }, s.ticks = function() {
    return arguments.length ? (i = Yt(arguments), s) : i;
  }, s.tickValues = function(l) {
    return arguments.length ? (u = l, s) : u;
  }, s.tickFormat = function(l) {
    return arguments.length ? (o = l, s) : o;
  }, s.tickSize = function(l) {
    var c = arguments.length;
    return c ? (e = +l, r = +arguments[c - 1], s) : e;
  }, s.innerTickSize = function(l) {
    return arguments.length ? (e = +l, s) : e;
  }, s.outerTickSize = function(l) {
    return arguments.length ? (r = +l, s) : r;
  }, s.tickPadding = function(l) {
    return arguments.length ? (a = +l, s) : a;
  }, s.tickSubdivide = function() {
    return arguments.length && s;
  }, s;
};
var Ru = "bottom", W0 = {
  top: 1,
  right: 1,
  bottom: 1,
  left: 1
};
function X0(t, n, e) {
  t.attr("transform", function(r) {
    var a = n(r);
    return "translate(" + (isFinite(a) ? a : e(r)) + ",0)";
  });
}
function $0(t, n, e) {
  t.attr("transform", function(r) {
    var a = n(r);
    return "translate(0," + (isFinite(a) ? a : e(r)) + ")";
  });
}
p.svg.brush = function() {
  var t = Ci(c, "brushstart", "brush", "brushend"), n = null, e = null, r = [0, 0], a = [0, 0], i, u, o = !0, s = !0, l = sa[0];
  function c(d) {
    d.each(function() {
      var v = p.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", M).on("touchstart.brush", M), m = v.selectAll(".background").data([0]);
      m.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), v.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
      var b = v.selectAll(".resize").data(l, ot);
      b.exit().remove(), b.enter().append("g").attr("class", function(_) {
        return "resize " + _;
      }).style("cursor", function(_) {
        return K0[_];
      }).append("rect").attr("x", function(_) {
        return /[ew]$/.test(_) ? -3 : null;
      }).attr("y", function(_) {
        return /^[ns]/.test(_) ? -3 : null;
      }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", c.empty() ? "none" : null);
      var y = p.transition(v), x = p.transition(m), P;
      n && (P = We(n), x.attr("x", P[0]).attr("width", P[1] - P[0]), h(y)), e && (P = We(e), x.attr("y", P[0]).attr("height", P[1] - P[0]), g(y)), f(y);
    });
  }
  c.event = function(d) {
    d.each(function() {
      var v = t.of(this, arguments), m = {
        x: r,
        y: a,
        i,
        j: u
      }, b = this.__chart__ || m;
      this.__chart__ = m, zn ? p.select(this).transition().each("start.brush", function() {
        i = b.i, u = b.j, r = b.x, a = b.y, v({
          type: "brushstart"
        });
      }).tween("brush:brush", function() {
        var y = br(r, m.x), x = br(a, m.y);
        return i = u = null, function(P) {
          r = m.x = y(P), a = m.y = x(P), v({
            type: "brush",
            mode: "resize"
          });
        };
      }).each("end.brush", function() {
        i = m.i, u = m.j, v({
          type: "brush",
          mode: "resize"
        }), v({
          type: "brushend"
        });
      }) : (v({
        type: "brushstart"
      }), v({
        type: "brush",
        mode: "resize"
      }), v({
        type: "brushend"
      }));
    });
  };
  function f(d) {
    d.selectAll(".resize").attr("transform", function(v) {
      return "translate(" + r[+/e$/.test(v)] + "," + a[+/^s/.test(v)] + ")";
    });
  }
  function h(d) {
    d.select(".extent").attr("x", r[0]), d.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
  }
  function g(d) {
    d.select(".extent").attr("y", a[0]), d.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
  }
  function M() {
    var d = this, v = p.select(p.event.target), m = t.of(d, arguments), b = p.select(d), y = v.datum(), x = !/^(n|s)$/.test(y) && n, P = !/^(e|w)$/.test(y) && e, _ = v.classed("extent"), w = rr(d), S, z = p.mouse(d), T, q = p.select(yn(d)).on("keydown.brush", A).on("keyup.brush", D);
    if (p.event.changedTouches ? q.on("touchmove.brush", C).on("touchend.brush", I) : q.on("mousemove.brush", C).on("mouseup.brush", I), b.interrupt().selectAll("*").interrupt(), _)
      z[0] = r[0] - z[0], z[1] = a[0] - z[1];
    else if (y) {
      var L = +/w$/.test(y), R = +/^n/.test(y);
      T = [r[1 - L] - z[0], a[1 - R] - z[1]], z[0] = r[L], z[1] = a[R];
    } else
      p.event.altKey && (S = z.slice());
    b.style("pointer-events", "none").selectAll(".resize").style("display", null), p.select("body").style("cursor", v.style("cursor")), m({
      type: "brushstart"
    }), C();
    function A() {
      p.event.keyCode == 32 && (_ || (S = null, z[0] -= r[1], z[1] -= a[1], _ = 2), un());
    }
    function D() {
      p.event.keyCode == 32 && _ == 2 && (z[0] += r[1], z[1] += a[1], _ = 0, un());
    }
    function C() {
      var F = p.mouse(d), H = !1;
      T && (F[0] += T[0], F[1] += T[1]), _ || (p.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (a[0] + a[1]) / 2]), z[0] = r[+(F[0] < S[0])], z[1] = a[+(F[1] < S[1])]) : S = null), x && N(F, n, 0) && (h(b), H = !0), P && N(F, e, 1) && (g(b), H = !0), H && (f(b), m({
        type: "brush",
        mode: _ ? "move" : "resize"
      }));
    }
    function N(F, H, B) {
      var X = We(H), K = X[0], ft = X[1], Mt = z[B], ht = B ? a : r, yt = ht[1] - ht[0], lt, _t;
      if (_ && (K -= Mt, ft -= yt + Mt), lt = (B ? s : o) ? Math.max(K, Math.min(ft, F[B])) : F[B], _ ? _t = (lt += Mt) + yt : (S && (Mt = Math.max(K, Math.min(ft, 2 * S[B] - lt))), Mt < lt ? (_t = lt, lt = Mt) : _t = Mt), ht[0] != lt || ht[1] != _t)
        return B ? u = null : i = null, ht[0] = lt, ht[1] = _t, !0;
    }
    function I() {
      C(), b.style("pointer-events", "all").selectAll(".resize").style("display", c.empty() ? "none" : null), p.select("body").style("cursor", null), q.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), w(), m({
        type: "brushend"
      });
    }
  }
  return c.x = function(d) {
    return arguments.length ? (n = d, l = sa[!n << 1 | !e], c) : n;
  }, c.y = function(d) {
    return arguments.length ? (e = d, l = sa[!n << 1 | !e], c) : e;
  }, c.clamp = function(d) {
    return arguments.length ? (n && e ? (o = !!d[0], s = !!d[1]) : n ? o = !!d : e && (s = !!d), c) : n && e ? [o, s] : n ? o : e ? s : null;
  }, c.extent = function(d) {
    var v, m, b, y, x;
    return arguments.length ? (n && (v = d[0], m = d[1], e && (v = v[0], m = m[0]), i = [v, m], n.invert && (v = n(v), m = n(m)), m < v && (x = v, v = m, m = x), (v != r[0] || m != r[1]) && (r = [v, m])), e && (b = d[0], y = d[1], n && (b = b[1], y = y[1]), u = [b, y], e.invert && (b = e(b), y = e(y)), y < b && (x = b, b = y, y = x), (b != a[0] || y != a[1]) && (a = [b, y])), c) : (n && (i ? (v = i[0], m = i[1]) : (v = r[0], m = r[1], n.invert && (v = n.invert(v), m = n.invert(m)), m < v && (x = v, v = m, m = x))), e && (u ? (b = u[0], y = u[1]) : (b = a[0], y = a[1], e.invert && (b = e.invert(b), y = e.invert(y)), y < b && (x = b, b = y, y = x))), n && e ? [[v, b], [m, y]] : n ? [v, m] : e && [b, y]);
  }, c.clear = function() {
    return c.empty() || (r = [0, 0], a = [0, 0], i = u = null), c;
  }, c.empty = function() {
    return !!n && r[0] == r[1] || !!e && a[0] == a[1];
  }, p.rebind(c, t, "on");
};
var K0 = {
  n: "ns-resize",
  e: "ew-resize",
  s: "ns-resize",
  w: "ew-resize",
  nw: "nwse-resize",
  ne: "nesw-resize",
  se: "nwse-resize",
  sw: "nesw-resize"
}, sa = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], co = G.format = el.timeFormat, ec = co.utc, rc = ec("%Y-%m-%dT%H:%M:%S.%LZ");
co.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? fo : rc;
function fo(t) {
  return t.toISOString();
}
fo.parse = function(t) {
  var n = new Date(t);
  return isNaN(n) ? null : n;
};
fo.toString = rc.toString;
G.second = Cn(function(t) {
  return new ct(Math.floor(t / 1e3) * 1e3);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 1e3);
}, function(t) {
  return t.getSeconds();
});
G.seconds = G.second.range;
G.seconds.utc = G.second.utc.range;
G.minute = Cn(function(t) {
  return new ct(Math.floor(t / 6e4) * 6e4);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 6e4);
}, function(t) {
  return t.getMinutes();
});
G.minutes = G.minute.range;
G.minutes.utc = G.minute.utc.range;
G.hour = Cn(function(t) {
  var n = t.getTimezoneOffset() / 60;
  return new ct((Math.floor(t / 36e5 - n) + n) * 36e5);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 36e5);
}, function(t) {
  return t.getHours();
});
G.hours = G.hour.range;
G.hours.utc = G.hour.utc.range;
G.month = Cn(function(t) {
  return t = G.day(t), t.setDate(1), t;
}, function(t, n) {
  t.setMonth(t.getMonth() + n);
}, function(t) {
  return t.getMonth();
});
G.months = G.month.range;
G.months.utc = G.month.utc.range;
function ho(t, n, e) {
  function r(i) {
    return t(i);
  }
  r.invert = function(i) {
    return Sn(t.invert(i));
  }, r.domain = function(i) {
    return arguments.length ? (t.domain(i), r) : t.domain().map(Sn);
  };
  function a(i, u) {
    var o = i[1] - i[0], s = o / u, l = p.bisect(Fe, s);
    return l == Fe.length ? [n.year, Xn(i.map(function(c) {
      return c / 31536e6;
    }), u)[2]] : l ? n[s / Fe[l - 1] < Fe[l] / s ? l - 1 : l] : [t1, Xn(i, u)[2]];
  }
  return r.nice = function(i, u) {
    var o = r.domain(), s = Wn(o), l = i == null ? a(s, 10) : typeof i == "number" && a(s, i);
    l && (i = l[0], u = l[1]);
    function c(f) {
      return !isNaN(f) && !i.range(f, Sn(+f + 1), u).length;
    }
    return r.domain(xr(o, u > 1 ? {
      floor: function(f) {
        for (; c(f = i.floor(f)); )
          f = Sn(f - 1);
        return f;
      },
      ceil: function(f) {
        for (; c(f = i.ceil(f)); )
          f = Sn(+f + 1);
        return f;
      }
    } : i));
  }, r.ticks = function(i, u) {
    var o = Wn(r.domain()), s = i == null ? a(o, 10) : typeof i == "number" ? a(o, i) : !i.range && [{
      range: i
    }, u];
    return s && (i = s[0], u = s[1]), i.range(o[0], Sn(+o[1] + 1), u < 1 ? 1 : u);
  }, r.tickFormat = function() {
    return e;
  }, r.copy = function() {
    return ho(t.copy(), n, e);
  }, to(r, t);
}
function Sn(t) {
  return new Date(t);
}
var Fe = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], go = [[G.second, 1], [G.second, 5], [G.second, 15], [G.second, 30], [G.minute, 1], [G.minute, 5], [G.minute, 15], [G.minute, 30], [G.hour, 1], [G.hour, 3], [G.hour, 6], [G.hour, 12], [G.day, 1], [G.day, 2], [G.week, 1], [G.month, 1], [G.month, 3], [G.year, 1]], J0 = co.multi([[".%L", function(t) {
  return t.getMilliseconds();
}], [":%S", function(t) {
  return t.getSeconds();
}], ["%I:%M", function(t) {
  return t.getMinutes();
}], ["%I %p", function(t) {
  return t.getHours();
}], ["%a %d", function(t) {
  return t.getDay() && t.getDate() != 1;
}], ["%b %d", function(t) {
  return t.getDate() != 1;
}], ["%B", function(t) {
  return t.getMonth();
}], ["%Y", ve]]), t1 = {
  range: function(t, n, e) {
    return p.range(Math.ceil(t / e) * e, +n, e).map(Sn);
  },
  floor: ot,
  ceil: ot
};
go.year = G.year;
G.scale = function() {
  return ho(p.scale.linear(), go, J0);
};
var ac = go.map(function(t) {
  return [t[0].utc, t[1]];
}), n1 = ec.multi([[".%L", function(t) {
  return t.getUTCMilliseconds();
}], [":%S", function(t) {
  return t.getUTCSeconds();
}], ["%I:%M", function(t) {
  return t.getUTCMinutes();
}], ["%I %p", function(t) {
  return t.getUTCHours();
}], ["%a %d", function(t) {
  return t.getUTCDay() && t.getUTCDate() != 1;
}], ["%b %d", function(t) {
  return t.getUTCDate() != 1;
}], ["%B", function(t) {
  return t.getUTCMonth();
}], ["%Y", ve]]);
ac.year = G.year.utc;
G.scale.utc = function() {
  return ho(p.scale.linear(), ac, n1);
};
p.text = Yi(function(t) {
  return t.responseText;
});
p.json = function(t, n) {
  return Cr(t, "application/json", e1, n);
};
function e1(t) {
  return JSON.parse(t.responseText);
}
p.html = function(t, n) {
  return Cr(t, "text/html", r1, n);
};
function r1(t) {
  var n = dt.createRange();
  return n.selectNode(dt.body), n.createContextualFragment(t.responseText);
}
p.xml = Yi(function(t) {
  return t.responseXML;
});
var fe = Math.PI / 180, la = 180 / Math.PI;
p.geo.zoom = function() {
  var t, n, e, r = 0, a = u1(i, "zoomstart", "zoom", "zoomend"), i = p.behavior.zoom().on("zoomstart", function() {
    var f = p.mouse(this), h = Ge(t.rotate()), g = Iu(t, f);
    g && (e = g), u.call(i, "zoom", function() {
      t.scale(o.k = p.event.scale);
      var M = p.mouse(this), d = ju(e, Iu(t, M));
      t.rotate(o.r = fa(h = d ? ca(h, d) : ca(a1(t, f, M), h))), f = M, l(a.of(this, arguments));
    }), s(a.of(this, arguments));
  }).on("zoomend", function() {
    u.call(i, "zoom", null), c(a.of(this, arguments));
  }), u = i.on, o = { r: [0, 0, 0], k: 1 };
  i.rotateTo = function(f) {
    var h = ju(Ga(f), Ga([-o.r[0], -o.r[1]]));
    return fa(ca(Ge(o.r), h));
  }, i.projection = function(f) {
    return arguments.length ? (t = f, o = { r: t.rotate(), k: t.scale() }, i.scale(o.k)) : t;
  }, i.duration = function(f) {
    return arguments.length ? (n = f, i) : n;
  }, i.event = function(f) {
    f.each(function() {
      var h = p.select(this), g = a.of(this, arguments), M = o, d = p.transition(h);
      if (d !== h) {
        d.each("start.zoom", function() {
          this.__chart__ && (o = this.__chart__, o.hasOwnProperty("r") || (o.r = t.rotate())), t.rotate(o.r).scale(o.k), s(g);
        }).tween("zoom:zoom", function() {
          var v = i.size()[0], m = i1(Ge(o.r), Ge(M.r)), b = p.geo.distance(o.r, M.r), y = p.interpolateZoom([0, 0, v / o.k], [b, 0, v / M.k]);
          return n && d.duration(n(y.duration * 1e-3)), function(x) {
            var P = y(x);
            this.__chart__ = o = { r: fa(m(P[0] / b)), k: v / P[2] }, t.rotate(o.r).scale(o.k), i.scale(o.k), l(g);
          };
        }).each("end.zoom", function() {
          c(g);
        });
        try {
          d.each("interrupt.zoom", function() {
            c(g);
          });
        } catch (v) {
          console.log(v);
        }
      } else
        this.__chart__ = o, s(g), l(g), c(g);
    });
  };
  function s(f) {
    r++ || f({ type: "zoomstart" });
  }
  function l(f) {
    f({ type: "zoom" });
  }
  function c(f) {
    --r || f({ type: "zoomend" });
  }
  return p.rebind(i, a, "on");
};
function a1(t, n, e) {
  var r = t.translate(), a = Math.atan2(n[1] - r[1], n[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(a / 2), 0, 0, Math.sin(a / 2)];
}
function Iu(t, n) {
  var e = t.invert(n);
  return e && isFinite(e[0]) && isFinite(e[1]) && Ga(e);
}
function Ge(t) {
  var n = 0.5 * t[0] * fe, e = 0.5 * t[1] * fe, r = 0.5 * t[2] * fe, a = Math.sin(n), i = Math.cos(n), u = Math.sin(e), o = Math.cos(e), s = Math.sin(r), l = Math.cos(r);
  return [
    i * o * l + a * u * s,
    a * o * l - i * u * s,
    i * u * l + a * o * s,
    i * o * s - a * u * l
  ];
}
function ca(t, n) {
  var e = t[0], r = t[1], a = t[2], i = t[3], u = n[0], o = n[1], s = n[2], l = n[3];
  return [
    e * u - r * o - a * s - i * l,
    e * o + r * u + a * l - i * s,
    e * s - r * l + a * u + i * o,
    e * l + r * s - a * o + i * u
  ];
}
function ju(t, n) {
  if (!(!t || !n)) {
    var e = o1(t, n), r = Math.sqrt(Ua(e, e)), a = 0.5 * Math.acos(Math.max(-1, Math.min(1, Ua(t, n)))), i = Math.sin(a) / r;
    return r && [Math.cos(a), e[2] * i, -e[1] * i, e[0] * i];
  }
}
function i1(t, n) {
  var e = Math.max(-1, Math.min(1, Ua(t, n))), r = e < 0 ? -1 : 1, a = Math.acos(r * e), i = Math.sin(a);
  return i ? function(u) {
    var o = r * Math.sin((1 - u) * a) / i, s = Math.sin(u * a) / i;
    return [
      t[0] * o + n[0] * s,
      t[1] * o + n[1] * s,
      t[2] * o + n[2] * s,
      t[3] * o + n[3] * s
    ];
  } : function() {
    return t;
  };
}
function fa(t) {
  return [
    Math.atan2(2 * (t[0] * t[1] + t[2] * t[3]), 1 - 2 * (t[1] * t[1] + t[2] * t[2])) * la,
    Math.asin(Math.max(-1, Math.min(1, 2 * (t[0] * t[2] - t[3] * t[1])))) * la,
    Math.atan2(2 * (t[0] * t[3] + t[1] * t[2]), 1 - 2 * (t[2] * t[2] + t[3] * t[3])) * la
  ];
}
function Ga(t) {
  var n = t[0] * fe, e = t[1] * fe, r = Math.cos(e);
  return [
    r * Math.cos(n),
    r * Math.sin(n),
    Math.sin(e)
  ];
}
function Ua(t, n) {
  for (var e = 0, r = t.length, a = 0; e < r; ++e)
    a += t[e] * n[e];
  return a;
}
function o1(t, n) {
  return [
    t[1] * n[2] - t[2] * n[1],
    t[2] * n[0] - t[0] * n[2],
    t[0] * n[1] - t[1] * n[0]
  ];
}
function u1(t) {
  for (var n = 0, e = arguments.length, r = []; ++n < e; )
    r.push(arguments[n]);
  var a = p.dispatch.apply(null, r);
  return a.of = function(i, u) {
    return function(o) {
      try {
        var s = o.sourceEvent = p.event;
        o.target = t, p.event = o, a[o.type].apply(i, u);
      } finally {
        p.event = s;
      }
    };
  }, a;
}
const cn = 1e-6, s1 = cn * cn, xt = Math.PI, Ha = xt / 2, l1 = xt / 180, c1 = 180 / xt;
function f1(t) {
  return t ? t / Math.sin(t) : 1;
}
function kr(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function ic(t) {
  return t > 1 ? Ha : t < -1 ? -Ha : Math.asin(t);
}
function oc(t) {
  return t > 1 ? 0 : t < -1 ? xt : Math.acos(t);
}
function po(t) {
  return t > 0 ? Math.sqrt(t) : 0;
}
function h1(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function g1(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
function p1(t) {
  return Math.log(t + po(t * t + 1));
}
function d1(t) {
  return Math.log(t + po(t * t - 1));
}
function uc(t) {
  const n = Math.tan(0.5 * t), e = 2 * Math.log(Math.cos(0.5 * t)) / (n * n);
  function r(a, i) {
    var u = Math.cos(a), o = Math.cos(i), s = Math.sin(i), l = o * u, c = -((1 - l ? Math.log(0.5 * (1 + l)) / (1 - l) : -0.5) + e / (1 + l));
    return [c * o * Math.sin(a), c * s];
  }
  return r.invert = function(a, i) {
    var u = Math.sqrt(a * a + i * i), o = t * -0.5, s = 50, l;
    if (!u)
      return [0, 0];
    do {
      var c = 0.5 * o, f = Math.cos(c), h = Math.sin(c), g = Math.tan(c), M = Math.log(1 / f);
      o -= l = (2 / g * M - e * g - u) / (-M / (h * h) + 1 - e / (2 * f * f));
    } while (Math.abs(l) > cn && --s > 0);
    var d = Math.sin(o);
    return [Math.atan2(a * d, u * Math.cos(o)), ic(i * d / u)];
  }, r;
}
function M1() {
  var t = Math.PI / 2, n = p.geo.projectionMutator(uc), e = n(t);
  return e.radius = function(r) {
    return arguments.length ? n(t = r * Math.PI / 180) : t / Math.PI * 180;
  }, e;
}
function Mo(t, n) {
  var e = Math.cos(n), r = f1(oc(e * Math.cos(t /= 2)));
  return [2 * e * Math.sin(t) * r, Math.sin(n) * r];
}
Mo.invert = function(t, n) {
  if (t * t + 4 * n * n > xt * xt + cn)
    return;
  let e = t, r = n, a = 25;
  do {
    var i = Math.sin(e), u = Math.sin(e / 2), o = Math.cos(e / 2), s = Math.sin(r), l = Math.cos(r), c = Math.sin(2 * r), f = s * s, h = l * l, g = u * u, M = 1 - h * o * o, d = M ? oc(l * o) * Math.sqrt(v = 1 / M) : v = 0, v, m = 2 * d * l * u - t, b = d * s - n, y = v * (h * g + d * l * o * f), x = v * (0.5 * i * c - d * 2 * s * u), P = v * 0.25 * (c * u - d * s * h * i), _ = v * (f * o + d * g * l), w = x * P - _ * y;
    if (!w)
      break;
    var S = (b * x - m * _) / w, z = (m * P - b * y) / w;
    e -= S, r -= z;
  } while ((Math.abs(S) > cn || Math.abs(z) > cn) && --a > 0);
  return [e, r];
};
function sc(t) {
  var n = Math.sin(t), e = Math.cos(t), r = t > 0 ? 1 : -1, a = Math.tan(r * t), i = (1 + n - e) / 2;
  function u(o, s) {
    var l = Math.cos(s), c = Math.cos(o /= 2);
    return [(1 + l) * Math.sin(o), (r * s > -Math.atan2(
      c,
      a
    ) - 1e-3 ? 0 : -r * 10) + i + Math.sin(s) * e - (1 + l) * n * c];
  }
  return u.invert = function(o, s) {
    var l = 0, c = 0, f = 50;
    do {
      var h = Math.cos(l), g = Math.sin(l), M = Math.cos(c), d = Math.sin(c), v = 1 + M, m = v * g - o, b = i + d * e - v * n * h - s, y = 0.5 * v * h, x = -g * d, P = 0.5 * n * v * g, _ = e * M + n * h * d, w = x * P - _ * y, S = 0.5 * (b * x - m * _) / w, z = (m * P - b * y) / w;
      l -= S, c -= z;
    } while ((Math.abs(S) > cn || Math.abs(z) > cn) && --f > 0);
    return r * c > -Math.atan2(Math.cos(l), a) - 1e-3 ? [l * 2, c] : null;
  }, u;
}
function v1() {
  var t = xt / 9, n = t > 0 ? 1 : -1, e = Math.tan(n * t), r = p.geo.projectionMutator(sc), a = r(t), i = a.stream;
  return a.parallel = function(u) {
    return arguments.length ? (e = Math.tan((n = (t = u * xt / 180) > 0 ? 1 : -1) * t), r(t)) : t / xt * 180;
  }, a.stream = function(u) {
    var o = a.rotate(), s = i(u), l = (a.rotate([0, 0]), i(u));
    return a.rotate(o), s.sphere = function() {
      l.polygonStart(), l.lineStart();
      for (var c = n * -180; n * c < 180; c += n * 90)
        l.point(c, n * 90);
      for (; n * (c -= t) >= -180; )
        l.point(c, n * -Math.atan2(Math.cos(c * l1 / 2), e) * c1);
      l.lineEnd(), l.polygonEnd();
    }, s;
  }, a;
}
function vo(t, n) {
  var e = Math.tan(n / 2), r = po(1 - e * e), a = 1 + r * Math.cos(t /= 2), i = Math.sin(t) * r / a, u = e / a, o = i * i, s = u * u;
  return [4 / 3 * i * (3 + o - 3 * s), 4 / 3 * u * (3 + 3 * o - s)];
}
vo.invert = function(t, n) {
  if (t *= 3 / 8, n *= 3 / 8, !t && Math.abs(n) > 1)
    return null;
  var e = t * t, r = n * n, a = 1 + e + r, i = Math.sqrt(0.5 * (a - Math.sqrt(a * a - 4 * n * n))), u = ic(i) / 3, o = i ? d1(Math.abs(n / i)) / 3 : p1(Math.abs(t)) / 3, s = Math.cos(u), l = g1(o), c = l * l - s * s;
  return [kr(t) * 2 * Math.atan2(h1(o) * s, 0.25 - c), kr(n) * 2 * Math.atan2(l * Math.sin(u), 0.25 + c)];
};
const m1 = Math.log(1 + Math.SQRT2);
function mo(t, n) {
  var e = Math.abs(n);
  return e < xt / 4 ? [t, Math.log(Math.tan(xt / 4 + n / 2))] : [t * Math.cos(e) * (2 * Math.SQRT2 - 1 / Math.sin(e)), kr(n) * (2 * Math.SQRT2 * (e - xt / 4) - Math.log(Math.tan(e / 2)))];
}
mo.invert = function(t, n) {
  if ((u = Math.abs(n)) < m1)
    return [t, 2 * Math.atan(Math.exp(n)) - Ha];
  var e = Math.sqrt(8), r = xt / 4, a = 25, i, u;
  do {
    var o = Math.cos(r / 2), s = Math.tan(r / 2);
    r -= i = (e * (r - xt / 4) - Math.log(s) - u) / (e - 0.5 * o * o / s);
  } while (Math.abs(i) > s1 && --a > 0);
  return [t / (Math.cos(r) * (e - 1 / Math.sin(r))), kr(n) * r];
};
p.geo.project = function(t, n) {
  var e = n.stream;
  if (!e)
    throw new Error("not yet supported");
  return (t && Fu.hasOwnProperty(t.type) ? Fu[t.type] : yo)(t, e);
};
function Ou(t, n) {
  return {
    type: "Feature",
    id: t.id,
    properties: t.properties,
    geometry: yo(t.geometry, n)
  };
}
function yo(t, n) {
  if (!t)
    return null;
  if (t.type === "GeometryCollection")
    return {
      type: "GeometryCollection",
      geometries: object.geometries.map(function(r) {
        return yo(r, n);
      })
    };
  if (!Hu.hasOwnProperty(t.type))
    return null;
  var e = Hu[t.type];
  return p.geo.stream(t, n(e)), e.result();
}
var Fu = {
  Feature: Ou,
  FeatureCollection: function(t, n) {
    return {
      type: "FeatureCollection",
      features: t.features.map(function(e) {
        return Ou(e, n);
      })
    };
  }
}, pt = [], Gt = [], Gu = {
  point: function(t, n) {
    pt.push([t, n]);
  },
  result: function() {
    var t = pt.length ? pt.length < 2 ? {
      type: "Point",
      coordinates: pt[0]
    } : {
      type: "MultiPoint",
      coordinates: pt
    } : null;
    return pt = [], t;
  }
}, Uu = {
  lineStart: Ke,
  point: function(t, n) {
    pt.push([t, n]);
  },
  lineEnd: function() {
    pt.length && (Gt.push(pt), pt = []);
  },
  result: function() {
    var t = Gt.length ? Gt.length < 2 ? {
      type: "LineString",
      coordinates: Gt[0]
    } : {
      type: "MultiLineString",
      coordinates: Gt
    } : null;
    return Gt = [], t;
  }
}, ha = {
  polygonStart: Ke,
  lineStart: Ke,
  point: function(t, n) {
    pt.push([t, n]);
  },
  lineEnd: function() {
    var t = pt.length;
    if (t) {
      do
        pt.push(pt[0].slice());
      while (++t < 4);
      Gt.push(pt), pt = [];
    }
  },
  polygonEnd: Ke,
  result: function() {
    if (!Gt.length)
      return null;
    var t = [], n = [];
    return Gt.forEach(function(e) {
      y1(e) ? t.push([e]) : n.push(e);
    }), n.forEach(function(e) {
      var r = e[0];
      t.some(function(a) {
        if (_1(a[0], r))
          return a.push(e), !0;
      }) || t.push([e]);
    }), Gt = [], t.length ? t.length > 1 ? {
      type: "MultiPolygon",
      coordinates: t
    } : {
      type: "Polygon",
      coordinates: t[0]
    } : null;
  }
}, Hu = {
  Point: Gu,
  MultiPoint: Gu,
  LineString: Uu,
  MultiLineString: Uu,
  Polygon: ha,
  MultiPolygon: ha,
  Sphere: ha
};
function Ke() {
}
function y1(t) {
  if ((e = t.length) < 4)
    return !1;
  for (var n = 0, e, r = t[e - 1][1] * t[0][0] - t[e - 1][0] * t[0][1]; ++n < e; )
    r += t[n - 1][1] * t[n][0] - t[n - 1][0] * t[n][1];
  return r <= 0;
}
function _1(t, n) {
  for (var e = n[0], r = n[1], a = !1, i = 0, u = t.length, o = u - 1; i < u; o = i++) {
    var s = t[i], l = s[0], c = s[1], f = t[o], h = f[0], g = f[1];
    c > r ^ g > r && e < (h - l) * (r - c) / (g - c) + l && (a = !a);
  }
  return a;
}
const U = 1e-6, Fr = U * U, E = Math.PI, j = E / 2, jt = Math.sqrt(E), mt = E / 180, bt = 180 / E;
function tt(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function W(t) {
  return t > 1 ? j : t < -1 ? -j : Math.asin(t);
}
function Et(t) {
  return t > 1 ? 0 : t < -1 ? E : Math.acos(t);
}
function st(t) {
  return t > 0 ? Math.sqrt(t) : 0;
}
function w1(t) {
  return t = Math.exp(2 * t), (t - 1) / (t + 1);
}
function lc(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function b1(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
var Z = p.geo.projection, St = p.geo.projectionMutator;
p.geo.interrupt = function(t) {
  var n = [[[[-E, 0], [0, j], [E, 0]]], [[[-E, 0], [0, -j], [E, 0]]]], e;
  function r(c, f) {
    const h = f < 0 ? -1 : 1, g = n[+(f < 0)];
    for (var M = 0, d = g.length - 1; M < d && c > g[M][2][0]; ++M)
      var v = t(c - g[M][1][0], f);
    return v[0] += t(g[M][1][0], h * f > h * g[M][0][1] ? g[M][0][1] : f)[0], v;
  }
  function a() {
    e = n.map(function(c) {
      return c.map(function(f) {
        var h = t(f[0][0], f[0][1])[0], g = t(f[2][0], f[2][1])[0], M = t(f[1][0], f[0][1])[1], d = t(f[1][0], f[1][1])[1], v;
        return M > d && (v = M, M = d, d = v), [[h, M], [g, d]];
      });
    });
  }
  t.invert && (r.invert = function(c, f) {
    for (var h = e[+(f < 0)], g = n[+(f < 0)], M = 0, d = h.length; M < d; ++M) {
      var v = h[M];
      if (v[0][0] <= c && c < v[1][0] && v[0][1] <= f && f < v[1][1]) {
        var m = t.invert(c - t(g[M][1][0], 0)[0], f);
        return m[0] += g[M][1][0], l(r(m[0], m[1]), [c, f]) ? m : null;
      }
    }
  });
  var i = p.geo.projection(r), u = i.stream;
  i.stream = function(c) {
    var f = i.rotate(), h = u(c), g = (i.rotate([0, 0]), u(c));
    return i.rotate(f), h.sphere = function() {
      p.geo.stream(o(), g);
    }, h;
  }, i.lobes = function(c) {
    return arguments.length ? (n = c.map(function(f) {
      return f.map(function(h) {
        return [[h[0][0] * E / 180, h[0][1] * E / 180], [h[1][0] * E / 180, h[1][1] * E / 180], [h[2][0] * E / 180, h[2][1] * E / 180]];
      });
    }), a(), i) : n.map(function(f) {
      return f.map(function(h) {
        return [[h[0][0] * 180 / E, h[0][1] * 180 / E], [h[1][0] * 180 / E, h[1][1] * 180 / E], [h[2][0] * 180 / E, h[2][1] * 180 / E]];
      });
    });
  };
  function o() {
    for (var c = 1e-6, f = [], h = 0, g = n[0].length; h < g; ++h) {
      var M = n[0][h], d = M[0][0] * 180 / E, v = M[0][1] * 180 / E, m = M[1][1] * 180 / E, b = M[2][0] * 180 / E, y = M[2][1] * 180 / E;
      f.push(s([[d + c, v + c], [d + c, m - c], [b - c, m - c], [b - c, y + c]], 30));
    }
    for (var h = n[1].length - 1; h >= 0; --h) {
      var M = n[1][h], d = M[0][0] * 180 / E, v = M[0][1] * 180 / E, m = M[1][1] * 180 / E, b = M[2][0] * 180 / E, y = M[2][1] * 180 / E;
      f.push(s([[b - c, y - c], [b - c, m + c], [d + c, m + c], [d + c, v - c]], 30));
    }
    return {
      type: "Polygon",
      coordinates: [p.merge(f)]
    };
  }
  function s(c, f) {
    for (var h = -1, g = c.length, M = c[0], d, v, m, b = []; ++h < g; ) {
      d = c[h], v = (d[0] - M[0]) / f, m = (d[1] - M[1]) / f;
      for (var y = 0; y < f; ++y)
        b.push([M[0] + y * v, M[1] + y * m]);
      M = d;
    }
    return b.push(d), b;
  }
  function l(c, f) {
    return Math.abs(c[0] - f[0]) < U && Math.abs(c[1] - f[1]) < U;
  }
  return i;
};
p.geo.airy = M1;
p.geo.airy.raw = uc;
p.geo.aitoff = function() {
  return Z(Mo);
};
p.geo.aitoff.raw = Mo;
p.geo.armadillo = v1;
p.geo.armadillo.raw = sc;
p.geo.august = function() {
  return Z(vo);
};
p.geo.august.raw = vo;
p.geo.baker = function() {
  return Z(mo);
};
p.geo.baker.raw = mo;
var Bu = p.geo.azimuthalEquidistant.raw;
function cc(t) {
  var n = 2 * E / t;
  function e(r, a) {
    var i = Bu(r, a);
    if (Math.abs(r) > j) {
      var u = Math.atan2(i[1], i[0]), o = Math.sqrt(i[0] * i[0] + i[1] * i[1]), s = n * Math.round((u - j) / n) + j, l = Math.atan2(Math.sin(u -= s), 2 - Math.cos(u));
      u = s + W(E / o * Math.sin(l)) - l, i[0] = o * Math.cos(u), i[1] = o * Math.sin(u);
    }
    return i;
  }
  return e.invert = function(r, a) {
    var i = Math.sqrt(r * r + a * a);
    if (i > j) {
      var u = Math.atan2(a, r), o = n * Math.round((u - j) / n) + j, s = u > o ? -1 : 1, l = i * Math.cos(o - u), c = 1 / Math.tan(s * Math.acos((l - E) / Math.sqrt(E * (E - 2 * l) + i * i)));
      u = o + 2 * Math.atan((c + s * Math.sqrt(c * c - 3)) / 3), r = i * Math.cos(u), a = i * Math.sin(u);
    }
    return Bu.invert(r, a);
  }, e;
}
function x1() {
  var t = 5, n = St(cc), e = n(t), r = e.stream, a = 0.01, i = -Math.cos(a * mt), u = Math.sin(a * mt);
  return e.lobes = function(o) {
    return arguments.length ? n(t = +o) : t;
  }, e.stream = function(o) {
    var s = e.rotate(), l = r(o), c = (e.rotate([0, 0]), r(o));
    return e.rotate(s), l.sphere = function() {
      c.polygonStart(), c.lineStart();
      for (var f = 0, h = 360 / t, g = 2 * E / t, M = 90 - 180 / t, d = j; f < t; ++f, M -= h, d -= g)
        c.point(Math.atan2(u * Math.cos(d), i) * bt, W(u * Math.sin(d)) * bt), M < -90 ? (c.point(-90, -180 - M - a), c.point(-90, -180 - M + a)) : (c.point(90, M + a), c.point(90, M - a));
      c.lineEnd(), c.polygonEnd();
    }, l;
  }, e;
}
(p.geo.berghaus = x1).raw = cc;
function fc(t) {
  return function(n) {
    var e = t * Math.sin(n), r = 30, a;
    do
      n -= a = (n + Math.sin(n) - e) / (1 + Math.cos(n));
    while (Math.abs(a) > U && --r > 0);
    return n / 2;
  };
}
function _o(t, n, e) {
  var r = fc(e);
  function a(i, u) {
    return [t * i * Math.cos(u = r(u)), n * Math.sin(u)];
  }
  return a.invert = function(i, u) {
    var o = W(u / n);
    return [i / (t * Math.cos(o)), W((2 * o + Math.sin(2 * o)) / e)];
  }, a;
}
var S1 = fc(E), $n = _o(Math.SQRT2 / j, Math.SQRT2, E);
(p.geo.mollweide = function() {
  return Z($n);
}).raw = $n;
function Ba(t, n) {
  var e = 2.00276, r = S1(n);
  return [e * t / (1 / Math.cos(n) + 1.11072 / Math.cos(r)), (n + Math.SQRT2 * Math.sin(r)) / e];
}
Ba.invert = function(t, n) {
  var e = 2.00276, r = e * n, a = n < 0 ? -E / 4 : E / 4, i = 25, u, o;
  do
    o = r - Math.SQRT2 * Math.sin(a), a -= u = (Math.sin(2 * a) + 2 * a - E * Math.sin(o)) / (2 * Math.cos(2 * a) + 2 + E * Math.cos(o) * Math.SQRT2 * Math.cos(a));
  while (Math.abs(u) > U && --i > 0);
  return o = r - Math.SQRT2 * Math.sin(a), [t * (1 / Math.cos(o) + 1.11072 / Math.cos(a)) / e, o];
};
(p.geo.boggs = function() {
  return Z(Ba);
}).raw = Ba;
function te(t) {
  var n = 0, e = St(t), r = e(n);
  return r.parallel = function(a) {
    return arguments.length ? e(n = a * E / 180) : n / E * 180;
  }, r;
}
function vn(t, n) {
  return [t * Math.cos(n), n];
}
vn.invert = function(t, n) {
  return [t / Math.cos(n), n];
};
(p.geo.sinusoidal = function() {
  return Z(vn);
}).raw = vn;
function Yu(t) {
  if (!t)
    return vn;
  var n = 1 / Math.tan(t);
  function e(r, a) {
    var i = n + t - a, u = i && r * Math.cos(a) / i;
    return [i * Math.sin(u), n - i * Math.cos(u)];
  }
  return e.invert = function(r, a) {
    var i = Math.sqrt(r * r + (a = n - a) * a), u = n + t - i;
    return [i / Math.cos(u) * Math.atan2(r, a), u];
  }, e;
}
(p.geo.bonne = function() {
  return te(Yu).parallel(45);
}).raw = Yu;
function Qu(t) {
  var n = Math.sin(t);
  function e(r, a) {
    var i = j - a, u = i && r * n * Math.sin(i) / i;
    return [i * Math.sin(u) / n, j - i * Math.cos(u)];
  }
  return e.invert = function(r, a) {
    var i = r * n, u = j - a, o = Math.sqrt(i * i + u * u), s = Math.atan2(i, u);
    return [(o ? o / Math.sin(o) : 1) * s / n, j - o];
  }, e;
}
(p.geo.bottomley = function() {
  var t = E / 6, n = p.geo.projectionMutator(Qu), e = n(t);
  return e.variant = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}).raw = Qu;
var Vu = _o(1, 4 / E, E);
(p.geo.bromley = function() {
  return Z(Vu);
}).raw = Vu;
function hc(t) {
  t = t.map(function(l) {
    return [l[0], l[1], Math.sin(l[1]), Math.cos(l[1])];
  });
  for (var n = t[2], e, r = 0; r < 3; ++r, n = e)
    e = t[r], n.v = Zu(e[1] - n[1], n[3], n[2], e[3], e[2], e[0] - n[0]), n.point = [0, 0];
  var a = ga(t[0].v[0], t[2].v[0], t[1].v[0]), i = ga(t[0].v[0], t[1].v[0], t[2].v[0]), u = E - a;
  t[2].point[1] = 0, t[0].point[0] = -(t[1].point[0] = 0.5 * t[0].v[0]);
  var o = [t[2].point[0] = t[0].point[0] + t[2].v[0] * Math.cos(a), 2 * (t[0].point[1] = t[1].point[1] = t[2].v[0] * Math.sin(a))];
  function s(l, c) {
    for (var f = Math.sin(c), h = Math.cos(c), g = new Array(3), M = 0; M < 3; ++M) {
      var d = t[M];
      if (g[M] = Zu(c - d[1], d[3], d[2], h, f, l - d[0]), !g[M][0])
        return d.point;
      g[M][1] = P1(g[M][1] - d.v[1]);
    }
    for (var v = o.slice(), M = 0; M < 3; ++M) {
      var m = M == 2 ? 0 : M + 1, b = ga(t[M].v[0], g[M][0], g[m][0]);
      g[M][1] < 0 && (b = -b), M ? M == 1 ? (b = i - b, v[0] -= g[M][0] * Math.cos(b), v[1] -= g[M][0] * Math.sin(b)) : (b = u - b, v[0] += g[M][0] * Math.cos(b), v[1] += g[M][0] * Math.sin(b)) : (v[0] += g[M][0] * Math.cos(b), v[1] -= g[M][0] * Math.sin(b));
    }
    return v[0] /= 3, v[1] /= 3, v;
  }
  return s;
}
function k1() {
  var t = [[0, 0], [0, 0], [0, 0]], n = St(hc), e = n(t), r = e.rotate;
  return delete e.rotate, e.points = function(a) {
    if (!arguments.length)
      return t;
    t = a;
    var i = p.geo.centroid({
      type: "MultiPoint",
      coordinates: t
    }), u = [-i[0], -i[1]];
    return r.call(e, u), n(t.map(p.geo.rotation(u)).map(E1));
  }, e.points([[-150, 55], [-35, 55], [-92.5, 10]]);
}
function Zu(t, n, e, r, a, i) {
  var u = Math.cos(i), o;
  if (Math.abs(t) > 1 || Math.abs(i) > 1)
    o = Et(e * a + n * r * u);
  else {
    var s = Math.sin(0.5 * t), l = Math.sin(0.5 * i);
    o = 2 * W(Math.sqrt(s * s + n * r * l * l));
  }
  return Math.abs(o) > U ? [o, Math.atan2(r * Math.sin(i), n * a - e * r * u)] : [0, 0];
}
function ga(t, n, e) {
  return Et(0.5 * (t * t + n * n - e * e) / (t * n));
}
function P1(t) {
  return t - 2 * E * Math.floor((t + E) / (2 * E));
}
function E1(t) {
  return [t[0] * mt, t[1] * mt];
}
(p.geo.chamberlin = k1).raw = hc;
function Ya(t, n) {
  var e = st(1 - Math.sin(n));
  return [2 / jt * t * e, jt * (1 - e)];
}
Ya.invert = function(t, n) {
  var e = (e = n / jt - 1) * e;
  return [e > 0 ? t * Math.sqrt(E / e) / 2 : 0, W(1 - e)];
};
(p.geo.collignon = function() {
  return Z(Ya);
}).raw = Ya;
function Wu(t) {
  var n = Math.tan(t);
  function e(r, a) {
    return [r, (r ? r / Math.sin(r) : 1) * (Math.sin(a) * Math.cos(r) - n * Math.cos(a))];
  }
  return e.invert = n ? function(r, a) {
    r && (a *= Math.sin(r) / r);
    var i = Math.cos(r);
    return [r, 2 * Math.atan2(Math.sqrt(i * i + n * n - a * a) - i, n - a)];
  } : function(r, a) {
    return [r, W(r ? a * Math.tan(r) / r : a)];
  }, e;
}
(p.geo.craig = function() {
  return te(Wu);
}).raw = Wu;
function Qa(t, n) {
  var e = Math.sqrt(3);
  return [e * t * (2 * Math.cos(2 * n / 3) - 1) / jt, e * jt * Math.sin(n / 3)];
}
Qa.invert = function(t, n) {
  var e = Math.sqrt(3), r = 3 * W(n / (e * jt));
  return [jt * t / (e * (2 * Math.cos(2 * r / 3) - 1)), r];
};
(p.geo.craster = function() {
  return Z(Qa);
}).raw = Qa;
function Xu(t) {
  var n = Math.cos(t);
  function e(r, a) {
    return [r * n, Math.sin(a) / n];
  }
  return e.invert = function(r, a) {
    return [r / n, W(a * n)];
  }, e;
}
(p.geo.cylindricalEqualArea = function() {
  return te(Xu);
}).raw = Xu;
function $u(t) {
  var n = Math.cos(t);
  function e(r, a) {
    return [r * n, (1 + n) * Math.tan(a * 0.5)];
  }
  return e.invert = function(r, a) {
    return [r / n, Math.atan(a / (1 + n)) * 2];
  }, e;
}
(p.geo.cylindricalStereographic = function() {
  return te($u);
}).raw = $u;
function Va(t, n) {
  var e = Math.sqrt(8 / (3 * E));
  return [e * t * (1 - Math.abs(n) / E), e * n];
}
Va.invert = function(t, n) {
  var e = Math.sqrt(8 / (3 * E)), r = n / e;
  return [t / (e * (1 - Math.abs(r) / E)), r];
};
(p.geo.eckert1 = function() {
  return Z(Va);
}).raw = Va;
function Za(t, n) {
  var e = Math.sqrt(4 - 3 * Math.sin(Math.abs(n)));
  return [2 / Math.sqrt(6 * E) * t * e, tt(n) * Math.sqrt(2 * E / 3) * (2 - e)];
}
Za.invert = function(t, n) {
  var e = 2 - Math.abs(n) / Math.sqrt(2 * E / 3);
  return [t * Math.sqrt(6 * E) / (2 * e), tt(n) * W((4 - e * e) / 3)];
};
(p.geo.eckert2 = function() {
  return Z(Za);
}).raw = Za;
function Wa(t, n) {
  var e = Math.sqrt(E * (4 + E));
  return [2 / e * t * (1 + Math.sqrt(1 - 4 * n * n / (E * E))), 4 / e * n];
}
Wa.invert = function(t, n) {
  var e = Math.sqrt(E * (4 + E)) / 2;
  return [t * e / (1 + st(1 - n * n * (4 + E) / (4 * E))), n * e / 2];
};
(p.geo.eckert3 = function() {
  return Z(Wa);
}).raw = Wa;
function Xa(t, n) {
  var e = (2 + j) * Math.sin(n);
  n /= 2;
  for (var r = 0, a = 1 / 0; r < 10 && Math.abs(a) > U; r++) {
    var i = Math.cos(n);
    n -= a = (n + Math.sin(n) * (i + 2) - e) / (2 * i * (1 + i));
  }
  return [2 / Math.sqrt(E * (4 + E)) * t * (1 + Math.cos(n)), 2 * Math.sqrt(E / (4 + E)) * Math.sin(n)];
}
Xa.invert = function(t, n) {
  var e = 0.5 * n * Math.sqrt((4 + E) / E), r = W(e), a = Math.cos(r);
  return [t / (2 / Math.sqrt(E * (4 + E)) * (1 + a)), W((r + e * (a + 2)) / (2 + j))];
};
(p.geo.eckert4 = function() {
  return Z(Xa);
}).raw = Xa;
function $a(t, n) {
  return [t * (1 + Math.cos(n)) / Math.sqrt(2 + E), 2 * n / Math.sqrt(2 + E)];
}
$a.invert = function(t, n) {
  var e = Math.sqrt(2 + E), r = n * e / 2;
  return [e * t / (1 + Math.cos(r)), r];
};
(p.geo.eckert5 = function() {
  return Z($a);
}).raw = $a;
function Ka(t, n) {
  for (var e = (1 + j) * Math.sin(n), r = 0, a = 1 / 0; r < 10 && Math.abs(a) > U; r++)
    n -= a = (n + Math.sin(n) - e) / (1 + Math.cos(n));
  return e = Math.sqrt(2 + E), [t * (1 + Math.cos(n)) / e, 2 * n / e];
}
Ka.invert = function(t, n) {
  var e = 1 + j, r = Math.sqrt(e / 2);
  return [t * 2 * r / (1 + Math.cos(n *= r)), W((n + Math.sin(n)) / e)];
};
(p.geo.eckert6 = function() {
  return Z(Ka);
}).raw = Ka;
function Ja(t, n) {
  var e = Math.sin(t /= 2), r = Math.cos(t), a = Math.sqrt(Math.cos(n)), i = Math.cos(n /= 2), u = Math.sin(n) / (i + Math.SQRT2 * r * a), o = Math.sqrt(2 / (1 + u * u)), s = Math.sqrt((Math.SQRT2 * i + (r + e) * a) / (Math.SQRT2 * i + (r - e) * a));
  return [Pr * (o * (s - 1 / s) - 2 * Math.log(s)), Pr * (o * u * (s + 1 / s) - 2 * Math.atan(u))];
}
Ja.invert = function(t, n) {
  var e = p.geo.august.raw.invert(t / 1.2, n * 1.065);
  if (!e)
    return null;
  var r = e[0], a = e[1], i = 20;
  t /= Pr, n /= Pr;
  do {
    var u = r / 2, o = a / 2, s = Math.sin(u), l = Math.cos(u), c = Math.sin(o), f = Math.cos(o), h = Math.cos(a), g = Math.sqrt(h), M = c / (f + Math.SQRT2 * l * g), d = M * M, v = Math.sqrt(2 / (1 + d)), m = Math.SQRT2 * f + (l + s) * g, b = Math.SQRT2 * f + (l - s) * g, y = m / b, x = Math.sqrt(y), P = x - 1 / x, _ = x + 1 / x, w = v * P - 2 * Math.log(x) - t, S = v * M * _ - 2 * Math.atan(M) - n, z = c && Math.SQRT1_2 * g * s * d / c, T = (Math.SQRT2 * l * f + g) / (2 * (f + Math.SQRT2 * l * g) * (f + Math.SQRT2 * l * g) * g), q = -0.5 * M * v * v * v, L = q * z, R = q * T, A = (A = 2 * f + Math.SQRT2 * g * (l - s)) * A * x, D = (Math.SQRT2 * l * f * g + h) / A, C = -(Math.SQRT2 * s * c) / (g * A), N = P * L - 2 * D / x + v * (D + D / y), I = P * R - 2 * C / x + v * (C + C / y), F = M * _ * L - 2 * z / (1 + d) + v * _ * z + v * M * (D - D / y), H = M * _ * R - 2 * T / (1 + d) + v * _ * T + v * M * (C - C / y), B = I * F - H * N;
    if (!B)
      break;
    var X = (S * I - w * H) / B, K = (w * F - S * N) / B;
    r -= X, a = Math.max(-j, Math.min(j, a - K));
  } while ((Math.abs(X) > U || Math.abs(K) > U) && --i > 0);
  return Math.abs(Math.abs(a) - j) < U ? [0, a] : i && [r, a];
};
var Pr = 3 + 2 * Math.SQRT2;
(p.geo.eisenlohr = function() {
  return Z(Ja);
}).raw = Ja;
function ti(t, n) {
  var e = Math.tan(n / 2);
  return [t * Er * st(1 - e * e), (1 + Er) * e];
}
ti.invert = function(t, n) {
  var e = n / (1 + Er);
  return [t ? t / (Er * st(1 - e * e)) : 0, 2 * Math.atan(e)];
};
var Er = Math.cos(35 * mt);
(p.geo.fahey = function() {
  return Z(ti);
}).raw = ti;
function ni(t, n) {
  var e = n / 2, r = Math.cos(e);
  return [2 * t / jt * Math.cos(n) * r * r, jt * Math.tan(e)];
}
ni.invert = function(t, n) {
  var e = Math.atan(n / jt), r = Math.cos(e), a = 2 * e;
  return [t * jt * 0.5 / (Math.cos(a) * r * r), a];
};
(p.geo.foucaut = function() {
  return Z(ni);
}).raw = ni;
p.geo.gilbert = function(t) {
  var n = p.geo.equirectangular().scale(bt).translate([0, 0]);
  function e(r) {
    return t([r[0] * 0.5, W(Math.tan(r[1] * 0.5 * mt)) * bt]);
  }
  return t.invert && (e.invert = function(r) {
    return r = t.invert(r), r[0] *= 2, r[1] = 2 * Math.atan(Math.sin(r[1] * mt)) * bt, r;
  }), e.stream = function(r) {
    r = t.stream(r);
    var a = n.stream({
      point: function(i, u) {
        r.point(i * 0.5, W(Math.tan(-u * 0.5 * mt)) * bt);
      },
      lineStart: function() {
        r.lineStart();
      },
      lineEnd: function() {
        r.lineEnd();
      },
      polygonStart: function() {
        r.polygonStart();
      },
      polygonEnd: function() {
        r.polygonEnd();
      }
    });
    return a.sphere = function() {
      r.sphere();
    }, a.valid = !1, a;
  }, e;
};
var Ku = p.geo.azimuthalEquidistant.raw;
function gc(t, n) {
  var e = 2 * E / n, r = t * t;
  function a(i, u) {
    var o = Ku(i, u), s = o[0], l = o[1], c = s * s + l * l;
    if (c > r) {
      var f = Math.sqrt(c), h = Math.atan2(l, s), g = e * Math.round(h / e), M = h - g, d = t * Math.cos(M), v = (t * Math.sin(M) - M * Math.sin(d)) / (j - d), m = Ju(M, v), b = (E - t) / Ue(m, d, E);
      s = f;
      var y = 50, x;
      do
        s -= x = (t + Ue(m, d, s) * b - f) / (m(s) * b);
      while (Math.abs(x) > U && --y > 0);
      l = M * Math.sin(s), s < j && (l -= v * (s - j));
      var P = Math.sin(g), _ = Math.cos(g);
      o[0] = s * _ - l * P, o[1] = s * P + l * _;
    }
    return o;
  }
  return a.invert = function(i, u) {
    var o = i * i + u * u;
    if (o > r) {
      var s = Math.sqrt(o), l = Math.atan2(u, i), c = e * Math.round(l / e), f = l - c, i = s * Math.cos(f);
      u = s * Math.sin(f);
      for (var h = i - j, g = Math.sin(i), M = u / g, d = i < j ? 1 / 0 : 0, v = 10; ; ) {
        var m = t * Math.sin(M), b = t * Math.cos(M), y = Math.sin(b), x = j - b, P = (m - M * y) / x, _ = Ju(M, P);
        if (Math.abs(d) < Fr || !--v)
          break;
        M -= d = (M * g - P * h - u) / (g - h * 2 * (x * (b + M * m * Math.cos(b) - y) - m * (m - M * y)) / (x * x));
      }
      s = t + Ue(_, b, i) * (E - t) / Ue(_, b, E), l = c + M, i = s * Math.cos(l), u = s * Math.sin(l);
    }
    return Ku.invert(i, u);
  }, a;
}
function Ju(t, n) {
  return function(e) {
    var r = t * Math.cos(e);
    return e < j && (r -= n), Math.sqrt(1 + r * r);
  };
}
function z1() {
  var t = 6, n = 30 * mt, e = Math.cos(n), r = Math.sin(n), a = St(gc), i = a(n, t), u = i.stream, o = 0.01, s = -Math.cos(o * mt), l = Math.sin(o * mt);
  return i.radius = function(c) {
    return arguments.length ? (e = Math.cos(n = c * mt), r = Math.sin(n), a(n, t)) : n * bt;
  }, i.lobes = function(c) {
    return arguments.length ? a(n, t = +c) : t;
  }, i.stream = function(c) {
    var f = i.rotate(), h = u(c), g = (i.rotate([0, 0]), u(c));
    return i.rotate(f), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var M = 0, d = 2 * E / t, v = 0; M < t; ++M, v -= d)
        g.point(Math.atan2(l * Math.cos(v), s) * bt, Math.asin(l * Math.sin(v)) * bt), g.point(Math.atan2(r * Math.cos(v - d / 2), e) * bt, Math.asin(r * Math.sin(v - d / 2)) * bt);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, i;
}
function Ue(t, n, e) {
  for (var r = 50, a = (e - n) / r, i = t(n) + t(e), u = 1, o = n; u < r; ++u)
    i += 2 * t(o += a);
  return i * 0.5 * a;
}
(p.geo.gingery = z1).raw = gc;
function Gr(t, n, e, r, a, i, u, o) {
  arguments.length < 8 && (o = 0);
  function s(l, c) {
    if (!c)
      return [t * l / E, 0];
    var f = c * c, h = t + f * (n + f * (e + f * r)), g = c * (a - 1 + f * (i - o + f * u)), M = (h * h + g * g) / (2 * g), d = l * Math.asin(h / M) / E;
    return [M * Math.sin(d), c * (1 + f * o) + M * (1 - Math.cos(d))];
  }
  return s.invert = function(l, c) {
    var f = E * l / t, h = c, g, M, d = 50;
    do {
      var v = h * h, m = t + v * (n + v * (e + v * r)), b = h * (a - 1 + v * (i - o + v * u)), y = m * m + b * b, x = 2 * b, P = y / x, _ = P * P, w = Math.asin(m / P) / E, S = f * w;
      if (xB2 = m * m, dxBdφ = (2 * n + v * (4 * e + v * 6 * r)) * h, dyBdφ = a + v * (3 * i + v * 5 * u), dpdφ = 2 * (m * dxBdφ + b * (dyBdφ - 1)), dqdφ = 2 * (dyBdφ - 1), dmdφ = (dpdφ * x - y * dqdφ) / (x * x), cosα = Math.cos(S), sinα = Math.sin(S), mcosα = P * cosα, msinα = P * sinα, dαdφ = f / E * (1 / st(1 - xB2 / _)) * (dxBdφ * P - m * dmdφ) / _, fx = msinα - l, fy = h * (1 + v * o) + P - mcosα - c, δxδφ = dmdφ * sinα + mcosα * dαdφ, δxδλ = mcosα * w, δyδφ = 1 + dmdφ - (dmdφ * cosα - msinα * dαdφ), δyδλ = msinα * w, denominator = δxδφ * δyδλ - δyδφ * δxδλ, !denominator)
        break;
      f -= g = (fy * δxδφ - fx * δyδφ) / denominator, h -= M = (fx * δyδλ - fy * δxδλ) / denominator;
    } while ((Math.abs(g) > U || Math.abs(M) > U) && --d > 0);
    return [f, h];
  }, s;
}
var ts = Gr(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
(p.geo.ginzburg4 = function() {
  return Z(ts);
}).raw = ts;
var ns = Gr(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
(p.geo.ginzburg5 = function() {
  return Z(ns);
}).raw = ns;
var es = Gr(5 / 6 * E, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
(p.geo.ginzburg6 = function() {
  return Z(es);
}).raw = es;
function ei(t, n) {
  var e = t * t, r = n * n;
  return [t * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e), n * (1 + r / 12)];
}
ei.invert = function(t, n) {
  var e = t, r = n, a = 50, i;
  do {
    var u = r * r;
    r -= i = (r * (1 + u / 12) - n) / (1 + u / 4);
  } while (Math.abs(i) > U && --a > 0);
  a = 50, t /= 1 - 0.162388 * u;
  do {
    var o = (o = e * e) * o;
    e -= i = (e * (0.87 - 952426e-9 * o) - t) / (0.87 - 476213e-8 * o);
  } while (Math.abs(i) > U && --a > 0);
  return [e, r];
};
(p.geo.ginzburg8 = function() {
  return Z(ei);
}).raw = ei;
var rs = Gr(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
(p.geo.ginzburg9 = function() {
  return Z(rs);
}).raw = rs;
function wo(t) {
  var n = t(j, 0)[0] - t(-j, 0)[0];
  function e() {
    var a = !1, i = St(r), u = i(a);
    return u.quincuncial = function(o) {
      return arguments.length ? i(a = !!o) : a;
    }, u;
  }
  function r(a) {
    var i = a ? function(u, o) {
      var s = Math.abs(u) < j, l = t(s ? u : u > 0 ? u - E : u + E, o), c = (l[0] - l[1]) * Math.SQRT1_2, f = (l[0] + l[1]) * Math.SQRT1_2;
      if (s)
        return [c, f];
      var h = n * Math.SQRT1_2, g = c > 0 ^ f > 0 ? -1 : 1;
      return [g * c - tt(f) * h, g * f - tt(c) * h];
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, l = t(u + s * E, o);
      return l[0] -= s * n, l;
    };
    return t.invert && (i.invert = a ? function(u, o) {
      var s = (u + o) * Math.SQRT1_2, l = (o - u) * Math.SQRT1_2, c = Math.abs(s) < 0.5 * n && Math.abs(l) < 0.5 * n;
      if (!c) {
        var f = n * Math.SQRT1_2, h = s > 0 ^ l > 0 ? -1 : 1, g = -h * (u + (l > 0 ? 1 : -1) * f), M = -h * (o + (s > 0 ? 1 : -1) * f);
        s = (-g - M) * Math.SQRT1_2, l = (g - M) * Math.SQRT1_2;
      }
      var d = t.invert(s, l);
      return c || (d[0] += s > 0 ? E : -E), d;
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, l = t.invert(u + s * n, o), c = l[0] - s * E;
      return c < -E ? c += 2 * E : c > E && (c -= 2 * E), l[0] = c, l;
    }), i;
  }
  return e.raw = r, e;
}
function pc(t, n) {
  var e = tt(t), r = tt(n), a = Math.cos(n), i = Math.cos(t) * a, u = Math.sin(t) * a, o = Math.sin(r * n);
  t = Math.abs(Math.atan2(u, o)), n = W(i), Math.abs(t - j) > U && (t %= j);
  var s = A1(t > E / 4 ? j - t : t, n);
  return t > E / 4 && (o = s[0], s[0] = -s[1], s[1] = -o), s[0] *= e, s[1] *= -r, s;
}
pc.invert = function(f, h) {
  var e = tt(f), r = tt(h), a = -e * f, i = -r * h, u = i / a < 1, o = q1(u ? i : a, u ? a : i), s = o[0], l = o[1];
  u && (s = -j - s);
  var c = Math.cos(l), f = Math.cos(s) * c, h = Math.sin(s) * c, g = Math.sin(l);
  return [e * (Math.atan2(h, -g) + E), r * W(f)];
};
function A1(t, n) {
  if (n === j)
    return [0, 0];
  var e = Math.sin(n), r = e * e, a = r * r, i = 1 + a, u = 1 + 3 * a, o = 1 - a, s = W(1 / Math.sqrt(i)), l = o + r * i * s, c = (1 - e) / l, f = Math.sqrt(c), h = c * i, g = Math.sqrt(h), M = f * o;
  if (t === 0)
    return [0, -(M + r * g)];
  var d = Math.cos(n), v = 1 / d, m = 2 * e * d, b = (-3 * r + s * u) * m, y = (-l * d - (1 - e) * b) / (l * l), x = 0.5 * y / f, P = o * x - 2 * r * f * m, _ = r * i * y + c * u * m, w = -v * m, S = -v * _, z = -2 * v * P, T = 4 * t / E;
  if (t > 0.222 * E || n < E / 4 && t > 0.175 * E) {
    var q = (M + r * st(h * (1 + a) - M * M)) / (1 + a);
    if (t > E / 4)
      return [q, q];
    var L = q, R = 0.5 * q, A = 50;
    q = 0.5 * (R + L);
    do {
      var D = Math.sqrt(h - q * q), C = q * (z + w * D) + S * W(q / g) - T;
      if (!C)
        break;
      C < 0 ? R = q : L = q, q = 0.5 * (R + L);
    } while (Math.abs(L - R) > U && --A > 0);
  } else {
    var q = U, A = 25, N;
    do {
      var I = q * q, D = st(h - I), F = z + w * D, C = q * F + S * W(q / g) - T, H = F + (S - w * I) / D;
      q -= N = D ? C / H : 0;
    } while (Math.abs(N) > U && --A > 0);
  }
  return [q, -M - r * st(h - q * q)];
}
function q1(t, n) {
  for (var e = 0, r = 1, a = 0.5, i = 50; ; ) {
    var u = a * a, o = Math.sqrt(a), s = Math.asin(1 / Math.sqrt(1 + u)), l = 1 - u + a * (1 + u) * s, c = (1 - o) / l, f = Math.sqrt(c), h = c * (1 + u), g = f * (1 - u), M = h - t * t, d = Math.sqrt(M), v = n + g + a * d;
    if (Math.abs(r - e) < Fr || --i === 0 || v === 0)
      break;
    v > 0 ? e = a : r = a, a = 0.5 * (e + r);
  }
  if (!i)
    return null;
  var m = Math.asin(o), b = Math.cos(m), y = 1 / b, x = 2 * o * b, P = (-3 * a + s * (1 + 3 * u)) * x, _ = (-l * b - (1 - o) * P) / (l * l), w = 0.5 * _ / f, S = (1 - u) * w - 2 * a * f * x, z = -2 * y * S, T = -y * x, q = -y * (a * (1 + u) * _ + c * (1 + 3 * u) * x);
  return [E / 4 * (t * (z + T * d) + q * Math.asin(t / Math.sqrt(h))), m];
}
p.geo.gringorten = wo(pc);
function N1(t, n, e) {
  if (!t) {
    var a = pa(n, 1 - e);
    return [[0, a[0] / a[1]], [1 / a[1], 0], [a[2] / a[1], 0]];
  }
  var r = pa(t, e);
  if (!n)
    return [[r[0], 0], [r[1], 0], [r[2], 0]];
  var a = pa(n, 1 - e), i = a[1] * a[1] + e * r[0] * r[0] * a[0] * a[0];
  return [[r[0] * a[2] / i, r[1] * r[2] * a[0] * a[1] / i], [r[1] * a[1] / i, -r[0] * r[2] * a[0] * a[2] / i], [r[2] * a[1] * a[2] / i, -e * r[0] * r[1] * a[0] / i]];
}
function pa(t, n) {
  var e, r, a, i, u;
  if (n < U)
    return i = Math.sin(t), r = Math.cos(t), e = 0.25 * n * (t - i * r), [i - e * r, r + e * i, 1 - 0.5 * n * i * i, t - e];
  if (n >= 1 - U)
    return e = 0.25 * (1 - n), r = b1(t), i = w1(t), a = 1 / r, u = r * lc(t), [i + e * (u - t) / (r * r), a - e * i * a * (u - t), a + e * i * a * (u + t), 2 * Math.atan(Math.exp(t)) - j + e * (u - t) / r];
  var o = [1, 0, 0, 0, 0, 0, 0, 0, 0], s = [Math.sqrt(n), 0, 0, 0, 0, 0, 0, 0, 0], l = 0;
  for (r = Math.sqrt(1 - n), u = 1; Math.abs(s[l] / o[l]) > U && l < 8; )
    e = o[l++], s[l] = 0.5 * (e - r), o[l] = 0.5 * (e + r), r = st(e * r), u *= 2;
  a = u * o[l] * t;
  do
    i = s[l] * Math.sin(r = a) / o[l], a = 0.5 * (W(i) + a);
  while (--l);
  return [Math.sin(a), i = Math.cos(a), i / Math.cos(a - r), a];
}
function T1(t, n, e) {
  var r = Math.abs(t), a = Math.abs(n), i = lc(a);
  if (r) {
    var u = 1 / Math.sin(r), o = 1 / (Math.tan(r) * Math.tan(r)), s = -(o + e * i * i * u * u - 1 + e), l = (e - 1) * o, c = 0.5 * (-s + Math.sqrt(s * s - 4 * l));
    return [he(Math.atan(1 / Math.sqrt(c)), e) * tt(t), he(Math.atan(st((c / o - 1) / e)), 1 - e) * tt(n)];
  }
  return [0, he(Math.atan(i), 1 - e) * tt(n)];
}
function he(t, n) {
  if (!n)
    return t;
  if (n === 1)
    return Math.log(Math.tan(t / 2 + E / 4));
  for (var e = 1, r = Math.sqrt(1 - n), a = Math.sqrt(n), i = 0; Math.abs(a) > U; i++) {
    if (t % E) {
      var u = Math.atan(r * Math.tan(t) / e);
      u < 0 && (u += E), t += u + ~~(t / E) * E;
    } else
      t += t;
    a = (e + r) / 2, r = Math.sqrt(e * r), a = ((e = a) - r) / 2;
  }
  return t / (Math.pow(2, i) * e);
}
function bo(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), a = he(j, r * r), i = -1, u = Math.log(Math.tan(E / 4 + Math.abs(n) / 2)), o = Math.exp(i * u) / Math.sqrt(e), s = L1(o * Math.cos(i * t), o * Math.sin(i * t)), l = T1(s[0], s[1], r * r);
  return [-l[1], (n >= 0 ? 1 : -1) * (0.5 * a - l[0])];
}
function L1(t, n) {
  var e = t * t, r = n + 1, a = 1 - e - n * n;
  return [0.5 * ((t >= 0 ? j : -j) - Math.atan2(a, 2 * t)), -0.25 * Math.log(a * a + 4 * e) + 0.5 * Math.log(r * r + e)];
}
function D1(t, n) {
  var e = n[0] * n[0] + n[1] * n[1];
  return [(t[0] * n[0] + t[1] * n[1]) / e, (t[1] * n[0] - t[0] * n[1]) / e];
}
bo.invert = function(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), a = he(j, r * r), i = -1, u = N1(0.5 * a - n, -t, r * r), o = D1(u[0], u[1]), s = Math.atan2(o[1], o[0]) / i;
  return [s, 2 * Math.atan(Math.exp(0.5 / i * Math.log(e * o[0] * o[0] + e * o[1] * o[1]))) - j];
};
p.geo.guyou = wo(bo);
function dc(t) {
  var n = Math.sin(t), e = Math.cos(t), r = as(t);
  r.invert = as(-t);
  function a(i, u) {
    var o = r(i, u);
    i = o[0], u = o[1];
    var s = Math.sin(u), l = Math.cos(u), c = Math.cos(i), f = Et(n * s + e * l * c), h = Math.sin(f), g = Math.abs(h) > U ? f / h : 1;
    return [g * e * Math.sin(i), (Math.abs(i) > j ? g : -g) * (n * l - e * s * c)];
  }
  return a.invert = function(i, u) {
    var o = Math.sqrt(i * i + u * u), s = -Math.sin(o), l = Math.cos(o), c = o * l, f = -u * s, h = o * n, g = st(c * c + f * f - h * h), M = Math.atan2(c * h + f * g, f * h - c * g), d = (o > j ? -1 : 1) * Math.atan2(i * s, o * Math.cos(M) * l + u * Math.sin(M) * s);
    return r.invert(d, M);
  }, a;
}
function as(t) {
  var n = Math.sin(t), e = Math.cos(t);
  return function(r, a) {
    var i = Math.cos(a), u = Math.cos(r) * i, o = Math.sin(r) * i, s = Math.sin(a);
    return [Math.atan2(o, u * e - s * n), W(s * e + u * n)];
  };
}
function C1() {
  var t = 0, n = St(dc), e = n(t), r = e.rotate, a = e.stream, i = p.geo.circle();
  return e.parallel = function(u) {
    if (!arguments.length)
      return t / E * 180;
    var o = e.rotate();
    return n(t = u * E / 180).rotate(o);
  }, e.rotate = function(u) {
    return arguments.length ? (r.call(e, [u[0], u[1] - t / E * 180]), i.origin([-u[0], -u[1]]), e) : (u = r.call(e), u[1] += t / E * 180, u);
  }, e.stream = function(u) {
    return u = a(u), u.sphere = function() {
      u.polygonStart();
      var o = 0.01, s = i.angle(90 - o)().coordinates[0], l = s.length - 1, c = -1, f;
      for (u.lineStart(); ++c < l; )
        u.point((f = s[c])[0], f[1]);
      for (u.lineEnd(), s = i.angle(90 + o)().coordinates[0], l = s.length - 1, u.lineStart(); --c >= 0; )
        u.point((f = s[c])[0], f[1]);
      u.lineEnd(), u.polygonEnd();
    }, u;
  }, e;
}
(p.geo.hammerRetroazimuthal = C1).raw = dc;
var da = p.geo.azimuthalEqualArea.raw;
function Mc(t, n) {
  if (arguments.length < 2 && (n = t), n === 1)
    return da;
  if (n === 1 / 0)
    return vc;
  function e(r, a) {
    var i = da(r / n, a);
    return i[0] *= t, i;
  }
  return e.invert = function(r, a) {
    var i = da.invert(r / t, a);
    return i[0] *= n, i;
  }, e;
}
function R1() {
  var t = 2, n = St(Mc), e = n(t);
  return e.coefficient = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
function vc(t, n) {
  return [t * Math.cos(n) / Math.cos(n /= 2), 2 * Math.sin(n)];
}
vc.invert = function(t, n) {
  var e = 2 * W(n / 2);
  return [t * Math.cos(e / 2) / Math.cos(e), e];
};
(p.geo.hammer = R1).raw = Mc;
function ri(t, n) {
  for (var e = Math.sin(n) * (n < 0 ? 2.43763 : 2.67595), r = 0, a; r < 20 && (n -= a = (n + Math.sin(n) - e) / (1 + Math.cos(n)), !(Math.abs(a) < U)); r++)
    ;
  return [0.85 * t * Math.cos(n *= 0.5), Math.sin(n) * (n < 0 ? 1.93052 : 1.75859)];
}
ri.invert = function(t, n) {
  var e = Math.abs(e = n * (n < 0 ? 0.5179951515653813 : 0.5686373742600607)) > 1 - U ? e > 0 ? j : -j : W(e);
  return [1.1764705882352942 * t / Math.cos(e), Math.abs(e = ((e += e) + Math.sin(e)) * (n < 0 ? 0.4102345310814193 : 0.3736990601468637)) > 1 - U ? e > 0 ? j : -j : W(e)];
};
(p.geo.hatano = function() {
  return Z(ri);
}).raw = ri;
var ai = 41 + 48 / 36 + 37 / 3600;
function mc(t) {
  var n = p.geo.cylindricalEqualArea.raw(0), e = ai * E / 180, r = 2 * E, a = p.geo.collignon.raw(E, e)[0] - p.geo.collignon.raw(-E, e)[0], i = n(0, e)[1], u = p.geo.collignon.raw(0, e)[1], o = p.geo.collignon.raw(0, j)[1] - u, s = 2 * E / t;
  function l(c, f) {
    var h, g = Math.abs(f);
    if (g > e) {
      var M = Math.min(t - 1, Math.max(0, Math.floor((c + E) / s)));
      c += E * (t - 1) / t - M * s, h = p.geo.collignon.raw(c, g), h[0] = h[0] * r / a - r * (t - 1) / (2 * t) + M * r / t, h[1] = i + (h[1] - u) * 4 * o / r, f < 0 && (h[1] = -h[1]);
    } else
      h = n(c, f);
    return h[0] /= 2, h;
  }
  return l.invert = function(c, f) {
    c *= 2;
    var h = Math.abs(f);
    if (h > i) {
      var g = Math.min(t - 1, Math.max(0, Math.floor((c + E) / s)));
      c = (c + E * (t - 1) / t - g * s) * a / r;
      var M = p.geo.collignon.raw.invert(c, 0.25 * (h - i) * r / o + u);
      return M[0] -= E * (t - 1) / t - g * s, f < 0 && (M[1] = -M[1]), M;
    }
    return n.invert(c, f);
  }, l;
}
function I1() {
  var t = 2, n = St(mc), e = n(t), r = e.stream;
  e.lobes = function(i) {
    return arguments.length ? n(t = +i) : t;
  }, e.stream = function(i) {
    var u = e.rotate(), o = r(i), s = (e.rotate([0, 0]), r(i));
    return e.rotate(u), o.sphere = function() {
      p.geo.stream(a(), s);
    }, o;
  };
  function a() {
    var i = 180 / t;
    return {
      type: "Polygon",
      coordinates: [p.range(-180, 180 + i / 2, i).map(function(u, o) {
        return [u, o & 1 ? 90 - 1e-6 : ai];
      }).concat(p.range(180, -180 - i / 2, -i).map(function(u, o) {
        return [u, o & 1 ? -90 + 1e-6 : -ai];
      }))]
    };
  }
  return e;
}
(p.geo.healpix = I1).raw = mc;
function yc(t) {
  var n = 1 + t, e = Math.sin(1 / n), r = W(e), a = 2 * Math.sqrt(E / (i = E + 4 * r * n)), i, u = 0.5 * a * (n + Math.sqrt(t * (2 + t))), o = t * t, s = n * n;
  function l(c, f) {
    var h = 1 - Math.sin(f), g, M;
    if (h && h < 2) {
      var d = j - f, v = 25, m;
      do {
        var b = Math.sin(d), y = Math.cos(d), x = r + Math.atan2(b, n - y), P = 1 + s - 2 * n * y;
        d -= m = (d - o * r - n * b + P * x - 0.5 * h * i) / (2 * n * b * x);
      } while (Math.abs(m) > Fr && --v > 0);
      g = a * Math.sqrt(P), M = c * x / E;
    } else
      g = a * (t + h), M = c * r / E;
    return [g * Math.sin(M), u - g * Math.cos(M)];
  }
  return l.invert = function(c, f) {
    var h = c * c + (f -= u) * f, g = (1 + s - h / (a * a)) / (2 * n), M = Et(g), d = Math.sin(M), v = r + Math.atan2(d, n - g);
    return [W(c / Math.sqrt(h)) * E / v, W(1 - 2 * (M - o * r - n * d + (1 + s - 2 * n * g) * v) / i)];
  }, l;
}
function j1() {
  var t = 1, n = St(yc), e = n(t);
  return e.ratio = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(p.geo.hill = j1).raw = yc;
var Ur = 0.7109889596207567, Kn = 0.0528035274542;
function ii(t, n) {
  return n > -Ur ? (t = $n(t, n), t[1] += Kn, t) : vn(t, n);
}
ii.invert = function(t, n) {
  return n > -Ur ? $n.invert(t, n - Kn) : vn.invert(t, n);
};
(p.geo.sinuMollweide = function() {
  return Z(ii).rotate([-20, -55]);
}).raw = ii;
function oi(t, n) {
  return Math.abs(n) > Ur ? (t = $n(t, n), t[1] -= n > 0 ? Kn : -Kn, t) : vn(t, n);
}
oi.invert = function(t, n) {
  return Math.abs(n) > Ur ? $n.invert(t, n + (n > 0 ? Kn : -Kn)) : vn.invert(t, n);
};
(p.geo.homolosine = function() {
  return Z(oi);
}).raw = oi;
function ui(t, n) {
  return [3 * t / (2 * E) * Math.sqrt(E * E / 3 - n * n), n];
}
ui.invert = function(t, n) {
  return [2 / 3 * E * t / Math.sqrt(E * E / 3 - n * n), n];
};
(p.geo.kavrayskiy7 = function() {
  return Z(ui);
}).raw = ui;
function _c(t) {
  function n(e, r) {
    if (Math.abs(Math.abs(r) - j) < U)
      return [0, r < 0 ? -2 : 2];
    var a = Math.sin(r), i = Math.pow((1 + a) / (1 - a), t / 2), u = 0.5 * (i + 1 / i) + Math.cos(e *= t);
    return [2 * Math.sin(e) / u, (i - 1 / i) / u];
  }
  return n.invert = function(e, r) {
    var a = Math.abs(r);
    if (Math.abs(a - 2) < U)
      return e ? null : [0, tt(r) * j];
    if (a > 2)
      return null;
    e /= 2, r /= 2;
    var i = e * e, u = r * r, o = 2 * r / (1 + i + u);
    return o = Math.pow((1 + o) / (1 - o), 1 / t), [Math.atan2(2 * e, 1 - i - u) / t, W((o - 1) / (o + 1))];
  }, n;
}
function O1() {
  var t = 0.5, n = St(_c), e = n(t);
  return e.spacing = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(p.geo.lagrange = O1).raw = _c;
function si(t, n) {
  return [t * (1 + Math.sqrt(Math.cos(n))) / 2, n / (Math.cos(n / 2) * Math.cos(t / 6))];
}
si.invert = function(t, n) {
  var e = Math.abs(t), r = Math.abs(n), a = E / Math.SQRT2, i = U, u = j;
  r < a ? u *= r / a : i += 6 * Et(a / r);
  for (var o = 0; o < 25; o++) {
    var s = Math.sin(u), l = st(Math.cos(u)), c = Math.sin(u / 2), f = Math.cos(u / 2), h = Math.sin(i / 6), g = Math.cos(i / 6), M = 0.5 * i * (1 + l) - e, d = u / (f * g) - r, v = l ? -0.25 * i * s / l : 0, m = 0.5 * (1 + l), b = (1 + 0.5 * u * c / f) / (f * g), y = u / f * (h / 6) / (g * g), x = v * y - b * m, P = (M * y - d * m) / x, _ = (d * v - M * b) / x;
    if (u -= P, i -= _, Math.abs(P) < U && Math.abs(_) < U)
      break;
  }
  return [t < 0 ? -i : i, n < 0 ? -u : u];
};
(p.geo.larrivee = function() {
  return Z(si);
}).raw = si;
function li(t, n) {
  var e = t * t, r = n * n;
  return [t * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)), n * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))];
}
li.invert = function(t, n) {
  var e = tt(t) * E, r = n / 2, a = 50;
  do {
    var i = e * e, u = r * r, o = e * r, s = e * (0.975534 + u * (-0.119161 + i * -0.0143059 + u * -0.0547009)) - t, l = r * (1.00384 + i * (0.0802894 + u * -0.02855 + i * 199025e-9) + u * (0.0998909 + u * -0.0491032)) - n, c = 0.975534 - u * (0.119161 + 3 * i * 0.0143059 + u * 0.0547009), f = -o * (2 * 0.119161 + 4 * 0.0547009 * u + 2 * 0.0143059 * i), h = o * (2 * 0.0802894 + 4 * 199025e-9 * i + 2 * -0.02855 * u), g = 1.00384 + i * (0.0802894 + 199025e-9 * i) + u * (3 * (0.0998909 - 0.02855 * i) - 5 * 0.0491032 * u), M = f * h - g * c, d = (l * f - s * g) / M, v = (s * h - l * c) / M;
    e -= d, r -= v;
  } while ((Math.abs(d) > U || Math.abs(v) > U) && --a > 0);
  return a && [e, r];
};
(p.geo.laskowski = function() {
  return Z(li);
}).raw = li;
function ci(t, n) {
  return [Math.sin(t) / Math.cos(n), Math.tan(n) * Math.cos(t)];
}
ci.invert = function(t, n) {
  var e = t * t, r = n * n, a = r + 1, i = t ? Math.SQRT1_2 * Math.sqrt((a - Math.sqrt(e * e + 2 * e * (r - 1) + a * a)) / e + 1) : 1 / Math.sqrt(a);
  return [W(t * i), tt(n) * Et(i)];
};
(p.geo.littrow = function() {
  return Z(ci);
}).raw = ci;
function is(t) {
  var n = Math.cos(t), e = Math.tan(E / 4 + t / 2);
  function r(a, i) {
    var u = i - t, o = Math.abs(u) < U ? a * n : Math.abs(o = E / 4 + i / 2) < U || Math.abs(Math.abs(o) - j) < U ? 0 : a * u / Math.log(Math.tan(o) / e);
    return [o, u];
  }
  return r.invert = function(a, i) {
    var u, o = i + t;
    return [Math.abs(i) < U ? a / n : Math.abs(u = E / 4 + o / 2) < U || Math.abs(Math.abs(u) - j) < U ? 0 : a * Math.log(Math.tan(u) / e) / i, o];
  }, r;
}
(p.geo.loximuthal = function() {
  return te(is).parallel(40);
}).raw = is;
function fi(t, n) {
  return [t, 1.25 * Math.log(Math.tan(E / 4 + 0.4 * n))];
}
fi.invert = function(t, n) {
  return [t, 2.5 * Math.atan(Math.exp(0.8 * n)) - 0.625 * E];
};
(p.geo.miller = function() {
  return Z(fi);
}).raw = fi;
function wc(t) {
  var n = t.length - 1;
  function e(r, a) {
    for (var i = Math.cos(a), u = 2 / (1 + i * Math.cos(r)), o = u * i * Math.sin(r), s = u * Math.sin(a), l = n, c = t[l], f = c[0], h = c[1], g; --l >= 0; )
      c = t[l], f = c[0] + o * (g = f) - s * h, h = c[1] + o * h + s * g;
    return f = o * (g = f) - s * h, h = o * h + s * g, [f, h];
  }
  return e.invert = function(r, a) {
    var i = 20, u = r, o = a;
    do {
      for (var s = n, l = t[s], c = l[0], f = l[1], h = 0, g = 0, M; --s >= 0; )
        l = t[s], h = c + u * (M = h) - o * g, g = f + u * g + o * M, c = l[0] + u * (M = c) - o * f, f = l[1] + u * f + o * M;
      h = c + u * (M = h) - o * g, g = f + u * g + o * M, c = u * (M = c) - o * f - r, f = u * f + o * M - a;
      var d = h * h + g * g, v, m;
      u -= v = (c * h + f * g) / d, o -= m = (f * h - c * g) / d;
    } while (Math.abs(v) + Math.abs(m) > U * U && --i > 0);
    if (i) {
      var b = Math.sqrt(u * u + o * o), y = 2 * Math.atan(b * 0.5), x = Math.sin(y);
      return [Math.atan2(u * x, b * Math.cos(y)), b ? W(o * x / b) : 0];
    }
  }, e;
}
var os = {
  alaska: [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]],
  gs48: [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]],
  gs50: [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]],
  miller: [[0.9245, 0], [0, 0], [0.01943, 0]],
  lee: [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]]
};
function F1() {
  var t = os.miller, n = St(wc), e = n(t);
  return e.coefficients = function(r) {
    return arguments.length ? n(t = typeof r == "string" ? os[r] : r) : t;
  }, e;
}
(p.geo.modifiedStereographic = F1).raw = wc;
function hi(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), a = Math.asin(7 * Math.sin(n) / (3 * e));
  return [e * t * (2 * Math.cos(2 * a / 3) - 1) / r, 9 * Math.sin(a / 3) / r];
}
hi.invert = function(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), a = 3 * W(n * r / 9);
  return [t * r / (e * (2 * Math.cos(2 * a / 3) - 1)), W(Math.sin(a) * 3 * e / 7)];
};
(p.geo.mtFlatPolarParabolic = function() {
  return Z(hi);
}).raw = hi;
function gi(t, n) {
  for (var e = (1 + Math.SQRT1_2) * Math.sin(n), r = n, a = 0, i; a < 25 && (r -= i = (Math.sin(r / 2) + Math.sin(r) - e) / (0.5 * Math.cos(r / 2) + Math.cos(r)), !(Math.abs(i) < U)); a++)
    ;
  return [t * (1 + 2 * Math.cos(r) / Math.cos(r / 2)) / (3 * Math.SQRT2), 2 * Math.sqrt(3) * Math.sin(r / 2) / Math.sqrt(2 + Math.SQRT2)];
}
gi.invert = function(t, n) {
  var e = n * Math.sqrt(2 + Math.SQRT2) / (2 * Math.sqrt(3)), r = 2 * W(e);
  return [3 * Math.SQRT2 * t / (1 + 2 * Math.cos(r) / Math.cos(r / 2)), W((e + Math.sin(r)) / (1 + Math.SQRT1_2))];
};
(p.geo.mtFlatPolarQuartic = function() {
  return Z(gi);
}).raw = gi;
function pi(t, n) {
  for (var e = Math.sqrt(6 / (4 + E)), r = (1 + E / 4) * Math.sin(n), a = n / 2, i = 0, u; i < 25 && (a -= u = (a / 2 + Math.sin(a) - r) / (0.5 + Math.cos(a)), !(Math.abs(u) < U)); i++)
    ;
  return [e * (0.5 + Math.cos(a)) * t / 1.5, e * a];
}
pi.invert = function(t, n) {
  var e = Math.sqrt(6 / (4 + E)), r = n / e;
  return Math.abs(Math.abs(r) - j) < U && (r = r < 0 ? -j : j), [1.5 * t / (e * (0.5 + Math.cos(r))), W((r / 2 + Math.sin(r)) / (1 + E / 4))];
};
(p.geo.mtFlatPolarSinusoidal = function() {
  return Z(pi);
}).raw = pi;
function di(t, n) {
  var e = n * n, r = e * e;
  return [t * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))), n * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))];
}
di.invert = function(t, n) {
  var e = n, r = 25, a;
  do {
    var i = e * e, u = i * i;
    e -= a = (e * (1.007226 + i * (0.015085 + u * (-0.044475 + 0.028874 * i - 5916e-6 * u))) - n) / (1.007226 + i * (0.015085 * 3 + u * (-0.044475 * 7 + 0.028874 * 9 * i - 5916e-6 * 11 * u)));
  } while (Math.abs(a) > U && --r > 0);
  return [t / (0.8707 + (i = e * e) * (-0.131979 + i * (-0.013791 + i * i * i * (3971e-6 - 1529e-6 * i)))), e];
};
(p.geo.naturalEarth = function() {
  return Z(di);
}).raw = di;
function Mi(t, n) {
  return [t * (1 + Math.cos(n)) / 2, 2 * (n - Math.tan(n / 2))];
}
Mi.invert = function(t, n) {
  for (var e = n / 2, r = 0, a = 1 / 0; r < 10 && Math.abs(a) > U; r++) {
    var i = Math.cos(n / 2);
    n -= a = (n - Math.tan(n / 2) - e) / (1 - 0.5 / (i * i));
  }
  return [2 * t / (1 + Math.cos(n)), n];
};
(p.geo.nellHammer = function() {
  return Z(Mi);
}).raw = Mi;
var xo = 1.0148, So = 0.23185, ko = -0.14499, Po = 0.02406, G1 = xo, U1 = 5 * So, H1 = 7 * ko, B1 = 9 * Po, He = 1.790857183;
function vi(t, n) {
  var e = n * n;
  return [t, n * (xo + e * e * (So + e * (ko + Po * e)))];
}
vi.invert = function(t, n) {
  n > He ? n = He : n < -He && (n = -He);
  var e = n, r;
  do {
    var a = e * e;
    e -= r = (e * (xo + a * a * (So + a * (ko + Po * a))) - n) / (G1 + a * a * (U1 + a * (H1 + B1 * a)));
  } while (Math.abs(r) > U);
  return [t, e];
};
(p.geo.patterson = function() {
  return Z(vi);
}).raw = vi;
var us = wo(bo);
(p.geo.peirceQuincuncial = function() {
  return us().quincuncial(!0).rotate([-90, -90, 45]).clipAngle(180 - 1e-6);
}).raw = us.raw;
function mi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.tan(n), r = t * Math.sin(n);
  return [Math.sin(r) / e, n + (1 - Math.cos(r)) / e];
}
mi.invert = function(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = t * t + n * n, r = n * 0.5, a = 10, i;
  do {
    var u = Math.tan(r), o = 1 / Math.cos(r), s = e - 2 * n * r + r * r;
    r -= i = (u * s + 2 * (r - n)) / (2 + s * o * o + 2 * (r - n) * u);
  } while (Math.abs(i) > U && --a > 0);
  return u = Math.tan(r), [(Math.abs(n) < Math.abs(r + 1 / u) ? W(t * u) : tt(t) * (Et(Math.abs(t * u)) + j)) / Math.sin(r), r];
};
(p.geo.polyconic = function() {
  return Z(mi);
}).raw = mi;
function ss(t) {
  var n = Math.sin(t);
  function e(r, a) {
    var i = n ? Math.tan(r * n / 2) / n : r / 2;
    if (!a)
      return [2 * i, -t];
    var u = 2 * Math.atan(i * Math.sin(a)), o = 1 / Math.tan(a);
    return [Math.sin(u) * o, a + (1 - Math.cos(u)) * o - t];
  }
  return e.invert = function(r, a) {
    if (Math.abs(a += t) < U)
      return [n ? 2 * Math.atan(n * r / 2) / n : r, 0];
    var i = r * r + a * a, u = 0, o = 10, s;
    do {
      var l = Math.tan(u), c = 1 / Math.cos(u), f = i - 2 * a * u + u * u;
      u -= s = (l * f + 2 * (u - a)) / (2 + f * c * c + 2 * (u - a) * l);
    } while (Math.abs(s) > U && --o > 0);
    var h = r * (l = Math.tan(u)), g = Math.tan(Math.abs(a) < Math.abs(u + 1 / l) ? W(h) * 0.5 : Et(h) * 0.5 + E / 4) / Math.sin(u);
    return [n ? 2 * Math.atan(n * g) / n : 2 * g, u];
  }, e;
}
(p.geo.rectangularPolyconic = function() {
  return te(ss);
}).raw = ss;
var kt = [[0.9986, -0.062], [1, 0], [0.9986, 0.062], [0.9954, 0.124], [0.99, 0.186], [0.9822, 0.248], [0.973, 0.31], [0.96, 0.372], [0.9427, 0.434], [0.9216, 0.4958], [0.8962, 0.5571], [0.8679, 0.6176], [0.835, 0.6769], [0.7986, 0.7346], [0.7597, 0.7903], [0.7186, 0.8435], [0.6732, 0.8936], [0.6213, 0.9394], [0.5722, 0.9761], [0.5322, 1]];
kt.forEach(function(t) {
  t[1] *= 1.0144;
});
function yi(t, n) {
  var e = Math.min(18, Math.abs(n) * 36 / E), r = Math.floor(e), a = e - r, i = (f = kt[r])[0], u = f[1], o = (f = kt[++r])[0], s = f[1], l = (f = kt[Math.min(19, ++r)])[0], c = f[1], f;
  return [t * (o + a * (l - i) / 2 + a * a * (l - 2 * o + i) / 2), (n > 0 ? j : -j) * (s + a * (c - u) / 2 + a * a * (c - 2 * s + u) / 2)];
}
yi.invert = function(t, n) {
  var e = n / j, r = e * 90, a = Math.min(18, Math.abs(r / 5)), i = Math.max(0, Math.floor(a));
  do {
    var u = kt[i][1], o = kt[i + 1][1], s = kt[Math.min(19, i + 2)][1], l = s - u, c = s - 2 * o + u, f = 2 * (Math.abs(e) - o) / l, h = c / l, g = f * (1 - h * f * (1 - 2 * h * f));
    if (g >= 0 || i === 1) {
      r = (n >= 0 ? 5 : -5) * (g + a);
      var M = 50, d;
      do
        a = Math.min(18, Math.abs(r) / 5), i = Math.floor(a), g = a - i, u = kt[i][1], o = kt[i + 1][1], s = kt[Math.min(19, i + 2)][1], r -= (d = (n >= 0 ? j : -j) * (o + g * (s - u) / 2 + g * g * (s - 2 * o + u) / 2) - n) * bt;
      while (Math.abs(d) > Fr && --M > 0);
      break;
    }
  } while (--i >= 0);
  var v = kt[i][0], m = kt[i + 1][0], b = kt[Math.min(19, i + 2)][0];
  return [t / (m + g * (b - v) / 2 + g * g * (b - 2 * m + v) / 2), r * mt];
};
(p.geo.robinson = function() {
  return Z(yi);
}).raw = yi;
function Y1(t) {
  function n(e, r) {
    var a = Math.cos(r), i = (t - 1) / (t - a * Math.cos(e));
    return [i * a * Math.sin(e), i * Math.sin(r)];
  }
  return n.invert = function(e, r) {
    var a = e * e + r * r, i = Math.sqrt(a), u = (t - Math.sqrt(1 - a * (t + 1) / (t - 1))) / ((t - 1) / i + i / (t - 1));
    return [Math.atan2(e * u, i * Math.sqrt(1 - u * u)), i ? W(r * u / i) : 0];
  }, n;
}
function bc(t, n) {
  var e = Y1(t);
  if (!n)
    return e;
  var r = Math.cos(n), a = Math.sin(n);
  function i(u, o) {
    var s = e(u, o), l = s[1], c = l * a / (t - 1) + r;
    return [s[0] * r / c, l / c];
  }
  return i.invert = function(u, o) {
    var s = (t - 1) / (t - 1 - o * a);
    return e.invert(s * u, s * o * r);
  }, i;
}
function Q1() {
  var t = 1.4, n = 0, e = St(bc), r = e(t, n);
  return r.distance = function(a) {
    return arguments.length ? e(t = +a, n) : t;
  }, r.tilt = function(a) {
    return arguments.length ? e(t, n = a * E / 180) : n * 180 / E;
  }, r;
}
(p.geo.satellite = Q1).raw = bc;
function _i(t, n) {
  var e = Math.tan(n / 2), r = Math.sin(E / 4 * e);
  return [t * (0.74482 - 0.34588 * r * r), 1.70711 * e];
}
_i.invert = function(t, n) {
  var e = n / 1.70711, r = Math.sin(E / 4 * e);
  return [t / (0.74482 - 0.34588 * r * r), 2 * Math.atan(e)];
};
(p.geo.times = function() {
  return Z(_i);
}).raw = _i;
function xc(t) {
  if (!t)
    return p.geo.azimuthalEquidistant.raw;
  var n = -t / 2, e = -n, r = t * t, a = Math.tan(e), i = 0.5 / Math.sin(e);
  function u(o, s) {
    var l = Et(Math.cos(s) * Math.cos(o - n)), c = Et(Math.cos(s) * Math.cos(o - e)), f = s < 0 ? -1 : 1;
    return l *= l, c *= c, [(l - c) / (2 * t), f * st(4 * r * c - (r - l + c) * (r - l + c)) / (2 * t)];
  }
  return u.invert = function(o, s) {
    var l = s * s, c = Math.cos(Math.sqrt(l + (h = o + n) * h)), f = Math.cos(Math.sqrt(l + (h = o + e) * h)), h, g;
    return [Math.atan2(g = c - f, h = (c + f) * a), (s < 0 ? -1 : 1) * Et(Math.sqrt(h * h + g * g) * i)];
  }, u;
}
function V1() {
  var t = [[0, 0], [0, 0]], n = St(xc), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(a) {
    if (!arguments.length)
      return t;
    t = a;
    var i = p.geo.interpolate(a[0], a[1]), u = i(0.5), o = p.geo.rotation([-u[0], -u[1]])(a[0]), s = i.distance * 0.5, l = -W(Math.sin(o[1] * mt) / Math.sin(s));
    return o[0] > 0 && (l = E - l), r.call(o, [-u[0], -u[1], -l * bt]), n(s * 2);
  }, e;
}
(p.geo.twoPointEquidistant = V1).raw = xc;
function Sc(t) {
  var n = Math.cos(t);
  function e(r, a) {
    var i = p.geo.gnomonic.raw(r, a);
    return i[0] *= n, i;
  }
  return e.invert = function(r, a) {
    return p.geo.gnomonic.raw.invert(r / n, a);
  }, e;
}
function Z1() {
  var t = [[0, 0], [0, 0]], n = St(Sc), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(a) {
    if (!arguments.length)
      return t;
    t = a;
    var i = p.geo.interpolate(a[0], a[1]), u = i(0.5), o = p.geo.rotation([-u[0], -u[1]])(a[0]), s = i.distance * 0.5, l = -W(Math.sin(o[1] * mt) / Math.sin(s));
    return o[0] > 0 && (l = E - l), r.call(o, [-u[0], -u[1], -l * bt]), n(s);
  }, e;
}
(p.geo.twoPointAzimuthal = Z1).raw = Sc;
function wi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.abs(n / j), r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, tt(n) * E * Math.tan(r / 2)];
  var a = Math.cos(r), i = Math.abs(E / t - t / E) / 2, u = i * i, o = a / (e + a - 1), s = o * (2 / e - 1), l = s * s, c = l + u, f = o - l, h = u + o;
  return [tt(t) * E * (i * f + Math.sqrt(u * f * f - c * (o * o - l))) / c, tt(n) * E * (s * h - i * Math.sqrt((u + 1) * c - h * h)) / c];
}
wi.invert = function(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  if (Math.abs(t) < U)
    return [0, j * Math.sin(2 * Math.atan(n / E))];
  var e = (t /= E) * t, r = (n /= E) * n, a = e + r, i = a * a, u = -Math.abs(n) * (1 + a), o = u - 2 * r + e, s = -2 * u + 1 + 2 * r + i, l = r / s + (2 * o * o * o / (s * s * s) - 9 * u * o / (s * s)) / 27, c = (u - o * o / (3 * s)) / s, f = 2 * Math.sqrt(-c / 3), h = Et(3 * l / (c * f)) / 3;
  return [E * (a - 1 + Math.sqrt(1 + 2 * (e - r) + i)) / (2 * t), tt(n) * E * (-f * Math.cos(h + E / 3) - o / (3 * s))];
};
(p.geo.vanDerGrinten = function() {
  return Z(wi);
}).raw = wi;
function bi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.abs(n / j), r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, tt(n) * E * Math.tan(r / 2)];
  var a = Math.cos(r), i = Math.abs(E / t - t / E) / 2, u = i * i, o = a * (Math.sqrt(1 + u) - i * a) / (1 + u * e * e);
  return [tt(t) * E * o, tt(n) * E * st(1 - o * (2 * i + o))];
}
bi.invert = function(t, n) {
  if (!t)
    return [0, j * Math.sin(2 * Math.atan(n / E))];
  var e = Math.abs(t / E), r = (1 - e * e - (n /= E) * n) / (2 * e), a = r * r, i = Math.sqrt(a + 1);
  return [tt(t) * E * (i - r), tt(n) * j * Math.sin(2 * Math.atan2(Math.sqrt((1 - 2 * r * e) * (r + i) - e), Math.sqrt(i + r + e)))];
};
(p.geo.vanDerGrinten2 = function() {
  return Z(bi);
}).raw = bi;
function xi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = n / j, r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, E * Math.tan(r / 2)];
  var a = (E / t - t / E) / 2, i = e / (1 + Math.cos(r));
  return [E * (tt(t) * st(a * a + 1 - i * i) - a), E * i];
}
xi.invert = function(t, n) {
  if (!n)
    return [t, 0];
  var e = n / E, r = (E * E * (1 - e * e) - t * t) / (2 * E * t);
  return [t ? E * (tt(t) * Math.sqrt(r * r + 1) - r) : 0, j * Math.sin(2 * Math.atan(e))];
};
(p.geo.vanDerGrinten3 = function() {
  return Z(xi);
}).raw = xi;
function Si(t, n) {
  if (!n)
    return [t, 0];
  var e = Math.abs(n);
  if (!t || e === j)
    return [0, n];
  var r = e / j, a = r * r, i = (8 * r - a * (a + 2) - 5) / (2 * a * (r - 1)), u = i * i, o = r * i, s = a + u + 2 * o, l = r + 3 * i, c = t / j, f = c + 1 / c, h = tt(Math.abs(t) - j) * Math.sqrt(f * f - 4), g = h * h, M = s * (a + u * g - 1) + (1 - a) * (a * (l * l + 4 * u) + 12 * o * u + 4 * u * u), d = (h * (s + u - 1) + 2 * st(M)) / (4 * s + g);
  return [tt(t) * j * d, tt(n) * j * st(1 + h * Math.abs(d) - d * d)];
}
Si.invert = function(t, n) {
  if (!t || !n)
    return [t, n];
  n /= E;
  var e = tt(t) * t / j, r = (e * e - 1 + 4 * n * n) / Math.abs(e), a = r * r, i = 2 * n, u = 50;
  do {
    var o = i * i, s = (8 * i - o * (o + 2) - 5) / (2 * o * (i - 1)), l = (3 * i - o * i - 10) / (2 * o * i), c = s * s, f = i * s, h = i + s, g = h * h, M = i + 3 * s, d = g * (o + c * a - 1) + (1 - o) * (o * (M * M + 4 * c) + c * (12 * f + 4 * c)), v = -2 * h * (4 * f * c + (1 - 4 * o + 3 * o * o) * (1 + l) + c * (-6 + 14 * o - a + (-8 + 8 * o - 2 * a) * l) + f * (-8 + 12 * o + (-10 + 10 * o - a) * l)), m = Math.sqrt(d), b = r * (g + c - 1) + 2 * m - e * (4 * g + a), y = r * (2 * s * l + 2 * h * (1 + l)) + v / m - 8 * h * (r * (-1 + c + g) + 2 * m) * (1 + l) / (a + 4 * g);
    i -= δ = b / y;
  } while (δ > U && --u > 0);
  return [tt(t) * (Math.sqrt(r * r + 4) + r) * E / 4, j * i];
};
(p.geo.vanDerGrinten4 = function() {
  return Z(Si);
}).raw = Si;
var ls = function() {
  var t = 4 * E + 3 * Math.sqrt(3), n = 2 * Math.sqrt(2 * E * Math.sqrt(3) / t);
  return _o(n * Math.sqrt(3) / E, n, t / 6);
}();
(p.geo.wagner4 = function() {
  return Z(ls);
}).raw = ls;
function ki(t, n) {
  return [t * Math.sqrt(1 - 3 * n * n / (E * E)), n];
}
ki.invert = function(t, n) {
  return [t / Math.sqrt(1 - 3 * n * n / (E * E)), n];
};
(p.geo.wagner6 = function() {
  return Z(ki);
}).raw = ki;
function Pi(t, n) {
  var e = 0.90631 * Math.sin(n), r = Math.sqrt(1 - e * e), a = Math.sqrt(2 / (1 + r * Math.cos(t /= 3)));
  return [2.66723 * r * a * Math.sin(t), 1.24104 * e * a];
}
Pi.invert = function(t, n) {
  var e = t / 2.66723, r = n / 1.24104, a = Math.sqrt(e * e + r * r), i = 2 * W(a / 2);
  return [3 * Math.atan2(t * Math.tan(i), 2.66723 * a), a && W(n * Math.sin(i) / (1.24104 * 0.90631 * a))];
};
(p.geo.wagner7 = function() {
  return Z(Pi);
}).raw = Pi;
function Ei(t, n) {
  var e = Math.cos(n), r = Math.cos(t) * e, a = 1 - r, i = Math.cos(t = Math.atan2(Math.sin(t) * e, -Math.sin(n))), u = Math.sin(t);
  return e = st(1 - r * r), [u * e - i * a, -i * e - u * a];
}
Ei.invert = function(t, n) {
  var e = -0.5 * (t * t + n * n), r = Math.sqrt(-e * (2 + e)), a = n * e + t * r, i = t * e - n * r, u = Math.sqrt(i * i + a * a);
  return [Math.atan2(r * a, u * (1 + e)), u ? -W(r * i / u) : 0];
};
(p.geo.wiechel = function() {
  return Z(Ei);
}).raw = Ei;
function zi(t, n) {
  var e = aitoff(t, n);
  return [(e[0] + t / j) / 2, (e[1] + n) / 2];
}
zi.invert = function(t, n) {
  var e = t, r = n, a = 25;
  do {
    var i = Math.cos(r), u = Math.sin(r), o = Math.sin(2 * r), s = u * u, l = i * i, c = Math.sin(e), f = Math.cos(e / 2), h = Math.sin(e / 2), g = h * h, M = 1 - l * f * f, d = M ? Et(i * f) * Math.sqrt(v = 1 / M) : v = 0, v, m = 0.5 * (2 * d * i * h + e / j) - t, b = 0.5 * (d * u + r) - n, y = 0.5 * v * (l * g + d * i * f * s) + 0.5 / j, x = v * (c * o / 4 - d * u * h), P = 0.125 * v * (o * h - d * u * l * c), _ = 0.5 * v * (s * f + d * g * i) + 0.5, w = x * P - _ * y, S = (b * x - m * _) / w, z = (m * P - b * y) / w;
    e -= S, r -= z;
  } while ((Math.abs(S) > U || Math.abs(z) > U) && --a > 0);
  return [e, r];
};
(p.geo.winkel3 = function() {
  return Z(zi);
}).raw = zi;
function Ai(t, n) {
  var e = Math.cos(n), r = Math.tan(n), a = Math.cos(t), i = Math.sin(t);
  return [Math.asin(e * i), Math.atan2(r, a)];
}
Ai.invert = function(t, n) {
  return [Math.asin(Math.cos(t) * Math.sin(n)), Math.atan2(Math.tan(t), Math.cos(n))];
};
(p.geo.cassini = function() {
  return Z(Ai);
}).raw = Ai;
const cs = 0.035, W1 = 1.4, X1 = 2e3, $1 = 1500, K1 = 10, J1 = 1, kc = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, tg = p.scale.quantize().domain([3.347, -0.335]).range([
  "#ff4700",
  "#ff4b00",
  "#ff4f00",
  "#ff5300",
  "#ff5600",
  "#ff5900",
  "#ff5b00",
  "#ff5d00",
  "#ff6000",
  "#ff6300",
  "#ff6500",
  "#ff6700",
  "#ff6900",
  "#ff6b00",
  "#ff6d00",
  "#ff7000",
  "#ff7300",
  "#ff7500",
  "#ff7800",
  "#ff7a00",
  "#ff7c00",
  "#ff7e00",
  "#ff8100",
  "#ff8300",
  "#ff8506",
  "#ff870a",
  "#ff8912",
  "#ff8b1a",
  "#ff8e21",
  "#ff9127",
  "#ff932c",
  "#ff9631",
  "#ff9836",
  "#ff9a3c",
  "#ff9d3f",
  "#ffa148",
  "#ffa34b",
  "#ffa54f",
  "#ffa753",
  "#ffa957",
  "#ffab5a",
  "#ffad5e",
  "#ffb165",
  "#ffb269",
  "#ffb46b",
  "#ffb872",
  "#ffb975",
  "#ffbb78",
  "#ffbe7e",
  "#ffc184",
  "#ffc489",
  "#ffc78f",
  "#ffc892",
  "#ffc994",
  "#ffcc99",
  "#ffce9f",
  "#ffd1a3",
  "#ffd3a8",
  "#ffd5ad",
  "#ffd7b1",
  "#ffd9b6",
  "#ffdbba",
  "#ffddbe",
  "#ffdfc2",
  "#ffe1c6",
  "#ffe3ca",
  "#ffe4ce",
  "#ffe8d5",
  "#ffe9d9",
  "#ffebdc",
  "#ffece0",
  "#ffefe6",
  "#fff0e9",
  "#fff2ec",
  "#fff4f2",
  "#fff5f5",
  "#fff6f8",
  "#fff9fd",
  "#fef9ff",
  "#f9f6ff",
  "#f6f4ff",
  "#f3f2ff",
  "#eff0ff",
  "#ebeeff",
  "#e9edff",
  "#e6ebff",
  "#e3e9ff",
  "#e0e7ff",
  "#dee6ff",
  "#dce5ff",
  "#d9e3ff",
  "#d7e2ff",
  "#d3e0ff",
  "#c9d9ff",
  "#bfd3ff",
  "#b7ceff",
  "#afc9ff",
  "#a9c5ff",
  "#a4c2ff",
  "#9fbfff",
  "#9bbcff"
]), ng = {
  airy: { n: "Airy’s Minimum Error", arg: Math.PI / 2, scale: 360, ratio: 1, clip: !0 },
  aitoff: { n: "Aitoff", arg: null, scale: 162 },
  armadillo: { n: "Armadillo", arg: 0, scale: 250 },
  august: { n: "August", arg: null, scale: 94, ratio: 1.4 },
  azimuthalEqualArea: { n: "Azimuthal Equal Area", arg: null, scale: 340, ratio: 1, clip: !0 },
  azimuthalEquidistant: { n: "Azimuthal Equidistant", arg: null, scale: 320, ratio: 1, clip: !0 },
  baker: { n: "Baker Dinomic", arg: null, scale: 160, ratio: 1.4 },
  berghaus: { n: "Berghaus Star", arg: 0, scale: 320, ratio: 1, clip: !0 },
  boggs: { n: "Boggs Eumorphic", arg: null, scale: 170 },
  bonne: { n: "Bonne", arg: Math.PI / 2.5, scale: 225, ratio: 0.88 },
  bromley: { n: "Bromley", arg: null, scale: 162 },
  //  "butterfly": {n:"Butterfly", arg:null, scale:31, ratio:1.1, clip:true},
  cassini: { n: "Cassini", arg: null, scale: 325, ratio: 1, clip: !0 },
  collignon: { n: "Collignon", arg: null, scale: 100, ratio: 2.6 },
  craig: { n: "Craig Retroazimuthal", arg: 0, scale: 310, ratio: 1.5, clip: !0 },
  craster: { n: "Craster Parabolic", arg: null, scale: 160 },
  cylindricalEqualArea: { n: "Cylindrical Equal Area", arg: Math.PI / 6, scale: 190, ratio: 2.3 },
  cylindricalStereographic: { n: "Cylindrical Stereographic", arg: Math.PI / 4, scale: 230, ratio: 1.3 },
  eckert1: { n: "Eckert I", arg: null, scale: 175 },
  eckert2: { n: "Eckert II", arg: null, scale: 175 },
  eckert3: { n: "Eckert III", arg: null, scale: 190 },
  eckert4: { n: "Eckert IV", arg: null, scale: 190 },
  eckert5: { n: "Eckert V", arg: null, scale: 182 },
  eckert6: { n: "Eckert VI", arg: null, scale: 182 },
  eisenlohr: { n: "Eisenlohr", arg: null, scale: 102 },
  equirectangular: { n: "Equirectangular", arg: null, scale: 165 },
  fahey: { n: "Fahey", arg: null, scale: 196, ratio: 1.4 },
  mtFlatPolarParabolic: { n: "Flat Polar Parabolic", arg: null, scale: 175 },
  mtFlatPolarQuartic: { n: "Flat Polar Quartic", arg: null, scale: 230, ratio: 1.65 },
  mtFlatPolarSinusoidal: { n: "Flat Polar Sinusoidal", arg: null, scale: 175, ratio: 1.9 },
  foucaut: { n: "Foucaut", arg: null, scale: 142 },
  ginzburg4: { n: "Ginzburg IV", arg: null, scale: 180, ratio: 1.7 },
  ginzburg5: { n: "Ginzburg V", arg: null, scale: 196, ratio: 1.55 },
  ginzburg6: { n: "Ginzburg VI", arg: null, scale: 190, ratio: 1.4 },
  ginzburg8: { n: "Ginzburg VIII", arg: null, scale: 205, ratio: 1.3 },
  ginzburg9: { n: "Ginzburg IX", arg: null, scale: 190, ratio: 1.4 },
  //"guyou": {n:"Guyou", arg:null, scale:160, ratio:2, clip:true},
  //"bonne": {n:"Heart", arg:Math.PI/2.5, scale:225, ratio:0.88},
  homolosine: { n: "Goode Homolosine", arg: null, scale: 160, ratio: 2.2 },
  hammer: { n: "Hammer", arg: 2, scale: 180 },
  hatano: { n: "Hatano", arg: null, scale: 186 },
  healpix: { n: "HEALPix", arg: 1, scale: 320, ratio: 1.2 },
  hill: { n: "Hill Eucyclic", arg: 2, scale: 190, ratio: 1.1 },
  kavrayskiy7: { n: "Kavrayskiy VII", arg: null, scale: 185, ratio: 1.75 },
  lagrange: { n: "Lagrange", arg: Math.PI / 4, scale: 88, ratio: 1.6, clip: !1 },
  larrivee: { n: "l'Arrivée", arg: null, scale: 160, ratio: 1.25 },
  laskowski: { n: "Laskowski Tri-Optimal", arg: null, scale: 165, ratio: 1.7 },
  loximuthal: { n: "Loximuthal", arg: Math.PI / 4, scale: 175, ratio: 1.8 },
  mercator: { n: "Mercator", arg: null, scale: 160, ratio: 1.3 },
  miller: { n: "Miller", arg: null, scale: 160, ratio: 1.5 },
  mollweide: { n: "Mollweide", arg: null, scale: 180 },
  naturalEarth: { n: "Natural Earth", arg: null, scale: 185, ratio: 1.85 },
  nellHammer: { n: "Nell Hammer", arg: null, scale: 160, ratio: 2.6 },
  orthographic: { n: "Orthographic", arg: null, scale: 480, ratio: 1, clip: !0 },
  patterson: { n: "Patterson Cylindrical", arg: null, scale: 160, ratio: 1.75 },
  polyconic: { n: "Polyconic", arg: null, scale: 160, ratio: 1.3 },
  quincuncial: { n: "Quincuncial", arg: null, scale: 160, ratio: 1.3 },
  rectangularPolyconic: { n: "Rectangular Polyconic", arg: 0, scale: 160, ratio: 1.65 },
  robinson: { n: "Robinson", arg: null, scale: 160 },
  sinusoidal: { n: "Sinusoidal", arg: null, scale: 160, ratio: 2 },
  stereographic: { n: "Stereographic", arg: null, scale: 500, ratio: 1, clip: !0 },
  times: { n: "Times", arg: null, scale: 210, ratio: 1.4 },
  twoPointEquidistant: { n: "Two-Point Equidistant", arg: Math.PI / 2, scale: 320, ratio: 1.15, clip: !0 },
  vanDerGrinten: { n: "van Der Grinten", arg: null, scale: 160, ratio: 1 },
  vanDerGrinten2: { n: "van Der Grinten II", arg: null, scale: 160, ratio: 1 },
  vanDerGrinten3: { n: "van Der Grinten III", arg: null, scale: 160, ratio: 1 },
  vanDerGrinten4: { n: "van Der Grinten IV", arg: null, scale: 160, ratio: 1.6 },
  wagner4: { n: "Wagner IV", arg: null, scale: 185 },
  wagner6: { n: "Wagner VI", arg: null, scale: 160 },
  wagner7: { n: "Wagner VII", arg: null, scale: 190, ratio: 1.8 },
  wiechel: { n: "Wiechel", arg: null, scale: 360, ratio: 1, clip: !0 },
  winkel3: { n: "Winkel Tripel", arg: null, scale: 196, ratio: 1.7 }
};
var Be = {
  starnames: {
    // "name":"","bayer":"","flam":"","var":"","gl":"","hd":"","c":"","desig":""
    iau: {
      designation: {
        desig: "Designation",
        bayer: "Bayer",
        flam: "Flamsteed",
        var: "Variable",
        gl: "Gliese",
        hd: "Draper",
        hip: "Hipparcos"
      },
      propername: {
        name: "IAU Name",
        ar: "Arabic",
        zh: "Chinese",
        en: "English",
        fi: "Finnish",
        fr: "French",
        de: "German",
        el: "Greek",
        he: "Hebrew",
        hi: "Hindi",
        it: "Italian",
        ja: "Japanese",
        ko: "Korean",
        la: "Latin",
        fa: "Persian",
        ru: "Russian",
        es: "Spanish",
        tr: "Turkish"
      }
    },
    cn: {
      propername: {
        name: "Proper name",
        en: "English",
        pinyin: "Pinyin"
      },
      designation: {
        desig: "IAU Designation"
      }
    }
  },
  constellations: {
    iau: {
      names: {
        desig: "Designation",
        name: "IAU Name",
        ar: "Arabic",
        zh: "Chinese",
        cz: "Czech",
        en: "English",
        ee: "Estonian",
        fi: "Finnish",
        fr: "French",
        de: "German",
        el: "Greek",
        he: "Hebrew",
        hi: "Hindi",
        it: "Italian",
        ja: "Japanese",
        sw: "Kiswahili",
        ko: "Korean",
        la: "Latin",
        fa: "Persian",
        ru: "Russian",
        es: "Spanish",
        tr: "Turkish"
      }
    },
    cn: {
      names: {
        name: "Proper name",
        en: "English",
        pinyin: "Pinyin"
      }
    }
  },
  planets: {
    iau: {
      symbol: {
        symbol: "☾ Symbol",
        letter: "Ⅼ Letter",
        disk: "● Disk"
      },
      names: {
        desig: "Designation",
        ar: "Arabic",
        zh: "Chinese",
        en: "English",
        fr: "French",
        de: "German",
        el: "Greek",
        he: "Hebrew",
        hi: "Hindi",
        it: "Italian",
        ja: "Japanese",
        ko: "Korean",
        la: "Latin",
        fa: "Persian",
        ru: "Russian",
        es: "Spanish"
      }
    },
    cn: {
      symbol: {
        symbol: "☾ Symbol",
        letter: "Ⅼ Letter",
        disk: "● Disk"
      },
      names: {
        desig: "Designation",
        name: "Chinese",
        pinyin: "Pinyin",
        en: "English"
      }
    }
  },
  dsonames: {
    iau: {
      names: {
        desig: "Designation",
        name: "English",
        ar: "Arabic",
        zh: "Chinese",
        fi: "Finnish",
        fr: "French",
        de: "German",
        el: "Greek",
        //"he": "Hebrew",
        hi: "Hindi",
        it: "Italian",
        ja: "Japanese",
        ko: "Korean",
        la: "Latin",
        fa: "Persian",
        ru: "Russian",
        es: "Spanish",
        tr: "Turkish"
      }
    },
    cn: {
      names: {
        desig: "Designation",
        name: "Chinese",
        pinyin: "Pinyin",
        en: "English"
      }
    }
  }
};
Object.keys(Be.constellations.iau.names).concat(Object.keys(Be.planets.iau.names)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
}), Object.keys(Be.constellations.cn.names).concat(Object.keys(Be.starnames.cn.propername)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
});
const eg = {
  show: !0,
  style: {
    fill: "#ffffff",
    opacity: 0.15
  }
}, rg = {
  show: !1,
  // Show Deep Space Objects
  limit: 5,
  // Show only DSOs brighter than limit magnitude
  colors: !0,
  // Show DSOs in symbol colors if true, use style setting below if false
  style: { fill: "#cccccc", stroke: "#cccccc", width: 2, opacity: 1 },
  // Default style for dsos
  names: !0,
  // Show DSO names
  namesType: "desig",
  // Type of displayed name: desig, name, or 15 different language codes from dsonames.json
  nameStyle: {
    fill: "#cccccc",
    font: "11px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif",
    align: "left",
    baseline: "bottom"
  },
  nameLimit: 4,
  // Show only names for DSOs brighter than nameLimit
  size: null,
  // Optional seperate scale size for DSOs, null = stars.size
  exponent: 1.4,
  // Scale exponent for DSO size, larger = more non-linear
  data: "dsos.6",
  // Data source for DSOs
  symbols: {
    // DSO symbol styles
    gg: { shape: "circle", fill: "#ff0000" },
    // Galaxy cluster
    g: { shape: "ellipse", fill: "#ff0000" },
    // Generic galaxy
    s: { shape: "ellipse", fill: "#ff0000" },
    // Spiral galaxy
    s0: { shape: "ellipse", fill: "#ff0000" },
    // Lenticular galaxy
    sd: { shape: "ellipse", fill: "#ff0000" },
    // Dwarf galaxy
    e: { shape: "ellipse", fill: "#ff0000" },
    // Elliptical galaxy
    i: { shape: "ellipse", fill: "#ff0000" },
    // Irregular galaxy
    oc: { shape: "circle", fill: "#ff9900", stroke: "#ff9900", width: 2 },
    // Open cluster
    gc: { shape: "circle", fill: "#ff9900" },
    // Globular cluster
    en: { shape: "square", fill: "#ff00cc" },
    // Emission nebula
    bn: { shape: "square", fill: "#ff00cc" },
    // Generic bright nebula
    sfr: { shape: "square", fill: "#cc00ff" },
    // Star forming region
    rn: { shape: "square", fill: "#0000ff" },
    // Reflection nebula
    pn: { shape: "diamond", fill: "#00cccc" },
    // Planetary nebula
    snr: { shape: "diamond", fill: "#ff00cc" },
    // Supernova remnant
    dn: { shape: "square", fill: "#999999", stroke: "#999999", width: 2 },
    // Dark nebula
    pos: { shape: "marker", fill: "#cccccc", stroke: "#cccccc", width: 1.5 }
    // Generic marker
  }
}, ag = {
  show: !0,
  // Show stars
  limit: 6,
  // Show only stars brighter than limit magnitude
  colors: !0,
  // Show stars in spectral colors, if not use fill-style
  style: { fill: "#ffffff", opacity: 1 },
  // Default style for stars
  designation: !0,
  // Show star names (Bayer, Flamsteed, Variable star, Gliese or designation,
  // i.e. whichever of the previous applies first); may vary with culture setting
  designationType: "desig",
  // Which kind of name is displayed as designation (fieldname in starnames.json)
  designationStyle: {
    fill: "#ddddbb",
    font: "11px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif",
    align: "left",
    baseline: "top"
  },
  designationLimit: 4,
  // Show only names for stars brighter than nameLimit
  propername: !1,
  // Show proper name (if present)
  propernameType: "name",
  // Field in starnames.json that contains proper name; may vary with culture setting
  propernameStyle: {
    fill: "#ddddbb",
    font: "13px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif",
    align: "right",
    baseline: "bottom"
  },
  propernameLimit: 1.5,
  // Show proper names for stars brighter than propernameLimit
  size: 7,
  // Scale size (radius) of star circle in pixels
  exponent: -0.28,
  // Scale exponent for star size, larger = more linear
  data: "stars.14"
  // Data source for stellar data
}, ig = {
  show: !0,
  // 3-letter designations of all solar system objects that should be displayed
  which: ["sol", "mer", "ven", "ter", "lun", "mar", "jup", "sat", "ura", "nep", "cer", "plu"],
  // Symbols as unicode codepoints, letter abbreviations and colors to be displayed
  symbols: {
    sol: { symbol: "☉", letter: "Su", fill: "#ffff00", size: 12 },
    mer: { symbol: "☿", letter: "Me", fill: "#cccccc" },
    ven: { symbol: "♀", letter: "V", fill: "#eeeecc" },
    ter: { symbol: "⊕", letter: "T", fill: "#00ccff" },
    lun: { symbol: "●", letter: "L", fill: "#ffffff", size: 12 },
    mar: { symbol: "♂", letter: "Ma", fill: "#ff6600" },
    cer: { symbol: "⚳", letter: "C", fill: "#cccccc" },
    ves: { symbol: "⚶", letter: "Ma", fill: "#cccccc" },
    jup: { symbol: "♃", letter: "J", fill: "#ffaa33" },
    sat: { symbol: "♄", letter: "Sa", fill: "#ffdd66" },
    ura: { symbol: "♅", letter: "U", fill: "#66ccff" },
    nep: { symbol: "♆", letter: "N", fill: "#6666ff" },
    plu: { symbol: "♇", letter: "P", fill: "#aaaaaa" },
    eri: { symbol: "⚪", letter: "E", fill: "#eeeeee" }
  },
  // Style options for planetary symbols
  symbolStyle: {
    fill: "#cccccc",
    opacity: 1,
    font: "bold 20px 'DejaVu Sans Mono', 'Arial Unicode MS', sans-serif",
    align: "center",
    baseline: "middle"
  },
  symbolType: "symbol",
  // Type of planetary symbol to be displayed: 'symbol', 'letter' or 'disk'
  names: !1,
  // Show name next to symbol
  // Style options for planetary names
  nameStyle: {
    fill: "#cccccc",
    font: "14px 'Lucida Sans Unicode', 'DejaVu Sans', sans-serif",
    align: "right",
    baseline: "top"
  },
  namesType: "en"
  // Language in which the name is displayed, options desig, ar, cn, en, fr, de, gr, il, in, it, jp, lat, ru, es
}, og = {
  show: !1,
  names: !1,
  namesType: "desig",
  // What kind of name to show (default 3 letter designations) all options: name, desig, lat, en, ar, cn, cz, ee, fi, fr, de, gr, il, it, jp, kr, in, ir, ru, es, tr
  nameStyle: {
    fill: "#cccc99",
    align: "center",
    baseline: "middle",
    opacity: 0.8,
    font: [
      "14px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif",
      // Different fonts for brighter &
      "12px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif",
      // darker constellations
      "11px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif"
    ]
  },
  lines: !1,
  // Show constellation lines
  lineStyle: {
    stroke: "#cccccc",
    width: 1.5,
    opacity: 0.6
  },
  bounds: !1,
  // Show constellation boundaries
  boundStyle: {
    stroke: "#ccff00",
    width: 1,
    opacity: 0.8,
    dash: [4, 4]
  }
}, ug = {
  graticule: {
    show: !0,
    stroke: "#cccccc",
    width: 0.6,
    opacity: 0.8,
    // Show graticule lines
    // grid values: "outline", "center", or [lat,...] specific position
    lon: { pos: [], fill: "#eee", font: "10px 'Lucida Sans Unicode', Helvetica, Arial, sans-serif" },
    // grid values: "outline", "center", or [lon,...] specific position
    lat: { pos: [], fill: "#eee", font: "10px 'Lucida Sans Unicode', Helvetica, Arial, sans-serif" }
  },
  equatorial: {
    show: !0,
    stroke: "#aaaaaa",
    width: 1.3,
    opacity: 0.7
  },
  // Show equatorial plane
  ecliptic: {
    show: !0,
    stroke: "#66cc66",
    width: 1.3,
    opacity: 0.7
  },
  // Show ecliptic plane
  galactic: {
    show: !1,
    stroke: "#cc6666",
    width: 1.3,
    opacity: 0.7
  },
  // Show galactic plane
  supergalactic: {
    show: !1,
    stroke: "#cc66cc",
    width: 1.3,
    opacity: 0.7
  }
  // Show supergalactic plane
  //mars: { show: false, stroke:"#cc0000", width:1.3, opacity:.7 }
}, sg = {
  fill: "#120450",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, lg = {
  show: !0,
  stroke: "#cccccc",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.4
}, cg = {
  show: !1
}, fg = {
  container: "onekiloparsec-skymaps-js",
  // ID of parent element, e.g. div
  keepOnTop: !0,
  dataurl: "https://statics.arcsecond.io/data/skymaps/",
  projection: "airy",
  projectionRatio: null,
  // Optional override for default projection ratio
  transform: "equatorial",
  // Coordinate transformation: equatorial (default), ecliptic, galactic, supergalactic
  center: [0, 0, 0],
  follow: "zenith",
  // on which coordinates to center the map, default: zenith, if location enabled, otherwise center
  orientationfixed: !0,
  // Keep orientation angle the same as center[2]
  adaptable: !0,
  // Sizes are increased with higher zoom-levels
  interactive: !1,
  // Enable zooming and rotation with mousewheel and dragging
  mw: eg,
  dsos: rg,
  stars: ag,
  planets: ig,
  constellations: og,
  lines: ug,
  background: sg,
  horizon: lg,
  daylight: cg
};
function Eo(t) {
  return new Promise((n, e) => {
    t.oncomplete = t.onsuccess = () => n(t.result), t.onabort = t.onerror = () => e(t.error);
  });
}
function Pc(t, n) {
  const e = indexedDB.open(t);
  e.onupgradeneeded = () => e.result.createObjectStore(n);
  const r = Eo(e);
  return (a, i) => r.then((u) => i(u.transaction(n, a).objectStore(n)));
}
let Ma;
function Ec() {
  return Ma || (Ma = Pc("keyval-store", "keyval")), Ma;
}
function hg(t, n = Ec()) {
  return n("readonly", (e) => Eo(e.get(t)));
}
function gg(t, n, e = Ec()) {
  return e("readwrite", (r) => (r.put(n, t), Eo(r.transaction)));
}
const pg = "skymaps-js-db", dg = "skymaps-js-data", fs = Pc(pg, dg), Mg = function(t) {
  const n = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: t,
    fetchData: () => null
  };
  return n.fetchData = async function(e) {
    let r = await hg(e, fs);
    if (!r) {
      const a = await Vc.get(t + e + ".json.gz", { responseType: "arraybuffer" });
      if (a.status < 200 && a.status > 300)
        return null;
      const i = new Uint8Array(a.data);
      r = JSON.parse(Zc(Wc(i))), await gg(e, r, fs);
    }
    return n.data[e] = r, r;
  }, n;
}, k = Math.PI / 180;
var Ye = {
  elements: function(t) {
    var n = (t.jd - 2451545) / 36525, e = n * n, r = n * e, a = n * r, i = e * 1e-4, u = r * 1e-6, o = a * 1e-8, s = 3400.4 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) - 635.6 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 235.6 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 218.1 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 181 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) - 39.9 * Math.cos(k * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) - 38.4 * Math.cos(k * (233.2295 + 926533.2733 * n - 34.136 * i + 3.705 * u - 1.769 * o)) + 33.8 * Math.cos(k * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) + 28.8 * Math.cos(k * (111.4008 + 17810684461e-4 * n - 65.201 * i + 7.328 * u - 3.538 * o)) + 12.6 * Math.cos(k * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) + 11.4 * Math.cos(k * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) - 11.1 * Math.cos(k * (222.5657 - 441199.8173 * n - 91.506 * i - 14.307 * u + 6.797 * o)) - 10.2 * Math.cos(k * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) + 9.7 * Math.cos(k * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) + 9.6 * Math.cos(k * (240.6422 + 818536.1225 * n - 29.529 * i + 3.582 * u - 1.769 * o)) + 8 * Math.cos(k * (297.8502 + 445267.1115 * n - 16.3 * i + 1.832 * u - 0.884 * o)) - 6.2 * Math.cos(k * (132.4925 + 513197.9179 * n + 88.434 * i + 14.388 * u - 6.797 * o)) + 6 * Math.cos(k * (173.5506 + 13358013346e-4 * n - 48.901 * i + 5.496 * u - 2.653 * o)) + 3.7 * Math.cos(k * (113.8717 + 17450693958e-4 * n - 63.665 * i + 7.287 * u - 3.538 * o)) + 3.6 * Math.cos(k * (338.9083 + 12678705281e-4 * n - 153.636 * i - 7.061 * u + 3.259 * o)) + 3.2 * Math.cos(k * (246.3642 + 22582673137e-4 * n + 24.769 * i + 21.675 * u - 10.335 * o)) - 3 * Math.cos(k * (8.1929 + 1403732141e-3 * n + 55.834 * i + 18.052 * u - 8.566 * o)) + 2.3 * Math.cos(k * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) - 2.2 * Math.cos(k * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) - 2 * Math.cos(k * (38.5872 + 858602.4669 * n - 138.871 * i - 8.852 * u + 4.144 * o)) - 1.8 * Math.cos(k * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) - 1.7 * Math.cos(k * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) + 1.6 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 1.4 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) + 1.3 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)), l = -0.55 * Math.cos(k * (238.2 + 854535.2 * n)) + 0.1 * Math.cos(k * (103.2 + 377336.3 * n)) + 0.1 * Math.cos(k * (233.2 + 926533.3 * n)), c = 383397.6 + s + l * n, f = 0.014217 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) + 8551e-6 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 1383e-6 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 1353e-6 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) - 1146e-6 * Math.cos(k * (66.5106 + 349471.8432 * n - 335.112 * i - 35.715 * u + 16.854 * o)) - 915e-6 * Math.cos(k * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) + 869e-6 * Math.cos(k * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) - 628e-6 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) - 393e-6 * Math.cos(k * (291.5472 - 127727.0245 * n - 425.082 * i - 50.062 * u + 23.651 * o)) + 284e-6 * Math.cos(k * (328.2445 - 99862.5625 * n - 211.005 * i - 25.072 * u + 11.826 * o)) - 278e-6 * Math.cos(k * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) - 24e-5 * Math.cos(k * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) + 23e-5 * Math.cos(k * (111.4008 + 17810684461e-4 * n - 65.201 * i + 7.328 * u - 3.538 * o)) + 229e-6 * Math.cos(k * (167.2476 + 762807.1986 * n - 457.683 * i - 46.398 * u + 21.882 * o)) - 202e-6 * Math.cos(k * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 19e-5 * Math.cos(k * (190.8102 - 541062.3799 * n - 302.511 * i - 39.379 * u + 18.623 * o)) + 177e-6 * Math.cos(k * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) + 153e-6 * Math.cos(k * (32.2842 + 285608.3309 * n - 547.653 * i - 60.746 * u + 28.679 * o)) - 137e-6 * Math.cos(k * (44.8902 + 14315966029e-4 * n + 269.911 * i + 43.043 * u - 20.392 * o)) + 122e-6 * Math.cos(k * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) + 116e-6 * Math.cos(k * (302.211 + 12400060662e-4 * n - 367.713 * i - 32.051 * u + 15.085 * o)) - 111e-6 * Math.cos(k * (203.9449 + 790671.6605 * n - 243.606 * i - 21.408 * u + 10.057 * o)) - 108e-6 * Math.cos(k * (68.9815 + 313472.7929 * n - 333.576 * i - 35.756 * u + 16.854 * o)) + 96e-6 * Math.cos(k * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) - 9e-5 * Math.cos(k * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) + 9e-5 * Math.cos(k * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) + 56e-6 * Math.cos(k * (55.8468 - 10182612475e-4 * n - 392.482 * i - 53.726 * u + 25.42 * o)) - 56e-6 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 52e-6 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) - 5e-5 * Math.cos(k * (133.0212 + 698943.6863 * n - 670.224 * i - 71.429 * u + 33.708 * o)) - 49e-6 * Math.cos(k * (267.9846 + 1176142554e-3 * n - 580.254 * i - 57.082 * u + 26.911 * o)) - 49e-6 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 45e-6 * Math.cos(k * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) + 44e-6 * Math.cos(k * (257.3208 - 191590.5367 * n - 637.623 * i - 75.093 * u + 35.477 * o)) + 42e-6 * Math.cos(k * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) + 42e-6 * Math.cos(k * (160.4159 + 4067.2942 * n - 107.806 * i - 12.475 * u + 5.913 * o)) + 4e-5 * Math.cos(k * (246.3642 + 22582673137e-4 * n + 24.769 * i + 21.675 * u - 10.335 * o)) - 4e-5 * Math.cos(k * (156.5838 - 604925.8921 * n - 515.053 * i - 64.41 * u + 30.448 * o)) + 36e-6 * Math.cos(k * (169.7185 + 726808.1483 * n - 456.147 * i - 46.439 * u + 21.882 * o)) + 29e-6 * Math.cos(k * (113.8717 + 17450693958e-4 * n - 63.665 * i + 7.287 * u - 3.538 * o)) - 29e-6 * Math.cos(k * (297.8502 + 445267.1115 * n - 16.3 * i + 1.832 * u - 0.884 * o)) - 28e-6 * Math.cos(k * (294.0181 - 163726.0747 * n - 423.546 * i - 50.103 * u + 23.651 * o)) + 27e-6 * Math.cos(k * (263.6238 + 381403.5993 * n - 228.841 * i - 23.199 * u + 10.941 * o)) - 26e-6 * Math.cos(k * (358.0578 + 221744.8187 * n - 760.194 * i - 85.777 * u + 40.505 * o)) - 26e-6 * Math.cos(k * (8.1929 + 1403732141e-3 * n + 55.834 * i + 18.052 * u - 8.566 * o)), h = -22e-4 * Math.cos(k * (103.2 + 377336.3 * n)), g = 0.055544 + f + 1e-3 * n * h, M = 11776e-7 * Math.cos(k * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) - 971e-7 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) + 908e-7 * Math.cos(k * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) + 623e-7 * Math.cos(k * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 483e-7 * Math.cos(k * (51.6271 - 111868.8623 * n + 36.994 * i + 4.19 * u - 2.001 * o)) + 348e-7 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 316e-7 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) - 253e-7 * Math.cos(k * (46.6853 - 39870.7617 * n + 33.922 * i + 4.272 * u - 2.001 * o)) - 141e-7 * Math.cos(k * (274.1928 - 553068.6797 * n - 54.513 * i - 10.116 * u + 4.797 * o)) + 127e-7 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) + 117e-7 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 78e-7 * Math.cos(k * (98.3124 - 151739.624 * n + 70.916 * i + 8.462 * u - 4.001 * o)) - 63e-7 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 63e-7 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 36e-7 * Math.cos(k * (321.5076 + 14436029027e-4 * n + 21.912 * i + 13.78 * u - 6.566 * o)) - 35e-7 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 24e-7 * Math.cos(k * (149.8932 + 337465.5434 * n - 87.113 * i - 6.453 * u + 3.028 * o)) + 24e-7 * Math.cos(k * (170.9849 - 930404.9848 * n + 66.523 * i + 0.608 * u - 0.232 * o)), d = -0.0203 * Math.cos(k * (125 - 1934.1 * n)) + 34e-4 * Math.cos(k * (220.2 - 1935.5 * n)), v = 0.0449858 + M + 1e-3 * d, m = -15.448 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 9.642 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 2.721 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 2.607 * Math.sin(k * (66.5106 + 349471.8432 * n - 335.112 * i - 35.715 * u + 16.854 * o)) + 2.085 * Math.sin(k * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) + 1.477 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 0.968 * Math.sin(k * (291.5472 - 127727.0245 * n - 425.082 * i - 50.062 * u + 23.651 * o)) - 0.949 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) - 0.703 * Math.sin(k * (167.2476 + 762807.1986 * n - 457.683 * i - 46.398 * u + 21.882 * o)) - 0.66 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) - 0.577 * Math.sin(k * (190.8102 - 541062.3799 * n - 302.511 * i - 39.379 * u + 18.623 * o)) - 0.524 * Math.sin(k * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) - 0.482 * Math.sin(k * (32.2842 + 285608.3309 * n - 547.653 * i - 60.746 * u + 28.679 * o)) + 0.452 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) - 0.381 * Math.sin(k * (302.211 + 12400060662e-4 * n - 367.713 * i - 32.051 * u + 15.085 * o)) - 0.342 * Math.sin(k * (328.2445 - 99862.5625 * n - 211.005 * i - 25.072 * u + 11.826 * o)) - 0.312 * Math.sin(k * (44.8902 + 14315966029e-4 * n + 269.911 * i + 43.043 * u - 20.392 * o)) + 0.282 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) + 0.255 * Math.sin(k * (203.9449 + 790671.6605 * n - 243.606 * i - 21.408 * u + 10.057 * o)) + 0.252 * Math.sin(k * (68.9815 + 313472.7929 * n - 333.576 * i - 35.756 * u + 16.854 * o)) - 0.211 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 0.193 * Math.sin(k * (267.9846 + 1176142554e-3 * n - 580.254 * i - 57.082 * u + 26.911 * o)) + 0.191 * Math.sin(k * (133.0212 + 698943.6863 * n - 670.224 * i - 71.429 * u + 33.708 * o)) - 0.184 * Math.sin(k * (55.8468 - 10182612475e-4 * n - 392.482 * i - 53.726 * u + 25.42 * o)) + 0.182 * Math.sin(k * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) - 0.158 * Math.sin(k * (257.3208 - 191590.5367 * n - 637.623 * i - 75.093 * u + 35.477 * o)) + 0.148 * Math.sin(k * (156.5838 - 604925.8921 * n - 515.053 * i - 64.41 * u + 30.448 * o)) - 0.111 * Math.sin(k * (169.7185 + 726808.1483 * n - 456.147 * i - 46.439 * u + 21.882 * o)) + 0.101 * Math.sin(k * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) + 0.1 * Math.sin(k * (358.0578 + 221744.8187 * n - 760.194 * i - 85.777 * u + 40.505 * o)) + 0.087 * Math.sin(k * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) + 0.08 * Math.sin(k * (42.948 + 16533414216e-4 * n - 490.283 * i - 42.734 * u + 20.113 * o)) + 0.08 * Math.sin(k * (222.5657 - 441199.8173 * n - 91.506 * i - 14.307 * u + 6.797 * o)) + 0.077 * Math.sin(k * (294.0181 - 163726.0747 * n - 423.546 * i - 50.103 * u + 23.651 * o)) - 0.073 * Math.sin(k * (280.8834 - 14954601151e-4 * n - 482.452 * i - 68.074 * u + 32.217 * o)) - 0.071 * Math.sin(k * (304.6819 + 12040070159e-4 * n - 366.177 * i - 32.092 * u + 15.085 * o)) - 0.069 * Math.sin(k * (233.7582 + 11122790417e-4 * n - 792.795 * i - 82.113 * u + 38.736 * o)) - 0.067 * Math.sin(k * (34.7551 + 249609.2807 * n - 546.117 * i - 60.787 * u + 28.679 * o)) - 0.067 * Math.sin(k * (263.6238 + 381403.5993 * n - 228.841 * i - 23.199 * u + 10.941 * o)) + 0.055 * Math.sin(k * (21.6203 - 10821247597e-4 * n - 605.023 * i - 78.757 * u + 37.246 * o)) + 0.055 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) - 0.054 * Math.sin(k * (8.7216 + 15894779094e-4 * n - 702.824 * i - 67.766 * u + 31.939 * o)) - 0.052 * Math.sin(k * (179.8536 + 19087954705e-4 * n + 359.881 * i + 57.39 * u - 27.189 * o)) - 0.05 * Math.sin(k * (98.7948 + 635080.1741 * n - 882.765 * i - 96.461 * u + 45.533 * o)) - 0.049 * Math.sin(k * (128.6604 - 95795.2683 * n - 318.812 * i - 37.547 * u + 17.738 * o)) - 0.047 * Math.sin(k * (17.3544 + 425341.6552 * n - 370.57 * i - 39.946 * u + 18.854 * o)) - 0.044 * Math.sin(k * (160.4159 + 4067.2942 * n - 107.806 * i - 12.475 * u + 5.913 * o)) - 0.043 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 0.042 * Math.sin(k * (270.4555 + 11401435037e-4 * n - 578.718 * i - 57.123 * u + 26.911 * o)) - 0.042 * Math.sin(k * (132.4925 + 513197.9179 * n + 88.434 * i + 14.388 * u - 6.797 * o)) - 0.041 * Math.sin(k * (122.3573 - 668789.4043 * n - 727.594 * i - 89.441 * u + 42.274 * o)) - 0.04 * Math.sin(k * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) + 0.038 * Math.sin(k * (135.4921 + 662944.6361 * n - 668.688 * i - 71.47 * u + 33.708 * o)) - 0.037 * Math.sin(k * (242.391 - 51857.2124 * n - 460.54 * i - 54.293 * u + 25.652 * o)) + 0.036 * Math.sin(k * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) + 0.035 * Math.sin(k * (223.0943 - 255454.0489 * n - 850.164 * i - 100.124 * u + 47.302 * o)) - 0.034 * Math.sin(k * (193.2811 - 577061.4302 * n - 300.976 * i - 39.419 * u + 18.623 * o)) + 0.031 * Math.sin(k * (87.6023 - 918398.685 * n - 181.476 * i - 28.654 * u + 13.594 * o)), b = 2.4 * Math.sin(k * (103.2 + 377336.3 * n)), y = 83.353 + 4069.0137 * n - 103.238 * i - 12.492 * u + 5.263 * o + m + 1e-3 * n * b, x = -1.4979 * Math.sin(k * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) - 0.15 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) - 0.1226 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) + 0.1176 * Math.sin(k * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) - 0.0801 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) - 0.0616 * Math.sin(k * (51.6271 - 111868.8623 * n + 36.994 * i + 4.19 * u - 2.001 * o)) + 0.049 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) + 0.0409 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) + 0.0327 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 0.0324 * Math.sin(k * (46.6853 - 39870.7617 * n + 33.922 * i + 4.272 * u - 2.001 * o)) + 0.0196 * Math.sin(k * (98.3124 - 151739.624 * n + 70.916 * i + 8.462 * u - 4.001 * o)) + 0.018 * Math.sin(k * (274.1928 - 553068.6797 * n - 54.513 * i - 10.116 * u + 4.797 * o)) + 0.015 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 0.015 * Math.sin(k * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 78e-4 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) - 45e-4 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 44e-4 * Math.sin(k * (321.5076 + 14436029027e-4 * n + 21.912 * i + 13.78 * u - 6.566 * o)) - 42e-4 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) - 31e-4 * Math.sin(k * (170.9849 - 930404.9848 * n + 66.523 * i + 0.608 * u - 0.232 * o)) + 31e-4 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) + 29e-4 * Math.sin(k * (222.612 - 10422738471e-4 * n + 103.516 * i + 4.798 * u - 2.232 * o)) + 28e-4 * Math.sin(k * (184.0733 + 10024030853e-4 * n - 69.594 * i - 0.526 * u + 0.232 * o)), P = 25.9 * Math.sin(k * (125 - 1934.1 * n)) - 4.3 * Math.sin(k * (220.2 - 1935.5 * n)), _ = 0.38 * Math.sin(k * (357.5 + 35999.1 * n)), w = 125.0446 - 1934.13618 * n + 20.762 * i + 2.139 * u - 1.65 * o + x + 1e-3 * (P + _ * n), S = -0.92581 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) + 0.33262 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 0.18402 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) + 0.11007 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) - 0.06055 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 0.04741 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 0.03086 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 0.02184 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) + 0.01645 * Math.sin(k * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) + 0.01022 * Math.sin(k * (233.2295 + 926533.2733 * n - 34.136 * i + 3.705 * u - 1.769 * o)) - 756e-5 * Math.sin(k * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) - 53e-4 * Math.sin(k * (222.5657 - 441199.8173 * n - 91.506 * i - 14.307 * u + 6.797 * o)) - 496e-5 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) - 472e-5 * Math.sin(k * (297.8502 + 445267.1115 * n - 16.3 * i + 1.832 * u - 0.884 * o)) - 271e-5 * Math.sin(k * (240.6422 + 818536.1225 * n - 29.529 * i + 3.582 * u - 1.769 * o)) + 264e-5 * Math.sin(k * (132.4925 + 513197.9179 * n + 88.434 * i + 14.388 * u - 6.797 * o)) - 254e-5 * Math.sin(k * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) + 234e-5 * Math.sin(k * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) - 22e-4 * Math.sin(k * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) - 202e-5 * Math.sin(k * (355.0582 + 71998.1006 * n - 3.072 * i + 0.082 * u + 0 * o)) + 167e-5 * Math.sin(k * (328.2445 - 99862.5625 * n - 211.005 * i - 25.072 * u + 11.826 * o)) - 143e-5 * Math.sin(k * (173.5506 + 13358013346e-4 * n - 48.901 * i + 5.496 * u - 2.653 * o)) - 121e-5 * Math.sin(k * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) - 116e-5 * Math.sin(k * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) + 102e-5 * Math.sin(k * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) - 9e-4 * Math.sin(k * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 86e-5 * Math.sin(k * (338.9083 + 12678705281e-4 * n - 153.636 * i - 7.061 * u + 3.259 * o)) - 78e-5 * Math.sin(k * (111.4008 + 17810684461e-4 * n - 65.201 * i + 7.328 * u - 3.538 * o)) + 69e-5 * Math.sin(k * (323.3027 - 27864.4619 * n - 214.077 * i - 24.99 * u + 11.826 * o)) + 66e-5 * Math.sin(k * (51.6271 - 111868.8623 * n + 36.994 * i + 4.19 * u - 2.001 * o)) + 65e-5 * Math.sin(k * (38.5872 + 858602.4669 * n - 138.871 * i - 8.852 * u + 4.144 * o)) - 6e-4 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 54e-5 * Math.sin(k * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) - 52e-5 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) + 48e-5 * Math.sin(k * (8.1929 + 1403732141e-3 * n + 55.834 * i + 18.052 * u - 8.566 * o)) - 41e-5 * Math.sin(k * (46.6853 - 39870.7617 * n + 33.922 * i + 4.272 * u - 2.001 * o)) - 33e-5 * Math.sin(k * (274.1928 - 553068.6797 * n - 54.513 * i - 10.116 * u + 4.797 * o)) + 3e-4 * Math.sin(k * (160.4159 + 4067.2942 * n - 107.806 * i - 12.475 * u + 5.913 * o)), z = 3.96 * Math.sin(k * (119.7 + 131.8 * n)) + 1.96 * Math.sin(k * (125 - 1934.1 * n)), T = 0.463 * Math.sin(k * (357.5 + 35999.1 * n)) + 0.152 * Math.sin(k * (238.2 + 854535.2 * n)) - 0.071 * Math.sin(k * (27.8 + 131.8 * n)) - 0.055 * Math.sin(k * (103.2 + 377336.3 * n)) - 0.026 * Math.sin(k * (233.2 + 926533.3 * n)), q = 14 * Math.sin(k * (357.5 + 35999.1 * n)) + 5 * Math.sin(k * (238.2 + 854535.2 * n)), L = 218.31665 + 481267.88134 * n - 13.268 * i + 1.856 * u - 1.534 * o + S + 1e-3 * (z + T * n + q * i);
    return t.a = c, t.e = g, t.i = 2 * Math.asin(v), t.w = gt.normalize(k * (y - w)), t.N = gt.normalize(k * w), t.M = gt.normalize(k * (L - y)), t;
  },
  corr: function(t, n) {
    var e = gt.normalize(n.M + Math.PI), r = gt.normalize(n.w + Math.PI), a = t.M + t.w, i = a + t.N - e - r, u = -0.022234 * Math.sin(t.M - 2 * i) + // Evection
    0.011494 * Math.sin(2 * i) + // Variation
    -3246e-6 * Math.sin(e) + // Yearly Equation
    -1029e-6 * Math.sin(2 * t.M - 2 * i) + -994838e-9 * Math.sin(t.M - 2 * i + e) + 925025e-9 * Math.sin(t.M + 2 * i) + 802851e-9 * Math.sin(2 * i - e) + 715585e-9 * Math.sin(t.M - e) + -610865e-9 * Math.sin(i) + -541052e-9 * Math.sin(t.M + e) + -261799e-9 * Math.sin(2 * a - 2 * i) + 191986e-9 * Math.sin(t.M - 4 * i);
    t.ra += u;
    var o = -3019e-6 * Math.sin(a - 2 * i) + -959931e-9 * Math.sin(t.M - a - 2 * i) + -802851e-9 * Math.sin(t.M + a - 2 * i) + 575958e-9 * Math.sin(a + 2 * i) + 296706e-9 * Math.sin(2 * t.M + a);
    return t.dec += o, t.age = gt.normalize(t.l - n.l + Math.PI), t.phase = 0.5 * (1 - Math.cos(t.age)), t;
  }
};
const kn = Math.PI / 180;
function va(t) {
  if (t) {
    var n = t.split(".");
    if (!(n.length < 1) && (n = n[0].split("-"), n[0] = n[0].replace(/\D/g, ""), !!n[0]))
      return n[1] = n[1] ? n[1].replace(/\D/g, "") : "1", n[2] = n[2] ? n[2].replace(/\D/g, "") : "1", new Date(Date.UTC(n[0], n[1] - 1, n[2]));
  }
}
const gt = {
  sinh: function(t) {
    return (Math.pow(Math.E, t) - Math.pow(Math.E, -t)) / 2;
  },
  cosh: function(t) {
    return (Math.pow(Math.E, t) + Math.pow(Math.E, -t)) / 2;
  },
  tanh: function(t) {
    return 2 / (1 + Math.exp(-2 * t)) - 1;
  },
  asinh: function(t) {
    return Math.log(t + Math.sqrt(t * t + 1));
  },
  acosh: function(t) {
    return Math.log(t + Math.sqrt(t * t - 1));
  },
  normalize0: function(t) {
    return (t + Math.PI * 3) % (Math.PI * 2) - Math.PI;
  },
  normalize: function(t) {
    return (t + Math.PI * 2) % (Math.PI * 2);
  },
  cartesian: function(t) {
    const n = t[0], e = Math.PI / 2 - t[1], r = t[2];
    return { x: r * Math.sin(e) * Math.cos(n), y: r * Math.sin(e) * Math.sin(n), z: r * Math.cos(e) };
  },
  spherical: function(t) {
    const n = Math.sqrt(t.x * t.x + t.y * t.y + t.z * t.z), e = Math.atan(t.y / t.x), r = Math.acos(t.z / n);
    return [e / kn, r / kn, n];
  },
  distance: function(t, n) {
    return Math.acos(Math.sin(t[1]) * Math.sin(n[1]) + Math.cos(t[1]) * Math.cos(n[1]) * Math.cos(t[0] - n[0]));
  }
}, hs = {
  sol: 2959122082855911e-19,
  // AU^3/d^2
  mer: 164468599544771,
  //km^3/d^2
  ven: 2425056445892137,
  ter: 2975536307796296,
  lun: 36599199229256,
  mar: 319711652803400,
  cer: 467549107200,
  ves: 129071530155,
  jup: 945905718740635e3,
  sat: 283224952705891e3,
  ura: 43256077238632300,
  nep: 51034401552155700,
  plu: 7327611364884,
  eri: 827117568e4
}, gs = {
  sol: "☉",
  mer: "☿",
  ven: "♀",
  ter: "⊕",
  lun: "●",
  mar: "♂",
  cer: "⚳",
  ves: "⚶",
  jup: "♃",
  sat: "♄",
  ura: "♅",
  nep: "♆",
  plu: "♇",
  eri: "⚪"
}, Qe = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], zc = function() {
  var t = hs.sol, n = "sol", e = {}, r = {}, a, i, u;
  function o(_) {
    return s(_), a === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, o) : (l(), o);
  }
  var s = function(_) {
    var w, S = r.ephemeris = {};
    _ && (_ instanceof Date ? w = new Date(_.valueOf()) : w = va(_)), w || (w = /* @__PURE__ */ new Date()), S.jd = y(w), w = va(e.ep), w || (w = va("2000-01-01")), S.jd0 = y(w), S.d = S.jd - S.jd0, S.cy = S.d / 36525;
  }, l = function() {
    var _, w = r.ephemeris;
    if (a === "lun") {
      if (w = x(w), !w)
        return;
    } else {
      for (var S = 0; S < Qe.length; S++)
        _ = Qe[S], _ in e && ("d" + _ in e ? w[_] = e[_] + e["d" + _] * w.cy : _ in e && (w[_] = e[_]));
      "M" in w && !("dM" in w) && "n" in w && (w.M += w.n * w.d);
    }
    g(), h(), m();
  };
  o.cartesian = function() {
    return r;
  }, o.spherical = function() {
    return b(), r;
  }, o.equatorial = function(_) {
    return d(_), r;
  }, o.transpose = function() {
    return M(), r;
  }, o.elements = function(_) {
    var w;
    if (!arguments.length || arguments[0] === void 0)
      return o;
    for (var S = 0; S < Qe.length; S++)
      w = Qe[S], w in _ && (e[w] = _[w], w === "a" || w === "e" ? e[w] *= 1 : w !== "ref" && w !== "ep" && (e[w] *= kn), "d" + w in _ && (w = "d" + w, e[w] = _[w], w === "da" || w === "de" ? e[w] *= 1 : e[w] *= kn));
    return o;
  }, o.params = function(_) {
    if (!arguments.length)
      return o;
    for (var w in _)
      w in _ && _[w] !== "elements" && (r[w] = _[w]);
    return o;
  }, o.parentBody = function(_) {
    return arguments.length ? (n = _, t = hs[n], o) : n;
  }, o.id = function(_) {
    return arguments.length ? (a = _, u = gs[_], o) : a;
  }, o.Name = function(_) {
    return arguments.length ? (i = _, o) : i;
  }, o.symbol = function(_) {
    return arguments.length ? (u = gs[_], o) : u;
  };
  function c(_, w) {
    for (var S = w > 1 ? _ * _ : -_ * _, z = w * S * _ / 6, T = (1 - w) * _ - z, q = 4; Math.abs(z) > 1e-15; )
      z *= S / (q * (q + 1)), T -= z, q += 2;
    return T;
  }
  function f() {
    var _ = r.ephemeris, w, S, z, T, q = _.e, L = _.M, R = 1e-8, A = 0, D = 1.9, C = !1, N = 0;
    if (!L)
      return 0;
    if (q < 1 && ((L < -Math.PI || L > Math.PI) && (T = gt.normalize0(L), A = L - T, L = T), q < 0.9)) {
      w = Math.atan2(Math.sin(L), Math.cos(L) - q);
      do
        S = (w - q * Math.sin(w) - L) / (1 - q * Math.cos(w)), w -= S;
      while (Math.abs(S) > R);
      return w;
    }
    if (L < 0 && (L = -L, C = !0), w = L, R = R * Math.abs(1 - q), R < 1e-15 && (R = 1e-15), (q > 0.8 && L < Math.PI / 3 || q > 1) && (z = L / Math.abs(1 - q), z * z > 6 * Math.abs(1 - q) && (L < Math.PI ? z = Math.pow(6 * L, 1 / 3) : z = gt.asinh(L / q)), w = z), q > 1 && L > 4 && (w = Math.log(L)), q < 1)
      for (; Math.abs(D) > R; )
        N++ > 8 ? S = c(w, q) - L : S = w - q * Math.sin(w) - L, D = -S / (1 - q * Math.cos(w)), w += D;
    else
      for (; Math.abs(D) > R; )
        N++ > 7 ? S = -c(w, q) - L : S = q * gt.sinh(w) - w - L, D = -S / (q * gt.cosh(w) - 1), w += D;
    return C ? A - w : A + w;
  }
  function h() {
    var _, w, S, z, T, q = r.ephemeris;
    q.e === 1 ? (T = q.jd0 - q.T, z = q.w0 * T * 0.5, w = Math.pow(z + Math.sqrt(z * z + 1), 1 / 3), q.v = 2 * Math.atan(w - 1 / w)) : (q.E = f(), q.e > 1 ? (_ = q.e - gt.cosh(q.E), w = gt.sinh(q.E)) : (_ = Math.cos(q.E) - q.e, w = Math.sin(q.E)), w *= Math.sqrt(Math.abs(1 - q.e * q.e)), q.v = Math.atan2(w, _)), S = q.q * (1 + q.e), q.r = S / (1 + q.e * Math.cos(q.v));
  }
  function g() {
    var _ = r.ephemeris;
    _.hasOwnProperty("w") || (_.w = _.W - _.N), _.hasOwnProperty("M") || (_.M = _.L - _.W), _.e < 1 && (_.M = gt.normalize0(_.M)), _.P = Math.PI * 2 * Math.sqrt(Math.pow(_.a, 3) / t) / 365.25, _.T = _.jd0 - _.M / (Math.PI / 2) / _.P, _.e !== 1 ? (_.q = _.a * (1 - _.e), _.t0 = _.a * Math.sqrt(Math.abs(_.a) / t)) : (_.w0 = 3 / Math.sqrt(2) / (_.q * Math.sqrt(_.q / t)), _.a = 0, _.t0 = 0), _.am = Math.sqrt(t * _.q * (1 + _.e));
  }
  function M() {
    var _ = r.ephemeris;
    if (!_.ref || _.ref === "ecl") {
      _.tx = _.x, _.ty = _.y, _.tz = _.z;
      return;
    }
    _.lecl, Math.PI / 2 - _.becl;
    var w = gt.cartesian([_.tl, _.tb, _.r]);
    _.tx = w.x, _.ty = w.y, _.tz = w.z;
  }
  function d(_) {
    let w = r.ephemeris, S = _.ephemeris, z = (23.439292 - 0.0130042 * w.cy - 1667e-10 * w.cy * w.cy + 5028e-10 * w.cy * w.cy * w.cy) * kn, T = Math.sin(z), q = Math.cos(z);
    var L = a === "lun" ? { x: 0, y: 0, z: 0 } : { x: S.x, y: S.y, z: S.z };
    w.xeq = w.x - L.x, w.yeq = (w.y - L.y) * q - (w.z - L.z) * T, w.zeq = (w.y - L.y) * T + (w.z - L.z) * q, w.ra = gt.normalize(Math.atan2(w.yeq, w.xeq)), w.dec = Math.atan2(w.zeq, Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq)), a === "lun" && (w = P(w, S)), w.pos = [w.ra / kn, w.dec / kn], w.rt = Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq + w.zeq * w.zeq), a !== "sol" && (w.mag = v());
  }
  function v() {
    var _ = r.ephemeris, w = _.r, S = _.rt, z = Math.acos((w * w + S * S - 1) / (2 * w * S)), T = 0.666 * ((1 - z / Math.PI) * Math.cos(z) + 1 / Math.PI * Math.sin(z)), q = r.H * 1 + 5 * Math.log(w * S) * Math.LOG10E - 2.5 * Math.log(T) * Math.LOG10E;
    return q;
  }
  function m() {
    var _ = r.ephemeris, w = _.v + _.w;
    return _.x = _.r * (Math.cos(_.N) * Math.cos(w) - Math.sin(_.N) * Math.sin(w) * Math.cos(_.i)), _.y = _.r * (Math.sin(_.N) * Math.cos(w) + Math.cos(_.N) * Math.sin(w) * Math.cos(_.i)), _.z = _.r * (Math.sin(w) * Math.sin(_.i)), r;
  }
  function b() {
    var _ = r.ephemeris, w = Math.atan2(_.y, _.x), S = Math.atan2(_.z, Math.sqrt(_.x * _.x + _.y * _.y));
    return _.l = gt.normalize(w), _.b = S, r;
  }
  function y(_) {
    var w = _.getUTCFullYear(), S = _.getUTCMonth() + 1, z = _.getUTCDate(), T = (_.getUTCHours() - 12 + _.getUTCMinutes() / 60 + _.getUTCSeconds() / 3600) / 24, q = -4799;
    if (w < q)
      return -1;
    var L = Math.floor((14 - S) / 12), R = w + 4800 - L, A = S + 12 * L - 3, D = z + Math.floor((153 * A + 2) / 5) + 365 * R + Math.floor(R / 4) - Math.floor(R / 100) + Math.floor(R / 400) - 32045;
    return D + T;
  }
  function x(_) {
    if (typeof Ye < "u")
      return Ye.elements(_);
  }
  function P(_, w) {
    if (b(), typeof Ye < "u")
      return Ye.corr(_, w);
  }
  return o;
};
function vg(t) {
  var n = {
    type: "FeatureCollection",
    features: [{
      type: "Feature",
      geometry: { type: "MultiPolygon", coordinates: [] }
    }]
  }, e = t.features[0].geometry.coordinates[0];
  n.features[0].geometry.coordinates[0] = [];
  for (var r = 0; r < e.length; r++)
    n.features[0].geometry.coordinates[0][r] = e[r].slice().reverse();
  return n;
}
function mg(t, n) {
  const e = [];
  for (let r in t) {
    if (!Object.keys(t).includes(r) || n.planets.which.indexOf(r) === -1)
      continue;
    const a = zc().id(r);
    a.elements(t[r].elements[0]).params(t[r]), r !== "ter" && e.push(a);
  }
  return e;
}
function yg() {
  const t = {
    name: "Earth",
    map: "earthmapclouds.jpg",
    trajectory: !0,
    H: -3.79,
    elements: [
      {
        a: 1.00000261,
        e: 0.01671123,
        i: -1531e-8,
        L: 100.46457166,
        W: 102.93768193,
        N: 0,
        da: 562e-8,
        de: -4392e-8,
        di: -0.01294668,
        dL: 35999.37244981,
        dW: 0.32327364,
        dN: 0,
        ep: "2000-01-01"
      }
    ],
    id: "ter"
  }, n = zc().id("ter");
  return n.elements(t.elements[0]).params(t), n;
}
const _g = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((t) => t * on),
  "inverse ecliptic": [90, 23.4393, -90].map((t) => t * on),
  galactic: [-167.1405, 62.8717, 122.9319].map((t) => t * on),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((t) => t * on),
  supergalactic: [283.7542, 74.2911, 26.4504].map((t) => t * on),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((t) => t * on)
}, wg = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function bg(t, n) {
  if (!n)
    return t;
  var e, r, a;
  const i = 1e-5;
  let u = t[0];
  u < 0 && (u += Math.PI * 2);
  let o = t[1];
  u -= n[0];
  let s = n[1], l = n[2];
  e = Math.sin(o) * Math.sin(s) - Math.cos(o) * Math.cos(s) * Math.cos(u), Math.abs(e) < i && (e = -Math.cos(o + s) + Math.cos(o) * Math.cos(s) * (1 - Math.cos(u))), r = -Math.cos(o) * Math.sin(u);
  let c;
  e !== 0 || r !== 0 ? c = Math.atan2(r, e) : c = u - Math.PI;
  let f = l + c;
  f > Math.PI && (f -= Math.PI * 2);
  let h;
  return u % Math.PI === 0 ? (h = o + Math.cos(u) * s, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (a = Math.sin(o) * Math.cos(s) + Math.cos(o) * Math.sin(s) * Math.cos(u), Math.abs(a) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), a < 0 && (h *= -1)) : h = Math.asin(a)), [f, h, 0];
}
function Ac(t, n) {
  return bg(t.map((e) => e * on), n).map((e) => e / on);
}
function qi(t, n) {
  return t.map((e) => Ac(e, n));
}
function ps(t, n) {
  return t.map((e) => qi(e, n));
}
function fn(t, n, e) {
  if (e === "equatorial")
    return n;
  let r = [];
  const a = _g[e];
  switch (t) {
    case "Point":
      r = Ac(n, a);
      break;
    case "LineString":
      r.push(qi(n, a));
      break;
    case "MultiLineString":
      r = ps(n, a);
      break;
    case "Polygon":
      r.push(qi(n[0], a));
      break;
    case "MultiPolygon":
      r.push(ps(n[0], a));
      break;
  }
  return r;
}
function Zt(t, n) {
  if (t !== "equatorial" && n.features) {
    const e = JSON.parse(JSON.stringify(n));
    return e.features.forEach((r) => {
      r.geometry.coordinates = fn(r.geometry.type, r.geometry.coordinates, t);
    }), e;
  }
  return n;
}
const ge = function(t) {
  return [t.rightAscension > 180 ? t.rightAscension - 360 : t.rightAscension, t.declination, 0];
}, xg = function(t, n, e) {
  const r = Xc.getJulianDay(t), a = $c.transformHorizontalToEquatorial(r, n, e);
  return ge(a);
}, Sg = function(t) {
  const n = qc(fg, t || {});
  return {
    date: /* @__PURE__ */ new Date(),
    location: { latitude: 0, longitude: 0 },
    zenith: [0, 0, 0],
    config: n,
    parentElement: null,
    projection: null,
    ready: !1,
    setup: {
      scale: 1,
      pixelRatio: 1,
      container: { w: 0, h: 0 },
      canvas: { w: 0, h: 0, top: 0, left: 0 },
      zoom: { extent: K1, level: J1 }
    },
    dataLoader: Mg(n.dataurl),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    drawComponents: {},
    customData: kc,
    start: () => null,
    updateConfig: () => null,
    updateSizes: () => null,
    redraw: () => null,
    zoomBy: () => null,
    zoomTo: () => null,
    centerCoordinates: () => null,
    setLocation: () => null,
    setDate: () => null,
    addCustomPoints: () => null,
    clearCustomPoints: () => null,
    addCustomLines: () => null,
    clearCustomLines: () => null,
    clearAllCustomData: () => null
  };
};
function kg(t) {
  t.parentElement = "#onekiloparsec-skymaps-js", t.canvas = p.select(t.parentElement).append("canvas").style("position", "relative"), t.ctx = t.canvas.node().getContext("2d"), t.container = p.select(t.parentElement).append("container");
}
function qc(t, n) {
  var e, r, a, i, u, o, s, l, c, f, h, g;
  return {
    ...t,
    ...n,
    mw: {
      ...t.mw,
      ...n.mw,
      style: {
        ...t.mw.style,
        ...(e = n.mw) == null ? void 0 : e.style
      }
    },
    dsos: {
      ...t.dsos,
      ...n.dsos
    },
    stars: {
      ...t.stars,
      ...n.stars,
      style: {
        ...t.stars.style,
        ...(r = n.stars) == null ? void 0 : r.style
      }
    },
    planets: {
      ...t.planets,
      ...n.planets,
      symbolStyle: {
        ...t.planets.symbolStyle,
        ...(a = n.planets) == null ? void 0 : a.symbolStyle
      },
      nameStyle: {
        ...t.planets.nameStyle,
        ...(i = n.planets) == null ? void 0 : i.nameStyle
      }
    },
    constellations: {
      ...t.constellations,
      ...n.constellations,
      nameStyle: {
        ...t.constellations.nameStyle,
        ...(u = n.constellations) == null ? void 0 : u.nameStyle
      },
      lineStyle: {
        ...t.constellations.lineStyle,
        ...(o = n.constellations) == null ? void 0 : o.lineStyle
      },
      boundStyle: {
        ...t.constellations.boundStyle,
        ...(s = n.constellations) == null ? void 0 : s.boundStyle
      }
    },
    background: {
      ...t.background,
      ...n.background
    },
    horizon: {
      ...t.horizon,
      ...n.horizon
    },
    daylight: {
      ...t.daylight,
      ...n.daylight
    },
    lines: {
      ...t.lines,
      ...n.lines,
      graticule: {
        ...t.lines.graticule,
        ...(l = n.lines) == null ? void 0 : l.graticule
      },
      equatorial: {
        ...t.lines.equatorial,
        ...(c = n.lines) == null ? void 0 : c.equatorial
      },
      ecliptic: {
        ...t.lines.ecliptic,
        ...(f = n.lines) == null ? void 0 : f.ecliptic
      },
      galactic: {
        ...t.lines.galactic,
        ...(h = n.lines) == null ? void 0 : h.galactic
      },
      supergalactic: {
        ...t.lines.supergalactic,
        ...(g = n.lines) == null ? void 0 : g.supergalactic
      }
    }
  };
}
function ma(t, n) {
  return Math.round(Math.pow(10, n) * t) / Math.pow(10, n);
}
function zr(t) {
  if (t === null || t.length <= 0)
    return [0, 0, 0];
  const n = [0, 0, 0];
  return t[2] || (t[2] = 0), [n[0] - t[0], n[1] - t[1], n[2] + t[2]];
}
function Pg(t, n) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return t = (t * r + e) % e, n = (n * r + e) % e, Math.abs(t - n) > Math.PI && (t > n ? t = t - e : n > t && (n = n - e)), p.interpolateNumber(t / r, n / r);
}
function Eg(t, n) {
  const e = fn("Point", ge(t), n);
  return e[2] = 0, e;
}
function zg(t, n, e, r) {
  const a = fn("Point", xg(n, t, e), r);
  return a[2] = 0, a;
}
function Ar(t, n, e) {
  const r = zg({ altitude: 90, azimuth: 0 }, t, n, e);
  return r[2] = 0, r;
}
function Ag(t) {
  const n = -t[1];
  let e = t[0] + 180;
  return e > 180 && (e -= 360), [e, n - 1e-3];
}
function Ot(t, n) {
  for (let e of n)
    t.container.selectAll(t.parentElement + " ." + e).remove();
}
function qg(t) {
  Ot(t, ["graticule", "graticule_lon", "graticule_lat"]);
}
function Ng(t) {
  Ot(t, Object.keys(t.config.lines).filter((n) => n !== "graticule"));
}
function Tg(t) {
  Ot(t, ["mw", "mwbg"]);
}
function Lg(t) {
  Ot(t, ["constname"]);
}
function Dg(t) {
  Ot(t, ["boundaryline"]);
}
function Cg(t) {
  Ot(t, ["constline"]);
}
function Rg(t) {
  Ot(t, ["star"]);
}
function Ig(t) {
  Ot(t, ["dso"]);
}
function jg(t) {
  Ot(t, ["planet"]);
}
const Nc = function() {
  let t = p.functor("circle"), n = p.functor(64), e = p.functor(Math.PI);
  p.functor("#fff");
  let r = p.functor("");
  p.functor([2, 2]);
  let a = null;
  const i = {
    circle: function(o) {
      const l = Math.sqrt(n()) / 2;
      return o.arc(a[0], a[1], l, 0, 2 * Math.PI), o.closePath(), l;
    },
    square: function(o) {
      const l = Math.sqrt(n()) / 1.7;
      return o.moveTo(a[0] - l, a[1] - l), o.lineTo(a[0] + l, a[1] - l), o.lineTo(a[0] + l, a[1] + l), o.lineTo(a[0] - l, a[1] + l), o.closePath(), l;
    },
    diamond: function(o) {
      const l = Math.sqrt(n()) / 1.5;
      return o.moveTo(a[0], a[1] - l), o.lineTo(a[0] + l, a[1]), o.lineTo(a[0], a[1] + l), o.lineTo(a[0] - l, a[1]), o.closePath(), l;
    },
    triangle: function(o) {
      const l = Math.sqrt(n()) / Math.sqrt(3);
      return o.moveTo(a[0], a[1] - l), o.lineTo(a[0] + l, a[1] + l), o.lineTo(a[0] - l, a[1] + l), o.closePath(), l;
    },
    ellipse: function(o) {
      const l = Math.sqrt(n()) / 2;
      return o.save(), o.translate(a[0], a[1]), o.scale(1.6, 0.8), o.beginPath(), o.arc(0, 0, l, 0, 2 * Math.PI), o.closePath(), o.restore(), l;
    },
    marker: function(o) {
      const l = Math.sqrt(n()) / 2;
      return o.moveTo(a[0], a[1] - l), o.lineTo(a[0], a[1] + l), o.moveTo(a[0] - l, a[1]), o.lineTo(a[0] + l, a[1]), o.closePath(), l;
    },
    "cross-circle": function(o) {
      const s = Math.sqrt(n()), l = s / 2;
      return o.moveTo(a[0], a[1] - s), o.lineTo(a[0], a[1] + s), o.moveTo(a[0] - s, a[1]), o.lineTo(a[0] + s, a[1]), o.stroke(), o.beginPath(), o.moveTo(a[0], a[1]), o.arc(a[0], a[1], l, 0, 2 * Math.PI), o.closePath(), l;
    },
    "stroke-circle": function(o) {
      const s = Math.sqrt(n()), l = s / 2;
      return o.moveTo(a[0], a[1] - s), o.lineTo(a[0], a[1] + s), o.stroke(), o.beginPath(), o.moveTo(a[0], a[1]), o.arc(a[0], a[1], l, 0, 2 * Math.PI), o.closePath(), l;
    },
    crescent: function(o) {
      const l = Math.sqrt(n()) / 2, c = e(), f = 0.5 * (1 - Math.cos(c)), h = 1.6 * Math.abs(f - 0.5) + 0.01, g = c > Math.PI, M = Math.abs(f) > 0.5 ? g : !g, d = o.fillStyle, v = f < 0.157 ? "#669" : "#557";
      return o.save(), o.fillStyle = v, o.beginPath(), o.moveTo(a[0], a[1]), o.arc(a[0], a[1], l, 0, 2 * Math.PI), o.closePath(), o.fill(), o.fillStyle = d, o.beginPath(), o.moveTo(a[0], a[1]), o.arc(a[0], a[1], l, -Math.PI / 2, Math.PI / 2, g), o.scale(h, 1), o.arc(a[0] / h, a[1], l, Math.PI / 2, -Math.PI / 2, M), o.closePath(), o.fill(), o.restore(), l;
    }
  };
  function u(o) {
    i[t()](o);
  }
  return u.type = function(o) {
    return arguments.length ? (t = p.functor(o), u) : t;
  }, u.size = function(o) {
    return arguments.length ? (n = p.functor(o), u) : n;
  }, u.age = function(o) {
    return arguments.length ? (e = p.functor(o), u) : e;
  }, u.text = function(o) {
    return arguments.length ? (r = p.functor(o), u) : r;
  }, u.position = function(o) {
    if (arguments.length)
      return a = o, u;
  }, u;
}, ya = Math.PI / 180;
function Og(t, n) {
  var e = (n[0] - t[0]) * ya, r = t[1] * ya, a = n[1] * ya, i = Math.sin(e), u = Math.cos(e), o = Math.sin(r), s = Math.cos(r), l = Math.sin(a), c = Math.cos(a), f = c * i, h = s * l - o * c * u;
  return Math.atan2(Math.sqrt(f * f + h * h), o * l + s * c * u);
}
function Qt(t, n) {
  return t.projection.clip && Og(t.config.center, n) > Math.PI / 2 ? 0 : 1;
}
function mn(t, n) {
  t.ctx.fillStyle = n.fill || null, t.ctx.strokeStyle = n.stroke || null, t.ctx.lineWidth = n.width || null, t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font || null, "dash" in n ? t.ctx.setLineDash(n.dash) : t.ctx.setLineDash([]), t.ctx.beginPath();
}
function $t(t, n) {
  t.ctx.fillStyle = n.fill, t.ctx.textAlign = n.align || "left", t.ctx.textBaseline = n.baseline || "bottom", t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font;
}
function Tc(t, n, e) {
  n = n || 1, t.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[n - 1] : e.fill, t.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[n - 1] : e.stroke, t.ctx.lineWidth = Array.isArray(e.width) ? e.width[n - 1] : e.width, t.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[n - 1] : e.opacity, t.ctx.font = Array.isArray(e.font) ? e.font[n - 1] : e.font, "dash" in e ? t.ctx.setLineDash(e.dash) : t.ctx.setLineDash([]), t.ctx.textAlign = e.align || "left", t.ctx.textBaseline = e.baseline || "bottom", t.ctx.beginPath();
}
function Fg(t, n, e) {
  var r, a, i, u, o = 1.36, s = 1.885;
  if (n > s) {
    t.ctx.fillStyle = "transparent", t.ctx.globalAlpha = 0;
    return;
  }
  n <= o ? (a = "#daf1fa", i = "#93d7f0", u = "#57c0e8", r = -(o - n) / 10) : (r = (n - o) / (s - o), a = p.interpolateLab("#daf1fa", "#e8c866")(r), i = p.interpolateLab("#93c7d0", "#ff854a")(r), u = p.interpolateLab("#57b0c8", "#6caae2")(r));
  var l = t.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  l.addColorStop(0, a), l.addColorStop(0.2 + 0.4 * r, i), l.addColorStop(1, u), t.ctx.fillStyle = l, t.ctx.globalAlpha = 0.9 * (1 - Gg(r, 1.4));
}
function Gg(t, n) {
  return (Math.pow(Math.E, t * n) - 1) / (Math.pow(Math.E, n) - 1);
}
function ds(t, n, e) {
  return n.mag === 999 && Math.sqrt(parseInt(n.dim)) > e || n.mag !== 999 && n.mag <= e;
}
function Ug(t, n, e) {
  const r = Bg(t, n) || 9, a = Hg(t, n.type);
  return Nc().type(a).size(r).position(e)(t.ctx), Math.sqrt(r) / 2;
}
function Hg(t, n) {
  return !n || !(n in t.config.dsos.symbols) ? "circle" : t.config.dsos.symbols[n].shape;
}
function Bg(t, n) {
  return !n.mag || n.mag === 999 ? Math.pow(parseInt(n.dim) * t.drawParams.dsobase * t.drawParams.adapt / 7, 0.5) : Math.pow(2 * t.drawParams.dsobase * t.drawParams.adapt - n.mag, t.drawParams.dsoexp);
}
function Yg(t, n) {
  const e = t.config.dsos.namesType, r = n.id, a = n.properties;
  return e === "desig" || !(r in t.dataLoader.data.dsonames) ? a.desig : e in t.dataLoader.data.dsonames[r] ? t.dataLoader.data.dsonames[r][e] : a.desig;
}
function Qg(t, n) {
  const e = t.dataLoader.data.starnames[n];
  return e ? e[t.config.stars.designationType] : "";
}
function Vg(t, n) {
  const e = t.config.stars.propernameType, r = t.dataLoader.data.starnames[n];
  return r ? e in r ? r[e] : r : "";
}
function Zg(t, n) {
  if (n.mag === null)
    return 0.1;
  var e = t.config.stars.size * t.drawParams.adapt * Math.exp(t.config.stars.exponent * (n.mag + 2));
  return Math.max(e, 0.1);
}
function Wg(t, n) {
  var e = n.bv;
  return !t.config.stars.colors || isNaN(e) ? t.config.stars.style.fill : tg(e);
}
function Xg(t, n) {
  return n.properties[t.config.constellations.namesType] || "";
}
function $g(t, n) {
  var e = n.mag;
  if (e === null)
    return 2;
  var r = 4 * t.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function Kg(t, n) {
  const e = Math.round(t.drawParams.adapt * parseFloat(n.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return n.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function Ms(t, n, e) {
  let r = e.split(""), a = "center", i = "middle";
  for (let u = r.length - 1; u >= 0; u--)
    switch (r[u]) {
      case "N":
        i = "bottom";
        break;
      case "S":
        i = "top";
        break;
      case "E":
        a = "left", n[0] += 2;
        break;
      case "W":
        a = "right", n[0] -= 2;
        break;
    }
  return t.ctx.textAlign = a, t.ctx.textBaseline = i, n;
}
function vs(t, n, e) {
  if (!n)
    return [];
  Array.isArray(n) || (n = [n]);
  let r = [];
  for (var a = 0; a < n.length; a++)
    switch (n[a]) {
      case "center":
        t === "lat" ? r = r.concat(an(t, e.center[0], "N", e.transform)) : r = r.concat(an(t, e.center[1], "S", e.transform));
        break;
      case "outline":
        t === "lon" ? (r = r.concat(an(t, e.center[1] - 89.99, "S", e.transform)), r = r.concat(an(t, e.center[1] + 89.99, "N", e.transform))) : (r = r.concat(an(t, e.center[0] - 179.99, "E", e.transform)), r = r.concat(an(t, e.center[0] + 179.99, "W", e.transform)));
        break;
      default:
        if (Number.isFinite(n[a])) {
          t === "lat" ? r = r.concat(an(t, n[a], "N", e.transform)) : r = r.concat(an(t, n[a], "S", e.transform));
          break;
        }
    }
  return Jg(r);
}
function Jg(t) {
  let n = [];
  for (let e = 0; e < t.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = t[e].value, r.properties.orientation = t[e].orientation, r.geometry.coordinates = t[e].coordinates, n.push(r);
  }
  return n;
}
function an(t, n, e, r) {
  var a, i, u, o, s, l = t, c = [], f = n;
  r === "equatorial" && l === "lon" && (l = "ra"), l === "ra" ? (a = 0, i = 23, u = 1) : l === "lon" ? (a = 0, i = 350, u = 10) : (a = -80, i = 80, u = 10);
  for (var h = a; h <= i; h += u) {
    var g = e;
    l === "lat" ? (s = [f, h], o = h.toString() + "°", h < 0 ? g += "S" : g += "N") : l === "ra" ? (s = [h * 15, f], o = h.toString() + "ʰ") : (s = [h, f], o = h.toString() + "°"), c.push({ coordinates: s, value: o, orientation: g });
  }
  return c;
}
function tp(t, n, e) {
  if (!t.dataLoader.origin)
    return;
  var r = t.dataLoader.origin(e).spherical();
  let a;
  return t.container.selectAll(".planet").each(function(i) {
    (n === i.id() || n === i.id) && (a = i(e).equatorial(r));
  }), a;
}
function Lc(t, n) {
  t.ctx.save();
  const e = t.mapGeoProjection.rotate();
  t.mapGeoProjection.rotate([0, 0, 0]), mn(t, t.config.background), t.container.selectAll(t.parentElement + " .outline").attr("d", t.map), n ? (t.ctx.globalAlpha = 1, t.ctx.stroke()) : t.ctx.fill(), t.mapGeoProjection.rotate(e), t.ctx.restore();
}
function qr(t) {
  Lc(t, !0);
}
function ms(t) {
  Lc(t, !1);
}
function np(t) {
  var n, e;
  (n = t.ctx) == null || n.save();
  for (let r in t.config.lines)
    t.config.lines[r].show && (mn(t, t.config.lines[r]), t.container.selectAll(t.parentElement + " ." + r).attr("d", t.map), t.ctx.stroke());
  (e = t.ctx) == null || e.restore();
}
function ys(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), "lon" in t.config.lines.graticule && ($t(t, t.config.lines.graticule.lon), t.container.selectAll(t.parentElement + " .graticule_lon").each(function(r) {
    const a = r.properties;
    if (Qt(t, r.geometry.coordinates)) {
      const i = t.mapGeoProjection(r.geometry.coordinates);
      Ms(t, i, a.orientation), t.ctx.fillText(a.value, i[0], i[1]);
    }
  })), "lat" in t.config.lines.graticule && ($t(t, t.config.lines.graticule.lat), t.container.selectAll(t.parentElement + " .graticule_lat").each(function(r) {
    const a = r.properties;
    if (Qt(t, r.geometry.coordinates)) {
      var i = t.mapGeoProjection(r.geometry.coordinates);
      Ms(t, i, a.orientation), t.ctx.fillText(a.value, i[0], i[1]);
    }
  })), (e = t.ctx) == null || e.restore();
}
function ep(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .mw").each(function(r) {
    mn(t, t.config.mw.style), t.map(r), t.ctx.fill();
  }), t.config.transform !== "supergalactic" && t.config.background.opacity > 0.95 && t.container.selectAll(t.parentElement + " .mwbg").each(function(r) {
    mn(t, t.config.background), t.map(r), t.ctx.fill();
  }), (e = t.ctx) == null || e.restore();
}
function rp(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .boundaryline").each(function(r) {
    mn(t, t.config.constellations.boundStyle), t.map(r), t.ctx.stroke();
  }), t.ctx.setLineDash([]), (e = t.ctx) == null || e.restore(), qr(t);
}
function ap(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .constline").each(function(r) {
    const a = r.properties;
    Tc(t, a.rank, t.config.constellations.lineStyle), t.map(r), t.ctx.stroke();
  }), (e = t.ctx) == null || e.restore(), qr(t);
}
function ip(t) {
  var n;
  $t(t, t.config.constellations.nameStyle), t.container.selectAll(t.parentElement + " .constname").each(function(e) {
    const r = e.properties;
    if (Qt(t, e.geometry.coordinates)) {
      Tc(t, r.rank, t.config.constellations.nameStyle);
      var a = t.mapGeoProjection(e.geometry.coordinates);
      t.ctx.fillText(Xg(t, e), a[0], a[1]);
    }
  }), (n = t.ctx) == null || n.restore();
}
function op(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), mn(t, t.config.stars.style), t.container.selectAll(t.parentElement + " .star").filter(function(r) {
    const a = r.properties;
    return Qt(t, r.geometry.coordinates) && a.mag <= t.config.stars.limit;
  }).each(function(r) {
    const a = r.properties, i = t.mapGeoProjection(r.geometry.coordinates), u = Zg(t, a);
    t.ctx.fillStyle = Wg(t, a), t.ctx.beginPath(), t.ctx.arc(i[0], i[1], u, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill(), t.dataLoader.data.starnames && (t.config.stars.designation && a.mag <= t.config.stars.designationLimit * t.drawParams.adapt && ($t(t, t.config.stars.designationStyle), t.ctx.fillText(Qg(t, r.id), i[0] + u, i[1])), t.config.stars.propername && a.mag <= t.config.stars.propernameLimit * t.drawParams.adapt && ($t(t, t.config.stars.propernameStyle), t.ctx.fillText(Vg(t, r.id), i[0] - u, i[1])));
  }), (e = t.ctx) == null || e.restore();
}
function up(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .dso").each(function(r) {
    const a = r.properties;
    if (Qt(t, r.geometry.coordinates) && ds(t, a, t.config.dsos.limit)) {
      const i = t.mapGeoProjection(r.geometry.coordinates), u = a.type;
      mn(t, t.config.dsos.colors ? t.config.dsos.symbols[u] : t.config.dsos.style);
      const o = Ug(t, a, i);
      "stroke" in t.config.dsos.symbols[u] ? t.ctx.stroke() : t.ctx.fill(), t.config.dsos.names && ds(t, a, t.config.dsos.nameLimit * t.drawParams.adapt) && ($t(t, t.config.dsos.nameStyle), t.config.dsos.colors && (t.ctx.fillStyle = t.config.dsos.symbols[u].fill), t.ctx.fillText(Yg(t, r), i[0] + o, i[1] - o));
    }
  }), (e = t.ctx) == null || e.restore();
}
function sp(t) {
  var r, a;
  const n = t.date, e = t.dataLoader.origin(n).spherical();
  (r = t.ctx) == null || r.save(), t.container.selectAll(t.parentElement + " .planet").each(function(i) {
    const u = i.id();
    let o = 12 * t.drawParams.adapt;
    const s = i(n).equatorial(e), l = fn("Point", s.ephemeris.pos, t.config.transform), c = Nc();
    if (Qt(t, l)) {
      const h = t.mapGeoProjection(l), g = t.config.planets.symbols[u];
      if (t.config.planets.symbolType === "letter" ? ($t(t, t.config.planets.symbolStyle), t.ctx.fillStyle = g.fill, t.ctx.fillText(g.letter, h[0], h[1])) : u === "lun" ? ("size" in g && Number.isFinite(g.size) && (o = g.size * t.drawParams.adapt), t.ctx.fillStyle = g.fill, c.type("crescent").size(o * o).age(s.ephemeris.age).position(h)(t.ctx)) : t.config.planets.symbolType === "disk" ? (o = "size" in g && Number.isFinite(g.size) ? g.size * t.drawParams.adapt : $g(t, s.ephemeris), t.ctx.fillStyle = g.fill, c.type("circle").size(o * o).position(h)(t.ctx), t.ctx.fill()) : t.config.planets.symbolType === "symbol" && ($t(t, t.config.planets.symbolStyle), t.ctx.font = Kg(t, t.config.planets.symbolStyle.font), t.ctx.fillStyle = g.fill, t.ctx.fillText(g[t.config.planets.symbolType], h[0], h[1])), t.config.planets.names) {
        var f = s[t.config.planets.namesType];
        $t(t, t.config.planets.nameStyle), t.ctx.fillStyle = g.fill, t.ctx.fillText(f, h[0] - o / 2, h[1] + o / 2);
      }
    }
  }), (a = t.ctx) == null || a.restore();
}
function lp(t) {
  if (t.date && t.location && t.drawComponents.horizon) {
    const n = Ag(Ar(t.date, t.location, t.config.transform));
    t.drawComponents.horizon.origin(n), t.ctx.save(), mn(t, t.config.horizon), t.container.selectAll(t.parentElement + " .horizon").datum(t.drawComponents.horizon).attr("d", t.map), t.ctx.fill(), t.config.horizon.stroke && t.ctx.stroke(), t.ctx.restore();
  }
}
function cp(t) {
  if (t.date && t.location && t.drawComponents.daylight) {
    var n = tp(t, "sol", t.date);
    if (n) {
      let e = Ar(t.date, t.location, t.config.transform), r = n.ephemeris.pos, a = p.geo.distance(e, r), i = t.mapGeoProjection(r);
      t.drawComponents.daylight.origin(r), t.ctx.save(), Fg(t, a, i), t.container.selectAll(t.parentElement + " .daylight").datum(t.drawComponents.daylight).attr("d", t.map), t.ctx.fill(), t.ctx.fillStyle = "#fff", Qt(t, r) && (t.ctx.beginPath(), t.ctx.arc(i[0], i[1], 6, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill()), t.ctx.restore();
    }
  }
}
function Dc(t) {
  const n = t.mapGeoProjection.rotate();
  t.config.center = [-n[0], -n[1], n[2]];
  const e = t.setup.container.w, r = t.setup.zoom.level, a = t.projection.scale * e / 1024 * r;
  t.drawParams = {
    adapt: t.config.adaptable ? Math.sqrt(t.mapGeoProjection.scale() / a) : 1,
    starbase: t.config.stars.size,
    starexp: t.config.stars.exponent,
    dsobase: t.config.dsos.size || t.config.stars.size,
    dsoexp: t.config.dsos.exponent || t.config.stars.exponent
  };
}
function fp(t) {
  var n;
  (n = t.ctx) == null || n.clearRect(0, 0, t.setup.canvas.w, t.setup.canvas.h);
}
async function _a(t) {
  if (Dc(t), t.ready || (Cc(t), Rc(t)), t.config.mw.show) {
    const n = await t.dataLoader.fetchData("mw"), e = Zt(t.config.transform, n);
    gp(t, e);
  } else
    Tg(t);
  if (t.config.lines.graticule.show ? Ic(t) : qg(t), Ng(t), hp(t), t.config.constellations.bounds) {
    const n = await t.dataLoader.fetchData("constellations.borders"), e = Zt(t.config.transform, n);
    dp(t, e);
  } else
    Dg(t);
  if (t.config.constellations.lines) {
    const n = await t.dataLoader.fetchData("constellations.lines"), e = Zt(t.config.transform, n);
    Mp(t, e);
  } else
    Cg(t);
  if (t.config.constellations.names) {
    const n = await t.dataLoader.fetchData("constellations"), e = Zt(t.config.transform, n);
    pp(t, e);
  } else
    Lg(t);
  if (t.config.stars.show) {
    const n = await t.dataLoader.fetchData(t.config.stars.data), e = Zt(t.config.transform, n);
    vp(t, e), await t.dataLoader.fetchData("starnames");
  } else
    Rg(t);
  if (t.config.dsos.show) {
    const n = await t.dataLoader.fetchData("dsos.bright"), e = Zt(t.config.transform, n);
    mp(t, e), await t.dataLoader.fetchData("dsonames");
  } else
    Ig(t);
  if (jg(t), t.dataLoader.origin = yg(), t.config.planets.show) {
    const n = await t.dataLoader.fetchData("planets"), e = Zt(t.config.transform, n), r = mg(e, t.config);
    yp(t, r);
  }
}
function Cc(t) {
  const n = t.config.transform === "equatorial" ? [15, 10] : [10, 10];
  t.drawComponents.graticule = p.geo.graticule().minorStep(n), t.container.selectAll(t.parentElement + " .outline").empty() && t.container.append("path").datum(t.drawComponents.graticule.outline).attr("class", "outline");
}
function Rc(t) {
  t.container.selectAll(t.parentElement + " .horizon").empty() && (t.drawComponents.horizon = p.geo.circle().angle([90]), t.container.append("path").datum(t.drawComponents.horizon).attr("class", "horizon")), t.container.selectAll(t.parentElement + " .daylight").empty() && (t.drawComponents.daylight = p.geo.circle().angle([179.9]), t.container.append("path").datum(t.drawComponents.daylight).attr("class", "daylight"));
}
function Ic(t) {
  t.container.selectAll(t.parentElement + " .graticule").empty() && Object.keys(t.config.lines).includes("graticule") && t.config.lines.graticule.show && (t.container.append("path").datum(t.drawComponents.graticule).attr("class", "graticule"), "lon" in t.config.lines.graticule && t.config.lines.graticule.lon.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lon").data(vs("lon", t.config.lines.graticule.lon.pos, t.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in t.config.lines.graticule && t.config.lines.graticule.lat.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lat").data(vs("lat", t.config.lines.graticule.lat.pos, t.config)).enter().append("path").attr("class", "graticule_lat"));
}
function hp(t) {
  for (let n in t.config.lines)
    n !== "graticule" && t.container.selectAll(t.parentElement + " ." + n).empty() && t.container.append("path").datum(p.geo.circle().angle([90]).origin(fn("Point", wg[n], t.config.transform))).attr("class", n);
}
function gp(t, n) {
  if (t.container.selectAll(t.parentElement + " .mw").empty() && t.container.selectAll(t.parentElement + " .mway").data(n.features).enter().append("path").attr("class", "mw"), t.container.selectAll(t.parentElement + " .mwbg").empty()) {
    const e = vg(n);
    t.container.selectAll(t.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function pp(t, n) {
  t.container.selectAll(t.parentElement + " .constname").empty() && t.container.selectAll(t.parentElement + " .constnames").data(n.features).enter().append("text").attr("class", "constname");
}
function dp(t, n) {
  t.container.selectAll(t.parentElement + " .boundaryline").empty() && t.container.selectAll(t.parentElement + " .bounds").data(n.features).enter().append("path").attr("class", "boundaryline");
}
function Mp(t, n) {
  t.container.selectAll(t.parentElement + " .lines").empty() && t.container.selectAll(t.parentElement + " .lines").data(n.features).enter().append("path").attr("class", "constline");
}
function vp(t, n) {
  t.container.selectAll(t.parentElement + " .star").empty() && t.container.selectAll(t.parentElement + " .stars").data(n.features).enter().append("path").attr("class", "star");
}
function mp(t, n) {
  t.container.selectAll(t.parentElement + " .dso").empty() && t.container.selectAll(t.parentElement + " .dsos").data(n.features).enter().append("path").attr("class", "dso");
}
function yp(t, n) {
  t.container.selectAll(t.parentElement + " .planet").empty() && t.container.selectAll(t.parentElement + " .planets").data(n).enter().append("path").attr("class", "planet");
}
function jc(t, n, e, r) {
  t.container.selectAll(t.parentElement + " ." + e).empty() && t.container.selectAll(t.parentElement + " " + n).data(r.features).enter().append("path").attr("class", e);
}
const Oc = function(t, n, e, r, a, i, u = {}) {
  t.save(), t.strokeStyle = "black", t.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * i && (i = r / 2), a < 2 * i && (i = a / 2);
  for (const o of Object.keys(u))
    t[o] = u[o];
  t.beginPath(), t.moveTo(n + i, e), u.skipCorner === "top-right" ? t.lineTo(n + r, e) : t.arcTo(n + r, e, n + r, e + a, i), t.arcTo(n + r, e + a, n, e + a, i), t.arcTo(n, e + a, n, e, i), t.arcTo(n, e, n + r, e, i), t.closePath(), t.fill(), t.stroke(), t.restore();
}, Fc = function(t, n, e, r, a = {}) {
  t.save(), t.textAlign = "center";
  for (const i of Object.keys(a))
    t[i] = a[i];
  t.fillText(r, n, e), t.restore();
};
function _p(t) {
  var i, u;
  Ot(t, ["custompoints"]);
  const n = Zt(t.config.transform, t.customData.points || []);
  jc(t, ".cpoints", "custompoints", n);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { fillStyle: "white", strokeStyle: "white" }, a = { textAlign: "center", fillStyle: "black" };
  (i = t.ctx) == null || i.save(), t.container.selectAll(t.parentElement + " .custompoints").each(function(o) {
    if (Qt(t, o.geometry.coordinates)) {
      const s = o.properties, l = { ...e, ...s.style };
      for (const M of Object.keys(l))
        t.ctx[M] = l[M];
      const c = t.mapGeoProjection(o.geometry.coordinates);
      t.ctx.beginPath(), t.ctx.arc(c[0], c[1], s.dim || 3, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill();
      const f = -12;
      t.ctx.beginPath(), t.ctx.moveTo(c[0], c[1]), t.ctx.lineTo(c[0], c[1] + f), t.ctx.stroke();
      const [h, g] = [t.ctx.measureText(s.name).width + 4, 14];
      Oc(t.ctx, c[0] - h / 2 - 4, c[1] + f - 10, h + 8, g, 3, r), Fc(t.ctx, c[0], c[1] + g - 14 + f, s.name, a);
    }
  }), (u = t.ctx) == null || u.restore();
}
function wp(t) {
  var a, i;
  Ot(t, ["customlines"]);
  const n = Zt(t.config.transform, t.customData.lines || []);
  jc(t, ".clines", "customlines", n);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { textAlign: "center", fillStyle: "black" };
  (a = t.ctx) == null || a.save(), t.container.selectAll(t.parentElement + " .customlines").each(function(u) {
    t.ctx.beginPath();
    const o = u.properties, s = { ...e, ...o.style };
    for (const h of Object.keys(s))
      t.ctx[h] = s[h];
    u.geometry.coordinates.forEach((h) => {
      h.forEach((g, M) => {
        if (Qt(t, g)) {
          const d = t.mapGeoProjection(g);
          M === 0 ? t.ctx.moveTo(d[0], d[1]) : t.ctx.lineTo(d[0], d[1]);
        }
      });
    }), t.ctx.stroke();
    const c = { ...e, ...o.style };
    for (const h of Object.keys(c))
      t.ctx[h] = c[h];
    const f = -12;
    o.labels.forEach((h) => {
      if (Qt(t, h.coordinates)) {
        const g = t.mapGeoProjection(h.coordinates);
        t.ctx.beginPath(), t.ctx.moveTo(g[0], g[1]), t.ctx.lineTo(g[0] + f, g[1]), t.ctx.stroke();
        const [M, d] = [t.ctx.measureText(h.text).width + 4, 14];
        Oc(t.ctx, g[0] - M - 10 + f, g[1] - 10, M + 8, d, 3, { strokeStyle: "white" }), Fc(t.ctx, g[0] - M / 2 - 4 + f, g[1] + d - 14, h.text, r);
      }
    });
  }), (i = t.ctx) == null || i.restore();
}
function bp(t, n) {
  let e, r;
  return n !== null ? e = p.geo[t].raw(n) : e = p.geo[t].raw, r = function(a, i) {
    return e(-a, i);
  }, r.invert = function(a, i) {
    try {
      const u = e.invert(a, i);
      return u[0] = u && -u[0], u;
    } catch (u) {
      console.log(u);
    }
  }, p.geo.projection(r);
}
function _s(t) {
  if (t.config.interactive && (!t.geoZoom || !t.parentElement))
    throw new Error("You must init parentElement and geoZoom first.");
  t.config.interactive ? (t.canvas.call(t.geoZoom), p.select(t.parentElement).on("dblclick", function() {
    return t.zoomBy(1.5625), !1;
  })) : t.canvas.attr("style", "cursor: default!important"), p.select(window).on("resize", () => xp(t));
}
function ws(t) {
  t.projection = ng[t.config.projection], t.mapGeoProjection = bp(t.config.projection, t.projection.arg).rotate([0, 0, 0]), t.map = p.geo.path().projection(t.mapGeoProjection).context(t.ctx), t.geoZoom = p.geo.zoom().projection(t.mapGeoProjection).on("zoom.redraw", t.redraw);
}
function bs(t) {
  let n = [];
  t.config.follow === "center" && "center" in t.config ? n = zr(t.config.center) : t.config.follow === "zenith" && (n = zr(t.zenith)), n && t.mapGeoProjection.rotate(n);
}
function Je(t) {
  const n = document.getElementById(t.config.container);
  if (!n)
    throw new Error(`A parent could not be find with ID ${t.config.container}.`);
  const { height: e, width: r } = n.getBoundingClientRect();
  t.setup.container.w = r, t.setup.container.h = e, t.setup.canvas.w = r + (t.config.background.thickness || 1.5), t.setup.canvas.h = e + (t.config.background.thickness || 1.5), t.setup.canvas.top = t.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), t.setup.canvas.left = 0, t.setup.pixelRatio = window.devicePixelRatio || 1, t.canvas.style("top", t.setup.canvas.top + "px").style("left", t.setup.canvas.left + "px").style("width", t.setup.canvas.w + "px").style("height", t.setup.canvas.h + "px").attr("width", t.setup.canvas.w * t.setup.pixelRatio).attr("height", t.setup.canvas.h * t.setup.pixelRatio), t.ctx.setTransform(t.setup.pixelRatio, 0, 0, t.setup.pixelRatio, 0, 0);
}
function tr(t) {
  t.setup.scale = (t.projection ? t.projection.scale : 1) * t.setup.container.w / 1024, t.mapGeoProjection.translate([t.setup.canvas.w / 2, t.setup.canvas.h / 2]).scale(t.setup.scale * t.setup.zoom.level).clipAngle(t.projection.clip ? 90 : null), t.geoZoom.scaleExtent([t.setup.scale * 0.5, t.setup.scale * t.setup.zoom.extent]).scale(t.setup.scale * t.setup.zoom.level);
}
function xp(t) {
  Je(t), tr(t), t.redraw();
}
function wa(t, n) {
  const e = t.config.center || [0, 0, 0], r = t.mapGeoProjection.rotate(), a = t.mapGeoProjection.scale(), i = t.config.orientationfixed;
  let u = !1;
  ma(r[1], 1) === -ma(n.center[1], 1) && (u = !0), t.config = { ...t.config, ...n };
  const o = ma(p.geo.distance(e, t.config.center), 2), s = p.geo.distance([e[2], 0], [t.config.center[2], 0]);
  if (o < cs && s < cs || !t.config.animate) {
    const M = zr(t.config.center);
    return t.mapGeoProjection.rotate(M), t.redraw(), 0;
  }
  let l = X1, c = null, f = null, h = null;
  const g = t.projection.scale * t.setup.container.w / 1024;
  return a > g * W1 ? f = p.interpolateNumber(a, g) : f = () => a, s === 0 ? h = () => r[2] : h = Pg(e[2], t.config.center[2]), o > 3.14 && (t.config.center[0] -= 0.01), t.config.orientationfixed = !1, o === 0 ? c = () => t.config.center : c = p.geo.interpolate(e, t.config.center), l = o !== 0 ? l * o : l * s, p.select({}).transition().duration(l).tween("center", function() {
    return async function(M) {
      var d = zr(c(M));
      d[2] = h(M);
      const v = M < 0.5 ? f(M) : f(1 - M);
      u && (d[1] = r[1]), t.mapGeoProjection.scale(v), t.mapGeoProjection.rotate(d), t.redraw();
    };
  }), t.config.orientationfixed = i, l;
}
function xs(t, n, e) {
  const r = t.geoZoom.scaleExtent(), a = t.mapGeoProjection.scale(), i = Math.min(Math.max(r[0], n), r[1]);
  if (!t.config.animate && !e)
    return t.mapGeoProjection.scale(i), t.geoZoom.scale(i), t.redraw(), 0;
  const u = $1 * Math.sqrt(Math.abs(1 - n / a));
  var o = p.interpolateNumber(a, i);
  return p.select({}).transition().duration(u).tween("scale", function() {
    return function(s) {
      var l = o(s);
      t.mapGeoProjection.scale(l), t.redraw();
    };
  }), u;
}
const Sp = (t) => (Bc("data-v-159fef1c"), t = t(), Yc(), t), kp = { style: { position: "relative" } }, Pp = /* @__PURE__ */ Sp(() => /* @__PURE__ */ Qc("div", {
  id: "onekiloparsec-skymaps-js",
  style: { width: "100%", height: "100%" }
}, null, -1)), Ep = {
  key: 0,
  class: "cardinal horizontal",
  style: { top: "-1px" }
}, zp = {
  key: 1,
  class: "cardinal horizontal",
  style: { bottom: "-1px", "margin-top": "auto" }
}, Ap = {
  key: 2,
  class: "cardinal vertical",
  style: { left: "-1px" }
}, qp = {
  key: 3,
  class: "cardinal vertical",
  style: { right: "-1px" }
}, Np = /* @__PURE__ */ Uc({
  __name: "Skymaps",
  props: {
    showCardinals: { type: Boolean, default: !0 }
  },
  emits: ["starting", "ready"],
  setup(t, { emit: n }) {
    const e = Sg(), r = n;
    return e.updateConfig = async function(a) {
      this.config = qc(this.config, a), "projection" in a && ws(this), "transform" in a && bs(this), "projection" in a || "transform" in a ? (tr(this), _s(this), await _a(this), Je(this)) : await _a(this);
    }, e.updateSizes = function() {
      Je(this), tr(this);
    }, e.redraw = function() {
      fp(this), Dc(this), ms(this), e.config.mw.show && ep(this), e.config.lines.graticule.show && ys(this), np(this), e.config.constellations.bounds && rp(this), e.config.constellations.lines && ap(this), e.config.constellations.names && ip(this), e.config.stars.show && op(this), e.config.dsos.show && up(this), e.config.planets.show && sp(this), _p(this), wp(this), e.config.horizon.show && lp(this), e.config.daylight.show && cp(this), qr(this);
    }, e.zoomBy = function(a) {
      !a || a === 1 || xs(this, this.mapGeoProjection.scale() * a);
    }, e.zoomTo = function(a, i = !1) {
      xs(this, a, i);
    }, e.setDate = function(a, i = !1) {
      if (this.date = a, this.config.follow === "zenith") {
        const u = Ar(this.date, this.location, this.config.transform);
        wa(this, { center: u, animate: i });
      } else
        this.redraw();
    }, e.setLocation = function(a, i, u = !1) {
      if (this.location = a || { latitude: 0, longitude: 0 }, this.date = i || this.date, e.config.follow === "zenith") {
        const o = Ar(this.date, this.location, this.config.transform);
        wa(this, { center: o, animate: u });
      } else
        this.redraw();
    }, e.centerCoordinates = function(a, i = !1) {
      const u = Eg(a, this.config.transform);
      wa(this, { center: u, animate: i });
    }, e.addCustomPoints = function(a) {
      this.customData.points.features.push(...a.map((i) => ({
        type: "Feature",
        id: i.name,
        properties: {
          name: i.name,
          dim: i.size,
          style: i.options
        },
        geometry: {
          type: "Point",
          coordinates: fn(
            "Point",
            ge(i.coordinates),
            this.config.transform
          )
        }
      })));
    }, e.clearCustomPoints = function() {
      this.customData.points.features = [];
    }, e.addCustomLines = function(a) {
      this.customData.lines.features.push(...a.map((i) => ({
        type: "Feature",
        id: i.name,
        properties: {
          labels: i.labels.map((u) => ({
            ...u,
            coordinates: fn(
              "Point",
              ge(u.coordinates),
              this.config.transform
            )
          })),
          style: i.options
        },
        geometry: {
          type: "MultiLineString",
          coordinates: [
            fn(
              "MultiLineString",
              i.coordinatesList.map(ge),
              this.config.transform
            )
          ]
        }
      })));
    }, e.clearCustomLines = function() {
      this.customData.lines.features = [];
    }, e.clearAllCustomData = function() {
      this.customData = kc;
    }, Hc(async () => {
      kg(e), ws(e), bs(e), _s(e), Je(e), tr(e), Rc(e), Cc(e), ms(e), qr(e), e.config.lines.graticule.show && (Ic(e), ys(e)), await _a(e), e.geoZoom.scale(e.mapGeoProjection.scale()), e.mapGeoProjection.scale(e.mapGeoProjection.scale()), e.redraw(), e.ready = !0, r("ready", e);
    }), (a, i) => (ne(), ee("div", kp, [
      Pp,
      a.showCardinals ? (ne(), ee("div", Ep, "N")) : xe("", !0),
      a.showCardinals ? (ne(), ee("div", zp, "S")) : xe("", !0),
      a.showCardinals ? (ne(), ee("div", Ap, "E")) : xe("", !0),
      a.showCardinals ? (ne(), ee("div", qp, "W")) : xe("", !0)
    ]));
  }
}), Tp = (t, n) => {
  const e = t.__vccOpts || t;
  for (const [r, a] of n)
    e[r] = a;
  return e;
}, Ip = /* @__PURE__ */ Tp(Np, [["__scopeId", "data-v-159fef1c"]]);
export {
  Ip as Skymaps
};
