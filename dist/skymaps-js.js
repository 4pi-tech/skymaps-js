import { defineComponent as tf, onMounted as nf, openBlock as ne, createElementBlock as ee, createCommentVNode as Se, pushScopeId as ef, popScopeId as rf, createElementVNode as af } from "vue";
import of from "axios";
import { strFromU8 as uf, decompressSync as sf } from "fflate";
import { DEG2RAD as on, juliandays as cf, coordinates as lf } from "aa-js";
var d = {
  version: "3.5.17"
}, Ns = [].slice, Yt = function(t) {
  return Ns.call(t);
}, dt = window.document;
function Ls(t) {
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
    var ke = (void 0).Element.prototype, ff = ke.setAttribute, hf = ke.setAttributeNS, qo = (void 0).CSSStyleDeclaration.prototype, gf = qo.setProperty;
    ke.setAttribute = function(n, e) {
      ff.call(this, n, e + "");
    }, ke.setAttributeNS = function(n, e, r) {
      hf.call(this, n, e, r + "");
    }, qo.setProperty = function(n, e, r) {
      gf.call(this, n, e + "", r);
    };
  }
d.ascending = Jn;
function Jn(t, n) {
  return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
d.descending = function(t, n) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
};
d.min = function(t, n) {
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
d.max = function(t, n) {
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
d.extent = function(t, n) {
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
d.sum = function(t, n) {
  var e = 0, r = t.length, i, a = -1;
  if (arguments.length === 1)
    for (; ++a < r; )
      Kt(i = +t[a]) && (e += i);
  else
    for (; ++a < r; )
      Kt(i = +n.call(t, t[a], a)) && (e += i);
  return e;
};
d.mean = function(t, n) {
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
d.quantile = function(t, n) {
  var e = (t.length - 1) * n + 1, r = Math.floor(e), i = +t[r - 1], a = e - r;
  return a ? i + a * (t[r] - i) : i;
};
d.median = function(t, n) {
  var e = [], r = t.length, i, a = -1;
  if (arguments.length === 1)
    for (; ++a < r; )
      Kt(i = An(t[a])) && e.push(i);
  else
    for (; ++a < r; )
      Kt(i = An(n.call(t, t[a], a))) && e.push(i);
  if (e.length)
    return d.quantile(e.sort(Jn), 0.5);
};
d.variance = function(t, n) {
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
d.deviation = function() {
  var t = d.variance.apply(this, arguments);
  return t && Math.sqrt(t);
};
function Ds(t) {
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
var Cs = Ds(Jn);
d.bisectLeft = Cs.left;
d.bisect = d.bisectRight = Cs.right;
d.bisector = function(t) {
  return Ds(t.length === 1 ? function(n, e) {
    return Jn(t(n), e);
  } : t);
};
d.shuffle = function(t, n, e) {
  (r = arguments.length) < 3 && (e = t.length, r < 2 && (n = 0));
  for (var r = e - n, i, a; r; )
    a = Math.random() * r-- | 0, i = t[r + n], t[r + n] = t[a + n], t[a + n] = i;
  return t;
};
d.permute = function(t, n) {
  for (var e = n.length, r = new Array(e); e--; )
    r[e] = t[n[e]];
  return r;
};
d.pairs = function(t) {
  for (var n = 0, e = t.length - 1, r = t[0], i = new Array(e < 0 ? 0 : e); n < e; )
    i[n] = [r, r = t[++n]];
  return i;
};
d.transpose = function(t) {
  if (!(a = t.length))
    return [];
  for (var n = -1, e = d.min(t, pf), r = new Array(e); ++n < e; )
    for (var i = -1, a, u = r[n] = new Array(a); ++i < a; )
      u[i] = t[i][n];
  return r;
};
function pf(t) {
  return t.length;
}
d.zip = function() {
  return d.transpose(arguments);
};
d.keys = function(t) {
  var n = [];
  for (var e in t)
    n.push(e);
  return n;
};
d.values = function(t) {
  var n = [];
  for (var e in t)
    n.push(t[e]);
  return n;
};
d.entries = function(t) {
  var n = [];
  for (var e in t)
    n.push({
      key: e,
      value: t[e]
    });
  return n;
};
d.merge = function(t) {
  for (var n = t.length, e, r = -1, i = 0, a, u; ++r < n; )
    i += t[r].length;
  for (a = new Array(i); --n >= 0; )
    for (u = t[n], e = u.length; --e >= 0; )
      a[--i] = u[e];
  return a;
};
var $ = Math.abs;
d.range = function(t, n, e) {
  if (arguments.length < 3 && (e = 1, arguments.length < 2 && (n = t, t = 0)), (n - t) / e === 1 / 0)
    throw new Error("infinite range");
  var r = [], i = df($(e)), a = -1, u;
  if (t *= i, n *= i, e *= i, e < 0)
    for (; (u = t + e * ++a) > n; )
      r.push(u / i);
  else
    for (; (u = t + e * ++a) < n; )
      r.push(u / i);
  return r;
};
function df(t) {
  for (var n = 1; t * n % 1; )
    n *= 10;
  return n;
}
function Rs(t, n) {
  for (var e in n)
    Object.defineProperty(t.prototype, e, {
      value: n[e],
      enumerable: !1
    });
}
d.map = function(t, n) {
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
var Mf = "__proto__", Sa = "\0";
Rs(Jt, {
  has: Is,
  get: function(t) {
    return this._[de(t)];
  },
  set: function(t, n) {
    return this._[de(t)] = n;
  },
  remove: js,
  keys: Os,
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
        key: rr(n),
        value: this._[n]
      });
    return t;
  },
  size: Fs,
  empty: Gs,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, rr(n), this._[n]);
  }
});
function de(t) {
  return (t += "") === Mf || t[0] === Sa ? Sa + t : t;
}
function rr(t) {
  return (t += "")[0] === Sa ? t.slice(1) : t;
}
function Is(t) {
  return de(t) in this._;
}
function js(t) {
  return (t = de(t)) in this._ && delete this._[t];
}
function Os() {
  var t = [];
  for (var n in this._)
    t.push(rr(n));
  return t;
}
function Fs() {
  var t = 0;
  for (var n in this._)
    ++t;
  return t;
}
function Gs() {
  for (var t in this._)
    return !1;
  return !0;
}
d.nest = function() {
  var t = {}, n = [], e = [], r, i;
  function a(o, s, c) {
    if (c >= n.length)
      return i ? i.call(t, s) : r ? s.sort(r) : s;
    for (var l = -1, f = s.length, h = n[c++], g, v, p, M = new Jt(), m; ++l < f; )
      (m = M.get(g = h(v = s[l]))) ? m.push(v) : M.set(g, [v]);
    return o ? (v = o(), p = function(b, _) {
      v.set(b, a(o, _, c));
    }) : (v = {}, p = function(b, _) {
      v[b] = a(o, _, c);
    }), M.forEach(p), v;
  }
  function u(o, s) {
    if (s >= n.length)
      return o;
    var c = [], l = e[s++];
    return o.forEach(function(f, h) {
      c.push({
        key: f,
        values: u(h, s)
      });
    }), l ? c.sort(function(f, h) {
      return l(f.key, h.key);
    }) : c;
  }
  return t.map = function(o, s) {
    return a(s, o, 0);
  }, t.entries = function(o) {
    return u(a(d.map, o, 0), 0);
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
d.set = function(t) {
  var n = new Li();
  if (t)
    for (var e = 0, r = t.length; e < r; ++e)
      n.add(t[e]);
  return n;
};
function Li() {
  this._ = /* @__PURE__ */ Object.create(null);
}
Rs(Li, {
  has: Is,
  add: function(t) {
    return this._[de(t += "")] = !0, t;
  },
  remove: js,
  values: Os,
  size: Fs,
  empty: Gs,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, rr(n));
  }
});
d.behavior = {};
function ot(t) {
  return t;
}
d.rebind = function(t, n) {
  for (var e = 1, r = arguments.length, i; ++e < r; )
    t[i = arguments[e]] = vf(t, n, n[i]);
  return t;
};
function vf(t, n, e) {
  return function() {
    var r = e.apply(n, arguments);
    return r === n ? t : r;
  };
}
function Di(t, n) {
  if (n in t)
    return n;
  n = n.charAt(0).toUpperCase() + n.slice(1);
  for (var e = 0, r = No.length; e < r; ++e) {
    var i = No[e] + n;
    if (i in t)
      return i;
  }
}
var No = ["webkit", "ms", "moz", "Moz", "o", "O"];
function at() {
}
d.dispatch = function() {
  for (var t = new Ci(), n = -1, e = arguments.length; ++n < e; )
    t[arguments[n]] = Us(t);
  return t;
};
function Ci() {
}
Ci.prototype.on = function(t, n) {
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
function Us(t) {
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
d.event = null;
function un() {
  d.event.preventDefault();
}
function Ri() {
  for (var t = d.event, n; n = t.sourceEvent; )
    t = n;
  return t;
}
function Ii(t) {
  for (var n = new Ci(), e = 0, r = arguments.length; ++e < r; )
    n[arguments[e]] = Us(n);
  return n.of = function(i, a) {
    return function(u) {
      try {
        var o = u.sourceEvent = d.event;
        u.target = t, d.event = u, n[u.type].apply(i, a);
      } finally {
        d.event = o;
      }
    };
  }, n;
}
d.requote = function(t) {
  return t.replace(mf, "\\$&");
};
var mf = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, Lr = {}.__proto__ ? function(t, n) {
  t.__proto__ = n;
} : function(t, n) {
  for (var e in n)
    t[e] = n[e];
};
function hn(t) {
  return Lr(t, X), t;
}
var ji = function(t, n) {
  return n.querySelector(t);
}, Oi = function(t, n) {
  return n.querySelectorAll(t);
}, ar = function(t, n) {
  var e = t.matches || t[Di(t, "matchesSelector")];
  return ar = function(r, i) {
    return e.call(r, i);
  }, ar(t, n);
};
typeof Sizzle == "function" && (ji = function(t, n) {
  return Sizzle(t, n)[0] || null;
}, Oi = Sizzle, ar = Sizzle.matchesSelector);
d.selection = function() {
  return d.select(dt.documentElement);
};
var X = d.selection.prototype = [];
X.select = function(t) {
  var n = [], e, r, i, a;
  t = Fi(t);
  for (var u = -1, o = this.length; ++u < o; ) {
    n.push(e = []), e.parentNode = (i = this[u]).parentNode;
    for (var s = -1, c = i.length; ++s < c; )
      (a = i[s]) ? (e.push(r = t.call(a, a.__data__, s, u)), r && "__data__" in a && (r.__data__ = a.__data__)) : e.push(null);
  }
  return hn(n);
};
function Fi(t) {
  return typeof t == "function" ? t : function() {
    return ji(t, this);
  };
}
X.selectAll = function(t) {
  var n = [], e, r;
  t = Hs(t);
  for (var i = -1, a = this.length; ++i < a; )
    for (var u = this[i], o = -1, s = u.length; ++o < s; )
      (r = u[o]) && (n.push(e = Yt(t.call(r, r.__data__, o, i))), e.parentNode = r);
  return hn(n);
};
function Hs(t) {
  return typeof t == "function" ? t : function() {
    return Oi(t, this);
  };
}
var ka = "http://www.w3.org/1999/xhtml", Yr = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: ka,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
d.ns = {
  prefix: Yr,
  qualify: function(t) {
    var n = t.indexOf(":"), e = t;
    return n >= 0 && (e = t.slice(0, n)) !== "xmlns" && (t = t.slice(n + 1)), Yr.hasOwnProperty(e) ? {
      space: Yr[e],
      local: t
    } : t;
  }
};
X.attr = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node();
      return t = d.ns.qualify(t), t.local ? e.getAttributeNS(t.space, t.local) : e.getAttribute(t);
    }
    for (n in t)
      this.each(Lo(n, t[n]));
    return this;
  }
  return this.each(Lo(t, n));
};
function Lo(t, n) {
  t = d.ns.qualify(t);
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
function Do(t) {
  return t.trim().replace(/\s+/g, " ");
}
X.classed = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node(), r = (t = Ys(t)).length, i = -1;
      if (n = e.classList) {
        for (; ++i < r; )
          if (!n.contains(t[i]))
            return !1;
      } else
        for (n = e.getAttribute("class"); ++i < r; )
          if (!Bs(t[i]).test(n))
            return !1;
      return !0;
    }
    for (n in t)
      this.each(Co(n, t[n]));
    return this;
  }
  return this.each(Co(t, n));
};
function Bs(t) {
  return new RegExp("(?:^|\\s+)" + d.requote(t) + "(?:\\s+|$)", "g");
}
function Ys(t) {
  return (t + "").trim().split(/^|\s+/);
}
function Co(t, n) {
  t = Ys(t).map(yf);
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
function yf(t) {
  var n = Bs(t);
  return function(e, r) {
    if (i = e.classList)
      return r ? i.add(t) : i.remove(t);
    var i = e.getAttribute("class") || "";
    r ? (n.lastIndex = 0, n.test(i) || e.setAttribute("class", Do(i + " " + t))) : e.setAttribute("class", Do(i.replace(n, " ")));
  };
}
X.style = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = "");
      for (e in t)
        this.each(Ro(e, t[e], n));
      return this;
    }
    if (r < 2) {
      var i = this.node();
      return yn(i).getComputedStyle(i, null).getPropertyValue(t);
    }
    e = "";
  }
  return this.each(Ro(t, n, e));
};
function Ro(t, n, e) {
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
X.property = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string")
      return this.node()[t];
    for (n in t)
      this.each(Io(n, t[n]));
    return this;
  }
  return this.each(Io(t, n));
};
function Io(t, n) {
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
X.text = function(t) {
  return arguments.length ? this.each(typeof t == "function" ? function() {
    var n = t.apply(this, arguments);
    this.textContent = n ?? "";
  } : t == null ? function() {
    this.textContent = "";
  } : function() {
    this.textContent = t;
  }) : this.node().textContent;
};
X.html = function(t) {
  return arguments.length ? this.each(typeof t == "function" ? function() {
    var n = t.apply(this, arguments);
    this.innerHTML = n ?? "";
  } : t == null ? function() {
    this.innerHTML = "";
  } : function() {
    this.innerHTML = t;
  }) : this.node().innerHTML;
};
X.append = function(t) {
  return t = $s(t), this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
};
function $s(t) {
  function n() {
    var r = this.ownerDocument, i = this.namespaceURI;
    return i === ka && r.documentElement.namespaceURI === ka ? r.createElement(t) : r.createElementNS(i, t);
  }
  function e() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  }
  return typeof t == "function" ? t : (t = d.ns.qualify(t)).local ? e : n;
}
X.insert = function(t, n) {
  return t = $s(t), n = Fi(n), this.select(function() {
    return this.insertBefore(t.apply(this, arguments), n.apply(this, arguments) || null);
  });
};
X.remove = function() {
  return this.each(_f);
};
function _f() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
X.data = function(t, n) {
  var e = -1, r = this.length, i, a;
  if (!arguments.length) {
    for (t = new Array(r = (i = this[0]).length); ++e < r; )
      (a = i[e]) && (t[e] = a.__data__);
    return t;
  }
  function u(l, f) {
    var h, g = l.length, v = f.length, p = Math.min(g, v), M = new Array(v), m = new Array(v), b = new Array(g), _, x;
    if (n) {
      var P = new Jt(), y = new Array(g), w;
      for (h = -1; ++h < g; )
        (_ = l[h]) && (P.has(w = n.call(_, _.__data__, h)) ? b[h] = _ : P.set(w, _), y[h] = w);
      for (h = -1; ++h < v; )
        (_ = P.get(w = n.call(f, x = f[h], h))) ? _ !== !0 && (M[h] = _, _.__data__ = x) : m[h] = $r(x), P.set(w, !0);
      for (h = -1; ++h < g; )
        h in y && P.get(y[h]) !== !0 && (b[h] = l[h]);
    } else {
      for (h = -1; ++h < p; )
        _ = l[h], x = f[h], _ ? (_.__data__ = x, M[h] = _) : m[h] = $r(x);
      for (; h < v; ++h)
        m[h] = $r(f[h]);
      for (; h < g; ++h)
        b[h] = l[h];
    }
    m.update = M, m.parentNode = M.parentNode = b.parentNode = l.parentNode, o.push(m), s.push(M), c.push(b);
  }
  var o = Vs([]), s = hn([]), c = hn([]);
  if (typeof t == "function")
    for (; ++e < r; )
      u(i = this[e], t.call(i, i.parentNode.__data__, e));
  else
    for (; ++e < r; )
      u(i = this[e], t);
  return s.enter = function() {
    return o;
  }, s.exit = function() {
    return c;
  }, s;
};
function $r(t) {
  return {
    __data__: t
  };
}
X.datum = function(t) {
  return arguments.length ? this.property("__data__", t) : this.property("__data__");
};
X.filter = function(t) {
  var n = [], e, r, i;
  typeof t != "function" && (t = Qs(t));
  for (var a = 0, u = this.length; a < u; a++) {
    n.push(e = []), e.parentNode = (r = this[a]).parentNode;
    for (var o = 0, s = r.length; o < s; o++)
      (i = r[o]) && t.call(i, i.__data__, o, a) && e.push(i);
  }
  return hn(n);
};
function Qs(t) {
  return function() {
    return ar(this, t);
  };
}
X.order = function() {
  for (var t = -1, n = this.length; ++t < n; )
    for (var e = this[t], r = e.length - 1, i = e[r], a; --r >= 0; )
      (a = e[r]) && (i && i !== a.nextSibling && i.parentNode.insertBefore(a, i), i = a);
  return this;
};
X.sort = function(t) {
  t = wf.apply(this, arguments);
  for (var n = -1, e = this.length; ++n < e; )
    this[n].sort(t);
  return this.order();
};
function wf(t) {
  return arguments.length || (t = Jn), function(n, e) {
    return n && e ? t(n.__data__, e.__data__) : !n - !e;
  };
}
X.each = function(t) {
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
X.call = function(t) {
  var n = Yt(arguments);
  return t.apply(n[0] = this, n), this;
};
X.empty = function() {
  return !this.node();
};
X.node = function() {
  for (var t = 0, n = this.length; t < n; t++)
    for (var e = this[t], r = 0, i = e.length; r < i; r++) {
      var a = e[r];
      if (a)
        return a;
    }
  return null;
};
X.size = function() {
  var t = 0;
  return tn(this, function() {
    ++t;
  }), t;
};
function Vs(t) {
  return Lr(t, en), t;
}
var en = [];
d.selection.enter = Vs;
d.selection.enter.prototype = en;
en.append = X.append;
en.empty = X.empty;
en.node = X.node;
en.call = X.call;
en.size = X.size;
en.select = function(t) {
  for (var n = [], e, r, i, a, u, o = -1, s = this.length; ++o < s; ) {
    i = (a = this[o]).update, n.push(e = []), e.parentNode = a.parentNode;
    for (var c = -1, l = a.length; ++c < l; )
      (u = a[c]) ? (e.push(i[c] = r = t.call(a.parentNode, u.__data__, c, o)), r.__data__ = u.__data__) : e.push(null);
  }
  return hn(n);
};
en.insert = function(t, n) {
  return arguments.length < 2 && (n = bf(this)), X.insert.call(this, t, n);
};
function bf(t) {
  var n, e;
  return function(r, i, a) {
    var u = t[a].update, o = u.length, s;
    for (a != e && (e = a, n = 0), i >= n && (n = i + 1); !(s = u[n]) && ++n < o; )
      return s;
  };
}
d.select = function(t) {
  var n;
  return typeof t == "string" ? (n = [ji(t, dt)], n.parentNode = dt.documentElement) : (n = [t], n.parentNode = Ls(t)), hn([n]);
};
d.selectAll = function(t) {
  var n;
  return typeof t == "string" ? (n = Yt(Oi(t, dt)), n.parentNode = dt.documentElement) : (n = Yt(t), n.parentNode = null), hn([n]);
};
X.on = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = !1);
      for (e in t)
        this.each(jo(e, t[e], n));
      return this;
    }
    if (r < 2)
      return (r = this.node()["__on" + t]) && r._;
    e = !1;
  }
  return this.each(jo(t, n, e));
};
function jo(t, n, e) {
  var r = "__on" + t, i = t.indexOf("."), a = Ws;
  i > 0 && (t = t.slice(0, i));
  var u = Pa.get(t);
  u && (t = u, a = xf);
  function o() {
    var l = this[r];
    l && (this.removeEventListener(t, l, l.$), delete this[r]);
  }
  function s() {
    var l = a(n, Yt(arguments));
    o.call(this), this.addEventListener(t, this[r] = l, l.$ = e), l._ = n;
  }
  function c() {
    var l = new RegExp("^__on([^.]+)" + d.requote(t) + "$"), f;
    for (var h in this)
      if (f = h.match(l)) {
        var g = this[h];
        this.removeEventListener(f[1], g, g.$), delete this[h];
      }
  }
  return i ? n ? s : o : n ? at : c;
}
var Pa = d.map({
  mouseenter: "mouseover",
  mouseleave: "mouseout"
});
dt && Pa.forEach(function(t) {
  "on" + t in dt && Pa.remove(t);
});
function Ws(t, n) {
  return function(e) {
    var r = d.event;
    d.event = e, n[0] = this.__data__;
    try {
      t.apply(this, n);
    } finally {
      d.event = r;
    }
  };
}
function xf(t, n) {
  var e = Ws(t, n);
  return function(r) {
    var i = this, a = r.relatedTarget;
    (!a || a !== i && !(a.compareDocumentPosition(i) & 8)) && e.call(i, r);
  };
}
var xn, Sf = 0;
function ir(t) {
  var n = ".dragsuppress-" + ++Sf, e = "click" + n, r = d.select(yn(t)).on("touchmove" + n, un).on("dragstart" + n, un).on("selectstart" + n, un);
  if (xn == null && (xn = "onselectstart" in t ? !1 : Di(t.style, "userSelect")), xn) {
    var i = Ls(t).style, a = i[xn];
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
d.mouse = function(t) {
  return Gi(t, Ri());
};
var Qr = window.navigator && /WebKit/.test(window.navigator.userAgent) ? -1 : 0;
function Gi(t, n) {
  n.changedTouches && (n = n.changedTouches[0]);
  var e = t.ownerSVGElement || t;
  if (e.createSVGPoint) {
    var r = e.createSVGPoint();
    if (Qr < 0) {
      var i = yn(t);
      if (i.scrollX || i.scrollY) {
        e = d.select("body").append("svg").style({
          position: "absolute",
          top: 0,
          left: 0,
          margin: 0,
          padding: 0,
          border: "none"
        }, "important");
        var a = e[0][0].getScreenCTM();
        Qr = !(a.f || a.e), e.remove();
      }
    }
    return Qr ? (r.x = n.pageX, r.y = n.pageY) : (r.x = n.clientX, r.y = n.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
  }
  var u = t.getBoundingClientRect();
  return [n.clientX - u.left - t.clientLeft, n.clientY - u.top - t.clientTop];
}
d.touch = function(t, n, e) {
  if (arguments.length < 3 && (e = n, n = Ri().changedTouches), n) {
    for (var r = 0, i = n.length, a; r < i; ++r)
      if ((a = n[r]).identifier === e)
        return Gi(t, a);
  }
};
d.behavior.drag = function() {
  var t = Ii(i, "drag", "dragstart", "dragend"), n = null, e = a(at, d.mouse, yn, "mousemove", "mouseup"), r = a(kf, d.touch, ot, "touchmove", "touchend");
  function i() {
    this.on("mousedown.drag", e).on("touchstart.drag", r);
  }
  function a(u, o, s, c, l) {
    return function() {
      var f = this, h = d.event.target.correspondingElement || d.event.target, g = f.parentNode, v = t.of(f, arguments), p = 0, M = u(), m = ".drag" + (M == null ? "" : "-" + M), b, _ = d.select(s(h)).on(c + m, y).on(l + m, w), x = ir(h), P = o(g, M);
      n ? (b = n.apply(f, arguments), b = [b.x - P[0], b.y - P[1]]) : b = [0, 0], v({
        type: "dragstart"
      });
      function y() {
        var S = o(g, M), z, N;
        S && (z = S[0] - P[0], N = S[1] - P[1], p |= z | N, P = S, v({
          type: "drag",
          x: S[0] + b[0],
          y: S[1] + b[1],
          dx: z,
          dy: N
        }));
      }
      function w() {
        o(g, M) && (_.on(c + m, null).on(l + m, null), x(p), v({
          type: "dragend"
        }));
      }
    };
  }
  return i.origin = function(u) {
    return arguments.length ? (n = u, i) : n;
  }, d.rebind(i, t, "on");
};
function kf() {
  return d.event.changedTouches[0].identifier;
}
d.touches = function(t, n) {
  return arguments.length < 2 && (n = Ri().touches), n ? Yt(n).map(function(e) {
    var r = Gi(t, e);
    return r.identifier = e.identifier, r;
  }) : [];
};
var O = 1e-6, or = O * O, Q = Math.PI, zt = 2 * Q, Pf = zt - O, et = Q / 2, Y = Q / 180, nt = 180 / Q;
function Zs(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function Ea(t, n, e) {
  return (n[0] - t[0]) * (e[1] - t[1]) - (n[1] - t[1]) * (e[0] - t[0]);
}
function Xs(t) {
  return t > 1 ? 0 : t < -1 ? Q : Math.acos(t);
}
function gn(t) {
  return t > 1 ? et : t < -1 ? -et : Math.asin(t);
}
function Ef(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function Oo(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function zf(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
function Fo(t) {
  return (t = Math.sin(t / 2)) * t;
}
var re = Math.SQRT2, Vr = 2, Go = 4;
d.interpolateZoom = function(t, n) {
  var e = t[0], r = t[1], i = t[2], a = n[0], u = n[1], o = n[2], s = a - e, c = u - r, l = s * s + c * c, f, h;
  if (l < or)
    h = Math.log(o / i) / re, f = function(b) {
      return [e + b * s, r + b * c, i * Math.exp(re * b * h)];
    };
  else {
    var g = Math.sqrt(l), v = (o * o - i * i + Go * l) / (2 * i * Vr * g), p = (o * o - i * i - Go * l) / (2 * o * Vr * g), M = Math.log(Math.sqrt(v * v + 1) - v), m = Math.log(Math.sqrt(p * p + 1) - p);
    h = (m - M) / re, f = function(b) {
      var _ = b * h, x = Oo(M), P = i / (Vr * g) * (x * zf(re * _ + M) - Ef(M));
      return [e + P * s, r + P * c, i * x / Oo(re * _ + M)];
    };
  }
  return f.duration = h * 1e3, f;
};
d.behavior.zoom = function() {
  var t = {
    x: 0,
    y: 0,
    k: 1
  }, n, e, r, i = [960, 500], a = Uo, u = 250, o = 0, s = "mousedown.zoom", c = "mousemove.zoom", l = "mouseup.zoom", f, h = "touchstart.zoom", g, v = Ii(_, "zoomstart", "zoom", "zoomend"), p, M, m, b;
  Wr || (Wr = "onwheel" in dt ? (Pe = function() {
    return -d.event.deltaY * (d.event.deltaMode ? 120 : 1);
  }, "wheel") : "onmousewheel" in dt ? (Pe = function() {
    return d.event.wheelDelta;
  }, "mousewheel") : (Pe = function() {
    return -d.event.detail;
  }, "MozMousePixelScroll"));
  function _(q) {
    q.on(s, R).on(Wr + ".zoom", D).on("dblclick.zoom", C).on(h, A);
  }
  _.event = function(q) {
    q.each(function() {
      var I = v.of(this, arguments), F = t;
      zn ? d.select(this).transition().each("start.zoom", function() {
        t = this.__chart__ || {
          x: 0,
          y: 0,
          k: 1
        }, N(I);
      }).tween("zoom:zoom", function() {
        var H = i[0], B = i[1], Z = e ? e[0] : H / 2, K = e ? e[1] : B / 2, ft = d.interpolateZoom([(Z - t.x) / t.k, (K - t.y) / t.k, H / t.k], [(Z - F.x) / F.k, (K - F.y) / F.k, H / F.k]);
        return function(Mt) {
          var ht = ft(Mt), yt = H / ht[2];
          this.__chart__ = t = {
            x: Z - ht[0] * yt,
            y: K - ht[1] * yt,
            k: yt
          }, T(I);
        };
      }).each("interrupt.zoom", function() {
        L(I);
      }).each("end.zoom", function() {
        L(I);
      }) : (this.__chart__ = t, N(I), T(I), L(I));
    });
  }, _.translate = function(q) {
    return arguments.length ? (t = {
      x: +q[0],
      y: +q[1],
      k: t.k
    }, z(), _) : [t.x, t.y];
  }, _.scale = function(q) {
    return arguments.length ? (t = {
      x: t.x,
      y: t.y,
      k: null
    }, y(+q), z(), _) : t.k;
  }, _.scaleExtent = function(q) {
    return arguments.length ? (a = q == null ? Uo : [+q[0], +q[1]], _) : a;
  }, _.center = function(q) {
    return arguments.length ? (r = q && [+q[0], +q[1]], _) : r;
  }, _.size = function(q) {
    return arguments.length ? (i = q && [+q[0], +q[1]], _) : i;
  }, _.duration = function(q) {
    return arguments.length ? (u = +q, _) : u;
  }, _.x = function(q) {
    return arguments.length ? (M = q, p = q.copy(), t = {
      x: 0,
      y: 0,
      k: 1
    }, _) : M;
  }, _.y = function(q) {
    return arguments.length ? (b = q, m = q.copy(), t = {
      x: 0,
      y: 0,
      k: 1
    }, _) : b;
  };
  function x(q) {
    return [(q[0] - t.x) / t.k, (q[1] - t.y) / t.k];
  }
  function P(q) {
    return [q[0] * t.k + t.x, q[1] * t.k + t.y];
  }
  function y(q) {
    t.k = Math.max(a[0], Math.min(a[1], q));
  }
  function w(q, I) {
    I = P(I), t.x += q[0] - I[0], t.y += q[1] - I[1];
  }
  function S(q, I, F, H) {
    q.__chart__ = {
      x: t.x,
      y: t.y,
      k: t.k
    }, y(Math.pow(2, H)), w(e = I, F), q = d.select(q), u > 0 && (q = q.transition().duration(u)), q.call(_.event);
  }
  function z() {
    M && M.domain(p.range().map(function(q) {
      return (q - t.x) / t.k;
    }).map(p.invert)), b && b.domain(m.range().map(function(q) {
      return (q - t.y) / t.k;
    }).map(m.invert));
  }
  function N(q) {
    o++ || q({
      type: "zoomstart"
    });
  }
  function T(q) {
    z(), q({
      type: "zoom",
      scale: t.k,
      translate: [t.x, t.y]
    });
  }
  function L(q) {
    --o || (q({
      type: "zoomend"
    }), e = null);
  }
  function R() {
    var q = this, I = v.of(q, arguments), F = 0, H = d.select(yn(q)).on(c, K).on(l, ft), B = x(d.mouse(q)), Z = ir(q);
    Ke.call(q), N(I);
    function K() {
      F = 1, w(d.mouse(q), B), T(I);
    }
    function ft() {
      H.on(c, null).on(l, null), Z(F), L(I);
    }
  }
  function A() {
    var q = this, I = v.of(q, arguments), F = {}, H = 0, B, Z = ".zoom-" + d.event.changedTouches[0].identifier, K = "touchmove" + Z, ft = "touchend" + Z, Mt = [], ht = d.select(q), yt = ir(q);
    _t(), N(I), ht.on(s, null).on(h, _t);
    function ct() {
      var Nt = d.touches(q);
      return B = t.k, Nt.forEach(function(ut) {
        ut.identifier in F && (F[ut.identifier] = x(ut));
      }), Nt;
    }
    function _t() {
      var Nt = d.event.target;
      d.select(Nt).on(K, wn).on(ft, Jl), Mt.push(Nt);
      for (var ut = d.event.changedTouches, At = 0, Ft = ut.length; At < Ft; ++At)
        F[ut[At].identifier] = null;
      var Tt = ct(), In = Date.now();
      if (Tt.length === 1) {
        if (In - g < 500) {
          var bn = Tt[0];
          S(q, bn, F[bn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), un();
        }
        g = In;
      } else if (Tt.length > 1) {
        var bn = Tt[0], rn = Tt[1], xe = bn[0] - rn[0], To = bn[1] - rn[1];
        H = xe * xe + To * To;
      }
    }
    function wn() {
      var Nt = d.touches(q), ut, At, Ft, Tt;
      Ke.call(q);
      for (var In = 0, bn = Nt.length; In < bn; ++In, Tt = null)
        if (Ft = Nt[In], Tt = F[Ft.identifier]) {
          if (At)
            break;
          ut = Ft, At = Tt;
        }
      if (Tt) {
        var rn = (rn = Ft[0] - ut[0]) * rn + (rn = Ft[1] - ut[1]) * rn, xe = H && Math.sqrt(rn / H);
        ut = [(ut[0] + Ft[0]) / 2, (ut[1] + Ft[1]) / 2], At = [(At[0] + Tt[0]) / 2, (At[1] + Tt[1]) / 2], y(xe * B);
      }
      g = null, w(ut, At), T(I);
    }
    function Jl() {
      if (d.event.touches.length) {
        for (var Nt = d.event.changedTouches, ut = 0, At = Nt.length; ut < At; ++ut)
          delete F[Nt[ut].identifier];
        for (var Ft in F)
          return void ct();
      }
      d.selectAll(Mt).on(Z, null), ht.on(s, R).on(h, A), yt(), L(I);
    }
  }
  function D() {
    var q = v.of(this, arguments);
    f ? clearTimeout(f) : (Ke.call(this), n = x(e = r || d.mouse(this)), N(q)), f = setTimeout(function() {
      f = null, L(q);
    }, 50), un(), y(Math.pow(2, Pe() * 2e-3) * t.k), w(e, n), T(q);
  }
  function C() {
  }
  return d.rebind(_, v, "on");
};
var Uo = [0, 1 / 0], Pe, Wr;
d.color = Dn;
function Dn() {
}
Dn.prototype.toString = function() {
  return this.rgb() + "";
};
d.hsl = Ut;
function Ut(t, n, e) {
  return this instanceof Ut ? (this.h = +t, this.s = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Ut ? new Ut(t.h, t.s, t.l) : rc("" + t, ac, Ut) : new Ut(t, n, e);
}
var Ui = Ut.prototype = new Dn();
Ui.brighter = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new Ut(this.h, this.s, this.l / t);
};
Ui.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new Ut(this.h, this.s, t * this.l);
};
Ui.rgb = function() {
  return Hi(this.h, this.s, this.l);
};
function Hi(t, n, e) {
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
d.hcl = Dt;
function Dt(t, n, e) {
  return this instanceof Dt ? (this.h = +t, this.c = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Dt ? new Dt(t.h, t.c, t.l) : t instanceof Ct ? Ho(t.l, t.a, t.b) : Ho((t = ic((t = d.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Dt(t, n, e);
}
var Bi = Dt.prototype = new Dn();
Bi.brighter = function(t) {
  return new Dt(this.h, this.c, Math.min(100, this.l + Dr * (arguments.length ? t : 1)));
};
Bi.darker = function(t) {
  return new Dt(this.h, this.c, Math.max(0, this.l - Dr * (arguments.length ? t : 1)));
};
Bi.rgb = function() {
  return Yi(this.h, this.c, this.l).rgb();
};
function Yi(t, n, e) {
  return isNaN(t) && (t = 0), isNaN(n) && (n = 0), new Ct(e, Math.cos(t *= Y) * n, Math.sin(t) * n);
}
d.lab = Ct;
function Ct(t, n, e) {
  return this instanceof Ct ? (this.l = +t, this.a = +n, void (this.b = +e)) : arguments.length < 2 ? t instanceof Ct ? new Ct(t.l, t.a, t.b) : t instanceof Dt ? Yi(t.h, t.c, t.l) : ic((t = wt(t)).r, t.g, t.b) : new Ct(t, n, e);
}
var Dr = 18, Ks = 0.95047, Js = 1, tc = 1.08883, $i = Ct.prototype = new Dn();
$i.brighter = function(t) {
  return new Ct(Math.min(100, this.l + Dr * (arguments.length ? t : 1)), this.a, this.b);
};
$i.darker = function(t) {
  return new Ct(Math.max(0, this.l - Dr * (arguments.length ? t : 1)), this.a, this.b);
};
$i.rgb = function() {
  return nc(this.l, this.a, this.b);
};
function nc(t, n, e) {
  var r = (t + 16) / 116, i = r + n / 500, a = r - e / 200;
  return i = Zr(i) * Ks, r = Zr(r) * Js, a = Zr(a) * tc, new wt(Kr(3.2404542 * i - 1.5371385 * r - 0.4985314 * a), Kr(-0.969266 * i + 1.8760108 * r + 0.041556 * a), Kr(0.0556434 * i - 0.2040259 * r + 1.0572252 * a));
}
function Ho(t, n, e) {
  return t > 0 ? new Dt(Math.atan2(e, n) * nt, Math.sqrt(n * n + e * e), t) : new Dt(NaN, NaN, t);
}
function Zr(t) {
  return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
}
function Xr(t) {
  return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
}
function Kr(t) {
  return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
}
d.rgb = wt;
function wt(t, n, e) {
  return this instanceof wt ? (this.r = ~~t, this.g = ~~n, void (this.b = ~~e)) : arguments.length < 2 ? t instanceof wt ? new wt(t.r, t.g, t.b) : rc("" + t, wt, Hi) : new wt(t, n, e);
}
function ec(t) {
  return new wt(t >> 16, t >> 8 & 255, t & 255);
}
function Cr(t) {
  return ec(t) + "";
}
var Rr = wt.prototype = new Dn();
Rr.brighter = function(t) {
  t = Math.pow(0.7, arguments.length ? t : 1);
  var n = this.r, e = this.g, r = this.b, i = 30;
  return !n && !e && !r ? new wt(i, i, i) : (n && n < i && (n = i), e && e < i && (e = i), r && r < i && (r = i), new wt(Math.min(255, n / t), Math.min(255, e / t), Math.min(255, r / t)));
};
Rr.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new wt(t * this.r, t * this.g, t * this.b);
};
Rr.hsl = function() {
  return ac(this.r, this.g, this.b);
};
Rr.toString = function() {
  return "#" + Fn(this.r) + Fn(this.g) + Fn(this.b);
};
function Fn(t) {
  return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
}
function rc(t, n, e) {
  var r = 0, i = 0, a = 0, u, o, s;
  if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
    switch (o = u[2].split(","), u[1]) {
      case "hsl":
        return e(parseFloat(o[0]), parseFloat(o[1]) / 100, parseFloat(o[2]) / 100);
      case "rgb":
        return n(ta(o[0]), ta(o[1]), ta(o[2]));
    }
  return (s = ur.get(t)) ? n(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, i = s & 240, i = i >> 4 | i, a = s & 15, a = a << 4 | a) : t.length === 7 && (r = (s & 16711680) >> 16, i = (s & 65280) >> 8, a = s & 255)), n(r, i, a));
}
function ac(t, n, e) {
  var r = Math.min(t /= 255, n /= 255, e /= 255), i = Math.max(t, n, e), a = i - r, u, o, s = (i + r) / 2;
  return a ? (o = s < 0.5 ? a / (i + r) : a / (2 - i - r), t == i ? u = (n - e) / a + (n < e ? 6 : 0) : n == i ? u = (e - t) / a + 2 : u = (t - n) / a + 4, u *= 60) : (u = NaN, o = s > 0 && s < 1 ? 0 : u), new Ut(u, o, s);
}
function ic(t, n, e) {
  t = Jr(t), n = Jr(n), e = Jr(e);
  var r = Xr((0.4124564 * t + 0.3575761 * n + 0.1804375 * e) / Ks), i = Xr((0.2126729 * t + 0.7151522 * n + 0.072175 * e) / Js), a = Xr((0.0193339 * t + 0.119192 * n + 0.9503041 * e) / tc);
  return Ct(116 * i - 16, 500 * (r - i), 200 * (i - a));
}
function Jr(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function ta(t) {
  var n = parseFloat(t);
  return t.charAt(t.length - 1) === "%" ? Math.round(n * 2.55) : n;
}
var ur = d.map({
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
ur.forEach(function(t, n) {
  ur.set(t, ec(n));
});
function J(t) {
  return typeof t == "function" ? t : function() {
    return t;
  };
}
d.functor = J;
d.xhr = Qi(ot);
function Qi(t) {
  return function(n, e, r) {
    return arguments.length === 2 && typeof e == "function" && (r = e, e = null), Ir(n, e, t, r);
  };
}
function Ir(t, n, e, r) {
  var i = {}, a = d.dispatch("beforesend", "progress", "load", "error"), u = {}, o = new XMLHttpRequest(), s = null;
  window.XDomainRequest && !("withCredentials" in o) && /^(http(s)?:)?\/\//.test(t) && (o = new XDomainRequest()), "onload" in o ? o.onload = o.onerror = c : o.onreadystatechange = function() {
    o.readyState > 3 && c();
  };
  function c() {
    var l = o.status, f;
    if (!l && Tf(o) || l >= 200 && l < 300 || l === 304) {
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
  return o.onprogress = function(l) {
    var f = d.event;
    d.event = l;
    try {
      a.progress.call(i, o);
    } finally {
      d.event = f;
    }
  }, i.header = function(l, f) {
    return l = (l + "").toLowerCase(), arguments.length < 2 ? u[l] : (f == null ? delete u[l] : u[l] = f + "", i);
  }, i.mimeType = function(l) {
    return arguments.length ? (n = l == null ? null : l + "", i) : n;
  }, i.responseType = function(l) {
    return arguments.length ? (s = l, i) : s;
  }, i.response = function(l) {
    return e = l, i;
  }, ["get", "post"].forEach(function(l) {
    i[l] = function() {
      return i.send.apply(i, [l].concat(Yt(arguments)));
    };
  }), i.send = function(l, f, h) {
    if (arguments.length === 2 && typeof f == "function" && (h = f, f = null), o.open(l, t, !0), n != null && !("accept" in u) && (u.accept = n + ",*/*"), o.setRequestHeader)
      for (var g in u)
        o.setRequestHeader(g, u[g]);
    return n != null && o.overrideMimeType && o.overrideMimeType(n), s != null && (o.responseType = s), h != null && i.on("error", h).on("load", function(v) {
      h(null, v);
    }), a.beforesend.call(i, o), o.send(f ?? null), i;
  }, i.abort = function() {
    return o.abort(), i;
  }, d.rebind(i, a, "on"), r == null ? i : i.get(Af(r));
}
function Af(t) {
  return t.length === 1 ? function(n, e) {
    t(n == null ? e : null);
  } : t;
}
function Tf(t) {
  var n = t.responseType;
  return n && n !== "text" ? t.response : t.responseText;
}
d.dsv = function(t, n) {
  var e = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
  function i(c, l, f) {
    arguments.length < 3 && (f = l, l = null);
    var h = Ir(c, n, l == null ? a : u(l), f);
    return h.row = function(g) {
      return arguments.length ? h.response((l = g) == null ? a : u(g)) : l;
    }, h;
  }
  function a(c) {
    return i.parse(c.responseText);
  }
  function u(c) {
    return function(l) {
      return i.parse(l.responseText, c);
    };
  }
  i.parse = function(c, l) {
    var f;
    return i.parseRows(c, function(h, g) {
      if (f)
        return f(h, g - 1);
      var v = new Function("d", "return {" + h.map(function(p, M) {
        return JSON.stringify(p) + ": d[" + M + "]";
      }).join(",") + "}");
      f = l ? function(p, M) {
        return l(v(p), M);
      } : v;
    });
  }, i.parseRows = function(c, l) {
    var f = {}, h = {}, g = [], v = c.length, p = 0, M = 0, m, b;
    function _() {
      if (p >= v)
        return h;
      if (b)
        return b = !1, f;
      var P = p;
      if (c.charCodeAt(P) === 34) {
        for (var y = P; y++ < v; )
          if (c.charCodeAt(y) === 34) {
            if (c.charCodeAt(y + 1) !== 34)
              break;
            ++y;
          }
        p = y + 2;
        var w = c.charCodeAt(y + 1);
        return w === 13 ? (b = !0, c.charCodeAt(y + 2) === 10 && ++p) : w === 10 && (b = !0), c.slice(P + 1, y).replace(/""/g, '"');
      }
      for (; p < v; ) {
        var w = c.charCodeAt(p++), S = 1;
        if (w === 10)
          b = !0;
        else if (w === 13)
          b = !0, c.charCodeAt(p) === 10 && (++p, ++S);
        else if (w !== r)
          continue;
        return c.slice(P, p - S);
      }
      return c.slice(P);
    }
    for (; (m = _()) !== h; ) {
      for (var x = []; m !== f && m !== h; )
        x.push(m), m = _();
      l && (x = l(x, M++)) == null || g.push(x);
    }
    return g;
  }, i.format = function(c) {
    if (Array.isArray(c[0]))
      return i.formatRows(c);
    var l = new Li(), f = [];
    return c.forEach(function(h) {
      for (var g in h)
        l.has(g) || f.push(l.add(g));
    }), [f.map(s).join(t)].concat(c.map(function(h) {
      return f.map(function(g) {
        return s(h[g]);
      }).join(t);
    })).join(`
`);
  }, i.formatRows = function(c) {
    return c.map(o).join(`
`);
  };
  function o(c) {
    return c.map(s).join(t);
  }
  function s(c) {
    return e.test(c) ? '"' + c.replace(/\"/g, '""') + '"' : c;
  }
  return i;
};
d.csv = d.dsv(",", "text/csv");
d.tsv = d.dsv("	", "text/tab-separated-values");
var sr, We, cr, lr, oc = window[Di(window, "requestAnimationFrame")] || function(t) {
  setTimeout(t, 17);
};
d.timer = function() {
  fr.apply(this, arguments);
};
function fr(t, n, e) {
  var r = arguments.length;
  r < 2 && (n = 0), r < 3 && (e = Date.now());
  var i = e + n, a = {
    c: t,
    t: i,
    n: null
  };
  return We ? We.n = a : sr = a, We = a, cr || (lr = clearTimeout(lr), cr = 1, oc(za)), a;
}
function za() {
  var t = uc(), n = sc() - t;
  n > 24 ? (isFinite(n) && (clearTimeout(lr), lr = setTimeout(za, n)), cr = 0) : (cr = 1, oc(za));
}
d.timer.flush = function() {
  uc(), sc();
};
function uc() {
  for (var t = Date.now(), n = sr; n; )
    t >= n.t && n.c(t - n.t) && (n.c = null), n = n.n;
  return t;
}
function sc() {
  for (var t, n = sr, e = 1 / 0; n; )
    n.c ? (n.t < e && (e = n.t), n = (t = n).n) : n = t ? t.n = n.n : sr = n.n;
  return We = t, e;
}
function Aa(t, n) {
  return n - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
}
d.round = function(t, n) {
  return n ? Math.round(t * (n = Math.pow(10, n))) / n : Math.round(t);
};
var qf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Nf);
d.formatPrefix = function(t, n) {
  var e = 0;
  return (t = +t) && (t < 0 && (t *= -1), n && (t = d.round(t, Aa(t, n))), e = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), e = Math.max(-24, Math.min(24, Math.floor((e - 1) / 3) * 3))), qf[8 + e / 3];
};
function Nf(t, n) {
  var e = Math.pow(10, $(8 - n) * 3);
  return {
    scale: n > 8 ? function(r) {
      return r / e;
    } : function(r) {
      return r * e;
    },
    symbol: t
  };
}
function Lf(t) {
  var n = t.decimal, e = t.thousands, r = t.grouping, i = t.currency, a = r && e ? function(u, o) {
    for (var s = u.length, c = [], l = 0, f = r[0], h = 0; s > 0 && f > 0 && (h + f + 1 > o && (f = Math.max(1, o - h)), c.push(u.substring(s -= f, s + f)), !((h += f + 1) > o)); )
      f = r[l = (l + 1) % r.length];
    return c.reverse().join(e);
  } : ot;
  return function(u) {
    var o = cc.exec(u), s = o[1] || " ", c = o[2] || ">", l = o[3] || "-", f = o[4] || "", h = o[5], g = +o[6], v = o[7], p = o[8], M = o[9], m = 1, b = "", _ = "", x = !1, P = !0;
    switch (p && (p = +p.substring(1)), (h || s === "0" && c === "=") && (h = s = "0", c = "="), M) {
      case "n":
        v = !0, M = "g";
        break;
      case "%":
        m = 100, _ = "%", M = "f";
        break;
      case "p":
        m = 100, _ = "%", M = "r";
        break;
      case "b":
      case "o":
      case "x":
      case "X":
        f === "#" && (b = "0" + M.toLowerCase());
      case "c":
        P = !1;
      case "d":
        x = !0, p = 0;
        break;
      case "s":
        m = -1, M = "r";
        break;
    }
    f === "$" && (b = i[0], _ = i[1]), M == "r" && !p && (M = "g"), p != null && (M == "g" ? p = Math.max(1, Math.min(21, p)) : (M == "e" || M == "f") && (p = Math.max(0, Math.min(20, p)))), M = Df.get(M) || Cf;
    var y = h && v;
    return function(w) {
      var S = _;
      if (x && w % 1)
        return "";
      var z = w < 0 || w === 0 && 1 / w < 0 ? (w = -w, "-") : l === "-" ? "" : l;
      if (m < 0) {
        var N = d.formatPrefix(w, p);
        w = N.scale(w), S = N.symbol + _;
      } else
        w *= m;
      w = M(w, p);
      var T = w.lastIndexOf("."), L, R;
      if (T < 0) {
        var A = P ? w.lastIndexOf("e") : -1;
        A < 0 ? (L = w, R = "") : (L = w.substring(0, A), R = w.substring(A));
      } else
        L = w.substring(0, T), R = n + w.substring(T + 1);
      !h && v && (L = a(L, 1 / 0));
      var D = b.length + L.length + R.length + (y ? 0 : z.length), C = D < g ? new Array(D = g - D + 1).join(s) : "";
      return y && (L = a(C + L, C.length ? g - R.length : 1 / 0)), z += b, w = L + R, (c === "<" ? z + w + C : c === ">" ? C + z + w : c === "^" ? C.substring(0, D >>= 1) + z + w + C.substring(D) : z + (y ? w : C + w)) + S;
    };
  };
}
var cc = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, Df = d.map({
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
    return (t = d.round(t, Aa(t, n))).toFixed(Math.max(0, Math.min(20, Aa(t * (1 + 1e-15), n))));
  }
});
function Cf(t) {
  return t + "";
}
var G = d.time = {}, lt = Date;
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
    Qt.setUTCDate.apply(this._, arguments);
  },
  setDay: function() {
    Qt.setUTCDay.apply(this._, arguments);
  },
  setFullYear: function() {
    Qt.setUTCFullYear.apply(this._, arguments);
  },
  setHours: function() {
    Qt.setUTCHours.apply(this._, arguments);
  },
  setMilliseconds: function() {
    Qt.setUTCMilliseconds.apply(this._, arguments);
  },
  setMinutes: function() {
    Qt.setUTCMinutes.apply(this._, arguments);
  },
  setMonth: function() {
    Qt.setUTCMonth.apply(this._, arguments);
  },
  setSeconds: function() {
    Qt.setUTCSeconds.apply(this._, arguments);
  },
  setTime: function() {
    Qt.setTime.apply(this._, arguments);
  }
};
var Qt = Date.prototype;
function Cn(t, n, e) {
  function r(c) {
    var l = t(c), f = a(l, 1);
    return c - l < f - c ? l : f;
  }
  function i(c) {
    return n(c = t(new lt(c - 1)), 1), c;
  }
  function a(c, l) {
    return n(c = new lt(+c), l), c;
  }
  function u(c, l, f) {
    var h = i(c), g = [];
    if (f > 1)
      for (; h < l; )
        e(h) % f || g.push(/* @__PURE__ */ new Date(+h)), n(h, 1);
    else
      for (; h < l; )
        g.push(/* @__PURE__ */ new Date(+h)), n(h, 1);
    return g;
  }
  function o(c, l, f) {
    try {
      lt = Wt;
      var h = new Wt();
      return h._ = c, u(h, l, f);
    } finally {
      lt = Date;
    }
  }
  t.floor = t, t.round = r, t.ceil = i, t.offset = a, t.range = u;
  var s = t.utc = Ee(t);
  return s.floor = s, s.round = Ee(r), s.ceil = Ee(i), s.offset = Ee(a), s.range = o, t;
}
function Ee(t) {
  return function(n, e) {
    try {
      lt = Wt;
      var r = new Wt();
      return r._ = n, t(r, e)._;
    } finally {
      lt = Date;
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
  var n = new lt(2e3, 0);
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
function Rf(t) {
  var n = t.dateTime, e = t.date, r = t.time, i = t.periods, a = t.days, u = t.shortDays, o = t.months, s = t.shortMonths;
  function c(A) {
    var D = A.length;
    function C(q) {
      for (var I = [], F = -1, H = 0, B, Z, K; ++F < D; )
        A.charCodeAt(F) === 37 && (I.push(A.slice(H, F)), (Z = Bo[B = A.charAt(++F)]) != null && (B = A.charAt(++F)), (K = x[B]) && (B = K(q, Z ?? (B === "e" ? " " : "0"))), I.push(B), H = F + 1);
      return I.push(A.slice(H, F)), I.join("");
    }
    return C.parse = function(q) {
      var I = {
        y: 1900,
        m: 0,
        d: 1,
        H: 0,
        M: 0,
        S: 0,
        L: 0,
        Z: null
      }, F = l(I, A, q, 0);
      if (F != q.length)
        return null;
      "p" in I && (I.H = I.H % 12 + I.p * 12);
      var H = I.Z != null && lt !== Wt, B = new (H ? Wt : lt)();
      return "j" in I ? B.setFullYear(I.y, 0, I.j) : "W" in I || "U" in I ? ("w" in I || (I.w = "W" in I ? 1 : 0), B.setFullYear(I.y, 0, 1), B.setFullYear(I.y, 0, "W" in I ? (I.w + 6) % 7 + I.W * 7 - (B.getDay() + 5) % 7 : I.w + I.U * 7 - (B.getDay() + 6) % 7)) : B.setFullYear(I.y, I.m, I.d), B.setHours(I.H + (I.Z / 100 | 0), I.M + I.Z % 100, I.S, I.L), H ? B._ : B;
    }, C.toString = function() {
      return A;
    }, C;
  }
  function l(A, D, C, q) {
    for (var I, F, H, B = 0, Z = D.length, K = C.length; B < Z; ) {
      if (q >= K)
        return -1;
      if (I = D.charCodeAt(B++), I === 37) {
        if (H = D.charAt(B++), F = P[H in Bo ? D.charAt(B++) : H], !F || (q = F(A, C, q)) < 0)
          return -1;
      } else if (I != C.charCodeAt(q++))
        return -1;
    }
    return q;
  }
  c.utc = function(A) {
    var D = c(A);
    function C(q) {
      try {
        lt = Wt;
        var I = new lt();
        return I._ = q, D(I);
      } finally {
        lt = Date;
      }
    }
    return C.parse = function(q) {
      try {
        lt = Wt;
        var I = D.parse(q);
        return I && I._;
      } finally {
        lt = Date;
      }
    }, C.toString = D.toString, C;
  }, c.multi = c.utc.multi = Xf;
  var f = d.map(), h = ze(a), g = Ae(a), v = ze(u), p = Ae(u), M = ze(o), m = Ae(o), b = ze(s), _ = Ae(s);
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
    c: c(n),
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
    x: c(e),
    X: c(r),
    y: function(A, D) {
      return vt(A.getFullYear() % 100, D, 2);
    },
    Y: function(A, D) {
      return vt(A.getFullYear() % 1e4, D, 4);
    },
    Z: Wf,
    "%": function() {
      return "%";
    }
  }, P = {
    a: y,
    A: w,
    b: S,
    B: z,
    c: N,
    d: $o,
    e: $o,
    H: Qo,
    I: Qo,
    j: Yf,
    L: Vf,
    m: Bf,
    M: $f,
    p: R,
    S: Qf,
    U: jf,
    w: If,
    W: Of,
    x: T,
    X: L,
    y: Gf,
    Y: Ff,
    Z: Uf,
    "%": Zf
  };
  function y(A, D, C) {
    v.lastIndex = 0;
    var q = v.exec(D.slice(C));
    return q ? (A.w = p.get(q[0].toLowerCase()), C + q[0].length) : -1;
  }
  function w(A, D, C) {
    h.lastIndex = 0;
    var q = h.exec(D.slice(C));
    return q ? (A.w = g.get(q[0].toLowerCase()), C + q[0].length) : -1;
  }
  function S(A, D, C) {
    b.lastIndex = 0;
    var q = b.exec(D.slice(C));
    return q ? (A.m = _.get(q[0].toLowerCase()), C + q[0].length) : -1;
  }
  function z(A, D, C) {
    M.lastIndex = 0;
    var q = M.exec(D.slice(C));
    return q ? (A.m = m.get(q[0].toLowerCase()), C + q[0].length) : -1;
  }
  function N(A, D, C) {
    return l(A, x.c.toString(), D, C);
  }
  function T(A, D, C) {
    return l(A, x.x.toString(), D, C);
  }
  function L(A, D, C) {
    return l(A, x.X.toString(), D, C);
  }
  function R(A, D, C) {
    var q = f.get(D.slice(C, C += 2).toLowerCase());
    return q == null ? -1 : (A.p = q, C);
  }
  return c;
}
var Bo = {
  "-": "",
  _: " ",
  0: "0"
}, rt = /^\s*\d+/, Yo = /^%/;
function vt(t, n, e) {
  var r = t < 0 ? "-" : "", i = (r ? -t : t) + "", a = i.length;
  return r + (a < e ? new Array(e - a + 1).join(n) + i : i);
}
function ze(t) {
  return new RegExp("^(?:" + t.map(d.requote).join("|") + ")", "i");
}
function Ae(t) {
  for (var n = new Jt(), e = -1, r = t.length; ++e < r; )
    n.set(t[e].toLowerCase(), e);
  return n;
}
function If(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 1));
  return r ? (t.w = +r[0], e + r[0].length) : -1;
}
function jf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e));
  return r ? (t.U = +r[0], e + r[0].length) : -1;
}
function Of(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e));
  return r ? (t.W = +r[0], e + r[0].length) : -1;
}
function Ff(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 4));
  return r ? (t.y = +r[0], e + r[0].length) : -1;
}
function Gf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.y = Hf(+r[0]), e + r[0].length) : -1;
}
function Uf(t, n, e) {
  return /^[+-]\d{4}$/.test(n = n.slice(e, e + 5)) ? (t.Z = -n, e + 5) : -1;
}
function Hf(t) {
  return t + (t > 68 ? 1900 : 2e3);
}
function Bf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.m = r[0] - 1, e + r[0].length) : -1;
}
function $o(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.d = +r[0], e + r[0].length) : -1;
}
function Yf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 3));
  return r ? (t.j = +r[0], e + r[0].length) : -1;
}
function Qo(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.H = +r[0], e + r[0].length) : -1;
}
function $f(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.M = +r[0], e + r[0].length) : -1;
}
function Qf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 2));
  return r ? (t.S = +r[0], e + r[0].length) : -1;
}
function Vf(t, n, e) {
  rt.lastIndex = 0;
  var r = rt.exec(n.slice(e, e + 3));
  return r ? (t.L = +r[0], e + r[0].length) : -1;
}
function Wf(t) {
  var n = t.getTimezoneOffset(), e = n > 0 ? "-" : "+", r = $(n) / 60 | 0, i = $(n) % 60;
  return e + vt(r, "0", 2) + vt(i, "0", 2);
}
function Zf(t, n, e) {
  Yo.lastIndex = 0;
  var r = Yo.exec(n.slice(e, e + 1));
  return r ? e + r[0].length : -1;
}
function Xf(t) {
  for (var n = t.length, e = -1; ++e < n; )
    t[e][0] = this(t[e][0]);
  return function(r) {
    for (var i = 0, a = t[i]; !a[1](r); )
      a = t[++i];
    return a[0](r);
  };
}
d.locale = function(t) {
  return {
    numberFormat: Lf(t),
    timeFormat: Rf(t)
  };
};
var lc = d.locale({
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
d.format = lc.numberFormat;
d.geo = {};
function Vi() {
}
Vi.prototype = {
  s: 0,
  t: 0,
  add: function(t) {
    Vo(t, this.t, Te), Vo(Te.s, this.s, this), this.s ? this.t += Te.t : this.s = Te.t;
  },
  reset: function() {
    this.s = this.t = 0;
  },
  valueOf: function() {
    return this.s;
  }
};
var Te = new Vi();
function Vo(t, n, e) {
  var r = e.s = t + n, i = r - t, a = r - i;
  e.t = t - a + (n - i);
}
d.geo.stream = function(t, n) {
  t && Wo.hasOwnProperty(t.type) ? Wo[t.type](t, n) : hr(t, n);
};
function hr(t, n) {
  t && Zo.hasOwnProperty(t.type) && Zo[t.type](t, n);
}
var Wo = {
  Feature: function(t, n) {
    hr(t.geometry, n);
  },
  FeatureCollection: function(t, n) {
    for (var e = t.features, r = -1, i = e.length; ++r < i; )
      hr(e[r].geometry, n);
  }
}, Zo = {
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
    Ta(t.coordinates, n, 0);
  },
  MultiLineString: function(t, n) {
    for (var e = t.coordinates, r = -1, i = e.length; ++r < i; )
      Ta(e[r], n, 0);
  },
  Polygon: function(t, n) {
    Xo(t.coordinates, n);
  },
  MultiPolygon: function(t, n) {
    for (var e = t.coordinates, r = -1, i = e.length; ++r < i; )
      Xo(e[r], n);
  },
  GeometryCollection: function(t, n) {
    for (var e = t.geometries, r = -1, i = e.length; ++r < i; )
      hr(e[r], n);
  }
};
function Ta(t, n, e) {
  var r = -1, i = t.length - e, a;
  for (n.lineStart(); ++r < i; )
    a = t[r], n.point(a[0], a[1], a[2]);
  n.lineEnd();
}
function Xo(t, n) {
  var e = -1, r = t.length;
  for (n.polygonStart(); ++e < r; )
    Ta(t[e], n, 1);
  n.polygonEnd();
}
d.geo.area = function(t) {
  return gr = 0, d.geo.stream(t, Pt), gr;
};
var gr, En = new Vi(), Pt = {
  sphere: function() {
    gr += 4 * Q;
  },
  point: at,
  lineStart: at,
  lineEnd: at,
  polygonStart: function() {
    En.reset(), Pt.lineStart = Kf;
  },
  polygonEnd: function() {
    var t = 2 * En;
    gr += t < 0 ? 4 * Q + t : t, Pt.lineStart = Pt.lineEnd = Pt.point = at;
  }
};
function Kf() {
  var t, n, e, r, i;
  Pt.point = function(u, o) {
    Pt.point = a, e = (t = u) * Y, r = Math.cos(o = (n = o) * Y / 2 + Q / 4), i = Math.sin(o);
  };
  function a(u, o) {
    u *= Y, o = o * Y / 2 + Q / 4;
    var s = u - e, c = s >= 0 ? 1 : -1, l = c * s, f = Math.cos(o), h = Math.sin(o), g = i * h, v = r * f + g * Math.cos(l), p = g * c * Math.sin(l);
    En.add(Math.atan2(p, v)), e = u, r = f, i = h;
  }
  Pt.lineEnd = function() {
    a(t, n);
  };
}
function Tn(t) {
  var n = t[0], e = t[1], r = Math.cos(e);
  return [r * Math.cos(n), r * Math.sin(n), Math.sin(e)];
}
function qe(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
}
function Bn(t, n) {
  return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
}
function na(t, n) {
  t[0] += n[0], t[1] += n[1], t[2] += n[2];
}
function Ne(t, n) {
  return [t[0] * n, t[1] * n, t[2] * n];
}
function pr(t) {
  var n = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
  t[0] /= n, t[1] /= n, t[2] /= n;
}
function dr(t) {
  return [Math.atan2(t[1], t[0]), gn(t[2])];
}
function Ze(t, n) {
  return $(t[0] - n[0]) < O && $(t[1] - n[1]) < O;
}
d.geo.bounds = /* @__PURE__ */ function() {
  var t, n, e, r, i, a, u, o, s, c, l, f = {
    point: h,
    lineStart: v,
    lineEnd: p,
    polygonStart: function() {
      f.point = M, f.lineStart = m, f.lineEnd = b, s = 0, Pt.polygonStart();
    },
    polygonEnd: function() {
      Pt.polygonEnd(), f.point = h, f.lineStart = v, f.lineEnd = p, En < 0 ? (t = -(e = 180), n = -(r = 90)) : s > O ? r = 90 : s < -O && (n = -90), l[0] = t, l[1] = e;
    }
  };
  function h(y, w) {
    c.push(l = [t = y, e = y]), w < n && (n = w), w > r && (r = w);
  }
  function g(y, w) {
    var S = Tn([y * Y, w * Y]);
    if (o) {
      var z = Bn(o, S), N = [z[1], -z[0], 0], T = Bn(N, z);
      pr(T), T = dr(T);
      var L = y - i, R = L > 0 ? 1 : -1, A = T[0] * nt * R, D = $(L) > 180;
      if (D ^ (R * i < A && A < R * y)) {
        var C = T[1] * nt;
        C > r && (r = C);
      } else if (A = (A + 360) % 360 - 180, D ^ (R * i < A && A < R * y)) {
        var C = -T[1] * nt;
        C < n && (n = C);
      } else
        w < n && (n = w), w > r && (r = w);
      D ? y < i ? _(t, y) > _(t, e) && (e = y) : _(y, e) > _(t, e) && (t = y) : e >= t ? (y < t && (t = y), y > e && (e = y)) : y > i ? _(t, y) > _(t, e) && (e = y) : _(y, e) > _(t, e) && (t = y);
    } else
      h(y, w);
    o = S, i = y;
  }
  function v() {
    f.point = g;
  }
  function p() {
    l[0] = t, l[1] = e, f.point = h, o = null;
  }
  function M(y, w) {
    if (o) {
      var S = y - i;
      s += $(S) > 180 ? S + (S > 0 ? 360 : -360) : S;
    } else
      a = y, u = w;
    Pt.point(y, w), g(y, w);
  }
  function m() {
    Pt.lineStart();
  }
  function b() {
    M(a, u), Pt.lineEnd(), $(s) > O && (t = -(e = 180)), l[0] = t, l[1] = e, o = null;
  }
  function _(y, w) {
    return (w -= y) < 0 ? w + 360 : w;
  }
  function x(y, w) {
    return y[0] - w[0];
  }
  function P(y, w) {
    return w[0] <= w[1] ? w[0] <= y && y <= w[1] : y < w[0] || w[1] < y;
  }
  return function(y) {
    r = e = -(t = n = 1 / 0), c = [], d.geo.stream(y, f);
    var w = c.length;
    if (w) {
      c.sort(x);
      for (var S = 1, z = c[0], N, T = [z]; S < w; ++S)
        N = c[S], P(N[0], z) || P(N[1], z) ? (_(z[0], N[1]) > _(z[0], z[1]) && (z[1] = N[1]), _(N[0], z[1]) > _(z[0], z[1]) && (z[0] = N[0])) : T.push(z = N);
      for (var L = -1 / 0, R, w = T.length - 1, S = 0, z = T[w], N; S <= w; z = N, ++S)
        N = T[S], (R = _(z[1], N[0])) > L && (L = R, t = N[0], e = z[1]);
    }
    return c = l = null, t === 1 / 0 || n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, n], [e, r]];
  };
}();
d.geo.centroid = function(t) {
  ue = Mr = qn = Nn = Zt = pn = dn = Bt = Yn = $n = sn = 0, d.geo.stream(t, Lt);
  var n = Yn, e = $n, r = sn, i = n * n + e * e + r * r;
  return i < or && (n = pn, e = dn, r = Bt, Mr < O && (n = qn, e = Nn, r = Zt), i = n * n + e * e + r * r, i < or) ? [NaN, NaN] : [Math.atan2(e, n) * nt, gn(r / Math.sqrt(i)) * nt];
};
var ue, Mr, qn, Nn, Zt, pn, dn, Bt, Yn, $n, sn, Lt = {
  sphere: at,
  point: Wi,
  lineStart: Ko,
  lineEnd: fc,
  polygonStart: function() {
    Lt.lineStart = Jf;
  },
  polygonEnd: function() {
    Lt.lineStart = Ko;
  }
};
function Wi(t, n) {
  t *= Y;
  var e = Math.cos(n *= Y);
  Me(e * Math.cos(t), e * Math.sin(t), Math.sin(n));
}
function Me(t, n, e) {
  ++ue, qn += (t - qn) / ue, Nn += (n - Nn) / ue, Zt += (e - Zt) / ue;
}
function Ko() {
  var t, n, e;
  Lt.point = function(i, a) {
    i *= Y;
    var u = Math.cos(a *= Y);
    t = u * Math.cos(i), n = u * Math.sin(i), e = Math.sin(a), Lt.point = r, Me(t, n, e);
  };
  function r(i, a) {
    i *= Y;
    var u = Math.cos(a *= Y), o = u * Math.cos(i), s = u * Math.sin(i), c = Math.sin(a), l = Math.atan2(Math.sqrt((l = n * c - e * s) * l + (l = e * o - t * c) * l + (l = t * s - n * o) * l), t * o + n * s + e * c);
    Mr += l, pn += l * (t + (t = o)), dn += l * (n + (n = s)), Bt += l * (e + (e = c)), Me(t, n, e);
  }
}
function fc() {
  Lt.point = Wi;
}
function Jf() {
  var t, n, e, r, i;
  Lt.point = function(u, o) {
    t = u, n = o, Lt.point = a, u *= Y;
    var s = Math.cos(o *= Y);
    e = s * Math.cos(u), r = s * Math.sin(u), i = Math.sin(o), Me(e, r, i);
  }, Lt.lineEnd = function() {
    a(t, n), Lt.lineEnd = fc, Lt.point = Wi;
  };
  function a(u, o) {
    u *= Y;
    var s = Math.cos(o *= Y), c = s * Math.cos(u), l = s * Math.sin(u), f = Math.sin(o), h = r * f - i * l, g = i * c - e * f, v = e * l - r * c, p = Math.sqrt(h * h + g * g + v * v), M = e * c + r * l + i * f, m = p && -Xs(M) / p, b = Math.atan2(p, M);
    Yn += m * h, $n += m * g, sn += m * v, Mr += b, pn += b * (e + (e = c)), dn += b * (r + (r = l)), Bt += b * (i + (i = f)), Me(e, r, i);
  }
}
function hc(t, n) {
  function e(r, i) {
    return r = t(r, i), n(r[0], r[1]);
  }
  return t.invert && n.invert && (e.invert = function(r, i) {
    return r = n.invert(r, i), r && t.invert(r[0], r[1]);
  }), e;
}
function me() {
  return !0;
}
function gc(t, n, e, r, i) {
  var a = [], u = [];
  if (t.forEach(function(p) {
    if (!((M = p.length - 1) <= 0)) {
      var M, m = p[0], b = p[M];
      if (Ze(m, b)) {
        i.lineStart();
        for (var _ = 0; _ < M; ++_)
          i.point((m = p[_])[0], m[1]);
        i.lineEnd();
        return;
      }
      var x = new Le(m, p, null, !0), P = new Le(m, null, x, !1);
      x.o = P, a.push(x), u.push(P), x = new Le(b, p, null, !1), P = new Le(b, null, x, !0), x.o = P, a.push(x), u.push(P);
    }
  }), u.sort(n), Jo(a), Jo(u), !!a.length) {
    for (var o = 0, s = e, c = u.length; o < c; ++o)
      u[o].e = s = !s;
    for (var l = a[0], f, h; ; ) {
      for (var g = l, v = !0; g.v; )
        if ((g = g.n) === l)
          return;
      f = g.z, i.lineStart();
      do {
        if (g.v = g.o.v = !0, g.e) {
          if (v)
            for (var o = 0, c = f.length; o < c; ++o)
              i.point((h = f[o])[0], h[1]);
          else
            r(g.x, g.n.x, 1, i);
          g = g.n;
        } else {
          if (v) {
            f = g.p.z;
            for (var o = f.length - 1; o >= 0; --o)
              i.point((h = f[o])[0], h[1]);
          } else
            r(g.x, g.p.x, -1, i);
          g = g.p;
        }
        g = g.o, f = g.z, v = !v;
      } while (!g.v);
      i.lineEnd();
    }
  }
}
function Jo(t) {
  if (n = t.length) {
    for (var n, e = 0, r = t[0], i; ++e < n; )
      r.n = i = t[e], i.p = r, r = i;
    r.n = i = t[0], i.p = r;
  }
}
function Le(t, n, e, r) {
  this.x = t, this.z = n, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function pc(t, n, e, r) {
  return function(i, a) {
    var u = n(a), o = i.invert(r[0], r[1]), s = {
      point: c,
      lineStart: f,
      lineEnd: h,
      polygonStart: function() {
        s.point = _, s.lineStart = x, s.lineEnd = P, g = [], m = [];
      },
      polygonEnd: function() {
        s.point = c, s.lineStart = f, s.lineEnd = h, g = d.merge(g);
        var y = ih(o, m);
        g.length ? (M || (a.polygonStart(), M = !0), gc(g, nh, y, e, a)) : y && (M || (a.polygonStart(), M = !0), a.lineStart(), e(null, null, 1, a), a.lineEnd()), M && (a.polygonEnd(), M = !1), g = m = null;
      },
      sphere: function() {
        a.polygonStart(), a.lineStart(), e(null, null, 1, a), a.lineEnd(), a.polygonEnd();
      }
    };
    function c(y, w) {
      var S = i(y, w);
      t(y = S[0], w = S[1]) && a.point(y, w);
    }
    function l(y, w) {
      var S = i(y, w);
      u.point(S[0], S[1]);
    }
    function f() {
      s.point = l, u.lineStart();
    }
    function h() {
      s.point = c, u.lineEnd();
    }
    var g, v = dc(), p = n(v), M = !1, m, b;
    function _(y, w) {
      b.push([y, w]);
      var S = i(y, w);
      p.point(S[0], S[1]);
    }
    function x() {
      p.lineStart(), b = [];
    }
    function P() {
      _(b[0][0], b[0][1]), p.lineEnd();
      var y = p.clean(), w = v.buffer(), S, z = w.length;
      if (b.pop(), m.push(b), b = null, !!z) {
        if (y & 1) {
          S = w[0];
          var z = S.length - 1, N = -1, T;
          if (z > 0) {
            for (M || (a.polygonStart(), M = !0), a.lineStart(); ++N < z; )
              a.point((T = S[N])[0], T[1]);
            a.lineEnd();
          }
          return;
        }
        z > 1 && y & 2 && w.push(w.pop().concat(w.shift())), g.push(w.filter(th));
      }
    }
    return s;
  };
}
function th(t) {
  return t.length > 1;
}
function dc() {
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
function nh(t, n) {
  return ((t = t.x)[0] < 0 ? t[1] - et - O : et - t[1]) - ((n = n.x)[0] < 0 ? n[1] - et - O : et - n[1]);
}
var tu = pc(me, eh, ah, [-Q, -Q / 2]);
function eh(t) {
  var n = NaN, e = NaN, r = NaN, i;
  return {
    lineStart: function() {
      t.lineStart(), i = 1;
    },
    point: function(a, u) {
      var o = a > 0 ? Q : -Q, s = $(a - n);
      $(s - Q) < O ? (t.point(n, e = (e + u) / 2 > 0 ? et : -et), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), t.point(a, e), i = 0) : r !== o && s >= Q && ($(n - r) < O && (n -= r * O), $(a - o) < O && (a -= o * O), e = rh(n, e, a, u), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), i = 0), t.point(n = a, e = u), r = o;
    },
    lineEnd: function() {
      t.lineEnd(), n = e = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function rh(t, n, e, r) {
  var i, a, u = Math.sin(t - e);
  return $(u) > O ? Math.atan((Math.sin(n) * (a = Math.cos(r)) * Math.sin(e) - Math.sin(r) * (i = Math.cos(n)) * Math.sin(t)) / (i * a * u)) : (n + r) / 2;
}
function ah(t, n, e, r) {
  var i;
  if (t == null)
    i = e * et, r.point(-Q, i), r.point(0, i), r.point(Q, i), r.point(Q, 0), r.point(Q, -i), r.point(0, -i), r.point(-Q, -i), r.point(-Q, 0), r.point(-Q, i);
  else if ($(t[0] - n[0]) > O) {
    var a = t[0] < n[0] ? Q : -Q;
    i = e * a / 2, r.point(-a, i), r.point(0, i), r.point(a, i);
  } else
    r.point(n[0], n[1]);
}
function ih(t, n) {
  var e = t[0], r = t[1], i = [Math.sin(e), -Math.cos(e), 0], a = 0, u = 0;
  En.reset();
  for (var o = 0, s = n.length; o < s; ++o) {
    var c = n[o], l = c.length;
    if (l)
      for (var f = c[0], h = f[0], g = f[1] / 2 + Q / 4, v = Math.sin(g), p = Math.cos(g), M = 1; ; ) {
        M === l && (M = 0), t = c[M];
        var m = t[0], b = t[1] / 2 + Q / 4, _ = Math.sin(b), x = Math.cos(b), P = m - h, y = P >= 0 ? 1 : -1, w = y * P, S = w > Q, z = v * _;
        if (En.add(Math.atan2(z * y * Math.sin(w), p * x + z * Math.cos(w))), a += S ? P + y * zt : P, S ^ h >= e ^ m >= e) {
          var N = Bn(Tn(f), Tn(t));
          pr(N);
          var T = Bn(i, N);
          pr(T);
          var L = (S ^ P >= 0 ? -1 : 1) * gn(T[2]);
          (r > L || r === L && (N[0] || N[1])) && (u += S ^ P >= 0 ? 1 : -1);
        }
        if (!M++)
          break;
        h = m, v = _, p = x, f = t;
      }
  }
  return (a < -O || a < O && En < -O) ^ u & 1;
}
function oh(t) {
  var n = Math.cos(t), e = n > 0, r = $(n) > O, i = La(t, 6 * Y);
  return pc(a, u, i, e ? [0, -t] : [-Q, t - Q]);
  function a(c, l) {
    return Math.cos(c) * Math.cos(l) > n;
  }
  function u(c) {
    var l, f, h, g, v;
    return {
      lineStart: function() {
        g = h = !1, v = 1;
      },
      point: function(p, M) {
        var m = [p, M], b, _ = a(p, M), x = e ? _ ? 0 : s(p, M) : _ ? s(p + (p < 0 ? Q : -Q), M) : 0;
        if (!l && (g = h = _) && c.lineStart(), _ !== h && (b = o(l, m), (Ze(l, b) || Ze(m, b)) && (m[0] += O, m[1] += O, _ = a(m[0], m[1]))), _ !== h)
          v = 0, _ ? (c.lineStart(), b = o(m, l), c.point(b[0], b[1])) : (b = o(l, m), c.point(b[0], b[1]), c.lineEnd()), l = b;
        else if (r && l && e ^ _) {
          var P;
          !(x & f) && (P = o(m, l, !0)) && (v = 0, e ? (c.lineStart(), c.point(P[0][0], P[0][1]), c.point(P[1][0], P[1][1]), c.lineEnd()) : (c.point(P[1][0], P[1][1]), c.lineEnd(), c.lineStart(), c.point(P[0][0], P[0][1])));
        }
        _ && (!l || !Ze(l, m)) && c.point(m[0], m[1]), l = m, h = _, f = x;
      },
      lineEnd: function() {
        h && c.lineEnd(), l = null;
      },
      clean: function() {
        return v | (g && h) << 1;
      }
    };
  }
  function o(c, l, f) {
    var h = Tn(c), g = Tn(l), v = [1, 0, 0], p = Bn(h, g), M = qe(p, p), m = p[0], b = M - m * m;
    if (!b)
      return !f && c;
    var _ = n * M / b, x = -n * m / b, P = Bn(v, p), y = Ne(v, _), w = Ne(p, x);
    na(y, w);
    var S = P, z = qe(y, S), N = qe(S, S), T = z * z - N * (qe(y, y) - 1);
    if (!(T < 0)) {
      var L = Math.sqrt(T), R = Ne(S, (-z - L) / N);
      if (na(R, y), R = dr(R), !f)
        return R;
      var A = c[0], D = l[0], C = c[1], q = l[1], I;
      D < A && (I = A, A = D, D = I);
      var F = D - A, H = $(F - Q) < O, B = H || F < O;
      if (!H && q < C && (I = C, C = q, q = I), B ? H ? C + q > 0 ^ R[1] < ($(R[0] - A) < O ? C : q) : C <= R[1] && R[1] <= q : F > Q ^ (A <= R[0] && R[0] <= D)) {
        var Z = Ne(S, (-z + L) / N);
        return na(Z, y), [R, dr(Z)];
      }
    }
  }
  function s(c, l) {
    var f = e ? t : Q - t, h = 0;
    return c < -f ? h |= 1 : c > f && (h |= 2), l < -f ? h |= 4 : l > f && (h |= 8), h;
  }
}
function Mc(t, n, e, r) {
  return function(i) {
    var a = i.a, u = i.b, o = a.x, s = a.y, c = u.x, l = u.y, f = 0, h = 1, g = c - o, v = l - s, p;
    if (p = t - o, !(!g && p > 0)) {
      if (p /= g, g < 0) {
        if (p < f)
          return;
        p < h && (h = p);
      } else if (g > 0) {
        if (p > h)
          return;
        p > f && (f = p);
      }
      if (p = e - o, !(!g && p < 0)) {
        if (p /= g, g < 0) {
          if (p > h)
            return;
          p > f && (f = p);
        } else if (g > 0) {
          if (p < f)
            return;
          p < h && (h = p);
        }
        if (p = n - s, !(!v && p > 0)) {
          if (p /= v, v < 0) {
            if (p < f)
              return;
            p < h && (h = p);
          } else if (v > 0) {
            if (p > h)
              return;
            p > f && (f = p);
          }
          if (p = r - s, !(!v && p < 0)) {
            if (p /= v, v < 0) {
              if (p > h)
                return;
              p > f && (f = p);
            } else if (v > 0) {
              if (p < f)
                return;
              p < h && (h = p);
            }
            return f > 0 && (i.a = {
              x: o + f * g,
              y: s + f * v
            }), h < 1 && (i.b = {
              x: o + h * g,
              y: s + h * v
            }), i;
          }
        }
      }
    }
  };
}
var De = 1e9;
d.geo.clipExtent = function() {
  var t, n, e, r, i, a, u = {
    stream: function(o) {
      return i && (i.valid = !1), i = a(o), i.valid = !0, i;
    },
    extent: function(o) {
      return arguments.length ? (a = vc(t = +o[0][0], n = +o[0][1], e = +o[1][0], r = +o[1][1]), i && (i.valid = !1, i = null), u) : [[t, n], [e, r]];
    }
  };
  return u.extent([[0, 0], [960, 500]]);
};
function vc(t, n, e, r) {
  return function(o) {
    var s = o, c = dc(), l = Mc(t, n, e, r), f, h, g, v = {
      point: b,
      lineStart: T,
      lineEnd: L,
      polygonStart: function() {
        o = c, f = [], h = [], N = !0;
      },
      polygonEnd: function() {
        o = s, f = d.merge(f);
        var A = p([t, r]), D = N && A, C = f.length;
        (D || C) && (o.polygonStart(), D && (o.lineStart(), M(null, null, 1, o), o.lineEnd()), C && gc(f, a, A, M, o), o.polygonEnd()), f = h = g = null;
      }
    };
    function p(A) {
      for (var D = 0, C = h.length, q = A[1], I = 0; I < C; ++I)
        for (var F = 1, H = h[I], B = H.length, Z = H[0], K; F < B; ++F)
          K = H[F], Z[1] <= q ? K[1] > q && Ea(Z, K, A) > 0 && ++D : K[1] <= q && Ea(Z, K, A) < 0 && --D, Z = K;
      return D !== 0;
    }
    function M(A, D, C, q) {
      var I = 0, F = 0;
      if (A == null || (I = i(A, C)) !== (F = i(D, C)) || u(A, D) < 0 ^ C > 0)
        do
          q.point(I === 0 || I === 3 ? t : e, I > 1 ? r : n);
        while ((I = (I + C + 4) % 4) !== F);
      else
        q.point(D[0], D[1]);
    }
    function m(A, D) {
      return t <= A && A <= e && n <= D && D <= r;
    }
    function b(A, D) {
      m(A, D) && o.point(A, D);
    }
    var _, x, P, y, w, S, z, N;
    function T() {
      v.point = R, h && h.push(g = []), z = !0, S = !1, y = w = NaN;
    }
    function L() {
      f && (R(_, x), P && S && c.rejoin(), f.push(c.buffer())), v.point = b, S && o.lineEnd();
    }
    function R(A, D) {
      A = Math.max(-De, Math.min(De, A)), D = Math.max(-De, Math.min(De, D));
      var C = m(A, D);
      if (h && g.push([A, D]), z)
        _ = A, x = D, P = C, z = !1, C && (o.lineStart(), o.point(A, D));
      else if (C && S)
        o.point(A, D);
      else {
        var q = {
          a: {
            x: y,
            y: w
          },
          b: {
            x: A,
            y: D
          }
        };
        l(q) ? (S || (o.lineStart(), o.point(q.a.x, q.a.y)), o.point(q.b.x, q.b.y), C || o.lineEnd(), N = !1) : C && (o.lineStart(), o.point(A, D), N = !1);
      }
      y = A, w = D, S = C;
    }
    return v;
  };
  function i(o, s) {
    return $(o[0] - t) < O ? s > 0 ? 0 : 3 : $(o[0] - e) < O ? s > 0 ? 2 : 1 : $(o[1] - n) < O ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
  }
  function a(o, s) {
    return u(o.x, s.x);
  }
  function u(o, s) {
    var c = i(o, 1), l = i(s, 1);
    return c !== l ? c - l : c === 0 ? s[1] - o[1] : c === 1 ? o[0] - s[0] : c === 2 ? o[1] - s[1] : s[0] - o[0];
  }
}
function Zi(t) {
  var n = 0, e = Q / 3, r = Xi(t), i = r(n, e);
  return i.parallels = function(a) {
    return arguments.length ? r(n = a[0] * Q / 180, e = a[1] * Q / 180) : [n / Q * 180, e / Q * 180];
  }, i;
}
function nu(t, n) {
  var e = Math.sin(t), r = (e + Math.sin(n)) / 2, i = 1 + e * (2 * r - e), a = Math.sqrt(i) / r;
  function u(o, s) {
    var c = Math.sqrt(i - 2 * r * Math.sin(s)) / r;
    return [c * Math.sin(o *= r), a - c * Math.cos(o)];
  }
  return u.invert = function(o, s) {
    var c = a - s;
    return [Math.atan2(o, c) / r, gn((i - (o * o + c * c) * r * r) / (2 * r))];
  }, u;
}
(d.geo.conicEqualArea = function() {
  return Zi(nu);
}).raw = nu;
d.geo.albers = function() {
  return d.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
};
d.geo.albersUsa = function() {
  var t = d.geo.albers(), n = d.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), e = d.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, i = {
    point: function(c, l) {
      r = [c, l];
    }
  }, a, u, o;
  function s(c) {
    var l = c[0], f = c[1];
    return r = null, a(l, f), r || (u(l, f), r) || o(l, f), r;
  }
  return s.invert = function(c) {
    var l = t.scale(), f = t.translate(), h = (c[0] - f[0]) / l, g = (c[1] - f[1]) / l;
    return (g >= 0.12 && g < 0.234 && h >= -0.425 && h < -0.214 ? n : g >= 0.166 && g < 0.234 && h >= -0.214 && h < -0.115 ? e : t).invert(c);
  }, s.stream = function(c) {
    var l = t.stream(c), f = n.stream(c), h = e.stream(c);
    return {
      point: function(g, v) {
        l.point(g, v), f.point(g, v), h.point(g, v);
      },
      sphere: function() {
        l.sphere(), f.sphere(), h.sphere();
      },
      lineStart: function() {
        l.lineStart(), f.lineStart(), h.lineStart();
      },
      lineEnd: function() {
        l.lineEnd(), f.lineEnd(), h.lineEnd();
      },
      polygonStart: function() {
        l.polygonStart(), f.polygonStart(), h.polygonStart();
      },
      polygonEnd: function() {
        l.polygonEnd(), f.polygonEnd(), h.polygonEnd();
      }
    };
  }, s.precision = function(c) {
    return arguments.length ? (t.precision(c), n.precision(c), e.precision(c), s) : t.precision();
  }, s.scale = function(c) {
    return arguments.length ? (t.scale(c), n.scale(c * 0.35), e.scale(c), s.translate(t.translate())) : t.scale();
  }, s.translate = function(c) {
    if (!arguments.length)
      return t.translate();
    var l = t.scale(), f = +c[0], h = +c[1];
    return a = t.translate(c).clipExtent([[f - 0.455 * l, h - 0.238 * l], [f + 0.455 * l, h + 0.238 * l]]).stream(i).point, u = n.translate([f - 0.307 * l, h + 0.201 * l]).clipExtent([[f - 0.425 * l + O, h + 0.12 * l + O], [f - 0.214 * l - O, h + 0.234 * l - O]]).stream(i).point, o = e.translate([f - 0.205 * l, h + 0.212 * l]).clipExtent([[f - 0.214 * l + O, h + 0.166 * l + O], [f - 0.115 * l - O, h + 0.234 * l - O]]).stream(i).point, s;
  }, s.scale(1070);
};
var qa, Na, cn = {
  point: at,
  lineStart: at,
  lineEnd: at,
  polygonStart: function() {
    Na = 0, cn.lineStart = uh;
  },
  polygonEnd: function() {
    cn.lineStart = cn.lineEnd = cn.point = at, qa += $(Na / 2);
  }
};
function uh() {
  var t, n, e, r;
  cn.point = function(a, u) {
    cn.point = i, t = e = a, n = r = u;
  };
  function i(a, u) {
    Na += r * a - e * u, e = a, r = u;
  }
  cn.lineEnd = function() {
    i(t, n);
  };
}
var vr, mr, yr, _r, sh = {
  point: ch,
  lineStart: at,
  lineEnd: at,
  polygonStart: at,
  polygonEnd: at
};
function ch(t, n) {
  t < vr && (vr = t), t > yr && (yr = t), n < mr && (mr = n), n > _r && (_r = n);
}
function lh() {
  var t = eu(4.5), n = [], e = {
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
      return t = eu(s), e;
    },
    result: function() {
      if (n.length) {
        var s = n.join("");
        return n = [], s;
      }
    }
  };
  function r(s, c) {
    n.push("M", s, ",", c, t);
  }
  function i(s, c) {
    n.push("M", s, ",", c), e.point = a;
  }
  function a(s, c) {
    n.push("L", s, ",", c);
  }
  function u() {
    e.point = r;
  }
  function o() {
    n.push("Z");
  }
  return e;
}
function eu(t) {
  return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
}
var Rt = {
  point: Ln,
  lineStart: ru,
  lineEnd: au,
  polygonStart: function() {
    Rt.lineStart = fh;
  },
  polygonEnd: function() {
    Rt.point = Ln, Rt.lineStart = ru, Rt.lineEnd = au;
  }
};
function Ln(t, n) {
  qn += t, Nn += n, ++Zt;
}
function ru() {
  var t, n;
  Rt.point = function(r, i) {
    Rt.point = e, Ln(t = r, n = i);
  };
  function e(r, i) {
    var a = r - t, u = i - n, o = Math.sqrt(a * a + u * u);
    pn += o * (t + r) / 2, dn += o * (n + i) / 2, Bt += o, Ln(t = r, n = i);
  }
}
function au() {
  Rt.point = Ln;
}
function fh() {
  var t, n, e, r;
  Rt.point = function(a, u) {
    Rt.point = i, Ln(t = e = a, n = r = u);
  };
  function i(a, u) {
    var o = a - e, s = u - r, c = Math.sqrt(o * o + s * s);
    pn += c * (e + a) / 2, dn += c * (r + u) / 2, Bt += c, c = r * a - e * u, Yn += c * (e + a), $n += c * (r + u), sn += c * 3, Ln(e = a, r = u);
  }
  Rt.lineEnd = function() {
    i(t, n);
  };
}
function hh(t) {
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
  function r(s, c) {
    t.moveTo(s + n, c), t.arc(s, c, n, 0, zt);
  }
  function i(s, c) {
    t.moveTo(s, c), e.point = a;
  }
  function a(s, c) {
    t.lineTo(s, c);
  }
  function u() {
    e.point = r;
  }
  function o() {
    t.closePath();
  }
  return e;
}
function mc(t) {
  var n = 0.5, e = Math.cos(30 * Y), r = 16;
  function i(s) {
    return (r ? u : a)(s);
  }
  function a(s) {
    return _c(s, function(c, l) {
      c = t(c, l), s.point(c[0], c[1]);
    });
  }
  function u(s) {
    var c, l, f, h, g, v, p, M, m, b, _, x, P = {
      point: y,
      lineStart: w,
      lineEnd: z,
      polygonStart: function() {
        s.polygonStart(), P.lineStart = N;
      },
      polygonEnd: function() {
        s.polygonEnd(), P.lineStart = w;
      }
    };
    function y(R, A) {
      R = t(R, A), s.point(R[0], R[1]);
    }
    function w() {
      M = NaN, P.point = S, s.lineStart();
    }
    function S(R, A) {
      var D = Tn([R, A]), C = t(R, A);
      o(M, m, p, b, _, x, M = C[0], m = C[1], p = R, b = D[0], _ = D[1], x = D[2], r, s), s.point(M, m);
    }
    function z() {
      P.point = y, s.lineEnd();
    }
    function N() {
      w(), P.point = T, P.lineEnd = L;
    }
    function T(R, A) {
      S(c = R, A), l = M, f = m, h = b, g = _, v = x, P.point = S;
    }
    function L() {
      o(M, m, p, b, _, x, l, f, c, h, g, v, r, s), P.lineEnd = z, z();
    }
    return P;
  }
  function o(s, c, l, f, h, g, v, p, M, m, b, _, x, P) {
    var y = v - s, w = p - c, S = y * y + w * w;
    if (S > 4 * n && x--) {
      var z = f + m, N = h + b, T = g + _, L = Math.sqrt(z * z + N * N + T * T), R = Math.asin(T /= L), A = $($(T) - 1) < O || $(l - M) < O ? (l + M) / 2 : Math.atan2(N, z), D = t(A, R), C = D[0], q = D[1], I = C - s, F = q - c, H = w * I - y * F;
      (H * H / S > n || $((y * I + w * F) / S - 0.5) > 0.3 || f * m + h * b + g * _ < e) && (o(s, c, l, f, h, g, C, q, A, z /= L, N /= L, T, x, P), P.point(C, q), o(C, q, A, z, N, T, v, p, M, m, b, _, x, P));
    }
  }
  return i.precision = function(s) {
    return arguments.length ? (r = (n = s * s) > 0 && 16, i) : Math.sqrt(n);
  }, i;
}
d.geo.path = function() {
  var t = 4.5, n, e, r, i, a;
  function u(s) {
    return s && (typeof t == "function" && i.pointRadius(+t.apply(this, arguments)), (!a || !a.valid) && (a = r(i)), d.geo.stream(s, a)), i.result();
  }
  u.area = function(s) {
    return qa = 0, d.geo.stream(s, r(cn)), qa;
  }, u.centroid = function(s) {
    return qn = Nn = Zt = pn = dn = Bt = Yn = $n = sn = 0, d.geo.stream(s, r(Rt)), sn ? [Yn / sn, $n / sn] : Bt ? [pn / Bt, dn / Bt] : Zt ? [qn / Zt, Nn / Zt] : [NaN, NaN];
  }, u.bounds = function(s) {
    return yr = _r = -(vr = mr = 1 / 0), d.geo.stream(s, r(sh)), [[vr, mr], [yr, _r]];
  }, u.projection = function(s) {
    return arguments.length ? (r = (n = s) ? s.stream || gh(s) : ot, o()) : n;
  }, u.context = function(s) {
    return arguments.length ? (i = (e = s) == null ? new lh() : new hh(s), typeof t != "function" && i.pointRadius(t), o()) : e;
  }, u.pointRadius = function(s) {
    return arguments.length ? (t = typeof s == "function" ? s : (i.pointRadius(+s), +s), u) : t;
  };
  function o() {
    return a = null, u;
  }
  return u.projection(d.geo.albersUsa()).context(null);
};
function gh(t) {
  var n = mc(function(e, r) {
    return t([e * nt, r * nt]);
  });
  return function(e) {
    return wc(n(e));
  };
}
d.geo.transform = function(t) {
  return {
    stream: function(n) {
      var e = new yc(n);
      for (var r in t)
        e[r] = t[r];
      return e;
    }
  };
};
function yc(t) {
  this.stream = t;
}
yc.prototype = {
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
function _c(t, n) {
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
d.geo.projection = _n;
d.geo.projectionMutator = Xi;
function _n(t) {
  return Xi(function() {
    return t;
  })();
}
function Xi(t) {
  var n, e, r, i = mc(function(S, z) {
    return S = n(S, z), [S[0] * a + g, v - S[1] * a];
  }), a = 150, u = 480, o = 250, s = 0, c = 0, l = 0, f = 0, h = 0, g, v, p = tu, M = ot, m = null, b = null, _;
  function x(S) {
    return S = r(S[0] * Y, S[1] * Y), [S[0] * a + g, v - S[1] * a];
  }
  function P(S) {
    return S = r.invert((S[0] - g) / a, (v - S[1]) / a), S && [S[0] * nt, S[1] * nt];
  }
  x.stream = function(S) {
    return _ && (_.valid = !1), _ = wc(p(e, i(M(S)))), _.valid = !0, _;
  }, x.clipAngle = function(S) {
    return arguments.length ? (p = S == null ? (m = S, tu) : oh((m = +S) * Y), w()) : m;
  }, x.clipExtent = function(S) {
    return arguments.length ? (b = S, M = S ? vc(S[0][0], S[0][1], S[1][0], S[1][1]) : ot, w()) : b;
  }, x.scale = function(S) {
    return arguments.length ? (a = +S, y()) : a;
  }, x.translate = function(S) {
    return arguments.length ? (u = +S[0], o = +S[1], y()) : [u, o];
  }, x.center = function(S) {
    return arguments.length ? (s = S[0] % 360 * Y, c = S[1] % 360 * Y, y()) : [s * nt, c * nt];
  }, x.rotate = function(S) {
    return arguments.length ? (l = S[0] % 360 * Y, f = S[1] % 360 * Y, h = S.length > 2 ? S[2] % 360 * Y : 0, y()) : [l * nt, f * nt, h * nt];
  }, d.rebind(x, i, "precision");
  function y() {
    r = hc(e = Ki(l, f, h), n);
    var S = n(s, c);
    return g = u - S[0] * a, v = o + S[1] * a, w();
  }
  function w() {
    return _ && (_.valid = !1, _ = null), x;
  }
  return function() {
    return n = t.apply(this, arguments), x.invert = n.invert && P, y();
  };
}
function wc(t) {
  return _c(t, function(n, e) {
    t.point(n * Y, e * Y);
  });
}
function fe(t, n) {
  return [t, n];
}
(d.geo.equirectangular = function() {
  return _n(fe);
}).raw = fe.invert = fe;
d.geo.rotation = function(t) {
  t = Ki(t[0] % 360 * Y, t[1] * Y, t.length > 2 ? t[2] * Y : 0);
  function n(e) {
    return e = t(e[0] * Y, e[1] * Y), e[0] *= nt, e[1] *= nt, e;
  }
  return n.invert = function(e) {
    return e = t.invert(e[0] * Y, e[1] * Y), e[0] *= nt, e[1] *= nt, e;
  }, n;
};
function bc(t, n) {
  return [t > Q ? t - zt : t < -Q ? t + zt : t, n];
}
bc.invert = fe;
function Ki(t, n, e) {
  return t ? n || e ? hc(ou(t), uu(n, e)) : ou(t) : n || e ? uu(n, e) : bc;
}
function iu(t) {
  return function(n, e) {
    return n += t, [n > Q ? n - zt : n < -Q ? n + zt : n, e];
  };
}
function ou(t) {
  var n = iu(t);
  return n.invert = iu(-t), n;
}
function uu(t, n) {
  var e = Math.cos(t), r = Math.sin(t), i = Math.cos(n), a = Math.sin(n);
  function u(o, s) {
    var c = Math.cos(s), l = Math.cos(o) * c, f = Math.sin(o) * c, h = Math.sin(s), g = h * e + l * r;
    return [Math.atan2(f * i - g * a, l * e - h * r), gn(g * i + f * a)];
  }
  return u.invert = function(o, s) {
    var c = Math.cos(s), l = Math.cos(o) * c, f = Math.sin(o) * c, h = Math.sin(s), g = h * i - f * a;
    return [Math.atan2(f * i + h * a, l * e + g * r), gn(g * e - l * r)];
  }, u;
}
d.geo.circle = function() {
  var t = [0, 0], n, e = 6, r;
  function i() {
    var a = typeof t == "function" ? t.apply(this, arguments) : t, u = Ki(-a[0] * Y, -a[1] * Y, 0).invert, o = [];
    return r(null, null, 1, {
      point: function(s, c) {
        o.push(s = u(s, c)), s[0] *= nt, s[1] *= nt;
      }
    }), {
      type: "Polygon",
      coordinates: [o]
    };
  }
  return i.origin = function(a) {
    return arguments.length ? (t = a, i) : t;
  }, i.angle = function(a) {
    return arguments.length ? (r = La((n = +a) * Y, e * Y), i) : n;
  }, i.precision = function(a) {
    return arguments.length ? (r = La(n * Y, (e = +a) * Y), i) : e;
  }, i.angle(90);
};
function La(t, n) {
  var e = Math.cos(t), r = Math.sin(t);
  return function(i, a, u, o) {
    var s = u * n;
    i != null ? (i = su(e, i), a = su(e, a), (u > 0 ? i < a : i > a) && (i += u * zt)) : (i = t + u * zt, a = t - 0.5 * s);
    for (var c, l = i; u > 0 ? l > a : l < a; l -= s)
      o.point((c = dr([e, -r * Math.cos(l), -r * Math.sin(l)]))[0], c[1]);
  };
}
function su(t, n) {
  var e = Tn(n);
  e[0] -= t, pr(e);
  var r = Xs(-e[1]);
  return ((-e[2] < 0 ? -r : r) + 2 * Math.PI - O) % (2 * Math.PI);
}
d.geo.distance = function(t, n) {
  var e = (n[0] - t[0]) * Y, r = t[1] * Y, i = n[1] * Y, a = Math.sin(e), u = Math.cos(e), o = Math.sin(r), s = Math.cos(r), c = Math.sin(i), l = Math.cos(i), f;
  return Math.atan2(Math.sqrt((f = l * a) * f + (f = s * c - o * l * u) * f), o * c + s * l * u);
};
d.geo.graticule = function() {
  var t, n, e, r, i, a, u, o, s = 10, c = s, l = 90, f = 360, h, g, v, p, M = 2.5;
  function m() {
    return {
      type: "MultiLineString",
      coordinates: b()
    };
  }
  function b() {
    return d.range(Math.ceil(r / l) * l, e, l).map(v).concat(d.range(Math.ceil(o / f) * f, u, f).map(p)).concat(d.range(Math.ceil(n / s) * s, t, s).filter(function(_) {
      return $(_ % l) > O;
    }).map(h)).concat(d.range(Math.ceil(a / c) * c, i, c).filter(function(_) {
      return $(_ % f) > O;
    }).map(g));
  }
  return m.lines = function() {
    return b().map(function(_) {
      return {
        type: "LineString",
        coordinates: _
      };
    });
  }, m.outline = function() {
    return {
      type: "Polygon",
      coordinates: [v(r).concat(p(u).slice(1), v(e).reverse().slice(1), p(o).reverse().slice(1))]
    };
  }, m.extent = function(_) {
    return arguments.length ? m.majorExtent(_).minorExtent(_) : m.minorExtent();
  }, m.majorExtent = function(_) {
    return arguments.length ? (r = +_[0][0], e = +_[1][0], o = +_[0][1], u = +_[1][1], r > e && (_ = r, r = e, e = _), o > u && (_ = o, o = u, u = _), m.precision(M)) : [[r, o], [e, u]];
  }, m.minorExtent = function(_) {
    return arguments.length ? (n = +_[0][0], t = +_[1][0], a = +_[0][1], i = +_[1][1], n > t && (_ = n, n = t, t = _), a > i && (_ = a, a = i, i = _), m.precision(M)) : [[n, a], [t, i]];
  }, m.step = function(_) {
    return arguments.length ? m.majorStep(_).minorStep(_) : m.minorStep();
  }, m.majorStep = function(_) {
    return arguments.length ? (l = +_[0], f = +_[1], m) : [l, f];
  }, m.minorStep = function(_) {
    return arguments.length ? (s = +_[0], c = +_[1], m) : [s, c];
  }, m.precision = function(_) {
    return arguments.length ? (M = +_, h = cu(a, i, 90), g = lu(n, t, M), v = cu(o, u, 90), p = lu(r, e, M), m) : M;
  }, m.majorExtent([[-180, -90 + O], [180, 90 - O]]).minorExtent([[-180, -80 - O], [180, 80 + O]]);
};
function cu(t, n, e) {
  var r = d.range(t, n - O, e).concat(n);
  return function(i) {
    return r.map(function(a) {
      return [i, a];
    });
  };
}
function lu(t, n, e) {
  var r = d.range(t, n - O, e).concat(n);
  return function(i) {
    return r.map(function(a) {
      return [a, i];
    });
  };
}
function Ji(t) {
  return t.source;
}
function to(t) {
  return t.target;
}
d.geo.greatArc = function() {
  var t = Ji, n, e = to, r;
  function i() {
    return {
      type: "LineString",
      coordinates: [n || t.apply(this, arguments), r || e.apply(this, arguments)]
    };
  }
  return i.distance = function() {
    return d.geo.distance(n || t.apply(this, arguments), r || e.apply(this, arguments));
  }, i.source = function(a) {
    return arguments.length ? (t = a, n = typeof a == "function" ? null : a, i) : t;
  }, i.target = function(a) {
    return arguments.length ? (e = a, r = typeof a == "function" ? null : a, i) : e;
  }, i.precision = function() {
    return arguments.length ? i : 0;
  }, i;
};
d.geo.interpolate = function(t, n) {
  return ph(t[0] * Y, t[1] * Y, n[0] * Y, n[1] * Y);
};
function ph(t, n, e, r) {
  var i = Math.cos(n), a = Math.sin(n), u = Math.cos(r), o = Math.sin(r), s = i * Math.cos(t), c = i * Math.sin(t), l = u * Math.cos(e), f = u * Math.sin(e), h = 2 * Math.asin(Math.sqrt(Fo(r - n) + i * u * Fo(e - t))), g = 1 / Math.sin(h), v = h ? function(p) {
    var M = Math.sin(p *= h) * g, m = Math.sin(h - p) * g, b = m * s + M * l, _ = m * c + M * f, x = m * a + M * o;
    return [Math.atan2(_, b) * nt, Math.atan2(x, Math.sqrt(b * b + _ * _)) * nt];
  } : function() {
    return [t * nt, n * nt];
  };
  return v.distance = h, v;
}
d.geo.length = function(t) {
  return Da = 0, d.geo.stream(t, jn), Da;
};
var Da, jn = {
  sphere: at,
  point: at,
  lineStart: dh,
  lineEnd: at,
  polygonStart: at,
  polygonEnd: at
};
function dh() {
  var t, n, e;
  jn.point = function(i, a) {
    t = i * Y, n = Math.sin(a *= Y), e = Math.cos(a), jn.point = r;
  }, jn.lineEnd = function() {
    jn.point = jn.lineEnd = at;
  };
  function r(i, a) {
    var u = Math.sin(a *= Y), o = Math.cos(a), s = $((i *= Y) - t), c = Math.cos(s);
    Da += Math.atan2(Math.sqrt((s = o * Math.sin(s)) * s + (s = e * u - n * o * c) * s), n * u + e * o * c), t = i, n = u, e = o;
  }
}
function ye(t, n) {
  function e(r, i) {
    var a = Math.cos(r), u = Math.cos(i), o = t(a * u);
    return [o * u * Math.sin(r), o * Math.sin(i)];
  }
  return e.invert = function(r, i) {
    var a = Math.sqrt(r * r + i * i), u = n(a), o = Math.sin(u), s = Math.cos(u);
    return [Math.atan2(r * o, a * s), Math.asin(a && i * o / a)];
  }, e;
}
var fu = ye(function(t) {
  return Math.sqrt(2 / (1 + t));
}, function(t) {
  return 2 * Math.asin(t / 2);
});
(d.geo.azimuthalEqualArea = function() {
  return _n(fu);
}).raw = fu;
var hu = ye(function(t) {
  var n = Math.acos(t);
  return n && n / Math.sin(n);
}, ot);
(d.geo.azimuthalEquidistant = function() {
  return _n(hu);
}).raw = hu;
function gu(t, n) {
  var e = Math.cos(t), r = function(o) {
    return Math.tan(Q / 4 + o / 2);
  }, i = t === n ? Math.sin(t) : Math.log(e / Math.cos(n)) / Math.log(r(n) / r(t)), a = e * Math.pow(r(t), i) / i;
  if (!i)
    return wr;
  function u(o, s) {
    a > 0 ? s < -et + O && (s = -et + O) : s > et - O && (s = et - O);
    var c = a / Math.pow(r(s), i);
    return [c * Math.sin(i * o), a - c * Math.cos(i * o)];
  }
  return u.invert = function(o, s) {
    var c = a - s, l = Zs(i) * Math.sqrt(o * o + c * c);
    return [Math.atan2(o, c) / i, 2 * Math.atan(Math.pow(a / l, 1 / i)) - et];
  }, u;
}
(d.geo.conicConformal = function() {
  return Zi(gu);
}).raw = gu;
function pu(t, n) {
  var e = Math.cos(t), r = t === n ? Math.sin(t) : (e - Math.cos(n)) / (n - t), i = e / r + t;
  if ($(r) < O)
    return fe;
  function a(u, o) {
    var s = i - o;
    return [s * Math.sin(r * u), i - s * Math.cos(r * u)];
  }
  return a.invert = function(u, o) {
    var s = i - o;
    return [Math.atan2(u, s) / r, i - Zs(r) * Math.sqrt(u * u + s * s)];
  }, a;
}
(d.geo.conicEquidistant = function() {
  return Zi(pu);
}).raw = pu;
var du = ye(function(t) {
  return 1 / t;
}, Math.atan);
(d.geo.gnomonic = function() {
  return _n(du);
}).raw = du;
function wr(t, n) {
  return [t, Math.log(Math.tan(Q / 4 + n / 2))];
}
wr.invert = function(t, n) {
  return [t, 2 * Math.atan(Math.exp(n)) - et];
};
function xc(t) {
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
        var s = Q * e(), c = r();
        i([[c[0] - s, c[1] - s], [c[0] + s, c[1] + s]]);
      }
    } else
      a && (o = null);
    return o;
  }, n.clipExtent(null);
}
(d.geo.mercator = function() {
  return xc(wr);
}).raw = wr;
var Mu = ye(function() {
  return 1;
}, Math.asin);
(d.geo.orthographic = function() {
  return _n(Mu);
}).raw = Mu;
var vu = ye(function(t) {
  return 1 / (1 + t);
}, function(t) {
  return 2 * Math.atan(t);
});
(d.geo.stereographic = function() {
  return _n(vu);
}).raw = vu;
function Ca(t, n) {
  return [Math.log(Math.tan(Q / 4 + n / 2)), -t];
}
Ca.invert = function(t, n) {
  return [-n, 2 * Math.atan(Math.exp(t)) - et];
};
(d.geo.transverseMercator = function() {
  var t = xc(Ca), n = t.center, e = t.rotate;
  return t.center = function(r) {
    return r ? n([-r[1], r[0]]) : (r = n(), [r[1], -r[0]]);
  }, t.rotate = function(r) {
    return r ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]);
}).raw = Ca;
d.geom = {};
function Qn(t) {
  return t[0];
}
function _e(t) {
  return t[1];
}
d.geom.hull = function(t) {
  var n = Qn, e = _e;
  if (arguments.length)
    return r(t);
  function r(i) {
    if (i.length < 3)
      return [];
    var a = J(n), u = J(e), o, s = i.length, c = [], l = [];
    for (o = 0; o < s; o++)
      c.push([+a.call(this, i[o], o), +u.call(this, i[o], o), o]);
    for (c.sort(Mh), o = 0; o < s; o++)
      l.push([c[o][0], -c[o][1]]);
    var f = mu(c), h = mu(l), g = h[0] === f[0], v = h[h.length - 1] === f[f.length - 1], p = [];
    for (o = f.length - 1; o >= 0; --o)
      p.push(i[c[f[o]][2]]);
    for (o = +g; o < h.length - v; ++o)
      p.push(i[c[h[o]][2]]);
    return p;
  }
  return r.x = function(i) {
    return arguments.length ? (n = i, r) : n;
  }, r.y = function(i) {
    return arguments.length ? (e = i, r) : e;
  }, r;
};
function mu(t) {
  for (var n = t.length, e = [0, 1], r = 2, i = 2; i < n; i++) {
    for (; r > 1 && Ea(t[e[r - 2]], t[e[r - 1]], t[i]) <= 0; )
      --r;
    e[r++] = i;
  }
  return e.slice(0, r);
}
function Mh(t, n) {
  return t[0] - n[0] || t[1] - n[1];
}
d.geom.polygon = function(t) {
  return Lr(t, jr), t;
};
var jr = d.geom.polygon.prototype = [];
jr.area = function() {
  for (var t = -1, n = this.length, e, r = this[n - 1], i = 0; ++t < n; )
    e = r, r = this[t], i += e[1] * r[0] - e[0] * r[1];
  return i * 0.5;
};
jr.centroid = function(t) {
  var n = -1, e = this.length, r = 0, i = 0, a, u = this[e - 1], o;
  for (arguments.length || (t = -1 / (6 * this.area())); ++n < e; )
    a = u, u = this[n], o = a[0] * u[1] - u[0] * a[1], r += (a[0] + u[0]) * o, i += (a[1] + u[1]) * o;
  return [r * t, i * t];
};
jr.clip = function(t) {
  for (var n, e = yu(t), r = -1, i = this.length - yu(this), a, u, o = this[i - 1], s, c, l; ++r < i; ) {
    for (n = t.slice(), t.length = 0, s = this[r], c = n[(u = n.length - e) - 1], a = -1; ++a < u; )
      l = n[a], ea(l, o, s) ? (ea(c, o, s) || t.push(Ra(c, l, o, s)), t.push(l)) : ea(c, o, s) && t.push(Ra(c, l, o, s)), c = l;
    e && t.push(t[0]), o = s;
  }
  return t;
};
function ea(t, n, e) {
  return (e[0] - n[0]) * (t[1] - n[1]) < (e[1] - n[1]) * (t[0] - n[0]);
}
function Ra(t, n, e, r) {
  var i = t[0], a = e[0], u = n[0] - i, o = r[0] - a, s = t[1], c = e[1], l = n[1] - s, f = r[1] - c, h = (o * (s - c) - f * (i - a)) / (f * u - o * l);
  return [i + h * u, s + h * l];
}
function yu(t) {
  var n = t[0], e = t[t.length - 1];
  return !(n[0] - e[0] || n[1] - e[1]);
}
var Gn, Pn, Un, Sc = [], no, ve, kc = [];
function vh() {
  Or(this), this.edge = this.site = this.circle = null;
}
function _u(t) {
  var n = Sc.pop() || new vh();
  return n.site = t, n;
}
function ra(t) {
  Hn(t), Un.remove(t), Sc.push(t), Or(t);
}
function mh(t) {
  var n = t.circle, e = n.x, r = n.cy, i = {
    x: e,
    y: r
  }, a = t.P, u = t.N, o = [t];
  ra(t);
  for (var s = a; s.circle && $(e - s.circle.x) < O && $(r - s.circle.cy) < O; )
    a = s.P, o.unshift(s), ra(s), s = a;
  o.unshift(s), Hn(s);
  for (var c = u; c.circle && $(e - c.circle.x) < O && $(r - c.circle.cy) < O; )
    u = c.N, o.push(c), ra(c), c = u;
  o.push(c), Hn(c);
  var l = o.length, f;
  for (f = 1; f < l; ++f)
    c = o[f], s = o[f - 1], br(c.edge, s.site, c.site, i);
  s = o[0], c = o[l - 1], c.edge = se(s.site, c.site, null, i), On(s), On(c);
}
function yh(t) {
  for (var n = t.x, e = t.y, r, i, a, u, o = Un._; o; )
    if (a = Pc(o, e) - n, a > O)
      o = o.L;
    else if (u = n - _h(o, e), u > O) {
      if (!o.R) {
        r = o;
        break;
      }
      o = o.R;
    } else {
      a > -O ? (r = o.P, i = o) : u > -O ? (r = o, i = o.N) : r = i = o;
      break;
    }
  var s = _u(t);
  if (Un.insert(r, s), !(!r && !i)) {
    if (r === i) {
      Hn(r), i = _u(r.site), Un.insert(s, i), s.edge = i.edge = se(r.site, s.site), On(r), On(i);
      return;
    }
    if (!i) {
      s.edge = se(r.site, s.site);
      return;
    }
    Hn(r), Hn(i);
    var c = r.site, l = c.x, f = c.y, h = t.x - l, g = t.y - f, v = i.site, p = v.x - l, M = v.y - f, m = 2 * (h * M - g * p), b = h * h + g * g, _ = p * p + M * M, x = {
      x: (M * b - g * _) / m + l,
      y: (h * _ - p * b) / m + f
    };
    br(i.edge, c, v, x), s.edge = se(c, t, null, x), i.edge = se(t, v, null, x), On(r), On(i);
  }
}
function Pc(t, n) {
  var e = t.site, r = e.x, i = e.y, a = i - n;
  if (!a)
    return r;
  var u = t.P;
  if (!u)
    return -1 / 0;
  e = u.site;
  var o = e.x, s = e.y, c = s - n;
  if (!c)
    return o;
  var l = o - r, f = 1 / a - 1 / c, h = l / c;
  return f ? (-h + Math.sqrt(h * h - 2 * f * (l * l / (-2 * c) - s + c / 2 + i - a / 2))) / f + r : (r + o) / 2;
}
function _h(t, n) {
  var e = t.N;
  if (e)
    return Pc(e, n);
  var r = t.site;
  return r.y === n ? r.x : 1 / 0;
}
function Ec(t) {
  this.site = t, this.edges = [];
}
Ec.prototype.prepare = function() {
  for (var t = this.edges, n = t.length, e; n--; )
    e = t[n].edge, (!e.b || !e.a) && t.splice(n, 1);
  return t.sort(zc), t.length;
};
function wh(t) {
  for (var n = t[0][0], e = t[1][0], r = t[0][1], i = t[1][1], a, u, o, s, c = Pn, l = c.length, f, h, g, v, p, M; l--; )
    if (f = c[l], !(!f || !f.prepare()))
      for (g = f.edges, v = g.length, h = 0; h < v; )
        M = g[h].end(), o = M.x, s = M.y, p = g[++h % v].start(), a = p.x, u = p.y, ($(o - a) > O || $(s - u) > O) && (g.splice(h, 0, new xr(kh(f.site, M, $(o - n) < O && i - s > O ? {
          x: n,
          y: $(a - n) < O ? u : i
        } : $(s - i) < O && e - o > O ? {
          x: $(u - i) < O ? a : e,
          y: i
        } : $(o - e) < O && s - r > O ? {
          x: e,
          y: $(a - e) < O ? u : r
        } : $(s - r) < O && o - n > O ? {
          x: $(u - r) < O ? a : n,
          y: r
        } : null), f.site, null)), ++v);
}
function zc(t, n) {
  return n.angle - t.angle;
}
function bh() {
  Or(this), this.x = this.y = this.arc = this.site = this.cy = null;
}
function On(t) {
  var n = t.P, e = t.N;
  if (!(!n || !e)) {
    var r = n.site, i = t.site, a = e.site;
    if (r !== a) {
      var u = i.x, o = i.y, s = r.x - u, c = r.y - o, l = a.x - u, M = a.y - o, f = 2 * (s * M - c * l);
      if (!(f >= -or)) {
        var h = s * s + c * c, g = l * l + M * M, v = (M * h - c * g) / f, p = (s * g - l * h) / f, M = p + o, m = kc.pop() || new bh();
        m.arc = t, m.site = i, m.x = v + u, m.y = M + Math.sqrt(v * v + p * p), m.cy = M, t.circle = m;
        for (var b = null, _ = ve._; _; )
          if (m.y < _.y || m.y === _.y && m.x <= _.x)
            if (_.L)
              _ = _.L;
            else {
              b = _.P;
              break;
            }
          else if (_.R)
            _ = _.R;
          else {
            b = _;
            break;
          }
        ve.insert(b, m), b || (no = m);
      }
    }
  }
}
function Hn(t) {
  var n = t.circle;
  n && (n.P || (no = n.N), ve.remove(n), kc.push(n), Or(n), t.circle = null);
}
function xh(t) {
  for (var n = Gn, e = Mc(t[0][0], t[0][1], t[1][0], t[1][1]), r = n.length, i; r--; )
    i = n[r], (!Sh(i, t) || !e(i) || $(i.a.x - i.b.x) < O && $(i.a.y - i.b.y) < O) && (i.a = i.b = null, n.splice(r, 1));
}
function Sh(t, n) {
  var e = t.b;
  if (e)
    return !0;
  var r = t.a, i = n[0][0], a = n[1][0], u = n[0][1], o = n[1][1], s = t.l, c = t.r, l = s.x, f = s.y, h = c.x, g = c.y, v = (l + h) / 2, p = (f + g) / 2, M, m;
  if (g === f) {
    if (v < i || v >= a)
      return;
    if (l > h) {
      if (!r)
        r = {
          x: v,
          y: u
        };
      else if (r.y >= o)
        return;
      e = {
        x: v,
        y: o
      };
    } else {
      if (!r)
        r = {
          x: v,
          y: o
        };
      else if (r.y < u)
        return;
      e = {
        x: v,
        y: u
      };
    }
  } else if (M = (l - h) / (g - f), m = p - M * v, M < -1 || M > 1)
    if (l > h) {
      if (!r)
        r = {
          x: (u - m) / M,
          y: u
        };
      else if (r.y >= o)
        return;
      e = {
        x: (o - m) / M,
        y: o
      };
    } else {
      if (!r)
        r = {
          x: (o - m) / M,
          y: o
        };
      else if (r.y < u)
        return;
      e = {
        x: (u - m) / M,
        y: u
      };
    }
  else if (f < g) {
    if (!r)
      r = {
        x: i,
        y: M * i + m
      };
    else if (r.x >= a)
      return;
    e = {
      x: a,
      y: M * a + m
    };
  } else {
    if (!r)
      r = {
        x: a,
        y: M * a + m
      };
    else if (r.x < i)
      return;
    e = {
      x: i,
      y: M * i + m
    };
  }
  return t.a = r, t.b = e, !0;
}
function Ac(t, n) {
  this.l = t, this.r = n, this.a = this.b = null;
}
function se(t, n, e, r) {
  var i = new Ac(t, n);
  return Gn.push(i), e && br(i, t, n, e), r && br(i, n, t, r), Pn[t.i].edges.push(new xr(i, t, n)), Pn[n.i].edges.push(new xr(i, n, t)), i;
}
function kh(t, n, e) {
  var r = new Ac(t, null);
  return r.a = n, r.b = e, Gn.push(r), r;
}
function br(t, n, e, r) {
  !t.a && !t.b ? (t.a = r, t.l = n, t.r = e) : t.l === e ? t.b = r : t.a = r;
}
function xr(t, n, e) {
  var r = t.a, i = t.b;
  this.edge = t, this.site = n, this.angle = e ? Math.atan2(e.y - n.y, e.x - n.x) : t.l === n ? Math.atan2(i.x - r.x, r.y - i.y) : Math.atan2(r.x - i.x, i.y - r.y);
}
xr.prototype = {
  start: function() {
    return this.edge.l === this.site ? this.edge.a : this.edge.b;
  },
  end: function() {
    return this.edge.l === this.site ? this.edge.b : this.edge.a;
  }
};
function Ia() {
  this._ = null;
}
function Or(t) {
  t.U = t.C = t.L = t.R = t.P = t.N = null;
}
Ia.prototype = {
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
      this._ ? (t = wu(this._), n.P = null, n.N = t, t.P = t.L = n, e = t) : (n.P = n.N = null, this._ = n, e = null);
    for (n.L = n.R = null, n.U = e, n.C = !0, t = n; e && e.C; )
      r = e.U, e === r.L ? (i = r.R, i && i.C ? (e.C = i.C = !1, r.C = !0, t = r) : (t === e.R && (ae(this, e), t = e, e = t.U), e.C = !1, r.C = !0, ie(this, r))) : (i = r.L, i && i.C ? (e.C = i.C = !1, r.C = !0, t = r) : (t === e.L && (ie(this, e), t = e, e = t.U), e.C = !1, r.C = !0, ae(this, r))), e = t.U;
    this._.C = !1;
  },
  remove: function(t) {
    t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
    var n = t.U, e, r = t.L, i = t.R, a, u;
    if (r ? i ? a = wu(i) : a = r : a = i, n ? n.L === t ? n.L = a : n.R = a : this._ = a, r && i ? (u = a.C, a.C = t.C, a.L = r, r.U = a, a !== i ? (n = a.U, a.U = t.U, t = a.R, n.L = t, a.R = i, i.U = a) : (a.U = n, n = a, t = a.R)) : (u = t.C, t = a), t && (t.U = n), !u) {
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
  var e = n, r = n.R, i = e.U;
  i ? i.L === e ? i.L = r : i.R = r : t._ = r, r.U = i, e.U = r, e.R = r.L, e.R && (e.R.U = e), r.L = e;
}
function ie(t, n) {
  var e = n, r = n.L, i = e.U;
  i ? i.L === e ? i.L = r : i.R = r : t._ = r, r.U = i, e.U = r, e.L = r.R, e.L && (e.L.U = e), r.R = e;
}
function wu(t) {
  for (; t.L; )
    t = t.L;
  return t;
}
function aa(t, n) {
  var e = t.sort(Ph).pop(), r, i, a;
  for (Gn = [], Pn = new Array(t.length), Un = new Ia(), ve = new Ia(); ; )
    if (a = no, e && (!a || e.y < a.y || e.y === a.y && e.x < a.x))
      (e.x !== r || e.y !== i) && (Pn[e.i] = new Ec(e), yh(e), r = e.x, i = e.y), e = t.pop();
    else if (a)
      mh(a.arc);
    else
      break;
  n && (xh(n), wh(n));
  var u = {
    cells: Pn,
    edges: Gn
  };
  return Un = ve = Gn = Pn = null, u;
}
function Ph(t, n) {
  return n.y - t.y || n.x - t.x;
}
d.geom.voronoi = function(t) {
  var n = Qn, e = _e, r = n, i = e, a = Ce;
  if (t)
    return u(t);
  function u(s) {
    var c = new Array(s.length), l = a[0][0], f = a[0][1], h = a[1][0], g = a[1][1];
    return aa(o(s), a).cells.forEach(function(v, p) {
      var M = v.edges, m = v.site, b = c[p] = M.length ? M.map(function(_) {
        var x = _.start();
        return [x.x, x.y];
      }) : m.x >= l && m.x <= h && m.y >= f && m.y <= g ? [[l, g], [h, g], [h, f], [l, f]] : [];
      b.point = s[p];
    }), c;
  }
  function o(s) {
    return s.map(function(c, l) {
      return {
        x: Math.round(r(c, l) / O) * O,
        y: Math.round(i(c, l) / O) * O,
        i: l
      };
    });
  }
  return u.links = function(s) {
    return aa(o(s)).edges.filter(function(c) {
      return c.l && c.r;
    }).map(function(c) {
      return {
        source: s[c.l.i],
        target: s[c.r.i]
      };
    });
  }, u.triangles = function(s) {
    var c = [];
    return aa(o(s)).cells.forEach(function(l, f) {
      for (var h = l.site, g = l.edges.sort(zc), v = -1, p = g.length, M, m = g[p - 1].edge, b = m.l === h ? m.r : m.l; ++v < p; )
        M = b, m = g[v].edge, b = m.l === h ? m.r : m.l, f < M.i && f < b.i && Eh(h, M, b) < 0 && c.push([s[f], s[M.i], s[b.i]]);
    }), c;
  }, u.x = function(s) {
    return arguments.length ? (r = J(n = s), u) : n;
  }, u.y = function(s) {
    return arguments.length ? (i = J(e = s), u) : e;
  }, u.clipExtent = function(s) {
    return arguments.length ? (a = s ?? Ce, u) : a === Ce ? null : a;
  }, u.size = function(s) {
    return arguments.length ? u.clipExtent(s && [[0, 0], s]) : a === Ce ? null : a && a[1];
  }, u;
};
var Ce = [[-1e6, -1e6], [1e6, 1e6]];
function Eh(t, n, e) {
  return (t.x - e.x) * (n.y - t.y) - (t.x - n.x) * (e.y - t.y);
}
d.geom.delaunay = function(t) {
  return d.geom.voronoi().triangles(t);
};
d.geom.quadtree = function(t, n, e, r, i) {
  var a = Qn, u = _e, o;
  if (o = arguments.length)
    return a = zh, u = Ah, o === 3 && (i = e, r = n, e = n = 0), s(t);
  function s(c) {
    var l, f = J(a), h = J(u), g, v, p, M, m, b, _, x;
    if (n != null)
      m = n, b = e, _ = r, x = i;
    else if (_ = x = -(m = b = 1 / 0), g = [], v = [], M = c.length, o)
      for (p = 0; p < M; ++p)
        l = c[p], l.x < m && (m = l.x), l.y < b && (b = l.y), l.x > _ && (_ = l.x), l.y > x && (x = l.y), g.push(l.x), v.push(l.y);
    else
      for (p = 0; p < M; ++p) {
        var P = +f(l = c[p], p), y = +h(l, p);
        P < m && (m = P), y < b && (b = y), P > _ && (_ = P), y > x && (x = y), g.push(P), v.push(y);
      }
    var w = _ - m, S = x - b;
    w > S ? x = b + w : _ = m + S;
    function z(L, R, A, D, C, q, I, F) {
      if (!(isNaN(A) || isNaN(D)))
        if (L.leaf) {
          var H = L.x, B = L.y;
          if (H != null)
            if ($(H - A) + $(B - D) < 0.01)
              N(L, R, A, D, C, q, I, F);
            else {
              var Z = L.point;
              L.x = L.y = L.point = null, N(L, Z, H, B, C, q, I, F), N(L, R, A, D, C, q, I, F);
            }
          else
            L.x = A, L.y = D, L.point = R;
        } else
          N(L, R, A, D, C, q, I, F);
    }
    function N(L, R, A, D, C, q, I, F) {
      var H = (C + I) * 0.5, B = (q + F) * 0.5, Z = A >= H, K = D >= B, ft = K << 1 | Z;
      L.leaf = !1, L = L.nodes[ft] || (L.nodes[ft] = bu()), Z ? C = H : I = H, K ? q = B : F = B, z(L, R, A, D, C, q, I, F);
    }
    var T = bu();
    if (T.add = function(L) {
      z(T, L, +f(L, ++p), +h(L, p), m, b, _, x);
    }, T.visit = function(L) {
      ce(L, T, m, b, _, x);
    }, T.find = function(L) {
      return Th(T, L[0], L[1], m, b, _, x);
    }, p = -1, n == null) {
      for (; ++p < M; )
        z(T, c[p], g[p], v[p], m, b, _, x);
      --p;
    } else
      c.forEach(T.add);
    return g = v = c = l = null, T;
  }
  return s.x = function(c) {
    return arguments.length ? (a = c, s) : a;
  }, s.y = function(c) {
    return arguments.length ? (u = c, s) : u;
  }, s.extent = function(c) {
    return arguments.length ? (c == null ? n = e = r = i = null : (n = +c[0][0], e = +c[0][1], r = +c[1][0], i = +c[1][1]), s) : n == null ? null : [[n, e], [r, i]];
  }, s.size = function(c) {
    return arguments.length ? (c == null ? n = e = r = i = null : (n = e = 0, r = +c[0], i = +c[1]), s) : n == null ? null : [r - n, i - e];
  }, s;
};
function zh(t) {
  return t.x;
}
function Ah(t) {
  return t.y;
}
function bu() {
  return {
    leaf: !0,
    nodes: [],
    point: null,
    x: null,
    y: null
  };
}
function ce(t, n, e, r, i, a) {
  if (!t(n, e, r, i, a)) {
    var u = (e + i) * 0.5, o = (r + a) * 0.5, s = n.nodes;
    s[0] && ce(t, s[0], e, r, u, o), s[1] && ce(t, s[1], u, r, i, o), s[2] && ce(t, s[2], e, o, u, a), s[3] && ce(t, s[3], u, o, i, a);
  }
}
function Th(t, n, e, r, i, a, u) {
  var o = 1 / 0, s;
  return function c(l, f, h, g, v) {
    if (!(f > a || h > u || g < r || v < i)) {
      if (p = l.point) {
        var p, M = n - l.x, m = e - l.y, b = M * M + m * m;
        if (b < o) {
          var _ = Math.sqrt(o = b);
          r = n - _, i = e - _, a = n + _, u = e + _, s = p;
        }
      }
      for (var x = l.nodes, P = (f + g) * 0.5, y = (h + v) * 0.5, w = n >= P, S = e >= y, z = S << 1 | w, N = z + 4; z < N; ++z)
        if (l = x[z & 3])
          switch (z & 3) {
            case 0:
              c(l, f, h, P, y);
              break;
            case 1:
              c(l, P, h, g, y);
              break;
            case 2:
              c(l, f, y, P, v);
              break;
            case 3:
              c(l, P, y, g, v);
              break;
          }
    }
  }(t, r, i, a, u), s;
}
d.interpolateRgb = ja;
function ja(t, n) {
  t = d.rgb(t), n = d.rgb(n);
  var e = t.r, r = t.g, i = t.b, a = n.r - e, u = n.g - r, o = n.b - i;
  return function(s) {
    return "#" + Fn(Math.round(e + a * s)) + Fn(Math.round(r + u * s)) + Fn(Math.round(i + o * s));
  };
}
d.interpolateObject = Tc;
function Tc(t, n) {
  var e = {}, r = {}, i;
  for (i in t)
    i in n ? e[i] = Rn(t[i], n[i]) : r[i] = t[i];
  for (i in n)
    i in t || (r[i] = n[i]);
  return function(a) {
    for (i in e)
      r[i] = e[i](a);
    return r;
  };
}
d.interpolateNumber = nn;
function nn(t, n) {
  return t = +t, n = +n, function(e) {
    return t * (1 - e) + n * e;
  };
}
d.interpolateString = qc;
function qc(t, n) {
  var e = Oa.lastIndex = ia.lastIndex = 0, r, i, a, u = -1, o = [], s = [];
  for (t = t + "", n = n + ""; (r = Oa.exec(t)) && (i = ia.exec(n)); )
    (a = i.index) > e && (a = n.slice(e, a), o[u] ? o[u] += a : o[++u] = a), (r = r[0]) === (i = i[0]) ? o[u] ? o[u] += i : o[++u] = i : (o[++u] = null, s.push({
      i: u,
      x: nn(r, i)
    })), e = ia.lastIndex;
  return e < n.length && (a = n.slice(e), o[u] ? o[u] += a : o[++u] = a), o.length < 2 ? s[0] ? (n = s[0].x, function(c) {
    return n(c) + "";
  }) : function() {
    return n;
  } : (n = s.length, function(c) {
    for (var l = 0, f; l < n; ++l)
      o[(f = s[l]).i] = f.x(c);
    return o.join("");
  });
}
var Oa = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, ia = new RegExp(Oa.source, "g");
d.interpolate = Rn;
function Rn(t, n) {
  for (var e = d.interpolators.length, r; --e >= 0 && !(r = d.interpolators[e](t, n)); )
    return r;
}
d.interpolators = [function(t, n) {
  var e = typeof n;
  return (e === "string" ? ur.has(n.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(n) ? ja : qc : n instanceof Dn ? ja : Array.isArray(n) ? Sr : e === "object" && isNaN(n) ? Tc : nn)(t, n);
}];
d.interpolateArray = Sr;
function Sr(t, n) {
  var e = [], r = [], i = t.length, a = n.length, u = Math.min(t.length, n.length), o;
  for (o = 0; o < u; ++o)
    e.push(Rn(t[o], n[o]));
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
var Nc = function() {
  return ot;
}, qh = d.map({
  linear: Nc,
  poly: Ih,
  quad: function() {
    return Dh;
  },
  cubic: function() {
    return Ch;
  },
  sin: function() {
    return jh;
  },
  exp: function() {
    return Oh;
  },
  circle: function() {
    return Fh;
  },
  elastic: Gh,
  back: Uh,
  bounce: function() {
    return Hh;
  }
}), Nh = d.map({
  in: ot,
  out: xu,
  "in-out": Su,
  "out-in": function(t) {
    return Su(xu(t));
  }
});
d.ease = function(t) {
  var n = t.indexOf("-"), e = n >= 0 ? t.slice(0, n) : t, r = n >= 0 ? t.slice(n + 1) : "in";
  return e = qh.get(e) || Nc, r = Nh.get(r) || ot, Lh(r(e.apply(null, Ns.call(arguments, 1))));
};
function Lh(t) {
  return function(n) {
    return n <= 0 ? 0 : n >= 1 ? 1 : t(n);
  };
}
function xu(t) {
  return function(n) {
    return 1 - t(1 - n);
  };
}
function Su(t) {
  return function(n) {
    return 0.5 * (n < 0.5 ? t(2 * n) : 2 - t(2 - 2 * n));
  };
}
function Dh(t) {
  return t * t;
}
function Ch(t) {
  return t * t * t;
}
function Rh(t) {
  if (t <= 0)
    return 0;
  if (t >= 1)
    return 1;
  var n = t * t, e = n * t;
  return 4 * (t < 0.5 ? e : 3 * (t - n) + e - 0.75);
}
function Ih(t) {
  return function(n) {
    return Math.pow(n, t);
  };
}
function jh(t) {
  return 1 - Math.cos(t * et);
}
function Oh(t) {
  return Math.pow(2, 10 * (t - 1));
}
function Fh(t) {
  return 1 - Math.sqrt(1 - t * t);
}
function Gh(t, n) {
  var e;
  return arguments.length < 2 && (n = 0.45), arguments.length ? e = n / zt * Math.asin(1 / t) : (t = 1, e = n / 4), function(r) {
    return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - e) * zt / n);
  };
}
function Uh(t) {
  return t || (t = 1.70158), function(n) {
    return n * n * ((t + 1) * n - t);
  };
}
function Hh(t) {
  return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
}
d.interpolateHcl = Bh;
function Bh(t, n) {
  t = d.hcl(t), n = d.hcl(n);
  var e = t.h, r = t.c, i = t.l, a = n.h - e, u = n.c - r, o = n.l - i;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.c : r), isNaN(a) ? (a = 0, e = isNaN(e) ? n.h : e) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(s) {
    return Yi(e + a * s, r + u * s, i + o * s) + "";
  };
}
d.interpolateHsl = Yh;
function Yh(t, n) {
  t = d.hsl(t), n = d.hsl(n);
  var e = t.h, r = t.s, i = t.l, a = n.h - e, u = n.s - r, o = n.l - i;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.s : r), isNaN(a) ? (a = 0, e = isNaN(e) ? n.h : e) : a > 180 ? a -= 360 : a < -180 && (a += 360), function(s) {
    return Hi(e + a * s, r + u * s, i + o * s) + "";
  };
}
d.interpolateLab = $h;
function $h(t, n) {
  t = d.lab(t), n = d.lab(n);
  var e = t.l, r = t.a, i = t.b, a = n.l - e, u = n.a - r, o = n.b - i;
  return function(s) {
    return nc(e + a * s, r + u * s, i + o * s) + "";
  };
}
d.interpolateRound = Lc;
function Lc(t, n) {
  return n -= t, function(e) {
    return Math.round(t + n * e);
  };
}
d.transform = function(t) {
  var n = dt.createElementNS(d.ns.prefix.svg, "g");
  return (d.transform = function(e) {
    if (e != null) {
      n.setAttribute("transform", e);
      var r = n.transform.baseVal.consolidate();
    }
    return new Dc(r ? r.matrix : Vh);
  })(t);
};
function Dc(t) {
  var n = [t.a, t.b], e = [t.c, t.d], r = ku(n), i = Cc(n, e), a = ku(Qh(e, n, -i)) || 0;
  n[0] * e[1] < e[0] * n[1] && (n[0] *= -1, n[1] *= -1, r *= -1, i *= -1), this.rotate = (r ? Math.atan2(n[1], n[0]) : Math.atan2(-e[0], e[1])) * nt, this.translate = [t.e, t.f], this.scale = [r, a], this.skew = a ? Math.atan2(i, a) * nt : 0;
}
Dc.prototype.toString = function() {
  return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
};
function Cc(t, n) {
  return t[0] * n[0] + t[1] * n[1];
}
function ku(t) {
  var n = Math.sqrt(Cc(t, t));
  return n && (t[0] /= n, t[1] /= n), n;
}
function Qh(t, n, e) {
  return t[0] += e * n[0], t[1] += e * n[1], t;
}
var Vh = {
  a: 1,
  b: 0,
  c: 0,
  d: 1,
  e: 0,
  f: 0
};
d.interpolateTransform = Rc;
function Vn(t) {
  return t.length ? t.pop() + "," : "";
}
function Wh(t, n, e, r) {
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
function Zh(t, n, e, r) {
  t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), r.push({
    i: e.push(Vn(e) + "rotate(", null, ")") - 2,
    x: nn(t, n)
  })) : n && e.push(Vn(e) + "rotate(" + n + ")");
}
function Xh(t, n, e, r) {
  t !== n ? r.push({
    i: e.push(Vn(e) + "skewX(", null, ")") - 2,
    x: nn(t, n)
  }) : n && e.push(Vn(e) + "skewX(" + n + ")");
}
function Kh(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var i = e.push(Vn(e) + "scale(", null, ",", null, ")");
    r.push({
      i: i - 4,
      x: nn(t[0], n[0])
    }, {
      i: i - 2,
      x: nn(t[1], n[1])
    });
  } else
    (n[0] !== 1 || n[1] !== 1) && e.push(Vn(e) + "scale(" + n + ")");
}
function Rc(t, n) {
  var e = [], r = [];
  return t = d.transform(t), n = d.transform(n), Wh(t.translate, n.translate, e, r), Zh(t.rotate, n.rotate, e, r), Xh(t.skew, n.skew, e, r), Kh(t.scale, n.scale, e, r), t = n = null, function(i) {
    for (var a = -1, u = r.length, o; ++a < u; )
      e[(o = r[a]).i] = o.x(i);
    return e.join("");
  };
}
function Jh(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return (e - t) / n;
  };
}
function t0(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return Math.max(0, Math.min(1, (e - t) / n));
  };
}
d.layout = {};
d.layout.bundle = function() {
  return function(t) {
    for (var n = [], e = -1, r = t.length; ++e < r; )
      n.push(n0(t[e]));
    return n;
  };
};
function n0(t) {
  for (var n = t.source, e = t.target, r = e0(n, e), i = [n]; n !== r; )
    n = n.parent, i.push(n);
  for (var a = i.length; e !== r; )
    i.splice(a, 0, e), e = e.parent;
  return i;
}
function Pu(t) {
  for (var n = [], e = t.parent; e != null; )
    n.push(t), t = e, e = e.parent;
  return n.push(t), n;
}
function e0(t, n) {
  if (t === n)
    return t;
  for (var e = Pu(t), r = Pu(n), i = e.pop(), a = r.pop(), u = null; i === a; )
    u = i, i = e.pop(), a = r.pop();
  return u;
}
d.layout.chord = function() {
  var t = {}, n, e, r, i, a = 0, u, o, s;
  function c() {
    var f = {}, h = [], g = d.range(i), v = [], p, M, m, b, _;
    for (n = [], e = [], p = 0, b = -1; ++b < i; ) {
      for (M = 0, _ = -1; ++_ < i; )
        M += r[b][_];
      h.push(M), v.push(d.range(i)), p += M;
    }
    for (u && g.sort(function(T, L) {
      return u(h[T], h[L]);
    }), o && v.forEach(function(T, L) {
      T.sort(function(R, A) {
        return o(r[L][R], r[L][A]);
      });
    }), p = (zt - a * i) / p, M = 0, b = -1; ++b < i; ) {
      for (m = M, _ = -1; ++_ < i; ) {
        var x = g[b], P = v[x][_], y = r[x][P], w = M, S = M += y * p;
        f[x + "-" + P] = {
          index: x,
          subindex: P,
          startAngle: w,
          endAngle: S,
          value: y
        };
      }
      e[x] = {
        index: x,
        startAngle: m,
        endAngle: M,
        value: h[x]
      }, M += a;
    }
    for (b = -1; ++b < i; )
      for (_ = b - 1; ++_ < i; ) {
        var z = f[b + "-" + _], N = f[_ + "-" + b];
        (z.value || N.value) && n.push(z.value < N.value ? {
          source: N,
          target: z
        } : {
          source: z,
          target: N
        });
      }
    s && l();
  }
  function l() {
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
    return arguments.length ? (s = f, n && l(), t) : s;
  }, t.chords = function() {
    return n || c(), n;
  }, t.groups = function() {
    return e || c(), e;
  }, t;
};
d.layout.force = function() {
  var t = {}, n = d.dispatch("start", "tick", "end"), e, r = [1, 1], i, a, u = 0.9, o = u0, s = s0, c = -30, l = c0, f = 0.1, h = 0.64, g = [], v = [], p, M, m;
  function b(x) {
    return function(P, y, w, S) {
      if (P.point !== x) {
        var z = P.cx - x.x, N = P.cy - x.y, T = S - y, L = z * z + N * N;
        if (T * T / h < L) {
          if (L < l) {
            var R = P.charge / L;
            x.px -= z * R, x.py -= N * R;
          }
          return !0;
        }
        if (P.point && L && L < l) {
          var R = P.pointCharge / L;
          x.px -= z * R, x.py -= N * R;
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
    var x = g.length, P = v.length, y, w, S, z, N, T, L, R, A;
    for (w = 0; w < P; ++w)
      S = v[w], z = S.source, N = S.target, R = N.x - z.x, A = N.y - z.y, (T = R * R + A * A) && (T = a * M[w] * ((T = Math.sqrt(T)) - p[w]) / T, R *= T, A *= T, N.x -= R * (L = z.weight + N.weight ? z.weight / (z.weight + N.weight) : 0.5), N.y -= A * L, z.x += R * (L = 1 - L), z.y += A * L);
    if ((L = a * f) && (R = r[0] / 2, A = r[1] / 2, w = -1, L))
      for (; ++w < x; )
        S = g[w], S.x += (R - S.x) * L, S.y += (A - S.y) * L;
    if (c)
      for (Ic(y = d.geom.quadtree(g), a, m), w = -1; ++w < x; )
        (S = g[w]).fixed || y.visit(b(S));
    for (w = -1; ++w < x; )
      S = g[w], S.fixed ? (S.x = S.px, S.y = S.py) : (S.x -= (S.px - (S.px = S.x)) * u, S.y -= (S.py - (S.py = S.y)) * u);
    n.tick({
      type: "tick",
      alpha: a
    });
  }, t.nodes = function(x) {
    return arguments.length ? (g = x, t) : g;
  }, t.links = function(x) {
    return arguments.length ? (v = x, t) : v;
  }, t.size = function(x) {
    return arguments.length ? (r = x, t) : r;
  }, t.linkDistance = function(x) {
    return arguments.length ? (o = typeof x == "function" ? x : +x, t) : o;
  }, t.distance = t.linkDistance, t.linkStrength = function(x) {
    return arguments.length ? (s = typeof x == "function" ? x : +x, t) : s;
  }, t.friction = function(x) {
    return arguments.length ? (u = +x, t) : u;
  }, t.charge = function(x) {
    return arguments.length ? (c = typeof x == "function" ? x : +x, t) : c;
  }, t.chargeDistance = function(x) {
    return arguments.length ? (l = x * x, t) : Math.sqrt(l);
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
    }), e = fr(t.tick)), t) : a;
  }, t.start = function() {
    var x, P = g.length, y = v.length, w = r[0], S = r[1], z, N;
    for (x = 0; x < P; ++x)
      (N = g[x]).index = x, N.weight = 0;
    for (x = 0; x < y; ++x)
      N = v[x], typeof N.source == "number" && (N.source = g[N.source]), typeof N.target == "number" && (N.target = g[N.target]), ++N.source.weight, ++N.target.weight;
    for (x = 0; x < P; ++x)
      N = g[x], isNaN(N.x) && (N.x = T("x", w)), isNaN(N.y) && (N.y = T("y", S)), isNaN(N.px) && (N.px = N.x), isNaN(N.py) && (N.py = N.y);
    if (p = [], typeof o == "function")
      for (x = 0; x < y; ++x)
        p[x] = +o.call(this, v[x], x);
    else
      for (x = 0; x < y; ++x)
        p[x] = o;
    if (M = [], typeof s == "function")
      for (x = 0; x < y; ++x)
        M[x] = +s.call(this, v[x], x);
    else
      for (x = 0; x < y; ++x)
        M[x] = s;
    if (m = [], typeof c == "function")
      for (x = 0; x < P; ++x)
        m[x] = +c.call(this, g[x], x);
    else
      for (x = 0; x < P; ++x)
        m[x] = c;
    function T(L, R) {
      if (!z) {
        for (z = new Array(P), C = 0; C < P; ++C)
          z[C] = [];
        for (C = 0; C < y; ++C) {
          var A = v[C];
          z[A.source.index].push(A.target), z[A.target.index].push(A.source);
        }
      }
      for (var D = z[x], C = -1, q = D.length, I; ++C < q; )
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
    if (i || (i = d.behavior.drag().origin(ot).on("dragstart.force", r0).on("drag.force", _).on("dragend.force", a0)), !arguments.length)
      return i;
    this.on("mouseover.force", i0).on("mouseout.force", o0).call(i);
  };
  function _(x) {
    x.px = d.event.x, x.py = d.event.y, t.resume();
  }
  return d.rebind(t, n, "on");
};
function r0(t) {
  t.fixed |= 2;
}
function a0(t) {
  t.fixed &= -7;
}
function i0(t) {
  t.fixed |= 4, t.px = t.x, t.py = t.y;
}
function o0(t) {
  t.fixed &= -5;
}
function Ic(t, n, e) {
  var r = 0, i = 0;
  if (t.charge = 0, !t.leaf)
    for (var a = t.nodes, u = a.length, o = -1, s; ++o < u; )
      s = a[o], s != null && (Ic(s, n, e), t.charge += s.charge, r += s.charge * s.cx, i += s.charge * s.cy);
  if (t.point) {
    t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
    var c = n * e[t.point.index];
    t.charge += t.pointCharge = c, r += c * t.point.x, i += c * t.point.y;
  }
  t.cx = r / t.charge, t.cy = i / t.charge;
}
var u0 = 20, s0 = 1, c0 = 1 / 0;
d.layout.hierarchy = function() {
  var t = h0, n = l0, e = f0;
  function r(i) {
    var a = [i], u = [], o;
    for (i.depth = 0; (o = a.pop()) != null; )
      if (u.push(o), (c = n.call(r, o, o.depth)) && (s = c.length)) {
        for (var s, c, l; --s >= 0; )
          a.push(l = c[s]), l.parent = o, l.depth = o.depth + 1;
        e && (o.value = 0), o.children = c;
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
    return e && (le(i, function(a) {
      a.children && (a.value = 0);
    }), Ht(i, function(a) {
      var u;
      a.children || (a.value = +e.call(r, a, a.depth) || 0), (u = a.parent) && (u.value += a.value);
    })), i;
  }, r;
};
function we(t, n) {
  return d.rebind(t, n, "sort", "children", "value"), t.nodes = t, t.links = g0, t;
}
function le(t, n) {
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
function l0(t) {
  return t.children;
}
function f0(t) {
  return t.value;
}
function h0(t, n) {
  return n.value - t.value;
}
function g0(t) {
  return d.merge(t.map(function(n) {
    return (n.children || []).map(function(e) {
      return {
        source: n,
        target: e
      };
    });
  }));
}
d.layout.partition = function() {
  var t = d.layout.hierarchy(), n = [1, 1];
  function e(a, u, o, s) {
    var c = a.children;
    if (a.x = u, a.y = a.depth * s, a.dx = o, a.dy = s, c && (f = c.length)) {
      var l = -1, f, h, g;
      for (o = a.value ? o / a.value : 0; ++l < f; )
        e(h = c[l], u, g = h.value * o, s), u += g;
    }
  }
  function r(a) {
    var u = a.children, o = 0;
    if (u && (c = u.length))
      for (var s = -1, c; ++s < c; )
        o = Math.max(o, r(u[s]));
    return 1 + o;
  }
  function i(a, u) {
    var o = t.call(this, a, u);
    return e(o[0], 0, n[0], n[1] / r(o[0])), o;
  }
  return i.size = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, we(i, t);
};
d.layout.pie = function() {
  var t = Number, n = Eu, e = 0, r = zt, i = 0;
  function a(u) {
    var o = u.length, s = u.map(function(b, _) {
      return +t.call(a, b, _);
    }), c = +(typeof e == "function" ? e.apply(this, arguments) : e), l = (typeof r == "function" ? r.apply(this, arguments) : r) - c, f = Math.min(Math.abs(l) / o, +(typeof i == "function" ? i.apply(this, arguments) : i)), h = f * (l < 0 ? -1 : 1), g = d.sum(s), v = g ? (l - o * h) / g : 0, p = d.range(o), M = [], m;
    return n != null && p.sort(n === Eu ? function(b, _) {
      return s[_] - s[b];
    } : function(b, _) {
      return n(u[b], u[_]);
    }), p.forEach(function(b) {
      M[b] = {
        data: u[b],
        value: m = s[b],
        startAngle: c,
        endAngle: c += m * v + h,
        padAngle: f
      };
    }), M;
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
var Eu = {};
d.layout.stack = function() {
  var t = ot, n = Fa, e = Ga, r = M0, i = p0, a = d0;
  function u(o, s) {
    if (!(v = o.length))
      return o;
    var c = o.map(function(b, _) {
      return t.call(u, b, _);
    }), l = c.map(function(b) {
      return b.map(function(_, x) {
        return [i.call(u, _, x), a.call(u, _, x)];
      });
    }), f = n.call(u, l, s);
    c = d.permute(c, f), l = d.permute(l, f);
    var h = e.call(u, l, s), g = c[0].length, v, p, M, m;
    for (M = 0; M < g; ++M)
      for (r.call(u, c[0][M], m = h[M], l[0][M][1]), p = 1; p < v; ++p)
        r.call(u, c[p][M], m += l[p - 1][M][1], l[p][M][1]);
    return o;
  }
  return u.values = function(o) {
    return arguments.length ? (t = o, u) : t;
  }, u.order = function(o) {
    return arguments.length ? (n = typeof o == "function" ? o : v0.get(o) || Fa, u) : n;
  }, u.offset = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : m0.get(o) || Ga, u) : e;
  }, u.x = function(o) {
    return arguments.length ? (i = o, u) : i;
  }, u.y = function(o) {
    return arguments.length ? (a = o, u) : a;
  }, u.out = function(o) {
    return arguments.length ? (r = o, u) : r;
  }, u;
};
function p0(t) {
  return t.x;
}
function d0(t) {
  return t.y;
}
function M0(t, n, e) {
  t.y0 = n, t.y = e;
}
var v0 = d.map({
  "inside-out": function(t) {
    var n = t.length, e, r, i = t.map(y0), a = t.map(_0), u = d.range(n).sort(function(f, h) {
      return i[f] - i[h];
    }), o = 0, s = 0, c = [], l = [];
    for (e = 0; e < n; ++e)
      r = u[e], o < s ? (o += a[r], c.push(r)) : (s += a[r], l.push(r));
    return l.reverse().concat(c);
  },
  reverse: function(t) {
    return d.range(t.length).reverse();
  },
  default: Fa
}), m0 = d.map({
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
    var n = t.length, e = t[0], r = e.length, i, a, u, o, s, c, l, f, h, g = [];
    for (g[0] = f = h = 0, a = 1; a < r; ++a) {
      for (i = 0, o = 0; i < n; ++i)
        o += t[i][a][1];
      for (i = 0, s = 0, l = e[a][0] - e[a - 1][0]; i < n; ++i) {
        for (u = 0, c = (t[i][a][1] - t[i][a - 1][1]) / (2 * l); u < i; ++u)
          c += (t[u][a][1] - t[u][a - 1][1]) / l;
        s += c * t[i][a][1];
      }
      g[a] = f -= o ? s / o * l : 0, f < h && (h = f);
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
  zero: Ga
});
function Fa(t) {
  return d.range(t.length);
}
function Ga(t) {
  for (var n = -1, e = t[0].length, r = []; ++n < e; )
    r[n] = 0;
  return r;
}
function y0(t) {
  for (var n = 1, e = 0, r = t[0][1], i, a = t.length; n < a; ++n)
    (i = t[n][1]) > r && (e = n, r = i);
  return e;
}
function _0(t) {
  return t.reduce(w0, 0);
}
function w0(t, n) {
  return t + n[1];
}
d.layout.histogram = function() {
  var t = !0, n = Number, e = x0, r = b0;
  function i(a, h) {
    for (var o = [], s = a.map(n, this), c = e.call(this, s, h), l = r.call(this, c, s, h), f, h = -1, g = s.length, v = l.length - 1, p = t ? 1 : 1 / g, M; ++h < v; )
      f = o[h] = [], f.dx = l[h + 1] - (f.x = l[h]), f.y = 0;
    if (v > 0)
      for (h = -1; ++h < g; )
        M = s[h], M >= c[0] && M <= c[1] && (f = o[d.bisect(l, M, 1, v) - 1], f.y += p, f.push(a[h]));
    return o;
  }
  return i.value = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.range = function(a) {
    return arguments.length ? (e = J(a), i) : e;
  }, i.bins = function(a) {
    return arguments.length ? (r = typeof a == "number" ? function(u) {
      return jc(u, a);
    } : J(a), i) : r;
  }, i.frequency = function(a) {
    return arguments.length ? (t = !!a, i) : t;
  }, i;
};
function b0(t, n) {
  return jc(t, Math.ceil(Math.log(n.length) / Math.LN2 + 1));
}
function jc(t, n) {
  for (var e = -1, r = +t[0], i = (t[1] - r) / n, a = []; ++e <= n; )
    a[e] = i * e + r;
  return a;
}
function x0(t) {
  return [d.min(t), d.max(t)];
}
d.layout.pack = function() {
  var t = d.layout.hierarchy().sort(S0), n = 0, e = [1, 1], r;
  function i(a, u) {
    var o = t.call(this, a, u), s = o[0], c = e[0], l = e[1], f = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
      return r;
    };
    if (s.x = s.y = 0, Ht(s, function(g) {
      g.r = +f(g.value);
    }), Ht(s, Tu), n) {
      var h = n * (r ? 1 : Math.max(2 * s.r / c, 2 * s.r / l)) / 2;
      Ht(s, function(g) {
        g.r += h;
      }), Ht(s, Tu), Ht(s, function(g) {
        g.r -= h;
      });
    }
    return Oc(s, c / 2, l / 2, r ? 1 : 1 / Math.max(2 * s.r / c, 2 * s.r / l)), o;
  }
  return i.size = function(a) {
    return arguments.length ? (e = a, i) : e;
  }, i.radius = function(a) {
    return arguments.length ? (r = a == null || typeof a == "function" ? a : +a, i) : r;
  }, i.padding = function(a) {
    return arguments.length ? (n = +a, i) : n;
  }, we(i, t);
};
function S0(t, n) {
  return t.value - n.value;
}
function oa(t, n) {
  var e = t._pack_next;
  t._pack_next = n, n._pack_prev = t, n._pack_next = e, e._pack_prev = n;
}
function zu(t, n) {
  t._pack_next = n, n._pack_prev = t;
}
function Au(t, n) {
  var e = n.x - t.x, r = n.y - t.y, i = t.r + n.r;
  return 0.999 * i * i > e * e + r * r;
}
function Tu(t) {
  if (!(n = t.children) || !(h = n.length))
    return;
  var n, e = 1 / 0, r = -1 / 0, i = 1 / 0, a = -1 / 0, u, o, s, c, l, f, h;
  function g(x) {
    e = Math.min(x.x - x.r, e), r = Math.max(x.x + x.r, r), i = Math.min(x.y - x.r, i), a = Math.max(x.y + x.r, a);
  }
  if (n.forEach(k0), u = n[0], u.x = -u.r, u.y = 0, g(u), h > 1 && (o = n[1], o.x = o.r, o.y = 0, g(o), h > 2))
    for (s = n[2], qu(u, o, s), g(s), oa(u, s), u._pack_prev = s, oa(s, o), o = u._pack_next, c = 3; c < h; c++) {
      qu(u, o, s = n[c]);
      var v = 0, p = 1, M = 1;
      for (l = o._pack_next; l !== o; l = l._pack_next, p++)
        if (Au(l, s)) {
          v = 1;
          break;
        }
      if (v == 1)
        for (f = u._pack_prev; f !== l._pack_prev && !Au(f, s); f = f._pack_prev, M++)
          ;
      v ? (p < M || p == M && o.r < u.r ? zu(u, o = l) : zu(u = f, o), c--) : (oa(u, s), o = s, g(s));
    }
  var m = (e + r) / 2, b = (i + a) / 2, _ = 0;
  for (c = 0; c < h; c++)
    s = n[c], s.x -= m, s.y -= b, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
  t.r = _, n.forEach(P0);
}
function k0(t) {
  t._pack_next = t._pack_prev = t;
}
function P0(t) {
  delete t._pack_next, delete t._pack_prev;
}
function Oc(t, n, e, r) {
  var i = t.children;
  if (t.x = n += r * t.x, t.y = e += r * t.y, t.r *= r, i)
    for (var a = -1, u = i.length; ++a < u; )
      Oc(i[a], n, e, r);
}
function qu(t, n, e) {
  var r = t.r + e.r, i = n.x - t.x, a = n.y - t.y;
  if (r && (i || a)) {
    var u = n.r + e.r, o = i * i + a * a;
    u *= u, r *= r;
    var s = 0.5 + (r - u) / (2 * o), c = Math.sqrt(Math.max(0, 2 * u * (r + o) - (r -= o) * r - u * u)) / (2 * o);
    e.x = t.x + s * i + c * a, e.y = t.y + s * a - c * i;
  } else
    e.x = t.x + r, e.y = t.y;
}
d.layout.tree = function() {
  var t = d.layout.hierarchy().sort(null).value(null), n = Fc, e = [1, 1], r = null;
  function i(l, f) {
    var h = t.call(this, l, f), g = h[0], v = a(g);
    if (Ht(v, u), v.parent.m = -v.z, le(v, o), r)
      le(g, c);
    else {
      var p = g, M = g, m = g;
      le(g, function(P) {
        P.x < p.x && (p = P), P.x > M.x && (M = P), P.depth > m.depth && (m = P);
      });
      var b = n(p, M) / 2 - p.x, _ = e[0] / (M.x + n(M, p) / 2 + b), x = e[1] / (m.depth || 1);
      le(g, function(P) {
        P.x = (P.x + b) * _, P.y = P.depth * x;
      });
    }
    return h;
  }
  function a(l) {
    for (var f = {
      A: null,
      children: [l]
    }, h = [f], g; (g = h.pop()) != null; )
      for (var v = g.children, p, M = 0, m = v.length; M < m; ++M)
        h.push((v[M] = p = {
          _: v[M],
          parent: g,
          children: (p = v[M].children) && p.slice() || [],
          A: null,
          a: null,
          z: 0,
          m: 0,
          c: 0,
          s: 0,
          t: null,
          i: M
        }).a = p);
    return f.children[0];
  }
  function u(l) {
    var f = l.children, h = l.parent.children, g = l.i ? h[l.i - 1] : null;
    if (f.length) {
      z0(l);
      var v = (f[0].z + f[f.length - 1].z) / 2;
      g ? (l.z = g.z + n(l._, g._), l.m = l.z - v) : l.z = v;
    } else
      g && (l.z = g.z + n(l._, g._));
    l.parent.A = s(l, g, l.parent.A || h[0]);
  }
  function o(l) {
    l._.x = l.z + l.parent.m, l.m += l.parent.m;
  }
  function s(l, f, h) {
    if (f) {
      for (var g = l, v = l, p = f, M = g.parent.children[0], m = g.m, b = v.m, _ = p.m, x = M.m, P; p = sa(p), g = ua(g), p && g; )
        M = ua(M), v = sa(v), v.a = l, P = p.z + _ - g.z - m + n(p._, g._), P > 0 && (E0(A0(p, l, h), l, P), m += P, b += P), _ += p.m, m += g.m, x += M.m, b += v.m;
      p && !sa(v) && (v.t = p, v.m += _ - b), g && !ua(M) && (M.t = g, M.m += m - x, h = l);
    }
    return h;
  }
  function c(l) {
    l.x *= e[0], l.y = l.depth * e[1];
  }
  return i.separation = function(l) {
    return arguments.length ? (n = l, i) : n;
  }, i.size = function(l) {
    return arguments.length ? (r = (e = l) == null ? c : null, i) : r ? null : e;
  }, i.nodeSize = function(l) {
    return arguments.length ? (r = (e = l) == null ? null : c, i) : r ? e : null;
  }, we(i, t);
};
function Fc(t, n) {
  return t.parent == n.parent ? 1 : 2;
}
function ua(t) {
  var n = t.children;
  return n.length ? n[0] : t.t;
}
function sa(t) {
  var n = t.children, e;
  return (e = n.length) ? n[e - 1] : t.t;
}
function E0(t, n, e) {
  var r = e / (n.i - t.i);
  n.c -= r, n.s += e, t.c += r, n.z += e, n.m += e;
}
function z0(t) {
  for (var n = 0, e = 0, r = t.children, i = r.length, a; --i >= 0; )
    a = r[i], a.z += n, a.m += n, n += a.s + (e += a.c);
}
function A0(t, n, e) {
  return t.a.parent === n.parent ? t.a : e;
}
d.layout.cluster = function() {
  var t = d.layout.hierarchy().sort(null).value(null), n = Fc, e = [1, 1], r = !1;
  function i(a, u) {
    var o = t.call(this, a, u), s = o[0], c, l = 0;
    Ht(s, function(p) {
      var M = p.children;
      M && M.length ? (p.x = q0(M), p.y = T0(M)) : (p.x = c ? l += n(p, c) : 0, p.y = 0, c = p);
    });
    var f = Gc(s), h = Uc(s), g = f.x - n(f, h) / 2, v = h.x + n(h, f) / 2;
    return Ht(s, r ? function(p) {
      p.x = (p.x - s.x) * e[0], p.y = (s.y - p.y) * e[1];
    } : function(p) {
      p.x = (p.x - g) / (v - g) * e[0], p.y = (1 - (s.y ? p.y / s.y : 1)) * e[1];
    }), o;
  }
  return i.separation = function(a) {
    return arguments.length ? (n = a, i) : n;
  }, i.size = function(a) {
    return arguments.length ? (r = (e = a) == null, i) : r ? null : e;
  }, i.nodeSize = function(a) {
    return arguments.length ? (r = (e = a) != null, i) : r ? e : null;
  }, we(i, t);
};
function T0(t) {
  return 1 + d.max(t, function(n) {
    return n.y;
  });
}
function q0(t) {
  return t.reduce(function(n, e) {
    return n + e.x;
  }, 0) / t.length;
}
function Gc(t) {
  var n = t.children;
  return n && n.length ? Gc(n[0]) : t;
}
function Uc(t) {
  var n = t.children, e;
  return n && (e = n.length) ? Uc(n[e - 1]) : t;
}
d.layout.treemap = function() {
  var t = d.layout.hierarchy(), n = Math.round, e = [1, 1], r = null, i = ca, a = !1, u, o = "squarify", s = 0.5 * (1 + Math.sqrt(5));
  function c(p, M) {
    for (var m = -1, b = p.length, _, x; ++m < b; )
      x = (_ = p[m]).value * (M < 0 ? 0 : M), _.area = isNaN(x) || x <= 0 ? 0 : x;
  }
  function l(p) {
    var M = p.children;
    if (M && M.length) {
      var m = i(p), b = [], _ = M.slice(), x, P = 1 / 0, y, w = o === "slice" ? m.dx : o === "dice" ? m.dy : o === "slice-dice" ? p.depth & 1 ? m.dy : m.dx : Math.min(m.dx, m.dy), S;
      for (c(_, m.dx * m.dy / p.value), b.area = 0; (S = _.length) > 0; )
        b.push(x = _[S - 1]), b.area += x.area, o !== "squarify" || (y = h(b, w)) <= P ? (_.pop(), P = y) : (b.area -= b.pop().area, g(b, w, m, !1), w = Math.min(m.dx, m.dy), b.length = b.area = 0, P = 1 / 0);
      b.length && (g(b, w, m, !0), b.length = b.area = 0), M.forEach(l);
    }
  }
  function f(p) {
    var M = p.children;
    if (M && M.length) {
      var m = i(p), b = M.slice(), _, x = [];
      for (c(b, m.dx * m.dy / p.value), x.area = 0; _ = b.pop(); )
        x.push(_), x.area += _.area, _.z != null && (g(x, _.z ? m.dx : m.dy, m, !b.length), x.length = x.area = 0);
      M.forEach(f);
    }
  }
  function h(p, M) {
    for (var m = p.area, b, _ = 0, x = 1 / 0, P = -1, y = p.length; ++P < y; )
      (b = p[P].area) && (b < x && (x = b), b > _ && (_ = b));
    return m *= m, M *= M, m ? Math.max(M * _ * s / m, m / (M * x * s)) : 1 / 0;
  }
  function g(p, M, m, b) {
    var _ = -1, x = p.length, P = m.x, y = m.y, w = M ? n(p.area / M) : 0, S;
    if (M == m.dx) {
      for ((b || w > m.dy) && (w = m.dy); ++_ < x; )
        S = p[_], S.x = P, S.y = y, S.dy = w, P += S.dx = Math.min(m.x + m.dx - P, w ? n(S.area / w) : 0);
      S.z = !0, S.dx += m.x + m.dx - P, m.y += w, m.dy -= w;
    } else {
      for ((b || w > m.dx) && (w = m.dx); ++_ < x; )
        S = p[_], S.x = P, S.y = y, S.dx = w, y += S.dy = Math.min(m.y + m.dy - y, w ? n(S.area / w) : 0);
      S.z = !1, S.dy += m.y + m.dy - y, m.x += w, m.dx -= w;
    }
  }
  function v(p) {
    var M = u || t(p), m = M[0];
    return m.x = m.y = 0, m.value ? (m.dx = e[0], m.dy = e[1]) : m.dx = m.dy = 0, u && t.revalue(m), c([m], m.dx * m.dy / m.value), (u ? f : l)(m), a && (u = M), M;
  }
  return v.size = function(p) {
    return arguments.length ? (e = p, v) : e;
  }, v.padding = function(p) {
    if (!arguments.length)
      return r;
    function M(_) {
      var x = p.call(v, _, _.depth);
      return x == null ? ca(_) : Nu(_, typeof x == "number" ? [x, x, x, x] : x);
    }
    function m(_) {
      return Nu(_, p);
    }
    var b;
    return i = (r = p) == null ? ca : (b = typeof p) == "function" ? M : (b === "number" && (p = [p, p, p, p]), m), v;
  }, v.round = function(p) {
    return arguments.length ? (n = p ? Math.round : Number, v) : n != Number;
  }, v.sticky = function(p) {
    return arguments.length ? (a = p, u = null, v) : a;
  }, v.ratio = function(p) {
    return arguments.length ? (s = p, v) : s;
  }, v.mode = function(p) {
    return arguments.length ? (o = p + "", v) : o;
  }, we(v, t);
};
function ca(t) {
  return {
    x: t.x,
    y: t.y,
    dx: t.dx,
    dy: t.dy
  };
}
function Nu(t, n) {
  var e = t.x + n[3], r = t.y + n[0], i = t.dx - n[1] - n[3], a = t.dy - n[0] - n[2];
  return i < 0 && (e += i / 2, i = 0), a < 0 && (r += a / 2, a = 0), {
    x: e,
    y: r,
    dx: i,
    dy: a
  };
}
d.random = {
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
    var t = d.random.normal.apply(d, arguments);
    return function() {
      return Math.exp(t());
    };
  },
  bates: function(t) {
    var n = d.random.irwinHall(t);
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
d.scale = {};
function Wn(t) {
  var n = t[0], e = t[t.length - 1];
  return n < e ? [n, e] : [e, n];
}
function Xe(t) {
  return t.rangeExtent ? t.rangeExtent() : Wn(t.range());
}
function N0(t, n, e, r) {
  var i = e(t[0], t[1]), a = r(n[0], n[1]);
  return function(u) {
    return a(i(u));
  };
}
function kr(t, n) {
  var e = 0, r = t.length - 1, i = t[e], a = t[r], u;
  return a < i && (u = e, e = r, r = u, u = i, i = a, a = u), t[e] = n.floor(i), t[r] = n.ceil(a), t;
}
function Lu(t) {
  return t ? {
    floor: function(n) {
      return Math.floor(n / t) * t;
    },
    ceil: function(n) {
      return Math.ceil(n / t) * t;
    }
  } : L0;
}
var L0 = {
  floor: ot,
  ceil: ot
};
function D0(t, n, e, r) {
  var i = [], a = [], u = 0, o = Math.min(t.length, n.length) - 1;
  for (t[o] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++u <= o; )
    i.push(e(t[u - 1], t[u])), a.push(r(n[u - 1], n[u]));
  return function(s) {
    var c = d.bisect(t, s, 1, o) - 1;
    return a[c](i[c](s));
  };
}
d.scale.linear = function() {
  return Hc([0, 1], [0, 1], Rn, !1);
};
function Hc(t, n, e, r) {
  var i, a;
  function u() {
    var s = Math.min(t.length, n.length) > 2 ? D0 : N0, c = r ? t0 : Jh;
    return i = s(t, n, c, e), a = s(n, t, c, Rn), o;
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
    return o.range(s).interpolate(Lc);
  }, o.clamp = function(s) {
    return arguments.length ? (r = s, u()) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (e = s, u()) : e;
  }, o.ticks = function(s) {
    return ro(t, s);
  }, o.tickFormat = function(s, c) {
    return ao(t, s, c);
  }, o.nice = function(s) {
    return Bc(t, s), u();
  }, o.copy = function() {
    return Hc(t, n, e, r);
  }, u();
}
function eo(t, n) {
  return d.rebind(t, n, "range", "rangeRound", "interpolate", "clamp");
}
function Bc(t, n) {
  return kr(t, Lu(Zn(t, n)[2])), kr(t, Lu(Zn(t, n)[2])), t;
}
function Zn(t, n) {
  n == null && (n = 10);
  var e = Wn(t), r = e[1] - e[0], i = Math.pow(10, Math.floor(Math.log(r / n) / Math.LN10)), a = n / r * i;
  return a <= 0.15 ? i *= 10 : a <= 0.35 ? i *= 5 : a <= 0.75 && (i *= 2), e[0] = Math.ceil(e[0] / i) * i, e[1] = Math.floor(e[1] / i) * i + i * 0.5, e[2] = i, e;
}
function ro(t, n) {
  return d.range.apply(d, Zn(t, n));
}
function ao(t, n, e) {
  var r = Zn(t, n);
  if (e) {
    var i = cc.exec(e);
    if (i.shift(), i[8] === "s") {
      var a = d.formatPrefix(Math.max($(r[0]), $(r[1])));
      return i[7] || (i[7] = "." + Pr(a.scale(r[2]))), i[8] = "f", e = d.format(i.join("")), function(u) {
        return e(a.scale(u)) + a.symbol;
      };
    }
    i[7] || (i[7] = "." + R0(i[8], r)), e = i.join("");
  } else
    e = ",." + Pr(r[2]) + "f";
  return d.format(e);
}
var C0 = {
  s: 1,
  g: 1,
  p: 1,
  r: 1,
  e: 1
};
function Pr(t) {
  return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
}
function R0(t, n) {
  var e = Pr(n[2]);
  return t in C0 ? Math.abs(e - Pr(Math.max($(n[0]), $(n[1])))) + +(t !== "e") : e - (t === "%") * 2;
}
d.scale.log = function() {
  return Yc(d.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
};
function Yc(t, n, e, r) {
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
    var o = kr(r.map(i), e ? Math : I0);
    return t.domain(o), r = o.map(a), u;
  }, u.ticks = function() {
    var o = Wn(r), s = [], c = o[0], l = o[1], f = Math.floor(i(c)), h = Math.ceil(i(l)), g = n % 1 ? 2 : n;
    if (isFinite(h - f)) {
      if (e) {
        for (; f < h; f++)
          for (var v = 1; v < g; v++)
            s.push(a(f) * v);
        s.push(a(f));
      } else
        for (s.push(a(f)); f++ < h; )
          for (var v = g - 1; v > 0; v--)
            s.push(a(f) * v);
      for (f = 0; s[f] < c; f++)
        ;
      for (h = s.length; s[h - 1] > l; h--)
        ;
      s = s.slice(f, h);
    }
    return s;
  }, u.tickFormat = function(o, s) {
    if (!arguments.length)
      return Du;
    arguments.length < 2 ? s = Du : typeof s != "function" && (s = d.format(s));
    var c = Math.max(1, n * o / u.ticks().length);
    return function(l) {
      var f = l / a(Math.round(i(l)));
      return f * n < n - 0.5 && (f *= n), f <= c ? s(l) : "";
    };
  }, u.copy = function() {
    return Yc(t.copy(), n, e, r);
  }, eo(u, t);
}
var Du = d.format(".0e"), I0 = {
  floor: function(t) {
    return -Math.ceil(-t);
  },
  ceil: function(t) {
    return -Math.floor(-t);
  }
};
d.scale.pow = function() {
  return $c(d.scale.linear(), 1, [0, 1]);
};
function $c(t, n, e) {
  var r = Re(n), i = Re(1 / n);
  function a(u) {
    return t(r(u));
  }
  return a.invert = function(u) {
    return i(t.invert(u));
  }, a.domain = function(u) {
    return arguments.length ? (t.domain((e = u.map(Number)).map(r)), a) : e;
  }, a.ticks = function(u) {
    return ro(e, u);
  }, a.tickFormat = function(u, o) {
    return ao(e, u, o);
  }, a.nice = function(u) {
    return a.domain(Bc(e, u));
  }, a.exponent = function(u) {
    return arguments.length ? (r = Re(n = u), i = Re(1 / n), t.domain(e.map(r)), a) : n;
  }, a.copy = function() {
    return $c(t.copy(), n, e);
  }, eo(a, t);
}
function Re(t) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t);
  };
}
d.scale.sqrt = function() {
  return d.scale.pow().exponent(0.5);
};
d.scale.ordinal = function() {
  return Qc([], {
    t: "range",
    a: [[]]
  });
};
function Qc(t, n) {
  var e, r, i;
  function a(o) {
    return r[((e.get(o) || (n.t === "range" ? e.set(o, t.push(o)) : NaN)) - 1) % r.length];
  }
  function u(o, s) {
    return d.range(t.length).map(function(c) {
      return o + s * c;
    });
  }
  return a.domain = function(o) {
    if (!arguments.length)
      return t;
    t = [], e = new Jt();
    for (var s = -1, c = o.length, l; ++s < c; )
      e.has(l = o[s]) || e.set(l, t.push(l));
    return a[n.t].apply(a, n.a);
  }, a.range = function(o) {
    return arguments.length ? (r = o, i = 0, n = {
      t: "range",
      a: arguments
    }, a) : r;
  }, a.rangePoints = function(o, s) {
    arguments.length < 2 && (s = 0);
    var c = o[0], l = o[1], f = t.length < 2 ? (c = (c + l) / 2, 0) : (l - c) / (t.length - 1 + s);
    return r = u(c + f * s / 2, f), i = 0, n = {
      t: "rangePoints",
      a: arguments
    }, a;
  }, a.rangeRoundPoints = function(o, s) {
    arguments.length < 2 && (s = 0);
    var c = o[0], l = o[1], f = t.length < 2 ? (c = l = Math.round((c + l) / 2), 0) : (l - c) / (t.length - 1 + s) | 0;
    return r = u(c + Math.round(f * s / 2 + (l - c - (t.length - 1 + s) * f) / 2), f), i = 0, n = {
      t: "rangeRoundPoints",
      a: arguments
    }, a;
  }, a.rangeBands = function(o, s, c) {
    arguments.length < 2 && (s = 0), arguments.length < 3 && (c = s);
    var l = o[1] < o[0], f = o[l - 0], h = o[1 - l], g = (h - f) / (t.length - s + 2 * c);
    return r = u(f + g * c, g), l && r.reverse(), i = g * (1 - s), n = {
      t: "rangeBands",
      a: arguments
    }, a;
  }, a.rangeRoundBands = function(o, s, c) {
    arguments.length < 2 && (s = 0), arguments.length < 3 && (c = s);
    var l = o[1] < o[0], f = o[l - 0], h = o[1 - l], g = Math.floor((h - f) / (t.length - s + 2 * c));
    return r = u(f + Math.round((h - f - (t.length - s) * g) / 2), g), l && r.reverse(), i = Math.round(g * (1 - s)), n = {
      t: "rangeRoundBands",
      a: arguments
    }, a;
  }, a.rangeBand = function() {
    return i;
  }, a.rangeExtent = function() {
    return Wn(n.a[0]);
  }, a.copy = function() {
    return Qc(t, n);
  }, a.domain(t);
}
d.scale.category10 = function() {
  return d.scale.ordinal().range(j0);
};
d.scale.category20 = function() {
  return d.scale.ordinal().range(O0);
};
d.scale.category20b = function() {
  return d.scale.ordinal().range(F0);
};
d.scale.category20c = function() {
  return d.scale.ordinal().range(G0);
};
var j0 = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(Cr), O0 = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(Cr), F0 = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(Cr), G0 = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(Cr);
d.scale.quantile = function() {
  return Vc([], []);
};
function Vc(t, n) {
  var e;
  function r() {
    var a = 0, u = n.length;
    for (e = []; ++a < u; )
      e[a - 1] = d.quantile(t, a / u);
    return i;
  }
  function i(a) {
    if (!isNaN(a = +a))
      return n[d.bisect(e, a)];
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
    return Vc(t, n);
  }, r();
}
d.scale.quantize = function() {
  return Wc(0, 1, [0, 1]);
};
function Wc(t, n, e) {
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
    return Wc(t, n, e);
  }, u();
}
d.scale.threshold = function() {
  return Zc([0.5], [0, 1]);
};
function Zc(t, n) {
  function e(r) {
    if (r <= r)
      return n[d.bisect(t, r)];
  }
  return e.domain = function(r) {
    return arguments.length ? (t = r, e) : t;
  }, e.range = function(r) {
    return arguments.length ? (n = r, e) : n;
  }, e.invertExtent = function(r) {
    return r = n.indexOf(r), [t[r - 1], t[r]];
  }, e.copy = function() {
    return Zc(t, n);
  }, e;
}
d.scale.identity = function() {
  return Xc([0, 1]);
};
function Xc(t) {
  function n(e) {
    return +e;
  }
  return n.invert = n, n.domain = n.range = function(e) {
    return arguments.length ? (t = e.map(n), n) : t;
  }, n.ticks = function(e) {
    return ro(t, e);
  }, n.tickFormat = function(e, r) {
    return ao(t, e, r);
  }, n.copy = function() {
    return Xc(t);
  }, n;
}
d.svg = {};
function U0() {
  return 0;
}
d.svg.arc = function() {
  var t = H0, n = B0, e = U0, r = Ie, i = Kc, a = Jc, u = Y0;
  function o() {
    var c = Math.max(0, +t.apply(this, arguments)), l = Math.max(0, +n.apply(this, arguments)), f = i.apply(this, arguments) - et, h = a.apply(this, arguments) - et, g = Math.abs(h - f), v = f > h ? 0 : 1;
    if (l < c && (p = l, l = c, c = p), g >= Pf)
      return s(l, v) + (c ? s(c, 1 - v) : "") + "Z";
    var p, M, m, b, _ = 0, x = 0, P, y, w, S, z, N, T, L, R = [];
    if ((b = (+u.apply(this, arguments) || 0) / 2) && (m = r === Ie ? Math.sqrt(c * c + l * l) : +r.apply(this, arguments), v || (x *= -1), l && (x = gn(m / l * Math.sin(b))), c && (_ = gn(m / c * Math.sin(b)))), l) {
      P = l * Math.cos(f + x), y = l * Math.sin(f + x), w = l * Math.cos(h - x), S = l * Math.sin(h - x);
      var A = Math.abs(h - f - 2 * x) <= Q ? 0 : 1;
      if (x && je(P, y, w, S) === v ^ A) {
        var D = (f + h) / 2;
        P = l * Math.cos(D), y = l * Math.sin(D), w = S = null;
      }
    } else
      P = y = 0;
    if (c) {
      z = c * Math.cos(h - _), N = c * Math.sin(h - _), T = c * Math.cos(f + _), L = c * Math.sin(f + _);
      var C = Math.abs(f - h + 2 * _) <= Q ? 0 : 1;
      if (_ && je(z, N, T, L) === 1 - v ^ C) {
        var q = (f + h) / 2;
        z = c * Math.cos(q), N = c * Math.sin(q), T = L = null;
      }
    } else
      z = N = 0;
    if (g > O && (p = Math.min(Math.abs(l - c) / 2, +e.apply(this, arguments))) > 1e-3) {
      M = c < l ^ v ? 0 : 1;
      var I = p, F = p;
      if (g < Q) {
        var H = T == null ? [z, N] : w == null ? [P, y] : Ra([P, y], [T, L], [w, S], [z, N]), B = P - H[0], Z = y - H[1], K = w - H[0], ft = S - H[1], Mt = 1 / Math.sin(Math.acos((B * K + Z * ft) / (Math.sqrt(B * B + Z * Z) * Math.sqrt(K * K + ft * ft))) / 2), ht = Math.sqrt(H[0] * H[0] + H[1] * H[1]);
        F = Math.min(p, (c - ht) / (Mt - 1)), I = Math.min(p, (l - ht) / (Mt + 1));
      }
      if (w != null) {
        var yt = Oe(T == null ? [z, N] : [T, L], [P, y], l, I, v), ct = Oe([w, S], [z, N], l, I, v);
        p === I ? R.push("M", yt[0], "A", I, ",", I, " 0 0,", M, " ", yt[1], "A", l, ",", l, " 0 ", 1 - v ^ je(yt[1][0], yt[1][1], ct[1][0], ct[1][1]), ",", v, " ", ct[1], "A", I, ",", I, " 0 0,", M, " ", ct[0]) : R.push("M", yt[0], "A", I, ",", I, " 0 1,", M, " ", ct[0]);
      } else
        R.push("M", P, ",", y);
      if (T != null) {
        var _t = Oe([P, y], [T, L], c, -F, v), wn = Oe([z, N], w == null ? [P, y] : [w, S], c, -F, v);
        p === F ? R.push("L", wn[0], "A", F, ",", F, " 0 0,", M, " ", wn[1], "A", c, ",", c, " 0 ", v ^ je(wn[1][0], wn[1][1], _t[1][0], _t[1][1]), ",", 1 - v, " ", _t[1], "A", F, ",", F, " 0 0,", M, " ", _t[0]) : R.push("L", wn[0], "A", F, ",", F, " 0 0,", M, " ", _t[0]);
      } else
        R.push("L", z, ",", N);
    } else
      R.push("M", P, ",", y), w != null && R.push("A", l, ",", l, " 0 ", A, ",", v, " ", w, ",", S), R.push("L", z, ",", N), T != null && R.push("A", c, ",", c, " 0 ", C, ",", 1 - v, " ", T, ",", L);
    return R.push("Z"), R.join("");
  }
  function s(c, l) {
    return "M0," + c + "A" + c + "," + c + " 0 1," + l + " 0," + -c + "A" + c + "," + c + " 0 1," + l + " 0," + c;
  }
  return o.innerRadius = function(c) {
    return arguments.length ? (t = J(c), o) : t;
  }, o.outerRadius = function(c) {
    return arguments.length ? (n = J(c), o) : n;
  }, o.cornerRadius = function(c) {
    return arguments.length ? (e = J(c), o) : e;
  }, o.padRadius = function(c) {
    return arguments.length ? (r = c == Ie ? Ie : J(c), o) : r;
  }, o.startAngle = function(c) {
    return arguments.length ? (i = J(c), o) : i;
  }, o.endAngle = function(c) {
    return arguments.length ? (a = J(c), o) : a;
  }, o.padAngle = function(c) {
    return arguments.length ? (u = J(c), o) : u;
  }, o.centroid = function() {
    var c = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2, l = (+i.apply(this, arguments) + +a.apply(this, arguments)) / 2 - et;
    return [Math.cos(l) * c, Math.sin(l) * c];
  }, o;
};
var Ie = "auto";
function H0(t) {
  return t.innerRadius;
}
function B0(t) {
  return t.outerRadius;
}
function Kc(t) {
  return t.startAngle;
}
function Jc(t) {
  return t.endAngle;
}
function Y0(t) {
  return t && t.padAngle;
}
function je(t, n, e, r) {
  return (t - e) * n - (n - r) * t > 0 ? 0 : 1;
}
function Oe(t, n, e, r, i) {
  var a = t[0] - n[0], u = t[1] - n[1], o = (i ? r : -r) / Math.sqrt(a * a + u * u), s = o * u, c = -o * a, l = t[0] + s, f = t[1] + c, h = n[0] + s, g = n[1] + c, v = (l + h) / 2, p = (f + g) / 2, M = h - l, m = g - f, b = M * M + m * m, _ = e - r, x = l * g - h * f, P = (m < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * b - x * x)), y = (x * m - M * P) / b, w = (-x * M - m * P) / b, S = (x * m + M * P) / b, z = (-x * M + m * P) / b, N = y - v, T = w - p, L = S - v, R = z - p;
  return N * N + T * T > L * L + R * R && (y = S, w = z), [[y - s, w - c], [y * e / _, w * e / _]];
}
function tl(t) {
  var n = Qn, e = _e, r = me, i = It, a = i.key, u = 0.7;
  function o(s) {
    var c = [], l = [], f = -1, h = s.length, g, v = J(n), p = J(e);
    function M() {
      c.push("M", i(t(l), u));
    }
    for (; ++f < h; )
      r.call(this, g = s[f], f) ? l.push([+v.call(this, g, f), +p.call(this, g, f)]) : l.length && (M(), l = []);
    return l.length && M(), c.length ? c.join("") : null;
  }
  return o.x = function(s) {
    return arguments.length ? (n = s, o) : n;
  }, o.y = function(s) {
    return arguments.length ? (e = s, o) : e;
  }, o.defined = function(s) {
    return arguments.length ? (r = s, o) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (typeof s == "function" ? a = i = s : a = (i = io.get(s) || It).key, o) : a;
  }, o.tension = function(s) {
    return arguments.length ? (u = s, o) : u;
  }, o;
}
d.svg.line = function() {
  return tl(ot);
};
var io = d.map({
  linear: It,
  "linear-closed": nl,
  step: $0,
  "step-before": oo,
  "step-after": uo,
  basis: el,
  "basis-open": Z0,
  "basis-closed": X0,
  bundle: K0,
  cardinal: W0,
  "cardinal-open": Q0,
  "cardinal-closed": V0,
  monotone: n1
});
io.forEach(function(t, n) {
  n.key = t, n.closed = /-closed$/.test(t);
});
function It(t) {
  return t.length > 1 ? t.join("L") : t + "Z";
}
function nl(t) {
  return t.join("L") + "Z";
}
function $0(t) {
  for (var n = 0, e = t.length, r = t[0], i = [r[0], ",", r[1]]; ++n < e; )
    i.push("H", (r[0] + (r = t[n])[0]) / 2, "V", r[1]);
  return e > 1 && i.push("H", r[0]), i.join("");
}
function oo(t) {
  for (var n = 0, e = t.length, r = t[0], i = [r[0], ",", r[1]]; ++n < e; )
    i.push("V", (r = t[n])[1], "H", r[0]);
  return i.join("");
}
function uo(t) {
  for (var n = 0, e = t.length, r = t[0], i = [r[0], ",", r[1]]; ++n < e; )
    i.push("H", (r = t[n])[0], "V", r[1]);
  return i.join("");
}
function Q0(t, n) {
  return t.length < 4 ? It(t) : t[1] + Fr(t.slice(1, -1), so(t, n));
}
function V0(t, n) {
  return t.length < 3 ? nl(t) : t[0] + Fr((t.push(t[0]), t), so([t[t.length - 2]].concat(t, [t[1]]), n));
}
function W0(t, n) {
  return t.length < 3 ? It(t) : t[0] + Fr(t, so(t, n));
}
function Fr(t, n) {
  if (n.length < 1 || t.length != n.length && t.length != n.length + 2)
    return It(t);
  var e = t.length != n.length, r = "", i = t[0], a = t[1], u = n[0], o = u, s = 1;
  if (e && (r += "Q" + (a[0] - u[0] * 2 / 3) + "," + (a[1] - u[1] * 2 / 3) + "," + a[0] + "," + a[1], i = t[1], s = 2), n.length > 1) {
    o = n[1], a = t[s], s++, r += "C" + (i[0] + u[0]) + "," + (i[1] + u[1]) + "," + (a[0] - o[0]) + "," + (a[1] - o[1]) + "," + a[0] + "," + a[1];
    for (var c = 2; c < n.length; c++, s++)
      a = t[s], o = n[c], r += "S" + (a[0] - o[0]) + "," + (a[1] - o[1]) + "," + a[0] + "," + a[1];
  }
  if (e) {
    var l = t[s];
    r += "Q" + (a[0] + o[0] * 2 / 3) + "," + (a[1] + o[1] * 2 / 3) + "," + l[0] + "," + l[1];
  }
  return r;
}
function so(t, n) {
  for (var e = [], r = (1 - n) / 2, i, a = t[0], u = t[1], o = 1, s = t.length; ++o < s; )
    i = a, a = u, u = t[o], e.push([r * (u[0] - i[0]), r * (u[1] - i[1])]);
  return e;
}
function el(t) {
  if (t.length < 3)
    return It(t);
  var n = 1, e = t.length, r = t[0], i = r[0], a = r[1], u = [i, i, i, (r = t[1])[0]], o = [a, a, a, r[1]], s = [i, ",", a, "L", qt(Mn, u), ",", qt(Mn, o)];
  for (t.push(t[e - 1]); ++n <= e; )
    r = t[n], u.shift(), u.push(r[0]), o.shift(), o.push(r[1]), co(s, u, o);
  return t.pop(), s.push("L", r), s.join("");
}
function Z0(t) {
  if (t.length < 4)
    return It(t);
  for (var n = [], e = -1, r = t.length, i, a = [0], u = [0]; ++e < 3; )
    i = t[e], a.push(i[0]), u.push(i[1]);
  for (n.push(qt(Mn, a) + "," + qt(Mn, u)), --e; ++e < r; )
    i = t[e], a.shift(), a.push(i[0]), u.shift(), u.push(i[1]), co(n, a, u);
  return n.join("");
}
function X0(t) {
  for (var n, e = -1, r = t.length, i = r + 4, a, u = [], o = []; ++e < 4; )
    a = t[e % r], u.push(a[0]), o.push(a[1]);
  for (n = [qt(Mn, u), ",", qt(Mn, o)], --e; ++e < i; )
    a = t[e % r], u.shift(), u.push(a[0]), o.shift(), o.push(a[1]), co(n, u, o);
  return n.join("");
}
function K0(t, n) {
  var e = t.length - 1;
  if (e)
    for (var r = t[0][0], i = t[0][1], a = t[e][0] - r, u = t[e][1] - i, o = -1, s, c; ++o <= e; )
      s = t[o], c = o / e, s[0] = n * s[0] + (1 - n) * (r + c * a), s[1] = n * s[1] + (1 - n) * (i + c * u);
  return el(t);
}
function qt(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3];
}
var Cu = [0, 2 / 3, 1 / 3, 0], Ru = [0, 1 / 3, 2 / 3, 0], Mn = [0, 1 / 6, 2 / 3, 1 / 6];
function co(t, n, e) {
  t.push("C", qt(Cu, n), ",", qt(Cu, e), ",", qt(Ru, n), ",", qt(Ru, e), ",", qt(Mn, n), ",", qt(Mn, e));
}
function Ua(t, n) {
  return (n[1] - t[1]) / (n[0] - t[0]);
}
function J0(t) {
  for (var n = 0, e = t.length - 1, r = [], i = t[0], a = t[1], u = r[0] = Ua(i, a); ++n < e; )
    r[n] = (u + (u = Ua(i = a, a = t[n + 1]))) / 2;
  return r[n] = u, r;
}
function t1(t) {
  for (var n = [], e, r, i, a, u = J0(t), o = -1, s = t.length - 1; ++o < s; )
    e = Ua(t[o], t[o + 1]), $(e) < O ? u[o] = u[o + 1] = 0 : (r = u[o] / e, i = u[o + 1] / e, a = r * r + i * i, a > 9 && (a = e * 3 / Math.sqrt(a), u[o] = a * r, u[o + 1] = a * i));
  for (o = -1; ++o <= s; )
    a = (t[Math.min(s, o + 1)][0] - t[Math.max(0, o - 1)][0]) / (6 * (1 + u[o] * u[o])), n.push([a || 0, u[o] * a || 0]);
  return n;
}
function n1(t) {
  return t.length < 3 ? It(t) : t[0] + Fr(t, t1(t));
}
d.svg.line.radial = function() {
  var t = tl(rl);
  return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
};
function rl(t) {
  for (var n, e = -1, r = t.length, i, a; ++e < r; )
    n = t[e], i = n[0], a = n[1] - et, n[0] = i * Math.cos(a), n[1] = i * Math.sin(a);
  return t;
}
function al(t) {
  var n = Qn, e = Qn, r = 0, i = _e, a = me, u = It, o = u.key, s = u, c = "L", l = 0.7;
  function f(h) {
    var g = [], v = [], p = [], M = -1, m = h.length, b, _ = J(n), x = J(r), P = n === e ? function() {
      return w;
    } : J(e), y = r === i ? function() {
      return S;
    } : J(i), w, S;
    function z() {
      g.push("M", u(t(p), l), c, s(t(v.reverse()), l), "Z");
    }
    for (; ++M < m; )
      a.call(this, b = h[M], M) ? (v.push([w = +_.call(this, b, M), S = +x.call(this, b, M)]), p.push([+P.call(this, b, M), +y.call(this, b, M)])) : v.length && (z(), v = [], p = []);
    return v.length && z(), g.length ? g.join("") : null;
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
    return arguments.length ? (typeof h == "function" ? o = u = h : o = (u = io.get(h) || It).key, s = u.reverse || u, c = u.closed ? "M" : "L", f) : o;
  }, f.tension = function(h) {
    return arguments.length ? (l = h, f) : l;
  }, f;
}
oo.reverse = uo;
uo.reverse = oo;
d.svg.area = function() {
  return al(ot);
};
d.svg.area.radial = function() {
  var t = al(rl);
  return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
};
d.svg.chord = function() {
  var t = Ji, n = to, e = e1, r = Kc, i = Jc;
  function a(l, f) {
    var h = u(this, t, l, f), g = u(this, n, l, f);
    return "M" + h.p0 + s(h.r, h.p1, h.a1 - h.a0) + (o(h, g) ? c(h.r, h.p1, h.r, h.p0) : c(h.r, h.p1, g.r, g.p0) + s(g.r, g.p1, g.a1 - g.a0) + c(g.r, g.p1, h.r, h.p0)) + "Z";
  }
  function u(l, f, h, g) {
    var v = f.call(l, h, g), p = e.call(l, v, g), M = r.call(l, v, g) - et, m = i.call(l, v, g) - et;
    return {
      r: p,
      a0: M,
      a1: m,
      p0: [p * Math.cos(M), p * Math.sin(M)],
      p1: [p * Math.cos(m), p * Math.sin(m)]
    };
  }
  function o(l, f) {
    return l.a0 == f.a0 && l.a1 == f.a1;
  }
  function s(l, f, h) {
    return "A" + l + "," + l + " 0 " + +(h > Q) + ",1 " + f;
  }
  function c(l, f, h, g) {
    return "Q 0,0 " + g;
  }
  return a.radius = function(l) {
    return arguments.length ? (e = J(l), a) : e;
  }, a.source = function(l) {
    return arguments.length ? (t = J(l), a) : t;
  }, a.target = function(l) {
    return arguments.length ? (n = J(l), a) : n;
  }, a.startAngle = function(l) {
    return arguments.length ? (r = J(l), a) : r;
  }, a.endAngle = function(l) {
    return arguments.length ? (i = J(l), a) : i;
  }, a;
};
function e1(t) {
  return t.radius;
}
d.svg.diagonal = function() {
  var t = Ji, n = to, e = il;
  function r(i, a) {
    var u = t.call(this, i, a), o = n.call(this, i, a), s = (u.y + o.y) / 2, c = [u, {
      x: u.x,
      y: s
    }, {
      x: o.x,
      y: s
    }, o];
    return c = c.map(e), "M" + c[0] + "C" + c[1] + " " + c[2] + " " + c[3];
  }
  return r.source = function(i) {
    return arguments.length ? (t = J(i), r) : t;
  }, r.target = function(i) {
    return arguments.length ? (n = J(i), r) : n;
  }, r.projection = function(i) {
    return arguments.length ? (e = i, r) : e;
  }, r;
};
function il(t) {
  return [t.x, t.y];
}
d.svg.diagonal.radial = function() {
  var t = d.svg.diagonal(), n = il, e = t.projection;
  return t.projection = function(r) {
    return arguments.length ? e(r1(n = r)) : n;
  }, t;
};
function r1(t) {
  return function() {
    var n = t.apply(this, arguments), e = n[0], r = n[1] - et;
    return [e * Math.cos(r), e * Math.sin(r)];
  };
}
d.svg.symbol = function() {
  var t = i1, n = a1;
  function e(r, i) {
    return (ul.get(t.call(this, r, i)) || ol)(n.call(this, r, i));
  }
  return e.type = function(r) {
    return arguments.length ? (t = J(r), e) : t;
  }, e.size = function(r) {
    return arguments.length ? (n = J(r), e) : n;
  }, e;
};
function a1() {
  return 64;
}
function i1() {
  return "circle";
}
function ol(t) {
  var n = Math.sqrt(t / Q);
  return "M0," + n + "A" + n + "," + n + " 0 1,1 0," + -n + "A" + n + "," + n + " 0 1,1 0," + n + "Z";
}
var ul = d.map({
  circle: ol,
  cross: function(t) {
    var n = Math.sqrt(t / 5) / 2;
    return "M" + -3 * n + "," + -n + "H" + -n + "V" + -3 * n + "H" + n + "V" + -n + "H" + 3 * n + "V" + n + "H" + n + "V" + 3 * n + "H" + -n + "V" + n + "H" + -3 * n + "Z";
  },
  diamond: function(t) {
    var n = Math.sqrt(t / (2 * Iu)), e = n * Iu;
    return "M0," + -n + "L" + e + ",0 0," + n + " " + -e + ",0Z";
  },
  square: function(t) {
    var n = Math.sqrt(t) / 2;
    return "M" + -n + "," + -n + "L" + n + "," + -n + " " + n + "," + n + " " + -n + "," + n + "Z";
  },
  "triangle-down": function(t) {
    var n = Math.sqrt(t / Fe), e = n * Fe / 2;
    return "M0," + e + "L" + n + "," + -e + " " + -n + "," + -e + "Z";
  },
  "triangle-up": function(t) {
    var n = Math.sqrt(t / Fe), e = n * Fe / 2;
    return "M0," + -e + "L" + n + "," + e + " " + -n + "," + e + "Z";
  }
});
d.svg.symbolTypes = ul.keys();
var Fe = Math.sqrt(3), Iu = Math.tan(30 * Y);
X.transition = function(t) {
  for (var n = zn || ++cl, e = fo(t), r = [], i, a, u = Je || {
    time: Date.now(),
    ease: Rh,
    delay: 0,
    duration: 250
  }, o = -1, s = this.length; ++o < s; ) {
    r.push(i = []);
    for (var c = this[o], l = -1, f = c.length; ++l < f; )
      (a = c[l]) && Gr(a, l, e, n, u), i.push(a);
  }
  return be(r, e, n);
};
X.interrupt = function(t) {
  return this.each(t == null ? Ke : sl(fo(t)));
};
var Ke = sl(fo());
function sl(t) {
  return function() {
    var n, e, r;
    (n = this[t]) && (r = n[e = n.active]) && (r.timer.c = null, r.timer.t = NaN, --n.count ? delete n[e] : delete this[t], n.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
  };
}
function be(t, n, e) {
  return Lr(t, it), t.namespace = n, t.id = e, t;
}
var it = [], cl = 0, zn, Je;
it.call = X.call;
it.empty = X.empty;
it.node = X.node;
it.size = X.size;
d.transition = function(t, n) {
  return t && t.transition ? zn ? t.transition(n) : t : d.selection().transition(t);
};
d.transition.prototype = it;
it.select = function(t) {
  var n = this.id, e = this.namespace, r = [], i, a, u;
  t = Fi(t);
  for (var o = -1, s = this.length; ++o < s; ) {
    r.push(i = []);
    for (var c = this[o], l = -1, f = c.length; ++l < f; )
      (u = c[l]) && (a = t.call(u, u.__data__, l, o)) ? ("__data__" in u && (a.__data__ = u.__data__), Gr(a, l, e, n, u[e][n]), i.push(a)) : i.push(null);
  }
  return be(r, e, n);
};
it.selectAll = function(t) {
  var n = this.id, e = this.namespace, r = [], i, a, u, o, s;
  t = Hs(t);
  for (var c = -1, l = this.length; ++c < l; )
    for (var f = this[c], h = -1, g = f.length; ++h < g; )
      if (u = f[h]) {
        s = u[e][n], a = t.call(u, u.__data__, h, c), r.push(i = []);
        for (var v = -1, p = a.length; ++v < p; )
          (o = a[v]) && Gr(o, v, e, n, s), i.push(o);
      }
  return be(r, e, n);
};
it.filter = function(t) {
  var n = [], e, r, i;
  typeof t != "function" && (t = Qs(t));
  for (var a = 0, u = this.length; a < u; a++) {
    n.push(e = []);
    for (var r = this[a], o = 0, s = r.length; o < s; o++)
      (i = r[o]) && t.call(i, i.__data__, o, a) && e.push(i);
  }
  return be(n, this.namespace, this.id);
};
it.tween = function(t, n) {
  var e = this.id, r = this.namespace;
  return arguments.length < 2 ? this.node()[r][e].tween.get(t) : tn(this, n == null ? function(i) {
    i[r][e].tween.remove(t);
  } : function(i) {
    i[r][e].tween.set(t, n);
  });
};
function lo(t, n, e, r) {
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
  var e = t == "transform" ? Rc : Rn, r = d.ns.qualify(t);
  function i() {
    this.removeAttribute(r);
  }
  function a() {
    this.removeAttributeNS(r.space, r.local);
  }
  function u(s) {
    return s == null ? i : (s += "", function() {
      var c = this.getAttribute(r), l;
      return c !== s && (l = e(c, s), function(f) {
        this.setAttribute(r, l(f));
      });
    });
  }
  function o(s) {
    return s == null ? a : (s += "", function() {
      var c = this.getAttributeNS(r.space, r.local), l;
      return c !== s && (l = e(c, s), function(f) {
        this.setAttributeNS(r.space, r.local, l(f));
      });
    });
  }
  return lo(this, "attr." + t, n, r.local ? o : u);
};
it.attrTween = function(t, n) {
  var e = d.ns.qualify(t);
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
      return o !== u && (s = Rn(o, u), function(c) {
        this.style.setProperty(t, s(c), e);
      });
    });
  }
  return lo(this, "style." + t, n, a);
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
  return lo(this, "text", t, o1);
};
function o1(t) {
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
  return arguments.length < 1 ? this.node()[e][n].ease : (typeof t != "function" && (t = d.ease.apply(d, arguments)), tn(this, function(r) {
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
    var i = Je, a = zn;
    try {
      zn = e, tn(this, function(u, o, s) {
        Je = u[r][e], t.call(u, u.__data__, o, s);
      });
    } finally {
      Je = i, zn = a;
    }
  } else
    tn(this, function(u) {
      var o = u[r][e];
      (o.event || (o.event = d.dispatch("start", "end", "interrupt"))).on(t, n);
    });
  return this;
};
it.transition = function() {
  for (var t = this.id, n = ++cl, e = this.namespace, r = [], i, a, u, o, s = 0, c = this.length; s < c; s++) {
    r.push(i = []);
    for (var a = this[s], l = 0, f = a.length; l < f; l++)
      (u = a[l]) && (o = u[e][t], Gr(u, l, e, n, {
        time: o.time,
        ease: o.ease,
        delay: o.delay + o.duration,
        duration: o.duration
      })), i.push(u);
  }
  return be(r, e, n);
};
function fo(t) {
  return t == null ? "__transition__" : "__transition_" + t + "__";
}
function Gr(t, n, e, r, i) {
  var a = t[e] || (t[e] = {
    active: 0,
    count: 0
  }), u = a[r], o, s, c, l, f;
  function h(p) {
    var M = u.delay;
    if (s.t = M + o, M <= p)
      return g(p - M);
    s.c = g;
  }
  function g(p) {
    var M = a.active, m = a[M];
    m && (m.timer.c = null, m.timer.t = NaN, --a.count, delete a[M], m.event && m.event.interrupt.call(t, t.__data__, m.index));
    for (var b in a)
      if (+b < r) {
        var _ = a[b];
        _.timer.c = null, _.timer.t = NaN, --a.count, delete a[b];
      }
    s.c = v, fr(function() {
      return s.c && v(p || 1) && (s.c = null, s.t = NaN), 1;
    }, 0, o), a.active = r, u.event && u.event.start.call(t, t.__data__, n), f = [], u.tween.forEach(function(x, P) {
      (P = P.call(t, t.__data__, n)) && f.push(P);
    }), l = u.ease, c = u.duration;
  }
  function v(p) {
    for (var M = p / c, m = l(M), b = f.length; b > 0; )
      f[--b].call(t, m);
    if (M >= 1)
      return u.event && u.event.end.call(t, t.__data__, n), --a.count ? delete a[r] : delete t[e], 1;
  }
  u || (o = i.time, s = fr(h, 0, o), u = a[r] = {
    tween: new Jt(),
    time: o,
    timer: s,
    delay: i.delay,
    duration: i.duration,
    ease: i.ease,
    index: n
  }, i = null, ++a.count);
}
d.svg.axis = function() {
  var t = d.scale.linear(), n = ju, e = 6, r = 6, i = 3, a = [10], u = null, o;
  function s(c) {
    c.each(function() {
      var l = d.select(this), f = this.__chart__ || t, h = this.__chart__ = t.copy(), g = u ?? (h.ticks ? h.ticks.apply(h, a) : h.domain()), v = o ?? (h.tickFormat ? h.tickFormat.apply(h, a) : ot), p = l.selectAll(".tick").data(g, h), M = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", O), m = d.transition(p.exit()).style("opacity", O).remove(), b = d.transition(p.order()).style("opacity", 1), _ = Math.max(e, 0) + i, x, P = Xe(h), y = l.selectAll(".domain").data([0]), w = (y.enter().append("path").attr("class", "domain"), d.transition(y));
      M.append("line"), M.append("text");
      var S = M.select("line"), z = b.select("line"), N = p.select("text").text(v), T = M.select("text"), L = b.select("text"), R = n === "top" || n === "left" ? -1 : 1, A, D, C, q;
      if (n === "bottom" || n === "top" ? (x = s1, A = "x", C = "y", D = "x2", q = "y2", N.attr("dy", R < 0 ? "0em" : ".71em").style("text-anchor", "middle"), w.attr("d", "M" + P[0] + "," + R * r + "V0H" + P[1] + "V" + R * r)) : (x = c1, A = "y", C = "x", D = "y2", q = "x2", N.attr("dy", ".32em").style("text-anchor", R < 0 ? "end" : "start"), w.attr("d", "M" + R * r + "," + P[0] + "H0V" + P[1] + "H" + R * r)), S.attr(q, R * e), T.attr(C, R * _), z.attr(D, 0).attr(q, R * e), L.attr(A, 0).attr(C, R * _), h.rangeBand) {
        var I = h, F = I.rangeBand() / 2;
        f = h = function(H) {
          return I(H) + F;
        };
      } else
        f.rangeBand ? f = h : m.call(x, h, f);
      M.call(x, f, h), b.call(x, h, h);
    });
  }
  return s.scale = function(c) {
    return arguments.length ? (t = c, s) : t;
  }, s.orient = function(c) {
    return arguments.length ? (n = c in u1 ? c + "" : ju, s) : n;
  }, s.ticks = function() {
    return arguments.length ? (a = Yt(arguments), s) : a;
  }, s.tickValues = function(c) {
    return arguments.length ? (u = c, s) : u;
  }, s.tickFormat = function(c) {
    return arguments.length ? (o = c, s) : o;
  }, s.tickSize = function(c) {
    var l = arguments.length;
    return l ? (e = +c, r = +arguments[l - 1], s) : e;
  }, s.innerTickSize = function(c) {
    return arguments.length ? (e = +c, s) : e;
  }, s.outerTickSize = function(c) {
    return arguments.length ? (r = +c, s) : r;
  }, s.tickPadding = function(c) {
    return arguments.length ? (i = +c, s) : i;
  }, s.tickSubdivide = function() {
    return arguments.length && s;
  }, s;
};
var ju = "bottom", u1 = {
  top: 1,
  right: 1,
  bottom: 1,
  left: 1
};
function s1(t, n, e) {
  t.attr("transform", function(r) {
    var i = n(r);
    return "translate(" + (isFinite(i) ? i : e(r)) + ",0)";
  });
}
function c1(t, n, e) {
  t.attr("transform", function(r) {
    var i = n(r);
    return "translate(0," + (isFinite(i) ? i : e(r)) + ")";
  });
}
d.svg.brush = function() {
  var t = Ii(l, "brushstart", "brush", "brushend"), n = null, e = null, r = [0, 0], i = [0, 0], a, u, o = !0, s = !0, c = la[0];
  function l(p) {
    p.each(function() {
      var M = d.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", v).on("touchstart.brush", v), m = M.selectAll(".background").data([0]);
      m.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), M.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
      var b = M.selectAll(".resize").data(c, ot);
      b.exit().remove(), b.enter().append("g").attr("class", function(y) {
        return "resize " + y;
      }).style("cursor", function(y) {
        return l1[y];
      }).append("rect").attr("x", function(y) {
        return /[ew]$/.test(y) ? -3 : null;
      }).attr("y", function(y) {
        return /^[ns]/.test(y) ? -3 : null;
      }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", l.empty() ? "none" : null);
      var _ = d.transition(M), x = d.transition(m), P;
      n && (P = Xe(n), x.attr("x", P[0]).attr("width", P[1] - P[0]), h(_)), e && (P = Xe(e), x.attr("y", P[0]).attr("height", P[1] - P[0]), g(_)), f(_);
    });
  }
  l.event = function(p) {
    p.each(function() {
      var M = t.of(this, arguments), m = {
        x: r,
        y: i,
        i: a,
        j: u
      }, b = this.__chart__ || m;
      this.__chart__ = m, zn ? d.select(this).transition().each("start.brush", function() {
        a = b.i, u = b.j, r = b.x, i = b.y, M({
          type: "brushstart"
        });
      }).tween("brush:brush", function() {
        var _ = Sr(r, m.x), x = Sr(i, m.y);
        return a = u = null, function(P) {
          r = m.x = _(P), i = m.y = x(P), M({
            type: "brush",
            mode: "resize"
          });
        };
      }).each("end.brush", function() {
        a = m.i, u = m.j, M({
          type: "brush",
          mode: "resize"
        }), M({
          type: "brushend"
        });
      }) : (M({
        type: "brushstart"
      }), M({
        type: "brush",
        mode: "resize"
      }), M({
        type: "brushend"
      }));
    });
  };
  function f(p) {
    p.selectAll(".resize").attr("transform", function(M) {
      return "translate(" + r[+/e$/.test(M)] + "," + i[+/^s/.test(M)] + ")";
    });
  }
  function h(p) {
    p.select(".extent").attr("x", r[0]), p.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
  }
  function g(p) {
    p.select(".extent").attr("y", i[0]), p.selectAll(".extent,.e>rect,.w>rect").attr("height", i[1] - i[0]);
  }
  function v() {
    var p = this, M = d.select(d.event.target), m = t.of(p, arguments), b = d.select(p), _ = M.datum(), x = !/^(n|s)$/.test(_) && n, P = !/^(e|w)$/.test(_) && e, y = M.classed("extent"), w = ir(p), S, z = d.mouse(p), N, T = d.select(yn(p)).on("keydown.brush", A).on("keyup.brush", D);
    if (d.event.changedTouches ? T.on("touchmove.brush", C).on("touchend.brush", I) : T.on("mousemove.brush", C).on("mouseup.brush", I), b.interrupt().selectAll("*").interrupt(), y)
      z[0] = r[0] - z[0], z[1] = i[0] - z[1];
    else if (_) {
      var L = +/w$/.test(_), R = +/^n/.test(_);
      N = [r[1 - L] - z[0], i[1 - R] - z[1]], z[0] = r[L], z[1] = i[R];
    } else
      d.event.altKey && (S = z.slice());
    b.style("pointer-events", "none").selectAll(".resize").style("display", null), d.select("body").style("cursor", M.style("cursor")), m({
      type: "brushstart"
    }), C();
    function A() {
      d.event.keyCode == 32 && (y || (S = null, z[0] -= r[1], z[1] -= i[1], y = 2), un());
    }
    function D() {
      d.event.keyCode == 32 && y == 2 && (z[0] += r[1], z[1] += i[1], y = 0, un());
    }
    function C() {
      var F = d.mouse(p), H = !1;
      N && (F[0] += N[0], F[1] += N[1]), y || (d.event.altKey ? (S || (S = [(r[0] + r[1]) / 2, (i[0] + i[1]) / 2]), z[0] = r[+(F[0] < S[0])], z[1] = i[+(F[1] < S[1])]) : S = null), x && q(F, n, 0) && (h(b), H = !0), P && q(F, e, 1) && (g(b), H = !0), H && (f(b), m({
        type: "brush",
        mode: y ? "move" : "resize"
      }));
    }
    function q(F, H, B) {
      var Z = Xe(H), K = Z[0], ft = Z[1], Mt = z[B], ht = B ? i : r, yt = ht[1] - ht[0], ct, _t;
      if (y && (K -= Mt, ft -= yt + Mt), ct = (B ? s : o) ? Math.max(K, Math.min(ft, F[B])) : F[B], y ? _t = (ct += Mt) + yt : (S && (Mt = Math.max(K, Math.min(ft, 2 * S[B] - ct))), Mt < ct ? (_t = ct, ct = Mt) : _t = Mt), ht[0] != ct || ht[1] != _t)
        return B ? u = null : a = null, ht[0] = ct, ht[1] = _t, !0;
    }
    function I() {
      C(), b.style("pointer-events", "all").selectAll(".resize").style("display", l.empty() ? "none" : null), d.select("body").style("cursor", null), T.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), w(), m({
        type: "brushend"
      });
    }
  }
  return l.x = function(p) {
    return arguments.length ? (n = p, c = la[!n << 1 | !e], l) : n;
  }, l.y = function(p) {
    return arguments.length ? (e = p, c = la[!n << 1 | !e], l) : e;
  }, l.clamp = function(p) {
    return arguments.length ? (n && e ? (o = !!p[0], s = !!p[1]) : n ? o = !!p : e && (s = !!p), l) : n && e ? [o, s] : n ? o : e ? s : null;
  }, l.extent = function(p) {
    var M, m, b, _, x;
    return arguments.length ? (n && (M = p[0], m = p[1], e && (M = M[0], m = m[0]), a = [M, m], n.invert && (M = n(M), m = n(m)), m < M && (x = M, M = m, m = x), (M != r[0] || m != r[1]) && (r = [M, m])), e && (b = p[0], _ = p[1], n && (b = b[1], _ = _[1]), u = [b, _], e.invert && (b = e(b), _ = e(_)), _ < b && (x = b, b = _, _ = x), (b != i[0] || _ != i[1]) && (i = [b, _])), l) : (n && (a ? (M = a[0], m = a[1]) : (M = r[0], m = r[1], n.invert && (M = n.invert(M), m = n.invert(m)), m < M && (x = M, M = m, m = x))), e && (u ? (b = u[0], _ = u[1]) : (b = i[0], _ = i[1], e.invert && (b = e.invert(b), _ = e.invert(_)), _ < b && (x = b, b = _, _ = x))), n && e ? [[M, b], [m, _]] : n ? [M, m] : e && [b, _]);
  }, l.clear = function() {
    return l.empty() || (r = [0, 0], i = [0, 0], a = u = null), l;
  }, l.empty = function() {
    return !!n && r[0] == r[1] || !!e && i[0] == i[1];
  }, d.rebind(l, t, "on");
};
var l1 = {
  n: "ns-resize",
  e: "ew-resize",
  s: "ns-resize",
  w: "ew-resize",
  nw: "nwse-resize",
  ne: "nesw-resize",
  se: "nwse-resize",
  sw: "nesw-resize"
}, la = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], ho = G.format = lc.timeFormat, ll = ho.utc, fl = ll("%Y-%m-%dT%H:%M:%S.%LZ");
ho.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? go : fl;
function go(t) {
  return t.toISOString();
}
go.parse = function(t) {
  var n = new Date(t);
  return isNaN(n) ? null : n;
};
go.toString = fl.toString;
G.second = Cn(function(t) {
  return new lt(Math.floor(t / 1e3) * 1e3);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 1e3);
}, function(t) {
  return t.getSeconds();
});
G.seconds = G.second.range;
G.seconds.utc = G.second.utc.range;
G.minute = Cn(function(t) {
  return new lt(Math.floor(t / 6e4) * 6e4);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 6e4);
}, function(t) {
  return t.getMinutes();
});
G.minutes = G.minute.range;
G.minutes.utc = G.minute.utc.range;
G.hour = Cn(function(t) {
  var n = t.getTimezoneOffset() / 60;
  return new lt((Math.floor(t / 36e5 - n) + n) * 36e5);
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
function po(t, n, e) {
  function r(a) {
    return t(a);
  }
  r.invert = function(a) {
    return Sn(t.invert(a));
  }, r.domain = function(a) {
    return arguments.length ? (t.domain(a), r) : t.domain().map(Sn);
  };
  function i(a, u) {
    var o = a[1] - a[0], s = o / u, c = d.bisect(Ge, s);
    return c == Ge.length ? [n.year, Zn(a.map(function(l) {
      return l / 31536e6;
    }), u)[2]] : c ? n[s / Ge[c - 1] < Ge[c] / s ? c - 1 : c] : [h1, Zn(a, u)[2]];
  }
  return r.nice = function(a, u) {
    var o = r.domain(), s = Wn(o), c = a == null ? i(s, 10) : typeof a == "number" && i(s, a);
    c && (a = c[0], u = c[1]);
    function l(f) {
      return !isNaN(f) && !a.range(f, Sn(+f + 1), u).length;
    }
    return r.domain(kr(o, u > 1 ? {
      floor: function(f) {
        for (; l(f = a.floor(f)); )
          f = Sn(f - 1);
        return f;
      },
      ceil: function(f) {
        for (; l(f = a.ceil(f)); )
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
    return po(t.copy(), n, e);
  }, eo(r, t);
}
function Sn(t) {
  return new Date(t);
}
var Ge = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Mo = [[G.second, 1], [G.second, 5], [G.second, 15], [G.second, 30], [G.minute, 1], [G.minute, 5], [G.minute, 15], [G.minute, 30], [G.hour, 1], [G.hour, 3], [G.hour, 6], [G.hour, 12], [G.day, 1], [G.day, 2], [G.week, 1], [G.month, 1], [G.month, 3], [G.year, 1]], f1 = ho.multi([[".%L", function(t) {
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
}], ["%Y", me]]), h1 = {
  range: function(t, n, e) {
    return d.range(Math.ceil(t / e) * e, +n, e).map(Sn);
  },
  floor: ot,
  ceil: ot
};
Mo.year = G.year;
G.scale = function() {
  return po(d.scale.linear(), Mo, f1);
};
var hl = Mo.map(function(t) {
  return [t[0].utc, t[1]];
}), g1 = ll.multi([[".%L", function(t) {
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
}], ["%Y", me]]);
hl.year = G.year.utc;
G.scale.utc = function() {
  return po(d.scale.linear(), hl, g1);
};
d.text = Qi(function(t) {
  return t.responseText;
});
d.json = function(t, n) {
  return Ir(t, "application/json", p1, n);
};
function p1(t) {
  return JSON.parse(t.responseText);
}
d.html = function(t, n) {
  return Ir(t, "text/html", d1, n);
};
function d1(t) {
  var n = dt.createRange();
  return n.selectNode(dt.body), n.createContextualFragment(t.responseText);
}
d.xml = Qi(function(t) {
  return t.responseXML;
});
var he = Math.PI / 180, fa = 180 / Math.PI;
d.geo.zoom = function() {
  var t, n, e, r = 0, i = y1(a, "zoomstart", "zoom", "zoomend"), a = d.behavior.zoom().on("zoomstart", function() {
    var f = d.mouse(this), h = Ue(t.rotate()), g = Ou(t, f);
    g && (e = g), u.call(a, "zoom", function() {
      t.scale(o.k = d.event.scale);
      var v = d.mouse(this), p = Fu(e, Ou(t, v));
      t.rotate(o.r = ga(h = p ? ha(h, p) : ha(M1(t, f, v), h))), f = v, c(i.of(this, arguments));
    }), s(i.of(this, arguments));
  }).on("zoomend", function() {
    u.call(a, "zoom", null), l(i.of(this, arguments));
  }), u = a.on, o = { r: [0, 0, 0], k: 1 };
  a.rotateTo = function(f) {
    var h = Fu(Ha(f), Ha([-o.r[0], -o.r[1]]));
    return ga(ha(Ue(o.r), h));
  }, a.projection = function(f) {
    return arguments.length ? (t = f, o = { r: t.rotate(), k: t.scale() }, a.scale(o.k)) : t;
  }, a.duration = function(f) {
    return arguments.length ? (n = f, a) : n;
  }, a.event = function(f) {
    f.each(function() {
      var h = d.select(this), g = i.of(this, arguments), v = o, p = d.transition(h);
      if (p !== h) {
        p.each("start.zoom", function() {
          this.__chart__ && (o = this.__chart__, o.hasOwnProperty("r") || (o.r = t.rotate())), t.rotate(o.r).scale(o.k), s(g);
        }).tween("zoom:zoom", function() {
          var M = a.size()[0], m = v1(Ue(o.r), Ue(v.r)), b = d.geo.distance(o.r, v.r), _ = d.interpolateZoom([0, 0, M / o.k], [b, 0, M / v.k]);
          return n && p.duration(n(_.duration * 1e-3)), function(x) {
            var P = _(x);
            this.__chart__ = o = { r: ga(m(P[0] / b)), k: M / P[2] }, t.rotate(o.r).scale(o.k), a.scale(o.k), c(g);
          };
        }).each("end.zoom", function() {
          l(g);
        });
        try {
          p.each("interrupt.zoom", function() {
            l(g);
          });
        } catch (M) {
          console.log(M);
        }
      } else
        this.__chart__ = o, s(g), c(g), l(g);
    });
  };
  function s(f) {
    r++ || f({ type: "zoomstart" });
  }
  function c(f) {
    f({ type: "zoom" });
  }
  function l(f) {
    --r || f({ type: "zoomend" });
  }
  return d.rebind(a, i, "on");
};
function M1(t, n, e) {
  var r = t.translate(), i = Math.atan2(n[1] - r[1], n[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(i / 2), 0, 0, Math.sin(i / 2)];
}
function Ou(t, n) {
  var e = t.invert(n);
  return e && isFinite(e[0]) && isFinite(e[1]) && Ha(e);
}
function Ue(t) {
  var n = 0.5 * t[0] * he, e = 0.5 * t[1] * he, r = 0.5 * t[2] * he, i = Math.sin(n), a = Math.cos(n), u = Math.sin(e), o = Math.cos(e), s = Math.sin(r), c = Math.cos(r);
  return [
    a * o * c + i * u * s,
    i * o * c - a * u * s,
    a * u * c + i * o * s,
    a * o * s - i * u * c
  ];
}
function ha(t, n) {
  var e = t[0], r = t[1], i = t[2], a = t[3], u = n[0], o = n[1], s = n[2], c = n[3];
  return [
    e * u - r * o - i * s - a * c,
    e * o + r * u + i * c - a * s,
    e * s - r * c + i * u + a * o,
    e * c + r * s - i * o + a * u
  ];
}
function Fu(t, n) {
  if (!(!t || !n)) {
    var e = m1(t, n), r = Math.sqrt(Ba(e, e)), i = 0.5 * Math.acos(Math.max(-1, Math.min(1, Ba(t, n)))), a = Math.sin(i) / r;
    return r && [Math.cos(i), e[2] * a, -e[1] * a, e[0] * a];
  }
}
function v1(t, n) {
  var e = Math.max(-1, Math.min(1, Ba(t, n))), r = e < 0 ? -1 : 1, i = Math.acos(r * e), a = Math.sin(i);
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
function ga(t) {
  return [
    Math.atan2(2 * (t[0] * t[1] + t[2] * t[3]), 1 - 2 * (t[1] * t[1] + t[2] * t[2])) * fa,
    Math.asin(Math.max(-1, Math.min(1, 2 * (t[0] * t[2] - t[3] * t[1])))) * fa,
    Math.atan2(2 * (t[0] * t[3] + t[1] * t[2]), 1 - 2 * (t[2] * t[2] + t[3] * t[3])) * fa
  ];
}
function Ha(t) {
  var n = t[0] * he, e = t[1] * he, r = Math.cos(e);
  return [
    r * Math.cos(n),
    r * Math.sin(n),
    Math.sin(e)
  ];
}
function Ba(t, n) {
  for (var e = 0, r = t.length, i = 0; e < r; ++e)
    i += t[e] * n[e];
  return i;
}
function m1(t, n) {
  return [
    t[1] * n[2] - t[2] * n[1],
    t[2] * n[0] - t[0] * n[2],
    t[0] * n[1] - t[1] * n[0]
  ];
}
function y1(t) {
  for (var n = 0, e = arguments.length, r = []; ++n < e; )
    r.push(arguments[n]);
  var i = d.dispatch.apply(null, r);
  return i.of = function(a, u) {
    return function(o) {
      try {
        var s = o.sourceEvent = d.event;
        o.target = t, d.event = o, i[o.type].apply(a, u);
      } finally {
        d.event = s;
      }
    };
  }, i;
}
const ln = 1e-6, _1 = ln * ln, xt = Math.PI, Ya = xt / 2, w1 = xt / 180, b1 = 180 / xt;
function x1(t) {
  return t ? t / Math.sin(t) : 1;
}
function Er(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function gl(t) {
  return t > 1 ? Ya : t < -1 ? -Ya : Math.asin(t);
}
function pl(t) {
  return t > 1 ? 0 : t < -1 ? xt : Math.acos(t);
}
function vo(t) {
  return t > 0 ? Math.sqrt(t) : 0;
}
function S1(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function k1(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
function P1(t) {
  return Math.log(t + vo(t * t + 1));
}
function E1(t) {
  return Math.log(t + vo(t * t - 1));
}
function dl(t) {
  const n = Math.tan(0.5 * t), e = 2 * Math.log(Math.cos(0.5 * t)) / (n * n);
  function r(i, a) {
    var u = Math.cos(i), o = Math.cos(a), s = Math.sin(a), c = o * u, l = -((1 - c ? Math.log(0.5 * (1 + c)) / (1 - c) : -0.5) + e / (1 + c));
    return [l * o * Math.sin(i), l * s];
  }
  return r.invert = function(i, a) {
    var u = Math.sqrt(i * i + a * a), o = t * -0.5, s = 50, c;
    if (!u)
      return [0, 0];
    do {
      var l = 0.5 * o, f = Math.cos(l), h = Math.sin(l), g = Math.tan(l), v = Math.log(1 / f);
      o -= c = (2 / g * v - e * g - u) / (-v / (h * h) + 1 - e / (2 * f * f));
    } while (Math.abs(c) > ln && --s > 0);
    var p = Math.sin(o);
    return [Math.atan2(i * p, u * Math.cos(o)), gl(a * p / u)];
  }, r;
}
function z1() {
  var t = Math.PI / 2, n = d.geo.projectionMutator(dl), e = n(t);
  return e.radius = function(r) {
    return arguments.length ? n(t = r * Math.PI / 180) : t / Math.PI * 180;
  }, e;
}
function mo(t, n) {
  var e = Math.cos(n), r = x1(pl(e * Math.cos(t /= 2)));
  return [2 * e * Math.sin(t) * r, Math.sin(n) * r];
}
mo.invert = function(t, n) {
  if (t * t + 4 * n * n > xt * xt + ln)
    return;
  let e = t, r = n, i = 25;
  do {
    var a = Math.sin(e), u = Math.sin(e / 2), o = Math.cos(e / 2), s = Math.sin(r), c = Math.cos(r), l = Math.sin(2 * r), f = s * s, h = c * c, g = u * u, v = 1 - h * o * o, p = v ? pl(c * o) * Math.sqrt(M = 1 / v) : M = 0, M, m = 2 * p * c * u - t, b = p * s - n, _ = M * (h * g + p * c * o * f), x = M * (0.5 * a * l - p * 2 * s * u), P = M * 0.25 * (l * u - p * s * h * a), y = M * (f * o + p * g * c), w = x * P - y * _;
    if (!w)
      break;
    var S = (b * x - m * y) / w, z = (m * P - b * _) / w;
    e -= S, r -= z;
  } while ((Math.abs(S) > ln || Math.abs(z) > ln) && --i > 0);
  return [e, r];
};
function Ml(t) {
  var n = Math.sin(t), e = Math.cos(t), r = t > 0 ? 1 : -1, i = Math.tan(r * t), a = (1 + n - e) / 2;
  function u(o, s) {
    var c = Math.cos(s), l = Math.cos(o /= 2);
    return [(1 + c) * Math.sin(o), (r * s > -Math.atan2(
      l,
      i
    ) - 1e-3 ? 0 : -r * 10) + a + Math.sin(s) * e - (1 + c) * n * l];
  }
  return u.invert = function(o, s) {
    var c = 0, l = 0, f = 50;
    do {
      var h = Math.cos(c), g = Math.sin(c), v = Math.cos(l), p = Math.sin(l), M = 1 + v, m = M * g - o, b = a + p * e - M * n * h - s, _ = 0.5 * M * h, x = -g * p, P = 0.5 * n * M * g, y = e * v + n * h * p, w = x * P - y * _, S = 0.5 * (b * x - m * y) / w, z = (m * P - b * _) / w;
      c -= S, l -= z;
    } while ((Math.abs(S) > ln || Math.abs(z) > ln) && --f > 0);
    return r * l > -Math.atan2(Math.cos(c), i) - 1e-3 ? [c * 2, l] : null;
  }, u;
}
function A1() {
  var t = xt / 9, n = t > 0 ? 1 : -1, e = Math.tan(n * t), r = d.geo.projectionMutator(Ml), i = r(t), a = i.stream;
  return i.parallel = function(u) {
    return arguments.length ? (e = Math.tan((n = (t = u * xt / 180) > 0 ? 1 : -1) * t), r(t)) : t / xt * 180;
  }, i.stream = function(u) {
    var o = i.rotate(), s = a(u), c = (i.rotate([0, 0]), a(u));
    return i.rotate(o), s.sphere = function() {
      c.polygonStart(), c.lineStart();
      for (var l = n * -180; n * l < 180; l += n * 90)
        c.point(l, n * 90);
      for (; n * (l -= t) >= -180; )
        c.point(l, n * -Math.atan2(Math.cos(l * w1 / 2), e) * b1);
      c.lineEnd(), c.polygonEnd();
    }, s;
  }, i;
}
function yo(t, n) {
  var e = Math.tan(n / 2), r = vo(1 - e * e), i = 1 + r * Math.cos(t /= 2), a = Math.sin(t) * r / i, u = e / i, o = a * a, s = u * u;
  return [4 / 3 * a * (3 + o - 3 * s), 4 / 3 * u * (3 + 3 * o - s)];
}
yo.invert = function(t, n) {
  if (t *= 3 / 8, n *= 3 / 8, !t && Math.abs(n) > 1)
    return null;
  var e = t * t, r = n * n, i = 1 + e + r, a = Math.sqrt(0.5 * (i - Math.sqrt(i * i - 4 * n * n))), u = gl(a) / 3, o = a ? E1(Math.abs(n / a)) / 3 : P1(Math.abs(t)) / 3, s = Math.cos(u), c = k1(o), l = c * c - s * s;
  return [Er(t) * 2 * Math.atan2(S1(o) * s, 0.25 - l), Er(n) * 2 * Math.atan2(c * Math.sin(u), 0.25 + l)];
};
const T1 = Math.log(1 + Math.SQRT2);
function _o(t, n) {
  var e = Math.abs(n);
  return e < xt / 4 ? [t, Math.log(Math.tan(xt / 4 + n / 2))] : [t * Math.cos(e) * (2 * Math.SQRT2 - 1 / Math.sin(e)), Er(n) * (2 * Math.SQRT2 * (e - xt / 4) - Math.log(Math.tan(e / 2)))];
}
_o.invert = function(t, n) {
  if ((u = Math.abs(n)) < T1)
    return [t, 2 * Math.atan(Math.exp(n)) - Ya];
  var e = Math.sqrt(8), r = xt / 4, i = 25, a, u;
  do {
    var o = Math.cos(r / 2), s = Math.tan(r / 2);
    r -= a = (e * (r - xt / 4) - Math.log(s) - u) / (e - 0.5 * o * o / s);
  } while (Math.abs(a) > _1 && --i > 0);
  return [t / (Math.cos(r) * (e - 1 / Math.sin(r))), Er(n) * r];
};
d.geo.project = function(t, n) {
  var e = n.stream;
  if (!e)
    throw new Error("not yet supported");
  return (t && Uu.hasOwnProperty(t.type) ? Uu[t.type] : wo)(t, e);
};
function Gu(t, n) {
  return {
    type: "Feature",
    id: t.id,
    properties: t.properties,
    geometry: wo(t.geometry, n)
  };
}
function wo(t, n) {
  if (!t)
    return null;
  if (t.type === "GeometryCollection")
    return {
      type: "GeometryCollection",
      geometries: object.geometries.map(function(r) {
        return wo(r, n);
      })
    };
  if (!Yu.hasOwnProperty(t.type))
    return null;
  var e = Yu[t.type];
  return d.geo.stream(t, n(e)), e.result();
}
var Uu = {
  Feature: Gu,
  FeatureCollection: function(t, n) {
    return {
      type: "FeatureCollection",
      features: t.features.map(function(e) {
        return Gu(e, n);
      })
    };
  }
}, pt = [], Gt = [], Hu = {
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
}, Bu = {
  lineStart: tr,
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
}, pa = {
  polygonStart: tr,
  lineStart: tr,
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
  polygonEnd: tr,
  result: function() {
    if (!Gt.length)
      return null;
    var t = [], n = [];
    return Gt.forEach(function(e) {
      q1(e) ? t.push([e]) : n.push(e);
    }), n.forEach(function(e) {
      var r = e[0];
      t.some(function(i) {
        if (N1(i[0], r))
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
}, Yu = {
  Point: Hu,
  MultiPoint: Hu,
  LineString: Bu,
  MultiLineString: Bu,
  Polygon: pa,
  MultiPolygon: pa,
  Sphere: pa
};
function tr() {
}
function q1(t) {
  if ((e = t.length) < 4)
    return !1;
  for (var n = 0, e, r = t[e - 1][1] * t[0][0] - t[e - 1][0] * t[0][1]; ++n < e; )
    r += t[n - 1][1] * t[n][0] - t[n - 1][0] * t[n][1];
  return r <= 0;
}
function N1(t, n) {
  for (var e = n[0], r = n[1], i = !1, a = 0, u = t.length, o = u - 1; a < u; o = a++) {
    var s = t[a], c = s[0], l = s[1], f = t[o], h = f[0], g = f[1];
    l > r ^ g > r && e < (h - c) * (r - l) / (g - l) + c && (i = !i);
  }
  return i;
}
const U = 1e-6, Ur = U * U, E = Math.PI, j = E / 2, jt = Math.sqrt(E), mt = E / 180, bt = 180 / E;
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
function L1(t) {
  return t = Math.exp(2 * t), (t - 1) / (t + 1);
}
function vl(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function D1(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
var V = d.geo.projection, St = d.geo.projectionMutator;
d.geo.interrupt = function(t) {
  var n = [[[[-E, 0], [0, j], [E, 0]]], [[[-E, 0], [0, -j], [E, 0]]]], e;
  function r(l, f) {
    const h = f < 0 ? -1 : 1, g = n[+(f < 0)];
    for (var v = 0, p = g.length - 1; v < p && l > g[v][2][0]; ++v)
      var M = t(l - g[v][1][0], f);
    return M[0] += t(g[v][1][0], h * f > h * g[v][0][1] ? g[v][0][1] : f)[0], M;
  }
  function i() {
    e = n.map(function(l) {
      return l.map(function(f) {
        var h = t(f[0][0], f[0][1])[0], g = t(f[2][0], f[2][1])[0], v = t(f[1][0], f[0][1])[1], p = t(f[1][0], f[1][1])[1], M;
        return v > p && (M = v, v = p, p = M), [[h, v], [g, p]];
      });
    });
  }
  t.invert && (r.invert = function(l, f) {
    for (var h = e[+(f < 0)], g = n[+(f < 0)], v = 0, p = h.length; v < p; ++v) {
      var M = h[v];
      if (M[0][0] <= l && l < M[1][0] && M[0][1] <= f && f < M[1][1]) {
        var m = t.invert(l - t(g[v][1][0], 0)[0], f);
        return m[0] += g[v][1][0], c(r(m[0], m[1]), [l, f]) ? m : null;
      }
    }
  });
  var a = d.geo.projection(r), u = a.stream;
  a.stream = function(l) {
    var f = a.rotate(), h = u(l), g = (a.rotate([0, 0]), u(l));
    return a.rotate(f), h.sphere = function() {
      d.geo.stream(o(), g);
    }, h;
  }, a.lobes = function(l) {
    return arguments.length ? (n = l.map(function(f) {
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
    for (var l = 1e-6, f = [], h = 0, g = n[0].length; h < g; ++h) {
      var v = n[0][h], p = v[0][0] * 180 / E, M = v[0][1] * 180 / E, m = v[1][1] * 180 / E, b = v[2][0] * 180 / E, _ = v[2][1] * 180 / E;
      f.push(s([[p + l, M + l], [p + l, m - l], [b - l, m - l], [b - l, _ + l]], 30));
    }
    for (var h = n[1].length - 1; h >= 0; --h) {
      var v = n[1][h], p = v[0][0] * 180 / E, M = v[0][1] * 180 / E, m = v[1][1] * 180 / E, b = v[2][0] * 180 / E, _ = v[2][1] * 180 / E;
      f.push(s([[b - l, _ - l], [b - l, m + l], [p + l, m + l], [p + l, M - l]], 30));
    }
    return {
      type: "Polygon",
      coordinates: [d.merge(f)]
    };
  }
  function s(l, f) {
    for (var h = -1, g = l.length, v = l[0], p, M, m, b = []; ++h < g; ) {
      p = l[h], M = (p[0] - v[0]) / f, m = (p[1] - v[1]) / f;
      for (var _ = 0; _ < f; ++_)
        b.push([v[0] + _ * M, v[1] + _ * m]);
      v = p;
    }
    return b.push(p), b;
  }
  function c(l, f) {
    return Math.abs(l[0] - f[0]) < U && Math.abs(l[1] - f[1]) < U;
  }
  return a;
};
d.geo.airy = z1;
d.geo.airy.raw = dl;
d.geo.aitoff = function() {
  return V(mo);
};
d.geo.aitoff.raw = mo;
d.geo.armadillo = A1;
d.geo.armadillo.raw = Ml;
d.geo.august = function() {
  return V(yo);
};
d.geo.august.raw = yo;
d.geo.baker = function() {
  return V(_o);
};
d.geo.baker.raw = _o;
var $u = d.geo.azimuthalEquidistant.raw;
function ml(t) {
  var n = 2 * E / t;
  function e(r, i) {
    var a = $u(r, i);
    if (Math.abs(r) > j) {
      var u = Math.atan2(a[1], a[0]), o = Math.sqrt(a[0] * a[0] + a[1] * a[1]), s = n * Math.round((u - j) / n) + j, c = Math.atan2(Math.sin(u -= s), 2 - Math.cos(u));
      u = s + W(E / o * Math.sin(c)) - c, a[0] = o * Math.cos(u), a[1] = o * Math.sin(u);
    }
    return a;
  }
  return e.invert = function(r, i) {
    var a = Math.sqrt(r * r + i * i);
    if (a > j) {
      var u = Math.atan2(i, r), o = n * Math.round((u - j) / n) + j, s = u > o ? -1 : 1, c = a * Math.cos(o - u), l = 1 / Math.tan(s * Math.acos((c - E) / Math.sqrt(E * (E - 2 * c) + a * a)));
      u = o + 2 * Math.atan((l + s * Math.sqrt(l * l - 3)) / 3), r = a * Math.cos(u), i = a * Math.sin(u);
    }
    return $u.invert(r, i);
  }, e;
}
function C1() {
  var t = 5, n = St(ml), e = n(t), r = e.stream, i = 0.01, a = -Math.cos(i * mt), u = Math.sin(i * mt);
  return e.lobes = function(o) {
    return arguments.length ? n(t = +o) : t;
  }, e.stream = function(o) {
    var s = e.rotate(), c = r(o), l = (e.rotate([0, 0]), r(o));
    return e.rotate(s), c.sphere = function() {
      l.polygonStart(), l.lineStart();
      for (var f = 0, h = 360 / t, g = 2 * E / t, v = 90 - 180 / t, p = j; f < t; ++f, v -= h, p -= g)
        l.point(Math.atan2(u * Math.cos(p), a) * bt, W(u * Math.sin(p)) * bt), v < -90 ? (l.point(-90, -180 - v - i), l.point(-90, -180 - v + i)) : (l.point(90, v + i), l.point(90, v - i));
      l.lineEnd(), l.polygonEnd();
    }, c;
  }, e;
}
(d.geo.berghaus = C1).raw = ml;
function yl(t) {
  return function(n) {
    var e = t * Math.sin(n), r = 30, i;
    do
      n -= i = (n + Math.sin(n) - e) / (1 + Math.cos(n));
    while (Math.abs(i) > U && --r > 0);
    return n / 2;
  };
}
function bo(t, n, e) {
  var r = yl(e);
  function i(a, u) {
    return [t * a * Math.cos(u = r(u)), n * Math.sin(u)];
  }
  return i.invert = function(a, u) {
    var o = W(u / n);
    return [a / (t * Math.cos(o)), W((2 * o + Math.sin(2 * o)) / e)];
  }, i;
}
var R1 = yl(E), Xn = bo(Math.SQRT2 / j, Math.SQRT2, E);
(d.geo.mollweide = function() {
  return V(Xn);
}).raw = Xn;
function $a(t, n) {
  var e = 2.00276, r = R1(n);
  return [e * t / (1 / Math.cos(n) + 1.11072 / Math.cos(r)), (n + Math.SQRT2 * Math.sin(r)) / e];
}
$a.invert = function(t, n) {
  var e = 2.00276, r = e * n, i = n < 0 ? -E / 4 : E / 4, a = 25, u, o;
  do
    o = r - Math.SQRT2 * Math.sin(i), i -= u = (Math.sin(2 * i) + 2 * i - E * Math.sin(o)) / (2 * Math.cos(2 * i) + 2 + E * Math.cos(o) * Math.SQRT2 * Math.cos(i));
  while (Math.abs(u) > U && --a > 0);
  return o = r - Math.SQRT2 * Math.sin(i), [t * (1 / Math.cos(o) + 1.11072 / Math.cos(i)) / e, o];
};
(d.geo.boggs = function() {
  return V($a);
}).raw = $a;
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
(d.geo.sinusoidal = function() {
  return V(vn);
}).raw = vn;
function Qu(t) {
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
(d.geo.bonne = function() {
  return te(Qu).parallel(45);
}).raw = Qu;
function Vu(t) {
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
(d.geo.bottomley = function() {
  var t = E / 6, n = d.geo.projectionMutator(Vu), e = n(t);
  return e.variant = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}).raw = Vu;
var Wu = bo(1, 4 / E, E);
(d.geo.bromley = function() {
  return V(Wu);
}).raw = Wu;
function _l(t) {
  t = t.map(function(c) {
    return [c[0], c[1], Math.sin(c[1]), Math.cos(c[1])];
  });
  for (var n = t[2], e, r = 0; r < 3; ++r, n = e)
    e = t[r], n.v = Zu(e[1] - n[1], n[3], n[2], e[3], e[2], e[0] - n[0]), n.point = [0, 0];
  var i = da(t[0].v[0], t[2].v[0], t[1].v[0]), a = da(t[0].v[0], t[1].v[0], t[2].v[0]), u = E - i;
  t[2].point[1] = 0, t[0].point[0] = -(t[1].point[0] = 0.5 * t[0].v[0]);
  var o = [t[2].point[0] = t[0].point[0] + t[2].v[0] * Math.cos(i), 2 * (t[0].point[1] = t[1].point[1] = t[2].v[0] * Math.sin(i))];
  function s(c, l) {
    for (var f = Math.sin(l), h = Math.cos(l), g = new Array(3), v = 0; v < 3; ++v) {
      var p = t[v];
      if (g[v] = Zu(l - p[1], p[3], p[2], h, f, c - p[0]), !g[v][0])
        return p.point;
      g[v][1] = j1(g[v][1] - p.v[1]);
    }
    for (var M = o.slice(), v = 0; v < 3; ++v) {
      var m = v == 2 ? 0 : v + 1, b = da(t[v].v[0], g[v][0], g[m][0]);
      g[v][1] < 0 && (b = -b), v ? v == 1 ? (b = a - b, M[0] -= g[v][0] * Math.cos(b), M[1] -= g[v][0] * Math.sin(b)) : (b = u - b, M[0] += g[v][0] * Math.cos(b), M[1] += g[v][0] * Math.sin(b)) : (M[0] += g[v][0] * Math.cos(b), M[1] -= g[v][0] * Math.sin(b));
    }
    return M[0] /= 3, M[1] /= 3, M;
  }
  return s;
}
function I1() {
  var t = [[0, 0], [0, 0], [0, 0]], n = St(_l), e = n(t), r = e.rotate;
  return delete e.rotate, e.points = function(i) {
    if (!arguments.length)
      return t;
    t = i;
    var a = d.geo.centroid({
      type: "MultiPoint",
      coordinates: t
    }), u = [-a[0], -a[1]];
    return r.call(e, u), n(t.map(d.geo.rotation(u)).map(O1));
  }, e.points([[-150, 55], [-35, 55], [-92.5, 10]]);
}
function Zu(t, n, e, r, i, a) {
  var u = Math.cos(a), o;
  if (Math.abs(t) > 1 || Math.abs(a) > 1)
    o = Et(e * i + n * r * u);
  else {
    var s = Math.sin(0.5 * t), c = Math.sin(0.5 * a);
    o = 2 * W(Math.sqrt(s * s + n * r * c * c));
  }
  return Math.abs(o) > U ? [o, Math.atan2(r * Math.sin(a), n * i - e * r * u)] : [0, 0];
}
function da(t, n, e) {
  return Et(0.5 * (t * t + n * n - e * e) / (t * n));
}
function j1(t) {
  return t - 2 * E * Math.floor((t + E) / (2 * E));
}
function O1(t) {
  return [t[0] * mt, t[1] * mt];
}
(d.geo.chamberlin = I1).raw = _l;
function Qa(t, n) {
  var e = st(1 - Math.sin(n));
  return [2 / jt * t * e, jt * (1 - e)];
}
Qa.invert = function(t, n) {
  var e = (e = n / jt - 1) * e;
  return [e > 0 ? t * Math.sqrt(E / e) / 2 : 0, W(1 - e)];
};
(d.geo.collignon = function() {
  return V(Qa);
}).raw = Qa;
function Xu(t) {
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
(d.geo.craig = function() {
  return te(Xu);
}).raw = Xu;
function Va(t, n) {
  var e = Math.sqrt(3);
  return [e * t * (2 * Math.cos(2 * n / 3) - 1) / jt, e * jt * Math.sin(n / 3)];
}
Va.invert = function(t, n) {
  var e = Math.sqrt(3), r = 3 * W(n / (e * jt));
  return [jt * t / (e * (2 * Math.cos(2 * r / 3) - 1)), r];
};
(d.geo.craster = function() {
  return V(Va);
}).raw = Va;
function Ku(t) {
  var n = Math.cos(t);
  function e(r, i) {
    return [r * n, Math.sin(i) / n];
  }
  return e.invert = function(r, i) {
    return [r / n, W(i * n)];
  }, e;
}
(d.geo.cylindricalEqualArea = function() {
  return te(Ku);
}).raw = Ku;
function Ju(t) {
  var n = Math.cos(t);
  function e(r, i) {
    return [r * n, (1 + n) * Math.tan(i * 0.5)];
  }
  return e.invert = function(r, i) {
    return [r / n, Math.atan(i / (1 + n)) * 2];
  }, e;
}
(d.geo.cylindricalStereographic = function() {
  return te(Ju);
}).raw = Ju;
function Wa(t, n) {
  var e = Math.sqrt(8 / (3 * E));
  return [e * t * (1 - Math.abs(n) / E), e * n];
}
Wa.invert = function(t, n) {
  var e = Math.sqrt(8 / (3 * E)), r = n / e;
  return [t / (e * (1 - Math.abs(r) / E)), r];
};
(d.geo.eckert1 = function() {
  return V(Wa);
}).raw = Wa;
function Za(t, n) {
  var e = Math.sqrt(4 - 3 * Math.sin(Math.abs(n)));
  return [2 / Math.sqrt(6 * E) * t * e, tt(n) * Math.sqrt(2 * E / 3) * (2 - e)];
}
Za.invert = function(t, n) {
  var e = 2 - Math.abs(n) / Math.sqrt(2 * E / 3);
  return [t * Math.sqrt(6 * E) / (2 * e), tt(n) * W((4 - e * e) / 3)];
};
(d.geo.eckert2 = function() {
  return V(Za);
}).raw = Za;
function Xa(t, n) {
  var e = Math.sqrt(E * (4 + E));
  return [2 / e * t * (1 + Math.sqrt(1 - 4 * n * n / (E * E))), 4 / e * n];
}
Xa.invert = function(t, n) {
  var e = Math.sqrt(E * (4 + E)) / 2;
  return [t * e / (1 + st(1 - n * n * (4 + E) / (4 * E))), n * e / 2];
};
(d.geo.eckert3 = function() {
  return V(Xa);
}).raw = Xa;
function Ka(t, n) {
  var e = (2 + j) * Math.sin(n);
  n /= 2;
  for (var r = 0, i = 1 / 0; r < 10 && Math.abs(i) > U; r++) {
    var a = Math.cos(n);
    n -= i = (n + Math.sin(n) * (a + 2) - e) / (2 * a * (1 + a));
  }
  return [2 / Math.sqrt(E * (4 + E)) * t * (1 + Math.cos(n)), 2 * Math.sqrt(E / (4 + E)) * Math.sin(n)];
}
Ka.invert = function(t, n) {
  var e = 0.5 * n * Math.sqrt((4 + E) / E), r = W(e), i = Math.cos(r);
  return [t / (2 / Math.sqrt(E * (4 + E)) * (1 + i)), W((r + e * (i + 2)) / (2 + j))];
};
(d.geo.eckert4 = function() {
  return V(Ka);
}).raw = Ka;
function Ja(t, n) {
  return [t * (1 + Math.cos(n)) / Math.sqrt(2 + E), 2 * n / Math.sqrt(2 + E)];
}
Ja.invert = function(t, n) {
  var e = Math.sqrt(2 + E), r = n * e / 2;
  return [e * t / (1 + Math.cos(r)), r];
};
(d.geo.eckert5 = function() {
  return V(Ja);
}).raw = Ja;
function ti(t, n) {
  for (var e = (1 + j) * Math.sin(n), r = 0, i = 1 / 0; r < 10 && Math.abs(i) > U; r++)
    n -= i = (n + Math.sin(n) - e) / (1 + Math.cos(n));
  return e = Math.sqrt(2 + E), [t * (1 + Math.cos(n)) / e, 2 * n / e];
}
ti.invert = function(t, n) {
  var e = 1 + j, r = Math.sqrt(e / 2);
  return [t * 2 * r / (1 + Math.cos(n *= r)), W((n + Math.sin(n)) / e)];
};
(d.geo.eckert6 = function() {
  return V(ti);
}).raw = ti;
function ni(t, n) {
  var e = Math.sin(t /= 2), r = Math.cos(t), i = Math.sqrt(Math.cos(n)), a = Math.cos(n /= 2), u = Math.sin(n) / (a + Math.SQRT2 * r * i), o = Math.sqrt(2 / (1 + u * u)), s = Math.sqrt((Math.SQRT2 * a + (r + e) * i) / (Math.SQRT2 * a + (r - e) * i));
  return [zr * (o * (s - 1 / s) - 2 * Math.log(s)), zr * (o * u * (s + 1 / s) - 2 * Math.atan(u))];
}
ni.invert = function(t, n) {
  var e = d.geo.august.raw.invert(t / 1.2, n * 1.065);
  if (!e)
    return null;
  var r = e[0], i = e[1], a = 20;
  t /= zr, n /= zr;
  do {
    var u = r / 2, o = i / 2, s = Math.sin(u), c = Math.cos(u), l = Math.sin(o), f = Math.cos(o), h = Math.cos(i), g = Math.sqrt(h), v = l / (f + Math.SQRT2 * c * g), p = v * v, M = Math.sqrt(2 / (1 + p)), m = Math.SQRT2 * f + (c + s) * g, b = Math.SQRT2 * f + (c - s) * g, _ = m / b, x = Math.sqrt(_), P = x - 1 / x, y = x + 1 / x, w = M * P - 2 * Math.log(x) - t, S = M * v * y - 2 * Math.atan(v) - n, z = l && Math.SQRT1_2 * g * s * p / l, N = (Math.SQRT2 * c * f + g) / (2 * (f + Math.SQRT2 * c * g) * (f + Math.SQRT2 * c * g) * g), T = -0.5 * v * M * M * M, L = T * z, R = T * N, A = (A = 2 * f + Math.SQRT2 * g * (c - s)) * A * x, D = (Math.SQRT2 * c * f * g + h) / A, C = -(Math.SQRT2 * s * l) / (g * A), q = P * L - 2 * D / x + M * (D + D / _), I = P * R - 2 * C / x + M * (C + C / _), F = v * y * L - 2 * z / (1 + p) + M * y * z + M * v * (D - D / _), H = v * y * R - 2 * N / (1 + p) + M * y * N + M * v * (C - C / _), B = I * F - H * q;
    if (!B)
      break;
    var Z = (S * I - w * H) / B, K = (w * F - S * q) / B;
    r -= Z, i = Math.max(-j, Math.min(j, i - K));
  } while ((Math.abs(Z) > U || Math.abs(K) > U) && --a > 0);
  return Math.abs(Math.abs(i) - j) < U ? [0, i] : a && [r, i];
};
var zr = 3 + 2 * Math.SQRT2;
(d.geo.eisenlohr = function() {
  return V(ni);
}).raw = ni;
function ei(t, n) {
  var e = Math.tan(n / 2);
  return [t * Ar * st(1 - e * e), (1 + Ar) * e];
}
ei.invert = function(t, n) {
  var e = n / (1 + Ar);
  return [t ? t / (Ar * st(1 - e * e)) : 0, 2 * Math.atan(e)];
};
var Ar = Math.cos(35 * mt);
(d.geo.fahey = function() {
  return V(ei);
}).raw = ei;
function ri(t, n) {
  var e = n / 2, r = Math.cos(e);
  return [2 * t / jt * Math.cos(n) * r * r, jt * Math.tan(e)];
}
ri.invert = function(t, n) {
  var e = Math.atan(n / jt), r = Math.cos(e), i = 2 * e;
  return [t * jt * 0.5 / (Math.cos(i) * r * r), i];
};
(d.geo.foucaut = function() {
  return V(ri);
}).raw = ri;
d.geo.gilbert = function(t) {
  var n = d.geo.equirectangular().scale(bt).translate([0, 0]);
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
var ts = d.geo.azimuthalEquidistant.raw;
function wl(t, n) {
  var e = 2 * E / n, r = t * t;
  function i(a, u) {
    var o = ts(a, u), s = o[0], c = o[1], l = s * s + c * c;
    if (l > r) {
      var f = Math.sqrt(l), h = Math.atan2(c, s), g = e * Math.round(h / e), v = h - g, p = t * Math.cos(v), M = (t * Math.sin(v) - v * Math.sin(p)) / (j - p), m = ns(v, M), b = (E - t) / He(m, p, E);
      s = f;
      var _ = 50, x;
      do
        s -= x = (t + He(m, p, s) * b - f) / (m(s) * b);
      while (Math.abs(x) > U && --_ > 0);
      c = v * Math.sin(s), s < j && (c -= M * (s - j));
      var P = Math.sin(g), y = Math.cos(g);
      o[0] = s * y - c * P, o[1] = s * P + c * y;
    }
    return o;
  }
  return i.invert = function(a, u) {
    var o = a * a + u * u;
    if (o > r) {
      var s = Math.sqrt(o), c = Math.atan2(u, a), l = e * Math.round(c / e), f = c - l, a = s * Math.cos(f);
      u = s * Math.sin(f);
      for (var h = a - j, g = Math.sin(a), v = u / g, p = a < j ? 1 / 0 : 0, M = 10; ; ) {
        var m = t * Math.sin(v), b = t * Math.cos(v), _ = Math.sin(b), x = j - b, P = (m - v * _) / x, y = ns(v, P);
        if (Math.abs(p) < Ur || !--M)
          break;
        v -= p = (v * g - P * h - u) / (g - h * 2 * (x * (b + v * m * Math.cos(b) - _) - m * (m - v * _)) / (x * x));
      }
      s = t + He(y, b, a) * (E - t) / He(y, b, E), c = l + v, a = s * Math.cos(c), u = s * Math.sin(c);
    }
    return ts.invert(a, u);
  }, i;
}
function ns(t, n) {
  return function(e) {
    var r = t * Math.cos(e);
    return e < j && (r -= n), Math.sqrt(1 + r * r);
  };
}
function F1() {
  var t = 6, n = 30 * mt, e = Math.cos(n), r = Math.sin(n), i = St(wl), a = i(n, t), u = a.stream, o = 0.01, s = -Math.cos(o * mt), c = Math.sin(o * mt);
  return a.radius = function(l) {
    return arguments.length ? (e = Math.cos(n = l * mt), r = Math.sin(n), i(n, t)) : n * bt;
  }, a.lobes = function(l) {
    return arguments.length ? i(n, t = +l) : t;
  }, a.stream = function(l) {
    var f = a.rotate(), h = u(l), g = (a.rotate([0, 0]), u(l));
    return a.rotate(f), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var v = 0, p = 2 * E / t, M = 0; v < t; ++v, M -= p)
        g.point(Math.atan2(c * Math.cos(M), s) * bt, Math.asin(c * Math.sin(M)) * bt), g.point(Math.atan2(r * Math.cos(M - p / 2), e) * bt, Math.asin(r * Math.sin(M - p / 2)) * bt);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, a;
}
function He(t, n, e) {
  for (var r = 50, i = (e - n) / r, a = t(n) + t(e), u = 1, o = n; u < r; ++u)
    a += 2 * t(o += i);
  return a * 0.5 * i;
}
(d.geo.gingery = F1).raw = wl;
function Hr(t, n, e, r, i, a, u, o) {
  arguments.length < 8 && (o = 0);
  function s(c, l) {
    if (!l)
      return [t * c / E, 0];
    var f = l * l, h = t + f * (n + f * (e + f * r)), g = l * (i - 1 + f * (a - o + f * u)), v = (h * h + g * g) / (2 * g), p = c * Math.asin(h / v) / E;
    return [v * Math.sin(p), l * (1 + f * o) + v * (1 - Math.cos(p))];
  }
  return s.invert = function(c, l) {
    var f = E * c / t, h = l, g, v, p = 50;
    do {
      var M = h * h, m = t + M * (n + M * (e + M * r)), b = h * (i - 1 + M * (a - o + M * u)), _ = m * m + b * b, x = 2 * b, P = _ / x, y = P * P, w = Math.asin(m / P) / E, S = f * w;
      if (xB2 = m * m, dxBdφ = (2 * n + M * (4 * e + M * 6 * r)) * h, dyBdφ = i + M * (3 * a + M * 5 * u), dpdφ = 2 * (m * dxBdφ + b * (dyBdφ - 1)), dqdφ = 2 * (dyBdφ - 1), dmdφ = (dpdφ * x - _ * dqdφ) / (x * x), cosα = Math.cos(S), sinα = Math.sin(S), mcosα = P * cosα, msinα = P * sinα, dαdφ = f / E * (1 / st(1 - xB2 / y)) * (dxBdφ * P - m * dmdφ) / y, fx = msinα - c, fy = h * (1 + M * o) + P - mcosα - l, δxδφ = dmdφ * sinα + mcosα * dαdφ, δxδλ = mcosα * w, δyδφ = 1 + dmdφ - (dmdφ * cosα - msinα * dαdφ), δyδλ = msinα * w, denominator = δxδφ * δyδλ - δyδφ * δxδλ, !denominator)
        break;
      f -= g = (fy * δxδφ - fx * δyδφ) / denominator, h -= v = (fx * δyδλ - fy * δxδλ) / denominator;
    } while ((Math.abs(g) > U || Math.abs(v) > U) && --p > 0);
    return [f, h];
  }, s;
}
var es = Hr(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
(d.geo.ginzburg4 = function() {
  return V(es);
}).raw = es;
var rs = Hr(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
(d.geo.ginzburg5 = function() {
  return V(rs);
}).raw = rs;
var as = Hr(5 / 6 * E, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
(d.geo.ginzburg6 = function() {
  return V(as);
}).raw = as;
function ai(t, n) {
  var e = t * t, r = n * n;
  return [t * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e), n * (1 + r / 12)];
}
ai.invert = function(t, n) {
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
(d.geo.ginzburg8 = function() {
  return V(ai);
}).raw = ai;
var is = Hr(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
(d.geo.ginzburg9 = function() {
  return V(is);
}).raw = is;
function xo(t) {
  var n = t(j, 0)[0] - t(-j, 0)[0];
  function e() {
    var i = !1, a = St(r), u = a(i);
    return u.quincuncial = function(o) {
      return arguments.length ? a(i = !!o) : i;
    }, u;
  }
  function r(i) {
    var a = i ? function(u, o) {
      var s = Math.abs(u) < j, c = t(s ? u : u > 0 ? u - E : u + E, o), l = (c[0] - c[1]) * Math.SQRT1_2, f = (c[0] + c[1]) * Math.SQRT1_2;
      if (s)
        return [l, f];
      var h = n * Math.SQRT1_2, g = l > 0 ^ f > 0 ? -1 : 1;
      return [g * l - tt(f) * h, g * f - tt(l) * h];
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, c = t(u + s * E, o);
      return c[0] -= s * n, c;
    };
    return t.invert && (a.invert = i ? function(u, o) {
      var s = (u + o) * Math.SQRT1_2, c = (o - u) * Math.SQRT1_2, l = Math.abs(s) < 0.5 * n && Math.abs(c) < 0.5 * n;
      if (!l) {
        var f = n * Math.SQRT1_2, h = s > 0 ^ c > 0 ? -1 : 1, g = -h * (u + (c > 0 ? 1 : -1) * f), v = -h * (o + (s > 0 ? 1 : -1) * f);
        s = (-g - v) * Math.SQRT1_2, c = (g - v) * Math.SQRT1_2;
      }
      var p = t.invert(s, c);
      return l || (p[0] += s > 0 ? E : -E), p;
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, c = t.invert(u + s * n, o), l = c[0] - s * E;
      return l < -E ? l += 2 * E : l > E && (l -= 2 * E), c[0] = l, c;
    }), a;
  }
  return e.raw = r, e;
}
function bl(t, n) {
  var e = tt(t), r = tt(n), i = Math.cos(n), a = Math.cos(t) * i, u = Math.sin(t) * i, o = Math.sin(r * n);
  t = Math.abs(Math.atan2(u, o)), n = W(a), Math.abs(t - j) > U && (t %= j);
  var s = G1(t > E / 4 ? j - t : t, n);
  return t > E / 4 && (o = s[0], s[0] = -s[1], s[1] = -o), s[0] *= e, s[1] *= -r, s;
}
bl.invert = function(f, h) {
  var e = tt(f), r = tt(h), i = -e * f, a = -r * h, u = a / i < 1, o = U1(u ? a : i, u ? i : a), s = o[0], c = o[1];
  u && (s = -j - s);
  var l = Math.cos(c), f = Math.cos(s) * l, h = Math.sin(s) * l, g = Math.sin(c);
  return [e * (Math.atan2(h, -g) + E), r * W(f)];
};
function G1(t, n) {
  if (n === j)
    return [0, 0];
  var e = Math.sin(n), r = e * e, i = r * r, a = 1 + i, u = 1 + 3 * i, o = 1 - i, s = W(1 / Math.sqrt(a)), c = o + r * a * s, l = (1 - e) / c, f = Math.sqrt(l), h = l * a, g = Math.sqrt(h), v = f * o;
  if (t === 0)
    return [0, -(v + r * g)];
  var p = Math.cos(n), M = 1 / p, m = 2 * e * p, b = (-3 * r + s * u) * m, _ = (-c * p - (1 - e) * b) / (c * c), x = 0.5 * _ / f, P = o * x - 2 * r * f * m, y = r * a * _ + l * u * m, w = -M * m, S = -M * y, z = -2 * M * P, N = 4 * t / E;
  if (t > 0.222 * E || n < E / 4 && t > 0.175 * E) {
    var T = (v + r * st(h * (1 + i) - v * v)) / (1 + i);
    if (t > E / 4)
      return [T, T];
    var L = T, R = 0.5 * T, A = 50;
    T = 0.5 * (R + L);
    do {
      var D = Math.sqrt(h - T * T), C = T * (z + w * D) + S * W(T / g) - N;
      if (!C)
        break;
      C < 0 ? R = T : L = T, T = 0.5 * (R + L);
    } while (Math.abs(L - R) > U && --A > 0);
  } else {
    var T = U, A = 25, q;
    do {
      var I = T * T, D = st(h - I), F = z + w * D, C = T * F + S * W(T / g) - N, H = F + (S - w * I) / D;
      T -= q = D ? C / H : 0;
    } while (Math.abs(q) > U && --A > 0);
  }
  return [T, -v - r * st(h - T * T)];
}
function U1(t, n) {
  for (var e = 0, r = 1, i = 0.5, a = 50; ; ) {
    var u = i * i, o = Math.sqrt(i), s = Math.asin(1 / Math.sqrt(1 + u)), c = 1 - u + i * (1 + u) * s, l = (1 - o) / c, f = Math.sqrt(l), h = l * (1 + u), g = f * (1 - u), v = h - t * t, p = Math.sqrt(v), M = n + g + i * p;
    if (Math.abs(r - e) < Ur || --a === 0 || M === 0)
      break;
    M > 0 ? e = i : r = i, i = 0.5 * (e + r);
  }
  if (!a)
    return null;
  var m = Math.asin(o), b = Math.cos(m), _ = 1 / b, x = 2 * o * b, P = (-3 * i + s * (1 + 3 * u)) * x, y = (-c * b - (1 - o) * P) / (c * c), w = 0.5 * y / f, S = (1 - u) * w - 2 * i * f * x, z = -2 * _ * S, N = -_ * x, T = -_ * (i * (1 + u) * y + l * (1 + 3 * u) * x);
  return [E / 4 * (t * (z + N * p) + T * Math.asin(t / Math.sqrt(h))), m];
}
d.geo.gringorten = xo(bl);
function H1(t, n, e) {
  if (!t) {
    var i = Ma(n, 1 - e);
    return [[0, i[0] / i[1]], [1 / i[1], 0], [i[2] / i[1], 0]];
  }
  var r = Ma(t, e);
  if (!n)
    return [[r[0], 0], [r[1], 0], [r[2], 0]];
  var i = Ma(n, 1 - e), a = i[1] * i[1] + e * r[0] * r[0] * i[0] * i[0];
  return [[r[0] * i[2] / a, r[1] * r[2] * i[0] * i[1] / a], [r[1] * i[1] / a, -r[0] * r[2] * i[0] * i[2] / a], [r[2] * i[1] * i[2] / a, -e * r[0] * r[1] * i[0] / a]];
}
function Ma(t, n) {
  var e, r, i, a, u;
  if (n < U)
    return a = Math.sin(t), r = Math.cos(t), e = 0.25 * n * (t - a * r), [a - e * r, r + e * a, 1 - 0.5 * n * a * a, t - e];
  if (n >= 1 - U)
    return e = 0.25 * (1 - n), r = D1(t), a = L1(t), i = 1 / r, u = r * vl(t), [a + e * (u - t) / (r * r), i - e * a * i * (u - t), i + e * a * i * (u + t), 2 * Math.atan(Math.exp(t)) - j + e * (u - t) / r];
  var o = [1, 0, 0, 0, 0, 0, 0, 0, 0], s = [Math.sqrt(n), 0, 0, 0, 0, 0, 0, 0, 0], c = 0;
  for (r = Math.sqrt(1 - n), u = 1; Math.abs(s[c] / o[c]) > U && c < 8; )
    e = o[c++], s[c] = 0.5 * (e - r), o[c] = 0.5 * (e + r), r = st(e * r), u *= 2;
  i = u * o[c] * t;
  do
    a = s[c] * Math.sin(r = i) / o[c], i = 0.5 * (W(a) + i);
  while (--c);
  return [Math.sin(i), a = Math.cos(i), a / Math.cos(i - r), i];
}
function B1(t, n, e) {
  var r = Math.abs(t), i = Math.abs(n), a = vl(i);
  if (r) {
    var u = 1 / Math.sin(r), o = 1 / (Math.tan(r) * Math.tan(r)), s = -(o + e * a * a * u * u - 1 + e), c = (e - 1) * o, l = 0.5 * (-s + Math.sqrt(s * s - 4 * c));
    return [ge(Math.atan(1 / Math.sqrt(l)), e) * tt(t), ge(Math.atan(st((l / o - 1) / e)), 1 - e) * tt(n)];
  }
  return [0, ge(Math.atan(a), 1 - e) * tt(n)];
}
function ge(t, n) {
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
function So(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), i = ge(j, r * r), a = -1, u = Math.log(Math.tan(E / 4 + Math.abs(n) / 2)), o = Math.exp(a * u) / Math.sqrt(e), s = Y1(o * Math.cos(a * t), o * Math.sin(a * t)), c = B1(s[0], s[1], r * r);
  return [-c[1], (n >= 0 ? 1 : -1) * (0.5 * i - c[0])];
}
function Y1(t, n) {
  var e = t * t, r = n + 1, i = 1 - e - n * n;
  return [0.5 * ((t >= 0 ? j : -j) - Math.atan2(i, 2 * t)), -0.25 * Math.log(i * i + 4 * e) + 0.5 * Math.log(r * r + e)];
}
function $1(t, n) {
  var e = n[0] * n[0] + n[1] * n[1];
  return [(t[0] * n[0] + t[1] * n[1]) / e, (t[1] * n[0] - t[0] * n[1]) / e];
}
So.invert = function(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), i = ge(j, r * r), a = -1, u = H1(0.5 * i - n, -t, r * r), o = $1(u[0], u[1]), s = Math.atan2(o[1], o[0]) / a;
  return [s, 2 * Math.atan(Math.exp(0.5 / a * Math.log(e * o[0] * o[0] + e * o[1] * o[1]))) - j];
};
d.geo.guyou = xo(So);
function xl(t) {
  var n = Math.sin(t), e = Math.cos(t), r = os(t);
  r.invert = os(-t);
  function i(a, u) {
    var o = r(a, u);
    a = o[0], u = o[1];
    var s = Math.sin(u), c = Math.cos(u), l = Math.cos(a), f = Et(n * s + e * c * l), h = Math.sin(f), g = Math.abs(h) > U ? f / h : 1;
    return [g * e * Math.sin(a), (Math.abs(a) > j ? g : -g) * (n * c - e * s * l)];
  }
  return i.invert = function(a, u) {
    var o = Math.sqrt(a * a + u * u), s = -Math.sin(o), c = Math.cos(o), l = o * c, f = -u * s, h = o * n, g = st(l * l + f * f - h * h), v = Math.atan2(l * h + f * g, f * h - l * g), p = (o > j ? -1 : 1) * Math.atan2(a * s, o * Math.cos(v) * c + u * Math.sin(v) * s);
    return r.invert(p, v);
  }, i;
}
function os(t) {
  var n = Math.sin(t), e = Math.cos(t);
  return function(r, i) {
    var a = Math.cos(i), u = Math.cos(r) * a, o = Math.sin(r) * a, s = Math.sin(i);
    return [Math.atan2(o, u * e - s * n), W(s * e + u * n)];
  };
}
function Q1() {
  var t = 0, n = St(xl), e = n(t), r = e.rotate, i = e.stream, a = d.geo.circle();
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
      var o = 0.01, s = a.angle(90 - o)().coordinates[0], c = s.length - 1, l = -1, f;
      for (u.lineStart(); ++l < c; )
        u.point((f = s[l])[0], f[1]);
      for (u.lineEnd(), s = a.angle(90 + o)().coordinates[0], c = s.length - 1, u.lineStart(); --l >= 0; )
        u.point((f = s[l])[0], f[1]);
      u.lineEnd(), u.polygonEnd();
    }, u;
  }, e;
}
(d.geo.hammerRetroazimuthal = Q1).raw = xl;
var va = d.geo.azimuthalEqualArea.raw;
function Sl(t, n) {
  if (arguments.length < 2 && (n = t), n === 1)
    return va;
  if (n === 1 / 0)
    return kl;
  function e(r, i) {
    var a = va(r / n, i);
    return a[0] *= t, a;
  }
  return e.invert = function(r, i) {
    var a = va.invert(r / t, i);
    return a[0] *= n, a;
  }, e;
}
function V1() {
  var t = 2, n = St(Sl), e = n(t);
  return e.coefficient = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
function kl(t, n) {
  return [t * Math.cos(n) / Math.cos(n /= 2), 2 * Math.sin(n)];
}
kl.invert = function(t, n) {
  var e = 2 * W(n / 2);
  return [t * Math.cos(e / 2) / Math.cos(e), e];
};
(d.geo.hammer = V1).raw = Sl;
function ii(t, n) {
  for (var e = Math.sin(n) * (n < 0 ? 2.43763 : 2.67595), r = 0, i; r < 20 && (n -= i = (n + Math.sin(n) - e) / (1 + Math.cos(n)), !(Math.abs(i) < U)); r++)
    ;
  return [0.85 * t * Math.cos(n *= 0.5), Math.sin(n) * (n < 0 ? 1.93052 : 1.75859)];
}
ii.invert = function(t, n) {
  var e = Math.abs(e = n * (n < 0 ? 0.5179951515653813 : 0.5686373742600607)) > 1 - U ? e > 0 ? j : -j : W(e);
  return [1.1764705882352942 * t / Math.cos(e), Math.abs(e = ((e += e) + Math.sin(e)) * (n < 0 ? 0.4102345310814193 : 0.3736990601468637)) > 1 - U ? e > 0 ? j : -j : W(e)];
};
(d.geo.hatano = function() {
  return V(ii);
}).raw = ii;
var oi = 41 + 48 / 36 + 37 / 3600;
function Pl(t) {
  var n = d.geo.cylindricalEqualArea.raw(0), e = oi * E / 180, r = 2 * E, i = d.geo.collignon.raw(E, e)[0] - d.geo.collignon.raw(-E, e)[0], a = n(0, e)[1], u = d.geo.collignon.raw(0, e)[1], o = d.geo.collignon.raw(0, j)[1] - u, s = 2 * E / t;
  function c(l, f) {
    var h, g = Math.abs(f);
    if (g > e) {
      var v = Math.min(t - 1, Math.max(0, Math.floor((l + E) / s)));
      l += E * (t - 1) / t - v * s, h = d.geo.collignon.raw(l, g), h[0] = h[0] * r / i - r * (t - 1) / (2 * t) + v * r / t, h[1] = a + (h[1] - u) * 4 * o / r, f < 0 && (h[1] = -h[1]);
    } else
      h = n(l, f);
    return h[0] /= 2, h;
  }
  return c.invert = function(l, f) {
    l *= 2;
    var h = Math.abs(f);
    if (h > a) {
      var g = Math.min(t - 1, Math.max(0, Math.floor((l + E) / s)));
      l = (l + E * (t - 1) / t - g * s) * i / r;
      var v = d.geo.collignon.raw.invert(l, 0.25 * (h - a) * r / o + u);
      return v[0] -= E * (t - 1) / t - g * s, f < 0 && (v[1] = -v[1]), v;
    }
    return n.invert(l, f);
  }, c;
}
function W1() {
  var t = 2, n = St(Pl), e = n(t), r = e.stream;
  e.lobes = function(a) {
    return arguments.length ? n(t = +a) : t;
  }, e.stream = function(a) {
    var u = e.rotate(), o = r(a), s = (e.rotate([0, 0]), r(a));
    return e.rotate(u), o.sphere = function() {
      d.geo.stream(i(), s);
    }, o;
  };
  function i() {
    var a = 180 / t;
    return {
      type: "Polygon",
      coordinates: [d.range(-180, 180 + a / 2, a).map(function(u, o) {
        return [u, o & 1 ? 90 - 1e-6 : oi];
      }).concat(d.range(180, -180 - a / 2, -a).map(function(u, o) {
        return [u, o & 1 ? -90 + 1e-6 : -oi];
      }))]
    };
  }
  return e;
}
(d.geo.healpix = W1).raw = Pl;
function El(t) {
  var n = 1 + t, e = Math.sin(1 / n), r = W(e), i = 2 * Math.sqrt(E / (a = E + 4 * r * n)), a, u = 0.5 * i * (n + Math.sqrt(t * (2 + t))), o = t * t, s = n * n;
  function c(l, f) {
    var h = 1 - Math.sin(f), g, v;
    if (h && h < 2) {
      var p = j - f, M = 25, m;
      do {
        var b = Math.sin(p), _ = Math.cos(p), x = r + Math.atan2(b, n - _), P = 1 + s - 2 * n * _;
        p -= m = (p - o * r - n * b + P * x - 0.5 * h * a) / (2 * n * b * x);
      } while (Math.abs(m) > Ur && --M > 0);
      g = i * Math.sqrt(P), v = l * x / E;
    } else
      g = i * (t + h), v = l * r / E;
    return [g * Math.sin(v), u - g * Math.cos(v)];
  }
  return c.invert = function(l, f) {
    var h = l * l + (f -= u) * f, g = (1 + s - h / (i * i)) / (2 * n), v = Et(g), p = Math.sin(v), M = r + Math.atan2(p, n - g);
    return [W(l / Math.sqrt(h)) * E / M, W(1 - 2 * (v - o * r - n * p + (1 + s - 2 * n * g) * M) / a)];
  }, c;
}
function Z1() {
  var t = 1, n = St(El), e = n(t);
  return e.ratio = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(d.geo.hill = Z1).raw = El;
var Br = 0.7109889596207567, Kn = 0.0528035274542;
function ui(t, n) {
  return n > -Br ? (t = Xn(t, n), t[1] += Kn, t) : vn(t, n);
}
ui.invert = function(t, n) {
  return n > -Br ? Xn.invert(t, n - Kn) : vn.invert(t, n);
};
(d.geo.sinuMollweide = function() {
  return V(ui).rotate([-20, -55]);
}).raw = ui;
function si(t, n) {
  return Math.abs(n) > Br ? (t = Xn(t, n), t[1] -= n > 0 ? Kn : -Kn, t) : vn(t, n);
}
si.invert = function(t, n) {
  return Math.abs(n) > Br ? Xn.invert(t, n + (n > 0 ? Kn : -Kn)) : vn.invert(t, n);
};
(d.geo.homolosine = function() {
  return V(si);
}).raw = si;
function ci(t, n) {
  return [3 * t / (2 * E) * Math.sqrt(E * E / 3 - n * n), n];
}
ci.invert = function(t, n) {
  return [2 / 3 * E * t / Math.sqrt(E * E / 3 - n * n), n];
};
(d.geo.kavrayskiy7 = function() {
  return V(ci);
}).raw = ci;
function zl(t) {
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
function X1() {
  var t = 0.5, n = St(zl), e = n(t);
  return e.spacing = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(d.geo.lagrange = X1).raw = zl;
function li(t, n) {
  return [t * (1 + Math.sqrt(Math.cos(n))) / 2, n / (Math.cos(n / 2) * Math.cos(t / 6))];
}
li.invert = function(t, n) {
  var e = Math.abs(t), r = Math.abs(n), i = E / Math.SQRT2, a = U, u = j;
  r < i ? u *= r / i : a += 6 * Et(i / r);
  for (var o = 0; o < 25; o++) {
    var s = Math.sin(u), c = st(Math.cos(u)), l = Math.sin(u / 2), f = Math.cos(u / 2), h = Math.sin(a / 6), g = Math.cos(a / 6), v = 0.5 * a * (1 + c) - e, p = u / (f * g) - r, M = c ? -0.25 * a * s / c : 0, m = 0.5 * (1 + c), b = (1 + 0.5 * u * l / f) / (f * g), _ = u / f * (h / 6) / (g * g), x = M * _ - b * m, P = (v * _ - p * m) / x, y = (p * M - v * b) / x;
    if (u -= P, a -= y, Math.abs(P) < U && Math.abs(y) < U)
      break;
  }
  return [t < 0 ? -a : a, n < 0 ? -u : u];
};
(d.geo.larrivee = function() {
  return V(li);
}).raw = li;
function fi(t, n) {
  var e = t * t, r = n * n;
  return [t * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)), n * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))];
}
fi.invert = function(t, n) {
  var e = tt(t) * E, r = n / 2, i = 50;
  do {
    var a = e * e, u = r * r, o = e * r, s = e * (0.975534 + u * (-0.119161 + a * -0.0143059 + u * -0.0547009)) - t, c = r * (1.00384 + a * (0.0802894 + u * -0.02855 + a * 199025e-9) + u * (0.0998909 + u * -0.0491032)) - n, l = 0.975534 - u * (0.119161 + 3 * a * 0.0143059 + u * 0.0547009), f = -o * (2 * 0.119161 + 4 * 0.0547009 * u + 2 * 0.0143059 * a), h = o * (2 * 0.0802894 + 4 * 199025e-9 * a + 2 * -0.02855 * u), g = 1.00384 + a * (0.0802894 + 199025e-9 * a) + u * (3 * (0.0998909 - 0.02855 * a) - 5 * 0.0491032 * u), v = f * h - g * l, p = (c * f - s * g) / v, M = (s * h - c * l) / v;
    e -= p, r -= M;
  } while ((Math.abs(p) > U || Math.abs(M) > U) && --i > 0);
  return i && [e, r];
};
(d.geo.laskowski = function() {
  return V(fi);
}).raw = fi;
function hi(t, n) {
  return [Math.sin(t) / Math.cos(n), Math.tan(n) * Math.cos(t)];
}
hi.invert = function(t, n) {
  var e = t * t, r = n * n, i = r + 1, a = t ? Math.SQRT1_2 * Math.sqrt((i - Math.sqrt(e * e + 2 * e * (r - 1) + i * i)) / e + 1) : 1 / Math.sqrt(i);
  return [W(t * a), tt(n) * Et(a)];
};
(d.geo.littrow = function() {
  return V(hi);
}).raw = hi;
function us(t) {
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
(d.geo.loximuthal = function() {
  return te(us).parallel(40);
}).raw = us;
function gi(t, n) {
  return [t, 1.25 * Math.log(Math.tan(E / 4 + 0.4 * n))];
}
gi.invert = function(t, n) {
  return [t, 2.5 * Math.atan(Math.exp(0.8 * n)) - 0.625 * E];
};
(d.geo.miller = function() {
  return V(gi);
}).raw = gi;
function Al(t) {
  var n = t.length - 1;
  function e(r, i) {
    for (var a = Math.cos(i), u = 2 / (1 + a * Math.cos(r)), o = u * a * Math.sin(r), s = u * Math.sin(i), c = n, l = t[c], f = l[0], h = l[1], g; --c >= 0; )
      l = t[c], f = l[0] + o * (g = f) - s * h, h = l[1] + o * h + s * g;
    return f = o * (g = f) - s * h, h = o * h + s * g, [f, h];
  }
  return e.invert = function(r, i) {
    var a = 20, u = r, o = i;
    do {
      for (var s = n, c = t[s], l = c[0], f = c[1], h = 0, g = 0, v; --s >= 0; )
        c = t[s], h = l + u * (v = h) - o * g, g = f + u * g + o * v, l = c[0] + u * (v = l) - o * f, f = c[1] + u * f + o * v;
      h = l + u * (v = h) - o * g, g = f + u * g + o * v, l = u * (v = l) - o * f - r, f = u * f + o * v - i;
      var p = h * h + g * g, M, m;
      u -= M = (l * h + f * g) / p, o -= m = (f * h - l * g) / p;
    } while (Math.abs(M) + Math.abs(m) > U * U && --a > 0);
    if (a) {
      var b = Math.sqrt(u * u + o * o), _ = 2 * Math.atan(b * 0.5), x = Math.sin(_);
      return [Math.atan2(u * x, b * Math.cos(_)), b ? W(o * x / b) : 0];
    }
  }, e;
}
var ss = {
  alaska: [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]],
  gs48: [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]],
  gs50: [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]],
  miller: [[0.9245, 0], [0, 0], [0.01943, 0]],
  lee: [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]]
};
function K1() {
  var t = ss.miller, n = St(Al), e = n(t);
  return e.coefficients = function(r) {
    return arguments.length ? n(t = typeof r == "string" ? ss[r] : r) : t;
  }, e;
}
(d.geo.modifiedStereographic = K1).raw = Al;
function pi(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), i = Math.asin(7 * Math.sin(n) / (3 * e));
  return [e * t * (2 * Math.cos(2 * i / 3) - 1) / r, 9 * Math.sin(i / 3) / r];
}
pi.invert = function(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), i = 3 * W(n * r / 9);
  return [t * r / (e * (2 * Math.cos(2 * i / 3) - 1)), W(Math.sin(i) * 3 * e / 7)];
};
(d.geo.mtFlatPolarParabolic = function() {
  return V(pi);
}).raw = pi;
function di(t, n) {
  for (var e = (1 + Math.SQRT1_2) * Math.sin(n), r = n, i = 0, a; i < 25 && (r -= a = (Math.sin(r / 2) + Math.sin(r) - e) / (0.5 * Math.cos(r / 2) + Math.cos(r)), !(Math.abs(a) < U)); i++)
    ;
  return [t * (1 + 2 * Math.cos(r) / Math.cos(r / 2)) / (3 * Math.SQRT2), 2 * Math.sqrt(3) * Math.sin(r / 2) / Math.sqrt(2 + Math.SQRT2)];
}
di.invert = function(t, n) {
  var e = n * Math.sqrt(2 + Math.SQRT2) / (2 * Math.sqrt(3)), r = 2 * W(e);
  return [3 * Math.SQRT2 * t / (1 + 2 * Math.cos(r) / Math.cos(r / 2)), W((e + Math.sin(r)) / (1 + Math.SQRT1_2))];
};
(d.geo.mtFlatPolarQuartic = function() {
  return V(di);
}).raw = di;
function Mi(t, n) {
  for (var e = Math.sqrt(6 / (4 + E)), r = (1 + E / 4) * Math.sin(n), i = n / 2, a = 0, u; a < 25 && (i -= u = (i / 2 + Math.sin(i) - r) / (0.5 + Math.cos(i)), !(Math.abs(u) < U)); a++)
    ;
  return [e * (0.5 + Math.cos(i)) * t / 1.5, e * i];
}
Mi.invert = function(t, n) {
  var e = Math.sqrt(6 / (4 + E)), r = n / e;
  return Math.abs(Math.abs(r) - j) < U && (r = r < 0 ? -j : j), [1.5 * t / (e * (0.5 + Math.cos(r))), W((r / 2 + Math.sin(r)) / (1 + E / 4))];
};
(d.geo.mtFlatPolarSinusoidal = function() {
  return V(Mi);
}).raw = Mi;
function vi(t, n) {
  var e = n * n, r = e * e;
  return [t * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))), n * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))];
}
vi.invert = function(t, n) {
  var e = n, r = 25, i;
  do {
    var a = e * e, u = a * a;
    e -= i = (e * (1.007226 + a * (0.015085 + u * (-0.044475 + 0.028874 * a - 5916e-6 * u))) - n) / (1.007226 + a * (0.015085 * 3 + u * (-0.044475 * 7 + 0.028874 * 9 * a - 5916e-6 * 11 * u)));
  } while (Math.abs(i) > U && --r > 0);
  return [t / (0.8707 + (a = e * e) * (-0.131979 + a * (-0.013791 + a * a * a * (3971e-6 - 1529e-6 * a)))), e];
};
(d.geo.naturalEarth = function() {
  return V(vi);
}).raw = vi;
function mi(t, n) {
  return [t * (1 + Math.cos(n)) / 2, 2 * (n - Math.tan(n / 2))];
}
mi.invert = function(t, n) {
  for (var e = n / 2, r = 0, i = 1 / 0; r < 10 && Math.abs(i) > U; r++) {
    var a = Math.cos(n / 2);
    n -= i = (n - Math.tan(n / 2) - e) / (1 - 0.5 / (a * a));
  }
  return [2 * t / (1 + Math.cos(n)), n];
};
(d.geo.nellHammer = function() {
  return V(mi);
}).raw = mi;
var ko = 1.0148, Po = 0.23185, Eo = -0.14499, zo = 0.02406, J1 = ko, tg = 5 * Po, ng = 7 * Eo, eg = 9 * zo, Be = 1.790857183;
function yi(t, n) {
  var e = n * n;
  return [t, n * (ko + e * e * (Po + e * (Eo + zo * e)))];
}
yi.invert = function(t, n) {
  n > Be ? n = Be : n < -Be && (n = -Be);
  var e = n, r;
  do {
    var i = e * e;
    e -= r = (e * (ko + i * i * (Po + i * (Eo + zo * i))) - n) / (J1 + i * i * (tg + i * (ng + eg * i)));
  } while (Math.abs(r) > U);
  return [t, e];
};
(d.geo.patterson = function() {
  return V(yi);
}).raw = yi;
var cs = xo(So);
(d.geo.peirceQuincuncial = function() {
  return cs().quincuncial(!0).rotate([-90, -90, 45]).clipAngle(180 - 1e-6);
}).raw = cs.raw;
function _i(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.tan(n), r = t * Math.sin(n);
  return [Math.sin(r) / e, n + (1 - Math.cos(r)) / e];
}
_i.invert = function(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = t * t + n * n, r = n * 0.5, i = 10, a;
  do {
    var u = Math.tan(r), o = 1 / Math.cos(r), s = e - 2 * n * r + r * r;
    r -= a = (u * s + 2 * (r - n)) / (2 + s * o * o + 2 * (r - n) * u);
  } while (Math.abs(a) > U && --i > 0);
  return u = Math.tan(r), [(Math.abs(n) < Math.abs(r + 1 / u) ? W(t * u) : tt(t) * (Et(Math.abs(t * u)) + j)) / Math.sin(r), r];
};
(d.geo.polyconic = function() {
  return V(_i);
}).raw = _i;
function ls(t) {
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
      var c = Math.tan(u), l = 1 / Math.cos(u), f = a - 2 * i * u + u * u;
      u -= s = (c * f + 2 * (u - i)) / (2 + f * l * l + 2 * (u - i) * c);
    } while (Math.abs(s) > U && --o > 0);
    var h = r * (c = Math.tan(u)), g = Math.tan(Math.abs(i) < Math.abs(u + 1 / c) ? W(h) * 0.5 : Et(h) * 0.5 + E / 4) / Math.sin(u);
    return [n ? 2 * Math.atan(n * g) / n : 2 * g, u];
  }, e;
}
(d.geo.rectangularPolyconic = function() {
  return te(ls);
}).raw = ls;
var kt = [[0.9986, -0.062], [1, 0], [0.9986, 0.062], [0.9954, 0.124], [0.99, 0.186], [0.9822, 0.248], [0.973, 0.31], [0.96, 0.372], [0.9427, 0.434], [0.9216, 0.4958], [0.8962, 0.5571], [0.8679, 0.6176], [0.835, 0.6769], [0.7986, 0.7346], [0.7597, 0.7903], [0.7186, 0.8435], [0.6732, 0.8936], [0.6213, 0.9394], [0.5722, 0.9761], [0.5322, 1]];
kt.forEach(function(t) {
  t[1] *= 1.0144;
});
function wi(t, n) {
  var e = Math.min(18, Math.abs(n) * 36 / E), r = Math.floor(e), i = e - r, a = (f = kt[r])[0], u = f[1], o = (f = kt[++r])[0], s = f[1], c = (f = kt[Math.min(19, ++r)])[0], l = f[1], f;
  return [t * (o + i * (c - a) / 2 + i * i * (c - 2 * o + a) / 2), (n > 0 ? j : -j) * (s + i * (l - u) / 2 + i * i * (l - 2 * s + u) / 2)];
}
wi.invert = function(t, n) {
  var e = n / j, r = e * 90, i = Math.min(18, Math.abs(r / 5)), a = Math.max(0, Math.floor(i));
  do {
    var u = kt[a][1], o = kt[a + 1][1], s = kt[Math.min(19, a + 2)][1], c = s - u, l = s - 2 * o + u, f = 2 * (Math.abs(e) - o) / c, h = l / c, g = f * (1 - h * f * (1 - 2 * h * f));
    if (g >= 0 || a === 1) {
      r = (n >= 0 ? 5 : -5) * (g + i);
      var v = 50, p;
      do
        i = Math.min(18, Math.abs(r) / 5), a = Math.floor(i), g = i - a, u = kt[a][1], o = kt[a + 1][1], s = kt[Math.min(19, a + 2)][1], r -= (p = (n >= 0 ? j : -j) * (o + g * (s - u) / 2 + g * g * (s - 2 * o + u) / 2) - n) * bt;
      while (Math.abs(p) > Ur && --v > 0);
      break;
    }
  } while (--a >= 0);
  var M = kt[a][0], m = kt[a + 1][0], b = kt[Math.min(19, a + 2)][0];
  return [t / (m + g * (b - M) / 2 + g * g * (b - 2 * m + M) / 2), r * mt];
};
(d.geo.robinson = function() {
  return V(wi);
}).raw = wi;
function rg(t) {
  function n(e, r) {
    var i = Math.cos(r), a = (t - 1) / (t - i * Math.cos(e));
    return [a * i * Math.sin(e), a * Math.sin(r)];
  }
  return n.invert = function(e, r) {
    var i = e * e + r * r, a = Math.sqrt(i), u = (t - Math.sqrt(1 - i * (t + 1) / (t - 1))) / ((t - 1) / a + a / (t - 1));
    return [Math.atan2(e * u, a * Math.sqrt(1 - u * u)), a ? W(r * u / a) : 0];
  }, n;
}
function Tl(t, n) {
  var e = rg(t);
  if (!n)
    return e;
  var r = Math.cos(n), i = Math.sin(n);
  function a(u, o) {
    var s = e(u, o), c = s[1], l = c * i / (t - 1) + r;
    return [s[0] * r / l, c / l];
  }
  return a.invert = function(u, o) {
    var s = (t - 1) / (t - 1 - o * i);
    return e.invert(s * u, s * o * r);
  }, a;
}
function ag() {
  var t = 1.4, n = 0, e = St(Tl), r = e(t, n);
  return r.distance = function(i) {
    return arguments.length ? e(t = +i, n) : t;
  }, r.tilt = function(i) {
    return arguments.length ? e(t, n = i * E / 180) : n * 180 / E;
  }, r;
}
(d.geo.satellite = ag).raw = Tl;
function bi(t, n) {
  var e = Math.tan(n / 2), r = Math.sin(E / 4 * e);
  return [t * (0.74482 - 0.34588 * r * r), 1.70711 * e];
}
bi.invert = function(t, n) {
  var e = n / 1.70711, r = Math.sin(E / 4 * e);
  return [t / (0.74482 - 0.34588 * r * r), 2 * Math.atan(e)];
};
(d.geo.times = function() {
  return V(bi);
}).raw = bi;
function ql(t) {
  if (!t)
    return d.geo.azimuthalEquidistant.raw;
  var n = -t / 2, e = -n, r = t * t, i = Math.tan(e), a = 0.5 / Math.sin(e);
  function u(o, s) {
    var c = Et(Math.cos(s) * Math.cos(o - n)), l = Et(Math.cos(s) * Math.cos(o - e)), f = s < 0 ? -1 : 1;
    return c *= c, l *= l, [(c - l) / (2 * t), f * st(4 * r * l - (r - c + l) * (r - c + l)) / (2 * t)];
  }
  return u.invert = function(o, s) {
    var c = s * s, l = Math.cos(Math.sqrt(c + (h = o + n) * h)), f = Math.cos(Math.sqrt(c + (h = o + e) * h)), h, g;
    return [Math.atan2(g = l - f, h = (l + f) * i), (s < 0 ? -1 : 1) * Et(Math.sqrt(h * h + g * g) * a)];
  }, u;
}
function ig() {
  var t = [[0, 0], [0, 0]], n = St(ql), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(i) {
    if (!arguments.length)
      return t;
    t = i;
    var a = d.geo.interpolate(i[0], i[1]), u = a(0.5), o = d.geo.rotation([-u[0], -u[1]])(i[0]), s = a.distance * 0.5, c = -W(Math.sin(o[1] * mt) / Math.sin(s));
    return o[0] > 0 && (c = E - c), r.call(o, [-u[0], -u[1], -c * bt]), n(s * 2);
  }, e;
}
(d.geo.twoPointEquidistant = ig).raw = ql;
function Nl(t) {
  var n = Math.cos(t);
  function e(r, i) {
    var a = d.geo.gnomonic.raw(r, i);
    return a[0] *= n, a;
  }
  return e.invert = function(r, i) {
    return d.geo.gnomonic.raw.invert(r / n, i);
  }, e;
}
function og() {
  var t = [[0, 0], [0, 0]], n = St(Nl), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(i) {
    if (!arguments.length)
      return t;
    t = i;
    var a = d.geo.interpolate(i[0], i[1]), u = a(0.5), o = d.geo.rotation([-u[0], -u[1]])(i[0]), s = a.distance * 0.5, c = -W(Math.sin(o[1] * mt) / Math.sin(s));
    return o[0] > 0 && (c = E - c), r.call(o, [-u[0], -u[1], -c * bt]), n(s);
  }, e;
}
(d.geo.twoPointAzimuthal = og).raw = Nl;
function xi(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.abs(n / j), r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, tt(n) * E * Math.tan(r / 2)];
  var i = Math.cos(r), a = Math.abs(E / t - t / E) / 2, u = a * a, o = i / (e + i - 1), s = o * (2 / e - 1), c = s * s, l = c + u, f = o - c, h = u + o;
  return [tt(t) * E * (a * f + Math.sqrt(u * f * f - l * (o * o - c))) / l, tt(n) * E * (s * h - a * Math.sqrt((u + 1) * l - h * h)) / l];
}
xi.invert = function(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  if (Math.abs(t) < U)
    return [0, j * Math.sin(2 * Math.atan(n / E))];
  var e = (t /= E) * t, r = (n /= E) * n, i = e + r, a = i * i, u = -Math.abs(n) * (1 + i), o = u - 2 * r + e, s = -2 * u + 1 + 2 * r + a, c = r / s + (2 * o * o * o / (s * s * s) - 9 * u * o / (s * s)) / 27, l = (u - o * o / (3 * s)) / s, f = 2 * Math.sqrt(-l / 3), h = Et(3 * c / (l * f)) / 3;
  return [E * (i - 1 + Math.sqrt(1 + 2 * (e - r) + a)) / (2 * t), tt(n) * E * (-f * Math.cos(h + E / 3) - o / (3 * s))];
};
(d.geo.vanDerGrinten = function() {
  return V(xi);
}).raw = xi;
function Si(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = Math.abs(n / j), r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, tt(n) * E * Math.tan(r / 2)];
  var i = Math.cos(r), a = Math.abs(E / t - t / E) / 2, u = a * a, o = i * (Math.sqrt(1 + u) - a * i) / (1 + u * e * e);
  return [tt(t) * E * o, tt(n) * E * st(1 - o * (2 * a + o))];
}
Si.invert = function(t, n) {
  if (!t)
    return [0, j * Math.sin(2 * Math.atan(n / E))];
  var e = Math.abs(t / E), r = (1 - e * e - (n /= E) * n) / (2 * e), i = r * r, a = Math.sqrt(i + 1);
  return [tt(t) * E * (a - r), tt(n) * j * Math.sin(2 * Math.atan2(Math.sqrt((1 - 2 * r * e) * (r + a) - e), Math.sqrt(a + r + e)))];
};
(d.geo.vanDerGrinten2 = function() {
  return V(Si);
}).raw = Si;
function ki(t, n) {
  if (Math.abs(n) < U)
    return [t, 0];
  var e = n / j, r = W(e);
  if (Math.abs(t) < U || Math.abs(Math.abs(n) - j) < U)
    return [0, E * Math.tan(r / 2)];
  var i = (E / t - t / E) / 2, a = e / (1 + Math.cos(r));
  return [E * (tt(t) * st(i * i + 1 - a * a) - i), E * a];
}
ki.invert = function(t, n) {
  if (!n)
    return [t, 0];
  var e = n / E, r = (E * E * (1 - e * e) - t * t) / (2 * E * t);
  return [t ? E * (tt(t) * Math.sqrt(r * r + 1) - r) : 0, j * Math.sin(2 * Math.atan(e))];
};
(d.geo.vanDerGrinten3 = function() {
  return V(ki);
}).raw = ki;
function Pi(t, n) {
  if (!n)
    return [t, 0];
  var e = Math.abs(n);
  if (!t || e === j)
    return [0, n];
  var r = e / j, i = r * r, a = (8 * r - i * (i + 2) - 5) / (2 * i * (r - 1)), u = a * a, o = r * a, s = i + u + 2 * o, c = r + 3 * a, l = t / j, f = l + 1 / l, h = tt(Math.abs(t) - j) * Math.sqrt(f * f - 4), g = h * h, v = s * (i + u * g - 1) + (1 - i) * (i * (c * c + 4 * u) + 12 * o * u + 4 * u * u), p = (h * (s + u - 1) + 2 * st(v)) / (4 * s + g);
  return [tt(t) * j * p, tt(n) * j * st(1 + h * Math.abs(p) - p * p)];
}
Pi.invert = function(t, n) {
  if (!t || !n)
    return [t, n];
  n /= E;
  var e = tt(t) * t / j, r = (e * e - 1 + 4 * n * n) / Math.abs(e), i = r * r, a = 2 * n, u = 50;
  do {
    var o = a * a, s = (8 * a - o * (o + 2) - 5) / (2 * o * (a - 1)), c = (3 * a - o * a - 10) / (2 * o * a), l = s * s, f = a * s, h = a + s, g = h * h, v = a + 3 * s, p = g * (o + l * i - 1) + (1 - o) * (o * (v * v + 4 * l) + l * (12 * f + 4 * l)), M = -2 * h * (4 * f * l + (1 - 4 * o + 3 * o * o) * (1 + c) + l * (-6 + 14 * o - i + (-8 + 8 * o - 2 * i) * c) + f * (-8 + 12 * o + (-10 + 10 * o - i) * c)), m = Math.sqrt(p), b = r * (g + l - 1) + 2 * m - e * (4 * g + i), _ = r * (2 * s * c + 2 * h * (1 + c)) + M / m - 8 * h * (r * (-1 + l + g) + 2 * m) * (1 + c) / (i + 4 * g);
    a -= δ = b / _;
  } while (δ > U && --u > 0);
  return [tt(t) * (Math.sqrt(r * r + 4) + r) * E / 4, j * a];
};
(d.geo.vanDerGrinten4 = function() {
  return V(Pi);
}).raw = Pi;
var fs = function() {
  var t = 4 * E + 3 * Math.sqrt(3), n = 2 * Math.sqrt(2 * E * Math.sqrt(3) / t);
  return bo(n * Math.sqrt(3) / E, n, t / 6);
}();
(d.geo.wagner4 = function() {
  return V(fs);
}).raw = fs;
function Ei(t, n) {
  return [t * Math.sqrt(1 - 3 * n * n / (E * E)), n];
}
Ei.invert = function(t, n) {
  return [t / Math.sqrt(1 - 3 * n * n / (E * E)), n];
};
(d.geo.wagner6 = function() {
  return V(Ei);
}).raw = Ei;
function zi(t, n) {
  var e = 0.90631 * Math.sin(n), r = Math.sqrt(1 - e * e), i = Math.sqrt(2 / (1 + r * Math.cos(t /= 3)));
  return [2.66723 * r * i * Math.sin(t), 1.24104 * e * i];
}
zi.invert = function(t, n) {
  var e = t / 2.66723, r = n / 1.24104, i = Math.sqrt(e * e + r * r), a = 2 * W(i / 2);
  return [3 * Math.atan2(t * Math.tan(a), 2.66723 * i), i && W(n * Math.sin(a) / (1.24104 * 0.90631 * i))];
};
(d.geo.wagner7 = function() {
  return V(zi);
}).raw = zi;
function Ai(t, n) {
  var e = Math.cos(n), r = Math.cos(t) * e, i = 1 - r, a = Math.cos(t = Math.atan2(Math.sin(t) * e, -Math.sin(n))), u = Math.sin(t);
  return e = st(1 - r * r), [u * e - a * i, -a * e - u * i];
}
Ai.invert = function(t, n) {
  var e = -0.5 * (t * t + n * n), r = Math.sqrt(-e * (2 + e)), i = n * e + t * r, a = t * e - n * r, u = Math.sqrt(a * a + i * i);
  return [Math.atan2(r * i, u * (1 + e)), u ? -W(r * a / u) : 0];
};
(d.geo.wiechel = function() {
  return V(Ai);
}).raw = Ai;
function Ti(t, n) {
  var e = aitoff(t, n);
  return [(e[0] + t / j) / 2, (e[1] + n) / 2];
}
Ti.invert = function(t, n) {
  var e = t, r = n, i = 25;
  do {
    var a = Math.cos(r), u = Math.sin(r), o = Math.sin(2 * r), s = u * u, c = a * a, l = Math.sin(e), f = Math.cos(e / 2), h = Math.sin(e / 2), g = h * h, v = 1 - c * f * f, p = v ? Et(a * f) * Math.sqrt(M = 1 / v) : M = 0, M, m = 0.5 * (2 * p * a * h + e / j) - t, b = 0.5 * (p * u + r) - n, _ = 0.5 * M * (c * g + p * a * f * s) + 0.5 / j, x = M * (l * o / 4 - p * u * h), P = 0.125 * M * (o * h - p * u * c * l), y = 0.5 * M * (s * f + p * g * a) + 0.5, w = x * P - y * _, S = (b * x - m * y) / w, z = (m * P - b * _) / w;
    e -= S, r -= z;
  } while ((Math.abs(S) > U || Math.abs(z) > U) && --i > 0);
  return [e, r];
};
(d.geo.winkel3 = function() {
  return V(Ti);
}).raw = Ti;
function qi(t, n) {
  var e = Math.cos(n), r = Math.tan(n), i = Math.cos(t), a = Math.sin(t);
  return [Math.asin(e * a), Math.atan2(r, i)];
}
qi.invert = function(t, n) {
  return [Math.asin(Math.cos(t) * Math.sin(n)), Math.atan2(Math.tan(t), Math.cos(n))];
};
(d.geo.cassini = function() {
  return V(qi);
}).raw = qi;
const hs = 0.035, ug = 1.4, sg = 2e3, cg = 1500, lg = 10, fg = 1, Ll = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, hg = d.scale.quantize().domain([3.347, -0.335]).range([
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
]), gg = {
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
var Ye = {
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
Object.keys(Ye.constellations.iau.names).concat(Object.keys(Ye.planets.iau.names)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
}), Object.keys(Ye.constellations.cn.names).concat(Object.keys(Ye.starnames.cn.propername)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
});
const pg = {
  show: !0,
  style: {
    fill: "#ffffff",
    opacity: 0.15
  }
}, dg = {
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
}, Mg = {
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
}, vg = {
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
}, mg = {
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
}, yg = {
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
}, _g = {
  fill: "#120450",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, wg = {
  show: !0,
  stroke: "#cccccc",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.4
}, bg = {
  show: !1
}, xg = {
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
  mw: pg,
  dsos: dg,
  stars: Mg,
  planets: vg,
  constellations: mg,
  lines: yg,
  background: _g,
  horizon: wg,
  daylight: bg
};
function Ao(t) {
  return new Promise((n, e) => {
    t.oncomplete = t.onsuccess = () => n(t.result), t.onabort = t.onerror = () => e(t.error);
  });
}
function Dl(t, n) {
  const e = indexedDB.open(t);
  e.onupgradeneeded = () => e.result.createObjectStore(n);
  const r = Ao(e);
  return (i, a) => r.then((u) => a(u.transaction(n, i).objectStore(n)));
}
let ma;
function Cl() {
  return ma || (ma = Dl("keyval-store", "keyval")), ma;
}
function Sg(t, n = Cl()) {
  return n("readonly", (e) => Ao(e.get(t)));
}
function kg(t, n, e = Cl()) {
  return e("readwrite", (r) => (r.put(n, t), Ao(r.transaction)));
}
const Pg = "skymaps-js-db", Eg = "skymaps-js-data", gs = Dl(Pg, Eg), zg = function(t) {
  const n = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: t,
    fetchData: () => null
  };
  return n.fetchData = async function(e) {
    let r = null;
    if (Object.keys(n, e) && (r = n.data[e]), r || (r = await Sg(e, gs)), !r) {
      const i = await of.get(t + e + ".json.gz", { responseType: "arraybuffer" });
      if (i.status < 200 && i.status > 300)
        return null;
      const a = new Uint8Array(i.data);
      r = JSON.parse(uf(sf(a))), await kg(e, r, gs);
    }
    return n.data[e] = r, r;
  }, n;
}, k = Math.PI / 180;
var $e = {
  elements: function(t) {
    var n = (t.jd - 2451545) / 36525, e = n * n, r = n * e, i = n * r, a = e * 1e-4, u = r * 1e-6, o = i * 1e-8, s = 3400.4 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) - 635.6 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 235.6 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 218.1 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 181 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) - 39.9 * Math.cos(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) - 38.4 * Math.cos(k * (233.2295 + 926533.2733 * n - 34.136 * a + 3.705 * u - 1.769 * o)) + 33.8 * Math.cos(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) + 28.8 * Math.cos(k * (111.4008 + 17810684461e-4 * n - 65.201 * a + 7.328 * u - 3.538 * o)) + 12.6 * Math.cos(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) + 11.4 * Math.cos(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) - 11.1 * Math.cos(k * (222.5657 - 441199.8173 * n - 91.506 * a - 14.307 * u + 6.797 * o)) - 10.2 * Math.cos(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) + 9.7 * Math.cos(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) + 9.6 * Math.cos(k * (240.6422 + 818536.1225 * n - 29.529 * a + 3.582 * u - 1.769 * o)) + 8 * Math.cos(k * (297.8502 + 445267.1115 * n - 16.3 * a + 1.832 * u - 0.884 * o)) - 6.2 * Math.cos(k * (132.4925 + 513197.9179 * n + 88.434 * a + 14.388 * u - 6.797 * o)) + 6 * Math.cos(k * (173.5506 + 13358013346e-4 * n - 48.901 * a + 5.496 * u - 2.653 * o)) + 3.7 * Math.cos(k * (113.8717 + 17450693958e-4 * n - 63.665 * a + 7.287 * u - 3.538 * o)) + 3.6 * Math.cos(k * (338.9083 + 12678705281e-4 * n - 153.636 * a - 7.061 * u + 3.259 * o)) + 3.2 * Math.cos(k * (246.3642 + 22582673137e-4 * n + 24.769 * a + 21.675 * u - 10.335 * o)) - 3 * Math.cos(k * (8.1929 + 1403732141e-3 * n + 55.834 * a + 18.052 * u - 8.566 * o)) + 2.3 * Math.cos(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) - 2.2 * Math.cos(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) - 2 * Math.cos(k * (38.5872 + 858602.4669 * n - 138.871 * a - 8.852 * u + 4.144 * o)) - 1.8 * Math.cos(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) - 1.7 * Math.cos(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) + 1.6 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 1.4 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) + 1.3 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)), c = -0.55 * Math.cos(k * (238.2 + 854535.2 * n)) + 0.1 * Math.cos(k * (103.2 + 377336.3 * n)) + 0.1 * Math.cos(k * (233.2 + 926533.3 * n)), l = 383397.6 + s + c * n, f = 0.014217 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) + 8551e-6 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 1383e-6 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 1353e-6 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) - 1146e-6 * Math.cos(k * (66.5106 + 349471.8432 * n - 335.112 * a - 35.715 * u + 16.854 * o)) - 915e-6 * Math.cos(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) + 869e-6 * Math.cos(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) - 628e-6 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) - 393e-6 * Math.cos(k * (291.5472 - 127727.0245 * n - 425.082 * a - 50.062 * u + 23.651 * o)) + 284e-6 * Math.cos(k * (328.2445 - 99862.5625 * n - 211.005 * a - 25.072 * u + 11.826 * o)) - 278e-6 * Math.cos(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) - 24e-5 * Math.cos(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) + 23e-5 * Math.cos(k * (111.4008 + 17810684461e-4 * n - 65.201 * a + 7.328 * u - 3.538 * o)) + 229e-6 * Math.cos(k * (167.2476 + 762807.1986 * n - 457.683 * a - 46.398 * u + 21.882 * o)) - 202e-6 * Math.cos(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 19e-5 * Math.cos(k * (190.8102 - 541062.3799 * n - 302.511 * a - 39.379 * u + 18.623 * o)) + 177e-6 * Math.cos(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) + 153e-6 * Math.cos(k * (32.2842 + 285608.3309 * n - 547.653 * a - 60.746 * u + 28.679 * o)) - 137e-6 * Math.cos(k * (44.8902 + 14315966029e-4 * n + 269.911 * a + 43.043 * u - 20.392 * o)) + 122e-6 * Math.cos(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) + 116e-6 * Math.cos(k * (302.211 + 12400060662e-4 * n - 367.713 * a - 32.051 * u + 15.085 * o)) - 111e-6 * Math.cos(k * (203.9449 + 790671.6605 * n - 243.606 * a - 21.408 * u + 10.057 * o)) - 108e-6 * Math.cos(k * (68.9815 + 313472.7929 * n - 333.576 * a - 35.756 * u + 16.854 * o)) + 96e-6 * Math.cos(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) - 9e-5 * Math.cos(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) + 9e-5 * Math.cos(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) + 56e-6 * Math.cos(k * (55.8468 - 10182612475e-4 * n - 392.482 * a - 53.726 * u + 25.42 * o)) - 56e-6 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 52e-6 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) - 5e-5 * Math.cos(k * (133.0212 + 698943.6863 * n - 670.224 * a - 71.429 * u + 33.708 * o)) - 49e-6 * Math.cos(k * (267.9846 + 1176142554e-3 * n - 580.254 * a - 57.082 * u + 26.911 * o)) - 49e-6 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 45e-6 * Math.cos(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) + 44e-6 * Math.cos(k * (257.3208 - 191590.5367 * n - 637.623 * a - 75.093 * u + 35.477 * o)) + 42e-6 * Math.cos(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) + 42e-6 * Math.cos(k * (160.4159 + 4067.2942 * n - 107.806 * a - 12.475 * u + 5.913 * o)) + 4e-5 * Math.cos(k * (246.3642 + 22582673137e-4 * n + 24.769 * a + 21.675 * u - 10.335 * o)) - 4e-5 * Math.cos(k * (156.5838 - 604925.8921 * n - 515.053 * a - 64.41 * u + 30.448 * o)) + 36e-6 * Math.cos(k * (169.7185 + 726808.1483 * n - 456.147 * a - 46.439 * u + 21.882 * o)) + 29e-6 * Math.cos(k * (113.8717 + 17450693958e-4 * n - 63.665 * a + 7.287 * u - 3.538 * o)) - 29e-6 * Math.cos(k * (297.8502 + 445267.1115 * n - 16.3 * a + 1.832 * u - 0.884 * o)) - 28e-6 * Math.cos(k * (294.0181 - 163726.0747 * n - 423.546 * a - 50.103 * u + 23.651 * o)) + 27e-6 * Math.cos(k * (263.6238 + 381403.5993 * n - 228.841 * a - 23.199 * u + 10.941 * o)) - 26e-6 * Math.cos(k * (358.0578 + 221744.8187 * n - 760.194 * a - 85.777 * u + 40.505 * o)) - 26e-6 * Math.cos(k * (8.1929 + 1403732141e-3 * n + 55.834 * a + 18.052 * u - 8.566 * o)), h = -22e-4 * Math.cos(k * (103.2 + 377336.3 * n)), g = 0.055544 + f + 1e-3 * n * h, v = 11776e-7 * Math.cos(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) - 971e-7 * Math.cos(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) + 908e-7 * Math.cos(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) + 623e-7 * Math.cos(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 483e-7 * Math.cos(k * (51.6271 - 111868.8623 * n + 36.994 * a + 4.19 * u - 2.001 * o)) + 348e-7 * Math.cos(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 316e-7 * Math.cos(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) - 253e-7 * Math.cos(k * (46.6853 - 39870.7617 * n + 33.922 * a + 4.272 * u - 2.001 * o)) - 141e-7 * Math.cos(k * (274.1928 - 553068.6797 * n - 54.513 * a - 10.116 * u + 4.797 * o)) + 127e-7 * Math.cos(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) + 117e-7 * Math.cos(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 78e-7 * Math.cos(k * (98.3124 - 151739.624 * n + 70.916 * a + 8.462 * u - 4.001 * o)) - 63e-7 * Math.cos(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 63e-7 * Math.cos(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 36e-7 * Math.cos(k * (321.5076 + 14436029027e-4 * n + 21.912 * a + 13.78 * u - 6.566 * o)) - 35e-7 * Math.cos(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 24e-7 * Math.cos(k * (149.8932 + 337465.5434 * n - 87.113 * a - 6.453 * u + 3.028 * o)) + 24e-7 * Math.cos(k * (170.9849 - 930404.9848 * n + 66.523 * a + 0.608 * u - 0.232 * o)), p = -0.0203 * Math.cos(k * (125 - 1934.1 * n)) + 34e-4 * Math.cos(k * (220.2 - 1935.5 * n)), M = 0.0449858 + v + 1e-3 * p, m = -15.448 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 9.642 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 2.721 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 2.607 * Math.sin(k * (66.5106 + 349471.8432 * n - 335.112 * a - 35.715 * u + 16.854 * o)) + 2.085 * Math.sin(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) + 1.477 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 0.968 * Math.sin(k * (291.5472 - 127727.0245 * n - 425.082 * a - 50.062 * u + 23.651 * o)) - 0.949 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) - 0.703 * Math.sin(k * (167.2476 + 762807.1986 * n - 457.683 * a - 46.398 * u + 21.882 * o)) - 0.66 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) - 0.577 * Math.sin(k * (190.8102 - 541062.3799 * n - 302.511 * a - 39.379 * u + 18.623 * o)) - 0.524 * Math.sin(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) - 0.482 * Math.sin(k * (32.2842 + 285608.3309 * n - 547.653 * a - 60.746 * u + 28.679 * o)) + 0.452 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) - 0.381 * Math.sin(k * (302.211 + 12400060662e-4 * n - 367.713 * a - 32.051 * u + 15.085 * o)) - 0.342 * Math.sin(k * (328.2445 - 99862.5625 * n - 211.005 * a - 25.072 * u + 11.826 * o)) - 0.312 * Math.sin(k * (44.8902 + 14315966029e-4 * n + 269.911 * a + 43.043 * u - 20.392 * o)) + 0.282 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) + 0.255 * Math.sin(k * (203.9449 + 790671.6605 * n - 243.606 * a - 21.408 * u + 10.057 * o)) + 0.252 * Math.sin(k * (68.9815 + 313472.7929 * n - 333.576 * a - 35.756 * u + 16.854 * o)) - 0.211 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 0.193 * Math.sin(k * (267.9846 + 1176142554e-3 * n - 580.254 * a - 57.082 * u + 26.911 * o)) + 0.191 * Math.sin(k * (133.0212 + 698943.6863 * n - 670.224 * a - 71.429 * u + 33.708 * o)) - 0.184 * Math.sin(k * (55.8468 - 10182612475e-4 * n - 392.482 * a - 53.726 * u + 25.42 * o)) + 0.182 * Math.sin(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) - 0.158 * Math.sin(k * (257.3208 - 191590.5367 * n - 637.623 * a - 75.093 * u + 35.477 * o)) + 0.148 * Math.sin(k * (156.5838 - 604925.8921 * n - 515.053 * a - 64.41 * u + 30.448 * o)) - 0.111 * Math.sin(k * (169.7185 + 726808.1483 * n - 456.147 * a - 46.439 * u + 21.882 * o)) + 0.101 * Math.sin(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) + 0.1 * Math.sin(k * (358.0578 + 221744.8187 * n - 760.194 * a - 85.777 * u + 40.505 * o)) + 0.087 * Math.sin(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) + 0.08 * Math.sin(k * (42.948 + 16533414216e-4 * n - 490.283 * a - 42.734 * u + 20.113 * o)) + 0.08 * Math.sin(k * (222.5657 - 441199.8173 * n - 91.506 * a - 14.307 * u + 6.797 * o)) + 0.077 * Math.sin(k * (294.0181 - 163726.0747 * n - 423.546 * a - 50.103 * u + 23.651 * o)) - 0.073 * Math.sin(k * (280.8834 - 14954601151e-4 * n - 482.452 * a - 68.074 * u + 32.217 * o)) - 0.071 * Math.sin(k * (304.6819 + 12040070159e-4 * n - 366.177 * a - 32.092 * u + 15.085 * o)) - 0.069 * Math.sin(k * (233.7582 + 11122790417e-4 * n - 792.795 * a - 82.113 * u + 38.736 * o)) - 0.067 * Math.sin(k * (34.7551 + 249609.2807 * n - 546.117 * a - 60.787 * u + 28.679 * o)) - 0.067 * Math.sin(k * (263.6238 + 381403.5993 * n - 228.841 * a - 23.199 * u + 10.941 * o)) + 0.055 * Math.sin(k * (21.6203 - 10821247597e-4 * n - 605.023 * a - 78.757 * u + 37.246 * o)) + 0.055 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) - 0.054 * Math.sin(k * (8.7216 + 15894779094e-4 * n - 702.824 * a - 67.766 * u + 31.939 * o)) - 0.052 * Math.sin(k * (179.8536 + 19087954705e-4 * n + 359.881 * a + 57.39 * u - 27.189 * o)) - 0.05 * Math.sin(k * (98.7948 + 635080.1741 * n - 882.765 * a - 96.461 * u + 45.533 * o)) - 0.049 * Math.sin(k * (128.6604 - 95795.2683 * n - 318.812 * a - 37.547 * u + 17.738 * o)) - 0.047 * Math.sin(k * (17.3544 + 425341.6552 * n - 370.57 * a - 39.946 * u + 18.854 * o)) - 0.044 * Math.sin(k * (160.4159 + 4067.2942 * n - 107.806 * a - 12.475 * u + 5.913 * o)) - 0.043 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 0.042 * Math.sin(k * (270.4555 + 11401435037e-4 * n - 578.718 * a - 57.123 * u + 26.911 * o)) - 0.042 * Math.sin(k * (132.4925 + 513197.9179 * n + 88.434 * a + 14.388 * u - 6.797 * o)) - 0.041 * Math.sin(k * (122.3573 - 668789.4043 * n - 727.594 * a - 89.441 * u + 42.274 * o)) - 0.04 * Math.sin(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) + 0.038 * Math.sin(k * (135.4921 + 662944.6361 * n - 668.688 * a - 71.47 * u + 33.708 * o)) - 0.037 * Math.sin(k * (242.391 - 51857.2124 * n - 460.54 * a - 54.293 * u + 25.652 * o)) + 0.036 * Math.sin(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) + 0.035 * Math.sin(k * (223.0943 - 255454.0489 * n - 850.164 * a - 100.124 * u + 47.302 * o)) - 0.034 * Math.sin(k * (193.2811 - 577061.4302 * n - 300.976 * a - 39.419 * u + 18.623 * o)) + 0.031 * Math.sin(k * (87.6023 - 918398.685 * n - 181.476 * a - 28.654 * u + 13.594 * o)), b = 2.4 * Math.sin(k * (103.2 + 377336.3 * n)), _ = 83.353 + 4069.0137 * n - 103.238 * a - 12.492 * u + 5.263 * o + m + 1e-3 * n * b, x = -1.4979 * Math.sin(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) - 0.15 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) - 0.1226 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) + 0.1176 * Math.sin(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) - 0.0801 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) - 0.0616 * Math.sin(k * (51.6271 - 111868.8623 * n + 36.994 * a + 4.19 * u - 2.001 * o)) + 0.049 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) + 0.0409 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) + 0.0327 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) + 0.0324 * Math.sin(k * (46.6853 - 39870.7617 * n + 33.922 * a + 4.272 * u - 2.001 * o)) + 0.0196 * Math.sin(k * (98.3124 - 151739.624 * n + 70.916 * a + 8.462 * u - 4.001 * o)) + 0.018 * Math.sin(k * (274.1928 - 553068.6797 * n - 54.513 * a - 10.116 * u + 4.797 * o)) + 0.015 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 0.015 * Math.sin(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 78e-4 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) - 45e-4 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 44e-4 * Math.sin(k * (321.5076 + 14436029027e-4 * n + 21.912 * a + 13.78 * u - 6.566 * o)) - 42e-4 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) - 31e-4 * Math.sin(k * (170.9849 - 930404.9848 * n + 66.523 * a + 0.608 * u - 0.232 * o)) + 31e-4 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) + 29e-4 * Math.sin(k * (222.612 - 10422738471e-4 * n + 103.516 * a + 4.798 * u - 2.232 * o)) + 28e-4 * Math.sin(k * (184.0733 + 10024030853e-4 * n - 69.594 * a - 0.526 * u + 0.232 * o)), P = 25.9 * Math.sin(k * (125 - 1934.1 * n)) - 4.3 * Math.sin(k * (220.2 - 1935.5 * n)), y = 0.38 * Math.sin(k * (357.5 + 35999.1 * n)), w = 125.0446 - 1934.13618 * n + 20.762 * a + 2.139 * u - 1.65 * o + x + 1e-3 * (P + y * n), S = -0.92581 * Math.sin(k * (235.7004 + 890534.223 * n - 32.601 * a + 3.664 * u - 1.769 * o)) + 0.33262 * Math.sin(k * (100.737 + 413335.3554 * n - 122.571 * a - 10.684 * u + 5.028 * o)) - 0.18402 * Math.sin(k * (357.5291 + 35999.0503 * n - 1.536 * a + 0.041 * u + 0 * o)) + 0.11007 * Math.sin(k * (134.9634 + 477198.8676 * n + 89.97 * a + 14.348 * u - 6.797 * o)) - 0.06055 * Math.sin(k * (238.1713 + 854535.1727 * n - 31.065 * a + 3.623 * u - 1.769 * o)) + 0.04741 * Math.sin(k * (325.7736 - 63863.5122 * n - 212.541 * a - 25.031 * u + 11.826 * o)) - 0.03086 * Math.sin(k * (10.6638 + 13677330907e-4 * n + 57.37 * a + 18.011 * u - 8.566 * o)) + 0.02184 * Math.sin(k * (103.2079 + 377336.3051 * n - 121.035 * a - 10.724 * u + 5.028 * o)) + 0.01645 * Math.sin(k * (49.1562 - 75869.812 * n + 35.458 * a + 4.231 * u - 2.001 * o)) + 0.01022 * Math.sin(k * (233.2295 + 926533.2733 * n - 34.136 * a + 3.705 * u - 1.769 * o)) - 756e-5 * Math.sin(k * (336.4374 + 13038695784e-4 * n - 155.171 * a - 7.02 * u + 3.259 * o)) - 53e-4 * Math.sin(k * (222.5657 - 441199.8173 * n - 91.506 * a - 14.307 * u + 6.797 * o)) - 496e-5 * Math.sin(k * (162.8868 - 31931.7561 * n - 106.271 * a - 12.516 * u + 5.913 * o)) - 472e-5 * Math.sin(k * (297.8502 + 445267.1115 * n - 16.3 * a + 1.832 * u - 0.884 * o)) - 271e-5 * Math.sin(k * (240.6422 + 818536.1225 * n - 29.529 * a + 3.582 * u - 1.769 * o)) + 264e-5 * Math.sin(k * (132.4925 + 513197.9179 * n + 88.434 * a + 14.388 * u - 6.797 * o)) - 254e-5 * Math.sin(k * (186.5442 + 966404.0351 * n - 68.058 * a - 0.567 * u + 0.232 * o)) + 234e-5 * Math.sin(k * (269.9268 + 954397.7353 * n + 179.941 * a + 28.695 * u - 13.594 * o)) - 22e-4 * Math.sin(k * (13.1347 + 13317340404e-4 * n + 58.906 * a + 17.971 * u - 8.566 * o)) - 202e-5 * Math.sin(k * (355.0582 + 71998.1006 * n - 3.072 * a + 0.082 * u + 0 * o)) + 167e-5 * Math.sin(k * (328.2445 - 99862.5625 * n - 211.005 * a - 25.072 * u + 11.826 * o)) - 143e-5 * Math.sin(k * (173.5506 + 13358013346e-4 * n - 48.901 * a + 5.496 * u - 2.653 * o)) - 121e-5 * Math.sin(k * (98.2661 + 449334.4057 * n - 124.107 * a - 10.643 * u + 5.028 * o)) - 116e-5 * Math.sin(k * (145.6272 + 18449319583e-4 * n + 147.34 * a + 32.359 * u - 15.363 * o)) + 102e-5 * Math.sin(k * (105.6788 + 341337.2548 * n - 119.499 * a - 10.765 * u + 5.028 * o)) - 9e-4 * Math.sin(k * (184.1196 + 401329.0556 * n + 125.428 * a + 18.579 * u - 8.798 * o)) - 86e-5 * Math.sin(k * (338.9083 + 12678705281e-4 * n - 153.636 * a - 7.061 * u + 3.259 * o)) - 78e-5 * Math.sin(k * (111.4008 + 17810684461e-4 * n - 65.201 * a + 7.328 * u - 3.538 * o)) + 69e-5 * Math.sin(k * (323.3027 - 27864.4619 * n - 214.077 * a - 24.99 * u + 11.826 * o)) + 66e-5 * Math.sin(k * (51.6271 - 111868.8623 * n + 36.994 * a + 4.19 * u - 2.001 * o)) + 65e-5 * Math.sin(k * (38.5872 + 858602.4669 * n - 138.871 * a - 8.852 * u + 4.144 * o)) - 6e-4 * Math.sin(k * (83.3826 - 12006.2998 * n + 247.999 * a + 29.262 * u - 13.826 * o)) + 54e-5 * Math.sin(k * (201.474 + 826670.7108 * n - 245.142 * a - 21.367 * u + 10.057 * o)) - 52e-5 * Math.sin(k * (308.4192 - 489205.1674 * n + 158.029 * a + 14.915 * u - 7.029 * o)) + 48e-5 * Math.sin(k * (8.1929 + 1403732141e-3 * n + 55.834 * a + 18.052 * u - 8.566 * o)) - 41e-5 * Math.sin(k * (46.6853 - 39870.7617 * n + 33.922 * a + 4.272 * u - 2.001 * o)) - 33e-5 * Math.sin(k * (274.1928 - 553068.6797 * n - 54.513 * a - 10.116 * u + 4.797 * o)) + 3e-4 * Math.sin(k * (160.4159 + 4067.2942 * n - 107.806 * a - 12.475 * u + 5.913 * o)), z = 3.96 * Math.sin(k * (119.7 + 131.8 * n)) + 1.96 * Math.sin(k * (125 - 1934.1 * n)), N = 0.463 * Math.sin(k * (357.5 + 35999.1 * n)) + 0.152 * Math.sin(k * (238.2 + 854535.2 * n)) - 0.071 * Math.sin(k * (27.8 + 131.8 * n)) - 0.055 * Math.sin(k * (103.2 + 377336.3 * n)) - 0.026 * Math.sin(k * (233.2 + 926533.3 * n)), T = 14 * Math.sin(k * (357.5 + 35999.1 * n)) + 5 * Math.sin(k * (238.2 + 854535.2 * n)), L = 218.31665 + 481267.88134 * n - 13.268 * a + 1.856 * u - 1.534 * o + S + 1e-3 * (z + N * n + T * a);
    return t.a = l, t.e = g, t.i = 2 * Math.asin(M), t.w = gt.normalize(k * (_ - w)), t.N = gt.normalize(k * w), t.M = gt.normalize(k * (L - _)), t;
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
function ya(t) {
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
}, ps = {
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
}, ds = {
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
}, Qe = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], Rl = function() {
  var t = ps.sol, n = "sol", e = {}, r = {}, i, a, u;
  function o(y) {
    return s(y), i === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, o) : (c(), o);
  }
  var s = function(y) {
    var w, S = r.ephemeris = {};
    y && (y instanceof Date ? w = new Date(y.valueOf()) : w = ya(y)), w || (w = /* @__PURE__ */ new Date()), S.jd = _(w), w = ya(e.ep), w || (w = ya("2000-01-01")), S.jd0 = _(w), S.d = S.jd - S.jd0, S.cy = S.d / 36525;
  }, c = function() {
    var y, w = r.ephemeris;
    if (i === "lun") {
      if (w = x(w), !w)
        return;
    } else {
      for (var S = 0; S < Qe.length; S++)
        y = Qe[S], y in e && ("d" + y in e ? w[y] = e[y] + e["d" + y] * w.cy : y in e && (w[y] = e[y]));
      "M" in w && !("dM" in w) && "n" in w && (w.M += w.n * w.d);
    }
    g(), h(), m();
  };
  o.cartesian = function() {
    return r;
  }, o.spherical = function() {
    return b(), r;
  }, o.equatorial = function(y) {
    return p(y), r;
  }, o.transpose = function() {
    return v(), r;
  }, o.elements = function(y) {
    var w;
    if (!arguments.length || arguments[0] === void 0)
      return o;
    for (var S = 0; S < Qe.length; S++)
      w = Qe[S], w in y && (e[w] = y[w], w === "a" || w === "e" ? e[w] *= 1 : w !== "ref" && w !== "ep" && (e[w] *= kn), "d" + w in y && (w = "d" + w, e[w] = y[w], w === "da" || w === "de" ? e[w] *= 1 : e[w] *= kn));
    return o;
  }, o.params = function(y) {
    if (!arguments.length)
      return o;
    for (var w in y)
      w in y && y[w] !== "elements" && (r[w] = y[w]);
    return o;
  }, o.parentBody = function(y) {
    return arguments.length ? (n = y, t = ps[n], o) : n;
  }, o.id = function(y) {
    return arguments.length ? (i = y, u = ds[y], o) : i;
  }, o.Name = function(y) {
    return arguments.length ? (a = y, o) : a;
  }, o.symbol = function(y) {
    return arguments.length ? (u = ds[y], o) : u;
  };
  function l(y, w) {
    for (var S = w > 1 ? y * y : -y * y, z = w * S * y / 6, N = (1 - w) * y - z, T = 4; Math.abs(z) > 1e-15; )
      z *= S / (T * (T + 1)), N -= z, T += 2;
    return N;
  }
  function f() {
    var y = r.ephemeris, w, S, z, N, T = y.e, L = y.M, R = 1e-8, A = 0, D = 1.9, C = !1, q = 0;
    if (!L)
      return 0;
    if (T < 1 && ((L < -Math.PI || L > Math.PI) && (N = gt.normalize0(L), A = L - N, L = N), T < 0.9)) {
      w = Math.atan2(Math.sin(L), Math.cos(L) - T);
      do
        S = (w - T * Math.sin(w) - L) / (1 - T * Math.cos(w)), w -= S;
      while (Math.abs(S) > R);
      return w;
    }
    if (L < 0 && (L = -L, C = !0), w = L, R = R * Math.abs(1 - T), R < 1e-15 && (R = 1e-15), (T > 0.8 && L < Math.PI / 3 || T > 1) && (z = L / Math.abs(1 - T), z * z > 6 * Math.abs(1 - T) && (L < Math.PI ? z = Math.pow(6 * L, 1 / 3) : z = gt.asinh(L / T)), w = z), T > 1 && L > 4 && (w = Math.log(L)), T < 1)
      for (; Math.abs(D) > R; )
        q++ > 8 ? S = l(w, T) - L : S = w - T * Math.sin(w) - L, D = -S / (1 - T * Math.cos(w)), w += D;
    else
      for (; Math.abs(D) > R; )
        q++ > 7 ? S = -l(w, T) - L : S = T * gt.sinh(w) - w - L, D = -S / (T * gt.cosh(w) - 1), w += D;
    return C ? A - w : A + w;
  }
  function h() {
    var y, w, S, z, N, T = r.ephemeris;
    T.e === 1 ? (N = T.jd0 - T.T, z = T.w0 * N * 0.5, w = Math.pow(z + Math.sqrt(z * z + 1), 1 / 3), T.v = 2 * Math.atan(w - 1 / w)) : (T.E = f(), T.e > 1 ? (y = T.e - gt.cosh(T.E), w = gt.sinh(T.E)) : (y = Math.cos(T.E) - T.e, w = Math.sin(T.E)), w *= Math.sqrt(Math.abs(1 - T.e * T.e)), T.v = Math.atan2(w, y)), S = T.q * (1 + T.e), T.r = S / (1 + T.e * Math.cos(T.v));
  }
  function g() {
    var y = r.ephemeris;
    y.hasOwnProperty("w") || (y.w = y.W - y.N), y.hasOwnProperty("M") || (y.M = y.L - y.W), y.e < 1 && (y.M = gt.normalize0(y.M)), y.P = Math.PI * 2 * Math.sqrt(Math.pow(y.a, 3) / t) / 365.25, y.T = y.jd0 - y.M / (Math.PI / 2) / y.P, y.e !== 1 ? (y.q = y.a * (1 - y.e), y.t0 = y.a * Math.sqrt(Math.abs(y.a) / t)) : (y.w0 = 3 / Math.sqrt(2) / (y.q * Math.sqrt(y.q / t)), y.a = 0, y.t0 = 0), y.am = Math.sqrt(t * y.q * (1 + y.e));
  }
  function v() {
    var y = r.ephemeris;
    if (!y.ref || y.ref === "ecl") {
      y.tx = y.x, y.ty = y.y, y.tz = y.z;
      return;
    }
    y.lecl, Math.PI / 2 - y.becl;
    var w = gt.cartesian([y.tl, y.tb, y.r]);
    y.tx = w.x, y.ty = w.y, y.tz = w.z;
  }
  function p(y) {
    let w = r.ephemeris, S = y.ephemeris, z = (23.439292 - 0.0130042 * w.cy - 1667e-10 * w.cy * w.cy + 5028e-10 * w.cy * w.cy * w.cy) * kn, N = Math.sin(z), T = Math.cos(z);
    var L = i === "lun" ? { x: 0, y: 0, z: 0 } : { x: S.x, y: S.y, z: S.z };
    w.xeq = w.x - L.x, w.yeq = (w.y - L.y) * T - (w.z - L.z) * N, w.zeq = (w.y - L.y) * N + (w.z - L.z) * T, w.ra = gt.normalize(Math.atan2(w.yeq, w.xeq)), w.dec = Math.atan2(w.zeq, Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq)), i === "lun" && (w = P(w, S)), w.pos = [w.ra / kn, w.dec / kn], w.rt = Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq + w.zeq * w.zeq), i !== "sol" && (w.mag = M());
  }
  function M() {
    var y = r.ephemeris, w = y.r, S = y.rt, z = Math.acos((w * w + S * S - 1) / (2 * w * S)), N = 0.666 * ((1 - z / Math.PI) * Math.cos(z) + 1 / Math.PI * Math.sin(z)), T = r.H * 1 + 5 * Math.log(w * S) * Math.LOG10E - 2.5 * Math.log(N) * Math.LOG10E;
    return T;
  }
  function m() {
    var y = r.ephemeris, w = y.v + y.w;
    return y.x = y.r * (Math.cos(y.N) * Math.cos(w) - Math.sin(y.N) * Math.sin(w) * Math.cos(y.i)), y.y = y.r * (Math.sin(y.N) * Math.cos(w) + Math.cos(y.N) * Math.sin(w) * Math.cos(y.i)), y.z = y.r * (Math.sin(w) * Math.sin(y.i)), r;
  }
  function b() {
    var y = r.ephemeris, w = Math.atan2(y.y, y.x), S = Math.atan2(y.z, Math.sqrt(y.x * y.x + y.y * y.y));
    return y.l = gt.normalize(w), y.b = S, r;
  }
  function _(y) {
    var w = y.getUTCFullYear(), S = y.getUTCMonth() + 1, z = y.getUTCDate(), N = (y.getUTCHours() - 12 + y.getUTCMinutes() / 60 + y.getUTCSeconds() / 3600) / 24, T = -4799;
    if (w < T)
      return -1;
    var L = Math.floor((14 - S) / 12), R = w + 4800 - L, A = S + 12 * L - 3, D = z + Math.floor((153 * A + 2) / 5) + 365 * R + Math.floor(R / 4) - Math.floor(R / 100) + Math.floor(R / 400) - 32045;
    return D + N;
  }
  function x(y) {
    if (typeof $e < "u")
      return $e.elements(y);
  }
  function P(y, w) {
    if (b(), typeof $e < "u")
      return $e.corr(y, w);
  }
  return o;
};
function Ag(t) {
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
function Tg(t, n) {
  const e = [];
  for (let r in t) {
    if (!Object.keys(t).includes(r) || n.planets.which.indexOf(r) === -1)
      continue;
    const i = Rl().id(r);
    i.elements(t[r].elements[0]).params(t[r]), r !== "ter" && e.push(i);
  }
  return e;
}
function qg() {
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
  }, n = Rl().id("ter");
  return n.elements(t.elements[0]).params(t), n;
}
const Ng = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((t) => t * on),
  "inverse ecliptic": [90, 23.4393, -90].map((t) => t * on),
  galactic: [-167.1405, 62.8717, 122.9319].map((t) => t * on),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((t) => t * on),
  supergalactic: [283.7542, 74.2911, 26.4504].map((t) => t * on),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((t) => t * on)
}, Lg = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function Dg(t, n) {
  if (!n)
    return t;
  var e, r, i;
  const a = 1e-5;
  let u = t[0];
  u < 0 && (u += Math.PI * 2);
  let o = t[1];
  u -= n[0];
  let s = n[1], c = n[2];
  e = Math.sin(o) * Math.sin(s) - Math.cos(o) * Math.cos(s) * Math.cos(u), Math.abs(e) < a && (e = -Math.cos(o + s) + Math.cos(o) * Math.cos(s) * (1 - Math.cos(u))), r = -Math.cos(o) * Math.sin(u);
  let l;
  e !== 0 || r !== 0 ? l = Math.atan2(r, e) : l = u - Math.PI;
  let f = c + l;
  f > Math.PI && (f -= Math.PI * 2);
  let h;
  return u % Math.PI === 0 ? (h = o + Math.cos(u) * s, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (i = Math.sin(o) * Math.cos(s) + Math.cos(o) * Math.sin(s) * Math.cos(u), Math.abs(i) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), i < 0 && (h *= -1)) : h = Math.asin(i)), [f, h, 0];
}
function Il(t, n) {
  return Dg(t.map((e) => e * on), n).map((e) => e / on);
}
function Ni(t, n) {
  return t.map((e) => Il(e, n));
}
function Ms(t, n) {
  return t.map((e) => Ni(e, n));
}
function fn(t, n, e) {
  if (e === "equatorial")
    return n;
  let r = [];
  const i = Ng[e];
  switch (t) {
    case "Point":
      r = Il(n, i);
      break;
    case "LineString":
      r.push(Ni(n, i));
      break;
    case "MultiLineString":
      r = Ms(n, i);
      break;
    case "Polygon":
      r.push(Ni(n[0], i));
      break;
    case "MultiPolygon":
      r.push(Ms(n[0], i));
      break;
  }
  return r;
}
function Vt(t, n) {
  if (t !== "equatorial" && n.features) {
    const e = JSON.parse(JSON.stringify(n));
    return e.features.forEach((r) => {
      r.geometry.coordinates = fn(r.geometry.type, r.geometry.coordinates, t);
    }), e;
  }
  return n;
}
const pe = function(t) {
  return [t.rightAscension > 180 ? t.rightAscension - 360 : t.rightAscension, t.declination, 0];
}, Cg = function(t, n, e) {
  const r = cf.getJulianDay(t), i = lf.transformHorizontalToEquatorial(r, n, e);
  return pe(i);
}, Rg = function(t) {
  const n = jl(xg, t || {});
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
      zoom: { extent: lg, level: fg }
    },
    dataLoader: zg(n.dataurl),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    drawComponents: {},
    customData: Ll,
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
function Ig(t) {
  t.parentElement = "#onekiloparsec-skymaps-js", t.canvas = d.select(t.parentElement).append("canvas").style("position", "relative"), t.ctx = t.canvas.node().getContext("2d"), t.container = d.select(t.parentElement).append("container");
}
function jl(t, n) {
  var e, r, i, a, u, o, s, c, l, f, h, g;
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
        ...(c = n.lines) == null ? void 0 : c.graticule
      },
      equatorial: {
        ...t.lines.equatorial,
        ...(l = n.lines) == null ? void 0 : l.equatorial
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
function jg(t, n) {
  return Math.round(Math.pow(10, n) * t) / Math.pow(10, n);
}
function Tr(t) {
  if (t === null || t.length <= 0)
    return [0, 0, 0];
  const n = [0, 0, 0];
  return t[2] || (t[2] = 0), [n[0] - t[0], n[1] - t[1], n[2] + t[2]];
}
function Og(t, n) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return t = (t * r + e) % e, n = (n * r + e) % e, Math.abs(t - n) > Math.PI && (t > n ? t = t - e : n > t && (n = n - e)), d.interpolateNumber(t / r, n / r);
}
function Fg(t, n) {
  const e = fn("Point", pe(t), n);
  return e[2] = 0, e;
}
function Gg(t, n, e, r) {
  const i = fn("Point", Cg(n, t, e), r);
  return i[2] = 0, i;
}
function qr(t, n, e) {
  const r = Gg({ altitude: 90, azimuth: 0 }, t, n, e);
  return r[2] = 0, r;
}
function Ug(t) {
  const n = -t[1];
  let e = t[0] + 180;
  return e > 180 && (e -= 360), [e, n - 1e-3];
}
function Ot(t, n) {
  for (let e of n)
    t.container.selectAll(t.parentElement + " ." + e).remove();
}
function Hg(t) {
  Ot(t, ["graticule", "graticule_lon", "graticule_lat"]);
}
function Bg(t) {
  Ot(t, Object.keys(t.config.lines).filter((n) => n !== "graticule"));
}
function Yg(t) {
  Ot(t, ["mw", "mwbg"]);
}
function $g(t) {
  Ot(t, ["constname"]);
}
function Qg(t) {
  Ot(t, ["boundaryline"]);
}
function Vg(t) {
  Ot(t, ["constline"]);
}
function Wg(t) {
  Ot(t, ["star"]);
}
function Zg(t) {
  Ot(t, ["dso"]);
}
function Xg(t) {
  Ot(t, ["planet"]);
}
const Ol = function() {
  let t = d.functor("circle"), n = d.functor(64), e = d.functor(Math.PI);
  d.functor("#fff");
  let r = d.functor("");
  d.functor([2, 2]);
  let i = null;
  const a = {
    circle: function(o) {
      const c = Math.sqrt(n()) / 2;
      return o.arc(i[0], i[1], c, 0, 2 * Math.PI), o.closePath(), c;
    },
    square: function(o) {
      const c = Math.sqrt(n()) / 1.7;
      return o.moveTo(i[0] - c, i[1] - c), o.lineTo(i[0] + c, i[1] - c), o.lineTo(i[0] + c, i[1] + c), o.lineTo(i[0] - c, i[1] + c), o.closePath(), c;
    },
    diamond: function(o) {
      const c = Math.sqrt(n()) / 1.5;
      return o.moveTo(i[0], i[1] - c), o.lineTo(i[0] + c, i[1]), o.lineTo(i[0], i[1] + c), o.lineTo(i[0] - c, i[1]), o.closePath(), c;
    },
    triangle: function(o) {
      const c = Math.sqrt(n()) / Math.sqrt(3);
      return o.moveTo(i[0], i[1] - c), o.lineTo(i[0] + c, i[1] + c), o.lineTo(i[0] - c, i[1] + c), o.closePath(), c;
    },
    ellipse: function(o) {
      const c = Math.sqrt(n()) / 2;
      return o.save(), o.translate(i[0], i[1]), o.scale(1.6, 0.8), o.beginPath(), o.arc(0, 0, c, 0, 2 * Math.PI), o.closePath(), o.restore(), c;
    },
    marker: function(o) {
      const c = Math.sqrt(n()) / 2;
      return o.moveTo(i[0], i[1] - c), o.lineTo(i[0], i[1] + c), o.moveTo(i[0] - c, i[1]), o.lineTo(i[0] + c, i[1]), o.closePath(), c;
    },
    "cross-circle": function(o) {
      const s = Math.sqrt(n()), c = s / 2;
      return o.moveTo(i[0], i[1] - s), o.lineTo(i[0], i[1] + s), o.moveTo(i[0] - s, i[1]), o.lineTo(i[0] + s, i[1]), o.stroke(), o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], c, 0, 2 * Math.PI), o.closePath(), c;
    },
    "stroke-circle": function(o) {
      const s = Math.sqrt(n()), c = s / 2;
      return o.moveTo(i[0], i[1] - s), o.lineTo(i[0], i[1] + s), o.stroke(), o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], c, 0, 2 * Math.PI), o.closePath(), c;
    },
    crescent: function(o) {
      const c = Math.sqrt(n()) / 2, l = e(), f = 0.5 * (1 - Math.cos(l)), h = 1.6 * Math.abs(f - 0.5) + 0.01, g = l > Math.PI, v = Math.abs(f) > 0.5 ? g : !g, p = o.fillStyle, M = f < 0.157 ? "#669" : "#557";
      return o.save(), o.fillStyle = M, o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], c, 0, 2 * Math.PI), o.closePath(), o.fill(), o.fillStyle = p, o.beginPath(), o.moveTo(i[0], i[1]), o.arc(i[0], i[1], c, -Math.PI / 2, Math.PI / 2, g), o.scale(h, 1), o.arc(i[0] / h, i[1], c, Math.PI / 2, -Math.PI / 2, v), o.closePath(), o.fill(), o.restore(), c;
    }
  };
  function u(o) {
    a[t()](o);
  }
  return u.type = function(o) {
    return arguments.length ? (t = d.functor(o), u) : t;
  }, u.size = function(o) {
    return arguments.length ? (n = d.functor(o), u) : n;
  }, u.age = function(o) {
    return arguments.length ? (e = d.functor(o), u) : e;
  }, u.text = function(o) {
    return arguments.length ? (r = d.functor(o), u) : r;
  }, u.position = function(o) {
    if (arguments.length)
      return i = o, u;
  }, u;
}, _a = Math.PI / 180;
function Kg(t, n, e, r) {
  var i = (e - t) * _a, a = n * _a, u = r * _a, o = Math.sin(i), s = Math.cos(i), c = Math.sin(a), l = Math.cos(a), f = Math.sin(u), h = Math.cos(u), g = h * o, v = l * f - c * h * s;
  return Math.atan2(Math.sqrt(g * g + v * v), c * f + l * h * s);
}
function $t(t, n, e, r) {
  return Kg(t, n, e, r) > Math.PI / 2 ? 0 : 1;
}
function mn(t, n) {
  t.ctx.fillStyle = n.fill || null, t.ctx.strokeStyle = n.stroke || null, t.ctx.lineWidth = n.width || null, t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font || null, "dash" in n ? t.ctx.setLineDash(n.dash) : t.ctx.setLineDash([]), t.ctx.beginPath();
}
function Xt(t, n) {
  t.ctx.fillStyle = n.fill, t.ctx.textAlign = n.align || "left", t.ctx.textBaseline = n.baseline || "bottom", t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font;
}
function Fl(t, n, e) {
  n = n || 1, t.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[n - 1] : e.fill, t.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[n - 1] : e.stroke, t.ctx.lineWidth = Array.isArray(e.width) ? e.width[n - 1] : e.width, t.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[n - 1] : e.opacity, t.ctx.font = Array.isArray(e.font) ? e.font[n - 1] : e.font, "dash" in e ? t.ctx.setLineDash(e.dash) : t.ctx.setLineDash([]), t.ctx.textAlign = e.align || "left", t.ctx.textBaseline = e.baseline || "bottom", t.ctx.beginPath();
}
function Jg(t, n, e) {
  var r, i, a, u, o = 1.36, s = 1.885;
  if (n > s) {
    t.ctx.fillStyle = "transparent", t.ctx.globalAlpha = 0;
    return;
  }
  n <= o ? (i = "#daf1fa", a = "#93d7f0", u = "#57c0e8", r = -(o - n) / 10) : (r = (n - o) / (s - o), i = d.interpolateLab("#daf1fa", "#e8c866")(r), a = d.interpolateLab("#93c7d0", "#ff854a")(r), u = d.interpolateLab("#57b0c8", "#6caae2")(r));
  var c = t.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  c.addColorStop(0, i), c.addColorStop(0.2 + 0.4 * r, a), c.addColorStop(1, u), t.ctx.fillStyle = c, t.ctx.globalAlpha = 0.9 * (1 - tp(r, 1.4));
}
function tp(t, n) {
  return (Math.pow(Math.E, t * n) - 1) / (Math.pow(Math.E, n) - 1);
}
function vs(t, n, e) {
  return n.mag === 999 && Math.sqrt(parseInt(n.dim)) > e || n.mag !== 999 && n.mag <= e;
}
function np(t, n, e) {
  const r = rp(t, n) || 9, i = ep(t, n.type);
  return Ol().type(i).size(r).position(e)(t.ctx), Math.sqrt(r) / 2;
}
function ep(t, n) {
  return !n || !(n in t.config.dsos.symbols) ? "circle" : t.config.dsos.symbols[n].shape;
}
function rp(t, n) {
  return !n.mag || n.mag === 999 ? Math.pow(parseInt(n.dim) * t.drawParams.dsobase * t.drawParams.adapt / 7, 0.5) : Math.pow(2 * t.drawParams.dsobase * t.drawParams.adapt - n.mag, t.drawParams.dsoexp);
}
function ap(t, n) {
  const e = t.config.dsos.namesType, r = n.id, i = n.properties;
  return e === "desig" || !(r in t.dataLoader.data.dsonames) ? i.desig : e in t.dataLoader.data.dsonames[r] ? t.dataLoader.data.dsonames[r][e] : i.desig;
}
function ip(t, n) {
  const e = t.dataLoader.data.starnames[n];
  return e ? e[t.config.stars.designationType] : "";
}
function op(t, n) {
  const e = t.config.stars.propernameType, r = t.dataLoader.data.starnames[n];
  return r ? e in r ? r[e] : r : "";
}
function up(t, n) {
  if (n.mag === null)
    return 0.1;
  var e = t.config.stars.size * t.drawParams.adapt * Math.exp(t.config.stars.exponent * (n.mag + 2));
  return Math.max(e, 0.1);
}
function sp(t, n) {
  var e = n.bv;
  return !t.config.stars.colors || isNaN(e) ? t.config.stars.style.fill : hg(e);
}
function cp(t, n) {
  return n.properties[t.config.constellations.namesType] || "";
}
function lp(t, n) {
  var e = n.mag;
  if (e === null)
    return 2;
  var r = 4 * t.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function fp(t, n) {
  const e = Math.round(t.drawParams.adapt * parseFloat(n.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return n.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function ms(t, n, e) {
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
function ys(t, n, e) {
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
  return hp(r);
}
function hp(t) {
  let n = [];
  for (let e = 0; e < t.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = t[e].value, r.properties.orientation = t[e].orientation, r.geometry.coordinates = t[e].coordinates, n.push(r);
  }
  return n;
}
function an(t, n, e, r) {
  var i, a, u, o, s, c = t, l = [], f = n;
  r === "equatorial" && c === "lon" && (c = "ra"), c === "ra" ? (i = 0, a = 23, u = 1) : c === "lon" ? (i = 0, a = 350, u = 10) : (i = -80, a = 80, u = 10);
  for (var h = i; h <= a; h += u) {
    var g = e;
    c === "lat" ? (s = [f, h], o = h.toString() + "°", h < 0 ? g += "S" : g += "N") : c === "ra" ? (s = [h * 15, f], o = h.toString() + "ʰ") : (s = [h, f], o = h.toString() + "°"), l.push({ coordinates: s, value: o, orientation: g });
  }
  return l;
}
function gp(t, n, e) {
  if (!t.dataLoader.origin)
    return;
  var r = t.dataLoader.origin(e).spherical();
  let i;
  return t.container.selectAll(".planet").each(function(a) {
    (n === a.id() || n === a.id) && (i = a(e).equatorial(r));
  }), i;
}
function Gl(t, n) {
  t.ctx.save();
  const e = t.mapGeoProjection.rotate();
  t.mapGeoProjection.rotate([0, 0, 0]), mn(t, t.config.background), t.container.selectAll(t.parentElement + " .outline").attr("d", t.map), n ? (t.ctx.globalAlpha = 1, t.ctx.stroke()) : t.ctx.fill(), t.mapGeoProjection.rotate(e), t.ctx.restore();
}
function Nr(t) {
  Gl(t, !0);
}
function _s(t) {
  Gl(t, !1);
}
function pp(t) {
  var n, e;
  (n = t.ctx) == null || n.save();
  for (let r in t.config.lines)
    t.config.lines[r].show && (mn(t, t.config.lines[r]), t.container.selectAll(t.parentElement + " ." + r).attr("d", t.map), t.ctx.stroke());
  (e = t.ctx) == null || e.restore();
}
function ws(t) {
  var i, a;
  (i = t.ctx) == null || i.save();
  const n = t.projection.clip, [e, r] = t.config.center;
  "lon" in t.config.lines.graticule && (Xt(t, t.config.lines.graticule.lon), t.container.selectAll(t.parentElement + " .graticule_lon").each(function(u) {
    const o = u.properties, [s, c] = u.geometry.coordinates;
    if (n && $t(e, r, s, c)) {
      const l = t.mapGeoProjection(u.geometry.coordinates);
      ms(t, l, o.orientation), t.ctx.fillText(o.value, l[0], l[1]);
    }
  })), "lat" in t.config.lines.graticule && (Xt(t, t.config.lines.graticule.lat), t.container.selectAll(t.parentElement + " .graticule_lat").each(function(u) {
    const o = u.properties, [s, c] = u.geometry.coordinates;
    if (n && $t(e, r, s, c)) {
      var l = t.mapGeoProjection(u.geometry.coordinates);
      ms(t, l, o.orientation), t.ctx.fillText(o.value, l[0], l[1]);
    }
  })), (a = t.ctx) == null || a.restore();
}
function dp(t) {
  var e, r;
  (e = t.ctx) == null || e.save();
  const n = t.config.mw.style;
  t.container.selectAll(t.parentElement + " .mw").each(function(i) {
    mn(t, n), t.map(i), t.ctx.fill();
  }), t.config.transform !== "supergalactic" && t.config.background.opacity > 0.95 && t.container.selectAll(t.parentElement + " .mwbg").each(function(i) {
    mn(t, t.config.background), t.map(i), t.ctx.fill();
  }), (r = t.ctx) == null || r.restore();
}
function Mp(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .boundaryline").each(function(r) {
    mn(t, t.config.constellations.boundStyle), t.map(r), t.ctx.stroke();
  }), t.ctx.setLineDash([]), (e = t.ctx) == null || e.restore(), Nr(t);
}
function vp(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .constline").each(function(r) {
    const i = r.properties;
    Fl(t, i.rank, t.config.constellations.lineStyle), t.map(r), t.ctx.stroke();
  }), (e = t.ctx) == null || e.restore(), Nr(t);
}
function mp(t) {
  var i;
  Xt(t, t.config.constellations.nameStyle);
  const n = t.projection.clip, [e, r] = t.config.center;
  t.container.selectAll(t.parentElement + " .constname").each(function(a) {
    const u = a.properties, [o, s] = a.geometry.coordinates;
    if (n && $t(e, r, o, s)) {
      Fl(t, u.rank, t.config.constellations.nameStyle);
      var c = t.mapGeoProjection(a.geometry.coordinates);
      t.ctx.fillText(cp(t, a), c[0], c[1]);
    }
  }), (i = t.ctx) == null || i.restore();
}
function yp(t) {
  var i, a;
  (i = t.ctx) == null || i.save(), mn(t, t.config.stars.style);
  const n = t.projection.clip, [e, r] = t.config.center;
  t.container.selectAll(t.parentElement + " .star").filter(function(u) {
    const o = u.properties, [s, c] = u.geometry.coordinates;
    return n && o.mag <= t.config.stars.limit && $t(e, r, s, c);
  }).each(function(u) {
    const o = u.properties, s = t.mapGeoProjection(u.geometry.coordinates), c = up(t, o);
    t.ctx.fillStyle = sp(t, o), t.ctx.beginPath(), t.ctx.arc(s[0], s[1], c, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill(), t.dataLoader.data.starnames && (t.config.stars.designation && o.mag <= t.config.stars.designationLimit * t.drawParams.adapt && (Xt(t, t.config.stars.designationStyle), t.ctx.fillText(ip(t, u.id), s[0] + c, s[1])), t.config.stars.propername && o.mag <= t.config.stars.propernameLimit * t.drawParams.adapt && (Xt(t, t.config.stars.propernameStyle), t.ctx.fillText(op(t, u.id), s[0] - c, s[1])));
  }), (a = t.ctx) == null || a.restore();
}
function _p(t) {
  var i, a;
  (i = t.ctx) == null || i.save();
  const n = t.projection.clip, [e, r] = t.config.center;
  t.container.selectAll(t.parentElement + " .dso").each(function(u) {
    const o = u.properties, [s, c] = u.geometry.coordinates;
    if (n && vs(t, o, t.config.dsos.limit) && $t(e, r, s, c)) {
      const l = t.mapGeoProjection(u.geometry.coordinates), f = o.type;
      mn(t, t.config.dsos.colors ? t.config.dsos.symbols[f] : t.config.dsos.style);
      const h = np(t, o, l);
      "stroke" in t.config.dsos.symbols[f] ? t.ctx.stroke() : t.ctx.fill(), t.config.dsos.names && vs(t, o, t.config.dsos.nameLimit * t.drawParams.adapt) && (Xt(t, t.config.dsos.nameStyle), t.config.dsos.colors && (t.ctx.fillStyle = t.config.dsos.symbols[f].fill), t.ctx.fillText(ap(t, u), l[0] + h, l[1] - h));
    }
  }), (a = t.ctx) == null || a.restore();
}
function wp(t) {
  var u, o;
  const n = t.date, e = t.dataLoader.origin(n).spherical(), r = t.projection.clip, [i, a] = t.config.center;
  (u = t.ctx) == null || u.save(), t.container.selectAll(t.parentElement + " .planet").each(function(s) {
    const c = s.id();
    let l = 12 * t.drawParams.adapt;
    const f = s(n).equatorial(e), h = fn("Point", f.ephemeris.pos, t.config.transform), g = Ol();
    if (r && $t(i, a, h[0], h[1])) {
      const p = t.mapGeoProjection(h), M = t.config.planets.symbols[c];
      if (t.config.planets.symbolType === "letter" ? (Xt(t, t.config.planets.symbolStyle), t.ctx.fillStyle = M.fill, t.ctx.fillText(M.letter, p[0], p[1])) : c === "lun" ? ("size" in M && Number.isFinite(M.size) && (l = M.size * t.drawParams.adapt), t.ctx.fillStyle = M.fill, g.type("crescent").size(l * l).age(f.ephemeris.age).position(p)(t.ctx)) : t.config.planets.symbolType === "disk" ? (l = "size" in M && Number.isFinite(M.size) ? M.size * t.drawParams.adapt : lp(t, f.ephemeris), t.ctx.fillStyle = M.fill, g.type("circle").size(l * l).position(p)(t.ctx), t.ctx.fill()) : t.config.planets.symbolType === "symbol" && (Xt(t, t.config.planets.symbolStyle), t.ctx.font = fp(t, t.config.planets.symbolStyle.font), t.ctx.fillStyle = M.fill, t.ctx.fillText(M[t.config.planets.symbolType], p[0], p[1])), t.config.planets.names) {
        var v = f[t.config.planets.namesType];
        Xt(t, t.config.planets.nameStyle), t.ctx.fillStyle = M.fill, t.ctx.fillText(v, p[0] - l / 2, p[1] + l / 2);
      }
    }
  }), (o = t.ctx) == null || o.restore();
}
function bp(t) {
  if (t.date && t.location && t.drawComponents.horizon) {
    const n = Ug(qr(t.date, t.location, t.config.transform));
    t.drawComponents.horizon.origin(n), t.ctx.save(), mn(t, t.config.horizon), t.container.selectAll(t.parentElement + " .horizon").datum(t.drawComponents.horizon).attr("d", t.map), t.ctx.fill(), t.config.horizon.stroke && t.ctx.stroke(), t.ctx.restore();
  }
}
function xp(t) {
  if (t.date && t.location && t.drawComponents.daylight) {
    var n = gp(t, "sol", t.date);
    if (n) {
      let e = qr(t.date, t.location, t.config.transform), r = n.ephemeris.pos, i = d.geo.distance(e, r), a = t.mapGeoProjection(r);
      t.drawComponents.daylight.origin(r), t.ctx.save(), Jg(t, i, a), t.container.selectAll(t.parentElement + " .daylight").datum(t.drawComponents.daylight).attr("d", t.map), t.ctx.fill(), t.ctx.fillStyle = "#fff";
      const u = t.projection.clip, [o, s] = t.config.center;
      u && $t(o, s, r[0], r[1]) && (t.ctx.beginPath(), t.ctx.arc(a[0], a[1], 6, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill()), t.ctx.restore();
    }
  }
}
function Ul(t) {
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
function Sp(t) {
  var n;
  (n = t.ctx) == null || n.clearRect(0, 0, t.setup.canvas.w, t.setup.canvas.h);
}
async function wa(t) {
  if (Ul(t), t.ready || (Hl(t), Bl(t)), t.config.mw.show) {
    const n = await t.dataLoader.fetchData("mw"), e = Vt(t.config.transform, n);
    Pp(t, e);
  } else
    Yg(t);
  if (t.config.lines.graticule.show ? Yl(t) : Hg(t), Bg(t), kp(t), t.config.constellations.bounds) {
    const n = await t.dataLoader.fetchData("constellations.borders"), e = Vt(t.config.transform, n);
    zp(t, e);
  } else
    Qg(t);
  if (t.config.constellations.lines) {
    const n = await t.dataLoader.fetchData("constellations.lines"), e = Vt(t.config.transform, n);
    Ap(t, e);
  } else
    Vg(t);
  if (t.config.constellations.names) {
    const n = await t.dataLoader.fetchData("constellations"), e = Vt(t.config.transform, n);
    Ep(t, e);
  } else
    $g(t);
  if (t.config.stars.show) {
    const n = await t.dataLoader.fetchData(t.config.stars.data), e = Vt(t.config.transform, n);
    Tp(t, e), await t.dataLoader.fetchData("starnames");
  } else
    Wg(t);
  if (t.config.dsos.show) {
    const n = await t.dataLoader.fetchData("dsos.bright"), e = Vt(t.config.transform, n);
    qp(t, e), await t.dataLoader.fetchData("dsonames");
  } else
    Zg(t);
  if (Xg(t), t.dataLoader.origin = qg(), t.config.planets.show) {
    const n = await t.dataLoader.fetchData("planets"), e = Vt(t.config.transform, n), r = Tg(e, t.config);
    Np(t, r);
  }
}
function Hl(t) {
  const n = t.config.transform === "equatorial" ? [15, 10] : [10, 10];
  t.drawComponents.graticule = d.geo.graticule().minorStep(n), t.container.selectAll(t.parentElement + " .outline").empty() && t.container.append("path").datum(t.drawComponents.graticule.outline).attr("class", "outline");
}
function Bl(t) {
  t.container.selectAll(t.parentElement + " .horizon").empty() && (t.drawComponents.horizon = d.geo.circle().angle([90]), t.container.append("path").datum(t.drawComponents.horizon).attr("class", "horizon")), t.container.selectAll(t.parentElement + " .daylight").empty() && (t.drawComponents.daylight = d.geo.circle().angle([179.9]), t.container.append("path").datum(t.drawComponents.daylight).attr("class", "daylight"));
}
function Yl(t) {
  t.container.selectAll(t.parentElement + " .graticule").empty() && Object.keys(t.config.lines).includes("graticule") && t.config.lines.graticule.show && (t.container.append("path").datum(t.drawComponents.graticule).attr("class", "graticule"), "lon" in t.config.lines.graticule && t.config.lines.graticule.lon.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lon").data(ys("lon", t.config.lines.graticule.lon.pos, t.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in t.config.lines.graticule && t.config.lines.graticule.lat.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lat").data(ys("lat", t.config.lines.graticule.lat.pos, t.config)).enter().append("path").attr("class", "graticule_lat"));
}
function kp(t) {
  for (let n in t.config.lines)
    n !== "graticule" && t.container.selectAll(t.parentElement + " ." + n).empty() && t.container.append("path").datum(d.geo.circle().angle([90]).origin(fn("Point", Lg[n], t.config.transform))).attr("class", n);
}
function Pp(t, n) {
  if (t.container.selectAll(t.parentElement + " .mw").empty() && t.container.selectAll(t.parentElement + " .mway").data(n.features).enter().append("path").attr("class", "mw"), t.container.selectAll(t.parentElement + " .mwbg").empty()) {
    const e = Ag(n);
    t.container.selectAll(t.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function Ep(t, n) {
  t.container.selectAll(t.parentElement + " .constname").empty() && t.container.selectAll(t.parentElement + " .constnames").data(n.features).enter().append("text").attr("class", "constname");
}
function zp(t, n) {
  t.container.selectAll(t.parentElement + " .boundaryline").empty() && t.container.selectAll(t.parentElement + " .bounds").data(n.features).enter().append("path").attr("class", "boundaryline");
}
function Ap(t, n) {
  t.container.selectAll(t.parentElement + " .lines").empty() && t.container.selectAll(t.parentElement + " .lines").data(n.features).enter().append("path").attr("class", "constline");
}
function Tp(t, n) {
  t.container.selectAll(t.parentElement + " .star").empty() && t.container.selectAll(t.parentElement + " .stars").data(n.features).enter().append("path").attr("class", "star");
}
function qp(t, n) {
  t.container.selectAll(t.parentElement + " .dso").empty() && t.container.selectAll(t.parentElement + " .dsos").data(n.features).enter().append("path").attr("class", "dso");
}
function Np(t, n) {
  t.container.selectAll(t.parentElement + " .planet").empty() && t.container.selectAll(t.parentElement + " .planets").data(n).enter().append("path").attr("class", "planet");
}
function $l(t, n, e, r) {
  t.container.selectAll(t.parentElement + " ." + e).empty() && t.container.selectAll(t.parentElement + " " + n).data(r.features).enter().append("path").attr("class", e);
}
const Ql = function(t, n, e, r, i, a, u = {}) {
  t.save(), t.strokeStyle = "black", t.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * a && (a = r / 2), i < 2 * a && (a = i / 2);
  for (const o of Object.keys(u))
    t[o] = u[o];
  t.beginPath(), t.moveTo(n + a, e), u.skipCorner === "top-right" ? t.lineTo(n + r, e) : t.arcTo(n + r, e, n + r, e + i, a), t.arcTo(n + r, e + i, n, e + i, a), t.arcTo(n, e + i, n, e, a), t.arcTo(n, e, n + r, e, a), t.closePath(), t.fill(), t.stroke(), t.restore();
}, Vl = function(t, n, e, r, i = {}) {
  t.save(), t.textAlign = "center";
  for (const a of Object.keys(i))
    t[a] = i[a];
  t.fillText(r, n, e), t.restore();
};
function Lp(t) {
  var s, c;
  Ot(t, ["custompoints"]);
  const n = Vt(t.config.transform, t.customData.points || []);
  $l(t, ".cpoints", "custompoints", n);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { fillStyle: "white", strokeStyle: "white" }, i = { textAlign: "center", fillStyle: "black" }, a = t.projection.clip, [u, o] = t.config.center;
  (s = t.ctx) == null || s.save(), t.container.selectAll(t.parentElement + " .custompoints").each(function(l) {
    const [f, h] = l.geometry.coordinates;
    if (a && $t(u, o, f, h)) {
      const g = l.properties, v = { ...e, ...g.style };
      for (const _ of Object.keys(v))
        t.ctx[_] = v[_];
      const p = t.mapGeoProjection(l.geometry.coordinates);
      t.ctx.beginPath(), t.ctx.arc(p[0], p[1], g.dim || 3, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill();
      const M = -12;
      t.ctx.beginPath(), t.ctx.moveTo(p[0], p[1]), t.ctx.lineTo(p[0], p[1] + M), t.ctx.stroke();
      const [m, b] = [t.ctx.measureText(g.name).width + 4, 14];
      Ql(t.ctx, p[0] - m / 2 - 4, p[1] + M - 10, m + 8, b, 3, r), Vl(t.ctx, p[0], p[1] + b - 14 + M, g.name, i);
    }
  }), (c = t.ctx) == null || c.restore();
}
function Dp(t) {
  var o, s;
  Ot(t, ["customlines"]);
  const n = Vt(t.config.transform, t.customData.lines || []);
  $l(t, ".clines", "customlines", n);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { textAlign: "center", fillStyle: "black" };
  (o = t.ctx) == null || o.save();
  const i = t.projection.clip, [a, u] = t.config.center;
  t.container.selectAll(t.parentElement + " .customlines").each(function(c) {
    t.ctx.beginPath();
    const l = c.properties, f = { ...e, ...l.style };
    for (const p of Object.keys(f))
      t.ctx[p] = f[p];
    c.geometry.coordinates.forEach((p) => {
      p.forEach((M, m) => {
        const [b, _] = M;
        if (i && $t(a, u, b, _)) {
          const x = t.mapGeoProjection(M);
          m === 0 ? t.ctx.moveTo(x[0], x[1]) : t.ctx.lineTo(x[0], x[1]);
        }
      });
    }), t.ctx.stroke();
    const g = { ...e, ...l.style };
    for (const p of Object.keys(g))
      t.ctx[p] = g[p];
    const v = -12;
    l.labels.forEach((p) => {
      const [M, m] = p.coordinates;
      if (i && $t(a, u, M, m)) {
        const b = t.mapGeoProjection(p.coordinates);
        t.ctx.beginPath(), t.ctx.moveTo(b[0], b[1]), t.ctx.lineTo(b[0] + v, b[1]), t.ctx.stroke();
        const [_, x] = [t.ctx.measureText(p.text).width + 4, 14];
        Ql(t.ctx, b[0] - _ - 10 + v, b[1] - 10, _ + 8, x, 3, { strokeStyle: "white" }), Vl(t.ctx, b[0] - _ / 2 - 4 + v, b[1] + x - 14, p.text, r);
      }
    });
  }), (s = t.ctx) == null || s.restore();
}
var Ve = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Cp(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
function Rp(t) {
  var n = typeof t;
  return t != null && (n == "object" || n == "function");
}
var Wl = Rp, Ip = typeof Ve == "object" && Ve && Ve.Object === Object && Ve, jp = Ip, Op = jp, Fp = typeof self == "object" && self && self.Object === Object && self, Gp = Op || Fp || Function("return this")(), Zl = Gp, Up = Zl, Hp = function() {
  return Up.Date.now();
}, Bp = Hp, Yp = /\s/;
function $p(t) {
  for (var n = t.length; n-- && Yp.test(t.charAt(n)); )
    ;
  return n;
}
var Qp = $p, Vp = Qp, Wp = /^\s+/;
function Zp(t) {
  return t && t.slice(0, Vp(t) + 1).replace(Wp, "");
}
var Xp = Zp, Kp = Zl, Jp = Kp.Symbol, Xl = Jp, bs = Xl, Kl = Object.prototype, td = Kl.hasOwnProperty, nd = Kl.toString, oe = bs ? bs.toStringTag : void 0;
function ed(t) {
  var n = td.call(t, oe), e = t[oe];
  try {
    t[oe] = void 0;
    var r = !0;
  } catch {
  }
  var i = nd.call(t);
  return r && (n ? t[oe] = e : delete t[oe]), i;
}
var rd = ed, ad = Object.prototype, id = ad.toString;
function od(t) {
  return id.call(t);
}
var ud = od, xs = Xl, sd = rd, cd = ud, ld = "[object Null]", fd = "[object Undefined]", Ss = xs ? xs.toStringTag : void 0;
function hd(t) {
  return t == null ? t === void 0 ? fd : ld : Ss && Ss in Object(t) ? sd(t) : cd(t);
}
var gd = hd;
function pd(t) {
  return t != null && typeof t == "object";
}
var dd = pd, Md = gd, vd = dd, md = "[object Symbol]";
function yd(t) {
  return typeof t == "symbol" || vd(t) && Md(t) == md;
}
var _d = yd, wd = Xp, ks = Wl, bd = _d, Ps = NaN, xd = /^[-+]0x[0-9a-f]+$/i, Sd = /^0b[01]+$/i, kd = /^0o[0-7]+$/i, Pd = parseInt;
function Ed(t) {
  if (typeof t == "number")
    return t;
  if (bd(t))
    return Ps;
  if (ks(t)) {
    var n = typeof t.valueOf == "function" ? t.valueOf() : t;
    t = ks(n) ? n + "" : n;
  }
  if (typeof t != "string")
    return t === 0 ? t : +t;
  t = wd(t);
  var e = Sd.test(t);
  return e || kd.test(t) ? Pd(t.slice(2), e ? 2 : 8) : xd.test(t) ? Ps : +t;
}
var zd = Ed, Ad = Wl, ba = Bp, Es = zd, Td = "Expected a function", qd = Math.max, Nd = Math.min;
function Ld(t, n, e) {
  var r, i, a, u, o, s, c = 0, l = !1, f = !1, h = !0;
  if (typeof t != "function")
    throw new TypeError(Td);
  n = Es(n) || 0, Ad(e) && (l = !!e.leading, f = "maxWait" in e, a = f ? qd(Es(e.maxWait) || 0, n) : a, h = "trailing" in e ? !!e.trailing : h);
  function g(y) {
    var w = r, S = i;
    return r = i = void 0, c = y, u = t.apply(S, w), u;
  }
  function v(y) {
    return c = y, o = setTimeout(m, n), l ? g(y) : u;
  }
  function p(y) {
    var w = y - s, S = y - c, z = n - w;
    return f ? Nd(z, a - S) : z;
  }
  function M(y) {
    var w = y - s, S = y - c;
    return s === void 0 || w >= n || w < 0 || f && S >= a;
  }
  function m() {
    var y = ba();
    if (M(y))
      return b(y);
    o = setTimeout(m, p(y));
  }
  function b(y) {
    return o = void 0, h && r ? g(y) : (r = i = void 0, u);
  }
  function _() {
    o !== void 0 && clearTimeout(o), c = 0, r = s = i = o = void 0;
  }
  function x() {
    return o === void 0 ? u : b(ba());
  }
  function P() {
    var y = ba(), w = M(y);
    if (r = arguments, i = this, s = y, w) {
      if (o === void 0)
        return v(s);
      if (f)
        return clearTimeout(o), o = setTimeout(m, n), g(s);
    }
    return o === void 0 && (o = setTimeout(m, n)), u;
  }
  return P.cancel = _, P.flush = x, P;
}
var Dd = Ld;
const Cd = /* @__PURE__ */ Cp(Dd);
function Rd(t, n) {
  let e, r;
  return n !== null ? e = d.geo[t].raw(n) : e = d.geo[t].raw, r = function(i, a) {
    return e(-i, a);
  }, r.invert = function(i, a) {
    try {
      const u = e.invert(i, a);
      return u[0] = u && -u[0], u;
    } catch (u) {
      console.log(u);
    }
  }, d.geo.projection(r);
}
function zs(t) {
  if (t.config.interactive && (!t.geoZoom || !t.parentElement))
    throw new Error("You must init parentElement and geoZoom first.");
  t.config.interactive ? (t.canvas.call(t.geoZoom), d.select(t.parentElement).on("dblclick", function() {
    return t.zoomBy(1.5625), !1;
  })) : t.canvas.attr("style", "cursor: default!important"), d.select(window).on("resize", Cd(() => Id(t), 1e3));
}
function As(t) {
  t.projection = gg[t.config.projection], t.mapGeoProjection = Rd(t.config.projection, t.projection.arg).rotate([0, 0, 0]), t.map = d.geo.path().projection(t.mapGeoProjection).context(t.ctx), t.geoZoom = d.geo.zoom().projection(t.mapGeoProjection).on("zoom.redraw", t.redraw);
}
function Ts(t) {
  let n = [];
  t.config.follow === "center" && "center" in t.config ? n = Tr(t.config.center) : t.config.follow === "zenith" && (n = Tr(t.zenith)), n && t.mapGeoProjection.rotate(n);
}
function nr(t) {
  const n = document.getElementById(t.config.container);
  if (!n)
    throw new Error(`A parent could not be find with ID ${t.config.container}.`);
  const { height: e, width: r } = n.getBoundingClientRect();
  t.setup.container.w = r, t.setup.container.h = e, t.setup.canvas.w = r + (t.config.background.thickness || 1.5), t.setup.canvas.h = e + (t.config.background.thickness || 1.5), t.setup.canvas.top = t.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), t.setup.canvas.left = 0, t.setup.pixelRatio = window.devicePixelRatio || 1, t.canvas.style("top", t.setup.canvas.top + "px").style("left", t.setup.canvas.left + "px").style("width", t.setup.canvas.w + "px").style("height", t.setup.canvas.h + "px").attr("width", t.setup.canvas.w * t.setup.pixelRatio).attr("height", t.setup.canvas.h * t.setup.pixelRatio), t.ctx.setTransform(t.setup.pixelRatio, 0, 0, t.setup.pixelRatio, 0, 0);
}
function er(t) {
  t.setup.scale = (t.projection ? t.projection.scale : 1) * t.setup.container.w / 1024, t.mapGeoProjection.translate([t.setup.canvas.w / 2, t.setup.canvas.h / 2]).scale(t.setup.scale * t.setup.zoom.level).clipAngle(t.projection.clip ? 90 : null), t.geoZoom.scaleExtent([t.setup.scale * 0.5, t.setup.scale * t.setup.zoom.extent]).scale(t.setup.scale * t.setup.zoom.level);
}
function Id(t) {
  nr(t), er(t), t.redraw();
}
function xa(t) {
  const n = t.config.center || [0, 0, 0], e = t.mapGeoProjection.rotate(), r = t.mapGeoProjection.scale(), i = t.config.orientationfixed, a = jg(d.geo.distance(n, t.config.center), 2), u = d.geo.distance([n[2], 0], [t.config.center[2], 0]);
  if (a < hs && u < hs || !t.config.animate) {
    const h = Tr(t.config.center);
    return t.mapGeoProjection.rotate(h), t.redraw(), 0;
  }
  let o = sg, s = null, c = null, l = null;
  const f = t.projection.scale * t.setup.container.w / 1024;
  return r > f * ug ? c = d.interpolateNumber(r, f) : c = () => r, u === 0 ? l = () => e[2] : l = Og(n[2], t.config.center[2]), a > 3.14 && (t.config.center[0] -= 0.01), t.config.orientationfixed = !1, a === 0 ? s = () => t.config.center : s = d.geo.interpolate(n, t.config.center), o = a !== 0 ? o * a : o * u, d.select({}).transition().duration(o).tween("center", function() {
    return function(h) {
      var g = Tr(s(h));
      g[2] = l(h);
      const v = h < 0.5 ? c(h) : c(1 - h);
      g[1] = e[1], t.mapGeoProjection.scale(v), t.mapGeoProjection.rotate(g), t.redraw();
    };
  }), t.config.orientationfixed = i, o;
}
function qs(t, n, e) {
  const r = t.geoZoom.scaleExtent(), i = t.mapGeoProjection.scale(), a = Math.min(Math.max(r[0], n), r[1]);
  if (!t.config.animate && !e)
    return t.mapGeoProjection.scale(a), t.geoZoom.scale(a), t.redraw(), 0;
  const u = cg * Math.sqrt(Math.abs(1 - n / i));
  var o = d.interpolateNumber(i, a);
  return d.select({}).transition().duration(u).tween("scale", function() {
    return function(s) {
      var c = o(s);
      t.mapGeoProjection.scale(c), t.redraw();
    };
  }), u;
}
const jd = (t) => (ef("data-v-e76247b9"), t = t(), rf(), t), Od = { style: { position: "relative" } }, Fd = /* @__PURE__ */ jd(() => /* @__PURE__ */ af("div", {
  id: "onekiloparsec-skymaps-js",
  style: { width: "100%", height: "100%" }
}, null, -1)), Gd = {
  key: 0,
  class: "cardinal horizontal",
  style: { top: "-1px" }
}, Ud = {
  key: 1,
  class: "cardinal horizontal",
  style: { bottom: "-1px", "margin-top": "auto" }
}, Hd = {
  key: 2,
  class: "cardinal vertical",
  style: { left: "-1px" }
}, Bd = {
  key: 3,
  class: "cardinal vertical",
  style: { right: "-1px" }
}, Yd = /* @__PURE__ */ tf({
  __name: "Skymaps",
  props: {
    showCardinals: { type: Boolean, default: !0 }
  },
  emits: ["starting", "ready"],
  setup(t, { emit: n }) {
    const e = Rg(), r = n;
    return e.updateConfig = async function(i) {
      this.config = jl(this.config, i), "projection" in i && As(this), "transform" in i && Ts(this), "projection" in i || "transform" in i ? (er(this), zs(this), await wa(this), nr(this)) : await wa(this);
    }, e.updateSizes = function() {
      nr(this), er(this);
    }, e.redraw = function() {
      Sp(this), Ul(this), _s(this), e.config.mw.show && dp(this), e.config.lines.graticule.show && ws(this), pp(this), e.config.constellations.bounds && Mp(this), e.config.constellations.lines && vp(this), e.config.constellations.names && mp(this), e.config.stars.show && yp(this), e.config.dsos.show && _p(this), e.config.planets.show && wp(this), Lp(this), Dp(this), e.config.horizon.show && bp(this), e.config.daylight.show && xp(this), Nr(this);
    }, e.zoomBy = function(i) {
      !i || i === 1 || qs(this, this.mapGeoProjection.scale() * i);
    }, e.zoomTo = function(i, a = !1) {
      qs(this, i, a);
    }, e.setDate = function(i, a = !1) {
      this.date = i, this.config.follow === "zenith" ? (this.config.center = qr(this.date, this.location, this.config.transform), xa(this)) : this.redraw();
    }, e.setLocation = function(i, a, u = !1) {
      this.location = i || { latitude: 0, longitude: 0 }, this.date = a || this.date, this.config.follow === "zenith" ? (this.config.center = qr(this.date, this.location, this.config.transform), xa(this)) : this.redraw();
    }, e.centerCoordinates = function(i, a = !1) {
      this.config.center = Fg(i, this.config.transform), xa(this);
    }, e.addCustomPoints = function(i) {
      this.customData.points.features.push(...i.map((a) => ({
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
            pe(a.coordinates),
            this.config.transform
          )
        }
      })));
    }, e.clearCustomPoints = function() {
      this.customData.points.features = [];
    }, e.addCustomLines = function(i) {
      this.customData.lines.features.push(...i.map((a) => ({
        type: "Feature",
        id: a.name,
        properties: {
          labels: a.labels.map((u) => ({
            ...u,
            coordinates: fn(
              "Point",
              pe(u.coordinates),
              this.config.transform
            )
          })),
          style: a.options
        },
        geometry: {
          type: "MultiLineString",
          coordinates: [
            fn(
              "MultiLineString",
              a.coordinatesList.map(pe),
              this.config.transform
            )
          ]
        }
      })));
    }, e.clearCustomLines = function() {
      this.customData.lines.features = [];
    }, e.clearAllCustomData = function() {
      this.customData = Ll;
    }, nf(async () => {
      Ig(e), As(e), Ts(e), zs(e), nr(e), er(e), Bl(e), Hl(e), _s(e), Nr(e), e.config.lines.graticule.show && (Yl(e), ws(e)), await wa(e), e.geoZoom.scale(e.mapGeoProjection.scale()), e.mapGeoProjection.scale(e.mapGeoProjection.scale()), e.redraw(), e.ready = !0, r("ready", e);
    }), (i, a) => (ne(), ee("div", Od, [
      Fd,
      i.showCardinals ? (ne(), ee("div", Gd, "N")) : Se("", !0),
      i.showCardinals ? (ne(), ee("div", Ud, "S")) : Se("", !0),
      i.showCardinals ? (ne(), ee("div", Hd, "E")) : Se("", !0),
      i.showCardinals ? (ne(), ee("div", Bd, "W")) : Se("", !0)
    ]));
  }
}), $d = (t, n) => {
  const e = t.__vccOpts || t;
  for (const [r, i] of n)
    e[r] = i;
  return e;
}, Xd = /* @__PURE__ */ $d(Yd, [["__scopeId", "data-v-e76247b9"]]);
export {
  Xd as Skymaps
};
