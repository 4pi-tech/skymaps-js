import { defineComponent as jc, onMounted as Oc, openBlock as Fc, createElementBlock as Gc } from "vue";
import Uc from "axios";
import { strFromU8 as Hc, decompressSync as Bc } from "fflate";
import { DEG2RAD as on, juliandays as Yc, coordinates as Qc } from "aa-js";
var p = {
  version: "3.5.17"
}, _s = [].slice, Yt = function(t) {
  return _s.call(t);
}, dt = window.document;
function ws(t) {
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
    var we = (void 0).Element.prototype, Vc = we.setAttribute, Zc = we.setAttributeNS, ko = (void 0).CSSStyleDeclaration.prototype, Wc = ko.setProperty;
    we.setAttribute = function(n, e) {
      Vc.call(this, n, e + "");
    }, we.setAttributeNS = function(n, e, r) {
      Zc.call(this, n, e, r + "");
    }, ko.setProperty = function(n, e, r) {
      Wc.call(this, n, e + "", r);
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
  var e = -1, r = t.length, i, a;
  if (arguments.length === 1) {
    for (; ++e < r; )
      if ((a = t[e]) != null && a >= a) {
        i = a;
        break;
      }
    for (; ++e < r; )
      (a = t[e]) != null && i > a && (i = a);
  } else {
    for (; ++e < r; )
      if ((a = n.call(t, t[e], e)) != null && a >= a) {
        i = a;
        break;
      }
    for (; ++e < r; )
      (a = n.call(t, t[e], e)) != null && i > a && (i = a);
  }
  return i;
};
p.max = function(t, n) {
  var e = -1, r = t.length, i, a;
  if (arguments.length === 1) {
    for (; ++e < r; )
      if ((a = t[e]) != null && a >= a) {
        i = a;
        break;
      }
    for (; ++e < r; )
      (a = t[e]) != null && a > i && (i = a);
  } else {
    for (; ++e < r; )
      if ((a = n.call(t, t[e], e)) != null && a >= a) {
        i = a;
        break;
      }
    for (; ++e < r; )
      (a = n.call(t, t[e], e)) != null && a > i && (i = a);
  }
  return i;
};
p.extent = function(t, n) {
  var e = -1, r = t.length, i, a, u;
  if (arguments.length === 1) {
    for (; ++e < r; )
      if ((a = t[e]) != null && a >= a) {
        i = u = a;
        break;
      }
    for (; ++e < r; )
      (a = t[e]) != null && (i > a && (i = a), u < a && (u = a));
  } else {
    for (; ++e < r; )
      if ((a = n.call(t, t[e], e)) != null && a >= a) {
        i = u = a;
        break;
      }
    for (; ++e < r; )
      (a = n.call(t, t[e], e)) != null && (i > a && (i = a), u < a && (u = a));
  }
  return [i, u];
};
function An(t) {
  return t === null ? NaN : +t;
}
function Kt(t) {
  return !isNaN(t);
}
p.sum = function(t, n) {
  var e = 0, r = t.length, i, a = -1;
  if (arguments.length === 1)
    for (; ++a < r; )
      Kt(i = +t[a]) && (e += i);
  else
    for (; ++a < r; )
      Kt(i = +n.call(t, t[a], a)) && (e += i);
  return e;
};
p.mean = function(t, n) {
  var e = 0, r = t.length, i, a = -1, u = r;
  if (arguments.length === 1)
    for (; ++a < r; )
      Kt(i = An(t[a])) ? e += i : --u;
  else
    for (; ++a < r; )
      Kt(i = An(n.call(t, t[a], a))) ? e += i : --u;
  if (u)
    return e / u;
};
p.quantile = function(t, n) {
  var e = (t.length - 1) * n + 1, r = Math.floor(e), i = +t[r - 1], a = e - r;
  return a ? i + a * (t[r] - i) : i;
};
p.median = function(t, n) {
  var e = [], r = t.length, i, a = -1;
  if (arguments.length === 1)
    for (; ++a < r; )
      Kt(i = An(t[a])) && e.push(i);
  else
    for (; ++a < r; )
      Kt(i = An(n.call(t, t[a], a))) && e.push(i);
  if (e.length)
    return p.quantile(e.sort(Jn), 0.5);
};
p.variance = function(t, n) {
  var e = t.length, r = 0, i, a, u = 0, o = -1, s = 0;
  if (arguments.length === 1)
    for (; ++o < e; )
      Kt(i = An(t[o])) && (a = i - r, r += a / ++s, u += a * (i - r));
  else
    for (; ++o < e; )
      Kt(i = An(n.call(t, t[o], o))) && (a = i - r, r += a / ++s, u += a * (i - r));
  if (s > 1)
    return u / (s - 1);
};
p.deviation = function() {
  var t = p.variance.apply(this, arguments);
  return t && Math.sqrt(t);
};
function bs(t) {
  return {
    left: function(n, e, r, i) {
      for (arguments.length < 3 && (r = 0), arguments.length < 4 && (i = n.length); r < i; ) {
        var a = r + i >>> 1;
        t(n[a], e) < 0 ? r = a + 1 : i = a;
      }
      return r;
    },
    right: function(n, e, r, i) {
      for (arguments.length < 3 && (r = 0), arguments.length < 4 && (i = n.length); r < i; ) {
        var a = r + i >>> 1;
        t(n[a], e) > 0 ? i = a : r = a + 1;
      }
      return r;
    }
  };
}
var xs = bs(Jn);
p.bisectLeft = xs.left;
p.bisect = p.bisectRight = xs.right;
p.bisector = function(t) {
  return bs(t.length === 1 ? function(n, e) {
    return Jn(t(n), e);
  } : t);
};
p.shuffle = function(t, n, e) {
  (r = arguments.length) < 3 && (e = t.length, r < 2 && (n = 0));
  for (var r = e - n, i, a; r; )
    a = Math.random() * r-- | 0, i = t[r + n], t[r + n] = t[a + n], t[a + n] = i;
  return t;
};
p.permute = function(t, n) {
  for (var e = n.length, r = new Array(e); e--; )
    r[e] = t[n[e]];
  return r;
};
p.pairs = function(t) {
  for (var n = 0, e = t.length - 1, r = t[0], i = new Array(e < 0 ? 0 : e); n < e; )
    i[n] = [r, r = t[++n]];
  return i;
};
p.transpose = function(t) {
  if (!(a = t.length))
    return [];
  for (var n = -1, e = p.min(t, Xc), r = new Array(e); ++n < e; )
    for (var i = -1, a, u = r[n] = new Array(a); ++i < a; )
      u[i] = t[i][n];
  return r;
};
function Xc(t) {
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
  for (var n = t.length, e, r = -1, i = 0, a, u; ++r < n; )
    i += t[r].length;
  for (a = new Array(i); --n >= 0; )
    for (u = t[n], e = u.length; --e >= 0; )
      a[--i] = u[e];
  return a;
};
var Q = Math.abs;
p.range = function(t, n, e) {
  if (arguments.length < 3 && (e = 1, arguments.length < 2 && (n = t, t = 0)), (n - t) / e === 1 / 0)
    throw new Error("infinite range");
  var r = [], i = $c(Q(e)), a = -1, u;
  if (t *= i, n *= i, e *= i, e < 0)
    for (; (u = t + e * ++a) > n; )
      r.push(u / i);
  else
    for (; (u = t + e * ++a) < n; )
      r.push(u / i);
  return r;
};
function $c(t) {
  for (var n = 1; t * n % 1; )
    n *= 10;
  return n;
}
function Ss(t, n) {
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
    var r = -1, i = t.length, a;
    if (arguments.length === 1)
      for (; ++r < i; )
        e.set(r, t[r]);
    else
      for (; ++r < i; )
        e.set(n.call(t, a = t[r], r), a);
  } else
    for (var u in t)
      e.set(u, t[u]);
  return e;
};
function Jt() {
  this._ = /* @__PURE__ */ Object.create(null);
}
var Kc = "__proto__", ma = "\0";
Ss(Jt, {
  has: ks,
  get: function(t) {
    return this._[he(t)];
  },
  set: function(t, n) {
    return this._[he(t)] = n;
  },
  remove: Ps,
  keys: Es,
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
        key: Ke(n),
        value: this._[n]
      });
    return t;
  },
  size: zs,
  empty: As,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, Ke(n), this._[n]);
  }
});
function he(t) {
  return (t += "") === Kc || t[0] === ma ? ma + t : t;
}
function Ke(t) {
  return (t += "")[0] === ma ? t.slice(1) : t;
}
function ks(t) {
  return he(t) in this._;
}
function Ps(t) {
  return (t = he(t)) in this._ && delete this._[t];
}
function Es() {
  var t = [];
  for (var n in this._)
    t.push(Ke(n));
  return t;
}
function zs() {
  var t = 0;
  for (var n in this._)
    ++t;
  return t;
}
function As() {
  for (var t in this._)
    return !1;
  return !0;
}
p.nest = function() {
  var t = {}, n = [], e = [], r, i;
  function a(o, s, l) {
    if (l >= n.length)
      return i ? i.call(t, s) : r ? s.sort(r) : s;
    for (var c = -1, f = s.length, h = n[l++], g, M, d, v = new Jt(), m; ++c < f; )
      (m = v.get(g = h(M = s[c]))) ? m.push(M) : v.set(g, [M]);
    return o ? (M = o(), d = function(b, y) {
      M.set(b, a(o, y, l));
    }) : (M = {}, d = function(b, y) {
      M[b] = a(o, y, l);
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
    return a(s, o, 0);
  }, t.entries = function(o) {
    return u(a(p.map, o, 0), 0);
  }, t.key = function(o) {
    return n.push(o), t;
  }, t.sortKeys = function(o) {
    return e[n.length - 1] = o, t;
  }, t.sortValues = function(o) {
    return r = o, t;
  }, t.rollup = function(o) {
    return i = o, t;
  }, t;
};
p.set = function(t) {
  var n = new Ei();
  if (t)
    for (var e = 0, r = t.length; e < r; ++e)
      n.add(t[e]);
  return n;
};
function Ei() {
  this._ = /* @__PURE__ */ Object.create(null);
}
Ss(Ei, {
  has: ks,
  add: function(t) {
    return this._[he(t += "")] = !0, t;
  },
  remove: Ps,
  values: Es,
  size: zs,
  empty: As,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, Ke(n));
  }
});
p.behavior = {};
function ot(t) {
  return t;
}
p.rebind = function(t, n) {
  for (var e = 1, r = arguments.length, i; ++e < r; )
    t[i = arguments[e]] = Jc(t, n, n[i]);
  return t;
};
function Jc(t, n, e) {
  return function() {
    var r = e.apply(n, arguments);
    return r === n ? t : r;
  };
}
function zi(t, n) {
  if (n in t)
    return n;
  n = n.charAt(0).toUpperCase() + n.slice(1);
  for (var e = 0, r = Po.length; e < r; ++e) {
    var i = Po[e] + n;
    if (i in t)
      return i;
  }
}
var Po = ["webkit", "ms", "moz", "Moz", "o", "O"];
function at() {
}
p.dispatch = function() {
  for (var t = new Ai(), n = -1, e = arguments.length; ++n < e; )
    t[arguments[n]] = qs(t);
  return t;
};
function Ai() {
}
Ai.prototype.on = function(t, n) {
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
function qs(t) {
  var n = [], e = new Jt();
  function r() {
    for (var i = n, a = -1, u = i.length, o; ++a < u; )
      (o = i[a].on) && o.apply(this, arguments);
    return t;
  }
  return r.on = function(i, a) {
    var u = e.get(i), o;
    return arguments.length < 2 ? u && u.on : (u && (u.on = null, n = n.slice(0, o = n.indexOf(u)).concat(n.slice(o + 1)), e.remove(i)), a && n.push(e.set(i, {
      on: a
    })), t);
  }, r;
}
p.event = null;
function un() {
  p.event.preventDefault();
}
function qi() {
  for (var t = p.event, n; n = t.sourceEvent; )
    t = n;
  return t;
}
function Ni(t) {
  for (var n = new Ai(), e = 0, r = arguments.length; ++e < r; )
    n[arguments[e]] = qs(n);
  return n.of = function(i, a) {
    return function(u) {
      try {
        var o = u.sourceEvent = p.event;
        u.target = t, p.event = u, n[u.type].apply(i, a);
      } finally {
        p.event = o;
      }
    };
  }, n;
}
p.requote = function(t) {
  return t.replace(tf, "\\$&");
};
var tf = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, zr = {}.__proto__ ? function(t, n) {
  t.__proto__ = n;
} : function(t, n) {
  for (var e in n)
    t[e] = n[e];
};
function hn(t) {
  return zr(t, $), t;
}
var Ti = function(t, n) {
  return n.querySelector(t);
}, Li = function(t, n) {
  return n.querySelectorAll(t);
}, Je = function(t, n) {
  var e = t.matches || t[zi(t, "matchesSelector")];
  return Je = function(r, i) {
    return e.call(r, i);
  }, Je(t, n);
};
typeof Sizzle == "function" && (Ti = function(t, n) {
  return Sizzle(t, n)[0] || null;
}, Li = Sizzle, Je = Sizzle.matchesSelector);
p.selection = function() {
  return p.select(dt.documentElement);
};
var $ = p.selection.prototype = [];
$.select = function(t) {
  var n = [], e, r, i, a;
  t = Di(t);
  for (var u = -1, o = this.length; ++u < o; ) {
    n.push(e = []), e.parentNode = (i = this[u]).parentNode;
    for (var s = -1, l = i.length; ++s < l; )
      (a = i[s]) ? (e.push(r = t.call(a, a.__data__, s, u)), r && "__data__" in a && (r.__data__ = a.__data__)) : e.push(null);
  }
  return hn(n);
};
function Di(t) {
  return typeof t == "function" ? t : function() {
    return Ti(t, this);
  };
}
$.selectAll = function(t) {
  var n = [], e, r;
  t = Ns(t);
  for (var i = -1, a = this.length; ++i < a; )
    for (var u = this[i], o = -1, s = u.length; ++o < s; )
      (r = u[o]) && (n.push(e = Yt(t.call(r, r.__data__, o, i))), e.parentNode = r);
  return hn(n);
};
function Ns(t) {
  return typeof t == "function" ? t : function() {
    return Li(t, this);
  };
}
var ya = "http://www.w3.org/1999/xhtml", Fr = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ya,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
p.ns = {
  prefix: Fr,
  qualify: function(t) {
    var n = t.indexOf(":"), e = t;
    return n >= 0 && (e = t.slice(0, n)) !== "xmlns" && (t = t.slice(n + 1)), Fr.hasOwnProperty(e) ? {
      space: Fr[e],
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
      this.each(Eo(n, t[n]));
    return this;
  }
  return this.each(Eo(t, n));
};
function Eo(t, n) {
  t = p.ns.qualify(t);
  function e() {
    this.removeAttribute(t);
  }
  function r() {
    this.removeAttributeNS(t.space, t.local);
  }
  function i() {
    this.setAttribute(t, n);
  }
  function a() {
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
  return n == null ? t.local ? r : e : typeof n == "function" ? t.local ? o : u : t.local ? a : i;
}
function zo(t) {
  return t.trim().replace(/\s+/g, " ");
}
$.classed = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node(), r = (t = Ls(t)).length, i = -1;
      if (n = e.classList) {
        for (; ++i < r; )
          if (!n.contains(t[i]))
            return !1;
      } else
        for (n = e.getAttribute("class"); ++i < r; )
          if (!Ts(t[i]).test(n))
            return !1;
      return !0;
    }
    for (n in t)
      this.each(Ao(n, t[n]));
    return this;
  }
  return this.each(Ao(t, n));
};
function Ts(t) {
  return new RegExp("(?:^|\\s+)" + p.requote(t) + "(?:\\s+|$)", "g");
}
function Ls(t) {
  return (t + "").trim().split(/^|\s+/);
}
function Ao(t, n) {
  t = Ls(t).map(nf);
  var e = t.length;
  function r() {
    for (var a = -1; ++a < e; )
      t[a](this, n);
  }
  function i() {
    for (var a = -1, u = n.apply(this, arguments); ++a < e; )
      t[a](this, u);
  }
  return typeof n == "function" ? i : r;
}
function nf(t) {
  var n = Ts(t);
  return function(e, r) {
    if (i = e.classList)
      return r ? i.add(t) : i.remove(t);
    var i = e.getAttribute("class") || "";
    r ? (n.lastIndex = 0, n.test(i) || e.setAttribute("class", zo(i + " " + t))) : e.setAttribute("class", zo(i.replace(n, " ")));
  };
}
$.style = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = "");
      for (e in t)
        this.each(qo(e, t[e], n));
      return this;
    }
    if (r < 2) {
      var i = this.node();
      return yn(i).getComputedStyle(i, null).getPropertyValue(t);
    }
    e = "";
  }
  return this.each(qo(t, n, e));
};
function qo(t, n, e) {
  function r() {
    this.style.removeProperty(t);
  }
  function i() {
    this.style.setProperty(t, n, e);
  }
  function a() {
    var u = n.apply(this, arguments);
    u == null ? this.style.removeProperty(t) : this.style.setProperty(t, u, e);
  }
  return n == null ? r : typeof n == "function" ? a : i;
}
$.property = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string")
      return this.node()[t];
    for (n in t)
      this.each(No(n, t[n]));
    return this;
  }
  return this.each(No(t, n));
};
function No(t, n) {
  function e() {
    delete this[t];
  }
  function r() {
    this[t] = n;
  }
  function i() {
    var a = n.apply(this, arguments);
    a == null ? delete this[t] : this[t] = a;
  }
  return n == null ? e : typeof n == "function" ? i : r;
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
  return t = Ds(t), this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
};
function Ds(t) {
  function n() {
    var r = this.ownerDocument, i = this.namespaceURI;
    return i === ya && r.documentElement.namespaceURI === ya ? r.createElement(t) : r.createElementNS(i, t);
  }
  function e() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  }
  return typeof t == "function" ? t : (t = p.ns.qualify(t)).local ? e : n;
}
$.insert = function(t, n) {
  return t = Ds(t), n = Di(n), this.select(function() {
    return this.insertBefore(t.apply(this, arguments), n.apply(this, arguments) || null);
  });
};
$.remove = function() {
  return this.each(ef);
};
function ef() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
$.data = function(t, n) {
  var e = -1, r = this.length, i, a;
  if (!arguments.length) {
    for (t = new Array(r = (i = this[0]).length); ++e < r; )
      (a = i[e]) && (t[e] = a.__data__);
    return t;
  }
  function u(c, f) {
    var h, g = c.length, M = f.length, d = Math.min(g, M), v = new Array(M), m = new Array(M), b = new Array(g), y, x;
    if (n) {
      var P = new Jt(), _ = new Array(g), w;
      for (h = -1; ++h < g; )
        (y = c[h]) && (P.has(w = n.call(y, y.__data__, h)) ? b[h] = y : P.set(w, y), _[h] = w);
      for (h = -1; ++h < M; )
        (y = P.get(w = n.call(f, x = f[h], h))) ? y !== !0 && (v[h] = y, y.__data__ = x) : m[h] = Gr(x), P.set(w, !0);
      for (h = -1; ++h < g; )
        h in _ && P.get(_[h]) !== !0 && (b[h] = c[h]);
    } else {
      for (h = -1; ++h < d; )
        y = c[h], x = f[h], y ? (y.__data__ = x, v[h] = y) : m[h] = Gr(x);
      for (; h < M; ++h)
        m[h] = Gr(f[h]);
      for (; h < g; ++h)
        b[h] = c[h];
    }
    m.update = v, m.parentNode = v.parentNode = b.parentNode = c.parentNode, o.push(m), s.push(v), l.push(b);
  }
  var o = Cs([]), s = hn([]), l = hn([]);
  if (typeof t == "function")
    for (; ++e < r; )
      u(i = this[e], t.call(i, i.parentNode.__data__, e));
  else
    for (; ++e < r; )
      u(i = this[e], t);
  return s.enter = function() {
    return o;
  }, s.exit = function() {
    return l;
  }, s;
};
function Gr(t) {
  return {
    __data__: t
  };
}
$.datum = function(t) {
  return arguments.length ? this.property("__data__", t) : this.property("__data__");
};
$.filter = function(t) {
  var n = [], e, r, i;
  typeof t != "function" && (t = Rs(t));
  for (var a = 0, u = this.length; a < u; a++) {
    n.push(e = []), e.parentNode = (r = this[a]).parentNode;
    for (var o = 0, s = r.length; o < s; o++)
      (i = r[o]) && t.call(i, i.__data__, o, a) && e.push(i);
  }
  return hn(n);
};
function Rs(t) {
  return function() {
    return Je(this, t);
  };
}
$.order = function() {
  for (var t = -1, n = this.length; ++t < n; )
    for (var e = this[t], r = e.length - 1, i = e[r], a; --r >= 0; )
      (a = e[r]) && (i && i !== a.nextSibling && i.parentNode.insertBefore(a, i), i = a);
  return this;
};
$.sort = function(t) {
  t = rf.apply(this, arguments);
  for (var n = -1, e = this.length; ++n < e; )
    this[n].sort(t);
  return this.order();
};
function rf(t) {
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
    for (var i = t[e], a = 0, u = i.length, o; a < u; a++)
      (o = i[a]) && n(o, a, e);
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
    for (var e = this[t], r = 0, i = e.length; r < i; r++) {
      var a = e[r];
      if (a)
        return a;
    }
  return null;
};
$.size = function() {
  var t = 0;
  return tn(this, function() {
    ++t;
  }), t;
};
function Cs(t) {
  return zr(t, en), t;
}
var en = [];
p.selection.enter = Cs;
p.selection.enter.prototype = en;
en.append = $.append;
en.empty = $.empty;
en.node = $.node;
en.call = $.call;
en.size = $.size;
en.select = function(t) {
  for (var n = [], e, r, i, a, u, o = -1, s = this.length; ++o < s; ) {
    i = (a = this[o]).update, n.push(e = []), e.parentNode = a.parentNode;
    for (var l = -1, c = a.length; ++l < c; )
      (u = a[l]) ? (e.push(i[l] = r = t.call(a.parentNode, u.__data__, l, o)), r.__data__ = u.__data__) : e.push(null);
  }
  return hn(n);
};
en.insert = function(t, n) {
  return arguments.length < 2 && (n = af(this)), $.insert.call(this, t, n);
};
function af(t) {
  var n, e;
  return function(r, i, a) {
    var u = t[a].update, o = u.length, s;
    for (a != e && (e = a, n = 0), i >= n && (n = i + 1); !(s = u[n]) && ++n < o; )
      return s;
  };
}
p.select = function(t) {
  var n;
  return typeof t == "string" ? (n = [Ti(t, dt)], n.parentNode = dt.documentElement) : (n = [t], n.parentNode = ws(t)), hn([n]);
};
p.selectAll = function(t) {
  var n;
  return typeof t == "string" ? (n = Yt(Li(t, dt)), n.parentNode = dt.documentElement) : (n = Yt(t), n.parentNode = null), hn([n]);
};
$.on = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = !1);
      for (e in t)
        this.each(To(e, t[e], n));
      return this;
    }
    if (r < 2)
      return (r = this.node()["__on" + t]) && r._;
    e = !1;
  }
  return this.each(To(t, n, e));
};
function To(t, n, e) {
  var r = "__on" + t, i = t.indexOf("."), a = Is;
  i > 0 && (t = t.slice(0, i));
  var u = _a.get(t);
  u && (t = u, a = of);
  function o() {
    var c = this[r];
    c && (this.removeEventListener(t, c, c.$), delete this[r]);
  }
  function s() {
    var c = a(n, Yt(arguments));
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
  return i ? n ? s : o : n ? at : l;
}
var _a = p.map({
  mouseenter: "mouseover",
  mouseleave: "mouseout"
});
dt && _a.forEach(function(t) {
  "on" + t in dt && _a.remove(t);
});
function Is(t, n) {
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
function of(t, n) {
  var e = Is(t, n);
  return function(r) {
    var i = this, a = r.relatedTarget;
    (!a || a !== i && !(a.compareDocumentPosition(i) & 8)) && e.call(i, r);
  };
}
var xn, uf = 0;
function tr(t) {
  var n = ".dragsuppress-" + ++uf, e = "click" + n, r = p.select(yn(t)).on("touchmove" + n, un).on("dragstart" + n, un).on("selectstart" + n, un);
  if (xn == null && (xn = "onselectstart" in t ? !1 : zi(t.style, "userSelect")), xn) {
    var i = ws(t).style, a = i[xn];
    i[xn] = "none";
  }
  return function(u) {
    if (r.on(n, null), xn && (i[xn] = a), u) {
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
  return Ri(t, qi());
};
var Ur = window.navigator && /WebKit/.test(window.navigator.userAgent) ? -1 : 0;
function Ri(t, n) {
  n.changedTouches && (n = n.changedTouches[0]);
  var e = t.ownerSVGElement || t;
  if (e.createSVGPoint) {
    var r = e.createSVGPoint();
    if (Ur < 0) {
      var i = yn(t);
      if (i.scrollX || i.scrollY) {
        e = p.select("body").append("svg").style({
          position: "absolute",
          top: 0,
          left: 0,
          margin: 0,
          padding: 0,
          border: "none"
        }, "important");
        var a = e[0][0].getScreenCTM();
        Ur = !(a.f || a.e), e.remove();
      }
    }
    return Ur ? (r.x = n.pageX, r.y = n.pageY) : (r.x = n.clientX, r.y = n.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
  }
  var u = t.getBoundingClientRect();
  return [n.clientX - u.left - t.clientLeft, n.clientY - u.top - t.clientTop];
}
p.touch = function(t, n, e) {
  if (arguments.length < 3 && (e = n, n = qi().changedTouches), n) {
    for (var r = 0, i = n.length, a; r < i; ++r)
      if ((a = n[r]).identifier === e)
        return Ri(t, a);
  }
};
p.behavior.drag = function() {
  var t = Ni(i, "drag", "dragstart", "dragend"), n = null, e = a(at, p.mouse, yn, "mousemove", "mouseup"), r = a(sf, p.touch, ot, "touchmove", "touchend");
  function i() {
    this.on("mousedown.drag", e).on("touchstart.drag", r);
  }
  function a(u, o, s, l, c) {
    return function() {
      var f = this, h = p.event.target.correspondingElement || p.event.target, g = f.parentNode, M = t.of(f, arguments), d = 0, v = u(), m = ".drag" + (v == null ? "" : "-" + v), b, y = p.select(s(h)).on(l + m, _).on(c + m, w), x = tr(h), P = o(g, v);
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
  return i.origin = function(u) {
    return arguments.length ? (n = u, i) : n;
  }, p.rebind(i, t, "on");
};
function sf() {
  return p.event.changedTouches[0].identifier;
}
p.touches = function(t, n) {
  return arguments.length < 2 && (n = qi().touches), n ? Yt(n).map(function(e) {
    var r = Ri(t, e);
    return r.identifier = e.identifier, r;
  }) : [];
};
var O = 1e-6, nr = O * O, V = Math.PI, zt = 2 * V, lf = zt - O, et = V / 2, Y = V / 180, nt = 180 / V;
function js(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function wa(t, n, e) {
  return (n[0] - t[0]) * (e[1] - t[1]) - (n[1] - t[1]) * (e[0] - t[0]);
}
function Os(t) {
  return t > 1 ? 0 : t < -1 ? V : Math.acos(t);
}
function gn(t) {
  return t > 1 ? et : t < -1 ? -et : Math.asin(t);
}
function cf(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function Lo(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function ff(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
function Do(t) {
  return (t = Math.sin(t / 2)) * t;
}
var ne = Math.SQRT2, Hr = 2, Ro = 4;
p.interpolateZoom = function(t, n) {
  var e = t[0], r = t[1], i = t[2], a = n[0], u = n[1], o = n[2], s = a - e, l = u - r, c = s * s + l * l, f, h;
  if (c < nr)
    h = Math.log(o / i) / ne, f = function(b) {
      return [e + b * s, r + b * l, i * Math.exp(ne * b * h)];
    };
  else {
    var g = Math.sqrt(c), M = (o * o - i * i + Ro * c) / (2 * i * Hr * g), d = (o * o - i * i - Ro * c) / (2 * o * Hr * g), v = Math.log(Math.sqrt(M * M + 1) - M), m = Math.log(Math.sqrt(d * d + 1) - d);
    h = (m - v) / ne, f = function(b) {
      var y = b * h, x = Lo(v), P = i / (Hr * g) * (x * ff(ne * y + v) - cf(v));
      return [e + P * s, r + P * l, i * x / Lo(ne * y + v)];
    };
  }
  return f.duration = h * 1e3, f;
};
p.behavior.zoom = function() {
  var t = {
    x: 0,
    y: 0,
    k: 1
  }, n, e, r, i = [960, 500], a = Co, u = 250, o = 0, s = "mousedown.zoom", l = "mousemove.zoom", c = "mouseup.zoom", f, h = "touchstart.zoom", g, M = Ni(y, "zoomstart", "zoom", "zoomend"), d, v, m, b;
  Br || (Br = "onwheel" in dt ? (be = function() {
    return -p.event.deltaY * (p.event.deltaMode ? 120 : 1);
  }, "wheel") : "onmousewheel" in dt ? (be = function() {
    return p.event.wheelDelta;
  }, "mousewheel") : (be = function() {
    return -p.event.detail;
  }, "MozMousePixelScroll"));
  function y(N) {
    N.on(s, C).on(Br + ".zoom", D).on("dblclick.zoom", R).on(h, A);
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
        var H = i[0], B = i[1], X = e ? e[0] : H / 2, K = e ? e[1] : B / 2, ft = p.interpolateZoom([(X - t.x) / t.k, (K - t.y) / t.k, H / t.k], [(X - F.x) / F.k, (K - F.y) / F.k, H / F.k]);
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
    return arguments.length ? (a = N == null ? Co : [+N[0], +N[1]], y) : a;
  }, y.center = function(N) {
    return arguments.length ? (r = N && [+N[0], +N[1]], y) : r;
  }, y.size = function(N) {
    return arguments.length ? (i = N && [+N[0], +N[1]], y) : i;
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
    t.k = Math.max(a[0], Math.min(a[1], N));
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
  function C() {
    var N = this, I = M.of(N, arguments), F = 0, H = p.select(yn(N)).on(l, K).on(c, ft), B = x(p.mouse(N)), X = tr(N);
    Ve.call(N), T(I);
    function K() {
      F = 1, w(p.mouse(N), B), q(I);
    }
    function ft() {
      H.on(l, null).on(c, null), X(F), L(I);
    }
  }
  function A() {
    var N = this, I = M.of(N, arguments), F = {}, H = 0, B, X = ".zoom-" + p.event.changedTouches[0].identifier, K = "touchmove" + X, ft = "touchend" + X, Mt = [], ht = p.select(N), yt = tr(N);
    _t(), T(I), ht.on(s, null).on(h, _t);
    function lt() {
      var Tt = p.touches(N);
      return B = t.k, Tt.forEach(function(ut) {
        ut.identifier in F && (F[ut.identifier] = x(ut));
      }), Tt;
    }
    function _t() {
      var Tt = p.event.target;
      p.select(Tt).on(K, wn).on(ft, Ic), Mt.push(Tt);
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
        var bn = qt[0], rn = qt[1], _e = bn[0] - rn[0], So = bn[1] - rn[1];
        H = _e * _e + So * So;
      }
    }
    function wn() {
      var Tt = p.touches(N), ut, At, Ft, qt;
      Ve.call(N);
      for (var In = 0, bn = Tt.length; In < bn; ++In, qt = null)
        if (Ft = Tt[In], qt = F[Ft.identifier]) {
          if (At)
            break;
          ut = Ft, At = qt;
        }
      if (qt) {
        var rn = (rn = Ft[0] - ut[0]) * rn + (rn = Ft[1] - ut[1]) * rn, _e = H && Math.sqrt(rn / H);
        ut = [(ut[0] + Ft[0]) / 2, (ut[1] + Ft[1]) / 2], At = [(At[0] + qt[0]) / 2, (At[1] + qt[1]) / 2], _(_e * B);
      }
      g = null, w(ut, At), q(I);
    }
    function Ic() {
      if (p.event.touches.length) {
        for (var Tt = p.event.changedTouches, ut = 0, At = Tt.length; ut < At; ++ut)
          delete F[Tt[ut].identifier];
        for (var Ft in F)
          return void lt();
      }
      p.selectAll(Mt).on(X, null), ht.on(s, C).on(h, A), yt(), L(I);
    }
  }
  function D() {
    var N = M.of(this, arguments);
    f ? clearTimeout(f) : (Ve.call(this), n = x(e = r || p.mouse(this)), T(N)), f = setTimeout(function() {
      f = null, L(N);
    }, 50), un(), _(Math.pow(2, be() * 2e-3) * t.k), w(e, n), q(N);
  }
  function R() {
  }
  return p.rebind(y, M, "on");
};
var Co = [0, 1 / 0], be, Br;
p.color = Dn;
function Dn() {
}
Dn.prototype.toString = function() {
  return this.rgb() + "";
};
p.hsl = Ut;
function Ut(t, n, e) {
  return this instanceof Ut ? (this.h = +t, this.s = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Ut ? new Ut(t.h, t.s, t.l) : Ys("" + t, Qs, Ut) : new Ut(t, n, e);
}
var Ci = Ut.prototype = new Dn();
Ci.brighter = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new Ut(this.h, this.s, this.l / t);
};
Ci.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new Ut(this.h, this.s, t * this.l);
};
Ci.rgb = function() {
  return Ii(this.h, this.s, this.l);
};
function Ii(t, n, e) {
  var r, i;
  t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, n = isNaN(n) || n < 0 ? 0 : n > 1 ? 1 : n, e = e < 0 ? 0 : e > 1 ? 1 : e, i = e <= 0.5 ? e * (1 + n) : e + n - e * n, r = 2 * e - i;
  function a(o) {
    return o > 360 ? o -= 360 : o < 0 && (o += 360), o < 60 ? r + (i - r) * o / 60 : o < 180 ? i : o < 240 ? r + (i - r) * (240 - o) / 60 : r;
  }
  function u(o) {
    return Math.round(a(o) * 255);
  }
  return new wt(u(t + 120), u(t), u(t - 120));
}
p.hcl = Dt;
function Dt(t, n, e) {
  return this instanceof Dt ? (this.h = +t, this.c = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Dt ? new Dt(t.h, t.c, t.l) : t instanceof Rt ? Io(t.l, t.a, t.b) : Io((t = Vs((t = p.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Dt(t, n, e);
}
var ji = Dt.prototype = new Dn();
ji.brighter = function(t) {
  return new Dt(this.h, this.c, Math.min(100, this.l + Ar * (arguments.length ? t : 1)));
};
ji.darker = function(t) {
  return new Dt(this.h, this.c, Math.max(0, this.l - Ar * (arguments.length ? t : 1)));
};
ji.rgb = function() {
  return Oi(this.h, this.c, this.l).rgb();
};
function Oi(t, n, e) {
  return isNaN(t) && (t = 0), isNaN(n) && (n = 0), new Rt(e, Math.cos(t *= Y) * n, Math.sin(t) * n);
}
p.lab = Rt;
function Rt(t, n, e) {
  return this instanceof Rt ? (this.l = +t, this.a = +n, void (this.b = +e)) : arguments.length < 2 ? t instanceof Rt ? new Rt(t.l, t.a, t.b) : t instanceof Dt ? Oi(t.h, t.c, t.l) : Vs((t = wt(t)).r, t.g, t.b) : new Rt(t, n, e);
}
var Ar = 18, Fs = 0.95047, Gs = 1, Us = 1.08883, Fi = Rt.prototype = new Dn();
Fi.brighter = function(t) {
  return new Rt(Math.min(100, this.l + Ar * (arguments.length ? t : 1)), this.a, this.b);
};
Fi.darker = function(t) {
  return new Rt(Math.max(0, this.l - Ar * (arguments.length ? t : 1)), this.a, this.b);
};
Fi.rgb = function() {
  return Hs(this.l, this.a, this.b);
};
function Hs(t, n, e) {
  var r = (t + 16) / 116, i = r + n / 500, a = r - e / 200;
  return i = Yr(i) * Fs, r = Yr(r) * Gs, a = Yr(a) * Us, new wt(Vr(3.2404542 * i - 1.5371385 * r - 0.4985314 * a), Vr(-0.969266 * i + 1.8760108 * r + 0.041556 * a), Vr(0.0556434 * i - 0.2040259 * r + 1.0572252 * a));
}
function Io(t, n, e) {
  return t > 0 ? new Dt(Math.atan2(e, n) * nt, Math.sqrt(n * n + e * e), t) : new Dt(NaN, NaN, t);
}
function Yr(t) {
  return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
}
function Qr(t) {
  return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
}
function Vr(t) {
  return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
}
p.rgb = wt;
function wt(t, n, e) {
  return this instanceof wt ? (this.r = ~~t, this.g = ~~n, void (this.b = ~~e)) : arguments.length < 2 ? t instanceof wt ? new wt(t.r, t.g, t.b) : Ys("" + t, wt, Ii) : new wt(t, n, e);
}
function Bs(t) {
  return new wt(t >> 16, t >> 8 & 255, t & 255);
}
function qr(t) {
  return Bs(t) + "";
}
var Nr = wt.prototype = new Dn();
Nr.brighter = function(t) {
  t = Math.pow(0.7, arguments.length ? t : 1);
  var n = this.r, e = this.g, r = this.b, i = 30;
  return !n && !e && !r ? new wt(i, i, i) : (n && n < i && (n = i), e && e < i && (e = i), r && r < i && (r = i), new wt(Math.min(255, n / t), Math.min(255, e / t), Math.min(255, r / t)));
};
Nr.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new wt(t * this.r, t * this.g, t * this.b);
};
Nr.hsl = function() {
  return Qs(this.r, this.g, this.b);
};
Nr.toString = function() {
  return "#" + Fn(this.r) + Fn(this.g) + Fn(this.b);
};
function Fn(t) {
  return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
}
function Ys(t, n, e) {
  var r = 0, i = 0, a = 0, u, o, s;
  if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
    switch (o = u[2].split(","), u[1]) {
      case "hsl":
        return e(parseFloat(o[0]), parseFloat(o[1]) / 100, parseFloat(o[2]) / 100);
      case "rgb":
        return n(Wr(o[0]), Wr(o[1]), Wr(o[2]));
    }
  return (s = er.get(t)) ? n(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, a = s & 15, a = a << 4 | a) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, a = s & 255)), n(r, i, a));
}
function Qs(t, n, e) {
  var r = Math.min(t /= 255, n /= 255, e /= 255), i = Math.max(t, n, e), a = i - r, u, o, s = (i + r) / 2;
  return a ? (o = s < 0.5 ? a / (i + r) : a / (2 - i - r), t == i ? u = (n - e) / a + (n < e ? 6 : 0) : n == i ? u = (e - t) / a + 2 : u = (t - n) / a + 4, u *= 60) : (u = NaN, o = s > 0 && s < 1 ? 0 : u), new Ut(u, o, s);
}
function Vs(t, n, e) {
  t = Zr(t), n = Zr(n), e = Zr(e);
  var r = Qr((0.4124564 * t + 0.3575761 * n + 0.1804375 * e) / Fs), i = Qr((0.2126729 * t + 0.7151522 * n + 0.072175 * e) / Gs), a = Qr((0.0193339 * t + 0.119192 * n + 0.9503041 * e) / Us);
  return Rt(116 * i - 16, 500 * (r - i), 200 * (i - a));
}
function Zr(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function Wr(t) {
  var n = parseFloat(t);
  return t.charAt(t.length - 1) === "%" ? Math.round(n * 2.55) : n;
}
var er = p.map({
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
er.forEach(function(t, n) {
  er.set(t, Bs(n));
});
function J(t) {
  return typeof t == "function" ? t : function() {
    return t;
  };
}
p.functor = J;
p.xhr = Gi(ot);
function Gi(t) {
  return function(n, e, r) {
    return arguments.length === 2 && typeof e == "function" && (r = e, e = null), Tr(n, e, t, r);
  };
}
function Tr(t, n, e, r) {
  var i = {}, a = p.dispatch("beforesend", "progress", "load", "error"), u = {}, o = new XMLHttpRequest(), s = null;
  window.XDomainRequest && !("withCredentials" in o) && /^(http(s)?:)?\/\//.test(t) && (o = new XDomainRequest()), "onload" in o ? o.onload = o.onerror = l : o.onreadystatechange = function() {
    o.readyState > 3 && l();
  };
  function l() {
    var c = o.status, f;
    if (!c && gf(o) || c >= 200 && c < 300 || c === 304) {
      try {
        f = e.call(i, o);
      } catch (h) {
        a.error.call(i, h);
        return;
      }
      a.load.call(i, f);
    } else
      a.error.call(i, o);
  }
  return o.onprogress = function(c) {
    var f = p.event;
    p.event = c;
    try {
      a.progress.call(i, o);
    } finally {
      p.event = f;
    }
  }, i.header = function(c, f) {
    return c = (c + "").toLowerCase(), arguments.length < 2 ? u[c] : (f == null ? delete u[c] : u[c] = f + "", i);
  }, i.mimeType = function(c) {
    return arguments.length ? (n = c == null ? null : c + "", i) : n;
  }, i.responseType = function(c) {
    return arguments.length ? (s = c, i) : s;
  }, i.response = function(c) {
    return e = c, i;
  }, ["get", "post"].forEach(function(c) {
    i[c] = function() {
      return i.send.apply(i, [c].concat(Yt(arguments)));
    };
  }), i.send = function(c, f, h) {
    if (arguments.length === 2 && typeof f == "function" && (h = f, f = null), o.open(c, t, !0), n != null && !("accept" in u) && (u.accept = n + ",*/*"), o.setRequestHeader)
      for (var g in u)
        o.setRequestHeader(g, u[g]);
    return n != null && o.overrideMimeType && o.overrideMimeType(n), s != null && (o.responseType = s), h != null && i.on("error", h).on("load", function(M) {
      h(null, M);
    }), a.beforesend.call(i, o), o.send(f ?? null), i;
  }, i.abort = function() {
    return o.abort(), i;
  }, p.rebind(i, a, "on"), r == null ? i : i.get(hf(r));
}
function hf(t) {
  return t.length === 1 ? function(n, e) {
    t(n == null ? e : null);
  } : t;
}
function gf(t) {
  var n = t.responseType;
  return n && n !== "text" ? t.response : t.responseText;
}
p.dsv = function(t, n) {
  var e = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
  function i(l, c, f) {
    arguments.length < 3 && (f = c, c = null);
    var h = Tr(l, n, c == null ? a : u(c), f);
    return h.row = function(g) {
      return arguments.length ? h.response((c = g) == null ? a : u(g)) : c;
    }, h;
  }
  function a(l) {
    return i.parse(l.responseText);
  }
  function u(l) {
    return function(c) {
      return i.parse(c.responseText, l);
    };
  }
  i.parse = function(l, c) {
    var f;
    return i.parseRows(l, function(h, g) {
      if (f)
        return f(h, g - 1);
      var M = new Function("d", "return {" + h.map(function(d, v) {
        return JSON.stringify(d) + ": d[" + v + "]";
      }).join(",") + "}");
      f = c ? function(d, v) {
        return c(M(d), v);
      } : M;
    });
  }, i.parseRows = function(l, c) {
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
  }, i.format = function(l) {
    if (Array.isArray(l[0]))
      return i.formatRows(l);
    var c = new Ei(), f = [];
    return l.forEach(function(h) {
      for (var g in h)
        c.has(g) || f.push(c.add(g));
    }), [f.map(s).join(t)].concat(l.map(function(h) {
      return f.map(function(g) {
        return s(h[g]);
      }).join(t);
    })).join(`
`);
  }, i.formatRows = function(l) {
    return l.map(o).join(`
`);
  };
  function o(l) {
    return l.map(s).join(t);
  }
  function s(l) {
    return e.test(l) ? '"' + l.replace(/\"/g, '""') + '"' : l;
  }
  return i;
};
p.csv = p.dsv(",", "text/csv");
p.tsv = p.dsv("	", "text/tab-separated-values");
var rr, Be, ar, ir, Zs = window[zi(window, "requestAnimationFrame")] || function(t) {
  setTimeout(t, 17);
};
p.timer = function() {
  or.apply(this, arguments);
};
function or(t, n, e) {
  var r = arguments.length;
  r < 2 && (n = 0), r < 3 && (e = Date.now());
  var i = e + n, a = {
    c: t,
    t: i,
    n: null
  };
  return Be ? Be.n = a : rr = a, Be = a, ar || (ir = clearTimeout(ir), ar = 1, Zs(ba)), a;
}
function ba() {
  var t = Ws(), n = Xs() - t;
  n > 24 ? (isFinite(n) && (clearTimeout(ir), ir = setTimeout(ba, n)), ar = 0) : (ar = 1, Zs(ba));
}
p.timer.flush = function() {
  Ws(), Xs();
};
function Ws() {
  for (var t = Date.now(), n = rr; n; )
    t >= n.t && n.c(t - n.t) && (n.c = null), n = n.n;
  return t;
}
function Xs() {
  for (var t, n = rr, e = 1 / 0; n; )
    n.c ? (n.t < e && (e = n.t), n = (t = n).n) : n = t ? t.n = n.n : rr = n.n;
  return Be = t, e;
}
function xa(t, n) {
  return n - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
}
p.round = function(t, n) {
  return n ? Math.round(t * (n = Math.pow(10, n))) / n : Math.round(t);
};
var pf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(df);
p.formatPrefix = function(t, n) {
  var e = 0;
  return (t = +t) && (t < 0 && (t *= -1), n && (t = p.round(t, xa(t, n))), e = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), e = Math.max(-24, Math.min(24, Math.floor((e - 1) / 3) * 3))), pf[8 + e / 3];
};
function df(t, n) {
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
function Mf(t) {
  var n = t.decimal, e = t.thousands, r = t.grouping, i = t.currency, a = r && e ? function(u, o) {
    for (var s = u.length, l = [], c = 0, f = r[0], h = 0; s > 0 && f > 0 && (h + f + 1 > o && (f = Math.max(1, o - h)), l.push(u.substring(s -= f, s + f)), !((h += f + 1) > o)); )
      f = r[c = (c + 1) % r.length];
    return l.reverse().join(e);
  } : ot;
  return function(u) {
    var o = $s.exec(u), s = o[1] || " ", l = o[2] || ">", c = o[3] || "-", f = o[4] || "", h = o[5], g = +o[6], M = o[7], d = o[8], v = o[9], m = 1, b = "", y = "", x = !1, P = !0;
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
    f === "$" && (b = i[0], y = i[1]), v == "r" && !d && (v = "g"), d != null && (v == "g" ? d = Math.max(1, Math.min(21, d)) : (v == "e" || v == "f") && (d = Math.max(0, Math.min(20, d)))), v = vf.get(v) || mf;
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
      var q = w.lastIndexOf("."), L, C;
      if (q < 0) {
        var A = P ? w.lastIndexOf("e") : -1;
        A < 0 ? (L = w, C = "") : (L = w.substring(0, A), C = w.substring(A));
      } else
        L = w.substring(0, q), C = n + w.substring(q + 1);
      !h && M && (L = a(L, 1 / 0));
      var D = b.length + L.length + C.length + (_ ? 0 : z.length), R = D < g ? new Array(D = g - D + 1).join(s) : "";
      return _ && (L = a(R + L, R.length ? g - C.length : 1 / 0)), z += b, w = L + C, (l === "<" ? z + w + R : l === ">" ? R + z + w : l === "^" ? R.substring(0, D >>= 1) + z + w + R.substring(D) : z + (_ ? w : R + w)) + S;
    };
  };
}
var $s = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, vf = p.map({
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
    return (t = p.round(t, xa(t, n))).toFixed(Math.max(0, Math.min(20, xa(t * (1 + 1e-15), n))));
  }
});
function mf(t) {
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
function Rn(t, n, e) {
  function r(l) {
    var c = t(l), f = a(c, 1);
    return l - c < f - l ? c : f;
  }
  function i(l) {
    return n(l = t(new ct(l - 1)), 1), l;
  }
  function a(l, c) {
    return n(l = new ct(+l), c), l;
  }
  function u(l, c, f) {
    var h = i(l), g = [];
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
  t.floor = t, t.round = r, t.ceil = i, t.offset = a, t.range = u;
  var s = t.utc = xe(t);
  return s.floor = s, s.round = xe(r), s.ceil = xe(i), s.offset = xe(a), s.range = o, t;
}
function xe(t) {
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
G.year = Rn(function(t) {
  return t = G.day(t), t.setMonth(0, 1), t;
}, function(t, n) {
  t.setFullYear(t.getFullYear() + n);
}, function(t) {
  return t.getFullYear();
});
G.years = G.year.range;
G.years.utc = G.year.utc.range;
G.day = Rn(function(t) {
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
  var e = G[t] = Rn(function(r) {
    return (r = G.day(r)).setDate(r.getDate() - (r.getDay() + n) % 7), r;
  }, function(r, i) {
    r.setDate(r.getDate() + Math.floor(i) * 7);
  }, function(r) {
    var i = G.year(r).getDay();
    return Math.floor((G.dayOfYear(r) + (i + n) % 7) / 7) - (i !== n);
  });
  G[t + "s"] = e.range, G[t + "s"].utc = e.utc.range, G[t + "OfYear"] = function(r) {
    var i = G.year(r).getDay();
    return Math.floor((G.dayOfYear(r) + (i + n) % 7) / 7);
  };
});
G.week = G.sunday;
G.weeks = G.sunday.range;
G.weeks.utc = G.sunday.utc.range;
G.weekOfYear = G.sundayOfYear;
function yf(t) {
  var n = t.dateTime, e = t.date, r = t.time, i = t.periods, a = t.days, u = t.shortDays, o = t.months, s = t.shortMonths;
  function l(A) {
    var D = A.length;
    function R(N) {
      for (var I = [], F = -1, H = 0, B, X, K; ++F < D; )
        A.charCodeAt(F) === 37 && (I.push(A.slice(H, F)), (X = jo[B = A.charAt(++F)]) != null && (B = A.charAt(++F)), (K = x[B]) && (B = K(N, X ?? (B === "e" ? " " : "0"))), I.push(B), H = F + 1);
      return I.push(A.slice(H, F)), I.join("");
    }
    return R.parse = function(N) {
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
    }, R.toString = function() {
      return A;
    }, R;
  }
  function c(A, D, R, N) {
    for (var I, F, H, B = 0, X = D.length, K = R.length; B < X; ) {
      if (N >= K)
        return -1;
      if (I = D.charCodeAt(B++), I === 37) {
        if (H = D.charAt(B++), F = P[H in jo ? D.charAt(B++) : H], !F || (N = F(A, R, N)) < 0)
          return -1;
      } else if (I != R.charCodeAt(N++))
        return -1;
    }
    return N;
  }
  l.utc = function(A) {
    var D = l(A);
    function R(N) {
      try {
        ct = Wt;
        var I = new ct();
        return I._ = N, D(I);
      } finally {
        ct = Date;
      }
    }
    return R.parse = function(N) {
      try {
        ct = Wt;
        var I = D.parse(N);
        return I && I._;
      } finally {
        ct = Date;
      }
    }, R.toString = D.toString, R;
  }, l.multi = l.utc.multi = Df;
  var f = p.map(), h = Se(a), g = ke(a), M = Se(u), d = ke(u), v = Se(o), m = ke(o), b = Se(s), y = ke(s);
  i.forEach(function(A, D) {
    f.set(A.toLowerCase(), D);
  });
  var x = {
    a: function(A) {
      return u[A.getDay()];
    },
    A: function(A) {
      return a[A.getDay()];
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
      return i[+(A.getHours() >= 12)];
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
    Z: Tf,
    "%": function() {
      return "%";
    }
  }, P = {
    a: _,
    A: w,
    b: S,
    B: z,
    c: T,
    d: Fo,
    e: Fo,
    H: Go,
    I: Go,
    j: zf,
    L: Nf,
    m: Ef,
    M: Af,
    p: C,
    S: qf,
    U: wf,
    w: _f,
    W: bf,
    x: q,
    X: L,
    y: Sf,
    Y: xf,
    Z: kf,
    "%": Lf
  };
  function _(A, D, R) {
    M.lastIndex = 0;
    var N = M.exec(D.slice(R));
    return N ? (A.w = d.get(N[0].toLowerCase()), R + N[0].length) : -1;
  }
  function w(A, D, R) {
    h.lastIndex = 0;
    var N = h.exec(D.slice(R));
    return N ? (A.w = g.get(N[0].toLowerCase()), R + N[0].length) : -1;
  }
  function S(A, D, R) {
    b.lastIndex = 0;
    var N = b.exec(D.slice(R));
    return N ? (A.m = y.get(N[0].toLowerCase()), R + N[0].length) : -1;
  }
  function z(A, D, R) {
    v.lastIndex = 0;
    var N = v.exec(D.slice(R));
    return N ? (A.m = m.get(N[0].toLowerCase()), R + N[0].length) : -1;
  }
  function T(A, D, R) {
    return c(A, x.c.toString(), D, R);
  }
  function q(A, D, R) {
    return c(A, x.x.toString(), D, R);
  }
  function L(A, D, R) {
    return c(A, x.X.toString(), D, R);
  }
  function C(A, D, R) {
    var N = f.get(D.slice(R, R += 2).toLowerCase());
    return N == null ? -1 : (A.p = N, R);
  }
  return l;
}
var jo = {
  "-": "",
  _: " ",
  0: "0"
}, rt = /^\s*\d+/, Oo = /^%/;
function vt(t, n, e) {
  var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", a = i.length;
  return r + (a < e ? new Array(e - a + 1).join(n) + i : i);
}
function Se(t) {
  return new RegExp("^(?:" + t.map(p.requote).join("|") + ")", "i");
}
function ke(t) {
  for (var n = new Jt(), e = -1, r = t.length; ++e < r; )
    n.set(t[e].toLowerCase(), e);
  return n;
}
function _f(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 1));
  return r ? (t.w = +r[0], e + r[0].length) : -1;
}
function wf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e));
  return r ? (t.U = +r[0], e + r[0].length) : -1;
}
function bf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e));
  return r ? (t.W = +r[0], e + r[0].length) : -1;
}
function xf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 4));
  return r ? (t.y = +r[0], e + r[0].length) : -1;
}
function Sf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.y = Pf(+r[0]), e + r[0].length) : -1;
}
function kf(t, n, e) {
  return /^[+-]\d{4}$/.test(n = n.slice(e, e + 5)) ? (t.Z = -n, e + 5) : -1;
}
function Pf(t) {
  return t + (t > 68 ? 1900 : 2e3);
}
function Ef(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.m = r[0] - 1, e + r[0].length) : -1;
}
function Fo(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.d = +r[0], e + r[0].length) : -1;
}
function zf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 3));
  return r ? (t.j = +r[0], e + r[0].length) : -1;
}
function Go(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.H = +r[0], e + r[0].length) : -1;
}
function Af(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.M = +r[0], e + r[0].length) : -1;
}
function qf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.S = +r[0], e + r[0].length) : -1;
}
function Nf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 3));
  return r ? (t.L = +r[0], e + r[0].length) : -1;
}
function Tf(t) {
  var n = t.getTimezoneOffset(), e = n > 0 ? "-" : "+", r = Q(n) / 60 | 0, i = Q(n) % 60;
  return e + vt(r, "0", 2) + vt(i, "0", 2);
}
function Lf(t, n, e) {
  Oo.lastIndex = 0;
  var r = Oo.exec(n.slice(e, e + 1));
  return r ? e + r[0].length : -1;
}
function Df(t) {
  for (var n = t.length, e = -1; ++e < n; )
    t[e][0] = this(t[e][0]);
  return function(r) {
    for (var i = 0, a = t[i]; !a[1](r); )
      a = t[++i];
    return a[0](r);
  };
}
p.locale = function(t) {
  return {
    numberFormat: Mf(t),
    timeFormat: yf(t)
  };
};
var Ks = p.locale({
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
p.format = Ks.numberFormat;
p.geo = {};
function Ui() {
}
Ui.prototype = {
  s: 0,
  t: 0,
  add: function(t) {
    Uo(t, this.t, Pe), Uo(Pe.s, this.s, this), this.s ? this.t += Pe.t : this.s = Pe.t;
  },
  reset: function() {
    this.s = this.t = 0;
  },
  valueOf: function() {
    return this.s;
  }
};
var Pe = new Ui();
function Uo(t, n, e) {
  var r = e.s = t + n, i = r - t, a = r - i;
  e.t = t - a + (n - i);
}
p.geo.stream = function(t, n) {
  t && Ho.hasOwnProperty(t.type) ? Ho[t.type](t, n) : ur(t, n);
};
function ur(t, n) {
  t && Bo.hasOwnProperty(t.type) && Bo[t.type](t, n);
}
var Ho = {
  Feature: function(t, n) {
    ur(t.geometry, n);
  },
  FeatureCollection: function(t, n) {
    for (var e = t.features, r = -1, i = e.length; ++r < i; )
      ur(e[r].geometry, n);
  }
}, Bo = {
  Sphere: function(t, n) {
    n.sphere();
  },
  Point: function(t, n) {
    t = t.coordinates, n.point(t[0], t[1], t[2]);
  },
  MultiPoint: function(t, n) {
    for (var e = t.coordinates, r = -1, i = e.length; ++r < i; )
      t = e[r], n.point(t[0], t[1], t[2]);
  },
  LineString: function(t, n) {
    Sa(t.coordinates, n, 0);
  },
  MultiLineString: function(t, n) {
    for (var e = t.coordinates, r = -1, i = e.length; ++r < i; )
      Sa(e[r], n, 0);
  },
  Polygon: function(t, n) {
    Yo(t.coordinates, n);
  },
  MultiPolygon: function(t, n) {
    for (var e = t.coordinates, r = -1, i = e.length; ++r < i; )
      Yo(e[r], n);
  },
  GeometryCollection: function(t, n) {
    for (var e = t.geometries, r = -1, i = e.length; ++r < i; )
      ur(e[r], n);
  }
};
function Sa(t, n, e) {
  var r = -1, i = t.length - e, a;
  for (n.lineStart(); ++r < i; )
    a = t[r], n.point(a[0], a[1], a[2]);
  n.lineEnd();
}
function Yo(t, n) {
  var e = -1, r = t.length;
  for (n.polygonStart(); ++e < r; )
    Sa(t[e], n, 1);
  n.polygonEnd();
}
p.geo.area = function(t) {
  return sr = 0, p.geo.stream(t, Pt), sr;
};
var sr, En = new Ui(), Pt = {
  sphere: function() {
    sr += 4 * V;
  },
  point: at,
  lineStart: at,
  lineEnd: at,
  polygonStart: function() {
    En.reset(), Pt.lineStart = Rf;
  },
  polygonEnd: function() {
    var t = 2 * En;
    sr += t < 0 ? 4 * V + t : t, Pt.lineStart = Pt.lineEnd = Pt.point = at;
  }
};
function Rf() {
  var t, n, e, r, i;
  Pt.point = function(u, o) {
    Pt.point = a, e = (t = u) * Y, r = Math.cos(o = (n = o) * Y / 2 + V / 4), i = Math.sin(o);
  };
  function a(u, o) {
    u *= Y, o = o * Y / 2 + V / 4;
    var s = u - e, l = s >= 0 ? 1 : -1, c = l * s, f = Math.cos(o), h = Math.sin(o), g = i * h, M = r * f + g * Math.cos(c), d = g * l * Math.sin(c);
    En.add(Math.atan2(d, M)), e = u, r = f, i = h;
  }
  Pt.lineEnd = function() {
    a(t, n);
  };
}
function qn(t) {
  var n = t[0], e = t[1], r = Math.cos(e);
  return [r * Math.cos(n), r * Math.sin(n), Math.sin(e)];
}
function Ee(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
}
function Bn(t, n) {
  return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
}
function Xr(t, n) {
  t[0] += n[0], t[1] += n[1], t[2] += n[2];
}
function ze(t, n) {
  return [t[0] * n, t[1] * n, t[2] * n];
}
function lr(t) {
  var n = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
  t[0] /= n, t[1] /= n, t[2] /= n;
}
function cr(t) {
  return [Math.atan2(t[1], t[0]), gn(t[2])];
}
function Ye(t, n) {
  return Q(t[0] - n[0]) < O && Q(t[1] - n[1]) < O;
}
p.geo.bounds = /* @__PURE__ */ function() {
  var t, n, e, r, i, a, u, o, s, l, c, f = {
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
      lr(q), q = cr(q);
      var L = _ - i, C = L > 0 ? 1 : -1, A = q[0] * nt * C, D = Q(L) > 180;
      if (D ^ (C * i < A && A < C * _)) {
        var R = q[1] * nt;
        R > r && (r = R);
      } else if (A = (A + 360) % 360 - 180, D ^ (C * i < A && A < C * _)) {
        var R = -q[1] * nt;
        R < n && (n = R);
      } else
        w < n && (n = w), w > r && (r = w);
      D ? _ < i ? y(t, _) > y(t, e) && (e = _) : y(_, e) > y(t, e) && (t = _) : e >= t ? (_ < t && (t = _), _ > e && (e = _)) : _ > i ? y(t, _) > y(t, e) && (e = _) : y(_, e) > y(t, e) && (t = _);
    } else
      h(_, w);
    o = S, i = _;
  }
  function M() {
    f.point = g;
  }
  function d() {
    c[0] = t, c[1] = e, f.point = h, o = null;
  }
  function v(_, w) {
    if (o) {
      var S = _ - i;
      s += Q(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
    } else
      a = _, u = w;
    Pt.point(_, w), g(_, w);
  }
  function m() {
    Pt.lineStart();
  }
  function b() {
    v(a, u), Pt.lineEnd(), Q(s) > O && (t = -(e = 180)), c[0] = t, c[1] = e, o = null;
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
      for (var L = -1 / 0, C, w = q.length - 1, S = 0, z = q[w], T; S <= w; z = T, ++S)
        T = q[S], (C = y(z[1], T[0])) > L && (L = C, t = T[0], e = z[1]);
    }
    return l = c = null, t === 1 / 0 || n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, n], [e, r]];
  };
}();
p.geo.centroid = function(t) {
  ae = fr = Nn = Tn = Xt = pn = dn = Bt = Yn = Qn = sn = 0, p.geo.stream(t, Lt);
  var n = Yn, e = Qn, r = sn, i = n * n + e * e + r * r;
  return i < nr && (n = pn, e = dn, r = Bt, fr < O && (n = Nn, e = Tn, r = Xt), i = n * n + e * e + r * r, i < nr) ? [NaN, NaN] : [Math.atan2(e, n) * nt, gn(r / Math.sqrt(i)) * nt];
};
var ae, fr, Nn, Tn, Xt, pn, dn, Bt, Yn, Qn, sn, Lt = {
  sphere: at,
  point: Hi,
  lineStart: Qo,
  lineEnd: Js,
  polygonStart: function() {
    Lt.lineStart = Cf;
  },
  polygonEnd: function() {
    Lt.lineStart = Qo;
  }
};
function Hi(t, n) {
  t *= Y;
  var e = Math.cos(n *= Y);
  ge(e * Math.cos(t), e * Math.sin(t), Math.sin(n));
}
function ge(t, n, e) {
  ++ae, Nn += (t - Nn) / ae, Tn += (n - Tn) / ae, Xt += (e - Xt) / ae;
}
function Qo() {
  var t, n, e;
  Lt.point = function(i, a) {
    i *= Y;
    var u = Math.cos(a *= Y);
    t = u * Math.cos(i), n = u * Math.sin(i), e = Math.sin(a), Lt.point = r, ge(t, n, e);
  };
  function r(i, a) {
    i *= Y;
    var u = Math.cos(a *= Y), o = u * Math.cos(i), s = u * Math.sin(i), l = Math.sin(a), c = Math.atan2(Math.sqrt((c = n * l - e * s) * c + (c = e * o - t * l) * c + (c = t * s - n * o) * c), t * o + n * s + e * l);
    fr += c, pn += c * (t + (t = o)), dn += c * (n + (n = s)), Bt += c * (e + (e = l)), ge(t, n, e);
  }
}
function Js() {
  Lt.point = Hi;
}
function Cf() {
  var t, n, e, r, i;
  Lt.point = function(u, o) {
    t = u, n = o, Lt.point = a, u *= Y;
    var s = Math.cos(o *= Y);
    e = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(o), ge(e, r, i);
  }, Lt.lineEnd = function() {
    a(t, n), Lt.lineEnd = Js, Lt.point = Hi;
  };
  function a(u, o) {
    u *= Y;
    var s = Math.cos(o *= Y), l = s * Math.cos(u), c = s * Math.sin(u), f = Math.sin(o), h = r * f - i * c, g = i * l - e * f, M = e * c - r * l, d = Math.sqrt(h * h + g * g + M * M), v = e * l + r * c + i * f, m = d && -Os(v) / d, b = Math.atan2(d, v);
    Yn += m * h, Qn += m * g, sn += m * M, fr += b, pn += b * (e + (e = l)), dn += b * (r + (r = c)), Bt += b * (i + (i = f)), ge(e, r, i);
  }
}
function tl(t, n) {
  function e(r, i) {
    return r = t(r, i), n(r[0], r[1]);
  }
  return t.invert && n.invert && (e.invert = function(r, i) {
    return r = n.invert(r, i), r && t.invert(r[0], r[1]);
  }), e;
}
function de() {
  return !0;
}
function nl(t, n, e, r, i) {
  var a = [], u = [];
  if (t.forEach(function(d) {
    if (!((v = d.length - 1) <= 0)) {
      var v, m = d[0], b = d[v];
      if (Ye(m, b)) {
        i.lineStart();
        for (var y = 0; y < v; ++y)
          i.point((m = d[y])[0], m[1]);
        i.lineEnd();
        return;
      }
      var x = new Ae(m, d, null, !0), P = new Ae(m, null, x, !1);
      x.o = P, a.push(x), u.push(P), x = new Ae(b, d, null, !1), P = new Ae(b, null, x, !0), x.o = P, a.push(x), u.push(P);
    }
  }), u.sort(n), Vo(a), Vo(u), !!a.length) {
    for (var o = 0, s = e, l = u.length; o < l; ++o)
      u[o].e = s = !s;
    for (var c = a[0], f, h; ; ) {
      for (var g = c, M = !0; g.v; )
        if ((g = g.n) === c)
          return;
      f = g.z, i.lineStart();
      do {
        if (g.v = g.o.v = !0, g.e) {
          if (M)
            for (var o = 0, l = f.length; o < l; ++o)
              i.point((h = f[o])[0], h[1]);
          else
            r(g.x, g.n.x, 1, i);
          g = g.n;
        } else {
          if (M) {
            f = g.p.z;
            for (var o = f.length - 1; o >= 0; --o)
              i.point((h = f[o])[0], h[1]);
          } else
            r(g.x, g.p.x, -1, i);
          g = g.p;
        }
        g = g.o, f = g.z, M = !M;
      } while (!g.v);
      i.lineEnd();
    }
  }
}
function Vo(t) {
  if (n = t.length) {
    for (var n, e = 0, r = t[0], i; ++e < n; )
      r.n = i = t[e], i.p = r, r = i;
    r.n = i = t[0], i.p = r;
  }
}
function Ae(t, n, e, r) {
  this.x = t, this.z = n, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function el(t, n, e, r) {
  return function(i, a) {
    var u = n(a), o = i.invert(r[0], r[1]), s = {
      point: l,
      lineStart: f,
      lineEnd: h,
      polygonStart: function() {
        s.point = y, s.lineStart = x, s.lineEnd = P, g = [], m = [];
      },
      polygonEnd: function() {
        s.point = l, s.lineStart = f, s.lineEnd = h, g = p.merge(g);
        var _ = Uf(o, m);
        g.length ? (v || (a.polygonStart(), v = !0), nl(g, jf, _, e, a)) : _ && (v || (a.polygonStart(), v = !0), a.lineStart(), e(null, null, 1, a), a.lineEnd()), v && (a.polygonEnd(), v = !1), g = m = null;
      },
      sphere: function() {
        a.polygonStart(), a.lineStart(), e(null, null, 1, a), a.lineEnd(), a.polygonEnd();
      }
    };
    function l(_, w) {
      var S = i(_, w);
      t(_ = S[0], w = S[1]) && a.point(_, w);
    }
    function c(_, w) {
      var S = i(_, w);
      u.point(S[0], S[1]);
    }
    function f() {
      s.point = c, u.lineStart();
    }
    function h() {
      s.point = l, u.lineEnd();
    }
    var g, M = rl(), d = n(M), v = !1, m, b;
    function y(_, w) {
      b.push([_, w]);
      var S = i(_, w);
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
            for (v || (a.polygonStart(), v = !0), a.lineStart(); ++T < z; )
              a.point((q = S[T])[0], q[1]);
            a.lineEnd();
          }
          return;
        }
        z > 1 && _ & 2 && w.push(w.pop().concat(w.shift())), g.push(w.filter(If));
      }
    }
    return s;
  };
}
function If(t) {
  return t.length > 1;
}
function rl() {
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
function jf(t, n) {
  return ((t = t.x)[0] < 0 ? t[1] - et - O : et - t[1]) - ((n = n.x)[0] < 0 ? n[1] - et - O : et - n[1]);
}
var Zo = el(de, Of, Gf, [-V, -V / 2]);
function Of(t) {
  var n = NaN, e = NaN, r = NaN, i;
  return {
    lineStart: function() {
      t.lineStart(), i = 1;
    },
    point: function(a, u) {
      var o = a > 0 ? V : -V, s = Q(a - n);
      Q(s - V) < O ? (t.point(n, e = (e + u) / 2 > 0 ? et : -et), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), t.point(a, e), i = 0) : r !== o && s >= V && (Q(n - r) < O && (n -= r * O), Q(a - o) < O && (a -= o * O), e = Ff(n, e, a, u), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), i = 0), t.point(n = a, e = u), r = o;
    },
    lineEnd: function() {
      t.lineEnd(), n = e = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function Ff(t, n, e, r) {
  var i, a, u = Math.sin(t - e);
  return Q(u) > O ? Math.atan((Math.sin(n) * (a = Math.cos(r)) * Math.sin(e) - Math.sin(r) * (i = Math.cos(n)) * Math.sin(t)) / (i * a * u)) : (n + r) / 2;
}
function Gf(t, n, e, r) {
  var i;
  if (t == null)
    i = e * et, r.point(-V, i), r.point(0, i), r.point(V, i), r.point(V, 0), r.point(V, -i), r.point(0, -i), r.point(-V, -i), r.point(-V, 0), r.point(-V, i);
  else if (Q(t[0] - n[0]) > O) {
    var a = t[0] < n[0] ? V : -V;
    i = e * a / 2, r.point(-a, i), r.point(0, i), r.point(a, i);
  } else
    r.point(n[0], n[1]);
}
function Uf(t, n) {
  var e = t[0], r = t[1], i = [Math.sin(e), -Math.cos(e), 0], a = 0, u = 0;
  En.reset();
  for (var o = 0, s = n.length; o < s; ++o) {
    var l = n[o], c = l.length;
    if (c)
      for (var f = l[0], h = f[0], g = f[1] / 2 + V / 4, M = Math.sin(g), d = Math.cos(g), v = 1; ; ) {
        v === c && (v = 0), t = l[v];
        var m = t[0], b = t[1] / 2 + V / 4, y = Math.sin(b), x = Math.cos(b), P = m - h, _ = P >= 0 ? 1 : -1, w = _ * P, S = w > V, z = M * y;
        if (En.add(Math.atan2(z * _ * Math.sin(w), d * x + z * Math.cos(w))), a += S ? P + _ * zt : P, S ^ h >= e ^ m >= e) {
          var T = Bn(qn(f), qn(t));
          lr(T);
          var q = Bn(i, T);
          lr(q);
          var L = (S ^ P >= 0 ? -1 : 1) * gn(q[2]);
          (r > L || r === L && (T[0] || T[1])) && (u += S ^ P >= 0 ? 1 : -1);
        }
        if (!v++)
          break;
        h = m, M = y, d = x, f = t;
      }
  }
  return (a < -O || a < O && En < -O) ^ u & 1;
}
function Hf(t) {
  var n = Math.cos(t), e = n > 0, r = Q(n) > O, i = Ea(t, 6 * Y);
  return el(a, u, i, e ? [0, -t] : [-V, t - V]);
  function a(l, c) {
    return Math.cos(l) * Math.cos(c) > n;
  }
  function u(l) {
    var c, f, h, g, M;
    return {
      lineStart: function() {
        g = h = !1, M = 1;
      },
      point: function(d, v) {
        var m = [d, v], b, y = a(d, v), x = e ? y ? 0 : s(d, v) : y ? s(d + (d < 0 ? V : -V), v) : 0;
        if (!c && (g = h = y) && l.lineStart(), y !== h && (b = o(c, m), (Ye(c, b) || Ye(m, b)) && (m[0] += O, m[1] += O, y = a(m[0], m[1]))), y !== h)
          M = 0, y ? (l.lineStart(), b = o(m, c), l.point(b[0], b[1])) : (b = o(c, m), l.point(b[0], b[1]), l.lineEnd()), c = b;
        else if (r && c && e ^ y) {
          var P;
          !(x & f) && (P = o(m, c, !0)) && (M = 0, e ? (l.lineStart(), l.point(P[0][0], P[0][1]), l.point(P[1][0], P[1][1]), l.lineEnd()) : (l.point(P[1][0], P[1][1]), l.lineEnd(), l.lineStart(), l.point(P[0][0], P[0][1])));
        }
        y && (!c || !Ye(c, m)) && l.point(m[0], m[1]), c = m, h = y, f = x;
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
    var h = qn(l), g = qn(c), M = [1, 0, 0], d = Bn(h, g), v = Ee(d, d), m = d[0], b = v - m * m;
    if (!b)
      return !f && l;
    var y = n * v / b, x = -n * m / b, P = Bn(M, d), _ = ze(M, y), w = ze(d, x);
    Xr(_, w);
    var S = P, z = Ee(_, S), T = Ee(S, S), q = z * z - T * (Ee(_, _) - 1);
    if (!(q < 0)) {
      var L = Math.sqrt(q), C = ze(S, (-z - L) / T);
      if (Xr(C, _), C = cr(C), !f)
        return C;
      var A = l[0], D = c[0], R = l[1], N = c[1], I;
      D < A && (I = A, A = D, D = I);
      var F = D - A, H = Q(F - V) < O, B = H || F < O;
      if (!H && N < R && (I = R, R = N, N = I), B ? H ? R + N > 0 ^ C[1] < (Q(C[0] - A) < O ? R : N) : R <= C[1] && C[1] <= N : F > V ^ (A <= C[0] && C[0] <= D)) {
        var X = ze(S, (-z + L) / T);
        return Xr(X, _), [C, cr(X)];
      }
    }
  }
  function s(l, c) {
    var f = e ? t : V - t, h = 0;
    return l < -f ? h |= 1 : l > f && (h |= 2), c < -f ? h |= 4 : c > f && (h |= 8), h;
  }
}
function al(t, n, e, r) {
  return function(i) {
    var a = i.a, u = i.b, o = a.x, s = a.y, l = u.x, c = u.y, f = 0, h = 1, g = l - o, M = c - s, d;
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
            return f > 0 && (i.a = {
              x: o + f * g,
              y: s + f * M
            }), h < 1 && (i.b = {
              x: o + h * g,
              y: s + h * M
            }), i;
          }
        }
      }
    }
  };
}
var qe = 1e9;
p.geo.clipExtent = function() {
  var t, n, e, r, i, a, u = {
    stream: function(o) {
      return i && (i.valid = !1), i = a(o), i.valid = !0, i;
    },
    extent: function(o) {
      return arguments.length ? (a = il(t = +o[0][0], n = +o[0][1], e = +o[1][0], r = +o[1][1]), i && (i.valid = !1, i = null), u) : [[t, n], [e, r]];
    }
  };
  return u.extent([[0, 0], [960, 500]]);
};
function il(t, n, e, r) {
  return function(o) {
    var s = o, l = rl(), c = al(t, n, e, r), f, h, g, M = {
      point: b,
      lineStart: q,
      lineEnd: L,
      polygonStart: function() {
        o = l, f = [], h = [], T = !0;
      },
      polygonEnd: function() {
        o = s, f = p.merge(f);
        var A = d([t, r]), D = T && A, R = f.length;
        (D || R) && (o.polygonStart(), D && (o.lineStart(), v(null, null, 1, o), o.lineEnd()), R && nl(f, a, A, v, o), o.polygonEnd()), f = h = g = null;
      }
    };
    function d(A) {
      for (var D = 0, R = h.length, N = A[1], I = 0; I < R; ++I)
        for (var F = 1, H = h[I], B = H.length, X = H[0], K; F < B; ++F)
          K = H[F], X[1] <= N ? K[1] > N && wa(X, K, A) > 0 && ++D : K[1] <= N && wa(X, K, A) < 0 && --D, X = K;
      return D !== 0;
    }
    function v(A, D, R, N) {
      var I = 0, F = 0;
      if (A == null || (I = i(A, R)) !== (F = i(D, R)) || u(A, D) < 0 ^ R > 0)
        do
          N.point(I === 0 || I === 3 ? t : e, I > 1 ? r : n);
        while ((I = (I + R + 4) % 4) !== F);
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
      M.point = C, h && h.push(g = []), z = !0, S = !1, _ = w = NaN;
    }
    function L() {
      f && (C(y, x), P && S && l.rejoin(), f.push(l.buffer())), M.point = b, S && o.lineEnd();
    }
    function C(A, D) {
      A = Math.max(-qe, Math.min(qe, A)), D = Math.max(-qe, Math.min(qe, D));
      var R = m(A, D);
      if (h && g.push([A, D]), z)
        y = A, x = D, P = R, z = !1, R && (o.lineStart(), o.point(A, D));
      else if (R && S)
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
        c(N) ? (S || (o.lineStart(), o.point(N.a.x, N.a.y)), o.point(N.b.x, N.b.y), R || o.lineEnd(), T = !1) : R && (o.lineStart(), o.point(A, D), T = !1);
      }
      _ = A, w = D, S = R;
    }
    return M;
  };
  function i(o, s) {
    return Q(o[0] - t) < O ? s > 0 ? 0 : 3 : Q(o[0] - e) < O ? s > 0 ? 2 : 1 : Q(o[1] - n) < O ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
  }
  function a(o, s) {
    return u(o.x, s.x);
  }
  function u(o, s) {
    var l = i(o, 1), c = i(s, 1);
    return l !== c ? l - c : l === 0 ? s[1] - o[1] : l === 1 ? o[0] - s[0] : l === 2 ? o[1] - s[1] : s[0] - o[0];
  }
}
function Bi(t) {
  var n = 0, e = V / 3, r = Yi(t), i = r(n, e);
  return i.parallels = function(a) {
    return arguments.length ? r(n = a[0] * V / 180, e = a[1] * V / 180) : [n / V * 180, e / V * 180];
  }, i;
}
function Wo(t, n) {
  var e = Math.sin(t), r = (e + Math.sin(n)) / 2, i = 1 + e * (2 * r - e), a = Math.sqrt(i) / r;
  function u(o, s) {
    var l = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
    return [l * Math.sin(o *= r), a - l * Math.cos(o)];
  }
  return u.invert = function(o, s) {
    var l = a - s;
    return [Math.atan2(o, l) / r, gn((i - (o * o + l * l) * r * r) / (2 * r))];
  }, u;
}
(p.geo.conicEqualArea = function() {
  return Bi(Wo);
}).raw = Wo;
p.geo.albers = function() {
  return p.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
};
p.geo.albersUsa = function() {
  var t = p.geo.albers(), n = p.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), e = p.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
    point: function(l, c) {
      r = [l, c];
    }
  }, a, u, o;
  function s(l) {
    var c = l[0], f = l[1];
    return r = null, a(c, f), r || (u(c, f), r) || o(c, f), r;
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
    return a = t.translate(l).clipExtent([[f - 0.455 * c, h - 0.238 * c], [f + 0.455 * c, h + 0.238 * c]]).stream(i).point, u = n.translate([f - 0.307 * c, h + 0.201 * c]).clipExtent([[f - 0.425 * c + O, h + 0.12 * c + O], [f - 0.214 * c - O, h + 0.234 * c - O]]).stream(i).point, o = e.translate([f - 0.205 * c, h + 0.212 * c]).clipExtent([[f - 0.214 * c + O, h + 0.166 * c + O], [f - 0.115 * c - O, h + 0.234 * c - O]]).stream(i).point, s;
  }, s.scale(1070);
};
var ka, Pa, ln = {
  point: at,
  lineStart: at,
  lineEnd: at,
  polygonStart: function() {
    Pa = 0, ln.lineStart = Bf;
  },
  polygonEnd: function() {
    ln.lineStart = ln.lineEnd = ln.point = at, ka += Q(Pa / 2);
  }
};
function Bf() {
  var t, n, e, r;
  ln.point = function(a, u) {
    ln.point = i, t = e = a, n = r = u;
  };
  function i(a, u) {
    Pa += r * a - e * u, e = a, r = u;
  }
  ln.lineEnd = function() {
    i(t, n);
  };
}
var hr, gr, pr, dr, Yf = {
  point: Qf,
  lineStart: at,
  lineEnd: at,
  polygonStart: at,
  polygonEnd: at
};
function Qf(t, n) {
  t < hr && (hr = t), t > pr && (pr = t), n < gr && (gr = n), n > dr && (dr = n);
}
function Vf() {
  var t = Xo(4.5), n = [], e = {
    point: r,
    lineStart: function() {
      e.point = i;
    },
    lineEnd: u,
    polygonStart: function() {
      e.lineEnd = o;
    },
    polygonEnd: function() {
      e.lineEnd = u, e.point = r;
    },
    pointRadius: function(s) {
      return t = Xo(s), e;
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
  function i(s, l) {
    n.push("M", s, ",", l), e.point = a;
  }
  function a(s, l) {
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
function Xo(t) {
  return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
}
var Ct = {
  point: Ln,
  lineStart: $o,
  lineEnd: Ko,
  polygonStart: function() {
    Ct.lineStart = Zf;
  },
  polygonEnd: function() {
    Ct.point = Ln, Ct.lineStart = $o, Ct.lineEnd = Ko;
  }
};
function Ln(t, n) {
  Nn += t, Tn += n, ++Xt;
}
function $o() {
  var t, n;
  Ct.point = function(r, i) {
    Ct.point = e, Ln(t = r, n = i);
  };
  function e(r, i) {
    var a = r - t, u = i - n, o = Math.sqrt(a * a + u * u);
    pn += o * (t + r) / 2, dn += o * (n + i) / 2, Bt += o, Ln(t = r, n = i);
  }
}
function Ko() {
  Ct.point = Ln;
}
function Zf() {
  var t, n, e, r;
  Ct.point = function(a, u) {
    Ct.point = i, Ln(t = e = a, n = r = u);
  };
  function i(a, u) {
    var o = a - e, s = u - r, l = Math.sqrt(o * o + s * s);
    pn += l * (e + a) / 2, dn += l * (r + u) / 2, Bt += l, l = r * a - e * u, Yn += l * (e + a), Qn += l * (r + u), sn += l * 3, Ln(e = a, r = u);
  }
  Ct.lineEnd = function() {
    i(t, n);
  };
}
function Wf(t) {
  var n = 4.5, e = {
    point: r,
    lineStart: function() {
      e.point = i;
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
  function i(s, l) {
    t.moveTo(s, l), e.point = a;
  }
  function a(s, l) {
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
function ol(t) {
  var n = 0.5, e = Math.cos(30 * Y), r = 16;
  function i(s) {
    return (r ? u : a)(s);
  }
  function a(s) {
    return sl(s, function(l, c) {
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
    function _(C, A) {
      C = t(C, A), s.point(C[0], C[1]);
    }
    function w() {
      v = NaN, P.point = S, s.lineStart();
    }
    function S(C, A) {
      var D = qn([C, A]), R = t(C, A);
      o(v, m, d, b, y, x, v = R[0], m = R[1], d = C, b = D[0], y = D[1], x = D[2], r, s), s.point(v, m);
    }
    function z() {
      P.point = _, s.lineEnd();
    }
    function T() {
      w(), P.point = q, P.lineEnd = L;
    }
    function q(C, A) {
      S(l = C, A), c = v, f = m, h = b, g = y, M = x, P.point = S;
    }
    function L() {
      o(v, m, d, b, y, x, c, f, l, h, g, M, r, s), P.lineEnd = z, z();
    }
    return P;
  }
  function o(s, l, c, f, h, g, M, d, v, m, b, y, x, P) {
    var _ = M - s, w = d - l, S = _ * _ + w * w;
    if (S > 4 * n && x--) {
      var z = f + m, T = h + b, q = g + y, L = Math.sqrt(z * z + T * T + q * q), C = Math.asin(q /= L), A = Q(Q(q) - 1) < O || Q(c - v) < O ? (c + v) / 2 : Math.atan2(T, z), D = t(A, C), R = D[0], N = D[1], I = R - s, F = N - l, H = w * I - _ * F;
      (H * H / S > n || Q((_ * I + w * F) / S - 0.5) > 0.3 || f * m + h * b + g * y < e) && (o(s, l, c, f, h, g, R, N, A, z /= L, T /= L, q, x, P), P.point(R, N), o(R, N, A, z, T, q, M, d, v, m, b, y, x, P));
    }
  }
  return i.precision = function(s) {
    return arguments.length ? (r = (n = s * s) > 0 && 16, i) : Math.sqrt(n);
  }, i;
}
p.geo.path = function() {
  var t = 4.5, n, e, r, i, a;
  function u(s) {
    return s && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!a || !a.valid) && (a = r(i)), p.geo.stream(s, a)), i.result();
  }
  u.area = function(s) {
    return ka = 0, p.geo.stream(s, r(ln)), ka;
  }, u.centroid = function(s) {
    return Nn = Tn = Xt = pn = dn = Bt = Yn = Qn = sn = 0, p.geo.stream(s, r(Ct)), sn ? [Yn / sn, Qn / sn] : Bt ? [pn / Bt, dn / Bt] : Xt ? [Nn / Xt, Tn / Xt] : [NaN, NaN];
  }, u.bounds = function(s) {
    return pr = dr = -(hr = gr = 1 / 0), p.geo.stream(s, r(Yf)), [[hr, gr], [pr, dr]];
  }, u.projection = function(s) {
    return arguments.length ? (r = (n = s) ? s.stream || Xf(s) : ot, o()) : n;
  }, u.context = function(s) {
    return arguments.length ? (i = (e = s) == null ? new Vf() : new Wf(s), typeof t != "function" && i.pointRadius(t), o()) : e;
  }, u.pointRadius = function(s) {
    return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
  };
  function o() {
    return a = null, u;
  }
  return u.projection(p.geo.albersUsa()).context(null);
};
function Xf(t) {
  var n = ol(function(e, r) {
    return t([e * nt, r * nt]);
  });
  return function(e) {
    return ll(n(e));
  };
}
p.geo.transform = function(t) {
  return {
    stream: function(n) {
      var e = new ul(n);
      for (var r in t)
        e[r] = t[r];
      return e;
    }
  };
};
function ul(t) {
  this.stream = t;
}
ul.prototype = {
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
function sl(t, n) {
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
p.geo.projectionMutator = Yi;
function _n(t) {
  return Yi(function() {
    return t;
  })();
}
function Yi(t) {
  var n, e, r, i = ol(function(S, z) {
    return S = n(S, z), [S[0] * a + g, M - S[1] * a];
  }), a = 150, u = 480, o = 250, s = 0, l = 0, c = 0, f = 0, h = 0, g, M, d = Zo, v = ot, m = null, b = null, y;
  function x(S) {
    return S = r(S[0] * Y, S[1] * Y), [S[0] * a + g, M - S[1] * a];
  }
  function P(S) {
    return S = r.invert((S[0] - g) / a, (M - S[1]) / a), S && [S[0] * nt, S[1] * nt];
  }
  x.stream = function(S) {
    return y && (y.valid = !1), y = ll(d(e, i(v(S)))), y.valid = !0, y;
  }, x.clipAngle = function(S) {
    return arguments.length ? (d = S == null ? (m = S, Zo) : Hf((m = +S) * Y), w()) : m;
  }, x.clipExtent = function(S) {
    return arguments.length ? (b = S, v = S ? il(S[0][0], S[0][1], S[1][0], S[1][1]) : ot, w()) : b;
  }, x.scale = function(S) {
    return arguments.length ? (a = +S, _()) : a;
  }, x.translate = function(S) {
    return arguments.length ? (u = +S[0], o = +S[1], _()) : [u, o];
  }, x.center = function(S) {
    return arguments.length ? (s = S[0] % 360 * Y, l = S[1] % 360 * Y, _()) : [s * nt, l * nt];
  }, x.rotate = function(S) {
    return arguments.length ? (c = S[0] % 360 * Y, f = S[1] % 360 * Y, h = S.length > 2 ? S[2] % 360 * Y : 0, _()) : [c * nt, f * nt, h * nt];
  }, p.rebind(x, i, "precision");
  function _() {
    r = tl(e = Qi(c, f, h), n);
    var S = n(s, l);
    return g = u - S[0] * a, M = o + S[1] * a, w();
  }
  function w() {
    return y && (y.valid = !1, y = null), x;
  }
  return function() {
    return n = t.apply(this, arguments), x.invert = n.invert && P, _();
  };
}
function ll(t) {
  return sl(t, function(n, e) {
    t.point(n * Y, e * Y);
  });
}
function se(t, n) {
  return [t, n];
}
(p.geo.equirectangular = function() {
  return _n(se);
}).raw = se.invert = se;
p.geo.rotation = function(t) {
  t = Qi(t[0] % 360 * Y, t[1] * Y, t.length > 2 ? t[2] * Y : 0);
  function n(e) {
    return e = t(e[0] * Y, e[1] * Y), e[0] *= nt, e[1] *= nt, e;
  }
  return n.invert = function(e) {
    return e = t.invert(e[0] * Y, e[1] * Y), e[0] *= nt, e[1] *= nt, e;
  }, n;
};
function cl(t, n) {
  return [t > V ? t - zt : t < -V ? t + zt : t, n];
}
cl.invert = se;
function Qi(t, n, e) {
  return t ? n || e ? tl(tu(t), nu(n, e)) : tu(t) : n || e ? nu(n, e) : cl;
}
function Jo(t) {
  return function(n, e) {
    return n += t, [n > V ? n - zt : n < -V ? n + zt : n, e];
  };
}
function tu(t) {
  var n = Jo(t);
  return n.invert = Jo(-t), n;
}
function nu(t, n) {
  var e = Math.cos(t), r = Math.sin(t), i = Math.cos(n), a = Math.sin(n);
  function u(o, s) {
    var l = Math.cos(s), c = Math.cos(o) * l, f = Math.sin(o) * l, h = Math.sin(s), g = h * e + c * r;
    return [Math.atan2(f * i - g * a, c * e - h * r), gn(g * i + f * a)];
  }
  return u.invert = function(o, s) {
    var l = Math.cos(s), c = Math.cos(o) * l, f = Math.sin(o) * l, h = Math.sin(s), g = h * i - f * a;
    return [Math.atan2(f * i + h * a, c * e + g * r), gn(g * e - c * r)];
  }, u;
}
p.geo.circle = function() {
  var t = [0, 0], n, e = 6, r;
  function i() {
    var a = typeof t == "function" ? t.apply(this, arguments) : t, u = Qi(-a[0] * Y, -a[1] * Y, 0).invert, o = [];
    return r(null, null, 1, {
      point: function(s, l) {
        o.push(s = u(s, l)), s[0] *= nt, s[1] *= nt;
      }
    }), {
      type: "Polygon",
      coordinates: [o]
    };
  }
  return i.origin = function(a) {
    return arguments.length ? (t = a, i) : t;
  }, i.angle = function(a) {
    return arguments.length ? (r = Ea((n = +a) * Y, e * Y), i) : n;
  }, i.precision = function(a) {
    return arguments.length ? (r = Ea(n * Y, (e = +a) * Y), i) : e;
  }, i.angle(90);
};
function Ea(t, n) {
  var e = Math.cos(t), r = Math.sin(t);
  return function(i, a, u, o) {
    var s = u * n;
    i != null ? (i = eu(e, i), a = eu(e, a), (u > 0 ? i < a : i > a) && (i += u * zt)) : (i = t + u * zt, a = t - 0.5 * s);
    for (var l, c = i; u > 0 ? c > a : c < a; c -= s)
      o.point((l = cr([e, -r * Math.cos(c), -r * Math.sin(c)]))[0], l[1]);
  };
}
function eu(t, n) {
  var e = qn(n);
  e[0] -= t, lr(e);
  var r = Os(-e[1]);
  return ((-e[2] < 0 ? -r : r) + 2 * Math.PI - O) % (2 * Math.PI);
}
p.geo.distance = function(t, n) {
  var e = (n[0] - t[0]) * Y, r = t[1] * Y, i = n[1] * Y, a = Math.sin(e), u = Math.cos(e), o = Math.sin(r), s = Math.cos(r), l = Math.sin(i), c = Math.cos(i), f;
  return Math.atan2(Math.sqrt((f = c * a) * f + (f = s * l - o * c * u) * f), o * l + s * c * u);
};
p.geo.graticule = function() {
  var t, n, e, r, i, a, u, o, s = 10, l = s, c = 90, f = 360, h, g, M, d, v = 2.5;
  function m() {
    return {
      type: "MultiLineString",
      coordinates: b()
    };
  }
  function b() {
    return p.range(Math.ceil(r / c) * c, e, c).map(M).concat(p.range(Math.ceil(o / f) * f, u, f).map(d)).concat(p.range(Math.ceil(n / s) * s, t, s).filter(function(y) {
      return Q(y % c) > O;
    }).map(h)).concat(p.range(Math.ceil(a / l) * l, i, l).filter(function(y) {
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
    return arguments.length ? (n = +y[0][0], t = +y[1][0], a = +y[0][1], i = +y[1][1], n > t && (y = n, n = t, t = y), a > i && (y = a, a = i, i = y), m.precision(v)) : [[n, a], [t, i]];
  }, m.step = function(y) {
    return arguments.length ? m.majorStep(y).minorStep(y) : m.minorStep();
  }, m.majorStep = function(y) {
    return arguments.length ? (c = +y[0], f = +y[1], m) : [c, f];
  }, m.minorStep = function(y) {
    return arguments.length ? (s = +y[0], l = +y[1], m) : [s, l];
  }, m.precision = function(y) {
    return arguments.length ? (v = +y, h = ru(a, i, 90), g = au(n, t, v), M = ru(o, u, 90), d = au(r, e, v), m) : v;
  }, m.majorExtent([[-180, -90 + O], [180, 90 - O]]).minorExtent([[-180, -80 - O], [180, 80 + O]]);
};
function ru(t, n, e) {
  var r = p.range(t, n - O, e).concat(n);
  return function(i) {
    return r.map(function(a) {
      return [i, a];
    });
  };
}
function au(t, n, e) {
  var r = p.range(t, n - O, e).concat(n);
  return function(i) {
    return r.map(function(a) {
      return [a, i];
    });
  };
}
function Vi(t) {
  return t.source;
}
function Zi(t) {
  return t.target;
}
p.geo.greatArc = function() {
  var t = Vi, n, e = Zi, r;
  function i() {
    return {
      type: "LineString",
      coordinates: [n || t.apply(this, arguments), r || e.apply(this, arguments)]
    };
  }
  return i.distance = function() {
    return p.geo.distance(n || t.apply(this, arguments), r || e.apply(this, arguments));
  }, i.source = function(a) {
    return arguments.length ? (t = a, n = typeof a == "function" ? null : a, i) : t;
  }, i.target = function(a) {
    return arguments.length ? (e = a, r = typeof a == "function" ? null : a, i) : e;
  }, i.precision = function() {
    return arguments.length ? i : 0;
  }, i;
};
p.geo.interpolate = function(t, n) {
  return $f(t[0] * Y, t[1] * Y, n[0] * Y, n[1] * Y);
};
function $f(t, n, e, r) {
  var i = Math.cos(n), a = Math.sin(n), u = Math.cos(r), o = Math.sin(r), s = i * Math.cos(t), l = i * Math.sin(t), c = u * Math.cos(e), f = u * Math.sin(e), h = 2 * Math.asin(Math.sqrt(Do(r - n) + i * u * Do(e - t))), g = 1 / Math.sin(h), M = h ? function(d) {
    var v = Math.sin(d *= h) * g, m = Math.sin(h - d) * g, b = m * s + v * c, y = m * l + v * f, x = m * a + v * o;
    return [Math.atan2(y, b) * nt, Math.atan2(x, Math.sqrt(b * b + y * y)) * nt];
  } : function() {
    return [t * nt, n * nt];
  };
  return M.distance = h, M;
}
p.geo.length = function(t) {
  return za = 0, p.geo.stream(t, jn), za;
};
var za, jn = {
  sphere: at,
  point: at,
  lineStart: Kf,
  lineEnd: at,
  polygonStart: at,
  polygonEnd: at
};
function Kf() {
  var t, n, e;
  jn.point = function(i, a) {
    t = i * Y, n = Math.sin(a *= Y), e = Math.cos(a), jn.point = r;
  }, jn.lineEnd = function() {
    jn.point = jn.lineEnd = at;
  };
  function r(i, a) {
    var u = Math.sin(a *= Y), o = Math.cos(a), s = Q((i *= Y) - t), l = Math.cos(s);
    za += Math.atan2(Math.sqrt((s = o * Math.sin(s)) * s + (s = e * u - n * o * l) * s), n * u + e * o * l), t = i, n = u, e = o;
  }
}
function Me(t, n) {
  function e(r, i) {
    var a = Math.cos(r), u = Math.cos(i), o = t(a * u);
    return [o * u * Math.sin(r), o * Math.sin(i)];
  }
  return e.invert = function(r, i) {
    var a = Math.sqrt(r * r + i * i), u = n(a), o = Math.sin(u), s = Math.cos(u);
    return [Math.atan2(r * o, a * s), Math.asin(a && i * o / a)];
  }, e;
}
var iu = Me(function(t) {
  return Math.sqrt(2 / (1 + t));
}, function(t) {
  return 2 * Math.asin(t / 2);
});
(p.geo.azimuthalEqualArea = function() {
  return _n(iu);
}).raw = iu;
var ou = Me(function(t) {
  var n = Math.acos(t);
  return n && n / Math.sin(n);
}, ot);
(p.geo.azimuthalEquidistant = function() {
  return _n(ou);
}).raw = ou;
function uu(t, n) {
  var e = Math.cos(t), r = function(o) {
    return Math.tan(V / 4 + o / 2);
  }, i = t === n ? Math.sin(t) : Math.log(e / Math.cos(n)) / Math.log(r(n) / r(t)), a = e * Math.pow(r(t), i) / i;
  if (!i)
    return Mr;
  function u(o, s) {
    a > 0 ? s < -et + O && (s = -et + O) : s > et - O && (s = et - O);
    var l = a / Math.pow(r(s), i);
    return [l * Math.sin(i * o), a - l * Math.cos(i * o)];
  }
  return u.invert = function(o, s) {
    var l = a - s, c = js(i) * Math.sqrt(o * o + l * l);
    return [Math.atan2(o, l) / i, 2 * Math.atan(Math.pow(a / c, 1 / i)) - et];
  }, u;
}
(p.geo.conicConformal = function() {
  return Bi(uu);
}).raw = uu;
function su(t, n) {
  var e = Math.cos(t), r = t === n ? Math.sin(t) : (e - Math.cos(n)) / (n - t), i = e / r + t;
  if (Q(r) < O)
    return se;
  function a(u, o) {
    var s = i - o;
    return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
  }
  return a.invert = function(u, o) {
    var s = i - o;
    return [Math.atan2(u, s) / r, i - js(r) * Math.sqrt(u * u + s * s)];
  }, a;
}
(p.geo.conicEquidistant = function() {
  return Bi(su);
}).raw = su;
var lu = Me(function(t) {
  return 1 / t;
}, Math.atan);
(p.geo.gnomonic = function() {
  return _n(lu);
}).raw = lu;
function Mr(t, n) {
  return [t, Math.log(Math.tan(V / 4 + n / 2))];
}
Mr.invert = function(t, n) {
  return [t, 2 * Math.atan(Math.exp(n)) - et];
};
function fl(t) {
  var n = _n(t), e = n.scale, r = n.translate, i = n.clipExtent, a;
  return n.scale = function() {
    var u = e.apply(n, arguments);
    return u === n ? a ? n.clipExtent(null) : n : u;
  }, n.translate = function() {
    var u = r.apply(n, arguments);
    return u === n ? a ? n.clipExtent(null) : n : u;
  }, n.clipExtent = function(u) {
    var o = i.apply(n, arguments);
    if (o === n) {
      if (a = u == null) {
        var s = V * e(), l = r();
        i([[l[0] - s, l[1] - s], [l[0] + s, l[1] + s]]);
      }
    } else
      a && (o = null);
    return o;
  }, n.clipExtent(null);
}
(p.geo.mercator = function() {
  return fl(Mr);
}).raw = Mr;
var cu = Me(function() {
  return 1;
}, Math.asin);
(p.geo.orthographic = function() {
  return _n(cu);
}).raw = cu;
var fu = Me(function(t) {
  return 1 / (1 + t);
}, function(t) {
  return 2 * Math.atan(t);
});
(p.geo.stereographic = function() {
  return _n(fu);
}).raw = fu;
function Aa(t, n) {
  return [Math.log(Math.tan(V / 4 + n / 2)), -t];
}
Aa.invert = function(t, n) {
  return [-n, 2 * Math.atan(Math.exp(t)) - et];
};
(p.geo.transverseMercator = function() {
  var t = fl(Aa), n = t.center, e = t.rotate;
  return t.center = function(r) {
    return r ? n([-r[1], r[0]]) : (r = n(), [r[1], -r[0]]);
  }, t.rotate = function(r) {
    return r ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]);
}).raw = Aa;
p.geom = {};
function Vn(t) {
  return t[0];
}
function ve(t) {
  return t[1];
}
p.geom.hull = function(t) {
  var n = Vn, e = ve;
  if (arguments.length)
    return r(t);
  function r(i) {
    if (i.length < 3)
      return [];
    var a = J(n), u = J(e), o, s = i.length, l = [], c = [];
    for (o = 0; o < s; o++)
      l.push([+a.call(this, i[o], o), +u.call(this, i[o], o), o]);
    for (l.sort(Jf), o = 0; o < s; o++)
      c.push([l[o][0], -l[o][1]]);
    var f = hu(l), h = hu(c), g = h[0] === f[0], M = h[h.length - 1] === f[f.length - 1], d = [];
    for (o = f.length - 1; o >= 0; --o)
      d.push(i[l[f[o]][2]]);
    for (o = +g; o < h.length - M; ++o)
      d.push(i[l[h[o]][2]]);
    return d;
  }
  return r.x = function(i) {
    return arguments.length ? (n = i, r) : n;
  }, r.y = function(i) {
    return arguments.length ? (e = i, r) : e;
  }, r;
};
function hu(t) {
  for (var n = t.length, e = [0, 1], r = 2, i = 2; i < n; i++) {
    for (; r > 1 && wa(t[e[r - 2]], t[e[r - 1]], t[i]) <= 0; )
      --r;
    e[r++] = i;
  }
  return e.slice(0, r);
}
function Jf(t, n) {
  return t[0] - n[0] || t[1] - n[1];
}
p.geom.polygon = function(t) {
  return zr(t, Lr), t;
};
var Lr = p.geom.polygon.prototype = [];
Lr.area = function() {
  for (var t = -1, n = this.length, e, r = this[n - 1], i = 0; ++t < n; )
    e = r, r = this[t], i += e[1] * r[0] - e[0] * r[1];
  return i * 0.5;
};
Lr.centroid = function(t) {
  var n = -1, e = this.length, r = 0, i = 0, a, u = this[e - 1], o;
  for (arguments.length || (t = -1 / (6 * this.area())); ++n < e; )
    a = u, u = this[n], o = a[0] * u[1] - u[0] * a[1], r += (a[0] + u[0]) * o, i += (a[1] + u[1]) * o;
  return [r * t, i * t];
};
Lr.clip = function(t) {
  for (var n, e = gu(t), r = -1, i = this.length - gu(this), a, u, o = this[i - 1], s, l, c; ++r < i; ) {
    for (n = t.slice(), t.length = 0, s = this[r], l = n[(u = n.length - e) - 1], a = -1; ++a < u; )
      c = n[a], $r(c, o, s) ? ($r(l, o, s) || t.push(qa(l, c, o, s)), t.push(c)) : $r(l, o, s) && t.push(qa(l, c, o, s)), l = c;
    e && t.push(t[0]), o = s;
  }
  return t;
};
function $r(t, n, e) {
  return (e[0] - n[0]) * (t[1] - n[1]) < (e[1] - n[1]) * (t[0] - n[0]);
}
function qa(t, n, e, r) {
  var i = t[0], a = e[0], u = n[0] - i, o = r[0] - a, s = t[1], l = e[1], c = n[1] - s, f = r[1] - l, h = (o * (s - l) - f * (i - a)) / (f * u - o * c);
  return [i + h * u, s + h * c];
}
function gu(t) {
  var n = t[0], e = t[t.length - 1];
  return !(n[0] - e[0] || n[1] - e[1]);
}
var Gn, Pn, Un, hl = [], Wi, pe, gl = [];
function t0() {
  Dr(this), this.edge = this.site = this.circle = null;
}
function pu(t) {
  var n = hl.pop() || new t0();
  return n.site = t, n;
}
function Kr(t) {
  Hn(t), Un.remove(t), hl.push(t), Dr(t);
}
function n0(t) {
  var n = t.circle, e = n.x, r = n.cy, i = {
    x: e,
    y: r
  }, a = t.P, u = t.N, o = [t];
  Kr(t);
  for (var s = a; s.circle && Q(e - s.circle.x) < O && Q(r - s.circle.cy) < O; )
    a = s.P, o.unshift(s), Kr(s), s = a;
  o.unshift(s), Hn(s);
  for (var l = u; l.circle && Q(e - l.circle.x) < O && Q(r - l.circle.cy) < O; )
    u = l.N, o.push(l), Kr(l), l = u;
  o.push(l), Hn(l);
  var c = o.length, f;
  for (f = 1; f < c; ++f)
    l = o[f], s = o[f - 1], vr(l.edge, s.site, l.site, i);
  s = o[0], l = o[c - 1], l.edge = ie(s.site, l.site, null, i), On(s), On(l);
}
function e0(t) {
  for (var n = t.x, e = t.y, r, i, a, u, o = Un._; o; )
    if (a = pl(o, e) - n, a > O)
      o = o.L;
    else if (u = n - r0(o, e), u > O) {
      if (!o.R) {
        r = o;
        break;
      }
      o = o.R;
    } else {
      a > -O ? (r = o.P, i = o) : u > -O ? (r = o, i = o.N) : r = i = o;
      break;
    }
  var s = pu(t);
  if (Un.insert(r, s), !(!r && !i)) {
    if (r === i) {
      Hn(r), i = pu(r.site), Un.insert(s, i), s.edge = i.edge = ie(r.site, s.site), On(r), On(i);
      return;
    }
    if (!i) {
      s.edge = ie(r.site, s.site);
      return;
    }
    Hn(r), Hn(i);
    var l = r.site, c = l.x, f = l.y, h = t.x - c, g = t.y - f, M = i.site, d = M.x - c, v = M.y - f, m = 2 * (h * v - g * d), b = h * h + g * g, y = d * d + v * v, x = {
      x: (v * b - g * y) / m + c,
      y: (h * y - d * b) / m + f
    };
    vr(i.edge, l, M, x), s.edge = ie(l, t, null, x), i.edge = ie(t, M, null, x), On(r), On(i);
  }
}
function pl(t, n) {
  var e = t.site, r = e.x, i = e.y, a = i - n;
  if (!a)
    return r;
  var u = t.P;
  if (!u)
    return -1 / 0;
  e = u.site;
  var o = e.x, s = e.y, l = s - n;
  if (!l)
    return o;
  var c = o - r, f = 1 / a - 1 / l, h = c / l;
  return f ? (-h + Math.sqrt(h * h - 2 * f * (c * c / (-2 * l) - s + l / 2 + i - a / 2))) / f + r : (r + o) / 2;
}
function r0(t, n) {
  var e = t.N;
  if (e)
    return pl(e, n);
  var r = t.site;
  return r.y === n ? r.x : 1 / 0;
}
function dl(t) {
  this.site = t, this.edges = [];
}
dl.prototype.prepare = function() {
  for (var t = this.edges, n = t.length, e; n--; )
    e = t[n].edge, (!e.b || !e.a) && t.splice(n, 1);
  return t.sort(Ml), t.length;
};
function a0(t) {
  for (var n = t[0][0], e = t[1][0], r = t[0][1], i = t[1][1], a, u, o, s, l = Pn, c = l.length, f, h, g, M, d, v; c--; )
    if (f = l[c], !(!f || !f.prepare()))
      for (g = f.edges, M = g.length, h = 0; h < M; )
        v = g[h].end(), o = v.x, s = v.y, d = g[++h % M].start(), a = d.x, u = d.y, (Q(o - a) > O || Q(s - u) > O) && (g.splice(h, 0, new mr(s0(f.site, v, Q(o - n) < O && i - s > O ? {
          x: n,
          y: Q(a - n) < O ? u : i
        } : Q(s - i) < O && e - o > O ? {
          x: Q(u - i) < O ? a : e,
          y: i
        } : Q(o - e) < O && s - r > O ? {
          x: e,
          y: Q(a - e) < O ? u : r
        } : Q(s - r) < O && o - n > O ? {
          x: Q(u - r) < O ? a : n,
          y: r
        } : null), f.site, null)), ++M);
}
function Ml(t, n) {
  return n.angle - t.angle;
}
function i0() {
  Dr(this), this.x = this.y = this.arc = this.site = this.cy = null;
}
function On(t) {
  var n = t.P, e = t.N;
  if (!(!n || !e)) {
    var r = n.site, i = t.site, a = e.site;
    if (r !== a) {
      var u = i.x, o = i.y, s = r.x - u, l = r.y - o, c = a.x - u, v = a.y - o, f = 2 * (s * v - l * c);
      if (!(f >= -nr)) {
        var h = s * s + l * l, g = c * c + v * v, M = (v * h - l * g) / f, d = (s * g - c * h) / f, v = d + o, m = gl.pop() || new i0();
        m.arc = t, m.site = i, m.x = M + u, m.y = v + Math.sqrt(M * M + d * d), m.cy = v, t.circle = m;
        for (var b = null, y = pe._; y; )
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
        pe.insert(b, m), b || (Wi = m);
      }
    }
  }
}
function Hn(t) {
  var n = t.circle;
  n && (n.P || (Wi = n.N), pe.remove(n), gl.push(n), Dr(n), t.circle = null);
}
function o0(t) {
  for (var n = Gn, e = al(t[0][0], t[0][1], t[1][0], t[1][1]), r = n.length, i; r--; )
    i = n[r], (!u0(i, t) || !e(i) || Q(i.a.x - i.b.x) < O && Q(i.a.y - i.b.y) < O) && (i.a = i.b = null, n.splice(r, 1));
}
function u0(t, n) {
  var e = t.b;
  if (e)
    return !0;
  var r = t.a, i = n[0][0], a = n[1][0], u = n[0][1], o = n[1][1], s = t.l, l = t.r, c = s.x, f = s.y, h = l.x, g = l.y, M = (c + h) / 2, d = (f + g) / 2, v, m;
  if (g === f) {
    if (M < i || M >= a)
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
        x: i,
        y: v * i + m
      };
    else if (r.x >= a)
      return;
    e = {
      x: a,
      y: v * a + m
    };
  } else {
    if (!r)
      r = {
        x: a,
        y: v * a + m
      };
    else if (r.x < i)
      return;
    e = {
      x: i,
      y: v * i + m
    };
  }
  return t.a = r, t.b = e, !0;
}
function vl(t, n) {
  this.l = t, this.r = n, this.a = this.b = null;
}
function ie(t, n, e, r) {
  var i = new vl(t, n);
  return Gn.push(i), e && vr(i, t, n, e), r && vr(i, n, t, r), Pn[t.i].edges.push(new mr(i, t, n)), Pn[n.i].edges.push(new mr(i, n, t)), i;
}
function s0(t, n, e) {
  var r = new vl(t, null);
  return r.a = n, r.b = e, Gn.push(r), r;
}
function vr(t, n, e, r) {
  !t.a && !t.b ? (t.a = r, t.l = n, t.r = e) : t.l === e ? t.b = r : t.a = r;
}
function mr(t, n, e) {
  var r = t.a, i = t.b;
  this.edge = t, this.site = n, this.angle = e ? Math.atan2(e.y - n.y, e.x - n.x) : t.l === n ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
}
mr.prototype = {
  start: function() {
    return this.edge.l === this.site ? this.edge.a : this.edge.b;
  },
  end: function() {
    return this.edge.l === this.site ? this.edge.b : this.edge.a;
  }
};
function Na() {
  this._ = null;
}
function Dr(t) {
  t.U = t.C = t.L = t.R = t.P = t.N = null;
}
Na.prototype = {
  insert: function(t, n) {
    var e, r, i;
    if (t) {
      if (n.P = t, n.N = t.N, t.N && (t.N.P = n), t.N = n, t.R) {
        for (t = t.R; t.L; )
          t = t.L;
        t.L = n;
      } else
        t.R = n;
      e = t;
    } else
      this._ ? (t = du(this._), n.P = null, n.N = t, t.P = t.L = n, e = t) : (n.P = n.N = null, this._ = n, e = null);
    for (n.L = n.R = null, n.U = e, n.C = !0, t = n; e && e.C; )
      r = e.U, e === r.L ? (i = r.R, i && i.C ? (e.C = i.C = !1, r.C = !0, t = r) : (t === e.R && (ee(this, e), t = e, e = t.U), e.C = !1, r.C = !0, re(this, r))) : (i = r.L, i && i.C ? (e.C = i.C = !1, r.C = !0, t = r) : (t === e.L && (re(this, e), t = e, e = t.U), e.C = !1, r.C = !0, ee(this, r))), e = t.U;
    this._.C = !1;
  },
  remove: function(t) {
    t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
    var n = t.U, e, r = t.L, i = t.R, a, u;
    if (r ? i ? a = du(i) : a = r : a = i, n ? n.L === t ? n.L = a : n.R = a : this._ = a, r && i ? (u = a.C, a.C = t.C, a.L = r, r.U = a, a !== i ? (n = a.U, a.U = t.U, t = a.R, n.L = t, a.R = i, i.U = a) : (a.U = n, n = a, t = a.R)) : (u = t.C, t = a), t && (t.U = n), !u) {
      if (t && t.C) {
        t.C = !1;
        return;
      }
      do {
        if (t === this._)
          break;
        if (t === n.L) {
          if (e = n.R, e.C && (e.C = !1, n.C = !0, ee(this, n), e = n.R), e.L && e.L.C || e.R && e.R.C) {
            (!e.R || !e.R.C) && (e.L.C = !1, e.C = !0, re(this, e), e = n.R), e.C = n.C, n.C = e.R.C = !1, ee(this, n), t = this._;
            break;
          }
        } else if (e = n.L, e.C && (e.C = !1, n.C = !0, re(this, n), e = n.L), e.L && e.L.C || e.R && e.R.C) {
          (!e.L || !e.L.C) && (e.R.C = !1, e.C = !0, ee(this, e), e = n.L), e.C = n.C, n.C = e.L.C = !1, re(this, n), t = this._;
          break;
        }
        e.C = !0, t = n, n = n.U;
      } while (!t.C);
      t && (t.C = !1);
    }
  }
};
function ee(t, n) {
  var e = n, r = n.R, i = e.U;
  i ? i.L === e ? i.L = r : i.R = r : t._ = r, r.U = i, e.U = r, e.R = r.L, e.R && (e.R.U = e), r.L = e;
}
function re(t, n) {
  var e = n, r = n.L, i = e.U;
  i ? i.L === e ? i.L = r : i.R = r : t._ = r, r.U = i, e.U = r, e.L = r.R, e.L && (e.L.U = e), r.R = e;
}
function du(t) {
  for (; t.L; )
    t = t.L;
  return t;
}
function Jr(t, n) {
  var e = t.sort(l0).pop(), r, i, a;
  for (Gn = [], Pn = new Array(t.length), Un = new Na(), pe = new Na(); ; )
    if (a = Wi, e && (!a || e.y < a.y || e.y === a.y && e.x < a.x))
      (e.x !== r || e.y !== i) && (Pn[e.i] = new dl(e), e0(e), r = e.x, i = e.y), e = t.pop();
    else if (a)
      n0(a.arc);
    else
      break;
  n && (o0(n), a0(n));
  var u = {
    cells: Pn,
    edges: Gn
  };
  return Un = pe = Gn = Pn = null, u;
}
function l0(t, n) {
  return n.y - t.y || n.x - t.x;
}
p.geom.voronoi = function(t) {
  var n = Vn, e = ve, r = n, i = e, a = Ne;
  if (t)
    return u(t);
  function u(s) {
    var l = new Array(s.length), c = a[0][0], f = a[0][1], h = a[1][0], g = a[1][1];
    return Jr(o(s), a).cells.forEach(function(M, d) {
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
        y: Math.round(i(l, c) / O) * O,
        i: c
      };
    });
  }
  return u.links = function(s) {
    return Jr(o(s)).edges.filter(function(l) {
      return l.l && l.r;
    }).map(function(l) {
      return {
        source: s[l.l.i],
        target: s[l.r.i]
      };
    });
  }, u.triangles = function(s) {
    var l = [];
    return Jr(o(s)).cells.forEach(function(c, f) {
      for (var h = c.site, g = c.edges.sort(Ml), M = -1, d = g.length, v, m = g[d - 1].edge, b = m.l === h ? m.r : m.l; ++M < d; )
        v = b, m = g[M].edge, b = m.l === h ? m.r : m.l, f < v.i && f < b.i && c0(h, v, b) < 0 && l.push([s[f], s[v.i], s[b.i]]);
    }), l;
  }, u.x = function(s) {
    return arguments.length ? (r = J(n = s), u) : n;
  }, u.y = function(s) {
    return arguments.length ? (i = J(e = s), u) : e;
  }, u.clipExtent = function(s) {
    return arguments.length ? (a = s ?? Ne, u) : a === Ne ? null : a;
  }, u.size = function(s) {
    return arguments.length ? u.clipExtent(s && [[0, 0], s]) : a === Ne ? null : a && a[1];
  }, u;
};
var Ne = [[-1e6, -1e6], [1e6, 1e6]];
function c0(t, n, e) {
  return (t.x - e.x) * (n.y - t.y) - (t.x - n.x) * (e.y - t.y);
}
p.geom.delaunay = function(t) {
  return p.geom.voronoi().triangles(t);
};
p.geom.quadtree = function(t, n, e, r, i) {
  var a = Vn, u = ve, o;
  if (o = arguments.length)
    return a = f0, u = h0, o === 3 && (i = e, r = n, e = n = 0), s(t);
  function s(l) {
    var c, f = J(a), h = J(u), g, M, d, v, m, b, y, x;
    if (n != null)
      m = n, b = e, y = r, x = i;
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
    function z(L, C, A, D, R, N, I, F) {
      if (!(isNaN(A) || isNaN(D)))
        if (L.leaf) {
          var H = L.x, B = L.y;
          if (H != null)
            if (Q(H - A) + Q(B - D) < 0.01)
              T(L, C, A, D, R, N, I, F);
            else {
              var X = L.point;
              L.x = L.y = L.point = null, T(L, X, H, B, R, N, I, F), T(L, C, A, D, R, N, I, F);
            }
          else
            L.x = A, L.y = D, L.point = C;
        } else
          T(L, C, A, D, R, N, I, F);
    }
    function T(L, C, A, D, R, N, I, F) {
      var H = (R + I) * 0.5, B = (N + F) * 0.5, X = A >= H, K = D >= B, ft = K << 1 | X;
      L.leaf = !1, L = L.nodes[ft] || (L.nodes[ft] = Mu()), X ? R = H : I = H, K ? N = B : F = B, z(L, C, A, D, R, N, I, F);
    }
    var q = Mu();
    if (q.add = function(L) {
      z(q, L, +f(L, ++d), +h(L, d), m, b, y, x);
    }, q.visit = function(L) {
      oe(L, q, m, b, y, x);
    }, q.find = function(L) {
      return g0(q, L[0], L[1], m, b, y, x);
    }, d = -1, n == null) {
      for (; ++d < v; )
        z(q, l[d], g[d], M[d], m, b, y, x);
      --d;
    } else
      l.forEach(q.add);
    return g = M = l = c = null, q;
  }
  return s.x = function(l) {
    return arguments.length ? (a = l, s) : a;
  }, s.y = function(l) {
    return arguments.length ? (u = l, s) : u;
  }, s.extent = function(l) {
    return arguments.length ? (l == null ? n = e = r = i = null : (n = +l[0][0], e = +l[0][1], r = +l[1][0], i = +l[1][1]), s) : n == null ? null : [[n, e], [r, i]];
  }, s.size = function(l) {
    return arguments.length ? (l == null ? n = e = r = i = null : (n = e = 0, r = +l[0], i = +l[1]), s) : n == null ? null : [r - n, i - e];
  }, s;
};
function f0(t) {
  return t.x;
}
function h0(t) {
  return t.y;
}
function Mu() {
  return {
    leaf: !0,
    nodes: [],
    point: null,
    x: null,
    y: null
  };
}
function oe(t, n, e, r, i, a) {
  if (!t(n, e, r, i, a)) {
    var u = (e + i) * 0.5, o = (r + a) * 0.5, s = n.nodes;
    s[0] && oe(t, s[0], e, r, u, o), s[1] && oe(t, s[1], u, r, i, o), s[2] && oe(t, s[2], e, o, u, a), s[3] && oe(t, s[3], u, o, i, a);
  }
}
function g0(t, n, e, r, i, a, u) {
  var o = 1 / 0, s;
  return function l(c, f, h, g, M) {
    if (!(f > a || h > u || g < r || M < i)) {
      if (d = c.point) {
        var d, v = n - c.x, m = e - c.y, b = v * v + m * m;
        if (b < o) {
          var y = Math.sqrt(o = b);
          r = n - y, i = e - y, a = n + y, u = e + y, s = d;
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
  }(t, r, i, a, u), s;
}
p.interpolateRgb = Ta;
function Ta(t, n) {
  t = p.rgb(t), n = p.rgb(n);
  var e = t.r, r = t.g, i = t.b, a = n.r - e, u = n.g - r, o = n.b - i;
  return function(s) {
    return "#" + Fn(Math.round(e + a * s)) + Fn(Math.round(r + u * s)) + Fn(Math.round(i + o * s));
  };
}
p.interpolateObject = ml;
function ml(t, n) {
  var e = {}, r = {}, i;
  for (i in t)
    i in n ? e[i] = Cn(t[i], n[i]) : r[i] = t[i];
  for (i in n)
    i in t || (r[i] = n[i]);
  return function(a) {
    for (i in e)
      r[i] = e[i](a);
    return r;
  };
}
p.interpolateNumber = nn;
function nn(t, n) {
  return t = +t, n = +n, function(e) {
    return t * (1 - e) + n * e;
  };
}
p.interpolateString = yl;
function yl(t, n) {
  var e = La.lastIndex = ta.lastIndex = 0, r, i, a, u = -1, o = [], s = [];
  for (t = t + "", n = n + ""; (r = La.exec(t)) && (i = ta.exec(n)); )
    (a = i.index) > e && (a = n.slice(e, a), o[u] ? o[u] += a : o[++u] = a), (r = r[0]) === (i = i[0]) ? o[u] ? o[u] += i : o[++u] = i : (o[++u] = null, s.push({
      i: u,
      x: nn(r, i)
    })), e = ta.lastIndex;
  return e < n.length && (a = n.slice(e), o[u] ? o[u] += a : o[++u] = a), o.length < 2 ? s[0] ? (n = s[0].x, function(l) {
    return n(l) + "";
  }) : function() {
    return n;
  } : (n = s.length, function(l) {
    for (var c = 0, f; c < n; ++c)
      o[(f = s[c]).i] = f.x(l);
    return o.join("");
  });
}
var La = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ta = new RegExp(La.source, "g");
p.interpolate = Cn;
function Cn(t, n) {
  for (var e = p.interpolators.length, r; --e >= 0 && !(r = p.interpolators[e](t, n)); )
    return r;
}
p.interpolators = [function(t, n) {
  var e = typeof n;
  return (e === "string" ? er.has(n.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(n) ? Ta : yl : n instanceof Dn ? Ta : Array.isArray(n) ? yr : e === "object" && isNaN(n) ? ml : nn)(t, n);
}];
p.interpolateArray = yr;
function yr(t, n) {
  var e = [], r = [], i = t.length, a = n.length, u = Math.min(t.length, n.length), o;
  for (o = 0; o < u; ++o)
    e.push(Cn(t[o], n[o]));
  for (; o < i; ++o)
    r[o] = t[o];
  for (; o < a; ++o)
    r[o] = n[o];
  return function(s) {
    for (o = 0; o < u; ++o)
      r[o] = e[o](s);
    return r;
  };
}
var _l = function() {
  return ot;
}, p0 = p.map({
  linear: _l,
  poly: _0,
  quad: function() {
    return v0;
  },
  cubic: function() {
    return m0;
  },
  sin: function() {
    return w0;
  },
  exp: function() {
    return b0;
  },
  circle: function() {
    return x0;
  },
  elastic: S0,
  back: k0,
  bounce: function() {
    return P0;
  }
}), d0 = p.map({
  in: ot,
  out: vu,
  "in-out": mu,
  "out-in": function(t) {
    return mu(vu(t));
  }
});
p.ease = function(t) {
  var n = t.indexOf("-"), e = n >= 0 ? t.slice(0, n) : t, r = n >= 0 ? t.slice(n + 1) : "in";
  return e = p0.get(e) || _l, r = d0.get(r) || ot, M0(r(e.apply(null, _s.call(arguments, 1))));
};
function M0(t) {
  return function(n) {
    return n <= 0 ? 0 : n >= 1 ? 1 : t(n);
  };
}
function vu(t) {
  return function(n) {
    return 1 - t(1 - n);
  };
}
function mu(t) {
  return function(n) {
    return 0.5 * (n < 0.5 ? t(2 * n) : 2 - t(2 - 2 * n));
  };
}
function v0(t) {
  return t * t;
}
function m0(t) {
  return t * t * t;
}
function y0(t) {
  if (t <= 0)
    return 0;
  if (t >= 1)
    return 1;
  var n = t * t, e = n * t;
  return 4 * (t < 0.5 ? e : 3 * (t - n) + e - 0.75);
}
function _0(t) {
  return function(n) {
    return Math.pow(n, t);
  };
}
function w0(t) {
  return 1 - Math.cos(t * et);
}
function b0(t) {
  return Math.pow(2, 10 * (t - 1));
}
function x0(t) {
  return 1 - Math.sqrt(1 - t * t);
}
function S0(t, n) {
  var e;
  return arguments.length < 2 && (n = 0.45), arguments.length ? e = n / zt * Math.asin(1 / t) : (t = 1, e = n / 4), function(r) {
    return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - e) * zt / n);
  };
}
function k0(t) {
  return t || (t = 1.70158), function(n) {
    return n * n * ((t + 1) * n - t);
  };
}
function P0(t) {
  return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
}
p.interpolateHcl = E0;
function E0(t, n) {
  t = p.hcl(t), n = p.hcl(n);
  var e = t.h, r = t.c, i = t.l, a = n.h - e, u = n.c - r, o = n.l - i;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.c : r), isNaN(a) ? (a = 0, e = isNaN(e) ? n.h : e) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(s) {
    return Oi(e + a * s, r + u * s, i + o * s) + "";
  };
}
p.interpolateHsl = z0;
function z0(t, n) {
  t = p.hsl(t), n = p.hsl(n);
  var e = t.h, r = t.s, i = t.l, a = n.h - e, u = n.s - r, o = n.l - i;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.s : r), isNaN(a) ? (a = 0, e = isNaN(e) ? n.h : e) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(s) {
    return Ii(e + a * s, r + u * s, i + o * s) + "";
  };
}
p.interpolateLab = A0;
function A0(t, n) {
  t = p.lab(t), n = p.lab(n);
  var e = t.l, r = t.a, i = t.b, a = n.l - e, u = n.a - r, o = n.b - i;
  return function(s) {
    return Hs(e + a * s, r + u * s, i + o * s) + "";
  };
}
p.interpolateRound = wl;
function wl(t, n) {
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
    return new bl(r ? r.matrix : N0);
  })(t);
};
function bl(t) {
  var n = [t.a, t.b], e = [t.c, t.d], r = yu(n), i = xl(n, e), a = yu(q0(e, n, -i)) || 0;
  n[0] * e[1] < e[0] * n[1] && (n[0] *= -1, n[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(n[1], n[0]) : Math.atan2(-e[0], e[1])) * nt, this.translate = [t.e, t.f], this.scale = [r, a], this.skew = a ? Math.atan2(i, a) * nt : 0;
}
bl.prototype.toString = function() {
  return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
};
function xl(t, n) {
  return t[0] * n[0] + t[1] * n[1];
}
function yu(t) {
  var n = Math.sqrt(xl(t, t));
  return n && (t[0] /= n, t[1] /= n), n;
}
function q0(t, n, e) {
  return t[0] += e * n[0], t[1] += e * n[1], t;
}
var N0 = {
  a: 1,
  b: 0,
  c: 0,
  d: 1,
  e: 0,
  f: 0
};
p.interpolateTransform = Sl;
function Zn(t) {
  return t.length ? t.pop() + "," : "";
}
function T0(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var i = e.push("translate(", null, ",", null, ")");
    r.push({
      i: i - 4,
      x: nn(t[0], n[0])
    }, {
      i: i - 2,
      x: nn(t[1], n[1])
    });
  } else
    (n[0] || n[1]) && e.push("translate(" + n + ")");
}
function L0(t, n, e, r) {
  t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), r.push({
    i: e.push(Zn(e) + "rotate(", null, ")") - 2,
    x: nn(t, n)
  })) : n && e.push(Zn(e) + "rotate(" + n + ")");
}
function D0(t, n, e, r) {
  t !== n ? r.push({
    i: e.push(Zn(e) + "skewX(", null, ")") - 2,
    x: nn(t, n)
  }) : n && e.push(Zn(e) + "skewX(" + n + ")");
}
function R0(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var i = e.push(Zn(e) + "scale(", null, ",", null, ")");
    r.push({
      i: i - 4,
      x: nn(t[0], n[0])
    }, {
      i: i - 2,
      x: nn(t[1], n[1])
    });
  } else
    (n[0] !== 1 || n[1] !== 1) && e.push(Zn(e) + "scale(" + n + ")");
}
function Sl(t, n) {
  var e = [], r = [];
  return t = p.transform(t), n = p.transform(n), T0(t.translate, n.translate, e, r), L0(t.rotate, n.rotate, e, r), D0(t.skew, n.skew, e, r), R0(t.scale, n.scale, e, r), t = n = null, function(i) {
    for (var a = -1, u = r.length, o; ++a < u; )
      e[(o = r[a]).i] = o.x(i);
    return e.join("");
  };
}
function C0(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return (e - t) / n;
  };
}
function I0(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return Math.max(0, Math.min(1, (e - t) / n));
  };
}
p.layout = {};
p.layout.bundle = function() {
  return function(t) {
    for (var n = [], e = -1, r = t.length; ++e < r; )
      n.push(j0(t[e]));
    return n;
  };
};
function j0(t) {
  for (var n = t.source, e = t.target, r = O0(n, e), i = [n]; n !== r; )
    n = n.parent, i.push(n);
  for (var a = i.length; e !== r; )
    i.splice(a, 0, e), e = e.parent;
  return i;
}
function _u(t) {
  for (var n = [], e = t.parent; e != null; )
    n.push(t), t = e, e = e.parent;
  return n.push(t), n;
}
function O0(t, n) {
  if (t === n)
    return t;
  for (var e = _u(t), r = _u(n), i = e.pop(), a = r.pop(), u = null; i === a; )
    u = i, i = e.pop(), a = r.pop();
  return u;
}
p.layout.chord = function() {
  var t = {}, n, e, r, i, a = 0, u, o, s;
  function l() {
    var f = {}, h = [], g = p.range(i), M = [], d, v, m, b, y;
    for (n = [], e = [], d = 0, b = -1; ++b < i; ) {
      for (v = 0, y = -1; ++y < i; )
        v += r[b][y];
      h.push(v), M.push(p.range(i)), d += v;
    }
    for (u && g.sort(function(q, L) {
      return u(h[q], h[L]);
    }), o && M.forEach(function(q, L) {
      q.sort(function(C, A) {
        return o(r[L][C], r[L][A]);
      });
    }), d = (zt - a * i) / d, v = 0, b = -1; ++b < i; ) {
      for (m = v, y = -1; ++y < i; ) {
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
      }, v += a;
    }
    for (b = -1; ++b < i; )
      for (y = b - 1; ++y < i; ) {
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
    return arguments.length ? (i = (r = f) && r.length, n = e = null, t) : r;
  }, t.padding = function(f) {
    return arguments.length ? (a = f, n = e = null, t) : a;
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
  var t = {}, n = p.dispatch("start", "tick", "end"), e, r = [1, 1], i, a, u = 0.9, o = B0, s = Y0, l = -30, c = Q0, f = 0.1, h = 0.64, g = [], M = [], d, v, m;
  function b(x) {
    return function(P, _, w, S) {
      if (P.point !== x) {
        var z = P.cx - x.x, T = P.cy - x.y, q = S - _, L = z * z + T * T;
        if (q * q / h < L) {
          if (L < c) {
            var C = P.charge / L;
            x.px -= z * C, x.py -= T * C;
          }
          return !0;
        }
        if (P.point && L && L < c) {
          var C = P.pointCharge / L;
          x.px -= z * C, x.py -= T * C;
        }
      }
      return !P.charge;
    };
  }
  t.tick = function() {
    if ((a *= 0.99) < 5e-3)
      return e = null, n.end({
        type: "end",
        alpha: a = 0
      }), !0;
    var x = g.length, P = M.length, _, w, S, z, T, q, L, C, A;
    for (w = 0; w < P; ++w)
      S = M[w], z = S.source, T = S.target, C = T.x - z.x, A = T.y - z.y, (q = C * C + A * A) && (q = a * v[w] * ((q = Math.sqrt(q)) - d[w]) / q, C *= q, A *= q, T.x -= C * (L = z.weight + T.weight ? z.weight / (z.weight + T.weight) : 0.5), T.y -= A * L, z.x += C * (L = 1 - L), z.y += A * L);
    if ((L = a * f) && (C = r[0] / 2, A = r[1] / 2, w = -1, L))
      for (; ++w < x; )
        S = g[w], S.x += (C - S.x) * L, S.y += (A - S.y) * L;
    if (l)
      for (kl(_ = p.geom.quadtree(g), a, m), w = -1; ++w < x; )
        (S = g[w]).fixed || _.visit(b(S));
    for (w = -1; ++w < x; )
      S = g[w], S.fixed ? (S.x = S.px, S.y = S.py) : (S.x -= (S.px - (S.px = S.x)) * u, S.y -= (S.py - (S.py = S.y)) * u);
    n.tick({
      type: "tick",
      alpha: a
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
    return arguments.length ? (x = +x, a ? x > 0 ? a = x : (e.c = null, e.t = NaN, e = null, n.end({
      type: "end",
      alpha: a = 0
    })) : x > 0 && (n.start({
      type: "start",
      alpha: a = x
    }), e = or(t.tick)), t) : a;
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
    function q(L, C) {
      if (!z) {
        for (z = new Array(P), R = 0; R < P; ++R)
          z[R] = [];
        for (R = 0; R < _; ++R) {
          var A = M[R];
          z[A.source.index].push(A.target), z[A.target.index].push(A.source);
        }
      }
      for (var D = z[x], R = -1, N = D.length, I; ++R < N; )
        if (!isNaN(I = D[R][L]))
          return I;
      return Math.random() * C;
    }
    return t.resume();
  }, t.resume = function() {
    return t.alpha(0.1);
  }, t.stop = function() {
    return t.alpha(0);
  }, t.drag = function() {
    if (i || (i = p.behavior.drag().origin(ot).on("dragstart.force", F0).on("drag.force", y).on("dragend.force", G0)), !arguments.length)
      return i;
    this.on("mouseover.force", U0).on("mouseout.force", H0).call(i);
  };
  function y(x) {
    x.px = p.event.x, x.py = p.event.y, t.resume();
  }
  return p.rebind(t, n, "on");
};
function F0(t) {
  t.fixed |= 2;
}
function G0(t) {
  t.fixed &= -7;
}
function U0(t) {
  t.fixed |= 4, t.px = t.x, t.py = t.y;
}
function H0(t) {
  t.fixed &= -5;
}
function kl(t, n, e) {
  var r = 0, i = 0;
  if (t.charge = 0, !t.leaf)
    for (var a = t.nodes, u = a.length, o = -1, s; ++o < u; )
      s = a[o], s != null && (kl(s, n, e), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
  if (t.point) {
    t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
    var l = n * e[t.point.index];
    t.charge += t.pointCharge = l, r += l * t.point.x, i += l * t.point.y;
  }
  t.cx = r / t.charge, t.cy = i / t.charge;
}
var B0 = 20, Y0 = 1, Q0 = 1 / 0;
p.layout.hierarchy = function() {
  var t = W0, n = V0, e = Z0;
  function r(i) {
    var a = [i], u = [], o;
    for (i.depth = 0; (o = a.pop()) != null; )
      if (u.push(o), (l = n.call(r, o, o.depth)) && (s = l.length)) {
        for (var s, l, c; --s >= 0; )
          a.push(c = l[s]), c.parent = o, c.depth = o.depth + 1;
        e && (o.value = 0), o.children = l;
      } else
        e && (o.value = +e.call(r, o, o.depth) || 0), delete o.children;
    return Ht(i, function(f) {
      var h, g;
      t && (h = f.children) && h.sort(t), e && (g = f.parent) && (g.value += f.value);
    }), u;
  }
  return r.sort = function(i) {
    return arguments.length ? (t = i, r) : t;
  }, r.children = function(i) {
    return arguments.length ? (n = i, r) : n;
  }, r.value = function(i) {
    return arguments.length ? (e = i, r) : e;
  }, r.revalue = function(i) {
    return e && (ue(i, function(a) {
      a.children && (a.value = 0);
    }), Ht(i, function(a) {
      var u;
      a.children || (a.value = +e.call(r, a, a.depth) || 0), (u = a.parent) && (u.value += a.value);
    })), i;
  }, r;
};
function me(t, n) {
  return p.rebind(t, n, "sort", "children", "value"), t.nodes = t, t.links = X0, t;
}
function ue(t, n) {
  for (var e = [t]; (t = e.pop()) != null; )
    if (n(t), (i = t.children) && (r = i.length))
      for (var r, i; --r >= 0; )
        e.push(i[r]);
}
function Ht(t, n) {
  for (var e = [t], r = []; (t = e.pop()) != null; )
    if (r.push(t), (u = t.children) && (a = u.length))
      for (var i = -1, a, u; ++i < a; )
        e.push(u[i]);
  for (; (t = r.pop()) != null; )
    n(t);
}
function V0(t) {
  return t.children;
}
function Z0(t) {
  return t.value;
}
function W0(t, n) {
  return n.value - t.value;
}
function X0(t) {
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
  function e(a, u, o, s) {
    var l = a.children;
    if (a.x = u, a.y = a.depth * s, a.dx = o, a.dy = s, l && (f = l.length)) {
      var c = -1, f, h, g;
      for (o = a.value ? o / a.value : 0; ++c < f; )
        e(h = l[c], u, g = h.value * o, s), u += g;
    }
  }
  function r(a) {
    var u = a.children, o = 0;
    if (u && (l = u.length))
      for (var s = -1, l; ++s < l; )
        o = Math.max(o, r(u[s]));
    return 1 + o;
  }
  function i(a, u) {
    var o = t.call(this, a, u);
    return e(o[0], 0, n[0], n[1] / r(o[0])), o;
  }
  return i.size = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, me(i, t);
};
p.layout.pie = function() {
  var t = Number, n = wu, e = 0, r = zt, i = 0;
  function a(u) {
    var o = u.length, s = u.map(function(b, y) {
      return +t.call(a, b, y);
    }), l = +(typeof e == "function" ? e.apply(this, arguments) : e), c = (typeof r == "function" ? r.apply(this, arguments) : r) - l, f = Math.min(Math.abs(c) / o, +(typeof i == "function" ? i.apply(this, arguments) : i)), h = f * (c < 0 ? -1 : 1), g = p.sum(s), M = g ? (c - o * h) / g : 0, d = p.range(o), v = [], m;
    return n != null && d.sort(n === wu ? function(b, y) {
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
  return a.value = function(u) {
    return arguments.length ? (t = u, a) : t;
  }, a.sort = function(u) {
    return arguments.length ? (n = u, a) : n;
  }, a.startAngle = function(u) {
    return arguments.length ? (e = u, a) : e;
  }, a.endAngle = function(u) {
    return arguments.length ? (r = u, a) : r;
  }, a.padAngle = function(u) {
    return arguments.length ? (i = u, a) : i;
  }, a;
};
var wu = {};
p.layout.stack = function() {
  var t = ot, n = Da, e = Ra, r = J0, i = $0, a = K0;
  function u(o, s) {
    if (!(M = o.length))
      return o;
    var l = o.map(function(b, y) {
      return t.call(u, b, y);
    }), c = l.map(function(b) {
      return b.map(function(y, x) {
        return [i.call(u, y, x), a.call(u, y, x)];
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
    return arguments.length ? (n = typeof o == "function" ? o : th.get(o) || Da, u) : n;
  }, u.offset = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : nh.get(o) || Ra, u) : e;
  }, u.x = function(o) {
    return arguments.length ? (i = o, u) : i;
  }, u.y = function(o) {
    return arguments.length ? (a = o, u) : a;
  }, u.out = function(o) {
    return arguments.length ? (r = o, u) : r;
  }, u;
};
function $0(t) {
  return t.x;
}
function K0(t) {
  return t.y;
}
function J0(t, n, e) {
  t.y0 = n, t.y = e;
}
var th = p.map({
  "inside-out": function(t) {
    var n = t.length, e, r, i = t.map(eh), a = t.map(rh), u = p.range(n).sort(function(f, h) {
      return i[f] - i[h];
    }), o = 0, s = 0, l = [], c = [];
    for (e = 0; e < n; ++e)
      r = u[e], o < s ? (o += a[r], l.push(r)) : (s += a[r], c.push(r));
    return c.reverse().concat(l);
  },
  reverse: function(t) {
    return p.range(t.length).reverse();
  },
  default: Da
}), nh = p.map({
  silhouette: function(t) {
    var n = t.length, e = t[0].length, r = [], i = 0, a, u, o, s = [];
    for (u = 0; u < e; ++u) {
      for (a = 0, o = 0; a < n; a++)
        o += t[a][u][1];
      o > i && (i = o), r.push(o);
    }
    for (u = 0; u < e; ++u)
      s[u] = (i - r[u]) / 2;
    return s;
  },
  wiggle: function(t) {
    var n = t.length, e = t[0], r = e.length, i, a, u, o, s, l, c, f, h, g = [];
    for (g[0] = f = h = 0, a = 1; a < r; ++a) {
      for (i = 0, o = 0; i < n; ++i)
        o += t[i][a][1];
      for (i = 0, s = 0, c = e[a][0] - e[a - 1][0]; i < n; ++i) {
        for (u = 0, l = (t[i][a][1] - t[i][a - 1][1]) / (2 * c); u < i; ++u)
          l += (t[u][a][1] - t[u][a - 1][1]) / c;
        s += l * t[i][a][1];
      }
      g[a] = f -= o ? s / o * c : 0, f < h && (h = f);
    }
    for (a = 0; a < r; ++a)
      g[a] -= h;
    return g;
  },
  expand: function(t) {
    var n = t.length, e = t[0].length, r = 1 / n, i, a, u, o = [];
    for (a = 0; a < e; ++a) {
      for (i = 0, u = 0; i < n; i++)
        u += t[i][a][1];
      if (u)
        for (i = 0; i < n; i++)
          t[i][a][1] /= u;
      else
        for (i = 0; i < n; i++)
          t[i][a][1] = r;
    }
    for (a = 0; a < e; ++a)
      o[a] = 0;
    return o;
  },
  zero: Ra
});
function Da(t) {
  return p.range(t.length);
}
function Ra(t) {
  for (var n = -1, e = t[0].length, r = []; ++n < e; )
    r[n] = 0;
  return r;
}
function eh(t) {
  for (var n = 1, e = 0, r = t[0][1], i, a = t.length; n < a; ++n)
    (i = t[n][1]) > r && (e = n, r = i);
  return e;
}
function rh(t) {
  return t.reduce(ah, 0);
}
function ah(t, n) {
  return t + n[1];
}
p.layout.histogram = function() {
  var t = !0, n = Number, e = oh, r = ih;
  function i(a, h) {
    for (var o = [], s = a.map(n, this), l = e.call(this, s, h), c = r.call(this, l, s, h), f, h = -1, g = s.length, M = c.length - 1, d = t ? 1 : 1 / g, v; ++h < M; )
      f = o[h] = [], f.dx = c[h + 1] - (f.x = c[h]), f.y = 0;
    if (M > 0)
      for (h = -1; ++h < g; )
        v = s[h], v >= l[0] && v <= l[1] && (f = o[p.bisect(c, v, 1, M) - 1], f.y += d, f.push(a[h]));
    return o;
  }
  return i.value = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.range = function(a) {
    return arguments.length ? (e = J(a), i) : e;
  }, i.bins = function(a) {
    return arguments.length ? (r = typeof a == "number" ? function(u) {
      return Pl(u, a);
    } : J(a), i) : r;
  }, i.frequency = function(a) {
    return arguments.length ? (t = !!a, i) : t;
  }, i;
};
function ih(t, n) {
  return Pl(t, Math.ceil(Math.log(n.length) / Math.LN2 + 1));
}
function Pl(t, n) {
  for (var e = -1, r = +t[0], i = (t[1] - r) / n, a = []; ++e <= n; )
    a[e] = i * e + r;
  return a;
}
function oh(t) {
  return [p.min(t), p.max(t)];
}
p.layout.pack = function() {
  var t = p.layout.hierarchy().sort(uh), n = 0, e = [1, 1], r;
  function i(a, u) {
    var o = t.call(this, a, u), s = o[0], l = e[0], c = e[1], f = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
      return r;
    };
    if (s.x = s.y = 0, Ht(s, function(g) {
      g.r = +f(g.value);
    }), Ht(s, Su), n) {
      var h = n * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / c)) / 2;
      Ht(s, function(g) {
        g.r += h;
      }), Ht(s, Su), Ht(s, function(g) {
        g.r -= h;
      });
    }
    return El(s, l / 2, c / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / c)), o;
  }
  return i.size = function(a) {
    return arguments.length ? (e = a, i) : e;
  }, i.radius = function(a) {
    return arguments.length ? (r = a == null || typeof a == "function" ? a : +a, i) : r;
  }, i.padding = function(a) {
    return arguments.length ? (n = +a, i) : n;
  }, me(i, t);
};
function uh(t, n) {
  return t.value - n.value;
}
function na(t, n) {
  var e = t._pack_next;
  t._pack_next = n, n._pack_prev = t, n._pack_next = e, e._pack_prev = n;
}
function bu(t, n) {
  t._pack_next = n, n._pack_prev = t;
}
function xu(t, n) {
  var e = n.x - t.x, r = n.y - t.y, i = t.r + n.r;
  return 0.999 * i * i > e * e + r * r;
}
function Su(t) {
  if (!(n = t.children) || !(h = n.length))
    return;
  var n, e = 1 / 0, r = -1 / 0, i = 1 / 0, a = -1 / 0, u, o, s, l, c, f, h;
  function g(x) {
    e = Math.min(x.x - x.r, e), r = Math.max(x.x + x.r, r), i = Math.min(x.y - x.r, i), a = Math.max(x.y + x.r, a);
  }
  if (n.forEach(sh), u = n[0], u.x = -u.r, u.y = 0, g(u), h > 1 && (o = n[1], o.x = o.r, o.y = 0, g(o), h > 2))
    for (s = n[2], ku(u, o, s), g(s), na(u, s), u._pack_prev = s, na(s, o), o = u._pack_next, l = 3; l < h; l++) {
      ku(u, o, s = n[l]);
      var M = 0, d = 1, v = 1;
      for (c = o._pack_next; c !== o; c = c._pack_next, d++)
        if (xu(c, s)) {
          M = 1;
          break;
        }
      if (M == 1)
        for (f = u._pack_prev; f !== c._pack_prev && !xu(f, s); f = f._pack_prev, v++)
          ;
      M ? (d < v || d == v && o.r < u.r ? bu(u, o = c) : bu(u = f, o), l--) : (na(u, s), o = s, g(s));
    }
  var m = (e + r) / 2, b = (i + a) / 2, y = 0;
  for (l = 0; l < h; l++)
    s = n[l], s.x -= m, s.y -= b, y = Math.max(y, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
  t.r = y, n.forEach(lh);
}
function sh(t) {
  t._pack_next = t._pack_prev = t;
}
function lh(t) {
  delete t._pack_next, delete t._pack_prev;
}
function El(t, n, e, r) {
  var i = t.children;
  if (t.x = n += r * t.x, t.y = e += r * t.y, t.r *= r, i)
    for (var a = -1, u = i.length; ++a < u; )
      El(i[a], n, e, r);
}
function ku(t, n, e) {
  var r = t.r + e.r, i = n.x - t.x, a = n.y - t.y;
  if (r && (i || a)) {
    var u = n.r + e.r, o = i * i + a * a;
    u *= u, r *= r;
    var s = 0.5 + (r - u) / (2 * o), l = Math.sqrt(Math.max(0, 2 * u * (r + o) - (r -= o) * r - u * u)) / (2 * o);
    e.x = t.x + s * i + l * a, e.y = t.y + s * a - l * i;
  } else
    e.x = t.x + r, e.y = t.y;
}
p.layout.tree = function() {
  var t = p.layout.hierarchy().sort(null).value(null), n = zl, e = [1, 1], r = null;
  function i(c, f) {
    var h = t.call(this, c, f), g = h[0], M = a(g);
    if (Ht(M, u), M.parent.m = -M.z, ue(M, o), r)
      ue(g, l);
    else {
      var d = g, v = g, m = g;
      ue(g, function(P) {
        P.x < d.x && (d = P), P.x > v.x && (v = P), P.depth > m.depth && (m = P);
      });
      var b = n(d, v) / 2 - d.x, y = e[0] / (v.x + n(v, d) / 2 + b), x = e[1] / (m.depth || 1);
      ue(g, function(P) {
        P.x = (P.x + b) * y, P.y = P.depth * x;
      });
    }
    return h;
  }
  function a(c) {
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
      fh(c);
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
      for (var g = c, M = c, d = f, v = g.parent.children[0], m = g.m, b = M.m, y = d.m, x = v.m, P; d = ra(d), g = ea(g), d && g; )
        v = ea(v), M = ra(M), M.a = c, P = d.z + y - g.z - m + n(d._, g._), P > 0 && (ch(hh(d, c, h), c, P), m += P, b += P), y += d.m, m += g.m, x += v.m, b += M.m;
      d && !ra(M) && (M.t = d, M.m += y - b), g && !ea(v) && (v.t = g, v.m += m - x, h = c);
    }
    return h;
  }
  function l(c) {
    c.x *= e[0], c.y = c.depth * e[1];
  }
  return i.separation = function(c) {
    return arguments.length ? (n = c, i) : n;
  }, i.size = function(c) {
    return arguments.length ? (r = (e = c) == null ? l : null, i) : r ? null : e;
  }, i.nodeSize = function(c) {
    return arguments.length ? (r = (e = c) == null ? null : l, i) : r ? e : null;
  }, me(i, t);
};
function zl(t, n) {
  return t.parent == n.parent ? 1 : 2;
}
function ea(t) {
  var n = t.children;
  return n.length ? n[0] : t.t;
}
function ra(t) {
  var n = t.children, e;
  return (e = n.length) ? n[e - 1] : t.t;
}
function ch(t, n, e) {
  var r = e / (n.i - t.i);
  n.c -= r, n.s += e, t.c += r, n.z += e, n.m += e;
}
function fh(t) {
  for (var n = 0, e = 0, r = t.children, i = r.length, a; --i >= 0; )
    a = r[i], a.z += n, a.m += n, n += a.s + (e += a.c);
}
function hh(t, n, e) {
  return t.a.parent === n.parent ? t.a : e;
}
p.layout.cluster = function() {
  var t = p.layout.hierarchy().sort(null).value(null), n = zl, e = [1, 1], r = !1;
  function i(a, u) {
    var o = t.call(this, a, u), s = o[0], l, c = 0;
    Ht(s, function(d) {
      var v = d.children;
      v && v.length ? (d.x = ph(v), d.y = gh(v)) : (d.x = l ? c += n(d, l) : 0, d.y = 0, l = d);
    });
    var f = Al(s), h = ql(s), g = f.x - n(f, h) / 2, M = h.x + n(h, f) / 2;
    return Ht(s, r ? function(d) {
      d.x = (d.x - s.x) * e[0], d.y = (s.y - d.y) * e[1];
    } : function(d) {
      d.x = (d.x - g) / (M - g) * e[0], d.y = (1 - (s.y ? d.y / s.y : 1)) * e[1];
    }), o;
  }
  return i.separation = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.size = function(a) {
    return arguments.length ? (r = (e = a) == null, i) : r ? null : e;
  }, i.nodeSize = function(a) {
    return arguments.length ? (r = (e = a) != null, i) : r ? e : null;
  }, me(i, t);
};
function gh(t) {
  return 1 + p.max(t, function(n) {
    return n.y;
  });
}
function ph(t) {
  return t.reduce(function(n, e) {
    return n + e.x;
  }, 0) / t.length;
}
function Al(t) {
  var n = t.children;
  return n && n.length ? Al(n[0]) : t;
}
function ql(t) {
  var n = t.children, e;
  return n && (e = n.length) ? ql(n[e - 1]) : t;
}
p.layout.treemap = function() {
  var t = p.layout.hierarchy(), n = Math.round, e = [1, 1], r = null, i = aa, a = !1, u, o = "squarify", s = 0.5 * (1 + Math.sqrt(5));
  function l(d, v) {
    for (var m = -1, b = d.length, y, x; ++m < b; )
      x = (y = d[m]).value * (v < 0 ? 0 : v), y.area = isNaN(x) || x <= 0 ? 0 : x;
  }
  function c(d) {
    var v = d.children;
    if (v && v.length) {
      var m = i(d), b = [], y = v.slice(), x, P = 1 / 0, _, w = o === "slice" ? m.dx : o === "dice" ? m.dy : o === "slice-dice" ? d.depth & 1 ? m.dy : m.dx : Math.min(m.dx, m.dy), S;
      for (l(y, m.dx * m.dy / d.value), b.area = 0; (S = y.length) > 0; )
        b.push(x = y[S - 1]), b.area += x.area, o !== "squarify" || (_ = h(b, w)) <= P ? (y.pop(), P = _) : (b.area -= b.pop().area, g(b, w, m, !1), w = Math.min(m.dx, m.dy), b.length = b.area = 0, P = 1 / 0);
      b.length && (g(b, w, m, !0), b.length = b.area = 0), v.forEach(c);
    }
  }
  function f(d) {
    var v = d.children;
    if (v && v.length) {
      var m = i(d), b = v.slice(), y, x = [];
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
    return m.x = m.y = 0, m.value ? (m.dx = e[0], m.dy = e[1]) : m.dx = m.dy = 0, u && t.revalue(m), l([m], m.dx * m.dy / m.value), (u ? f : c)(m), a && (u = v), v;
  }
  return M.size = function(d) {
    return arguments.length ? (e = d, M) : e;
  }, M.padding = function(d) {
    if (!arguments.length)
      return r;
    function v(y) {
      var x = d.call(M, y, y.depth);
      return x == null ? aa(y) : Pu(y, typeof x == "number" ? [x, x, x, x] : x);
    }
    function m(y) {
      return Pu(y, d);
    }
    var b;
    return i = (r = d) == null ? aa : (b = typeof d) == "function" ? v : (b === "number" && (d = [d, d, d, d]), m), M;
  }, M.round = function(d) {
    return arguments.length ? (n = d ? Math.round : Number, M) : n != Number;
  }, M.sticky = function(d) {
    return arguments.length ? (a = d, u = null, M) : a;
  }, M.ratio = function(d) {
    return arguments.length ? (s = d, M) : s;
  }, M.mode = function(d) {
    return arguments.length ? (o = d + "", M) : o;
  }, me(M, t);
};
function aa(t) {
  return {
    x: t.x,
    y: t.y,
    dx: t.dx,
    dy: t.dy
  };
}
function Pu(t, n) {
  var e = t.x + n[3], r = t.y + n[0], i = t.dx - n[1] - n[3], a = t.dy - n[0] - n[2];
  return i < 0 && (e += i / 2, i = 0), a < 0 && (r += a / 2, a = 0), {
    x: e,
    y: r,
    dx: i,
    dy: a
  };
}
p.random = {
  normal: function(t, n) {
    var e = arguments.length;
    return e < 2 && (n = 1), e < 1 && (t = 0), function() {
      var r, i, a;
      do
        r = Math.random() * 2 - 1, i = Math.random() * 2 - 1, a = r * r + i * i;
      while (!a || a > 1);
      return t + n * r * Math.sqrt(-2 * Math.log(a) / a);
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
function Qe(t) {
  return t.rangeExtent ? t.rangeExtent() : Wn(t.range());
}
function dh(t, n, e, r) {
  var i = e(t[0], t[1]), a = r(n[0], n[1]);
  return function(u) {
    return a(i(u));
  };
}
function _r(t, n) {
  var e = 0, r = t.length - 1, i = t[e], a = t[r], u;
  return a < i && (u = e, e = r, r = u, u = i, i = a, a = u), t[e] = n.floor(i), t[r] = n.ceil(a), t;
}
function Eu(t) {
  return t ? {
    floor: function(n) {
      return Math.floor(n / t) * t;
    },
    ceil: function(n) {
      return Math.ceil(n / t) * t;
    }
  } : Mh;
}
var Mh = {
  floor: ot,
  ceil: ot
};
function vh(t, n, e, r) {
  var i = [], a = [], u = 0, o = Math.min(t.length, n.length) - 1;
  for (t[o] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++u <= o; )
    i.push(e(t[u - 1], t[u])), a.push(r(n[u - 1], n[u]));
  return function(s) {
    var l = p.bisect(t, s, 1, o) - 1;
    return a[l](i[l](s));
  };
}
p.scale.linear = function() {
  return Nl([0, 1], [0, 1], Cn, !1);
};
function Nl(t, n, e, r) {
  var i, a;
  function u() {
    var s = Math.min(t.length, n.length) > 2 ? vh : dh, l = r ? I0 : C0;
    return i = s(t, n, l, e), a = s(n, t, l, Cn), o;
  }
  function o(s) {
    return i(s);
  }
  return o.invert = function(s) {
    return a(s);
  }, o.domain = function(s) {
    return arguments.length ? (t = s.map(Number), u()) : t;
  }, o.range = function(s) {
    return arguments.length ? (n = s, u()) : n;
  }, o.rangeRound = function(s) {
    return o.range(s).interpolate(wl);
  }, o.clamp = function(s) {
    return arguments.length ? (r = s, u()) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (e = s, u()) : e;
  }, o.ticks = function(s) {
    return $i(t, s);
  }, o.tickFormat = function(s, l) {
    return Ki(t, s, l);
  }, o.nice = function(s) {
    return Tl(t, s), u();
  }, o.copy = function() {
    return Nl(t, n, e, r);
  }, u();
}
function Xi(t, n) {
  return p.rebind(t, n, "range", "rangeRound", "interpolate", "clamp");
}
function Tl(t, n) {
  return _r(t, Eu(Xn(t, n)[2])), _r(t, Eu(Xn(t, n)[2])), t;
}
function Xn(t, n) {
  n == null && (n = 10);
  var e = Wn(t), r = e[1] - e[0], i = Math.pow(10, Math.floor(Math.log(r / n) / Math.LN10)), a = n / r * i;
  return a <= 0.15 ? i *= 10 : a <= 0.35 ? i *= 5 : a <= 0.75 && (i *= 2), e[0] = Math.ceil(e[0] / i) * i, e[1] = Math.floor(e[1] / i) * i + i * 0.5, e[2] = i, e;
}
function $i(t, n) {
  return p.range.apply(p, Xn(t, n));
}
function Ki(t, n, e) {
  var r = Xn(t, n);
  if (e) {
    var i = $s.exec(e);
    if (i.shift(), i[8] === "s") {
      var a = p.formatPrefix(Math.max(Q(r[0]), Q(r[1])));
      return i[7] || (i[7] = "." + wr(a.scale(r[2]))), i[8] = "f", e = p.format(i.join("")), function(u) {
        return e(a.scale(u)) + a.symbol;
      };
    }
    i[7] || (i[7] = "." + yh(i[8], r)), e = i.join("");
  } else
    e = ",." + wr(r[2]) + "f";
  return p.format(e);
}
var mh = {
  s: 1,
  g: 1,
  p: 1,
  r: 1,
  e: 1
};
function wr(t) {
  return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
}
function yh(t, n) {
  var e = wr(n[2]);
  return t in mh ? Math.abs(e - wr(Math.max(Q(n[0]), Q(n[1])))) + +(t !== "e") : e - (t === "%") * 2;
}
p.scale.log = function() {
  return Ll(p.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
};
function Ll(t, n, e, r) {
  function i(o) {
    return (e ? Math.log(o < 0 ? 0 : o) : -Math.log(o > 0 ? 0 : -o)) / Math.log(n);
  }
  function a(o) {
    return e ? Math.pow(n, o) : -Math.pow(n, -o);
  }
  function u(o) {
    return t(i(o));
  }
  return u.invert = function(o) {
    return a(t.invert(o));
  }, u.domain = function(o) {
    return arguments.length ? (e = o[0] >= 0, t.domain((r = o.map(Number)).map(i)), u) : r;
  }, u.base = function(o) {
    return arguments.length ? (n = +o, t.domain(r.map(i)), u) : n;
  }, u.nice = function() {
    var o = _r(r.map(i), e ? Math : _h);
    return t.domain(o), r = o.map(a), u;
  }, u.ticks = function() {
    var o = Wn(r), s = [], l = o[0], c = o[1], f = Math.floor(i(l)), h = Math.ceil(i(c)), g = n % 1 ? 2 : n;
    if (isFinite(h - f)) {
      if (e) {
        for (; f < h; f++)
          for (var M = 1; M < g; M++)
            s.push(a(f) * M);
        s.push(a(f));
      } else
        for (s.push(a(f)); f++ < h; )
          for (var M = g - 1; M > 0; M--)
            s.push(a(f) * M);
      for (f = 0; s[f] < l; f++)
        ;
      for (h = s.length; s[h - 1] > c; h--)
        ;
      s = s.slice(f, h);
    }
    return s;
  }, u.tickFormat = function(o, s) {
    if (!arguments.length)
      return zu;
    arguments.length < 2 ? s = zu : typeof s != "function" && (s = p.format(s));
    var l = Math.max(1, n * o / u.ticks().length);
    return function(c) {
      var f = c / a(Math.round(i(c)));
      return f * n < n - 0.5 && (f *= n), f <= l ? s(c) : "";
    };
  }, u.copy = function() {
    return Ll(t.copy(), n, e, r);
  }, Xi(u, t);
}
var zu = p.format(".0e"), _h = {
  floor: function(t) {
    return -Math.ceil(-t);
  },
  ceil: function(t) {
    return -Math.floor(-t);
  }
};
p.scale.pow = function() {
  return Dl(p.scale.linear(), 1, [0, 1]);
};
function Dl(t, n, e) {
  var r = Te(n), i = Te(1 / n);
  function a(u) {
    return t(r(u));
  }
  return a.invert = function(u) {
    return i(t.invert(u));
  }, a.domain = function(u) {
    return arguments.length ? (t.domain((e = u.map(Number)).map(r)), a) : e;
  }, a.ticks = function(u) {
    return $i(e, u);
  }, a.tickFormat = function(u, o) {
    return Ki(e, u, o);
  }, a.nice = function(u) {
    return a.domain(Tl(e, u));
  }, a.exponent = function(u) {
    return arguments.length ? (r = Te(n = u), i = Te(1 / n), t.domain(e.map(r)), a) : n;
  }, a.copy = function() {
    return Dl(t.copy(), n, e);
  }, Xi(a, t);
}
function Te(t) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t);
  };
}
p.scale.sqrt = function() {
  return p.scale.pow().exponent(0.5);
};
p.scale.ordinal = function() {
  return Rl([], {
    t: "range",
    a: [[]]
  });
};
function Rl(t, n) {
  var e, r, i;
  function a(o) {
    return r[((e.get(o) || (n.t === "range" ? e.set(o, t.push(o)) : NaN)) - 1) % r.length];
  }
  function u(o, s) {
    return p.range(t.length).map(function(l) {
      return o + s * l;
    });
  }
  return a.domain = function(o) {
    if (!arguments.length)
      return t;
    t = [], e = new Jt();
    for (var s = -1, l = o.length, c; ++s < l; )
      e.has(c = o[s]) || e.set(c, t.push(c));
    return a[n.t].apply(a, n.a);
  }, a.range = function(o) {
    return arguments.length ? (r = o, i = 0, n = {
      t: "range",
      a: arguments
    }, a) : r;
  }, a.rangePoints = function(o, s) {
    arguments.length < 2 && (s = 0);
    var l = o[0], c = o[1], f = t.length < 2 ? (l = (l + c) / 2, 0) : (c - l) / (t.length - 1 + s);
    return r = u(l + f * s / 2, f), i = 0, n = {
      t: "rangePoints",
      a: arguments
    }, a;
  }, a.rangeRoundPoints = function(o, s) {
    arguments.length < 2 && (s = 0);
    var l = o[0], c = o[1], f = t.length < 2 ? (l = c = Math.round((l + c) / 2), 0) : (c - l) / (t.length - 1 + s) | 0;
    return r = u(l + Math.round(f * s / 2 + (c - l - (t.length - 1 + s) * f) / 2), f), i = 0, n = {
      t: "rangeRoundPoints",
      a: arguments
    }, a;
  }, a.rangeBands = function(o, s, l) {
    arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
    var c = o[1] < o[0], f = o[c - 0], h = o[1 - c], g = (h - f) / (t.length - s + 2 * l);
    return r = u(f + g * l, g), c && r.reverse(), i = g * (1 - s), n = {
      t: "rangeBands",
      a: arguments
    }, a;
  }, a.rangeRoundBands = function(o, s, l) {
    arguments.length < 2 && (s = 0), arguments.length < 3 && (l = s);
    var c = o[1] < o[0], f = o[c - 0], h = o[1 - c], g = Math.floor((h - f) / (t.length - s + 2 * l));
    return r = u(f + Math.round((h - f - (t.length - s) * g) / 2), g), c && r.reverse(), i = Math.round(g * (1 - s)), n = {
      t: "rangeRoundBands",
      a: arguments
    }, a;
  }, a.rangeBand = function() {
    return i;
  }, a.rangeExtent = function() {
    return Wn(n.a[0]);
  }, a.copy = function() {
    return Rl(t, n);
  }, a.domain(t);
}
p.scale.category10 = function() {
  return p.scale.ordinal().range(wh);
};
p.scale.category20 = function() {
  return p.scale.ordinal().range(bh);
};
p.scale.category20b = function() {
  return p.scale.ordinal().range(xh);
};
p.scale.category20c = function() {
  return p.scale.ordinal().range(Sh);
};
var wh = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(qr), bh = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(qr), xh = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(qr), Sh = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(qr);
p.scale.quantile = function() {
  return Cl([], []);
};
function Cl(t, n) {
  var e;
  function r() {
    var a = 0, u = n.length;
    for (e = []; ++a < u; )
      e[a - 1] = p.quantile(t, a / u);
    return i;
  }
  function i(a) {
    if (!isNaN(a = +a))
      return n[p.bisect(e, a)];
  }
  return i.domain = function(a) {
    return arguments.length ? (t = a.map(An).filter(Kt).sort(Jn), r()) : t;
  }, i.range = function(a) {
    return arguments.length ? (n = a, r()) : n;
  }, i.quantiles = function() {
    return e;
  }, i.invertExtent = function(a) {
    return a = n.indexOf(a), a < 0 ? [NaN, NaN] : [a > 0 ? e[a - 1] : t[0], a < e.length ? e[a] : t[t.length - 1]];
  }, i.copy = function() {
    return Cl(t, n);
  }, r();
}
p.scale.quantize = function() {
  return Il(0, 1, [0, 1]);
};
function Il(t, n, e) {
  var r, i;
  function a(o) {
    return e[Math.max(0, Math.min(i, Math.floor(r * (o - t))))];
  }
  function u() {
    return r = e.length / (n - t), i = e.length - 1, a;
  }
  return a.domain = function(o) {
    return arguments.length ? (t = +o[0], n = +o[o.length - 1], u()) : [t, n];
  }, a.range = function(o) {
    return arguments.length ? (e = o, u()) : e;
  }, a.invertExtent = function(o) {
    return o = e.indexOf(o), o = o < 0 ? NaN : o / r + t, [o, o + 1 / r];
  }, a.copy = function() {
    return Il(t, n, e);
  }, u();
}
p.scale.threshold = function() {
  return jl([0.5], [0, 1]);
};
function jl(t, n) {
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
    return jl(t, n);
  }, e;
}
p.scale.identity = function() {
  return Ol([0, 1]);
};
function Ol(t) {
  function n(e) {
    return +e;
  }
  return n.invert = n, n.domain = n.range = function(e) {
    return arguments.length ? (t = e.map(n), n) : t;
  }, n.ticks = function(e) {
    return $i(t, e);
  }, n.tickFormat = function(e, r) {
    return Ki(t, e, r);
  }, n.copy = function() {
    return Ol(t);
  }, n;
}
p.svg = {};
function kh() {
  return 0;
}
p.svg.arc = function() {
  var t = Ph, n = Eh, e = kh, r = Le, i = Fl, a = Gl, u = zh;
  function o() {
    var l = Math.max(0, +t.apply(this, arguments)), c = Math.max(0, +n.apply(this, arguments)), f = i.apply(this, arguments) - et, h = a.apply(this, arguments) - et, g = Math.abs(h - f), M = f > h ? 0 : 1;
    if (c < l && (d = c, c = l, l = d), g >= lf)
      return s(c, M) + (l ? s(l, 1 - M) : "") + "Z";
    var d, v, m, b, y = 0, x = 0, P, _, w, S, z, T, q, L, C = [];
    if ((b = (+u.apply(this, arguments) || 0) / 2) && (m = r === Le ? Math.sqrt(l * l + c * c) : +r.apply(this, arguments), M || (x *= -1), c && (x = gn(m / c * Math.sin(b))), l && (y = gn(m / l * Math.sin(b)))), c) {
      P = c * Math.cos(f + x), _ = c * Math.sin(f + x), w = c * Math.cos(h - x), S = c * Math.sin(h - x);
      var A = Math.abs(h - f - 2 * x) <= V ? 0 : 1;
      if (x && De(P, _, w, S) === M ^ A) {
        var D = (f + h) / 2;
        P = c * Math.cos(D), _ = c * Math.sin(D), w = S = null;
      }
    } else
      P = _ = 0;
    if (l) {
      z = l * Math.cos(h - y), T = l * Math.sin(h - y), q = l * Math.cos(f + y), L = l * Math.sin(f + y);
      var R = Math.abs(f - h + 2 * y) <= V ? 0 : 1;
      if (y && De(z, T, q, L) === 1 - M ^ R) {
        var N = (f + h) / 2;
        z = l * Math.cos(N), T = l * Math.sin(N), q = L = null;
      }
    } else
      z = T = 0;
    if (g > O && (d = Math.min(Math.abs(c - l) / 2, +e.apply(this, arguments))) > 1e-3) {
      v = l < c ^ M ? 0 : 1;
      var I = d, F = d;
      if (g < V) {
        var H = q == null ? [z, T] : w == null ? [P, _] : qa([P, _], [q, L], [w, S], [z, T]), B = P - H[0], X = _ - H[1], K = w - H[0], ft = S - H[1], Mt = 1 / Math.sin(Math.acos((B * K + X * ft) / (Math.sqrt(B * B + X * X) * Math.sqrt(K * K + ft * ft))) / 2), ht = Math.sqrt(H[0] * H[0] + H[1] * H[1]);
        F = Math.min(d, (l - ht) / (Mt - 1)), I = Math.min(d, (c - ht) / (Mt + 1));
      }
      if (w != null) {
        var yt = Re(q == null ? [z, T] : [q, L], [P, _], c, I, M), lt = Re([w, S], [z, T], c, I, M);
        d === I ? C.push("M", yt[0], "A", I, ",", I, " 0 0,", v, " ", yt[1], "A", c, ",", c, " 0 ", 1 - M ^ De(yt[1][0], yt[1][1], lt[1][0], lt[1][1]), ",", M, " ", lt[1], "A", I, ",", I, " 0 0,", v, " ", lt[0]) : C.push("M", yt[0], "A", I, ",", I, " 0 1,", v, " ", lt[0]);
      } else
        C.push("M", P, ",", _);
      if (q != null) {
        var _t = Re([P, _], [q, L], l, -F, M), wn = Re([z, T], w == null ? [P, _] : [w, S], l, -F, M);
        d === F ? C.push("L", wn[0], "A", F, ",", F, " 0 0,", v, " ", wn[1], "A", l, ",", l, " 0 ", M ^ De(wn[1][0], wn[1][1], _t[1][0], _t[1][1]), ",", 1 - M, " ", _t[1], "A", F, ",", F, " 0 0,", v, " ", _t[0]) : C.push("L", wn[0], "A", F, ",", F, " 0 0,", v, " ", _t[0]);
      } else
        C.push("L", z, ",", T);
    } else
      C.push("M", P, ",", _), w != null && C.push("A", c, ",", c, " 0 ", A, ",", M, " ", w, ",", S), C.push("L", z, ",", T), q != null && C.push("A", l, ",", l, " 0 ", R, ",", 1 - M, " ", q, ",", L);
    return C.push("Z"), C.join("");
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
    return arguments.length ? (r = l == Le ? Le : J(l), o) : r;
  }, o.startAngle = function(l) {
    return arguments.length ? (i = J(l), o) : i;
  }, o.endAngle = function(l) {
    return arguments.length ? (a = J(l), o) : a;
  }, o.padAngle = function(l) {
    return arguments.length ? (u = J(l), o) : u;
  }, o.centroid = function() {
    var l = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2, c = (+i.apply(this, arguments) + +a.apply(this, arguments)) / 2 - et;
    return [Math.cos(c) * l, Math.sin(c) * l];
  }, o;
};
var Le = "auto";
function Ph(t) {
  return t.innerRadius;
}
function Eh(t) {
  return t.outerRadius;
}
function Fl(t) {
  return t.startAngle;
}
function Gl(t) {
  return t.endAngle;
}
function zh(t) {
  return t && t.padAngle;
}
function De(t, n, e, r) {
  return (t - e) * n - (n - r) * t > 0 ? 0 : 1;
}
function Re(t, n, e, r, i) {
  var a = t[0] - n[0], u = t[1] - n[1], o = (i ? r : -r) / Math.sqrt(a * a + u * u), s = o * u, l = -o * a, c = t[0] + s, f = t[1] + l, h = n[0] + s, g = n[1] + l, M = (c + h) / 2, d = (f + g) / 2, v = h - c, m = g - f, b = v * v + m * m, y = e - r, x = c * g - h * f, P = (m < 0 ? -1 : 1) * Math.sqrt(Math.max(0, y * y * b - x * x)), _ = (x * m - v * P) / b, w = (-x * v - m * P) / b, S = (x * m + v * P) / b, z = (-x * v + m * P) / b, T = _ - M, q = w - d, L = S - M, C = z - d;
  return T * T + q * q > L * L + C * C && (_ = S, w = z), [[_ - s, w - l], [_ * e / y, w * e / y]];
}
function Ul(t) {
  var n = Vn, e = ve, r = de, i = It, a = i.key, u = 0.7;
  function o(s) {
    var l = [], c = [], f = -1, h = s.length, g, M = J(n), d = J(e);
    function v() {
      l.push("M", i(t(c), u));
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
    return arguments.length ? (typeof s == "function" ? a = i = s : a = (i = Ji.get(s) || It).key, o) : a;
  }, o.tension = function(s) {
    return arguments.length ? (u = s, o) : u;
  }, o;
}
p.svg.line = function() {
  return Ul(ot);
};
var Ji = p.map({
  linear: It,
  "linear-closed": Hl,
  step: Ah,
  "step-before": to,
  "step-after": no,
  basis: Bl,
  "basis-open": Lh,
  "basis-closed": Dh,
  bundle: Rh,
  cardinal: Th,
  "cardinal-open": qh,
  "cardinal-closed": Nh,
  monotone: jh
});
Ji.forEach(function(t, n) {
  n.key = t, n.closed = /-closed$/.test(t);
});
function It(t) {
  return t.length > 1 ? t.join("L") : t + "Z";
}
function Hl(t) {
  return t.join("L") + "Z";
}
function Ah(t) {
  for (var n = 0, e = t.length, r = t[0], i = [r[0], ",", r[1]]; ++n < e; )
    i.push("H", (r[0] + (r = t[n])[0]) / 2, "V", r[1]);
  return e > 1 && i.push("H", r[0]), i.join("");
}
function to(t) {
  for (var n = 0, e = t.length, r = t[0], i = [r[0], ",", r[1]]; ++n < e; )
    i.push("V", (r = t[n])[1], "H", r[0]);
  return i.join("");
}
function no(t) {
  for (var n = 0, e = t.length, r = t[0], i = [r[0], ",", r[1]]; ++n < e; )
    i.push("H", (r = t[n])[0], "V", r[1]);
  return i.join("");
}
function qh(t, n) {
  return t.length < 4 ? It(t) : t[1] + Rr(t.slice(1, -1), eo(t, n));
}
function Nh(t, n) {
  return t.length < 3 ? Hl(t) : t[0] + Rr((t.push(t[0]), t), eo([t[t.length - 2]].concat(t, [t[1]]), n));
}
function Th(t, n) {
  return t.length < 3 ? It(t) : t[0] + Rr(t, eo(t, n));
}
function Rr(t, n) {
  if (n.length < 1 || t.length != n.length && t.length != n.length + 2)
    return It(t);
  var e = t.length != n.length, r = "", i = t[0], a = t[1], u = n[0], o = u, s = 1;
  if (e && (r += "Q" + (a[0] - u[0] * 2 / 3) + "," + (a[1] - u[1] * 2 / 3) + "," + a[0] + "," + a[1], i = t[1], s = 2), n.length > 1) {
    o = n[1], a = t[s], s++, r += "C" + (i[0] + u[0]) + "," + (i[1] + u[1]) + "," + (a[0] - o[0]) + "," + (a[1] - o[1]) + "," + a[0] + "," + a[1];
    for (var l = 2; l < n.length; l++, s++)
      a = t[s], o = n[l], r += "S" + (a[0] - o[0]) + "," + (a[1] - o[1]) + "," + a[0] + "," + a[1];
  }
  if (e) {
    var c = t[s];
    r += "Q" + (a[0] + o[0] * 2 / 3) + "," + (a[1] + o[1] * 2 / 3) + "," + c[0] + "," + c[1];
  }
  return r;
}
function eo(t, n) {
  for (var e = [], r = (1 - n) / 2, i, a = t[0], u = t[1], o = 1, s = t.length; ++o < s; )
    i = a, a = u, u = t[o], e.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
  return e;
}
function Bl(t) {
  if (t.length < 3)
    return It(t);
  var n = 1, e = t.length, r = t[0], i = r[0], a = r[1], u = [i, i, i, (r = t[1])[0]], o = [a, a, a, r[1]], s = [i, ",", a, "L", Nt(Mn, u), ",", Nt(Mn, o)];
  for (t.push(t[e - 1]); ++n <= e; )
    r = t[n], u.shift(), u.push(r[0]), o.shift(), o.push(r[1]), ro(s, u, o);
  return t.pop(), s.push("L", r), s.join("");
}
function Lh(t) {
  if (t.length < 4)
    return It(t);
  for (var n = [], e = -1, r = t.length, i, a = [0], u = [0]; ++e < 3; )
    i = t[e], a.push(i[0]), u.push(i[1]);
  for (n.push(Nt(Mn, a) + "," + Nt(Mn, u)), --e; ++e < r; )
    i = t[e], a.shift(), a.push(i[0]), u.shift(), u.push(i[1]), ro(n, a, u);
  return n.join("");
}
function Dh(t) {
  for (var n, e = -1, r = t.length, i = r + 4, a, u = [], o = []; ++e < 4; )
    a = t[e % r], u.push(a[0]), o.push(a[1]);
  for (n = [Nt(Mn, u), ",", Nt(Mn, o)], --e; ++e < i; )
    a = t[e % r], u.shift(), u.push(a[0]), o.shift(), o.push(a[1]), ro(n, u, o);
  return n.join("");
}
function Rh(t, n) {
  var e = t.length - 1;
  if (e)
    for (var r = t[0][0], i = t[0][1], a = t[e][0] - r, u = t[e][1] - i, o = -1, s, l; ++o <= e; )
      s = t[o], l = o / e, s[0] = n * s[0] + (1 - n) * (r + l * a), s[1] = n * s[1] + (1 - n) * (i + l * u);
  return Bl(t);
}
function Nt(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3];
}
var Au = [0, 2 / 3, 1 / 3, 0], qu = [0, 1 / 3, 2 / 3, 0], Mn = [0, 1 / 6, 2 / 3, 1 / 6];
function ro(t, n, e) {
  t.push("C", Nt(Au, n), ",", Nt(Au, e), ",", Nt(qu, n), ",", Nt(qu, e), ",", Nt(Mn, n), ",", Nt(Mn, e));
}
function Ca(t, n) {
  return (n[1] - t[1]) / (n[0] - t[0]);
}
function Ch(t) {
  for (var n = 0, e = t.length - 1, r = [], i = t[0], a = t[1], u = r[0] = Ca(i, a); ++n < e; )
    r[n] = (u + (u = Ca(i = a, a = t[n + 1]))) / 2;
  return r[n] = u, r;
}
function Ih(t) {
  for (var n = [], e, r, i, a, u = Ch(t), o = -1, s = t.length - 1; ++o < s; )
    e = Ca(t[o], t[o + 1]), Q(e) < O ? u[o] = u[o + 1] = 0 : (r = u[o] / e, i = u[o + 1] / e, a = r * r + i * i, a > 9 && (a = e * 3 / Math.sqrt(a), u[o] = a * r, u[o + 1] = a * i));
  for (o = -1; ++o <= s; )
    a = (t[Math.min(s, o + 1)][0] - t[Math.max(0, o - 1)][0]) / (6 * (1 + u[o] * u[o])), n.push([a || 0, u[o] * a || 0]);
  return n;
}
function jh(t) {
  return t.length < 3 ? It(t) : t[0] + Rr(t, Ih(t));
}
p.svg.line.radial = function() {
  var t = Ul(Yl);
  return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
};
function Yl(t) {
  for (var n, e = -1, r = t.length, i, a; ++e < r; )
    n = t[e], i = n[0], a = n[1] - et, n[0] = i * Math.cos(a), n[1] = i * Math.sin(a);
  return t;
}
function Ql(t) {
  var n = Vn, e = Vn, r = 0, i = ve, a = de, u = It, o = u.key, s = u, l = "L", c = 0.7;
  function f(h) {
    var g = [], M = [], d = [], v = -1, m = h.length, b, y = J(n), x = J(r), P = n === e ? function() {
      return w;
    } : J(e), _ = r === i ? function() {
      return S;
    } : J(i), w, S;
    function z() {
      g.push("M", u(t(d), c), l, s(t(M.reverse()), c), "Z");
    }
    for (; ++v < m; )
      a.call(this, b = h[v], v) ? (M.push([w = +y.call(this, b, v), S = +x.call(this, b, v)]), d.push([+P.call(this, b, v), +_.call(this, b, v)])) : M.length && (z(), M = [], d = []);
    return M.length && z(), g.length ? g.join("") : null;
  }
  return f.x = function(h) {
    return arguments.length ? (n = e = h, f) : e;
  }, f.x0 = function(h) {
    return arguments.length ? (n = h, f) : n;
  }, f.x1 = function(h) {
    return arguments.length ? (e = h, f) : e;
  }, f.y = function(h) {
    return arguments.length ? (r = i = h, f) : i;
  }, f.y0 = function(h) {
    return arguments.length ? (r = h, f) : r;
  }, f.y1 = function(h) {
    return arguments.length ? (i = h, f) : i;
  }, f.defined = function(h) {
    return arguments.length ? (a = h, f) : a;
  }, f.interpolate = function(h) {
    return arguments.length ? (typeof h == "function" ? o = u = h : o = (u = Ji.get(h) || It).key, s = u.reverse || u, l = u.closed ? "M" : "L", f) : o;
  }, f.tension = function(h) {
    return arguments.length ? (c = h, f) : c;
  }, f;
}
to.reverse = no;
no.reverse = to;
p.svg.area = function() {
  return Ql(ot);
};
p.svg.area.radial = function() {
  var t = Ql(Yl);
  return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
};
p.svg.chord = function() {
  var t = Vi, n = Zi, e = Oh, r = Fl, i = Gl;
  function a(c, f) {
    var h = u(this, t, c, f), g = u(this, n, c, f);
    return "M" + h.p0 + s(h.r, h.p1, h.a1 - h.a0) + (o(h, g) ? l(h.r, h.p1, h.r, h.p0) : l(h.r, h.p1, g.r, g.p0) + s(g.r, g.p1, g.a1 - g.a0) + l(g.r, g.p1, h.r, h.p0)) + "Z";
  }
  function u(c, f, h, g) {
    var M = f.call(c, h, g), d = e.call(c, M, g), v = r.call(c, M, g) - et, m = i.call(c, M, g) - et;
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
  return a.radius = function(c) {
    return arguments.length ? (e = J(c), a) : e;
  }, a.source = function(c) {
    return arguments.length ? (t = J(c), a) : t;
  }, a.target = function(c) {
    return arguments.length ? (n = J(c), a) : n;
  }, a.startAngle = function(c) {
    return arguments.length ? (r = J(c), a) : r;
  }, a.endAngle = function(c) {
    return arguments.length ? (i = J(c), a) : i;
  }, a;
};
function Oh(t) {
  return t.radius;
}
p.svg.diagonal = function() {
  var t = Vi, n = Zi, e = Vl;
  function r(i, a) {
    var u = t.call(this, i, a), o = n.call(this, i, a), s = (u.y + o.y) / 2, l = [u, {
      x: u.x,
      y: s
    }, {
      x: o.x,
      y: s
    }, o];
    return l = l.map(e), "M" + l[0] + "C" + l[1] + " " + l[2] + " " + l[3];
  }
  return r.source = function(i) {
    return arguments.length ? (t = J(i), r) : t;
  }, r.target = function(i) {
    return arguments.length ? (n = J(i), r) : n;
  }, r.projection = function(i) {
    return arguments.length ? (e = i, r) : e;
  }, r;
};
function Vl(t) {
  return [t.x, t.y];
}
p.svg.diagonal.radial = function() {
  var t = p.svg.diagonal(), n = Vl, e = t.projection;
  return t.projection = function(r) {
    return arguments.length ? e(Fh(n = r)) : n;
  }, t;
};
function Fh(t) {
  return function() {
    var n = t.apply(this, arguments), e = n[0], r = n[1] - et;
    return [e * Math.cos(r), e * Math.sin(r)];
  };
}
p.svg.symbol = function() {
  var t = Uh, n = Gh;
  function e(r, i) {
    return (Wl.get(t.call(this, r, i)) || Zl)(n.call(this, r, i));
  }
  return e.type = function(r) {
    return arguments.length ? (t = J(r), e) : t;
  }, e.size = function(r) {
    return arguments.length ? (n = J(r), e) : n;
  }, e;
};
function Gh() {
  return 64;
}
function Uh() {
  return "circle";
}
function Zl(t) {
  var n = Math.sqrt(t / V);
  return "M0," + n + "A" + n + "," + n + " 0 1,1 0," + -n + "A" + n + "," + n + " 0 1,1 0," + n + "Z";
}
var Wl = p.map({
  circle: Zl,
  cross: function(t) {
    var n = Math.sqrt(t / 5) / 2;
    return "M" + -3 * n + "," + -n + "H" + -n + "V" + -3 * n + "H" + n + "V" + -n + "H" + 3 * n + "V" + n + "H" + n + "V" + 3 * n + "H" + -n + "V" + n + "H" + -3 * n + "Z";
  },
  diamond: function(t) {
    var n = Math.sqrt(t / (2 * Nu)), e = n * Nu;
    return "M0," + -n + "L" + e + ",0 0," + n + " " + -e + ",0Z";
  },
  square: function(t) {
    var n = Math.sqrt(t) / 2;
    return "M" + -n + "," + -n + "L" + n + "," + -n + " " + n + "," + n + " " + -n + "," + n + "Z";
  },
  "triangle-down": function(t) {
    var n = Math.sqrt(t / Ce), e = n * Ce / 2;
    return "M0," + e + "L" + n + "," + -e + " " + -n + "," + -e + "Z";
  },
  "triangle-up": function(t) {
    var n = Math.sqrt(t / Ce), e = n * Ce / 2;
    return "M0," + -e + "L" + n + "," + e + " " + -n + "," + e + "Z";
  }
});
p.svg.symbolTypes = Wl.keys();
var Ce = Math.sqrt(3), Nu = Math.tan(30 * Y);
$.transition = function(t) {
  for (var n = zn || ++$l, e = io(t), r = [], i, a, u = Ze || {
    time: Date.now(),
    ease: y0,
    delay: 0,
    duration: 250
  }, o = -1, s = this.length; ++o < s; ) {
    r.push(i = []);
    for (var l = this[o], c = -1, f = l.length; ++c < f; )
      (a = l[c]) && Cr(a, c, e, n, u), i.push(a);
  }
  return ye(r, e, n);
};
$.interrupt = function(t) {
  return this.each(t == null ? Ve : Xl(io(t)));
};
var Ve = Xl(io());
function Xl(t) {
  return function() {
    var n, e, r;
    (n = this[t]) && (r = n[e = n.active]) && (r.timer.c = null, r.timer.t = NaN, --n.count ? delete n[e] : delete this[t], n.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
  };
}
function ye(t, n, e) {
  return zr(t, it), t.namespace = n, t.id = e, t;
}
var it = [], $l = 0, zn, Ze;
it.call = $.call;
it.empty = $.empty;
it.node = $.node;
it.size = $.size;
p.transition = function(t, n) {
  return t && t.transition ? zn ? t.transition(n) : t : p.selection().transition(t);
};
p.transition.prototype = it;
it.select = function(t) {
  var n = this.id, e = this.namespace, r = [], i, a, u;
  t = Di(t);
  for (var o = -1, s = this.length; ++o < s; ) {
    r.push(i = []);
    for (var l = this[o], c = -1, f = l.length; ++c < f; )
      (u = l[c]) && (a = t.call(u, u.__data__, c, o)) ? ("__data__" in u && (a.__data__ = u.__data__), Cr(a, c, e, n, u[e][n]), i.push(a)) : i.push(null);
  }
  return ye(r, e, n);
};
it.selectAll = function(t) {
  var n = this.id, e = this.namespace, r = [], i, a, u, o, s;
  t = Ns(t);
  for (var l = -1, c = this.length; ++l < c; )
    for (var f = this[l], h = -1, g = f.length; ++h < g; )
      if (u = f[h]) {
        s = u[e][n], a = t.call(u, u.__data__, h, l), r.push(i = []);
        for (var M = -1, d = a.length; ++M < d; )
          (o = a[M]) && Cr(o, M, e, n, s), i.push(o);
      }
  return ye(r, e, n);
};
it.filter = function(t) {
  var n = [], e, r, i;
  typeof t != "function" && (t = Rs(t));
  for (var a = 0, u = this.length; a < u; a++) {
    n.push(e = []);
    for (var r = this[a], o = 0, s = r.length; o < s; o++)
      (i = r[o]) && t.call(i, i.__data__, o, a) && e.push(i);
  }
  return ye(n, this.namespace, this.id);
};
it.tween = function(t, n) {
  var e = this.id, r = this.namespace;
  return arguments.length < 2 ? this.node()[r][e].tween.get(t) : tn(this, n == null ? function(i) {
    i[r][e].tween.remove(t);
  } : function(i) {
    i[r][e].tween.set(t, n);
  });
};
function ao(t, n, e, r) {
  var i = t.id, a = t.namespace;
  return tn(t, typeof e == "function" ? function(u, o, s) {
    u[a][i].tween.set(n, r(e.call(u, u.__data__, o, s)));
  } : (e = r(e), function(u) {
    u[a][i].tween.set(n, e);
  }));
}
it.attr = function(t, n) {
  if (arguments.length < 2) {
    for (n in t)
      this.attr(n, t[n]);
    return this;
  }
  var e = t == "transform" ? Sl : Cn, r = p.ns.qualify(t);
  function i() {
    this.removeAttribute(r);
  }
  function a() {
    this.removeAttributeNS(r.space, r.local);
  }
  function u(s) {
    return s == null ? i : (s += "", function() {
      var l = this.getAttribute(r), c;
      return l !== s && (c = e(l, s), function(f) {
        this.setAttribute(r, c(f));
      });
    });
  }
  function o(s) {
    return s == null ? a : (s += "", function() {
      var l = this.getAttributeNS(r.space, r.local), c;
      return l !== s && (c = e(l, s), function(f) {
        this.setAttributeNS(r.space, r.local, c(f));
      });
    });
  }
  return ao(this, "attr." + t, n, r.local ? o : u);
};
it.attrTween = function(t, n) {
  var e = p.ns.qualify(t);
  function r(a, u) {
    var o = n.call(this, a, u, this.getAttribute(e));
    return o && function(s) {
      this.setAttribute(e, o(s));
    };
  }
  function i(a, u) {
    var o = n.call(this, a, u, this.getAttributeNS(e.space, e.local));
    return o && function(s) {
      this.setAttributeNS(e.space, e.local, o(s));
    };
  }
  return this.tween("attr." + t, e.local ? i : r);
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
  function i() {
    this.style.removeProperty(t);
  }
  function a(u) {
    return u == null ? i : (u += "", function() {
      var o = yn(this).getComputedStyle(this, null).getPropertyValue(t), s;
      return o !== u && (s = Cn(o, u), function(l) {
        this.style.setProperty(t, s(l), e);
      });
    });
  }
  return ao(this, "style." + t, n, a);
};
it.styleTween = function(t, n, e) {
  arguments.length < 3 && (e = "");
  function r(i, a) {
    var u = n.call(this, i, a, yn(this).getComputedStyle(this, null).getPropertyValue(t));
    return u && function(o) {
      this.style.setProperty(t, u(o), e);
    };
  }
  return this.tween("style." + t, r);
};
it.text = function(t) {
  return ao(this, "text", t, Hh);
};
function Hh(t) {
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
  return arguments.length < 1 ? this.node()[e][n].delay : tn(this, typeof t == "function" ? function(r, i, a) {
    r[e][n].delay = +t.call(r, r.__data__, i, a);
  } : (t = +t, function(r) {
    r[e][n].delay = t;
  }));
};
it.duration = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].duration : tn(this, typeof t == "function" ? function(r, i, a) {
    r[e][n].duration = Math.max(1, t.call(r, r.__data__, i, a));
  } : (t = Math.max(1, t), function(r) {
    r[e][n].duration = t;
  }));
};
it.each = function(t, n) {
  var e = this.id, r = this.namespace;
  if (arguments.length < 2) {
    var i = Ze, a = zn;
    try {
      zn = e, tn(this, function(u, o, s) {
        Ze = u[r][e], t.call(u, u.__data__, o, s);
      });
    } finally {
      Ze = i, zn = a;
    }
  } else
    tn(this, function(u) {
      var o = u[r][e];
      (o.event || (o.event = p.dispatch("start", "end", "interrupt"))).on(t, n);
    });
  return this;
};
it.transition = function() {
  for (var t = this.id, n = ++$l, e = this.namespace, r = [], i, a, u, o, s = 0, l = this.length; s < l; s++) {
    r.push(i = []);
    for (var a = this[s], c = 0, f = a.length; c < f; c++)
      (u = a[c]) && (o = u[e][t], Cr(u, c, e, n, {
        time: o.time,
        ease: o.ease,
        delay: o.delay + o.duration,
        duration: o.duration
      })), i.push(u);
  }
  return ye(r, e, n);
};
function io(t) {
  return t == null ? "__transition__" : "__transition_" + t + "__";
}
function Cr(t, n, e, r, i) {
  var a = t[e] || (t[e] = {
    active: 0,
    count: 0
  }), u = a[r], o, s, l, c, f;
  function h(d) {
    var v = u.delay;
    if (s.t = v + o, v <= d)
      return g(d - v);
    s.c = g;
  }
  function g(d) {
    var v = a.active, m = a[v];
    m && (m.timer.c = null, m.timer.t = NaN, --a.count, delete a[v], m.event && m.event.interrupt.call(t, t.__data__, m.index));
    for (var b in a)
      if (+b < r) {
        var y = a[b];
        y.timer.c = null, y.timer.t = NaN, --a.count, delete a[b];
      }
    s.c = M, or(function() {
      return s.c && M(d || 1) && (s.c = null, s.t = NaN), 1;
    }, 0, o), a.active = r, u.event && u.event.start.call(t, t.__data__, n), f = [], u.tween.forEach(function(x, P) {
      (P = P.call(t, t.__data__, n)) && f.push(P);
    }), c = u.ease, l = u.duration;
  }
  function M(d) {
    for (var v = d / l, m = c(v), b = f.length; b > 0; )
      f[--b].call(t, m);
    if (v >= 1)
      return u.event && u.event.end.call(t, t.__data__, n), --a.count ? delete a[r] : delete t[e], 1;
  }
  u || (o = i.time, s = or(h, 0, o), u = a[r] = {
    tween: new Jt(),
    time: o,
    timer: s,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    index: n
  }, i = null, ++a.count);
}
p.svg.axis = function() {
  var t = p.scale.linear(), n = Tu, e = 6, r = 6, i = 3, a = [10], u = null, o;
  function s(l) {
    l.each(function() {
      var c = p.select(this), f = this.__chart__ || t, h = this.__chart__ = t.copy(), g = u ?? (h.ticks ? h.ticks.apply(h, a) : h.domain()), M = o ?? (h.tickFormat ? h.tickFormat.apply(h, a) : ot), d = c.selectAll(".tick").data(g, h), v = d.enter().insert("g", ".domain").attr("class", "tick").style("opacity", O), m = p.transition(d.exit()).style("opacity", O).remove(), b = p.transition(d.order()).style("opacity", 1), y = Math.max(e, 0) + i, x, P = Qe(h), _ = c.selectAll(".domain").data([0]), w = (_.enter().append("path").attr("class", "domain"), p.transition(_));
      v.append("line"), v.append("text");
      var S = v.select("line"), z = b.select("line"), T = d.select("text").text(M), q = v.select("text"), L = b.select("text"), C = n === "top" || n === "left" ? -1 : 1, A, D, R, N;
      if (n === "bottom" || n === "top" ? (x = Yh, A = "x", R = "y", D = "x2", N = "y2", T.attr("dy", C < 0 ? "0em" : ".71em").style("text-anchor", "middle"), w.attr("d", "M" + P[0] + "," + C * r + "V0H" + P[1] + "V" + C * r)) : (x = Qh, A = "y", R = "x", D = "y2", N = "x2", T.attr("dy", ".32em").style("text-anchor", C < 0 ? "end" : "start"), w.attr("d", "M" + C * r + "," + P[0] + "H0V" + P[1] + "H" + C * r)), S.attr(N, C * e), q.attr(R, C * y), z.attr(D, 0).attr(N, C * e), L.attr(A, 0).attr(R, C * y), h.rangeBand) {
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
    return arguments.length ? (n = l in Bh ? l + "" : Tu, s) : n;
  }, s.ticks = function() {
    return arguments.length ? (a = Yt(arguments), s) : a;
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
    return arguments.length ? (i = +l, s) : i;
  }, s.tickSubdivide = function() {
    return arguments.length && s;
  }, s;
};
var Tu = "bottom", Bh = {
  top: 1,
  right: 1,
  bottom: 1,
  left: 1
};
function Yh(t, n, e) {
  t.attr("transform", function(r) {
    var i = n(r);
    return "translate(" + (isFinite(i) ? i : e(r)) + ",0)";
  });
}
function Qh(t, n, e) {
  t.attr("transform", function(r) {
    var i = n(r);
    return "translate(0," + (isFinite(i) ? i : e(r)) + ")";
  });
}
p.svg.brush = function() {
  var t = Ni(c, "brushstart", "brush", "brushend"), n = null, e = null, r = [0, 0], i = [0, 0], a, u, o = !0, s = !0, l = ia[0];
  function c(d) {
    d.each(function() {
      var v = p.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", M).on("touchstart.brush", M), m = v.selectAll(".background").data([0]);
      m.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), v.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
      var b = v.selectAll(".resize").data(l, ot);
      b.exit().remove(), b.enter().append("g").attr("class", function(_) {
        return "resize " + _;
      }).style("cursor", function(_) {
        return Vh[_];
      }).append("rect").attr("x", function(_) {
        return /[ew]$/.test(_) ? -3 : null;
      }).attr("y", function(_) {
        return /^[ns]/.test(_) ? -3 : null;
      }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", c.empty() ? "none" : null);
      var y = p.transition(v), x = p.transition(m), P;
      n && (P = Qe(n), x.attr("x", P[0]).attr("width", P[1] - P[0]), h(y)), e && (P = Qe(e), x.attr("y", P[0]).attr("height", P[1] - P[0]), g(y)), f(y);
    });
  }
  c.event = function(d) {
    d.each(function() {
      var v = t.of(this, arguments), m = {
        x: r,
        y: i,
        i: a,
        j: u
      }, b = this.__chart__ || m;
      this.__chart__ = m, zn ? p.select(this).transition().each("start.brush", function() {
        a = b.i, u = b.j, r = b.x, i = b.y, v({
          type: "brushstart"
        });
      }).tween("brush:brush", function() {
        var y = yr(r, m.x), x = yr(i, m.y);
        return a = u = null, function(P) {
          r = m.x = y(P), i = m.y = x(P), v({
            type: "brush",
            mode: "resize"
          });
        };
      }).each("end.brush", function() {
        a = m.i, u = m.j, v({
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
      return "translate(" + r[+/e$/.test(v)] + "," + i[+/^s/.test(v)] + ")";
    });
  }
  function h(d) {
    d.select(".extent").attr("x", r[0]), d.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
  }
  function g(d) {
    d.select(".extent").attr("y", i[0]), d.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
  }
  function M() {
    var d = this, v = p.select(p.event.target), m = t.of(d, arguments), b = p.select(d), y = v.datum(), x = !/^(n|s)$/.test(y) && n, P = !/^(e|w)$/.test(y) && e, _ = v.classed("extent"), w = tr(d), S, z = p.mouse(d), T, q = p.select(yn(d)).on("keydown.brush", A).on("keyup.brush", D);
    if (p.event.changedTouches ? q.on("touchmove.brush", R).on("touchend.brush", I) : q.on("mousemove.brush", R).on("mouseup.brush", I), b.interrupt().selectAll("*").interrupt(), _)
      z[0] = r[0] - z[0], z[1] = i[0] - z[1];
    else if (y) {
      var L = +/w$/.test(y), C = +/^n/.test(y);
      T = [r[1 - L] - z[0], i[1 - C] - z[1]], z[0] = r[L], z[1] = i[C];
    } else
      p.event.altKey && (S = z.slice());
    b.style("pointer-events", "none").selectAll(".resize").style("display", null), p.select("body").style("cursor", v.style("cursor")), m({
      type: "brushstart"
    }), R();
    function A() {
      p.event.keyCode == 32 && (_ || (S = null, z[0] -= r[1], z[1] -= i[1], _ = 2), un());
    }
    function D() {
      p.event.keyCode == 32 && _ == 2 && (z[0] += r[1], z[1] += i[1], _ = 0, un());
    }
    function R() {
      var F = p.mouse(d), H = !1;
      T && (F[0] += T[0], F[1] += T[1]), _ || (p.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), z[0] = r[+(F[0] < S[0])], z[1] = i[+(F[1] < S[1])]) : S = null), x && N(F, n, 0) && (h(b), H = !0), P && N(F, e, 1) && (g(b), H = !0), H && (f(b), m({
        type: "brush",
        mode: _ ? "move" : "resize"
      }));
    }
    function N(F, H, B) {
      var X = Qe(H), K = X[0], ft = X[1], Mt = z[B], ht = B ? i : r, yt = ht[1] - ht[0], lt, _t;
      if (_ && (K -= Mt, ft -= yt + Mt), lt = (B ? s : o) ? Math.max(K, Math.min(ft, F[B])) : F[B], _ ? _t = (lt += Mt) + yt : (S && (Mt = Math.max(K, Math.min(ft, 2 * S[B] - lt))), Mt < lt ? (_t = lt, lt = Mt) : _t = Mt), ht[0] != lt || ht[1] != _t)
        return B ? u = null : a = null, ht[0] = lt, ht[1] = _t, !0;
    }
    function I() {
      R(), b.style("pointer-events", "all").selectAll(".resize").style("display", c.empty() ? "none" : null), p.select("body").style("cursor", null), q.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), w(), m({
        type: "brushend"
      });
    }
  }
  return c.x = function(d) {
    return arguments.length ? (n = d, l = ia[!n << 1 | !e], c) : n;
  }, c.y = function(d) {
    return arguments.length ? (e = d, l = ia[!n << 1 | !e], c) : e;
  }, c.clamp = function(d) {
    return arguments.length ? (n && e ? (o = !!d[0], s = !!d[1]) : n ? o = !!d : e && (s = !!d), c) : n && e ? [o, s] : n ? o : e ? s : null;
  }, c.extent = function(d) {
    var v, m, b, y, x;
    return arguments.length ? (n && (v = d[0], m = d[1], e && (v = v[0], m = m[0]), a = [v, m], n.invert && (v = n(v), m = n(m)), m < v && (x = v, v = m, m = x), (v != r[0] || m != r[1]) && (r = [v, m])), e && (b = d[0], y = d[1], n && (b = b[1], y = y[1]), u = [b, y], e.invert && (b = e(b), y = e(y)), y < b && (x = b, b = y, y = x), (b != i[0] || y != i[1]) && (i = [b, y])), c) : (n && (a ? (v = a[0], m = a[1]) : (v = r[0], m = r[1], n.invert && (v = n.invert(v), m = n.invert(m)), m < v && (x = v, v = m, m = x))), e && (u ? (b = u[0], y = u[1]) : (b = i[0], y = i[1], e.invert && (b = e.invert(b), y = e.invert(y)), y < b && (x = b, b = y, y = x))), n && e ? [[v, b], [m, y]] : n ? [v, m] : e && [b, y]);
  }, c.clear = function() {
    return c.empty() || (r = [0, 0], i = [0, 0], a = u = null), c;
  }, c.empty = function() {
    return !!n && r[0] == r[1] || !!e && i[0] == i[1];
  }, p.rebind(c, t, "on");
};
var Vh = {
  n: "ns-resize",
  e: "ew-resize",
  s: "ns-resize",
  w: "ew-resize",
  nw: "nwse-resize",
  ne: "nesw-resize",
  se: "nwse-resize",
  sw: "nesw-resize"
}, ia = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], oo = G.format = Ks.timeFormat, Kl = oo.utc, Jl = Kl("%Y-%m-%dT%H:%M:%S.%LZ");
oo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? uo : Jl;
function uo(t) {
  return t.toISOString();
}
uo.parse = function(t) {
  var n = new Date(t);
  return isNaN(n) ? null : n;
};
uo.toString = Jl.toString;
G.second = Rn(function(t) {
  return new ct(Math.floor(t / 1e3) * 1e3);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 1e3);
}, function(t) {
  return t.getSeconds();
});
G.seconds = G.second.range;
G.seconds.utc = G.second.utc.range;
G.minute = Rn(function(t) {
  return new ct(Math.floor(t / 6e4) * 6e4);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 6e4);
}, function(t) {
  return t.getMinutes();
});
G.minutes = G.minute.range;
G.minutes.utc = G.minute.utc.range;
G.hour = Rn(function(t) {
  var n = t.getTimezoneOffset() / 60;
  return new ct((Math.floor(t / 36e5 - n) + n) * 36e5);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 36e5);
}, function(t) {
  return t.getHours();
});
G.hours = G.hour.range;
G.hours.utc = G.hour.utc.range;
G.month = Rn(function(t) {
  return t = G.day(t), t.setDate(1), t;
}, function(t, n) {
  t.setMonth(t.getMonth() + n);
}, function(t) {
  return t.getMonth();
});
G.months = G.month.range;
G.months.utc = G.month.utc.range;
function so(t, n, e) {
  function r(a) {
    return t(a);
  }
  r.invert = function(a) {
    return Sn(t.invert(a));
  }, r.domain = function(a) {
    return arguments.length ? (t.domain(a), r) : t.domain().map(Sn);
  };
  function i(a, u) {
    var o = a[1] - a[0], s = o / u, l = p.bisect(Ie, s);
    return l == Ie.length ? [n.year, Xn(a.map(function(c) {
      return c / 31536e6;
    }), u)[2]] : l ? n[s / Ie[l - 1] < Ie[l] / s ? l - 1 : l] : [Wh, Xn(a, u)[2]];
  }
  return r.nice = function(a, u) {
    var o = r.domain(), s = Wn(o), l = a == null ? i(s, 10) : typeof a == "number" && i(s, a);
    l && (a = l[0], u = l[1]);
    function c(f) {
      return !isNaN(f) && !a.range(f, Sn(+f + 1), u).length;
    }
    return r.domain(_r(o, u > 1 ? {
      floor: function(f) {
        for (; c(f = a.floor(f)); )
          f = Sn(f - 1);
        return f;
      },
      ceil: function(f) {
        for (; c(f = a.ceil(f)); )
          f = Sn(+f + 1);
        return f;
      }
    } : a));
  }, r.ticks = function(a, u) {
    var o = Wn(r.domain()), s = a == null ? i(o, 10) : typeof a == "number" ? i(o, a) : !a.range && [{
      range: a
    }, u];
    return s && (a = s[0], u = s[1]), a.range(o[0], Sn(+o[1] + 1), u < 1 ? 1 : u);
  }, r.tickFormat = function() {
    return e;
  }, r.copy = function() {
    return so(t.copy(), n, e);
  }, Xi(r, t);
}
function Sn(t) {
  return new Date(t);
}
var Ie = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], lo = [[G.second, 1], [G.second, 5], [G.second, 15], [G.second, 30], [G.minute, 1], [G.minute, 5], [G.minute, 15], [G.minute, 30], [G.hour, 1], [G.hour, 3], [G.hour, 6], [G.hour, 12], [G.day, 1], [G.day, 2], [G.week, 1], [G.month, 1], [G.month, 3], [G.year, 1]], Zh = oo.multi([[".%L", function(t) {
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
}], ["%Y", de]]), Wh = {
  range: function(t, n, e) {
    return p.range(Math.ceil(t / e) * e, +n, e).map(Sn);
  },
  floor: ot,
  ceil: ot
};
lo.year = G.year;
G.scale = function() {
  return so(p.scale.linear(), lo, Zh);
};
var tc = lo.map(function(t) {
  return [t[0].utc, t[1]];
}), Xh = Kl.multi([[".%L", function(t) {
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
}], ["%Y", de]]);
tc.year = G.year.utc;
G.scale.utc = function() {
  return so(p.scale.linear(), tc, Xh);
};
p.text = Gi(function(t) {
  return t.responseText;
});
p.json = function(t, n) {
  return Tr(t, "application/json", $h, n);
};
function $h(t) {
  return JSON.parse(t.responseText);
}
p.html = function(t, n) {
  return Tr(t, "text/html", Kh, n);
};
function Kh(t) {
  var n = dt.createRange();
  return n.selectNode(dt.body), n.createContextualFragment(t.responseText);
}
p.xml = Gi(function(t) {
  return t.responseXML;
});
var le = Math.PI / 180, oa = 180 / Math.PI;
p.geo.zoom = function() {
  var t, n, e, r = 0, i = e1(a, "zoomstart", "zoom", "zoomend"), a = p.behavior.zoom().on("zoomstart", function() {
    var f = p.mouse(this), h = je(t.rotate()), g = Lu(t, f);
    g && (e = g), u.call(a, "zoom", function() {
      t.scale(o.k = p.event.scale);
      var M = p.mouse(this), d = Du(e, Lu(t, M));
      t.rotate(o.r = sa(h = d ? ua(h, d) : ua(Jh(t, f, M), h))), f = M, l(i.of(this, arguments));
    }), s(i.of(this, arguments));
  }).on("zoomend", function() {
    u.call(a, "zoom", null), c(i.of(this, arguments));
  }), u = a.on, o = { r: [0, 0, 0], k: 1 };
  a.rotateTo = function(f) {
    var h = Du(Ia(f), Ia([-o.r[0], -o.r[1]]));
    return sa(ua(je(o.r), h));
  }, a.projection = function(f) {
    return arguments.length ? (t = f, o = { r: t.rotate(), k: t.scale() }, a.scale(o.k)) : t;
  }, a.duration = function(f) {
    return arguments.length ? (n = f, a) : n;
  }, a.event = function(f) {
    f.each(function() {
      var h = p.select(this), g = i.of(this, arguments), M = o, d = p.transition(h);
      if (d !== h) {
        d.each("start.zoom", function() {
          this.__chart__ && (o = this.__chart__, o.hasOwnProperty("r") || (o.r = t.rotate())), t.rotate(o.r).scale(o.k), s(g);
        }).tween("zoom:zoom", function() {
          var v = a.size()[0], m = t1(je(o.r), je(M.r)), b = p.geo.distance(o.r, M.r), y = p.interpolateZoom([0, 0, v / o.k], [b, 0, v / M.k]);
          return n && d.duration(n(y.duration * 1e-3)), function(x) {
            var P = y(x);
            this.__chart__ = o = { r: sa(m(P[0] / b)), k: v / P[2] }, t.rotate(o.r).scale(o.k), a.scale(o.k), l(g);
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
  return p.rebind(a, i, "on");
};
function Jh(t, n, e) {
  var r = t.translate(), i = Math.atan2(n[1] - r[1], n[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(i / 2), 0, 0, Math.sin(i / 2)];
}
function Lu(t, n) {
  var e = t.invert(n);
  return e && isFinite(e[0]) && isFinite(e[1]) && Ia(e);
}
function je(t) {
  var n = 0.5 * t[0] * le, e = 0.5 * t[1] * le, r = 0.5 * t[2] * le, i = Math.sin(n), a = Math.cos(n), u = Math.sin(e), o = Math.cos(e), s = Math.sin(r), l = Math.cos(r);
  return [
    a * o * l + i * u * s,
    i * o * l - a * u * s,
    a * u * l + i * o * s,
    a * o * s - i * u * l
  ];
}
function ua(t, n) {
  var e = t[0], r = t[1], i = t[2], a = t[3], u = n[0], o = n[1], s = n[2], l = n[3];
  return [
    e * u - r * o - i * s - a * l,
    e * o + r * u + i * l - a * s,
    e * s - r * l + i * u + a * o,
    e * l + r * s - i * o + a * u
  ];
}
function Du(t, n) {
  if (!(!t || !n)) {
    var e = n1(t, n), r = Math.sqrt(ja(e, e)), i = 0.5 * Math.acos(Math.max(-1, Math.min(1, ja(t, n)))), a = Math.sin(i) / r;
    return r && [Math.cos(i), e[2] * a, -e[1] * a, e[0] * a];
  }
}
function t1(t, n) {
  var e = Math.max(-1, Math.min(1, ja(t, n))), r = e < 0 ? -1 : 1, i = Math.acos(r * e), a = Math.sin(i);
  return a ? function(u) {
    var o = r * Math.sin((1 - u) * i) / a, s = Math.sin(u * i) / a;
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
function sa(t) {
  return [
    Math.atan2(2 * (t[0] * t[1] + t[2] * t[3]), 1 - 2 * (t[1] * t[1] + t[2] * t[2])) * oa,
    Math.asin(Math.max(-1, Math.min(1, 2 * (t[0] * t[2] - t[3] * t[1])))) * oa,
    Math.atan2(2 * (t[0] * t[3] + t[1] * t[2]), 1 - 2 * (t[2] * t[2] + t[3] * t[3])) * oa
  ];
}
function Ia(t) {
  var n = t[0] * le, e = t[1] * le, r = Math.cos(e);
  return [
    r * Math.cos(n),
    r * Math.sin(n),
    Math.sin(e)
  ];
}
function ja(t, n) {
  for (var e = 0, r = t.length, i = 0; e < r; ++e)
    i += t[e] * n[e];
  return i;
}
function n1(t, n) {
  return [
    t[1] * n[2] - t[2] * n[1],
    t[2] * n[0] - t[0] * n[2],
    t[0] * n[1] - t[1] * n[0]
  ];
}
function e1(t) {
  for (var n = 0, e = arguments.length, r = []; ++n < e; )
    r.push(arguments[n]);
  var i = p.dispatch.apply(null, r);
  return i.of = function(a, u) {
    return function(o) {
      try {
        var s = o.sourceEvent = p.event;
        o.target = t, p.event = o, i[o.type].apply(a, u);
      } finally {
        p.event = s;
      }
    };
  }, i;
}
const cn = 1e-6, r1 = cn * cn, xt = Math.PI, Oa = xt / 2, a1 = xt / 180, i1 = 180 / xt;
function o1(t) {
  return t ? t / Math.sin(t) : 1;
}
function br(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function nc(t) {
  return t > 1 ? Oa : t < -1 ? -Oa : Math.asin(t);
}
function ec(t) {
  return t > 1 ? 0 : t < -1 ? xt : Math.acos(t);
}
function co(t) {
  return t > 0 ? Math.sqrt(t) : 0;
}
function u1(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function s1(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
function l1(t) {
  return Math.log(t + co(t * t + 1));
}
function c1(t) {
  return Math.log(t + co(t * t - 1));
}
function rc(t) {
  const n = Math.tan(0.5 * t), e = 2 * Math.log(Math.cos(0.5 * t)) / (n * n);
  function r(i, a) {
    var u = Math.cos(i), o = Math.cos(a), s = Math.sin(a), l = o * u, c = -((1 - l ? Math.log(0.5 * (1 + l)) / (1 - l) : -0.5) + e / (1 + l));
    return [c * o * Math.sin(i), c * s];
  }
  return r.invert = function(i, a) {
    var u = Math.sqrt(i * i + a * a), o = t * -0.5, s = 50, l;
    if (!u)
      return [0, 0];
    do {
      var c = 0.5 * o, f = Math.cos(c), h = Math.sin(c), g = Math.tan(c), M = Math.log(1 / f);
      o -= l = (2 / g * M - e * g - u) / (-M / (h * h) + 1 - e / (2 * f * f));
    } while (Math.abs(l) > cn && --s > 0);
    var d = Math.sin(o);
    return [Math.atan2(i * d, u * Math.cos(o)), nc(a * d / u)];
  }, r;
}
function f1() {
  var t = Math.PI / 2, n = p.geo.projectionMutator(rc), e = n(t);
  return e.radius = function(r) {
    return arguments.length ? n(t = r * Math.PI / 180) : t / Math.PI * 180;
  }, e;
}
function fo(t, n) {
  var e = Math.cos(n), r = o1(ec(e * Math.cos(t /= 2)));
  return [2 * e * Math.sin(t) * r, Math.sin(n) * r];
}
fo.invert = function(t, n) {
  if (t * t + 4 * n * n > xt * xt + cn)
    return;
  let e = t, r = n, i = 25;
  do {
    var a = Math.sin(e), u = Math.sin(e / 2), o = Math.cos(e / 2), s = Math.sin(r), l = Math.cos(r), c = Math.sin(2 * r), f = s * s, h = l * l, g = u * u, M = 1 - h * o * o, d = M ? ec(l * o) * Math.sqrt(v = 1 / M) : v = 0, v, m = 2 * d * l * u - t, b = d * s - n, y = v * (h * g + d * l * o * f), x = v * (0.5 * a * c - d * 2 * s * u), P = v * 0.25 * (c * u - d * s * h * a), _ = v * (f * o + d * g * l), w = x * P - _ * y;
    if (!w)
      break;
    var S = (b * x - m * _) / w, z = (m * P - b * y) / w;
    e -= S, r -= z;
  } while ((Math.abs(S) > cn || Math.abs(z) > cn) && --i > 0);
  return [e, r];
};
function ac(t) {
  var n = Math.sin(t), e = Math.cos(t), r = t > 0 ? 1 : -1, i = Math.tan(r * t), a = (1 + n - e) / 2;
  function u(o, s) {
    var l = Math.cos(s), c = Math.cos(o /= 2);
    return [(1 + l) * Math.sin(o), (r * s > -Math.atan2(
      c,
      i
    ) - 1e-3 ? 0 : -r * 10) + a + Math.sin(s) * e - (1 + l) * n * c];
  }
  return u.invert = function(o, s) {
    var l = 0, c = 0, f = 50;
    do {
      var h = Math.cos(l), g = Math.sin(l), M = Math.cos(c), d = Math.sin(c), v = 1 + M, m = v * g - o, b = a + d * e - v * n * h - s, y = 0.5 * v * h, x = -g * d, P = 0.5 * n * v * g, _ = e * M + n * h * d, w = x * P - _ * y, S = 0.5 * (b * x - m * _) / w, z = (m * P - b * y) / w;
      l -= S, c -= z;
    } while ((Math.abs(S) > cn || Math.abs(z) > cn) && --f > 0);
    return r * c > -Math.atan2(Math.cos(l), i) - 1e-3 ? [l * 2, c] : null;
  }, u;
}
function h1() {
  var t = xt / 9, n = t > 0 ? 1 : -1, e = Math.tan(n * t), r = p.geo.projectionMutator(ac), i = r(t), a = i.stream;
  return i.parallel = function(u) {
    return arguments.length ? (e = Math.tan((n = (t = u * xt / 180) > 0 ? 1 : -1) * t), r(t)) : t / xt * 180;
  }, i.stream = function(u) {
    var o = i.rotate(), s = a(u), l = (i.rotate([0, 0]), a(u));
    return i.rotate(o), s.sphere = function() {
      l.polygonStart(), l.lineStart();
      for (var c = n * -180; n * c < 180; c += n * 90)
        l.point(c, n * 90);
      for (; n * (c -= t) >= -180; )
        l.point(c, n * -Math.atan2(Math.cos(c * a1 / 2), e) * i1);
      l.lineEnd(), l.polygonEnd();
    }, s;
  }, i;
}
function ho(t, n) {
  var e = Math.tan(n / 2), r = co(1 - e * e), i = 1 + r * Math.cos(t /= 2), a = Math.sin(t) * r / i, u = e / i, o = a * a, s = u * u;
  return [4 / 3 * a * (3 + o - 3 * s), 4 / 3 * u * (3 + 3 * o - s)];
}
ho.invert = function(t, n) {
  if (t *= 3 / 8, n *= 3 / 8, !t && Math.abs(n) > 1)
    return null;
  var e = t * t, r = n * n, i = 1 + e + r, a = Math.sqrt(0.5 * (i - Math.sqrt(i * i - 4 * n * n))), u = nc(a) / 3, o = a ? c1(Math.abs(n / a)) / 3 : l1(Math.abs(t)) / 3, s = Math.cos(u), l = s1(o), c = l * l - s * s;
  return [br(t) * 2 * Math.atan2(u1(o) * s, 0.25 - c), br(n) * 2 * Math.atan2(l * Math.sin(u), 0.25 + c)];
};
const g1 = Math.log(1 + Math.SQRT2);
function go(t, n) {
  var e = Math.abs(n);
  return e < xt / 4 ? [t, Math.log(Math.tan(xt / 4 + n / 2))] : [t * Math.cos(e) * (2 * Math.SQRT2 - 1 / Math.sin(e)), br(n) * (2 * Math.SQRT2 * (e - xt / 4) - Math.log(Math.tan(e / 2)))];
}
go.invert = function(t, n) {
  if ((u = Math.abs(n)) < g1)
    return [t, 2 * Math.atan(Math.exp(n)) - Oa];
  var e = Math.sqrt(8), r = xt / 4, i = 25, a, u;
  do {
    var o = Math.cos(r / 2), s = Math.tan(r / 2);
    r -= a = (e * (r - xt / 4) - Math.log(s) - u) / (e - 0.5 * o * o / s);
  } while (Math.abs(a) > r1 && --i > 0);
  return [t / (Math.cos(r) * (e - 1 / Math.sin(r))), br(n) * r];
};
p.geo.project = function(t, n) {
  var e = n.stream;
  if (!e)
    throw new Error("not yet supported");
  return (t && Cu.hasOwnProperty(t.type) ? Cu[t.type] : po)(t, e);
};
function Ru(t, n) {
  return {
    type: "Feature",
    id: t.id,
    properties: t.properties,
    geometry: po(t.geometry, n)
  };
}
function po(t, n) {
  if (!t)
    return null;
  if (t.type === "GeometryCollection")
    return {
      type: "GeometryCollection",
      geometries: object.geometries.map(function(r) {
        return po(r, n);
      })
    };
  if (!Ou.hasOwnProperty(t.type))
    return null;
  var e = Ou[t.type];
  return p.geo.stream(t, n(e)), e.result();
}
var Cu = {
  Feature: Ru,
  FeatureCollection: function(t, n) {
    return {
      type: "FeatureCollection",
      features: t.features.map(function(e) {
        return Ru(e, n);
      })
    };
  }
}, pt = [], Gt = [], Iu = {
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
}, ju = {
  lineStart: We,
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
}, la = {
  polygonStart: We,
  lineStart: We,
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
  polygonEnd: We,
  result: function() {
    if (!Gt.length)
      return null;
    var t = [], n = [];
    return Gt.forEach(function(e) {
      p1(e) ? t.push([e]) : n.push(e);
    }), n.forEach(function(e) {
      var r = e[0];
      t.some(function(i) {
        if (d1(i[0], r))
          return i.push(e), !0;
      }) || t.push([e]);
    }), Gt = [], t.length ? t.length > 1 ? {
      type: "MultiPolygon",
      coordinates: t
    } : {
      type: "Polygon",
      coordinates: t[0]
    } : null;
  }
}, Ou = {
  Point: Iu,
  MultiPoint: Iu,
  LineString: ju,
  MultiLineString: ju,
  Polygon: la,
  MultiPolygon: la,
  Sphere: la
};
function We() {
}
function p1(t) {
  if ((e = t.length) < 4)
    return !1;
  for (var n = 0, e, r = t[e - 1][1] * t[0][0] - t[e - 1][0] * t[0][1]; ++n < e; )
    r += t[n - 1][1] * t[n][0] - t[n - 1][0] * t[n][1];
  return r <= 0;
}
function d1(t, n) {
  for (var e = n[0], r = n[1], i = !1, a = 0, u = t.length, o = u - 1; a < u; o = a++) {
    var s = t[a], l = s[0], c = s[1], f = t[o], h = f[0], g = f[1];
    c > r ^ g > r && e < (h - l) * (r - c) / (g - c) + l && (i = !i);
  }
  return i;
}
const U = 1e-6, Ir = U * U, E = Math.PI, j = E / 2, jt = Math.sqrt(E), mt = E / 180, bt = 180 / E;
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
function M1(t) {
  return t = Math.exp(2 * t), (t - 1) / (t + 1);
}
function ic(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function v1(t) {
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
  function i() {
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
  var a = p.geo.projection(r), u = a.stream;
  a.stream = function(c) {
    var f = a.rotate(), h = u(c), g = (a.rotate([0, 0]), u(c));
    return a.rotate(f), h.sphere = function() {
      p.geo.stream(o(), g);
    }, h;
  }, a.lobes = function(c) {
    return arguments.length ? (n = c.map(function(f) {
      return f.map(function(h) {
        return [[h[0][0] * E / 180, h[0][1] * E / 180], [h[1][0] * E / 180, h[1][1] * E / 180], [h[2][0] * E / 180, h[2][1] * E / 180]];
      });
    }), i(), a) : n.map(function(f) {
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
  return a;
};
p.geo.airy = f1;
p.geo.airy.raw = rc;
p.geo.aitoff = function() {
  return Z(fo);
};
p.geo.aitoff.raw = fo;
p.geo.armadillo = h1;
p.geo.armadillo.raw = ac;
p.geo.august = function() {
  return Z(ho);
};
p.geo.august.raw = ho;
p.geo.baker = function() {
  return Z(go);
};
p.geo.baker.raw = go;
var Fu = p.geo.azimuthalEquidistant.raw;
function oc(t) {
  var n = 2 * E / t;
  function e(r, i) {
    var a = Fu(r, i);
    if (Math.abs(r) > j) {
      var u = Math.atan2(a[1], a[0]), o = Math.sqrt(a[0] * a[0] + a[1] * a[1]), s = n * Math.round((u - j) / n) + j, l = Math.atan2(Math.sin(u -= s), 2 - Math.cos(u));
      u = s + W(E / o * Math.sin(l)) - l, a[0] = o * Math.cos(u), a[1] = o * Math.sin(u);
    }
    return a;
  }
  return e.invert = function(r, i) {
    var a = Math.sqrt(r * r + i * i);
    if (a > j) {
      var u = Math.atan2(i, r), o = n * Math.round((u - j) / n) + j, s = u > o ? -1 : 1, l = a * Math.cos(o - u), c = 1 / Math.tan(s * Math.acos((l - E) / Math.sqrt(E * (E - 2 * l) + a * a)));
      u = o + 2 * Math.atan((c + s * Math.sqrt(c * c - 3)) / 3), r = a * Math.cos(u), i = a * Math.sin(u);
    }
    return Fu.invert(r, i);
  }, e;
}
function m1() {
  var t = 5, n = St(oc), e = n(t), r = e.stream, i = 0.01, a = -Math.cos(i * mt), u = Math.sin(i * mt);
  return e.lobes = function(o) {
    return arguments.length ? n(t = +o) : t;
  }, e.stream = function(o) {
    var s = e.rotate(), l = r(o), c = (e.rotate([0, 0]), r(o));
    return e.rotate(s), l.sphere = function() {
      c.polygonStart(), c.lineStart();
      for (var f = 0, h = 360 / t, g = 2 * E / t, M = 90 - 180 / t, d = j; f < t; ++f, M -= h, d -= g)
        c.point(Math.atan2(u * Math.cos(d), a) * bt, W(u * Math.sin(d)) * bt), M < -90 ? (c.point(-90, -180 - M - i), c.point(-90, -180 - M + i)) : (c.point(90, M + i), c.point(90, M - i));
      c.lineEnd(), c.polygonEnd();
    }, l;
  }, e;
}
(p.geo.berghaus = m1).raw = oc;
function uc(t) {
  return function(n) {
    var e = t * Math.sin(n), r = 30, i;
    do
      n -= i = (n + Math.sin(n) - e) / (1 + Math.cos(n));
    while (Math.abs(i) > U && --r > 0);
    return n / 2;
  };
}
function Mo(t, n, e) {
  var r = uc(e);
  function i(a, u) {
    return [t * a * Math.cos(u = r(u)), n * Math.sin(u)];
  }
  return i.invert = function(a, u) {
    var o = W(u / n);
    return [a / (t * Math.cos(o)), W((2 * o + Math.sin(2 * o)) / e)];
  }, i;
}
var y1 = uc(E), $n = Mo(Math.SQRT2 / j, Math.SQRT2, E);
(p.geo.mollweide = function() {
  return Z($n);
}).raw = $n;
function Fa(t, n) {
  var e = 2.00276, r = y1(n);
  return [e * t / (1 / Math.cos(n) + 1.11072 / Math.cos(r)), (n + Math.SQRT2 * Math.sin(r)) / e];
}
Fa.invert = function(t, n) {
  var e = 2.00276, r = e * n, i = n < 0 ? -E / 4 : E / 4, a = 25, u, o;
  do
    o = r - Math.SQRT2 * Math.sin(i), i -= u = (Math.sin(2 * i) + 2 * i - E * Math.sin(o)) / (2 * Math.cos(2 * i) + 2 + E * Math.cos(o) * Math.SQRT2 * Math.cos(i));
  while (Math.abs(u) > U && --a > 0);
  return o = r - Math.SQRT2 * Math.sin(i), [t * (1 / Math.cos(o) + 1.11072 / Math.cos(i)) / e, o];
};
(p.geo.boggs = function() {
  return Z(Fa);
}).raw = Fa;
function te(t) {
  var n = 0, e = St(t), r = e(n);
  return r.parallel = function(i) {
    return arguments.length ? e(n = i * E / 180) : n / E * 180;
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
function Gu(t) {
  if (!t)
    return vn;
  var n = 1 / Math.tan(t);
  function e(r, i) {
    var a = n + t - i, u = a && r * Math.cos(i) / a;
    return [a * Math.sin(u), n - a * Math.cos(u)];
  }
  return e.invert = function(r, i) {
    var a = Math.sqrt(r * r + (i = n - i) * i), u = n + t - a;
    return [a / Math.cos(u) * Math.atan2(r, i), u];
  }, e;
}
(p.geo.bonne = function() {
  return te(Gu).parallel(45);
}).raw = Gu;
function Uu(t) {
  var n = Math.sin(t);
  function e(r, i) {
    var a = j - i, u = a && r * n * Math.sin(a) / a;
    return [a * Math.sin(u) / n, j - a * Math.cos(u)];
  }
  return e.invert = function(r, i) {
    var a = r * n, u = j - i, o = Math.sqrt(a * a + u * u), s = Math.atan2(a, u);
    return [(o ? o / Math.sin(o) : 1) * s / n, j - o];
  }, e;
}
(p.geo.bottomley = function() {
  var t = E / 6, n = p.geo.projectionMutator(Uu), e = n(t);
  return e.variant = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}).raw = Uu;
var Hu = Mo(1, 4 / E, E);
(p.geo.bromley = function() {
  return Z(Hu);
}).raw = Hu;
function sc(t) {
  t = t.map(function(l) {
    return [l[0], l[1], Math.sin(l[1]), Math.cos(l[1])];
  });
  for (var n = t[2], e, r = 0; r < 3; ++r, n = e)
    e = t[r], n.v = Bu(e[1] - n[1], n[3], n[2], e[3], e[2], e[0] - n[0]), n.point = [0, 0];
  var i = ca(t[0].v[0], t[2].v[0], t[1].v[0]), a = ca(t[0].v[0], t[1].v[0], t[2].v[0]), u = E - i;
  t[2].point[1] = 0, t[0].point[0] = -(t[1].point[0] = 0.5 * t[0].v[0]);
  var o = [t[2].point[0] = t[0].point[0] + t[2].v[0] * Math.cos(i), 2 * (t[0].point[1] = t[1].point[1] = t[2].v[0] * Math.sin(i))];
  function s(l, c) {
    for (var f = Math.sin(c), h = Math.cos(c), g = new Array(3), M = 0; M < 3; ++M) {
      var d = t[M];
      if (g[M] = Bu(c - d[1], d[3], d[2], h, f, l - d[0]), !g[M][0])
        return d.point;
      g[M][1] = w1(g[M][1] - d.v[1]);
    }
    for (var v = o.slice(), M = 0; M < 3; ++M) {
      var m = M == 2 ? 0 : M + 1, b = ca(t[M].v[0], g[M][0], g[m][0]);
      g[M][1] < 0 && (b = -b), M ? M == 1 ? (b = a - b, v[0] -= g[M][0] * Math.cos(b), v[1] -= g[M][0] * Math.sin(b)) : (b = u - b, v[0] += g[M][0] * Math.cos(b), v[1] += g[M][0] * Math.sin(b)) : (v[0] += g[M][0] * Math.cos(b), v[1] -= g[M][0] * Math.sin(b));
    }
    return v[0] /= 3, v[1] /= 3, v;
  }
  return s;
}
function _1() {
  var t = [[0, 0], [0, 0], [0, 0]], n = St(sc), e = n(t), r = e.rotate;
  return delete e.rotate, e.points = function(i) {
    if (!arguments.length)
      return t;
    t = i;
    var a = p.geo.centroid({
      type: "MultiPoint",
      coordinates: t
    }), u = [-a[0], -a[1]];
    return r.call(e, u), n(t.map(p.geo.rotation(u)).map(b1));
  }, e.points([[-150, 55], [-35, 55], [-92.5, 10]]);
}
function Bu(t, n, e, r, i, a) {
  var u = Math.cos(a), o;
  if (Math.abs(t) > 1 || Math.abs(a) > 1)
    o = Et(e * i + n * r * u);
  else {
    var s = Math.sin(0.5 * t), l = Math.sin(0.5 * a);
    o = 2 * W(Math.sqrt(s * s + n * r * l * l));
  }
  return Math.abs(o) > U ? [o, Math.atan2(r * Math.sin(a), n * i - e * r * u)] : [0, 0];
}
function ca(t, n, e) {
  return Et(0.5 * (t * t + n * n - e * e) / (t * n));
}
function w1(t) {
  return t - 2 * E * Math.floor((t + E) / (2 * E));
}
function b1(t) {
  return [t[0] * mt, t[1] * mt];
}
(p.geo.chamberlin = _1).raw = sc;
function Ga(t, n) {
  var e = st(1 - Math.sin(n));
  return [2 / jt * t * e, jt * (1 - e)];
}
Ga.invert = function(t, n) {
  var e = (e = n / jt - 1) * e;
  return [e > 0 ? t * Math.sqrt(E / e) / 2 : 0, W(1 - e)];
};
(p.geo.collignon = function() {
  return Z(Ga);
}).raw = Ga;
function Yu(t) {
  var n = Math.tan(t);
  function e(r, i) {
    return [r, (r ? r / Math.sin(r) : 1) * (Math.sin(i) * Math.cos(r) - n * Math.cos(i))];
  }
  return e.invert = n ? function(r, i) {
    r && (i *= Math.sin(r) / r);
    var a = Math.cos(r);
    return [r, 2 * Math.atan2(Math.sqrt(a * a + n * n - i * i) - a, n - i)];
  } : function(r, i) {
    return [r, W(r ? i * Math.tan(r) / r : i)];
  }, e;
}
(p.geo.craig = function() {
  return te(Yu);
}).raw = Yu;
function Ua(t, n) {
  var e = Math.sqrt(3);
  return [e * t * (2 * Math.cos(2 * n / 3) - 1) / jt, e * jt * Math.sin(n / 3)];
}
Ua.invert = function(t, n) {
  var e = Math.sqrt(3), r = 3 * W(n / (e * jt));
  return [jt * t / (e * (2 * Math.cos(2 * r / 3) - 1)), r];
};
(p.geo.craster = function() {
  return Z(Ua);
}).raw = Ua;
function Qu(t) {
  var n = Math.cos(t);
  function e(r, i) {
    return [r * n, Math.sin(i) / n];
  }
  return e.invert = function(r, i) {
    return [r / n, W(i * n)];
  }, e;
}
(p.geo.cylindricalEqualArea = function() {
  return te(Qu);
}).raw = Qu;
function Vu(t) {
  var n = Math.cos(t);
  function e(r, i) {
    return [r * n, (1 + n) * Math.tan(i * 0.5)];
  }
  return e.invert = function(r, i) {
    return [r / n, Math.atan(i / (1 + n)) * 2];
  }, e;
}
(p.geo.cylindricalStereographic = function() {
  return te(Vu);
}).raw = Vu;
function Ha(t, n) {
  var e = Math.sqrt(8 / (3 * E));
  return [e * t * (1 - Math.abs(n) / E), e * n];
}
Ha.invert = function(t, n) {
  var e = Math.sqrt(8 / (3 * E)), r = n / e;
  return [t / (e * (1 - Math.abs(r) / E)), r];
};
(p.geo.eckert1 = function() {
  return Z(Ha);
}).raw = Ha;
function Ba(t, n) {
  var e = Math.sqrt(4 - 3 * Math.sin(Math.abs(n)));
  return [2 / Math.sqrt(6 * E) * t * e, tt(n) * Math.sqrt(2 * E / 3) * (2 - e)];
}
Ba.invert = function(t, n) {
  var e = 2 - Math.abs(n) / Math.sqrt(2 * E / 3);
  return [t * Math.sqrt(6 * E) / (2 * e), tt(n) * W((4 - e * e) / 3)];
};
(p.geo.eckert2 = function() {
  return Z(Ba);
}).raw = Ba;
function Ya(t, n) {
  var e = Math.sqrt(E * (4 + E));
  return [2 / e * t * (1 + Math.sqrt(1 - 4 * n * n / (E * E))), 4 / e * n];
}
Ya.invert = function(t, n) {
  var e = Math.sqrt(E * (4 + E)) / 2;
  return [t * e / (1 + st(1 - n * n * (4 + E) / (4 * E))), n * e / 2];
};
(p.geo.eckert3 = function() {
  return Z(Ya);
}).raw = Ya;
function Qa(t, n) {
  var e = (2 + j) * Math.sin(n);
  n /= 2;
  for (var r = 0, i = 1 / 0; r < 10 && Math.abs(i) > U; r++) {
    var a = Math.cos(n);
    n -= i = (n + Math.sin(n) * (a + 2) - e) / (2 * a * (1 + a));
  }
  return [2 / Math.sqrt(E * (4 + E)) * t * (1 + Math.cos(n)), 2 * Math.sqrt(E / (4 + E)) * Math.sin(n)];
}
Qa.invert = function(t, n) {
  var e = 0.5 * n * Math.sqrt((4 + E) / E), r = W(e), i = Math.cos(r);
  return [t / (2 / Math.sqrt(E * (4 + E)) * (1 + i)), W((r + e * (i + 2)) / (2 + j))];
};
(p.geo.eckert4 = function() {
  return Z(Qa);
}).raw = Qa;
function Va(t, n) {
  return [t * (1 + Math.cos(n)) / Math.sqrt(2 + E), 2 * n / Math.sqrt(2 + E)];
}
Va.invert = function(t, n) {
  var e = Math.sqrt(2 + E), r = n * e / 2;
  return [e * t / (1 + Math.cos(r)), r];
};
(p.geo.eckert5 = function() {
  return Z(Va);
}).raw = Va;
function Za(t, n) {
  for (var e = (1 + j) * Math.sin(n), r = 0, i = 1 / 0; r < 10 && Math.abs(i) > U; r++)
    n -= i = (n + Math.sin(n) - e) / (1 + Math.cos(n));
  return e = Math.sqrt(2 + E), [t * (1 + Math.cos(n)) / e, 2 * n / e];
}
Za.invert = function(t, n) {
  var e = 1 + j, r = Math.sqrt(e / 2);
  return [t * 2 * r / (1 + Math.cos(n *= r)), W((n + Math.sin(n)) / e)];
};
(p.geo.eckert6 = function() {
  return Z(Za);
}).raw = Za;
function Wa(t, n) {
  var e = Math.sin(t /= 2), r = Math.cos(t), i = Math.sqrt(Math.cos(n)), a = Math.cos(n /= 2), u = Math.sin(n) / (a + Math.SQRT2 * r * i), o = Math.sqrt(2 / (1 + u * u)), s = Math.sqrt((Math.SQRT2 * a + (r + e) * i) / (Math.SQRT2 * a + (r - e) * i));
  return [xr * (o * (s - 1 / s) - 2 * Math.log(s)), xr * (o * u * (s + 1 / s) - 2 * Math.atan(u))];
}
Wa.invert = function(t, n) {
  var e = p.geo.august.raw.invert(t / 1.2, n * 1.065);
  if (!e)
    return null;
  var r = e[0], i = e[1], a = 20;
  t /= xr, n /= xr;
  do {
    var u = r / 2, o = i / 2, s = Math.sin(u), l = Math.cos(u), c = Math.sin(o), f = Math.cos(o), h = Math.cos(i), g = Math.sqrt(h), M = c / (f + Math.SQRT2 * l * g), d = M * M, v = Math.sqrt(2 / (1 + d)), m = Math.SQRT2 * f + (l + s) * g, b = Math.SQRT2 * f + (l - s) * g, y = m / b, x = Math.sqrt(y), P = x - 1 / x, _ = x + 1 / x, w = v * P - 2 * Math.log(x) - t, S = v * M * _ - 2 * Math.atan(M) - n, z = c && Math.SQRT1_2 * g * s * d / c, T = (Math.SQRT2 * l * f + g) / (2 * (f + Math.SQRT2 * l * g) * (f + Math.SQRT2 * l * g) * g), q = -0.5 * M * v * v * v, L = q * z, C = q * T, A = (A = 2 * f + Math.SQRT2 * g * (l - s)) * A * x, D = (Math.SQRT2 * l * f * g + h) / A, R = -(Math.SQRT2 * s * c) / (g * A), N = P * L - 2 * D / x + v * (D + D / y), I = P * C - 2 * R / x + v * (R + R / y), F = M * _ * L - 2 * z / (1 + d) + v * _ * z + v * M * (D - D / y), H = M * _ * C - 2 * T / (1 + d) + v * _ * T + v * M * (R - R / y), B = I * F - H * N;
    if (!B)
      break;
    var X = (S * I - w * H) / B, K = (w * F - S * N) / B;
    r -= X, i = Math.max(-j, Math.min(j, i - K));
  } while ((Math.abs(X) > U || Math.abs(K) > U) && --a > 0);
  return Math.abs(Math.abs(i) - j) < U ? [0, i] : a && [r, i];
};
var xr = 3 + 2 * Math.SQRT2;
(p.geo.eisenlohr = function() {
  return Z(Wa);
}).raw = Wa;
function Xa(t, n) {
  var e = Math.tan(n / 2);
  return [t * Sr * st(1 - e * e), (1 + Sr) * e];
}
Xa.invert = function(t, n) {
  var e = n / (1 + Sr);
  return [t ? t / (Sr * st(1 - e * e)) : 0, 2 * Math.atan(e)];
};
var Sr = Math.cos(35 * mt);
(p.geo.fahey = function() {
  return Z(Xa);
}).raw = Xa;
function $a(t, n) {
  var e = n / 2, r = Math.cos(e);
  return [2 * t / jt * Math.cos(n) * r * r, jt * Math.tan(e)];
}
$a.invert = function(t, n) {
  var e = Math.atan(n / jt), r = Math.cos(e), i = 2 * e;
  return [t * jt * 0.5 / (Math.cos(i) * r * r), i];
};
(p.geo.foucaut = function() {
  return Z($a);
}).raw = $a;
p.geo.gilbert = function(t) {
  var n = p.geo.equirectangular().scale(bt).translate([0, 0]);
  function e(r) {
    return t([r[0] * 0.5, W(Math.tan(r[1] * 0.5 * mt)) * bt]);
  }
  return t.invert && (e.invert = function(r) {
    return r = t.invert(r), r[0] *= 2, r[1] = 2 * Math.atan(Math.sin(r[1] * mt)) * bt, r;
  }), e.stream = function(r) {
    r = t.stream(r);
    var i = n.stream({
      point: function(a, u) {
        r.point(a * 0.5, W(Math.tan(-u * 0.5 * mt)) * bt);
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
    return i.sphere = function() {
      r.sphere();
    }, i.valid = !1, i;
  }, e;
};
var Zu = p.geo.azimuthalEquidistant.raw;
function lc(t, n) {
  var e = 2 * E / n, r = t * t;
  function i(a, u) {
    var o = Zu(a, u), s = o[0], l = o[1], c = s * s + l * l;
    if (c > r) {
      var f = Math.sqrt(c), h = Math.atan2(l, s), g = e * Math.round(h / e), M = h - g, d = t * Math.cos(M), v = (t * Math.sin(M) - M * Math.sin(d)) / (j - d), m = Wu(M, v), b = (E - t) / Oe(m, d, E);
      s = f;
      var y = 50, x;
      do
        s -= x = (t + Oe(m, d, s) * b - f) / (m(s) * b);
      while (Math.abs(x) > U && --y > 0);
      l = M * Math.sin(s), s < j && (l -= v * (s - j));
      var P = Math.sin(g), _ = Math.cos(g);
      o[0] = s * _ - l * P, o[1] = s * P + l * _;
    }
    return o;
  }
  return i.invert = function(a, u) {
    var o = a * a + u * u;
    if (o > r) {
      var s = Math.sqrt(o), l = Math.atan2(u, a), c = e * Math.round(l / e), f = l - c, a = s * Math.cos(f);
      u = s * Math.sin(f);
      for (var h = a - j, g = Math.sin(a), M = u / g, d = a < j ? 1 / 0 : 0, v = 10; ; ) {
        var m = t * Math.sin(M), b = t * Math.cos(M), y = Math.sin(b), x = j - b, P = (m - M * y) / x, _ = Wu(M, P);
        if (Math.abs(d) < Ir || !--v)
          break;
        M -= d = (M * g - P * h - u) / (g - h * 2 * (x * (b + M * m * Math.cos(b) - y) - m * (m - M * y)) / (x * x));
      }
      s = t + Oe(_, b, a) * (E - t) / Oe(_, b, E), l = c + M, a = s * Math.cos(l), u = s * Math.sin(l);
    }
    return Zu.invert(a, u);
  }, i;
}
function Wu(t, n) {
  return function(e) {
    var r = t * Math.cos(e);
    return e < j && (r -= n), Math.sqrt(1 + r * r);
  };
}
function x1() {
  var t = 6, n = 30 * mt, e = Math.cos(n), r = Math.sin(n), i = St(lc), a = i(n, t), u = a.stream, o = 0.01, s = -Math.cos(o * mt), l = Math.sin(o * mt);
  return a.radius = function(c) {
    return arguments.length ? (e = Math.cos(n = c * mt), r = Math.sin(n), i(n, t)) : n * bt;
  }, a.lobes = function(c) {
    return arguments.length ? i(n, t = +c) : t;
  }, a.stream = function(c) {
    var f = a.rotate(), h = u(c), g = (a.rotate([0, 0]), u(c));
    return a.rotate(f), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var M = 0, d = 2 * E / t, v = 0; M < t; ++M, v -= d)
        g.point(Math.atan2(l * Math.cos(v), s) * bt, Math.asin(l * Math.sin(v)) * bt), g.point(Math.atan2(r * Math.cos(v - d / 2), e) * bt, Math.asin(r * Math.sin(v - d / 2)) * bt);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, a;
}
function Oe(t, n, e) {
  for (var r = 50, i = (e - n) / r, a = t(n) + t(e), u = 1, o = n; u < r; ++u)
    a += 2 * t(o += i);
  return a * 0.5 * i;
}
(p.geo.gingery = x1).raw = lc;
function jr(t, n, e, r, i, a, u, o) {
  arguments.length < 8 && (o = 0);
  function s(l, c) {
    if (!c)
      return [t * l / E, 0];
    var f = c * c, h = t + f * (n + f * (e + f * r)), g = c * (i - 1 + f * (a - o + f * u)), M = (h * h + g * g) / (2 * g), d = l * Math.asin(h / M) / E;
    return [M * Math.sin(d), c * (1 + f * o) + M * (1 - Math.cos(d))];
  }
  return s.invert = function(l, c) {
    var f = E * l / t, h = c, g, M, d = 50;
    do {
      var v = h * h, m = t + v * (n + v * (e + v * r)), b = h * (i - 1 + v * (a - o + v * u)), y = m * m + b * b, x = 2 * b, P = y / x, _ = P * P, w = Math.asin(m / P) / E, S = f * w;
      if (xB2 = m * m, dxBdφ = (2 * n + v * (4 * e + v * 6 * r)) * h, dyBdφ = i + v * (3 * a + v * 5 * u), dpdφ = 2 * (m * dxBdφ + b * (dyBdφ - 1)), dqdφ = 2 * (dyBdφ - 1), dmdφ = (dpdφ * x - y * dqdφ) / (x * x), cosα = Math.cos(S), sinα = Math.sin(S), mcosα = P * cosα, msinα = P * sinα, dαdφ = f / E * (1 / st(1 - xB2 / _)) * (dxBdφ * P - m * dmdφ) / _, fx = msinα - l, fy = h * (1 + v * o) + P - mcosα - c, δxδφ = dmdφ * sinα + mcosα * dαdφ, δxδλ = mcosα * w, δyδφ = 1 + dmdφ - (dmdφ * cosα - msinα * dαdφ), δyδλ = msinα * w, denominator = δxδφ * δyδλ - δyδφ * δxδλ, !denominator)
        break;
      f -= g = (fy * δxδφ - fx * δyδφ) / denominator, h -= M = (fx * δyδλ - fy * δxδλ) / denominator;
    } while ((Math.abs(g) > U || Math.abs(M) > U) && --d > 0);
    return [f, h];
  }, s;
}
var Xu = jr(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
(p.geo.ginzburg4 = function() {
  return Z(Xu);
}).raw = Xu;
var $u = jr(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
(p.geo.ginzburg5 = function() {
  return Z($u);
}).raw = $u;
var Ku = jr(5 / 6 * E, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
(p.geo.ginzburg6 = function() {
  return Z(Ku);
}).raw = Ku;
function Ka(t, n) {
  var e = t * t, r = n * n;
  return [t * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e), n * (1 + r / 12)];
}
Ka.invert = function(t, n) {
  var e = t, r = n, i = 50, a;
  do {
    var u = r * r;
    r -= a = (r * (1 + u / 12) - n) / (1 + u / 4);
  } while (Math.abs(a) > U && --i > 0);
  i = 50, t /= 1 - 0.162388 * u;
  do {
    var o = (o = e * e) * o;
    e -= a = (e * (0.87 - 952426e-9 * o) - t) / (0.87 - 476213e-8 * o);
  } while (Math.abs(a) > U && --i > 0);
  return [e, r];
};
(p.geo.ginzburg8 = function() {
  return Z(Ka);
}).raw = Ka;
var Ju = jr(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
(p.geo.ginzburg9 = function() {
  return Z(Ju);
}).raw = Ju;
function vo(t) {
  var n = t(j, 0)[0] - t(-j, 0)[0];
  function e() {
    var i = !1, a = St(r), u = a(i);
    return u.quincuncial = function(o) {
      return arguments.length ? a(i = !!o) : i;
    }, u;
  }
  function r(i) {
    var a = i ? function(u, o) {
      var s = Math.abs(u) < j, l = t(s ? u : u > 0 ? u - E : u + E, o), c = (l[0] - l[1]) * Math.SQRT1_2, f = (l[0] + l[1]) * Math.SQRT1_2;
      if (s)
        return [c, f];
      var h = n * Math.SQRT1_2, g = c > 0 ^ f > 0 ? -1 : 1;
      return [g * c - tt(f) * h, g * f - tt(c) * h];
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, l = t(u + s * E, o);
      return l[0] -= s * n, l;
    };
    return t.invert && (a.invert = i ? function(u, o) {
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
    }), a;
  }
  return e.raw = r, e;
}
function cc(t, n) {
  var e = tt(t), r = tt(n), i = Math.cos(n), a = Math.cos(t) * i, u = Math.sin(t) * i, o = Math.sin(r * n);
  t = Math.abs(Math.atan2(u, o)), n = W(a), Math.abs(t - j) > U && (t %= j);
  var s = S1(t > E / 4 ? j - t : t, n);
  return t > E / 4 && (o = s[0], s[0] = -s[1], s[1] = -o), s[0] *= e, s[1] *= -r, s;
}
cc.invert = function(f, h) {
  var e = tt(f), r = tt(h), i = -e * f, a = -r * h, u = a / i < 1, o = k1(u ? a : i, u ? i : a), s = o[0], l = o[1];
  u && (s = -j - s);
  var c = Math.cos(l), f = Math.cos(s) * c, h = Math.sin(s) * c, g = Math.sin(l);
  return [e * (Math.atan2(h, -g) + E), r * W(f)];
};
function S1(t, n) {
  if (n === j)
    return [0, 0];
  var e = Math.sin(n), r = e * e, i = r * r, a = 1 + i, u = 1 + 3 * i, o = 1 - i, s = W(1 / Math.sqrt(a)), l = o + r * a * s, c = (1 - e) / l, f = Math.sqrt(c), h = c * a, g = Math.sqrt(h), M = f * o;
  if (t === 0)
    return [0, -(M + r * g)];
  var d = Math.cos(n), v = 1 / d, m = 2 * e * d, b = (-3 * r + s * u) * m, y = (-l * d - (1 - e) * b) / (l * l), x = 0.5 * y / f, P = o * x - 2 * r * f * m, _ = r * a * y + c * u * m, w = -v * m, S = -v * _, z = -2 * v * P, T = 4 * t / E;
  if (t > 0.222 * E || n < E / 4 && t > 0.175 * E) {
    var q = (M + r * st(h * (1 + i) - M * M)) / (1 + i);
    if (t > E / 4)
      return [q, q];
    var L = q, C = 0.5 * q, A = 50;
    q = 0.5 * (C + L);
    do {
      var D = Math.sqrt(h - q * q), R = q * (z + w * D) + S * W(q / g) - T;
      if (!R)
        break;
      R < 0 ? C = q : L = q, q = 0.5 * (C + L);
    } while (Math.abs(L - C) > U && --A > 0);
  } else {
    var q = U, A = 25, N;
    do {
      var I = q * q, D = st(h - I), F = z + w * D, R = q * F + S * W(q / g) - T, H = F + (S - w * I) / D;
      q -= N = D ? R / H : 0;
    } while (Math.abs(N) > U && --A > 0);
  }
  return [q, -M - r * st(h - q * q)];
}
function k1(t, n) {
  for (var e = 0, r = 1, i = 0.5, a = 50; ; ) {
    var u = i * i, o = Math.sqrt(i), s = Math.asin(1 / Math.sqrt(1 + u)), l = 1 - u + i * (1 + u) * s, c = (1 - o) / l, f = Math.sqrt(c), h = c * (1 + u), g = f * (1 - u), M = h - t * t, d = Math.sqrt(M), v = n + g + i * d;
    if (Math.abs(r - e) < Ir || --a === 0 || v === 0)
      break;
    v > 0 ? e = i : r = i, i = 0.5 * (e + r);
  }
  if (!a)
    return null;
  var m = Math.asin(o), b = Math.cos(m), y = 1 / b, x = 2 * o * b, P = (-3 * i + s * (1 + 3 * u)) * x, _ = (-l * b - (1 - o) * P) / (l * l), w = 0.5 * _ / f, S = (1 - u) * w - 2 * i * f * x, z = -2 * y * S, T = -y * x, q = -y * (i * (1 + u) * _ + c * (1 + 3 * u) * x);
  return [E / 4 * (t * (z + T * d) + q * Math.asin(t / Math.sqrt(h))), m];
}
p.geo.gringorten = vo(cc);
function P1(t, n, e) {
  if (!t) {
    var i = fa(n, 1 - e);
    return [[0, i[0] / i[1]], [1 / i[1], 0], [i[2] / i[1], 0]];
  }
  var r = fa(t, e);
  if (!n)
    return [[r[0], 0], [r[1], 0], [r[2], 0]];
  var i = fa(n, 1 - e), a = i[1] * i[1] + e * r[0] * r[0] * i[0] * i[0];
  return [[r[0] * i[2] / a, r[1] * r[2] * i[0] * i[1] / a], [r[1] * i[1] / a, -r[0] * r[2] * i[0] * i[2] / a], [r[2] * i[1] * i[2] / a, -e * r[0] * r[1] * i[0] / a]];
}
function fa(t, n) {
  var e, r, i, a, u;
  if (n < U)
    return a = Math.sin(t), r = Math.cos(t), e = 0.25 * n * (t - a * r), [a - e * r, r + e * a, 1 - 0.5 * n * a * a, t - e];
  if (n >= 1 - U)
    return e = 0.25 * (1 - n), r = v1(t), a = M1(t), i = 1 / r, u = r * ic(t), [a + e * (u - t) / (r * r), i - e * a * i * (u - t), i + e * a * i * (u + t), 2 * Math.atan(Math.exp(t)) - j + e * (u - t) / r];
  var o = [1, 0, 0, 0, 0, 0, 0, 0, 0], s = [Math.sqrt(n), 0, 0, 0, 0, 0, 0, 0, 0], l = 0;
  for (r = Math.sqrt(1 - n), u = 1; Math.abs(s[l] / o[l]) > U && l < 8; )
    e = o[l++], s[l] = 0.5 * (e - r), o[l] = 0.5 * (e + r), r = st(e * r), u *= 2;
  i = u * o[l] * t;
  do
    a = s[l] * Math.sin(r = i) / o[l], i = 0.5 * (W(a) + i);
  while (--l);
  return [Math.sin(i), a = Math.cos(i), a / Math.cos(i - r), i];
}
function E1(t, n, e) {
  var r = Math.abs(t), i = Math.abs(n), a = ic(i);
  if (r) {
    var u = 1 / Math.sin(r), o = 1 / (Math.tan(r) * Math.tan(r)), s = -(o + e * a * a * u * u - 1 + e), l = (e - 1) * o, c = 0.5 * (-s + Math.sqrt(s * s - 4 * l));
    return [ce(Math.atan(1 / Math.sqrt(c)), e) * tt(t), ce(Math.atan(st((c / o - 1) / e)), 1 - e) * tt(n)];
  }
  return [0, ce(Math.atan(a), 1 - e) * tt(n)];
}
function ce(t, n) {
  if (!n)
    return t;
  if (n === 1)
    return Math.log(Math.tan(t / 2 + E / 4));
  for (var e = 1, r = Math.sqrt(1 - n), i = Math.sqrt(n), a = 0; Math.abs(i) > U; a++) {
    if (t % E) {
      var u = Math.atan(r * Math.tan(t) / e);
      u < 0 && (u += E), t += u + ~~(t / E) * E;
    } else
      t += t;
    i = (e + r) / 2, r = Math.sqrt(e * r), i = ((e = i) - r) / 2;
  }
  return t / (Math.pow(2, a) * e);
}
function mo(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), i = ce(j, r * r), a = -1, u = Math.log(Math.tan(E / 4 + Math.abs(n) / 2)), o = Math.exp(a * u) / Math.sqrt(e), s = z1(o * Math.cos(a * t), o * Math.sin(a * t)), l = E1(s[0], s[1], r * r);
  return [-l[1], (n >= 0 ? 1 : -1) * (0.5 * i - l[0])];
}
function z1(t, n) {
  var e = t * t, r = n + 1, i = 1 - e - n * n;
  return [0.5 * ((t >= 0 ? j : -j) - Math.atan2(i, 2 * t)), -0.25 * Math.log(i * i + 4 * e) + 0.5 * Math.log(r * r + e)];
}
function A1(t, n) {
  var e = n[0] * n[0] + n[1] * n[1];
  return [(t[0] * n[0] + t[1] * n[1]) / e, (t[1] * n[0] - t[0] * n[1]) / e];
}
mo.invert = function(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), i = ce(j, r * r), a = -1, u = P1(0.5 * i - n, -t, r * r), o = A1(u[0], u[1]), s = Math.atan2(o[1], o[0]) / a;
  return [s, 2 * Math.atan(Math.exp(0.5 / a * Math.log(e * o[0] * o[0] + e * o[1] * o[1]))) - j];
};
p.geo.guyou = vo(mo);
function fc(t) {
  var n = Math.sin(t), e = Math.cos(t), r = ts(t);
  r.invert = ts(-t);
  function i(a, u) {
    var o = r(a, u);
    a = o[0], u = o[1];
    var s = Math.sin(u), l = Math.cos(u), c = Math.cos(a), f = Et(n * s + e * l * c), h = Math.sin(f), g = Math.abs(h) > U ? f / h : 1;
    return [g * e * Math.sin(a), (Math.abs(a) > j ? g : -g) * (n * l - e * s * c)];
  }
  return i.invert = function(a, u) {
    var o = Math.sqrt(a * a + u * u), s = -Math.sin(o), l = Math.cos(o), c = o * l, f = -u * s, h = o * n, g = st(c * c + f * f - h * h), M = Math.atan2(c * h + f * g, f * h - c * g), d = (o > j ? -1 : 1) * Math.atan2(a * s, o * Math.cos(M) * l + u * Math.sin(M) * s);
    return r.invert(d, M);
  }, i;
}
function ts(t) {
  var n = Math.sin(t), e = Math.cos(t);
  return function(r, i) {
    var a = Math.cos(i), u = Math.cos(r) * a, o = Math.sin(r) * a, s = Math.sin(i);
    return [Math.atan2(o, u * e - s * n), W(s * e + u * n)];
  };
}
function q1() {
  var t = 0, n = St(fc), e = n(t), r = e.rotate, i = e.stream, a = p.geo.circle();
  return e.parallel = function(u) {
    if (!arguments.length)
      return t / E * 180;
    var o = e.rotate();
    return n(t = u * E / 180).rotate(o);
  }, e.rotate = function(u) {
    return arguments.length ? (r.call(e, [u[0], u[1] - t / E * 180]), a.origin([-u[0], -u[1]]), e) : (u = r.call(e), u[1] += t / E * 180, u);
  }, e.stream = function(u) {
    return u = i(u), u.sphere = function() {
      u.polygonStart();
      var o = 0.01, s = a.angle(90 - o)().coordinates[0], l = s.length - 1, c = -1, f;
      for (u.lineStart(); ++c < l; )
        u.point((f = s[c])[0], f[1]);
      for (u.lineEnd(), s = a.angle(90 + o)().coordinates[0], l = s.length - 1, u.lineStart(); --c >= 0; )
        u.point((f = s[c])[0], f[1]);
      u.lineEnd(), u.polygonEnd();
    }, u;
  }, e;
}
(p.geo.hammerRetroazimuthal = q1).raw = fc;
var ha = p.geo.azimuthalEqualArea.raw;
function hc(t, n) {
  if (arguments.length < 2 && (n = t), n === 1)
    return ha;
  if (n === 1 / 0)
    return gc;
  function e(r, i) {
    var a = ha(r / n, i);
    return a[0] *= t, a;
  }
  return e.invert = function(r, i) {
    var a = ha.invert(r / t, i);
    return a[0] *= n, a;
  }, e;
}
function N1() {
  var t = 2, n = St(hc), e = n(t);
  return e.coefficient = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
function gc(t, n) {
  return [t * Math.cos(n) / Math.cos(n /= 2), 2 * Math.sin(n)];
}
gc.invert = function(t, n) {
  var e = 2 * W(n / 2);
  return [t * Math.cos(e / 2) / Math.cos(e), e];
};
(p.geo.hammer = N1).raw = hc;
function Ja(t, n) {
  for (var e = Math.sin(n) * (n < 0 ? 2.43763 : 2.67595), r = 0, i; r < 20 && (n -= i = (n + Math.sin(n) - e) / (1 + Math.cos(n)), !(Math.abs(i) < U)); r++)
    ;
  return [0.85 * t * Math.cos(n *= 0.5), Math.sin(n) * (n < 0 ? 1.93052 : 1.75859)];
}
Ja.invert = function(t, n) {
  var e = Math.abs(e = n * (n < 0 ? 0.5179951515653813 : 0.5686373742600607)) > 1 - U ? e > 0 ? j : -j : W(e);
  return [1.1764705882352942 * t / Math.cos(e), Math.abs(e = ((e += e) + Math.sin(e)) * (n < 0 ? 0.4102345310814193 : 0.3736990601468637)) > 1 - U ? e > 0 ? j : -j : W(e)];
};
(p.geo.hatano = function() {
  return Z(Ja);
}).raw = Ja;
var ti = 41 + 48 / 36 + 37 / 3600;
function pc(t) {
  var n = p.geo.cylindricalEqualArea.raw(0), e = ti * E / 180, r = 2 * E, i = p.geo.collignon.raw(E, e)[0] - p.geo.collignon.raw(-E, e)[0], a = n(0, e)[1], u = p.geo.collignon.raw(0, e)[1], o = p.geo.collignon.raw(0, j)[1] - u, s = 2 * E / t;
  function l(c, f) {
    var h, g = Math.abs(f);
    if (g > e) {
      var M = Math.min(t - 1, Math.max(0, Math.floor((c + E) / s)));
      c += E * (t - 1) / t - M * s, h = p.geo.collignon.raw(c, g), h[0] = h[0] * r / i - r * (t - 1) / (2 * t) + M * r / t, h[1] = a + (h[1] - u) * 4 * o / r, f < 0 && (h[1] = -h[1]);
    } else
      h = n(c, f);
    return h[0] /= 2, h;
  }
  return l.invert = function(c, f) {
    c *= 2;
    var h = Math.abs(f);
    if (h > a) {
      var g = Math.min(t - 1, Math.max(0, Math.floor((c + E) / s)));
      c = (c + E * (t - 1) / t - g * s) * i / r;
      var M = p.geo.collignon.raw.invert(c, 0.25 * (h - a) * r / o + u);
      return M[0] -= E * (t - 1) / t - g * s, f < 0 && (M[1] = -M[1]), M;
    }
    return n.invert(c, f);
  }, l;
}
function T1() {
  var t = 2, n = St(pc), e = n(t), r = e.stream;
  e.lobes = function(a) {
    return arguments.length ? n(t = +a) : t;
  }, e.stream = function(a) {
    var u = e.rotate(), o = r(a), s = (e.rotate([0, 0]), r(a));
    return e.rotate(u), o.sphere = function() {
      p.geo.stream(i(), s);
    }, o;
  };
  function i() {
    var a = 180 / t;
    return {
      type: "Polygon",
      coordinates: [p.range(-180, 180 + a / 2, a).map(function(u, o) {
        return [u, o & 1 ? 90 - 1e-6 : ti];
      }).concat(p.range(180, -180 - a / 2, -a).map(function(u, o) {
        return [u, o & 1 ? -90 + 1e-6 : -ti];
      }))]
    };
  }
  return e;
}
(p.geo.healpix = T1).raw = pc;
function dc(t) {
  var n = 1 + t, e = Math.sin(1 / n), r = W(e), i = 2 * Math.sqrt(E / (a = E + 4 * r * n)), a, u = 0.5 * i * (n + Math.sqrt(t * (2 + t))), o = t * t, s = n * n;
  function l(c, f) {
    var h = 1 - Math.sin(f), g, M;
    if (h && h < 2) {
      var d = j - f, v = 25, m;
      do {
        var b = Math.sin(d), y = Math.cos(d), x = r + Math.atan2(b, n - y), P = 1 + s - 2 * n * y;
        d -= m = (d - o * r - n * b + P * x - 0.5 * h * a) / (2 * n * b * x);
      } while (Math.abs(m) > Ir && --v > 0);
      g = i * Math.sqrt(P), M = c * x / E;
    } else
      g = i * (t + h), M = c * r / E;
    return [g * Math.sin(M), u - g * Math.cos(M)];
  }
  return l.invert = function(c, f) {
    var h = c * c + (f -= u) * f, g = (1 + s - h / (i * i)) / (2 * n), M = Et(g), d = Math.sin(M), v = r + Math.atan2(d, n - g);
    return [W(c / Math.sqrt(h)) * E / v, W(1 - 2 * (M - o * r - n * d + (1 + s - 2 * n * g) * v) / a)];
  }, l;
}
function L1() {
  var t = 1, n = St(dc), e = n(t);
  return e.ratio = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(p.geo.hill = L1).raw = dc;
var Or = 0.7109889596207567, Kn = 0.0528035274542;
function ni(t, n) {
  return n > -Or ? (t = $n(t, n), t[1] += Kn, t) : vn(t, n);
}
ni.invert = function(t, n) {
  return n > -Or ? $n.invert(t, n - Kn) : vn.invert(t, n);
};
(p.geo.sinuMollweide = function() {
  return Z(ni).rotate([-20, -55]);
}).raw = ni;
function ei(t, n) {
  return Math.abs(n) > Or ? (t = $n(t, n), t[1] -= n > 0 ? Kn : -Kn, t) : vn(t, n);
}
ei.invert = function(t, n) {
  return Math.abs(n) > Or ? $n.invert(t, n + (n > 0 ? Kn : -Kn)) : vn.invert(t, n);
};
(p.geo.homolosine = function() {
  return Z(ei);
}).raw = ei;
function ri(t, n) {
  return [3 * t / (2 * E) * Math.sqrt(E * E / 3 - n * n), n];
}
ri.invert = function(t, n) {
  return [2 / 3 * E * t / Math.sqrt(E * E / 3 - n * n), n];
};
(p.geo.kavrayskiy7 = function() {
  return Z(ri);
}).raw = ri;
function Mc(t) {
  function n(e, r) {
    if (Math.abs(Math.abs(r) - j) < U)
      return [0, r < 0 ? -2 : 2];
    var i = Math.sin(r), a = Math.pow((1 + i) / (1 - i), t / 2), u = 0.5 * (a + 1 / a) + Math.cos(e *= t);
    return [2 * Math.sin(e) / u, (a - 1 / a) / u];
  }
  return n.invert = function(e, r) {
    var i = Math.abs(r);
    if (Math.abs(i - 2) < U)
      return e ? null : [0, tt(r) * j];
    if (i > 2)
      return null;
    e /= 2, r /= 2;
    var a = e * e, u = r * r, o = 2 * r / (1 + a + u);
    return o = Math.pow((1 + o) / (1 - o), 1 / t), [Math.atan2(2 * e, 1 - a - u) / t, W((o - 1) / (o + 1))];
  }, n;
}
function D1() {
  var t = 0.5, n = St(Mc), e = n(t);
  return e.spacing = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(p.geo.lagrange = D1).raw = Mc;
function ai(t, n) {
  return [t * (1 + Math.sqrt(Math.cos(n))) / 2, n / (Math.cos(n / 2) * Math.cos(t / 6))];
}
ai.invert = function(t, n) {
  var e = Math.abs(t), r = Math.abs(n), i = E / Math.SQRT2, a = U, u = j;
  r < i ? u *= r / i : a += 6 * Et(i / r);
  for (var o = 0; o < 25; o++) {
    var s = Math.sin(u), l = st(Math.cos(u)), c = Math.sin(u / 2), f = Math.cos(u / 2), h = Math.sin(a / 6), g = Math.cos(a / 6), M = 0.5 * a * (1 + l) - e, d = u / (f * g) - r, v = l ? -0.25 * a * s / l : 0, m = 0.5 * (1 + l), b = (1 + 0.5 * u * c / f) / (f * g), y = u / f * (h / 6) / (g * g), x = v * y - b * m, P = (M * y - d * m) / x, _ = (d * v - M * b) / x;
    if (u -= P, a -= _, Math.abs(P) < U && Math.abs(_) < U)
      break;
  }
  return [t < 0 ? -a : a, n < 0 ? -u : u];
};
(p.geo.larrivee = function() {
  return Z(ai);
}).raw = ai;
function ii(t, n) {
  var e = t * t, r = n * n;
  return [t * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)), n * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))];
}
ii.invert = function(t, n) {
  var e = tt(t) * E, r = n / 2, i = 50;
  do {
    var a = e * e, u = r * r, o = e * r, s = e * (0.975534 + u * (-0.119161 + a * -0.0143059 + u * -0.0547009)) - t, l = r * (1.00384 + a * (0.0802894 + u * -0.02855 + a * 199025e-9) + u * (0.0998909 + u * -0.0491032)) - n, c = 0.975534 - u * (0.119161 + 3 * a * 0.0143059 + u * 0.0547009), f = -o * (2 * 0.119161 + 4 * 0.0547009 * u + 2 * 0.0143059 * a), h = o * (2 * 0.0802894 + 4 * 199025e-9 * a + 2 * -0.02855 * u), g = 1.00384 + a * (0.0802894 + 199025e-9 * a) + u * (3 * (0.0998909 - 0.02855 * a) - 5 * 0.0491032 * u), M = f * h - g * c, d = (l * f - s * g) / M, v = (s * h - l * c) / M;
    e -= d, r -= v;
  } while ((Math.abs(d) > U || Math.abs(v) > U) && --i > 0);
  return i && [e, r];
};
(p.geo.laskowski = function() {
  return Z(ii);
}).raw = ii;
function oi(t, n) {
  return [Math.sin(t) / Math.cos(n), Math.tan(n) * Math.cos(t)];
}
oi.invert = function(t, n) {
  var e = t * t, r = n * n, i = r + 1, a = t ? Math.SQRT1_2 * Math.sqrt((i - Math.sqrt(e * e + 2 * e * (r - 1) + i * i)) / e + 1) : 1 / Math.sqrt(i);
  return [W(t * a), tt(n) * Et(a)];
};
(p.geo.littrow = function() {
  return Z(oi);
}).raw = oi;
function ns(t) {
  var n = Math.cos(t), e = Math.tan(E / 4 + t / 2);
  function r(i, a) {
    var u = a - t, o = Math.abs(u) < U ? i * n : Math.abs(o = E / 4 + a / 2) < U || Math.abs(Math.abs(o) - j) < U ? 0 : i * u / Math.log(Math.tan(o) / e);
    return [o, u];
  }
  return r.invert = function(i, a) {
    var u, o = a + t;
    return [Math.abs(a) < U ? i / n : Math.abs(u = E / 4 + o / 2) < U || Math.abs(Math.abs(u) - j) < U ? 0 : i * Math.log(Math.tan(u) / e) / a, o];
  }, r;
}
(p.geo.loximuthal = function() {
  return te(ns).parallel(40);
}).raw = ns;
function ui(t, n) {
  return [t, 1.25 * Math.log(Math.tan(E / 4 + 0.4 * n))];
}
ui.invert = function(t, n) {
  return [t, 2.5 * Math.atan(Math.exp(0.8 * n)) - 0.625 * E];
};
(p.geo.miller = function() {
  return Z(ui);
}).raw = ui;
function vc(t) {
  var n = t.length - 1;
  function e(r, i) {
    for (var a = Math.cos(i), u = 2 / (1 + a * Math.cos(r)), o = u * a * Math.sin(r), s = u * Math.sin(i), l = n, c = t[l], f = c[0], h = c[1], g; --l >= 0; )
      c = t[l], f = c[0] + o * (g = f) - s * h, h = c[1] + o * h + s * g;
    return f = o * (g = f) - s * h, h = o * h + s * g, [f, h];
  }
  return e.invert = function(r, i) {
    var a = 20, u = r, o = i;
    do {
      for (var s = n, l = t[s], c = l[0], f = l[1], h = 0, g = 0, M; --s >= 0; )
        l = t[s], h = c + u * (M = h) - o * g, g = f + u * g + o * M, c = l[0] + u * (M = c) - o * f, f = l[1] + u * f + o * M;
      h = c + u * (M = h) - o * g, g = f + u * g + o * M, c = u * (M = c) - o * f - r, f = u * f + o * M - i;
      var d = h * h + g * g, v, m;
      u -= v = (c * h + f * g) / d, o -= m = (f * h - c * g) / d;
    } while (Math.abs(v) + Math.abs(m) > U * U && --a > 0);
    if (a) {
      var b = Math.sqrt(u * u + o * o), y = 2 * Math.atan(b * 0.5), x = Math.sin(y);
      return [Math.atan2(u * x, b * Math.cos(y)), b ? W(o * x / b) : 0];
    }
  }, e;
}
var es = {
  alaska: [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]],
  gs48: [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]],
  gs50: [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]],
  miller: [[0.9245, 0], [0, 0], [0.01943, 0]],
  lee: [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]]
};
function R1() {
  var t = es.miller, n = St(vc), e = n(t);
  return e.coefficients = function(r) {
    return arguments.length ? n(t = typeof r == "string" ? es[r] : r) : t;
  }, e;
}
(p.geo.modifiedStereographic = R1).raw = vc;
function si(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), i = Math.asin(7 * Math.sin(n) / (3 * e));
  return [e * t * (2 * Math.cos(2 * i / 3) - 1) / r, 9 * Math.sin(i / 3) / r];
}
si.invert = function(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), i = 3 * W(n * r / 9);
  return [t * r / (e * (2 * Math.cos(2 * i / 3) - 1)), W(Math.sin(i) * 3 * e / 7)];
};
(p.geo.mtFlatPolarParabolic = function() {
  return Z(si);
}).raw = si;
function li(t, n) {
  for (var e = (1 + Math.SQRT1_2) * Math.sin(n), r = n, i = 0, a; i < 25 && (r -= a = (Math.sin(r / 2) + Math.sin(r) - e) / (0.5 * Math.cos(r / 2) + Math.cos(r)), !(Math.abs(a) < U)); i++)
    ;
  return [t * (1 + 2 * Math.cos(r) / Math.cos(r / 2)) / (3 * Math.SQRT2), 2 * Math.sqrt(3) * Math.sin(r / 2) / Math.sqrt(2 + Math.SQRT2)];
}
li.invert = function(t, n) {
  var e = n * Math.sqrt(2 + Math.SQRT2) / (2 * Math.sqrt(3)), r = 2 * W(e);
  return [3 * Math.SQRT2 * t / (1 + 2 * Math.cos(r) / Math.cos(r / 2)), W((e + Math.sin(r)) / (1 + Math.SQRT1_2))];
};
(p.geo.mtFlatPolarQuartic = function() {
  return Z(li);
}).raw = li;
function ci(t, n) {
  for (var e = Math.sqrt(6 / (4 + E)), r = (1 + E / 4) * Math.sin(n), i = n / 2, a = 0, u; a < 25 && (i -= u = (i / 2 + Math.sin(i) - r) / (0.5 + Math.cos(i)), !(Math.abs(u) < U)); a++)
    ;
  return [e * (0.5 + Math.cos(i)) * t / 1.5, e * i];
}
ci.invert = function(t, n) {
  var e = Math.sqrt(6 / (4 + E)), r = n / e;
  return Math.abs(Math.abs(r) - j) < U && (r = r < 0 ? -j : j), [1.5 * t / (e * (0.5 + Math.cos(r))), W((r / 2 + Math.sin(r)) / (1 + E / 4))];
};
(p.geo.mtFlatPolarSinusoidal = function() {
  return Z(ci);
}).raw = ci;
function fi(t, n) {
  var e = n * n, r = e * e;
  return [t * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))), n * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))];
}
fi.invert = function(t, n) {
  var e = n, r = 25, i;
  do {
    var a = e * e, u = a * a;
    e -= i = (e * (1.007226 + a * (0.015085 + u * (-0.044475 + 0.028874 * a - 5916e-6 * u))) - n) / (1.007226 + a * (0.015085 * 3 + u * (-0.044475 * 7 + 0.028874 * 9 * a - 5916e-6 * 11 * u)));
  } while (Math.abs(i) > U && --r > 0);
  return [t / (0.8707 + (a = e * e) * (-0.131979 + a * (-0.013791 + a * a * a * (3971e-6 - 1529e-6 * a)))), e];
};
(p.geo.naturalEarth = function() {
  return Z(fi);
}).raw = fi;
function hi(t, n) {
  return [t * (1 + Math.cos(n)) / 2, 2 * (n - Math.tan(n / 2))];
}
hi.invert = function(t, n) {
  for (var e = n / 2, r = 0, i = 1 / 0; r < 10 && Math.abs(i) > U; r++) {
    var a = Math.cos(n / 2);
    n -= i = (n - Math.tan(n / 2) - e) / (1 - 0.5 / (a * a));
  }
  return [2 * t / (1 + Math.cos(n)), n];
};
(p.geo.nellHammer = function() {
  return Z(hi);
}).raw = hi;
var yo = 1.0148, _o = 0.23185, wo = -0.14499, bo = 0.02406, C1 = yo, I1 = 5 * _o, j1 = 7 * wo, O1 = 9 * bo, Fe = 1.790857183;
function gi(t, n) {
  var e = n * n;
  return [t, n * (yo + e * e * (_o + e * (wo + bo * e)))];
}
gi.invert = function(t, n) {
  n > Fe ? n = Fe : n < -Fe && (n = -Fe);
  var e = n, r;
  do {
    var i = e * e;
    e -= r = (e * (yo + i * i * (_o + i * (wo + bo * i))) - n) / (C1 + i * i * (I1 + i * (j1 + O1 * i)));
  } while (Math.abs(r) > U);
  return [t, e];
};
(p.geo.patterson = function() {
  return Z(gi);
}).raw = gi;
var rs = vo(mo);
(p.geo.peirceQuincuncial = function() {
  return rs().quincuncial(!0).rotate([-90, -90, 45]).clipAngle(180 - 1e-6);
}).raw = rs.raw;
function pi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.tan(n), r = t * Math.sin(n);
  return [Math.sin(r) / e, n + (1 - Math.cos(r)) / e];
}
pi.invert = function(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = t * t + n * n, r = n * 0.5, i = 10, a;
  do {
    var u = Math.tan(r), o = 1 / Math.cos(r), s = e - 2 * n * r + r * r;
    r -= a = (u * s + 2 * (r - n)) / (2 + s * o * o + 2 * (r - n) * u);
  } while (Math.abs(a) > U && --i > 0);
  return u = Math.tan(r), [(Math.abs(n) < Math.abs(r + 1 / u) ? W(t * u) : tt(t) * (Et(Math.abs(t * u)) + j)) / Math.sin(r), r];
};
(p.geo.polyconic = function() {
  return Z(pi);
}).raw = pi;
function as(t) {
  var n = Math.sin(t);
  function e(r, i) {
    var a = n ? Math.tan(r * n / 2) / n : r / 2;
    if (!i)
      return [2 * a, -t];
    var u = 2 * Math.atan(a * Math.sin(i)), o = 1 / Math.tan(i);
    return [Math.sin(u) * o, i + (1 - Math.cos(u)) * o - t];
  }
  return e.invert = function(r, i) {
    if (Math.abs(i += t) < U)
      return [n ? 2 * Math.atan(n * r / 2) / n : r, 0];
    var a = r * r + i * i, u = 0, o = 10, s;
    do {
      var l = Math.tan(u), c = 1 / Math.cos(u), f = a - 2 * i * u + u * u;
      u -= s = (l * f + 2 * (u - i)) / (2 + f * c * c + 2 * (u - i) * l);
    } while (Math.abs(s) > U && --o > 0);
    var h = r * (l = Math.tan(u)), g = Math.tan(Math.abs(i) < Math.abs(u + 1 / l) ? W(h) * 0.5 : Et(h) * 0.5 + E / 4) / Math.sin(u);
    return [n ? 2 * Math.atan(n * g) / n : 2 * g, u];
  }, e;
}
(p.geo.rectangularPolyconic = function() {
  return te(as);
}).raw = as;
var kt = [[0.9986, -0.062], [1, 0], [0.9986, 0.062], [0.9954, 0.124], [0.99, 0.186], [0.9822, 0.248], [0.973, 0.31], [0.96, 0.372], [0.9427, 0.434], [0.9216, 0.4958], [0.8962, 0.5571], [0.8679, 0.6176], [0.835, 0.6769], [0.7986, 0.7346], [0.7597, 0.7903], [0.7186, 0.8435], [0.6732, 0.8936], [0.6213, 0.9394], [0.5722, 0.9761], [0.5322, 1]];
kt.forEach(function(t) {
  t[1] *= 1.0144;
});
function di(t, n) {
  var e = Math.min(18, Math.abs(n) * 36 / E), r = Math.floor(e), i = e - r, a = (f = kt[r])[0], u = f[1], o = (f = kt[++r])[0], s = f[1], l = (f = kt[Math.min(19, ++r)])[0], c = f[1], f;
  return [t * (o + i * (l - a) / 2 + i * i * (l - 2 * o + a) / 2), (n > 0 ? j : -j) * (s + i * (c - u) / 2 + i * i * (c - 2 * s + u) / 2)];
}
di.invert = function(t, n) {
  var e = n / j, r = e * 90, i = Math.min(18, Math.abs(r / 5)), a = Math.max(0, Math.floor(i));
  do {
    var u = kt[a][1], o = kt[a + 1][1], s = kt[Math.min(19, a + 2)][1], l = s - u, c = s - 2 * o + u, f = 2 * (Math.abs(e) - o) / l, h = c / l, g = f * (1 - h * f * (1 - 2 * h * f));
    if (g >= 0 || a === 1) {
      r = (n >= 0 ? 5 : -5) * (g + i);
      var M = 50, d;
      do
        i = Math.min(18, Math.abs(r) / 5), a = Math.floor(i), g = i - a, u = kt[a][1], o = kt[a + 1][1], s = kt[Math.min(19, a + 2)][1], r -= (d = (n >= 0 ? j : -j) * (o + g * (s - u) / 2 + g * g * (s - 2 * o + u) / 2) - n) * bt;
      while (Math.abs(d) > Ir && --M > 0);
      break;
    }
  } while (--a >= 0);
  var v = kt[a][0], m = kt[a + 1][0], b = kt[Math.min(19, a + 2)][0];
  return [t / (m + g * (b - v) / 2 + g * g * (b - 2 * m + v) / 2), r * mt];
};
(p.geo.robinson = function() {
  return Z(di);
}).raw = di;
function F1(t) {
  function n(e, r) {
    var i = Math.cos(r), a = (t - 1) / (t - i * Math.cos(e));
    return [a * i * Math.sin(e), a * Math.sin(r)];
  }
  return n.invert = function(e, r) {
    var i = e * e + r * r, a = Math.sqrt(i), u = (t - Math.sqrt(1 - i * (t + 1) / (t - 1))) / ((t - 1) / a + a / (t - 1));
    return [Math.atan2(e * u, a * Math.sqrt(1 - u * u)), a ? W(r * u / a) : 0];
  }, n;
}
function mc(t, n) {
  var e = F1(t);
  if (!n)
    return e;
  var r = Math.cos(n), i = Math.sin(n);
  function a(u, o) {
    var s = e(u, o), l = s[1], c = l * i / (t - 1) + r;
    return [s[0] * r / c, l / c];
  }
  return a.invert = function(u, o) {
    var s = (t - 1) / (t - 1 - o * i);
    return e.invert(s * u, s * o * r);
  }, a;
}
function G1() {
  var t = 1.4, n = 0, e = St(mc), r = e(t, n);
  return r.distance = function(i) {
    return arguments.length ? e(t = +i, n) : t;
  }, r.tilt = function(i) {
    return arguments.length ? e(t, n = i * E / 180) : n * 180 / E;
  }, r;
}
(p.geo.satellite = G1).raw = mc;
function Mi(t, n) {
  var e = Math.tan(n / 2), r = Math.sin(E / 4 * e);
  return [t * (0.74482 - 0.34588 * r * r), 1.70711 * e];
}
Mi.invert = function(t, n) {
  var e = n / 1.70711, r = Math.sin(E / 4 * e);
  return [t / (0.74482 - 0.34588 * r * r), 2 * Math.atan(e)];
};
(p.geo.times = function() {
  return Z(Mi);
}).raw = Mi;
function yc(t) {
  if (!t)
    return p.geo.azimuthalEquidistant.raw;
  var n = -t / 2, e = -n, r = t * t, i = Math.tan(e), a = 0.5 / Math.sin(e);
  function u(o, s) {
    var l = Et(Math.cos(s) * Math.cos(o - n)), c = Et(Math.cos(s) * Math.cos(o - e)), f = s < 0 ? -1 : 1;
    return l *= l, c *= c, [(l - c) / (2 * t), f * st(4 * r * c - (r - l + c) * (r - l + c)) / (2 * t)];
  }
  return u.invert = function(o, s) {
    var l = s * s, c = Math.cos(Math.sqrt(l + (h = o + n) * h)), f = Math.cos(Math.sqrt(l + (h = o + e) * h)), h, g;
    return [Math.atan2(g = c - f, h = (c + f) * i), (s < 0 ? -1 : 1) * Et(Math.sqrt(h * h + g * g) * a)];
  }, u;
}
function U1() {
  var t = [[0, 0], [0, 0]], n = St(yc), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(i) {
    if (!arguments.length)
      return t;
    t = i;
    var a = p.geo.interpolate(i[0], i[1]), u = a(0.5), o = p.geo.rotation([-u[0], -u[1]])(i[0]), s = a.distance * 0.5, l = -W(Math.sin(o[1] * mt) / Math.sin(s));
    return o[0] > 0 && (l = E - l), r.call(o, [-u[0], -u[1], -l * bt]), n(s * 2);
  }, e;
}
(p.geo.twoPointEquidistant = U1).raw = yc;
function _c(t) {
  var n = Math.cos(t);
  function e(r, i) {
    var a = p.geo.gnomonic.raw(r, i);
    return a[0] *= n, a;
  }
  return e.invert = function(r, i) {
    return p.geo.gnomonic.raw.invert(r / n, i);
  }, e;
}
function H1() {
  var t = [[0, 0], [0, 0]], n = St(_c), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(i) {
    if (!arguments.length)
      return t;
    t = i;
    var a = p.geo.interpolate(i[0], i[1]), u = a(0.5), o = p.geo.rotation([-u[0], -u[1]])(i[0]), s = a.distance * 0.5, l = -W(Math.sin(o[1] * mt) / Math.sin(s));
    return o[0] > 0 && (l = E - l), r.call(o, [-u[0], -u[1], -l * bt]), n(s);
  }, e;
}
(p.geo.twoPointAzimuthal = H1).raw = _c;
function vi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.abs(n / j), r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, tt(n) * E * Math.tan(r / 2)];
  var i = Math.cos(r), a = Math.abs(E / t - t / E) / 2, u = a * a, o = i / (e + i - 1), s = o * (2 / e - 1), l = s * s, c = l + u, f = o - l, h = u + o;
  return [tt(t) * E * (a * f + Math.sqrt(u * f * f - c * (o * o - l))) / c, tt(n) * E * (s * h - a * Math.sqrt((u + 1) * c - h * h)) / c];
}
vi.invert = function(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  if (Math.abs(t) < U)
    return [0, j * Math.sin(2 * Math.atan(n / E))];
  var e = (t /= E) * t, r = (n /= E) * n, i = e + r, a = i * i, u = -Math.abs(n) * (1 + i), o = u - 2 * r + e, s = -2 * u + 1 + 2 * r + a, l = r / s + (2 * o * o * o / (s * s * s) - 9 * u * o / (s * s)) / 27, c = (u - o * o / (3 * s)) / s, f = 2 * Math.sqrt(-c / 3), h = Et(3 * l / (c * f)) / 3;
  return [E * (i - 1 + Math.sqrt(1 + 2 * (e - r) + a)) / (2 * t), tt(n) * E * (-f * Math.cos(h + E / 3) - o / (3 * s))];
};
(p.geo.vanDerGrinten = function() {
  return Z(vi);
}).raw = vi;
function mi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.abs(n / j), r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, tt(n) * E * Math.tan(r / 2)];
  var i = Math.cos(r), a = Math.abs(E / t - t / E) / 2, u = a * a, o = i * (Math.sqrt(1 + u) - a * i) / (1 + u * e * e);
  return [tt(t) * E * o, tt(n) * E * st(1 - o * (2 * a + o))];
}
mi.invert = function(t, n) {
  if (!t)
    return [0, j * Math.sin(2 * Math.atan(n / E))];
  var e = Math.abs(t / E), r = (1 - e * e - (n /= E) * n) / (2 * e), i = r * r, a = Math.sqrt(i + 1);
  return [tt(t) * E * (a - r), tt(n) * j * Math.sin(2 * Math.atan2(Math.sqrt((1 - 2 * r * e) * (r + a) - e), Math.sqrt(a + r + e)))];
};
(p.geo.vanDerGrinten2 = function() {
  return Z(mi);
}).raw = mi;
function yi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = n / j, r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, E * Math.tan(r / 2)];
  var i = (E / t - t / E) / 2, a = e / (1 + Math.cos(r));
  return [E * (tt(t) * st(i * i + 1 - a * a) - i), E * a];
}
yi.invert = function(t, n) {
  if (!n)
    return [t, 0];
  var e = n / E, r = (E * E * (1 - e * e) - t * t) / (2 * E * t);
  return [t ? E * (tt(t) * Math.sqrt(r * r + 1) - r) : 0, j * Math.sin(2 * Math.atan(e))];
};
(p.geo.vanDerGrinten3 = function() {
  return Z(yi);
}).raw = yi;
function _i(t, n) {
  if (!n)
    return [t, 0];
  var e = Math.abs(n);
  if (!t || e === j)
    return [0, n];
  var r = e / j, i = r * r, a = (8 * r - i * (i + 2) - 5) / (2 * i * (r - 1)), u = a * a, o = r * a, s = i + u + 2 * o, l = r + 3 * a, c = t / j, f = c + 1 / c, h = tt(Math.abs(t) - j) * Math.sqrt(f * f - 4), g = h * h, M = s * (i + u * g - 1) + (1 - i) * (i * (l * l + 4 * u) + 12 * o * u + 4 * u * u), d = (h * (s + u - 1) + 2 * st(M)) / (4 * s + g);
  return [tt(t) * j * d, tt(n) * j * st(1 + h * Math.abs(d) - d * d)];
}
_i.invert = function(t, n) {
  if (!t || !n)
    return [t, n];
  n /= E;
  var e = tt(t) * t / j, r = (e * e - 1 + 4 * n * n) / Math.abs(e), i = r * r, a = 2 * n, u = 50;
  do {
    var o = a * a, s = (8 * a - o * (o + 2) - 5) / (2 * o * (a - 1)), l = (3 * a - o * a - 10) / (2 * o * a), c = s * s, f = a * s, h = a + s, g = h * h, M = a + 3 * s, d = g * (o + c * i - 1) + (1 - o) * (o * (M * M + 4 * c) + c * (12 * f + 4 * c)), v = -2 * h * (4 * f * c + (1 - 4 * o + 3 * o * o) * (1 + l) + c * (-6 + 14 * o - i + (-8 + 8 * o - 2 * i) * l) + f * (-8 + 12 * o + (-10 + 10 * o - i) * l)), m = Math.sqrt(d), b = r * (g + c - 1) + 2 * m - e * (4 * g + i), y = r * (2 * s * l + 2 * h * (1 + l)) + v / m - 8 * h * (r * (-1 + c + g) + 2 * m) * (1 + l) / (i + 4 * g);
    a -= δ = b / y;
  } while (δ > U && --u > 0);
  return [tt(t) * (Math.sqrt(r * r + 4) + r) * E / 4, j * a];
};
(p.geo.vanDerGrinten4 = function() {
  return Z(_i);
}).raw = _i;
var is = function() {
  var t = 4 * E + 3 * Math.sqrt(3), n = 2 * Math.sqrt(2 * E * Math.sqrt(3) / t);
  return Mo(n * Math.sqrt(3) / E, n, t / 6);
}();
(p.geo.wagner4 = function() {
  return Z(is);
}).raw = is;
function wi(t, n) {
  return [t * Math.sqrt(1 - 3 * n * n / (E * E)), n];
}
wi.invert = function(t, n) {
  return [t / Math.sqrt(1 - 3 * n * n / (E * E)), n];
};
(p.geo.wagner6 = function() {
  return Z(wi);
}).raw = wi;
function bi(t, n) {
  var e = 0.90631 * Math.sin(n), r = Math.sqrt(1 - e * e), i = Math.sqrt(2 / (1 + r * Math.cos(t /= 3)));
  return [2.66723 * r * i * Math.sin(t), 1.24104 * e * i];
}
bi.invert = function(t, n) {
  var e = t / 2.66723, r = n / 1.24104, i = Math.sqrt(e * e + r * r), a = 2 * W(i / 2);
  return [3 * Math.atan2(t * Math.tan(a), 2.66723 * i), i && W(n * Math.sin(a) / (1.24104 * 0.90631 * i))];
};
(p.geo.wagner7 = function() {
  return Z(bi);
}).raw = bi;
function xi(t, n) {
  var e = Math.cos(n), r = Math.cos(t) * e, i = 1 - r, a = Math.cos(t = Math.atan2(Math.sin(t) * e, -Math.sin(n))), u = Math.sin(t);
  return e = st(1 - r * r), [u * e - a * i, -a * e - u * i];
}
xi.invert = function(t, n) {
  var e = -0.5 * (t * t + n * n), r = Math.sqrt(-e * (2 + e)), i = n * e + t * r, a = t * e - n * r, u = Math.sqrt(a * a + i * i);
  return [Math.atan2(r * i, u * (1 + e)), u ? -W(r * a / u) : 0];
};
(p.geo.wiechel = function() {
  return Z(xi);
}).raw = xi;
function Si(t, n) {
  var e = aitoff(t, n);
  return [(e[0] + t / j) / 2, (e[1] + n) / 2];
}
Si.invert = function(t, n) {
  var e = t, r = n, i = 25;
  do {
    var a = Math.cos(r), u = Math.sin(r), o = Math.sin(2 * r), s = u * u, l = a * a, c = Math.sin(e), f = Math.cos(e / 2), h = Math.sin(e / 2), g = h * h, M = 1 - l * f * f, d = M ? Et(a * f) * Math.sqrt(v = 1 / M) : v = 0, v, m = 0.5 * (2 * d * a * h + e / j) - t, b = 0.5 * (d * u + r) - n, y = 0.5 * v * (l * g + d * a * f * s) + 0.5 / j, x = v * (c * o / 4 - d * u * h), P = 0.125 * v * (o * h - d * u * l * c), _ = 0.5 * v * (s * f + d * g * a) + 0.5, w = x * P - _ * y, S = (b * x - m * _) / w, z = (m * P - b * y) / w;
    e -= S, r -= z;
  } while ((Math.abs(S) > U || Math.abs(z) > U) && --i > 0);
  return [e, r];
};
(p.geo.winkel3 = function() {
  return Z(Si);
}).raw = Si;
function ki(t, n) {
  var e = Math.cos(n), r = Math.tan(n), i = Math.cos(t), a = Math.sin(t);
  return [Math.asin(e * a), Math.atan2(r, i)];
}
ki.invert = function(t, n) {
  return [Math.asin(Math.cos(t) * Math.sin(n)), Math.atan2(Math.tan(t), Math.cos(n))];
};
(p.geo.cassini = function() {
  return Z(ki);
}).raw = ki;
const os = 0.035, B1 = 1.4, Y1 = 2e3, Q1 = 1500, V1 = 10, Z1 = 1, wc = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, W1 = p.scale.quantize().domain([3.347, -0.335]).range([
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
]), X1 = {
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
var Ge = {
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
Object.keys(Ge.constellations.iau.names).concat(Object.keys(Ge.planets.iau.names)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
}), Object.keys(Ge.constellations.cn.names).concat(Object.keys(Ge.starnames.cn.propername)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
});
const $1 = {
  show: !0,
  style: {
    fill: "#ffffff",
    opacity: 0.15
  }
}, K1 = {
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
}, J1 = {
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
  designationLimit: 2.5,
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
}, tg = {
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
}, ng = {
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
}, eg = {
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
}, rg = {
  fill: "#120450",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, ag = {
  show: !0,
  stroke: "#cccccc",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.4
}, ig = {
  show: !1
}, og = {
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
  interactive: !0,
  // Enable zooming and rotation with mousewheel and dragging
  mw: $1,
  dsos: K1,
  stars: J1,
  planets: tg,
  constellations: ng,
  lines: eg,
  background: rg,
  horizon: ag,
  daylight: ig
};
function xo(t) {
  return new Promise((n, e) => {
    t.oncomplete = t.onsuccess = () => n(t.result), t.onabort = t.onerror = () => e(t.error);
  });
}
function bc(t, n) {
  const e = indexedDB.open(t);
  e.onupgradeneeded = () => e.result.createObjectStore(n);
  const r = xo(e);
  return (i, a) => r.then((u) => a(u.transaction(n, i).objectStore(n)));
}
let ga;
function xc() {
  return ga || (ga = bc("keyval-store", "keyval")), ga;
}
function ug(t, n = xc()) {
  return n("readonly", (e) => xo(e.get(t)));
}
function sg(t, n, e = xc()) {
  return e("readwrite", (r) => (r.put(n, t), xo(r.transaction)));
}
const lg = "skymaps-js-db", cg = "skymaps-js-data", us = bc(lg, cg), fg = function(t) {
  const n = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: t,
    fetchData: () => null
  };
  return n.fetchData = async function(e) {
    let r = await ug(e, us);
    if (!r) {
      const i = await Uc.get(t + e + ".json.gz", { responseType: "arraybuffer" });
      if (i.status < 200 && i.status > 300)
        return null;
      const a = new Uint8Array(i.data);
      r = JSON.parse(Hc(Bc(a))), await sg(e, r, us), n.data[e] = r;
    }
    return r;
  }, n;
}, k = Math.PI / 180;
var Ue = {
  elements: function(t) {
    var n = (t.jd - 2451545) / 36525, e = n * n, r = n * e, i = n * r, a = e * 1e-4, u = r * 1e-6, o = i * 1e-8, s = 3400.4 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) - 635.6 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 235.6 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 218.1 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 181 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) - 39.9 * Math.cos(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) - 38.4 * Math.cos(k * (233.2295 + 926533.2733 * n - 34.136 * a + 3.705 * u - 1.769 * o)) + 33.8 * Math.cos(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) + 28.8 * Math.cos(k * (111.4008 + 17810684461e-4 * n - 65.201 * a + 7.328 * u - 3.538 * o)) + 12.6 * Math.cos(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) + 11.4 * Math.cos(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) - 11.1 * Math.cos(k * (222.5657 - 441199.8173 * n - 91.506 * a - 14.307 * u + 6.797 * o)) - 10.2 * Math.cos(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) + 9.7 * Math.cos(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) + 9.6 * Math.cos(k * (240.6422 + 818536.1225 * n - 29.529 * a + 3.582 * u - 1.769 * o)) + 8 * Math.cos(k * (297.8502 + 445267.1115 * n - 16.3 * a + 1.832 * u - 0.884 * o)) - 6.2 * Math.cos(k * (132.4925 + 513197.9179 * n + 88.434 * a + 14.388 * u - 6.797 * o)) + 6 * Math.cos(k * (173.5506 + 13358013346e-4 * n - 48.901 * a + 5.496 * u - 2.653 * o)) + 3.7 * Math.cos(k * (113.8717 + 17450693958e-4 * n - 63.665 * a + 7.287 * u - 3.538 * o)) + 3.6 * Math.cos(k * (338.9083 + 12678705281e-4 * n - 153.636 * a - 7.061 * u + 3.259 * o)) + 3.2 * Math.cos(k * (246.3642 + 22582673137e-4 * n + 24.769 * a + 21.675 * u - 10.335 * o)) - 3 * Math.cos(k * (8.1929 + 1403732141e-3 * n + 55.834 * a + 18.052 * u - 8.566 * o)) + 2.3 * Math.cos(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) - 2.2 * Math.cos(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) - 2 * Math.cos(k * (38.5872 + 858602.4669 * n - 138.871 * a - 8.852 * u + 4.144 * o)) - 1.8 * Math.cos(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) - 1.7 * Math.cos(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) + 1.6 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 1.4 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) + 1.3 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)), l = -0.55 * Math.cos(k * (238.2 + 854535.2 * n)) + 0.1 * Math.cos(k * (103.2 + 377336.3 * n)) + 0.1 * Math.cos(k * (233.2 + 926533.3 * n)), c = 383397.6 + s + l * n, f = 0.014217 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) + 8551e-6 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 1383e-6 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 1353e-6 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) - 1146e-6 * Math.cos(k * (66.5106 + 349471.8432 * n - 335.112 * a - 35.715 * u + 16.854 * o)) - 915e-6 * Math.cos(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) + 869e-6 * Math.cos(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) - 628e-6 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) - 393e-6 * Math.cos(k * (291.5472 - 127727.0245 * n - 425.082 * a - 50.062 * u + 23.651 * o)) + 284e-6 * Math.cos(k * (328.2445 - 99862.5625 * n - 211.005 * a - 25.072 * u + 11.826 * o)) - 278e-6 * Math.cos(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) - 24e-5 * Math.cos(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) + 23e-5 * Math.cos(k * (111.4008 + 17810684461e-4 * n - 65.201 * a + 7.328 * u - 3.538 * o)) + 229e-6 * Math.cos(k * (167.2476 + 762807.1986 * n - 457.683 * a - 46.398 * u + 21.882 * o)) - 202e-6 * Math.cos(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 19e-5 * Math.cos(k * (190.8102 - 541062.3799 * n - 302.511 * a - 39.379 * u + 18.623 * o)) + 177e-6 * Math.cos(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) + 153e-6 * Math.cos(k * (32.2842 + 285608.3309 * n - 547.653 * a - 60.746 * u + 28.679 * o)) - 137e-6 * Math.cos(k * (44.8902 + 14315966029e-4 * n + 269.911 * a + 43.043 * u - 20.392 * o)) + 122e-6 * Math.cos(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) + 116e-6 * Math.cos(k * (302.211 + 12400060662e-4 * n - 367.713 * a - 32.051 * u + 15.085 * o)) - 111e-6 * Math.cos(k * (203.9449 + 790671.6605 * n - 243.606 * a - 21.408 * u + 10.057 * o)) - 108e-6 * Math.cos(k * (68.9815 + 313472.7929 * n - 333.576 * a - 35.756 * u + 16.854 * o)) + 96e-6 * Math.cos(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) - 9e-5 * Math.cos(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) + 9e-5 * Math.cos(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) + 56e-6 * Math.cos(k * (55.8468 - 10182612475e-4 * n - 392.482 * a - 53.726 * u + 25.42 * o)) - 56e-6 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 52e-6 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) - 5e-5 * Math.cos(k * (133.0212 + 698943.6863 * n - 670.224 * a - 71.429 * u + 33.708 * o)) - 49e-6 * Math.cos(k * (267.9846 + 1176142554e-3 * n - 580.254 * a - 57.082 * u + 26.911 * o)) - 49e-6 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 45e-6 * Math.cos(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) + 44e-6 * Math.cos(k * (257.3208 - 191590.5367 * n - 637.623 * a - 75.093 * u + 35.477 * o)) + 42e-6 * Math.cos(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) + 42e-6 * Math.cos(k * (160.4159 + 4067.2942 * n - 107.806 * a - 12.475 * u + 5.913 * o)) + 4e-5 * Math.cos(k * (246.3642 + 22582673137e-4 * n + 24.769 * a + 21.675 * u - 10.335 * o)) - 4e-5 * Math.cos(k * (156.5838 - 604925.8921 * n - 515.053 * a - 64.41 * u + 30.448 * o)) + 36e-6 * Math.cos(k * (169.7185 + 726808.1483 * n - 456.147 * a - 46.439 * u + 21.882 * o)) + 29e-6 * Math.cos(k * (113.8717 + 17450693958e-4 * n - 63.665 * a + 7.287 * u - 3.538 * o)) - 29e-6 * Math.cos(k * (297.8502 + 445267.1115 * n - 16.3 * a + 1.832 * u - 0.884 * o)) - 28e-6 * Math.cos(k * (294.0181 - 163726.0747 * n - 423.546 * a - 50.103 * u + 23.651 * o)) + 27e-6 * Math.cos(k * (263.6238 + 381403.5993 * n - 228.841 * a - 23.199 * u + 10.941 * o)) - 26e-6 * Math.cos(k * (358.0578 + 221744.8187 * n - 760.194 * a - 85.777 * u + 40.505 * o)) - 26e-6 * Math.cos(k * (8.1929 + 1403732141e-3 * n + 55.834 * a + 18.052 * u - 8.566 * o)), h = -22e-4 * Math.cos(k * (103.2 + 377336.3 * n)), g = 0.055544 + f + 1e-3 * n * h, M = 11776e-7 * Math.cos(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) - 971e-7 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) + 908e-7 * Math.cos(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) + 623e-7 * Math.cos(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 483e-7 * Math.cos(k * (51.6271 - 111868.8623 * n + 36.994 * a + 4.19 * u - 2.001 * o)) + 348e-7 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 316e-7 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) - 253e-7 * Math.cos(k * (46.6853 - 39870.7617 * n + 33.922 * a + 4.272 * u - 2.001 * o)) - 141e-7 * Math.cos(k * (274.1928 - 553068.6797 * n - 54.513 * a - 10.116 * u + 4.797 * o)) + 127e-7 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) + 117e-7 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 78e-7 * Math.cos(k * (98.3124 - 151739.624 * n + 70.916 * a + 8.462 * u - 4.001 * o)) - 63e-7 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 63e-7 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 36e-7 * Math.cos(k * (321.5076 + 14436029027e-4 * n + 21.912 * a + 13.78 * u - 6.566 * o)) - 35e-7 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 24e-7 * Math.cos(k * (149.8932 + 337465.5434 * n - 87.113 * a - 6.453 * u + 3.028 * o)) + 24e-7 * Math.cos(k * (170.9849 - 930404.9848 * n + 66.523 * a + 0.608 * u - 0.232 * o)), d = -0.0203 * Math.cos(k * (125 - 1934.1 * n)) + 34e-4 * Math.cos(k * (220.2 - 1935.5 * n)), v = 0.0449858 + M + 1e-3 * d, m = -15.448 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 9.642 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 2.721 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 2.607 * Math.sin(k * (66.5106 + 349471.8432 * n - 335.112 * a - 35.715 * u + 16.854 * o)) + 2.085 * Math.sin(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) + 1.477 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 0.968 * Math.sin(k * (291.5472 - 127727.0245 * n - 425.082 * a - 50.062 * u + 23.651 * o)) - 0.949 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) - 0.703 * Math.sin(k * (167.2476 + 762807.1986 * n - 457.683 * a - 46.398 * u + 21.882 * o)) - 0.66 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) - 0.577 * Math.sin(k * (190.8102 - 541062.3799 * n - 302.511 * a - 39.379 * u + 18.623 * o)) - 0.524 * Math.sin(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) - 0.482 * Math.sin(k * (32.2842 + 285608.3309 * n - 547.653 * a - 60.746 * u + 28.679 * o)) + 0.452 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) - 0.381 * Math.sin(k * (302.211 + 12400060662e-4 * n - 367.713 * a - 32.051 * u + 15.085 * o)) - 0.342 * Math.sin(k * (328.2445 - 99862.5625 * n - 211.005 * a - 25.072 * u + 11.826 * o)) - 0.312 * Math.sin(k * (44.8902 + 14315966029e-4 * n + 269.911 * a + 43.043 * u - 20.392 * o)) + 0.282 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) + 0.255 * Math.sin(k * (203.9449 + 790671.6605 * n - 243.606 * a - 21.408 * u + 10.057 * o)) + 0.252 * Math.sin(k * (68.9815 + 313472.7929 * n - 333.576 * a - 35.756 * u + 16.854 * o)) - 0.211 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 0.193 * Math.sin(k * (267.9846 + 1176142554e-3 * n - 580.254 * a - 57.082 * u + 26.911 * o)) + 0.191 * Math.sin(k * (133.0212 + 698943.6863 * n - 670.224 * a - 71.429 * u + 33.708 * o)) - 0.184 * Math.sin(k * (55.8468 - 10182612475e-4 * n - 392.482 * a - 53.726 * u + 25.42 * o)) + 0.182 * Math.sin(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) - 0.158 * Math.sin(k * (257.3208 - 191590.5367 * n - 637.623 * a - 75.093 * u + 35.477 * o)) + 0.148 * Math.sin(k * (156.5838 - 604925.8921 * n - 515.053 * a - 64.41 * u + 30.448 * o)) - 0.111 * Math.sin(k * (169.7185 + 726808.1483 * n - 456.147 * a - 46.439 * u + 21.882 * o)) + 0.101 * Math.sin(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) + 0.1 * Math.sin(k * (358.0578 + 221744.8187 * n - 760.194 * a - 85.777 * u + 40.505 * o)) + 0.087 * Math.sin(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) + 0.08 * Math.sin(k * (42.948 + 16533414216e-4 * n - 490.283 * a - 42.734 * u + 20.113 * o)) + 0.08 * Math.sin(k * (222.5657 - 441199.8173 * n - 91.506 * a - 14.307 * u + 6.797 * o)) + 0.077 * Math.sin(k * (294.0181 - 163726.0747 * n - 423.546 * a - 50.103 * u + 23.651 * o)) - 0.073 * Math.sin(k * (280.8834 - 14954601151e-4 * n - 482.452 * a - 68.074 * u + 32.217 * o)) - 0.071 * Math.sin(k * (304.6819 + 12040070159e-4 * n - 366.177 * a - 32.092 * u + 15.085 * o)) - 0.069 * Math.sin(k * (233.7582 + 11122790417e-4 * n - 792.795 * a - 82.113 * u + 38.736 * o)) - 0.067 * Math.sin(k * (34.7551 + 249609.2807 * n - 546.117 * a - 60.787 * u + 28.679 * o)) - 0.067 * Math.sin(k * (263.6238 + 381403.5993 * n - 228.841 * a - 23.199 * u + 10.941 * o)) + 0.055 * Math.sin(k * (21.6203 - 10821247597e-4 * n - 605.023 * a - 78.757 * u + 37.246 * o)) + 0.055 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) - 0.054 * Math.sin(k * (8.7216 + 15894779094e-4 * n - 702.824 * a - 67.766 * u + 31.939 * o)) - 0.052 * Math.sin(k * (179.8536 + 19087954705e-4 * n + 359.881 * a + 57.39 * u - 27.189 * o)) - 0.05 * Math.sin(k * (98.7948 + 635080.1741 * n - 882.765 * a - 96.461 * u + 45.533 * o)) - 0.049 * Math.sin(k * (128.6604 - 95795.2683 * n - 318.812 * a - 37.547 * u + 17.738 * o)) - 0.047 * Math.sin(k * (17.3544 + 425341.6552 * n - 370.57 * a - 39.946 * u + 18.854 * o)) - 0.044 * Math.sin(k * (160.4159 + 4067.2942 * n - 107.806 * a - 12.475 * u + 5.913 * o)) - 0.043 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 0.042 * Math.sin(k * (270.4555 + 11401435037e-4 * n - 578.718 * a - 57.123 * u + 26.911 * o)) - 0.042 * Math.sin(k * (132.4925 + 513197.9179 * n + 88.434 * a + 14.388 * u - 6.797 * o)) - 0.041 * Math.sin(k * (122.3573 - 668789.4043 * n - 727.594 * a - 89.441 * u + 42.274 * o)) - 0.04 * Math.sin(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) + 0.038 * Math.sin(k * (135.4921 + 662944.6361 * n - 668.688 * a - 71.47 * u + 33.708 * o)) - 0.037 * Math.sin(k * (242.391 - 51857.2124 * n - 460.54 * a - 54.293 * u + 25.652 * o)) + 0.036 * Math.sin(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) + 0.035 * Math.sin(k * (223.0943 - 255454.0489 * n - 850.164 * a - 100.124 * u + 47.302 * o)) - 0.034 * Math.sin(k * (193.2811 - 577061.4302 * n - 300.976 * a - 39.419 * u + 18.623 * o)) + 0.031 * Math.sin(k * (87.6023 - 918398.685 * n - 181.476 * a - 28.654 * u + 13.594 * o)), b = 2.4 * Math.sin(k * (103.2 + 377336.3 * n)), y = 83.353 + 4069.0137 * n - 103.238 * a - 12.492 * u + 5.263 * o + m + 1e-3 * n * b, x = -1.4979 * Math.sin(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) - 0.15 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) - 0.1226 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) + 0.1176 * Math.sin(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) - 0.0801 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) - 0.0616 * Math.sin(k * (51.6271 - 111868.8623 * n + 36.994 * a + 4.19 * u - 2.001 * o)) + 0.049 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) + 0.0409 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) + 0.0327 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 0.0324 * Math.sin(k * (46.6853 - 39870.7617 * n + 33.922 * a + 4.272 * u - 2.001 * o)) + 0.0196 * Math.sin(k * (98.3124 - 151739.624 * n + 70.916 * a + 8.462 * u - 4.001 * o)) + 0.018 * Math.sin(k * (274.1928 - 553068.6797 * n - 54.513 * a - 10.116 * u + 4.797 * o)) + 0.015 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 0.015 * Math.sin(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 78e-4 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) - 45e-4 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 44e-4 * Math.sin(k * (321.5076 + 14436029027e-4 * n + 21.912 * a + 13.78 * u - 6.566 * o)) - 42e-4 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) - 31e-4 * Math.sin(k * (170.9849 - 930404.9848 * n + 66.523 * a + 0.608 * u - 0.232 * o)) + 31e-4 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) + 29e-4 * Math.sin(k * (222.612 - 10422738471e-4 * n + 103.516 * a + 4.798 * u - 2.232 * o)) + 28e-4 * Math.sin(k * (184.0733 + 10024030853e-4 * n - 69.594 * a - 0.526 * u + 0.232 * o)), P = 25.9 * Math.sin(k * (125 - 1934.1 * n)) - 4.3 * Math.sin(k * (220.2 - 1935.5 * n)), _ = 0.38 * Math.sin(k * (357.5 + 35999.1 * n)), w = 125.0446 - 1934.13618 * n + 20.762 * a + 2.139 * u - 1.65 * o + x + 1e-3 * (P + _ * n), S = -0.92581 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) + 0.33262 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 0.18402 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) + 0.11007 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) - 0.06055 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 0.04741 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 0.03086 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 0.02184 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) + 0.01645 * Math.sin(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) + 0.01022 * Math.sin(k * (233.2295 + 926533.2733 * n - 34.136 * a + 3.705 * u - 1.769 * o)) - 756e-5 * Math.sin(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) - 53e-4 * Math.sin(k * (222.5657 - 441199.8173 * n - 91.506 * a - 14.307 * u + 6.797 * o)) - 496e-5 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) - 472e-5 * Math.sin(k * (297.8502 + 445267.1115 * n - 16.3 * a + 1.832 * u - 0.884 * o)) - 271e-5 * Math.sin(k * (240.6422 + 818536.1225 * n - 29.529 * a + 3.582 * u - 1.769 * o)) + 264e-5 * Math.sin(k * (132.4925 + 513197.9179 * n + 88.434 * a + 14.388 * u - 6.797 * o)) - 254e-5 * Math.sin(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) + 234e-5 * Math.sin(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) - 22e-4 * Math.sin(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) - 202e-5 * Math.sin(k * (355.0582 + 71998.1006 * n - 3.072 * a + 0.082 * u + 0 * o)) + 167e-5 * Math.sin(k * (328.2445 - 99862.5625 * n - 211.005 * a - 25.072 * u + 11.826 * o)) - 143e-5 * Math.sin(k * (173.5506 + 13358013346e-4 * n - 48.901 * a + 5.496 * u - 2.653 * o)) - 121e-5 * Math.sin(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) - 116e-5 * Math.sin(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) + 102e-5 * Math.sin(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) - 9e-4 * Math.sin(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 86e-5 * Math.sin(k * (338.9083 + 12678705281e-4 * n - 153.636 * a - 7.061 * u + 3.259 * o)) - 78e-5 * Math.sin(k * (111.4008 + 17810684461e-4 * n - 65.201 * a + 7.328 * u - 3.538 * o)) + 69e-5 * Math.sin(k * (323.3027 - 27864.4619 * n - 214.077 * a - 24.99 * u + 11.826 * o)) + 66e-5 * Math.sin(k * (51.6271 - 111868.8623 * n + 36.994 * a + 4.19 * u - 2.001 * o)) + 65e-5 * Math.sin(k * (38.5872 + 858602.4669 * n - 138.871 * a - 8.852 * u + 4.144 * o)) - 6e-4 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 54e-5 * Math.sin(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) - 52e-5 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) + 48e-5 * Math.sin(k * (8.1929 + 1403732141e-3 * n + 55.834 * a + 18.052 * u - 8.566 * o)) - 41e-5 * Math.sin(k * (46.6853 - 39870.7617 * n + 33.922 * a + 4.272 * u - 2.001 * o)) - 33e-5 * Math.sin(k * (274.1928 - 553068.6797 * n - 54.513 * a - 10.116 * u + 4.797 * o)) + 3e-4 * Math.sin(k * (160.4159 + 4067.2942 * n - 107.806 * a - 12.475 * u + 5.913 * o)), z = 3.96 * Math.sin(k * (119.7 + 131.8 * n)) + 1.96 * Math.sin(k * (125 - 1934.1 * n)), T = 0.463 * Math.sin(k * (357.5 + 35999.1 * n)) + 0.152 * Math.sin(k * (238.2 + 854535.2 * n)) - 0.071 * Math.sin(k * (27.8 + 131.8 * n)) - 0.055 * Math.sin(k * (103.2 + 377336.3 * n)) - 0.026 * Math.sin(k * (233.2 + 926533.3 * n)), q = 14 * Math.sin(k * (357.5 + 35999.1 * n)) + 5 * Math.sin(k * (238.2 + 854535.2 * n)), L = 218.31665 + 481267.88134 * n - 13.268 * a + 1.856 * u - 1.534 * o + S + 1e-3 * (z + T * n + q * a);
    return t.a = c, t.e = g, t.i = 2 * Math.asin(v), t.w = gt.normalize(k * (y - w)), t.N = gt.normalize(k * w), t.M = gt.normalize(k * (L - y)), t;
  },
  corr: function(t, n) {
    var e = gt.normalize(n.M + Math.PI), r = gt.normalize(n.w + Math.PI), i = t.M + t.w, a = i + t.N - e - r, u = -0.022234 * Math.sin(t.M - 2 * a) + // Evection
    0.011494 * Math.sin(2 * a) + // Variation
    -3246e-6 * Math.sin(e) + // Yearly Equation
    -1029e-6 * Math.sin(2 * t.M - 2 * a) + -994838e-9 * Math.sin(t.M - 2 * a + e) + 925025e-9 * Math.sin(t.M + 2 * a) + 802851e-9 * Math.sin(2 * a - e) + 715585e-9 * Math.sin(t.M - e) + -610865e-9 * Math.sin(a) + -541052e-9 * Math.sin(t.M + e) + -261799e-9 * Math.sin(2 * i - 2 * a) + 191986e-9 * Math.sin(t.M - 4 * a);
    t.ra += u;
    var o = -3019e-6 * Math.sin(i - 2 * a) + -959931e-9 * Math.sin(t.M - i - 2 * a) + -802851e-9 * Math.sin(t.M + i - 2 * a) + 575958e-9 * Math.sin(i + 2 * a) + 296706e-9 * Math.sin(2 * t.M + i);
    return t.dec += o, t.age = gt.normalize(t.l - n.l + Math.PI), t.phase = 0.5 * (1 - Math.cos(t.age)), t;
  }
};
const kn = Math.PI / 180;
function pa(t) {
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
}, ss = {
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
}, ls = {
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
}, He = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], Sc = function() {
  var t = ss.sol, n = "sol", e = {}, r = {}, i, a, u;
  function o(_) {
    return s(_), i === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, o) : (l(), o);
  }
  var s = function(_) {
    var w, S = r.ephemeris = {};
    _ && (_ instanceof Date ? w = new Date(_.valueOf()) : w = pa(_)), w || (w = /* @__PURE__ */ new Date()), S.jd = y(w), w = pa(e.ep), w || (w = pa("2000-01-01")), S.jd0 = y(w), S.d = S.jd - S.jd0, S.cy = S.d / 36525;
  }, l = function() {
    var _, w = r.ephemeris;
    if (i === "lun") {
      if (w = x(w), !w)
        return;
    } else {
      for (var S = 0; S < He.length; S++)
        _ = He[S], _ in e && ("d" + _ in e ? w[_] = e[_] + e["d" + _] * w.cy : _ in e && (w[_] = e[_]));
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
    for (var S = 0; S < He.length; S++)
      w = He[S], w in _ && (e[w] = _[w], w === "a" || w === "e" ? e[w] *= 1 : w !== "ref" && w !== "ep" && (e[w] *= kn), "d" + w in _ && (w = "d" + w, e[w] = _[w], w === "da" || w === "de" ? e[w] *= 1 : e[w] *= kn));
    return o;
  }, o.params = function(_) {
    if (!arguments.length)
      return o;
    for (var w in _)
      w in _ && _[w] !== "elements" && (r[w] = _[w]);
    return o;
  }, o.parentBody = function(_) {
    return arguments.length ? (n = _, t = ss[n], o) : n;
  }, o.id = function(_) {
    return arguments.length ? (i = _, u = ls[_], o) : i;
  }, o.Name = function(_) {
    return arguments.length ? (a = _, o) : a;
  }, o.symbol = function(_) {
    return arguments.length ? (u = ls[_], o) : u;
  };
  function c(_, w) {
    for (var S = w > 1 ? _ * _ : -_ * _, z = w * S * _ / 6, T = (1 - w) * _ - z, q = 4; Math.abs(z) > 1e-15; )
      z *= S / (q * (q + 1)), T -= z, q += 2;
    return T;
  }
  function f() {
    var _ = r.ephemeris, w, S, z, T, q = _.e, L = _.M, C = 1e-8, A = 0, D = 1.9, R = !1, N = 0;
    if (!L)
      return 0;
    if (q < 1 && ((L < -Math.PI || L > Math.PI) && (T = gt.normalize0(L), A = L - T, L = T), q < 0.9)) {
      w = Math.atan2(Math.sin(L), Math.cos(L) - q);
      do
        S = (w - q * Math.sin(w) - L) / (1 - q * Math.cos(w)), w -= S;
      while (Math.abs(S) > C);
      return w;
    }
    if (L < 0 && (L = -L, R = !0), w = L, C = C * Math.abs(1 - q), C < 1e-15 && (C = 1e-15), (q > 0.8 && L < Math.PI / 3 || q > 1) && (z = L / Math.abs(1 - q), z * z > 6 * Math.abs(1 - q) && (L < Math.PI ? z = Math.pow(6 * L, 1 / 3) : z = gt.asinh(L / q)), w = z), q > 1 && L > 4 && (w = Math.log(L)), q < 1)
      for (; Math.abs(D) > C; )
        N++ > 8 ? S = c(w, q) - L : S = w - q * Math.sin(w) - L, D = -S / (1 - q * Math.cos(w)), w += D;
    else
      for (; Math.abs(D) > C; )
        N++ > 7 ? S = -c(w, q) - L : S = q * gt.sinh(w) - w - L, D = -S / (q * gt.cosh(w) - 1), w += D;
    return R ? A - w : A + w;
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
    var L = i === "lun" ? { x: 0, y: 0, z: 0 } : { x: S.x, y: S.y, z: S.z };
    w.xeq = w.x - L.x, w.yeq = (w.y - L.y) * q - (w.z - L.z) * T, w.zeq = (w.y - L.y) * T + (w.z - L.z) * q, w.ra = gt.normalize(Math.atan2(w.yeq, w.xeq)), w.dec = Math.atan2(w.zeq, Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq)), i === "lun" && (w = P(w, S)), w.pos = [w.ra / kn, w.dec / kn], w.rt = Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq + w.zeq * w.zeq), i !== "sol" && (w.mag = v());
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
    var L = Math.floor((14 - S) / 12), C = w + 4800 - L, A = S + 12 * L - 3, D = z + Math.floor((153 * A + 2) / 5) + 365 * C + Math.floor(C / 4) - Math.floor(C / 100) + Math.floor(C / 400) - 32045;
    return D + T;
  }
  function x(_) {
    if (typeof Ue < "u")
      return Ue.elements(_);
  }
  function P(_, w) {
    if (b(), typeof Ue < "u")
      return Ue.corr(_, w);
  }
  return o;
};
function hg(t) {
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
function gg(t, n) {
  const e = [];
  for (let r in t) {
    if (!Object.keys(t).includes(r) || n.planets.which.indexOf(r) === -1)
      continue;
    const i = Sc().id(r);
    i.elements(t[r].elements[0]).params(t[r]), r !== "ter" && e.push(i);
  }
  return e;
}
function pg() {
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
  }, n = Sc().id("ter");
  return n.elements(t.elements[0]).params(t), n;
}
const dg = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((t) => t * on),
  "inverse ecliptic": [90, 23.4393, -90].map((t) => t * on),
  galactic: [-167.1405, 62.8717, 122.9319].map((t) => t * on),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((t) => t * on),
  supergalactic: [283.7542, 74.2911, 26.4504].map((t) => t * on),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((t) => t * on)
}, Mg = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function vg(t, n) {
  if (!n)
    return t;
  var e, r, i;
  const a = 1e-5;
  let u = t[0];
  u < 0 && (u += Math.PI * 2);
  let o = t[1];
  u -= n[0];
  let s = n[1], l = n[2];
  e = Math.sin(o) * Math.sin(s) - Math.cos(o) * Math.cos(s) * Math.cos(u), Math.abs(e) < a && (e = -Math.cos(o + s) + Math.cos(o) * Math.cos(s) * (1 - Math.cos(u))), r = -Math.cos(o) * Math.sin(u);
  let c;
  e !== 0 || r !== 0 ? c = Math.atan2(r, e) : c = u - Math.PI;
  let f = l + c;
  f > Math.PI && (f -= Math.PI * 2);
  let h;
  return u % Math.PI === 0 ? (h = o + Math.cos(u) * s, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (i = Math.sin(o) * Math.cos(s) + Math.cos(o) * Math.sin(s) * Math.cos(u), Math.abs(i) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), i < 0 && (h *= -1)) : h = Math.asin(i)), [f, h, 0];
}
function kc(t, n) {
  return vg(t.map((e) => e * on), n).map((e) => e / on);
}
function Pi(t, n) {
  return t.map((e) => kc(e, n));
}
function cs(t, n) {
  return t.map((e) => Pi(e, n));
}
function fn(t, n, e) {
  if (e === "equatorial")
    return n;
  let r = [];
  const i = dg[e];
  switch (t) {
    case "Point":
      r = kc(n, i);
      break;
    case "LineString":
      r.push(Pi(n, i));
      break;
    case "MultiLineString":
      r = cs(n, i);
      break;
    case "Polygon":
      r.push(Pi(n[0], i));
      break;
    case "MultiPolygon":
      r.push(cs(n[0], i));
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
const fe = function(t) {
  return [t.rightAscension > 180 ? t.rightAscension - 360 : t.rightAscension, t.declination, 0];
}, mg = function(t, n, e) {
  const r = Yc.getJulianDay(t), i = Qc.transformHorizontalToEquatorial(r, n, e);
  return fe(i);
}, yg = function(t) {
  const n = Pc(og, t || {});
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
      zoom: { extent: V1, level: Z1 }
    },
    dataLoader: fg(n.dataurl),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    drawComponents: {},
    customData: wc,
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
function _g(t) {
  t.parentElement = "#onekiloparsec-skymaps-js", t.canvas = p.select(t.parentElement).append("canvas").style("position", "relative"), t.ctx = t.canvas.node().getContext("2d"), t.container = p.select(t.parentElement).append("container");
}
function Pc(t, n) {
  var e, r, i, a, u, o, s, l, c, f, h, g;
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
        ...(i = n.planets) == null ? void 0 : i.symbolStyle
      },
      nameStyle: {
        ...t.planets.nameStyle,
        ...(a = n.planets) == null ? void 0 : a.nameStyle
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
function da(t, n) {
  return Math.round(Math.pow(10, n) * t) / Math.pow(10, n);
}
function kr(t) {
  if (t === null || t.length <= 0)
    return [0, 0, 0];
  const n = [0, 0, 0];
  return t[2] || (t[2] = 0), [n[0] - t[0], n[1] - t[1], n[2] + t[2]];
}
function wg(t, n) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return t = (t * r + e) % e, n = (n * r + e) % e, Math.abs(t - n) > Math.PI && (t > n ? t = t - e : n > t && (n = n - e)), p.interpolateNumber(t / r, n / r);
}
function bg(t, n) {
  const e = fn("Point", fe(t), n);
  return e[2] = 0, e;
}
function xg(t, n, e, r) {
  const i = fn("Point", mg(n, t, e), r);
  return i[2] = 0, i;
}
function Pr(t, n, e) {
  const r = xg({ altitude: 90, azimuth: 0 }, t, n, e);
  return r[2] = 0, r;
}
function Sg(t) {
  const n = -t[1];
  let e = t[0] + 180;
  return e > 180 && (e -= 360), [e, n - 1e-3];
}
function Ot(t, n) {
  for (let e of n)
    t.container.selectAll(t.parentElement + " ." + e).remove();
}
function kg(t) {
  Ot(t, ["graticule", "graticule_lon", "graticule_lat"]);
}
function Pg(t) {
  Ot(t, Object.keys(t.config.lines).filter((n) => n !== "graticule"));
}
function Eg(t) {
  Ot(t, ["mw", "mwbg"]);
}
function zg(t) {
  Ot(t, ["constname"]);
}
function Ag(t) {
  Ot(t, ["boundaryline"]);
}
function qg(t) {
  Ot(t, ["constline"]);
}
function Ng(t) {
  Ot(t, ["star"]);
}
function Tg(t) {
  Ot(t, ["dso"]);
}
function Lg(t) {
  Ot(t, ["planet"]);
}
const Ec = function() {
  let t = p.functor("circle"), n = p.functor(64), e = p.functor(Math.PI);
  p.functor("#fff");
  let r = p.functor("");
  p.functor([2, 2]);
  let i = null;
  const a = {
    circle: function(o) {
      const l = Math.sqrt(n()) / 2;
      return o.arc(i[0], i[1], l, 0, 2 * Math.PI), o.closePath(), l;
    },
    square: function(o) {
      const l = Math.sqrt(n()) / 1.7;
      return o.moveTo(i[0] - l, i[1] - l), o.lineTo(i[0] + l, i[1] - l), o.lineTo(i[0] + l, i[1] + l), o.lineTo(i[0] - l, i[1] + l), o.closePath(), l;
    },
    diamond: function(o) {
      const l = Math.sqrt(n()) / 1.5;
      return o.moveTo(i[0], i[1] - l), o.lineTo(i[0] + l, i[1]), o.lineTo(i[0], i[1] + l), o.lineTo(i[0] - l, i[1]), o.closePath(), l;
    },
    triangle: function(o) {
      const l = Math.sqrt(n()) / Math.sqrt(3);
      return o.moveTo(i[0], i[1] - l), o.lineTo(i[0] + l, i[1] + l), o.lineTo(i[0] - l, i[1] + l), o.closePath(), l;
    },
    ellipse: function(o) {
      const l = Math.sqrt(n()) / 2;
      return o.save(), o.translate(i[0], i[1]), o.scale(1.6, 0.8), o.beginPath(), o.arc(0, 0, l, 0, 2 * Math.PI), o.closePath(), o.restore(), l;
    },
    marker: function(o) {
      const l = Math.sqrt(n()) / 2;
      return o.moveTo(i[0], i[1] - l), o.lineTo(i[0], i[1] + l), o.moveTo(i[0] - l, i[1]), o.lineTo(i[0] + l, i[1]), o.closePath(), l;
    },
    "cross-circle": function(o) {
      const s = Math.sqrt(n()), l = s / 2;
      return o.moveTo(i[0], i[1] - s), o.lineTo(i[0], i[1] + s), o.moveTo(i[0] - s, i[1]), o.lineTo(i[0] + s, i[1]), o.stroke(), o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], l, 0, 2 * Math.PI), o.closePath(), l;
    },
    "stroke-circle": function(o) {
      const s = Math.sqrt(n()), l = s / 2;
      return o.moveTo(i[0], i[1] - s), o.lineTo(i[0], i[1] + s), o.stroke(), o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], l, 0, 2 * Math.PI), o.closePath(), l;
    },
    crescent: function(o) {
      const l = Math.sqrt(n()) / 2, c = e(), f = 0.5 * (1 - Math.cos(c)), h = 1.6 * Math.abs(f - 0.5) + 0.01, g = c > Math.PI, M = Math.abs(f) > 0.5 ? g : !g, d = o.fillStyle, v = f < 0.157 ? "#669" : "#557";
      return o.save(), o.fillStyle = v, o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], l, 0, 2 * Math.PI), o.closePath(), o.fill(), o.fillStyle = d, o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], l, -Math.PI / 2, Math.PI / 2, g), o.scale(h, 1), o.arc(i[0] / h, i[1], l, Math.PI / 2, -Math.PI / 2, M), o.closePath(), o.fill(), o.restore(), l;
    }
  };
  function u(o) {
    a[t()](o);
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
      return i = o, u;
  }, u;
};
function Qt(t, n) {
  return t.projection.clip && p.geo.distance(t.config.center, n) > Math.PI / 2 ? 0 : 1;
}
function mn(t, n) {
  t.ctx.fillStyle = n.fill || null, t.ctx.strokeStyle = n.stroke || null, t.ctx.lineWidth = n.width || null, t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font || null, "dash" in n ? t.ctx.setLineDash(n.dash) : t.ctx.setLineDash([]), t.ctx.beginPath();
}
function $t(t, n) {
  t.ctx.fillStyle = n.fill, t.ctx.textAlign = n.align || "left", t.ctx.textBaseline = n.baseline || "bottom", t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font;
}
function zc(t, n, e) {
  n = n || 1, t.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[n - 1] : e.fill, t.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[n - 1] : e.stroke, t.ctx.lineWidth = Array.isArray(e.width) ? e.width[n - 1] : e.width, t.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[n - 1] : e.opacity, t.ctx.font = Array.isArray(e.font) ? e.font[n - 1] : e.font, "dash" in e ? t.ctx.setLineDash(e.dash) : t.ctx.setLineDash([]), t.ctx.textAlign = e.align || "left", t.ctx.textBaseline = e.baseline || "bottom", t.ctx.beginPath();
}
function Dg(t, n, e) {
  var r, i, a, u, o = 1.36, s = 1.885;
  if (n > s) {
    t.ctx.fillStyle = "transparent", t.ctx.globalAlpha = 0;
    return;
  }
  n <= o ? (i = "#daf1fa", a = "#93d7f0", u = "#57c0e8", r = -(o - n) / 10) : (r = (n - o) / (s - o), i = p.interpolateLab("#daf1fa", "#e8c866")(r), a = p.interpolateLab("#93c7d0", "#ff854a")(r), u = p.interpolateLab("#57b0c8", "#6caae2")(r));
  var l = t.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  l.addColorStop(0, i), l.addColorStop(0.2 + 0.4 * r, a), l.addColorStop(1, u), t.ctx.fillStyle = l, t.ctx.globalAlpha = 0.9 * (1 - Rg(r, 1.4));
}
function Rg(t, n) {
  return (Math.pow(Math.E, t * n) - 1) / (Math.pow(Math.E, n) - 1);
}
function fs(t, n, e) {
  return n.mag === 999 && Math.sqrt(parseInt(n.dim)) > e || n.mag !== 999 && n.mag <= e;
}
function Cg(t, n, e) {
  const r = jg(t, n) || 9, i = Ig(t, n.type);
  return Ec().type(i).size(r).position(e)(t.ctx), Math.sqrt(r) / 2;
}
function Ig(t, n) {
  return !n || !(n in t.config.dsos.symbols) ? "circle" : t.config.dsos.symbols[n].shape;
}
function jg(t, n) {
  return !n.mag || n.mag === 999 ? Math.pow(parseInt(n.dim) * t.drawParams.dsobase * t.drawParams.adapt / 7, 0.5) : Math.pow(2 * t.drawParams.dsobase * t.drawParams.adapt - n.mag, t.drawParams.dsoexp);
}
function Og(t, n) {
  const e = t.config.dsos.namesType, r = n.id, i = n.properties;
  return e === "desig" || !(r in t.dataLoader.data.dsonames) ? i.desig : e in t.dataLoader.data.dsonames[r] ? t.dataLoader.data.dsonames[r][e] : i.desig;
}
function Fg(t, n) {
  const e = t.dataLoader.data.starnames[n];
  return e ? e[t.config.stars.designationType] : "";
}
function Gg(t, n) {
  const e = t.config.stars.propernameType, r = t.dataLoader.data.starnames[n];
  return r ? e in r ? r[e] : r : "";
}
function Ug(t, n) {
  if (n.mag === null)
    return 0.1;
  var e = t.config.stars.size * t.drawParams.adapt * Math.exp(t.config.stars.exponent * (n.mag + 2));
  return Math.max(e, 0.1);
}
function Hg(t, n) {
  var e = n.bv;
  return !t.config.stars.colors || isNaN(e) ? t.config.stars.style.fill : W1(e);
}
function Bg(t, n) {
  return n.properties[t.config.constellations.namesType] || "";
}
function Yg(t, n) {
  var e = n.mag;
  if (e === null)
    return 2;
  var r = 4 * t.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function Qg(t, n) {
  const e = Math.round(t.drawParams.adapt * parseFloat(n.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return n.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function hs(t, n, e) {
  let r = e.split(""), i = "center", a = "middle";
  for (let u = r.length - 1; u >= 0; u--)
    switch (r[u]) {
      case "N":
        a = "bottom";
        break;
      case "S":
        a = "top";
        break;
      case "E":
        i = "left", n[0] += 2;
        break;
      case "W":
        i = "right", n[0] -= 2;
        break;
    }
  return t.ctx.textAlign = i, t.ctx.textBaseline = a, n;
}
function gs(t, n, e) {
  if (!n)
    return [];
  Array.isArray(n) || (n = [n]);
  let r = [];
  for (var i = 0; i < n.length; i++)
    switch (n[i]) {
      case "center":
        t === "lat" ? r = r.concat(an(t, e.center[0], "N", e.transform)) : r = r.concat(an(t, e.center[1], "S", e.transform));
        break;
      case "outline":
        t === "lon" ? (r = r.concat(an(t, e.center[1] - 89.99, "S", e.transform)), r = r.concat(an(t, e.center[1] + 89.99, "N", e.transform))) : (r = r.concat(an(t, e.center[0] - 179.99, "E", e.transform)), r = r.concat(an(t, e.center[0] + 179.99, "W", e.transform)));
        break;
      default:
        if (Number.isFinite(n[i])) {
          t === "lat" ? r = r.concat(an(t, n[i], "N", e.transform)) : r = r.concat(an(t, n[i], "S", e.transform));
          break;
        }
    }
  return Vg(r);
}
function Vg(t) {
  let n = [];
  for (let e = 0; e < t.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = t[e].value, r.properties.orientation = t[e].orientation, r.geometry.coordinates = t[e].coordinates, n.push(r);
  }
  return n;
}
function an(t, n, e, r) {
  var i, a, u, o, s, l = t, c = [], f = n;
  r === "equatorial" && l === "lon" && (l = "ra"), l === "ra" ? (i = 0, a = 23, u = 1) : l === "lon" ? (i = 0, a = 350, u = 10) : (i = -80, a = 80, u = 10);
  for (var h = i; h <= a; h += u) {
    var g = e;
    l === "lat" ? (s = [f, h], o = h.toString() + "°", h < 0 ? g += "S" : g += "N") : l === "ra" ? (s = [h * 15, f], o = h.toString() + "ʰ") : (s = [h, f], o = h.toString() + "°"), c.push({ coordinates: s, value: o, orientation: g });
  }
  return c;
}
function Zg(t, n, e) {
  if (!t.dataLoader.origin)
    return;
  var r = t.dataLoader.origin(e).spherical();
  let i;
  return t.container.selectAll(".planet").each(function(a) {
    (n === a.id() || n === a.id) && (i = a(e).equatorial(r));
  }), i;
}
function Ac(t, n) {
  t.ctx.save();
  const e = t.mapGeoProjection.rotate();
  t.mapGeoProjection.rotate([0, 0, 0]), mn(t, t.config.background), t.container.selectAll(t.parentElement + " .outline").attr("d", t.map), n ? (t.ctx.globalAlpha = 1, t.ctx.stroke()) : t.ctx.fill(), t.mapGeoProjection.rotate(e), t.ctx.restore();
}
function Er(t) {
  Ac(t, !0);
}
function ps(t) {
  Ac(t, !1);
}
function Wg(t) {
  var n, e;
  (n = t.ctx) == null || n.save();
  for (let r in t.config.lines)
    t.config.lines[r].show && (mn(t, t.config.lines[r]), t.container.selectAll(t.parentElement + " ." + r).attr("d", t.map), t.ctx.stroke());
  (e = t.ctx) == null || e.restore();
}
function ds(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), "lon" in t.config.lines.graticule && ($t(t, t.config.lines.graticule.lon), t.container.selectAll(t.parentElement + " .graticule_lon").each(function(r) {
    const i = r.properties;
    if (Qt(t, r.geometry.coordinates)) {
      const a = t.mapGeoProjection(r.geometry.coordinates);
      hs(t, a, i.orientation), t.ctx.fillText(i.value, a[0], a[1]);
    }
  })), "lat" in t.config.lines.graticule && ($t(t, t.config.lines.graticule.lat), t.container.selectAll(t.parentElement + " .graticule_lat").each(function(r) {
    const i = r.properties;
    if (Qt(t, r.geometry.coordinates)) {
      var a = t.mapGeoProjection(r.geometry.coordinates);
      hs(t, a, i.orientation), t.ctx.fillText(i.value, a[0], a[1]);
    }
  })), (e = t.ctx) == null || e.restore();
}
function Xg(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .mw").each(function(r) {
    mn(t, t.config.mw.style), t.map(r), t.ctx.fill();
  }), t.config.transform !== "supergalactic" && t.config.background.opacity > 0.95 && t.container.selectAll(t.parentElement + " .mwbg").each(function(r) {
    mn(t, t.config.background), t.map(r), t.ctx.fill();
  }), (e = t.ctx) == null || e.restore();
}
function $g(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .boundaryline").each(function(r) {
    mn(t, t.config.constellations.boundStyle), t.map(r), t.ctx.stroke();
  }), t.ctx.setLineDash([]), (e = t.ctx) == null || e.restore(), Er(t);
}
function Kg(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .constline").each(function(r) {
    const i = r.properties;
    zc(t, i.rank, t.config.constellations.lineStyle), t.map(r), t.ctx.stroke();
  }), (e = t.ctx) == null || e.restore(), Er(t);
}
function Jg(t) {
  var n;
  $t(t, t.config.constellations.nameStyle), t.container.selectAll(t.parentElement + " .constname").each(function(e) {
    const r = e.properties;
    if (Qt(t, e.geometry.coordinates)) {
      zc(t, r.rank, t.config.constellations.nameStyle);
      var i = t.mapGeoProjection(e.geometry.coordinates);
      t.ctx.fillText(Bg(t, e), i[0], i[1]);
    }
  }), (n = t.ctx) == null || n.restore();
}
function tp(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), mn(t, t.config.stars.style), t.container.selectAll(t.parentElement + " .star").each(function(r) {
    const i = r.properties;
    if (Qt(t, r.geometry.coordinates) && i.mag <= t.config.stars.limit) {
      const a = t.mapGeoProjection(r.geometry.coordinates), u = Ug(t, i);
      t.ctx.fillStyle = Hg(t, i), t.ctx.beginPath(), t.ctx.arc(a[0], a[1], u, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill(), t.dataLoader.data.starnames && (t.config.stars.designation && i.mag <= t.config.stars.designationLimit * t.drawParams.adapt && ($t(t, t.config.stars.designationStyle), t.ctx.fillText(Fg(t, r.id), a[0] + u, a[1])), t.config.stars.propername && i.mag <= t.config.stars.propernameLimit * t.drawParams.adapt && ($t(t, t.config.stars.propernameStyle), t.ctx.fillText(Gg(t, r.id), a[0] - u, a[1])));
    }
  }), (e = t.ctx) == null || e.restore();
}
function np(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .dso").each(function(r) {
    const i = r.properties;
    if (Qt(t, r.geometry.coordinates) && fs(t, i, t.config.dsos.limit)) {
      const a = t.mapGeoProjection(r.geometry.coordinates), u = i.type;
      mn(t, t.config.dsos.colors ? t.config.dsos.symbols[u] : t.config.dsos.style);
      const o = Cg(t, i, a);
      "stroke" in t.config.dsos.symbols[u] ? t.ctx.stroke() : t.ctx.fill(), t.config.dsos.names && fs(t, i, t.config.dsos.nameLimit * t.drawParams.adapt) && ($t(t, t.config.dsos.nameStyle), t.config.dsos.colors && (t.ctx.fillStyle = t.config.dsos.symbols[u].fill), t.ctx.fillText(Og(t, r), a[0] + o, a[1] - o));
    }
  }), (e = t.ctx) == null || e.restore();
}
function ep(t) {
  var r, i;
  const n = t.date, e = t.dataLoader.origin(n).spherical();
  (r = t.ctx) == null || r.save(), t.container.selectAll(t.parentElement + " .planet").each(function(a) {
    const u = a.id();
    let o = 12 * t.drawParams.adapt;
    const s = a(n).equatorial(e), l = fn("Point", s.ephemeris.pos, t.config.transform), c = Ec();
    if (Qt(t, l)) {
      const h = t.mapGeoProjection(l), g = t.config.planets.symbols[u];
      if (t.config.planets.symbolType === "letter" ? ($t(t, t.config.planets.symbolStyle), t.ctx.fillStyle = g.fill, t.ctx.fillText(g.letter, h[0], h[1])) : u === "lun" ? ("size" in g && Number.isFinite(g.size) && (o = g.size * t.drawParams.adapt), t.ctx.fillStyle = g.fill, c.type("crescent").size(o * o).age(s.ephemeris.age).position(h)(t.ctx)) : t.config.planets.symbolType === "disk" ? (o = "size" in g && Number.isFinite(g.size) ? g.size * t.drawParams.adapt : Yg(t, s.ephemeris), t.ctx.fillStyle = g.fill, c.type("circle").size(o * o).position(h)(t.ctx), t.ctx.fill()) : t.config.planets.symbolType === "symbol" && ($t(t, t.config.planets.symbolStyle), t.ctx.font = Qg(t, t.config.planets.symbolStyle.font), t.ctx.fillStyle = g.fill, t.ctx.fillText(g[t.config.planets.symbolType], h[0], h[1])), t.config.planets.names) {
        var f = s[t.config.planets.namesType];
        $t(t, t.config.planets.nameStyle), t.ctx.fillStyle = g.fill, t.ctx.fillText(f, h[0] - o / 2, h[1] + o / 2);
      }
    }
  }), (i = t.ctx) == null || i.restore();
}
function rp(t) {
  if (t.date && t.location && t.drawComponents.horizon) {
    const n = Sg(Pr(t.date, t.location, t.config.transform));
    t.drawComponents.horizon.origin(n), t.ctx.save(), mn(t, t.config.horizon), t.container.selectAll(t.parentElement + " .horizon").datum(t.drawComponents.horizon).attr("d", t.map), t.ctx.fill(), t.config.horizon.stroke && t.ctx.stroke(), t.ctx.restore();
  }
}
function ap(t) {
  if (t.date && t.location && t.drawComponents.daylight) {
    var n = Zg(t, "sol", t.date);
    if (n) {
      let e = Pr(t.date, t.location, t.config.transform), r = n.ephemeris.pos, i = p.geo.distance(e, r), a = t.mapGeoProjection(r);
      t.drawComponents.daylight.origin(r), t.ctx.save(), Dg(t, i, a), t.container.selectAll(t.parentElement + " .daylight").datum(t.drawComponents.daylight).attr("d", t.map), t.ctx.fill(), t.ctx.fillStyle = "#fff", Qt(t, r) && (t.ctx.beginPath(), t.ctx.arc(a[0], a[1], 6, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill()), t.ctx.restore();
    }
  }
}
function qc(t) {
  const n = t.mapGeoProjection.rotate();
  t.config.center = [-n[0], -n[1], n[2]];
  const e = t.setup.container.w, r = t.setup.zoom.level, i = t.projection.scale * e / 1024 * r;
  t.drawParams = {
    adapt: t.config.adaptable ? Math.sqrt(t.mapGeoProjection.scale() / i) : 1,
    starbase: t.config.stars.size,
    starexp: t.config.stars.exponent,
    dsobase: t.config.dsos.size || t.config.stars.size,
    dsoexp: t.config.dsos.exponent || t.config.stars.exponent
  };
}
function ip(t) {
  var n;
  (n = t.ctx) == null || n.clearRect(0, 0, t.setup.canvas.w, t.setup.canvas.h);
}
async function Ma(t) {
  if (qc(t), t.ready || (Nc(t), Tc(t)), t.config.mw.show) {
    const n = await t.dataLoader.fetchData("mw"), e = Zt(t.config.transform, n);
    up(t, e);
  } else
    Eg(t);
  if (t.config.lines.graticule.show ? Lc(t) : kg(t), Pg(t), op(t), t.config.constellations.bounds) {
    const n = await t.dataLoader.fetchData("constellations.borders"), e = Zt(t.config.transform, n);
    lp(t, e);
  } else
    Ag(t);
  if (t.config.constellations.lines) {
    const n = await t.dataLoader.fetchData("constellations.lines"), e = Zt(t.config.transform, n);
    cp(t, e);
  } else
    qg(t);
  if (t.config.constellations.names) {
    const n = await t.dataLoader.fetchData("constellations"), e = Zt(t.config.transform, n);
    sp(t, e);
  } else
    zg(t);
  if (t.config.stars.show) {
    const n = await t.dataLoader.fetchData(t.config.stars.data), e = Zt(t.config.transform, n);
    fp(t, e), await t.dataLoader.fetchData("starnames");
  } else
    Ng(t);
  if (t.config.dsos.show) {
    const n = await t.dataLoader.fetchData("dsos.bright"), e = Zt(t.config.transform, n);
    hp(t, e), await t.dataLoader.fetchData("dsonames");
  } else
    Tg(t);
  if (Lg(t), t.dataLoader.origin = pg(), t.config.planets.show) {
    const n = await t.dataLoader.fetchData("planets"), e = Zt(t.config.transform, n), r = gg(e, t.config);
    gp(t, r);
  }
}
function Nc(t) {
  const n = t.config.transform === "equatorial" ? [15, 10] : [10, 10];
  t.drawComponents.graticule = p.geo.graticule().minorStep(n), t.container.selectAll(t.parentElement + " .outline").empty() && t.container.append("path").datum(t.drawComponents.graticule.outline).attr("class", "outline");
}
function Tc(t) {
  t.container.selectAll(t.parentElement + " .horizon").empty() && (t.drawComponents.horizon = p.geo.circle().angle([90]), t.container.append("path").datum(t.drawComponents.horizon).attr("class", "horizon")), t.container.selectAll(t.parentElement + " .daylight").empty() && (t.drawComponents.daylight = p.geo.circle().angle([179.9]), t.container.append("path").datum(t.drawComponents.daylight).attr("class", "daylight"));
}
function Lc(t) {
  t.container.selectAll(t.parentElement + " .graticule").empty() && Object.keys(t.config.lines).includes("graticule") && t.config.lines.graticule.show && (t.container.append("path").datum(t.drawComponents.graticule).attr("class", "graticule"), "lon" in t.config.lines.graticule && t.config.lines.graticule.lon.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lon").data(gs("lon", t.config.lines.graticule.lon.pos, t.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in t.config.lines.graticule && t.config.lines.graticule.lat.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lat").data(gs("lat", t.config.lines.graticule.lat.pos, t.config)).enter().append("path").attr("class", "graticule_lat"));
}
function op(t) {
  for (let n in t.config.lines)
    n !== "graticule" && t.container.selectAll(t.parentElement + " ." + n).empty() && t.container.append("path").datum(p.geo.circle().angle([90]).origin(fn("Point", Mg[n], t.config.transform))).attr("class", n);
}
function up(t, n) {
  if (t.container.selectAll(t.parentElement + " .mw").empty() && t.container.selectAll(t.parentElement + " .mway").data(n.features).enter().append("path").attr("class", "mw"), t.container.selectAll(t.parentElement + " .mwbg").empty()) {
    const e = hg(n);
    t.container.selectAll(t.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function sp(t, n) {
  t.container.selectAll(t.parentElement + " .constname").empty() && t.container.selectAll(t.parentElement + " .constnames").data(n.features).enter().append("text").attr("class", "constname");
}
function lp(t, n) {
  t.container.selectAll(t.parentElement + " .boundaryline").empty() && t.container.selectAll(t.parentElement + " .bounds").data(n.features).enter().append("path").attr("class", "boundaryline");
}
function cp(t, n) {
  t.container.selectAll(t.parentElement + " .lines").empty() && t.container.selectAll(t.parentElement + " .lines").data(n.features).enter().append("path").attr("class", "constline");
}
function fp(t, n) {
  t.container.selectAll(t.parentElement + " .star").empty() && t.container.selectAll(t.parentElement + " .stars").data(n.features).enter().append("path").attr("class", "star");
}
function hp(t, n) {
  t.container.selectAll(t.parentElement + " .dso").empty() && t.container.selectAll(t.parentElement + " .dsos").data(n.features).enter().append("path").attr("class", "dso");
}
function gp(t, n) {
  t.container.selectAll(t.parentElement + " .planet").empty() && t.container.selectAll(t.parentElement + " .planets").data(n).enter().append("path").attr("class", "planet");
}
function Dc(t, n, e, r) {
  t.container.selectAll(t.parentElement + " ." + e).empty() && t.container.selectAll(t.parentElement + " " + n).data(r.features).enter().append("path").attr("class", e);
}
const Rc = function(t, n, e, r, i, a, u = {}) {
  t.save(), t.strokeStyle = "black", t.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * a && (a = r / 2), i < 2 * a && (a = i / 2);
  for (const o of Object.keys(u))
    t[o] = u[o];
  t.beginPath(), t.moveTo(n + a, e), u.skipCorner === "top-right" ? t.lineTo(n + r, e) : t.arcTo(n + r, e, n + r, e + i, a), t.arcTo(n + r, e + i, n, e + i, a), t.arcTo(n, e + i, n, e, a), t.arcTo(n, e, n + r, e, a), t.closePath(), t.fill(), t.stroke(), t.restore();
}, Cc = function(t, n, e, r, i = {}) {
  t.save(), t.textAlign = "center";
  for (const a of Object.keys(i))
    t[a] = i[a];
  t.fillText(r, n, e), t.restore();
};
function pp(t) {
  var a, u;
  Ot(t, ["custompoints"]);
  const n = Zt(t.config.transform, t.customData.points || []);
  Dc(t, ".cpoints", "custompoints", n);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { fillStyle: "white", strokeStyle: "white" }, i = { textAlign: "center", fillStyle: "black" };
  (a = t.ctx) == null || a.save(), t.container.selectAll(t.parentElement + " .custompoints").each(function(o) {
    if (Qt(t, o.geometry.coordinates)) {
      const s = o.properties, l = { ...e, ...s.style };
      for (const M of Object.keys(l))
        t.ctx[M] = l[M];
      const c = t.mapGeoProjection(o.geometry.coordinates);
      t.ctx.beginPath(), t.ctx.arc(c[0], c[1], s.dim || 3, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill();
      const f = -12;
      t.ctx.beginPath(), t.ctx.moveTo(c[0], c[1]), t.ctx.lineTo(c[0], c[1] + f), t.ctx.stroke();
      const [h, g] = [t.ctx.measureText(s.name).width + 4, 14];
      Rc(t.ctx, c[0] - h / 2 - 4, c[1] + f - 10, h + 8, g, 3, r), Cc(t.ctx, c[0], c[1] + g - 14 + f, s.name, i);
    }
  }), (u = t.ctx) == null || u.restore();
}
function dp(t) {
  var i, a;
  Ot(t, ["customlines"]);
  const n = Zt(t.config.transform, t.customData.lines || []);
  Dc(t, ".clines", "customlines", n);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { textAlign: "center", fillStyle: "black" };
  (i = t.ctx) == null || i.save(), t.container.selectAll(t.parentElement + " .customlines").each(function(u) {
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
        Rc(t.ctx, g[0] - M - 10 + f, g[1] - 10, M + 8, d, 3, { strokeStyle: "white" }), Cc(t.ctx, g[0] - M / 2 - 4 + f, g[1] + d - 14, h.text, r);
      }
    });
  }), (a = t.ctx) == null || a.restore();
}
function Mp(t, n) {
  let e, r;
  return n !== null ? e = p.geo[t].raw(n) : e = p.geo[t].raw, r = function(i, a) {
    return e(-i, a);
  }, r.invert = function(i, a) {
    try {
      const u = e.invert(i, a);
      return u[0] = u && -u[0], u;
    } catch (u) {
      console.log(u);
    }
  }, p.geo.projection(r);
}
function Ms(t) {
  if (t.config.interactive && (!t.geoZoom || !t.parentElement))
    throw new Error("You must init parentElement and geoZoom first.");
  t.config.interactive ? (t.canvas.call(t.geoZoom), p.select(t.parentElement).on("dblclick", function() {
    return t.zoomBy(1.5625), !1;
  })) : t.canvas.attr("style", "cursor: default!important"), p.select(window).on("resize", () => vp(t));
}
function vs(t) {
  t.projection = X1[t.config.projection], t.mapGeoProjection = Mp(t.config.projection, t.projection.arg).rotate([0, 0, 0]), t.map = p.geo.path().projection(t.mapGeoProjection).context(t.ctx), t.geoZoom = p.geo.zoom().projection(t.mapGeoProjection).on("zoom.redraw", t.redraw);
}
function ms(t) {
  let n = [];
  t.config.follow === "center" && "center" in t.config ? n = kr(t.config.center) : t.config.follow === "zenith" && (n = kr(t.zenith)), n && t.mapGeoProjection.rotate(n);
}
function Xe(t) {
  const n = document.getElementById(t.config.container);
  if (!n)
    throw new Error(`A parent could not be find with ID ${t.config.container}.`);
  const { height: e, width: r } = n.getBoundingClientRect();
  t.setup.container.w = r, t.setup.container.h = e, t.setup.canvas.w = r + (t.config.background.thickness || 1.5), t.setup.canvas.h = e + (t.config.background.thickness || 1.5), t.setup.canvas.top = t.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), t.setup.canvas.left = 0, t.setup.pixelRatio = window.devicePixelRatio || 1, t.canvas.style("top", t.setup.canvas.top + "px").style("left", t.setup.canvas.left + "px").style("width", t.setup.canvas.w + "px").style("height", t.setup.canvas.h + "px").attr("width", t.setup.canvas.w * t.setup.pixelRatio).attr("height", t.setup.canvas.h * t.setup.pixelRatio), t.ctx.setTransform(t.setup.pixelRatio, 0, 0, t.setup.pixelRatio, 0, 0);
}
function $e(t) {
  t.setup.scale = (t.projection ? t.projection.scale : 1) * t.setup.container.w / 1024, t.mapGeoProjection.translate([t.setup.canvas.w / 2, t.setup.canvas.h / 2]).scale(t.setup.scale * t.setup.zoom.level).clipAngle(t.projection.clip ? 90 : null), t.geoZoom.scaleExtent([t.setup.scale * 0.5, t.setup.scale * t.setup.zoom.extent]).scale(t.setup.scale * t.setup.zoom.level);
}
function vp(t) {
  Xe(t), $e(t), t.redraw();
}
function va(t, n) {
  const e = t.config.center || [0, 0, 0], r = t.mapGeoProjection.rotate(), i = t.mapGeoProjection.scale(), a = t.config.orientationfixed;
  let u = !1;
  da(r[1], 1) === -da(n.center[1], 1) && (u = !0), t.config = { ...t.config, ...n };
  const o = da(p.geo.distance(e, t.config.center), 2), s = p.geo.distance([e[2], 0], [t.config.center[2], 0]);
  if (o < os && s < os || !t.config.animate) {
    const M = kr(t.config.center);
    return t.mapGeoProjection.rotate(M), t.redraw(), 0;
  }
  let l = Y1, c = null, f = null, h = null;
  const g = t.projection.scale * t.setup.container.w / 1024;
  return i > g * B1 ? f = p.interpolateNumber(i, g) : f = () => i, s === 0 ? h = () => r[2] : h = wg(e[2], t.config.center[2]), o > 3.14 && (t.config.center[0] -= 0.01), t.config.orientationfixed = !1, o === 0 ? c = () => t.config.center : c = p.geo.interpolate(e, t.config.center), l = o !== 0 ? l * o : l * s, p.select({}).transition().duration(l).tween("center", function() {
    return async function(M) {
      var d = kr(c(M));
      d[2] = h(M);
      const v = M < 0.5 ? f(M) : f(1 - M);
      u && (d[1] = r[1]), t.mapGeoProjection.scale(v), t.mapGeoProjection.rotate(d), t.redraw();
    };
  }), t.config.orientationfixed = a, l;
}
function ys(t, n, e) {
  const r = t.geoZoom.scaleExtent(), i = t.mapGeoProjection.scale(), a = Math.min(Math.max(r[0], n), r[1]);
  if (!t.config.animate && !e)
    return t.mapGeoProjection.scale(a), t.geoZoom.scale(a), t.redraw(), 0;
  const u = Q1 * Math.sqrt(Math.abs(1 - n / i));
  var o = p.interpolateNumber(i, a);
  return p.select({}).transition().duration(u).tween("scale", function() {
    return function(s) {
      var l = o(s);
      t.mapGeoProjection.scale(l), t.redraw();
    };
  }), u;
}
const mp = { id: "onekiloparsec-skymaps-js" }, xp = /* @__PURE__ */ jc({
  __name: "Skymaps",
  emits: ["starting", "ready"],
  setup(t, { emit: n }) {
    const e = yg(), r = n;
    return e.updateConfig = async function(i) {
      e.config = Pc(e.config, i), "projection" in i && vs(e), "transform" in i && ms(e), "projection" in i || "transform" in i ? ($e(e), Ms(e), await Ma(e), Xe(e)) : await Ma(e);
    }, e.updateSizes = function() {
      Xe(e), $e(e);
    }, e.redraw = function() {
      ip(e), qc(e), ps(e), e.config.mw.show && Xg(e), e.config.lines.graticule.show && ds(e), Wg(e), e.config.constellations.bounds && $g(e), e.config.constellations.lines && Kg(e), e.config.constellations.names && Jg(e), e.config.stars.show && tp(e), e.config.dsos.show && np(e), e.config.planets.show && ep(e), pp(e), dp(e), e.config.horizon.show && rp(e), e.config.daylight.show && ap(e), Er(e);
    }, e.zoomBy = function(i) {
      !i || i === 1 || ys(e, this.mapGeoProjection.scale() * i);
    }, e.zoomTo = function(i, a = !1) {
      ys(e, i, a);
    }, e.setDate = function(i, a = !1) {
      if (e.date = i, e.config.follow === "zenith") {
        const u = Pr(e.date, e.location, e.config.transform);
        va(e, { center: u, animate: a });
      } else
        e.redraw();
    }, e.setLocation = function(i, a, u = !1) {
      if (e.location = i || { latitude: 0, longitude: 0 }, e.date = a || e.date, e.config.follow === "zenith") {
        const o = Pr(e.date, e.location, e.config.transform);
        va(e, { center: o, animate: u });
      } else
        e.redraw();
    }, e.centerCoordinates = function(i, a = !1) {
      const u = bg(i, e.config.transform);
      va(e, { center: u, animate: a });
    }, e.addCustomPoints = function(i) {
      e.customData.points.features.push(...i.map((a) => ({
        type: "Feature",
        id: a.name,
        properties: {
          name: a.name,
          dim: a.size,
          style: a.options
        },
        geometry: {
          type: "Point",
          coordinates: fn(
            "Point",
            fe(a.coordinates),
            e.config.transform
          )
        }
      })));
    }, e.clearCustomPoints = function() {
      e.customData.points.features = [];
    }, e.addCustomLines = function(i) {
      e.customData.lines.features.push(...i.map((a) => ({
        type: "Feature",
        id: a.name,
        properties: {
          labels: a.labels.map((u) => ({
            ...u,
            coordinates: fn(
              "Point",
              fe(u.coordinates),
              e.config.transform
            )
          })),
          style: a.options
        },
        geometry: {
          type: "MultiLineString",
          coordinates: [
            fn(
              "MultiLineString",
              a.coordinatesList.map(fe),
              e.config.transform
            )
          ]
        }
      })));
    }, e.clearCustomLines = function() {
      e.customData.lines.features = [];
    }, e.clearAllCustomData = function() {
      e.customData = wc;
    }, Oc(async () => {
      _g(e), vs(e), ms(e), Ms(e), Xe(e), $e(e), Tc(e), Nc(e), ps(e), Er(e), e.config.lines.graticule.show && (Lc(e), ds(e)), await Ma(e), e.geoZoom.scale(e.mapGeoProjection.scale()), e.mapGeoProjection.scale(e.mapGeoProjection.scale()), e.redraw(), e.ready = !0, r("ready", e);
    }), (i, a) => (Fc(), Gc("div", mp));
  }
});
export {
  xp as Skymaps
};
