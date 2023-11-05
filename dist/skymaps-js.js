import Nf from "axios";
import { constants as vt, juliandays as Af, coordinates as zf } from "aa-js";
var d = {
  version: "3.5.17"
}, il = [].slice, rn = function(t) {
  return il.call(t);
}, kt = window.document;
function al(t) {
  return t && (t.ownerDocument || t.document || t).documentElement;
}
function Rn(t) {
  return t && (t.ownerDocument && t.ownerDocument.defaultView || t.document && t || t.defaultView);
}
if (kt)
  try {
    rn(kt.documentElement.childNodes)[0].nodeType;
  } catch {
    rn = function(n) {
      for (var e = n.length, r = new Array(e); e--; )
        r[e] = n[e];
      return r;
    };
  }
Date.now || (Date.now = function() {
  return +/* @__PURE__ */ new Date();
});
if (kt)
  try {
    kt.createElement("DIV").style.setProperty("opacity", 0, "");
  } catch {
    var Ge = globalThis.Element.prototype, qf = Ge.setAttribute, Tf = Ge.setAttributeNS, eu = globalThis.CSSStyleDeclaration.prototype, Lf = eu.setProperty;
    Ge.setAttribute = function(n, e) {
      qf.call(this, n, e + "");
    }, Ge.setAttributeNS = function(n, e, r) {
      Tf.call(this, n, e, r + "");
    }, eu.setProperty = function(n, e, r) {
      Lf.call(this, n, e + "", r);
    };
  }
d.ascending = ye;
function ye(t, n) {
  return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
d.descending = function(t, n) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
};
d.min = function(t, n) {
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
d.max = function(t, n) {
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
d.extent = function(t, n) {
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
function Vn(t) {
  return t === null ? NaN : +t;
}
function gn(t) {
  return !isNaN(t);
}
d.sum = function(t, n) {
  var e = 0, r = t.length, a, i = -1;
  if (arguments.length === 1)
    for (; ++i < r; )
      gn(a = +t[i]) && (e += a);
  else
    for (; ++i < r; )
      gn(a = +n.call(t, t[i], i)) && (e += a);
  return e;
};
d.mean = function(t, n) {
  var e = 0, r = t.length, a, i = -1, u = r;
  if (arguments.length === 1)
    for (; ++i < r; )
      gn(a = Vn(t[i])) ? e += a : --u;
  else
    for (; ++i < r; )
      gn(a = Vn(n.call(t, t[i], i))) ? e += a : --u;
  if (u)
    return e / u;
};
d.quantile = function(t, n) {
  var e = (t.length - 1) * n + 1, r = Math.floor(e), a = +t[r - 1], i = e - r;
  return i ? a + i * (t[r] - a) : a;
};
d.median = function(t, n) {
  var e = [], r = t.length, a, i = -1;
  if (arguments.length === 1)
    for (; ++i < r; )
      gn(a = Vn(t[i])) && e.push(a);
  else
    for (; ++i < r; )
      gn(a = Vn(n.call(t, t[i], i))) && e.push(a);
  if (e.length)
    return d.quantile(e.sort(ye), 0.5);
};
d.variance = function(t, n) {
  var e = t.length, r = 0, a, i, u = 0, o = -1, s = 0;
  if (arguments.length === 1)
    for (; ++o < e; )
      gn(a = Vn(t[o])) && (i = a - r, r += i / ++s, u += i * (a - r));
  else
    for (; ++o < e; )
      gn(a = Vn(n.call(t, t[o], o))) && (i = a - r, r += i / ++s, u += i * (a - r));
  if (s > 1)
    return u / (s - 1);
};
d.deviation = function() {
  var t = d.variance.apply(this, arguments);
  return t && Math.sqrt(t);
};
function ol(t) {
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
var ul = ol(ye);
d.bisectLeft = ul.left;
d.bisect = d.bisectRight = ul.right;
d.bisector = function(t) {
  return ol(t.length === 1 ? function(n, e) {
    return ye(t(n), e);
  } : t);
};
d.shuffle = function(t, n, e) {
  (r = arguments.length) < 3 && (e = t.length, r < 2 && (n = 0));
  for (var r = e - n, a, i; r; )
    i = Math.random() * r-- | 0, a = t[r + n], t[r + n] = t[i + n], t[i + n] = a;
  return t;
};
d.permute = function(t, n) {
  for (var e = n.length, r = new Array(e); e--; )
    r[e] = t[n[e]];
  return r;
};
d.pairs = function(t) {
  for (var n = 0, e = t.length - 1, r = t[0], a = new Array(e < 0 ? 0 : e); n < e; )
    a[n] = [r, r = t[++n]];
  return a;
};
d.transpose = function(t) {
  if (!(i = t.length))
    return [];
  for (var n = -1, e = d.min(t, Cf), r = new Array(e); ++n < e; )
    for (var a = -1, i, u = r[n] = new Array(i); ++a < i; )
      u[a] = t[a][n];
  return r;
};
function Cf(t) {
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
  for (var n = t.length, e, r = -1, a = 0, i, u; ++r < n; )
    a += t[r].length;
  for (i = new Array(a); --n >= 0; )
    for (u = t[n], e = u.length; --e >= 0; )
      i[--a] = u[e];
  return i;
};
var V = Math.abs;
d.range = function(t, n, e) {
  if (arguments.length < 3 && (e = 1, arguments.length < 2 && (n = t, t = 0)), (n - t) / e === 1 / 0)
    throw new Error("infinite range");
  var r = [], a = Df(V(e)), i = -1, u;
  if (t *= a, n *= a, e *= a, e < 0)
    for (; (u = t + e * ++i) > n; )
      r.push(u / a);
  else
    for (; (u = t + e * ++i) < n; )
      r.push(u / a);
  return r;
};
function Df(t) {
  for (var n = 1; t * n % 1; )
    n *= 10;
  return n;
}
function sl(t, n) {
  for (var e in n)
    Object.defineProperty(t.prototype, e, {
      value: n[e],
      enumerable: !1
    });
}
d.map = function(t, n) {
  var e = new pn();
  if (t instanceof pn)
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
function pn() {
  this._ = /* @__PURE__ */ Object.create(null);
}
var Rf = "__proto__", Hi = "\0";
sl(pn, {
  has: ll,
  get: function(t) {
    return this._[Te(t)];
  },
  set: function(t, n) {
    return this._[Te(t)] = n;
  },
  remove: cl,
  keys: fl,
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
        key: wr(n),
        value: this._[n]
      });
    return t;
  },
  size: hl,
  empty: gl,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, wr(n), this._[n]);
  }
});
function Te(t) {
  return (t += "") === Rf || t[0] === Hi ? Hi + t : t;
}
function wr(t) {
  return (t += "")[0] === Hi ? t.slice(1) : t;
}
function ll(t) {
  return Te(t) in this._;
}
function cl(t) {
  return (t = Te(t)) in this._ && delete this._[t];
}
function fl() {
  var t = [];
  for (var n in this._)
    t.push(wr(n));
  return t;
}
function hl() {
  var t = 0;
  for (var n in this._)
    ++t;
  return t;
}
function gl() {
  for (var t in this._)
    return !1;
  return !0;
}
d.nest = function() {
  var t = {}, n = [], e = [], r, a;
  function i(o, s, l) {
    if (l >= n.length)
      return a ? a.call(t, s) : r ? s.sort(r) : s;
    for (var c = -1, f = s.length, h = n[l++], g, M, p, v = new pn(), m; ++c < f; )
      (m = v.get(g = h(M = s[c]))) ? m.push(M) : v.set(g, [M]);
    return o ? (M = o(), p = function(b, _) {
      M.set(b, i(o, _, l));
    }) : (M = {}, p = function(b, _) {
      M[b] = i(o, _, l);
    }), v.forEach(p), M;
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
    return u(i(d.map, o, 0), 0);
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
d.set = function(t) {
  var n = new io();
  if (t)
    for (var e = 0, r = t.length; e < r; ++e)
      n.add(t[e]);
  return n;
};
function io() {
  this._ = /* @__PURE__ */ Object.create(null);
}
sl(io, {
  has: ll,
  add: function(t) {
    return this._[Te(t += "")] = !0, t;
  },
  remove: cl,
  values: fl,
  size: hl,
  empty: gl,
  forEach: function(t) {
    for (var n in this._)
      t.call(this, wr(n));
  }
});
d.behavior = {};
function ht(t) {
  return t;
}
d.rebind = function(t, n) {
  for (var e = 1, r = arguments.length, a; ++e < r; )
    t[a = arguments[e]] = If(t, n, n[a]);
  return t;
};
function If(t, n, e) {
  return function() {
    var r = e.apply(n, arguments);
    return r === n ? t : r;
  };
}
function ao(t, n) {
  if (n in t)
    return n;
  n = n.charAt(0).toUpperCase() + n.slice(1);
  for (var e = 0, r = ru.length; e < r; ++e) {
    var a = ru[e] + n;
    if (a in t)
      return a;
  }
}
var ru = ["webkit", "ms", "moz", "Moz", "o", "O"];
function ct() {
}
d.dispatch = function() {
  for (var t = new oo(), n = -1, e = arguments.length; ++n < e; )
    t[arguments[n]] = pl(t);
  return t;
};
function oo() {
}
oo.prototype.on = function(t, n) {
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
function pl(t) {
  var n = [], e = new pn();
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
d.event = null;
function Sn() {
  d.event.preventDefault();
}
function uo() {
  for (var t = d.event, n; n = t.sourceEvent; )
    t = n;
  return t;
}
function so(t) {
  for (var n = new oo(), e = 0, r = arguments.length; ++e < r; )
    n[arguments[e]] = pl(n);
  return n.of = function(a, i) {
    return function(u) {
      try {
        var o = u.sourceEvent = d.event;
        u.target = t, d.event = u, n[u.type].apply(a, i);
      } finally {
        d.event = o;
      }
    };
  }, n;
}
d.requote = function(t) {
  return t.replace(Of, "\\$&");
};
var Of = /[\\\^\$\*\+\?\|\[\]\(\)\.\{\}]/g, ti = {}.__proto__ ? function(t, n) {
  t.__proto__ = n;
} : function(t, n) {
  for (var e in n)
    t[e] = n[e];
};
function Nn(t) {
  return ti(t, et), t;
}
var lo = function(t, n) {
  return n.querySelector(t);
}, co = function(t, n) {
  return n.querySelectorAll(t);
}, br = function(t, n) {
  var e = t.matches || t[ao(t, "matchesSelector")];
  return br = function(r, a) {
    return e.call(r, a);
  }, br(t, n);
};
typeof Sizzle == "function" && (lo = function(t, n) {
  return Sizzle(t, n)[0] || null;
}, co = Sizzle, br = Sizzle.matchesSelector);
d.selection = function() {
  return d.select(kt.documentElement);
};
var et = d.selection.prototype = [];
et.select = function(t) {
  var n = [], e, r, a, i;
  t = fo(t);
  for (var u = -1, o = this.length; ++u < o; ) {
    n.push(e = []), e.parentNode = (a = this[u]).parentNode;
    for (var s = -1, l = a.length; ++s < l; )
      (i = a[s]) ? (e.push(r = t.call(i, i.__data__, s, u)), r && "__data__" in i && (r.__data__ = i.__data__)) : e.push(null);
  }
  return Nn(n);
};
function fo(t) {
  return typeof t == "function" ? t : function() {
    return lo(t, this);
  };
}
et.selectAll = function(t) {
  var n = [], e, r;
  t = dl(t);
  for (var a = -1, i = this.length; ++a < i; )
    for (var u = this[a], o = -1, s = u.length; ++o < s; )
      (r = u[o]) && (n.push(e = rn(t.call(r, r.__data__, o, a))), e.parentNode = r);
  return Nn(n);
};
function dl(t) {
  return typeof t == "function" ? t : function() {
    return co(t, this);
  };
}
var Zi = "http://www.w3.org/1999/xhtml", di = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Zi,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
d.ns = {
  prefix: di,
  qualify: function(t) {
    var n = t.indexOf(":"), e = t;
    return n >= 0 && (e = t.slice(0, n)) !== "xmlns" && (t = t.slice(n + 1)), di.hasOwnProperty(e) ? {
      space: di[e],
      local: t
    } : t;
  }
};
et.attr = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node();
      return t = d.ns.qualify(t), t.local ? e.getAttributeNS(t.space, t.local) : e.getAttribute(t);
    }
    for (n in t)
      this.each(iu(n, t[n]));
    return this;
  }
  return this.each(iu(t, n));
};
function iu(t, n) {
  t = d.ns.qualify(t);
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
function au(t) {
  return t.trim().replace(/\s+/g, " ");
}
et.classed = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string") {
      var e = this.node(), r = (t = vl(t)).length, a = -1;
      if (n = e.classList) {
        for (; ++a < r; )
          if (!n.contains(t[a]))
            return !1;
      } else
        for (n = e.getAttribute("class"); ++a < r; )
          if (!Ml(t[a]).test(n))
            return !1;
      return !0;
    }
    for (n in t)
      this.each(ou(n, t[n]));
    return this;
  }
  return this.each(ou(t, n));
};
function Ml(t) {
  return new RegExp("(?:^|\\s+)" + d.requote(t) + "(?:\\s+|$)", "g");
}
function vl(t) {
  return (t + "").trim().split(/^|\s+/);
}
function ou(t, n) {
  t = vl(t).map(Ff);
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
function Ff(t) {
  var n = Ml(t);
  return function(e, r) {
    if (a = e.classList)
      return r ? a.add(t) : a.remove(t);
    var a = e.getAttribute("class") || "";
    r ? (n.lastIndex = 0, n.test(a) || e.setAttribute("class", au(a + " " + t))) : e.setAttribute("class", au(a.replace(n, " ")));
  };
}
et.style = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = "");
      for (e in t)
        this.each(uu(e, t[e], n));
      return this;
    }
    if (r < 2) {
      var a = this.node();
      return Rn(a).getComputedStyle(a, null).getPropertyValue(t);
    }
    e = "";
  }
  return this.each(uu(t, n, e));
};
function uu(t, n, e) {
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
et.property = function(t, n) {
  if (arguments.length < 2) {
    if (typeof t == "string")
      return this.node()[t];
    for (n in t)
      this.each(su(n, t[n]));
    return this;
  }
  return this.each(su(t, n));
};
function su(t, n) {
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
et.text = function(t) {
  return arguments.length ? this.each(typeof t == "function" ? function() {
    var n = t.apply(this, arguments);
    this.textContent = n ?? "";
  } : t == null ? function() {
    this.textContent = "";
  } : function() {
    this.textContent = t;
  }) : this.node().textContent;
};
et.html = function(t) {
  return arguments.length ? this.each(typeof t == "function" ? function() {
    var n = t.apply(this, arguments);
    this.innerHTML = n ?? "";
  } : t == null ? function() {
    this.innerHTML = "";
  } : function() {
    this.innerHTML = t;
  }) : this.node().innerHTML;
};
et.append = function(t) {
  return t = ml(t), this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
};
function ml(t) {
  function n() {
    var r = this.ownerDocument, a = this.namespaceURI;
    return a === Zi && r.documentElement.namespaceURI === Zi ? r.createElement(t) : r.createElementNS(a, t);
  }
  function e() {
    return this.ownerDocument.createElementNS(t.space, t.local);
  }
  return typeof t == "function" ? t : (t = d.ns.qualify(t)).local ? e : n;
}
et.insert = function(t, n) {
  return t = ml(t), n = fo(n), this.select(function() {
    return this.insertBefore(t.apply(this, arguments), n.apply(this, arguments) || null);
  });
};
et.remove = function() {
  return this.each(jf);
};
function jf() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
et.data = function(t, n) {
  var e = -1, r = this.length, a, i;
  if (!arguments.length) {
    for (t = new Array(r = (a = this[0]).length); ++e < r; )
      (i = a[e]) && (t[e] = i.__data__);
    return t;
  }
  function u(c, f) {
    var h, g = c.length, M = f.length, p = Math.min(g, M), v = new Array(M), m = new Array(M), b = new Array(g), _, S;
    if (n) {
      var E = new pn(), y = new Array(g), w;
      for (h = -1; ++h < g; )
        (_ = c[h]) && (E.has(w = n.call(_, _.__data__, h)) ? b[h] = _ : E.set(w, _), y[h] = w);
      for (h = -1; ++h < M; )
        (_ = E.get(w = n.call(f, S = f[h], h))) ? _ !== !0 && (v[h] = _, _.__data__ = S) : m[h] = Mi(S), E.set(w, !0);
      for (h = -1; ++h < g; )
        h in y && E.get(y[h]) !== !0 && (b[h] = c[h]);
    } else {
      for (h = -1; ++h < p; )
        _ = c[h], S = f[h], _ ? (_.__data__ = S, v[h] = _) : m[h] = Mi(S);
      for (; h < M; ++h)
        m[h] = Mi(f[h]);
      for (; h < g; ++h)
        b[h] = c[h];
    }
    m.update = v, m.parentNode = v.parentNode = b.parentNode = c.parentNode, o.push(m), s.push(v), l.push(b);
  }
  var o = yl([]), s = Nn([]), l = Nn([]);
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
function Mi(t) {
  return {
    __data__: t
  };
}
et.datum = function(t) {
  return arguments.length ? this.property("__data__", t) : this.property("__data__");
};
et.filter = function(t) {
  var n = [], e, r, a;
  typeof t != "function" && (t = _l(t));
  for (var i = 0, u = this.length; i < u; i++) {
    n.push(e = []), e.parentNode = (r = this[i]).parentNode;
    for (var o = 0, s = r.length; o < s; o++)
      (a = r[o]) && t.call(a, a.__data__, o, i) && e.push(a);
  }
  return Nn(n);
};
function _l(t) {
  return function() {
    return br(this, t);
  };
}
et.order = function() {
  for (var t = -1, n = this.length; ++t < n; )
    for (var e = this[t], r = e.length - 1, a = e[r], i; --r >= 0; )
      (i = e[r]) && (a && a !== i.nextSibling && a.parentNode.insertBefore(i, a), a = i);
  return this;
};
et.sort = function(t) {
  t = Uf.apply(this, arguments);
  for (var n = -1, e = this.length; ++n < e; )
    this[n].sort(t);
  return this.order();
};
function Uf(t) {
  return arguments.length || (t = ye), function(n, e) {
    return n && e ? t(n.__data__, e.__data__) : !n - !e;
  };
}
et.each = function(t) {
  return dn(this, function(n, e, r) {
    t.call(n, n.__data__, e, r);
  });
};
function dn(t, n) {
  for (var e = 0, r = t.length; e < r; e++)
    for (var a = t[e], i = 0, u = a.length, o; i < u; i++)
      (o = a[i]) && n(o, i, e);
  return t;
}
et.call = function(t) {
  var n = rn(arguments);
  return t.apply(n[0] = this, n), this;
};
et.empty = function() {
  return !this.node();
};
et.node = function() {
  for (var t = 0, n = this.length; t < n; t++)
    for (var e = this[t], r = 0, a = e.length; r < a; r++) {
      var i = e[r];
      if (i)
        return i;
    }
  return null;
};
et.size = function() {
  var t = 0;
  return dn(this, function() {
    ++t;
  }), t;
};
function yl(t) {
  return ti(t, mn), t;
}
var mn = [];
d.selection.enter = yl;
d.selection.enter.prototype = mn;
mn.append = et.append;
mn.empty = et.empty;
mn.node = et.node;
mn.call = et.call;
mn.size = et.size;
mn.select = function(t) {
  for (var n = [], e, r, a, i, u, o = -1, s = this.length; ++o < s; ) {
    a = (i = this[o]).update, n.push(e = []), e.parentNode = i.parentNode;
    for (var l = -1, c = i.length; ++l < c; )
      (u = i[l]) ? (e.push(a[l] = r = t.call(i.parentNode, u.__data__, l, o)), r.__data__ = u.__data__) : e.push(null);
  }
  return Nn(n);
};
mn.insert = function(t, n) {
  return arguments.length < 2 && (n = Gf(this)), et.insert.call(this, t, n);
};
function Gf(t) {
  var n, e;
  return function(r, a, i) {
    var u = t[i].update, o = u.length, s;
    for (i != e && (e = i, n = 0), a >= n && (n = a + 1); !(s = u[n]) && ++n < o; )
      return s;
  };
}
d.select = function(t) {
  var n;
  return typeof t == "string" ? (n = [lo(t, kt)], n.parentNode = kt.documentElement) : (n = [t], n.parentNode = al(t)), Nn([n]);
};
d.selectAll = function(t) {
  var n;
  return typeof t == "string" ? (n = rn(co(t, kt)), n.parentNode = kt.documentElement) : (n = rn(t), n.parentNode = null), Nn([n]);
};
et.on = function(t, n, e) {
  var r = arguments.length;
  if (r < 3) {
    if (typeof t != "string") {
      r < 2 && (n = !1);
      for (e in t)
        this.each(lu(e, t[e], n));
      return this;
    }
    if (r < 2)
      return (r = this.node()["__on" + t]) && r._;
    e = !1;
  }
  return this.each(lu(t, n, e));
};
function lu(t, n, e) {
  var r = "__on" + t, a = t.indexOf("."), i = wl;
  a > 0 && (t = t.slice(0, a));
  var u = Yi.get(t);
  u && (t = u, i = Bf);
  function o() {
    var c = this[r];
    c && (this.removeEventListener(t, c, c.$), delete this[r]);
  }
  function s() {
    var c = i(n, rn(arguments));
    o.call(this), this.addEventListener(t, this[r] = c, c.$ = e), c._ = n;
  }
  function l() {
    var c = new RegExp("^__on([^.]+)" + d.requote(t) + "$"), f;
    for (var h in this)
      if (f = h.match(c)) {
        var g = this[h];
        this.removeEventListener(f[1], g, g.$), delete this[h];
      }
  }
  return a ? n ? s : o : n ? ct : l;
}
var Yi = d.map({
  mouseenter: "mouseover",
  mouseleave: "mouseout"
});
kt && Yi.forEach(function(t) {
  "on" + t in kt && Yi.remove(t);
});
function wl(t, n) {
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
function Bf(t, n) {
  var e = wl(t, n);
  return function(r) {
    var a = this, i = r.relatedTarget;
    (!i || i !== a && !(i.compareDocumentPosition(a) & 8)) && e.call(a, r);
  };
}
var Un, Hf = 0;
function Sr(t) {
  var n = ".dragsuppress-" + ++Hf, e = "click" + n, r = d.select(Rn(t)).on("touchmove" + n, Sn).on("dragstart" + n, Sn).on("selectstart" + n, Sn);
  if (Un == null && (Un = "onselectstart" in t ? !1 : ao(t.style, "userSelect")), Un) {
    var a = al(t).style, i = a[Un];
    a[Un] = "none";
  }
  return function(u) {
    if (r.on(n, null), Un && (a[Un] = i), u) {
      var o = function() {
        r.on(e, null);
      };
      r.on(e, function() {
        Sn(), o();
      }, !0), setTimeout(o, 0);
    }
  };
}
d.mouse = function(t) {
  return ho(t, uo());
};
var vi = window.navigator && /WebKit/.test(window.navigator.userAgent) ? -1 : 0;
function ho(t, n) {
  n.changedTouches && (n = n.changedTouches[0]);
  var e = t.ownerSVGElement || t;
  if (e.createSVGPoint) {
    var r = e.createSVGPoint();
    if (vi < 0) {
      var a = Rn(t);
      if (a.scrollX || a.scrollY) {
        e = d.select("body").append("svg").style({
          position: "absolute",
          top: 0,
          left: 0,
          margin: 0,
          padding: 0,
          border: "none"
        }, "important");
        var i = e[0][0].getScreenCTM();
        vi = !(i.f || i.e), e.remove();
      }
    }
    return vi ? (r.x = n.pageX, r.y = n.pageY) : (r.x = n.clientX, r.y = n.clientY), r = r.matrixTransform(t.getScreenCTM().inverse()), [r.x, r.y];
  }
  var u = t.getBoundingClientRect();
  return [n.clientX - u.left - t.clientLeft, n.clientY - u.top - t.clientTop];
}
d.touch = function(t, n, e) {
  if (arguments.length < 3 && (e = n, n = uo().changedTouches), n) {
    for (var r = 0, a = n.length, i; r < a; ++r)
      if ((i = n[r]).identifier === e)
        return ho(t, i);
  }
};
d.behavior.drag = function() {
  var t = so(a, "drag", "dragstart", "dragend"), n = null, e = i(ct, d.mouse, Rn, "mousemove", "mouseup"), r = i(Zf, d.touch, ht, "touchmove", "touchend");
  function a() {
    this.on("mousedown.drag", e).on("touchstart.drag", r);
  }
  function i(u, o, s, l, c) {
    return function() {
      var f = this, h = d.event.target.correspondingElement || d.event.target, g = f.parentNode, M = t.of(f, arguments), p = 0, v = u(), m = ".drag" + (v == null ? "" : "-" + v), b, _ = d.select(s(h)).on(l + m, y).on(c + m, w), S = Sr(h), E = o(g, v);
      n ? (b = n.apply(f, arguments), b = [b.x - E[0], b.y - E[1]]) : b = [0, 0], M({
        type: "dragstart"
      });
      function y() {
        var k = o(g, v), N, L;
        k && (N = k[0] - E[0], L = k[1] - E[1], p |= N | L, E = k, M({
          type: "drag",
          x: k[0] + b[0],
          y: k[1] + b[1],
          dx: N,
          dy: L
        }));
      }
      function w() {
        o(g, v) && (_.on(l + m, null).on(c + m, null), S(p), M({
          type: "dragend"
        }));
      }
    };
  }
  return a.origin = function(u) {
    return arguments.length ? (n = u, a) : n;
  }, d.rebind(a, t, "on");
};
function Zf() {
  return d.event.changedTouches[0].identifier;
}
d.touches = function(t, n) {
  return arguments.length < 2 && (n = uo().touches), n ? rn(n).map(function(e) {
    var r = ho(t, e);
    return r.identifier = e.identifier, r;
  }) : [];
};
var j = 1e-6, kr = j * j, $ = Math.PI, Ft = 2 * $, Yf = Ft - j, st = $ / 2, Q = $ / 180, ot = 180 / $;
function bl(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function Qi(t, n, e) {
  return (n[0] - t[0]) * (e[1] - t[1]) - (n[1] - t[1]) * (e[0] - t[0]);
}
function Sl(t) {
  return t > 1 ? 0 : t < -1 ? $ : Math.acos(t);
}
function An(t) {
  return t > 1 ? st : t < -1 ? -st : Math.asin(t);
}
function Qf(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function cu(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function Vf(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
function fu(t) {
  return (t = Math.sin(t / 2)) * t;
}
var be = Math.SQRT2, mi = 2, hu = 4;
d.interpolateZoom = function(t, n) {
  var e = t[0], r = t[1], a = t[2], i = n[0], u = n[1], o = n[2], s = i - e, l = u - r, c = s * s + l * l, f, h;
  if (c < kr)
    h = Math.log(o / a) / be, f = function(b) {
      return [e + b * s, r + b * l, a * Math.exp(be * b * h)];
    };
  else {
    var g = Math.sqrt(c), M = (o * o - a * a + hu * c) / (2 * a * mi * g), p = (o * o - a * a - hu * c) / (2 * o * mi * g), v = Math.log(Math.sqrt(M * M + 1) - M), m = Math.log(Math.sqrt(p * p + 1) - p);
    h = (m - v) / be, f = function(b) {
      var _ = b * h, S = cu(v), E = a / (mi * g) * (S * Vf(be * _ + v) - Qf(v));
      return [e + E * s, r + E * l, a * S / cu(be * _ + v)];
    };
  }
  return f.duration = h * 1e3, f;
};
d.behavior.zoom = function() {
  var t = {
    x: 0,
    y: 0,
    k: 1
  }, n, e, r, a = [960, 500], i = gu, u = 250, o = 0, s = "mousedown.zoom", l = "mousemove.zoom", c = "mouseup.zoom", f, h = "touchstart.zoom", g, M = so(_, "zoomstart", "zoom", "zoomend"), p, v, m, b;
  _i || (_i = "onwheel" in kt ? (Be = function() {
    return -d.event.deltaY * (d.event.deltaMode ? 120 : 1);
  }, "wheel") : "onmousewheel" in kt ? (Be = function() {
    return d.event.wheelDelta;
  }, "mousewheel") : (Be = function() {
    return -d.event.detail;
  }, "MozMousePixelScroll"));
  function _(T) {
    T.on(s, R).on(_i + ".zoom", q).on("dblclick.zoom", D).on(h, z);
  }
  _.event = function(T) {
    T.each(function() {
      var I = M.of(this, arguments), U = t;
      Yn ? d.select(this).transition().each("start.zoom", function() {
        t = this.__chart__ || {
          x: 0,
          y: 0,
          k: 1
        }, L(I);
      }).tween("zoom:zoom", function() {
        var H = a[0], Y = a[1], nt = e ? e[0] : H / 2, rt = e ? e[1] : Y / 2, yt = d.interpolateZoom([(nt - t.x) / t.k, (rt - t.y) / t.k, H / t.k], [(nt - U.x) / U.k, (rt - U.y) / U.k, H / U.k]);
        return function(Et) {
          var wt = yt(Et), At = H / wt[2];
          this.__chart__ = t = {
            x: nt - wt[0] * At,
            y: rt - wt[1] * At,
            k: At
          }, A(I);
        };
      }).each("interrupt.zoom", function() {
        C(I);
      }).each("end.zoom", function() {
        C(I);
      }) : (this.__chart__ = t, L(I), A(I), C(I));
    });
  }, _.translate = function(T) {
    return arguments.length ? (t = {
      x: +T[0],
      y: +T[1],
      k: t.k
    }, N(), _) : [t.x, t.y];
  }, _.scale = function(T) {
    return arguments.length ? (t = {
      x: t.x,
      y: t.y,
      k: null
    }, y(+T), N(), _) : t.k;
  }, _.scaleExtent = function(T) {
    return arguments.length ? (i = T == null ? gu : [+T[0], +T[1]], _) : i;
  }, _.center = function(T) {
    return arguments.length ? (r = T && [+T[0], +T[1]], _) : r;
  }, _.size = function(T) {
    return arguments.length ? (a = T && [+T[0], +T[1]], _) : a;
  }, _.duration = function(T) {
    return arguments.length ? (u = +T, _) : u;
  }, _.x = function(T) {
    return arguments.length ? (v = T, p = T.copy(), t = {
      x: 0,
      y: 0,
      k: 1
    }, _) : v;
  }, _.y = function(T) {
    return arguments.length ? (b = T, m = T.copy(), t = {
      x: 0,
      y: 0,
      k: 1
    }, _) : b;
  };
  function S(T) {
    return [(T[0] - t.x) / t.k, (T[1] - t.y) / t.k];
  }
  function E(T) {
    return [T[0] * t.k + t.x, T[1] * t.k + t.y];
  }
  function y(T) {
    t.k = Math.max(i[0], Math.min(i[1], T));
  }
  function w(T, I) {
    I = E(I), t.x += T[0] - I[0], t.y += T[1] - I[1];
  }
  function k(T, I, U, H) {
    T.__chart__ = {
      x: t.x,
      y: t.y,
      k: t.k
    }, y(Math.pow(2, H)), w(e = I, U), T = d.select(T), u > 0 && (T = T.transition().duration(u)), T.call(_.event);
  }
  function N() {
    v && v.domain(p.range().map(function(T) {
      return (T - t.x) / t.k;
    }).map(p.invert)), b && b.domain(m.range().map(function(T) {
      return (T - t.y) / t.k;
    }).map(m.invert));
  }
  function L(T) {
    o++ || T({
      type: "zoomstart"
    });
  }
  function A(T) {
    N(), T({
      type: "zoom",
      scale: t.k,
      translate: [t.x, t.y]
    });
  }
  function C(T) {
    --o || (T({
      type: "zoomend"
    }), e = null);
  }
  function R() {
    var T = this, I = M.of(T, arguments), U = 0, H = d.select(Rn(T)).on(l, rt).on(c, yt), Y = S(d.mouse(T)), nt = Sr(T);
    pr.call(T), L(I);
    function rt() {
      U = 1, w(d.mouse(T), Y), A(I);
    }
    function yt() {
      H.on(l, null).on(c, null), nt(U), C(I);
    }
  }
  function z() {
    var T = this, I = M.of(T, arguments), U = {}, H = 0, Y, nt = ".zoom-" + d.event.changedTouches[0].identifier, rt = "touchmove" + nt, yt = "touchend" + nt, Et = [], wt = d.select(T), At = Sr(T);
    zt(), L(I), wt.on(s, null).on(h, zt);
    function Mt() {
      var Bt = d.touches(T);
      return Y = t.k, Bt.forEach(function(pt) {
        pt.identifier in U && (U[pt.identifier] = S(pt));
      }), Bt;
    }
    function zt() {
      var Bt = d.event.target;
      d.select(Bt).on(rt, Fn).on(yt, Pf), Et.push(Bt);
      for (var pt = d.event.changedTouches, jt = 0, Jt = pt.length; jt < Jt; ++jt)
        U[pt[jt].identifier] = null;
      var Ut = Mt(), ee = Date.now();
      if (Ut.length === 1) {
        if (ee - g < 500) {
          var jn = Ut[0];
          k(T, jn, U[jn.identifier], Math.floor(Math.log(t.k) / Math.LN2) + 1), Sn();
        }
        g = ee;
      } else if (Ut.length > 1) {
        var jn = Ut[0], _n = Ut[1], Ue = jn[0] - _n[0], nu = jn[1] - _n[1];
        H = Ue * Ue + nu * nu;
      }
    }
    function Fn() {
      var Bt = d.touches(T), pt, jt, Jt, Ut;
      pr.call(T);
      for (var ee = 0, jn = Bt.length; ee < jn; ++ee, Ut = null)
        if (Jt = Bt[ee], Ut = U[Jt.identifier]) {
          if (jt)
            break;
          pt = Jt, jt = Ut;
        }
      if (Ut) {
        var _n = (_n = Jt[0] - pt[0]) * _n + (_n = Jt[1] - pt[1]) * _n, Ue = H && Math.sqrt(_n / H);
        pt = [(pt[0] + Jt[0]) / 2, (pt[1] + Jt[1]) / 2], jt = [(jt[0] + Ut[0]) / 2, (jt[1] + Ut[1]) / 2], y(Ue * Y);
      }
      g = null, w(pt, jt), A(I);
    }
    function Pf() {
      if (d.event.touches.length) {
        for (var Bt = d.event.changedTouches, pt = 0, jt = Bt.length; pt < jt; ++pt)
          delete U[Bt[pt].identifier];
        for (var Jt in U)
          return void Mt();
      }
      d.selectAll(Et).on(nt, null), wt.on(s, R).on(h, z), At(), C(I);
    }
  }
  function q() {
    var T = M.of(this, arguments);
    f ? clearTimeout(f) : (pr.call(this), n = S(e = r || d.mouse(this)), L(T)), f = setTimeout(function() {
      f = null, C(T);
    }, 50), Sn(), y(Math.pow(2, Be() * 2e-3) * t.k), w(e, n), A(T);
  }
  function D() {
  }
  return d.rebind(_, M, "on");
};
var gu = [0, 1 / 0], Be, _i;
d.color = Kn;
function Kn() {
}
Kn.prototype.toString = function() {
  return this.rgb() + "";
};
d.hsl = tn;
function tn(t, n, e) {
  return this instanceof tn ? (this.h = +t, this.s = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof tn ? new tn(t.h, t.s, t.l) : Al("" + t, zl, tn) : new tn(t, n, e);
}
var go = tn.prototype = new Kn();
go.brighter = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new tn(this.h, this.s, this.l / t);
};
go.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new tn(this.h, this.s, t * this.l);
};
go.rgb = function() {
  return po(this.h, this.s, this.l);
};
function po(t, n, e) {
  var r, a;
  t = isNaN(t) ? 0 : (t %= 360) < 0 ? t + 360 : t, n = isNaN(n) || n < 0 ? 0 : n > 1 ? 1 : n, e = e < 0 ? 0 : e > 1 ? 1 : e, a = e <= 0.5 ? e * (1 + n) : e + n - e * n, r = 2 * e - a;
  function i(o) {
    return o > 360 ? o -= 360 : o < 0 && (o += 360), o < 60 ? r + (a - r) * o / 60 : o < 180 ? a : o < 240 ? r + (a - r) * (240 - o) / 60 : r;
  }
  function u(o) {
    return Math.round(i(o) * 255);
  }
  return new qt(u(t + 120), u(t), u(t - 120));
}
d.hcl = Zt;
function Zt(t, n, e) {
  return this instanceof Zt ? (this.h = +t, this.c = +n, void (this.l = +e)) : arguments.length < 2 ? t instanceof Zt ? new Zt(t.h, t.c, t.l) : t instanceof Yt ? pu(t.l, t.a, t.b) : pu((t = ql((t = d.rgb(t)).r, t.g, t.b)).l, t.a, t.b) : new Zt(t, n, e);
}
var Mo = Zt.prototype = new Kn();
Mo.brighter = function(t) {
  return new Zt(this.h, this.c, Math.min(100, this.l + ni * (arguments.length ? t : 1)));
};
Mo.darker = function(t) {
  return new Zt(this.h, this.c, Math.max(0, this.l - ni * (arguments.length ? t : 1)));
};
Mo.rgb = function() {
  return vo(this.h, this.c, this.l).rgb();
};
function vo(t, n, e) {
  return isNaN(t) && (t = 0), isNaN(n) && (n = 0), new Yt(e, Math.cos(t *= Q) * n, Math.sin(t) * n);
}
d.lab = Yt;
function Yt(t, n, e) {
  return this instanceof Yt ? (this.l = +t, this.a = +n, void (this.b = +e)) : arguments.length < 2 ? t instanceof Yt ? new Yt(t.l, t.a, t.b) : t instanceof Zt ? vo(t.h, t.c, t.l) : ql((t = qt(t)).r, t.g, t.b) : new Yt(t, n, e);
}
var ni = 18, kl = 0.95047, xl = 1, El = 1.08883, mo = Yt.prototype = new Kn();
mo.brighter = function(t) {
  return new Yt(Math.min(100, this.l + ni * (arguments.length ? t : 1)), this.a, this.b);
};
mo.darker = function(t) {
  return new Yt(Math.max(0, this.l - ni * (arguments.length ? t : 1)), this.a, this.b);
};
mo.rgb = function() {
  return Pl(this.l, this.a, this.b);
};
function Pl(t, n, e) {
  var r = (t + 16) / 116, a = r + n / 500, i = r - e / 200;
  return a = yi(a) * kl, r = yi(r) * xl, i = yi(i) * El, new qt(bi(3.2404542 * a - 1.5371385 * r - 0.4985314 * i), bi(-0.969266 * a + 1.8760108 * r + 0.041556 * i), bi(0.0556434 * a - 0.2040259 * r + 1.0572252 * i));
}
function pu(t, n, e) {
  return t > 0 ? new Zt(Math.atan2(e, n) * ot, Math.sqrt(n * n + e * e), t) : new Zt(NaN, NaN, t);
}
function yi(t) {
  return t > 0.206893034 ? t * t * t : (t - 4 / 29) / 7.787037;
}
function wi(t) {
  return t > 8856e-6 ? Math.pow(t, 1 / 3) : 7.787037 * t + 4 / 29;
}
function bi(t) {
  return Math.round(255 * (t <= 304e-5 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055));
}
d.rgb = qt;
function qt(t, n, e) {
  return this instanceof qt ? (this.r = ~~t, this.g = ~~n, void (this.b = ~~e)) : arguments.length < 2 ? t instanceof qt ? new qt(t.r, t.g, t.b) : Al("" + t, qt, po) : new qt(t, n, e);
}
function Nl(t) {
  return new qt(t >> 16, t >> 8 & 255, t & 255);
}
function ei(t) {
  return Nl(t) + "";
}
var ri = qt.prototype = new Kn();
ri.brighter = function(t) {
  t = Math.pow(0.7, arguments.length ? t : 1);
  var n = this.r, e = this.g, r = this.b, a = 30;
  return !n && !e && !r ? new qt(a, a, a) : (n && n < a && (n = a), e && e < a && (e = a), r && r < a && (r = a), new qt(Math.min(255, n / t), Math.min(255, e / t), Math.min(255, r / t)));
};
ri.darker = function(t) {
  return t = Math.pow(0.7, arguments.length ? t : 1), new qt(t * this.r, t * this.g, t * this.b);
};
ri.hsl = function() {
  return zl(this.r, this.g, this.b);
};
ri.toString = function() {
  return "#" + oe(this.r) + oe(this.g) + oe(this.b);
};
function oe(t) {
  return t < 16 ? "0" + Math.max(0, t).toString(16) : Math.min(255, t).toString(16);
}
function Al(t, n, e) {
  var r = 0, a = 0, i = 0, u, o, s;
  if (u = /([a-z]+)\((.*)\)/.exec(t = t.toLowerCase()), u)
    switch (o = u[2].split(","), u[1]) {
      case "hsl":
        return e(parseFloat(o[0]), parseFloat(o[1]) / 100, parseFloat(o[2]) / 100);
      case "rgb":
        return n(ki(o[0]), ki(o[1]), ki(o[2]));
    }
  return (s = xr.get(t)) ? n(s.r, s.g, s.b) : (t != null && t.charAt(0) === "#" && !isNaN(s = parseInt(t.slice(1), 16)) && (t.length === 4 ? (r = (s & 3840) >> 4, r = r >> 4 | r, a = s & 240, a = a >> 4 | a, i = s & 15, i = i << 4 | i) : t.length === 7 && (r = (s & 16711680) >> 16, a = (s & 65280) >> 8, i = s & 255)), n(r, a, i));
}
function zl(t, n, e) {
  var r = Math.min(t /= 255, n /= 255, e /= 255), a = Math.max(t, n, e), i = a - r, u, o, s = (a + r) / 2;
  return i ? (o = s < 0.5 ? i / (a + r) : i / (2 - a - r), t == a ? u = (n - e) / i + (n < e ? 6 : 0) : n == a ? u = (e - t) / i + 2 : u = (t - n) / i + 4, u *= 60) : (u = NaN, o = s > 0 && s < 1 ? 0 : u), new tn(u, o, s);
}
function ql(t, n, e) {
  t = Si(t), n = Si(n), e = Si(e);
  var r = wi((0.4124564 * t + 0.3575761 * n + 0.1804375 * e) / kl), a = wi((0.2126729 * t + 0.7151522 * n + 0.072175 * e) / xl), i = wi((0.0193339 * t + 0.119192 * n + 0.9503041 * e) / El);
  return Yt(116 * a - 16, 500 * (r - a), 200 * (a - i));
}
function Si(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function ki(t) {
  var n = parseFloat(t);
  return t.charAt(t.length - 1) === "%" ? Math.round(n * 2.55) : n;
}
var xr = d.map({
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
xr.forEach(function(t, n) {
  xr.set(t, Nl(n));
});
function it(t) {
  return typeof t == "function" ? t : function() {
    return t;
  };
}
d.functor = it;
d.xhr = _o(ht);
function _o(t) {
  return function(n, e, r) {
    return arguments.length === 2 && typeof e == "function" && (r = e, e = null), ii(n, e, t, r);
  };
}
function ii(t, n, e, r) {
  var a = {}, i = d.dispatch("beforesend", "progress", "load", "error"), u = {}, o = new XMLHttpRequest(), s = null;
  window.XDomainRequest && !("withCredentials" in o) && /^(http(s)?:)?\/\//.test(t) && (o = new XDomainRequest()), "onload" in o ? o.onload = o.onerror = l : o.onreadystatechange = function() {
    o.readyState > 3 && l();
  };
  function l() {
    var c = o.status, f;
    if (!c && Xf(o) || c >= 200 && c < 300 || c === 304) {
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
    var f = d.event;
    d.event = c;
    try {
      i.progress.call(a, o);
    } finally {
      d.event = f;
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
      return a.send.apply(a, [c].concat(rn(arguments)));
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
  }, d.rebind(a, i, "on"), r == null ? a : a.get($f(r));
}
function $f(t) {
  return t.length === 1 ? function(n, e) {
    t(n == null ? e : null);
  } : t;
}
function Xf(t) {
  var n = t.responseType;
  return n && n !== "text" ? t.response : t.responseText;
}
d.dsv = function(t, n) {
  var e = new RegExp('["' + t + `
]`), r = t.charCodeAt(0);
  function a(l, c, f) {
    arguments.length < 3 && (f = c, c = null);
    var h = ii(l, n, c == null ? i : u(c), f);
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
      var M = new Function("d", "return {" + h.map(function(p, v) {
        return JSON.stringify(p) + ": d[" + v + "]";
      }).join(",") + "}");
      f = c ? function(p, v) {
        return c(M(p), v);
      } : M;
    });
  }, a.parseRows = function(l, c) {
    var f = {}, h = {}, g = [], M = l.length, p = 0, v = 0, m, b;
    function _() {
      if (p >= M)
        return h;
      if (b)
        return b = !1, f;
      var E = p;
      if (l.charCodeAt(E) === 34) {
        for (var y = E; y++ < M; )
          if (l.charCodeAt(y) === 34) {
            if (l.charCodeAt(y + 1) !== 34)
              break;
            ++y;
          }
        p = y + 2;
        var w = l.charCodeAt(y + 1);
        return w === 13 ? (b = !0, l.charCodeAt(y + 2) === 10 && ++p) : w === 10 && (b = !0), l.slice(E + 1, y).replace(/""/g, '"');
      }
      for (; p < M; ) {
        var w = l.charCodeAt(p++), k = 1;
        if (w === 10)
          b = !0;
        else if (w === 13)
          b = !0, l.charCodeAt(p) === 10 && (++p, ++k);
        else if (w !== r)
          continue;
        return l.slice(E, p - k);
      }
      return l.slice(E);
    }
    for (; (m = _()) !== h; ) {
      for (var S = []; m !== f && m !== h; )
        S.push(m), m = _();
      c && (S = c(S, v++)) == null || g.push(S);
    }
    return g;
  }, a.format = function(l) {
    if (Array.isArray(l[0]))
      return a.formatRows(l);
    var c = new io(), f = [];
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
d.csv = d.dsv(",", "text/csv");
d.tsv = d.dsv("	", "text/tab-separated-values");
var Er, fr, Pr, Nr, Tl = window[ao(window, "requestAnimationFrame")] || function(t) {
  setTimeout(t, 17);
};
d.timer = function() {
  Ar.apply(this, arguments);
};
function Ar(t, n, e) {
  var r = arguments.length;
  r < 2 && (n = 0), r < 3 && (e = Date.now());
  var a = e + n, i = {
    c: t,
    t: a,
    n: null
  };
  return fr ? fr.n = i : Er = i, fr = i, Pr || (Nr = clearTimeout(Nr), Pr = 1, Tl(Vi)), i;
}
function Vi() {
  var t = Ll(), n = Cl() - t;
  n > 24 ? (isFinite(n) && (clearTimeout(Nr), Nr = setTimeout(Vi, n)), Pr = 0) : (Pr = 1, Tl(Vi));
}
d.timer.flush = function() {
  Ll(), Cl();
};
function Ll() {
  for (var t = Date.now(), n = Er; n; )
    t >= n.t && n.c(t - n.t) && (n.c = null), n = n.n;
  return t;
}
function Cl() {
  for (var t, n = Er, e = 1 / 0; n; )
    n.c ? (n.t < e && (e = n.t), n = (t = n).n) : n = t ? t.n = n.n : Er = n.n;
  return fr = t, e;
}
function $i(t, n) {
  return n - (t ? Math.ceil(Math.log(t) / Math.LN10) : 1);
}
d.round = function(t, n) {
  return n ? Math.round(t * (n = Math.pow(10, n))) / n : Math.round(t);
};
var Wf = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"].map(Jf);
d.formatPrefix = function(t, n) {
  var e = 0;
  return (t = +t) && (t < 0 && (t *= -1), n && (t = d.round(t, $i(t, n))), e = 1 + Math.floor(1e-12 + Math.log(t) / Math.LN10), e = Math.max(-24, Math.min(24, Math.floor((e - 1) / 3) * 3))), Wf[8 + e / 3];
};
function Jf(t, n) {
  var e = Math.pow(10, V(8 - n) * 3);
  return {
    scale: n > 8 ? function(r) {
      return r / e;
    } : function(r) {
      return r * e;
    },
    symbol: t
  };
}
function Kf(t) {
  var n = t.decimal, e = t.thousands, r = t.grouping, a = t.currency, i = r && e ? function(u, o) {
    for (var s = u.length, l = [], c = 0, f = r[0], h = 0; s > 0 && f > 0 && (h + f + 1 > o && (f = Math.max(1, o - h)), l.push(u.substring(s -= f, s + f)), !((h += f + 1) > o)); )
      f = r[c = (c + 1) % r.length];
    return l.reverse().join(e);
  } : ht;
  return function(u) {
    var o = Dl.exec(u), s = o[1] || " ", l = o[2] || ">", c = o[3] || "-", f = o[4] || "", h = o[5], g = +o[6], M = o[7], p = o[8], v = o[9], m = 1, b = "", _ = "", S = !1, E = !0;
    switch (p && (p = +p.substring(1)), (h || s === "0" && l === "=") && (h = s = "0", l = "="), v) {
      case "n":
        M = !0, v = "g";
        break;
      case "%":
        m = 100, _ = "%", v = "f";
        break;
      case "p":
        m = 100, _ = "%", v = "r";
        break;
      case "b":
      case "o":
      case "x":
      case "X":
        f === "#" && (b = "0" + v.toLowerCase());
      case "c":
        E = !1;
      case "d":
        S = !0, p = 0;
        break;
      case "s":
        m = -1, v = "r";
        break;
    }
    f === "$" && (b = a[0], _ = a[1]), v == "r" && !p && (v = "g"), p != null && (v == "g" ? p = Math.max(1, Math.min(21, p)) : (v == "e" || v == "f") && (p = Math.max(0, Math.min(20, p)))), v = t0.get(v) || n0;
    var y = h && M;
    return function(w) {
      var k = _;
      if (S && w % 1)
        return "";
      var N = w < 0 || w === 0 && 1 / w < 0 ? (w = -w, "-") : c === "-" ? "" : c;
      if (m < 0) {
        var L = d.formatPrefix(w, p);
        w = L.scale(w), k = L.symbol + _;
      } else
        w *= m;
      w = v(w, p);
      var A = w.lastIndexOf("."), C, R;
      if (A < 0) {
        var z = E ? w.lastIndexOf("e") : -1;
        z < 0 ? (C = w, R = "") : (C = w.substring(0, z), R = w.substring(z));
      } else
        C = w.substring(0, A), R = n + w.substring(A + 1);
      !h && M && (C = i(C, 1 / 0));
      var q = b.length + C.length + R.length + (y ? 0 : N.length), D = q < g ? new Array(q = g - q + 1).join(s) : "";
      return y && (C = i(D + C, D.length ? g - R.length : 1 / 0)), N += b, w = C + R, (l === "<" ? N + w + D : l === ">" ? D + N + w : l === "^" ? D.substring(0, q >>= 1) + N + w + D.substring(q) : N + (y ? w : D + w)) + k;
    };
  };
}
var Dl = /(?:([^{])?([<>=^]))?([+\- ])?([$#])?(0)?(\d+)?(,)?(\.-?\d+)?([a-z%])?/i, t0 = d.map({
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
    return (t = d.round(t, $i(t, n))).toFixed(Math.max(0, Math.min(20, $i(t * (1 + 1e-15), n))));
  }
});
function n0(t) {
  return t + "";
}
var G = d.time = {}, mt = Date;
function ln() {
  this._ = new Date(arguments.length > 1 ? Date.UTC.apply(this, arguments) : arguments[0]);
}
ln.prototype = {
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
    un.setUTCDate.apply(this._, arguments);
  },
  setDay: function() {
    un.setUTCDay.apply(this._, arguments);
  },
  setFullYear: function() {
    un.setUTCFullYear.apply(this._, arguments);
  },
  setHours: function() {
    un.setUTCHours.apply(this._, arguments);
  },
  setMilliseconds: function() {
    un.setUTCMilliseconds.apply(this._, arguments);
  },
  setMinutes: function() {
    un.setUTCMinutes.apply(this._, arguments);
  },
  setMonth: function() {
    un.setUTCMonth.apply(this._, arguments);
  },
  setSeconds: function() {
    un.setUTCSeconds.apply(this._, arguments);
  },
  setTime: function() {
    un.setTime.apply(this._, arguments);
  }
};
var un = Date.prototype;
function te(t, n, e) {
  function r(l) {
    var c = t(l), f = i(c, 1);
    return l - c < f - l ? c : f;
  }
  function a(l) {
    return n(l = t(new mt(l - 1)), 1), l;
  }
  function i(l, c) {
    return n(l = new mt(+l), c), l;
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
      mt = ln;
      var h = new ln();
      return h._ = l, u(h, c, f);
    } finally {
      mt = Date;
    }
  }
  t.floor = t, t.round = r, t.ceil = a, t.offset = i, t.range = u;
  var s = t.utc = He(t);
  return s.floor = s, s.round = He(r), s.ceil = He(a), s.offset = He(i), s.range = o, t;
}
function He(t) {
  return function(n, e) {
    try {
      mt = ln;
      var r = new ln();
      return r._ = n, t(r, e)._;
    } finally {
      mt = Date;
    }
  };
}
G.year = te(function(t) {
  return t = G.day(t), t.setMonth(0, 1), t;
}, function(t, n) {
  t.setFullYear(t.getFullYear() + n);
}, function(t) {
  return t.getFullYear();
});
G.years = G.year.range;
G.years.utc = G.year.utc.range;
G.day = te(function(t) {
  var n = new mt(2e3, 0);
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
  var e = G[t] = te(function(r) {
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
function e0(t) {
  var n = t.dateTime, e = t.date, r = t.time, a = t.periods, i = t.days, u = t.shortDays, o = t.months, s = t.shortMonths;
  function l(z) {
    var q = z.length;
    function D(T) {
      for (var I = [], U = -1, H = 0, Y, nt, rt; ++U < q; )
        z.charCodeAt(U) === 37 && (I.push(z.slice(H, U)), (nt = du[Y = z.charAt(++U)]) != null && (Y = z.charAt(++U)), (rt = S[Y]) && (Y = rt(T, nt ?? (Y === "e" ? " " : "0"))), I.push(Y), H = U + 1);
      return I.push(z.slice(H, U)), I.join("");
    }
    return D.parse = function(T) {
      var I = {
        y: 1900,
        m: 0,
        d: 1,
        H: 0,
        M: 0,
        S: 0,
        L: 0,
        Z: null
      }, U = c(I, z, T, 0);
      if (U != T.length)
        return null;
      "p" in I && (I.H = I.H % 12 + I.p * 12);
      var H = I.Z != null && mt !== ln, Y = new (H ? ln : mt)();
      return "j" in I ? Y.setFullYear(I.y, 0, I.j) : "W" in I || "U" in I ? ("w" in I || (I.w = "W" in I ? 1 : 0), Y.setFullYear(I.y, 0, 1), Y.setFullYear(I.y, 0, "W" in I ? (I.w + 6) % 7 + I.W * 7 - (Y.getDay() + 5) % 7 : I.w + I.U * 7 - (Y.getDay() + 6) % 7)) : Y.setFullYear(I.y, I.m, I.d), Y.setHours(I.H + (I.Z / 100 | 0), I.M + I.Z % 100, I.S, I.L), H ? Y._ : Y;
    }, D.toString = function() {
      return z;
    }, D;
  }
  function c(z, q, D, T) {
    for (var I, U, H, Y = 0, nt = q.length, rt = D.length; Y < nt; ) {
      if (T >= rt)
        return -1;
      if (I = q.charCodeAt(Y++), I === 37) {
        if (H = q.charAt(Y++), U = E[H in du ? q.charAt(Y++) : H], !U || (T = U(z, D, T)) < 0)
          return -1;
      } else if (I != D.charCodeAt(T++))
        return -1;
    }
    return T;
  }
  l.utc = function(z) {
    var q = l(z);
    function D(T) {
      try {
        mt = ln;
        var I = new mt();
        return I._ = T, q(I);
      } finally {
        mt = Date;
      }
    }
    return D.parse = function(T) {
      try {
        mt = ln;
        var I = q.parse(T);
        return I && I._;
      } finally {
        mt = Date;
      }
    }, D.toString = q.toString, D;
  }, l.multi = l.utc.multi = v0;
  var f = d.map(), h = Ze(i), g = Ye(i), M = Ze(u), p = Ye(u), v = Ze(o), m = Ye(o), b = Ze(s), _ = Ye(s);
  a.forEach(function(z, q) {
    f.set(z.toLowerCase(), q);
  });
  var S = {
    a: function(z) {
      return u[z.getDay()];
    },
    A: function(z) {
      return i[z.getDay()];
    },
    b: function(z) {
      return s[z.getMonth()];
    },
    B: function(z) {
      return o[z.getMonth()];
    },
    c: l(n),
    d: function(z, q) {
      return Pt(z.getDate(), q, 2);
    },
    e: function(z, q) {
      return Pt(z.getDate(), q, 2);
    },
    H: function(z, q) {
      return Pt(z.getHours(), q, 2);
    },
    I: function(z, q) {
      return Pt(z.getHours() % 12 || 12, q, 2);
    },
    j: function(z, q) {
      return Pt(1 + G.dayOfYear(z), q, 3);
    },
    L: function(z, q) {
      return Pt(z.getMilliseconds(), q, 3);
    },
    m: function(z, q) {
      return Pt(z.getMonth() + 1, q, 2);
    },
    M: function(z, q) {
      return Pt(z.getMinutes(), q, 2);
    },
    p: function(z) {
      return a[+(z.getHours() >= 12)];
    },
    S: function(z, q) {
      return Pt(z.getSeconds(), q, 2);
    },
    U: function(z, q) {
      return Pt(G.sundayOfYear(z), q, 2);
    },
    w: function(z) {
      return z.getDay();
    },
    W: function(z, q) {
      return Pt(G.mondayOfYear(z), q, 2);
    },
    x: l(e),
    X: l(r),
    y: function(z, q) {
      return Pt(z.getFullYear() % 100, q, 2);
    },
    Y: function(z, q) {
      return Pt(z.getFullYear() % 1e4, q, 4);
    },
    Z: d0,
    "%": function() {
      return "%";
    }
  }, E = {
    a: y,
    A: w,
    b: k,
    B: N,
    c: L,
    d: vu,
    e: vu,
    H: mu,
    I: mu,
    j: f0,
    L: p0,
    m: c0,
    M: h0,
    p: R,
    S: g0,
    U: i0,
    w: r0,
    W: a0,
    x: A,
    X: C,
    y: u0,
    Y: o0,
    Z: s0,
    "%": M0
  };
  function y(z, q, D) {
    M.lastIndex = 0;
    var T = M.exec(q.slice(D));
    return T ? (z.w = p.get(T[0].toLowerCase()), D + T[0].length) : -1;
  }
  function w(z, q, D) {
    h.lastIndex = 0;
    var T = h.exec(q.slice(D));
    return T ? (z.w = g.get(T[0].toLowerCase()), D + T[0].length) : -1;
  }
  function k(z, q, D) {
    b.lastIndex = 0;
    var T = b.exec(q.slice(D));
    return T ? (z.m = _.get(T[0].toLowerCase()), D + T[0].length) : -1;
  }
  function N(z, q, D) {
    v.lastIndex = 0;
    var T = v.exec(q.slice(D));
    return T ? (z.m = m.get(T[0].toLowerCase()), D + T[0].length) : -1;
  }
  function L(z, q, D) {
    return c(z, S.c.toString(), q, D);
  }
  function A(z, q, D) {
    return c(z, S.x.toString(), q, D);
  }
  function C(z, q, D) {
    return c(z, S.X.toString(), q, D);
  }
  function R(z, q, D) {
    var T = f.get(q.slice(D, D += 2).toLowerCase());
    return T == null ? -1 : (z.p = T, D);
  }
  return l;
}
var du = {
  "-": "",
  _: " ",
  0: "0"
}, lt = /^\s*\d+/, Mu = /^%/;
function Pt(t, n, e) {
  var r = t < 0 ? "-" : "", a = (r ? -t : t) + "", i = a.length;
  return r + (i < e ? new Array(e - i + 1).join(n) + a : a);
}
function Ze(t) {
  return new RegExp("^(?:" + t.map(d.requote).join("|") + ")", "i");
}
function Ye(t) {
  for (var n = new pn(), e = -1, r = t.length; ++e < r; )
    n.set(t[e].toLowerCase(), e);
  return n;
}
function r0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 1));
  return r ? (t.w = +r[0], e + r[0].length) : -1;
}
function i0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e));
  return r ? (t.U = +r[0], e + r[0].length) : -1;
}
function a0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e));
  return r ? (t.W = +r[0], e + r[0].length) : -1;
}
function o0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 4));
  return r ? (t.y = +r[0], e + r[0].length) : -1;
}
function u0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 2));
  return r ? (t.y = l0(+r[0]), e + r[0].length) : -1;
}
function s0(t, n, e) {
  return /^[+-]\d{4}$/.test(n = n.slice(e, e + 5)) ? (t.Z = -n, e + 5) : -1;
}
function l0(t) {
  return t + (t > 68 ? 1900 : 2e3);
}
function c0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 2));
  return r ? (t.m = r[0] - 1, e + r[0].length) : -1;
}
function vu(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 2));
  return r ? (t.d = +r[0], e + r[0].length) : -1;
}
function f0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 3));
  return r ? (t.j = +r[0], e + r[0].length) : -1;
}
function mu(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 2));
  return r ? (t.H = +r[0], e + r[0].length) : -1;
}
function h0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 2));
  return r ? (t.M = +r[0], e + r[0].length) : -1;
}
function g0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 2));
  return r ? (t.S = +r[0], e + r[0].length) : -1;
}
function p0(t, n, e) {
  lt.lastIndex = 0;
  var r = lt.exec(n.slice(e, e + 3));
  return r ? (t.L = +r[0], e + r[0].length) : -1;
}
function d0(t) {
  var n = t.getTimezoneOffset(), e = n > 0 ? "-" : "+", r = V(n) / 60 | 0, a = V(n) % 60;
  return e + Pt(r, "0", 2) + Pt(a, "0", 2);
}
function M0(t, n, e) {
  Mu.lastIndex = 0;
  var r = Mu.exec(n.slice(e, e + 1));
  return r ? e + r[0].length : -1;
}
function v0(t) {
  for (var n = t.length, e = -1; ++e < n; )
    t[e][0] = this(t[e][0]);
  return function(r) {
    for (var a = 0, i = t[a]; !i[1](r); )
      i = t[++a];
    return i[0](r);
  };
}
d.locale = function(t) {
  return {
    numberFormat: Kf(t),
    timeFormat: e0(t)
  };
};
var Rl = d.locale({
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
d.format = Rl.numberFormat;
d.geo = {};
function yo() {
}
yo.prototype = {
  s: 0,
  t: 0,
  add: function(t) {
    _u(t, this.t, Qe), _u(Qe.s, this.s, this), this.s ? this.t += Qe.t : this.s = Qe.t;
  },
  reset: function() {
    this.s = this.t = 0;
  },
  valueOf: function() {
    return this.s;
  }
};
var Qe = new yo();
function _u(t, n, e) {
  var r = e.s = t + n, a = r - t, i = r - a;
  e.t = t - i + (n - a);
}
d.geo.stream = function(t, n) {
  t && yu.hasOwnProperty(t.type) ? yu[t.type](t, n) : zr(t, n);
};
function zr(t, n) {
  t && wu.hasOwnProperty(t.type) && wu[t.type](t, n);
}
var yu = {
  Feature: function(t, n) {
    zr(t.geometry, n);
  },
  FeatureCollection: function(t, n) {
    for (var e = t.features, r = -1, a = e.length; ++r < a; )
      zr(e[r].geometry, n);
  }
}, wu = {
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
    Xi(t.coordinates, n, 0);
  },
  MultiLineString: function(t, n) {
    for (var e = t.coordinates, r = -1, a = e.length; ++r < a; )
      Xi(e[r], n, 0);
  },
  Polygon: function(t, n) {
    bu(t.coordinates, n);
  },
  MultiPolygon: function(t, n) {
    for (var e = t.coordinates, r = -1, a = e.length; ++r < a; )
      bu(e[r], n);
  },
  GeometryCollection: function(t, n) {
    for (var e = t.geometries, r = -1, a = e.length; ++r < a; )
      zr(e[r], n);
  }
};
function Xi(t, n, e) {
  var r = -1, a = t.length - e, i;
  for (n.lineStart(); ++r < a; )
    i = t[r], n.point(i[0], i[1], i[2]);
  n.lineEnd();
}
function bu(t, n) {
  var e = -1, r = t.length;
  for (n.polygonStart(); ++e < r; )
    Xi(t[e], n, 1);
  n.polygonEnd();
}
d.geo.area = function(t) {
  return qr = 0, d.geo.stream(t, It), qr;
};
var qr, Zn = new yo(), It = {
  sphere: function() {
    qr += 4 * $;
  },
  point: ct,
  lineStart: ct,
  lineEnd: ct,
  polygonStart: function() {
    Zn.reset(), It.lineStart = m0;
  },
  polygonEnd: function() {
    var t = 2 * Zn;
    qr += t < 0 ? 4 * $ + t : t, It.lineStart = It.lineEnd = It.point = ct;
  }
};
function m0() {
  var t, n, e, r, a;
  It.point = function(u, o) {
    It.point = i, e = (t = u) * Q, r = Math.cos(o = (n = o) * Q / 2 + $ / 4), a = Math.sin(o);
  };
  function i(u, o) {
    u *= Q, o = o * Q / 2 + $ / 4;
    var s = u - e, l = s >= 0 ? 1 : -1, c = l * s, f = Math.cos(o), h = Math.sin(o), g = a * h, M = r * f + g * Math.cos(c), p = g * l * Math.sin(c);
    Zn.add(Math.atan2(p, M)), e = u, r = f, a = h;
  }
  It.lineEnd = function() {
    i(t, n);
  };
}
function $n(t) {
  var n = t[0], e = t[1], r = Math.cos(e);
  return [r * Math.cos(n), r * Math.sin(n), Math.sin(e)];
}
function Ve(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
}
function ce(t, n) {
  return [t[1] * n[2] - t[2] * n[1], t[2] * n[0] - t[0] * n[2], t[0] * n[1] - t[1] * n[0]];
}
function xi(t, n) {
  t[0] += n[0], t[1] += n[1], t[2] += n[2];
}
function $e(t, n) {
  return [t[0] * n, t[1] * n, t[2] * n];
}
function Tr(t) {
  var n = Math.sqrt(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
  t[0] /= n, t[1] /= n, t[2] /= n;
}
function Lr(t) {
  return [Math.atan2(t[1], t[0]), An(t[2])];
}
function hr(t, n) {
  return V(t[0] - n[0]) < j && V(t[1] - n[1]) < j;
}
d.geo.bounds = function() {
  var t, n, e, r, a, i, u, o, s, l, c, f = {
    point: h,
    lineStart: M,
    lineEnd: p,
    polygonStart: function() {
      f.point = v, f.lineStart = m, f.lineEnd = b, s = 0, It.polygonStart();
    },
    polygonEnd: function() {
      It.polygonEnd(), f.point = h, f.lineStart = M, f.lineEnd = p, Zn < 0 ? (t = -(e = 180), n = -(r = 90)) : s > j ? r = 90 : s < -j && (n = -90), c[0] = t, c[1] = e;
    }
  };
  function h(y, w) {
    l.push(c = [t = y, e = y]), w < n && (n = w), w > r && (r = w);
  }
  function g(y, w) {
    var k = $n([y * Q, w * Q]);
    if (o) {
      var N = ce(o, k), L = [N[1], -N[0], 0], A = ce(L, N);
      Tr(A), A = Lr(A);
      var C = y - a, R = C > 0 ? 1 : -1, z = A[0] * ot * R, q = V(C) > 180;
      if (q ^ (R * a < z && z < R * y)) {
        var D = A[1] * ot;
        D > r && (r = D);
      } else if (z = (z + 360) % 360 - 180, q ^ (R * a < z && z < R * y)) {
        var D = -A[1] * ot;
        D < n && (n = D);
      } else
        w < n && (n = w), w > r && (r = w);
      q ? y < a ? _(t, y) > _(t, e) && (e = y) : _(y, e) > _(t, e) && (t = y) : e >= t ? (y < t && (t = y), y > e && (e = y)) : y > a ? _(t, y) > _(t, e) && (e = y) : _(y, e) > _(t, e) && (t = y);
    } else
      h(y, w);
    o = k, a = y;
  }
  function M() {
    f.point = g;
  }
  function p() {
    c[0] = t, c[1] = e, f.point = h, o = null;
  }
  function v(y, w) {
    if (o) {
      var k = y - a;
      s += V(k) > 180 ? k + (k > 0 ? 360 : -360) : k;
    } else
      i = y, u = w;
    It.point(y, w), g(y, w);
  }
  function m() {
    It.lineStart();
  }
  function b() {
    v(i, u), It.lineEnd(), V(s) > j && (t = -(e = 180)), c[0] = t, c[1] = e, o = null;
  }
  function _(y, w) {
    return (w -= y) < 0 ? w + 360 : w;
  }
  function S(y, w) {
    return y[0] - w[0];
  }
  function E(y, w) {
    return w[0] <= w[1] ? w[0] <= y && y <= w[1] : y < w[0] || w[1] < y;
  }
  return function(y) {
    r = e = -(t = n = 1 / 0), l = [], d.geo.stream(y, f);
    var w = l.length;
    if (w) {
      l.sort(S);
      for (var k = 1, N = l[0], L, A = [N]; k < w; ++k)
        L = l[k], E(L[0], N) || E(L[1], N) ? (_(N[0], L[1]) > _(N[0], N[1]) && (N[1] = L[1]), _(L[0], N[1]) > _(N[0], N[1]) && (N[0] = L[0])) : A.push(N = L);
      for (var C = -1 / 0, R, w = A.length - 1, k = 0, N = A[w], L; k <= w; N = L, ++k)
        L = A[k], (R = _(N[1], L[0])) > C && (C = R, t = L[0], e = N[1]);
    }
    return l = c = null, t === 1 / 0 || n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[t, n], [e, r]];
  };
}();
d.geo.centroid = function(t) {
  xe = Cr = Xn = Wn = cn = zn = qn = en = fe = he = kn = 0, d.geo.stream(t, Ht);
  var n = fe, e = he, r = kn, a = n * n + e * e + r * r;
  return a < kr && (n = zn, e = qn, r = en, Cr < j && (n = Xn, e = Wn, r = cn), a = n * n + e * e + r * r, a < kr) ? [NaN, NaN] : [Math.atan2(e, n) * ot, An(r / Math.sqrt(a)) * ot];
};
var xe, Cr, Xn, Wn, cn, zn, qn, en, fe, he, kn, Ht = {
  sphere: ct,
  point: wo,
  lineStart: Su,
  lineEnd: Il,
  polygonStart: function() {
    Ht.lineStart = _0;
  },
  polygonEnd: function() {
    Ht.lineStart = Su;
  }
};
function wo(t, n) {
  t *= Q;
  var e = Math.cos(n *= Q);
  Le(e * Math.cos(t), e * Math.sin(t), Math.sin(n));
}
function Le(t, n, e) {
  ++xe, Xn += (t - Xn) / xe, Wn += (n - Wn) / xe, cn += (e - cn) / xe;
}
function Su() {
  var t, n, e;
  Ht.point = function(a, i) {
    a *= Q;
    var u = Math.cos(i *= Q);
    t = u * Math.cos(a), n = u * Math.sin(a), e = Math.sin(i), Ht.point = r, Le(t, n, e);
  };
  function r(a, i) {
    a *= Q;
    var u = Math.cos(i *= Q), o = u * Math.cos(a), s = u * Math.sin(a), l = Math.sin(i), c = Math.atan2(Math.sqrt((c = n * l - e * s) * c + (c = e * o - t * l) * c + (c = t * s - n * o) * c), t * o + n * s + e * l);
    Cr += c, zn += c * (t + (t = o)), qn += c * (n + (n = s)), en += c * (e + (e = l)), Le(t, n, e);
  }
}
function Il() {
  Ht.point = wo;
}
function _0() {
  var t, n, e, r, a;
  Ht.point = function(u, o) {
    t = u, n = o, Ht.point = i, u *= Q;
    var s = Math.cos(o *= Q);
    e = s * Math.cos(u), r = s * Math.sin(u), a = Math.sin(o), Le(e, r, a);
  }, Ht.lineEnd = function() {
    i(t, n), Ht.lineEnd = Il, Ht.point = wo;
  };
  function i(u, o) {
    u *= Q;
    var s = Math.cos(o *= Q), l = s * Math.cos(u), c = s * Math.sin(u), f = Math.sin(o), h = r * f - a * c, g = a * l - e * f, M = e * c - r * l, p = Math.sqrt(h * h + g * g + M * M), v = e * l + r * c + a * f, m = p && -Sl(v) / p, b = Math.atan2(p, v);
    fe += m * h, he += m * g, kn += m * M, Cr += b, zn += b * (e + (e = l)), qn += b * (r + (r = c)), en += b * (a + (a = f)), Le(e, r, a);
  }
}
function Ol(t, n) {
  function e(r, a) {
    return r = t(r, a), n(r[0], r[1]);
  }
  return t.invert && n.invert && (e.invert = function(r, a) {
    return r = n.invert(r, a), r && t.invert(r[0], r[1]);
  }), e;
}
function Re() {
  return !0;
}
function Fl(t, n, e, r, a) {
  var i = [], u = [];
  if (t.forEach(function(p) {
    if (!((v = p.length - 1) <= 0)) {
      var v, m = p[0], b = p[v];
      if (hr(m, b)) {
        a.lineStart();
        for (var _ = 0; _ < v; ++_)
          a.point((m = p[_])[0], m[1]);
        a.lineEnd();
        return;
      }
      var S = new Xe(m, p, null, !0), E = new Xe(m, null, S, !1);
      S.o = E, i.push(S), u.push(E), S = new Xe(b, p, null, !1), E = new Xe(b, null, S, !0), S.o = E, i.push(S), u.push(E);
    }
  }), u.sort(n), ku(i), ku(u), !!i.length) {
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
function ku(t) {
  if (n = t.length) {
    for (var n, e = 0, r = t[0], a; ++e < n; )
      r.n = a = t[e], a.p = r, r = a;
    r.n = a = t[0], a.p = r;
  }
}
function Xe(t, n, e, r) {
  this.x = t, this.z = n, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function jl(t, n, e, r) {
  return function(a, i) {
    var u = n(i), o = a.invert(r[0], r[1]), s = {
      point: l,
      lineStart: f,
      lineEnd: h,
      polygonStart: function() {
        s.point = _, s.lineStart = S, s.lineEnd = E, g = [], m = [];
      },
      polygonEnd: function() {
        s.point = l, s.lineStart = f, s.lineEnd = h, g = d.merge(g);
        var y = x0(o, m);
        g.length ? (v || (i.polygonStart(), v = !0), Fl(g, w0, y, e, i)) : y && (v || (i.polygonStart(), v = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), v && (i.polygonEnd(), v = !1), g = m = null;
      },
      sphere: function() {
        i.polygonStart(), i.lineStart(), e(null, null, 1, i), i.lineEnd(), i.polygonEnd();
      }
    };
    function l(y, w) {
      var k = a(y, w);
      t(y = k[0], w = k[1]) && i.point(y, w);
    }
    function c(y, w) {
      var k = a(y, w);
      u.point(k[0], k[1]);
    }
    function f() {
      s.point = c, u.lineStart();
    }
    function h() {
      s.point = l, u.lineEnd();
    }
    var g, M = Ul(), p = n(M), v = !1, m, b;
    function _(y, w) {
      b.push([y, w]);
      var k = a(y, w);
      p.point(k[0], k[1]);
    }
    function S() {
      p.lineStart(), b = [];
    }
    function E() {
      _(b[0][0], b[0][1]), p.lineEnd();
      var y = p.clean(), w = M.buffer(), k, N = w.length;
      if (b.pop(), m.push(b), b = null, !!N) {
        if (y & 1) {
          k = w[0];
          var N = k.length - 1, L = -1, A;
          if (N > 0) {
            for (v || (i.polygonStart(), v = !0), i.lineStart(); ++L < N; )
              i.point((A = k[L])[0], A[1]);
            i.lineEnd();
          }
          return;
        }
        N > 1 && y & 2 && w.push(w.pop().concat(w.shift())), g.push(w.filter(y0));
      }
    }
    return s;
  };
}
function y0(t) {
  return t.length > 1;
}
function Ul() {
  var t = [], n;
  return {
    lineStart: function() {
      t.push(n = []);
    },
    point: function(e, r) {
      n.push([e, r]);
    },
    lineEnd: ct,
    buffer: function() {
      var e = t;
      return t = [], n = null, e;
    },
    rejoin: function() {
      t.length > 1 && t.push(t.pop().concat(t.shift()));
    }
  };
}
function w0(t, n) {
  return ((t = t.x)[0] < 0 ? t[1] - st - j : st - t[1]) - ((n = n.x)[0] < 0 ? n[1] - st - j : st - n[1]);
}
var xu = jl(Re, b0, k0, [-$, -$ / 2]);
function b0(t) {
  var n = NaN, e = NaN, r = NaN, a;
  return {
    lineStart: function() {
      t.lineStart(), a = 1;
    },
    point: function(i, u) {
      var o = i > 0 ? $ : -$, s = V(i - n);
      V(s - $) < j ? (t.point(n, e = (e + u) / 2 > 0 ? st : -st), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), t.point(i, e), a = 0) : r !== o && s >= $ && (V(n - r) < j && (n -= r * j), V(i - o) < j && (i -= o * j), e = S0(n, e, i, u), t.point(r, e), t.lineEnd(), t.lineStart(), t.point(o, e), a = 0), t.point(n = i, e = u), r = o;
    },
    lineEnd: function() {
      t.lineEnd(), n = e = NaN;
    },
    clean: function() {
      return 2 - a;
    }
  };
}
function S0(t, n, e, r) {
  var a, i, u = Math.sin(t - e);
  return V(u) > j ? Math.atan((Math.sin(n) * (i = Math.cos(r)) * Math.sin(e) - Math.sin(r) * (a = Math.cos(n)) * Math.sin(t)) / (a * i * u)) : (n + r) / 2;
}
function k0(t, n, e, r) {
  var a;
  if (t == null)
    a = e * st, r.point(-$, a), r.point(0, a), r.point($, a), r.point($, 0), r.point($, -a), r.point(0, -a), r.point(-$, -a), r.point(-$, 0), r.point(-$, a);
  else if (V(t[0] - n[0]) > j) {
    var i = t[0] < n[0] ? $ : -$;
    a = e * i / 2, r.point(-i, a), r.point(0, a), r.point(i, a);
  } else
    r.point(n[0], n[1]);
}
function x0(t, n) {
  var e = t[0], r = t[1], a = [Math.sin(e), -Math.cos(e), 0], i = 0, u = 0;
  Zn.reset();
  for (var o = 0, s = n.length; o < s; ++o) {
    var l = n[o], c = l.length;
    if (c)
      for (var f = l[0], h = f[0], g = f[1] / 2 + $ / 4, M = Math.sin(g), p = Math.cos(g), v = 1; ; ) {
        v === c && (v = 0), t = l[v];
        var m = t[0], b = t[1] / 2 + $ / 4, _ = Math.sin(b), S = Math.cos(b), E = m - h, y = E >= 0 ? 1 : -1, w = y * E, k = w > $, N = M * _;
        if (Zn.add(Math.atan2(N * y * Math.sin(w), p * S + N * Math.cos(w))), i += k ? E + y * Ft : E, k ^ h >= e ^ m >= e) {
          var L = ce($n(f), $n(t));
          Tr(L);
          var A = ce(a, L);
          Tr(A);
          var C = (k ^ E >= 0 ? -1 : 1) * An(A[2]);
          (r > C || r === C && (L[0] || L[1])) && (u += k ^ E >= 0 ? 1 : -1);
        }
        if (!v++)
          break;
        h = m, M = _, p = S, f = t;
      }
  }
  return (i < -j || i < j && Zn < -j) ^ u & 1;
}
function E0(t) {
  var n = Math.cos(t), e = n > 0, r = V(n) > j, a = Ki(t, 6 * Q);
  return jl(i, u, a, e ? [0, -t] : [-$, t - $]);
  function i(l, c) {
    return Math.cos(l) * Math.cos(c) > n;
  }
  function u(l) {
    var c, f, h, g, M;
    return {
      lineStart: function() {
        g = h = !1, M = 1;
      },
      point: function(p, v) {
        var m = [p, v], b, _ = i(p, v), S = e ? _ ? 0 : s(p, v) : _ ? s(p + (p < 0 ? $ : -$), v) : 0;
        if (!c && (g = h = _) && l.lineStart(), _ !== h && (b = o(c, m), (hr(c, b) || hr(m, b)) && (m[0] += j, m[1] += j, _ = i(m[0], m[1]))), _ !== h)
          M = 0, _ ? (l.lineStart(), b = o(m, c), l.point(b[0], b[1])) : (b = o(c, m), l.point(b[0], b[1]), l.lineEnd()), c = b;
        else if (r && c && e ^ _) {
          var E;
          !(S & f) && (E = o(m, c, !0)) && (M = 0, e ? (l.lineStart(), l.point(E[0][0], E[0][1]), l.point(E[1][0], E[1][1]), l.lineEnd()) : (l.point(E[1][0], E[1][1]), l.lineEnd(), l.lineStart(), l.point(E[0][0], E[0][1])));
        }
        _ && (!c || !hr(c, m)) && l.point(m[0], m[1]), c = m, h = _, f = S;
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
    var h = $n(l), g = $n(c), M = [1, 0, 0], p = ce(h, g), v = Ve(p, p), m = p[0], b = v - m * m;
    if (!b)
      return !f && l;
    var _ = n * v / b, S = -n * m / b, E = ce(M, p), y = $e(M, _), w = $e(p, S);
    xi(y, w);
    var k = E, N = Ve(y, k), L = Ve(k, k), A = N * N - L * (Ve(y, y) - 1);
    if (!(A < 0)) {
      var C = Math.sqrt(A), R = $e(k, (-N - C) / L);
      if (xi(R, y), R = Lr(R), !f)
        return R;
      var z = l[0], q = c[0], D = l[1], T = c[1], I;
      q < z && (I = z, z = q, q = I);
      var U = q - z, H = V(U - $) < j, Y = H || U < j;
      if (!H && T < D && (I = D, D = T, T = I), Y ? H ? D + T > 0 ^ R[1] < (V(R[0] - z) < j ? D : T) : D <= R[1] && R[1] <= T : U > $ ^ (z <= R[0] && R[0] <= q)) {
        var nt = $e(k, (-N + C) / L);
        return xi(nt, y), [R, Lr(nt)];
      }
    }
  }
  function s(l, c) {
    var f = e ? t : $ - t, h = 0;
    return l < -f ? h |= 1 : l > f && (h |= 2), c < -f ? h |= 4 : c > f && (h |= 8), h;
  }
}
function Gl(t, n, e, r) {
  return function(a) {
    var i = a.a, u = a.b, o = i.x, s = i.y, l = u.x, c = u.y, f = 0, h = 1, g = l - o, M = c - s, p;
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
        if (p = n - s, !(!M && p > 0)) {
          if (p /= M, M < 0) {
            if (p < f)
              return;
            p < h && (h = p);
          } else if (M > 0) {
            if (p > h)
              return;
            p > f && (f = p);
          }
          if (p = r - s, !(!M && p < 0)) {
            if (p /= M, M < 0) {
              if (p > h)
                return;
              p > f && (f = p);
            } else if (M > 0) {
              if (p < f)
                return;
              p < h && (h = p);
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
var We = 1e9;
d.geo.clipExtent = function() {
  var t, n, e, r, a, i, u = {
    stream: function(o) {
      return a && (a.valid = !1), a = i(o), a.valid = !0, a;
    },
    extent: function(o) {
      return arguments.length ? (i = Bl(t = +o[0][0], n = +o[0][1], e = +o[1][0], r = +o[1][1]), a && (a.valid = !1, a = null), u) : [[t, n], [e, r]];
    }
  };
  return u.extent([[0, 0], [960, 500]]);
};
function Bl(t, n, e, r) {
  return function(o) {
    var s = o, l = Ul(), c = Gl(t, n, e, r), f, h, g, M = {
      point: b,
      lineStart: A,
      lineEnd: C,
      polygonStart: function() {
        o = l, f = [], h = [], L = !0;
      },
      polygonEnd: function() {
        o = s, f = d.merge(f);
        var z = p([t, r]), q = L && z, D = f.length;
        (q || D) && (o.polygonStart(), q && (o.lineStart(), v(null, null, 1, o), o.lineEnd()), D && Fl(f, i, z, v, o), o.polygonEnd()), f = h = g = null;
      }
    };
    function p(z) {
      for (var q = 0, D = h.length, T = z[1], I = 0; I < D; ++I)
        for (var U = 1, H = h[I], Y = H.length, nt = H[0], rt; U < Y; ++U)
          rt = H[U], nt[1] <= T ? rt[1] > T && Qi(nt, rt, z) > 0 && ++q : rt[1] <= T && Qi(nt, rt, z) < 0 && --q, nt = rt;
      return q !== 0;
    }
    function v(z, q, D, T) {
      var I = 0, U = 0;
      if (z == null || (I = a(z, D)) !== (U = a(q, D)) || u(z, q) < 0 ^ D > 0)
        do
          T.point(I === 0 || I === 3 ? t : e, I > 1 ? r : n);
        while ((I = (I + D + 4) % 4) !== U);
      else
        T.point(q[0], q[1]);
    }
    function m(z, q) {
      return t <= z && z <= e && n <= q && q <= r;
    }
    function b(z, q) {
      m(z, q) && o.point(z, q);
    }
    var _, S, E, y, w, k, N, L;
    function A() {
      M.point = R, h && h.push(g = []), N = !0, k = !1, y = w = NaN;
    }
    function C() {
      f && (R(_, S), E && k && l.rejoin(), f.push(l.buffer())), M.point = b, k && o.lineEnd();
    }
    function R(z, q) {
      z = Math.max(-We, Math.min(We, z)), q = Math.max(-We, Math.min(We, q));
      var D = m(z, q);
      if (h && g.push([z, q]), N)
        _ = z, S = q, E = D, N = !1, D && (o.lineStart(), o.point(z, q));
      else if (D && k)
        o.point(z, q);
      else {
        var T = {
          a: {
            x: y,
            y: w
          },
          b: {
            x: z,
            y: q
          }
        };
        c(T) ? (k || (o.lineStart(), o.point(T.a.x, T.a.y)), o.point(T.b.x, T.b.y), D || o.lineEnd(), L = !1) : D && (o.lineStart(), o.point(z, q), L = !1);
      }
      y = z, w = q, k = D;
    }
    return M;
  };
  function a(o, s) {
    return V(o[0] - t) < j ? s > 0 ? 0 : 3 : V(o[0] - e) < j ? s > 0 ? 2 : 1 : V(o[1] - n) < j ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
  }
  function i(o, s) {
    return u(o.x, s.x);
  }
  function u(o, s) {
    var l = a(o, 1), c = a(s, 1);
    return l !== c ? l - c : l === 0 ? s[1] - o[1] : l === 1 ? o[0] - s[0] : l === 2 ? o[1] - s[1] : s[0] - o[0];
  }
}
function bo(t) {
  var n = 0, e = $ / 3, r = So(t), a = r(n, e);
  return a.parallels = function(i) {
    return arguments.length ? r(n = i[0] * $ / 180, e = i[1] * $ / 180) : [n / $ * 180, e / $ * 180];
  }, a;
}
function Eu(t, n) {
  var e = Math.sin(t), r = (e + Math.sin(n)) / 2, a = 1 + e * (2 * r - e), i = Math.sqrt(a) / r;
  function u(o, s) {
    var l = Math.sqrt(a - 2 * r * Math.sin(s)) / r;
    return [l * Math.sin(o *= r), i - l * Math.cos(o)];
  }
  return u.invert = function(o, s) {
    var l = i - s;
    return [Math.atan2(o, l) / r, An((a - (o * o + l * l) * r * r) / (2 * r))];
  }, u;
}
(d.geo.conicEqualArea = function() {
  return bo(Eu);
}).raw = Eu;
d.geo.albers = function() {
  return d.geo.conicEqualArea().rotate([96, 0]).center([-0.6, 38.7]).parallels([29.5, 45.5]).scale(1070);
};
d.geo.albersUsa = function() {
  var t = d.geo.albers(), n = d.geo.conicEqualArea().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), e = d.geo.conicEqualArea().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), r, a = {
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
    return i = t.translate(l).clipExtent([[f - 0.455 * c, h - 0.238 * c], [f + 0.455 * c, h + 0.238 * c]]).stream(a).point, u = n.translate([f - 0.307 * c, h + 0.201 * c]).clipExtent([[f - 0.425 * c + j, h + 0.12 * c + j], [f - 0.214 * c - j, h + 0.234 * c - j]]).stream(a).point, o = e.translate([f - 0.205 * c, h + 0.212 * c]).clipExtent([[f - 0.214 * c + j, h + 0.166 * c + j], [f - 0.115 * c - j, h + 0.234 * c - j]]).stream(a).point, s;
  }, s.scale(1070);
};
var Wi, Ji, xn = {
  point: ct,
  lineStart: ct,
  lineEnd: ct,
  polygonStart: function() {
    Ji = 0, xn.lineStart = P0;
  },
  polygonEnd: function() {
    xn.lineStart = xn.lineEnd = xn.point = ct, Wi += V(Ji / 2);
  }
};
function P0() {
  var t, n, e, r;
  xn.point = function(i, u) {
    xn.point = a, t = e = i, n = r = u;
  };
  function a(i, u) {
    Ji += r * i - e * u, e = i, r = u;
  }
  xn.lineEnd = function() {
    a(t, n);
  };
}
var Dr, Rr, Ir, Or, N0 = {
  point: A0,
  lineStart: ct,
  lineEnd: ct,
  polygonStart: ct,
  polygonEnd: ct
};
function A0(t, n) {
  t < Dr && (Dr = t), t > Ir && (Ir = t), n < Rr && (Rr = n), n > Or && (Or = n);
}
function z0() {
  var t = Pu(4.5), n = [], e = {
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
      return t = Pu(s), e;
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
function Pu(t) {
  return "m0," + t + "a" + t + "," + t + " 0 1,1 0," + -2 * t + "a" + t + "," + t + " 0 1,1 0," + 2 * t + "z";
}
var Qt = {
  point: Jn,
  lineStart: Nu,
  lineEnd: Au,
  polygonStart: function() {
    Qt.lineStart = q0;
  },
  polygonEnd: function() {
    Qt.point = Jn, Qt.lineStart = Nu, Qt.lineEnd = Au;
  }
};
function Jn(t, n) {
  Xn += t, Wn += n, ++cn;
}
function Nu() {
  var t, n;
  Qt.point = function(r, a) {
    Qt.point = e, Jn(t = r, n = a);
  };
  function e(r, a) {
    var i = r - t, u = a - n, o = Math.sqrt(i * i + u * u);
    zn += o * (t + r) / 2, qn += o * (n + a) / 2, en += o, Jn(t = r, n = a);
  }
}
function Au() {
  Qt.point = Jn;
}
function q0() {
  var t, n, e, r;
  Qt.point = function(i, u) {
    Qt.point = a, Jn(t = e = i, n = r = u);
  };
  function a(i, u) {
    var o = i - e, s = u - r, l = Math.sqrt(o * o + s * s);
    zn += l * (e + i) / 2, qn += l * (r + u) / 2, en += l, l = r * i - e * u, fe += l * (e + i), he += l * (r + u), kn += l * 3, Jn(e = i, r = u);
  }
  Qt.lineEnd = function() {
    a(t, n);
  };
}
function T0(t) {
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
    result: ct
  };
  function r(s, l) {
    t.moveTo(s + n, l), t.arc(s, l, n, 0, Ft);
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
function Hl(t) {
  var n = 0.5, e = Math.cos(30 * Q), r = 16;
  function a(s) {
    return (r ? u : i)(s);
  }
  function i(s) {
    return Yl(s, function(l, c) {
      l = t(l, c), s.point(l[0], l[1]);
    });
  }
  function u(s) {
    var l, c, f, h, g, M, p, v, m, b, _, S, E = {
      point: y,
      lineStart: w,
      lineEnd: N,
      polygonStart: function() {
        s.polygonStart(), E.lineStart = L;
      },
      polygonEnd: function() {
        s.polygonEnd(), E.lineStart = w;
      }
    };
    function y(R, z) {
      R = t(R, z), s.point(R[0], R[1]);
    }
    function w() {
      v = NaN, E.point = k, s.lineStart();
    }
    function k(R, z) {
      var q = $n([R, z]), D = t(R, z);
      o(v, m, p, b, _, S, v = D[0], m = D[1], p = R, b = q[0], _ = q[1], S = q[2], r, s), s.point(v, m);
    }
    function N() {
      E.point = y, s.lineEnd();
    }
    function L() {
      w(), E.point = A, E.lineEnd = C;
    }
    function A(R, z) {
      k(l = R, z), c = v, f = m, h = b, g = _, M = S, E.point = k;
    }
    function C() {
      o(v, m, p, b, _, S, c, f, l, h, g, M, r, s), E.lineEnd = N, N();
    }
    return E;
  }
  function o(s, l, c, f, h, g, M, p, v, m, b, _, S, E) {
    var y = M - s, w = p - l, k = y * y + w * w;
    if (k > 4 * n && S--) {
      var N = f + m, L = h + b, A = g + _, C = Math.sqrt(N * N + L * L + A * A), R = Math.asin(A /= C), z = V(V(A) - 1) < j || V(c - v) < j ? (c + v) / 2 : Math.atan2(L, N), q = t(z, R), D = q[0], T = q[1], I = D - s, U = T - l, H = w * I - y * U;
      (H * H / k > n || V((y * I + w * U) / k - 0.5) > 0.3 || f * m + h * b + g * _ < e) && (o(s, l, c, f, h, g, D, T, z, N /= C, L /= C, A, S, E), E.point(D, T), o(D, T, z, N, L, A, M, p, v, m, b, _, S, E));
    }
  }
  return a.precision = function(s) {
    return arguments.length ? (r = (n = s * s) > 0 && 16, a) : Math.sqrt(n);
  }, a;
}
d.geo.path = function() {
  var t = 4.5, n, e, r, a, i;
  function u(s) {
    return s && (typeof t == "function" && a.pointRadius(+t.apply(this, arguments)), (!i || !i.valid) && (i = r(a)), d.geo.stream(s, i)), a.result();
  }
  u.area = function(s) {
    return Wi = 0, d.geo.stream(s, r(xn)), Wi;
  }, u.centroid = function(s) {
    return Xn = Wn = cn = zn = qn = en = fe = he = kn = 0, d.geo.stream(s, r(Qt)), kn ? [fe / kn, he / kn] : en ? [zn / en, qn / en] : cn ? [Xn / cn, Wn / cn] : [NaN, NaN];
  }, u.bounds = function(s) {
    return Ir = Or = -(Dr = Rr = 1 / 0), d.geo.stream(s, r(N0)), [[Dr, Rr], [Ir, Or]];
  }, u.projection = function(s) {
    return arguments.length ? (r = (n = s) ? s.stream || L0(s) : ht, o()) : n;
  }, u.context = function(s) {
    return arguments.length ? (a = (e = s) == null ? new z0() : new T0(s), typeof t != "function" && a.pointRadius(t), o()) : e;
  }, u.pointRadius = function(s) {
    return arguments.length ? (t = typeof s == "function" ? s : (a.pointRadius(+s), +s), u) : t;
  };
  function o() {
    return i = null, u;
  }
  return u.projection(d.geo.albersUsa()).context(null);
};
function L0(t) {
  var n = Hl(function(e, r) {
    return t([e * ot, r * ot]);
  });
  return function(e) {
    return Ql(n(e));
  };
}
d.geo.transform = function(t) {
  return {
    stream: function(n) {
      var e = new Zl(n);
      for (var r in t)
        e[r] = t[r];
      return e;
    }
  };
};
function Zl(t) {
  this.stream = t;
}
Zl.prototype = {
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
function Yl(t, n) {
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
d.geo.projection = In;
d.geo.projectionMutator = So;
function In(t) {
  return So(function() {
    return t;
  })();
}
function So(t) {
  var n, e, r, a = Hl(function(k, N) {
    return k = n(k, N), [k[0] * i + g, M - k[1] * i];
  }), i = 150, u = 480, o = 250, s = 0, l = 0, c = 0, f = 0, h = 0, g, M, p = xu, v = ht, m = null, b = null, _;
  function S(k) {
    return k = r(k[0] * Q, k[1] * Q), [k[0] * i + g, M - k[1] * i];
  }
  function E(k) {
    return k = r.invert((k[0] - g) / i, (M - k[1]) / i), k && [k[0] * ot, k[1] * ot];
  }
  S.stream = function(k) {
    return _ && (_.valid = !1), _ = Ql(p(e, a(v(k)))), _.valid = !0, _;
  }, S.clipAngle = function(k) {
    return arguments.length ? (p = k == null ? (m = k, xu) : E0((m = +k) * Q), w()) : m;
  }, S.clipExtent = function(k) {
    return arguments.length ? (b = k, v = k ? Bl(k[0][0], k[0][1], k[1][0], k[1][1]) : ht, w()) : b;
  }, S.scale = function(k) {
    return arguments.length ? (i = +k, y()) : i;
  }, S.translate = function(k) {
    return arguments.length ? (u = +k[0], o = +k[1], y()) : [u, o];
  }, S.center = function(k) {
    return arguments.length ? (s = k[0] % 360 * Q, l = k[1] % 360 * Q, y()) : [s * ot, l * ot];
  }, S.rotate = function(k) {
    return arguments.length ? (c = k[0] % 360 * Q, f = k[1] % 360 * Q, h = k.length > 2 ? k[2] % 360 * Q : 0, y()) : [c * ot, f * ot, h * ot];
  }, d.rebind(S, a, "precision");
  function y() {
    r = Ol(e = ko(c, f, h), n);
    var k = n(s, l);
    return g = u - k[0] * i, M = o + k[1] * i, w();
  }
  function w() {
    return _ && (_.valid = !1, _ = null), S;
  }
  return function() {
    return n = t.apply(this, arguments), S.invert = n.invert && E, y();
  };
}
function Ql(t) {
  return Yl(t, function(n, e) {
    t.point(n * Q, e * Q);
  });
}
function Ae(t, n) {
  return [t, n];
}
(d.geo.equirectangular = function() {
  return In(Ae);
}).raw = Ae.invert = Ae;
d.geo.rotation = function(t) {
  t = ko(t[0] % 360 * Q, t[1] * Q, t.length > 2 ? t[2] * Q : 0);
  function n(e) {
    return e = t(e[0] * Q, e[1] * Q), e[0] *= ot, e[1] *= ot, e;
  }
  return n.invert = function(e) {
    return e = t.invert(e[0] * Q, e[1] * Q), e[0] *= ot, e[1] *= ot, e;
  }, n;
};
function Vl(t, n) {
  return [t > $ ? t - Ft : t < -$ ? t + Ft : t, n];
}
Vl.invert = Ae;
function ko(t, n, e) {
  return t ? n || e ? Ol(qu(t), Tu(n, e)) : qu(t) : n || e ? Tu(n, e) : Vl;
}
function zu(t) {
  return function(n, e) {
    return n += t, [n > $ ? n - Ft : n < -$ ? n + Ft : n, e];
  };
}
function qu(t) {
  var n = zu(t);
  return n.invert = zu(-t), n;
}
function Tu(t, n) {
  var e = Math.cos(t), r = Math.sin(t), a = Math.cos(n), i = Math.sin(n);
  function u(o, s) {
    var l = Math.cos(s), c = Math.cos(o) * l, f = Math.sin(o) * l, h = Math.sin(s), g = h * e + c * r;
    return [Math.atan2(f * a - g * i, c * e - h * r), An(g * a + f * i)];
  }
  return u.invert = function(o, s) {
    var l = Math.cos(s), c = Math.cos(o) * l, f = Math.sin(o) * l, h = Math.sin(s), g = h * a - f * i;
    return [Math.atan2(f * a + h * i, c * e + g * r), An(g * e - c * r)];
  }, u;
}
d.geo.circle = function() {
  var t = [0, 0], n, e = 6, r;
  function a() {
    var i = typeof t == "function" ? t.apply(this, arguments) : t, u = ko(-i[0] * Q, -i[1] * Q, 0).invert, o = [];
    return r(null, null, 1, {
      point: function(s, l) {
        o.push(s = u(s, l)), s[0] *= ot, s[1] *= ot;
      }
    }), {
      type: "Polygon",
      coordinates: [o]
    };
  }
  return a.origin = function(i) {
    return arguments.length ? (t = i, a) : t;
  }, a.angle = function(i) {
    return arguments.length ? (r = Ki((n = +i) * Q, e * Q), a) : n;
  }, a.precision = function(i) {
    return arguments.length ? (r = Ki(n * Q, (e = +i) * Q), a) : e;
  }, a.angle(90);
};
function Ki(t, n) {
  var e = Math.cos(t), r = Math.sin(t);
  return function(a, i, u, o) {
    var s = u * n;
    a != null ? (a = Lu(e, a), i = Lu(e, i), (u > 0 ? a < i : a > i) && (a += u * Ft)) : (a = t + u * Ft, i = t - 0.5 * s);
    for (var l, c = a; u > 0 ? c > i : c < i; c -= s)
      o.point((l = Lr([e, -r * Math.cos(c), -r * Math.sin(c)]))[0], l[1]);
  };
}
function Lu(t, n) {
  var e = $n(n);
  e[0] -= t, Tr(e);
  var r = Sl(-e[1]);
  return ((-e[2] < 0 ? -r : r) + 2 * Math.PI - j) % (2 * Math.PI);
}
d.geo.distance = function(t, n) {
  var e = (n[0] - t[0]) * Q, r = t[1] * Q, a = n[1] * Q, i = Math.sin(e), u = Math.cos(e), o = Math.sin(r), s = Math.cos(r), l = Math.sin(a), c = Math.cos(a), f;
  return Math.atan2(Math.sqrt((f = c * i) * f + (f = s * l - o * c * u) * f), o * l + s * c * u);
};
d.geo.graticule = function() {
  var t, n, e, r, a, i, u, o, s = 10, l = s, c = 90, f = 360, h, g, M, p, v = 2.5;
  function m() {
    return {
      type: "MultiLineString",
      coordinates: b()
    };
  }
  function b() {
    return d.range(Math.ceil(r / c) * c, e, c).map(M).concat(d.range(Math.ceil(o / f) * f, u, f).map(p)).concat(d.range(Math.ceil(n / s) * s, t, s).filter(function(_) {
      return V(_ % c) > j;
    }).map(h)).concat(d.range(Math.ceil(i / l) * l, a, l).filter(function(_) {
      return V(_ % f) > j;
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
      coordinates: [M(r).concat(p(u).slice(1), M(e).reverse().slice(1), p(o).reverse().slice(1))]
    };
  }, m.extent = function(_) {
    return arguments.length ? m.majorExtent(_).minorExtent(_) : m.minorExtent();
  }, m.majorExtent = function(_) {
    return arguments.length ? (r = +_[0][0], e = +_[1][0], o = +_[0][1], u = +_[1][1], r > e && (_ = r, r = e, e = _), o > u && (_ = o, o = u, u = _), m.precision(v)) : [[r, o], [e, u]];
  }, m.minorExtent = function(_) {
    return arguments.length ? (n = +_[0][0], t = +_[1][0], i = +_[0][1], a = +_[1][1], n > t && (_ = n, n = t, t = _), i > a && (_ = i, i = a, a = _), m.precision(v)) : [[n, i], [t, a]];
  }, m.step = function(_) {
    return arguments.length ? m.majorStep(_).minorStep(_) : m.minorStep();
  }, m.majorStep = function(_) {
    return arguments.length ? (c = +_[0], f = +_[1], m) : [c, f];
  }, m.minorStep = function(_) {
    return arguments.length ? (s = +_[0], l = +_[1], m) : [s, l];
  }, m.precision = function(_) {
    return arguments.length ? (v = +_, h = Cu(i, a, 90), g = Du(n, t, v), M = Cu(o, u, 90), p = Du(r, e, v), m) : v;
  }, m.majorExtent([[-180, -90 + j], [180, 90 - j]]).minorExtent([[-180, -80 - j], [180, 80 + j]]);
};
function Cu(t, n, e) {
  var r = d.range(t, n - j, e).concat(n);
  return function(a) {
    return r.map(function(i) {
      return [a, i];
    });
  };
}
function Du(t, n, e) {
  var r = d.range(t, n - j, e).concat(n);
  return function(a) {
    return r.map(function(i) {
      return [i, a];
    });
  };
}
function xo(t) {
  return t.source;
}
function Eo(t) {
  return t.target;
}
d.geo.greatArc = function() {
  var t = xo, n, e = Eo, r;
  function a() {
    return {
      type: "LineString",
      coordinates: [n || t.apply(this, arguments), r || e.apply(this, arguments)]
    };
  }
  return a.distance = function() {
    return d.geo.distance(n || t.apply(this, arguments), r || e.apply(this, arguments));
  }, a.source = function(i) {
    return arguments.length ? (t = i, n = typeof i == "function" ? null : i, a) : t;
  }, a.target = function(i) {
    return arguments.length ? (e = i, r = typeof i == "function" ? null : i, a) : e;
  }, a.precision = function() {
    return arguments.length ? a : 0;
  }, a;
};
d.geo.interpolate = function(t, n) {
  return C0(t[0] * Q, t[1] * Q, n[0] * Q, n[1] * Q);
};
function C0(t, n, e, r) {
  var a = Math.cos(n), i = Math.sin(n), u = Math.cos(r), o = Math.sin(r), s = a * Math.cos(t), l = a * Math.sin(t), c = u * Math.cos(e), f = u * Math.sin(e), h = 2 * Math.asin(Math.sqrt(fu(r - n) + a * u * fu(e - t))), g = 1 / Math.sin(h), M = h ? function(p) {
    var v = Math.sin(p *= h) * g, m = Math.sin(h - p) * g, b = m * s + v * c, _ = m * l + v * f, S = m * i + v * o;
    return [Math.atan2(_, b) * ot, Math.atan2(S, Math.sqrt(b * b + _ * _)) * ot];
  } : function() {
    return [t * ot, n * ot];
  };
  return M.distance = h, M;
}
d.geo.length = function(t) {
  return ta = 0, d.geo.stream(t, re), ta;
};
var ta, re = {
  sphere: ct,
  point: ct,
  lineStart: D0,
  lineEnd: ct,
  polygonStart: ct,
  polygonEnd: ct
};
function D0() {
  var t, n, e;
  re.point = function(a, i) {
    t = a * Q, n = Math.sin(i *= Q), e = Math.cos(i), re.point = r;
  }, re.lineEnd = function() {
    re.point = re.lineEnd = ct;
  };
  function r(a, i) {
    var u = Math.sin(i *= Q), o = Math.cos(i), s = V((a *= Q) - t), l = Math.cos(s);
    ta += Math.atan2(Math.sqrt((s = o * Math.sin(s)) * s + (s = e * u - n * o * l) * s), n * u + e * o * l), t = a, n = u, e = o;
  }
}
function Ie(t, n) {
  function e(r, a) {
    var i = Math.cos(r), u = Math.cos(a), o = t(i * u);
    return [o * u * Math.sin(r), o * Math.sin(a)];
  }
  return e.invert = function(r, a) {
    var i = Math.sqrt(r * r + a * a), u = n(i), o = Math.sin(u), s = Math.cos(u);
    return [Math.atan2(r * o, i * s), Math.asin(i && a * o / i)];
  }, e;
}
var Ru = Ie(function(t) {
  return Math.sqrt(2 / (1 + t));
}, function(t) {
  return 2 * Math.asin(t / 2);
});
(d.geo.azimuthalEqualArea = function() {
  return In(Ru);
}).raw = Ru;
var Iu = Ie(function(t) {
  var n = Math.acos(t);
  return n && n / Math.sin(n);
}, ht);
(d.geo.azimuthalEquidistant = function() {
  return In(Iu);
}).raw = Iu;
function Ou(t, n) {
  var e = Math.cos(t), r = function(o) {
    return Math.tan($ / 4 + o / 2);
  }, a = t === n ? Math.sin(t) : Math.log(e / Math.cos(n)) / Math.log(r(n) / r(t)), i = e * Math.pow(r(t), a) / a;
  if (!a)
    return Fr;
  function u(o, s) {
    i > 0 ? s < -st + j && (s = -st + j) : s > st - j && (s = st - j);
    var l = i / Math.pow(r(s), a);
    return [l * Math.sin(a * o), i - l * Math.cos(a * o)];
  }
  return u.invert = function(o, s) {
    var l = i - s, c = bl(a) * Math.sqrt(o * o + l * l);
    return [Math.atan2(o, l) / a, 2 * Math.atan(Math.pow(i / c, 1 / a)) - st];
  }, u;
}
(d.geo.conicConformal = function() {
  return bo(Ou);
}).raw = Ou;
function Fu(t, n) {
  var e = Math.cos(t), r = t === n ? Math.sin(t) : (e - Math.cos(n)) / (n - t), a = e / r + t;
  if (V(r) < j)
    return Ae;
  function i(u, o) {
    var s = a - o;
    return [s * Math.sin(r * u), a - s * Math.cos(r * u)];
  }
  return i.invert = function(u, o) {
    var s = a - o;
    return [Math.atan2(u, s) / r, a - bl(r) * Math.sqrt(u * u + s * s)];
  }, i;
}
(d.geo.conicEquidistant = function() {
  return bo(Fu);
}).raw = Fu;
var ju = Ie(function(t) {
  return 1 / t;
}, Math.atan);
(d.geo.gnomonic = function() {
  return In(ju);
}).raw = ju;
function Fr(t, n) {
  return [t, Math.log(Math.tan($ / 4 + n / 2))];
}
Fr.invert = function(t, n) {
  return [t, 2 * Math.atan(Math.exp(n)) - st];
};
function $l(t) {
  var n = In(t), e = n.scale, r = n.translate, a = n.clipExtent, i;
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
        var s = $ * e(), l = r();
        a([[l[0] - s, l[1] - s], [l[0] + s, l[1] + s]]);
      }
    } else
      i && (o = null);
    return o;
  }, n.clipExtent(null);
}
(d.geo.mercator = function() {
  return $l(Fr);
}).raw = Fr;
var Uu = Ie(function() {
  return 1;
}, Math.asin);
(d.geo.orthographic = function() {
  return In(Uu);
}).raw = Uu;
var Gu = Ie(function(t) {
  return 1 / (1 + t);
}, function(t) {
  return 2 * Math.atan(t);
});
(d.geo.stereographic = function() {
  return In(Gu);
}).raw = Gu;
function na(t, n) {
  return [Math.log(Math.tan($ / 4 + n / 2)), -t];
}
na.invert = function(t, n) {
  return [-n, 2 * Math.atan(Math.exp(t)) - st];
};
(d.geo.transverseMercator = function() {
  var t = $l(na), n = t.center, e = t.rotate;
  return t.center = function(r) {
    return r ? n([-r[1], r[0]]) : (r = n(), [r[1], -r[0]]);
  }, t.rotate = function(r) {
    return r ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]);
}).raw = na;
d.geom = {};
function ge(t) {
  return t[0];
}
function Oe(t) {
  return t[1];
}
d.geom.hull = function(t) {
  var n = ge, e = Oe;
  if (arguments.length)
    return r(t);
  function r(a) {
    if (a.length < 3)
      return [];
    var i = it(n), u = it(e), o, s = a.length, l = [], c = [];
    for (o = 0; o < s; o++)
      l.push([+i.call(this, a[o], o), +u.call(this, a[o], o), o]);
    for (l.sort(R0), o = 0; o < s; o++)
      c.push([l[o][0], -l[o][1]]);
    var f = Bu(l), h = Bu(c), g = h[0] === f[0], M = h[h.length - 1] === f[f.length - 1], p = [];
    for (o = f.length - 1; o >= 0; --o)
      p.push(a[l[f[o]][2]]);
    for (o = +g; o < h.length - M; ++o)
      p.push(a[l[h[o]][2]]);
    return p;
  }
  return r.x = function(a) {
    return arguments.length ? (n = a, r) : n;
  }, r.y = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r;
};
function Bu(t) {
  for (var n = t.length, e = [0, 1], r = 2, a = 2; a < n; a++) {
    for (; r > 1 && Qi(t[e[r - 2]], t[e[r - 1]], t[a]) <= 0; )
      --r;
    e[r++] = a;
  }
  return e.slice(0, r);
}
function R0(t, n) {
  return t[0] - n[0] || t[1] - n[1];
}
d.geom.polygon = function(t) {
  return ti(t, ai), t;
};
var ai = d.geom.polygon.prototype = [];
ai.area = function() {
  for (var t = -1, n = this.length, e, r = this[n - 1], a = 0; ++t < n; )
    e = r, r = this[t], a += e[1] * r[0] - e[0] * r[1];
  return a * 0.5;
};
ai.centroid = function(t) {
  var n = -1, e = this.length, r = 0, a = 0, i, u = this[e - 1], o;
  for (arguments.length || (t = -1 / (6 * this.area())); ++n < e; )
    i = u, u = this[n], o = i[0] * u[1] - u[0] * i[1], r += (i[0] + u[0]) * o, a += (i[1] + u[1]) * o;
  return [r * t, a * t];
};
ai.clip = function(t) {
  for (var n, e = Hu(t), r = -1, a = this.length - Hu(this), i, u, o = this[a - 1], s, l, c; ++r < a; ) {
    for (n = t.slice(), t.length = 0, s = this[r], l = n[(u = n.length - e) - 1], i = -1; ++i < u; )
      c = n[i], Ei(c, o, s) ? (Ei(l, o, s) || t.push(ea(l, c, o, s)), t.push(c)) : Ei(l, o, s) && t.push(ea(l, c, o, s)), l = c;
    e && t.push(t[0]), o = s;
  }
  return t;
};
function Ei(t, n, e) {
  return (e[0] - n[0]) * (t[1] - n[1]) < (e[1] - n[1]) * (t[0] - n[0]);
}
function ea(t, n, e, r) {
  var a = t[0], i = e[0], u = n[0] - a, o = r[0] - i, s = t[1], l = e[1], c = n[1] - s, f = r[1] - l, h = (o * (s - l) - f * (a - i)) / (f * u - o * c);
  return [a + h * u, s + h * c];
}
function Hu(t) {
  var n = t[0], e = t[t.length - 1];
  return !(n[0] - e[0] || n[1] - e[1]);
}
var ue, Hn, se, Xl = [], Po, Ce, Wl = [];
function I0() {
  oi(this), this.edge = this.site = this.circle = null;
}
function Zu(t) {
  var n = Xl.pop() || new I0();
  return n.site = t, n;
}
function Pi(t) {
  le(t), se.remove(t), Xl.push(t), oi(t);
}
function O0(t) {
  var n = t.circle, e = n.x, r = n.cy, a = {
    x: e,
    y: r
  }, i = t.P, u = t.N, o = [t];
  Pi(t);
  for (var s = i; s.circle && V(e - s.circle.x) < j && V(r - s.circle.cy) < j; )
    i = s.P, o.unshift(s), Pi(s), s = i;
  o.unshift(s), le(s);
  for (var l = u; l.circle && V(e - l.circle.x) < j && V(r - l.circle.cy) < j; )
    u = l.N, o.push(l), Pi(l), l = u;
  o.push(l), le(l);
  var c = o.length, f;
  for (f = 1; f < c; ++f)
    l = o[f], s = o[f - 1], jr(l.edge, s.site, l.site, a);
  s = o[0], l = o[c - 1], l.edge = Ee(s.site, l.site, null, a), ie(s), ie(l);
}
function F0(t) {
  for (var n = t.x, e = t.y, r, a, i, u, o = se._; o; )
    if (i = Jl(o, e) - n, i > j)
      o = o.L;
    else if (u = n - j0(o, e), u > j) {
      if (!o.R) {
        r = o;
        break;
      }
      o = o.R;
    } else {
      i > -j ? (r = o.P, a = o) : u > -j ? (r = o, a = o.N) : r = a = o;
      break;
    }
  var s = Zu(t);
  if (se.insert(r, s), !(!r && !a)) {
    if (r === a) {
      le(r), a = Zu(r.site), se.insert(s, a), s.edge = a.edge = Ee(r.site, s.site), ie(r), ie(a);
      return;
    }
    if (!a) {
      s.edge = Ee(r.site, s.site);
      return;
    }
    le(r), le(a);
    var l = r.site, c = l.x, f = l.y, h = t.x - c, g = t.y - f, M = a.site, p = M.x - c, v = M.y - f, m = 2 * (h * v - g * p), b = h * h + g * g, _ = p * p + v * v, S = {
      x: (v * b - g * _) / m + c,
      y: (h * _ - p * b) / m + f
    };
    jr(a.edge, l, M, S), s.edge = Ee(l, t, null, S), a.edge = Ee(t, M, null, S), ie(r), ie(a);
  }
}
function Jl(t, n) {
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
function j0(t, n) {
  var e = t.N;
  if (e)
    return Jl(e, n);
  var r = t.site;
  return r.y === n ? r.x : 1 / 0;
}
function Kl(t) {
  this.site = t, this.edges = [];
}
Kl.prototype.prepare = function() {
  for (var t = this.edges, n = t.length, e; n--; )
    e = t[n].edge, (!e.b || !e.a) && t.splice(n, 1);
  return t.sort(tc), t.length;
};
function U0(t) {
  for (var n = t[0][0], e = t[1][0], r = t[0][1], a = t[1][1], i, u, o, s, l = Hn, c = l.length, f, h, g, M, p, v; c--; )
    if (f = l[c], !(!f || !f.prepare()))
      for (g = f.edges, M = g.length, h = 0; h < M; )
        v = g[h].end(), o = v.x, s = v.y, p = g[++h % M].start(), i = p.x, u = p.y, (V(o - i) > j || V(s - u) > j) && (g.splice(h, 0, new Ur(Z0(f.site, v, V(o - n) < j && a - s > j ? {
          x: n,
          y: V(i - n) < j ? u : a
        } : V(s - a) < j && e - o > j ? {
          x: V(u - a) < j ? i : e,
          y: a
        } : V(o - e) < j && s - r > j ? {
          x: e,
          y: V(i - e) < j ? u : r
        } : V(s - r) < j && o - n > j ? {
          x: V(u - r) < j ? i : n,
          y: r
        } : null), f.site, null)), ++M);
}
function tc(t, n) {
  return n.angle - t.angle;
}
function G0() {
  oi(this), this.x = this.y = this.arc = this.site = this.cy = null;
}
function ie(t) {
  var n = t.P, e = t.N;
  if (!(!n || !e)) {
    var r = n.site, a = t.site, i = e.site;
    if (r !== i) {
      var u = a.x, o = a.y, s = r.x - u, l = r.y - o, c = i.x - u, v = i.y - o, f = 2 * (s * v - l * c);
      if (!(f >= -kr)) {
        var h = s * s + l * l, g = c * c + v * v, M = (v * h - l * g) / f, p = (s * g - c * h) / f, v = p + o, m = Wl.pop() || new G0();
        m.arc = t, m.site = a, m.x = M + u, m.y = v + Math.sqrt(M * M + p * p), m.cy = v, t.circle = m;
        for (var b = null, _ = Ce._; _; )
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
        Ce.insert(b, m), b || (Po = m);
      }
    }
  }
}
function le(t) {
  var n = t.circle;
  n && (n.P || (Po = n.N), Ce.remove(n), Wl.push(n), oi(n), t.circle = null);
}
function B0(t) {
  for (var n = ue, e = Gl(t[0][0], t[0][1], t[1][0], t[1][1]), r = n.length, a; r--; )
    a = n[r], (!H0(a, t) || !e(a) || V(a.a.x - a.b.x) < j && V(a.a.y - a.b.y) < j) && (a.a = a.b = null, n.splice(r, 1));
}
function H0(t, n) {
  var e = t.b;
  if (e)
    return !0;
  var r = t.a, a = n[0][0], i = n[1][0], u = n[0][1], o = n[1][1], s = t.l, l = t.r, c = s.x, f = s.y, h = l.x, g = l.y, M = (c + h) / 2, p = (f + g) / 2, v, m;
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
  } else if (v = (c - h) / (g - f), m = p - v * M, v < -1 || v > 1)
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
function nc(t, n) {
  this.l = t, this.r = n, this.a = this.b = null;
}
function Ee(t, n, e, r) {
  var a = new nc(t, n);
  return ue.push(a), e && jr(a, t, n, e), r && jr(a, n, t, r), Hn[t.i].edges.push(new Ur(a, t, n)), Hn[n.i].edges.push(new Ur(a, n, t)), a;
}
function Z0(t, n, e) {
  var r = new nc(t, null);
  return r.a = n, r.b = e, ue.push(r), r;
}
function jr(t, n, e, r) {
  !t.a && !t.b ? (t.a = r, t.l = n, t.r = e) : t.l === e ? t.b = r : t.a = r;
}
function Ur(t, n, e) {
  var r = t.a, a = t.b;
  this.edge = t, this.site = n, this.angle = e ? Math.atan2(e.y - n.y, e.x - n.x) : t.l === n ? Math.atan2(a.x - r.x, r.y - a.y) : Math.atan2(r.x - a.x, a.y - r.y);
}
Ur.prototype = {
  start: function() {
    return this.edge.l === this.site ? this.edge.a : this.edge.b;
  },
  end: function() {
    return this.edge.l === this.site ? this.edge.b : this.edge.a;
  }
};
function ra() {
  this._ = null;
}
function oi(t) {
  t.U = t.C = t.L = t.R = t.P = t.N = null;
}
ra.prototype = {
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
      this._ ? (t = Yu(this._), n.P = null, n.N = t, t.P = t.L = n, e = t) : (n.P = n.N = null, this._ = n, e = null);
    for (n.L = n.R = null, n.U = e, n.C = !0, t = n; e && e.C; )
      r = e.U, e === r.L ? (a = r.R, a && a.C ? (e.C = a.C = !1, r.C = !0, t = r) : (t === e.R && (Se(this, e), t = e, e = t.U), e.C = !1, r.C = !0, ke(this, r))) : (a = r.L, a && a.C ? (e.C = a.C = !1, r.C = !0, t = r) : (t === e.L && (ke(this, e), t = e, e = t.U), e.C = !1, r.C = !0, Se(this, r))), e = t.U;
    this._.C = !1;
  },
  remove: function(t) {
    t.N && (t.N.P = t.P), t.P && (t.P.N = t.N), t.N = t.P = null;
    var n = t.U, e, r = t.L, a = t.R, i, u;
    if (r ? a ? i = Yu(a) : i = r : i = a, n ? n.L === t ? n.L = i : n.R = i : this._ = i, r && a ? (u = i.C, i.C = t.C, i.L = r, r.U = i, i !== a ? (n = i.U, i.U = t.U, t = i.R, n.L = t, i.R = a, a.U = i) : (i.U = n, n = i, t = i.R)) : (u = t.C, t = i), t && (t.U = n), !u) {
      if (t && t.C) {
        t.C = !1;
        return;
      }
      do {
        if (t === this._)
          break;
        if (t === n.L) {
          if (e = n.R, e.C && (e.C = !1, n.C = !0, Se(this, n), e = n.R), e.L && e.L.C || e.R && e.R.C) {
            (!e.R || !e.R.C) && (e.L.C = !1, e.C = !0, ke(this, e), e = n.R), e.C = n.C, n.C = e.R.C = !1, Se(this, n), t = this._;
            break;
          }
        } else if (e = n.L, e.C && (e.C = !1, n.C = !0, ke(this, n), e = n.L), e.L && e.L.C || e.R && e.R.C) {
          (!e.L || !e.L.C) && (e.R.C = !1, e.C = !0, Se(this, e), e = n.L), e.C = n.C, n.C = e.L.C = !1, ke(this, n), t = this._;
          break;
        }
        e.C = !0, t = n, n = n.U;
      } while (!t.C);
      t && (t.C = !1);
    }
  }
};
function Se(t, n) {
  var e = n, r = n.R, a = e.U;
  a ? a.L === e ? a.L = r : a.R = r : t._ = r, r.U = a, e.U = r, e.R = r.L, e.R && (e.R.U = e), r.L = e;
}
function ke(t, n) {
  var e = n, r = n.L, a = e.U;
  a ? a.L === e ? a.L = r : a.R = r : t._ = r, r.U = a, e.U = r, e.L = r.R, e.L && (e.L.U = e), r.R = e;
}
function Yu(t) {
  for (; t.L; )
    t = t.L;
  return t;
}
function Ni(t, n) {
  var e = t.sort(Y0).pop(), r, a, i;
  for (ue = [], Hn = new Array(t.length), se = new ra(), Ce = new ra(); ; )
    if (i = Po, e && (!i || e.y < i.y || e.y === i.y && e.x < i.x))
      (e.x !== r || e.y !== a) && (Hn[e.i] = new Kl(e), F0(e), r = e.x, a = e.y), e = t.pop();
    else if (i)
      O0(i.arc);
    else
      break;
  n && (B0(n), U0(n));
  var u = {
    cells: Hn,
    edges: ue
  };
  return se = Ce = ue = Hn = null, u;
}
function Y0(t, n) {
  return n.y - t.y || n.x - t.x;
}
d.geom.voronoi = function(t) {
  var n = ge, e = Oe, r = n, a = e, i = Je;
  if (t)
    return u(t);
  function u(s) {
    var l = new Array(s.length), c = i[0][0], f = i[0][1], h = i[1][0], g = i[1][1];
    return Ni(o(s), i).cells.forEach(function(M, p) {
      var v = M.edges, m = M.site, b = l[p] = v.length ? v.map(function(_) {
        var S = _.start();
        return [S.x, S.y];
      }) : m.x >= c && m.x <= h && m.y >= f && m.y <= g ? [[c, g], [h, g], [h, f], [c, f]] : [];
      b.point = s[p];
    }), l;
  }
  function o(s) {
    return s.map(function(l, c) {
      return {
        x: Math.round(r(l, c) / j) * j,
        y: Math.round(a(l, c) / j) * j,
        i: c
      };
    });
  }
  return u.links = function(s) {
    return Ni(o(s)).edges.filter(function(l) {
      return l.l && l.r;
    }).map(function(l) {
      return {
        source: s[l.l.i],
        target: s[l.r.i]
      };
    });
  }, u.triangles = function(s) {
    var l = [];
    return Ni(o(s)).cells.forEach(function(c, f) {
      for (var h = c.site, g = c.edges.sort(tc), M = -1, p = g.length, v, m = g[p - 1].edge, b = m.l === h ? m.r : m.l; ++M < p; )
        v = b, m = g[M].edge, b = m.l === h ? m.r : m.l, f < v.i && f < b.i && Q0(h, v, b) < 0 && l.push([s[f], s[v.i], s[b.i]]);
    }), l;
  }, u.x = function(s) {
    return arguments.length ? (r = it(n = s), u) : n;
  }, u.y = function(s) {
    return arguments.length ? (a = it(e = s), u) : e;
  }, u.clipExtent = function(s) {
    return arguments.length ? (i = s ?? Je, u) : i === Je ? null : i;
  }, u.size = function(s) {
    return arguments.length ? u.clipExtent(s && [[0, 0], s]) : i === Je ? null : i && i[1];
  }, u;
};
var Je = [[-1e6, -1e6], [1e6, 1e6]];
function Q0(t, n, e) {
  return (t.x - e.x) * (n.y - t.y) - (t.x - n.x) * (e.y - t.y);
}
d.geom.delaunay = function(t) {
  return d.geom.voronoi().triangles(t);
};
d.geom.quadtree = function(t, n, e, r, a) {
  var i = ge, u = Oe, o;
  if (o = arguments.length)
    return i = V0, u = $0, o === 3 && (a = e, r = n, e = n = 0), s(t);
  function s(l) {
    var c, f = it(i), h = it(u), g, M, p, v, m, b, _, S;
    if (n != null)
      m = n, b = e, _ = r, S = a;
    else if (_ = S = -(m = b = 1 / 0), g = [], M = [], v = l.length, o)
      for (p = 0; p < v; ++p)
        c = l[p], c.x < m && (m = c.x), c.y < b && (b = c.y), c.x > _ && (_ = c.x), c.y > S && (S = c.y), g.push(c.x), M.push(c.y);
    else
      for (p = 0; p < v; ++p) {
        var E = +f(c = l[p], p), y = +h(c, p);
        E < m && (m = E), y < b && (b = y), E > _ && (_ = E), y > S && (S = y), g.push(E), M.push(y);
      }
    var w = _ - m, k = S - b;
    w > k ? S = b + w : _ = m + k;
    function N(C, R, z, q, D, T, I, U) {
      if (!(isNaN(z) || isNaN(q)))
        if (C.leaf) {
          var H = C.x, Y = C.y;
          if (H != null)
            if (V(H - z) + V(Y - q) < 0.01)
              L(C, R, z, q, D, T, I, U);
            else {
              var nt = C.point;
              C.x = C.y = C.point = null, L(C, nt, H, Y, D, T, I, U), L(C, R, z, q, D, T, I, U);
            }
          else
            C.x = z, C.y = q, C.point = R;
        } else
          L(C, R, z, q, D, T, I, U);
    }
    function L(C, R, z, q, D, T, I, U) {
      var H = (D + I) * 0.5, Y = (T + U) * 0.5, nt = z >= H, rt = q >= Y, yt = rt << 1 | nt;
      C.leaf = !1, C = C.nodes[yt] || (C.nodes[yt] = Qu()), nt ? D = H : I = H, rt ? T = Y : U = Y, N(C, R, z, q, D, T, I, U);
    }
    var A = Qu();
    if (A.add = function(C) {
      N(A, C, +f(C, ++p), +h(C, p), m, b, _, S);
    }, A.visit = function(C) {
      Pe(C, A, m, b, _, S);
    }, A.find = function(C) {
      return X0(A, C[0], C[1], m, b, _, S);
    }, p = -1, n == null) {
      for (; ++p < v; )
        N(A, l[p], g[p], M[p], m, b, _, S);
      --p;
    } else
      l.forEach(A.add);
    return g = M = l = c = null, A;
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
function V0(t) {
  return t.x;
}
function $0(t) {
  return t.y;
}
function Qu() {
  return {
    leaf: !0,
    nodes: [],
    point: null,
    x: null,
    y: null
  };
}
function Pe(t, n, e, r, a, i) {
  if (!t(n, e, r, a, i)) {
    var u = (e + a) * 0.5, o = (r + i) * 0.5, s = n.nodes;
    s[0] && Pe(t, s[0], e, r, u, o), s[1] && Pe(t, s[1], u, r, a, o), s[2] && Pe(t, s[2], e, o, u, i), s[3] && Pe(t, s[3], u, o, a, i);
  }
}
function X0(t, n, e, r, a, i, u) {
  var o = 1 / 0, s;
  return function l(c, f, h, g, M) {
    if (!(f > i || h > u || g < r || M < a)) {
      if (p = c.point) {
        var p, v = n - c.x, m = e - c.y, b = v * v + m * m;
        if (b < o) {
          var _ = Math.sqrt(o = b);
          r = n - _, a = e - _, i = n + _, u = e + _, s = p;
        }
      }
      for (var S = c.nodes, E = (f + g) * 0.5, y = (h + M) * 0.5, w = n >= E, k = e >= y, N = k << 1 | w, L = N + 4; N < L; ++N)
        if (c = S[N & 3])
          switch (N & 3) {
            case 0:
              l(c, f, h, E, y);
              break;
            case 1:
              l(c, E, h, g, y);
              break;
            case 2:
              l(c, f, y, E, M);
              break;
            case 3:
              l(c, E, y, g, M);
              break;
          }
    }
  }(t, r, a, i, u), s;
}
d.interpolateRgb = ia;
function ia(t, n) {
  t = d.rgb(t), n = d.rgb(n);
  var e = t.r, r = t.g, a = t.b, i = n.r - e, u = n.g - r, o = n.b - a;
  return function(s) {
    return "#" + oe(Math.round(e + i * s)) + oe(Math.round(r + u * s)) + oe(Math.round(a + o * s));
  };
}
d.interpolateObject = ec;
function ec(t, n) {
  var e = {}, r = {}, a;
  for (a in t)
    a in n ? e[a] = ne(t[a], n[a]) : r[a] = t[a];
  for (a in n)
    a in t || (r[a] = n[a]);
  return function(i) {
    for (a in e)
      r[a] = e[a](i);
    return r;
  };
}
d.interpolateNumber = Mn;
function Mn(t, n) {
  return t = +t, n = +n, function(e) {
    return t * (1 - e) + n * e;
  };
}
d.interpolateString = rc;
function rc(t, n) {
  var e = aa.lastIndex = Ai.lastIndex = 0, r, a, i, u = -1, o = [], s = [];
  for (t = t + "", n = n + ""; (r = aa.exec(t)) && (a = Ai.exec(n)); )
    (i = a.index) > e && (i = n.slice(e, i), o[u] ? o[u] += i : o[++u] = i), (r = r[0]) === (a = a[0]) ? o[u] ? o[u] += a : o[++u] = a : (o[++u] = null, s.push({
      i: u,
      x: Mn(r, a)
    })), e = Ai.lastIndex;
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
var aa = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ai = new RegExp(aa.source, "g");
d.interpolate = ne;
function ne(t, n) {
  for (var e = d.interpolators.length, r; --e >= 0 && !(r = d.interpolators[e](t, n)); )
    return r;
}
d.interpolators = [function(t, n) {
  var e = typeof n;
  return (e === "string" ? xr.has(n.toLowerCase()) || /^(#|rgb\(|hsl\()/i.test(n) ? ia : rc : n instanceof Kn ? ia : Array.isArray(n) ? Gr : e === "object" && isNaN(n) ? ec : Mn)(t, n);
}];
d.interpolateArray = Gr;
function Gr(t, n) {
  var e = [], r = [], a = t.length, i = n.length, u = Math.min(t.length, n.length), o;
  for (o = 0; o < u; ++o)
    e.push(ne(t[o], n[o]));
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
var ic = function() {
  return ht;
}, W0 = d.map({
  linear: ic,
  poly: rh,
  quad: function() {
    return th;
  },
  cubic: function() {
    return nh;
  },
  sin: function() {
    return ih;
  },
  exp: function() {
    return ah;
  },
  circle: function() {
    return oh;
  },
  elastic: uh,
  back: sh,
  bounce: function() {
    return lh;
  }
}), J0 = d.map({
  in: ht,
  out: Vu,
  "in-out": $u,
  "out-in": function(t) {
    return $u(Vu(t));
  }
});
d.ease = function(t) {
  var n = t.indexOf("-"), e = n >= 0 ? t.slice(0, n) : t, r = n >= 0 ? t.slice(n + 1) : "in";
  return e = W0.get(e) || ic, r = J0.get(r) || ht, K0(r(e.apply(null, il.call(arguments, 1))));
};
function K0(t) {
  return function(n) {
    return n <= 0 ? 0 : n >= 1 ? 1 : t(n);
  };
}
function Vu(t) {
  return function(n) {
    return 1 - t(1 - n);
  };
}
function $u(t) {
  return function(n) {
    return 0.5 * (n < 0.5 ? t(2 * n) : 2 - t(2 - 2 * n));
  };
}
function th(t) {
  return t * t;
}
function nh(t) {
  return t * t * t;
}
function eh(t) {
  if (t <= 0)
    return 0;
  if (t >= 1)
    return 1;
  var n = t * t, e = n * t;
  return 4 * (t < 0.5 ? e : 3 * (t - n) + e - 0.75);
}
function rh(t) {
  return function(n) {
    return Math.pow(n, t);
  };
}
function ih(t) {
  return 1 - Math.cos(t * st);
}
function ah(t) {
  return Math.pow(2, 10 * (t - 1));
}
function oh(t) {
  return 1 - Math.sqrt(1 - t * t);
}
function uh(t, n) {
  var e;
  return arguments.length < 2 && (n = 0.45), arguments.length ? e = n / Ft * Math.asin(1 / t) : (t = 1, e = n / 4), function(r) {
    return 1 + t * Math.pow(2, -10 * r) * Math.sin((r - e) * Ft / n);
  };
}
function sh(t) {
  return t || (t = 1.70158), function(n) {
    return n * n * ((t + 1) * n - t);
  };
}
function lh(t) {
  return t < 1 / 2.75 ? 7.5625 * t * t : t < 2 / 2.75 ? 7.5625 * (t -= 1.5 / 2.75) * t + 0.75 : t < 2.5 / 2.75 ? 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375 : 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
}
d.interpolateHcl = ch;
function ch(t, n) {
  t = d.hcl(t), n = d.hcl(n);
  var e = t.h, r = t.c, a = t.l, i = n.h - e, u = n.c - r, o = n.l - a;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.c : r), isNaN(i) ? (i = 0, e = isNaN(e) ? n.h : e) : i > 180 ? i -= 360 : i < -180 && (i += 360), function(s) {
    return vo(e + i * s, r + u * s, a + o * s) + "";
  };
}
d.interpolateHsl = fh;
function fh(t, n) {
  t = d.hsl(t), n = d.hsl(n);
  var e = t.h, r = t.s, a = t.l, i = n.h - e, u = n.s - r, o = n.l - a;
  return isNaN(u) && (u = 0, r = isNaN(r) ? n.s : r), isNaN(i) ? (i = 0, e = isNaN(e) ? n.h : e) : i > 180 ? i -= 360 : i < -180 && (i += 360), function(s) {
    return po(e + i * s, r + u * s, a + o * s) + "";
  };
}
d.interpolateLab = hh;
function hh(t, n) {
  t = d.lab(t), n = d.lab(n);
  var e = t.l, r = t.a, a = t.b, i = n.l - e, u = n.a - r, o = n.b - a;
  return function(s) {
    return Pl(e + i * s, r + u * s, a + o * s) + "";
  };
}
d.interpolateRound = ac;
function ac(t, n) {
  return n -= t, function(e) {
    return Math.round(t + n * e);
  };
}
d.transform = function(t) {
  var n = kt.createElementNS(d.ns.prefix.svg, "g");
  return (d.transform = function(e) {
    if (e != null) {
      n.setAttribute("transform", e);
      var r = n.transform.baseVal.consolidate();
    }
    return new oc(r ? r.matrix : ph);
  })(t);
};
function oc(t) {
  var n = [t.a, t.b], e = [t.c, t.d], r = Xu(n), a = uc(n, e), i = Xu(gh(e, n, -a)) || 0;
  n[0] * e[1] < e[0] * n[1] && (n[0] *= -1, n[1] *= -1, r *= -1, a *= -1), this.rotate = (r ? Math.atan2(n[1], n[0]) : Math.atan2(-e[0], e[1])) * ot, this.translate = [t.e, t.f], this.scale = [r, i], this.skew = i ? Math.atan2(a, i) * ot : 0;
}
oc.prototype.toString = function() {
  return "translate(" + this.translate + ")rotate(" + this.rotate + ")skewX(" + this.skew + ")scale(" + this.scale + ")";
};
function uc(t, n) {
  return t[0] * n[0] + t[1] * n[1];
}
function Xu(t) {
  var n = Math.sqrt(uc(t, t));
  return n && (t[0] /= n, t[1] /= n), n;
}
function gh(t, n, e) {
  return t[0] += e * n[0], t[1] += e * n[1], t;
}
var ph = {
  a: 1,
  b: 0,
  c: 0,
  d: 1,
  e: 0,
  f: 0
};
d.interpolateTransform = sc;
function pe(t) {
  return t.length ? t.pop() + "," : "";
}
function dh(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var a = e.push("translate(", null, ",", null, ")");
    r.push({
      i: a - 4,
      x: Mn(t[0], n[0])
    }, {
      i: a - 2,
      x: Mn(t[1], n[1])
    });
  } else
    (n[0] || n[1]) && e.push("translate(" + n + ")");
}
function Mh(t, n, e, r) {
  t !== n ? (t - n > 180 ? n += 360 : n - t > 180 && (t += 360), r.push({
    i: e.push(pe(e) + "rotate(", null, ")") - 2,
    x: Mn(t, n)
  })) : n && e.push(pe(e) + "rotate(" + n + ")");
}
function vh(t, n, e, r) {
  t !== n ? r.push({
    i: e.push(pe(e) + "skewX(", null, ")") - 2,
    x: Mn(t, n)
  }) : n && e.push(pe(e) + "skewX(" + n + ")");
}
function mh(t, n, e, r) {
  if (t[0] !== n[0] || t[1] !== n[1]) {
    var a = e.push(pe(e) + "scale(", null, ",", null, ")");
    r.push({
      i: a - 4,
      x: Mn(t[0], n[0])
    }, {
      i: a - 2,
      x: Mn(t[1], n[1])
    });
  } else
    (n[0] !== 1 || n[1] !== 1) && e.push(pe(e) + "scale(" + n + ")");
}
function sc(t, n) {
  var e = [], r = [];
  return t = d.transform(t), n = d.transform(n), dh(t.translate, n.translate, e, r), Mh(t.rotate, n.rotate, e, r), vh(t.skew, n.skew, e, r), mh(t.scale, n.scale, e, r), t = n = null, function(a) {
    for (var i = -1, u = r.length, o; ++i < u; )
      e[(o = r[i]).i] = o.x(a);
    return e.join("");
  };
}
function _h(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return (e - t) / n;
  };
}
function yh(t, n) {
  return n = (n -= t = +t) || 1 / n, function(e) {
    return Math.max(0, Math.min(1, (e - t) / n));
  };
}
d.layout = {};
d.layout.bundle = function() {
  return function(t) {
    for (var n = [], e = -1, r = t.length; ++e < r; )
      n.push(wh(t[e]));
    return n;
  };
};
function wh(t) {
  for (var n = t.source, e = t.target, r = bh(n, e), a = [n]; n !== r; )
    n = n.parent, a.push(n);
  for (var i = a.length; e !== r; )
    a.splice(i, 0, e), e = e.parent;
  return a;
}
function Wu(t) {
  for (var n = [], e = t.parent; e != null; )
    n.push(t), t = e, e = e.parent;
  return n.push(t), n;
}
function bh(t, n) {
  if (t === n)
    return t;
  for (var e = Wu(t), r = Wu(n), a = e.pop(), i = r.pop(), u = null; a === i; )
    u = a, a = e.pop(), i = r.pop();
  return u;
}
d.layout.chord = function() {
  var t = {}, n, e, r, a, i = 0, u, o, s;
  function l() {
    var f = {}, h = [], g = d.range(a), M = [], p, v, m, b, _;
    for (n = [], e = [], p = 0, b = -1; ++b < a; ) {
      for (v = 0, _ = -1; ++_ < a; )
        v += r[b][_];
      h.push(v), M.push(d.range(a)), p += v;
    }
    for (u && g.sort(function(A, C) {
      return u(h[A], h[C]);
    }), o && M.forEach(function(A, C) {
      A.sort(function(R, z) {
        return o(r[C][R], r[C][z]);
      });
    }), p = (Ft - i * a) / p, v = 0, b = -1; ++b < a; ) {
      for (m = v, _ = -1; ++_ < a; ) {
        var S = g[b], E = M[S][_], y = r[S][E], w = v, k = v += y * p;
        f[S + "-" + E] = {
          index: S,
          subindex: E,
          startAngle: w,
          endAngle: k,
          value: y
        };
      }
      e[S] = {
        index: S,
        startAngle: m,
        endAngle: v,
        value: h[S]
      }, v += i;
    }
    for (b = -1; ++b < a; )
      for (_ = b - 1; ++_ < a; ) {
        var N = f[b + "-" + _], L = f[_ + "-" + b];
        (N.value || L.value) && n.push(N.value < L.value ? {
          source: L,
          target: N
        } : {
          source: N,
          target: L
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
d.layout.force = function() {
  var t = {}, n = d.dispatch("start", "tick", "end"), e, r = [1, 1], a, i, u = 0.9, o = Ph, s = Nh, l = -30, c = Ah, f = 0.1, h = 0.64, g = [], M = [], p, v, m;
  function b(S) {
    return function(E, y, w, k) {
      if (E.point !== S) {
        var N = E.cx - S.x, L = E.cy - S.y, A = k - y, C = N * N + L * L;
        if (A * A / h < C) {
          if (C < c) {
            var R = E.charge / C;
            S.px -= N * R, S.py -= L * R;
          }
          return !0;
        }
        if (E.point && C && C < c) {
          var R = E.pointCharge / C;
          S.px -= N * R, S.py -= L * R;
        }
      }
      return !E.charge;
    };
  }
  t.tick = function() {
    if ((i *= 0.99) < 5e-3)
      return e = null, n.end({
        type: "end",
        alpha: i = 0
      }), !0;
    var S = g.length, E = M.length, y, w, k, N, L, A, C, R, z;
    for (w = 0; w < E; ++w)
      k = M[w], N = k.source, L = k.target, R = L.x - N.x, z = L.y - N.y, (A = R * R + z * z) && (A = i * v[w] * ((A = Math.sqrt(A)) - p[w]) / A, R *= A, z *= A, L.x -= R * (C = N.weight + L.weight ? N.weight / (N.weight + L.weight) : 0.5), L.y -= z * C, N.x += R * (C = 1 - C), N.y += z * C);
    if ((C = i * f) && (R = r[0] / 2, z = r[1] / 2, w = -1, C))
      for (; ++w < S; )
        k = g[w], k.x += (R - k.x) * C, k.y += (z - k.y) * C;
    if (l)
      for (lc(y = d.geom.quadtree(g), i, m), w = -1; ++w < S; )
        (k = g[w]).fixed || y.visit(b(k));
    for (w = -1; ++w < S; )
      k = g[w], k.fixed ? (k.x = k.px, k.y = k.py) : (k.x -= (k.px - (k.px = k.x)) * u, k.y -= (k.py - (k.py = k.y)) * u);
    n.tick({
      type: "tick",
      alpha: i
    });
  }, t.nodes = function(S) {
    return arguments.length ? (g = S, t) : g;
  }, t.links = function(S) {
    return arguments.length ? (M = S, t) : M;
  }, t.size = function(S) {
    return arguments.length ? (r = S, t) : r;
  }, t.linkDistance = function(S) {
    return arguments.length ? (o = typeof S == "function" ? S : +S, t) : o;
  }, t.distance = t.linkDistance, t.linkStrength = function(S) {
    return arguments.length ? (s = typeof S == "function" ? S : +S, t) : s;
  }, t.friction = function(S) {
    return arguments.length ? (u = +S, t) : u;
  }, t.charge = function(S) {
    return arguments.length ? (l = typeof S == "function" ? S : +S, t) : l;
  }, t.chargeDistance = function(S) {
    return arguments.length ? (c = S * S, t) : Math.sqrt(c);
  }, t.gravity = function(S) {
    return arguments.length ? (f = +S, t) : f;
  }, t.theta = function(S) {
    return arguments.length ? (h = S * S, t) : Math.sqrt(h);
  }, t.alpha = function(S) {
    return arguments.length ? (S = +S, i ? S > 0 ? i = S : (e.c = null, e.t = NaN, e = null, n.end({
      type: "end",
      alpha: i = 0
    })) : S > 0 && (n.start({
      type: "start",
      alpha: i = S
    }), e = Ar(t.tick)), t) : i;
  }, t.start = function() {
    var S, E = g.length, y = M.length, w = r[0], k = r[1], N, L;
    for (S = 0; S < E; ++S)
      (L = g[S]).index = S, L.weight = 0;
    for (S = 0; S < y; ++S)
      L = M[S], typeof L.source == "number" && (L.source = g[L.source]), typeof L.target == "number" && (L.target = g[L.target]), ++L.source.weight, ++L.target.weight;
    for (S = 0; S < E; ++S)
      L = g[S], isNaN(L.x) && (L.x = A("x", w)), isNaN(L.y) && (L.y = A("y", k)), isNaN(L.px) && (L.px = L.x), isNaN(L.py) && (L.py = L.y);
    if (p = [], typeof o == "function")
      for (S = 0; S < y; ++S)
        p[S] = +o.call(this, M[S], S);
    else
      for (S = 0; S < y; ++S)
        p[S] = o;
    if (v = [], typeof s == "function")
      for (S = 0; S < y; ++S)
        v[S] = +s.call(this, M[S], S);
    else
      for (S = 0; S < y; ++S)
        v[S] = s;
    if (m = [], typeof l == "function")
      for (S = 0; S < E; ++S)
        m[S] = +l.call(this, g[S], S);
    else
      for (S = 0; S < E; ++S)
        m[S] = l;
    function A(C, R) {
      if (!N) {
        for (N = new Array(E), D = 0; D < E; ++D)
          N[D] = [];
        for (D = 0; D < y; ++D) {
          var z = M[D];
          N[z.source.index].push(z.target), N[z.target.index].push(z.source);
        }
      }
      for (var q = N[S], D = -1, T = q.length, I; ++D < T; )
        if (!isNaN(I = q[D][C]))
          return I;
      return Math.random() * R;
    }
    return t.resume();
  }, t.resume = function() {
    return t.alpha(0.1);
  }, t.stop = function() {
    return t.alpha(0);
  }, t.drag = function() {
    if (a || (a = d.behavior.drag().origin(ht).on("dragstart.force", Sh).on("drag.force", _).on("dragend.force", kh)), !arguments.length)
      return a;
    this.on("mouseover.force", xh).on("mouseout.force", Eh).call(a);
  };
  function _(S) {
    S.px = d.event.x, S.py = d.event.y, t.resume();
  }
  return d.rebind(t, n, "on");
};
function Sh(t) {
  t.fixed |= 2;
}
function kh(t) {
  t.fixed &= -7;
}
function xh(t) {
  t.fixed |= 4, t.px = t.x, t.py = t.y;
}
function Eh(t) {
  t.fixed &= -5;
}
function lc(t, n, e) {
  var r = 0, a = 0;
  if (t.charge = 0, !t.leaf)
    for (var i = t.nodes, u = i.length, o = -1, s; ++o < u; )
      s = i[o], s != null && (lc(s, n, e), t.charge += s.charge, r += s.charge * s.cx, a += s.charge * s.cy);
  if (t.point) {
    t.leaf || (t.point.x += Math.random() - 0.5, t.point.y += Math.random() - 0.5);
    var l = n * e[t.point.index];
    t.charge += t.pointCharge = l, r += l * t.point.x, a += l * t.point.y;
  }
  t.cx = r / t.charge, t.cy = a / t.charge;
}
var Ph = 20, Nh = 1, Ah = 1 / 0;
d.layout.hierarchy = function() {
  var t = Th, n = zh, e = qh;
  function r(a) {
    var i = [a], u = [], o;
    for (a.depth = 0; (o = i.pop()) != null; )
      if (u.push(o), (l = n.call(r, o, o.depth)) && (s = l.length)) {
        for (var s, l, c; --s >= 0; )
          i.push(c = l[s]), c.parent = o, c.depth = o.depth + 1;
        e && (o.value = 0), o.children = l;
      } else
        e && (o.value = +e.call(r, o, o.depth) || 0), delete o.children;
    return nn(a, function(f) {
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
    return e && (Ne(a, function(i) {
      i.children && (i.value = 0);
    }), nn(a, function(i) {
      var u;
      i.children || (i.value = +e.call(r, i, i.depth) || 0), (u = i.parent) && (u.value += i.value);
    })), a;
  }, r;
};
function Fe(t, n) {
  return d.rebind(t, n, "sort", "children", "value"), t.nodes = t, t.links = Lh, t;
}
function Ne(t, n) {
  for (var e = [t]; (t = e.pop()) != null; )
    if (n(t), (a = t.children) && (r = a.length))
      for (var r, a; --r >= 0; )
        e.push(a[r]);
}
function nn(t, n) {
  for (var e = [t], r = []; (t = e.pop()) != null; )
    if (r.push(t), (u = t.children) && (i = u.length))
      for (var a = -1, i, u; ++a < i; )
        e.push(u[a]);
  for (; (t = r.pop()) != null; )
    n(t);
}
function zh(t) {
  return t.children;
}
function qh(t) {
  return t.value;
}
function Th(t, n) {
  return n.value - t.value;
}
function Lh(t) {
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
  }, Fe(a, t);
};
d.layout.pie = function() {
  var t = Number, n = Ju, e = 0, r = Ft, a = 0;
  function i(u) {
    var o = u.length, s = u.map(function(b, _) {
      return +t.call(i, b, _);
    }), l = +(typeof e == "function" ? e.apply(this, arguments) : e), c = (typeof r == "function" ? r.apply(this, arguments) : r) - l, f = Math.min(Math.abs(c) / o, +(typeof a == "function" ? a.apply(this, arguments) : a)), h = f * (c < 0 ? -1 : 1), g = d.sum(s), M = g ? (c - o * h) / g : 0, p = d.range(o), v = [], m;
    return n != null && p.sort(n === Ju ? function(b, _) {
      return s[_] - s[b];
    } : function(b, _) {
      return n(u[b], u[_]);
    }), p.forEach(function(b) {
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
var Ju = {};
d.layout.stack = function() {
  var t = ht, n = oa, e = ua, r = Rh, a = Ch, i = Dh;
  function u(o, s) {
    if (!(M = o.length))
      return o;
    var l = o.map(function(b, _) {
      return t.call(u, b, _);
    }), c = l.map(function(b) {
      return b.map(function(_, S) {
        return [a.call(u, _, S), i.call(u, _, S)];
      });
    }), f = n.call(u, c, s);
    l = d.permute(l, f), c = d.permute(c, f);
    var h = e.call(u, c, s), g = l[0].length, M, p, v, m;
    for (v = 0; v < g; ++v)
      for (r.call(u, l[0][v], m = h[v], c[0][v][1]), p = 1; p < M; ++p)
        r.call(u, l[p][v], m += c[p - 1][v][1], c[p][v][1]);
    return o;
  }
  return u.values = function(o) {
    return arguments.length ? (t = o, u) : t;
  }, u.order = function(o) {
    return arguments.length ? (n = typeof o == "function" ? o : Ih.get(o) || oa, u) : n;
  }, u.offset = function(o) {
    return arguments.length ? (e = typeof o == "function" ? o : Oh.get(o) || ua, u) : e;
  }, u.x = function(o) {
    return arguments.length ? (a = o, u) : a;
  }, u.y = function(o) {
    return arguments.length ? (i = o, u) : i;
  }, u.out = function(o) {
    return arguments.length ? (r = o, u) : r;
  }, u;
};
function Ch(t) {
  return t.x;
}
function Dh(t) {
  return t.y;
}
function Rh(t, n, e) {
  t.y0 = n, t.y = e;
}
var Ih = d.map({
  "inside-out": function(t) {
    var n = t.length, e, r, a = t.map(Fh), i = t.map(jh), u = d.range(n).sort(function(f, h) {
      return a[f] - a[h];
    }), o = 0, s = 0, l = [], c = [];
    for (e = 0; e < n; ++e)
      r = u[e], o < s ? (o += i[r], l.push(r)) : (s += i[r], c.push(r));
    return c.reverse().concat(l);
  },
  reverse: function(t) {
    return d.range(t.length).reverse();
  },
  default: oa
}), Oh = d.map({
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
  zero: ua
});
function oa(t) {
  return d.range(t.length);
}
function ua(t) {
  for (var n = -1, e = t[0].length, r = []; ++n < e; )
    r[n] = 0;
  return r;
}
function Fh(t) {
  for (var n = 1, e = 0, r = t[0][1], a, i = t.length; n < i; ++n)
    (a = t[n][1]) > r && (e = n, r = a);
  return e;
}
function jh(t) {
  return t.reduce(Uh, 0);
}
function Uh(t, n) {
  return t + n[1];
}
d.layout.histogram = function() {
  var t = !0, n = Number, e = Bh, r = Gh;
  function a(i, h) {
    for (var o = [], s = i.map(n, this), l = e.call(this, s, h), c = r.call(this, l, s, h), f, h = -1, g = s.length, M = c.length - 1, p = t ? 1 : 1 / g, v; ++h < M; )
      f = o[h] = [], f.dx = c[h + 1] - (f.x = c[h]), f.y = 0;
    if (M > 0)
      for (h = -1; ++h < g; )
        v = s[h], v >= l[0] && v <= l[1] && (f = o[d.bisect(c, v, 1, M) - 1], f.y += p, f.push(i[h]));
    return o;
  }
  return a.value = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, a.range = function(i) {
    return arguments.length ? (e = it(i), a) : e;
  }, a.bins = function(i) {
    return arguments.length ? (r = typeof i == "number" ? function(u) {
      return cc(u, i);
    } : it(i), a) : r;
  }, a.frequency = function(i) {
    return arguments.length ? (t = !!i, a) : t;
  }, a;
};
function Gh(t, n) {
  return cc(t, Math.ceil(Math.log(n.length) / Math.LN2 + 1));
}
function cc(t, n) {
  for (var e = -1, r = +t[0], a = (t[1] - r) / n, i = []; ++e <= n; )
    i[e] = a * e + r;
  return i;
}
function Bh(t) {
  return [d.min(t), d.max(t)];
}
d.layout.pack = function() {
  var t = d.layout.hierarchy().sort(Hh), n = 0, e = [1, 1], r;
  function a(i, u) {
    var o = t.call(this, i, u), s = o[0], l = e[0], c = e[1], f = r == null ? Math.sqrt : typeof r == "function" ? r : function() {
      return r;
    };
    if (s.x = s.y = 0, nn(s, function(g) {
      g.r = +f(g.value);
    }), nn(s, ns), n) {
      var h = n * (r ? 1 : Math.max(2 * s.r / l, 2 * s.r / c)) / 2;
      nn(s, function(g) {
        g.r += h;
      }), nn(s, ns), nn(s, function(g) {
        g.r -= h;
      });
    }
    return fc(s, l / 2, c / 2, r ? 1 : 1 / Math.max(2 * s.r / l, 2 * s.r / c)), o;
  }
  return a.size = function(i) {
    return arguments.length ? (e = i, a) : e;
  }, a.radius = function(i) {
    return arguments.length ? (r = i == null || typeof i == "function" ? i : +i, a) : r;
  }, a.padding = function(i) {
    return arguments.length ? (n = +i, a) : n;
  }, Fe(a, t);
};
function Hh(t, n) {
  return t.value - n.value;
}
function zi(t, n) {
  var e = t._pack_next;
  t._pack_next = n, n._pack_prev = t, n._pack_next = e, e._pack_prev = n;
}
function Ku(t, n) {
  t._pack_next = n, n._pack_prev = t;
}
function ts(t, n) {
  var e = n.x - t.x, r = n.y - t.y, a = t.r + n.r;
  return 0.999 * a * a > e * e + r * r;
}
function ns(t) {
  if (!(n = t.children) || !(h = n.length))
    return;
  var n, e = 1 / 0, r = -1 / 0, a = 1 / 0, i = -1 / 0, u, o, s, l, c, f, h;
  function g(S) {
    e = Math.min(S.x - S.r, e), r = Math.max(S.x + S.r, r), a = Math.min(S.y - S.r, a), i = Math.max(S.y + S.r, i);
  }
  if (n.forEach(Zh), u = n[0], u.x = -u.r, u.y = 0, g(u), h > 1 && (o = n[1], o.x = o.r, o.y = 0, g(o), h > 2))
    for (s = n[2], es(u, o, s), g(s), zi(u, s), u._pack_prev = s, zi(s, o), o = u._pack_next, l = 3; l < h; l++) {
      es(u, o, s = n[l]);
      var M = 0, p = 1, v = 1;
      for (c = o._pack_next; c !== o; c = c._pack_next, p++)
        if (ts(c, s)) {
          M = 1;
          break;
        }
      if (M == 1)
        for (f = u._pack_prev; f !== c._pack_prev && !ts(f, s); f = f._pack_prev, v++)
          ;
      M ? (p < v || p == v && o.r < u.r ? Ku(u, o = c) : Ku(u = f, o), l--) : (zi(u, s), o = s, g(s));
    }
  var m = (e + r) / 2, b = (a + i) / 2, _ = 0;
  for (l = 0; l < h; l++)
    s = n[l], s.x -= m, s.y -= b, _ = Math.max(_, s.r + Math.sqrt(s.x * s.x + s.y * s.y));
  t.r = _, n.forEach(Yh);
}
function Zh(t) {
  t._pack_next = t._pack_prev = t;
}
function Yh(t) {
  delete t._pack_next, delete t._pack_prev;
}
function fc(t, n, e, r) {
  var a = t.children;
  if (t.x = n += r * t.x, t.y = e += r * t.y, t.r *= r, a)
    for (var i = -1, u = a.length; ++i < u; )
      fc(a[i], n, e, r);
}
function es(t, n, e) {
  var r = t.r + e.r, a = n.x - t.x, i = n.y - t.y;
  if (r && (a || i)) {
    var u = n.r + e.r, o = a * a + i * i;
    u *= u, r *= r;
    var s = 0.5 + (r - u) / (2 * o), l = Math.sqrt(Math.max(0, 2 * u * (r + o) - (r -= o) * r - u * u)) / (2 * o);
    e.x = t.x + s * a + l * i, e.y = t.y + s * i - l * a;
  } else
    e.x = t.x + r, e.y = t.y;
}
d.layout.tree = function() {
  var t = d.layout.hierarchy().sort(null).value(null), n = hc, e = [1, 1], r = null;
  function a(c, f) {
    var h = t.call(this, c, f), g = h[0], M = i(g);
    if (nn(M, u), M.parent.m = -M.z, Ne(M, o), r)
      Ne(g, l);
    else {
      var p = g, v = g, m = g;
      Ne(g, function(E) {
        E.x < p.x && (p = E), E.x > v.x && (v = E), E.depth > m.depth && (m = E);
      });
      var b = n(p, v) / 2 - p.x, _ = e[0] / (v.x + n(v, p) / 2 + b), S = e[1] / (m.depth || 1);
      Ne(g, function(E) {
        E.x = (E.x + b) * _, E.y = E.depth * S;
      });
    }
    return h;
  }
  function i(c) {
    for (var f = {
      A: null,
      children: [c]
    }, h = [f], g; (g = h.pop()) != null; )
      for (var M = g.children, p, v = 0, m = M.length; v < m; ++v)
        h.push((M[v] = p = {
          _: M[v],
          parent: g,
          children: (p = M[v].children) && p.slice() || [],
          A: null,
          a: null,
          z: 0,
          m: 0,
          c: 0,
          s: 0,
          t: null,
          i: v
        }).a = p);
    return f.children[0];
  }
  function u(c) {
    var f = c.children, h = c.parent.children, g = c.i ? h[c.i - 1] : null;
    if (f.length) {
      Vh(c);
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
      for (var g = c, M = c, p = f, v = g.parent.children[0], m = g.m, b = M.m, _ = p.m, S = v.m, E; p = Ti(p), g = qi(g), p && g; )
        v = qi(v), M = Ti(M), M.a = c, E = p.z + _ - g.z - m + n(p._, g._), E > 0 && (Qh($h(p, c, h), c, E), m += E, b += E), _ += p.m, m += g.m, S += v.m, b += M.m;
      p && !Ti(M) && (M.t = p, M.m += _ - b), g && !qi(v) && (v.t = g, v.m += m - S, h = c);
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
  }, Fe(a, t);
};
function hc(t, n) {
  return t.parent == n.parent ? 1 : 2;
}
function qi(t) {
  var n = t.children;
  return n.length ? n[0] : t.t;
}
function Ti(t) {
  var n = t.children, e;
  return (e = n.length) ? n[e - 1] : t.t;
}
function Qh(t, n, e) {
  var r = e / (n.i - t.i);
  n.c -= r, n.s += e, t.c += r, n.z += e, n.m += e;
}
function Vh(t) {
  for (var n = 0, e = 0, r = t.children, a = r.length, i; --a >= 0; )
    i = r[a], i.z += n, i.m += n, n += i.s + (e += i.c);
}
function $h(t, n, e) {
  return t.a.parent === n.parent ? t.a : e;
}
d.layout.cluster = function() {
  var t = d.layout.hierarchy().sort(null).value(null), n = hc, e = [1, 1], r = !1;
  function a(i, u) {
    var o = t.call(this, i, u), s = o[0], l, c = 0;
    nn(s, function(p) {
      var v = p.children;
      v && v.length ? (p.x = Wh(v), p.y = Xh(v)) : (p.x = l ? c += n(p, l) : 0, p.y = 0, l = p);
    });
    var f = gc(s), h = pc(s), g = f.x - n(f, h) / 2, M = h.x + n(h, f) / 2;
    return nn(s, r ? function(p) {
      p.x = (p.x - s.x) * e[0], p.y = (s.y - p.y) * e[1];
    } : function(p) {
      p.x = (p.x - g) / (M - g) * e[0], p.y = (1 - (s.y ? p.y / s.y : 1)) * e[1];
    }), o;
  }
  return a.separation = function(i) {
    return arguments.length ? (n = i, a) : n;
  }, a.size = function(i) {
    return arguments.length ? (r = (e = i) == null, a) : r ? null : e;
  }, a.nodeSize = function(i) {
    return arguments.length ? (r = (e = i) != null, a) : r ? e : null;
  }, Fe(a, t);
};
function Xh(t) {
  return 1 + d.max(t, function(n) {
    return n.y;
  });
}
function Wh(t) {
  return t.reduce(function(n, e) {
    return n + e.x;
  }, 0) / t.length;
}
function gc(t) {
  var n = t.children;
  return n && n.length ? gc(n[0]) : t;
}
function pc(t) {
  var n = t.children, e;
  return n && (e = n.length) ? pc(n[e - 1]) : t;
}
d.layout.treemap = function() {
  var t = d.layout.hierarchy(), n = Math.round, e = [1, 1], r = null, a = Li, i = !1, u, o = "squarify", s = 0.5 * (1 + Math.sqrt(5));
  function l(p, v) {
    for (var m = -1, b = p.length, _, S; ++m < b; )
      S = (_ = p[m]).value * (v < 0 ? 0 : v), _.area = isNaN(S) || S <= 0 ? 0 : S;
  }
  function c(p) {
    var v = p.children;
    if (v && v.length) {
      var m = a(p), b = [], _ = v.slice(), S, E = 1 / 0, y, w = o === "slice" ? m.dx : o === "dice" ? m.dy : o === "slice-dice" ? p.depth & 1 ? m.dy : m.dx : Math.min(m.dx, m.dy), k;
      for (l(_, m.dx * m.dy / p.value), b.area = 0; (k = _.length) > 0; )
        b.push(S = _[k - 1]), b.area += S.area, o !== "squarify" || (y = h(b, w)) <= E ? (_.pop(), E = y) : (b.area -= b.pop().area, g(b, w, m, !1), w = Math.min(m.dx, m.dy), b.length = b.area = 0, E = 1 / 0);
      b.length && (g(b, w, m, !0), b.length = b.area = 0), v.forEach(c);
    }
  }
  function f(p) {
    var v = p.children;
    if (v && v.length) {
      var m = a(p), b = v.slice(), _, S = [];
      for (l(b, m.dx * m.dy / p.value), S.area = 0; _ = b.pop(); )
        S.push(_), S.area += _.area, _.z != null && (g(S, _.z ? m.dx : m.dy, m, !b.length), S.length = S.area = 0);
      v.forEach(f);
    }
  }
  function h(p, v) {
    for (var m = p.area, b, _ = 0, S = 1 / 0, E = -1, y = p.length; ++E < y; )
      (b = p[E].area) && (b < S && (S = b), b > _ && (_ = b));
    return m *= m, v *= v, m ? Math.max(v * _ * s / m, m / (v * S * s)) : 1 / 0;
  }
  function g(p, v, m, b) {
    var _ = -1, S = p.length, E = m.x, y = m.y, w = v ? n(p.area / v) : 0, k;
    if (v == m.dx) {
      for ((b || w > m.dy) && (w = m.dy); ++_ < S; )
        k = p[_], k.x = E, k.y = y, k.dy = w, E += k.dx = Math.min(m.x + m.dx - E, w ? n(k.area / w) : 0);
      k.z = !0, k.dx += m.x + m.dx - E, m.y += w, m.dy -= w;
    } else {
      for ((b || w > m.dx) && (w = m.dx); ++_ < S; )
        k = p[_], k.x = E, k.y = y, k.dx = w, y += k.dy = Math.min(m.y + m.dy - y, w ? n(k.area / w) : 0);
      k.z = !1, k.dy += m.y + m.dy - y, m.x += w, m.dx -= w;
    }
  }
  function M(p) {
    var v = u || t(p), m = v[0];
    return m.x = m.y = 0, m.value ? (m.dx = e[0], m.dy = e[1]) : m.dx = m.dy = 0, u && t.revalue(m), l([m], m.dx * m.dy / m.value), (u ? f : c)(m), i && (u = v), v;
  }
  return M.size = function(p) {
    return arguments.length ? (e = p, M) : e;
  }, M.padding = function(p) {
    if (!arguments.length)
      return r;
    function v(_) {
      var S = p.call(M, _, _.depth);
      return S == null ? Li(_) : rs(_, typeof S == "number" ? [S, S, S, S] : S);
    }
    function m(_) {
      return rs(_, p);
    }
    var b;
    return a = (r = p) == null ? Li : (b = typeof p) == "function" ? v : (b === "number" && (p = [p, p, p, p]), m), M;
  }, M.round = function(p) {
    return arguments.length ? (n = p ? Math.round : Number, M) : n != Number;
  }, M.sticky = function(p) {
    return arguments.length ? (i = p, u = null, M) : i;
  }, M.ratio = function(p) {
    return arguments.length ? (s = p, M) : s;
  }, M.mode = function(p) {
    return arguments.length ? (o = p + "", M) : o;
  }, Fe(M, t);
};
function Li(t) {
  return {
    x: t.x,
    y: t.y,
    dx: t.dx,
    dy: t.dy
  };
}
function rs(t, n) {
  var e = t.x + n[3], r = t.y + n[0], a = t.dx - n[1] - n[3], i = t.dy - n[0] - n[2];
  return a < 0 && (e += a / 2, a = 0), i < 0 && (r += i / 2, i = 0), {
    x: e,
    y: r,
    dx: a,
    dy: i
  };
}
d.random = {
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
function de(t) {
  var n = t[0], e = t[t.length - 1];
  return n < e ? [n, e] : [e, n];
}
function gr(t) {
  return t.rangeExtent ? t.rangeExtent() : de(t.range());
}
function Jh(t, n, e, r) {
  var a = e(t[0], t[1]), i = r(n[0], n[1]);
  return function(u) {
    return i(a(u));
  };
}
function Br(t, n) {
  var e = 0, r = t.length - 1, a = t[e], i = t[r], u;
  return i < a && (u = e, e = r, r = u, u = a, a = i, i = u), t[e] = n.floor(a), t[r] = n.ceil(i), t;
}
function is(t) {
  return t ? {
    floor: function(n) {
      return Math.floor(n / t) * t;
    },
    ceil: function(n) {
      return Math.ceil(n / t) * t;
    }
  } : Kh;
}
var Kh = {
  floor: ht,
  ceil: ht
};
function t1(t, n, e, r) {
  var a = [], i = [], u = 0, o = Math.min(t.length, n.length) - 1;
  for (t[o] < t[0] && (t = t.slice().reverse(), n = n.slice().reverse()); ++u <= o; )
    a.push(e(t[u - 1], t[u])), i.push(r(n[u - 1], n[u]));
  return function(s) {
    var l = d.bisect(t, s, 1, o) - 1;
    return i[l](a[l](s));
  };
}
d.scale.linear = function() {
  return dc([0, 1], [0, 1], ne, !1);
};
function dc(t, n, e, r) {
  var a, i;
  function u() {
    var s = Math.min(t.length, n.length) > 2 ? t1 : Jh, l = r ? yh : _h;
    return a = s(t, n, l, e), i = s(n, t, l, ne), o;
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
    return o.range(s).interpolate(ac);
  }, o.clamp = function(s) {
    return arguments.length ? (r = s, u()) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (e = s, u()) : e;
  }, o.ticks = function(s) {
    return Ao(t, s);
  }, o.tickFormat = function(s, l) {
    return zo(t, s, l);
  }, o.nice = function(s) {
    return Mc(t, s), u();
  }, o.copy = function() {
    return dc(t, n, e, r);
  }, u();
}
function No(t, n) {
  return d.rebind(t, n, "range", "rangeRound", "interpolate", "clamp");
}
function Mc(t, n) {
  return Br(t, is(Me(t, n)[2])), Br(t, is(Me(t, n)[2])), t;
}
function Me(t, n) {
  n == null && (n = 10);
  var e = de(t), r = e[1] - e[0], a = Math.pow(10, Math.floor(Math.log(r / n) / Math.LN10)), i = n / r * a;
  return i <= 0.15 ? a *= 10 : i <= 0.35 ? a *= 5 : i <= 0.75 && (a *= 2), e[0] = Math.ceil(e[0] / a) * a, e[1] = Math.floor(e[1] / a) * a + a * 0.5, e[2] = a, e;
}
function Ao(t, n) {
  return d.range.apply(d, Me(t, n));
}
function zo(t, n, e) {
  var r = Me(t, n);
  if (e) {
    var a = Dl.exec(e);
    if (a.shift(), a[8] === "s") {
      var i = d.formatPrefix(Math.max(V(r[0]), V(r[1])));
      return a[7] || (a[7] = "." + Hr(i.scale(r[2]))), a[8] = "f", e = d.format(a.join("")), function(u) {
        return e(i.scale(u)) + i.symbol;
      };
    }
    a[7] || (a[7] = "." + e1(a[8], r)), e = a.join("");
  } else
    e = ",." + Hr(r[2]) + "f";
  return d.format(e);
}
var n1 = {
  s: 1,
  g: 1,
  p: 1,
  r: 1,
  e: 1
};
function Hr(t) {
  return -Math.floor(Math.log(t) / Math.LN10 + 0.01);
}
function e1(t, n) {
  var e = Hr(n[2]);
  return t in n1 ? Math.abs(e - Hr(Math.max(V(n[0]), V(n[1])))) + +(t !== "e") : e - (t === "%") * 2;
}
d.scale.log = function() {
  return vc(d.scale.linear().domain([0, 1]), 10, !0, [1, 10]);
};
function vc(t, n, e, r) {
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
    var o = Br(r.map(a), e ? Math : r1);
    return t.domain(o), r = o.map(i), u;
  }, u.ticks = function() {
    var o = de(r), s = [], l = o[0], c = o[1], f = Math.floor(a(l)), h = Math.ceil(a(c)), g = n % 1 ? 2 : n;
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
      return as;
    arguments.length < 2 ? s = as : typeof s != "function" && (s = d.format(s));
    var l = Math.max(1, n * o / u.ticks().length);
    return function(c) {
      var f = c / i(Math.round(a(c)));
      return f * n < n - 0.5 && (f *= n), f <= l ? s(c) : "";
    };
  }, u.copy = function() {
    return vc(t.copy(), n, e, r);
  }, No(u, t);
}
var as = d.format(".0e"), r1 = {
  floor: function(t) {
    return -Math.ceil(-t);
  },
  ceil: function(t) {
    return -Math.floor(-t);
  }
};
d.scale.pow = function() {
  return mc(d.scale.linear(), 1, [0, 1]);
};
function mc(t, n, e) {
  var r = Ke(n), a = Ke(1 / n);
  function i(u) {
    return t(r(u));
  }
  return i.invert = function(u) {
    return a(t.invert(u));
  }, i.domain = function(u) {
    return arguments.length ? (t.domain((e = u.map(Number)).map(r)), i) : e;
  }, i.ticks = function(u) {
    return Ao(e, u);
  }, i.tickFormat = function(u, o) {
    return zo(e, u, o);
  }, i.nice = function(u) {
    return i.domain(Mc(e, u));
  }, i.exponent = function(u) {
    return arguments.length ? (r = Ke(n = u), a = Ke(1 / n), t.domain(e.map(r)), i) : n;
  }, i.copy = function() {
    return mc(t.copy(), n, e);
  }, No(i, t);
}
function Ke(t) {
  return function(n) {
    return n < 0 ? -Math.pow(-n, t) : Math.pow(n, t);
  };
}
d.scale.sqrt = function() {
  return d.scale.pow().exponent(0.5);
};
d.scale.ordinal = function() {
  return _c([], {
    t: "range",
    a: [[]]
  });
};
function _c(t, n) {
  var e, r, a;
  function i(o) {
    return r[((e.get(o) || (n.t === "range" ? e.set(o, t.push(o)) : NaN)) - 1) % r.length];
  }
  function u(o, s) {
    return d.range(t.length).map(function(l) {
      return o + s * l;
    });
  }
  return i.domain = function(o) {
    if (!arguments.length)
      return t;
    t = [], e = new pn();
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
    return de(n.a[0]);
  }, i.copy = function() {
    return _c(t, n);
  }, i.domain(t);
}
d.scale.category10 = function() {
  return d.scale.ordinal().range(i1);
};
d.scale.category20 = function() {
  return d.scale.ordinal().range(a1);
};
d.scale.category20b = function() {
  return d.scale.ordinal().range(o1);
};
d.scale.category20c = function() {
  return d.scale.ordinal().range(u1);
};
var i1 = [2062260, 16744206, 2924588, 14034728, 9725885, 9197131, 14907330, 8355711, 12369186, 1556175].map(ei), a1 = [2062260, 11454440, 16744206, 16759672, 2924588, 10018698, 14034728, 16750742, 9725885, 12955861, 9197131, 12885140, 14907330, 16234194, 8355711, 13092807, 12369186, 14408589, 1556175, 10410725].map(ei), o1 = [3750777, 5395619, 7040719, 10264286, 6519097, 9216594, 11915115, 13556636, 9202993, 12426809, 15186514, 15190932, 8666169, 11356490, 14049643, 15177372, 8077683, 10834324, 13528509, 14589654].map(ei), u1 = [3244733, 7057110, 10406625, 13032431, 15095053, 16616764, 16625259, 16634018, 3253076, 7652470, 10607003, 13101504, 7695281, 10394312, 12369372, 14342891, 6513507, 9868950, 12434877, 14277081].map(ei);
d.scale.quantile = function() {
  return yc([], []);
};
function yc(t, n) {
  var e;
  function r() {
    var i = 0, u = n.length;
    for (e = []; ++i < u; )
      e[i - 1] = d.quantile(t, i / u);
    return a;
  }
  function a(i) {
    if (!isNaN(i = +i))
      return n[d.bisect(e, i)];
  }
  return a.domain = function(i) {
    return arguments.length ? (t = i.map(Vn).filter(gn).sort(ye), r()) : t;
  }, a.range = function(i) {
    return arguments.length ? (n = i, r()) : n;
  }, a.quantiles = function() {
    return e;
  }, a.invertExtent = function(i) {
    return i = n.indexOf(i), i < 0 ? [NaN, NaN] : [i > 0 ? e[i - 1] : t[0], i < e.length ? e[i] : t[t.length - 1]];
  }, a.copy = function() {
    return yc(t, n);
  }, r();
}
d.scale.quantize = function() {
  return wc(0, 1, [0, 1]);
};
function wc(t, n, e) {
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
    return wc(t, n, e);
  }, u();
}
d.scale.threshold = function() {
  return bc([0.5], [0, 1]);
};
function bc(t, n) {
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
    return bc(t, n);
  }, e;
}
d.scale.identity = function() {
  return Sc([0, 1]);
};
function Sc(t) {
  function n(e) {
    return +e;
  }
  return n.invert = n, n.domain = n.range = function(e) {
    return arguments.length ? (t = e.map(n), n) : t;
  }, n.ticks = function(e) {
    return Ao(t, e);
  }, n.tickFormat = function(e, r) {
    return zo(t, e, r);
  }, n.copy = function() {
    return Sc(t);
  }, n;
}
d.svg = {};
function s1() {
  return 0;
}
d.svg.arc = function() {
  var t = l1, n = c1, e = s1, r = tr, a = kc, i = xc, u = f1;
  function o() {
    var l = Math.max(0, +t.apply(this, arguments)), c = Math.max(0, +n.apply(this, arguments)), f = a.apply(this, arguments) - st, h = i.apply(this, arguments) - st, g = Math.abs(h - f), M = f > h ? 0 : 1;
    if (c < l && (p = c, c = l, l = p), g >= Yf)
      return s(c, M) + (l ? s(l, 1 - M) : "") + "Z";
    var p, v, m, b, _ = 0, S = 0, E, y, w, k, N, L, A, C, R = [];
    if ((b = (+u.apply(this, arguments) || 0) / 2) && (m = r === tr ? Math.sqrt(l * l + c * c) : +r.apply(this, arguments), M || (S *= -1), c && (S = An(m / c * Math.sin(b))), l && (_ = An(m / l * Math.sin(b)))), c) {
      E = c * Math.cos(f + S), y = c * Math.sin(f + S), w = c * Math.cos(h - S), k = c * Math.sin(h - S);
      var z = Math.abs(h - f - 2 * S) <= $ ? 0 : 1;
      if (S && nr(E, y, w, k) === M ^ z) {
        var q = (f + h) / 2;
        E = c * Math.cos(q), y = c * Math.sin(q), w = k = null;
      }
    } else
      E = y = 0;
    if (l) {
      N = l * Math.cos(h - _), L = l * Math.sin(h - _), A = l * Math.cos(f + _), C = l * Math.sin(f + _);
      var D = Math.abs(f - h + 2 * _) <= $ ? 0 : 1;
      if (_ && nr(N, L, A, C) === 1 - M ^ D) {
        var T = (f + h) / 2;
        N = l * Math.cos(T), L = l * Math.sin(T), A = C = null;
      }
    } else
      N = L = 0;
    if (g > j && (p = Math.min(Math.abs(c - l) / 2, +e.apply(this, arguments))) > 1e-3) {
      v = l < c ^ M ? 0 : 1;
      var I = p, U = p;
      if (g < $) {
        var H = A == null ? [N, L] : w == null ? [E, y] : ea([E, y], [A, C], [w, k], [N, L]), Y = E - H[0], nt = y - H[1], rt = w - H[0], yt = k - H[1], Et = 1 / Math.sin(Math.acos((Y * rt + nt * yt) / (Math.sqrt(Y * Y + nt * nt) * Math.sqrt(rt * rt + yt * yt))) / 2), wt = Math.sqrt(H[0] * H[0] + H[1] * H[1]);
        U = Math.min(p, (l - wt) / (Et - 1)), I = Math.min(p, (c - wt) / (Et + 1));
      }
      if (w != null) {
        var At = er(A == null ? [N, L] : [A, C], [E, y], c, I, M), Mt = er([w, k], [N, L], c, I, M);
        p === I ? R.push("M", At[0], "A", I, ",", I, " 0 0,", v, " ", At[1], "A", c, ",", c, " 0 ", 1 - M ^ nr(At[1][0], At[1][1], Mt[1][0], Mt[1][1]), ",", M, " ", Mt[1], "A", I, ",", I, " 0 0,", v, " ", Mt[0]) : R.push("M", At[0], "A", I, ",", I, " 0 1,", v, " ", Mt[0]);
      } else
        R.push("M", E, ",", y);
      if (A != null) {
        var zt = er([E, y], [A, C], l, -U, M), Fn = er([N, L], w == null ? [E, y] : [w, k], l, -U, M);
        p === U ? R.push("L", Fn[0], "A", U, ",", U, " 0 0,", v, " ", Fn[1], "A", l, ",", l, " 0 ", M ^ nr(Fn[1][0], Fn[1][1], zt[1][0], zt[1][1]), ",", 1 - M, " ", zt[1], "A", U, ",", U, " 0 0,", v, " ", zt[0]) : R.push("L", Fn[0], "A", U, ",", U, " 0 0,", v, " ", zt[0]);
      } else
        R.push("L", N, ",", L);
    } else
      R.push("M", E, ",", y), w != null && R.push("A", c, ",", c, " 0 ", z, ",", M, " ", w, ",", k), R.push("L", N, ",", L), A != null && R.push("A", l, ",", l, " 0 ", D, ",", 1 - M, " ", A, ",", C);
    return R.push("Z"), R.join("");
  }
  function s(l, c) {
    return "M0," + l + "A" + l + "," + l + " 0 1," + c + " 0," + -l + "A" + l + "," + l + " 0 1," + c + " 0," + l;
  }
  return o.innerRadius = function(l) {
    return arguments.length ? (t = it(l), o) : t;
  }, o.outerRadius = function(l) {
    return arguments.length ? (n = it(l), o) : n;
  }, o.cornerRadius = function(l) {
    return arguments.length ? (e = it(l), o) : e;
  }, o.padRadius = function(l) {
    return arguments.length ? (r = l == tr ? tr : it(l), o) : r;
  }, o.startAngle = function(l) {
    return arguments.length ? (a = it(l), o) : a;
  }, o.endAngle = function(l) {
    return arguments.length ? (i = it(l), o) : i;
  }, o.padAngle = function(l) {
    return arguments.length ? (u = it(l), o) : u;
  }, o.centroid = function() {
    var l = (+t.apply(this, arguments) + +n.apply(this, arguments)) / 2, c = (+a.apply(this, arguments) + +i.apply(this, arguments)) / 2 - st;
    return [Math.cos(c) * l, Math.sin(c) * l];
  }, o;
};
var tr = "auto";
function l1(t) {
  return t.innerRadius;
}
function c1(t) {
  return t.outerRadius;
}
function kc(t) {
  return t.startAngle;
}
function xc(t) {
  return t.endAngle;
}
function f1(t) {
  return t && t.padAngle;
}
function nr(t, n, e, r) {
  return (t - e) * n - (n - r) * t > 0 ? 0 : 1;
}
function er(t, n, e, r, a) {
  var i = t[0] - n[0], u = t[1] - n[1], o = (a ? r : -r) / Math.sqrt(i * i + u * u), s = o * u, l = -o * i, c = t[0] + s, f = t[1] + l, h = n[0] + s, g = n[1] + l, M = (c + h) / 2, p = (f + g) / 2, v = h - c, m = g - f, b = v * v + m * m, _ = e - r, S = c * g - h * f, E = (m < 0 ? -1 : 1) * Math.sqrt(Math.max(0, _ * _ * b - S * S)), y = (S * m - v * E) / b, w = (-S * v - m * E) / b, k = (S * m + v * E) / b, N = (-S * v + m * E) / b, L = y - M, A = w - p, C = k - M, R = N - p;
  return L * L + A * A > C * C + R * R && (y = k, w = N), [[y - s, w - l], [y * e / _, w * e / _]];
}
function Ec(t) {
  var n = ge, e = Oe, r = Re, a = Xt, i = a.key, u = 0.7;
  function o(s) {
    var l = [], c = [], f = -1, h = s.length, g, M = it(n), p = it(e);
    function v() {
      l.push("M", a(t(c), u));
    }
    for (; ++f < h; )
      r.call(this, g = s[f], f) ? c.push([+M.call(this, g, f), +p.call(this, g, f)]) : c.length && (v(), c = []);
    return c.length && v(), l.length ? l.join("") : null;
  }
  return o.x = function(s) {
    return arguments.length ? (n = s, o) : n;
  }, o.y = function(s) {
    return arguments.length ? (e = s, o) : e;
  }, o.defined = function(s) {
    return arguments.length ? (r = s, o) : r;
  }, o.interpolate = function(s) {
    return arguments.length ? (typeof s == "function" ? i = a = s : i = (a = qo.get(s) || Xt).key, o) : i;
  }, o.tension = function(s) {
    return arguments.length ? (u = s, o) : u;
  }, o;
}
d.svg.line = function() {
  return Ec(ht);
};
var qo = d.map({
  linear: Xt,
  "linear-closed": Pc,
  step: h1,
  "step-before": To,
  "step-after": Lo,
  basis: Nc,
  "basis-open": M1,
  "basis-closed": v1,
  bundle: m1,
  cardinal: d1,
  "cardinal-open": g1,
  "cardinal-closed": p1,
  monotone: w1
});
qo.forEach(function(t, n) {
  n.key = t, n.closed = /-closed$/.test(t);
});
function Xt(t) {
  return t.length > 1 ? t.join("L") : t + "Z";
}
function Pc(t) {
  return t.join("L") + "Z";
}
function h1(t) {
  for (var n = 0, e = t.length, r = t[0], a = [r[0], ",", r[1]]; ++n < e; )
    a.push("H", (r[0] + (r = t[n])[0]) / 2, "V", r[1]);
  return e > 1 && a.push("H", r[0]), a.join("");
}
function To(t) {
  for (var n = 0, e = t.length, r = t[0], a = [r[0], ",", r[1]]; ++n < e; )
    a.push("V", (r = t[n])[1], "H", r[0]);
  return a.join("");
}
function Lo(t) {
  for (var n = 0, e = t.length, r = t[0], a = [r[0], ",", r[1]]; ++n < e; )
    a.push("H", (r = t[n])[0], "V", r[1]);
  return a.join("");
}
function g1(t, n) {
  return t.length < 4 ? Xt(t) : t[1] + ui(t.slice(1, -1), Co(t, n));
}
function p1(t, n) {
  return t.length < 3 ? Pc(t) : t[0] + ui((t.push(t[0]), t), Co([t[t.length - 2]].concat(t, [t[1]]), n));
}
function d1(t, n) {
  return t.length < 3 ? Xt(t) : t[0] + ui(t, Co(t, n));
}
function ui(t, n) {
  if (n.length < 1 || t.length != n.length && t.length != n.length + 2)
    return Xt(t);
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
function Co(t, n) {
  for (var e = [], r = (1 - n) / 2, a, i = t[0], u = t[1], o = 1, s = t.length; ++o < s; )
    a = i, i = u, u = t[o], e.push([r * (u[0] - a[0]), r * (u[1] - a[1])]);
  return e;
}
function Nc(t) {
  if (t.length < 3)
    return Xt(t);
  var n = 1, e = t.length, r = t[0], a = r[0], i = r[1], u = [a, a, a, (r = t[1])[0]], o = [i, i, i, r[1]], s = [a, ",", i, "L", Gt(Tn, u), ",", Gt(Tn, o)];
  for (t.push(t[e - 1]); ++n <= e; )
    r = t[n], u.shift(), u.push(r[0]), o.shift(), o.push(r[1]), Do(s, u, o);
  return t.pop(), s.push("L", r), s.join("");
}
function M1(t) {
  if (t.length < 4)
    return Xt(t);
  for (var n = [], e = -1, r = t.length, a, i = [0], u = [0]; ++e < 3; )
    a = t[e], i.push(a[0]), u.push(a[1]);
  for (n.push(Gt(Tn, i) + "," + Gt(Tn, u)), --e; ++e < r; )
    a = t[e], i.shift(), i.push(a[0]), u.shift(), u.push(a[1]), Do(n, i, u);
  return n.join("");
}
function v1(t) {
  for (var n, e = -1, r = t.length, a = r + 4, i, u = [], o = []; ++e < 4; )
    i = t[e % r], u.push(i[0]), o.push(i[1]);
  for (n = [Gt(Tn, u), ",", Gt(Tn, o)], --e; ++e < a; )
    i = t[e % r], u.shift(), u.push(i[0]), o.shift(), o.push(i[1]), Do(n, u, o);
  return n.join("");
}
function m1(t, n) {
  var e = t.length - 1;
  if (e)
    for (var r = t[0][0], a = t[0][1], i = t[e][0] - r, u = t[e][1] - a, o = -1, s, l; ++o <= e; )
      s = t[o], l = o / e, s[0] = n * s[0] + (1 - n) * (r + l * i), s[1] = n * s[1] + (1 - n) * (a + l * u);
  return Nc(t);
}
function Gt(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2] + t[3] * n[3];
}
var os = [0, 2 / 3, 1 / 3, 0], us = [0, 1 / 3, 2 / 3, 0], Tn = [0, 1 / 6, 2 / 3, 1 / 6];
function Do(t, n, e) {
  t.push("C", Gt(os, n), ",", Gt(os, e), ",", Gt(us, n), ",", Gt(us, e), ",", Gt(Tn, n), ",", Gt(Tn, e));
}
function sa(t, n) {
  return (n[1] - t[1]) / (n[0] - t[0]);
}
function _1(t) {
  for (var n = 0, e = t.length - 1, r = [], a = t[0], i = t[1], u = r[0] = sa(a, i); ++n < e; )
    r[n] = (u + (u = sa(a = i, i = t[n + 1]))) / 2;
  return r[n] = u, r;
}
function y1(t) {
  for (var n = [], e, r, a, i, u = _1(t), o = -1, s = t.length - 1; ++o < s; )
    e = sa(t[o], t[o + 1]), V(e) < j ? u[o] = u[o + 1] = 0 : (r = u[o] / e, a = u[o + 1] / e, i = r * r + a * a, i > 9 && (i = e * 3 / Math.sqrt(i), u[o] = i * r, u[o + 1] = i * a));
  for (o = -1; ++o <= s; )
    i = (t[Math.min(s, o + 1)][0] - t[Math.max(0, o - 1)][0]) / (6 * (1 + u[o] * u[o])), n.push([i || 0, u[o] * i || 0]);
  return n;
}
function w1(t) {
  return t.length < 3 ? Xt(t) : t[0] + ui(t, y1(t));
}
d.svg.line.radial = function() {
  var t = Ec(Ac);
  return t.radius = t.x, delete t.x, t.angle = t.y, delete t.y, t;
};
function Ac(t) {
  for (var n, e = -1, r = t.length, a, i; ++e < r; )
    n = t[e], a = n[0], i = n[1] - st, n[0] = a * Math.cos(i), n[1] = a * Math.sin(i);
  return t;
}
function zc(t) {
  var n = ge, e = ge, r = 0, a = Oe, i = Re, u = Xt, o = u.key, s = u, l = "L", c = 0.7;
  function f(h) {
    var g = [], M = [], p = [], v = -1, m = h.length, b, _ = it(n), S = it(r), E = n === e ? function() {
      return w;
    } : it(e), y = r === a ? function() {
      return k;
    } : it(a), w, k;
    function N() {
      g.push("M", u(t(p), c), l, s(t(M.reverse()), c), "Z");
    }
    for (; ++v < m; )
      i.call(this, b = h[v], v) ? (M.push([w = +_.call(this, b, v), k = +S.call(this, b, v)]), p.push([+E.call(this, b, v), +y.call(this, b, v)])) : M.length && (N(), M = [], p = []);
    return M.length && N(), g.length ? g.join("") : null;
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
    return arguments.length ? (typeof h == "function" ? o = u = h : o = (u = qo.get(h) || Xt).key, s = u.reverse || u, l = u.closed ? "M" : "L", f) : o;
  }, f.tension = function(h) {
    return arguments.length ? (c = h, f) : c;
  }, f;
}
To.reverse = Lo;
Lo.reverse = To;
d.svg.area = function() {
  return zc(ht);
};
d.svg.area.radial = function() {
  var t = zc(Ac);
  return t.radius = t.x, delete t.x, t.innerRadius = t.x0, delete t.x0, t.outerRadius = t.x1, delete t.x1, t.angle = t.y, delete t.y, t.startAngle = t.y0, delete t.y0, t.endAngle = t.y1, delete t.y1, t;
};
d.svg.chord = function() {
  var t = xo, n = Eo, e = b1, r = kc, a = xc;
  function i(c, f) {
    var h = u(this, t, c, f), g = u(this, n, c, f);
    return "M" + h.p0 + s(h.r, h.p1, h.a1 - h.a0) + (o(h, g) ? l(h.r, h.p1, h.r, h.p0) : l(h.r, h.p1, g.r, g.p0) + s(g.r, g.p1, g.a1 - g.a0) + l(g.r, g.p1, h.r, h.p0)) + "Z";
  }
  function u(c, f, h, g) {
    var M = f.call(c, h, g), p = e.call(c, M, g), v = r.call(c, M, g) - st, m = a.call(c, M, g) - st;
    return {
      r: p,
      a0: v,
      a1: m,
      p0: [p * Math.cos(v), p * Math.sin(v)],
      p1: [p * Math.cos(m), p * Math.sin(m)]
    };
  }
  function o(c, f) {
    return c.a0 == f.a0 && c.a1 == f.a1;
  }
  function s(c, f, h) {
    return "A" + c + "," + c + " 0 " + +(h > $) + ",1 " + f;
  }
  function l(c, f, h, g) {
    return "Q 0,0 " + g;
  }
  return i.radius = function(c) {
    return arguments.length ? (e = it(c), i) : e;
  }, i.source = function(c) {
    return arguments.length ? (t = it(c), i) : t;
  }, i.target = function(c) {
    return arguments.length ? (n = it(c), i) : n;
  }, i.startAngle = function(c) {
    return arguments.length ? (r = it(c), i) : r;
  }, i.endAngle = function(c) {
    return arguments.length ? (a = it(c), i) : a;
  }, i;
};
function b1(t) {
  return t.radius;
}
d.svg.diagonal = function() {
  var t = xo, n = Eo, e = qc;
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
    return arguments.length ? (t = it(a), r) : t;
  }, r.target = function(a) {
    return arguments.length ? (n = it(a), r) : n;
  }, r.projection = function(a) {
    return arguments.length ? (e = a, r) : e;
  }, r;
};
function qc(t) {
  return [t.x, t.y];
}
d.svg.diagonal.radial = function() {
  var t = d.svg.diagonal(), n = qc, e = t.projection;
  return t.projection = function(r) {
    return arguments.length ? e(S1(n = r)) : n;
  }, t;
};
function S1(t) {
  return function() {
    var n = t.apply(this, arguments), e = n[0], r = n[1] - st;
    return [e * Math.cos(r), e * Math.sin(r)];
  };
}
d.svg.symbol = function() {
  var t = x1, n = k1;
  function e(r, a) {
    return (Lc.get(t.call(this, r, a)) || Tc)(n.call(this, r, a));
  }
  return e.type = function(r) {
    return arguments.length ? (t = it(r), e) : t;
  }, e.size = function(r) {
    return arguments.length ? (n = it(r), e) : n;
  }, e;
};
function k1() {
  return 64;
}
function x1() {
  return "circle";
}
function Tc(t) {
  var n = Math.sqrt(t / $);
  return "M0," + n + "A" + n + "," + n + " 0 1,1 0," + -n + "A" + n + "," + n + " 0 1,1 0," + n + "Z";
}
var Lc = d.map({
  circle: Tc,
  cross: function(t) {
    var n = Math.sqrt(t / 5) / 2;
    return "M" + -3 * n + "," + -n + "H" + -n + "V" + -3 * n + "H" + n + "V" + -n + "H" + 3 * n + "V" + n + "H" + n + "V" + 3 * n + "H" + -n + "V" + n + "H" + -3 * n + "Z";
  },
  diamond: function(t) {
    var n = Math.sqrt(t / (2 * ss)), e = n * ss;
    return "M0," + -n + "L" + e + ",0 0," + n + " " + -e + ",0Z";
  },
  square: function(t) {
    var n = Math.sqrt(t) / 2;
    return "M" + -n + "," + -n + "L" + n + "," + -n + " " + n + "," + n + " " + -n + "," + n + "Z";
  },
  "triangle-down": function(t) {
    var n = Math.sqrt(t / rr), e = n * rr / 2;
    return "M0," + e + "L" + n + "," + -e + " " + -n + "," + -e + "Z";
  },
  "triangle-up": function(t) {
    var n = Math.sqrt(t / rr), e = n * rr / 2;
    return "M0," + -e + "L" + n + "," + e + " " + -n + "," + e + "Z";
  }
});
d.svg.symbolTypes = Lc.keys();
var rr = Math.sqrt(3), ss = Math.tan(30 * Q);
et.transition = function(t) {
  for (var n = Yn || ++Dc, e = Io(t), r = [], a, i, u = dr || {
    time: Date.now(),
    ease: eh,
    delay: 0,
    duration: 250
  }, o = -1, s = this.length; ++o < s; ) {
    r.push(a = []);
    for (var l = this[o], c = -1, f = l.length; ++c < f; )
      (i = l[c]) && si(i, c, e, n, u), a.push(i);
  }
  return je(r, e, n);
};
et.interrupt = function(t) {
  return this.each(t == null ? pr : Cc(Io(t)));
};
var pr = Cc(Io());
function Cc(t) {
  return function() {
    var n, e, r;
    (n = this[t]) && (r = n[e = n.active]) && (r.timer.c = null, r.timer.t = NaN, --n.count ? delete n[e] : delete this[t], n.active += 0.5, r.event && r.event.interrupt.call(this, this.__data__, r.index));
  };
}
function je(t, n, e) {
  return ti(t, ft), t.namespace = n, t.id = e, t;
}
var ft = [], Dc = 0, Yn, dr;
ft.call = et.call;
ft.empty = et.empty;
ft.node = et.node;
ft.size = et.size;
d.transition = function(t, n) {
  return t && t.transition ? Yn ? t.transition(n) : t : d.selection().transition(t);
};
d.transition.prototype = ft;
ft.select = function(t) {
  var n = this.id, e = this.namespace, r = [], a, i, u;
  t = fo(t);
  for (var o = -1, s = this.length; ++o < s; ) {
    r.push(a = []);
    for (var l = this[o], c = -1, f = l.length; ++c < f; )
      (u = l[c]) && (i = t.call(u, u.__data__, c, o)) ? ("__data__" in u && (i.__data__ = u.__data__), si(i, c, e, n, u[e][n]), a.push(i)) : a.push(null);
  }
  return je(r, e, n);
};
ft.selectAll = function(t) {
  var n = this.id, e = this.namespace, r = [], a, i, u, o, s;
  t = dl(t);
  for (var l = -1, c = this.length; ++l < c; )
    for (var f = this[l], h = -1, g = f.length; ++h < g; )
      if (u = f[h]) {
        s = u[e][n], i = t.call(u, u.__data__, h, l), r.push(a = []);
        for (var M = -1, p = i.length; ++M < p; )
          (o = i[M]) && si(o, M, e, n, s), a.push(o);
      }
  return je(r, e, n);
};
ft.filter = function(t) {
  var n = [], e, r, a;
  typeof t != "function" && (t = _l(t));
  for (var i = 0, u = this.length; i < u; i++) {
    n.push(e = []);
    for (var r = this[i], o = 0, s = r.length; o < s; o++)
      (a = r[o]) && t.call(a, a.__data__, o, i) && e.push(a);
  }
  return je(n, this.namespace, this.id);
};
ft.tween = function(t, n) {
  var e = this.id, r = this.namespace;
  return arguments.length < 2 ? this.node()[r][e].tween.get(t) : dn(this, n == null ? function(a) {
    a[r][e].tween.remove(t);
  } : function(a) {
    a[r][e].tween.set(t, n);
  });
};
function Ro(t, n, e, r) {
  var a = t.id, i = t.namespace;
  return dn(t, typeof e == "function" ? function(u, o, s) {
    u[i][a].tween.set(n, r(e.call(u, u.__data__, o, s)));
  } : (e = r(e), function(u) {
    u[i][a].tween.set(n, e);
  }));
}
ft.attr = function(t, n) {
  if (arguments.length < 2) {
    for (n in t)
      this.attr(n, t[n]);
    return this;
  }
  var e = t == "transform" ? sc : ne, r = d.ns.qualify(t);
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
  return Ro(this, "attr." + t, n, r.local ? o : u);
};
ft.attrTween = function(t, n) {
  var e = d.ns.qualify(t);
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
ft.style = function(t, n, e) {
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
      var o = Rn(this).getComputedStyle(this, null).getPropertyValue(t), s;
      return o !== u && (s = ne(o, u), function(l) {
        this.style.setProperty(t, s(l), e);
      });
    });
  }
  return Ro(this, "style." + t, n, i);
};
ft.styleTween = function(t, n, e) {
  arguments.length < 3 && (e = "");
  function r(a, i) {
    var u = n.call(this, a, i, Rn(this).getComputedStyle(this, null).getPropertyValue(t));
    return u && function(o) {
      this.style.setProperty(t, u(o), e);
    };
  }
  return this.tween("style." + t, r);
};
ft.text = function(t) {
  return Ro(this, "text", t, E1);
};
function E1(t) {
  return t == null && (t = ""), function() {
    this.textContent = t;
  };
}
ft.remove = function() {
  var t = this.namespace;
  return this.each("end.transition", function() {
    var n;
    this[t].count < 2 && (n = this.parentNode) && n.removeChild(this);
  });
};
ft.ease = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].ease : (typeof t != "function" && (t = d.ease.apply(d, arguments)), dn(this, function(r) {
    r[e][n].ease = t;
  }));
};
ft.delay = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].delay : dn(this, typeof t == "function" ? function(r, a, i) {
    r[e][n].delay = +t.call(r, r.__data__, a, i);
  } : (t = +t, function(r) {
    r[e][n].delay = t;
  }));
};
ft.duration = function(t) {
  var n = this.id, e = this.namespace;
  return arguments.length < 1 ? this.node()[e][n].duration : dn(this, typeof t == "function" ? function(r, a, i) {
    r[e][n].duration = Math.max(1, t.call(r, r.__data__, a, i));
  } : (t = Math.max(1, t), function(r) {
    r[e][n].duration = t;
  }));
};
ft.each = function(t, n) {
  var e = this.id, r = this.namespace;
  if (arguments.length < 2) {
    var a = dr, i = Yn;
    try {
      Yn = e, dn(this, function(u, o, s) {
        dr = u[r][e], t.call(u, u.__data__, o, s);
      });
    } finally {
      dr = a, Yn = i;
    }
  } else
    dn(this, function(u) {
      var o = u[r][e];
      (o.event || (o.event = d.dispatch("start", "end", "interrupt"))).on(t, n);
    });
  return this;
};
ft.transition = function() {
  for (var t = this.id, n = ++Dc, e = this.namespace, r = [], a, i, u, o, s = 0, l = this.length; s < l; s++) {
    r.push(a = []);
    for (var i = this[s], c = 0, f = i.length; c < f; c++)
      (u = i[c]) && (o = u[e][t], si(u, c, e, n, {
        time: o.time,
        ease: o.ease,
        delay: o.delay + o.duration,
        duration: o.duration
      })), a.push(u);
  }
  return je(r, e, n);
};
function Io(t) {
  return t == null ? "__transition__" : "__transition_" + t + "__";
}
function si(t, n, e, r, a) {
  var i = t[e] || (t[e] = {
    active: 0,
    count: 0
  }), u = i[r], o, s, l, c, f;
  function h(p) {
    var v = u.delay;
    if (s.t = v + o, v <= p)
      return g(p - v);
    s.c = g;
  }
  function g(p) {
    var v = i.active, m = i[v];
    m && (m.timer.c = null, m.timer.t = NaN, --i.count, delete i[v], m.event && m.event.interrupt.call(t, t.__data__, m.index));
    for (var b in i)
      if (+b < r) {
        var _ = i[b];
        _.timer.c = null, _.timer.t = NaN, --i.count, delete i[b];
      }
    s.c = M, Ar(function() {
      return s.c && M(p || 1) && (s.c = null, s.t = NaN), 1;
    }, 0, o), i.active = r, u.event && u.event.start.call(t, t.__data__, n), f = [], u.tween.forEach(function(S, E) {
      (E = E.call(t, t.__data__, n)) && f.push(E);
    }), c = u.ease, l = u.duration;
  }
  function M(p) {
    for (var v = p / l, m = c(v), b = f.length; b > 0; )
      f[--b].call(t, m);
    if (v >= 1)
      return u.event && u.event.end.call(t, t.__data__, n), --i.count ? delete i[r] : delete t[e], 1;
  }
  u || (o = a.time, s = Ar(h, 0, o), u = i[r] = {
    tween: new pn(),
    time: o,
    timer: s,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    index: n
  }, a = null, ++i.count);
}
d.svg.axis = function() {
  var t = d.scale.linear(), n = ls, e = 6, r = 6, a = 3, i = [10], u = null, o;
  function s(l) {
    l.each(function() {
      var c = d.select(this), f = this.__chart__ || t, h = this.__chart__ = t.copy(), g = u ?? (h.ticks ? h.ticks.apply(h, i) : h.domain()), M = o ?? (h.tickFormat ? h.tickFormat.apply(h, i) : ht), p = c.selectAll(".tick").data(g, h), v = p.enter().insert("g", ".domain").attr("class", "tick").style("opacity", j), m = d.transition(p.exit()).style("opacity", j).remove(), b = d.transition(p.order()).style("opacity", 1), _ = Math.max(e, 0) + a, S, E = gr(h), y = c.selectAll(".domain").data([0]), w = (y.enter().append("path").attr("class", "domain"), d.transition(y));
      v.append("line"), v.append("text");
      var k = v.select("line"), N = b.select("line"), L = p.select("text").text(M), A = v.select("text"), C = b.select("text"), R = n === "top" || n === "left" ? -1 : 1, z, q, D, T;
      if (n === "bottom" || n === "top" ? (S = N1, z = "x", D = "y", q = "x2", T = "y2", L.attr("dy", R < 0 ? "0em" : ".71em").style("text-anchor", "middle"), w.attr("d", "M" + E[0] + "," + R * r + "V0H" + E[1] + "V" + R * r)) : (S = A1, z = "y", D = "x", q = "y2", T = "x2", L.attr("dy", ".32em").style("text-anchor", R < 0 ? "end" : "start"), w.attr("d", "M" + R * r + "," + E[0] + "H0V" + E[1] + "H" + R * r)), k.attr(T, R * e), A.attr(D, R * _), N.attr(q, 0).attr(T, R * e), C.attr(z, 0).attr(D, R * _), h.rangeBand) {
        var I = h, U = I.rangeBand() / 2;
        f = h = function(H) {
          return I(H) + U;
        };
      } else
        f.rangeBand ? f = h : m.call(S, h, f);
      v.call(S, f, h), b.call(S, h, h);
    });
  }
  return s.scale = function(l) {
    return arguments.length ? (t = l, s) : t;
  }, s.orient = function(l) {
    return arguments.length ? (n = l in P1 ? l + "" : ls, s) : n;
  }, s.ticks = function() {
    return arguments.length ? (i = rn(arguments), s) : i;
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
var ls = "bottom", P1 = {
  top: 1,
  right: 1,
  bottom: 1,
  left: 1
};
function N1(t, n, e) {
  t.attr("transform", function(r) {
    var a = n(r);
    return "translate(" + (isFinite(a) ? a : e(r)) + ",0)";
  });
}
function A1(t, n, e) {
  t.attr("transform", function(r) {
    var a = n(r);
    return "translate(0," + (isFinite(a) ? a : e(r)) + ")";
  });
}
d.svg.brush = function() {
  var t = so(c, "brushstart", "brush", "brushend"), n = null, e = null, r = [0, 0], a = [0, 0], i, u, o = !0, s = !0, l = Ci[0];
  function c(p) {
    p.each(function() {
      var v = d.select(this).style("pointer-events", "all").style("-webkit-tap-highlight-color", "rgba(0,0,0,0)").on("mousedown.brush", M).on("touchstart.brush", M), m = v.selectAll(".background").data([0]);
      m.enter().append("rect").attr("class", "background").style("visibility", "hidden").style("cursor", "crosshair"), v.selectAll(".extent").data([0]).enter().append("rect").attr("class", "extent").style("cursor", "move");
      var b = v.selectAll(".resize").data(l, ht);
      b.exit().remove(), b.enter().append("g").attr("class", function(y) {
        return "resize " + y;
      }).style("cursor", function(y) {
        return z1[y];
      }).append("rect").attr("x", function(y) {
        return /[ew]$/.test(y) ? -3 : null;
      }).attr("y", function(y) {
        return /^[ns]/.test(y) ? -3 : null;
      }).attr("width", 6).attr("height", 6).style("visibility", "hidden"), b.style("display", c.empty() ? "none" : null);
      var _ = d.transition(v), S = d.transition(m), E;
      n && (E = gr(n), S.attr("x", E[0]).attr("width", E[1] - E[0]), h(_)), e && (E = gr(e), S.attr("y", E[0]).attr("height", E[1] - E[0]), g(_)), f(_);
    });
  }
  c.event = function(p) {
    p.each(function() {
      var v = t.of(this, arguments), m = {
        x: r,
        y: a,
        i,
        j: u
      }, b = this.__chart__ || m;
      this.__chart__ = m, Yn ? d.select(this).transition().each("start.brush", function() {
        i = b.i, u = b.j, r = b.x, a = b.y, v({
          type: "brushstart"
        });
      }).tween("brush:brush", function() {
        var _ = Gr(r, m.x), S = Gr(a, m.y);
        return i = u = null, function(E) {
          r = m.x = _(E), a = m.y = S(E), v({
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
  function f(p) {
    p.selectAll(".resize").attr("transform", function(v) {
      return "translate(" + r[+/e$/.test(v)] + "," + a[+/^s/.test(v)] + ")";
    });
  }
  function h(p) {
    p.select(".extent").attr("x", r[0]), p.selectAll(".extent,.n>rect,.s>rect").attr("width", r[1] - r[0]);
  }
  function g(p) {
    p.select(".extent").attr("y", a[0]), p.selectAll(".extent,.e>rect,.w>rect").attr("height", a[1] - a[0]);
  }
  function M() {
    var p = this, v = d.select(d.event.target), m = t.of(p, arguments), b = d.select(p), _ = v.datum(), S = !/^(n|s)$/.test(_) && n, E = !/^(e|w)$/.test(_) && e, y = v.classed("extent"), w = Sr(p), k, N = d.mouse(p), L, A = d.select(Rn(p)).on("keydown.brush", z).on("keyup.brush", q);
    if (d.event.changedTouches ? A.on("touchmove.brush", D).on("touchend.brush", I) : A.on("mousemove.brush", D).on("mouseup.brush", I), b.interrupt().selectAll("*").interrupt(), y)
      N[0] = r[0] - N[0], N[1] = a[0] - N[1];
    else if (_) {
      var C = +/w$/.test(_), R = +/^n/.test(_);
      L = [r[1 - C] - N[0], a[1 - R] - N[1]], N[0] = r[C], N[1] = a[R];
    } else
      d.event.altKey && (k = N.slice());
    b.style("pointer-events", "none").selectAll(".resize").style("display", null), d.select("body").style("cursor", v.style("cursor")), m({
      type: "brushstart"
    }), D();
    function z() {
      d.event.keyCode == 32 && (y || (k = null, N[0] -= r[1], N[1] -= a[1], y = 2), Sn());
    }
    function q() {
      d.event.keyCode == 32 && y == 2 && (N[0] += r[1], N[1] += a[1], y = 0, Sn());
    }
    function D() {
      var U = d.mouse(p), H = !1;
      L && (U[0] += L[0], U[1] += L[1]), y || (d.event.altKey ? (k || (k = [(r[0] + r[1]) / 2, (a[0] + a[1]) / 2]), N[0] = r[+(U[0] < k[0])], N[1] = a[+(U[1] < k[1])]) : k = null), S && T(U, n, 0) && (h(b), H = !0), E && T(U, e, 1) && (g(b), H = !0), H && (f(b), m({
        type: "brush",
        mode: y ? "move" : "resize"
      }));
    }
    function T(U, H, Y) {
      var nt = gr(H), rt = nt[0], yt = nt[1], Et = N[Y], wt = Y ? a : r, At = wt[1] - wt[0], Mt, zt;
      if (y && (rt -= Et, yt -= At + Et), Mt = (Y ? s : o) ? Math.max(rt, Math.min(yt, U[Y])) : U[Y], y ? zt = (Mt += Et) + At : (k && (Et = Math.max(rt, Math.min(yt, 2 * k[Y] - Mt))), Et < Mt ? (zt = Mt, Mt = Et) : zt = Et), wt[0] != Mt || wt[1] != zt)
        return Y ? u = null : i = null, wt[0] = Mt, wt[1] = zt, !0;
    }
    function I() {
      D(), b.style("pointer-events", "all").selectAll(".resize").style("display", c.empty() ? "none" : null), d.select("body").style("cursor", null), A.on("mousemove.brush", null).on("mouseup.brush", null).on("touchmove.brush", null).on("touchend.brush", null).on("keydown.brush", null).on("keyup.brush", null), w(), m({
        type: "brushend"
      });
    }
  }
  return c.x = function(p) {
    return arguments.length ? (n = p, l = Ci[!n << 1 | !e], c) : n;
  }, c.y = function(p) {
    return arguments.length ? (e = p, l = Ci[!n << 1 | !e], c) : e;
  }, c.clamp = function(p) {
    return arguments.length ? (n && e ? (o = !!p[0], s = !!p[1]) : n ? o = !!p : e && (s = !!p), c) : n && e ? [o, s] : n ? o : e ? s : null;
  }, c.extent = function(p) {
    var v, m, b, _, S;
    return arguments.length ? (n && (v = p[0], m = p[1], e && (v = v[0], m = m[0]), i = [v, m], n.invert && (v = n(v), m = n(m)), m < v && (S = v, v = m, m = S), (v != r[0] || m != r[1]) && (r = [v, m])), e && (b = p[0], _ = p[1], n && (b = b[1], _ = _[1]), u = [b, _], e.invert && (b = e(b), _ = e(_)), _ < b && (S = b, b = _, _ = S), (b != a[0] || _ != a[1]) && (a = [b, _])), c) : (n && (i ? (v = i[0], m = i[1]) : (v = r[0], m = r[1], n.invert && (v = n.invert(v), m = n.invert(m)), m < v && (S = v, v = m, m = S))), e && (u ? (b = u[0], _ = u[1]) : (b = a[0], _ = a[1], e.invert && (b = e.invert(b), _ = e.invert(_)), _ < b && (S = b, b = _, _ = S))), n && e ? [[v, b], [m, _]] : n ? [v, m] : e && [b, _]);
  }, c.clear = function() {
    return c.empty() || (r = [0, 0], a = [0, 0], i = u = null), c;
  }, c.empty = function() {
    return !!n && r[0] == r[1] || !!e && a[0] == a[1];
  }, d.rebind(c, t, "on");
};
var z1 = {
  n: "ns-resize",
  e: "ew-resize",
  s: "ns-resize",
  w: "ew-resize",
  nw: "nwse-resize",
  ne: "nesw-resize",
  se: "nwse-resize",
  sw: "nesw-resize"
}, Ci = [["n", "e", "s", "w", "nw", "ne", "se", "sw"], ["e", "w"], ["n", "s"], []], Oo = G.format = Rl.timeFormat, Rc = Oo.utc, Ic = Rc("%Y-%m-%dT%H:%M:%S.%LZ");
Oo.iso = Date.prototype.toISOString && +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") ? Fo : Ic;
function Fo(t) {
  return t.toISOString();
}
Fo.parse = function(t) {
  var n = new Date(t);
  return isNaN(n) ? null : n;
};
Fo.toString = Ic.toString;
G.second = te(function(t) {
  return new mt(Math.floor(t / 1e3) * 1e3);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 1e3);
}, function(t) {
  return t.getSeconds();
});
G.seconds = G.second.range;
G.seconds.utc = G.second.utc.range;
G.minute = te(function(t) {
  return new mt(Math.floor(t / 6e4) * 6e4);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 6e4);
}, function(t) {
  return t.getMinutes();
});
G.minutes = G.minute.range;
G.minutes.utc = G.minute.utc.range;
G.hour = te(function(t) {
  var n = t.getTimezoneOffset() / 60;
  return new mt((Math.floor(t / 36e5 - n) + n) * 36e5);
}, function(t, n) {
  t.setTime(t.getTime() + Math.floor(n) * 36e5);
}, function(t) {
  return t.getHours();
});
G.hours = G.hour.range;
G.hours.utc = G.hour.utc.range;
G.month = te(function(t) {
  return t = G.day(t), t.setDate(1), t;
}, function(t, n) {
  t.setMonth(t.getMonth() + n);
}, function(t) {
  return t.getMonth();
});
G.months = G.month.range;
G.months.utc = G.month.utc.range;
function jo(t, n, e) {
  function r(i) {
    return t(i);
  }
  r.invert = function(i) {
    return Gn(t.invert(i));
  }, r.domain = function(i) {
    return arguments.length ? (t.domain(i), r) : t.domain().map(Gn);
  };
  function a(i, u) {
    var o = i[1] - i[0], s = o / u, l = d.bisect(ir, s);
    return l == ir.length ? [n.year, Me(i.map(function(c) {
      return c / 31536e6;
    }), u)[2]] : l ? n[s / ir[l - 1] < ir[l] / s ? l - 1 : l] : [T1, Me(i, u)[2]];
  }
  return r.nice = function(i, u) {
    var o = r.domain(), s = de(o), l = i == null ? a(s, 10) : typeof i == "number" && a(s, i);
    l && (i = l[0], u = l[1]);
    function c(f) {
      return !isNaN(f) && !i.range(f, Gn(+f + 1), u).length;
    }
    return r.domain(Br(o, u > 1 ? {
      floor: function(f) {
        for (; c(f = i.floor(f)); )
          f = Gn(f - 1);
        return f;
      },
      ceil: function(f) {
        for (; c(f = i.ceil(f)); )
          f = Gn(+f + 1);
        return f;
      }
    } : i));
  }, r.ticks = function(i, u) {
    var o = de(r.domain()), s = i == null ? a(o, 10) : typeof i == "number" ? a(o, i) : !i.range && [{
      range: i
    }, u];
    return s && (i = s[0], u = s[1]), i.range(o[0], Gn(+o[1] + 1), u < 1 ? 1 : u);
  }, r.tickFormat = function() {
    return e;
  }, r.copy = function() {
    return jo(t.copy(), n, e);
  }, No(r, t);
}
function Gn(t) {
  return new Date(t);
}
var ir = [1e3, 5e3, 15e3, 3e4, 6e4, 3e5, 9e5, 18e5, 36e5, 108e5, 216e5, 432e5, 864e5, 1728e5, 6048e5, 2592e6, 7776e6, 31536e6], Uo = [[G.second, 1], [G.second, 5], [G.second, 15], [G.second, 30], [G.minute, 1], [G.minute, 5], [G.minute, 15], [G.minute, 30], [G.hour, 1], [G.hour, 3], [G.hour, 6], [G.hour, 12], [G.day, 1], [G.day, 2], [G.week, 1], [G.month, 1], [G.month, 3], [G.year, 1]], q1 = Oo.multi([[".%L", function(t) {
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
}], ["%Y", Re]]), T1 = {
  range: function(t, n, e) {
    return d.range(Math.ceil(t / e) * e, +n, e).map(Gn);
  },
  floor: ht,
  ceil: ht
};
Uo.year = G.year;
G.scale = function() {
  return jo(d.scale.linear(), Uo, q1);
};
var Oc = Uo.map(function(t) {
  return [t[0].utc, t[1]];
}), L1 = Rc.multi([[".%L", function(t) {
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
}], ["%Y", Re]]);
Oc.year = G.year.utc;
G.scale.utc = function() {
  return jo(d.scale.linear(), Oc, L1);
};
d.text = _o(function(t) {
  return t.responseText;
});
d.json = function(t, n) {
  return ii(t, "application/json", C1, n);
};
function C1(t) {
  return JSON.parse(t.responseText);
}
d.html = function(t, n) {
  return ii(t, "text/html", D1, n);
};
function D1(t) {
  var n = kt.createRange();
  return n.selectNode(kt.body), n.createContextualFragment(t.responseText);
}
d.xml = _o(function(t) {
  return t.responseXML;
});
var ze = Math.PI / 180, Di = 180 / Math.PI;
d.geo.zoom = function() {
  var t, n, e, r = 0, a = F1(i, "zoomstart", "zoom", "zoomend"), i = d.behavior.zoom().on("zoomstart", function() {
    var f = d.mouse(this), h = ar(t.rotate()), g = cs(t, f);
    g && (e = g), u.call(i, "zoom", function() {
      t.scale(o.k = d.event.scale);
      var M = d.mouse(this), p = fs(e, cs(t, M));
      t.rotate(o.r = Ii(h = p ? Ri(h, p) : Ri(R1(t, f, M), h))), f = M, l(a.of(this, arguments));
    }), s(a.of(this, arguments));
  }).on("zoomend", function() {
    u.call(i, "zoom", null), c(a.of(this, arguments));
  }), u = i.on, o = { r: [0, 0, 0], k: 1 };
  i.rotateTo = function(f) {
    var h = fs(la(f), la([-o.r[0], -o.r[1]]));
    return Ii(Ri(ar(o.r), h));
  }, i.projection = function(f) {
    return arguments.length ? (t = f, o = { r: t.rotate(), k: t.scale() }, i.scale(o.k)) : t;
  }, i.duration = function(f) {
    return arguments.length ? (n = f, i) : n;
  }, i.event = function(f) {
    f.each(function() {
      var h = d.select(this), g = a.of(this, arguments), M = o, p = d.transition(h);
      if (p !== h) {
        p.each("start.zoom", function() {
          this.__chart__ && (o = this.__chart__, o.hasOwnProperty("r") || (o.r = t.rotate())), t.rotate(o.r).scale(o.k), s(g);
        }).tween("zoom:zoom", function() {
          var v = i.size()[0], m = I1(ar(o.r), ar(M.r)), b = d.geo.distance(o.r, M.r), _ = d.interpolateZoom([0, 0, v / o.k], [b, 0, v / M.k]);
          return n && p.duration(n(_.duration * 1e-3)), function(S) {
            var E = _(S);
            this.__chart__ = o = { r: Ii(m(E[0] / b)), k: v / E[2] }, t.rotate(o.r).scale(o.k), i.scale(o.k), l(g);
          };
        }).each("end.zoom", function() {
          c(g);
        });
        try {
          p.each("interrupt.zoom", function() {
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
  return d.rebind(i, a, "on");
};
function R1(t, n, e) {
  var r = t.translate(), a = Math.atan2(n[1] - r[1], n[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(a / 2), 0, 0, Math.sin(a / 2)];
}
function cs(t, n) {
  var e = t.invert(n);
  return e && isFinite(e[0]) && isFinite(e[1]) && la(e);
}
function ar(t) {
  var n = 0.5 * t[0] * ze, e = 0.5 * t[1] * ze, r = 0.5 * t[2] * ze, a = Math.sin(n), i = Math.cos(n), u = Math.sin(e), o = Math.cos(e), s = Math.sin(r), l = Math.cos(r);
  return [
    i * o * l + a * u * s,
    a * o * l - i * u * s,
    i * u * l + a * o * s,
    i * o * s - a * u * l
  ];
}
function Ri(t, n) {
  var e = t[0], r = t[1], a = t[2], i = t[3], u = n[0], o = n[1], s = n[2], l = n[3];
  return [
    e * u - r * o - a * s - i * l,
    e * o + r * u + a * l - i * s,
    e * s - r * l + a * u + i * o,
    e * l + r * s - a * o + i * u
  ];
}
function fs(t, n) {
  if (!(!t || !n)) {
    var e = O1(t, n), r = Math.sqrt(ca(e, e)), a = 0.5 * Math.acos(Math.max(-1, Math.min(1, ca(t, n)))), i = Math.sin(a) / r;
    return r && [Math.cos(a), e[2] * i, -e[1] * i, e[0] * i];
  }
}
function I1(t, n) {
  var e = Math.max(-1, Math.min(1, ca(t, n))), r = e < 0 ? -1 : 1, a = Math.acos(r * e), i = Math.sin(a);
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
function Ii(t) {
  return [
    Math.atan2(2 * (t[0] * t[1] + t[2] * t[3]), 1 - 2 * (t[1] * t[1] + t[2] * t[2])) * Di,
    Math.asin(Math.max(-1, Math.min(1, 2 * (t[0] * t[2] - t[3] * t[1])))) * Di,
    Math.atan2(2 * (t[0] * t[3] + t[1] * t[2]), 1 - 2 * (t[2] * t[2] + t[3] * t[3])) * Di
  ];
}
function la(t) {
  var n = t[0] * ze, e = t[1] * ze, r = Math.cos(e);
  return [
    r * Math.cos(n),
    r * Math.sin(n),
    Math.sin(e)
  ];
}
function ca(t, n) {
  for (var e = 0, r = t.length, a = 0; e < r; ++e)
    a += t[e] * n[e];
  return a;
}
function O1(t, n) {
  return [
    t[1] * n[2] - t[2] * n[1],
    t[2] * n[0] - t[0] * n[2],
    t[0] * n[1] - t[1] * n[0]
  ];
}
function F1(t) {
  for (var n = 0, e = arguments.length, r = []; ++n < e; )
    r.push(arguments[n]);
  var a = d.dispatch.apply(null, r);
  return a.of = function(i, u) {
    return function(o) {
      try {
        var s = o.sourceEvent = d.event;
        o.target = t, d.event = o, a[o.type].apply(i, u);
      } finally {
        d.event = s;
      }
    };
  }, a;
}
const Pn = 1e-6, j1 = Pn * Pn, Lt = Math.PI, fa = Lt / 2, U1 = Lt / 180, G1 = 180 / Lt;
function B1(t) {
  return t ? t / Math.sin(t) : 1;
}
function Zr(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function Fc(t) {
  return t > 1 ? fa : t < -1 ? -fa : Math.asin(t);
}
function jc(t) {
  return t > 1 ? 0 : t < -1 ? Lt : Math.acos(t);
}
function Go(t) {
  return t > 0 ? Math.sqrt(t) : 0;
}
function H1(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function Z1(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
function Y1(t) {
  return Math.log(t + Go(t * t + 1));
}
function Q1(t) {
  return Math.log(t + Go(t * t - 1));
}
function Uc(t) {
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
    } while (Math.abs(l) > Pn && --s > 0);
    var p = Math.sin(o);
    return [Math.atan2(a * p, u * Math.cos(o)), Fc(i * p / u)];
  }, r;
}
function V1() {
  var t = Math.PI / 2, n = d.geo.projectionMutator(Uc), e = n(t);
  return e.radius = function(r) {
    return arguments.length ? n(t = r * Math.PI / 180) : t / Math.PI * 180;
  }, e;
}
function Bo(t, n) {
  var e = Math.cos(n), r = B1(jc(e * Math.cos(t /= 2)));
  return [2 * e * Math.sin(t) * r, Math.sin(n) * r];
}
Bo.invert = function(t, n) {
  if (t * t + 4 * n * n > Lt * Lt + Pn)
    return;
  let e = t, r = n, a = 25;
  do {
    var i = Math.sin(e), u = Math.sin(e / 2), o = Math.cos(e / 2), s = Math.sin(r), l = Math.cos(r), c = Math.sin(2 * r), f = s * s, h = l * l, g = u * u, M = 1 - h * o * o, p = M ? jc(l * o) * Math.sqrt(v = 1 / M) : v = 0, v, m = 2 * p * l * u - t, b = p * s - n, _ = v * (h * g + p * l * o * f), S = v * (0.5 * i * c - p * 2 * s * u), E = v * 0.25 * (c * u - p * s * h * i), y = v * (f * o + p * g * l), w = S * E - y * _;
    if (!w)
      break;
    var k = (b * S - m * y) / w, N = (m * E - b * _) / w;
    e -= k, r -= N;
  } while ((Math.abs(k) > Pn || Math.abs(N) > Pn) && --a > 0);
  return [e, r];
};
function Gc(t) {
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
      var h = Math.cos(l), g = Math.sin(l), M = Math.cos(c), p = Math.sin(c), v = 1 + M, m = v * g - o, b = i + p * e - v * n * h - s, _ = 0.5 * v * h, S = -g * p, E = 0.5 * n * v * g, y = e * M + n * h * p, w = S * E - y * _, k = 0.5 * (b * S - m * y) / w, N = (m * E - b * _) / w;
      l -= k, c -= N;
    } while ((Math.abs(k) > Pn || Math.abs(N) > Pn) && --f > 0);
    return r * c > -Math.atan2(Math.cos(l), a) - 1e-3 ? [l * 2, c] : null;
  }, u;
}
function $1() {
  var t = Lt / 9, n = t > 0 ? 1 : -1, e = Math.tan(n * t), r = d.geo.projectionMutator(Gc), a = r(t), i = a.stream;
  return a.parallel = function(u) {
    return arguments.length ? (e = Math.tan((n = (t = u * Lt / 180) > 0 ? 1 : -1) * t), r(t)) : t / Lt * 180;
  }, a.stream = function(u) {
    var o = a.rotate(), s = i(u), l = (a.rotate([0, 0]), i(u));
    return a.rotate(o), s.sphere = function() {
      l.polygonStart(), l.lineStart();
      for (var c = n * -180; n * c < 180; c += n * 90)
        l.point(c, n * 90);
      for (; n * (c -= t) >= -180; )
        l.point(c, n * -Math.atan2(Math.cos(c * U1 / 2), e) * G1);
      l.lineEnd(), l.polygonEnd();
    }, s;
  }, a;
}
function Ho(t, n) {
  var e = Math.tan(n / 2), r = Go(1 - e * e), a = 1 + r * Math.cos(t /= 2), i = Math.sin(t) * r / a, u = e / a, o = i * i, s = u * u;
  return [4 / 3 * i * (3 + o - 3 * s), 4 / 3 * u * (3 + 3 * o - s)];
}
Ho.invert = function(t, n) {
  if (t *= 3 / 8, n *= 3 / 8, !t && Math.abs(n) > 1)
    return null;
  var e = t * t, r = n * n, a = 1 + e + r, i = Math.sqrt(0.5 * (a - Math.sqrt(a * a - 4 * n * n))), u = Fc(i) / 3, o = i ? Q1(Math.abs(n / i)) / 3 : Y1(Math.abs(t)) / 3, s = Math.cos(u), l = Z1(o), c = l * l - s * s;
  return [Zr(t) * 2 * Math.atan2(H1(o) * s, 0.25 - c), Zr(n) * 2 * Math.atan2(l * Math.sin(u), 0.25 + c)];
};
const X1 = Math.log(1 + Math.SQRT2);
function Zo(t, n) {
  var e = Math.abs(n);
  return e < Lt / 4 ? [t, Math.log(Math.tan(Lt / 4 + n / 2))] : [t * Math.cos(e) * (2 * Math.SQRT2 - 1 / Math.sin(e)), Zr(n) * (2 * Math.SQRT2 * (e - Lt / 4) - Math.log(Math.tan(e / 2)))];
}
Zo.invert = function(t, n) {
  if ((u = Math.abs(n)) < X1)
    return [t, 2 * Math.atan(Math.exp(n)) - fa];
  var e = Math.sqrt(8), r = Lt / 4, a = 25, i, u;
  do {
    var o = Math.cos(r / 2), s = Math.tan(r / 2);
    r -= i = (e * (r - Lt / 4) - Math.log(s) - u) / (e - 0.5 * o * o / s);
  } while (Math.abs(i) > j1 && --a > 0);
  return [t / (Math.cos(r) * (e - 1 / Math.sin(r))), Zr(n) * r];
};
d.geo.project = function(t, n) {
  var e = n.stream;
  if (!e)
    throw new Error("not yet supported");
  return (t && gs.hasOwnProperty(t.type) ? gs[t.type] : Yo)(t, e);
};
function hs(t, n) {
  return {
    type: "Feature",
    id: t.id,
    properties: t.properties,
    geometry: Yo(t.geometry, n)
  };
}
function Yo(t, n) {
  if (!t)
    return null;
  if (t.type === "GeometryCollection")
    return {
      type: "GeometryCollection",
      geometries: object.geometries.map(function(r) {
        return Yo(r, n);
      })
    };
  if (!Ms.hasOwnProperty(t.type))
    return null;
  var e = Ms[t.type];
  return d.geo.stream(t, n(e)), e.result();
}
var gs = {
  Feature: hs,
  FeatureCollection: function(t, n) {
    return {
      type: "FeatureCollection",
      features: t.features.map(function(e) {
        return hs(e, n);
      })
    };
  }
}, St = [], Kt = [], ps = {
  point: function(t, n) {
    St.push([t, n]);
  },
  result: function() {
    var t = St.length ? St.length < 2 ? {
      type: "Point",
      coordinates: St[0]
    } : {
      type: "MultiPoint",
      coordinates: St
    } : null;
    return St = [], t;
  }
}, ds = {
  lineStart: Mr,
  point: function(t, n) {
    St.push([t, n]);
  },
  lineEnd: function() {
    St.length && (Kt.push(St), St = []);
  },
  result: function() {
    var t = Kt.length ? Kt.length < 2 ? {
      type: "LineString",
      coordinates: Kt[0]
    } : {
      type: "MultiLineString",
      coordinates: Kt
    } : null;
    return Kt = [], t;
  }
}, Oi = {
  polygonStart: Mr,
  lineStart: Mr,
  point: function(t, n) {
    St.push([t, n]);
  },
  lineEnd: function() {
    var t = St.length;
    if (t) {
      do
        St.push(St[0].slice());
      while (++t < 4);
      Kt.push(St), St = [];
    }
  },
  polygonEnd: Mr,
  result: function() {
    if (!Kt.length)
      return null;
    var t = [], n = [];
    return Kt.forEach(function(e) {
      W1(e) ? t.push([e]) : n.push(e);
    }), n.forEach(function(e) {
      var r = e[0];
      t.some(function(a) {
        if (J1(a[0], r))
          return a.push(e), !0;
      }) || t.push([e]);
    }), Kt = [], t.length ? t.length > 1 ? {
      type: "MultiPolygon",
      coordinates: t
    } : {
      type: "Polygon",
      coordinates: t[0]
    } : null;
  }
}, Ms = {
  Point: ps,
  MultiPoint: ps,
  LineString: ds,
  MultiLineString: ds,
  Polygon: Oi,
  MultiPolygon: Oi,
  Sphere: Oi
};
function Mr() {
}
function W1(t) {
  if ((e = t.length) < 4)
    return !1;
  for (var n = 0, e, r = t[e - 1][1] * t[0][0] - t[e - 1][0] * t[0][1]; ++n < e; )
    r += t[n - 1][1] * t[n][0] - t[n - 1][0] * t[n][1];
  return r <= 0;
}
function J1(t, n) {
  for (var e = n[0], r = n[1], a = !1, i = 0, u = t.length, o = u - 1; i < u; o = i++) {
    var s = t[i], l = s[0], c = s[1], f = t[o], h = f[0], g = f[1];
    c > r ^ g > r && e < (h - l) * (r - c) / (g - c) + l && (a = !a);
  }
  return a;
}
const B = 1e-6, li = B * B, P = Math.PI, F = P / 2, Wt = Math.sqrt(P), Nt = P / 180, Tt = 180 / P;
function at(t) {
  return t > 0 ? 1 : t < 0 ? -1 : 0;
}
function K(t) {
  return t > 1 ? F : t < -1 ? -F : Math.asin(t);
}
function Ot(t) {
  return t > 1 ? 0 : t < -1 ? P : Math.acos(t);
}
function dt(t) {
  return t > 0 ? Math.sqrt(t) : 0;
}
function K1(t) {
  return t = Math.exp(2 * t), (t - 1) / (t + 1);
}
function Bc(t) {
  return 0.5 * (Math.exp(t) - Math.exp(-t));
}
function tg(t) {
  return 0.5 * (Math.exp(t) + Math.exp(-t));
}
var J = d.geo.projection, Dt = d.geo.projectionMutator;
d.geo.interrupt = function(t) {
  var n = [[[[-P, 0], [0, F], [P, 0]]], [[[-P, 0], [0, -F], [P, 0]]]], e;
  function r(c, f) {
    const h = f < 0 ? -1 : 1, g = n[+(f < 0)];
    for (var M = 0, p = g.length - 1; M < p && c > g[M][2][0]; ++M)
      var v = t(c - g[M][1][0], f);
    return v[0] += t(g[M][1][0], h * f > h * g[M][0][1] ? g[M][0][1] : f)[0], v;
  }
  function a() {
    e = n.map(function(c) {
      return c.map(function(f) {
        var h = t(f[0][0], f[0][1])[0], g = t(f[2][0], f[2][1])[0], M = t(f[1][0], f[0][1])[1], p = t(f[1][0], f[1][1])[1], v;
        return M > p && (v = M, M = p, p = v), [[h, M], [g, p]];
      });
    });
  }
  t.invert && (r.invert = function(c, f) {
    for (var h = e[+(f < 0)], g = n[+(f < 0)], M = 0, p = h.length; M < p; ++M) {
      var v = h[M];
      if (v[0][0] <= c && c < v[1][0] && v[0][1] <= f && f < v[1][1]) {
        var m = t.invert(c - t(g[M][1][0], 0)[0], f);
        return m[0] += g[M][1][0], l(r(m[0], m[1]), [c, f]) ? m : null;
      }
    }
  });
  var i = d.geo.projection(r), u = i.stream;
  i.stream = function(c) {
    var f = i.rotate(), h = u(c), g = (i.rotate([0, 0]), u(c));
    return i.rotate(f), h.sphere = function() {
      d.geo.stream(o(), g);
    }, h;
  }, i.lobes = function(c) {
    return arguments.length ? (n = c.map(function(f) {
      return f.map(function(h) {
        return [[h[0][0] * P / 180, h[0][1] * P / 180], [h[1][0] * P / 180, h[1][1] * P / 180], [h[2][0] * P / 180, h[2][1] * P / 180]];
      });
    }), a(), i) : n.map(function(f) {
      return f.map(function(h) {
        return [[h[0][0] * 180 / P, h[0][1] * 180 / P], [h[1][0] * 180 / P, h[1][1] * 180 / P], [h[2][0] * 180 / P, h[2][1] * 180 / P]];
      });
    });
  };
  function o() {
    for (var c = 1e-6, f = [], h = 0, g = n[0].length; h < g; ++h) {
      var M = n[0][h], p = M[0][0] * 180 / P, v = M[0][1] * 180 / P, m = M[1][1] * 180 / P, b = M[2][0] * 180 / P, _ = M[2][1] * 180 / P;
      f.push(s([[p + c, v + c], [p + c, m - c], [b - c, m - c], [b - c, _ + c]], 30));
    }
    for (var h = n[1].length - 1; h >= 0; --h) {
      var M = n[1][h], p = M[0][0] * 180 / P, v = M[0][1] * 180 / P, m = M[1][1] * 180 / P, b = M[2][0] * 180 / P, _ = M[2][1] * 180 / P;
      f.push(s([[b - c, _ - c], [b - c, m + c], [p + c, m + c], [p + c, v - c]], 30));
    }
    return {
      type: "Polygon",
      coordinates: [d.merge(f)]
    };
  }
  function s(c, f) {
    for (var h = -1, g = c.length, M = c[0], p, v, m, b = []; ++h < g; ) {
      p = c[h], v = (p[0] - M[0]) / f, m = (p[1] - M[1]) / f;
      for (var _ = 0; _ < f; ++_)
        b.push([M[0] + _ * v, M[1] + _ * m]);
      M = p;
    }
    return b.push(p), b;
  }
  function l(c, f) {
    return Math.abs(c[0] - f[0]) < B && Math.abs(c[1] - f[1]) < B;
  }
  return i;
};
d.geo.airy = V1;
d.geo.airy.raw = Uc;
d.geo.aitoff = function() {
  return J(Bo);
};
d.geo.aitoff.raw = Bo;
d.geo.armadillo = $1;
d.geo.armadillo.raw = Gc;
d.geo.august = function() {
  return J(Ho);
};
d.geo.august.raw = Ho;
d.geo.baker = function() {
  return J(Zo);
};
d.geo.baker.raw = Zo;
var vs = d.geo.azimuthalEquidistant.raw;
function Hc(t) {
  var n = 2 * P / t;
  function e(r, a) {
    var i = vs(r, a);
    if (Math.abs(r) > F) {
      var u = Math.atan2(i[1], i[0]), o = Math.sqrt(i[0] * i[0] + i[1] * i[1]), s = n * Math.round((u - F) / n) + F, l = Math.atan2(Math.sin(u -= s), 2 - Math.cos(u));
      u = s + K(P / o * Math.sin(l)) - l, i[0] = o * Math.cos(u), i[1] = o * Math.sin(u);
    }
    return i;
  }
  return e.invert = function(r, a) {
    var i = Math.sqrt(r * r + a * a);
    if (i > F) {
      var u = Math.atan2(a, r), o = n * Math.round((u - F) / n) + F, s = u > o ? -1 : 1, l = i * Math.cos(o - u), c = 1 / Math.tan(s * Math.acos((l - P) / Math.sqrt(P * (P - 2 * l) + i * i)));
      u = o + 2 * Math.atan((c + s * Math.sqrt(c * c - 3)) / 3), r = i * Math.cos(u), a = i * Math.sin(u);
    }
    return vs.invert(r, a);
  }, e;
}
function ng() {
  var t = 5, n = Dt(Hc), e = n(t), r = e.stream, a = 0.01, i = -Math.cos(a * Nt), u = Math.sin(a * Nt);
  return e.lobes = function(o) {
    return arguments.length ? n(t = +o) : t;
  }, e.stream = function(o) {
    var s = e.rotate(), l = r(o), c = (e.rotate([0, 0]), r(o));
    return e.rotate(s), l.sphere = function() {
      c.polygonStart(), c.lineStart();
      for (var f = 0, h = 360 / t, g = 2 * P / t, M = 90 - 180 / t, p = F; f < t; ++f, M -= h, p -= g)
        c.point(Math.atan2(u * Math.cos(p), i) * Tt, K(u * Math.sin(p)) * Tt), M < -90 ? (c.point(-90, -180 - M - a), c.point(-90, -180 - M + a)) : (c.point(90, M + a), c.point(90, M - a));
      c.lineEnd(), c.polygonEnd();
    }, l;
  }, e;
}
(d.geo.berghaus = ng).raw = Hc;
function Zc(t) {
  return function(n) {
    var e = t * Math.sin(n), r = 30, a;
    do
      n -= a = (n + Math.sin(n) - e) / (1 + Math.cos(n));
    while (Math.abs(a) > B && --r > 0);
    return n / 2;
  };
}
function Qo(t, n, e) {
  var r = Zc(e);
  function a(i, u) {
    return [t * i * Math.cos(u = r(u)), n * Math.sin(u)];
  }
  return a.invert = function(i, u) {
    var o = K(u / n);
    return [i / (t * Math.cos(o)), K((2 * o + Math.sin(2 * o)) / e)];
  }, a;
}
var eg = Zc(P), ve = Qo(Math.SQRT2 / F, Math.SQRT2, P);
(d.geo.mollweide = function() {
  return J(ve);
}).raw = ve;
function ha(t, n) {
  var e = 2.00276, r = eg(n);
  return [e * t / (1 / Math.cos(n) + 1.11072 / Math.cos(r)), (n + Math.SQRT2 * Math.sin(r)) / e];
}
ha.invert = function(t, n) {
  var e = 2.00276, r = e * n, a = n < 0 ? -P / 4 : P / 4, i = 25, u, o;
  do
    o = r - Math.SQRT2 * Math.sin(a), a -= u = (Math.sin(2 * a) + 2 * a - P * Math.sin(o)) / (2 * Math.cos(2 * a) + 2 + P * Math.cos(o) * Math.SQRT2 * Math.cos(a));
  while (Math.abs(u) > B && --i > 0);
  return o = r - Math.SQRT2 * Math.sin(a), [t * (1 / Math.cos(o) + 1.11072 / Math.cos(a)) / e, o];
};
(d.geo.boggs = function() {
  return J(ha);
}).raw = ha;
function we(t) {
  var n = 0, e = Dt(t), r = e(n);
  return r.parallel = function(a) {
    return arguments.length ? e(n = a * P / 180) : n / P * 180;
  }, r;
}
function Ln(t, n) {
  return [t * Math.cos(n), n];
}
Ln.invert = function(t, n) {
  return [t / Math.cos(n), n];
};
(d.geo.sinusoidal = function() {
  return J(Ln);
}).raw = Ln;
function ms(t) {
  if (!t)
    return Ln;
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
(d.geo.bonne = function() {
  return we(ms).parallel(45);
}).raw = ms;
function _s(t) {
  var n = Math.sin(t);
  function e(r, a) {
    var i = F - a, u = i && r * n * Math.sin(i) / i;
    return [i * Math.sin(u) / n, F - i * Math.cos(u)];
  }
  return e.invert = function(r, a) {
    var i = r * n, u = F - a, o = Math.sqrt(i * i + u * u), s = Math.atan2(i, u);
    return [(o ? o / Math.sin(o) : 1) * s / n, F - o];
  }, e;
}
(d.geo.bottomley = function() {
  var t = P / 6, n = d.geo.projectionMutator(_s), e = n(t);
  return e.variant = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}).raw = _s;
var ys = Qo(1, 4 / P, P);
(d.geo.bromley = function() {
  return J(ys);
}).raw = ys;
function Yc(t) {
  t = t.map(function(l) {
    return [l[0], l[1], Math.sin(l[1]), Math.cos(l[1])];
  });
  for (var n = t[2], e, r = 0; r < 3; ++r, n = e)
    e = t[r], n.v = ws(e[1] - n[1], n[3], n[2], e[3], e[2], e[0] - n[0]), n.point = [0, 0];
  var a = Fi(t[0].v[0], t[2].v[0], t[1].v[0]), i = Fi(t[0].v[0], t[1].v[0], t[2].v[0]), u = P - a;
  t[2].point[1] = 0, t[0].point[0] = -(t[1].point[0] = 0.5 * t[0].v[0]);
  var o = [t[2].point[0] = t[0].point[0] + t[2].v[0] * Math.cos(a), 2 * (t[0].point[1] = t[1].point[1] = t[2].v[0] * Math.sin(a))];
  function s(l, c) {
    for (var f = Math.sin(c), h = Math.cos(c), g = new Array(3), M = 0; M < 3; ++M) {
      var p = t[M];
      if (g[M] = ws(c - p[1], p[3], p[2], h, f, l - p[0]), !g[M][0])
        return p.point;
      g[M][1] = ig(g[M][1] - p.v[1]);
    }
    for (var v = o.slice(), M = 0; M < 3; ++M) {
      var m = M == 2 ? 0 : M + 1, b = Fi(t[M].v[0], g[M][0], g[m][0]);
      g[M][1] < 0 && (b = -b), M ? M == 1 ? (b = i - b, v[0] -= g[M][0] * Math.cos(b), v[1] -= g[M][0] * Math.sin(b)) : (b = u - b, v[0] += g[M][0] * Math.cos(b), v[1] += g[M][0] * Math.sin(b)) : (v[0] += g[M][0] * Math.cos(b), v[1] -= g[M][0] * Math.sin(b));
    }
    return v[0] /= 3, v[1] /= 3, v;
  }
  return s;
}
function rg() {
  var t = [[0, 0], [0, 0], [0, 0]], n = Dt(Yc), e = n(t), r = e.rotate;
  return delete e.rotate, e.points = function(a) {
    if (!arguments.length)
      return t;
    t = a;
    var i = d.geo.centroid({
      type: "MultiPoint",
      coordinates: t
    }), u = [-i[0], -i[1]];
    return r.call(e, u), n(t.map(d.geo.rotation(u)).map(ag));
  }, e.points([[-150, 55], [-35, 55], [-92.5, 10]]);
}
function ws(t, n, e, r, a, i) {
  var u = Math.cos(i), o;
  if (Math.abs(t) > 1 || Math.abs(i) > 1)
    o = Ot(e * a + n * r * u);
  else {
    var s = Math.sin(0.5 * t), l = Math.sin(0.5 * i);
    o = 2 * K(Math.sqrt(s * s + n * r * l * l));
  }
  return Math.abs(o) > B ? [o, Math.atan2(r * Math.sin(i), n * a - e * r * u)] : [0, 0];
}
function Fi(t, n, e) {
  return Ot(0.5 * (t * t + n * n - e * e) / (t * n));
}
function ig(t) {
  return t - 2 * P * Math.floor((t + P) / (2 * P));
}
function ag(t) {
  return [t[0] * Nt, t[1] * Nt];
}
(d.geo.chamberlin = rg).raw = Yc;
function ga(t, n) {
  var e = dt(1 - Math.sin(n));
  return [2 / Wt * t * e, Wt * (1 - e)];
}
ga.invert = function(t, n) {
  var e = (e = n / Wt - 1) * e;
  return [e > 0 ? t * Math.sqrt(P / e) / 2 : 0, K(1 - e)];
};
(d.geo.collignon = function() {
  return J(ga);
}).raw = ga;
function bs(t) {
  var n = Math.tan(t);
  function e(r, a) {
    return [r, (r ? r / Math.sin(r) : 1) * (Math.sin(a) * Math.cos(r) - n * Math.cos(a))];
  }
  return e.invert = n ? function(r, a) {
    r && (a *= Math.sin(r) / r);
    var i = Math.cos(r);
    return [r, 2 * Math.atan2(Math.sqrt(i * i + n * n - a * a) - i, n - a)];
  } : function(r, a) {
    return [r, K(r ? a * Math.tan(r) / r : a)];
  }, e;
}
(d.geo.craig = function() {
  return we(bs);
}).raw = bs;
function pa(t, n) {
  var e = Math.sqrt(3);
  return [e * t * (2 * Math.cos(2 * n / 3) - 1) / Wt, e * Wt * Math.sin(n / 3)];
}
pa.invert = function(t, n) {
  var e = Math.sqrt(3), r = 3 * K(n / (e * Wt));
  return [Wt * t / (e * (2 * Math.cos(2 * r / 3) - 1)), r];
};
(d.geo.craster = function() {
  return J(pa);
}).raw = pa;
function Ss(t) {
  var n = Math.cos(t);
  function e(r, a) {
    return [r * n, Math.sin(a) / n];
  }
  return e.invert = function(r, a) {
    return [r / n, K(a * n)];
  }, e;
}
(d.geo.cylindricalEqualArea = function() {
  return we(Ss);
}).raw = Ss;
function ks(t) {
  var n = Math.cos(t);
  function e(r, a) {
    return [r * n, (1 + n) * Math.tan(a * 0.5)];
  }
  return e.invert = function(r, a) {
    return [r / n, Math.atan(a / (1 + n)) * 2];
  }, e;
}
(d.geo.cylindricalStereographic = function() {
  return we(ks);
}).raw = ks;
function da(t, n) {
  var e = Math.sqrt(8 / (3 * P));
  return [e * t * (1 - Math.abs(n) / P), e * n];
}
da.invert = function(t, n) {
  var e = Math.sqrt(8 / (3 * P)), r = n / e;
  return [t / (e * (1 - Math.abs(r) / P)), r];
};
(d.geo.eckert1 = function() {
  return J(da);
}).raw = da;
function Ma(t, n) {
  var e = Math.sqrt(4 - 3 * Math.sin(Math.abs(n)));
  return [2 / Math.sqrt(6 * P) * t * e, at(n) * Math.sqrt(2 * P / 3) * (2 - e)];
}
Ma.invert = function(t, n) {
  var e = 2 - Math.abs(n) / Math.sqrt(2 * P / 3);
  return [t * Math.sqrt(6 * P) / (2 * e), at(n) * K((4 - e * e) / 3)];
};
(d.geo.eckert2 = function() {
  return J(Ma);
}).raw = Ma;
function va(t, n) {
  var e = Math.sqrt(P * (4 + P));
  return [2 / e * t * (1 + Math.sqrt(1 - 4 * n * n / (P * P))), 4 / e * n];
}
va.invert = function(t, n) {
  var e = Math.sqrt(P * (4 + P)) / 2;
  return [t * e / (1 + dt(1 - n * n * (4 + P) / (4 * P))), n * e / 2];
};
(d.geo.eckert3 = function() {
  return J(va);
}).raw = va;
function ma(t, n) {
  var e = (2 + F) * Math.sin(n);
  n /= 2;
  for (var r = 0, a = 1 / 0; r < 10 && Math.abs(a) > B; r++) {
    var i = Math.cos(n);
    n -= a = (n + Math.sin(n) * (i + 2) - e) / (2 * i * (1 + i));
  }
  return [2 / Math.sqrt(P * (4 + P)) * t * (1 + Math.cos(n)), 2 * Math.sqrt(P / (4 + P)) * Math.sin(n)];
}
ma.invert = function(t, n) {
  var e = 0.5 * n * Math.sqrt((4 + P) / P), r = K(e), a = Math.cos(r);
  return [t / (2 / Math.sqrt(P * (4 + P)) * (1 + a)), K((r + e * (a + 2)) / (2 + F))];
};
(d.geo.eckert4 = function() {
  return J(ma);
}).raw = ma;
function _a(t, n) {
  return [t * (1 + Math.cos(n)) / Math.sqrt(2 + P), 2 * n / Math.sqrt(2 + P)];
}
_a.invert = function(t, n) {
  var e = Math.sqrt(2 + P), r = n * e / 2;
  return [e * t / (1 + Math.cos(r)), r];
};
(d.geo.eckert5 = function() {
  return J(_a);
}).raw = _a;
function ya(t, n) {
  for (var e = (1 + F) * Math.sin(n), r = 0, a = 1 / 0; r < 10 && Math.abs(a) > B; r++)
    n -= a = (n + Math.sin(n) - e) / (1 + Math.cos(n));
  return e = Math.sqrt(2 + P), [t * (1 + Math.cos(n)) / e, 2 * n / e];
}
ya.invert = function(t, n) {
  var e = 1 + F, r = Math.sqrt(e / 2);
  return [t * 2 * r / (1 + Math.cos(n *= r)), K((n + Math.sin(n)) / e)];
};
(d.geo.eckert6 = function() {
  return J(ya);
}).raw = ya;
function wa(t, n) {
  var e = Math.sin(t /= 2), r = Math.cos(t), a = Math.sqrt(Math.cos(n)), i = Math.cos(n /= 2), u = Math.sin(n) / (i + Math.SQRT2 * r * a), o = Math.sqrt(2 / (1 + u * u)), s = Math.sqrt((Math.SQRT2 * i + (r + e) * a) / (Math.SQRT2 * i + (r - e) * a));
  return [Yr * (o * (s - 1 / s) - 2 * Math.log(s)), Yr * (o * u * (s + 1 / s) - 2 * Math.atan(u))];
}
wa.invert = function(t, n) {
  var e = d.geo.august.raw.invert(t / 1.2, n * 1.065);
  if (!e)
    return null;
  var r = e[0], a = e[1], i = 20;
  t /= Yr, n /= Yr;
  do {
    var u = r / 2, o = a / 2, s = Math.sin(u), l = Math.cos(u), c = Math.sin(o), f = Math.cos(o), h = Math.cos(a), g = Math.sqrt(h), M = c / (f + Math.SQRT2 * l * g), p = M * M, v = Math.sqrt(2 / (1 + p)), m = Math.SQRT2 * f + (l + s) * g, b = Math.SQRT2 * f + (l - s) * g, _ = m / b, S = Math.sqrt(_), E = S - 1 / S, y = S + 1 / S, w = v * E - 2 * Math.log(S) - t, k = v * M * y - 2 * Math.atan(M) - n, N = c && Math.SQRT1_2 * g * s * p / c, L = (Math.SQRT2 * l * f + g) / (2 * (f + Math.SQRT2 * l * g) * (f + Math.SQRT2 * l * g) * g), A = -0.5 * M * v * v * v, C = A * N, R = A * L, z = (z = 2 * f + Math.SQRT2 * g * (l - s)) * z * S, q = (Math.SQRT2 * l * f * g + h) / z, D = -(Math.SQRT2 * s * c) / (g * z), T = E * C - 2 * q / S + v * (q + q / _), I = E * R - 2 * D / S + v * (D + D / _), U = M * y * C - 2 * N / (1 + p) + v * y * N + v * M * (q - q / _), H = M * y * R - 2 * L / (1 + p) + v * y * L + v * M * (D - D / _), Y = I * U - H * T;
    if (!Y)
      break;
    var nt = (k * I - w * H) / Y, rt = (w * U - k * T) / Y;
    r -= nt, a = Math.max(-F, Math.min(F, a - rt));
  } while ((Math.abs(nt) > B || Math.abs(rt) > B) && --i > 0);
  return Math.abs(Math.abs(a) - F) < B ? [0, a] : i && [r, a];
};
var Yr = 3 + 2 * Math.SQRT2;
(d.geo.eisenlohr = function() {
  return J(wa);
}).raw = wa;
function ba(t, n) {
  var e = Math.tan(n / 2);
  return [t * Qr * dt(1 - e * e), (1 + Qr) * e];
}
ba.invert = function(t, n) {
  var e = n / (1 + Qr);
  return [t ? t / (Qr * dt(1 - e * e)) : 0, 2 * Math.atan(e)];
};
var Qr = Math.cos(35 * Nt);
(d.geo.fahey = function() {
  return J(ba);
}).raw = ba;
function Sa(t, n) {
  var e = n / 2, r = Math.cos(e);
  return [2 * t / Wt * Math.cos(n) * r * r, Wt * Math.tan(e)];
}
Sa.invert = function(t, n) {
  var e = Math.atan(n / Wt), r = Math.cos(e), a = 2 * e;
  return [t * Wt * 0.5 / (Math.cos(a) * r * r), a];
};
(d.geo.foucaut = function() {
  return J(Sa);
}).raw = Sa;
d.geo.gilbert = function(t) {
  var n = d.geo.equirectangular().scale(Tt).translate([0, 0]);
  function e(r) {
    return t([r[0] * 0.5, K(Math.tan(r[1] * 0.5 * Nt)) * Tt]);
  }
  return t.invert && (e.invert = function(r) {
    return r = t.invert(r), r[0] *= 2, r[1] = 2 * Math.atan(Math.sin(r[1] * Nt)) * Tt, r;
  }), e.stream = function(r) {
    r = t.stream(r);
    var a = n.stream({
      point: function(i, u) {
        r.point(i * 0.5, K(Math.tan(-u * 0.5 * Nt)) * Tt);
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
var xs = d.geo.azimuthalEquidistant.raw;
function Qc(t, n) {
  var e = 2 * P / n, r = t * t;
  function a(i, u) {
    var o = xs(i, u), s = o[0], l = o[1], c = s * s + l * l;
    if (c > r) {
      var f = Math.sqrt(c), h = Math.atan2(l, s), g = e * Math.round(h / e), M = h - g, p = t * Math.cos(M), v = (t * Math.sin(M) - M * Math.sin(p)) / (F - p), m = Es(M, v), b = (P - t) / or(m, p, P);
      s = f;
      var _ = 50, S;
      do
        s -= S = (t + or(m, p, s) * b - f) / (m(s) * b);
      while (Math.abs(S) > B && --_ > 0);
      l = M * Math.sin(s), s < F && (l -= v * (s - F));
      var E = Math.sin(g), y = Math.cos(g);
      o[0] = s * y - l * E, o[1] = s * E + l * y;
    }
    return o;
  }
  return a.invert = function(i, u) {
    var o = i * i + u * u;
    if (o > r) {
      var s = Math.sqrt(o), l = Math.atan2(u, i), c = e * Math.round(l / e), f = l - c, i = s * Math.cos(f);
      u = s * Math.sin(f);
      for (var h = i - F, g = Math.sin(i), M = u / g, p = i < F ? 1 / 0 : 0, v = 10; ; ) {
        var m = t * Math.sin(M), b = t * Math.cos(M), _ = Math.sin(b), S = F - b, E = (m - M * _) / S, y = Es(M, E);
        if (Math.abs(p) < li || !--v)
          break;
        M -= p = (M * g - E * h - u) / (g - h * 2 * (S * (b + M * m * Math.cos(b) - _) - m * (m - M * _)) / (S * S));
      }
      s = t + or(y, b, i) * (P - t) / or(y, b, P), l = c + M, i = s * Math.cos(l), u = s * Math.sin(l);
    }
    return xs.invert(i, u);
  }, a;
}
function Es(t, n) {
  return function(e) {
    var r = t * Math.cos(e);
    return e < F && (r -= n), Math.sqrt(1 + r * r);
  };
}
function og() {
  var t = 6, n = 30 * Nt, e = Math.cos(n), r = Math.sin(n), a = Dt(Qc), i = a(n, t), u = i.stream, o = 0.01, s = -Math.cos(o * Nt), l = Math.sin(o * Nt);
  return i.radius = function(c) {
    return arguments.length ? (e = Math.cos(n = c * Nt), r = Math.sin(n), a(n, t)) : n * Tt;
  }, i.lobes = function(c) {
    return arguments.length ? a(n, t = +c) : t;
  }, i.stream = function(c) {
    var f = i.rotate(), h = u(c), g = (i.rotate([0, 0]), u(c));
    return i.rotate(f), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var M = 0, p = 2 * P / t, v = 0; M < t; ++M, v -= p)
        g.point(Math.atan2(l * Math.cos(v), s) * Tt, Math.asin(l * Math.sin(v)) * Tt), g.point(Math.atan2(r * Math.cos(v - p / 2), e) * Tt, Math.asin(r * Math.sin(v - p / 2)) * Tt);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, i;
}
function or(t, n, e) {
  for (var r = 50, a = (e - n) / r, i = t(n) + t(e), u = 1, o = n; u < r; ++u)
    i += 2 * t(o += a);
  return i * 0.5 * a;
}
(d.geo.gingery = og).raw = Qc;
function ci(t, n, e, r, a, i, u, o) {
  arguments.length < 8 && (o = 0);
  function s(l, c) {
    if (!c)
      return [t * l / P, 0];
    var f = c * c, h = t + f * (n + f * (e + f * r)), g = c * (a - 1 + f * (i - o + f * u)), M = (h * h + g * g) / (2 * g), p = l * Math.asin(h / M) / P;
    return [M * Math.sin(p), c * (1 + f * o) + M * (1 - Math.cos(p))];
  }
  return s.invert = function(l, c) {
    var f = P * l / t, h = c, g, M, p = 50;
    do {
      var v = h * h, m = t + v * (n + v * (e + v * r)), b = h * (a - 1 + v * (i - o + v * u)), _ = m * m + b * b, S = 2 * b, E = _ / S, y = E * E, w = Math.asin(m / E) / P, k = f * w;
      if (xB2 = m * m, dxBdφ = (2 * n + v * (4 * e + v * 6 * r)) * h, dyBdφ = a + v * (3 * i + v * 5 * u), dpdφ = 2 * (m * dxBdφ + b * (dyBdφ - 1)), dqdφ = 2 * (dyBdφ - 1), dmdφ = (dpdφ * S - _ * dqdφ) / (S * S), cosα = Math.cos(k), sinα = Math.sin(k), mcosα = E * cosα, msinα = E * sinα, dαdφ = f / P * (1 / dt(1 - xB2 / y)) * (dxBdφ * E - m * dmdφ) / y, fx = msinα - l, fy = h * (1 + v * o) + E - mcosα - c, δxδφ = dmdφ * sinα + mcosα * dαdφ, δxδλ = mcosα * w, δyδφ = 1 + dmdφ - (dmdφ * cosα - msinα * dαdφ), δyδλ = msinα * w, denominator = δxδφ * δyδλ - δyδφ * δxδλ, !denominator)
        break;
      f -= g = (fy * δxδφ - fx * δyδφ) / denominator, h -= M = (fx * δyδλ - fy * δxδλ) / denominator;
    } while ((Math.abs(g) > B || Math.abs(M) > B) && --p > 0);
    return [f, h];
  }, s;
}
var Ps = ci(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
(d.geo.ginzburg4 = function() {
  return J(Ps);
}).raw = Ps;
var Ns = ci(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
(d.geo.ginzburg5 = function() {
  return J(Ns);
}).raw = Ns;
var As = ci(5 / 6 * P, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
(d.geo.ginzburg6 = function() {
  return J(As);
}).raw = As;
function ka(t, n) {
  var e = t * t, r = n * n;
  return [t * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e), n * (1 + r / 12)];
}
ka.invert = function(t, n) {
  var e = t, r = n, a = 50, i;
  do {
    var u = r * r;
    r -= i = (r * (1 + u / 12) - n) / (1 + u / 4);
  } while (Math.abs(i) > B && --a > 0);
  a = 50, t /= 1 - 0.162388 * u;
  do {
    var o = (o = e * e) * o;
    e -= i = (e * (0.87 - 952426e-9 * o) - t) / (0.87 - 476213e-8 * o);
  } while (Math.abs(i) > B && --a > 0);
  return [e, r];
};
(d.geo.ginzburg8 = function() {
  return J(ka);
}).raw = ka;
var zs = ci(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
(d.geo.ginzburg9 = function() {
  return J(zs);
}).raw = zs;
function Vo(t) {
  var n = t(F, 0)[0] - t(-F, 0)[0];
  function e() {
    var a = !1, i = Dt(r), u = i(a);
    return u.quincuncial = function(o) {
      return arguments.length ? i(a = !!o) : a;
    }, u;
  }
  function r(a) {
    var i = a ? function(u, o) {
      var s = Math.abs(u) < F, l = t(s ? u : u > 0 ? u - P : u + P, o), c = (l[0] - l[1]) * Math.SQRT1_2, f = (l[0] + l[1]) * Math.SQRT1_2;
      if (s)
        return [c, f];
      var h = n * Math.SQRT1_2, g = c > 0 ^ f > 0 ? -1 : 1;
      return [g * c - at(f) * h, g * f - at(c) * h];
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, l = t(u + s * P, o);
      return l[0] -= s * n, l;
    };
    return t.invert && (i.invert = a ? function(u, o) {
      var s = (u + o) * Math.SQRT1_2, l = (o - u) * Math.SQRT1_2, c = Math.abs(s) < 0.5 * n && Math.abs(l) < 0.5 * n;
      if (!c) {
        var f = n * Math.SQRT1_2, h = s > 0 ^ l > 0 ? -1 : 1, g = -h * (u + (l > 0 ? 1 : -1) * f), M = -h * (o + (s > 0 ? 1 : -1) * f);
        s = (-g - M) * Math.SQRT1_2, l = (g - M) * Math.SQRT1_2;
      }
      var p = t.invert(s, l);
      return c || (p[0] += s > 0 ? P : -P), p;
    } : function(u, o) {
      var s = u > 0 ? -0.5 : 0.5, l = t.invert(u + s * n, o), c = l[0] - s * P;
      return c < -P ? c += 2 * P : c > P && (c -= 2 * P), l[0] = c, l;
    }), i;
  }
  return e.raw = r, e;
}
function Vc(t, n) {
  var e = at(t), r = at(n), a = Math.cos(n), i = Math.cos(t) * a, u = Math.sin(t) * a, o = Math.sin(r * n);
  t = Math.abs(Math.atan2(u, o)), n = K(i), Math.abs(t - F) > B && (t %= F);
  var s = ug(t > P / 4 ? F - t : t, n);
  return t > P / 4 && (o = s[0], s[0] = -s[1], s[1] = -o), s[0] *= e, s[1] *= -r, s;
}
Vc.invert = function(f, h) {
  var e = at(f), r = at(h), a = -e * f, i = -r * h, u = i / a < 1, o = sg(u ? i : a, u ? a : i), s = o[0], l = o[1];
  u && (s = -F - s);
  var c = Math.cos(l), f = Math.cos(s) * c, h = Math.sin(s) * c, g = Math.sin(l);
  return [e * (Math.atan2(h, -g) + P), r * K(f)];
};
function ug(t, n) {
  if (n === F)
    return [0, 0];
  var e = Math.sin(n), r = e * e, a = r * r, i = 1 + a, u = 1 + 3 * a, o = 1 - a, s = K(1 / Math.sqrt(i)), l = o + r * i * s, c = (1 - e) / l, f = Math.sqrt(c), h = c * i, g = Math.sqrt(h), M = f * o;
  if (t === 0)
    return [0, -(M + r * g)];
  var p = Math.cos(n), v = 1 / p, m = 2 * e * p, b = (-3 * r + s * u) * m, _ = (-l * p - (1 - e) * b) / (l * l), S = 0.5 * _ / f, E = o * S - 2 * r * f * m, y = r * i * _ + c * u * m, w = -v * m, k = -v * y, N = -2 * v * E, L = 4 * t / P;
  if (t > 0.222 * P || n < P / 4 && t > 0.175 * P) {
    var A = (M + r * dt(h * (1 + a) - M * M)) / (1 + a);
    if (t > P / 4)
      return [A, A];
    var C = A, R = 0.5 * A, z = 50;
    A = 0.5 * (R + C);
    do {
      var q = Math.sqrt(h - A * A), D = A * (N + w * q) + k * K(A / g) - L;
      if (!D)
        break;
      D < 0 ? R = A : C = A, A = 0.5 * (R + C);
    } while (Math.abs(C - R) > B && --z > 0);
  } else {
    var A = B, z = 25, T;
    do {
      var I = A * A, q = dt(h - I), U = N + w * q, D = A * U + k * K(A / g) - L, H = U + (k - w * I) / q;
      A -= T = q ? D / H : 0;
    } while (Math.abs(T) > B && --z > 0);
  }
  return [A, -M - r * dt(h - A * A)];
}
function sg(t, n) {
  for (var e = 0, r = 1, a = 0.5, i = 50; ; ) {
    var u = a * a, o = Math.sqrt(a), s = Math.asin(1 / Math.sqrt(1 + u)), l = 1 - u + a * (1 + u) * s, c = (1 - o) / l, f = Math.sqrt(c), h = c * (1 + u), g = f * (1 - u), M = h - t * t, p = Math.sqrt(M), v = n + g + a * p;
    if (Math.abs(r - e) < li || --i === 0 || v === 0)
      break;
    v > 0 ? e = a : r = a, a = 0.5 * (e + r);
  }
  if (!i)
    return null;
  var m = Math.asin(o), b = Math.cos(m), _ = 1 / b, S = 2 * o * b, E = (-3 * a + s * (1 + 3 * u)) * S, y = (-l * b - (1 - o) * E) / (l * l), w = 0.5 * y / f, k = (1 - u) * w - 2 * a * f * S, N = -2 * _ * k, L = -_ * S, A = -_ * (a * (1 + u) * y + c * (1 + 3 * u) * S);
  return [P / 4 * (t * (N + L * p) + A * Math.asin(t / Math.sqrt(h))), m];
}
d.geo.gringorten = Vo(Vc);
function lg(t, n, e) {
  if (!t) {
    var a = ji(n, 1 - e);
    return [[0, a[0] / a[1]], [1 / a[1], 0], [a[2] / a[1], 0]];
  }
  var r = ji(t, e);
  if (!n)
    return [[r[0], 0], [r[1], 0], [r[2], 0]];
  var a = ji(n, 1 - e), i = a[1] * a[1] + e * r[0] * r[0] * a[0] * a[0];
  return [[r[0] * a[2] / i, r[1] * r[2] * a[0] * a[1] / i], [r[1] * a[1] / i, -r[0] * r[2] * a[0] * a[2] / i], [r[2] * a[1] * a[2] / i, -e * r[0] * r[1] * a[0] / i]];
}
function ji(t, n) {
  var e, r, a, i, u;
  if (n < B)
    return i = Math.sin(t), r = Math.cos(t), e = 0.25 * n * (t - i * r), [i - e * r, r + e * i, 1 - 0.5 * n * i * i, t - e];
  if (n >= 1 - B)
    return e = 0.25 * (1 - n), r = tg(t), i = K1(t), a = 1 / r, u = r * Bc(t), [i + e * (u - t) / (r * r), a - e * i * a * (u - t), a + e * i * a * (u + t), 2 * Math.atan(Math.exp(t)) - F + e * (u - t) / r];
  var o = [1, 0, 0, 0, 0, 0, 0, 0, 0], s = [Math.sqrt(n), 0, 0, 0, 0, 0, 0, 0, 0], l = 0;
  for (r = Math.sqrt(1 - n), u = 1; Math.abs(s[l] / o[l]) > B && l < 8; )
    e = o[l++], s[l] = 0.5 * (e - r), o[l] = 0.5 * (e + r), r = dt(e * r), u *= 2;
  a = u * o[l] * t;
  do
    i = s[l] * Math.sin(r = a) / o[l], a = 0.5 * (K(i) + a);
  while (--l);
  return [Math.sin(a), i = Math.cos(a), i / Math.cos(a - r), a];
}
function cg(t, n, e) {
  var r = Math.abs(t), a = Math.abs(n), i = Bc(a);
  if (r) {
    var u = 1 / Math.sin(r), o = 1 / (Math.tan(r) * Math.tan(r)), s = -(o + e * i * i * u * u - 1 + e), l = (e - 1) * o, c = 0.5 * (-s + Math.sqrt(s * s - 4 * l));
    return [qe(Math.atan(1 / Math.sqrt(c)), e) * at(t), qe(Math.atan(dt((c / o - 1) / e)), 1 - e) * at(n)];
  }
  return [0, qe(Math.atan(i), 1 - e) * at(n)];
}
function qe(t, n) {
  if (!n)
    return t;
  if (n === 1)
    return Math.log(Math.tan(t / 2 + P / 4));
  for (var e = 1, r = Math.sqrt(1 - n), a = Math.sqrt(n), i = 0; Math.abs(a) > B; i++) {
    if (t % P) {
      var u = Math.atan(r * Math.tan(t) / e);
      u < 0 && (u += P), t += u + ~~(t / P) * P;
    } else
      t += t;
    a = (e + r) / 2, r = Math.sqrt(e * r), a = ((e = a) - r) / 2;
  }
  return t / (Math.pow(2, i) * e);
}
function $o(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), a = qe(F, r * r), i = -1, u = Math.log(Math.tan(P / 4 + Math.abs(n) / 2)), o = Math.exp(i * u) / Math.sqrt(e), s = fg(o * Math.cos(i * t), o * Math.sin(i * t)), l = cg(s[0], s[1], r * r);
  return [-l[1], (n >= 0 ? 1 : -1) * (0.5 * a - l[0])];
}
function fg(t, n) {
  var e = t * t, r = n + 1, a = 1 - e - n * n;
  return [0.5 * ((t >= 0 ? F : -F) - Math.atan2(a, 2 * t)), -0.25 * Math.log(a * a + 4 * e) + 0.5 * Math.log(r * r + e)];
}
function hg(t, n) {
  var e = n[0] * n[0] + n[1] * n[1];
  return [(t[0] * n[0] + t[1] * n[1]) / e, (t[1] * n[0] - t[0] * n[1]) / e];
}
$o.invert = function(t, n) {
  var e = (Math.SQRT2 - 1) / (Math.SQRT2 + 1), r = Math.sqrt(1 - e * e), a = qe(F, r * r), i = -1, u = lg(0.5 * a - n, -t, r * r), o = hg(u[0], u[1]), s = Math.atan2(o[1], o[0]) / i;
  return [s, 2 * Math.atan(Math.exp(0.5 / i * Math.log(e * o[0] * o[0] + e * o[1] * o[1]))) - F];
};
d.geo.guyou = Vo($o);
function $c(t) {
  var n = Math.sin(t), e = Math.cos(t), r = qs(t);
  r.invert = qs(-t);
  function a(i, u) {
    var o = r(i, u);
    i = o[0], u = o[1];
    var s = Math.sin(u), l = Math.cos(u), c = Math.cos(i), f = Ot(n * s + e * l * c), h = Math.sin(f), g = Math.abs(h) > B ? f / h : 1;
    return [g * e * Math.sin(i), (Math.abs(i) > F ? g : -g) * (n * l - e * s * c)];
  }
  return a.invert = function(i, u) {
    var o = Math.sqrt(i * i + u * u), s = -Math.sin(o), l = Math.cos(o), c = o * l, f = -u * s, h = o * n, g = dt(c * c + f * f - h * h), M = Math.atan2(c * h + f * g, f * h - c * g), p = (o > F ? -1 : 1) * Math.atan2(i * s, o * Math.cos(M) * l + u * Math.sin(M) * s);
    return r.invert(p, M);
  }, a;
}
function qs(t) {
  var n = Math.sin(t), e = Math.cos(t);
  return function(r, a) {
    var i = Math.cos(a), u = Math.cos(r) * i, o = Math.sin(r) * i, s = Math.sin(a);
    return [Math.atan2(o, u * e - s * n), K(s * e + u * n)];
  };
}
function gg() {
  var t = 0, n = Dt($c), e = n(t), r = e.rotate, a = e.stream, i = d.geo.circle();
  return e.parallel = function(u) {
    if (!arguments.length)
      return t / P * 180;
    var o = e.rotate();
    return n(t = u * P / 180).rotate(o);
  }, e.rotate = function(u) {
    return arguments.length ? (r.call(e, [u[0], u[1] - t / P * 180]), i.origin([-u[0], -u[1]]), e) : (u = r.call(e), u[1] += t / P * 180, u);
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
(d.geo.hammerRetroazimuthal = gg).raw = $c;
var Ui = d.geo.azimuthalEqualArea.raw;
function Xc(t, n) {
  if (arguments.length < 2 && (n = t), n === 1)
    return Ui;
  if (n === 1 / 0)
    return Wc;
  function e(r, a) {
    var i = Ui(r / n, a);
    return i[0] *= t, i;
  }
  return e.invert = function(r, a) {
    var i = Ui.invert(r / t, a);
    return i[0] *= n, i;
  }, e;
}
function pg() {
  var t = 2, n = Dt(Xc), e = n(t);
  return e.coefficient = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
function Wc(t, n) {
  return [t * Math.cos(n) / Math.cos(n /= 2), 2 * Math.sin(n)];
}
Wc.invert = function(t, n) {
  var e = 2 * K(n / 2);
  return [t * Math.cos(e / 2) / Math.cos(e), e];
};
(d.geo.hammer = pg).raw = Xc;
function xa(t, n) {
  for (var e = Math.sin(n) * (n < 0 ? 2.43763 : 2.67595), r = 0, a; r < 20 && (n -= a = (n + Math.sin(n) - e) / (1 + Math.cos(n)), !(Math.abs(a) < B)); r++)
    ;
  return [0.85 * t * Math.cos(n *= 0.5), Math.sin(n) * (n < 0 ? 1.93052 : 1.75859)];
}
xa.invert = function(t, n) {
  var e = Math.abs(e = n * (n < 0 ? 0.5179951515653813 : 0.5686373742600607)) > 1 - B ? e > 0 ? F : -F : K(e);
  return [1.1764705882352942 * t / Math.cos(e), Math.abs(e = ((e += e) + Math.sin(e)) * (n < 0 ? 0.4102345310814193 : 0.3736990601468637)) > 1 - B ? e > 0 ? F : -F : K(e)];
};
(d.geo.hatano = function() {
  return J(xa);
}).raw = xa;
var Ea = 41 + 48 / 36 + 37 / 3600;
function Jc(t) {
  var n = d.geo.cylindricalEqualArea.raw(0), e = Ea * P / 180, r = 2 * P, a = d.geo.collignon.raw(P, e)[0] - d.geo.collignon.raw(-P, e)[0], i = n(0, e)[1], u = d.geo.collignon.raw(0, e)[1], o = d.geo.collignon.raw(0, F)[1] - u, s = 2 * P / t;
  function l(c, f) {
    var h, g = Math.abs(f);
    if (g > e) {
      var M = Math.min(t - 1, Math.max(0, Math.floor((c + P) / s)));
      c += P * (t - 1) / t - M * s, h = d.geo.collignon.raw(c, g), h[0] = h[0] * r / a - r * (t - 1) / (2 * t) + M * r / t, h[1] = i + (h[1] - u) * 4 * o / r, f < 0 && (h[1] = -h[1]);
    } else
      h = n(c, f);
    return h[0] /= 2, h;
  }
  return l.invert = function(c, f) {
    c *= 2;
    var h = Math.abs(f);
    if (h > i) {
      var g = Math.min(t - 1, Math.max(0, Math.floor((c + P) / s)));
      c = (c + P * (t - 1) / t - g * s) * a / r;
      var M = d.geo.collignon.raw.invert(c, 0.25 * (h - i) * r / o + u);
      return M[0] -= P * (t - 1) / t - g * s, f < 0 && (M[1] = -M[1]), M;
    }
    return n.invert(c, f);
  }, l;
}
function dg() {
  var t = 2, n = Dt(Jc), e = n(t), r = e.stream;
  e.lobes = function(i) {
    return arguments.length ? n(t = +i) : t;
  }, e.stream = function(i) {
    var u = e.rotate(), o = r(i), s = (e.rotate([0, 0]), r(i));
    return e.rotate(u), o.sphere = function() {
      d.geo.stream(a(), s);
    }, o;
  };
  function a() {
    var i = 180 / t;
    return {
      type: "Polygon",
      coordinates: [d.range(-180, 180 + i / 2, i).map(function(u, o) {
        return [u, o & 1 ? 90 - 1e-6 : Ea];
      }).concat(d.range(180, -180 - i / 2, -i).map(function(u, o) {
        return [u, o & 1 ? -90 + 1e-6 : -Ea];
      }))]
    };
  }
  return e;
}
(d.geo.healpix = dg).raw = Jc;
function Kc(t) {
  var n = 1 + t, e = Math.sin(1 / n), r = K(e), a = 2 * Math.sqrt(P / (i = P + 4 * r * n)), i, u = 0.5 * a * (n + Math.sqrt(t * (2 + t))), o = t * t, s = n * n;
  function l(c, f) {
    var h = 1 - Math.sin(f), g, M;
    if (h && h < 2) {
      var p = F - f, v = 25, m;
      do {
        var b = Math.sin(p), _ = Math.cos(p), S = r + Math.atan2(b, n - _), E = 1 + s - 2 * n * _;
        p -= m = (p - o * r - n * b + E * S - 0.5 * h * i) / (2 * n * b * S);
      } while (Math.abs(m) > li && --v > 0);
      g = a * Math.sqrt(E), M = c * S / P;
    } else
      g = a * (t + h), M = c * r / P;
    return [g * Math.sin(M), u - g * Math.cos(M)];
  }
  return l.invert = function(c, f) {
    var h = c * c + (f -= u) * f, g = (1 + s - h / (a * a)) / (2 * n), M = Ot(g), p = Math.sin(M), v = r + Math.atan2(p, n - g);
    return [K(c / Math.sqrt(h)) * P / v, K(1 - 2 * (M - o * r - n * p + (1 + s - 2 * n * g) * v) / i)];
  }, l;
}
function Mg() {
  var t = 1, n = Dt(Kc), e = n(t);
  return e.ratio = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(d.geo.hill = Mg).raw = Kc;
var fi = 0.7109889596207567, me = 0.0528035274542;
function Pa(t, n) {
  return n > -fi ? (t = ve(t, n), t[1] += me, t) : Ln(t, n);
}
Pa.invert = function(t, n) {
  return n > -fi ? ve.invert(t, n - me) : Ln.invert(t, n);
};
(d.geo.sinuMollweide = function() {
  return J(Pa).rotate([-20, -55]);
}).raw = Pa;
function Na(t, n) {
  return Math.abs(n) > fi ? (t = ve(t, n), t[1] -= n > 0 ? me : -me, t) : Ln(t, n);
}
Na.invert = function(t, n) {
  return Math.abs(n) > fi ? ve.invert(t, n + (n > 0 ? me : -me)) : Ln.invert(t, n);
};
(d.geo.homolosine = function() {
  return J(Na);
}).raw = Na;
function Aa(t, n) {
  return [3 * t / (2 * P) * Math.sqrt(P * P / 3 - n * n), n];
}
Aa.invert = function(t, n) {
  return [2 / 3 * P * t / Math.sqrt(P * P / 3 - n * n), n];
};
(d.geo.kavrayskiy7 = function() {
  return J(Aa);
}).raw = Aa;
function tf(t) {
  function n(e, r) {
    if (Math.abs(Math.abs(r) - F) < B)
      return [0, r < 0 ? -2 : 2];
    var a = Math.sin(r), i = Math.pow((1 + a) / (1 - a), t / 2), u = 0.5 * (i + 1 / i) + Math.cos(e *= t);
    return [2 * Math.sin(e) / u, (i - 1 / i) / u];
  }
  return n.invert = function(e, r) {
    var a = Math.abs(r);
    if (Math.abs(a - 2) < B)
      return e ? null : [0, at(r) * F];
    if (a > 2)
      return null;
    e /= 2, r /= 2;
    var i = e * e, u = r * r, o = 2 * r / (1 + i + u);
    return o = Math.pow((1 + o) / (1 - o), 1 / t), [Math.atan2(2 * e, 1 - i - u) / t, K((o - 1) / (o + 1))];
  }, n;
}
function vg() {
  var t = 0.5, n = Dt(tf), e = n(t);
  return e.spacing = function(r) {
    return arguments.length ? n(t = +r) : t;
  }, e;
}
(d.geo.lagrange = vg).raw = tf;
function za(t, n) {
  return [t * (1 + Math.sqrt(Math.cos(n))) / 2, n / (Math.cos(n / 2) * Math.cos(t / 6))];
}
za.invert = function(t, n) {
  var e = Math.abs(t), r = Math.abs(n), a = P / Math.SQRT2, i = B, u = F;
  r < a ? u *= r / a : i += 6 * Ot(a / r);
  for (var o = 0; o < 25; o++) {
    var s = Math.sin(u), l = dt(Math.cos(u)), c = Math.sin(u / 2), f = Math.cos(u / 2), h = Math.sin(i / 6), g = Math.cos(i / 6), M = 0.5 * i * (1 + l) - e, p = u / (f * g) - r, v = l ? -0.25 * i * s / l : 0, m = 0.5 * (1 + l), b = (1 + 0.5 * u * c / f) / (f * g), _ = u / f * (h / 6) / (g * g), S = v * _ - b * m, E = (M * _ - p * m) / S, y = (p * v - M * b) / S;
    if (u -= E, i -= y, Math.abs(E) < B && Math.abs(y) < B)
      break;
  }
  return [t < 0 ? -i : i, n < 0 ? -u : u];
};
(d.geo.larrivee = function() {
  return J(za);
}).raw = za;
function qa(t, n) {
  var e = t * t, r = n * n;
  return [t * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)), n * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))];
}
qa.invert = function(t, n) {
  var e = at(t) * P, r = n / 2, a = 50;
  do {
    var i = e * e, u = r * r, o = e * r, s = e * (0.975534 + u * (-0.119161 + i * -0.0143059 + u * -0.0547009)) - t, l = r * (1.00384 + i * (0.0802894 + u * -0.02855 + i * 199025e-9) + u * (0.0998909 + u * -0.0491032)) - n, c = 0.975534 - u * (0.119161 + 3 * i * 0.0143059 + u * 0.0547009), f = -o * (2 * 0.119161 + 4 * 0.0547009 * u + 2 * 0.0143059 * i), h = o * (2 * 0.0802894 + 4 * 199025e-9 * i + 2 * -0.02855 * u), g = 1.00384 + i * (0.0802894 + 199025e-9 * i) + u * (3 * (0.0998909 - 0.02855 * i) - 5 * 0.0491032 * u), M = f * h - g * c, p = (l * f - s * g) / M, v = (s * h - l * c) / M;
    e -= p, r -= v;
  } while ((Math.abs(p) > B || Math.abs(v) > B) && --a > 0);
  return a && [e, r];
};
(d.geo.laskowski = function() {
  return J(qa);
}).raw = qa;
function Ta(t, n) {
  return [Math.sin(t) / Math.cos(n), Math.tan(n) * Math.cos(t)];
}
Ta.invert = function(t, n) {
  var e = t * t, r = n * n, a = r + 1, i = t ? Math.SQRT1_2 * Math.sqrt((a - Math.sqrt(e * e + 2 * e * (r - 1) + a * a)) / e + 1) : 1 / Math.sqrt(a);
  return [K(t * i), at(n) * Ot(i)];
};
(d.geo.littrow = function() {
  return J(Ta);
}).raw = Ta;
function Ts(t) {
  var n = Math.cos(t), e = Math.tan(P / 4 + t / 2);
  function r(a, i) {
    var u = i - t, o = Math.abs(u) < B ? a * n : Math.abs(o = P / 4 + i / 2) < B || Math.abs(Math.abs(o) - F) < B ? 0 : a * u / Math.log(Math.tan(o) / e);
    return [o, u];
  }
  return r.invert = function(a, i) {
    var u, o = i + t;
    return [Math.abs(i) < B ? a / n : Math.abs(u = P / 4 + o / 2) < B || Math.abs(Math.abs(u) - F) < B ? 0 : a * Math.log(Math.tan(u) / e) / i, o];
  }, r;
}
(d.geo.loximuthal = function() {
  return we(Ts).parallel(40);
}).raw = Ts;
function La(t, n) {
  return [t, 1.25 * Math.log(Math.tan(P / 4 + 0.4 * n))];
}
La.invert = function(t, n) {
  return [t, 2.5 * Math.atan(Math.exp(0.8 * n)) - 0.625 * P];
};
(d.geo.miller = function() {
  return J(La);
}).raw = La;
function nf(t) {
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
      var p = h * h + g * g, v, m;
      u -= v = (c * h + f * g) / p, o -= m = (f * h - c * g) / p;
    } while (Math.abs(v) + Math.abs(m) > B * B && --i > 0);
    if (i) {
      var b = Math.sqrt(u * u + o * o), _ = 2 * Math.atan(b * 0.5), S = Math.sin(_);
      return [Math.atan2(u * S, b * Math.cos(_)), b ? K(o * S / b) : 0];
    }
  }, e;
}
var Ls = {
  alaska: [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]],
  gs48: [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]],
  gs50: [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]],
  miller: [[0.9245, 0], [0, 0], [0.01943, 0]],
  lee: [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]]
};
function mg() {
  var t = Ls.miller, n = Dt(nf), e = n(t);
  return e.coefficients = function(r) {
    return arguments.length ? n(t = typeof r == "string" ? Ls[r] : r) : t;
  }, e;
}
(d.geo.modifiedStereographic = mg).raw = nf;
function Ca(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), a = Math.asin(7 * Math.sin(n) / (3 * e));
  return [e * t * (2 * Math.cos(2 * a / 3) - 1) / r, 9 * Math.sin(a / 3) / r];
}
Ca.invert = function(t, n) {
  var e = Math.sqrt(6), r = Math.sqrt(7), a = 3 * K(n * r / 9);
  return [t * r / (e * (2 * Math.cos(2 * a / 3) - 1)), K(Math.sin(a) * 3 * e / 7)];
};
(d.geo.mtFlatPolarParabolic = function() {
  return J(Ca);
}).raw = Ca;
function Da(t, n) {
  for (var e = (1 + Math.SQRT1_2) * Math.sin(n), r = n, a = 0, i; a < 25 && (r -= i = (Math.sin(r / 2) + Math.sin(r) - e) / (0.5 * Math.cos(r / 2) + Math.cos(r)), !(Math.abs(i) < B)); a++)
    ;
  return [t * (1 + 2 * Math.cos(r) / Math.cos(r / 2)) / (3 * Math.SQRT2), 2 * Math.sqrt(3) * Math.sin(r / 2) / Math.sqrt(2 + Math.SQRT2)];
}
Da.invert = function(t, n) {
  var e = n * Math.sqrt(2 + Math.SQRT2) / (2 * Math.sqrt(3)), r = 2 * K(e);
  return [3 * Math.SQRT2 * t / (1 + 2 * Math.cos(r) / Math.cos(r / 2)), K((e + Math.sin(r)) / (1 + Math.SQRT1_2))];
};
(d.geo.mtFlatPolarQuartic = function() {
  return J(Da);
}).raw = Da;
function Ra(t, n) {
  for (var e = Math.sqrt(6 / (4 + P)), r = (1 + P / 4) * Math.sin(n), a = n / 2, i = 0, u; i < 25 && (a -= u = (a / 2 + Math.sin(a) - r) / (0.5 + Math.cos(a)), !(Math.abs(u) < B)); i++)
    ;
  return [e * (0.5 + Math.cos(a)) * t / 1.5, e * a];
}
Ra.invert = function(t, n) {
  var e = Math.sqrt(6 / (4 + P)), r = n / e;
  return Math.abs(Math.abs(r) - F) < B && (r = r < 0 ? -F : F), [1.5 * t / (e * (0.5 + Math.cos(r))), K((r / 2 + Math.sin(r)) / (1 + P / 4))];
};
(d.geo.mtFlatPolarSinusoidal = function() {
  return J(Ra);
}).raw = Ra;
function Ia(t, n) {
  var e = n * n, r = e * e;
  return [t * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))), n * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))];
}
Ia.invert = function(t, n) {
  var e = n, r = 25, a;
  do {
    var i = e * e, u = i * i;
    e -= a = (e * (1.007226 + i * (0.015085 + u * (-0.044475 + 0.028874 * i - 5916e-6 * u))) - n) / (1.007226 + i * (0.015085 * 3 + u * (-0.044475 * 7 + 0.028874 * 9 * i - 5916e-6 * 11 * u)));
  } while (Math.abs(a) > B && --r > 0);
  return [t / (0.8707 + (i = e * e) * (-0.131979 + i * (-0.013791 + i * i * i * (3971e-6 - 1529e-6 * i)))), e];
};
(d.geo.naturalEarth = function() {
  return J(Ia);
}).raw = Ia;
function Oa(t, n) {
  return [t * (1 + Math.cos(n)) / 2, 2 * (n - Math.tan(n / 2))];
}
Oa.invert = function(t, n) {
  for (var e = n / 2, r = 0, a = 1 / 0; r < 10 && Math.abs(a) > B; r++) {
    var i = Math.cos(n / 2);
    n -= a = (n - Math.tan(n / 2) - e) / (1 - 0.5 / (i * i));
  }
  return [2 * t / (1 + Math.cos(n)), n];
};
(d.geo.nellHammer = function() {
  return J(Oa);
}).raw = Oa;
var Xo = 1.0148, Wo = 0.23185, Jo = -0.14499, Ko = 0.02406, _g = Xo, yg = 5 * Wo, wg = 7 * Jo, bg = 9 * Ko, ur = 1.790857183;
function Fa(t, n) {
  var e = n * n;
  return [t, n * (Xo + e * e * (Wo + e * (Jo + Ko * e)))];
}
Fa.invert = function(t, n) {
  n > ur ? n = ur : n < -ur && (n = -ur);
  var e = n, r;
  do {
    var a = e * e;
    e -= r = (e * (Xo + a * a * (Wo + a * (Jo + Ko * a))) - n) / (_g + a * a * (yg + a * (wg + bg * a)));
  } while (Math.abs(r) > B);
  return [t, e];
};
(d.geo.patterson = function() {
  return J(Fa);
}).raw = Fa;
var Cs = Vo($o);
(d.geo.peirceQuincuncial = function() {
  return Cs().quincuncial(!0).rotate([-90, -90, 45]).clipAngle(180 - 1e-6);
}).raw = Cs.raw;
function ja(t, n) {
  if (Math.abs(n) < B)
    return [t, 0];
  var e = Math.tan(n), r = t * Math.sin(n);
  return [Math.sin(r) / e, n + (1 - Math.cos(r)) / e];
}
ja.invert = function(t, n) {
  if (Math.abs(n) < B)
    return [t, 0];
  var e = t * t + n * n, r = n * 0.5, a = 10, i;
  do {
    var u = Math.tan(r), o = 1 / Math.cos(r), s = e - 2 * n * r + r * r;
    r -= i = (u * s + 2 * (r - n)) / (2 + s * o * o + 2 * (r - n) * u);
  } while (Math.abs(i) > B && --a > 0);
  return u = Math.tan(r), [(Math.abs(n) < Math.abs(r + 1 / u) ? K(t * u) : at(t) * (Ot(Math.abs(t * u)) + F)) / Math.sin(r), r];
};
(d.geo.polyconic = function() {
  return J(ja);
}).raw = ja;
function Ds(t) {
  var n = Math.sin(t);
  function e(r, a) {
    var i = n ? Math.tan(r * n / 2) / n : r / 2;
    if (!a)
      return [2 * i, -t];
    var u = 2 * Math.atan(i * Math.sin(a)), o = 1 / Math.tan(a);
    return [Math.sin(u) * o, a + (1 - Math.cos(u)) * o - t];
  }
  return e.invert = function(r, a) {
    if (Math.abs(a += t) < B)
      return [n ? 2 * Math.atan(n * r / 2) / n : r, 0];
    var i = r * r + a * a, u = 0, o = 10, s;
    do {
      var l = Math.tan(u), c = 1 / Math.cos(u), f = i - 2 * a * u + u * u;
      u -= s = (l * f + 2 * (u - a)) / (2 + f * c * c + 2 * (u - a) * l);
    } while (Math.abs(s) > B && --o > 0);
    var h = r * (l = Math.tan(u)), g = Math.tan(Math.abs(a) < Math.abs(u + 1 / l) ? K(h) * 0.5 : Ot(h) * 0.5 + P / 4) / Math.sin(u);
    return [n ? 2 * Math.atan(n * g) / n : 2 * g, u];
  }, e;
}
(d.geo.rectangularPolyconic = function() {
  return we(Ds);
}).raw = Ds;
var Rt = [[0.9986, -0.062], [1, 0], [0.9986, 0.062], [0.9954, 0.124], [0.99, 0.186], [0.9822, 0.248], [0.973, 0.31], [0.96, 0.372], [0.9427, 0.434], [0.9216, 0.4958], [0.8962, 0.5571], [0.8679, 0.6176], [0.835, 0.6769], [0.7986, 0.7346], [0.7597, 0.7903], [0.7186, 0.8435], [0.6732, 0.8936], [0.6213, 0.9394], [0.5722, 0.9761], [0.5322, 1]];
Rt.forEach(function(t) {
  t[1] *= 1.0144;
});
function Ua(t, n) {
  var e = Math.min(18, Math.abs(n) * 36 / P), r = Math.floor(e), a = e - r, i = (f = Rt[r])[0], u = f[1], o = (f = Rt[++r])[0], s = f[1], l = (f = Rt[Math.min(19, ++r)])[0], c = f[1], f;
  return [t * (o + a * (l - i) / 2 + a * a * (l - 2 * o + i) / 2), (n > 0 ? F : -F) * (s + a * (c - u) / 2 + a * a * (c - 2 * s + u) / 2)];
}
Ua.invert = function(t, n) {
  var e = n / F, r = e * 90, a = Math.min(18, Math.abs(r / 5)), i = Math.max(0, Math.floor(a));
  do {
    var u = Rt[i][1], o = Rt[i + 1][1], s = Rt[Math.min(19, i + 2)][1], l = s - u, c = s - 2 * o + u, f = 2 * (Math.abs(e) - o) / l, h = c / l, g = f * (1 - h * f * (1 - 2 * h * f));
    if (g >= 0 || i === 1) {
      r = (n >= 0 ? 5 : -5) * (g + a);
      var M = 50, p;
      do
        a = Math.min(18, Math.abs(r) / 5), i = Math.floor(a), g = a - i, u = Rt[i][1], o = Rt[i + 1][1], s = Rt[Math.min(19, i + 2)][1], r -= (p = (n >= 0 ? F : -F) * (o + g * (s - u) / 2 + g * g * (s - 2 * o + u) / 2) - n) * Tt;
      while (Math.abs(p) > li && --M > 0);
      break;
    }
  } while (--i >= 0);
  var v = Rt[i][0], m = Rt[i + 1][0], b = Rt[Math.min(19, i + 2)][0];
  return [t / (m + g * (b - v) / 2 + g * g * (b - 2 * m + v) / 2), r * Nt];
};
(d.geo.robinson = function() {
  return J(Ua);
}).raw = Ua;
function Sg(t) {
  function n(e, r) {
    var a = Math.cos(r), i = (t - 1) / (t - a * Math.cos(e));
    return [i * a * Math.sin(e), i * Math.sin(r)];
  }
  return n.invert = function(e, r) {
    var a = e * e + r * r, i = Math.sqrt(a), u = (t - Math.sqrt(1 - a * (t + 1) / (t - 1))) / ((t - 1) / i + i / (t - 1));
    return [Math.atan2(e * u, i * Math.sqrt(1 - u * u)), i ? K(r * u / i) : 0];
  }, n;
}
function ef(t, n) {
  var e = Sg(t);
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
function kg() {
  var t = 1.4, n = 0, e = Dt(ef), r = e(t, n);
  return r.distance = function(a) {
    return arguments.length ? e(t = +a, n) : t;
  }, r.tilt = function(a) {
    return arguments.length ? e(t, n = a * P / 180) : n * 180 / P;
  }, r;
}
(d.geo.satellite = kg).raw = ef;
function Ga(t, n) {
  var e = Math.tan(n / 2), r = Math.sin(P / 4 * e);
  return [t * (0.74482 - 0.34588 * r * r), 1.70711 * e];
}
Ga.invert = function(t, n) {
  var e = n / 1.70711, r = Math.sin(P / 4 * e);
  return [t / (0.74482 - 0.34588 * r * r), 2 * Math.atan(e)];
};
(d.geo.times = function() {
  return J(Ga);
}).raw = Ga;
function rf(t) {
  if (!t)
    return d.geo.azimuthalEquidistant.raw;
  var n = -t / 2, e = -n, r = t * t, a = Math.tan(e), i = 0.5 / Math.sin(e);
  function u(o, s) {
    var l = Ot(Math.cos(s) * Math.cos(o - n)), c = Ot(Math.cos(s) * Math.cos(o - e)), f = s < 0 ? -1 : 1;
    return l *= l, c *= c, [(l - c) / (2 * t), f * dt(4 * r * c - (r - l + c) * (r - l + c)) / (2 * t)];
  }
  return u.invert = function(o, s) {
    var l = s * s, c = Math.cos(Math.sqrt(l + (h = o + n) * h)), f = Math.cos(Math.sqrt(l + (h = o + e) * h)), h, g;
    return [Math.atan2(g = c - f, h = (c + f) * a), (s < 0 ? -1 : 1) * Ot(Math.sqrt(h * h + g * g) * i)];
  }, u;
}
function xg() {
  var t = [[0, 0], [0, 0]], n = Dt(rf), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(a) {
    if (!arguments.length)
      return t;
    t = a;
    var i = d.geo.interpolate(a[0], a[1]), u = i(0.5), o = d.geo.rotation([-u[0], -u[1]])(a[0]), s = i.distance * 0.5, l = -K(Math.sin(o[1] * Nt) / Math.sin(s));
    return o[0] > 0 && (l = P - l), r.call(o, [-u[0], -u[1], -l * Tt]), n(s * 2);
  }, e;
}
(d.geo.twoPointEquidistant = xg).raw = rf;
function af(t) {
  var n = Math.cos(t);
  function e(r, a) {
    var i = d.geo.gnomonic.raw(r, a);
    return i[0] *= n, i;
  }
  return e.invert = function(r, a) {
    return d.geo.gnomonic.raw.invert(r / n, a);
  }, e;
}
function Eg() {
  var t = [[0, 0], [0, 0]], n = Dt(af), e = n(0), r = e.rotate;
  return delete e.rotate, e.points = function(a) {
    if (!arguments.length)
      return t;
    t = a;
    var i = d.geo.interpolate(a[0], a[1]), u = i(0.5), o = d.geo.rotation([-u[0], -u[1]])(a[0]), s = i.distance * 0.5, l = -K(Math.sin(o[1] * Nt) / Math.sin(s));
    return o[0] > 0 && (l = P - l), r.call(o, [-u[0], -u[1], -l * Tt]), n(s);
  }, e;
}
(d.geo.twoPointAzimuthal = Eg).raw = af;
function Ba(t, n) {
  if (Math.abs(n) < B)
    return [t, 0];
  var e = Math.abs(n / F), r = K(e);
  if (Math.abs(t) < B || Math.abs(Math.abs(n) - F) < B)
    return [0, at(n) * P * Math.tan(r / 2)];
  var a = Math.cos(r), i = Math.abs(P / t - t / P) / 2, u = i * i, o = a / (e + a - 1), s = o * (2 / e - 1), l = s * s, c = l + u, f = o - l, h = u + o;
  return [at(t) * P * (i * f + Math.sqrt(u * f * f - c * (o * o - l))) / c, at(n) * P * (s * h - i * Math.sqrt((u + 1) * c - h * h)) / c];
}
Ba.invert = function(t, n) {
  if (Math.abs(n) < B)
    return [t, 0];
  if (Math.abs(t) < B)
    return [0, F * Math.sin(2 * Math.atan(n / P))];
  var e = (t /= P) * t, r = (n /= P) * n, a = e + r, i = a * a, u = -Math.abs(n) * (1 + a), o = u - 2 * r + e, s = -2 * u + 1 + 2 * r + i, l = r / s + (2 * o * o * o / (s * s * s) - 9 * u * o / (s * s)) / 27, c = (u - o * o / (3 * s)) / s, f = 2 * Math.sqrt(-c / 3), h = Ot(3 * l / (c * f)) / 3;
  return [P * (a - 1 + Math.sqrt(1 + 2 * (e - r) + i)) / (2 * t), at(n) * P * (-f * Math.cos(h + P / 3) - o / (3 * s))];
};
(d.geo.vanDerGrinten = function() {
  return J(Ba);
}).raw = Ba;
function Ha(t, n) {
  if (Math.abs(n) < B)
    return [t, 0];
  var e = Math.abs(n / F), r = K(e);
  if (Math.abs(t) < B || Math.abs(Math.abs(n) - F) < B)
    return [0, at(n) * P * Math.tan(r / 2)];
  var a = Math.cos(r), i = Math.abs(P / t - t / P) / 2, u = i * i, o = a * (Math.sqrt(1 + u) - i * a) / (1 + u * e * e);
  return [at(t) * P * o, at(n) * P * dt(1 - o * (2 * i + o))];
}
Ha.invert = function(t, n) {
  if (!t)
    return [0, F * Math.sin(2 * Math.atan(n / P))];
  var e = Math.abs(t / P), r = (1 - e * e - (n /= P) * n) / (2 * e), a = r * r, i = Math.sqrt(a + 1);
  return [at(t) * P * (i - r), at(n) * F * Math.sin(2 * Math.atan2(Math.sqrt((1 - 2 * r * e) * (r + i) - e), Math.sqrt(i + r + e)))];
};
(d.geo.vanDerGrinten2 = function() {
  return J(Ha);
}).raw = Ha;
function Za(t, n) {
  if (Math.abs(n) < B)
    return [t, 0];
  var e = n / F, r = K(e);
  if (Math.abs(t) < B || Math.abs(Math.abs(n) - F) < B)
    return [0, P * Math.tan(r / 2)];
  var a = (P / t - t / P) / 2, i = e / (1 + Math.cos(r));
  return [P * (at(t) * dt(a * a + 1 - i * i) - a), P * i];
}
Za.invert = function(t, n) {
  if (!n)
    return [t, 0];
  var e = n / P, r = (P * P * (1 - e * e) - t * t) / (2 * P * t);
  return [t ? P * (at(t) * Math.sqrt(r * r + 1) - r) : 0, F * Math.sin(2 * Math.atan(e))];
};
(d.geo.vanDerGrinten3 = function() {
  return J(Za);
}).raw = Za;
function Ya(t, n) {
  if (!n)
    return [t, 0];
  var e = Math.abs(n);
  if (!t || e === F)
    return [0, n];
  var r = e / F, a = r * r, i = (8 * r - a * (a + 2) - 5) / (2 * a * (r - 1)), u = i * i, o = r * i, s = a + u + 2 * o, l = r + 3 * i, c = t / F, f = c + 1 / c, h = at(Math.abs(t) - F) * Math.sqrt(f * f - 4), g = h * h, M = s * (a + u * g - 1) + (1 - a) * (a * (l * l + 4 * u) + 12 * o * u + 4 * u * u), p = (h * (s + u - 1) + 2 * dt(M)) / (4 * s + g);
  return [at(t) * F * p, at(n) * F * dt(1 + h * Math.abs(p) - p * p)];
}
Ya.invert = function(t, n) {
  if (!t || !n)
    return [t, n];
  n /= P;
  var e = at(t) * t / F, r = (e * e - 1 + 4 * n * n) / Math.abs(e), a = r * r, i = 2 * n, u = 50;
  do {
    var o = i * i, s = (8 * i - o * (o + 2) - 5) / (2 * o * (i - 1)), l = (3 * i - o * i - 10) / (2 * o * i), c = s * s, f = i * s, h = i + s, g = h * h, M = i + 3 * s, p = g * (o + c * a - 1) + (1 - o) * (o * (M * M + 4 * c) + c * (12 * f + 4 * c)), v = -2 * h * (4 * f * c + (1 - 4 * o + 3 * o * o) * (1 + l) + c * (-6 + 14 * o - a + (-8 + 8 * o - 2 * a) * l) + f * (-8 + 12 * o + (-10 + 10 * o - a) * l)), m = Math.sqrt(p), b = r * (g + c - 1) + 2 * m - e * (4 * g + a), _ = r * (2 * s * l + 2 * h * (1 + l)) + v / m - 8 * h * (r * (-1 + c + g) + 2 * m) * (1 + l) / (a + 4 * g);
    i -= δ = b / _;
  } while (δ > B && --u > 0);
  return [at(t) * (Math.sqrt(r * r + 4) + r) * P / 4, F * i];
};
(d.geo.vanDerGrinten4 = function() {
  return J(Ya);
}).raw = Ya;
var Rs = function() {
  var t = 4 * P + 3 * Math.sqrt(3), n = 2 * Math.sqrt(2 * P * Math.sqrt(3) / t);
  return Qo(n * Math.sqrt(3) / P, n, t / 6);
}();
(d.geo.wagner4 = function() {
  return J(Rs);
}).raw = Rs;
function Qa(t, n) {
  return [t * Math.sqrt(1 - 3 * n * n / (P * P)), n];
}
Qa.invert = function(t, n) {
  return [t / Math.sqrt(1 - 3 * n * n / (P * P)), n];
};
(d.geo.wagner6 = function() {
  return J(Qa);
}).raw = Qa;
function Va(t, n) {
  var e = 0.90631 * Math.sin(n), r = Math.sqrt(1 - e * e), a = Math.sqrt(2 / (1 + r * Math.cos(t /= 3)));
  return [2.66723 * r * a * Math.sin(t), 1.24104 * e * a];
}
Va.invert = function(t, n) {
  var e = t / 2.66723, r = n / 1.24104, a = Math.sqrt(e * e + r * r), i = 2 * K(a / 2);
  return [3 * Math.atan2(t * Math.tan(i), 2.66723 * a), a && K(n * Math.sin(i) / (1.24104 * 0.90631 * a))];
};
(d.geo.wagner7 = function() {
  return J(Va);
}).raw = Va;
function $a(t, n) {
  var e = Math.cos(n), r = Math.cos(t) * e, a = 1 - r, i = Math.cos(t = Math.atan2(Math.sin(t) * e, -Math.sin(n))), u = Math.sin(t);
  return e = dt(1 - r * r), [u * e - i * a, -i * e - u * a];
}
$a.invert = function(t, n) {
  var e = -0.5 * (t * t + n * n), r = Math.sqrt(-e * (2 + e)), a = n * e + t * r, i = t * e - n * r, u = Math.sqrt(i * i + a * a);
  return [Math.atan2(r * a, u * (1 + e)), u ? -K(r * i / u) : 0];
};
(d.geo.wiechel = function() {
  return J($a);
}).raw = $a;
function Xa(t, n) {
  var e = aitoff(t, n);
  return [(e[0] + t / F) / 2, (e[1] + n) / 2];
}
Xa.invert = function(t, n) {
  var e = t, r = n, a = 25;
  do {
    var i = Math.cos(r), u = Math.sin(r), o = Math.sin(2 * r), s = u * u, l = i * i, c = Math.sin(e), f = Math.cos(e / 2), h = Math.sin(e / 2), g = h * h, M = 1 - l * f * f, p = M ? Ot(i * f) * Math.sqrt(v = 1 / M) : v = 0, v, m = 0.5 * (2 * p * i * h + e / F) - t, b = 0.5 * (p * u + r) - n, _ = 0.5 * v * (l * g + p * i * f * s) + 0.5 / F, S = v * (c * o / 4 - p * u * h), E = 0.125 * v * (o * h - p * u * l * c), y = 0.5 * v * (s * f + p * g * i) + 0.5, w = S * E - y * _, k = (b * S - m * y) / w, N = (m * E - b * _) / w;
    e -= k, r -= N;
  } while ((Math.abs(k) > B || Math.abs(N) > B) && --a > 0);
  return [e, r];
};
(d.geo.winkel3 = function() {
  return J(Xa);
}).raw = Xa;
function Wa(t, n) {
  var e = Math.cos(n), r = Math.tan(n), a = Math.cos(t), i = Math.sin(t);
  return [Math.asin(e * i), Math.atan2(r, a)];
}
Wa.invert = function(t, n) {
  return [Math.asin(Math.cos(t) * Math.sin(n)), Math.atan2(Math.tan(t), Math.cos(n))];
};
(d.geo.cassini = function() {
  return J(Wa);
}).raw = Wa;
const Is = 0.035, Pg = 1.4, Ng = 2e3, Ag = 1500, zg = 10, qg = 1, of = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, Tg = d.scale.quantize().domain([3.347, -0.335]).range([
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
]), Lg = {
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
var sr = {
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
Object.keys(sr.constellations.iau.names).concat(Object.keys(sr.planets.iau.names)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
}), Object.keys(sr.constellations.cn.names).concat(Object.keys(sr.starnames.cn.propername)).filter(function(t, n, e) {
  return e.indexOf(t) === n;
});
const Cg = {
  show: !0,
  // Show Milky Way as filled polygons
  style: {
    // style for each MW-layer (5 on top of each other)
    fill: "#ffffff",
    opacity: "0.15"
  }
}, Dg = {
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
}, Rg = {
  show: !0,
  // Show stars
  limit: 5,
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
  data: "stars.6"
  // Data source for stellar data
}, Ig = {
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
}, Og = {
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
}, Fg = {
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
}, jg = {
  fill: "#120450",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, Ug = {
  show: !0,
  stroke: "#cccccc",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.4
}, Gg = {
  show: !1
}, Bg = {
  container: "skymaps",
  // ID of parent element, e.g. div
  keepOnTop: !1,
  dataurl: "",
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
  disableAnimations: !1,
  // Disable all animations
  mw: Cg,
  dsos: Dg,
  stars: Rg,
  planets: Ig,
  constellations: Og,
  lines: Fg,
  background: jg,
  horizon: Ug,
  daylight: Gg
};
/*!
 *  decimal.js v10.4.3
 *  An arbitrary-precision Decimal type for JavaScript.
 *  https://github.com/MikeMcl/decimal.js
 *  Copyright (c) 2022 Michael Mclaughlin <M8ch88l@gmail.com>
 *  MIT Licence
 */
var ae = 9e15, On = 1e9, Ja = "0123456789abcdef", Vr = "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058", $r = "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789", Ka = {
  // These values must be integers within the stated ranges (inclusive).
  // Most of these values can be changed at run-time using the `Decimal.config` method.
  // The maximum number of significant digits of the result of a calculation or base conversion.
  // E.g. `Decimal.config({ precision: 20 });`
  precision: 20,
  // 1 to MAX_DIGITS
  // The rounding mode used when rounding to `precision`.
  //
  // ROUND_UP         0 Away from zero.
  // ROUND_DOWN       1 Towards zero.
  // ROUND_CEIL       2 Towards +Infinity.
  // ROUND_FLOOR      3 Towards -Infinity.
  // ROUND_HALF_UP    4 Towards nearest neighbour. If equidistant, up.
  // ROUND_HALF_DOWN  5 Towards nearest neighbour. If equidistant, down.
  // ROUND_HALF_EVEN  6 Towards nearest neighbour. If equidistant, towards even neighbour.
  // ROUND_HALF_CEIL  7 Towards nearest neighbour. If equidistant, towards +Infinity.
  // ROUND_HALF_FLOOR 8 Towards nearest neighbour. If equidistant, towards -Infinity.
  //
  // E.g.
  // `Decimal.rounding = 4;`
  // `Decimal.rounding = Decimal.ROUND_HALF_UP;`
  rounding: 4,
  // 0 to 8
  // The modulo mode used when calculating the modulus: a mod n.
  // The quotient (q = a / n) is calculated according to the corresponding rounding mode.
  // The remainder (r) is calculated as: r = a - n * q.
  //
  // UP         0 The remainder is positive if the dividend is negative, else is negative.
  // DOWN       1 The remainder has the same sign as the dividend (JavaScript %).
  // FLOOR      3 The remainder has the same sign as the divisor (Python %).
  // HALF_EVEN  6 The IEEE 754 remainder function.
  // EUCLID     9 Euclidian division. q = sign(n) * floor(a / abs(n)). Always positive.
  //
  // Truncated division (1), floored division (3), the IEEE 754 remainder (6), and Euclidian
  // division (9) are commonly used for the modulus operation. The other rounding modes can also
  // be used, but they may not give useful results.
  modulo: 1,
  // 0 to 9
  // The exponent value at and beneath which `toString` returns exponential notation.
  // JavaScript numbers: -7
  toExpNeg: -7,
  // 0 to -EXP_LIMIT
  // The exponent value at and above which `toString` returns exponential notation.
  // JavaScript numbers: 21
  toExpPos: 21,
  // 0 to EXP_LIMIT
  // The minimum exponent value, beneath which underflow to zero occurs.
  // JavaScript numbers: -324  (5e-324)
  minE: -ae,
  // -1 to -EXP_LIMIT
  // The maximum exponent value, above which overflow to Infinity occurs.
  // JavaScript numbers: 308  (1.7976931348623157e+308)
  maxE: ae,
  // 1 to EXP_LIMIT
  // Whether to use cryptographically-secure random number generation, if available.
  crypto: !1
  // true/false
}, uf, fn, tt = !0, hi = "[DecimalError] ", Cn = hi + "Invalid argument: ", sf = hi + "Precision limit exceeded", lf = hi + "crypto unavailable", cf = "[object Decimal]", xt = Math.floor, gt = Math.pow, Hg = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i, Zg = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i, Yg = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i, ff = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, $t = 1e7, W = 7, Qg = 9007199254740991, Vg = Vr.length - 1, to = $r.length - 1, O = { toStringTag: cf };
O.absoluteValue = O.abs = function() {
  var t = new this.constructor(this);
  return t.s < 0 && (t.s = 1), Z(t);
};
O.ceil = function() {
  return Z(new this.constructor(this), this.e + 1, 2);
};
O.clampedTo = O.clamp = function(t, n) {
  var e, r = this, a = r.constructor;
  if (t = new a(t), n = new a(n), !t.s || !n.s)
    return new a(NaN);
  if (t.gt(n))
    throw Error(Cn + n);
  return e = r.cmp(t), e < 0 ? t : r.cmp(n) > 0 ? n : new a(r);
};
O.comparedTo = O.cmp = function(t) {
  var n, e, r, a, i = this, u = i.d, o = (t = new i.constructor(t)).d, s = i.s, l = t.s;
  if (!u || !o)
    return !s || !l ? NaN : s !== l ? s : u === o ? 0 : !u ^ s < 0 ? 1 : -1;
  if (!u[0] || !o[0])
    return u[0] ? s : o[0] ? -l : 0;
  if (s !== l)
    return s;
  if (i.e !== t.e)
    return i.e > t.e ^ s < 0 ? 1 : -1;
  for (r = u.length, a = o.length, n = 0, e = r < a ? r : a; n < e; ++n)
    if (u[n] !== o[n])
      return u[n] > o[n] ^ s < 0 ? 1 : -1;
  return r === a ? 0 : r > a ^ s < 0 ? 1 : -1;
};
O.cosine = O.cos = function() {
  var t, n, e = this, r = e.constructor;
  return e.d ? e.d[0] ? (t = r.precision, n = r.rounding, r.precision = t + Math.max(e.e, e.sd()) + W, r.rounding = 1, e = $g(r, Mf(r, e)), r.precision = t, r.rounding = n, Z(fn == 2 || fn == 3 ? e.neg() : e, t, n, !0)) : new r(1) : new r(NaN);
};
O.cubeRoot = O.cbrt = function() {
  var t, n, e, r, a, i, u, o, s, l, c = this, f = c.constructor;
  if (!c.isFinite() || c.isZero())
    return new f(c);
  for (tt = !1, i = c.s * gt(c.s * c, 1 / 3), !i || Math.abs(i) == 1 / 0 ? (e = _t(c.d), t = c.e, (i = (t - e.length + 1) % 3) && (e += i == 1 || i == -2 ? "0" : "00"), i = gt(e, 1 / 3), t = xt((t + 1) / 3) - (t % 3 == (t < 0 ? -1 : 2)), i == 1 / 0 ? e = "5e" + t : (e = i.toExponential(), e = e.slice(0, e.indexOf("e") + 1) + t), r = new f(e), r.s = c.s) : r = new f(i.toString()), u = (t = f.precision) + 3; ; )
    if (o = r, s = o.times(o).times(o), l = s.plus(c), r = ut(l.plus(c).times(o), l.plus(s), u + 2, 1), _t(o.d).slice(0, u) === (e = _t(r.d)).slice(0, u))
      if (e = e.slice(u - 3, u + 1), e == "9999" || !a && e == "4999") {
        if (!a && (Z(o, t + 1, 0), o.times(o).times(o).eq(c))) {
          r = o;
          break;
        }
        u += 4, a = 1;
      } else {
        (!+e || !+e.slice(1) && e.charAt(0) == "5") && (Z(r, t + 1, 1), n = !r.times(r).times(r).eq(c));
        break;
      }
  return tt = !0, Z(r, t, f.rounding, n);
};
O.decimalPlaces = O.dp = function() {
  var t, n = this.d, e = NaN;
  if (n) {
    if (t = n.length - 1, e = (t - xt(this.e / W)) * W, t = n[t], t)
      for (; t % 10 == 0; t /= 10)
        e--;
    e < 0 && (e = 0);
  }
  return e;
};
O.dividedBy = O.div = function(t) {
  return ut(this, new this.constructor(t));
};
O.dividedToIntegerBy = O.divToInt = function(t) {
  var n = this, e = n.constructor;
  return Z(ut(n, new e(t), 0, 1, 1), e.precision, e.rounding);
};
O.equals = O.eq = function(t) {
  return this.cmp(t) === 0;
};
O.floor = function() {
  return Z(new this.constructor(this), this.e + 1, 3);
};
O.greaterThan = O.gt = function(t) {
  return this.cmp(t) > 0;
};
O.greaterThanOrEqualTo = O.gte = function(t) {
  var n = this.cmp(t);
  return n == 1 || n === 0;
};
O.hyperbolicCosine = O.cosh = function() {
  var t, n, e, r, a, i = this, u = i.constructor, o = new u(1);
  if (!i.isFinite())
    return new u(i.s ? 1 / 0 : NaN);
  if (i.isZero())
    return o;
  e = u.precision, r = u.rounding, u.precision = e + Math.max(i.e, i.sd()) + 4, u.rounding = 1, a = i.d.length, a < 32 ? (t = Math.ceil(a / 3), n = (1 / pi(4, t)).toString()) : (t = 16, n = "2.3283064365386962890625e-10"), i = _e(u, 1, i.times(n), new u(1), !0);
  for (var s, l = t, c = new u(8); l--; )
    s = i.times(i), i = o.minus(s.times(c.minus(s.times(c))));
  return Z(i, u.precision = e, u.rounding = r, !0);
};
O.hyperbolicSine = O.sinh = function() {
  var t, n, e, r, a = this, i = a.constructor;
  if (!a.isFinite() || a.isZero())
    return new i(a);
  if (n = i.precision, e = i.rounding, i.precision = n + Math.max(a.e, a.sd()) + 4, i.rounding = 1, r = a.d.length, r < 3)
    a = _e(i, 2, a, a, !0);
  else {
    t = 1.4 * Math.sqrt(r), t = t > 16 ? 16 : t | 0, a = a.times(1 / pi(5, t)), a = _e(i, 2, a, a, !0);
    for (var u, o = new i(5), s = new i(16), l = new i(20); t--; )
      u = a.times(a), a = a.times(o.plus(u.times(s.times(u).plus(l))));
  }
  return i.precision = n, i.rounding = e, Z(a, n, e, !0);
};
O.hyperbolicTangent = O.tanh = function() {
  var t, n, e = this, r = e.constructor;
  return e.isFinite() ? e.isZero() ? new r(e) : (t = r.precision, n = r.rounding, r.precision = t + 7, r.rounding = 1, ut(e.sinh(), e.cosh(), r.precision = t, r.rounding = n)) : new r(e.s);
};
O.inverseCosine = O.acos = function() {
  var t, n = this, e = n.constructor, r = n.abs().cmp(1), a = e.precision, i = e.rounding;
  return r !== -1 ? r === 0 ? n.isNeg() ? Vt(e, a, i) : new e(0) : new e(NaN) : n.isZero() ? Vt(e, a + 4, i).times(0.5) : (e.precision = a + 6, e.rounding = 1, n = n.asin(), t = Vt(e, a + 4, i).times(0.5), e.precision = a, e.rounding = i, t.minus(n));
};
O.inverseHyperbolicCosine = O.acosh = function() {
  var t, n, e = this, r = e.constructor;
  return e.lte(1) ? new r(e.eq(1) ? 0 : NaN) : e.isFinite() ? (t = r.precision, n = r.rounding, r.precision = t + Math.max(Math.abs(e.e), e.sd()) + 4, r.rounding = 1, tt = !1, e = e.times(e).minus(1).sqrt().plus(e), tt = !0, r.precision = t, r.rounding = n, e.ln()) : new r(e);
};
O.inverseHyperbolicSine = O.asinh = function() {
  var t, n, e = this, r = e.constructor;
  return !e.isFinite() || e.isZero() ? new r(e) : (t = r.precision, n = r.rounding, r.precision = t + 2 * Math.max(Math.abs(e.e), e.sd()) + 6, r.rounding = 1, tt = !1, e = e.times(e).plus(1).sqrt().plus(e), tt = !0, r.precision = t, r.rounding = n, e.ln());
};
O.inverseHyperbolicTangent = O.atanh = function() {
  var t, n, e, r, a = this, i = a.constructor;
  return a.isFinite() ? a.e >= 0 ? new i(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN) : (t = i.precision, n = i.rounding, r = a.sd(), Math.max(r, t) < 2 * -a.e - 1 ? Z(new i(a), t, n, !0) : (i.precision = e = r - a.e, a = ut(a.plus(1), new i(1).minus(a), e + t, 1), i.precision = t + 4, i.rounding = 1, a = a.ln(), i.precision = t, i.rounding = n, a.times(0.5))) : new i(NaN);
};
O.inverseSine = O.asin = function() {
  var t, n, e, r, a = this, i = a.constructor;
  return a.isZero() ? new i(a) : (n = a.abs().cmp(1), e = i.precision, r = i.rounding, n !== -1 ? n === 0 ? (t = Vt(i, e + 4, r).times(0.5), t.s = a.s, t) : new i(NaN) : (i.precision = e + 6, i.rounding = 1, a = a.div(new i(1).minus(a.times(a)).sqrt().plus(1)).atan(), i.precision = e, i.rounding = r, a.times(2)));
};
O.inverseTangent = O.atan = function() {
  var t, n, e, r, a, i, u, o, s, l = this, c = l.constructor, f = c.precision, h = c.rounding;
  if (l.isFinite()) {
    if (l.isZero())
      return new c(l);
    if (l.abs().eq(1) && f + 4 <= to)
      return u = Vt(c, f + 4, h).times(0.25), u.s = l.s, u;
  } else {
    if (!l.s)
      return new c(NaN);
    if (f + 4 <= to)
      return u = Vt(c, f + 4, h).times(0.5), u.s = l.s, u;
  }
  for (c.precision = o = f + 10, c.rounding = 1, e = Math.min(28, o / W + 2 | 0), t = e; t; --t)
    l = l.div(l.times(l).plus(1).sqrt().plus(1));
  for (tt = !1, n = Math.ceil(o / W), r = 1, s = l.times(l), u = new c(l), a = l; t !== -1; )
    if (a = a.times(s), i = u.minus(a.div(r += 2)), a = a.times(s), u = i.plus(a.div(r += 2)), u.d[n] !== void 0)
      for (t = n; u.d[t] === i.d[t] && t--; )
        ;
  return e && (u = u.times(2 << e - 1)), tt = !0, Z(u, c.precision = f, c.rounding = h, !0);
};
O.isFinite = function() {
  return !!this.d;
};
O.isInteger = O.isInt = function() {
  return !!this.d && xt(this.e / W) > this.d.length - 2;
};
O.isNaN = function() {
  return !this.s;
};
O.isNegative = O.isNeg = function() {
  return this.s < 0;
};
O.isPositive = O.isPos = function() {
  return this.s > 0;
};
O.isZero = function() {
  return !!this.d && this.d[0] === 0;
};
O.lessThan = O.lt = function(t) {
  return this.cmp(t) < 0;
};
O.lessThanOrEqualTo = O.lte = function(t) {
  return this.cmp(t) < 1;
};
O.logarithm = O.log = function(t) {
  var n, e, r, a, i, u, o, s, l = this, c = l.constructor, f = c.precision, h = c.rounding, g = 5;
  if (t == null)
    t = new c(10), n = !0;
  else {
    if (t = new c(t), e = t.d, t.s < 0 || !e || !e[0] || t.eq(1))
      return new c(NaN);
    n = t.eq(10);
  }
  if (e = l.d, l.s < 0 || !e || !e[0] || l.eq(1))
    return new c(e && !e[0] ? -1 / 0 : l.s != 1 ? NaN : e ? 0 : 1 / 0);
  if (n)
    if (e.length > 1)
      i = !0;
    else {
      for (a = e[0]; a % 10 === 0; )
        a /= 10;
      i = a !== 1;
    }
  if (tt = !1, o = f + g, u = En(l, o), r = n ? Xr(c, o + 10) : En(t, o), s = ut(u, r, o, 1), De(s.d, a = f, h))
    do
      if (o += 10, u = En(l, o), r = n ? Xr(c, o + 10) : En(t, o), s = ut(u, r, o, 1), !i) {
        +_t(s.d).slice(a + 1, a + 15) + 1 == 1e14 && (s = Z(s, f + 1, 0));
        break;
      }
    while (De(s.d, a += 10, h));
  return tt = !0, Z(s, f, h);
};
O.minus = O.sub = function(t) {
  var n, e, r, a, i, u, o, s, l, c, f, h, g = this, M = g.constructor;
  if (t = new M(t), !g.d || !t.d)
    return !g.s || !t.s ? t = new M(NaN) : g.d ? t.s = -t.s : t = new M(t.d || g.s !== t.s ? g : NaN), t;
  if (g.s != t.s)
    return t.s = -t.s, g.plus(t);
  if (l = g.d, h = t.d, o = M.precision, s = M.rounding, !l[0] || !h[0]) {
    if (h[0])
      t.s = -t.s;
    else if (l[0])
      t = new M(g);
    else
      return new M(s === 3 ? -0 : 0);
    return tt ? Z(t, o, s) : t;
  }
  if (e = xt(t.e / W), c = xt(g.e / W), l = l.slice(), i = c - e, i) {
    for (f = i < 0, f ? (n = l, i = -i, u = h.length) : (n = h, e = c, u = l.length), r = Math.max(Math.ceil(o / W), u) + 2, i > r && (i = r, n.length = 1), n.reverse(), r = i; r--; )
      n.push(0);
    n.reverse();
  } else {
    for (r = l.length, u = h.length, f = r < u, f && (u = r), r = 0; r < u; r++)
      if (l[r] != h[r]) {
        f = l[r] < h[r];
        break;
      }
    i = 0;
  }
  for (f && (n = l, l = h, h = n, t.s = -t.s), u = l.length, r = h.length - u; r > 0; --r)
    l[u++] = 0;
  for (r = h.length; r > i; ) {
    if (l[--r] < h[r]) {
      for (a = r; a && l[--a] === 0; )
        l[a] = $t - 1;
      --l[a], l[r] += $t;
    }
    l[r] -= h[r];
  }
  for (; l[--u] === 0; )
    l.pop();
  for (; l[0] === 0; l.shift())
    --e;
  return l[0] ? (t.d = l, t.e = gi(l, e), tt ? Z(t, o, s) : t) : new M(s === 3 ? -0 : 0);
};
O.modulo = O.mod = function(t) {
  var n, e = this, r = e.constructor;
  return t = new r(t), !e.d || !t.s || t.d && !t.d[0] ? new r(NaN) : !t.d || e.d && !e.d[0] ? Z(new r(e), r.precision, r.rounding) : (tt = !1, r.modulo == 9 ? (n = ut(e, t.abs(), 0, 3, 1), n.s *= t.s) : n = ut(e, t, 0, r.modulo, 1), n = n.times(t), tt = !0, e.minus(n));
};
O.naturalExponential = O.exp = function() {
  return no(this);
};
O.naturalLogarithm = O.ln = function() {
  return En(this);
};
O.negated = O.neg = function() {
  var t = new this.constructor(this);
  return t.s = -t.s, Z(t);
};
O.plus = O.add = function(t) {
  var n, e, r, a, i, u, o, s, l, c, f = this, h = f.constructor;
  if (t = new h(t), !f.d || !t.d)
    return !f.s || !t.s ? t = new h(NaN) : f.d || (t = new h(t.d || f.s === t.s ? f : NaN)), t;
  if (f.s != t.s)
    return t.s = -t.s, f.minus(t);
  if (l = f.d, c = t.d, o = h.precision, s = h.rounding, !l[0] || !c[0])
    return c[0] || (t = new h(f)), tt ? Z(t, o, s) : t;
  if (i = xt(f.e / W), r = xt(t.e / W), l = l.slice(), a = i - r, a) {
    for (a < 0 ? (e = l, a = -a, u = c.length) : (e = c, r = i, u = l.length), i = Math.ceil(o / W), u = i > u ? i + 1 : u + 1, a > u && (a = u, e.length = 1), e.reverse(); a--; )
      e.push(0);
    e.reverse();
  }
  for (u = l.length, a = c.length, u - a < 0 && (a = u, e = c, c = l, l = e), n = 0; a; )
    n = (l[--a] = l[a] + c[a] + n) / $t | 0, l[a] %= $t;
  for (n && (l.unshift(n), ++r), u = l.length; l[--u] == 0; )
    l.pop();
  return t.d = l, t.e = gi(l, r), tt ? Z(t, o, s) : t;
};
O.precision = O.sd = function(t) {
  var n, e = this;
  if (t !== void 0 && t !== !!t && t !== 1 && t !== 0)
    throw Error(Cn + t);
  return e.d ? (n = hf(e.d), t && e.e + 1 > n && (n = e.e + 1)) : n = NaN, n;
};
O.round = function() {
  var t = this, n = t.constructor;
  return Z(new n(t), t.e + 1, n.rounding);
};
O.sine = O.sin = function() {
  var t, n, e = this, r = e.constructor;
  return e.isFinite() ? e.isZero() ? new r(e) : (t = r.precision, n = r.rounding, r.precision = t + Math.max(e.e, e.sd()) + W, r.rounding = 1, e = Wg(r, Mf(r, e)), r.precision = t, r.rounding = n, Z(fn > 2 ? e.neg() : e, t, n, !0)) : new r(NaN);
};
O.squareRoot = O.sqrt = function() {
  var t, n, e, r, a, i, u = this, o = u.d, s = u.e, l = u.s, c = u.constructor;
  if (l !== 1 || !o || !o[0])
    return new c(!l || l < 0 && (!o || o[0]) ? NaN : o ? u : 1 / 0);
  for (tt = !1, l = Math.sqrt(+u), l == 0 || l == 1 / 0 ? (n = _t(o), (n.length + s) % 2 == 0 && (n += "0"), l = Math.sqrt(n), s = xt((s + 1) / 2) - (s < 0 || s % 2), l == 1 / 0 ? n = "5e" + s : (n = l.toExponential(), n = n.slice(0, n.indexOf("e") + 1) + s), r = new c(n)) : r = new c(l.toString()), e = (s = c.precision) + 3; ; )
    if (i = r, r = i.plus(ut(u, i, e + 2, 1)).times(0.5), _t(i.d).slice(0, e) === (n = _t(r.d)).slice(0, e))
      if (n = n.slice(e - 3, e + 1), n == "9999" || !a && n == "4999") {
        if (!a && (Z(i, s + 1, 0), i.times(i).eq(u))) {
          r = i;
          break;
        }
        e += 4, a = 1;
      } else {
        (!+n || !+n.slice(1) && n.charAt(0) == "5") && (Z(r, s + 1, 1), t = !r.times(r).eq(u));
        break;
      }
  return tt = !0, Z(r, s, c.rounding, t);
};
O.tangent = O.tan = function() {
  var t, n, e = this, r = e.constructor;
  return e.isFinite() ? e.isZero() ? new r(e) : (t = r.precision, n = r.rounding, r.precision = t + 10, r.rounding = 1, e = e.sin(), e.s = 1, e = ut(e, new r(1).minus(e.times(e)).sqrt(), t + 10, 0), r.precision = t, r.rounding = n, Z(fn == 2 || fn == 4 ? e.neg() : e, t, n, !0)) : new r(NaN);
};
O.times = O.mul = function(t) {
  var n, e, r, a, i, u, o, s, l, c = this, f = c.constructor, h = c.d, g = (t = new f(t)).d;
  if (t.s *= c.s, !h || !h[0] || !g || !g[0])
    return new f(!t.s || h && !h[0] && !g || g && !g[0] && !h ? NaN : !h || !g ? t.s / 0 : t.s * 0);
  for (e = xt(c.e / W) + xt(t.e / W), s = h.length, l = g.length, s < l && (i = h, h = g, g = i, u = s, s = l, l = u), i = [], u = s + l, r = u; r--; )
    i.push(0);
  for (r = l; --r >= 0; ) {
    for (n = 0, a = s + r; a > r; )
      o = i[a] + g[r] * h[a - r - 1] + n, i[a--] = o % $t | 0, n = o / $t | 0;
    i[a] = (i[a] + n) % $t | 0;
  }
  for (; !i[--u]; )
    i.pop();
  return n ? ++e : i.shift(), t.d = i, t.e = gi(i, e), tt ? Z(t, f.precision, f.rounding) : t;
};
O.toBinary = function(t, n) {
  return tu(this, 2, t, n);
};
O.toDecimalPlaces = O.toDP = function(t, n) {
  var e = this, r = e.constructor;
  return e = new r(e), t === void 0 ? e : (Ct(t, 0, On), n === void 0 ? n = r.rounding : Ct(n, 0, 8), Z(e, t + e.e + 1, n));
};
O.toExponential = function(t, n) {
  var e, r = this, a = r.constructor;
  return t === void 0 ? e = an(r, !0) : (Ct(t, 0, On), n === void 0 ? n = a.rounding : Ct(n, 0, 8), r = Z(new a(r), t + 1, n), e = an(r, !0, t + 1)), r.isNeg() && !r.isZero() ? "-" + e : e;
};
O.toFixed = function(t, n) {
  var e, r, a = this, i = a.constructor;
  return t === void 0 ? e = an(a) : (Ct(t, 0, On), n === void 0 ? n = i.rounding : Ct(n, 0, 8), r = Z(new i(a), t + a.e + 1, n), e = an(r, !1, t + r.e + 1)), a.isNeg() && !a.isZero() ? "-" + e : e;
};
O.toFraction = function(t) {
  var n, e, r, a, i, u, o, s, l, c, f, h, g = this, M = g.d, p = g.constructor;
  if (!M)
    return new p(g);
  if (l = e = new p(1), r = s = new p(0), n = new p(r), i = n.e = hf(M) - g.e - 1, u = i % W, n.d[0] = gt(10, u < 0 ? W + u : u), t == null)
    t = i > 0 ? n : l;
  else {
    if (o = new p(t), !o.isInt() || o.lt(l))
      throw Error(Cn + o);
    t = o.gt(n) ? i > 0 ? n : l : o;
  }
  for (tt = !1, o = new p(_t(M)), c = p.precision, p.precision = i = M.length * W * 2; f = ut(o, n, 0, 1, 1), a = e.plus(f.times(r)), a.cmp(t) != 1; )
    e = r, r = a, a = l, l = s.plus(f.times(a)), s = a, a = n, n = o.minus(f.times(a)), o = a;
  return a = ut(t.minus(e), r, 0, 1, 1), s = s.plus(a.times(l)), e = e.plus(a.times(r)), s.s = l.s = g.s, h = ut(l, r, i, 1).minus(g).abs().cmp(ut(s, e, i, 1).minus(g).abs()) < 1 ? [l, r] : [s, e], p.precision = c, tt = !0, h;
};
O.toHexadecimal = O.toHex = function(t, n) {
  return tu(this, 16, t, n);
};
O.toNearest = function(t, n) {
  var e = this, r = e.constructor;
  if (e = new r(e), t == null) {
    if (!e.d)
      return e;
    t = new r(1), n = r.rounding;
  } else {
    if (t = new r(t), n === void 0 ? n = r.rounding : Ct(n, 0, 8), !e.d)
      return t.s ? e : t;
    if (!t.d)
      return t.s && (t.s = e.s), t;
  }
  return t.d[0] ? (tt = !1, e = ut(e, t, 0, n, 1).times(t), tt = !0, Z(e)) : (t.s = e.s, e = t), e;
};
O.toNumber = function() {
  return +this;
};
O.toOctal = function(t, n) {
  return tu(this, 8, t, n);
};
O.toPower = O.pow = function(t) {
  var n, e, r, a, i, u, o = this, s = o.constructor, l = +(t = new s(t));
  if (!o.d || !t.d || !o.d[0] || !t.d[0])
    return new s(gt(+o, l));
  if (o = new s(o), o.eq(1))
    return o;
  if (r = s.precision, i = s.rounding, t.eq(1))
    return Z(o, r, i);
  if (n = xt(t.e / W), n >= t.d.length - 1 && (e = l < 0 ? -l : l) <= Qg)
    return a = gf(s, o, e, r), t.s < 0 ? new s(1).div(a) : Z(a, r, i);
  if (u = o.s, u < 0) {
    if (n < t.d.length - 1)
      return new s(NaN);
    if (t.d[n] & 1 || (u = 1), o.e == 0 && o.d[0] == 1 && o.d.length == 1)
      return o.s = u, o;
  }
  return e = gt(+o, l), n = e == 0 || !isFinite(e) ? xt(l * (Math.log("0." + _t(o.d)) / Math.LN10 + o.e + 1)) : new s(e + "").e, n > s.maxE + 1 || n < s.minE - 1 ? new s(n > 0 ? u / 0 : 0) : (tt = !1, s.rounding = o.s = 1, e = Math.min(12, (n + "").length), a = no(t.times(En(o, r + e)), r), a.d && (a = Z(a, r + 5, 1), De(a.d, r, i) && (n = r + 10, a = Z(no(t.times(En(o, n + e)), n), n + 5, 1), +_t(a.d).slice(r + 1, r + 15) + 1 == 1e14 && (a = Z(a, r + 1, 0)))), a.s = u, tt = !0, s.rounding = i, Z(a, r, i));
};
O.toPrecision = function(t, n) {
  var e, r = this, a = r.constructor;
  return t === void 0 ? e = an(r, r.e <= a.toExpNeg || r.e >= a.toExpPos) : (Ct(t, 1, On), n === void 0 ? n = a.rounding : Ct(n, 0, 8), r = Z(new a(r), t, n), e = an(r, t <= r.e || r.e <= a.toExpNeg, t)), r.isNeg() && !r.isZero() ? "-" + e : e;
};
O.toSignificantDigits = O.toSD = function(t, n) {
  var e = this, r = e.constructor;
  return t === void 0 ? (t = r.precision, n = r.rounding) : (Ct(t, 1, On), n === void 0 ? n = r.rounding : Ct(n, 0, 8)), Z(new r(e), t, n);
};
O.toString = function() {
  var t = this, n = t.constructor, e = an(t, t.e <= n.toExpNeg || t.e >= n.toExpPos);
  return t.isNeg() && !t.isZero() ? "-" + e : e;
};
O.truncated = O.trunc = function() {
  return Z(new this.constructor(this), this.e + 1, 1);
};
O.valueOf = O.toJSON = function() {
  var t = this, n = t.constructor, e = an(t, t.e <= n.toExpNeg || t.e >= n.toExpPos);
  return t.isNeg() ? "-" + e : e;
};
function _t(t) {
  var n, e, r, a = t.length - 1, i = "", u = t[0];
  if (a > 0) {
    for (i += u, n = 1; n < a; n++)
      r = t[n] + "", e = W - r.length, e && (i += wn(e)), i += r;
    u = t[n], r = u + "", e = W - r.length, e && (i += wn(e));
  } else if (u === 0)
    return "0";
  for (; u % 10 === 0; )
    u /= 10;
  return i + u;
}
function Ct(t, n, e) {
  if (t !== ~~t || t < n || t > e)
    throw Error(Cn + t);
}
function De(t, n, e, r) {
  var a, i, u, o;
  for (i = t[0]; i >= 10; i /= 10)
    --n;
  return --n < 0 ? (n += W, a = 0) : (a = Math.ceil((n + 1) / W), n %= W), i = gt(10, W - n), o = t[a] % i | 0, r == null ? n < 3 ? (n == 0 ? o = o / 100 | 0 : n == 1 && (o = o / 10 | 0), u = e < 4 && o == 99999 || e > 3 && o == 49999 || o == 5e4 || o == 0) : u = (e < 4 && o + 1 == i || e > 3 && o + 1 == i / 2) && (t[a + 1] / i / 100 | 0) == gt(10, n - 2) - 1 || (o == i / 2 || o == 0) && (t[a + 1] / i / 100 | 0) == 0 : n < 4 ? (n == 0 ? o = o / 1e3 | 0 : n == 1 ? o = o / 100 | 0 : n == 2 && (o = o / 10 | 0), u = (r || e < 4) && o == 9999 || !r && e > 3 && o == 4999) : u = ((r || e < 4) && o + 1 == i || !r && e > 3 && o + 1 == i / 2) && (t[a + 1] / i / 1e3 | 0) == gt(10, n - 3) - 1, u;
}
function vr(t, n, e) {
  for (var r, a = [0], i, u = 0, o = t.length; u < o; ) {
    for (i = a.length; i--; )
      a[i] *= n;
    for (a[0] += Ja.indexOf(t.charAt(u++)), r = 0; r < a.length; r++)
      a[r] > e - 1 && (a[r + 1] === void 0 && (a[r + 1] = 0), a[r + 1] += a[r] / e | 0, a[r] %= e);
  }
  return a.reverse();
}
function $g(t, n) {
  var e, r, a;
  if (n.isZero())
    return n;
  r = n.d.length, r < 32 ? (e = Math.ceil(r / 3), a = (1 / pi(4, e)).toString()) : (e = 16, a = "2.3283064365386962890625e-10"), t.precision += e, n = _e(t, 1, n.times(a), new t(1));
  for (var i = e; i--; ) {
    var u = n.times(n);
    n = u.times(u).minus(u).times(8).plus(1);
  }
  return t.precision -= e, n;
}
var ut = function() {
  function t(r, a, i) {
    var u, o = 0, s = r.length;
    for (r = r.slice(); s--; )
      u = r[s] * a + o, r[s] = u % i | 0, o = u / i | 0;
    return o && r.unshift(o), r;
  }
  function n(r, a, i, u) {
    var o, s;
    if (i != u)
      s = i > u ? 1 : -1;
    else
      for (o = s = 0; o < i; o++)
        if (r[o] != a[o]) {
          s = r[o] > a[o] ? 1 : -1;
          break;
        }
    return s;
  }
  function e(r, a, i, u) {
    for (var o = 0; i--; )
      r[i] -= o, o = r[i] < a[i] ? 1 : 0, r[i] = o * u + r[i] - a[i];
    for (; !r[0] && r.length > 1; )
      r.shift();
  }
  return function(r, a, i, u, o, s) {
    var l, c, f, h, g, M, p, v, m, b, _, S, E, y, w, k, N, L, A, C, R = r.constructor, z = r.s == a.s ? 1 : -1, q = r.d, D = a.d;
    if (!q || !q[0] || !D || !D[0])
      return new R(
        // Return NaN if either NaN, or both Infinity or 0.
        !r.s || !a.s || (q ? D && q[0] == D[0] : !D) ? NaN : (
          // Return ±0 if x is 0 or y is ±Infinity, or return ±Infinity as y is 0.
          q && q[0] == 0 || !D ? z * 0 : z / 0
        )
      );
    for (s ? (g = 1, c = r.e - a.e) : (s = $t, g = W, c = xt(r.e / g) - xt(a.e / g)), A = D.length, N = q.length, m = new R(z), b = m.d = [], f = 0; D[f] == (q[f] || 0); f++)
      ;
    if (D[f] > (q[f] || 0) && c--, i == null ? (y = i = R.precision, u = R.rounding) : o ? y = i + (r.e - a.e) + 1 : y = i, y < 0)
      b.push(1), M = !0;
    else {
      if (y = y / g + 2 | 0, f = 0, A == 1) {
        for (h = 0, D = D[0], y++; (f < N || h) && y--; f++)
          w = h * s + (q[f] || 0), b[f] = w / D | 0, h = w % D | 0;
        M = h || f < N;
      } else {
        for (h = s / (D[0] + 1) | 0, h > 1 && (D = t(D, h, s), q = t(q, h, s), A = D.length, N = q.length), k = A, _ = q.slice(0, A), S = _.length; S < A; )
          _[S++] = 0;
        C = D.slice(), C.unshift(0), L = D[0], D[1] >= s / 2 && ++L;
        do
          h = 0, l = n(D, _, A, S), l < 0 ? (E = _[0], A != S && (E = E * s + (_[1] || 0)), h = E / L | 0, h > 1 ? (h >= s && (h = s - 1), p = t(D, h, s), v = p.length, S = _.length, l = n(p, _, v, S), l == 1 && (h--, e(p, A < v ? C : D, v, s))) : (h == 0 && (l = h = 1), p = D.slice()), v = p.length, v < S && p.unshift(0), e(_, p, S, s), l == -1 && (S = _.length, l = n(D, _, A, S), l < 1 && (h++, e(_, A < S ? C : D, S, s))), S = _.length) : l === 0 && (h++, _ = [0]), b[f++] = h, l && _[0] ? _[S++] = q[k] || 0 : (_ = [q[k]], S = 1);
        while ((k++ < N || _[0] !== void 0) && y--);
        M = _[0] !== void 0;
      }
      b[0] || b.shift();
    }
    if (g == 1)
      m.e = c, uf = M;
    else {
      for (f = 1, h = b[0]; h >= 10; h /= 10)
        f++;
      m.e = f + c * g - 1, Z(m, o ? i + m.e + 1 : i, u, M);
    }
    return m;
  };
}();
function Z(t, n, e, r) {
  var a, i, u, o, s, l, c, f, h, g = t.constructor;
  t:
    if (n != null) {
      if (f = t.d, !f)
        return t;
      for (a = 1, o = f[0]; o >= 10; o /= 10)
        a++;
      if (i = n - a, i < 0)
        i += W, u = n, c = f[h = 0], s = c / gt(10, a - u - 1) % 10 | 0;
      else if (h = Math.ceil((i + 1) / W), o = f.length, h >= o)
        if (r) {
          for (; o++ <= h; )
            f.push(0);
          c = s = 0, a = 1, i %= W, u = i - W + 1;
        } else
          break t;
      else {
        for (c = o = f[h], a = 1; o >= 10; o /= 10)
          a++;
        i %= W, u = i - W + a, s = u < 0 ? 0 : c / gt(10, a - u - 1) % 10 | 0;
      }
      if (r = r || n < 0 || f[h + 1] !== void 0 || (u < 0 ? c : c % gt(10, a - u - 1)), l = e < 4 ? (s || r) && (e == 0 || e == (t.s < 0 ? 3 : 2)) : s > 5 || s == 5 && (e == 4 || r || e == 6 && // Check whether the digit to the left of the rounding digit is odd.
      (i > 0 ? u > 0 ? c / gt(10, a - u) : 0 : f[h - 1]) % 10 & 1 || e == (t.s < 0 ? 8 : 7)), n < 1 || !f[0])
        return f.length = 0, l ? (n -= t.e + 1, f[0] = gt(10, (W - n % W) % W), t.e = -n || 0) : f[0] = t.e = 0, t;
      if (i == 0 ? (f.length = h, o = 1, h--) : (f.length = h + 1, o = gt(10, W - i), f[h] = u > 0 ? (c / gt(10, a - u) % gt(10, u) | 0) * o : 0), l)
        for (; ; )
          if (h == 0) {
            for (i = 1, u = f[0]; u >= 10; u /= 10)
              i++;
            for (u = f[0] += o, o = 1; u >= 10; u /= 10)
              o++;
            i != o && (t.e++, f[0] == $t && (f[0] = 1));
            break;
          } else {
            if (f[h] += o, f[h] != $t)
              break;
            f[h--] = 0, o = 1;
          }
      for (i = f.length; f[--i] === 0; )
        f.pop();
    }
  return tt && (t.e > g.maxE ? (t.d = null, t.e = NaN) : t.e < g.minE && (t.e = 0, t.d = [0])), t;
}
function an(t, n, e) {
  if (!t.isFinite())
    return df(t);
  var r, a = t.e, i = _t(t.d), u = i.length;
  return n ? (e && (r = e - u) > 0 ? i = i.charAt(0) + "." + i.slice(1) + wn(r) : u > 1 && (i = i.charAt(0) + "." + i.slice(1)), i = i + (t.e < 0 ? "e" : "e+") + t.e) : a < 0 ? (i = "0." + wn(-a - 1) + i, e && (r = e - u) > 0 && (i += wn(r))) : a >= u ? (i += wn(a + 1 - u), e && (r = e - a - 1) > 0 && (i = i + "." + wn(r))) : ((r = a + 1) < u && (i = i.slice(0, r) + "." + i.slice(r)), e && (r = e - u) > 0 && (a + 1 === u && (i += "."), i += wn(r))), i;
}
function gi(t, n) {
  var e = t[0];
  for (n *= W; e >= 10; e /= 10)
    n++;
  return n;
}
function Xr(t, n, e) {
  if (n > Vg)
    throw tt = !0, e && (t.precision = e), Error(sf);
  return Z(new t(Vr), n, 1, !0);
}
function Vt(t, n, e) {
  if (n > to)
    throw Error(sf);
  return Z(new t($r), n, e, !0);
}
function hf(t) {
  var n = t.length - 1, e = n * W + 1;
  if (n = t[n], n) {
    for (; n % 10 == 0; n /= 10)
      e--;
    for (n = t[0]; n >= 10; n /= 10)
      e++;
  }
  return e;
}
function wn(t) {
  for (var n = ""; t--; )
    n += "0";
  return n;
}
function gf(t, n, e, r) {
  var a, i = new t(1), u = Math.ceil(r / W + 4);
  for (tt = !1; ; ) {
    if (e % 2 && (i = i.times(n), Fs(i.d, u) && (a = !0)), e = xt(e / 2), e === 0) {
      e = i.d.length - 1, a && i.d[e] === 0 && ++i.d[e];
      break;
    }
    n = n.times(n), Fs(n.d, u);
  }
  return tt = !0, i;
}
function Os(t) {
  return t.d[t.d.length - 1] & 1;
}
function pf(t, n, e) {
  for (var r, a = new t(n[0]), i = 0; ++i < n.length; )
    if (r = new t(n[i]), r.s)
      a[e](r) && (a = r);
    else {
      a = r;
      break;
    }
  return a;
}
function no(t, n) {
  var e, r, a, i, u, o, s, l = 0, c = 0, f = 0, h = t.constructor, g = h.rounding, M = h.precision;
  if (!t.d || !t.d[0] || t.e > 17)
    return new h(t.d ? t.d[0] ? t.s < 0 ? 0 : 1 / 0 : 1 : t.s ? t.s < 0 ? 0 : t : 0 / 0);
  for (n == null ? (tt = !1, s = M) : s = n, o = new h(0.03125); t.e > -2; )
    t = t.times(o), f += 5;
  for (r = Math.log(gt(2, f)) / Math.LN10 * 2 + 5 | 0, s += r, e = i = u = new h(1), h.precision = s; ; ) {
    if (i = Z(i.times(t), s, 1), e = e.times(++c), o = u.plus(ut(i, e, s, 1)), _t(o.d).slice(0, s) === _t(u.d).slice(0, s)) {
      for (a = f; a--; )
        u = Z(u.times(u), s, 1);
      if (n == null)
        if (l < 3 && De(u.d, s - r, g, l))
          h.precision = s += 10, e = i = o = new h(1), c = 0, l++;
        else
          return Z(u, h.precision = M, g, tt = !0);
      else
        return h.precision = M, u;
    }
    u = o;
  }
}
function En(t, n) {
  var e, r, a, i, u, o, s, l, c, f, h, g = 1, M = 10, p = t, v = p.d, m = p.constructor, b = m.rounding, _ = m.precision;
  if (p.s < 0 || !v || !v[0] || !p.e && v[0] == 1 && v.length == 1)
    return new m(v && !v[0] ? -1 / 0 : p.s != 1 ? NaN : v ? 0 : p);
  if (n == null ? (tt = !1, c = _) : c = n, m.precision = c += M, e = _t(v), r = e.charAt(0), Math.abs(i = p.e) < 15e14) {
    for (; r < 7 && r != 1 || r == 1 && e.charAt(1) > 3; )
      p = p.times(t), e = _t(p.d), r = e.charAt(0), g++;
    i = p.e, r > 1 ? (p = new m("0." + e), i++) : p = new m(r + "." + e.slice(1));
  } else
    return l = Xr(m, c + 2, _).times(i + ""), p = En(new m(r + "." + e.slice(1)), c - M).plus(l), m.precision = _, n == null ? Z(p, _, b, tt = !0) : p;
  for (f = p, s = u = p = ut(p.minus(1), p.plus(1), c, 1), h = Z(p.times(p), c, 1), a = 3; ; ) {
    if (u = Z(u.times(h), c, 1), l = s.plus(ut(u, new m(a), c, 1)), _t(l.d).slice(0, c) === _t(s.d).slice(0, c))
      if (s = s.times(2), i !== 0 && (s = s.plus(Xr(m, c + 2, _).times(i + ""))), s = ut(s, new m(g), c, 1), n == null)
        if (De(s.d, c - M, b, o))
          m.precision = c += M, l = u = p = ut(f.minus(1), f.plus(1), c, 1), h = Z(p.times(p), c, 1), a = o = 1;
        else
          return Z(s, m.precision = _, b, tt = !0);
      else
        return m.precision = _, s;
    s = l, a += 2;
  }
}
function df(t) {
  return String(t.s * t.s / 0);
}
function eo(t, n) {
  var e, r, a;
  for ((e = n.indexOf(".")) > -1 && (n = n.replace(".", "")), (r = n.search(/e/i)) > 0 ? (e < 0 && (e = r), e += +n.slice(r + 1), n = n.substring(0, r)) : e < 0 && (e = n.length), r = 0; n.charCodeAt(r) === 48; r++)
    ;
  for (a = n.length; n.charCodeAt(a - 1) === 48; --a)
    ;
  if (n = n.slice(r, a), n) {
    if (a -= r, t.e = e = e - r - 1, t.d = [], r = (e + 1) % W, e < 0 && (r += W), r < a) {
      for (r && t.d.push(+n.slice(0, r)), a -= W; r < a; )
        t.d.push(+n.slice(r, r += W));
      n = n.slice(r), r = W - n.length;
    } else
      r -= a;
    for (; r--; )
      n += "0";
    t.d.push(+n), tt && (t.e > t.constructor.maxE ? (t.d = null, t.e = NaN) : t.e < t.constructor.minE && (t.e = 0, t.d = [0]));
  } else
    t.e = 0, t.d = [0];
  return t;
}
function Xg(t, n) {
  var e, r, a, i, u, o, s, l, c;
  if (n.indexOf("_") > -1) {
    if (n = n.replace(/(\d)_(?=\d)/g, "$1"), ff.test(n))
      return eo(t, n);
  } else if (n === "Infinity" || n === "NaN")
    return +n || (t.s = NaN), t.e = NaN, t.d = null, t;
  if (Zg.test(n))
    e = 16, n = n.toLowerCase();
  else if (Hg.test(n))
    e = 2;
  else if (Yg.test(n))
    e = 8;
  else
    throw Error(Cn + n);
  for (i = n.search(/p/i), i > 0 ? (s = +n.slice(i + 1), n = n.substring(2, i)) : n = n.slice(2), i = n.indexOf("."), u = i >= 0, r = t.constructor, u && (n = n.replace(".", ""), o = n.length, i = o - i, a = gf(r, new r(e), i, i * 2)), l = vr(n, e, $t), c = l.length - 1, i = c; l[i] === 0; --i)
    l.pop();
  return i < 0 ? new r(t.s * 0) : (t.e = gi(l, c), t.d = l, tt = !1, u && (t = ut(t, a, o * 4)), s && (t = t.times(Math.abs(s) < 54 ? gt(2, s) : X.pow(2, s))), tt = !0, t);
}
function Wg(t, n) {
  var e, r = n.d.length;
  if (r < 3)
    return n.isZero() ? n : _e(t, 2, n, n);
  e = 1.4 * Math.sqrt(r), e = e > 16 ? 16 : e | 0, n = n.times(1 / pi(5, e)), n = _e(t, 2, n, n);
  for (var a, i = new t(5), u = new t(16), o = new t(20); e--; )
    a = n.times(n), n = n.times(i.plus(a.times(u.times(a).minus(o))));
  return n;
}
function _e(t, n, e, r, a) {
  var i, u, o, s, l = t.precision, c = Math.ceil(l / W);
  for (tt = !1, s = e.times(e), o = new t(r); ; ) {
    if (u = ut(o.times(s), new t(n++ * n++), l, 1), o = a ? r.plus(u) : r.minus(u), r = ut(u.times(s), new t(n++ * n++), l, 1), u = o.plus(r), u.d[c] !== void 0) {
      for (i = c; u.d[i] === o.d[i] && i--; )
        ;
      if (i == -1)
        break;
    }
    i = o, o = r, r = u, u = i;
  }
  return tt = !0, u.d.length = c + 1, u;
}
function pi(t, n) {
  for (var e = t; --n; )
    e *= t;
  return e;
}
function Mf(t, n) {
  var e, r = n.s < 0, a = Vt(t, t.precision, 1), i = a.times(0.5);
  if (n = n.abs(), n.lte(i))
    return fn = r ? 4 : 1, n;
  if (e = n.divToInt(a), e.isZero())
    fn = r ? 3 : 2;
  else {
    if (n = n.minus(e.times(a)), n.lte(i))
      return fn = Os(e) ? r ? 2 : 3 : r ? 4 : 1, n;
    fn = Os(e) ? r ? 1 : 4 : r ? 3 : 2;
  }
  return n.minus(a).abs();
}
function tu(t, n, e, r) {
  var a, i, u, o, s, l, c, f, h, g = t.constructor, M = e !== void 0;
  if (M ? (Ct(e, 1, On), r === void 0 ? r = g.rounding : Ct(r, 0, 8)) : (e = g.precision, r = g.rounding), !t.isFinite())
    c = df(t);
  else {
    for (c = an(t), u = c.indexOf("."), M ? (a = 2, n == 16 ? e = e * 4 - 3 : n == 8 && (e = e * 3 - 2)) : a = n, u >= 0 && (c = c.replace(".", ""), h = new g(1), h.e = c.length - u, h.d = vr(an(h), 10, a), h.e = h.d.length), f = vr(c, 10, a), i = s = f.length; f[--s] == 0; )
      f.pop();
    if (!f[0])
      c = M ? "0p+0" : "0";
    else {
      if (u < 0 ? i-- : (t = new g(t), t.d = f, t.e = i, t = ut(t, h, e, r, 0, a), f = t.d, i = t.e, l = uf), u = f[e], o = a / 2, l = l || f[e + 1] !== void 0, l = r < 4 ? (u !== void 0 || l) && (r === 0 || r === (t.s < 0 ? 3 : 2)) : u > o || u === o && (r === 4 || l || r === 6 && f[e - 1] & 1 || r === (t.s < 0 ? 8 : 7)), f.length = e, l)
        for (; ++f[--e] > a - 1; )
          f[e] = 0, e || (++i, f.unshift(1));
      for (s = f.length; !f[s - 1]; --s)
        ;
      for (u = 0, c = ""; u < s; u++)
        c += Ja.charAt(f[u]);
      if (M) {
        if (s > 1)
          if (n == 16 || n == 8) {
            for (u = n == 16 ? 4 : 3, --s; s % u; s++)
              c += "0";
            for (f = vr(c, a, n), s = f.length; !f[s - 1]; --s)
              ;
            for (u = 1, c = "1."; u < s; u++)
              c += Ja.charAt(f[u]);
          } else
            c = c.charAt(0) + "." + c.slice(1);
        c = c + (i < 0 ? "p" : "p+") + i;
      } else if (i < 0) {
        for (; ++i; )
          c = "0" + c;
        c = "0." + c;
      } else if (++i > s)
        for (i -= s; i--; )
          c += "0";
      else
        i < s && (c = c.slice(0, i) + "." + c.slice(i));
    }
    c = (n == 16 ? "0x" : n == 2 ? "0b" : n == 8 ? "0o" : "") + c;
  }
  return t.s < 0 ? "-" + c : c;
}
function Fs(t, n) {
  if (t.length > n)
    return t.length = n, !0;
}
function Jg(t) {
  return new this(t).abs();
}
function Kg(t) {
  return new this(t).acos();
}
function tp(t) {
  return new this(t).acosh();
}
function np(t, n) {
  return new this(t).plus(n);
}
function ep(t) {
  return new this(t).asin();
}
function rp(t) {
  return new this(t).asinh();
}
function ip(t) {
  return new this(t).atan();
}
function ap(t) {
  return new this(t).atanh();
}
function op(t, n) {
  t = new this(t), n = new this(n);
  var e, r = this.precision, a = this.rounding, i = r + 4;
  return !t.s || !n.s ? e = new this(NaN) : !t.d && !n.d ? (e = Vt(this, i, 1).times(n.s > 0 ? 0.25 : 0.75), e.s = t.s) : !n.d || t.isZero() ? (e = n.s < 0 ? Vt(this, r, a) : new this(0), e.s = t.s) : !t.d || n.isZero() ? (e = Vt(this, i, 1).times(0.5), e.s = t.s) : n.s < 0 ? (this.precision = i, this.rounding = 1, e = this.atan(ut(t, n, i, 1)), n = Vt(this, i, 1), this.precision = r, this.rounding = a, e = t.s < 0 ? e.minus(n) : e.plus(n)) : e = this.atan(ut(t, n, i, 1)), e;
}
function up(t) {
  return new this(t).cbrt();
}
function sp(t) {
  return Z(t = new this(t), t.e + 1, 2);
}
function lp(t, n, e) {
  return new this(t).clamp(n, e);
}
function cp(t) {
  if (!t || typeof t != "object")
    throw Error(hi + "Object expected");
  var n, e, r, a = t.defaults === !0, i = [
    "precision",
    1,
    On,
    "rounding",
    0,
    8,
    "toExpNeg",
    -ae,
    0,
    "toExpPos",
    0,
    ae,
    "maxE",
    0,
    ae,
    "minE",
    -ae,
    0,
    "modulo",
    0,
    9
  ];
  for (n = 0; n < i.length; n += 3)
    if (e = i[n], a && (this[e] = Ka[e]), (r = t[e]) !== void 0)
      if (xt(r) === r && r >= i[n + 1] && r <= i[n + 2])
        this[e] = r;
      else
        throw Error(Cn + e + ": " + r);
  if (e = "crypto", a && (this[e] = Ka[e]), (r = t[e]) !== void 0)
    if (r === !0 || r === !1 || r === 0 || r === 1)
      if (r)
        if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes))
          this[e] = !0;
        else
          throw Error(lf);
      else
        this[e] = !1;
    else
      throw Error(Cn + e + ": " + r);
  return this;
}
function fp(t) {
  return new this(t).cos();
}
function hp(t) {
  return new this(t).cosh();
}
function vf(t) {
  var n, e, r;
  function a(i) {
    var u, o, s, l = this;
    if (!(l instanceof a))
      return new a(i);
    if (l.constructor = a, js(i)) {
      l.s = i.s, tt ? !i.d || i.e > a.maxE ? (l.e = NaN, l.d = null) : i.e < a.minE ? (l.e = 0, l.d = [0]) : (l.e = i.e, l.d = i.d.slice()) : (l.e = i.e, l.d = i.d ? i.d.slice() : i.d);
      return;
    }
    if (s = typeof i, s === "number") {
      if (i === 0) {
        l.s = 1 / i < 0 ? -1 : 1, l.e = 0, l.d = [0];
        return;
      }
      if (i < 0 ? (i = -i, l.s = -1) : l.s = 1, i === ~~i && i < 1e7) {
        for (u = 0, o = i; o >= 10; o /= 10)
          u++;
        tt ? u > a.maxE ? (l.e = NaN, l.d = null) : u < a.minE ? (l.e = 0, l.d = [0]) : (l.e = u, l.d = [i]) : (l.e = u, l.d = [i]);
        return;
      } else if (i * 0 !== 0) {
        i || (l.s = NaN), l.e = NaN, l.d = null;
        return;
      }
      return eo(l, i.toString());
    } else if (s !== "string")
      throw Error(Cn + i);
    return (o = i.charCodeAt(0)) === 45 ? (i = i.slice(1), l.s = -1) : (o === 43 && (i = i.slice(1)), l.s = 1), ff.test(i) ? eo(l, i) : Xg(l, i);
  }
  if (a.prototype = O, a.ROUND_UP = 0, a.ROUND_DOWN = 1, a.ROUND_CEIL = 2, a.ROUND_FLOOR = 3, a.ROUND_HALF_UP = 4, a.ROUND_HALF_DOWN = 5, a.ROUND_HALF_EVEN = 6, a.ROUND_HALF_CEIL = 7, a.ROUND_HALF_FLOOR = 8, a.EUCLID = 9, a.config = a.set = cp, a.clone = vf, a.isDecimal = js, a.abs = Jg, a.acos = Kg, a.acosh = tp, a.add = np, a.asin = ep, a.asinh = rp, a.atan = ip, a.atanh = ap, a.atan2 = op, a.cbrt = up, a.ceil = sp, a.clamp = lp, a.cos = fp, a.cosh = hp, a.div = gp, a.exp = pp, a.floor = dp, a.hypot = Mp, a.ln = vp, a.log = mp, a.log10 = yp, a.log2 = _p, a.max = wp, a.min = bp, a.mod = Sp, a.mul = kp, a.pow = xp, a.random = Ep, a.round = Pp, a.sign = Np, a.sin = Ap, a.sinh = zp, a.sqrt = qp, a.sub = Tp, a.sum = Lp, a.tan = Cp, a.tanh = Dp, a.trunc = Rp, t === void 0 && (t = {}), t && t.defaults !== !0)
    for (r = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], n = 0; n < r.length; )
      t.hasOwnProperty(e = r[n++]) || (t[e] = this[e]);
  return a.config(t), a;
}
function gp(t, n) {
  return new this(t).div(n);
}
function pp(t) {
  return new this(t).exp();
}
function dp(t) {
  return Z(t = new this(t), t.e + 1, 3);
}
function Mp() {
  var t, n, e = new this(0);
  for (tt = !1, t = 0; t < arguments.length; )
    if (n = new this(arguments[t++]), n.d)
      e.d && (e = e.plus(n.times(n)));
    else {
      if (n.s)
        return tt = !0, new this(1 / 0);
      e = n;
    }
  return tt = !0, e.sqrt();
}
function js(t) {
  return t instanceof X || t && t.toStringTag === cf || !1;
}
function vp(t) {
  return new this(t).ln();
}
function mp(t, n) {
  return new this(t).log(n);
}
function _p(t) {
  return new this(t).log(2);
}
function yp(t) {
  return new this(t).log(10);
}
function wp() {
  return pf(this, arguments, "lt");
}
function bp() {
  return pf(this, arguments, "gt");
}
function Sp(t, n) {
  return new this(t).mod(n);
}
function kp(t, n) {
  return new this(t).mul(n);
}
function xp(t, n) {
  return new this(t).pow(n);
}
function Ep(t) {
  var n, e, r, a, i = 0, u = new this(1), o = [];
  if (t === void 0 ? t = this.precision : Ct(t, 1, On), r = Math.ceil(t / W), this.crypto)
    if (crypto.getRandomValues)
      for (n = crypto.getRandomValues(new Uint32Array(r)); i < r; )
        a = n[i], a >= 429e7 ? n[i] = crypto.getRandomValues(new Uint32Array(1))[0] : o[i++] = a % 1e7;
    else if (crypto.randomBytes) {
      for (n = crypto.randomBytes(r *= 4); i < r; )
        a = n[i] + (n[i + 1] << 8) + (n[i + 2] << 16) + ((n[i + 3] & 127) << 24), a >= 214e7 ? crypto.randomBytes(4).copy(n, i) : (o.push(a % 1e7), i += 4);
      i = r / 4;
    } else
      throw Error(lf);
  else
    for (; i < r; )
      o[i++] = Math.random() * 1e7 | 0;
  for (r = o[--i], t %= W, r && t && (a = gt(10, W - t), o[i] = (r / a | 0) * a); o[i] === 0; i--)
    o.pop();
  if (i < 0)
    e = 0, o = [0];
  else {
    for (e = -1; o[0] === 0; e -= W)
      o.shift();
    for (r = 1, a = o[0]; a >= 10; a /= 10)
      r++;
    r < W && (e -= W - r);
  }
  return u.e = e, u.d = o, u;
}
function Pp(t) {
  return Z(t = new this(t), t.e + 1, this.rounding);
}
function Np(t) {
  return t = new this(t), t.d ? t.d[0] ? t.s : 0 * t.s : t.s || NaN;
}
function Ap(t) {
  return new this(t).sin();
}
function zp(t) {
  return new this(t).sinh();
}
function qp(t) {
  return new this(t).sqrt();
}
function Tp(t, n) {
  return new this(t).sub(n);
}
function Lp() {
  var t = 0, n = arguments, e = new this(n[t]);
  for (tt = !1; e.s && ++t < n.length; )
    e = e.plus(n[t]);
  return tt = !0, Z(e, this.precision, this.rounding);
}
function Cp(t) {
  return new this(t).tan();
}
function Dp(t) {
  return new this(t).tanh();
}
function Rp(t) {
  return Z(t = new this(t), t.e + 1, 1);
}
O[Symbol.for("nodejs.util.inspect.custom")] = O.toString;
O[Symbol.toStringTag] = "Decimal";
var X = O.constructor = vf(Ka);
Vr = new X(Vr);
$r = new X($r);
const Ip = function(t) {
  const n = {
    baseURL: t,
    data: {
      // Needed for planets. (?)
      origin: null
    },
    hasData: () => null,
    getData: () => null
  };
  return n.getData = async function(e) {
    if (!n.data[e]) {
      const r = await Nf.get(t + e + ".json");
      if (r.status < 200 && r.status > 300)
        return null;
      n.data[e] = r.data;
    }
    return n.data[e];
  }, n.hasData = function(e) {
    return !!n.data[e];
  }, n;
}, x = Math.PI / 180;
var lr = {
  elements: function(t) {
    var n = (t.jd - 2451545) / 36525, e = n * n, r = n * e, a = n * r, i = e * 1e-4, u = r * 1e-6, o = a * 1e-8, s = 3400.4 * Math.cos(x * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) - 635.6 * Math.cos(x * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 235.6 * Math.cos(x * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 218.1 * Math.cos(x * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 181 * Math.cos(x * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) - 39.9 * Math.cos(x * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) - 38.4 * Math.cos(x * (233.2295 + 926533.2733 * n - 34.136 * i + 3.705 * u - 1.769 * o)) + 33.8 * Math.cos(x * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) + 28.8 * Math.cos(x * (111.4008 + 17810684461e-4 * n - 65.201 * i + 7.328 * u - 3.538 * o)) + 12.6 * Math.cos(x * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) + 11.4 * Math.cos(x * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) - 11.1 * Math.cos(x * (222.5657 - 441199.8173 * n - 91.506 * i - 14.307 * u + 6.797 * o)) - 10.2 * Math.cos(x * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) + 9.7 * Math.cos(x * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) + 9.6 * Math.cos(x * (240.6422 + 818536.1225 * n - 29.529 * i + 3.582 * u - 1.769 * o)) + 8 * Math.cos(x * (297.8502 + 445267.1115 * n - 16.3 * i + 1.832 * u - 0.884 * o)) - 6.2 * Math.cos(x * (132.4925 + 513197.9179 * n + 88.434 * i + 14.388 * u - 6.797 * o)) + 6 * Math.cos(x * (173.5506 + 13358013346e-4 * n - 48.901 * i + 5.496 * u - 2.653 * o)) + 3.7 * Math.cos(x * (113.8717 + 17450693958e-4 * n - 63.665 * i + 7.287 * u - 3.538 * o)) + 3.6 * Math.cos(x * (338.9083 + 12678705281e-4 * n - 153.636 * i - 7.061 * u + 3.259 * o)) + 3.2 * Math.cos(x * (246.3642 + 22582673137e-4 * n + 24.769 * i + 21.675 * u - 10.335 * o)) - 3 * Math.cos(x * (8.1929 + 1403732141e-3 * n + 55.834 * i + 18.052 * u - 8.566 * o)) + 2.3 * Math.cos(x * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) - 2.2 * Math.cos(x * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) - 2 * Math.cos(x * (38.5872 + 858602.4669 * n - 138.871 * i - 8.852 * u + 4.144 * o)) - 1.8 * Math.cos(x * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) - 1.7 * Math.cos(x * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) + 1.6 * Math.cos(x * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 1.4 * Math.cos(x * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) + 1.3 * Math.cos(x * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)), l = -0.55 * Math.cos(x * (238.2 + 854535.2 * n)) + 0.1 * Math.cos(x * (103.2 + 377336.3 * n)) + 0.1 * Math.cos(x * (233.2 + 926533.3 * n)), c = 383397.6 + s + l * n, f = 0.014217 * Math.cos(x * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) + 8551e-6 * Math.cos(x * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 1383e-6 * Math.cos(x * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 1353e-6 * Math.cos(x * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) - 1146e-6 * Math.cos(x * (66.5106 + 349471.8432 * n - 335.112 * i - 35.715 * u + 16.854 * o)) - 915e-6 * Math.cos(x * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) + 869e-6 * Math.cos(x * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) - 628e-6 * Math.cos(x * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) - 393e-6 * Math.cos(x * (291.5472 - 127727.0245 * n - 425.082 * i - 50.062 * u + 23.651 * o)) + 284e-6 * Math.cos(x * (328.2445 - 99862.5625 * n - 211.005 * i - 25.072 * u + 11.826 * o)) - 278e-6 * Math.cos(x * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) - 24e-5 * Math.cos(x * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) + 23e-5 * Math.cos(x * (111.4008 + 17810684461e-4 * n - 65.201 * i + 7.328 * u - 3.538 * o)) + 229e-6 * Math.cos(x * (167.2476 + 762807.1986 * n - 457.683 * i - 46.398 * u + 21.882 * o)) - 202e-6 * Math.cos(x * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 19e-5 * Math.cos(x * (190.8102 - 541062.3799 * n - 302.511 * i - 39.379 * u + 18.623 * o)) + 177e-6 * Math.cos(x * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) + 153e-6 * Math.cos(x * (32.2842 + 285608.3309 * n - 547.653 * i - 60.746 * u + 28.679 * o)) - 137e-6 * Math.cos(x * (44.8902 + 14315966029e-4 * n + 269.911 * i + 43.043 * u - 20.392 * o)) + 122e-6 * Math.cos(x * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) + 116e-6 * Math.cos(x * (302.211 + 12400060662e-4 * n - 367.713 * i - 32.051 * u + 15.085 * o)) - 111e-6 * Math.cos(x * (203.9449 + 790671.6605 * n - 243.606 * i - 21.408 * u + 10.057 * o)) - 108e-6 * Math.cos(x * (68.9815 + 313472.7929 * n - 333.576 * i - 35.756 * u + 16.854 * o)) + 96e-6 * Math.cos(x * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) - 9e-5 * Math.cos(x * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) + 9e-5 * Math.cos(x * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) + 56e-6 * Math.cos(x * (55.8468 - 10182612475e-4 * n - 392.482 * i - 53.726 * u + 25.42 * o)) - 56e-6 * Math.cos(x * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 52e-6 * Math.cos(x * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) - 5e-5 * Math.cos(x * (133.0212 + 698943.6863 * n - 670.224 * i - 71.429 * u + 33.708 * o)) - 49e-6 * Math.cos(x * (267.9846 + 1176142554e-3 * n - 580.254 * i - 57.082 * u + 26.911 * o)) - 49e-6 * Math.cos(x * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 45e-6 * Math.cos(x * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) + 44e-6 * Math.cos(x * (257.3208 - 191590.5367 * n - 637.623 * i - 75.093 * u + 35.477 * o)) + 42e-6 * Math.cos(x * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) + 42e-6 * Math.cos(x * (160.4159 + 4067.2942 * n - 107.806 * i - 12.475 * u + 5.913 * o)) + 4e-5 * Math.cos(x * (246.3642 + 22582673137e-4 * n + 24.769 * i + 21.675 * u - 10.335 * o)) - 4e-5 * Math.cos(x * (156.5838 - 604925.8921 * n - 515.053 * i - 64.41 * u + 30.448 * o)) + 36e-6 * Math.cos(x * (169.7185 + 726808.1483 * n - 456.147 * i - 46.439 * u + 21.882 * o)) + 29e-6 * Math.cos(x * (113.8717 + 17450693958e-4 * n - 63.665 * i + 7.287 * u - 3.538 * o)) - 29e-6 * Math.cos(x * (297.8502 + 445267.1115 * n - 16.3 * i + 1.832 * u - 0.884 * o)) - 28e-6 * Math.cos(x * (294.0181 - 163726.0747 * n - 423.546 * i - 50.103 * u + 23.651 * o)) + 27e-6 * Math.cos(x * (263.6238 + 381403.5993 * n - 228.841 * i - 23.199 * u + 10.941 * o)) - 26e-6 * Math.cos(x * (358.0578 + 221744.8187 * n - 760.194 * i - 85.777 * u + 40.505 * o)) - 26e-6 * Math.cos(x * (8.1929 + 1403732141e-3 * n + 55.834 * i + 18.052 * u - 8.566 * o)), h = -22e-4 * Math.cos(x * (103.2 + 377336.3 * n)), g = 0.055544 + f + 1e-3 * n * h, M = 11776e-7 * Math.cos(x * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) - 971e-7 * Math.cos(x * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) + 908e-7 * Math.cos(x * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) + 623e-7 * Math.cos(x * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 483e-7 * Math.cos(x * (51.6271 - 111868.8623 * n + 36.994 * i + 4.19 * u - 2.001 * o)) + 348e-7 * Math.cos(x * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 316e-7 * Math.cos(x * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) - 253e-7 * Math.cos(x * (46.6853 - 39870.7617 * n + 33.922 * i + 4.272 * u - 2.001 * o)) - 141e-7 * Math.cos(x * (274.1928 - 553068.6797 * n - 54.513 * i - 10.116 * u + 4.797 * o)) + 127e-7 * Math.cos(x * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) + 117e-7 * Math.cos(x * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 78e-7 * Math.cos(x * (98.3124 - 151739.624 * n + 70.916 * i + 8.462 * u - 4.001 * o)) - 63e-7 * Math.cos(x * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 63e-7 * Math.cos(x * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 36e-7 * Math.cos(x * (321.5076 + 14436029027e-4 * n + 21.912 * i + 13.78 * u - 6.566 * o)) - 35e-7 * Math.cos(x * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 24e-7 * Math.cos(x * (149.8932 + 337465.5434 * n - 87.113 * i - 6.453 * u + 3.028 * o)) + 24e-7 * Math.cos(x * (170.9849 - 930404.9848 * n + 66.523 * i + 0.608 * u - 0.232 * o)), p = -0.0203 * Math.cos(x * (125 - 1934.1 * n)) + 34e-4 * Math.cos(x * (220.2 - 1935.5 * n)), v = 0.0449858 + M + 1e-3 * p, m = -15.448 * Math.sin(x * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 9.642 * Math.sin(x * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 2.721 * Math.sin(x * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 2.607 * Math.sin(x * (66.5106 + 349471.8432 * n - 335.112 * i - 35.715 * u + 16.854 * o)) + 2.085 * Math.sin(x * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) + 1.477 * Math.sin(x * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 0.968 * Math.sin(x * (291.5472 - 127727.0245 * n - 425.082 * i - 50.062 * u + 23.651 * o)) - 0.949 * Math.sin(x * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) - 0.703 * Math.sin(x * (167.2476 + 762807.1986 * n - 457.683 * i - 46.398 * u + 21.882 * o)) - 0.66 * Math.sin(x * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) - 0.577 * Math.sin(x * (190.8102 - 541062.3799 * n - 302.511 * i - 39.379 * u + 18.623 * o)) - 0.524 * Math.sin(x * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) - 0.482 * Math.sin(x * (32.2842 + 285608.3309 * n - 547.653 * i - 60.746 * u + 28.679 * o)) + 0.452 * Math.sin(x * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) - 0.381 * Math.sin(x * (302.211 + 12400060662e-4 * n - 367.713 * i - 32.051 * u + 15.085 * o)) - 0.342 * Math.sin(x * (328.2445 - 99862.5625 * n - 211.005 * i - 25.072 * u + 11.826 * o)) - 0.312 * Math.sin(x * (44.8902 + 14315966029e-4 * n + 269.911 * i + 43.043 * u - 20.392 * o)) + 0.282 * Math.sin(x * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) + 0.255 * Math.sin(x * (203.9449 + 790671.6605 * n - 243.606 * i - 21.408 * u + 10.057 * o)) + 0.252 * Math.sin(x * (68.9815 + 313472.7929 * n - 333.576 * i - 35.756 * u + 16.854 * o)) - 0.211 * Math.sin(x * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 0.193 * Math.sin(x * (267.9846 + 1176142554e-3 * n - 580.254 * i - 57.082 * u + 26.911 * o)) + 0.191 * Math.sin(x * (133.0212 + 698943.6863 * n - 670.224 * i - 71.429 * u + 33.708 * o)) - 0.184 * Math.sin(x * (55.8468 - 10182612475e-4 * n - 392.482 * i - 53.726 * u + 25.42 * o)) + 0.182 * Math.sin(x * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) - 0.158 * Math.sin(x * (257.3208 - 191590.5367 * n - 637.623 * i - 75.093 * u + 35.477 * o)) + 0.148 * Math.sin(x * (156.5838 - 604925.8921 * n - 515.053 * i - 64.41 * u + 30.448 * o)) - 0.111 * Math.sin(x * (169.7185 + 726808.1483 * n - 456.147 * i - 46.439 * u + 21.882 * o)) + 0.101 * Math.sin(x * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) + 0.1 * Math.sin(x * (358.0578 + 221744.8187 * n - 760.194 * i - 85.777 * u + 40.505 * o)) + 0.087 * Math.sin(x * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) + 0.08 * Math.sin(x * (42.948 + 16533414216e-4 * n - 490.283 * i - 42.734 * u + 20.113 * o)) + 0.08 * Math.sin(x * (222.5657 - 441199.8173 * n - 91.506 * i - 14.307 * u + 6.797 * o)) + 0.077 * Math.sin(x * (294.0181 - 163726.0747 * n - 423.546 * i - 50.103 * u + 23.651 * o)) - 0.073 * Math.sin(x * (280.8834 - 14954601151e-4 * n - 482.452 * i - 68.074 * u + 32.217 * o)) - 0.071 * Math.sin(x * (304.6819 + 12040070159e-4 * n - 366.177 * i - 32.092 * u + 15.085 * o)) - 0.069 * Math.sin(x * (233.7582 + 11122790417e-4 * n - 792.795 * i - 82.113 * u + 38.736 * o)) - 0.067 * Math.sin(x * (34.7551 + 249609.2807 * n - 546.117 * i - 60.787 * u + 28.679 * o)) - 0.067 * Math.sin(x * (263.6238 + 381403.5993 * n - 228.841 * i - 23.199 * u + 10.941 * o)) + 0.055 * Math.sin(x * (21.6203 - 10821247597e-4 * n - 605.023 * i - 78.757 * u + 37.246 * o)) + 0.055 * Math.sin(x * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) - 0.054 * Math.sin(x * (8.7216 + 15894779094e-4 * n - 702.824 * i - 67.766 * u + 31.939 * o)) - 0.052 * Math.sin(x * (179.8536 + 19087954705e-4 * n + 359.881 * i + 57.39 * u - 27.189 * o)) - 0.05 * Math.sin(x * (98.7948 + 635080.1741 * n - 882.765 * i - 96.461 * u + 45.533 * o)) - 0.049 * Math.sin(x * (128.6604 - 95795.2683 * n - 318.812 * i - 37.547 * u + 17.738 * o)) - 0.047 * Math.sin(x * (17.3544 + 425341.6552 * n - 370.57 * i - 39.946 * u + 18.854 * o)) - 0.044 * Math.sin(x * (160.4159 + 4067.2942 * n - 107.806 * i - 12.475 * u + 5.913 * o)) - 0.043 * Math.sin(x * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 0.042 * Math.sin(x * (270.4555 + 11401435037e-4 * n - 578.718 * i - 57.123 * u + 26.911 * o)) - 0.042 * Math.sin(x * (132.4925 + 513197.9179 * n + 88.434 * i + 14.388 * u - 6.797 * o)) - 0.041 * Math.sin(x * (122.3573 - 668789.4043 * n - 727.594 * i - 89.441 * u + 42.274 * o)) - 0.04 * Math.sin(x * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) + 0.038 * Math.sin(x * (135.4921 + 662944.6361 * n - 668.688 * i - 71.47 * u + 33.708 * o)) - 0.037 * Math.sin(x * (242.391 - 51857.2124 * n - 460.54 * i - 54.293 * u + 25.652 * o)) + 0.036 * Math.sin(x * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) + 0.035 * Math.sin(x * (223.0943 - 255454.0489 * n - 850.164 * i - 100.124 * u + 47.302 * o)) - 0.034 * Math.sin(x * (193.2811 - 577061.4302 * n - 300.976 * i - 39.419 * u + 18.623 * o)) + 0.031 * Math.sin(x * (87.6023 - 918398.685 * n - 181.476 * i - 28.654 * u + 13.594 * o)), b = 2.4 * Math.sin(x * (103.2 + 377336.3 * n)), _ = 83.353 + 4069.0137 * n - 103.238 * i - 12.492 * u + 5.263 * o + m + 1e-3 * n * b, S = -1.4979 * Math.sin(x * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) - 0.15 * Math.sin(x * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) - 0.1226 * Math.sin(x * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) + 0.1176 * Math.sin(x * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) - 0.0801 * Math.sin(x * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) - 0.0616 * Math.sin(x * (51.6271 - 111868.8623 * n + 36.994 * i + 4.19 * u - 2.001 * o)) + 0.049 * Math.sin(x * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) + 0.0409 * Math.sin(x * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) + 0.0327 * Math.sin(x * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) + 0.0324 * Math.sin(x * (46.6853 - 39870.7617 * n + 33.922 * i + 4.272 * u - 2.001 * o)) + 0.0196 * Math.sin(x * (98.3124 - 151739.624 * n + 70.916 * i + 8.462 * u - 4.001 * o)) + 0.018 * Math.sin(x * (274.1928 - 553068.6797 * n - 54.513 * i - 10.116 * u + 4.797 * o)) + 0.015 * Math.sin(x * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 0.015 * Math.sin(x * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 78e-4 * Math.sin(x * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) - 45e-4 * Math.sin(x * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 44e-4 * Math.sin(x * (321.5076 + 14436029027e-4 * n + 21.912 * i + 13.78 * u - 6.566 * o)) - 42e-4 * Math.sin(x * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) - 31e-4 * Math.sin(x * (170.9849 - 930404.9848 * n + 66.523 * i + 0.608 * u - 0.232 * o)) + 31e-4 * Math.sin(x * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) + 29e-4 * Math.sin(x * (222.612 - 10422738471e-4 * n + 103.516 * i + 4.798 * u - 2.232 * o)) + 28e-4 * Math.sin(x * (184.0733 + 10024030853e-4 * n - 69.594 * i - 0.526 * u + 0.232 * o)), E = 25.9 * Math.sin(x * (125 - 1934.1 * n)) - 4.3 * Math.sin(x * (220.2 - 1935.5 * n)), y = 0.38 * Math.sin(x * (357.5 + 35999.1 * n)), w = 125.0446 - 1934.13618 * n + 20.762 * i + 2.139 * u - 1.65 * o + S + 1e-3 * (E + y * n), k = -0.92581 * Math.sin(x * (235.7004 + 890534.223 * n - 32.601 * i + 3.664 * u - 1.769 * o)) + 0.33262 * Math.sin(x * (100.737 + 413335.3554 * n - 122.571 * i - 10.684 * u + 5.028 * o)) - 0.18402 * Math.sin(x * (357.5291 + 35999.0503 * n - 1.536 * i + 0.041 * u + 0 * o)) + 0.11007 * Math.sin(x * (134.9634 + 477198.8676 * n + 89.97 * i + 14.348 * u - 6.797 * o)) - 0.06055 * Math.sin(x * (238.1713 + 854535.1727 * n - 31.065 * i + 3.623 * u - 1.769 * o)) + 0.04741 * Math.sin(x * (325.7736 - 63863.5122 * n - 212.541 * i - 25.031 * u + 11.826 * o)) - 0.03086 * Math.sin(x * (10.6638 + 13677330907e-4 * n + 57.37 * i + 18.011 * u - 8.566 * o)) + 0.02184 * Math.sin(x * (103.2079 + 377336.3051 * n - 121.035 * i - 10.724 * u + 5.028 * o)) + 0.01645 * Math.sin(x * (49.1562 - 75869.812 * n + 35.458 * i + 4.231 * u - 2.001 * o)) + 0.01022 * Math.sin(x * (233.2295 + 926533.2733 * n - 34.136 * i + 3.705 * u - 1.769 * o)) - 756e-5 * Math.sin(x * (336.4374 + 13038695784e-4 * n - 155.171 * i - 7.02 * u + 3.259 * o)) - 53e-4 * Math.sin(x * (222.5657 - 441199.8173 * n - 91.506 * i - 14.307 * u + 6.797 * o)) - 496e-5 * Math.sin(x * (162.8868 - 31931.7561 * n - 106.271 * i - 12.516 * u + 5.913 * o)) - 472e-5 * Math.sin(x * (297.8502 + 445267.1115 * n - 16.3 * i + 1.832 * u - 0.884 * o)) - 271e-5 * Math.sin(x * (240.6422 + 818536.1225 * n - 29.529 * i + 3.582 * u - 1.769 * o)) + 264e-5 * Math.sin(x * (132.4925 + 513197.9179 * n + 88.434 * i + 14.388 * u - 6.797 * o)) - 254e-5 * Math.sin(x * (186.5442 + 966404.0351 * n - 68.058 * i - 0.567 * u + 0.232 * o)) + 234e-5 * Math.sin(x * (269.9268 + 954397.7353 * n + 179.941 * i + 28.695 * u - 13.594 * o)) - 22e-4 * Math.sin(x * (13.1347 + 13317340404e-4 * n + 58.906 * i + 17.971 * u - 8.566 * o)) - 202e-5 * Math.sin(x * (355.0582 + 71998.1006 * n - 3.072 * i + 0.082 * u + 0 * o)) + 167e-5 * Math.sin(x * (328.2445 - 99862.5625 * n - 211.005 * i - 25.072 * u + 11.826 * o)) - 143e-5 * Math.sin(x * (173.5506 + 13358013346e-4 * n - 48.901 * i + 5.496 * u - 2.653 * o)) - 121e-5 * Math.sin(x * (98.2661 + 449334.4057 * n - 124.107 * i - 10.643 * u + 5.028 * o)) - 116e-5 * Math.sin(x * (145.6272 + 18449319583e-4 * n + 147.34 * i + 32.359 * u - 15.363 * o)) + 102e-5 * Math.sin(x * (105.6788 + 341337.2548 * n - 119.499 * i - 10.765 * u + 5.028 * o)) - 9e-4 * Math.sin(x * (184.1196 + 401329.0556 * n + 125.428 * i + 18.579 * u - 8.798 * o)) - 86e-5 * Math.sin(x * (338.9083 + 12678705281e-4 * n - 153.636 * i - 7.061 * u + 3.259 * o)) - 78e-5 * Math.sin(x * (111.4008 + 17810684461e-4 * n - 65.201 * i + 7.328 * u - 3.538 * o)) + 69e-5 * Math.sin(x * (323.3027 - 27864.4619 * n - 214.077 * i - 24.99 * u + 11.826 * o)) + 66e-5 * Math.sin(x * (51.6271 - 111868.8623 * n + 36.994 * i + 4.19 * u - 2.001 * o)) + 65e-5 * Math.sin(x * (38.5872 + 858602.4669 * n - 138.871 * i - 8.852 * u + 4.144 * o)) - 6e-4 * Math.sin(x * (83.3826 - 12006.2998 * n + 247.999 * i + 29.262 * u - 13.826 * o)) + 54e-5 * Math.sin(x * (201.474 + 826670.7108 * n - 245.142 * i - 21.367 * u + 10.057 * o)) - 52e-5 * Math.sin(x * (308.4192 - 489205.1674 * n + 158.029 * i + 14.915 * u - 7.029 * o)) + 48e-5 * Math.sin(x * (8.1929 + 1403732141e-3 * n + 55.834 * i + 18.052 * u - 8.566 * o)) - 41e-5 * Math.sin(x * (46.6853 - 39870.7617 * n + 33.922 * i + 4.272 * u - 2.001 * o)) - 33e-5 * Math.sin(x * (274.1928 - 553068.6797 * n - 54.513 * i - 10.116 * u + 4.797 * o)) + 3e-4 * Math.sin(x * (160.4159 + 4067.2942 * n - 107.806 * i - 12.475 * u + 5.913 * o)), N = 3.96 * Math.sin(x * (119.7 + 131.8 * n)) + 1.96 * Math.sin(x * (125 - 1934.1 * n)), L = 0.463 * Math.sin(x * (357.5 + 35999.1 * n)) + 0.152 * Math.sin(x * (238.2 + 854535.2 * n)) - 0.071 * Math.sin(x * (27.8 + 131.8 * n)) - 0.055 * Math.sin(x * (103.2 + 377336.3 * n)) - 0.026 * Math.sin(x * (233.2 + 926533.3 * n)), A = 14 * Math.sin(x * (357.5 + 35999.1 * n)) + 5 * Math.sin(x * (238.2 + 854535.2 * n)), C = 218.31665 + 481267.88134 * n - 13.268 * i + 1.856 * u - 1.534 * o + k + 1e-3 * (N + L * n + A * i);
    return t.a = c, t.e = g, t.i = 2 * Math.asin(v), t.w = bt.normalize(x * (_ - w)), t.N = bt.normalize(x * w), t.M = bt.normalize(x * (C - _)), t;
  },
  corr: function(t, n) {
    var e = bt.normalize(n.M + Math.PI), r = bt.normalize(n.w + Math.PI), a = t.M + t.w, i = a + t.N - e - r, u = -0.022234 * Math.sin(t.M - 2 * i) + // Evection
    0.011494 * Math.sin(2 * i) + // Variation
    -3246e-6 * Math.sin(e) + // Yearly Equation
    -1029e-6 * Math.sin(2 * t.M - 2 * i) + -994838e-9 * Math.sin(t.M - 2 * i + e) + 925025e-9 * Math.sin(t.M + 2 * i) + 802851e-9 * Math.sin(2 * i - e) + 715585e-9 * Math.sin(t.M - e) + -610865e-9 * Math.sin(i) + -541052e-9 * Math.sin(t.M + e) + -261799e-9 * Math.sin(2 * a - 2 * i) + 191986e-9 * Math.sin(t.M - 4 * i);
    t.ra += u;
    var o = -3019e-6 * Math.sin(a - 2 * i) + -959931e-9 * Math.sin(t.M - a - 2 * i) + -802851e-9 * Math.sin(t.M + a - 2 * i) + 575958e-9 * Math.sin(a + 2 * i) + 296706e-9 * Math.sin(2 * t.M + a);
    return t.dec += o, t.age = bt.normalize(t.l - n.l + Math.PI), t.phase = 0.5 * (1 - Math.cos(t.age)), t;
  }
};
const Bn = Math.PI / 180;
function Gi(t) {
  if (t) {
    var n = t.split(".");
    if (!(n.length < 1) && (n = n[0].split("-"), n[0] = n[0].replace(/\D/g, ""), !!n[0]))
      return n[1] = n[1] ? n[1].replace(/\D/g, "") : "1", n[2] = n[2] ? n[2].replace(/\D/g, "") : "1", new Date(Date.UTC(n[0], n[1] - 1, n[2]));
  }
}
const bt = {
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
    return [e / Bn, r / Bn, n];
  },
  distance: function(t, n) {
    return Math.acos(Math.sin(t[1]) * Math.sin(n[1]) + Math.cos(t[1]) * Math.cos(n[1]) * Math.cos(t[0] - n[0]));
  }
}, Us = {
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
}, Gs = {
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
}, cr = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], Op = function() {
  var t = Us.sol, n = "sol", e = {}, r = {}, a, i, u;
  function o(y) {
    return s(y), a === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, o) : (l(), o);
  }
  var s = function(y) {
    var w, k = r.ephemeris = {};
    y && (y instanceof Date ? w = new Date(y.valueOf()) : w = Gi(y)), w || (w = /* @__PURE__ */ new Date()), k.jd = _(w), w = Gi(e.ep), w || (w = Gi("2000-01-01")), k.jd0 = _(w), k.d = k.jd - k.jd0, k.cy = k.d / 36525;
  }, l = function() {
    var y, w = r.ephemeris;
    if (a === "lun") {
      if (w = S(w), !w)
        return;
    } else {
      for (var k = 0; k < cr.length; k++)
        y = cr[k], y in e && ("d" + y in e ? w[y] = e[y] + e["d" + y] * w.cy : y in e && (w[y] = e[y]));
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
    return M(), r;
  }, o.elements = function(y) {
    var w;
    if (!arguments.length || arguments[0] === void 0)
      return o;
    for (var k = 0; k < cr.length; k++)
      w = cr[k], w in y && (e[w] = y[w], w === "a" || w === "e" ? e[w] *= 1 : w !== "ref" && w !== "ep" && (e[w] *= Bn), "d" + w in y && (w = "d" + w, e[w] = y[w], w === "da" || w === "de" ? e[w] *= 1 : e[w] *= Bn));
    return o;
  }, o.params = function(y) {
    if (!arguments.length)
      return o;
    for (var w in y)
      w in y && y[w] !== "elements" && (r[w] = y[w]);
    return o;
  }, o.parentBody = function(y) {
    return arguments.length ? (n = y, t = Us[n], o) : n;
  }, o.id = function(y) {
    return arguments.length ? (a = y, u = Gs[y], o) : a;
  }, o.Name = function(y) {
    return arguments.length ? (i = y, o) : i;
  }, o.symbol = function(y) {
    return arguments.length ? (u = Gs[y], o) : u;
  };
  function c(y, w) {
    for (var k = w > 1 ? y * y : -y * y, N = w * k * y / 6, L = (1 - w) * y - N, A = 4; Math.abs(N) > 1e-15; )
      N *= k / (A * (A + 1)), L -= N, A += 2;
    return L;
  }
  function f() {
    var y = r.ephemeris, w, k, N, L, A = y.e, C = y.M, R = 1e-8, z = 0, q = 1.9, D = !1, T = 0;
    if (!C)
      return 0;
    if (A < 1 && ((C < -Math.PI || C > Math.PI) && (L = bt.normalize0(C), z = C - L, C = L), A < 0.9)) {
      w = Math.atan2(Math.sin(C), Math.cos(C) - A);
      do
        k = (w - A * Math.sin(w) - C) / (1 - A * Math.cos(w)), w -= k;
      while (Math.abs(k) > R);
      return w;
    }
    if (C < 0 && (C = -C, D = !0), w = C, R = R * Math.abs(1 - A), R < 1e-15 && (R = 1e-15), (A > 0.8 && C < Math.PI / 3 || A > 1) && (N = C / Math.abs(1 - A), N * N > 6 * Math.abs(1 - A) && (C < Math.PI ? N = Math.pow(6 * C, 1 / 3) : N = bt.asinh(C / A)), w = N), A > 1 && C > 4 && (w = Math.log(C)), A < 1)
      for (; Math.abs(q) > R; )
        T++ > 8 ? k = c(w, A) - C : k = w - A * Math.sin(w) - C, q = -k / (1 - A * Math.cos(w)), w += q;
    else
      for (; Math.abs(q) > R; )
        T++ > 7 ? k = -c(w, A) - C : k = A * bt.sinh(w) - w - C, q = -k / (A * bt.cosh(w) - 1), w += q;
    return D ? z - w : z + w;
  }
  function h() {
    var y, w, k, N, L, A = r.ephemeris;
    A.e === 1 ? (L = A.jd0 - A.T, N = A.w0 * L * 0.5, w = Math.pow(N + Math.sqrt(N * N + 1), 1 / 3), A.v = 2 * Math.atan(w - 1 / w)) : (A.E = f(), A.e > 1 ? (y = A.e - bt.cosh(A.E), w = bt.sinh(A.E)) : (y = Math.cos(A.E) - A.e, w = Math.sin(A.E)), w *= Math.sqrt(Math.abs(1 - A.e * A.e)), A.v = Math.atan2(w, y)), k = A.q * (1 + A.e), A.r = k / (1 + A.e * Math.cos(A.v));
  }
  function g() {
    var y = r.ephemeris;
    y.hasOwnProperty("w") || (y.w = y.W - y.N), y.hasOwnProperty("M") || (y.M = y.L - y.W), y.e < 1 && (y.M = bt.normalize0(y.M)), y.P = Math.PI * 2 * Math.sqrt(Math.pow(y.a, 3) / t) / 365.25, y.T = y.jd0 - y.M / (Math.PI / 2) / y.P, y.e !== 1 ? (y.q = y.a * (1 - y.e), y.t0 = y.a * Math.sqrt(Math.abs(y.a) / t)) : (y.w0 = 3 / Math.sqrt(2) / (y.q * Math.sqrt(y.q / t)), y.a = 0, y.t0 = 0), y.am = Math.sqrt(t * y.q * (1 + y.e));
  }
  function M() {
    var y = r.ephemeris;
    if (!y.ref || y.ref === "ecl") {
      y.tx = y.x, y.ty = y.y, y.tz = y.z;
      return;
    }
    y.lecl, Math.PI / 2 - y.becl;
    var w = bt.cartesian([y.tl, y.tb, y.r]);
    y.tx = w.x, y.ty = w.y, y.tz = w.z;
  }
  function p(y) {
    let w = r.ephemeris, k = y.ephemeris, N = (23.439292 - 0.0130042 * w.cy - 1667e-10 * w.cy * w.cy + 5028e-10 * w.cy * w.cy * w.cy) * Bn, L = Math.sin(N), A = Math.cos(N);
    var C = a === "lun" ? { x: 0, y: 0, z: 0 } : { x: k.x, y: k.y, z: k.z };
    w.xeq = w.x - C.x, w.yeq = (w.y - C.y) * A - (w.z - C.z) * L, w.zeq = (w.y - C.y) * L + (w.z - C.z) * A, w.ra = bt.normalize(Math.atan2(w.yeq, w.xeq)), w.dec = Math.atan2(w.zeq, Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq)), a === "lun" && (w = E(w, k)), w.pos = [w.ra / Bn, w.dec / Bn], w.rt = Math.sqrt(w.xeq * w.xeq + w.yeq * w.yeq + w.zeq * w.zeq), a !== "sol" && (w.mag = v());
  }
  function v() {
    var y = r.ephemeris, w = y.r, k = y.rt, N = Math.acos((w * w + k * k - 1) / (2 * w * k)), L = 0.666 * ((1 - N / Math.PI) * Math.cos(N) + 1 / Math.PI * Math.sin(N)), A = r.H * 1 + 5 * Math.log(w * k) * Math.LOG10E - 2.5 * Math.log(L) * Math.LOG10E;
    return A;
  }
  function m() {
    var y = r.ephemeris, w = y.v + y.w;
    return y.x = y.r * (Math.cos(y.N) * Math.cos(w) - Math.sin(y.N) * Math.sin(w) * Math.cos(y.i)), y.y = y.r * (Math.sin(y.N) * Math.cos(w) + Math.cos(y.N) * Math.sin(w) * Math.cos(y.i)), y.z = y.r * (Math.sin(w) * Math.sin(y.i)), r;
  }
  function b() {
    var y = r.ephemeris, w = Math.atan2(y.y, y.x), k = Math.atan2(y.z, Math.sqrt(y.x * y.x + y.y * y.y));
    return y.l = bt.normalize(w), y.b = k, r;
  }
  function _(y) {
    var w = y.getUTCFullYear(), k = y.getUTCMonth() + 1, N = y.getUTCDate(), L = (y.getUTCHours() - 12 + y.getUTCMinutes() / 60 + y.getUTCSeconds() / 3600) / 24, A = -4799;
    if (w < A)
      return -1;
    var C = Math.floor((14 - k) / 12), R = w + 4800 - C, z = k + 12 * C - 3, q = N + Math.floor((153 * z + 2) / 5) + 365 * R + Math.floor(R / 4) - Math.floor(R / 100) + Math.floor(R / 400) - 32045;
    return q + L;
  }
  function S(y) {
    if (typeof lr < "u")
      return lr.elements(y);
  }
  function E(y, w) {
    if (b(), typeof lr < "u")
      return lr.corr(y, w);
  }
  return o;
};
function Fp(t) {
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
function jp(t, n) {
  const e = [];
  let r = null;
  for (let a in t) {
    if (!Object.keys(t).includes(a) || n.planets.which.indexOf(a) === -1)
      continue;
    const i = Op().id(a);
    i.elements(t[a].elements[0]).params(t[a]), a !== "ter" ? e.push(i) : r = i;
  }
  return { data: e, origin: r };
}
const bn = X.acos(-1).dividedBy(180), Up = {
  equatorial: ["0.0", "0.0", "0.0"].map((t) => new X(t)),
  ecliptic: ["-90.0", "23.4393", "90.0"].map((t) => new X(t).mul(bn)),
  "inverse ecliptic": ["90.0", "23.4393", "-90.0"].map((t) => new X(t).mul(bn)),
  galactic: ["-167.1405", "62.8717", "122.9319"].map((t) => new X(t).mul(bn)),
  "inverse galactic": ["122.9319", "62.8717", "-167.1405"].map((t) => new X(t).mul(bn)),
  supergalactic: ["283.7542", "74.2911", "26.4504"].map((t) => new X(t).mul(bn)),
  "inverse supergalactic": ["26.4504", "74.2911", "283.7542"].map((t) => new X(t).mul(bn))
}, Gp = {
  equatorial: ["0.0", "90.0"].map((t) => new X(t)),
  ecliptic: ["-90.0", "66.5607"].map((t) => new X(t)),
  galactic: ["-167.1405", "27.1283"].map((t) => new X(t)),
  supergalactic: ["-76.2458", "15.7089"].map((t) => new X(t)),
  mars: ["-42.3186", "52.8865"].map((t) => new X(t))
};
function Bp(t, n) {
  if (!n)
    return t.map((g) => new X(g));
  var e, r, a;
  const i = new X(1e-5);
  let u = new X(t[0]);
  u.lessThan(0) && (u = u.plus(vt.PI.mul(2)));
  let o = new X(t[1]);
  u = u.minus(n[0]);
  let s = new X(n[1]), l = new X(n[2]);
  e = X.sin(o).mul(X.sin(s)).minus(X.cos(o).mul(X.cos(s)).mul(X.cos(u))), X.abs(e).lessThan(i) && (e = e.plus(
    vt.MINUSONE.mul(X.cos(o.plus(s))).plus(X.cos(o).mul(X.cos(s)).mul(vt.ONE.minus(X.cos(u))))
  )), r = vt.MINUSONE.mul(X.cos(o)).mul(X.sin(u));
  let c;
  e.toNumber() !== 0 || r.toNumber() !== 0 ? c = X.atan2(r, e) : c = u.minus(vt.PI);
  let f = l.plus(c);
  f.greaterThan(vt.PI) && (f = f.minus(vt.PI.mul(2)));
  let h;
  return u.mod(vt.PI).toNumber() === 0 ? (h = o.plus(X.cos(u).mul(s)), h.greaterThan(vt.PI.dividedBy(2)) && (h = vt.PI.minus(h)), h.lessThan(vt.MINUSONE.mul(vt.PI.dividedBy(2))) && (h = vt.MINUSONE.mul(vt.PI).minus(h))) : (a = X.sin(o).mul(X.cos(s)).plus(X.cos(o).mul(X.sin(s)).mul(X.cos(u))), X.abs(a).greaterThan(0.99) ? (h = X.abs(X.acos(X.sqrt(e.pow(2).plus(r.plus(2))))), a.lessThan(0) && (h = h.mul(vt.MINUSONE))) : h = X.asin(a)), [f, h];
}
function mf(t, n) {
  return Bp(t.map((e) => new X(e).mul(bn)), n).map((e) => new X(e).dividedBy(bn));
}
function ro(t, n) {
  return t.map((e) => mf(e, n));
}
function Bs(t, n) {
  return t.map((e) => ro(e, n));
}
function Qn(t, n, e) {
  if (e === "equatorial")
    return n;
  let r = [];
  const a = Up[e];
  switch (t) {
    case "Point":
      r = mf(n, a);
      break;
    case "LineString":
      r.push(ro(n, a));
      break;
    case "MultiLineString":
      r = Bs(n, a);
      break;
    case "Polygon":
      r.push(ro(n[0], a));
      break;
    case "MultiPolygon":
      r.push(Bs(n[0], a));
      break;
  }
  return r;
}
function sn(t, n) {
  if (t !== "equatorial" && n.features) {
    const e = JSON.parse(JSON.stringify(n));
    return e.features.forEach((r) => {
      r.geometry.coordinates = Qn(r.geometry.type, r.geometry.coordinates, t);
    }), e;
  }
  return n;
}
const mr = function(t) {
  return [(t.rightAscension.greaterThan(12) ? t.rightAscension.minus(24) : t.rightAscension).mul(vt.H2DEG), t.declination, vt.ZERO];
}, Hp = function(t, n, e) {
  const r = Af.getJulianDay(t), a = zf.transformHorizontalToEquatorial(r, n.altitude, n.azimuth, e.longitude, e.latitude);
  return mr(a);
}, Zp = function(t) {
  const n = _f(Bg, t);
  return {
    date: /* @__PURE__ */ new Date(),
    location: { latitude: new X(0), longitude: new X(0) },
    zenith: [0, 0, 0],
    config: n,
    parentElement: null,
    projection: null,
    started: !1,
    setup: {
      scale: 1,
      pixelRatio: 1,
      container: { w: 0, h: 0 },
      canvas: { w: 0, h: 0, top: 0, left: 0 },
      zoom: { extent: zg, level: qg }
    },
    dataLoader: Ip(n.dataurl),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    drawComponents: {},
    customData: of,
    start: () => null,
    updateConfig: () => null,
    updateSizes: () => null,
    redraw: () => null,
    zoomBy: () => null,
    zoomTo: () => null,
    setLocation: () => null,
    setDate: () => null,
    addCustomPoints: () => null,
    clearCustomPoints: () => null,
    addCustomLines: () => null,
    clearCustomLines: () => null,
    clearAllCustomData: () => null
  };
};
function Yp(t) {
  t.parentElement = "#" + t.config.container, t.canvas = d.select(t.parentElement).append("canvas").style("position", "relative"), t.ctx = t.canvas.node().getContext("2d"), t.container = d.select(t.parentElement).append("container");
}
function _f(t, n) {
  var e, r, a, i, u, o;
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
      ...n.stars
    },
    planets: {
      ...t.planets,
      ...n.planets
    },
    constellations: {
      ...t.constellations,
      ...n.constellations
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
        ...(r = n.lines) == null ? void 0 : r.graticule
      },
      equatorial: {
        ...t.lines.equatorial,
        ...(a = n.lines) == null ? void 0 : a.equatorial
      },
      ecliptic: {
        ...t.lines.ecliptic,
        ...(i = n.lines) == null ? void 0 : i.ecliptic
      },
      galactic: {
        ...t.lines.galactic,
        ...(u = n.lines) == null ? void 0 : u.galactic
      },
      supergalactic: {
        ...t.lines.supergalactic,
        ...(o = n.lines) == null ? void 0 : o.supergalactic
      }
    }
  };
}
function Bi(t, n) {
  return Math.round(Math.pow(10, n) * t) / Math.pow(10, n);
}
function Wr(t) {
  if (t === null || t.length <= 0)
    return [0, 0, 0];
  const n = [0, 0, 0];
  return t[2] || (t[2] = 0), [n[0] - t[0], n[1] - t[1], n[2] + t[2]];
}
function Qp(t, n) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return t = (t * r + e) % e, n = (n * r + e) % e, Math.abs(t - n) > Math.PI && (t > n ? t = t - e : n > t && (n = n - e)), d.interpolateNumber(t / r, n / r);
}
function Jr(t, n, e) {
  const a = Qn("Point", Hp(t, { altitude: 90, azimuth: 0 }, n), e);
  return a[2] = 0, a;
}
function Vp(t) {
  const n = -t[1];
  let e = t[0] + 180;
  return e > 180 && (e -= 360), [e, n - 1e-3];
}
function on(t, n) {
  for (let e of n)
    t.container.selectAll(t.parentElement + " ." + e).remove();
}
function $p(t) {
  on(t, ["graticule", "graticule_lon", "graticule_lat"]);
}
function Xp(t) {
  on(t, Object.keys(t.config.lines).filter((n) => n !== "graticule"));
}
function Wp(t) {
  on(t, ["mw", "mwbg"]);
}
function Jp(t) {
  on(t, ["constname"]);
}
function Kp(t) {
  on(t, ["boundaryline"]);
}
function td(t) {
  on(t, ["constline"]);
}
function nd(t) {
  on(t, ["star"]);
}
function ed(t) {
  on(t, ["dso"]);
}
function rd(t) {
  on(t, ["planet"]);
}
const yf = function() {
  let t = d.functor("circle"), n = d.functor(64), e = d.functor(Math.PI);
  d.functor("#fff");
  let r = d.functor("");
  d.functor([2, 2]);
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
      const l = Math.sqrt(n()) / 2, c = e(), f = 0.5 * (1 - Math.cos(c)), h = 1.6 * Math.abs(f - 0.5) + 0.01, g = c > Math.PI, M = Math.abs(f) > 0.5 ? g : !g, p = o.fillStyle, v = f < 0.157 ? "#669" : "#557";
      return o.save(), o.fillStyle = v, o.beginPath(), o.moveTo(a[0], a[1]), o.arc(a[0], a[1], l, 0, 2 * Math.PI), o.closePath(), o.fill(), o.fillStyle = p, o.beginPath(), o.moveTo(a[0], a[1]), o.arc(a[0], a[1], l, -Math.PI / 2, Math.PI / 2, g), o.scale(h, 1), o.arc(a[0] / h, a[1], l, Math.PI / 2, -Math.PI / 2, M), o.closePath(), o.fill(), o.restore(), l;
    }
  };
  function u(o) {
    i[t()](o);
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
      return a = o, u;
  }, u;
};
function vn(t, n) {
  return t.projection.clip && d.geo.distance(t.config.center, n) > Math.PI / 2 ? 0 : 1;
}
function Dn(t, n) {
  t.ctx.fillStyle = n.fill || null, t.ctx.strokeStyle = n.stroke || null, t.ctx.lineWidth = n.width || null, t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font || null, "dash" in n ? t.ctx.setLineDash(n.dash) : t.ctx.setLineDash([]), t.ctx.beginPath();
}
function hn(t, n) {
  t.ctx.fillStyle = n.fill, t.ctx.textAlign = n.align || "left", t.ctx.textBaseline = n.baseline || "bottom", t.ctx.globalAlpha = n.opacity !== null ? n.opacity : 1, t.ctx.font = n.font;
}
function wf(t, n, e) {
  n = n || 1, t.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[n - 1] : e.fill, t.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[n - 1] : e.stroke, t.ctx.lineWidth = Array.isArray(e.width) ? e.width[n - 1] : e.width, t.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[n - 1] : e.opacity, t.ctx.font = Array.isArray(e.font) ? e.font[n - 1] : e.font, "dash" in e ? t.ctx.setLineDash(e.dash) : t.ctx.setLineDash([]), t.ctx.textAlign = e.align || "left", t.ctx.textBaseline = e.baseline || "bottom", t.ctx.beginPath();
}
function id(t, n, e) {
  var r, a, i, u, o = 1.36, s = 1.885;
  if (n > s) {
    t.ctx.fillStyle = "transparent", t.ctx.globalAlpha = 0;
    return;
  }
  n <= o ? (a = "#daf1fa", i = "#93d7f0", u = "#57c0e8", r = -(o - n) / 10) : (r = (n - o) / (s - o), a = d.interpolateLab("#daf1fa", "#e8c866")(r), i = d.interpolateLab("#93c7d0", "#ff854a")(r), u = d.interpolateLab("#57b0c8", "#6caae2")(r));
  var l = t.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  l.addColorStop(0, a), l.addColorStop(0.2 + 0.4 * r, i), l.addColorStop(1, u), t.ctx.fillStyle = l, t.ctx.globalAlpha = 0.9 * (1 - ad(r, 1.4));
}
function ad(t, n) {
  return (Math.pow(Math.E, t * n) - 1) / (Math.pow(Math.E, n) - 1);
}
function Hs(t, n, e) {
  return n.mag === 999 && Math.sqrt(parseInt(n.dim)) > e || n.mag !== 999 && n.mag <= e;
}
function od(t, n, e) {
  const r = sd(t, n) || 9, a = ud(t, n.type);
  return yf().type(a).size(r).position(e)(t.ctx), Math.sqrt(r) / 2;
}
function ud(t, n) {
  return !n || !(n in t.config.dsos.symbols) ? "circle" : t.config.dsos.symbols[n].shape;
}
function sd(t, n) {
  return !n.mag || n.mag === 999 ? Math.pow(parseInt(n.dim) * t.drawParams.dsobase * t.drawParams.adapt / 7, 0.5) : Math.pow(2 * t.drawParams.dsobase * t.drawParams.adapt - n.mag, t.drawParams.dsoexp);
}
function ld(t, n) {
  const e = t.config.dsos.namesType, r = n.id, a = n.properties;
  return e === "desig" || !(r in t.dataLoader.data.dsonames) ? a.desig : e in t.dataLoader.data.dsonames[r] ? t.dataLoader.data.dsonames[r][e] : a.desig;
}
function cd(t, n) {
  const e = t.dataLoader.data.starnames[n];
  return e ? e[t.config.stars.designationType] : "";
}
function fd(t, n) {
  const e = t.config.stars.propernameType, r = t.dataLoader.data.starnames[n];
  return r ? e in r ? r[e] : r : "";
}
function hd(t, n) {
  if (n.mag === null)
    return 0.1;
  var e = t.config.stars.size * t.drawParams.adapt * Math.exp(t.config.stars.exponent * (n.mag + 2));
  return Math.max(e, 0.1);
}
function gd(t, n) {
  var e = n.bv;
  return !t.config.stars.colors || isNaN(e) ? t.config.stars.style.fill : Tg(e);
}
function pd(t, n) {
  return n.properties[t.config.constellations.namesType] || "";
}
function dd(t, n) {
  var e = n.mag;
  if (e === null)
    return 2;
  var r = 4 * t.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function Md(t, n) {
  const e = Math.round(t.drawParams.adapt * parseFloat(n.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return n.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function Zs(t, n, e) {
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
function Ys(t, n, e) {
  if (!n)
    return [];
  Array.isArray(n) || (n = [n]);
  let r = [];
  for (var a = 0; a < n.length; a++)
    switch (n[a]) {
      case "center":
        t === "lat" ? r = r.concat(yn(t, e.center[0], "N", e.transform)) : r = r.concat(yn(t, e.center[1], "S", e.transform));
        break;
      case "outline":
        t === "lon" ? (r = r.concat(yn(t, e.center[1] - 89.99, "S", e.transform)), r = r.concat(yn(t, e.center[1] + 89.99, "N", e.transform))) : (r = r.concat(yn(t, e.center[0] - 179.99, "E", e.transform)), r = r.concat(yn(t, e.center[0] + 179.99, "W", e.transform)));
        break;
      default:
        if (Number.isFinite(n[a])) {
          t === "lat" ? r = r.concat(yn(t, n[a], "N", e.transform)) : r = r.concat(yn(t, n[a], "S", e.transform));
          break;
        }
    }
  return vd(r);
}
function vd(t) {
  let n = [];
  for (let e = 0; e < t.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = t[e].value, r.properties.orientation = t[e].orientation, r.geometry.coordinates = t[e].coordinates, n.push(r);
  }
  return n;
}
function yn(t, n, e, r) {
  var a, i, u, o, s, l = t, c = [], f = n;
  r === "equatorial" && l === "lon" && (l = "ra"), l === "ra" ? (a = 0, i = 23, u = 1) : l === "lon" ? (a = 0, i = 350, u = 10) : (a = -80, i = 80, u = 10);
  for (var h = a; h <= i; h += u) {
    var g = e;
    l === "lat" ? (s = [f, h], o = h.toString() + "°", h < 0 ? g += "S" : g += "N") : l === "ra" ? (s = [h * 15, f], o = h.toString() + "ʰ") : (s = [h, f], o = h.toString() + "°"), c.push({ coordinates: s, value: o, orientation: g });
  }
  return c;
}
function md(t, n, e) {
  if (!t.dataLoader.data.origin)
    return;
  var r = t.dataLoader.data.origin(e).spherical();
  let a;
  return t.container.selectAll(".planet").each(function(i) {
    (n === i.id() || n === i.id) && (a = i(e).equatorial(r));
  }), a;
}
function bf(t, n) {
  t.ctx.save();
  const e = t.mapGeoProjection.rotate();
  t.mapGeoProjection.rotate([0, 0, 0]), Dn(t, t.config.background), t.container.selectAll(t.parentElement + " .outline").attr("d", t.map), n ? (t.ctx.globalAlpha = 1, t.ctx.stroke()) : t.ctx.fill(), t.mapGeoProjection.rotate(e), t.ctx.restore();
}
function Kr(t) {
  bf(t, !0);
}
function Qs(t) {
  bf(t, !1);
}
function _d(t) {
  var n, e;
  (n = t.ctx) == null || n.save();
  for (let r in t.config.lines)
    t.config.lines[r].show && (Dn(t, t.config.lines[r]), t.container.selectAll(t.parentElement + " ." + r).attr("d", t.map), t.ctx.stroke());
  (e = t.ctx) == null || e.restore();
}
function Vs(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), "lon" in t.config.lines.graticule && (hn(t, t.config.lines.graticule.lon), t.container.selectAll(t.parentElement + " .graticule_lon").each(function(r) {
    const a = r.properties;
    if (vn(t, r.geometry.coordinates)) {
      const i = t.mapGeoProjection(r.geometry.coordinates);
      Zs(t, i, a.orientation), t.ctx.fillText(a.value, i[0], i[1]);
    }
  })), "lat" in t.config.lines.graticule && (hn(t, t.config.lines.graticule.lat), t.container.selectAll(t.parentElement + " .graticule_lat").each(function(r) {
    const a = r.properties;
    if (vn(t, r.geometry.coordinates)) {
      var i = t.mapGeoProjection(r.geometry.coordinates);
      Zs(t, i, a.orientation), t.ctx.fillText(a.value, i[0], i[1]);
    }
  })), (e = t.ctx) == null || e.restore();
}
function yd(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .mw").each(function(r) {
    Dn(t, t.config.mw.style), t.map(r), t.ctx.fill();
  }), t.config.transform !== "supergalactic" && t.config.background.opacity > 0.95 && t.container.selectAll(t.parentElement + " .mwbg").each(function(r) {
    Dn(t, t.config.background), t.map(r), t.ctx.fill();
  }), (e = t.ctx) == null || e.restore();
}
function wd(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .boundaryline").each(function(r) {
    Dn(t, t.config.constellations.boundStyle), t.map(r), t.ctx.stroke();
  }), t.ctx.setLineDash([]), (e = t.ctx) == null || e.restore(), Kr(t);
}
function bd(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .constline").each(function(r) {
    const a = r.properties;
    wf(t, a.rank, t.config.constellations.lineStyle), t.map(r), t.ctx.stroke();
  }), (e = t.ctx) == null || e.restore(), Kr(t);
}
function Sd(t) {
  var n;
  hn(t, t.config.constellations.nameStyle), t.container.selectAll(t.parentElement + " .constname").each(function(e) {
    const r = e.properties;
    if (vn(t, e.geometry.coordinates)) {
      wf(t, r.rank, t.config.constellations.nameStyle);
      var a = t.mapGeoProjection(e.geometry.coordinates);
      t.ctx.fillText(pd(t, e), a[0], a[1]);
    }
  }), (n = t.ctx) == null || n.restore();
}
function kd(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), Dn(t, t.config.stars.style), t.container.selectAll(t.parentElement + " .star").each(function(r) {
    const a = r.properties;
    if (vn(t, r.geometry.coordinates) && a.mag <= t.config.stars.limit) {
      const i = t.mapGeoProjection(r.geometry.coordinates), u = hd(t, a);
      t.ctx.fillStyle = gd(t, a), t.ctx.beginPath(), t.ctx.arc(i[0], i[1], u, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill(), t.dataLoader.data.starnames && (t.config.stars.designation && a.mag <= t.config.stars.designationLimit * t.drawParams.adapt && (hn(t, t.config.stars.designationStyle), t.ctx.fillText(cd(t, r.id), i[0] + u, i[1])), t.config.stars.propername && a.mag <= t.config.stars.propernameLimit * t.drawParams.adapt && (hn(t, t.config.stars.propernameStyle), t.ctx.fillText(fd(t, r.id), i[0] - u, i[1])));
    }
  }), (e = t.ctx) == null || e.restore();
}
function xd(t) {
  var n, e;
  (n = t.ctx) == null || n.save(), t.container.selectAll(t.parentElement + " .dso").each(function(r) {
    const a = r.properties;
    if (vn(t, r.geometry.coordinates) && Hs(t, a, t.config.dsos.limit)) {
      const i = t.mapGeoProjection(r.geometry.coordinates), u = a.type;
      Dn(t, t.config.dsos.colors ? t.config.dsos.symbols[u] : t.config.dsos.style);
      const o = od(t, a, i);
      "stroke" in t.config.dsos.symbols[u] ? t.ctx.stroke() : t.ctx.fill(), t.config.dsos.names && Hs(t, a, t.config.dsos.nameLimit * t.drawParams.adapt) && (hn(t, t.config.dsos.nameStyle), t.config.dsos.colors && (t.ctx.fillStyle = t.config.dsos.symbols[u].fill), t.ctx.fillText(ld(t, r), i[0] + o, i[1] - o));
    }
  }), (e = t.ctx) == null || e.restore();
}
function Ed(t) {
  var r, a;
  const n = t.date, e = t.dataLoader.data.origin(n).spherical();
  (r = t.ctx) == null || r.save(), t.container.selectAll(t.parentElement + " .planet").each(function(i) {
    const u = i.id();
    let o = 12 * t.drawParams.adapt;
    const s = i(n).equatorial(e), l = Qn("Point", s.ephemeris.pos, t.config.transform), c = yf();
    if (vn(t, l)) {
      const h = t.mapGeoProjection(l), g = t.config.planets.symbols[u];
      if (t.config.planets.symbolType === "letter" ? (hn(t, t.config.planets.symbolStyle), t.ctx.fillStyle = g.fill, t.ctx.fillText(g.letter, h[0], h[1])) : u === "lun" ? ("size" in g && Number.isFinite(g.size) && (o = g.size * t.drawParams.adapt), t.ctx.fillStyle = g.fill, c.type("crescent").size(o * o).age(s.ephemeris.age).position(h)(t.ctx)) : t.config.planets.symbolType === "disk" ? (o = "size" in g && Number.isFinite(g.size) ? g.size * t.drawParams.adapt : dd(t, s.ephemeris), t.ctx.fillStyle = g.fill, c.type("circle").size(o * o).position(h)(t.ctx), t.ctx.fill()) : t.config.planets.symbolType === "symbol" && (hn(t, t.config.planets.symbolStyle), t.ctx.font = Md(t, t.config.planets.symbolStyle.font), t.ctx.fillStyle = g.fill, t.ctx.fillText(g[t.config.planets.symbolType], h[0], h[1])), t.config.planets.names) {
        var f = s[t.config.planets.namesType];
        hn(t, t.config.planets.nameStyle), t.ctx.fillStyle = g.fill, t.ctx.fillText(f, h[0] - o / 2, h[1] + o / 2);
      }
    }
  }), (a = t.ctx) == null || a.restore();
}
function Pd(t) {
  if (t.date && t.location && t.drawComponents.horizon) {
    const n = Vp(Jr(t.date, t.location, t.config.transform));
    t.drawComponents.horizon.origin(n), t.ctx.save(), Dn(t, t.config.horizon), t.container.selectAll(t.parentElement + " .horizon").datum(t.drawComponents.horizon).attr("d", t.map), t.ctx.fill(), t.config.horizon.stroke && t.ctx.stroke(), t.ctx.restore();
  }
}
function Nd(t) {
  if (t.date && t.location && t.drawComponents.daylight) {
    var n = md(t, "sol", t.date);
    if (n) {
      let e = Jr(t.date, t.location, t.config.transform), r = n.ephemeris.pos, a = d.geo.distance(e, r), i = t.mapGeoProjection(r);
      t.drawComponents.daylight.origin(r), t.ctx.save(), id(t, a, i), t.container.selectAll(t.parentElement + " .daylight").datum(t.drawComponents.daylight).attr("d", t.map), t.ctx.fill(), t.ctx.fillStyle = "#fff", vn(t, r) && (t.ctx.beginPath(), t.ctx.arc(i[0], i[1], 6, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill()), t.ctx.restore();
    }
  }
}
function Sf(t) {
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
function Ad(t) {
  var n;
  (n = t.ctx) == null || n.clearRect(0, 0, t.setup.canvas.w, t.setup.canvas.h);
}
async function $s(t) {
  if (Sf(t), t.started || (kf(t), xf(t)), t.config.mw.show) {
    const n = await t.dataLoader.getData("mw"), e = sn(t.config.transform, n);
    qd(t, e);
  } else
    Wp(t);
  if (t.config.lines.graticule.show ? Ef(t) : $p(t), Xp(t), zd(t), t.config.constellations.bounds) {
    const n = await t.dataLoader.getData("constellations.borders"), e = sn(t.config.transform, n);
    Ld(t, e);
  } else
    Kp(t);
  if (t.config.constellations.lines) {
    const n = await t.dataLoader.getData("constellations.lines"), e = sn(t.config.transform, n);
    Cd(t, e);
  } else
    td(t);
  if (t.config.constellations.names) {
    const n = await t.dataLoader.getData("constellations"), e = sn(t.config.transform, n);
    Td(t, e);
  } else
    Jp(t);
  if (t.config.stars.show) {
    const n = await t.dataLoader.getData(t.config.stars.data), e = sn(t.config.transform, n);
    Dd(t, e), await t.dataLoader.getData("starnames");
  } else
    nd(t);
  if (t.config.dsos.show) {
    const n = await t.dataLoader.getData("dsos.bright"), e = sn(t.config.transform, n);
    Rd(t, e), await t.dataLoader.getData("dsonames");
  } else
    ed(t);
  if (rd(t), t.config.planets.show) {
    const n = await t.dataLoader.getData("planets"), e = sn(t.config.transform, n), { data: r, origin: a } = jp(e, t.config);
    a && !t.dataLoader.data.origin && (t.dataLoader.data.origin = a), Id(t, r);
  }
}
function kf(t) {
  const n = t.config.transform === "equatorial" ? [15, 10] : [10, 10];
  t.drawComponents.graticule = d.geo.graticule().minorStep(n), t.container.selectAll(t.parentElement + " .outline").empty() && t.container.append("path").datum(t.drawComponents.graticule.outline).attr("class", "outline");
}
function xf(t) {
  t.container.selectAll(t.parentElement + " .horizon").empty() && (t.drawComponents.horizon = d.geo.circle().angle([90]), t.container.append("path").datum(t.drawComponents.horizon).attr("class", "horizon")), t.container.selectAll(t.parentElement + " .daylight").empty() && (t.drawComponents.daylight = d.geo.circle().angle([179.9]), t.container.append("path").datum(t.drawComponents.daylight).attr("class", "daylight"));
}
function Ef(t) {
  t.container.selectAll(t.parentElement + " .graticule").empty() && Object.keys(t.config.lines).includes("graticule") && t.config.lines.graticule.show && (t.container.append("path").datum(t.drawComponents.graticule).attr("class", "graticule"), "lon" in t.config.lines.graticule && t.config.lines.graticule.lon.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lon").data(Ys("lon", t.config.lines.graticule.lon.pos, t.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in t.config.lines.graticule && t.config.lines.graticule.lat.pos.length > 0 && t.container.selectAll(t.parentElement + " .gridvalues_lat").data(Ys("lat", t.config.lines.graticule.lat.pos, t.config)).enter().append("path").attr("class", "graticule_lat"));
}
function zd(t) {
  for (let n in t.config.lines)
    n !== "graticule" && t.container.selectAll(t.parentElement + " ." + n).empty() && t.container.append("path").datum(d.geo.circle().angle([90]).origin(Qn("Point", Gp[n], t.config.transform))).attr("class", n);
}
function qd(t, n) {
  if (t.container.selectAll(t.parentElement + " .mw").empty() && t.container.selectAll(t.parentElement + " .mway").data(n.features).enter().append("path").attr("class", "mw"), t.container.selectAll(t.parentElement + " .mwbg").empty()) {
    const e = Fp(n);
    t.container.selectAll(t.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function Td(t, n) {
  t.container.selectAll(t.parentElement + " .constname").empty() && t.container.selectAll(t.parentElement + " .constnames").data(n.features).enter().append("text").attr("class", "constname");
}
function Ld(t, n) {
  t.container.selectAll(t.parentElement + " .boundaryline").empty() && t.container.selectAll(t.parentElement + " .bounds").data(n.features).enter().append("path").attr("class", "boundaryline");
}
function Cd(t, n) {
  t.container.selectAll(t.parentElement + " .lines").empty() && t.container.selectAll(t.parentElement + " .lines").data(n.features).enter().append("path").attr("class", "constline");
}
function Dd(t, n) {
  t.container.selectAll(t.parentElement + " .star").empty() && t.container.selectAll(t.parentElement + " .stars").data(n.features).enter().append("path").attr("class", "star");
}
function Rd(t, n) {
  t.container.selectAll(t.parentElement + " .dso").empty() && t.container.selectAll(t.parentElement + " .dsos").data(n.features).enter().append("path").attr("class", "dso");
}
function Id(t, n) {
  t.container.selectAll(t.parentElement + " .planet").empty() && t.container.selectAll(t.parentElement + " .planets").data(n).enter().append("path").attr("class", "planet");
}
function Xs(t, n, e, r) {
  t.container.selectAll(t.parentElement + " ." + e).empty() && t.container.selectAll(t.parentElement + " " + n).data(r.features).enter().append("path").attr("class", e);
}
const Ws = function(t, n, e, r, a, i, u = {}) {
  t.save(), t.strokeStyle = "black", t.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * i && (i = r / 2), a < 2 * i && (i = a / 2);
  for (const o of Object.keys(u))
    t[o] = u[o];
  t.beginPath(), t.moveTo(n + i, e), u.skipCorner === "top-right" ? t.lineTo(n + r, e) : t.arcTo(n + r, e, n + r, e + a, i), t.arcTo(n + r, e + a, n, e + a, i), t.arcTo(n, e + a, n, e, i), t.arcTo(n, e, n + r, e, i), t.closePath(), t.fill(), t.stroke(), t.restore();
}, Js = function(t, n, e, r, a = {}) {
  t.save(), t.textAlign = "center";
  for (const i of Object.keys(a))
    t[i] = a[i];
  t.fillText(r, n, e), t.restore();
};
function Od(t) {
  var a, i;
  on(t, ["custompoints", "customlines"]);
  const n = sn(t.config.transform, t.customData.points || []);
  Xs(t, ".cpoints", "custompoints", n);
  const e = sn(t.config.transform, t.customData.lines || []);
  Xs(t, ".clines", "customlines", e);
  const r = {
    fillStyle: "yellow",
    lineWidth: 3,
    strokeStyle: "yellow"
  };
  (a = t.ctx) == null || a.save(), t.container.selectAll(t.parentElement + " .custompoints").each(function(u) {
    if (vn(t, u.geometry.coordinates)) {
      const o = u.properties, s = { ...r, ...o.style };
      for (const h of Object.keys(s))
        t.ctx[h] = s[h];
      const l = t.mapGeoProjection(u.geometry.coordinates);
      t.ctx.beginPath(), t.ctx.arc(l[0], l[1], o.dim, 0, 2 * Math.PI), t.ctx.closePath(), t.ctx.fill();
      const [c, f] = [t.ctx.measureText(o.name).width + 4, 14];
      Ws(t.ctx, l[0] - 10 - c, l[1] - 2, c + 8, f, 3, { strokeStyle: "white" }), Js(t.ctx, l[0] - c / 2 - 6, l[1] + f - 6, o.name, {
        textAlign: "center",
        fillStyle: "black"
      });
    }
  }), t.container.selectAll(t.parentElement + " .customlines").each(function(u) {
    t.ctx.beginPath();
    const o = u.properties, s = { ...r, ...o.style };
    for (const M of Object.keys(s))
      t.ctx[M] = s[M];
    u.geometry.coordinates.forEach((M) => {
      M.forEach((p, v) => {
        if (vn(t, u.geometry.coordinates)) {
          const m = t.mapGeoProjection(p);
          v === 0 ? t.ctx.moveTo(m[0], m[1]) : t.ctx.lineTo(m[0], m[1]);
        }
      });
    }), t.ctx.stroke();
    const c = { ...r, ...o.style };
    for (const M of Object.keys(c))
      t.ctx[M] = c[M];
    const f = t.mapGeoProjection(o.nameCoordinates), [h, g] = [t.ctx.measureText(o.name).width + 4, 14];
    Ws(t.ctx, f[0] - 10 - h, f[1] - 2, h + 8, g, 3, { strokeStyle: "white" }), Js(t.ctx, f[0] - h / 2 - 6, f[1] + g - 6, o.name, {
      textAlign: "center",
      fillStyle: "black"
    });
  }), (i = t.ctx) == null || i.restore();
}
function Fd(t, n) {
  let e, r;
  return n !== null ? e = d.geo[t].raw(n) : e = d.geo[t].raw, r = function(a, i) {
    return e(-a, i);
  }, r.invert = function(a, i) {
    try {
      const u = e.invert(a, i);
      return u[0] = u && -u[0], u;
    } catch (u) {
      console.log(u);
    }
  }, d.geo.projection(r);
}
function Ks(t) {
  if (t.config.interactive && (!t.geoZoom || !t.parentElement))
    throw new Error("You must init parentElement and geoZoom first.");
  t.config.interactive ? (t.canvas.call(t.geoZoom), d.select(t.parentElement).on("dblclick", function() {
    return t.zoomBy(1.5625), !1;
  })) : t.canvas.attr("style", "cursor: default!important"), d.select(window).on("resize", () => jd(t));
}
function tl(t) {
  t.projection = Lg[t.config.projection], t.mapGeoProjection = Fd(t.config.projection, t.projection.arg).rotate([0, 0, 0]), t.map = d.geo.path().projection(t.mapGeoProjection).context(t.ctx), t.geoZoom = d.geo.zoom().projection(t.mapGeoProjection).on("zoom.redraw", t.redraw);
}
function nl(t) {
  let n = [];
  t.config.follow === "center" && "center" in t.config ? n = Wr(t.config.center) : t.config.follow === "zenith" && (n = Wr(t.zenith)), n && t.mapGeoProjection.rotate(n);
}
function _r(t) {
  const n = document.getElementById(t.config.container);
  if (!n)
    throw new Error(`A parent could not be find with ID ${t.config.container}.`);
  const { height: e, width: r } = n.getBoundingClientRect();
  t.setup.container.w = r, t.setup.container.h = e, t.setup.canvas.w = r + (t.config.background.thickness || 1.5), t.setup.canvas.h = e + (t.config.background.thickness || 1.5), t.setup.canvas.top = t.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), t.setup.canvas.left = 0, t.setup.pixelRatio = window.devicePixelRatio || 1, t.canvas.style("top", t.setup.canvas.top + "px").style("left", t.setup.canvas.left + "px").style("width", t.setup.canvas.w + "px").style("height", t.setup.canvas.h + "px").attr("width", t.setup.canvas.w * t.setup.pixelRatio).attr("height", t.setup.canvas.h * t.setup.pixelRatio), t.ctx.setTransform(t.setup.pixelRatio, 0, 0, t.setup.pixelRatio, 0, 0);
}
function yr(t) {
  t.setup.scale = (t.projection ? t.projection.scale : 1) * t.setup.container.w / 1024, t.mapGeoProjection.translate([t.setup.canvas.w / 2, t.setup.canvas.h / 2]).scale(t.setup.scale * t.setup.zoom.level).clipAngle(t.projection.clip ? 90 : null), t.geoZoom.scaleExtent([t.setup.scale * 0.5, t.setup.scale * t.setup.zoom.extent]).scale(t.setup.scale * t.setup.zoom.level);
}
function jd(t) {
  _r(t), yr(t), t.redraw();
}
function el(t, n) {
  const e = t.config.center || [0, 0, 0], r = t.mapGeoProjection.rotate(), a = t.mapGeoProjection.scale(), i = t.config.orientationfixed;
  let u = !1;
  Bi(r[1], 1) === -Bi(n.center[1], 1) && (u = !0), t.config = { ...t.config, ...n };
  const o = Bi(d.geo.distance(e, t.config.center), 2), s = d.geo.distance([e[2], 0], [t.config.center[2], 0]);
  if (o < Is && s < Is || t.config.disableAnimations) {
    const M = Wr(t.config.center);
    return t.mapGeoProjection.rotate(M), t.redraw(), 0;
  }
  let l = Ng, c = null, f = null, h = null;
  const g = t.projection.scale * t.setup.container.w / 1024;
  return a > g * Pg ? f = d.interpolateNumber(a, g) : f = () => a, s === 0 ? h = () => r[2] : h = Qp(e[2], t.config.center[2]), o > 3.14 && (t.config.center[0] -= 0.01), t.config.orientationfixed = !1, o === 0 ? c = () => t.config.center : c = d.geo.interpolate(e, t.config.center), l = o !== 0 ? l * o : l * s, d.select({}).transition().duration(l).tween("center", function() {
    return async function(M) {
      var p = Wr(c(M));
      p[2] = h(M);
      const v = M < 0.5 ? f(M) : f(1 - M);
      u && (p[1] = r[1]), t.mapGeoProjection.scale(v), t.mapGeoProjection.rotate(p), t.redraw();
    };
  }), t.config.orientationfixed = i, l;
}
function rl(t, n, e) {
  const r = t.geoZoom.scaleExtent(), a = t.mapGeoProjection.scale(), i = Math.min(Math.max(r[0], n), r[1]);
  if (t.config.disableAnimations || e)
    return t.mapGeoProjection.scale(i), t.geoZoom.scale(i), t.redraw(), 0;
  const u = Ag * Math.sqrt(Math.abs(1 - n / a));
  var o = d.interpolateNumber(a, i);
  return d.select({}).transition().duration(u).tween("scale", function() {
    return function(s) {
      var l = o(s);
      t.mapGeoProjection.scale(l), t.redraw();
    };
  }), u;
}
const Bd = function(t) {
  const n = Zp(t);
  return n.start = async function() {
    Yp(n), tl(n), nl(n), Ks(n), _r(n), yr(n), xf(n), kf(n), Qs(n), Kr(n), n.config.lines.graticule.show && (Ef(n), Vs(n)), await $s(n), n.redraw(), n.started = !0;
  }, n.updateConfig = async function(e) {
    n.config = _f(n.config, e), "projection" in e && tl(n), "transform" in e && nl(n), ("projection" in e || "transform" in e) && (yr(n), Ks(n)), await $s(n), _r(n);
  }, n.updateSizes = function() {
    _r(n), yr(n);
  }, n.redraw = function() {
    Ad(n), Sf(n), n.geoZoom.scale(n.mapGeoProjection.scale()), n.mapGeoProjection.scale(n.mapGeoProjection.scale()), Qs(n), n.config.mw.show && yd(n), n.config.lines.graticule.show && Vs(n), _d(n), n.config.constellations.bounds && wd(n), n.config.constellations.lines && bd(n), n.config.constellations.names && Sd(n), n.config.stars.show && kd(n), n.config.dsos.show && xd(n), n.config.planets.show && Ed(n), Od(n), n.config.horizon.show && Pd(n), n.config.daylight.show && Nd(n), Kr(n);
  }, n.zoomBy = function(e) {
    !e || e === 1 || rl(n, this.mapGeoProjection.scale() * e);
  }, n.zoomTo = function(e, r) {
    rl(n, e, r);
  }, n.setDate = function(e, r) {
    if (n.date = e, n.config.follow === "zenith") {
      const a = Jr(n.date, n.location, n.config.transform);
      el(n, { center: a, disableAnimations: r || !1 });
    } else
      n.redraw();
  }, n.setLocation = function(e, r, a) {
    if (n.location = e || { latitude: 0, longitude: 0 }, n.date = r || n.date, n.config.follow === "zenith") {
      const i = Jr(n.date, n.location, n.config.transform);
      el(n, { center: i, disableAnimations: a || !1 });
    } else
      n.redraw();
  }, n.addCustomPoints = function(e) {
    n.customData.points.features.push(...e.map((r) => ({
      type: "Feature",
      id: r.name,
      properties: {
        name: r.name,
        dim: r.size,
        style: r.options
      },
      geometry: {
        type: "Point",
        coordinates: Qn(
          "Point",
          mr(r.coordinates),
          n.config.transform
        )
      }
    })));
  }, n.clearCustomPoints = function() {
    n.customData.points.features = [];
  }, n.addCustomLines = function(e) {
    n.customData.lines.features.push(...e.map((r) => ({
      type: "Feature",
      id: r.name,
      properties: {
        name: r.name,
        nameCoordinates: Qn(
          "Point",
          mr(r.nameCoordinates),
          n.config.transform
        ),
        style: r.options
      },
      geometry: {
        type: "MultiLineString",
        coordinates: Qn(
          "MultiLineString",
          r.coordinatesList.map(mr),
          n.config.transform
        )
      }
    })));
  }, n.clearCustomLines = function() {
    n.customData.lines.features = [];
  }, n.clearAllCustomData = function() {
    n.customData = of;
  }, n;
};
export {
  Bg as defaultConfig,
  Bd as makeSkymap
};
