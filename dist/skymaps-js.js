import Gu from "axios";
import { strFromU8 as Ou, decompressSync as Hu } from "fflate";
import { DEG2RAD as ht, juliandays as ju, coordinates as Wu } from "aa-js";
function He(n, t) {
  return n == null || t == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function Vu(n, t) {
  return n == null || t == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function dc(n) {
  let t, e, r;
  n.length !== 2 ? (t = He, e = (c, l) => He(n(c), l), r = (c, l) => n(c) - l) : (t = n === He || n === Vu ? n : Uu, e = n, r = n);
  function i(c, l, u = 0, f = c.length) {
    if (u < f) {
      if (t(l, l) !== 0) return f;
      do {
        const s = u + f >>> 1;
        e(c[s], l) < 0 ? u = s + 1 : f = s;
      } while (u < f);
    }
    return u;
  }
  function a(c, l, u = 0, f = c.length) {
    if (u < f) {
      if (t(l, l) !== 0) return f;
      do {
        const s = u + f >>> 1;
        e(c[s], l) <= 0 ? u = s + 1 : f = s;
      } while (u < f);
    }
    return u;
  }
  function o(c, l, u = 0, f = c.length) {
    const s = i(c, l, u, f - 1);
    return s > u && r(c[s - 1], l) > -r(c[s], l) ? s - 1 : s;
  }
  return { left: i, center: o, right: a };
}
function Uu() {
  return 0;
}
function Bu(n) {
  return n === null ? NaN : +n;
}
const Zu = dc(He), Yu = Zu.right;
dc(Bu).center;
class mn {
  constructor() {
    this._partials = new Float64Array(32), this._n = 0;
  }
  add(t) {
    const e = this._partials;
    let r = 0;
    for (let i = 0; i < this._n && i < 32; i++) {
      const a = e[i], o = t + a, c = Math.abs(t) < Math.abs(a) ? t - (o - a) : a - (o - t);
      c && (e[r++] = c), t = o;
    }
    return e[r] = t, this._n = r + 1, this;
  }
  valueOf() {
    const t = this._partials;
    let e = this._n, r, i, a, o = 0;
    if (e > 0) {
      for (o = t[--e]; e > 0 && (r = o, i = t[--e], o = r + i, a = i - (o - r), !a); )
        ;
      e > 0 && (a < 0 && t[e - 1] < 0 || a > 0 && t[e - 1] > 0) && (i = a * 2, r = o + i, i == r - o && (o = r));
    }
    return o;
  }
}
const Xu = Math.sqrt(50), Qu = Math.sqrt(10), Ju = Math.sqrt(2);
function Xe(n, t, e) {
  const r = (t - n) / Math.max(0, e), i = Math.floor(Math.log10(r)), a = r / Math.pow(10, i), o = a >= Xu ? 10 : a >= Qu ? 5 : a >= Ju ? 2 : 1;
  let c, l, u;
  return i < 0 ? (u = Math.pow(10, -i) / o, c = Math.round(n * u), l = Math.round(t * u), c / u < n && ++c, l / u > t && --l, u = -u) : (u = Math.pow(10, i) * o, c = Math.round(n / u), l = Math.round(t / u), c * u < n && ++c, l * u > t && --l), l < c && 0.5 <= e && e < 2 ? Xe(n, t, e * 2) : [c, l, u];
}
function Ku(n, t, e) {
  if (t = +t, n = +n, e = +e, !(e > 0)) return [];
  if (n === t) return [n];
  const r = t < n, [i, a, o] = r ? Xe(t, n, e) : Xe(n, t, e);
  if (!(a >= i)) return [];
  const c = a - i + 1, l = new Array(c);
  if (r)
    if (o < 0) for (let u = 0; u < c; ++u) l[u] = (a - u) / -o;
    else for (let u = 0; u < c; ++u) l[u] = (a - u) * o;
  else if (o < 0) for (let u = 0; u < c; ++u) l[u] = (i + u) / -o;
  else for (let u = 0; u < c; ++u) l[u] = (i + u) * o;
  return l;
}
function Li(n, t, e) {
  return t = +t, n = +n, e = +e, Xe(n, t, e)[2];
}
function nf(n, t, e) {
  t = +t, n = +n, e = +e;
  const r = t < n, i = r ? Li(t, n, e) : Li(n, t, e);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function* tf(n) {
  for (const t of n)
    yield* t;
}
function ha(n) {
  return Array.from(tf(n));
}
function dt(n, t, e) {
  n = +n, t = +t, e = (i = arguments.length) < 2 ? (t = n, n = 0, 1) : i < 3 ? 1 : +e;
  for (var r = -1, i = Math.max(0, Math.ceil((t - n) / e)) | 0, a = new Array(i); ++r < i; )
    a[r] = n + r * e;
  return a;
}
function ef(n, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(n);
      break;
    default:
      this.range(t).domain(n);
      break;
  }
  return this;
}
function Se(n, t, e) {
  n.prototype = t.prototype = e, e.constructor = n;
}
function Gr(n, t) {
  var e = Object.create(n.prototype);
  for (var r in t) e[r] = t[r];
  return e;
}
function At() {
}
var fe = 0.7, Qe = 1 / fe, Tt = "\\s*([+-]?\\d+)\\s*", se = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Yn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", rf = /^#([0-9a-f]{3,8})$/, af = new RegExp(`^rgb\\(${Tt},${Tt},${Tt}\\)$`), of = new RegExp(`^rgb\\(${Yn},${Yn},${Yn}\\)$`), cf = new RegExp(`^rgba\\(${Tt},${Tt},${Tt},${se}\\)$`), lf = new RegExp(`^rgba\\(${Yn},${Yn},${Yn},${se}\\)$`), uf = new RegExp(`^hsl\\(${se},${Yn},${Yn}\\)$`), ff = new RegExp(`^hsla\\(${se},${Yn},${Yn},${se}\\)$`), $o = {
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
Se(At, ga, {
  copy(n) {
    return Object.assign(new this.constructor(), this, n);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: To,
  // Deprecated! Use color.formatHex.
  formatHex: To,
  formatHex8: sf,
  formatHsl: hf,
  formatRgb: Lo,
  toString: Lo
});
function To() {
  return this.rgb().formatHex();
}
function sf() {
  return this.rgb().formatHex8();
}
function hf() {
  return vc(this).formatHsl();
}
function Lo() {
  return this.rgb().formatRgb();
}
function ga(n) {
  var t, e;
  return n = (n + "").trim().toLowerCase(), (t = rf.exec(n)) ? (e = t[1].length, t = parseInt(t[1], 16), e === 6 ? Io(t) : e === 3 ? new Mn(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : e === 8 ? xe(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : e === 4 ? xe(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = af.exec(n)) ? new Mn(t[1], t[2], t[3], 1) : (t = of.exec(n)) ? new Mn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = cf.exec(n)) ? xe(t[1], t[2], t[3], t[4]) : (t = lf.exec(n)) ? xe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = uf.exec(n)) ? qo(t[1], t[2] / 100, t[3] / 100, 1) : (t = ff.exec(n)) ? qo(t[1], t[2] / 100, t[3] / 100, t[4]) : $o.hasOwnProperty(n) ? Io($o[n]) : n === "transparent" ? new Mn(NaN, NaN, NaN, 0) : null;
}
function Io(n) {
  return new Mn(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
}
function xe(n, t, e, r) {
  return r <= 0 && (n = t = e = NaN), new Mn(n, t, e, r);
}
function pc(n) {
  return n instanceof At || (n = ga(n)), n ? (n = n.rgb(), new Mn(n.r, n.g, n.b, n.opacity)) : new Mn();
}
function gf(n, t, e, r) {
  return arguments.length === 1 ? pc(n) : new Mn(n, t, e, r ?? 1);
}
function Mn(n, t, e, r) {
  this.r = +n, this.g = +t, this.b = +e, this.opacity = +r;
}
Se(Mn, gf, Gr(At, {
  brighter(n) {
    return n = n == null ? Qe : Math.pow(Qe, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? fe : Math.pow(fe, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Mn(Pt(this.r), Pt(this.g), Pt(this.b), Je(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Do,
  // Deprecated! Use color.formatHex.
  formatHex: Do,
  formatHex8: df,
  formatRgb: _o,
  toString: _o
}));
function Do() {
  return `#${kt(this.r)}${kt(this.g)}${kt(this.b)}`;
}
function df() {
  return `#${kt(this.r)}${kt(this.g)}${kt(this.b)}${kt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function _o() {
  const n = Je(this.opacity);
  return `${n === 1 ? "rgb(" : "rgba("}${Pt(this.r)}, ${Pt(this.g)}, ${Pt(this.b)}${n === 1 ? ")" : `, ${n})`}`;
}
function Je(n) {
  return isNaN(n) ? 1 : Math.max(0, Math.min(1, n));
}
function Pt(n) {
  return Math.max(0, Math.min(255, Math.round(n) || 0));
}
function kt(n) {
  return n = Pt(n), (n < 16 ? "0" : "") + n.toString(16);
}
function qo(n, t, e, r) {
  return r <= 0 ? n = t = e = NaN : e <= 0 || e >= 1 ? n = t = NaN : t <= 0 && (n = NaN), new Hn(n, t, e, r);
}
function vc(n) {
  if (n instanceof Hn) return new Hn(n.h, n.s, n.l, n.opacity);
  if (n instanceof At || (n = ga(n)), !n) return new Hn();
  if (n instanceof Hn) return n;
  n = n.rgb();
  var t = n.r / 255, e = n.g / 255, r = n.b / 255, i = Math.min(t, e, r), a = Math.max(t, e, r), o = NaN, c = a - i, l = (a + i) / 2;
  return c ? (t === a ? o = (e - r) / c + (e < r) * 6 : e === a ? o = (r - t) / c + 2 : o = (t - e) / c + 4, c /= l < 0.5 ? a + i : 2 - a - i, o *= 60) : c = l > 0 && l < 1 ? 0 : o, new Hn(o, c, l, n.opacity);
}
function pf(n, t, e, r) {
  return arguments.length === 1 ? vc(n) : new Hn(n, t, e, r ?? 1);
}
function Hn(n, t, e, r) {
  this.h = +n, this.s = +t, this.l = +e, this.opacity = +r;
}
Se(Hn, pf, Gr(At, {
  brighter(n) {
    return n = n == null ? Qe : Math.pow(Qe, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? fe : Math.pow(fe, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  rgb() {
    var n = this.h % 360 + (this.h < 0) * 360, t = isNaN(n) || isNaN(this.s) ? 0 : this.s, e = this.l, r = e + (e < 0.5 ? e : 1 - e) * t, i = 2 * e - r;
    return new Mn(
      ei(n >= 240 ? n - 240 : n + 120, i, r),
      ei(n, i, r),
      ei(n < 120 ? n + 240 : n - 120, i, r),
      this.opacity
    );
  },
  clamp() {
    return new Hn(Co(this.h), Re(this.s), Re(this.l), Je(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const n = Je(this.opacity);
    return `${n === 1 ? "hsl(" : "hsla("}${Co(this.h)}, ${Re(this.s) * 100}%, ${Re(this.l) * 100}%${n === 1 ? ")" : `, ${n})`}`;
  }
}));
function Co(n) {
  return n = (n || 0) % 360, n < 0 ? n + 360 : n;
}
function Re(n) {
  return Math.max(0, Math.min(1, n || 0));
}
function ei(n, t, e) {
  return (n < 60 ? t + (e - t) * n / 60 : n < 180 ? e : n < 240 ? t + (e - t) * (240 - n) / 60 : t) * 255;
}
const vf = Math.PI / 180, wf = 180 / Math.PI, Ke = 18, wc = 0.96422, yc = 1, Mc = 0.82521, mc = 4 / 29, Lt = 6 / 29, Sc = 3 * Lt * Lt, yf = Lt * Lt * Lt;
function bc(n) {
  if (n instanceof Xn) return new Xn(n.l, n.a, n.b, n.opacity);
  if (n instanceof it) return kc(n);
  n instanceof Mn || (n = pc(n));
  var t = oi(n.r), e = oi(n.g), r = oi(n.b), i = ri((0.2225045 * t + 0.7168786 * e + 0.0606169 * r) / yc), a, o;
  return t === e && e === r ? a = o = i : (a = ri((0.4360747 * t + 0.3850649 * e + 0.1430804 * r) / wc), o = ri((0.0139322 * t + 0.0971045 * e + 0.7141733 * r) / Mc)), new Xn(116 * i - 16, 500 * (a - i), 200 * (i - o), n.opacity);
}
function Ii(n, t, e, r) {
  return arguments.length === 1 ? bc(n) : new Xn(n, t, e, r ?? 1);
}
function Xn(n, t, e, r) {
  this.l = +n, this.a = +t, this.b = +e, this.opacity = +r;
}
Se(Xn, Ii, Gr(At, {
  brighter(n) {
    return new Xn(this.l + Ke * (n ?? 1), this.a, this.b, this.opacity);
  },
  darker(n) {
    return new Xn(this.l - Ke * (n ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var n = (this.l + 16) / 116, t = isNaN(this.a) ? n : n + this.a / 500, e = isNaN(this.b) ? n : n - this.b / 200;
    return t = wc * ii(t), n = yc * ii(n), e = Mc * ii(e), new Mn(
      ai(3.1338561 * t - 1.6168667 * n - 0.4906146 * e),
      ai(-0.9787684 * t + 1.9161415 * n + 0.033454 * e),
      ai(0.0719453 * t - 0.2289914 * n + 1.4052427 * e),
      this.opacity
    );
  }
}));
function ri(n) {
  return n > yf ? Math.pow(n, 1 / 3) : n / Sc + mc;
}
function ii(n) {
  return n > Lt ? n * n * n : Sc * (n - mc);
}
function ai(n) {
  return 255 * (n <= 31308e-7 ? 12.92 * n : 1.055 * Math.pow(n, 1 / 2.4) - 0.055);
}
function oi(n) {
  return (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}
function Mf(n) {
  if (n instanceof it) return new it(n.h, n.c, n.l, n.opacity);
  if (n instanceof Xn || (n = bc(n)), n.a === 0 && n.b === 0) return new it(NaN, 0 < n.l && n.l < 100 ? 0 : NaN, n.l, n.opacity);
  var t = Math.atan2(n.b, n.a) * wf;
  return new it(t < 0 ? t + 360 : t, Math.sqrt(n.a * n.a + n.b * n.b), n.l, n.opacity);
}
function mf(n, t, e, r) {
  return arguments.length === 1 ? Mf(n) : new it(n, t, e, r ?? 1);
}
function it(n, t, e, r) {
  this.h = +n, this.c = +t, this.l = +e, this.opacity = +r;
}
function kc(n) {
  if (isNaN(n.h)) return new Xn(n.l, 0, 0, n.opacity);
  var t = n.h * vf;
  return new Xn(n.l, Math.cos(t) * n.c, Math.sin(t) * n.c, n.opacity);
}
Se(it, mf, Gr(At, {
  brighter(n) {
    return new it(this.h, this.c, this.l + Ke * (n ?? 1), this.opacity);
  },
  darker(n) {
    return new it(this.h, this.c, this.l - Ke * (n ?? 1), this.opacity);
  },
  rgb() {
    return kc(this).rgb();
  }
}));
const Sf = (n) => () => n;
function bf(n, t) {
  return function(e) {
    return n + e * t;
  };
}
function Ae(n, t) {
  var e = t - n;
  return e ? bf(n, e) : Sf(isNaN(n) ? t : n);
}
function da(n, t) {
  return n = +n, t = +t, function(e) {
    return n * (1 - e) + t * e;
  };
}
function ci(n, t) {
  var e = Ae((n = Ii(n)).l, (t = Ii(t)).l), r = Ae(n.a, t.a), i = Ae(n.b, t.b), a = Ae(n.opacity, t.opacity);
  return function(o) {
    return n.l = e(o), n.a = r(o), n.b = i(o), n.opacity = a(o), n + "";
  };
}
function kf(n) {
  return Math.abs(n = Math.round(n)) >= 1e21 ? n.toLocaleString("en").replace(/,/g, "") : n.toString(10);
}
function nr(n, t) {
  if (!isFinite(n) || n === 0) return null;
  var e = (n = t ? n.toExponential(t - 1) : n.toExponential()).indexOf("e"), r = n.slice(0, e);
  return [
    r.length > 1 ? r[0] + r.slice(2) : r,
    +n.slice(e + 1)
  ];
}
function _t(n) {
  return n = nr(Math.abs(n)), n ? n[1] : NaN;
}
function Pf(n, t) {
  return function(e, r) {
    for (var i = e.length, a = [], o = 0, c = n[0], l = 0; i > 0 && c > 0 && (l + c + 1 > r && (c = Math.max(1, r - l)), a.push(e.substring(i -= c, i + c)), !((l += c + 1) > r)); )
      c = n[o = (o + 1) % n.length];
    return a.reverse().join(t);
  };
}
function Ef(n) {
  return function(t) {
    return t.replace(/[0-9]/g, function(e) {
      return n[+e];
    });
  };
}
var xf = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function tr(n) {
  if (!(t = xf.exec(n))) throw new Error("invalid format: " + n);
  var t;
  return new pa({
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
tr.prototype = pa.prototype;
function pa(n) {
  this.fill = n.fill === void 0 ? " " : n.fill + "", this.align = n.align === void 0 ? ">" : n.align + "", this.sign = n.sign === void 0 ? "-" : n.sign + "", this.symbol = n.symbol === void 0 ? "" : n.symbol + "", this.zero = !!n.zero, this.width = n.width === void 0 ? void 0 : +n.width, this.comma = !!n.comma, this.precision = n.precision === void 0 ? void 0 : +n.precision, this.trim = !!n.trim, this.type = n.type === void 0 ? "" : n.type + "";
}
pa.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Rf(n) {
  n: for (var t = n.length, e = 1, r = -1, i; e < t; ++e)
    switch (n[e]) {
      case ".":
        r = i = e;
        break;
      case "0":
        r === 0 && (r = e), i = e;
        break;
      default:
        if (!+n[e]) break n;
        r > 0 && (r = 0);
        break;
    }
  return r > 0 ? n.slice(0, r) + n.slice(i + 1) : n;
}
var er;
function Af(n, t) {
  var e = nr(n, t);
  if (!e) return er = void 0, n.toPrecision(t);
  var r = e[0], i = e[1], a = i - (er = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = r.length;
  return a === o ? r : a > o ? r + new Array(a - o + 1).join("0") : a > 0 ? r.slice(0, a) + "." + r.slice(a) : "0." + new Array(1 - a).join("0") + nr(n, Math.max(0, t + a - 1))[0];
}
function Fo(n, t) {
  var e = nr(n, t);
  if (!e) return n + "";
  var r = e[0], i = e[1];
  return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0");
}
const Go = {
  "%": (n, t) => (n * 100).toFixed(t),
  b: (n) => Math.round(n).toString(2),
  c: (n) => n + "",
  d: kf,
  e: (n, t) => n.toExponential(t),
  f: (n, t) => n.toFixed(t),
  g: (n, t) => n.toPrecision(t),
  o: (n) => Math.round(n).toString(8),
  p: (n, t) => Fo(n * 100, t),
  r: Fo,
  s: Af,
  X: (n) => Math.round(n).toString(16).toUpperCase(),
  x: (n) => Math.round(n).toString(16)
};
function Oo(n) {
  return n;
}
var Ho = Array.prototype.map, jo = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function zf(n) {
  var t = n.grouping === void 0 || n.thousands === void 0 ? Oo : Pf(Ho.call(n.grouping, Number), n.thousands + ""), e = n.currency === void 0 ? "" : n.currency[0] + "", r = n.currency === void 0 ? "" : n.currency[1] + "", i = n.decimal === void 0 ? "." : n.decimal + "", a = n.numerals === void 0 ? Oo : Ef(Ho.call(n.numerals, String)), o = n.percent === void 0 ? "%" : n.percent + "", c = n.minus === void 0 ? "−" : n.minus + "", l = n.nan === void 0 ? "NaN" : n.nan + "";
  function u(s, h) {
    s = tr(s);
    var g = s.fill, d = s.align, p = s.sign, w = s.symbol, E = s.zero, x = s.width, m = s.comma, S = s.precision, A = s.trim, v = s.type;
    v === "n" ? (m = !0, v = "g") : Go[v] || (S === void 0 && (S = 12), A = !0, v = "g"), (E || g === "0" && d === "=") && (E = !0, g = "0", d = "=");
    var M = (h && h.prefix !== void 0 ? h.prefix : "") + (w === "$" ? e : w === "#" && /[boxX]/.test(v) ? "0" + v.toLowerCase() : ""), T = (w === "$" ? r : /[%p]/.test(v) ? o : "") + (h && h.suffix !== void 0 ? h.suffix : ""), _ = Go[v], H = /[defgprs%]/.test(v);
    S = S === void 0 ? 6 : /[gprs]/.test(v) ? Math.max(1, Math.min(21, S)) : Math.max(0, Math.min(20, S));
    function $(I) {
      var U = M, F = T, N, V, J;
      if (v === "c")
        F = _(I) + F, I = "";
      else {
        I = +I;
        var en = I < 0 || 1 / I < 0;
        if (I = isNaN(I) ? l : _(Math.abs(I), S), A && (I = Rf(I)), en && +I == 0 && p !== "+" && (en = !1), U = (en ? p === "(" ? p : c : p === "-" || p === "(" ? "" : p) + U, F = (v === "s" && !isNaN(I) && er !== void 0 ? jo[8 + er / 3] : "") + F + (en && p === "(" ? ")" : ""), H) {
          for (N = -1, V = I.length; ++N < V; )
            if (J = I.charCodeAt(N), 48 > J || J > 57) {
              F = (J === 46 ? i + I.slice(N + 1) : I.slice(N)) + F, I = I.slice(0, N);
              break;
            }
        }
      }
      m && !E && (I = t(I, 1 / 0));
      var rn = U.length + I.length + F.length, on = rn < x ? new Array(x - rn + 1).join(g) : "";
      switch (m && E && (I = t(on + I, on.length ? x - F.length : 1 / 0), on = ""), d) {
        case "<":
          I = U + I + F + on;
          break;
        case "=":
          I = U + on + I + F;
          break;
        case "^":
          I = on.slice(0, rn = on.length >> 1) + U + I + F + on.slice(rn);
          break;
        default:
          I = on + U + I + F;
          break;
      }
      return a(I);
    }
    return $.toString = function() {
      return s + "";
    }, $;
  }
  function f(s, h) {
    var g = Math.max(-8, Math.min(8, Math.floor(_t(h) / 3))) * 3, d = Math.pow(10, -g), p = u((s = tr(s), s.type = "f", s), { suffix: jo[8 + g / 3] });
    return function(w) {
      return p(d * w);
    };
  }
  return {
    format: u,
    formatPrefix: f
  };
}
var ze, Pc, Ec;
Nf({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function Nf(n) {
  return ze = zf(n), Pc = ze.format, Ec = ze.formatPrefix, ze;
}
function $f(n) {
  return Math.max(0, -_t(Math.abs(n)));
}
function Tf(n, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(_t(t) / 3))) * 3 - _t(Math.abs(n)));
}
function Lf(n, t) {
  return n = Math.abs(n), t = Math.abs(t) - n, Math.max(0, _t(t) - _t(n)) + 1;
}
function If(n, t, e, r) {
  var i = nf(n, t, e), a;
  switch (r = tr(r ?? ",f"), r.type) {
    case "s": {
      var o = Math.max(Math.abs(n), Math.abs(t));
      return r.precision == null && !isNaN(a = Tf(i, o)) && (r.precision = a), Ec(r, o);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      r.precision == null && !isNaN(a = Lf(i, Math.max(Math.abs(n), Math.abs(t)))) && (r.precision = a - (r.type === "e"));
      break;
    }
    case "f":
    case "%": {
      r.precision == null && !isNaN(a = $f(i)) && (r.precision = a - (r.type === "%") * 2);
      break;
    }
  }
  return Pc(r);
}
function Df(n) {
  var t = n.domain;
  return n.ticks = function(e) {
    var r = t();
    return Ku(r[0], r[r.length - 1], e ?? 10);
  }, n.tickFormat = function(e, r) {
    var i = t();
    return If(i[0], i[i.length - 1], e ?? 10, r);
  }, n.nice = function(e) {
    e == null && (e = 10);
    var r = t(), i = 0, a = r.length - 1, o = r[i], c = r[a], l, u, f = 10;
    for (c < o && (u = o, o = c, c = u, u = i, i = a, a = u); f-- > 0; ) {
      if (u = Li(o, c, e), u === l)
        return r[i] = o, r[a] = c, t(r);
      if (u > 0)
        o = Math.floor(o / u) * u, c = Math.ceil(c / u) * u;
      else if (u < 0)
        o = Math.ceil(o * u) / u, c = Math.floor(c * u) / u;
      else
        break;
      l = u;
    }
    return n;
  }, n;
}
function xc() {
  var n = 0, t = 1, e = 1, r = [0.5], i = [0, 1], a;
  function o(l) {
    return l != null && l <= l ? i[Yu(r, l, 0, e)] : a;
  }
  function c() {
    var l = -1;
    for (r = new Array(e); ++l < e; ) r[l] = ((l + 1) * t - (l - e) * n) / (e + 1);
    return o;
  }
  return o.domain = function(l) {
    return arguments.length ? ([n, t] = l, n = +n, t = +t, c()) : [n, t];
  }, o.range = function(l) {
    return arguments.length ? (e = (i = Array.from(l)).length - 1, c()) : i.slice();
  }, o.invertExtent = function(l) {
    var u = i.indexOf(l);
    return u < 0 ? [NaN, NaN] : u < 1 ? [n, r[0]] : u >= e ? [r[e - 1], t] : [r[u - 1], r[u]];
  }, o.unknown = function(l) {
    return arguments.length && (a = l), o;
  }, o.thresholds = function() {
    return r.slice();
  }, o.copy = function() {
    return xc().domain([n, t]).range(i).unknown(a);
  }, ef.apply(Df(o), arguments);
}
const Wo = 0.035, _f = 1.4, qf = 2e3, Cf = 1500, Ff = 10, Gf = 1, Rc = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, Of = xc().domain([3.347, -0.335]).range([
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
]), Hf = {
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
var Ne = {
  starnames: {
    cn: {
      propername: {
        name: "Proper name",
        en: "English",
        pinyin: "Pinyin"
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
    }
  }
};
Object.keys(Ne.constellations.iau.names).concat(Object.keys(Ne.planets.iau.names)).filter(function(n, t, e) {
  return e.indexOf(n) === t;
}), Object.keys(Ne.constellations.cn.names).concat(Object.keys(Ne.starnames.cn.propername)).filter(function(n, t, e) {
  return e.indexOf(n) === t;
});
var Di = "http://www.w3.org/1999/xhtml";
const Vo = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Di,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ac(n) {
  var t = n += "", e = t.indexOf(":");
  return e >= 0 && (t = n.slice(0, e)) !== "xmlns" && (n = n.slice(e + 1)), Vo.hasOwnProperty(t) ? { space: Vo[t], local: n } : n;
}
function jf(n) {
  return function() {
    var t = this.ownerDocument, e = this.namespaceURI;
    return e === Di && t.documentElement.namespaceURI === Di ? t.createElement(n) : t.createElementNS(e, n);
  };
}
function Wf(n) {
  return function() {
    return this.ownerDocument.createElementNS(n.space, n.local);
  };
}
function zc(n) {
  var t = Ac(n);
  return (t.local ? Wf : jf)(t);
}
function Vf() {
}
function Nc(n) {
  return n == null ? Vf : function() {
    return this.querySelector(n);
  };
}
function Uf(n) {
  typeof n != "function" && (n = Nc(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var a = t[i], o = a.length, c = r[i] = new Array(o), l, u, f = 0; f < o; ++f)
      (l = a[f]) && (u = n.call(l, l.__data__, f, a)) && ("__data__" in l && (u.__data__ = l.__data__), c[f] = u);
  return new Fn(r, this._parents);
}
function Bf(n) {
  return n == null ? [] : Array.isArray(n) ? n : Array.from(n);
}
function Zf() {
  return [];
}
function Yf(n) {
  return n == null ? Zf : function() {
    return this.querySelectorAll(n);
  };
}
function Xf(n) {
  return function() {
    return Bf(n.apply(this, arguments));
  };
}
function Qf(n) {
  typeof n == "function" ? n = Xf(n) : n = Yf(n);
  for (var t = this._groups, e = t.length, r = [], i = [], a = 0; a < e; ++a)
    for (var o = t[a], c = o.length, l, u = 0; u < c; ++u)
      (l = o[u]) && (r.push(n.call(l, l.__data__, u, o)), i.push(l));
  return new Fn(r, i);
}
function Jf(n) {
  return function() {
    return this.matches(n);
  };
}
function $c(n) {
  return function(t) {
    return t.matches(n);
  };
}
var Kf = Array.prototype.find;
function ns(n) {
  return function() {
    return Kf.call(this.children, n);
  };
}
function ts() {
  return this.firstElementChild;
}
function es(n) {
  return this.select(n == null ? ts : ns(typeof n == "function" ? n : $c(n)));
}
var rs = Array.prototype.filter;
function is() {
  return Array.from(this.children);
}
function as(n) {
  return function() {
    return rs.call(this.children, n);
  };
}
function os(n) {
  return this.selectAll(n == null ? is : as(typeof n == "function" ? n : $c(n)));
}
function cs(n) {
  typeof n != "function" && (n = Jf(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var a = t[i], o = a.length, c = r[i] = [], l, u = 0; u < o; ++u)
      (l = a[u]) && n.call(l, l.__data__, u, a) && c.push(l);
  return new Fn(r, this._parents);
}
function Tc(n) {
  return new Array(n.length);
}
function ls() {
  return new Fn(this._enter || this._groups.map(Tc), this._parents);
}
function rr(n, t) {
  this.ownerDocument = n.ownerDocument, this.namespaceURI = n.namespaceURI, this._next = null, this._parent = n, this.__data__ = t;
}
rr.prototype = {
  constructor: rr,
  appendChild: function(n) {
    return this._parent.insertBefore(n, this._next);
  },
  insertBefore: function(n, t) {
    return this._parent.insertBefore(n, t);
  },
  querySelector: function(n) {
    return this._parent.querySelector(n);
  },
  querySelectorAll: function(n) {
    return this._parent.querySelectorAll(n);
  }
};
function us(n) {
  return function() {
    return n;
  };
}
function fs(n, t, e, r, i, a) {
  for (var o = 0, c, l = t.length, u = a.length; o < u; ++o)
    (c = t[o]) ? (c.__data__ = a[o], r[o] = c) : e[o] = new rr(n, a[o]);
  for (; o < l; ++o)
    (c = t[o]) && (i[o] = c);
}
function ss(n, t, e, r, i, a, o) {
  var c, l, u = /* @__PURE__ */ new Map(), f = t.length, s = a.length, h = new Array(f), g;
  for (c = 0; c < f; ++c)
    (l = t[c]) && (h[c] = g = o.call(l, l.__data__, c, t) + "", u.has(g) ? i[c] = l : u.set(g, l));
  for (c = 0; c < s; ++c)
    g = o.call(n, a[c], c, a) + "", (l = u.get(g)) ? (r[c] = l, l.__data__ = a[c], u.delete(g)) : e[c] = new rr(n, a[c]);
  for (c = 0; c < f; ++c)
    (l = t[c]) && u.get(h[c]) === l && (i[c] = l);
}
function hs(n) {
  return n.__data__;
}
function gs(n, t) {
  if (!arguments.length) return Array.from(this, hs);
  var e = t ? ss : fs, r = this._parents, i = this._groups;
  typeof n != "function" && (n = us(n));
  for (var a = i.length, o = new Array(a), c = new Array(a), l = new Array(a), u = 0; u < a; ++u) {
    var f = r[u], s = i[u], h = s.length, g = ds(n.call(f, f && f.__data__, u, r)), d = g.length, p = c[u] = new Array(d), w = o[u] = new Array(d), E = l[u] = new Array(h);
    e(f, s, p, w, E, g, t);
    for (var x = 0, m = 0, S, A; x < d; ++x)
      if (S = p[x]) {
        for (x >= m && (m = x + 1); !(A = w[m]) && ++m < d; ) ;
        S._next = A || null;
      }
  }
  return o = new Fn(o, r), o._enter = c, o._exit = l, o;
}
function ds(n) {
  return typeof n == "object" && "length" in n ? n : Array.from(n);
}
function ps() {
  return new Fn(this._exit || this._groups.map(Tc), this._parents);
}
function vs(n, t, e) {
  var r = this.enter(), i = this, a = this.exit();
  return typeof n == "function" ? (r = n(r), r && (r = r.selection())) : r = r.append(n + ""), t != null && (i = t(i), i && (i = i.selection())), e == null ? a.remove() : e(a), r && i ? r.merge(i).order() : i;
}
function ws(n) {
  for (var t = n.selection ? n.selection() : n, e = this._groups, r = t._groups, i = e.length, a = r.length, o = Math.min(i, a), c = new Array(i), l = 0; l < o; ++l)
    for (var u = e[l], f = r[l], s = u.length, h = c[l] = new Array(s), g, d = 0; d < s; ++d)
      (g = u[d] || f[d]) && (h[d] = g);
  for (; l < i; ++l)
    c[l] = e[l];
  return new Fn(c, this._parents);
}
function ys() {
  for (var n = this._groups, t = -1, e = n.length; ++t < e; )
    for (var r = n[t], i = r.length - 1, a = r[i], o; --i >= 0; )
      (o = r[i]) && (a && o.compareDocumentPosition(a) ^ 4 && a.parentNode.insertBefore(o, a), a = o);
  return this;
}
function Ms(n) {
  n || (n = ms);
  function t(s, h) {
    return s && h ? n(s.__data__, h.__data__) : !s - !h;
  }
  for (var e = this._groups, r = e.length, i = new Array(r), a = 0; a < r; ++a) {
    for (var o = e[a], c = o.length, l = i[a] = new Array(c), u, f = 0; f < c; ++f)
      (u = o[f]) && (l[f] = u);
    l.sort(t);
  }
  return new Fn(i, this._parents).order();
}
function ms(n, t) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function Ss() {
  var n = arguments[0];
  return arguments[0] = this, n.apply(null, arguments), this;
}
function bs() {
  return Array.from(this);
}
function ks() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, a = r.length; i < a; ++i) {
      var o = r[i];
      if (o) return o;
    }
  return null;
}
function Ps() {
  let n = 0;
  for (const t of this) ++n;
  return n;
}
function Es() {
  return !this.node();
}
function xs(n) {
  for (var t = this._groups, e = 0, r = t.length; e < r; ++e)
    for (var i = t[e], a = 0, o = i.length, c; a < o; ++a)
      (c = i[a]) && n.call(c, c.__data__, a, i);
  return this;
}
function Rs(n) {
  return function() {
    this.removeAttribute(n);
  };
}
function As(n) {
  return function() {
    this.removeAttributeNS(n.space, n.local);
  };
}
function zs(n, t) {
  return function() {
    this.setAttribute(n, t);
  };
}
function Ns(n, t) {
  return function() {
    this.setAttributeNS(n.space, n.local, t);
  };
}
function $s(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttribute(n) : this.setAttribute(n, e);
  };
}
function Ts(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttributeNS(n.space, n.local) : this.setAttributeNS(n.space, n.local, e);
  };
}
function Ls(n, t) {
  var e = Ac(n);
  if (arguments.length < 2) {
    var r = this.node();
    return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
  }
  return this.each((t == null ? e.local ? As : Rs : typeof t == "function" ? e.local ? Ts : $s : e.local ? Ns : zs)(e, t));
}
function Lc(n) {
  return n.ownerDocument && n.ownerDocument.defaultView || n.document && n || n.defaultView;
}
function Is(n) {
  return function() {
    this.style.removeProperty(n);
  };
}
function Ds(n, t, e) {
  return function() {
    this.style.setProperty(n, t, e);
  };
}
function _s(n, t, e) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(n) : this.style.setProperty(n, r, e);
  };
}
function qs(n, t, e) {
  return arguments.length > 1 ? this.each((t == null ? Is : typeof t == "function" ? _s : Ds)(n, t, e ?? "")) : Cs(this.node(), n);
}
function Cs(n, t) {
  return n.style.getPropertyValue(t) || Lc(n).getComputedStyle(n, null).getPropertyValue(t);
}
function Fs(n) {
  return function() {
    delete this[n];
  };
}
function Gs(n, t) {
  return function() {
    this[n] = t;
  };
}
function Os(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? delete this[n] : this[n] = e;
  };
}
function Hs(n, t) {
  return arguments.length > 1 ? this.each((t == null ? Fs : typeof t == "function" ? Os : Gs)(n, t)) : this.node()[n];
}
function Ic(n) {
  return n.trim().split(/^|\s+/);
}
function va(n) {
  return n.classList || new Dc(n);
}
function Dc(n) {
  this._node = n, this._names = Ic(n.getAttribute("class") || "");
}
Dc.prototype = {
  add: function(n) {
    var t = this._names.indexOf(n);
    t < 0 && (this._names.push(n), this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function(n) {
    var t = this._names.indexOf(n);
    t >= 0 && (this._names.splice(t, 1), this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function(n) {
    return this._names.indexOf(n) >= 0;
  }
};
function _c(n, t) {
  for (var e = va(n), r = -1, i = t.length; ++r < i; ) e.add(t[r]);
}
function qc(n, t) {
  for (var e = va(n), r = -1, i = t.length; ++r < i; ) e.remove(t[r]);
}
function js(n) {
  return function() {
    _c(this, n);
  };
}
function Ws(n) {
  return function() {
    qc(this, n);
  };
}
function Vs(n, t) {
  return function() {
    (t.apply(this, arguments) ? _c : qc)(this, n);
  };
}
function Us(n, t) {
  var e = Ic(n + "");
  if (arguments.length < 2) {
    for (var r = va(this.node()), i = -1, a = e.length; ++i < a; ) if (!r.contains(e[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Vs : t ? js : Ws)(e, t));
}
function Bs() {
  this.textContent = "";
}
function Zs(n) {
  return function() {
    this.textContent = n;
  };
}
function Ys(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Xs(n) {
  return arguments.length ? this.each(n == null ? Bs : (typeof n == "function" ? Ys : Zs)(n)) : this.node().textContent;
}
function Qs() {
  this.innerHTML = "";
}
function Js(n) {
  return function() {
    this.innerHTML = n;
  };
}
function Ks(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function n1(n) {
  return arguments.length ? this.each(n == null ? Qs : (typeof n == "function" ? Ks : Js)(n)) : this.node().innerHTML;
}
function t1() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function e1() {
  return this.each(t1);
}
function r1() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function i1() {
  return this.each(r1);
}
function a1(n) {
  var t = typeof n == "function" ? n : zc(n);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function o1() {
  return null;
}
function c1(n, t) {
  var e = typeof n == "function" ? n : zc(n), r = t == null ? o1 : typeof t == "function" ? t : Nc(t);
  return this.select(function() {
    return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function l1() {
  var n = this.parentNode;
  n && n.removeChild(this);
}
function u1() {
  return this.each(l1);
}
function f1() {
  var n = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function s1() {
  var n = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function h1(n) {
  return this.select(n ? s1 : f1);
}
function g1(n) {
  return arguments.length ? this.property("__data__", n) : this.node().__data__;
}
function d1(n) {
  return function(t) {
    n.call(this, t, this.__data__);
  };
}
function p1(n) {
  return n.trim().split(/^|\s+/).map(function(t) {
    var e = "", r = t.indexOf(".");
    return r >= 0 && (e = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: e };
  });
}
function v1(n) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var e = 0, r = -1, i = t.length, a; e < i; ++e)
        a = t[e], (!n.type || a.type === n.type) && a.name === n.name ? this.removeEventListener(a.type, a.listener, a.options) : t[++r] = a;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function w1(n, t, e) {
  return function() {
    var r = this.__on, i, a = d1(t);
    if (r) {
      for (var o = 0, c = r.length; o < c; ++o)
        if ((i = r[o]).type === n.type && i.name === n.name) {
          this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = a, i.options = e), i.value = t;
          return;
        }
    }
    this.addEventListener(n.type, a, e), i = { type: n.type, name: n.name, value: t, listener: a, options: e }, r ? r.push(i) : this.__on = [i];
  };
}
function y1(n, t, e) {
  var r = p1(n + ""), i, a = r.length, o;
  if (arguments.length < 2) {
    var c = this.node().__on;
    if (c) {
      for (var l = 0, u = c.length, f; l < u; ++l)
        for (i = 0, f = c[l]; i < a; ++i)
          if ((o = r[i]).type === f.type && o.name === f.name)
            return f.value;
    }
    return;
  }
  for (c = t ? w1 : v1, i = 0; i < a; ++i) this.each(c(r[i], t, e));
  return this;
}
function Cc(n, t, e) {
  var r = Lc(n), i = r.CustomEvent;
  typeof i == "function" ? i = new i(t, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(t, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(t, !1, !1)), n.dispatchEvent(i);
}
function M1(n, t) {
  return function() {
    return Cc(this, n, t);
  };
}
function m1(n, t) {
  return function() {
    return Cc(this, n, t.apply(this, arguments));
  };
}
function S1(n, t) {
  return this.each((typeof t == "function" ? m1 : M1)(n, t));
}
function* b1() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, a = r.length, o; i < a; ++i)
      (o = r[i]) && (yield o);
}
var k1 = [null];
function Fn(n, t) {
  this._groups = n, this._parents = t;
}
function P1() {
  return this;
}
Fn.prototype = {
  constructor: Fn,
  select: Uf,
  selectAll: Qf,
  selectChild: es,
  selectChildren: os,
  filter: cs,
  data: gs,
  enter: ls,
  exit: ps,
  join: vs,
  merge: ws,
  selection: P1,
  order: ys,
  sort: Ms,
  call: Ss,
  nodes: bs,
  node: ks,
  size: Ps,
  empty: Es,
  each: xs,
  attr: Ls,
  style: qs,
  property: Hs,
  classed: Us,
  text: Xs,
  html: n1,
  raise: e1,
  lower: i1,
  append: a1,
  insert: c1,
  remove: u1,
  clone: h1,
  datum: g1,
  on: y1,
  dispatch: S1,
  [Symbol.iterator]: b1
};
function Uo(n) {
  return typeof n == "string" ? new Fn([[document.querySelector(n)]], [document.documentElement]) : new Fn([[n]], k1);
}
const E1 = {
  show: !0,
  style: {
    fill: "#ffffff",
    opacity: 0.15
  }
}, x1 = {
  show: !0,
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
}, R1 = {
  show: !0,
  // Show stars
  limit: 8,
  // Show only stars brighter than limit magnitude
  colors: !0,
  // Show stars in spectral colors, if not use fill-style
  style: { fill: "#777777", opacity: 1 },
  // Default style for stars
  designation: !0,
  // Show star names (Bayer, Flamsteed, Variable star, Gliese or designation,
  // i.e. whichever of the previous applies first); may vary with culture setting
  designationType: "hd",
  // Which kind of name is displayed as designation (fieldname in starnames.json)
  designationLimit: 5,
  // Show only names for stars brighter than nameLimit
  designationStyle: {
    fill: "#737367",
    font: "11px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif",
    align: "left",
    baseline: "top"
  },
  propername: !0,
  // Show proper name (if present)
  propernameType: "name",
  // Field in starnames.json that contains proper name; may vary with culture setting
  propernameLimit: 5.5,
  // Show proper names for stars brighter than propernameLimit
  propernameStyle: {
    fill: "#737367",
    font: "13px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif",
    align: "right",
    baseline: "bottom"
  },
  size: 12,
  // Scale size (radius) of star circle in pixels
  exponent: -0.28,
  // Scale exponent for star size, larger = more linear
  data: "stars.14"
  // Data source for stellar data
}, A1 = {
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
  names: !0,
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
}, z1 = {
  show: !0,
  names: !0,
  namesType: "en",
  // What kind of name to show (default 3 letter designations) all options: name, desig, lat, en, ar, cn, cz, ee, fi, fr, de, gr, il, it, jp, kr, in, ir, ru, es, tr
  nameStyle: {
    fill: "#7876AF",
    align: "center",
    baseline: "middle",
    font: [
      "24px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif",
      // Different fonts for brighter &
      "22px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif",
      // darker constellations
      "21px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif"
    ]
  },
  lines: !0,
  // Show constellation lines
  lineStyle: {
    stroke: "#7876AF",
    // '#a5a8cc' // '$ccff00',
    width: 3.5,
    opacity: 0.5
  },
  bounds: !0,
  // Show constellation boundaries
  boundStyle: {
    stroke: "#7876AF",
    width: 3,
    opacity: 0.5,
    dash: [4, 4]
  }
}, N1 = {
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
}, $1 = {
  fill: "#ffffff",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, T1 = {
  show: !0,
  stroke: "#111111",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.05
}, L1 = {
  show: !1
}, I1 = "11px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif", D1 = "13px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif", _1 = "11px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif", Bo = "10px 'Lucida Sans Unicode', Helvetica, Arial, sans-serif", q1 = "bold 20px 'DejaVu Sans Mono', 'Arial Unicode MS', sans-serif", C1 = "14px 'Lucida Sans Unicode', 'DejaVu Sans', sans-serif", F1 = [
  "24px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif",
  "22px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif",
  "21px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, sans-serif"
];
function Bt(n) {
  return {
    background: { fill: n.background, opacity: 1, stroke: n.outline, thickness: 1.5 },
    mw: { show: !0, style: { fill: n.milkyWay, opacity: n.milkyWayOpacity } },
    horizon: { show: !0, stroke: n.horizonStroke, width: 1, fill: n.horizonFill, opacity: n.horizonOpacity },
    stars: {
      colors: n.starsColored,
      style: { fill: n.starDefault, opacity: 1 },
      designationStyle: { fill: n.starLabels, font: I1, align: "left", baseline: "top" },
      propernameStyle: { fill: n.starLabels, font: D1, align: "right", baseline: "bottom" }
    },
    dsos: {
      colors: n.dsosColored,
      style: { fill: n.dsoDefault, stroke: n.dsoDefault, width: 2, opacity: 1 },
      nameStyle: { fill: n.dsoLabels, font: _1, align: "left", baseline: "bottom" }
    },
    constellations: {
      nameStyle: { fill: n.constellations, align: "center", baseline: "middle", font: F1 },
      lineStyle: { stroke: n.constellations, width: 3.2, opacity: 0.55 },
      boundStyle: { stroke: n.constellations, width: 2.6, opacity: 0.45, dash: [4, 4] }
    },
    lines: {
      graticule: {
        show: !0,
        stroke: n.graticule,
        width: 0.6,
        opacity: 0.75,
        lon: { pos: [], fill: n.graticuleLabels, font: Bo },
        lat: { pos: [], fill: n.graticuleLabels, font: Bo }
      },
      equatorial: { show: !0, stroke: n.equatorial, width: 1.3, opacity: 0.75 },
      ecliptic: { show: !0, stroke: n.ecliptic, width: 1.3, opacity: 0.75 },
      galactic: { show: !1, stroke: n.galactic, width: 1.3, opacity: 0.7 },
      supergalactic: { show: !1, stroke: n.supergalactic, width: 1.3, opacity: 0.7 }
    },
    planets: {
      symbolStyle: {
        fill: n.planetLabels,
        opacity: 1,
        font: q1,
        align: "center",
        baseline: "middle"
      },
      nameStyle: {
        fill: n.planetLabels,
        font: C1,
        align: "right",
        baseline: "top"
      }
    }
  };
}
const ir = {
  findingChart: {
    key: "findingChart",
    label: "Finding Chart",
    description: "Flat grayscale foundation with subtle object colors for practical finder charts.",
    config: Bt({
      background: "#f7f7f7",
      outline: "#5f5f5f",
      milkyWay: "#b7c6d8",
      milkyWayOpacity: 0.13,
      starsColored: !0,
      starDefault: "#666666",
      starLabels: "#646a72",
      dsosColored: !0,
      dsoDefault: "#6f6f6f",
      dsoLabels: "#5f6469",
      constellations: "#707070",
      graticule: "#c9c9c9",
      graticuleLabels: "#999999",
      equatorial: "#8d8d8d",
      ecliptic: "#8aa08a",
      galactic: "#b9b9b9",
      supergalactic: "#c9c9c9",
      horizonStroke: "#8e8e8e",
      horizonFill: "#aeb4b8",
      horizonOpacity: 0.09,
      planetLabels: "#707070"
    })
  },
  classicSky: {
    key: "classicSky",
    label: "Classic Sky",
    description: "Dark blue sky with colored stars and DSOs plus warm constellation overlays.",
    config: Bt({
      background: "#071d44",
      outline: "#e4ebff",
      milkyWay: "#b7c8ff",
      milkyWayOpacity: 0.16,
      starsColored: !0,
      starDefault: "#f4f7ff",
      starLabels: "#a8bde9",
      dsosColored: !0,
      dsoDefault: "#f1b6d8",
      dsoLabels: "#f3c8de",
      constellations: "#f2d06d",
      graticule: "#5073ad",
      graticuleLabels: "#86a5de",
      equatorial: "#eaa34f",
      ecliptic: "#8ad38f",
      galactic: "#d88888",
      supergalactic: "#c688d8",
      horizonStroke: "#9cb6ec",
      horizonFill: "#000813",
      horizonOpacity: 0.2,
      planetLabels: "#f2d06d"
    })
  },
  deepSpace: {
    key: "deepSpace",
    label: "Deep Space",
    description: "High-contrast navy background with cool cyan accents and vivid objects.",
    config: Bt({
      background: "#020915",
      outline: "#7cbcf8",
      milkyWay: "#80aaf0",
      milkyWayOpacity: 0.17,
      starsColored: !0,
      starDefault: "#f2fbff",
      starLabels: "#8dc4e4",
      dsosColored: !0,
      dsoDefault: "#90e1ff",
      dsoLabels: "#78d0f1",
      constellations: "#67d6ff",
      graticule: "#1f4f7f",
      graticuleLabels: "#5f8fb8",
      equatorial: "#58d0f0",
      ecliptic: "#81dda7",
      galactic: "#7aa6dc",
      supergalactic: "#8a7fd2",
      horizonStroke: "#3b5e86",
      horizonFill: "#000000",
      horizonOpacity: 0.22,
      planetLabels: "#82d6f3"
    })
  },
  nightVision: {
    key: "nightVision",
    label: "Night Vision",
    description: "Red-dominant palette designed to preserve dark adaptation during observing.",
    config: Bt({
      background: "#120000",
      outline: "#8c2b2b",
      milkyWay: "#e86a6a",
      milkyWayOpacity: 0.07,
      starsColored: !1,
      starDefault: "#e26d6d",
      starLabels: "#c14f4f",
      dsosColored: !1,
      dsoDefault: "#af4747",
      dsoLabels: "#d46c6c",
      constellations: "#ff6f6f",
      graticule: "#4a1d1d",
      graticuleLabels: "#763434",
      equatorial: "#ab4747",
      ecliptic: "#c05858",
      galactic: "#944040",
      supergalactic: "#8f3636",
      horizonStroke: "#7a2f2f",
      horizonFill: "#050000",
      horizonOpacity: 0.26,
      planetLabels: "#d96666"
    })
  },
  blueprint: {
    key: "blueprint",
    label: "Blueprint",
    description: "Soft blue-white print style for educational overlays and daytime presentations.",
    config: Bt({
      background: "#edf5ff",
      outline: "#3f619d",
      milkyWay: "#9bc3f0",
      milkyWayOpacity: 0.16,
      starsColored: !1,
      starDefault: "#2f4976",
      starLabels: "#3f6095",
      dsosColored: !1,
      dsoDefault: "#4f72ac",
      dsoLabels: "#4a6ca3",
      constellations: "#2d538f",
      graticule: "#aac1e3",
      graticuleLabels: "#6f8fbc",
      equatorial: "#5173ae",
      ecliptic: "#6f8dc0",
      galactic: "#7f8cb9",
      supergalactic: "#8f8ec8",
      horizonStroke: "#6d88b8",
      horizonFill: "#d4e2f4",
      horizonOpacity: 0.24,
      planetLabels: "#3d5e97"
    })
  }
}, G1 = "findingChart", op = Object.keys(ir).map((n) => {
  const { config: t, ...e } = ir[n];
  return e;
});
function li(n) {
  return typeof n == "string" && n in ir;
}
function O1(n) {
  return JSON.parse(JSON.stringify(ir[n].config));
}
const Zo = {
  container: "onekiloparsec-skymaps-js",
  // ID of parent element, e.g. div
  keepOnTop: !0,
  dataurl: "https://statics.arcsecond.io/data/skymaps/",
  theme: G1,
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
  mw: E1,
  dsos: x1,
  stars: R1,
  planets: A1,
  constellations: z1,
  lines: N1,
  background: $1,
  horizon: T1,
  daylight: L1
};
function wa(n) {
  return new Promise((t, e) => {
    n.oncomplete = n.onsuccess = () => t(n.result), n.onabort = n.onerror = () => e(n.error);
  });
}
function Fc(n, t) {
  const e = indexedDB.open(n);
  e.onupgradeneeded = () => e.result.createObjectStore(t);
  const r = wa(e);
  return (i, a) => r.then((o) => a(o.transaction(t, i).objectStore(t)));
}
let ui;
function Gc() {
  return ui || (ui = Fc("keyval-store", "keyval")), ui;
}
function H1(n, t = Gc()) {
  return t("readonly", (e) => wa(e.get(n)));
}
function j1(n, t, e = Gc()) {
  return e("readwrite", (r) => (r.put(t, n), wa(r.transaction)));
}
const W1 = "skymaps-js-db", V1 = "skymaps-js-data", Yo = Fc(W1, V1), U1 = function(n) {
  const t = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: n,
    fetchData: () => null
  };
  return t.fetchData = async function(e) {
    let r = null;
    if (e in Object.keys(t.data) && (r = t.data[e]), r || (r = await H1(e, Yo)), !r) {
      const i = await Gu.get(n + e + ".json.gz", { responseType: "arraybuffer" });
      if (i.status < 200 && i.status > 300)
        return null;
      const a = new Uint8Array(i.data);
      r = JSON.parse(Ou(Hu(a))), await j1(e, r, Yo);
    }
    return t.data[e] = r, r;
  }, t;
}, y = Math.PI / 180;
var $e = {
  elements: function(n) {
    var t = (n.jd - 2451545) / 36525, e = t * t, r = t * e, i = t * r, a = e * 1e-4, o = r * 1e-6, c = i * 1e-8, l = 3400.4 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * a + 3.664 * o - 1.769 * c)) - 635.6 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * a - 10.684 * o + 5.028 * c)) - 235.6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * a + 14.348 * o - 6.797 * c)) + 218.1 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * a + 3.623 * o - 1.769 * c)) + 181 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * a + 18.011 * o - 8.566 * c)) - 39.9 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * a - 10.724 * o + 5.028 * c)) - 38.4 * Math.cos(y * (233.2295 + 926533.2733 * t - 34.136 * a + 3.705 * o - 1.769 * c)) + 33.8 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * a - 7.02 * o + 3.259 * c)) + 28.8 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * a + 7.328 * o - 3.538 * c)) + 12.6 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * a + 17.971 * o - 8.566 * c)) + 11.4 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * a - 0.567 * o + 0.232 * c)) - 11.1 * Math.cos(y * (222.5657 - 441199.8173 * t - 91.506 * a - 14.307 * o + 6.797 * c)) - 10.2 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * a + 28.695 * o - 13.594 * c)) + 9.7 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * a + 32.359 * o - 15.363 * c)) + 9.6 * Math.cos(y * (240.6422 + 818536.1225 * t - 29.529 * a + 3.582 * o - 1.769 * c)) + 8 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * a + 1.832 * o - 0.884 * c)) - 6.2 * Math.cos(y * (132.4925 + 513197.9179 * t + 88.434 * a + 14.388 * o - 6.797 * c)) + 6 * Math.cos(y * (173.5506 + 13358013346e-4 * t - 48.901 * a + 5.496 * o - 2.653 * c)) + 3.7 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * a + 7.287 * o - 3.538 * c)) + 3.6 * Math.cos(y * (338.9083 + 12678705281e-4 * t - 153.636 * a - 7.061 * o + 3.259 * c)) + 3.2 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * a + 21.675 * o - 10.335 * c)) - 3 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * a + 18.052 * o - 8.566 * c)) + 2.3 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * a - 10.643 * o + 5.028 * c)) - 2.2 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * a + 0.041 * o + 0 * c)) - 2 * Math.cos(y * (38.5872 + 858602.4669 * t - 138.871 * a - 8.852 * o + 4.144 * c)) - 1.8 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * a - 10.765 * o + 5.028 * c)) - 1.7 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * a - 21.367 * o + 10.057 * c)) + 1.6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * a + 18.579 * o - 8.798 * c)) - 1.4 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * a + 14.915 * o - 7.029 * c)) + 1.3 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * a - 25.031 * o + 11.826 * c)), u = -0.55 * Math.cos(y * (238.2 + 854535.2 * t)) + 0.1 * Math.cos(y * (103.2 + 377336.3 * t)) + 0.1 * Math.cos(y * (233.2 + 926533.3 * t)), f = 383397.6 + l + u * t, s = 0.014217 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * a - 10.684 * o + 5.028 * c)) + 8551e-6 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * a - 25.031 * o + 11.826 * c)) - 1383e-6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * a + 14.348 * o - 6.797 * c)) + 1353e-6 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * a + 18.011 * o - 8.566 * c)) - 1146e-6 * Math.cos(y * (66.5106 + 349471.8432 * t - 335.112 * a - 35.715 * o + 16.854 * c)) - 915e-6 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * a - 21.367 * o + 10.057 * c)) + 869e-6 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * a - 10.724 * o + 5.028 * c)) - 628e-6 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * a + 3.664 * o - 1.769 * c)) - 393e-6 * Math.cos(y * (291.5472 - 127727.0245 * t - 425.082 * a - 50.062 * o + 23.651 * c)) + 284e-6 * Math.cos(y * (328.2445 - 99862.5625 * t - 211.005 * a - 25.072 * o + 11.826 * c)) - 278e-6 * Math.cos(y * (162.8868 - 31931.7561 * t - 106.271 * a - 12.516 * o + 5.913 * c)) - 24e-5 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * a + 28.695 * o - 13.594 * c)) + 23e-5 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * a + 7.328 * o - 3.538 * c)) + 229e-6 * Math.cos(y * (167.2476 + 762807.1986 * t - 457.683 * a - 46.398 * o + 21.882 * c)) - 202e-6 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * a + 29.262 * o - 13.826 * c)) + 19e-5 * Math.cos(y * (190.8102 - 541062.3799 * t - 302.511 * a - 39.379 * o + 18.623 * c)) + 177e-6 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * a + 0.041 * o + 0 * c)) + 153e-6 * Math.cos(y * (32.2842 + 285608.3309 * t - 547.653 * a - 60.746 * o + 28.679 * c)) - 137e-6 * Math.cos(y * (44.8902 + 14315966029e-4 * t + 269.911 * a + 43.043 * o - 20.392 * c)) + 122e-6 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * a + 32.359 * o - 15.363 * c)) + 116e-6 * Math.cos(y * (302.211 + 12400060662e-4 * t - 367.713 * a - 32.051 * o + 15.085 * c)) - 111e-6 * Math.cos(y * (203.9449 + 790671.6605 * t - 243.606 * a - 21.408 * o + 10.057 * c)) - 108e-6 * Math.cos(y * (68.9815 + 313472.7929 * t - 333.576 * a - 35.756 * o + 16.854 * c)) + 96e-6 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * a - 7.02 * o + 3.259 * c)) - 9e-5 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * a - 10.643 * o + 5.028 * c)) + 9e-5 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * a + 17.971 * o - 8.566 * c)) + 56e-6 * Math.cos(y * (55.8468 - 10182612475e-4 * t - 392.482 * a - 53.726 * o + 25.42 * c)) - 56e-6 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * a + 3.623 * o - 1.769 * c)) + 52e-6 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * a + 14.915 * o - 7.029 * c)) - 5e-5 * Math.cos(y * (133.0212 + 698943.6863 * t - 670.224 * a - 71.429 * o + 33.708 * c)) - 49e-6 * Math.cos(y * (267.9846 + 1176142554e-3 * t - 580.254 * a - 57.082 * o + 26.911 * c)) - 49e-6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * a + 18.579 * o - 8.798 * c)) - 45e-6 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * a + 4.231 * o - 2.001 * c)) + 44e-6 * Math.cos(y * (257.3208 - 191590.5367 * t - 637.623 * a - 75.093 * o + 35.477 * c)) + 42e-6 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * a - 10.765 * o + 5.028 * c)) + 42e-6 * Math.cos(y * (160.4159 + 4067.2942 * t - 107.806 * a - 12.475 * o + 5.913 * c)) + 4e-5 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * a + 21.675 * o - 10.335 * c)) - 4e-5 * Math.cos(y * (156.5838 - 604925.8921 * t - 515.053 * a - 64.41 * o + 30.448 * c)) + 36e-6 * Math.cos(y * (169.7185 + 726808.1483 * t - 456.147 * a - 46.439 * o + 21.882 * c)) + 29e-6 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * a + 7.287 * o - 3.538 * c)) - 29e-6 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * a + 1.832 * o - 0.884 * c)) - 28e-6 * Math.cos(y * (294.0181 - 163726.0747 * t - 423.546 * a - 50.103 * o + 23.651 * c)) + 27e-6 * Math.cos(y * (263.6238 + 381403.5993 * t - 228.841 * a - 23.199 * o + 10.941 * c)) - 26e-6 * Math.cos(y * (358.0578 + 221744.8187 * t - 760.194 * a - 85.777 * o + 40.505 * c)) - 26e-6 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * a + 18.052 * o - 8.566 * c)), h = -22e-4 * Math.cos(y * (103.2 + 377336.3 * t)), g = 0.055544 + s + 1e-3 * t * h, d = 11776e-7 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * a + 4.231 * o - 2.001 * c)) - 971e-7 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * a + 3.664 * o - 1.769 * c)) + 908e-7 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * a - 0.567 * o + 0.232 * c)) + 623e-7 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * a + 29.262 * o - 13.826 * c)) + 483e-7 * Math.cos(y * (51.6271 - 111868.8623 * t + 36.994 * a + 4.19 * o - 2.001 * c)) + 348e-7 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * a - 10.684 * o + 5.028 * c)) - 316e-7 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * a + 14.915 * o - 7.029 * c)) - 253e-7 * Math.cos(y * (46.6853 - 39870.7617 * t + 33.922 * a + 4.272 * o - 2.001 * c)) - 141e-7 * Math.cos(y * (274.1928 - 553068.6797 * t - 54.513 * a - 10.116 * o + 4.797 * c)) + 127e-7 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * a - 25.031 * o + 11.826 * c)) + 117e-7 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * a + 18.579 * o - 8.798 * c)) - 78e-7 * Math.cos(y * (98.3124 - 151739.624 * t + 70.916 * a + 8.462 * o - 4.001 * c)) - 63e-7 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * a + 3.623 * o - 1.769 * c)) + 63e-7 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * a + 14.348 * o - 6.797 * c)) + 36e-7 * Math.cos(y * (321.5076 + 14436029027e-4 * t + 21.912 * a + 13.78 * o - 6.566 * c)) - 35e-7 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * a + 18.011 * o - 8.566 * c)) + 24e-7 * Math.cos(y * (149.8932 + 337465.5434 * t - 87.113 * a - 6.453 * o + 3.028 * c)) + 24e-7 * Math.cos(y * (170.9849 - 930404.9848 * t + 66.523 * a + 0.608 * o - 0.232 * c)), p = -0.0203 * Math.cos(y * (125 - 1934.1 * t)) + 34e-4 * Math.cos(y * (220.2 - 1935.5 * t)), w = 0.0449858 + d + 1e-3 * p, E = -15.448 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * a - 10.684 * o + 5.028 * c)) - 9.642 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * a - 25.031 * o + 11.826 * c)) - 2.721 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * a + 14.348 * o - 6.797 * c)) + 2.607 * Math.sin(y * (66.5106 + 349471.8432 * t - 335.112 * a - 35.715 * o + 16.854 * c)) + 2.085 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * a - 21.367 * o + 10.057 * c)) + 1.477 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * a + 18.011 * o - 8.566 * c)) + 0.968 * Math.sin(y * (291.5472 - 127727.0245 * t - 425.082 * a - 50.062 * o + 23.651 * c)) - 0.949 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * a - 10.724 * o + 5.028 * c)) - 0.703 * Math.sin(y * (167.2476 + 762807.1986 * t - 457.683 * a - 46.398 * o + 21.882 * c)) - 0.66 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * a + 3.664 * o - 1.769 * c)) - 0.577 * Math.sin(y * (190.8102 - 541062.3799 * t - 302.511 * a - 39.379 * o + 18.623 * c)) - 0.524 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * a + 28.695 * o - 13.594 * c)) - 0.482 * Math.sin(y * (32.2842 + 285608.3309 * t - 547.653 * a - 60.746 * o + 28.679 * c)) + 0.452 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * a + 0.041 * o + 0 * c)) - 0.381 * Math.sin(y * (302.211 + 12400060662e-4 * t - 367.713 * a - 32.051 * o + 15.085 * c)) - 0.342 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * a - 25.072 * o + 11.826 * c)) - 0.312 * Math.sin(y * (44.8902 + 14315966029e-4 * t + 269.911 * a + 43.043 * o - 20.392 * c)) + 0.282 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * a - 12.516 * o + 5.913 * c)) + 0.255 * Math.sin(y * (203.9449 + 790671.6605 * t - 243.606 * a - 21.408 * o + 10.057 * c)) + 0.252 * Math.sin(y * (68.9815 + 313472.7929 * t - 333.576 * a - 35.756 * o + 16.854 * c)) - 0.211 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * a + 29.262 * o - 13.826 * c)) + 0.193 * Math.sin(y * (267.9846 + 1176142554e-3 * t - 580.254 * a - 57.082 * o + 26.911 * c)) + 0.191 * Math.sin(y * (133.0212 + 698943.6863 * t - 670.224 * a - 71.429 * o + 33.708 * c)) - 0.184 * Math.sin(y * (55.8468 - 10182612475e-4 * t - 392.482 * a - 53.726 * o + 25.42 * c)) + 0.182 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * a + 32.359 * o - 15.363 * c)) - 0.158 * Math.sin(y * (257.3208 - 191590.5367 * t - 637.623 * a - 75.093 * o + 35.477 * c)) + 0.148 * Math.sin(y * (156.5838 - 604925.8921 * t - 515.053 * a - 64.41 * o + 30.448 * c)) - 0.111 * Math.sin(y * (169.7185 + 726808.1483 * t - 456.147 * a - 46.439 * o + 21.882 * c)) + 0.101 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * a + 17.971 * o - 8.566 * c)) + 0.1 * Math.sin(y * (358.0578 + 221744.8187 * t - 760.194 * a - 85.777 * o + 40.505 * c)) + 0.087 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * a - 10.643 * o + 5.028 * c)) + 0.08 * Math.sin(y * (42.948 + 16533414216e-4 * t - 490.283 * a - 42.734 * o + 20.113 * c)) + 0.08 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * a - 14.307 * o + 6.797 * c)) + 0.077 * Math.sin(y * (294.0181 - 163726.0747 * t - 423.546 * a - 50.103 * o + 23.651 * c)) - 0.073 * Math.sin(y * (280.8834 - 14954601151e-4 * t - 482.452 * a - 68.074 * o + 32.217 * c)) - 0.071 * Math.sin(y * (304.6819 + 12040070159e-4 * t - 366.177 * a - 32.092 * o + 15.085 * c)) - 0.069 * Math.sin(y * (233.7582 + 11122790417e-4 * t - 792.795 * a - 82.113 * o + 38.736 * c)) - 0.067 * Math.sin(y * (34.7551 + 249609.2807 * t - 546.117 * a - 60.787 * o + 28.679 * c)) - 0.067 * Math.sin(y * (263.6238 + 381403.5993 * t - 228.841 * a - 23.199 * o + 10.941 * c)) + 0.055 * Math.sin(y * (21.6203 - 10821247597e-4 * t - 605.023 * a - 78.757 * o + 37.246 * c)) + 0.055 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * a + 14.915 * o - 7.029 * c)) - 0.054 * Math.sin(y * (8.7216 + 15894779094e-4 * t - 702.824 * a - 67.766 * o + 31.939 * c)) - 0.052 * Math.sin(y * (179.8536 + 19087954705e-4 * t + 359.881 * a + 57.39 * o - 27.189 * c)) - 0.05 * Math.sin(y * (98.7948 + 635080.1741 * t - 882.765 * a - 96.461 * o + 45.533 * c)) - 0.049 * Math.sin(y * (128.6604 - 95795.2683 * t - 318.812 * a - 37.547 * o + 17.738 * c)) - 0.047 * Math.sin(y * (17.3544 + 425341.6552 * t - 370.57 * a - 39.946 * o + 18.854 * c)) - 0.044 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * a - 12.475 * o + 5.913 * c)) - 0.043 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * a + 3.623 * o - 1.769 * c)) + 0.042 * Math.sin(y * (270.4555 + 11401435037e-4 * t - 578.718 * a - 57.123 * o + 26.911 * c)) - 0.042 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * a + 14.388 * o - 6.797 * c)) - 0.041 * Math.sin(y * (122.3573 - 668789.4043 * t - 727.594 * a - 89.441 * o + 42.274 * c)) - 0.04 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * a - 10.765 * o + 5.028 * c)) + 0.038 * Math.sin(y * (135.4921 + 662944.6361 * t - 668.688 * a - 71.47 * o + 33.708 * c)) - 0.037 * Math.sin(y * (242.391 - 51857.2124 * t - 460.54 * a - 54.293 * o + 25.652 * c)) + 0.036 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * a - 7.02 * o + 3.259 * c)) + 0.035 * Math.sin(y * (223.0943 - 255454.0489 * t - 850.164 * a - 100.124 * o + 47.302 * c)) - 0.034 * Math.sin(y * (193.2811 - 577061.4302 * t - 300.976 * a - 39.419 * o + 18.623 * c)) + 0.031 * Math.sin(y * (87.6023 - 918398.685 * t - 181.476 * a - 28.654 * o + 13.594 * c)), x = 2.4 * Math.sin(y * (103.2 + 377336.3 * t)), m = 83.353 + 4069.0137 * t - 103.238 * a - 12.492 * o + 5.263 * c + E + 1e-3 * t * x, S = -1.4979 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * a + 4.231 * o - 2.001 * c)) - 0.15 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * a + 0.041 * o + 0 * c)) - 0.1226 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * a + 3.664 * o - 1.769 * c)) + 0.1176 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * a - 0.567 * o + 0.232 * c)) - 0.0801 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * a + 29.262 * o - 13.826 * c)) - 0.0616 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * a + 4.19 * o - 2.001 * c)) + 0.049 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * a - 10.684 * o + 5.028 * c)) + 0.0409 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * a + 14.915 * o - 7.029 * c)) + 0.0327 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * a + 14.348 * o - 6.797 * c)) + 0.0324 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * a + 4.272 * o - 2.001 * c)) + 0.0196 * Math.sin(y * (98.3124 - 151739.624 * t + 70.916 * a + 8.462 * o - 4.001 * c)) + 0.018 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * a - 10.116 * o + 4.797 * c)) + 0.015 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * a - 25.031 * o + 11.826 * c)) - 0.015 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * a + 18.579 * o - 8.798 * c)) - 78e-4 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * a + 3.623 * o - 1.769 * c)) - 45e-4 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * a + 18.011 * o - 8.566 * c)) + 44e-4 * Math.sin(y * (321.5076 + 14436029027e-4 * t + 21.912 * a + 13.78 * o - 6.566 * c)) - 42e-4 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * a - 12.516 * o + 5.913 * c)) - 31e-4 * Math.sin(y * (170.9849 - 930404.9848 * t + 66.523 * a + 0.608 * o - 0.232 * c)) + 31e-4 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * a - 10.724 * o + 5.028 * c)) + 29e-4 * Math.sin(y * (222.612 - 10422738471e-4 * t + 103.516 * a + 4.798 * o - 2.232 * c)) + 28e-4 * Math.sin(y * (184.0733 + 10024030853e-4 * t - 69.594 * a - 0.526 * o + 0.232 * c)), A = 25.9 * Math.sin(y * (125 - 1934.1 * t)) - 4.3 * Math.sin(y * (220.2 - 1935.5 * t)), v = 0.38 * Math.sin(y * (357.5 + 35999.1 * t)), M = 125.0446 - 1934.13618 * t + 20.762 * a + 2.139 * o - 1.65 * c + S + 1e-3 * (A + v * t), T = -0.92581 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * a + 3.664 * o - 1.769 * c)) + 0.33262 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * a - 10.684 * o + 5.028 * c)) - 0.18402 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * a + 0.041 * o + 0 * c)) + 0.11007 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * a + 14.348 * o - 6.797 * c)) - 0.06055 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * a + 3.623 * o - 1.769 * c)) + 0.04741 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * a - 25.031 * o + 11.826 * c)) - 0.03086 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * a + 18.011 * o - 8.566 * c)) + 0.02184 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * a - 10.724 * o + 5.028 * c)) + 0.01645 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * a + 4.231 * o - 2.001 * c)) + 0.01022 * Math.sin(y * (233.2295 + 926533.2733 * t - 34.136 * a + 3.705 * o - 1.769 * c)) - 756e-5 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * a - 7.02 * o + 3.259 * c)) - 53e-4 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * a - 14.307 * o + 6.797 * c)) - 496e-5 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * a - 12.516 * o + 5.913 * c)) - 472e-5 * Math.sin(y * (297.8502 + 445267.1115 * t - 16.3 * a + 1.832 * o - 0.884 * c)) - 271e-5 * Math.sin(y * (240.6422 + 818536.1225 * t - 29.529 * a + 3.582 * o - 1.769 * c)) + 264e-5 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * a + 14.388 * o - 6.797 * c)) - 254e-5 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * a - 0.567 * o + 0.232 * c)) + 234e-5 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * a + 28.695 * o - 13.594 * c)) - 22e-4 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * a + 17.971 * o - 8.566 * c)) - 202e-5 * Math.sin(y * (355.0582 + 71998.1006 * t - 3.072 * a + 0.082 * o + 0 * c)) + 167e-5 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * a - 25.072 * o + 11.826 * c)) - 143e-5 * Math.sin(y * (173.5506 + 13358013346e-4 * t - 48.901 * a + 5.496 * o - 2.653 * c)) - 121e-5 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * a - 10.643 * o + 5.028 * c)) - 116e-5 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * a + 32.359 * o - 15.363 * c)) + 102e-5 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * a - 10.765 * o + 5.028 * c)) - 9e-4 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * a + 18.579 * o - 8.798 * c)) - 86e-5 * Math.sin(y * (338.9083 + 12678705281e-4 * t - 153.636 * a - 7.061 * o + 3.259 * c)) - 78e-5 * Math.sin(y * (111.4008 + 17810684461e-4 * t - 65.201 * a + 7.328 * o - 3.538 * c)) + 69e-5 * Math.sin(y * (323.3027 - 27864.4619 * t - 214.077 * a - 24.99 * o + 11.826 * c)) + 66e-5 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * a + 4.19 * o - 2.001 * c)) + 65e-5 * Math.sin(y * (38.5872 + 858602.4669 * t - 138.871 * a - 8.852 * o + 4.144 * c)) - 6e-4 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * a + 29.262 * o - 13.826 * c)) + 54e-5 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * a - 21.367 * o + 10.057 * c)) - 52e-5 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * a + 14.915 * o - 7.029 * c)) + 48e-5 * Math.sin(y * (8.1929 + 1403732141e-3 * t + 55.834 * a + 18.052 * o - 8.566 * c)) - 41e-5 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * a + 4.272 * o - 2.001 * c)) - 33e-5 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * a - 10.116 * o + 4.797 * c)) + 3e-4 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * a - 12.475 * o + 5.913 * c)), _ = 3.96 * Math.sin(y * (119.7 + 131.8 * t)) + 1.96 * Math.sin(y * (125 - 1934.1 * t)), H = 0.463 * Math.sin(y * (357.5 + 35999.1 * t)) + 0.152 * Math.sin(y * (238.2 + 854535.2 * t)) - 0.071 * Math.sin(y * (27.8 + 131.8 * t)) - 0.055 * Math.sin(y * (103.2 + 377336.3 * t)) - 0.026 * Math.sin(y * (233.2 + 926533.3 * t)), $ = 14 * Math.sin(y * (357.5 + 35999.1 * t)) + 5 * Math.sin(y * (238.2 + 854535.2 * t)), I = 218.31665 + 481267.88134 * t - 13.268 * a + 1.856 * o - 1.534 * c + T + 1e-3 * (_ + H * t + $ * a);
    return n.a = f, n.e = g, n.i = 2 * Math.asin(w), n.w = wn.normalize(y * (m - M)), n.N = wn.normalize(y * M), n.M = wn.normalize(y * (I - m)), n;
  },
  corr: function(n, t) {
    var e = wn.normalize(t.M + Math.PI), r = wn.normalize(t.w + Math.PI), i = n.M + n.w, a = i + n.N - e - r, o = -0.022234 * Math.sin(n.M - 2 * a) + // Evection
    0.011494 * Math.sin(2 * a) + // Variation
    -3246e-6 * Math.sin(e) + // Yearly Equation
    -1029e-6 * Math.sin(2 * n.M - 2 * a) + -994838e-9 * Math.sin(n.M - 2 * a + e) + 925025e-9 * Math.sin(n.M + 2 * a) + 802851e-9 * Math.sin(2 * a - e) + 715585e-9 * Math.sin(n.M - e) + -610865e-9 * Math.sin(a) + -541052e-9 * Math.sin(n.M + e) + -261799e-9 * Math.sin(2 * i - 2 * a) + 191986e-9 * Math.sin(n.M - 4 * a);
    n.ra += o;
    var c = -3019e-6 * Math.sin(i - 2 * a) + -959931e-9 * Math.sin(n.M - i - 2 * a) + -802851e-9 * Math.sin(n.M + i - 2 * a) + 575958e-9 * Math.sin(i + 2 * a) + 296706e-9 * Math.sin(2 * n.M + i);
    return n.dec += c, n.age = wn.normalize(n.l - t.l + Math.PI), n.phase = 0.5 * (1 - Math.cos(n.age)), n;
  }
};
const bt = Math.PI / 180;
function fi(n) {
  if (n) {
    var t = n.split(".");
    if (!(t.length < 1) && (t = t[0].split("-"), t[0] = t[0].replace(/\D/g, ""), !!t[0]))
      return t[1] = t[1] ? t[1].replace(/\D/g, "") : "1", t[2] = t[2] ? t[2].replace(/\D/g, "") : "1", new Date(Date.UTC(t[0], t[1] - 1, t[2]));
  }
}
const wn = {
  sinh: function(n) {
    return (Math.pow(Math.E, n) - Math.pow(Math.E, -n)) / 2;
  },
  cosh: function(n) {
    return (Math.pow(Math.E, n) + Math.pow(Math.E, -n)) / 2;
  },
  tanh: function(n) {
    return 2 / (1 + Math.exp(-2 * n)) - 1;
  },
  asinh: function(n) {
    return Math.log(n + Math.sqrt(n * n + 1));
  },
  acosh: function(n) {
    return Math.log(n + Math.sqrt(n * n - 1));
  },
  normalize0: function(n) {
    return (n + Math.PI * 3) % (Math.PI * 2) - Math.PI;
  },
  normalize: function(n) {
    return (n + Math.PI * 2) % (Math.PI * 2);
  },
  cartesian: function(n) {
    const t = n[0], e = Math.PI / 2 - n[1], r = n[2];
    return { x: r * Math.sin(e) * Math.cos(t), y: r * Math.sin(e) * Math.sin(t), z: r * Math.cos(e) };
  },
  spherical: function(n) {
    const t = Math.sqrt(n.x * n.x + n.y * n.y + n.z * n.z), e = Math.atan(n.y / n.x), r = Math.acos(n.z / t);
    return [e / bt, r / bt, t];
  },
  distance: function(n, t) {
    return Math.acos(Math.sin(n[1]) * Math.sin(t[1]) + Math.cos(n[1]) * Math.cos(t[1]) * Math.cos(n[0] - t[0]));
  }
}, Xo = {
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
}, Qo = {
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
}, Te = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], Oc = function() {
  var n = Xo.sol, t = "sol", e = {}, r = {}, i, a, o;
  function c(v) {
    return l(v), i === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, c) : (u(), c);
  }
  var l = function(v) {
    var M, T = r.ephemeris = {};
    v && (v instanceof Date ? M = new Date(v.valueOf()) : M = fi(v)), M || (M = /* @__PURE__ */ new Date()), T.jd = m(M), M = fi(e.ep), M || (M = fi("2000-01-01")), T.jd0 = m(M), T.d = T.jd - T.jd0, T.cy = T.d / 36525;
  }, u = function() {
    var v, M = r.ephemeris;
    if (i === "lun") {
      if (M = S(M), !M) return;
    } else {
      for (var T = 0; T < Te.length; T++)
        v = Te[T], v in e && ("d" + v in e ? M[v] = e[v] + e["d" + v] * M.cy : v in e && (M[v] = e[v]));
      "M" in M && !("dM" in M) && "n" in M && (M.M += M.n * M.d);
    }
    g(), h(), E();
  };
  c.cartesian = function() {
    return r;
  }, c.spherical = function() {
    return x(), r;
  }, c.equatorial = function(v) {
    return p(v), r;
  }, c.transpose = function() {
    return d(), r;
  }, c.elements = function(v) {
    var M;
    if (!arguments.length || arguments[0] === void 0) return c;
    for (var T = 0; T < Te.length; T++)
      M = Te[T], M in v && (e[M] = v[M], M === "a" || M === "e" ? e[M] *= 1 : M !== "ref" && M !== "ep" && (e[M] *= bt), "d" + M in v && (M = "d" + M, e[M] = v[M], M === "da" || M === "de" ? e[M] *= 1 : e[M] *= bt));
    return c;
  }, c.params = function(v) {
    if (!arguments.length) return c;
    for (var M in v)
      M in v && v[M] !== "elements" && (r[M] = v[M]);
    return c;
  }, c.parentBody = function(v) {
    return arguments.length ? (t = v, n = Xo[t], c) : t;
  }, c.id = function(v) {
    return arguments.length ? (i = v, o = Qo[v], c) : i;
  }, c.Name = function(v) {
    return arguments.length ? (a = v, c) : a;
  }, c.symbol = function(v) {
    return arguments.length ? (o = Qo[v], c) : o;
  };
  function f(v, M) {
    for (var T = M > 1 ? v * v : -v * v, _ = M * T * v / 6, H = (1 - M) * v - _, $ = 4; Math.abs(_) > 1e-15; )
      _ *= T / ($ * ($ + 1)), H -= _, $ += 2;
    return H;
  }
  function s() {
    var v = r.ephemeris, M, T, _, H, $ = v.e, I = v.M, U = 1e-8, F = 0, N = 1.9, V = !1, J = 0;
    if (!I) return 0;
    if ($ < 1 && ((I < -Math.PI || I > Math.PI) && (H = wn.normalize0(I), F = I - H, I = H), $ < 0.9)) {
      M = Math.atan2(Math.sin(I), Math.cos(I) - $);
      do
        T = (M - $ * Math.sin(M) - I) / (1 - $ * Math.cos(M)), M -= T;
      while (Math.abs(T) > U);
      return M;
    }
    if (I < 0 && (I = -I, V = !0), M = I, U = U * Math.abs(1 - $), U < 1e-15 && (U = 1e-15), ($ > 0.8 && I < Math.PI / 3 || $ > 1) && (_ = I / Math.abs(1 - $), _ * _ > 6 * Math.abs(1 - $) && (I < Math.PI ? _ = Math.pow(6 * I, 1 / 3) : _ = wn.asinh(I / $)), M = _), $ > 1 && I > 4 && (M = Math.log(I)), $ < 1)
      for (; Math.abs(N) > U; )
        J++ > 8 ? T = f(M, $) - I : T = M - $ * Math.sin(M) - I, N = -T / (1 - $ * Math.cos(M)), M += N;
    else
      for (; Math.abs(N) > U; )
        J++ > 7 ? T = -f(M, $) - I : T = $ * wn.sinh(M) - M - I, N = -T / ($ * wn.cosh(M) - 1), M += N;
    return V ? F - M : F + M;
  }
  function h() {
    var v, M, T, _, H, $ = r.ephemeris;
    $.e === 1 ? (H = $.jd0 - $.T, _ = $.w0 * H * 0.5, M = Math.pow(_ + Math.sqrt(_ * _ + 1), 1 / 3), $.v = 2 * Math.atan(M - 1 / M)) : ($.E = s(), $.e > 1 ? (v = $.e - wn.cosh($.E), M = wn.sinh($.E)) : (v = Math.cos($.E) - $.e, M = Math.sin($.E)), M *= Math.sqrt(Math.abs(1 - $.e * $.e)), $.v = Math.atan2(M, v)), T = $.q * (1 + $.e), $.r = T / (1 + $.e * Math.cos($.v));
  }
  function g() {
    var v = r.ephemeris;
    v.hasOwnProperty("w") || (v.w = v.W - v.N), v.hasOwnProperty("M") || (v.M = v.L - v.W), v.e < 1 && (v.M = wn.normalize0(v.M)), v.P = Math.PI * 2 * Math.sqrt(Math.pow(v.a, 3) / n) / 365.25, v.T = v.jd0 - v.M / (Math.PI / 2) / v.P, v.e !== 1 ? (v.q = v.a * (1 - v.e), v.t0 = v.a * Math.sqrt(Math.abs(v.a) / n)) : (v.w0 = 3 / Math.sqrt(2) / (v.q * Math.sqrt(v.q / n)), v.a = 0, v.t0 = 0), v.am = Math.sqrt(n * v.q * (1 + v.e));
  }
  function d() {
    var v = r.ephemeris;
    if (!v.ref || v.ref === "ecl") {
      v.tx = v.x, v.ty = v.y, v.tz = v.z;
      return;
    }
    v.lecl, Math.PI / 2 - v.becl;
    var M = wn.cartesian([v.tl, v.tb, v.r]);
    v.tx = M.x, v.ty = M.y, v.tz = M.z;
  }
  function p(v) {
    let M = r.ephemeris, T = v.ephemeris, _ = (23.439292 - 0.0130042 * M.cy - 1667e-10 * M.cy * M.cy + 5028e-10 * M.cy * M.cy * M.cy) * bt, H = Math.sin(_), $ = Math.cos(_);
    var I = i === "lun" ? {} : { x: T.x, y: T.y, z: T.z };
    M.xeq = M.x - I.x, M.yeq = (M.y - I.y) * $ - (M.z - I.z) * H, M.zeq = (M.y - I.y) * H + (M.z - I.z) * $, M.ra = wn.normalize(Math.atan2(M.yeq, M.xeq)), M.dec = Math.atan2(M.zeq, Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq)), i === "lun" && (M = A(M, T)), M.pos = [M.ra / bt, M.dec / bt], M.rt = Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq + M.zeq * M.zeq), i !== "sol" && (M.mag = w());
  }
  function w() {
    var v = r.ephemeris, M = v.r, T = v.rt, _ = Math.acos((M * M + T * T - 1) / (2 * M * T)), H = 0.666 * ((1 - _ / Math.PI) * Math.cos(_) + 1 / Math.PI * Math.sin(_)), $ = r.H * 1 + 5 * Math.log(M * T) * Math.LOG10E - 2.5 * Math.log(H) * Math.LOG10E;
    return $;
  }
  function E() {
    var v = r.ephemeris, M = v.v + v.w;
    return v.x = v.r * (Math.cos(v.N) * Math.cos(M) - Math.sin(v.N) * Math.sin(M) * Math.cos(v.i)), v.y = v.r * (Math.sin(v.N) * Math.cos(M) + Math.cos(v.N) * Math.sin(M) * Math.cos(v.i)), v.z = v.r * (Math.sin(M) * Math.sin(v.i)), r;
  }
  function x() {
    var v = r.ephemeris, M = Math.atan2(v.y, v.x), T = Math.atan2(v.z, Math.sqrt(v.x * v.x + v.y * v.y));
    return v.l = wn.normalize(M), v.b = T, r;
  }
  function m(v) {
    var M = v.getUTCFullYear(), T = v.getUTCMonth() + 1, _ = v.getUTCDate(), H = (v.getUTCHours() - 12 + v.getUTCMinutes() / 60 + v.getUTCSeconds() / 3600) / 24, $ = -4799;
    if (M < $) return -1;
    var I = Math.floor((14 - T) / 12), U = M + 4800 - I, F = T + 12 * I - 3, N = _ + Math.floor((153 * F + 2) / 5) + 365 * U + Math.floor(U / 4) - Math.floor(U / 100) + Math.floor(U / 400) - 32045;
    return N + H;
  }
  function S(v) {
    if (typeof $e < "u") return $e.elements(v);
  }
  function A(v, M) {
    if (x(), typeof $e < "u") return $e.corr(v, M);
  }
  return c;
};
function B1(n) {
  var t = {
    type: "FeatureCollection",
    features: [{
      type: "Feature",
      geometry: { type: "MultiPolygon", coordinates: [] }
    }]
  }, e = n.features[0].geometry.coordinates[0];
  t.features[0].geometry.coordinates[0] = [];
  for (var r = 0; r < e.length; r++)
    t.features[0].geometry.coordinates[0][r] = e[r].slice().reverse();
  return t;
}
function Z1(n, t) {
  const e = [];
  for (let r in n) {
    if (!Object.keys(n).includes(r) || t.planets.which.indexOf(r) === -1)
      continue;
    const i = Oc().id(r);
    i.elements(n[r].elements[0]).params(n[r]), r !== "ter" && e.push(i);
  }
  return e;
}
function Y1() {
  const n = {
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
  }, t = Oc().id("ter");
  return t.elements(n.elements[0]).params(n), t;
}
const X1 = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((n) => n * ht),
  "inverse ecliptic": [90, 23.4393, -90].map((n) => n * ht),
  galactic: [-167.1405, 62.8717, 122.9319].map((n) => n * ht),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((n) => n * ht),
  supergalactic: [283.7542, 74.2911, 26.4504].map((n) => n * ht),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((n) => n * ht)
}, Q1 = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function J1(n, t) {
  if (!t)
    return n;
  var e, r, i;
  const a = 1e-5;
  let o = n[0];
  o < 0 && (o += Math.PI * 2);
  let c = n[1];
  o -= t[0];
  let l = t[1], u = t[2];
  e = Math.sin(c) * Math.sin(l) - Math.cos(c) * Math.cos(l) * Math.cos(o), Math.abs(e) < a && (e = -Math.cos(c + l) + Math.cos(c) * Math.cos(l) * (1 - Math.cos(o))), r = -Math.cos(c) * Math.sin(o);
  let f;
  e !== 0 || r !== 0 ? f = Math.atan2(r, e) : f = o - Math.PI;
  let s = u + f;
  s > Math.PI && (s -= Math.PI * 2);
  let h;
  return o % Math.PI === 0 ? (h = c + Math.cos(o) * l, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (i = Math.sin(c) * Math.cos(l) + Math.cos(c) * Math.sin(l) * Math.cos(o), Math.abs(i) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), i < 0 && (h *= -1)) : h = Math.asin(i)), [s, h, 0];
}
function Hc(n, t) {
  return J1(n.map((e) => e * ht), t).map((e) => e / ht);
}
function _i(n, t) {
  return n.map((e) => Hc(e, t));
}
function Jo(n, t) {
  return n.map((e) => _i(e, t));
}
function pt(n, t, e) {
  if (e === "equatorial")
    return t;
  let r = [];
  const i = X1[e];
  switch (n) {
    case "Point":
      r = Hc(t, i);
      break;
    case "LineString":
      r.push(_i(t, i));
      break;
    case "MultiLineString":
      r = Jo(t, i);
      break;
    case "Polygon":
      r.push(_i(t[0], i));
      break;
    case "MultiPolygon":
      r.push(Jo(t[0], i));
      break;
  }
  return r;
}
function tt(n, t) {
  if (n !== "equatorial" && t.features) {
    const e = JSON.parse(JSON.stringify(t));
    return e.features.forEach((r) => {
      r.geometry.coordinates = pt(r.geometry.type, r.geometry.coordinates, n);
    }), e;
  }
  return t;
}
const te = function(n) {
  return [n.rightAscension > 180 ? n.rightAscension - 360 : n.rightAscension, n.declination, 0];
}, K1 = function(n, t, e) {
  const r = ju.getJulianDay(n), i = Wu.transformHorizontalToEquatorial(r, t, e);
  return te(i);
}, n2 = function(n) {
  const t = jc(Zo, {
    theme: Zo.theme,
    ...n || {}
  });
  return {
    date: /* @__PURE__ */ new Date(),
    location: { latitude: 0, longitude: 0 },
    zenith: [0, 0, 0],
    config: t,
    parentElement: null,
    projection: null,
    ready: !1,
    setup: {
      scale: 1,
      pixelRatio: 1,
      container: { w: 0, h: 0 },
      canvas: { w: 0, h: 0, top: 0, left: 0 },
      zoom: { extent: Ff, level: Gf }
    },
    dataLoader: U1(t.dataurl),
    drawParams: {
      adapt: 1,
      starbase: 1,
      starexp: 1,
      dsobase: 1,
      dsoexp: 1
    },
    redrawFrameId: null,
    tweenFrameId: null,
    drawComponents: {},
    customData: Rc,
    start: () => null,
    updateConfig: () => null,
    setTheme: () => null,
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
function t2(n) {
  n.parentElement = "#onekiloparsec-skymaps-js", n.canvas = Uo(n.parentElement).append("canvas").style("position", "relative"), n.ctx = n.canvas.node().getContext("2d"), n.container = Uo(n.parentElement).append("container");
}
function si(n, t) {
  var e, r, i, a, o, c, l, u, f, s, h, g;
  return {
    ...n,
    ...t,
    mw: {
      ...n.mw,
      ...t.mw,
      style: {
        ...n.mw.style,
        ...(e = t.mw) == null ? void 0 : e.style
      }
    },
    dsos: {
      ...n.dsos,
      ...t.dsos
    },
    stars: {
      ...n.stars,
      ...t.stars,
      style: {
        ...n.stars.style,
        ...(r = t.stars) == null ? void 0 : r.style
      }
    },
    planets: {
      ...n.planets,
      ...t.planets,
      symbolStyle: {
        ...n.planets.symbolStyle,
        ...(i = t.planets) == null ? void 0 : i.symbolStyle
      },
      nameStyle: {
        ...n.planets.nameStyle,
        ...(a = t.planets) == null ? void 0 : a.nameStyle
      }
    },
    constellations: {
      ...n.constellations,
      ...t.constellations,
      nameStyle: {
        ...n.constellations.nameStyle,
        ...(o = t.constellations) == null ? void 0 : o.nameStyle
      },
      lineStyle: {
        ...n.constellations.lineStyle,
        ...(c = t.constellations) == null ? void 0 : c.lineStyle
      },
      boundStyle: {
        ...n.constellations.boundStyle,
        ...(l = t.constellations) == null ? void 0 : l.boundStyle
      }
    },
    background: {
      ...n.background,
      ...t.background
    },
    horizon: {
      ...n.horizon,
      ...t.horizon
    },
    daylight: {
      ...n.daylight,
      ...t.daylight
    },
    lines: {
      ...n.lines,
      ...t.lines,
      graticule: {
        ...n.lines.graticule,
        ...(u = t.lines) == null ? void 0 : u.graticule
      },
      equatorial: {
        ...n.lines.equatorial,
        ...(f = t.lines) == null ? void 0 : f.equatorial
      },
      ecliptic: {
        ...n.lines.ecliptic,
        ...(s = t.lines) == null ? void 0 : s.ecliptic
      },
      galactic: {
        ...n.lines.galactic,
        ...(h = t.lines) == null ? void 0 : h.galactic
      },
      supergalactic: {
        ...n.lines.supergalactic,
        ...(g = t.lines) == null ? void 0 : g.supergalactic
      }
    }
  };
}
function jc(n, t) {
  if (!t)
    return si(n, {});
  const e = t.theme;
  if (e !== void 0 && !li(e))
    throw new Error(`Unknown skymap theme "${String(e)}".`);
  let r = n;
  li(e) && (r = si(n, {
    ...O1(e),
    theme: e
  }));
  const i = { ...t };
  delete i.theme;
  const a = si(r, i);
  return li(e) ? { ...a, theme: e } : a;
}
function e2(n, t) {
  return Math.round(Math.pow(10, t) * n) / Math.pow(10, t);
}
function ar(n) {
  if (n === null || n.length <= 0)
    return [0, 0, 0];
  const t = [0, 0, 0];
  return n[2] || (n[2] = 0), [t[0] - n[0], t[1] - n[1], t[2] + n[2]];
}
function r2(n, t) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return n = (n * r + e) % e, t = (t * r + e) % e, Math.abs(n - t) > Math.PI && (n > t ? n = n - e : t > n && (t = t - e)), da(n / r, t / r);
}
function i2(n, t) {
  const e = pt("Point", te(n), t);
  return e[2] = 0, e;
}
function a2(n, t, e, r) {
  const i = pt("Point", K1(t, n, e), r);
  return i[2] = 0, i;
}
function or(n, t, e) {
  const r = a2({ altitude: 90, azimuth: 0 }, n, t, e);
  return r[2] = 0, r;
}
function o2(n) {
  const t = -n[1];
  let e = n[0] + 180;
  return e > 180 && (e -= 360), [e, t - 1e-3];
}
function Wn(n, t) {
  for (let e of t)
    n.container.selectAll(n.parentElement + " ." + e).remove();
}
function c2(n) {
  Wn(n, ["graticule", "graticule_lon", "graticule_lat"]);
}
function l2(n) {
  Wn(n, Object.keys(n.config.lines).filter((t) => t !== "graticule"));
}
function u2(n) {
  Wn(n, ["mw", "mwbg"]);
}
function f2(n) {
  Wn(n, ["constname"]);
}
function s2(n) {
  Wn(n, ["boundaryline"]);
}
function h2(n) {
  Wn(n, ["constline"]);
}
function g2(n) {
  n.drawComponents.stars = [], Wn(n, ["star"]);
}
function d2(n) {
  n.drawComponents.dsos = [], Wn(n, ["dso"]);
}
function p2(n) {
  Wn(n, ["planet"]);
}
var j = 1e-6, he = 1e-12, X = Math.PI, sn = X / 2, cr = X / 4, Rn = X * 2, an = 180 / X, W = X / 180, nn = Math.abs, jt = Math.atan, An = Math.atan2, G = Math.cos, Le = Math.ceil, Wc = Math.exp, qi = Math.hypot, lr = Math.log, hi = Math.pow, C = Math.sin, Cn = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, vn = Math.sqrt, ya = Math.tan;
function Vc(n) {
  return n > 1 ? 0 : n < -1 ? X : Math.acos(n);
}
function zn(n) {
  return n > 1 ? sn : n < -1 ? -sn : Math.asin(n);
}
function Ko(n) {
  return (n = C(n / 2)) * n;
}
function ln() {
}
function ur(n, t) {
  n && t0.hasOwnProperty(n.type) && t0[n.type](n, t);
}
var n0 = {
  Feature: function(n, t) {
    ur(n.geometry, t);
  },
  FeatureCollection: function(n, t) {
    for (var e = n.features, r = -1, i = e.length; ++r < i; ) ur(e[r].geometry, t);
  }
}, t0 = {
  Sphere: function(n, t) {
    t.sphere();
  },
  Point: function(n, t) {
    n = n.coordinates, t.point(n[0], n[1], n[2]);
  },
  MultiPoint: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) n = e[r], t.point(n[0], n[1], n[2]);
  },
  LineString: function(n, t) {
    Ci(n.coordinates, t, 0);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) Ci(e[r], t, 0);
  },
  Polygon: function(n, t) {
    e0(n.coordinates, t);
  },
  MultiPolygon: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) e0(e[r], t);
  },
  GeometryCollection: function(n, t) {
    for (var e = n.geometries, r = -1, i = e.length; ++r < i; ) ur(e[r], t);
  }
};
function Ci(n, t, e) {
  var r = -1, i = n.length - e, a;
  for (t.lineStart(); ++r < i; ) a = n[r], t.point(a[0], a[1], a[2]);
  t.lineEnd();
}
function e0(n, t) {
  var e = -1, r = n.length;
  for (t.polygonStart(); ++e < r; ) Ci(n[e], t, 1);
  t.polygonEnd();
}
function $n(n, t) {
  n && n0.hasOwnProperty(n.type) ? n0[n.type](n, t) : ur(n, t);
}
var fr = new mn(), sr = new mn(), Uc, Bc, Fi, Gi, Oi, Qn = {
  point: ln,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: function() {
    fr = new mn(), Qn.lineStart = v2, Qn.lineEnd = w2;
  },
  polygonEnd: function() {
    var n = +fr;
    sr.add(n < 0 ? Rn + n : n), this.lineStart = this.lineEnd = this.point = ln;
  },
  sphere: function() {
    sr.add(Rn);
  }
};
function v2() {
  Qn.point = y2;
}
function w2() {
  Zc(Uc, Bc);
}
function y2(n, t) {
  Qn.point = Zc, Uc = n, Bc = t, n *= W, t *= W, Fi = n, Gi = G(t = t / 2 + cr), Oi = C(t);
}
function Zc(n, t) {
  n *= W, t *= W, t = t / 2 + cr;
  var e = n - Fi, r = e >= 0 ? 1 : -1, i = r * e, a = G(t), o = C(t), c = Oi * o, l = Gi * a + c * G(i), u = c * r * C(i);
  fr.add(An(u, l)), Fi = n, Gi = a, Oi = o;
}
function M2(n) {
  return sr = new mn(), $n(n, Qn), sr * 2;
}
function hr(n) {
  return [An(n[1], n[0]), zn(n[2])];
}
function Et(n) {
  var t = n[0], e = n[1], r = G(e);
  return [r * G(t), r * C(t), C(e)];
}
function Ie(n, t) {
  return n[0] * t[0] + n[1] * t[1] + n[2] * t[2];
}
function qt(n, t) {
  return [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]];
}
function gi(n, t) {
  n[0] += t[0], n[1] += t[1], n[2] += t[2];
}
function De(n, t) {
  return [n[0] * t, n[1] * t, n[2] * t];
}
function gr(n) {
  var t = vn(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
  n[0] /= t, n[1] /= t, n[2] /= t;
}
var cn, Nn, fn, Dn, St, Yc, Xc, It, ee, gt, ct, et = {
  point: Hi,
  lineStart: r0,
  lineEnd: i0,
  polygonStart: function() {
    et.point = Jc, et.lineStart = m2, et.lineEnd = S2, ee = new mn(), Qn.polygonStart();
  },
  polygonEnd: function() {
    Qn.polygonEnd(), et.point = Hi, et.lineStart = r0, et.lineEnd = i0, fr < 0 ? (cn = -(fn = 180), Nn = -(Dn = 90)) : ee > j ? Dn = 90 : ee < -j && (Nn = -90), ct[0] = cn, ct[1] = fn;
  },
  sphere: function() {
    cn = -(fn = 180), Nn = -(Dn = 90);
  }
};
function Hi(n, t) {
  gt.push(ct = [cn = n, fn = n]), t < Nn && (Nn = t), t > Dn && (Dn = t);
}
function Qc(n, t) {
  var e = Et([n * W, t * W]);
  if (It) {
    var r = qt(It, e), i = [r[1], -r[0], 0], a = qt(i, r);
    gr(a), a = hr(a);
    var o = n - St, c = o > 0 ? 1 : -1, l = a[0] * an * c, u, f = nn(o) > 180;
    f ^ (c * St < l && l < c * n) ? (u = a[1] * an, u > Dn && (Dn = u)) : (l = (l + 360) % 360 - 180, f ^ (c * St < l && l < c * n) ? (u = -a[1] * an, u < Nn && (Nn = u)) : (t < Nn && (Nn = t), t > Dn && (Dn = t))), f ? n < St ? In(cn, n) > In(cn, fn) && (fn = n) : In(n, fn) > In(cn, fn) && (cn = n) : fn >= cn ? (n < cn && (cn = n), n > fn && (fn = n)) : n > St ? In(cn, n) > In(cn, fn) && (fn = n) : In(n, fn) > In(cn, fn) && (cn = n);
  } else
    gt.push(ct = [cn = n, fn = n]);
  t < Nn && (Nn = t), t > Dn && (Dn = t), It = e, St = n;
}
function r0() {
  et.point = Qc;
}
function i0() {
  ct[0] = cn, ct[1] = fn, et.point = Hi, It = null;
}
function Jc(n, t) {
  if (It) {
    var e = n - St;
    ee.add(nn(e) > 180 ? e + (e > 0 ? 360 : -360) : e);
  } else
    Yc = n, Xc = t;
  Qn.point(n, t), Qc(n, t);
}
function m2() {
  Qn.lineStart();
}
function S2() {
  Jc(Yc, Xc), Qn.lineEnd(), nn(ee) > j && (cn = -(fn = 180)), ct[0] = cn, ct[1] = fn, It = null;
}
function In(n, t) {
  return (t -= n) < 0 ? t + 360 : t;
}
function b2(n, t) {
  return n[0] - t[0];
}
function a0(n, t) {
  return n[0] <= n[1] ? n[0] <= t && t <= n[1] : t < n[0] || n[1] < t;
}
function Kc(n) {
  var t, e, r, i, a, o, c;
  if (Dn = fn = -(cn = Nn = 1 / 0), gt = [], $n(n, et), e = gt.length) {
    for (gt.sort(b2), t = 1, r = gt[0], a = [r]; t < e; ++t)
      i = gt[t], a0(r, i[0]) || a0(r, i[1]) ? (In(r[0], i[1]) > In(r[0], r[1]) && (r[1] = i[1]), In(i[0], r[1]) > In(r[0], r[1]) && (r[0] = i[0])) : a.push(r = i);
    for (o = -1 / 0, e = a.length - 1, t = 0, r = a[e]; t <= e; r = i, ++t)
      i = a[t], (c = In(r[1], i[0])) > o && (o = c, cn = i[0], fn = r[1]);
  }
  return gt = ct = null, cn === 1 / 0 || Nn === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[cn, Nn], [fn, Dn]];
}
var Yt, dr, pr, vr, wr, yr, Mr, mr, ji, Wi, Vi, nl, tl, kn, Pn, En, jn = {
  sphere: ln,
  point: Ma,
  lineStart: o0,
  lineEnd: c0,
  polygonStart: function() {
    jn.lineStart = E2, jn.lineEnd = x2;
  },
  polygonEnd: function() {
    jn.lineStart = o0, jn.lineEnd = c0;
  }
};
function Ma(n, t) {
  n *= W, t *= W;
  var e = G(t);
  be(e * G(n), e * C(n), C(t));
}
function be(n, t, e) {
  ++Yt, pr += (n - pr) / Yt, vr += (t - vr) / Yt, wr += (e - wr) / Yt;
}
function o0() {
  jn.point = k2;
}
function k2(n, t) {
  n *= W, t *= W;
  var e = G(t);
  kn = e * G(n), Pn = e * C(n), En = C(t), jn.point = P2, be(kn, Pn, En);
}
function P2(n, t) {
  n *= W, t *= W;
  var e = G(t), r = e * G(n), i = e * C(n), a = C(t), o = An(vn((o = Pn * a - En * i) * o + (o = En * r - kn * a) * o + (o = kn * i - Pn * r) * o), kn * r + Pn * i + En * a);
  dr += o, yr += o * (kn + (kn = r)), Mr += o * (Pn + (Pn = i)), mr += o * (En + (En = a)), be(kn, Pn, En);
}
function c0() {
  jn.point = Ma;
}
function E2() {
  jn.point = R2;
}
function x2() {
  el(nl, tl), jn.point = Ma;
}
function R2(n, t) {
  nl = n, tl = t, n *= W, t *= W, jn.point = el;
  var e = G(t);
  kn = e * G(n), Pn = e * C(n), En = C(t), be(kn, Pn, En);
}
function el(n, t) {
  n *= W, t *= W;
  var e = G(t), r = e * G(n), i = e * C(n), a = C(t), o = Pn * a - En * i, c = En * r - kn * a, l = kn * i - Pn * r, u = qi(o, c, l), f = zn(u), s = u && -f / u;
  ji.add(s * o), Wi.add(s * c), Vi.add(s * l), dr += f, yr += f * (kn + (kn = r)), Mr += f * (Pn + (Pn = i)), mr += f * (En + (En = a)), be(kn, Pn, En);
}
function Wt(n) {
  Yt = dr = pr = vr = wr = yr = Mr = mr = 0, ji = new mn(), Wi = new mn(), Vi = new mn(), $n(n, jn);
  var t = +ji, e = +Wi, r = +Vi, i = qi(t, e, r);
  return i < he && (t = yr, e = Mr, r = mr, dr < j && (t = pr, e = vr, r = wr), i = qi(t, e, r), i < he) ? [NaN, NaN] : [An(e, t) * an, zn(r / i) * an];
}
function Nt(n) {
  return function() {
    return n;
  };
}
function Ui(n, t) {
  function e(r, i) {
    return r = n(r, i), t(r[0], r[1]);
  }
  return n.invert && t.invert && (e.invert = function(r, i) {
    return r = t.invert(r, i), r && n.invert(r[0], r[1]);
  }), e;
}
function Bi(n, t) {
  return nn(n) > X && (n -= Math.round(n / Rn) * Rn), [n, t];
}
Bi.invert = Bi;
function ma(n, t, e) {
  return (n %= Rn) ? t || e ? Ui(u0(n), f0(t, e)) : u0(n) : t || e ? f0(t, e) : Bi;
}
function l0(n) {
  return function(t, e) {
    return t += n, nn(t) > X && (t -= Math.round(t / Rn) * Rn), [t, e];
  };
}
function u0(n) {
  var t = l0(n);
  return t.invert = l0(-n), t;
}
function f0(n, t) {
  var e = G(n), r = C(n), i = G(t), a = C(t);
  function o(c, l) {
    var u = G(l), f = G(c) * u, s = C(c) * u, h = C(l), g = h * e + f * r;
    return [
      An(s * i - g * a, f * e - h * r),
      zn(g * i + s * a)
    ];
  }
  return o.invert = function(c, l) {
    var u = G(l), f = G(c) * u, s = C(c) * u, h = C(l), g = h * i - s * a;
    return [
      An(s * i + h * a, f * e + g * r),
      zn(g * e - f * r)
    ];
  }, o;
}
function Ct(n) {
  n = ma(n[0] * W, n[1] * W, n.length > 2 ? n[2] * W : 0);
  function t(e) {
    return e = n(e[0] * W, e[1] * W), e[0] *= an, e[1] *= an, e;
  }
  return t.invert = function(e) {
    return e = n.invert(e[0] * W, e[1] * W), e[0] *= an, e[1] *= an, e;
  }, t;
}
function rl(n, t, e, r, i, a) {
  if (e) {
    var o = G(t), c = C(t), l = r * e;
    i == null ? (i = t + r * Rn, a = t - l / 2) : (i = s0(o, i), a = s0(o, a), (r > 0 ? i < a : i > a) && (i += r * Rn));
    for (var u, f = i; r > 0 ? f > a : f < a; f -= l)
      u = hr([o, -c * G(f), -c * C(f)]), n.point(u[0], u[1]);
  }
}
function s0(n, t) {
  t = Et(t), t[0] -= n, gr(t);
  var e = Vc(-t[1]);
  return ((-t[2] < 0 ? -e : e) + Rn - j) % Rn;
}
function ge() {
  var n = Nt([0, 0]), t = Nt(90), e = Nt(2), r, i, a = { point: o };
  function o(l, u) {
    r.push(l = i(l, u)), l[0] *= an, l[1] *= an;
  }
  function c() {
    var l = n.apply(this, arguments), u = t.apply(this, arguments) * W, f = e.apply(this, arguments) * W;
    return r = [], i = ma(-l[0] * W, -l[1] * W, 0).invert, rl(a, u, f, 1), l = { type: "Polygon", coordinates: [r] }, r = i = null, l;
  }
  return c.center = function(l) {
    return arguments.length ? (n = typeof l == "function" ? l : Nt([+l[0], +l[1]]), c) : n;
  }, c.radius = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : Nt(+l), c) : t;
  }, c.precision = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : Nt(+l), c) : e;
  }, c;
}
function il() {
  var n = [], t;
  return {
    point: function(e, r, i) {
      t.push([e, r, i]);
    },
    lineStart: function() {
      n.push(t = []);
    },
    lineEnd: ln,
    rejoin: function() {
      n.length > 1 && n.push(n.pop().concat(n.shift()));
    },
    result: function() {
      var e = n;
      return n = [], t = null, e;
    }
  };
}
function je(n, t) {
  return nn(n[0] - t[0]) < j && nn(n[1] - t[1]) < j;
}
function _e(n, t, e, r) {
  this.x = n, this.z = t, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function al(n, t, e, r, i) {
  var a = [], o = [], c, l;
  if (n.forEach(function(d) {
    if (!((p = d.length - 1) <= 0)) {
      var p, w = d[0], E = d[p], x;
      if (je(w, E)) {
        if (!w[2] && !E[2]) {
          for (i.lineStart(), c = 0; c < p; ++c) i.point((w = d[c])[0], w[1]);
          i.lineEnd();
          return;
        }
        E[0] += 2 * j;
      }
      a.push(x = new _e(w, d, null, !0)), o.push(x.o = new _e(w, null, x, !1)), a.push(x = new _e(E, d, null, !1)), o.push(x.o = new _e(E, null, x, !0));
    }
  }), !!a.length) {
    for (o.sort(t), h0(a), h0(o), c = 0, l = o.length; c < l; ++c)
      o[c].e = e = !e;
    for (var u = a[0], f, s; ; ) {
      for (var h = u, g = !0; h.v; ) if ((h = h.n) === u) return;
      f = h.z, i.lineStart();
      do {
        if (h.v = h.o.v = !0, h.e) {
          if (g)
            for (c = 0, l = f.length; c < l; ++c) i.point((s = f[c])[0], s[1]);
          else
            r(h.x, h.n.x, 1, i);
          h = h.n;
        } else {
          if (g)
            for (f = h.p.z, c = f.length - 1; c >= 0; --c) i.point((s = f[c])[0], s[1]);
          else
            r(h.x, h.p.x, -1, i);
          h = h.p;
        }
        h = h.o, f = h.z, g = !g;
      } while (!h.v);
      i.lineEnd();
    }
  }
}
function h0(n) {
  if (t = n.length) {
    for (var t, e = 0, r = n[0], i; ++e < t; )
      r.n = i = n[e], i.p = r, r = i;
    r.n = i = n[0], i.p = r;
  }
}
function di(n) {
  return nn(n[0]) <= X ? n[0] : Cn(n[0]) * ((nn(n[0]) + X) % Rn - X);
}
function ol(n, t) {
  var e = di(t), r = t[1], i = C(r), a = [C(e), -G(e), 0], o = 0, c = 0, l = new mn();
  i === 1 ? r = sn + j : i === -1 && (r = -sn - j);
  for (var u = 0, f = n.length; u < f; ++u)
    if (h = (s = n[u]).length)
      for (var s, h, g = s[h - 1], d = di(g), p = g[1] / 2 + cr, w = C(p), E = G(p), x = 0; x < h; ++x, d = S, w = v, E = M, g = m) {
        var m = s[x], S = di(m), A = m[1] / 2 + cr, v = C(A), M = G(A), T = S - d, _ = T >= 0 ? 1 : -1, H = _ * T, $ = H > X, I = w * v;
        if (l.add(An(I * _ * C(H), E * M + I * G(H))), o += $ ? T + _ * Rn : T, $ ^ d >= e ^ S >= e) {
          var U = qt(Et(g), Et(m));
          gr(U);
          var F = qt(a, U);
          gr(F);
          var N = ($ ^ T >= 0 ? -1 : 1) * zn(F[2]);
          (r > N || r === N && (U[0] || U[1])) && (c += $ ^ T >= 0 ? 1 : -1);
        }
      }
  return (o < -j || o < j && l < -he) ^ c & 1;
}
function cl(n, t, e, r) {
  return function(i) {
    var a = t(i), o = il(), c = t(o), l = !1, u, f, s, h = {
      point: g,
      lineStart: p,
      lineEnd: w,
      polygonStart: function() {
        h.point = E, h.lineStart = x, h.lineEnd = m, f = [], u = [];
      },
      polygonEnd: function() {
        h.point = g, h.lineStart = p, h.lineEnd = w, f = ha(f);
        var S = ol(u, r);
        f.length ? (l || (i.polygonStart(), l = !0), al(f, z2, S, e, i)) : S && (l || (i.polygonStart(), l = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), l && (i.polygonEnd(), l = !1), f = u = null;
      },
      sphere: function() {
        i.polygonStart(), i.lineStart(), e(null, null, 1, i), i.lineEnd(), i.polygonEnd();
      }
    };
    function g(S, A) {
      n(S, A) && i.point(S, A);
    }
    function d(S, A) {
      a.point(S, A);
    }
    function p() {
      h.point = d, a.lineStart();
    }
    function w() {
      h.point = g, a.lineEnd();
    }
    function E(S, A) {
      s.push([S, A]), c.point(S, A);
    }
    function x() {
      c.lineStart(), s = [];
    }
    function m() {
      E(s[0][0], s[0][1]), c.lineEnd();
      var S = c.clean(), A = o.result(), v, M = A.length, T, _, H;
      if (s.pop(), u.push(s), s = null, !!M) {
        if (S & 1) {
          if (_ = A[0], (T = _.length - 1) > 0) {
            for (l || (i.polygonStart(), l = !0), i.lineStart(), v = 0; v < T; ++v) i.point((H = _[v])[0], H[1]);
            i.lineEnd();
          }
          return;
        }
        M > 1 && S & 2 && A.push(A.pop().concat(A.shift())), f.push(A.filter(A2));
      }
    }
    return h;
  };
}
function A2(n) {
  return n.length > 1;
}
function z2(n, t) {
  return ((n = n.x)[0] < 0 ? n[1] - sn - j : sn - n[1]) - ((t = t.x)[0] < 0 ? t[1] - sn - j : sn - t[1]);
}
const Zi = cl(
  function() {
    return !0;
  },
  N2,
  T2,
  [-X, -sn]
);
function N2(n) {
  var t = NaN, e = NaN, r = NaN, i;
  return {
    lineStart: function() {
      n.lineStart(), i = 1;
    },
    point: function(a, o) {
      var c = a > 0 ? X : -X, l = nn(a - t);
      nn(l - X) < j ? (n.point(t, e = (e + o) / 2 > 0 ? sn : -sn), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), n.point(a, e), i = 0) : r !== c && l >= X && (nn(t - r) < j && (t -= r * j), nn(a - c) < j && (a -= c * j), e = $2(t, e, a, o), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), i = 0), n.point(t = a, e = o), r = c;
    },
    lineEnd: function() {
      n.lineEnd(), t = e = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function $2(n, t, e, r) {
  var i, a, o = C(n - e);
  return nn(o) > j ? jt((C(t) * (a = G(r)) * C(e) - C(r) * (i = G(t)) * C(n)) / (i * a * o)) : (t + r) / 2;
}
function T2(n, t, e, r) {
  var i;
  if (n == null)
    i = e * sn, r.point(-X, i), r.point(0, i), r.point(X, i), r.point(X, 0), r.point(X, -i), r.point(0, -i), r.point(-X, -i), r.point(-X, 0), r.point(-X, i);
  else if (nn(n[0] - t[0]) > j) {
    var a = n[0] < t[0] ? X : -X;
    i = e * a / 2, r.point(-a, i), r.point(0, i), r.point(a, i);
  } else
    r.point(t[0], t[1]);
}
function ll(n) {
  var t = G(n), e = 2 * W, r = t > 0, i = nn(t) > j;
  function a(f, s, h, g) {
    rl(g, n, e, h, f, s);
  }
  function o(f, s) {
    return G(f) * G(s) > t;
  }
  function c(f) {
    var s, h, g, d, p;
    return {
      lineStart: function() {
        d = g = !1, p = 1;
      },
      point: function(w, E) {
        var x = [w, E], m, S = o(w, E), A = r ? S ? 0 : u(w, E) : S ? u(w + (w < 0 ? X : -X), E) : 0;
        if (!s && (d = g = S) && f.lineStart(), S !== g && (m = l(s, x), (!m || je(s, m) || je(x, m)) && (x[2] = 1)), S !== g)
          p = 0, S ? (f.lineStart(), m = l(x, s), f.point(m[0], m[1])) : (m = l(s, x), f.point(m[0], m[1], 2), f.lineEnd()), s = m;
        else if (i && s && r ^ S) {
          var v;
          !(A & h) && (v = l(x, s, !0)) && (p = 0, r ? (f.lineStart(), f.point(v[0][0], v[0][1]), f.point(v[1][0], v[1][1]), f.lineEnd()) : (f.point(v[1][0], v[1][1]), f.lineEnd(), f.lineStart(), f.point(v[0][0], v[0][1], 3)));
        }
        S && (!s || !je(s, x)) && f.point(x[0], x[1]), s = x, g = S, h = A;
      },
      lineEnd: function() {
        g && f.lineEnd(), s = null;
      },
      // Rejoin first and last segments if there were intersections and the first
      // and last points were visible.
      clean: function() {
        return p | (d && g) << 1;
      }
    };
  }
  function l(f, s, h) {
    var g = Et(f), d = Et(s), p = [1, 0, 0], w = qt(g, d), E = Ie(w, w), x = w[0], m = E - x * x;
    if (!m) return !h && f;
    var S = t * E / m, A = -t * x / m, v = qt(p, w), M = De(p, S), T = De(w, A);
    gi(M, T);
    var _ = v, H = Ie(M, _), $ = Ie(_, _), I = H * H - $ * (Ie(M, M) - 1);
    if (!(I < 0)) {
      var U = vn(I), F = De(_, (-H - U) / $);
      if (gi(F, M), F = hr(F), !h) return F;
      var N = f[0], V = s[0], J = f[1], en = s[1], rn;
      V < N && (rn = N, N = V, V = rn);
      var on = V - N, dn = nn(on - X) < j, Sn = dn || on < j;
      if (!dn && en < J && (rn = J, J = en, en = rn), Sn ? dn ? J + en > 0 ^ F[1] < (nn(F[0] - N) < j ? J : en) : J <= F[1] && F[1] <= en : on > X ^ (N <= F[0] && F[0] <= V)) {
        var bn = De(_, (-H + U) / $);
        return gi(bn, M), [F, hr(bn)];
      }
    }
  }
  function u(f, s) {
    var h = r ? n : X - n, g = 0;
    return f < -h ? g |= 1 : f > h && (g |= 2), s < -h ? g |= 4 : s > h && (g |= 8), g;
  }
  return cl(o, c, a, r ? [0, -n] : [-X, n - X]);
}
function L2(n, t, e, r, i, a) {
  var o = n[0], c = n[1], l = t[0], u = t[1], f = 0, s = 1, h = l - o, g = u - c, d;
  if (d = e - o, !(!h && d > 0)) {
    if (d /= h, h < 0) {
      if (d < f) return;
      d < s && (s = d);
    } else if (h > 0) {
      if (d > s) return;
      d > f && (f = d);
    }
    if (d = i - o, !(!h && d < 0)) {
      if (d /= h, h < 0) {
        if (d > s) return;
        d > f && (f = d);
      } else if (h > 0) {
        if (d < f) return;
        d < s && (s = d);
      }
      if (d = r - c, !(!g && d > 0)) {
        if (d /= g, g < 0) {
          if (d < f) return;
          d < s && (s = d);
        } else if (g > 0) {
          if (d > s) return;
          d > f && (f = d);
        }
        if (d = a - c, !(!g && d < 0)) {
          if (d /= g, g < 0) {
            if (d > s) return;
            d > f && (f = d);
          } else if (g > 0) {
            if (d < f) return;
            d < s && (s = d);
          }
          return f > 0 && (n[0] = o + f * h, n[1] = c + f * g), s < 1 && (t[0] = o + s * h, t[1] = c + s * g), !0;
        }
      }
    }
  }
}
var Xt = 1e9, qe = -Xt;
function Or(n, t, e, r) {
  function i(u, f) {
    return n <= u && u <= e && t <= f && f <= r;
  }
  function a(u, f, s, h) {
    var g = 0, d = 0;
    if (u == null || (g = o(u, s)) !== (d = o(f, s)) || l(u, f) < 0 ^ s > 0)
      do
        h.point(g === 0 || g === 3 ? n : e, g > 1 ? r : t);
      while ((g = (g + s + 4) % 4) !== d);
    else
      h.point(f[0], f[1]);
  }
  function o(u, f) {
    return nn(u[0] - n) < j ? f > 0 ? 0 : 3 : nn(u[0] - e) < j ? f > 0 ? 2 : 1 : nn(u[1] - t) < j ? f > 0 ? 1 : 0 : f > 0 ? 3 : 2;
  }
  function c(u, f) {
    return l(u.x, f.x);
  }
  function l(u, f) {
    var s = o(u, 1), h = o(f, 1);
    return s !== h ? s - h : s === 0 ? f[1] - u[1] : s === 1 ? u[0] - f[0] : s === 2 ? u[1] - f[1] : f[0] - u[0];
  }
  return function(u) {
    var f = u, s = il(), h, g, d, p, w, E, x, m, S, A, v, M = {
      point: T,
      lineStart: I,
      lineEnd: U,
      polygonStart: H,
      polygonEnd: $
    };
    function T(N, V) {
      i(N, V) && f.point(N, V);
    }
    function _() {
      for (var N = 0, V = 0, J = g.length; V < J; ++V)
        for (var en = g[V], rn = 1, on = en.length, dn = en[0], Sn, bn, mt = dn[0], nt = dn[1]; rn < on; ++rn)
          Sn = mt, bn = nt, dn = en[rn], mt = dn[0], nt = dn[1], bn <= r ? nt > r && (mt - Sn) * (r - bn) > (nt - bn) * (n - Sn) && ++N : nt <= r && (mt - Sn) * (r - bn) < (nt - bn) * (n - Sn) && --N;
      return N;
    }
    function H() {
      f = s, h = [], g = [], v = !0;
    }
    function $() {
      var N = _(), V = v && N, J = (h = ha(h)).length;
      (V || J) && (u.polygonStart(), V && (u.lineStart(), a(null, null, 1, u), u.lineEnd()), J && al(h, c, N, a, u), u.polygonEnd()), f = u, h = g = d = null;
    }
    function I() {
      M.point = F, g && g.push(d = []), A = !0, S = !1, x = m = NaN;
    }
    function U() {
      h && (F(p, w), E && S && s.rejoin(), h.push(s.result())), M.point = T, S && f.lineEnd();
    }
    function F(N, V) {
      var J = i(N, V);
      if (g && d.push([N, V]), A)
        p = N, w = V, E = J, A = !1, J && (f.lineStart(), f.point(N, V));
      else if (J && S) f.point(N, V);
      else {
        var en = [x = Math.max(qe, Math.min(Xt, x)), m = Math.max(qe, Math.min(Xt, m))], rn = [N = Math.max(qe, Math.min(Xt, N)), V = Math.max(qe, Math.min(Xt, V))];
        L2(en, rn, n, t, e, r) ? (S || (f.lineStart(), f.point(en[0], en[1])), f.point(rn[0], rn[1]), J || f.lineEnd(), v = !1) : J && (f.lineStart(), f.point(N, V), v = !1);
      }
      x = N, m = V, S = J;
    }
    return M;
  };
}
function I2() {
  var n = 0, t = 0, e = 960, r = 500, i, a, o;
  return o = {
    stream: function(c) {
      return i && a === c ? i : i = Or(n, t, e, r)(a = c);
    },
    extent: function(c) {
      return arguments.length ? (n = +c[0][0], t = +c[0][1], e = +c[1][0], r = +c[1][1], i = a = null, o) : [[n, t], [e, r]];
    }
  };
}
var Yi, Xi, We, Ve, Ft = {
  sphere: ln,
  point: ln,
  lineStart: D2,
  lineEnd: ln,
  polygonStart: ln,
  polygonEnd: ln
};
function D2() {
  Ft.point = q2, Ft.lineEnd = _2;
}
function _2() {
  Ft.point = Ft.lineEnd = ln;
}
function q2(n, t) {
  n *= W, t *= W, Xi = n, We = C(t), Ve = G(t), Ft.point = C2;
}
function C2(n, t) {
  n *= W, t *= W;
  var e = C(t), r = G(t), i = nn(n - Xi), a = G(i), o = C(i), c = r * o, l = Ve * e - We * r * a, u = We * e + Ve * r * a;
  Yi.add(An(vn(c * c + l * l), u)), Xi = n, We = e, Ve = r;
}
function ul(n) {
  return Yi = new mn(), $n(n, Ft), +Yi;
}
var Qi = [null, null], F2 = { type: "LineString", coordinates: Qi };
function xt(n, t) {
  return Qi[0] = n, Qi[1] = t, ul(F2);
}
var g0 = {
  Feature: function(n, t) {
    return Sr(n.geometry, t);
  },
  FeatureCollection: function(n, t) {
    for (var e = n.features, r = -1, i = e.length; ++r < i; ) if (Sr(e[r].geometry, t)) return !0;
    return !1;
  }
}, d0 = {
  Sphere: function() {
    return !0;
  },
  Point: function(n, t) {
    return p0(n.coordinates, t);
  },
  MultiPoint: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (p0(e[r], t)) return !0;
    return !1;
  },
  LineString: function(n, t) {
    return v0(n.coordinates, t);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (v0(e[r], t)) return !0;
    return !1;
  },
  Polygon: function(n, t) {
    return w0(n.coordinates, t);
  },
  MultiPolygon: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (w0(e[r], t)) return !0;
    return !1;
  },
  GeometryCollection: function(n, t) {
    for (var e = n.geometries, r = -1, i = e.length; ++r < i; ) if (Sr(e[r], t)) return !0;
    return !1;
  }
};
function Sr(n, t) {
  return n && d0.hasOwnProperty(n.type) ? d0[n.type](n, t) : !1;
}
function p0(n, t) {
  return xt(n, t) === 0;
}
function v0(n, t) {
  for (var e, r, i, a = 0, o = n.length; a < o; a++) {
    if (r = xt(n[a], t), r === 0 || a > 0 && (i = xt(n[a], n[a - 1]), i > 0 && e <= i && r <= i && (e + r - i) * (1 - Math.pow((e - r) / i, 2)) < he * i))
      return !0;
    e = r;
  }
  return !1;
}
function w0(n, t) {
  return !!ol(n.map(G2), fl(t));
}
function G2(n) {
  return n = n.map(fl), n.pop(), n;
}
function fl(n) {
  return [n[0] * W, n[1] * W];
}
function O2(n, t) {
  return (n && g0.hasOwnProperty(n.type) ? g0[n.type] : Sr)(n, t);
}
function y0(n, t, e) {
  var r = dt(n, t - j, e).concat(t);
  return function(i) {
    return r.map(function(a) {
      return [i, a];
    });
  };
}
function M0(n, t, e) {
  var r = dt(n, t - j, e).concat(t);
  return function(i) {
    return r.map(function(a) {
      return [a, i];
    });
  };
}
function Sa() {
  var n, t, e, r, i, a, o, c, l = 10, u = l, f = 90, s = 360, h, g, d, p, w = 2.5;
  function E() {
    return { type: "MultiLineString", coordinates: x() };
  }
  function x() {
    return dt(Le(r / f) * f, e, f).map(d).concat(dt(Le(c / s) * s, o, s).map(p)).concat(dt(Le(t / l) * l, n, l).filter(function(m) {
      return nn(m % f) > j;
    }).map(h)).concat(dt(Le(a / u) * u, i, u).filter(function(m) {
      return nn(m % s) > j;
    }).map(g));
  }
  return E.lines = function() {
    return x().map(function(m) {
      return { type: "LineString", coordinates: m };
    });
  }, E.outline = function() {
    return {
      type: "Polygon",
      coordinates: [
        d(r).concat(
          p(o).slice(1),
          d(e).reverse().slice(1),
          p(c).reverse().slice(1)
        )
      ]
    };
  }, E.extent = function(m) {
    return arguments.length ? E.extentMajor(m).extentMinor(m) : E.extentMinor();
  }, E.extentMajor = function(m) {
    return arguments.length ? (r = +m[0][0], e = +m[1][0], c = +m[0][1], o = +m[1][1], r > e && (m = r, r = e, e = m), c > o && (m = c, c = o, o = m), E.precision(w)) : [[r, c], [e, o]];
  }, E.extentMinor = function(m) {
    return arguments.length ? (t = +m[0][0], n = +m[1][0], a = +m[0][1], i = +m[1][1], t > n && (m = t, t = n, n = m), a > i && (m = a, a = i, i = m), E.precision(w)) : [[t, a], [n, i]];
  }, E.step = function(m) {
    return arguments.length ? E.stepMajor(m).stepMinor(m) : E.stepMinor();
  }, E.stepMajor = function(m) {
    return arguments.length ? (f = +m[0], s = +m[1], E) : [f, s];
  }, E.stepMinor = function(m) {
    return arguments.length ? (l = +m[0], u = +m[1], E) : [l, u];
  }, E.precision = function(m) {
    return arguments.length ? (w = +m, h = y0(a, i, 90), g = M0(t, n, w), d = y0(c, o, 90), p = M0(r, e, w), E) : w;
  }, E.extentMajor([[-180, -90 + j], [180, 90 - j]]).extentMinor([[-180, -80 - j], [180, 80 + j]]);
}
function H2() {
  return Sa()();
}
function de(n, t) {
  var e = n[0] * W, r = n[1] * W, i = t[0] * W, a = t[1] * W, o = G(r), c = C(r), l = G(a), u = C(a), f = o * G(e), s = o * C(e), h = l * G(i), g = l * C(i), d = 2 * zn(vn(Ko(a - r) + o * l * Ko(i - e))), p = C(d), w = d ? function(E) {
    var x = C(E *= d) / p, m = C(d - E) / p, S = m * f + x * h, A = m * s + x * g, v = m * c + x * u;
    return [
      An(A, S) * an,
      An(v, vn(S * S + A * A)) * an
    ];
  } : function() {
    return [e * an, r * an];
  };
  return w.distance = d, w;
}
const pe = (n) => n;
var pi = new mn(), Ji = new mn(), sl, hl, Ki, na, rt = {
  point: ln,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: function() {
    rt.lineStart = j2, rt.lineEnd = V2;
  },
  polygonEnd: function() {
    rt.lineStart = rt.lineEnd = rt.point = ln, pi.add(nn(Ji)), Ji = new mn();
  },
  result: function() {
    var n = pi / 2;
    return pi = new mn(), n;
  }
};
function j2() {
  rt.point = W2;
}
function W2(n, t) {
  rt.point = gl, sl = Ki = n, hl = na = t;
}
function gl(n, t) {
  Ji.add(na * n - Ki * t), Ki = n, na = t;
}
function V2() {
  gl(sl, hl);
}
var Gt = 1 / 0, br = Gt, ve = -Gt, kr = ve, Pr = {
  point: U2,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: ln,
  polygonEnd: ln,
  result: function() {
    var n = [[Gt, br], [ve, kr]];
    return ve = kr = -(br = Gt = 1 / 0), n;
  }
};
function U2(n, t) {
  n < Gt && (Gt = n), n > ve && (ve = n), t < br && (br = t), t > kr && (kr = t);
}
var ta = 0, ea = 0, Qt = 0, Er = 0, xr = 0, $t = 0, ra = 0, ia = 0, Jt = 0, dl, pl, Un, Bn, qn = {
  point: Rt,
  lineStart: m0,
  lineEnd: S0,
  polygonStart: function() {
    qn.lineStart = Y2, qn.lineEnd = X2;
  },
  polygonEnd: function() {
    qn.point = Rt, qn.lineStart = m0, qn.lineEnd = S0;
  },
  result: function() {
    var n = Jt ? [ra / Jt, ia / Jt] : $t ? [Er / $t, xr / $t] : Qt ? [ta / Qt, ea / Qt] : [NaN, NaN];
    return ta = ea = Qt = Er = xr = $t = ra = ia = Jt = 0, n;
  }
};
function Rt(n, t) {
  ta += n, ea += t, ++Qt;
}
function m0() {
  qn.point = B2;
}
function B2(n, t) {
  qn.point = Z2, Rt(Un = n, Bn = t);
}
function Z2(n, t) {
  var e = n - Un, r = t - Bn, i = vn(e * e + r * r);
  Er += i * (Un + n) / 2, xr += i * (Bn + t) / 2, $t += i, Rt(Un = n, Bn = t);
}
function S0() {
  qn.point = Rt;
}
function Y2() {
  qn.point = Q2;
}
function X2() {
  vl(dl, pl);
}
function Q2(n, t) {
  qn.point = vl, Rt(dl = Un = n, pl = Bn = t);
}
function vl(n, t) {
  var e = n - Un, r = t - Bn, i = vn(e * e + r * r);
  Er += i * (Un + n) / 2, xr += i * (Bn + t) / 2, $t += i, i = Bn * n - Un * t, ra += i * (Un + n), ia += i * (Bn + t), Jt += i * 3, Rt(Un = n, Bn = t);
}
function wl(n) {
  this._context = n;
}
wl.prototype = {
  _radius: 4.5,
  pointRadius: function(n) {
    return this._radius = n, this;
  },
  polygonStart: function() {
    this._line = 0;
  },
  polygonEnd: function() {
    this._line = NaN;
  },
  lineStart: function() {
    this._point = 0;
  },
  lineEnd: function() {
    this._line === 0 && this._context.closePath(), this._point = NaN;
  },
  point: function(n, t) {
    switch (this._point) {
      case 0: {
        this._context.moveTo(n, t), this._point = 1;
        break;
      }
      case 1: {
        this._context.lineTo(n, t);
        break;
      }
      default: {
        this._context.moveTo(n + this._radius, t), this._context.arc(n, t, this._radius, 0, Rn);
        break;
      }
    }
  },
  result: ln
};
var aa = new mn(), vi, yl, Ml, Kt, ne, we = {
  point: ln,
  lineStart: function() {
    we.point = J2;
  },
  lineEnd: function() {
    vi && ml(yl, Ml), we.point = ln;
  },
  polygonStart: function() {
    vi = !0;
  },
  polygonEnd: function() {
    vi = null;
  },
  result: function() {
    var n = +aa;
    return aa = new mn(), n;
  }
};
function J2(n, t) {
  we.point = ml, yl = Kt = n, Ml = ne = t;
}
function ml(n, t) {
  Kt -= n, ne -= t, aa.add(vn(Kt * Kt + ne * ne)), Kt = n, ne = t;
}
let b0, Rr, k0, P0;
class E0 {
  constructor(t) {
    this._append = t == null ? Sl : K2(t), this._radius = 4.5, this._ = "";
  }
  pointRadius(t) {
    return this._radius = +t, this;
  }
  polygonStart() {
    this._line = 0;
  }
  polygonEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    this._line === 0 && (this._ += "Z"), this._point = NaN;
  }
  point(t, e) {
    switch (this._point) {
      case 0: {
        this._append`M${t},${e}`, this._point = 1;
        break;
      }
      case 1: {
        this._append`L${t},${e}`;
        break;
      }
      default: {
        if (this._append`M${t},${e}`, this._radius !== k0 || this._append !== Rr) {
          const r = this._radius, i = this._;
          this._ = "", this._append`m0,${r}a${r},${r} 0 1,1 0,${-2 * r}a${r},${r} 0 1,1 0,${2 * r}z`, k0 = r, Rr = this._append, P0 = this._, this._ = i;
        }
        this._ += P0;
        break;
      }
    }
  }
  result() {
    const t = this._;
    return this._ = "", t.length ? t : null;
  }
}
function Sl(n) {
  let t = 1;
  this._ += n[0];
  for (const e = n.length; t < e; ++t)
    this._ += arguments[t] + n[t];
}
function K2(n) {
  const t = Math.floor(n);
  if (!(t >= 0)) throw new RangeError(`invalid digits: ${n}`);
  if (t > 15) return Sl;
  if (t !== b0) {
    const e = 10 ** t;
    b0 = t, Rr = function(i) {
      let a = 1;
      this._ += i[0];
      for (const o = i.length; a < o; ++a)
        this._ += Math.round(arguments[a] * e) / e + i[a];
    };
  }
  return Rr;
}
function bl(n, t) {
  let e = 3, r = 4.5, i, a;
  function o(c) {
    return c && (typeof r == "function" && a.pointRadius(+r.apply(this, arguments)), $n(c, i(a))), a.result();
  }
  return o.area = function(c) {
    return $n(c, i(rt)), rt.result();
  }, o.measure = function(c) {
    return $n(c, i(we)), we.result();
  }, o.bounds = function(c) {
    return $n(c, i(Pr)), Pr.result();
  }, o.centroid = function(c) {
    return $n(c, i(qn)), qn.result();
  }, o.projection = function(c) {
    return arguments.length ? (i = c == null ? (n = null, pe) : (n = c).stream, o) : n;
  }, o.context = function(c) {
    return arguments.length ? (a = c == null ? (t = null, new E0(e)) : new wl(t = c), typeof r != "function" && a.pointRadius(r), o) : t;
  }, o.pointRadius = function(c) {
    return arguments.length ? (r = typeof c == "function" ? c : (a.pointRadius(+c), +c), o) : r;
  }, o.digits = function(c) {
    if (!arguments.length) return e;
    if (c == null) e = null;
    else {
      const l = Math.floor(c);
      if (!(l >= 0)) throw new RangeError(`invalid digits: ${c}`);
      e = l;
    }
    return t === null && (a = new E0(e)), o;
  }, o.projection(n).digits(e).context(t);
}
function nh(n) {
  return {
    stream: ke(n)
  };
}
function ke(n) {
  return function(t) {
    var e = new oa();
    for (var r in n) e[r] = n[r];
    return e.stream = t, e;
  };
}
function oa() {
}
oa.prototype = {
  constructor: oa,
  point: function(n, t) {
    this.stream.point(n, t);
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
function ba(n, t, e) {
  var r = n.clipExtent && n.clipExtent();
  return n.scale(150).translate([0, 0]), r != null && n.clipExtent(null), $n(e, n.stream(Pr)), t(Pr.result()), r != null && n.clipExtent(r), n;
}
function Hr(n, t, e) {
  return ba(n, function(r) {
    var i = t[1][0] - t[0][0], a = t[1][1] - t[0][1], o = Math.min(i / (r[1][0] - r[0][0]), a / (r[1][1] - r[0][1])), c = +t[0][0] + (i - o * (r[1][0] + r[0][0])) / 2, l = +t[0][1] + (a - o * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * o).translate([c, l]);
  }, e);
}
function ka(n, t, e) {
  return Hr(n, [[0, 0], t], e);
}
function Pa(n, t, e) {
  return ba(n, function(r) {
    var i = +t, a = i / (r[1][0] - r[0][0]), o = (i - a * (r[1][0] + r[0][0])) / 2, c = -a * r[0][1];
    n.scale(150 * a).translate([o, c]);
  }, e);
}
function Ea(n, t, e) {
  return ba(n, function(r) {
    var i = +t, a = i / (r[1][1] - r[0][1]), o = -a * r[0][0], c = (i - a * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * a).translate([o, c]);
  }, e);
}
var x0 = 16, th = G(30 * W);
function R0(n, t) {
  return +t ? rh(n, t) : eh(n);
}
function eh(n) {
  return ke({
    point: function(t, e) {
      t = n(t, e), this.stream.point(t[0], t[1]);
    }
  });
}
function rh(n, t) {
  function e(r, i, a, o, c, l, u, f, s, h, g, d, p, w) {
    var E = u - r, x = f - i, m = E * E + x * x;
    if (m > 4 * t && p--) {
      var S = o + h, A = c + g, v = l + d, M = vn(S * S + A * A + v * v), T = zn(v /= M), _ = nn(nn(v) - 1) < j || nn(a - s) < j ? (a + s) / 2 : An(A, S), H = n(_, T), $ = H[0], I = H[1], U = $ - r, F = I - i, N = x * U - E * F;
      (N * N / m > t || nn((E * U + x * F) / m - 0.5) > 0.3 || o * h + c * g + l * d < th) && (e(r, i, a, o, c, l, $, I, _, S /= M, A /= M, v, p, w), w.point($, I), e($, I, _, S, A, v, u, f, s, h, g, d, p, w));
    }
  }
  return function(r) {
    var i, a, o, c, l, u, f, s, h, g, d, p, w = {
      point: E,
      lineStart: x,
      lineEnd: S,
      polygonStart: function() {
        r.polygonStart(), w.lineStart = A;
      },
      polygonEnd: function() {
        r.polygonEnd(), w.lineStart = x;
      }
    };
    function E(T, _) {
      T = n(T, _), r.point(T[0], T[1]);
    }
    function x() {
      s = NaN, w.point = m, r.lineStart();
    }
    function m(T, _) {
      var H = Et([T, _]), $ = n(T, _);
      e(s, h, f, g, d, p, s = $[0], h = $[1], f = T, g = H[0], d = H[1], p = H[2], x0, r), r.point(s, h);
    }
    function S() {
      w.point = E, r.lineEnd();
    }
    function A() {
      x(), w.point = v, w.lineEnd = M;
    }
    function v(T, _) {
      m(i = T, _), a = s, o = h, c = g, l = d, u = p, w.point = m;
    }
    function M() {
      e(s, h, f, g, d, p, a, o, i, c, l, u, x0, r), w.lineEnd = S, S();
    }
    return w;
  };
}
var ih = ke({
  point: function(n, t) {
    this.stream.point(n * W, t * W);
  }
});
function ah(n) {
  return ke({
    point: function(t, e) {
      var r = n(t, e);
      return this.stream.point(r[0], r[1]);
    }
  });
}
function oh(n, t, e, r, i) {
  function a(o, c) {
    return o *= r, c *= i, [t + n * o, e - n * c];
  }
  return a.invert = function(o, c) {
    return [(o - t) / n * r, (e - c) / n * i];
  }, a;
}
function A0(n, t, e, r, i, a) {
  if (!a) return oh(n, t, e, r, i);
  var o = G(a), c = C(a), l = o * n, u = c * n, f = o / n, s = c / n, h = (c * e - o * t) / n, g = (c * t + o * e) / n;
  function d(p, w) {
    return p *= r, w *= i, [l * p - u * w + t, e - u * p - l * w];
  }
  return d.invert = function(p, w) {
    return [r * (f * p - s * w + h), i * (g - s * p - f * w)];
  }, d;
}
function q(n) {
  return gn(function() {
    return n;
  })();
}
function gn(n) {
  var t, e = 150, r = 480, i = 250, a = 0, o = 0, c = 0, l = 0, u = 0, f, s = 0, h = 1, g = 1, d = null, p = Zi, w = null, E, x, m, S = pe, A = 0.5, v, M, T, _, H;
  function $(N) {
    return T(N[0] * W, N[1] * W);
  }
  function I(N) {
    return N = T.invert(N[0], N[1]), N && [N[0] * an, N[1] * an];
  }
  $.stream = function(N) {
    return _ && H === N ? _ : _ = ih(ah(f)(p(v(S(H = N)))));
  }, $.preclip = function(N) {
    return arguments.length ? (p = N, d = void 0, F()) : p;
  }, $.postclip = function(N) {
    return arguments.length ? (S = N, w = E = x = m = null, F()) : S;
  }, $.clipAngle = function(N) {
    return arguments.length ? (p = +N ? ll(d = N * W) : (d = null, Zi), F()) : d * an;
  }, $.clipExtent = function(N) {
    return arguments.length ? (S = N == null ? (w = E = x = m = null, pe) : Or(w = +N[0][0], E = +N[0][1], x = +N[1][0], m = +N[1][1]), F()) : w == null ? null : [[w, E], [x, m]];
  }, $.scale = function(N) {
    return arguments.length ? (e = +N, U()) : e;
  }, $.translate = function(N) {
    return arguments.length ? (r = +N[0], i = +N[1], U()) : [r, i];
  }, $.center = function(N) {
    return arguments.length ? (a = N[0] % 360 * W, o = N[1] % 360 * W, U()) : [a * an, o * an];
  }, $.rotate = function(N) {
    return arguments.length ? (c = N[0] % 360 * W, l = N[1] % 360 * W, u = N.length > 2 ? N[2] % 360 * W : 0, U()) : [c * an, l * an, u * an];
  }, $.angle = function(N) {
    return arguments.length ? (s = N % 360 * W, U()) : s * an;
  }, $.reflectX = function(N) {
    return arguments.length ? (h = N ? -1 : 1, U()) : h < 0;
  }, $.reflectY = function(N) {
    return arguments.length ? (g = N ? -1 : 1, U()) : g < 0;
  }, $.precision = function(N) {
    return arguments.length ? (v = R0(M, A = N * N), F()) : vn(A);
  }, $.fitExtent = function(N, V) {
    return Hr($, N, V);
  }, $.fitSize = function(N, V) {
    return ka($, N, V);
  }, $.fitWidth = function(N, V) {
    return Pa($, N, V);
  }, $.fitHeight = function(N, V) {
    return Ea($, N, V);
  };
  function U() {
    var N = A0(e, 0, 0, h, g, s).apply(null, t(a, o)), V = A0(e, r - N[0], i - N[1], h, g, s);
    return f = ma(c, l, u), M = Ui(t, V), T = Ui(f, M), v = R0(M, A), F();
  }
  function F() {
    return _ = H = null, $;
  }
  return function() {
    return t = n.apply(this, arguments), $.invert = t.invert && I, U();
  };
}
function xa(n) {
  var t = 0, e = X / 3, r = gn(n), i = r(t, e);
  return i.parallels = function(a) {
    return arguments.length ? r(t = a[0] * W, e = a[1] * W) : [t * an, e * an];
  }, i;
}
function ch(n) {
  var t = G(n);
  function e(r, i) {
    return [r * t, C(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, zn(i * t)];
  }, e;
}
function kl(n, t) {
  var e = C(n), r = (e + C(t)) / 2;
  if (nn(r) < j) return ch(n);
  var i = 1 + e * (2 * r - e), a = vn(i) / r;
  function o(c, l) {
    var u = vn(i - 2 * r * C(l)) / r;
    return [u * C(c *= r), a - u * G(c)];
  }
  return o.invert = function(c, l) {
    var u = a - l, f = An(c, nn(u)) * Cn(u);
    return u * r < 0 && (f -= X * Cn(c) * Cn(u)), [f / r, zn((i - (c * c + u * u) * r * r) / (2 * r))];
  }, o;
}
function Ar() {
  return xa(kl).scale(155.424).center([0, 33.6442]);
}
function Pl() {
  return Ar().parallels([29.5, 45.5]).scale(1070).translate([480, 250]).rotate([96, 0]).center([-0.6, 38.7]);
}
function lh(n) {
  var t = n.length;
  return {
    point: function(e, r) {
      for (var i = -1; ++i < t; ) n[i].point(e, r);
    },
    sphere: function() {
      for (var e = -1; ++e < t; ) n[e].sphere();
    },
    lineStart: function() {
      for (var e = -1; ++e < t; ) n[e].lineStart();
    },
    lineEnd: function() {
      for (var e = -1; ++e < t; ) n[e].lineEnd();
    },
    polygonStart: function() {
      for (var e = -1; ++e < t; ) n[e].polygonStart();
    },
    polygonEnd: function() {
      for (var e = -1; ++e < t; ) n[e].polygonEnd();
    }
  };
}
function uh() {
  var n, t, e = Pl(), r, i = Ar().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), a, o = Ar().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), c, l, u = { point: function(h, g) {
    l = [h, g];
  } };
  function f(h) {
    var g = h[0], d = h[1];
    return l = null, r.point(g, d), l || (a.point(g, d), l) || (c.point(g, d), l);
  }
  f.invert = function(h) {
    var g = e.scale(), d = e.translate(), p = (h[0] - d[0]) / g, w = (h[1] - d[1]) / g;
    return (w >= 0.12 && w < 0.234 && p >= -0.425 && p < -0.214 ? i : w >= 0.166 && w < 0.234 && p >= -0.214 && p < -0.115 ? o : e).invert(h);
  }, f.stream = function(h) {
    return n && t === h ? n : n = lh([e.stream(t = h), i.stream(h), o.stream(h)]);
  }, f.precision = function(h) {
    return arguments.length ? (e.precision(h), i.precision(h), o.precision(h), s()) : e.precision();
  }, f.scale = function(h) {
    return arguments.length ? (e.scale(h), i.scale(h * 0.35), o.scale(h), f.translate(e.translate())) : e.scale();
  }, f.translate = function(h) {
    if (!arguments.length) return e.translate();
    var g = e.scale(), d = +h[0], p = +h[1];
    return r = e.translate(h).clipExtent([[d - 0.455 * g, p - 0.238 * g], [d + 0.455 * g, p + 0.238 * g]]).stream(u), a = i.translate([d - 0.307 * g, p + 0.201 * g]).clipExtent([[d - 0.425 * g + j, p + 0.12 * g + j], [d - 0.214 * g - j, p + 0.234 * g - j]]).stream(u), c = o.translate([d - 0.205 * g, p + 0.212 * g]).clipExtent([[d - 0.214 * g + j, p + 0.166 * g + j], [d - 0.115 * g - j, p + 0.234 * g - j]]).stream(u), s();
  }, f.fitExtent = function(h, g) {
    return Hr(f, h, g);
  }, f.fitSize = function(h, g) {
    return ka(f, h, g);
  }, f.fitWidth = function(h, g) {
    return Pa(f, h, g);
  }, f.fitHeight = function(h, g) {
    return Ea(f, h, g);
  };
  function s() {
    return n = t = null, f;
  }
  return f.scale(1070);
}
function El(n) {
  return function(t, e) {
    var r = G(t), i = G(e), a = n(r * i);
    return a === 1 / 0 ? [2, 0] : [
      a * i * C(t),
      a * C(e)
    ];
  };
}
function Pe(n) {
  return function(t, e) {
    var r = vn(t * t + e * e), i = n(r), a = C(i), o = G(i);
    return [
      An(t * a, r * o),
      zn(r && e * a / r)
    ];
  };
}
var Dt = El(function(n) {
  return vn(2 / (1 + n));
});
Dt.invert = Pe(function(n) {
  return 2 * zn(n / 2);
});
function fh() {
  return q(Dt).scale(124.75).clipAngle(180 - 1e-3);
}
var vt = El(function(n) {
  return (n = Vc(n)) && n / C(n);
});
vt.invert = Pe(function(n) {
  return n;
});
function sh() {
  return q(vt).scale(79.4188).clipAngle(180 - 1e-3);
}
function Ee(n, t) {
  return [n, lr(ya((sn + t) / 2))];
}
Ee.invert = function(n, t) {
  return [n, 2 * jt(Wc(t)) - sn];
};
function hh() {
  return xl(Ee).scale(961 / Rn);
}
function xl(n) {
  var t = q(n), e = t.center, r = t.scale, i = t.translate, a = t.clipExtent, o = null, c, l, u;
  t.scale = function(s) {
    return arguments.length ? (r(s), f()) : r();
  }, t.translate = function(s) {
    return arguments.length ? (i(s), f()) : i();
  }, t.center = function(s) {
    return arguments.length ? (e(s), f()) : e();
  }, t.clipExtent = function(s) {
    return arguments.length ? (s == null ? o = c = l = u = null : (o = +s[0][0], c = +s[0][1], l = +s[1][0], u = +s[1][1]), f()) : o == null ? null : [[o, c], [l, u]];
  };
  function f() {
    var s = X * r(), h = t(Ct(t.rotate()).invert([0, 0]));
    return a(o == null ? [[h[0] - s, h[1] - s], [h[0] + s, h[1] + s]] : n === Ee ? [[Math.max(h[0] - s, o), c], [Math.min(h[0] + s, l), u]] : [[o, Math.max(h[1] - s, c)], [l, Math.min(h[1] + s, u)]]);
  }
  return f();
}
function Ce(n) {
  return ya((sn + n) / 2);
}
function Rl(n, t) {
  var e = G(n), r = n === t ? C(n) : lr(e / G(t)) / lr(Ce(t) / Ce(n)), i = e * hi(Ce(n), r) / r;
  if (!r) return Ee;
  function a(o, c) {
    i > 0 ? c < -sn + j && (c = -sn + j) : c > sn - j && (c = sn - j);
    var l = i / hi(Ce(c), r);
    return [l * C(r * o), i - l * G(r * o)];
  }
  return a.invert = function(o, c) {
    var l = i - c, u = Cn(r) * vn(o * o + l * l), f = An(o, nn(l)) * Cn(l);
    return l * r < 0 && (f -= X * Cn(o) * Cn(l)), [f / r, 2 * jt(hi(i / u, 1 / r)) - sn];
  }, a;
}
function gh() {
  return xa(Rl).scale(109.5).parallels([30, 30]);
}
function ye(n, t) {
  return [n, t];
}
ye.invert = ye;
function Al() {
  return q(ye).scale(152.63);
}
function zl(n, t) {
  var e = G(n), r = n === t ? C(n) : (e - G(t)) / (t - n), i = e / r + n;
  if (nn(r) < j) return ye;
  function a(o, c) {
    var l = i - c, u = r * o;
    return [l * C(u), i - l * G(u)];
  }
  return a.invert = function(o, c) {
    var l = i - c, u = An(o, nn(l)) * Cn(l);
    return l * r < 0 && (u -= X * Cn(o) * Cn(l)), [u / r, i - Cn(r) * vn(o * o + l * l)];
  }, a;
}
function dh() {
  return xa(zl).scale(131.154).center([0, 13.9389]);
}
var re = 1.340264, ie = -0.081106, ae = 893e-6, oe = 3796e-6, zr = vn(3) / 2, ph = 12;
function Ra(n, t) {
  var e = zn(zr * C(t)), r = e * e, i = r * r * r;
  return [
    n * G(e) / (zr * (re + 3 * ie * r + i * (7 * ae + 9 * oe * r))),
    e * (re + ie * r + i * (ae + oe * r))
  ];
}
Ra.invert = function(n, t) {
  for (var e = t, r = e * e, i = r * r * r, a = 0, o, c, l; a < ph && (c = e * (re + ie * r + i * (ae + oe * r)) - t, l = re + 3 * ie * r + i * (7 * ae + 9 * oe * r), e -= o = c / l, r = e * e, i = r * r * r, !(nn(o) < he)); ++a)
    ;
  return [
    zr * n * (re + 3 * ie * r + i * (7 * ae + 9 * oe * r)) / G(e),
    zn(C(e) / zr)
  ];
};
function vh() {
  return q(Ra).scale(177.158);
}
function Me(n, t) {
  var e = G(t), r = G(n) * e;
  return [e * C(n) / r, C(t) / r];
}
Me.invert = Pe(jt);
function Aa() {
  return q(Me).scale(144.049).clipAngle(60);
}
function wh() {
  var n = 1, t = 0, e = 0, r = 1, i = 1, a = 0, o, c, l = null, u, f, s, h = 1, g = 1, d = ke({
    point: function(S, A) {
      var v = m([S, A]);
      this.stream.point(v[0], v[1]);
    }
  }), p = pe, w, E;
  function x() {
    return h = n * r, g = n * i, w = E = null, m;
  }
  function m(S) {
    var A = S[0] * h, v = S[1] * g;
    if (a) {
      var M = v * o - A * c;
      A = A * o + v * c, v = M;
    }
    return [A + t, v + e];
  }
  return m.invert = function(S) {
    var A = S[0] - t, v = S[1] - e;
    if (a) {
      var M = v * o + A * c;
      A = A * o - v * c, v = M;
    }
    return [A / h, v / g];
  }, m.stream = function(S) {
    return w && E === S ? w : w = d(p(E = S));
  }, m.postclip = function(S) {
    return arguments.length ? (p = S, l = u = f = s = null, x()) : p;
  }, m.clipExtent = function(S) {
    return arguments.length ? (p = S == null ? (l = u = f = s = null, pe) : Or(l = +S[0][0], u = +S[0][1], f = +S[1][0], s = +S[1][1]), x()) : l == null ? null : [[l, u], [f, s]];
  }, m.scale = function(S) {
    return arguments.length ? (n = +S, x()) : n;
  }, m.translate = function(S) {
    return arguments.length ? (t = +S[0], e = +S[1], x()) : [t, e];
  }, m.angle = function(S) {
    return arguments.length ? (a = S % 360 * W, c = C(a), o = G(a), x()) : a * an;
  }, m.reflectX = function(S) {
    return arguments.length ? (r = S ? -1 : 1, x()) : r < 0;
  }, m.reflectY = function(S) {
    return arguments.length ? (i = S ? -1 : 1, x()) : i < 0;
  }, m.fitExtent = function(S, A) {
    return Hr(m, S, A);
  }, m.fitSize = function(S, A) {
    return ka(m, S, A);
  }, m.fitWidth = function(S, A) {
    return Pa(m, S, A);
  }, m.fitHeight = function(S, A) {
    return Ea(m, S, A);
  }, m;
}
function za(n, t) {
  var e = t * t, r = e * e;
  return [
    n * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))),
    t * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))
  ];
}
za.invert = function(n, t) {
  var e = t, r = 25, i;
  do {
    var a = e * e, o = a * a;
    e -= i = (e * (1.007226 + a * (0.015085 + o * (-0.044475 + 0.028874 * a - 5916e-6 * o))) - t) / (1.007226 + a * (0.015085 * 3 + o * (-0.044475 * 7 + 0.028874 * 9 * a - 5916e-6 * 11 * o)));
  } while (nn(i) > j && --r > 0);
  return [
    n / (0.8707 + (a = e * e) * (-0.131979 + a * (-0.013791 + a * a * a * (3971e-6 - 1529e-6 * a)))),
    e
  ];
};
function Nl() {
  return q(za).scale(175.295);
}
function Na(n, t) {
  return [G(t) * C(n), C(t)];
}
Na.invert = Pe(zn);
function $l() {
  return q(Na).scale(249.5).clipAngle(90 + j);
}
function $a(n, t) {
  var e = G(t), r = 1 + G(n) * e;
  return [e * C(n) / r, C(t) / r];
}
$a.invert = Pe(function(n) {
  return 2 * jt(n);
});
function yh() {
  return q($a).scale(250).clipAngle(142);
}
function Ta(n, t) {
  return [lr(ya((sn + t) / 2)), -n];
}
Ta.invert = function(n, t) {
  return [-t, 2 * jt(Wc(n)) - sn];
};
function Mh() {
  var n = xl(Ta), t = n.center, e = n.rotate;
  return n.center = function(r) {
    return arguments.length ? t([-r[1], r[0]]) : (r = t(), [r[1], -r[0]]);
  }, n.rotate = function(r) {
    return arguments.length ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]).scale(159.155);
}
const mh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAlbers: Pl,
  geoAlbersUsa: uh,
  geoArea: M2,
  geoAzimuthalEqualArea: fh,
  geoAzimuthalEqualAreaRaw: Dt,
  geoAzimuthalEquidistant: sh,
  geoAzimuthalEquidistantRaw: vt,
  geoBounds: Kc,
  geoCentroid: Wt,
  geoCircle: ge,
  geoClipAntimeridian: Zi,
  geoClipCircle: ll,
  geoClipExtent: I2,
  geoClipRectangle: Or,
  geoConicConformal: gh,
  geoConicConformalRaw: Rl,
  geoConicEqualArea: Ar,
  geoConicEqualAreaRaw: kl,
  geoConicEquidistant: dh,
  geoConicEquidistantRaw: zl,
  geoContains: O2,
  geoDistance: xt,
  geoEqualEarth: vh,
  geoEqualEarthRaw: Ra,
  geoEquirectangular: Al,
  geoEquirectangularRaw: ye,
  geoGnomonic: Aa,
  geoGnomonicRaw: Me,
  geoGraticule: Sa,
  geoGraticule10: H2,
  geoIdentity: wh,
  geoInterpolate: de,
  geoLength: ul,
  geoMercator: hh,
  geoMercatorRaw: Ee,
  geoNaturalEarth1: Nl,
  geoNaturalEarth1Raw: za,
  geoOrthographic: $l,
  geoOrthographicRaw: Na,
  geoPath: bl,
  geoProjection: q,
  geoProjectionMutator: gn,
  geoRotation: Ct,
  geoStereographic: yh,
  geoStereographicRaw: $a,
  geoStream: $n,
  geoTransform: nh,
  geoTransverseMercator: Mh,
  geoTransverseMercatorRaw: Ta
}, Symbol.toStringTag, { value: "Module" }));
function ut(n) {
  return typeof n == "function" ? n : () => n;
}
const Tl = function() {
  let n = ut("circle"), t = ut(64), e = ut(Math.PI), r = ut(""), i = null;
  const a = {
    circle: function(c) {
      const u = Math.sqrt(t()) / 2;
      return c.arc(i[0], i[1], u, 0, 2 * Math.PI), c.closePath(), u;
    },
    square: function(c) {
      const u = Math.sqrt(t()) / 1.7;
      return c.moveTo(i[0] - u, i[1] - u), c.lineTo(i[0] + u, i[1] - u), c.lineTo(i[0] + u, i[1] + u), c.lineTo(i[0] - u, i[1] + u), c.closePath(), u;
    },
    diamond: function(c) {
      const u = Math.sqrt(t()) / 1.5;
      return c.moveTo(i[0], i[1] - u), c.lineTo(i[0] + u, i[1]), c.lineTo(i[0], i[1] + u), c.lineTo(i[0] - u, i[1]), c.closePath(), u;
    },
    triangle: function(c) {
      const u = Math.sqrt(t()) / Math.sqrt(3);
      return c.moveTo(i[0], i[1] - u), c.lineTo(i[0] + u, i[1] + u), c.lineTo(i[0] - u, i[1] + u), c.closePath(), u;
    },
    ellipse: function(c) {
      const u = Math.sqrt(t()) / 2;
      return c.save(), c.translate(i[0], i[1]), c.scale(1.6, 0.8), c.beginPath(), c.arc(0, 0, u, 0, 2 * Math.PI), c.closePath(), c.restore(), u;
    },
    marker: function(c) {
      const u = Math.sqrt(t()) / 2;
      return c.moveTo(i[0], i[1] - u), c.lineTo(i[0], i[1] + u), c.moveTo(i[0] - u, i[1]), c.lineTo(i[0] + u, i[1]), c.closePath(), u;
    },
    "cross-circle": function(c) {
      const l = Math.sqrt(t()), u = l / 2;
      return c.moveTo(i[0], i[1] - l), c.lineTo(i[0], i[1] + l), c.moveTo(i[0] - l, i[1]), c.lineTo(i[0] + l, i[1]), c.stroke(), c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], u, 0, 2 * Math.PI), c.closePath(), u;
    },
    "stroke-circle": function(c) {
      const l = Math.sqrt(t()), u = l / 2;
      return c.moveTo(i[0], i[1] - l), c.lineTo(i[0], i[1] + l), c.stroke(), c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], u, 0, 2 * Math.PI), c.closePath(), u;
    },
    crescent: function(c) {
      const u = Math.sqrt(t()) / 2, f = e(), s = 0.5 * (1 - Math.cos(f)), h = 1.6 * Math.abs(s - 0.5) + 0.01, g = f > Math.PI, d = Math.abs(s) > 0.5 ? g : !g, p = c.fillStyle, w = s < 0.157 ? "#669" : "#557";
      return c.save(), c.fillStyle = w, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], u, 0, 2 * Math.PI), c.closePath(), c.fill(), c.fillStyle = p, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], u, -Math.PI / 2, Math.PI / 2, g), c.scale(h, 1), c.arc(i[0] / h, i[1], u, Math.PI / 2, -Math.PI / 2, d), c.closePath(), c.fill(), c.restore(), u;
    }
  }, o = function(c) {
    a[n()](c);
  };
  return o.type = function(c) {
    return arguments.length ? (n = ut(c), o) : n;
  }, o.size = function(c) {
    return arguments.length ? (t = ut(c), o) : t;
  }, o.age = function(c) {
    return arguments.length ? (e = ut(c), o) : e;
  }, o.text = function(c) {
    return arguments.length ? (r = ut(c), o) : r;
  }, o.position = function(c) {
    if (arguments.length)
      return i = c, o;
  }, o;
}, wi = Math.PI / 180;
function Sh(n, t, e, r) {
  var i = (e - n) * wi, a = t * wi, o = r * wi, c = Math.sin(i), l = Math.cos(i), u = Math.sin(a), f = Math.cos(a), s = Math.sin(o), h = Math.cos(o), g = h * c, d = f * s - u * h * l;
  return Math.atan2(Math.sqrt(g * g + d * d), u * s + f * h * l);
}
function Jn(n, t, e, r) {
  return Sh(n, t, e, r) > Math.PI / 2 ? 0 : 1;
}
function wt(n, t) {
  n.ctx.fillStyle = t.fill || null, n.ctx.strokeStyle = t.stroke || null, n.ctx.lineWidth = t.width || null, n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font || null, "dash" in t ? n.ctx.setLineDash(t.dash) : n.ctx.setLineDash([]), n.ctx.beginPath();
}
function ot(n, t) {
  n.ctx.fillStyle = t.fill, n.ctx.textAlign = t.align || "left", n.ctx.textBaseline = t.baseline || "bottom", n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font;
}
function Ll(n, t, e) {
  t = t || 1, n.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[t - 1] : e.fill, n.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[t - 1] : e.stroke, n.ctx.lineWidth = Array.isArray(e.width) ? e.width[t - 1] : e.width, n.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[t - 1] : e.opacity, n.ctx.font = Array.isArray(e.font) ? e.font[t - 1] : e.font, "dash" in e ? n.ctx.setLineDash(e.dash) : n.ctx.setLineDash([]), n.ctx.textAlign = e.align || "left", n.ctx.textBaseline = e.baseline || "bottom", n.ctx.beginPath();
}
function bh(n, t, e) {
  var r, i, a, o, c = 1.36, l = 1.885;
  if (t > l) {
    n.ctx.fillStyle = "transparent", n.ctx.globalAlpha = 0;
    return;
  }
  t <= c ? (i = "#daf1fa", a = "#93d7f0", o = "#57c0e8", r = -(c - t) / 10) : (r = (t - c) / (l - c), i = ci("#daf1fa", "#e8c866")(r), a = ci("#93c7d0", "#ff854a")(r), o = ci("#57b0c8", "#6caae2")(r));
  var u = n.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  u.addColorStop(0, i), u.addColorStop(0.2 + 0.4 * r, a), u.addColorStop(1, o), n.ctx.fillStyle = u, n.ctx.globalAlpha = 0.9 * (1 - kh(r, 1.4));
}
function kh(n, t) {
  return (Math.pow(Math.E, n * t) - 1) / (Math.pow(Math.E, t) - 1);
}
function z0(n, t, e) {
  return t.mag === 999 && Math.sqrt(parseInt(t.dim)) > e || t.mag !== 999 && t.mag <= e;
}
function Ph(n, t, e) {
  const r = xh(n, t) || 9, i = Eh(n, t.type);
  return Tl().type(i).size(r).position(e)(n.ctx), Math.sqrt(r) / 2;
}
function Eh(n, t) {
  return !t || !(t in n.config.dsos.symbols) ? "circle" : n.config.dsos.symbols[t].shape;
}
function xh(n, t) {
  return !t.mag || t.mag === 999 ? Math.pow(parseInt(t.dim) * n.drawParams.dsobase * n.drawParams.adapt / 7, 0.5) : Math.pow(2 * n.drawParams.dsobase * n.drawParams.adapt - t.mag, n.drawParams.dsoexp);
}
function Rh(n, t) {
  const e = n.config.dsos.namesType, r = t.id, i = t.properties;
  return e === "desig" || !(r in n.dataLoader.data.dsonames) ? i.desig : e in n.dataLoader.data.dsonames[r] ? n.dataLoader.data.dsonames[r][e] : i.desig;
}
function Ah(n, t) {
  const e = n.dataLoader.data.starnames[t];
  return e ? e[n.config.stars.designationType] : "";
}
function zh(n, t) {
  const e = n.config.stars.propernameType, r = n.dataLoader.data.starnames[t];
  return r ? e in r ? r[e] : r : "";
}
function Nh(n, t) {
  if (t.mag === null) return 0.1;
  var e = n.config.stars.size * n.drawParams.adapt * Math.exp(n.config.stars.exponent * (t.mag + 2));
  return Math.max(e, 0.1);
}
function $h(n, t = 0.6) {
  n = n.replace(/^#/, ""), n.length === 3 && (n = n.split("").map((f) => f + f).join(""));
  let e = 255 - parseInt(n.substring(0, 2), 16), r = 255 - parseInt(n.substring(2, 4), 16), i = 255 - parseInt(n.substring(4, 6), 16);
  const a = (f, s, h) => {
    f /= 255, s /= 255, h /= 255;
    const g = Math.max(f, s, h), d = Math.min(f, s, h);
    let [p, w, E] = [(g + d) / 2, (g + d) / 2, (g + d) / 2];
    if (g === d)
      p = w = 0;
    else {
      const x = g - d;
      switch (w = E > 0.5 ? x / (2 - g - d) : x / (g + d), g) {
        case f:
          p = (s - h) / x + (s < h ? 6 : 0);
          break;
        case s:
          p = (h - f) / x + 2;
          break;
        case h:
          p = (f - s) / x + 4;
          break;
      }
      p /= 6;
    }
    return [p * 360, w, E];
  }, o = (f, s, h) => {
    let g, d, p;
    if (f /= 360, s === 0)
      g = d = p = h;
    else {
      const w = (m, S, A) => (A < 0 && (A += 1), A > 1 && (A -= 1), A < 0.16666666666666666 ? m + (S - m) * 6 * A : A < 0.5 ? S : A < 0.6666666666666666 ? m + (S - m) * (0.6666666666666666 - A) * 6 : m), E = h < 0.5 ? h * (1 + s) : h + s - h * s, x = 2 * h - E;
      g = w(x, E, f + 1 / 3), d = w(x, E, f), p = w(x, E, f - 1 / 3);
    }
    return [
      Math.round(g * 255),
      Math.round(d * 255),
      Math.round(p * 255)
    ];
  };
  let [c, l, u] = a(e, r, i);
  return u < t && (u = t), [e, r, i] = o(c, l, u), "#" + [e, r, i].map((f) => f.toString(16).padStart(2, "0")).join("");
}
function Th(n, t) {
  var e = t.bv;
  return !n.config.stars.colors || isNaN(e) ? n.config.stars.style.fill : $h(Of(e));
}
function Lh(n, t) {
  return t.properties[n.config.constellations.namesType] || "";
}
function Ih(n, t) {
  var e = t.mag;
  if (e === null) return 2;
  var r = 4 * n.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function Dh(n, t) {
  const e = Math.round(n.drawParams.adapt * parseFloat(t.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return t.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function N0(n, t, e) {
  let r = e.split(""), i = "center", a = "middle";
  for (let o = r.length - 1; o >= 0; o--)
    switch (r[o]) {
      case "N":
        a = "bottom";
        break;
      case "S":
        a = "top";
        break;
      case "E":
        i = "left", t[0] += 2;
        break;
      case "W":
        i = "right", t[0] -= 2;
        break;
    }
  return n.ctx.textAlign = i, n.ctx.textBaseline = a, t;
}
function $0(n, t, e) {
  if (!t)
    return [];
  Array.isArray(t) || (t = [t]);
  let r = [];
  for (var i = 0; i < t.length; i++)
    switch (t[i]) {
      case "center":
        n === "lat" ? r = r.concat(ft(n, e.center[0], "N", e.transform)) : r = r.concat(ft(n, e.center[1], "S", e.transform));
        break;
      case "outline":
        n === "lon" ? (r = r.concat(ft(n, e.center[1] - 89.99, "S", e.transform)), r = r.concat(ft(n, e.center[1] + 89.99, "N", e.transform))) : (r = r.concat(ft(n, e.center[0] - 179.99, "E", e.transform)), r = r.concat(ft(n, e.center[0] + 179.99, "W", e.transform)));
        break;
      default:
        if (Number.isFinite(t[i])) {
          n === "lat" ? r = r.concat(ft(n, t[i], "N", e.transform)) : r = r.concat(ft(n, t[i], "S", e.transform));
          break;
        }
    }
  return _h(r);
}
function _h(n) {
  let t = [];
  for (let e = 0; e < n.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = n[e].value, r.properties.orientation = n[e].orientation, r.geometry.coordinates = n[e].coordinates, t.push(r);
  }
  return t;
}
function ft(n, t, e, r) {
  var i, a, o, c, l, u = n, f = [], s = t;
  r === "equatorial" && u === "lon" && (u = "ra"), u === "ra" ? (i = 0, a = 23, o = 1) : u === "lon" ? (i = 0, a = 350, o = 10) : (i = -80, a = 80, o = 10);
  for (var h = i; h <= a; h += o) {
    var g = e;
    u === "lat" ? (l = [s, h], c = h.toString() + "°", h < 0 ? g += "S" : g += "N") : u === "ra" ? (l = [h * 15, s], c = h.toString() + "ʰ") : (l = [h, s], c = h.toString() + "°"), f.push({ coordinates: l, value: c, orientation: g });
  }
  return f;
}
function qh(n, t, e) {
  if (!n.dataLoader.origin)
    return;
  var r = n.dataLoader.origin(e).spherical();
  let i;
  return n.container.selectAll(".planet").each(function(a) {
    (t === a.id() || t === a.id) && (i = a(e).equatorial(r));
  }), i;
}
function Il(n, t) {
  n.ctx.save();
  const e = n.mapGeoProjection.rotate();
  n.mapGeoProjection.rotate([0, 0, 0]), wt(n, n.config.background), n.container.selectAll(n.parentElement + " .outline").attr("d", n.map), t ? (n.ctx.globalAlpha = 1, n.ctx.stroke()) : n.ctx.fill(), n.mapGeoProjection.rotate(e), n.ctx.restore();
}
function Nr(n) {
  Il(n, !0);
}
function T0(n) {
  Il(n, !1);
}
function Ch(n) {
  var t, e;
  (t = n.ctx) == null || t.save();
  for (let r in n.config.lines)
    n.config.lines[r].show && (wt(n, n.config.lines[r]), n.container.selectAll(n.parentElement + " ." + r).attr("d", n.map), n.ctx.stroke());
  (e = n.ctx) == null || e.restore();
}
function L0(n) {
  var i, a;
  (i = n.ctx) == null || i.save();
  const t = n.projection.clip, [e, r] = n.config.center;
  "lon" in n.config.lines.graticule && (ot(n, n.config.lines.graticule.lon), n.container.selectAll(n.parentElement + " .graticule_lon").each(function(o) {
    const c = o.properties, [l, u] = o.geometry.coordinates;
    if (t && Jn(e, r, l, u)) {
      const f = n.mapGeoProjection(o.geometry.coordinates);
      N0(n, f, c.orientation), n.ctx.fillText(c.value, f[0], f[1]);
    }
  })), "lat" in n.config.lines.graticule && (ot(n, n.config.lines.graticule.lat), n.container.selectAll(n.parentElement + " .graticule_lat").each(function(o) {
    const c = o.properties, [l, u] = o.geometry.coordinates;
    if (t && Jn(e, r, l, u)) {
      var f = n.mapGeoProjection(o.geometry.coordinates);
      N0(n, f, c.orientation), n.ctx.fillText(c.value, f[0], f[1]);
    }
  })), (a = n.ctx) == null || a.restore();
}
function Fh(n) {
  var e, r;
  (e = n.ctx) == null || e.save();
  const t = n.config.mw.style;
  n.container.selectAll(n.parentElement + " .mw").each(function(i) {
    wt(n, t), n.map(i), n.ctx.fill();
  }), n.config.transform !== "supergalactic" && n.config.background.opacity > 0.95 && n.container.selectAll(n.parentElement + " .mwbg").each(function(i) {
    wt(n, n.config.background), n.map(i), n.ctx.fill();
  }), (r = n.ctx) == null || r.restore();
}
function Gh(n) {
  var t, e;
  (t = n.ctx) == null || t.save(), n.container.selectAll(n.parentElement + " .boundaryline").each(function(r) {
    wt(n, n.config.constellations.boundStyle), n.map(r), n.ctx.stroke();
  }), n.ctx.setLineDash([]), (e = n.ctx) == null || e.restore(), Nr(n);
}
function Oh(n) {
  var t, e;
  (t = n.ctx) == null || t.save(), n.container.selectAll(n.parentElement + " .constline").each(function(r) {
    const i = r.properties;
    Ll(n, i.rank, n.config.constellations.lineStyle), n.map(r), n.ctx.stroke();
  }), (e = n.ctx) == null || e.restore(), Nr(n);
}
function Hh(n) {
  var i;
  ot(n, n.config.constellations.nameStyle);
  const t = n.projection.clip, [e, r] = n.config.center;
  n.container.selectAll(n.parentElement + " .constname").each(function(a) {
    const o = a.properties, [c, l] = a.geometry.coordinates;
    if (t && Jn(e, r, c, l)) {
      Ll(n, o.rank, n.config.constellations.nameStyle);
      var u = n.mapGeoProjection(a.geometry.coordinates);
      n.ctx.fillText(Lh(n, a), u[0], u[1]);
    }
  }), (i = n.ctx) == null || i.restore();
}
function jh(n) {
  var a, o;
  (a = n.ctx) == null || a.save(), wt(n, n.config.stars.style);
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.stars || [];
  for (const c of i) {
    const l = c.properties, [u, f] = c.geometry.coordinates;
    if (!(t && l.mag <= n.config.stars.limit && Jn(e, r, u, f)))
      continue;
    const s = n.mapGeoProjection(c.geometry.coordinates), h = Nh(n, l);
    n.ctx.fillStyle = Th(n, l), n.ctx.beginPath(), n.ctx.arc(s[0], s[1], h, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill(), n.dataLoader.data.starnames && (n.config.stars.designation && l.mag <= n.config.stars.designationLimit * n.drawParams.adapt && (ot(n, n.config.stars.designationStyle), n.ctx.fillText(Ah(n, c.id), s[0] + h, s[1])), n.config.stars.propername && l.mag <= n.config.stars.propernameLimit * n.drawParams.adapt && (ot(n, n.config.stars.propernameStyle), n.ctx.fillText(zh(n, c.id), s[0] - h, s[1])));
  }
  (o = n.ctx) == null || o.restore();
}
function Wh(n) {
  var a, o;
  (a = n.ctx) == null || a.save();
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.dsos || [];
  for (const c of i) {
    const l = c.properties, [u, f] = c.geometry.coordinates;
    if (!(t && z0(n, l, n.config.dsos.limit) && Jn(e, r, u, f)))
      continue;
    const s = n.mapGeoProjection(c.geometry.coordinates), h = l.type;
    wt(n, n.config.dsos.colors ? n.config.dsos.symbols[h] : n.config.dsos.style);
    const g = Ph(n, l, s);
    "stroke" in n.config.dsos.symbols[h] ? n.ctx.stroke() : n.ctx.fill(), n.config.dsos.names && z0(n, l, n.config.dsos.nameLimit * n.drawParams.adapt) && (ot(n, n.config.dsos.nameStyle), n.config.dsos.colors && (n.ctx.fillStyle = n.config.dsos.symbols[h].fill), n.ctx.fillText(Rh(n, c), s[0] + g, s[1] - g));
  }
  (o = n.ctx) == null || o.restore();
}
function Vh(n) {
  var o, c;
  const t = n.date, e = n.dataLoader.origin(t).spherical(), r = n.projection.clip, [i, a] = n.config.center;
  (o = n.ctx) == null || o.save(), n.container.selectAll(n.parentElement + " .planet").each(function(l) {
    const u = l.id();
    let f = 12 * n.drawParams.adapt;
    const s = l(t).equatorial(e), h = pt("Point", s.ephemeris.pos, n.config.transform), g = Tl();
    if (r && Jn(i, a, h[0], h[1])) {
      const p = n.mapGeoProjection(h), w = n.config.planets.symbols[u];
      if (n.config.planets.symbolType === "letter" ? (ot(n, n.config.planets.symbolStyle), n.ctx.fillStyle = w.fill, n.ctx.fillText(w.letter, p[0], p[1])) : u === "lun" ? ("size" in w && Number.isFinite(w.size) && (f = w.size * n.drawParams.adapt), n.ctx.fillStyle = w.fill, g.type("crescent").size(f * f).age(s.ephemeris.age).position(p)(n.ctx)) : n.config.planets.symbolType === "disk" ? (f = "size" in w && Number.isFinite(w.size) ? w.size * n.drawParams.adapt : Ih(n, s.ephemeris), n.ctx.fillStyle = w.fill, g.type("circle").size(f * f).position(p)(n.ctx), n.ctx.fill()) : n.config.planets.symbolType === "symbol" && (ot(n, n.config.planets.symbolStyle), n.ctx.font = Dh(n, n.config.planets.symbolStyle.font), n.ctx.fillStyle = w.fill, n.ctx.fillText(w[n.config.planets.symbolType], p[0], p[1])), n.config.planets.names) {
        var d = s[n.config.planets.namesType];
        ot(n, n.config.planets.nameStyle), n.ctx.fillStyle = w.fill, n.ctx.fillText(d, p[0] - f / 2, p[1] + f / 2);
      }
    }
  }), (c = n.ctx) == null || c.restore();
}
function Uh(n) {
  if (n.date && n.location && n.drawComponents.horizon) {
    const t = o2(or(n.date, n.location, n.config.transform));
    n.drawComponents.horizon.center(t), n.ctx.save(), wt(n, n.config.horizon), n.container.selectAll(n.parentElement + " .horizon").datum(n.drawComponents.horizon()).attr("d", n.map), n.ctx.fill(), n.config.horizon.stroke && n.ctx.stroke(), n.ctx.restore();
  }
}
function Bh(n) {
  if (n.date && n.location && n.drawComponents.daylight) {
    var t = qh(n, "sol", n.date);
    if (t) {
      let e = or(n.date, n.location, n.config.transform), r = t.ephemeris.pos, i = xt(e, r), a = n.mapGeoProjection(r);
      n.drawComponents.daylight.center(r), n.ctx.save(), bh(n, i, a), n.container.selectAll(n.parentElement + " .daylight").datum(n.drawComponents.daylight()).attr("d", n.map), n.ctx.fill(), n.ctx.fillStyle = "#fff";
      const o = n.projection.clip, [c, l] = n.config.center;
      o && Jn(c, l, r[0], r[1]) && (n.ctx.beginPath(), n.ctx.arc(a[0], a[1], 6, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill()), n.ctx.restore();
    }
  }
}
function Dl(n) {
  const t = n.mapGeoProjection.rotate();
  n.config.center = [-t[0], -t[1], t[2]];
  const e = n.setup.container.w, r = n.setup.zoom.level, i = n.projection.scale * e / 1024 * r;
  n.drawParams = {
    adapt: n.config.adaptable ? Math.sqrt(n.mapGeoProjection.scale() / i) : 1,
    starbase: n.config.stars.size,
    starexp: n.config.stars.exponent,
    dsobase: n.config.dsos.size || n.config.stars.size,
    dsoexp: n.config.dsos.exponent || n.config.stars.exponent
  };
}
function Zh(n) {
  var t;
  (t = n.ctx) == null || t.clearRect(0, 0, n.setup.canvas.w, n.setup.canvas.h);
}
async function yi(n) {
  if (Dl(n), n.ready || (_l(n), ql(n)), n.config.mw.show) {
    const t = await n.dataLoader.fetchData("mw"), e = tt(n.config.transform, t);
    Xh(n, e);
  } else
    u2(n);
  if (n.config.lines.graticule.show ? Cl(n) : c2(n), l2(n), Yh(n), n.config.constellations.bounds) {
    const t = await n.dataLoader.fetchData("constellations.borders"), e = tt(n.config.transform, t);
    Jh(n, e);
  } else
    s2(n);
  if (n.config.constellations.lines) {
    const t = await n.dataLoader.fetchData("constellations.lines"), e = tt(n.config.transform, t);
    Kh(n, e);
  } else
    h2(n);
  if (n.config.constellations.names) {
    const t = await n.dataLoader.fetchData("constellations"), e = tt(n.config.transform, t);
    Qh(n, e);
  } else
    f2(n);
  if (n.config.stars.show) {
    const t = await n.dataLoader.fetchData(n.config.stars.data), e = tt(n.config.transform, t);
    ng(n, e), await n.dataLoader.fetchData("starnames");
  } else
    g2(n);
  if (n.config.dsos.show) {
    const t = await n.dataLoader.fetchData("dsos.bright"), e = tt(n.config.transform, t);
    tg(n, e), await n.dataLoader.fetchData("dsonames");
  } else
    d2(n);
  if (p2(n), n.dataLoader.origin = Y1(), n.config.planets.show) {
    const t = await n.dataLoader.fetchData("planets"), e = tt(n.config.transform, t), r = Z1(e, n.config);
    eg(n, r);
  }
}
function _l(n) {
  const t = n.config.transform === "equatorial" ? [15, 10] : [10, 10];
  n.drawComponents.graticule = Sa().stepMinor(t), n.container.selectAll(n.parentElement + " .outline").empty() && n.container.append("path").datum(n.drawComponents.graticule.outline()).attr("class", "outline");
}
function ql(n) {
  n.container.selectAll(n.parentElement + " .horizon").empty() && (n.drawComponents.horizon = ge().radius(90), n.container.append("path").datum(n.drawComponents.horizon()).attr("class", "horizon")), n.container.selectAll(n.parentElement + " .daylight").empty() && (n.drawComponents.daylight = ge().radius(179.9), n.container.append("path").datum(n.drawComponents.daylight()).attr("class", "daylight"));
}
function Cl(n) {
  n.container.selectAll(n.parentElement + " .graticule").empty() && Object.keys(n.config.lines).includes("graticule") && n.config.lines.graticule.show && (n.container.append("path").datum(n.drawComponents.graticule).attr("class", "graticule"), "lon" in n.config.lines.graticule && n.config.lines.graticule.lon.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lon").data($0("lon", n.config.lines.graticule.lon.pos, n.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in n.config.lines.graticule && n.config.lines.graticule.lat.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lat").data($0("lat", n.config.lines.graticule.lat.pos, n.config)).enter().append("path").attr("class", "graticule_lat"));
}
function Yh(n) {
  for (let t in n.config.lines)
    t !== "graticule" && n.container.selectAll(n.parentElement + " ." + t).empty() && n.container.append("path").datum(ge().radius(90).center(pt("Point", Q1[t], n.config.transform))()).attr("class", t);
}
function Xh(n, t) {
  if (n.container.selectAll(n.parentElement + " .mw").empty() && n.container.selectAll(n.parentElement + " .mway").data(t.features).enter().append("path").attr("class", "mw"), n.container.selectAll(n.parentElement + " .mwbg").empty()) {
    const e = B1(t);
    n.container.selectAll(n.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function Qh(n, t) {
  n.container.selectAll(n.parentElement + " .constname").empty() && n.container.selectAll(n.parentElement + " .constnames").data(t.features).enter().append("text").attr("class", "constname");
}
function Jh(n, t) {
  n.container.selectAll(n.parentElement + " .boundaryline").empty() && n.container.selectAll(n.parentElement + " .bounds").data(t.features).enter().append("path").attr("class", "boundaryline");
}
function Kh(n, t) {
  n.container.selectAll(n.parentElement + " .lines").empty() && n.container.selectAll(n.parentElement + " .lines").data(t.features).enter().append("path").attr("class", "constline");
}
function ng(n, t) {
  n.drawComponents.stars = t.features;
}
function tg(n, t) {
  n.drawComponents.dsos = t.features;
}
function eg(n, t) {
  n.container.selectAll(n.parentElement + " .planet").empty() && n.container.selectAll(n.parentElement + " .planets").data(t).enter().append("path").attr("class", "planet");
}
function Fl(n, t, e, r) {
  n.container.selectAll(n.parentElement + " ." + e).empty() && n.container.selectAll(n.parentElement + " " + t).data(r.features).enter().append("path").attr("class", e);
}
const Gl = function(n, t, e, r, i, a, o = {}) {
  n.save(), n.strokeStyle = "black", n.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * a && (a = r / 2), i < 2 * a && (a = i / 2);
  for (const c of Object.keys(o))
    n[c] = o[c];
  n.beginPath(), n.moveTo(t + a, e), o.skipCorner === "top-right" ? n.lineTo(t + r, e) : n.arcTo(t + r, e, t + r, e + i, a), n.arcTo(t + r, e + i, t, e + i, a), n.arcTo(t, e + i, t, e, a), n.arcTo(t, e, t + r, e, a), n.closePath(), n.fill(), n.stroke(), n.restore();
}, Ol = function(n, t, e, r, i = {}) {
  n.save(), n.textAlign = "center";
  for (const a of Object.keys(i))
    n[a] = i[a];
  n.fillText(r, t, e), n.restore();
};
function rg(n) {
  var l, u;
  Wn(n, ["custompoints"]);
  const t = tt(n.config.transform, n.customData.points || []);
  Fl(n, ".cpoints", "custompoints", t);
  const e = { fillStyle: "transparent", lineWidth: 1, strokeStyle: "red" }, r = { fillStyle: "rgba(255, 255, 255, 0.7)", opacity: 0.5, strokeStyle: "lightgray" }, i = {
    textAlign: "center",
    fillStyle: "black",
    font: "15px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif"
  }, a = n.projection.clip, [o, c] = n.config.center;
  (l = n.ctx) == null || l.save(), n.container.selectAll(n.parentElement + " .custompoints").each(function(f) {
    const [s, h] = f.geometry.coordinates;
    if (a && Jn(o, c, s, h)) {
      const g = f.properties, d = { ...e, ...g.style };
      for (const m of Object.keys(d))
        n.ctx[m] = d[m];
      const p = n.mapGeoProjection(f.geometry.coordinates), w = g.dim || 6;
      n.ctx.beginPath(), n.ctx.arc(p[0], p[1], w, 0, 2 * Math.PI), n.ctx.stroke(), n.ctx.closePath(), n.ctx.fill(), n.ctx.beginPath(), n.ctx.moveTo(p[0], p[1] + w), n.ctx.lineTo(p[0], p[1] - w), n.ctx.moveTo(p[0] - w, p[1]), n.ctx.lineTo(p[0] + w, p[1]), n.ctx.stroke();
      const [E, x] = [n.ctx.measureText(g.name).width, 20];
      Gl(n.ctx, p[0] - E / 2, p[1] - w * 3 - 10, E, x, 3, r), Ol(n.ctx, p[0], p[1] + x - 19 - w * 3, g.name, i);
    }
  }), (u = n.ctx) == null || u.restore();
}
function ig(n) {
  var c, l;
  Wn(n, ["customlines"]);
  const t = tt(n.config.transform, n.customData.lines || []);
  Fl(n, ".clines", "customlines", t);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { textAlign: "center", fillStyle: "black" };
  (c = n.ctx) == null || c.save();
  const i = n.projection.clip, [a, o] = n.config.center;
  n.container.selectAll(n.parentElement + " .customlines").each(function(u) {
    n.ctx.beginPath();
    const f = u.properties, s = { ...e, ...f.style };
    for (const p of Object.keys(s))
      n.ctx[p] = s[p];
    u.geometry.coordinates.forEach((p) => {
      p.forEach((w, E) => {
        const [x, m] = w;
        if (i && Jn(a, o, x, m)) {
          const S = n.mapGeoProjection(w);
          E === 0 ? n.ctx.moveTo(S[0], S[1]) : n.ctx.lineTo(S[0], S[1]);
        }
      });
    }), n.ctx.stroke();
    const g = { ...e, ...f.style };
    for (const p of Object.keys(g))
      n.ctx[p] = g[p];
    const d = -12;
    f.labels.forEach((p) => {
      const [w, E] = p.coordinates;
      if (i && Jn(a, o, w, E)) {
        const x = n.mapGeoProjection(p.coordinates);
        n.ctx.beginPath(), n.ctx.moveTo(x[0], x[1]), n.ctx.lineTo(x[0] + d, x[1]), n.ctx.stroke();
        const [m, S] = [n.ctx.measureText(p.text).width + 4, 14];
        Gl(n.ctx, x[0] - m - 10 + d, x[1] - 10, m + 8, S, 3, { strokeStyle: "white" }), Ol(n.ctx, x[0] - m / 2 - 4 + d, x[1] + S - 14, p.text, r);
      }
    });
  }), (l = n.ctx) == null || l.restore();
}
var Fe = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function ag(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function og(n) {
  var t = typeof n;
  return n != null && (t == "object" || t == "function");
}
var Hl = og, cg = typeof Fe == "object" && Fe && Fe.Object === Object && Fe, lg = cg, ug = lg, fg = typeof self == "object" && self && self.Object === Object && self, sg = ug || fg || Function("return this")(), jl = sg, hg = jl, gg = function() {
  return hg.Date.now();
}, dg = gg, pg = /\s/;
function vg(n) {
  for (var t = n.length; t-- && pg.test(n.charAt(t)); )
    ;
  return t;
}
var wg = vg, yg = wg, Mg = /^\s+/;
function mg(n) {
  return n && n.slice(0, yg(n) + 1).replace(Mg, "");
}
var Sg = mg, bg = jl, kg = bg.Symbol, Wl = kg, I0 = Wl, Vl = Object.prototype, Pg = Vl.hasOwnProperty, Eg = Vl.toString, Zt = I0 ? I0.toStringTag : void 0;
function xg(n) {
  var t = Pg.call(n, Zt), e = n[Zt];
  try {
    n[Zt] = void 0;
    var r = !0;
  } catch {
  }
  var i = Eg.call(n);
  return r && (t ? n[Zt] = e : delete n[Zt]), i;
}
var Rg = xg, Ag = Object.prototype, zg = Ag.toString;
function Ng(n) {
  return zg.call(n);
}
var $g = Ng, D0 = Wl, Tg = Rg, Lg = $g, Ig = "[object Null]", Dg = "[object Undefined]", _0 = D0 ? D0.toStringTag : void 0;
function _g(n) {
  return n == null ? n === void 0 ? Dg : Ig : _0 && _0 in Object(n) ? Tg(n) : Lg(n);
}
var qg = _g;
function Cg(n) {
  return n != null && typeof n == "object";
}
var Fg = Cg, Gg = qg, Og = Fg, Hg = "[object Symbol]";
function jg(n) {
  return typeof n == "symbol" || Og(n) && Gg(n) == Hg;
}
var Wg = jg, Vg = Sg, q0 = Hl, Ug = Wg, C0 = NaN, Bg = /^[-+]0x[0-9a-f]+$/i, Zg = /^0b[01]+$/i, Yg = /^0o[0-7]+$/i, Xg = parseInt;
function Qg(n) {
  if (typeof n == "number")
    return n;
  if (Ug(n))
    return C0;
  if (q0(n)) {
    var t = typeof n.valueOf == "function" ? n.valueOf() : n;
    n = q0(t) ? t + "" : t;
  }
  if (typeof n != "string")
    return n === 0 ? n : +n;
  n = Vg(n);
  var e = Zg.test(n);
  return e || Yg.test(n) ? Xg(n.slice(2), e ? 2 : 8) : Bg.test(n) ? C0 : +n;
}
var Jg = Qg, Kg = Hl, Mi = dg, F0 = Jg, n3 = "Expected a function", t3 = Math.max, e3 = Math.min;
function r3(n, t, e) {
  var r, i, a, o, c, l, u = 0, f = !1, s = !1, h = !0;
  if (typeof n != "function")
    throw new TypeError(n3);
  t = F0(t) || 0, Kg(e) && (f = !!e.leading, s = "maxWait" in e, a = s ? t3(F0(e.maxWait) || 0, t) : a, h = "trailing" in e ? !!e.trailing : h);
  function g(v) {
    var M = r, T = i;
    return r = i = void 0, u = v, o = n.apply(T, M), o;
  }
  function d(v) {
    return u = v, c = setTimeout(E, t), f ? g(v) : o;
  }
  function p(v) {
    var M = v - l, T = v - u, _ = t - M;
    return s ? e3(_, a - T) : _;
  }
  function w(v) {
    var M = v - l, T = v - u;
    return l === void 0 || M >= t || M < 0 || s && T >= a;
  }
  function E() {
    var v = Mi();
    if (w(v))
      return x(v);
    c = setTimeout(E, p(v));
  }
  function x(v) {
    return c = void 0, h && r ? g(v) : (r = i = void 0, o);
  }
  function m() {
    c !== void 0 && clearTimeout(c), u = 0, r = l = i = c = void 0;
  }
  function S() {
    return c === void 0 ? o : x(Mi());
  }
  function A() {
    var v = Mi(), M = w(v);
    if (r = arguments, i = this, l = v, M) {
      if (c === void 0)
        return d(l);
      if (s)
        return clearTimeout(c), c = setTimeout(E, t), g(l);
    }
    return c === void 0 && (c = setTimeout(E, t)), o;
  }
  return A.cancel = m, A.flush = S, A;
}
var i3 = r3;
const a3 = /* @__PURE__ */ ag(i3);
var z = Math.abs, un = Math.atan, Q = Math.atan2, k = Math.cos, Kn = Math.exp, Ot = Math.floor, hn = Math.log, at = Math.max, xn = Math.min, me = Math.pow, $r = Math.round, B = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, b = Math.sin, Z = Math.tan, L = 1e-6, zt = 1e-12, P = Math.PI, D = P / 2, Tn = P / 4, _n = Math.SQRT1_2, tn = R(2), Gn = R(P), On = P * 2, K = 180 / P, Y = P / 180;
function o3(n) {
  return n ? n / Math.sin(n) : 1;
}
function O(n) {
  return n > 1 ? D : n < -1 ? -D : Math.asin(n);
}
function pn(n) {
  return n > 1 ? 0 : n < -1 ? P : Math.acos(n);
}
function R(n) {
  return n > 0 ? Math.sqrt(n) : 0;
}
function c3(n) {
  return n = Kn(2 * n), (n - 1) / (n + 1);
}
function La(n) {
  return (Kn(n) - Kn(-n)) / 2;
}
function Ul(n) {
  return (Kn(n) + Kn(-n)) / 2;
}
function l3(n) {
  return hn(n + R(n * n + 1));
}
function u3(n) {
  return hn(n + R(n * n - 1));
}
function Bl(n) {
  var t = Z(n / 2), e = 2 * hn(k(n / 2)) / (t * t);
  function r(i, a) {
    var o = k(i), c = k(a), l = b(a), u = c * o, f = -((1 - u ? hn((1 + u) / 2) / (1 - u) : -0.5) + e / (1 + u));
    return [f * c * b(i), f * l];
  }
  return r.invert = function(i, a) {
    var o = R(i * i + a * a), c = -n / 2, l = 50, u;
    if (!o) return [0, 0];
    do {
      var f = c / 2, s = k(f), h = b(f), g = h / s, d = -hn(z(s));
      c -= u = (2 / g * d - e * g - o) / (-d / (h * h) + 1 - e / (2 * s * s)) * (s < 0 ? 0.7 : 1);
    } while (z(u) > L && --l > 0);
    var p = b(c);
    return [Q(i * p, o * k(c)), O(a * p / o)];
  }, r;
}
function f3() {
  var n = D, t = gn(Bl), e = t(n);
  return e.radius = function(r) {
    return arguments.length ? t(n = r * Y) : n * K;
  }, e.scale(179.976).clipAngle(147);
}
function jr(n, t) {
  var e = k(t), r = o3(pn(e * k(n /= 2)));
  return [2 * e * b(n) * r, b(t) * r];
}
jr.invert = function(n, t) {
  if (!(n * n + 4 * t * t > P * P + L)) {
    var e = n, r = t, i = 25;
    do {
      var a = b(e), o = b(e / 2), c = k(e / 2), l = b(r), u = k(r), f = b(2 * r), s = l * l, h = u * u, g = o * o, d = 1 - h * c * c, p = d ? pn(u * c) * R(w = 1 / d) : w = 0, w, E = 2 * p * u * o - n, x = p * l - t, m = w * (h * g + p * u * c * s), S = w * (0.5 * a * f - p * 2 * l * o), A = w * 0.25 * (f * o - p * l * h * a), v = w * (s * c + p * g * u), M = S * A - v * m;
      if (!M) break;
      var T = (x * S - E * v) / M, _ = (E * A - x * m) / M;
      e -= T, r -= _;
    } while ((z(T) > L || z(_) > L) && --i > 0);
    return [e, r];
  }
};
function s3() {
  return q(jr).scale(152.63);
}
function Zl(n) {
  var t = b(n), e = k(n), r = n >= 0 ? 1 : -1, i = Z(r * n), a = (1 + t - e) / 2;
  function o(c, l) {
    var u = k(l), f = k(c /= 2);
    return [
      (1 + u) * b(c),
      (r * l > -Q(f, i) - 1e-3 ? 0 : -r * 10) + a + b(l) * e - (1 + u) * t * f
      // TODO D3 core should allow null or [NaN, NaN] to be returned.
    ];
  }
  return o.invert = function(c, l) {
    var u = 0, f = 0, s = 50;
    do {
      var h = k(u), g = b(u), d = k(f), p = b(f), w = 1 + d, E = w * g - c, x = a + p * e - w * t * h - l, m = w * h / 2, S = -g * p, A = t * w * g / 2, v = e * d + t * h * p, M = S * A - v * m, T = (x * S - E * v) / M / 2, _ = (E * A - x * m) / M;
      z(_) > 2 && (_ /= 2), u -= T, f -= _;
    } while ((z(T) > L || z(_) > L) && --s > 0);
    return r * f > -Q(k(u), i) - 1e-3 ? [u * 2, f] : null;
  }, o;
}
function h3() {
  var n = 20 * Y, t = n >= 0 ? 1 : -1, e = Z(t * n), r = gn(Zl), i = r(n), a = i.stream;
  return i.parallel = function(o) {
    return arguments.length ? (e = Z((t = (n = o * Y) >= 0 ? 1 : -1) * n), r(n)) : n * K;
  }, i.stream = function(o) {
    var c = i.rotate(), l = a(o), u = (i.rotate([0, 0]), a(o)), f = i.precision();
    return i.rotate(c), l.sphere = function() {
      u.polygonStart(), u.lineStart();
      for (var s = t * -180; t * s < 180; s += t * 90)
        u.point(s, t * 90);
      if (n) for (; t * (s -= 3 * t * f) >= -180; )
        u.point(s, t * -Q(k(s * Y / 2), e) * K);
      u.lineEnd(), u.polygonEnd();
    }, l;
  }, i.scale(218.695).center([0, 28.0974]);
}
function Wr(n, t) {
  var e = Z(t / 2), r = R(1 - e * e), i = 1 + r * k(n /= 2), a = b(n) * r / i, o = e / i, c = a * a, l = o * o;
  return [
    4 / 3 * a * (3 + c - 3 * l),
    4 / 3 * o * (3 + 3 * c - l)
  ];
}
Wr.invert = function(n, t) {
  if (n *= 3 / 8, t *= 3 / 8, !n && z(t) > 1) return null;
  var e = n * n, r = t * t, i = 1 + e + r, a = R((i - R(i * i - 4 * t * t)) / 2), o = O(a) / 3, c = a ? u3(z(t / a)) / 3 : l3(z(n)) / 3, l = k(o), u = Ul(c), f = u * u - l * l;
  return [
    B(n) * 2 * Q(La(c) * l, 0.25 - f),
    B(t) * 2 * Q(u * b(o), 0.25 + f)
  ];
};
function g3() {
  return q(Wr).scale(66.1603);
}
var mi = R(8), d3 = hn(1 + tn);
function Ia(n, t) {
  var e = z(t);
  return e < Tn ? [n, hn(Z(Tn + t / 2))] : [n * k(e) * (2 * tn - 1 / b(e)), B(t) * (2 * tn * (e - Tn) - hn(Z(e / 2)))];
}
Ia.invert = function(n, t) {
  if ((a = z(t)) < d3) return [n, 2 * un(Kn(t)) - D];
  var e = Tn, r = 25, i, a;
  do {
    var o = k(e / 2), c = Z(e / 2);
    e -= i = (mi * (e - Tn) - hn(c) - a) / (mi - o * o / (2 * c));
  } while (z(i) > zt && --r > 0);
  return [n / (k(e) * (mi - 1 / b(e))), B(t) * e];
};
function p3() {
  return q(Ia).scale(112.314);
}
function Yl(n) {
  var t = 2 * P / n;
  function e(r, i) {
    var a = vt(r, i);
    if (z(r) > D) {
      var o = Q(a[1], a[0]), c = R(a[0] * a[0] + a[1] * a[1]), l = t * $r((o - D) / t) + D, u = Q(b(o -= l), 2 - k(o));
      o = l + O(P / c * b(u)) - u, a[0] = c * k(o), a[1] = c * b(o);
    }
    return a;
  }
  return e.invert = function(r, i) {
    var a = R(r * r + i * i);
    if (a > D) {
      var o = Q(i, r), c = t * $r((o - D) / t) + D, l = o > c ? -1 : 1, u = a * k(c - o), f = 1 / Z(l * pn((u - P) / R(P * (P - 2 * u) + a * a)));
      o = c + 2 * un((f + l * R(f * f - 3)) / 3), r = a * k(o), i = a * b(o);
    }
    return vt.invert(r, i);
  }, e;
}
function v3() {
  var n = 5, t = gn(Yl), e = t(n), r = e.stream, i = 0.01, a = -k(i * Y), o = b(i * Y);
  return e.lobes = function(c) {
    return arguments.length ? t(n = +c) : n;
  }, e.stream = function(c) {
    var l = e.rotate(), u = r(c), f = (e.rotate([0, 0]), r(c));
    return e.rotate(l), u.sphere = function() {
      f.polygonStart(), f.lineStart();
      for (var s = 0, h = 360 / n, g = 2 * P / n, d = 90 - 180 / n, p = D; s < n; ++s, d -= h, p -= g)
        f.point(Q(o * k(p), a) * K, O(o * b(p)) * K), d < -90 ? (f.point(-90, -180 - d - i), f.point(-90, -180 - d + i)) : (f.point(90, d + i), f.point(90, d - i));
      f.lineEnd(), f.polygonEnd();
    }, u;
  }, e.scale(87.8076).center([0, 17.1875]).clipAngle(180 - 1e-3);
}
function Vr(n, t) {
  if (arguments.length < 2 && (t = n), t === 1) return Dt;
  if (t === 1 / 0) return Xl;
  function e(r, i) {
    var a = Dt(r / t, i);
    return a[0] *= n, a;
  }
  return e.invert = function(r, i) {
    var a = Dt.invert(r / n, i);
    return a[0] *= t, a;
  }, e;
}
function Xl(n, t) {
  return [
    n * k(t) / k(t /= 2),
    2 * b(t)
  ];
}
Xl.invert = function(n, t) {
  var e = 2 * O(t / 2);
  return [
    n * k(e / 2) / k(e),
    e
  ];
};
function w3() {
  var n = 2, t = gn(Vr), e = t(n);
  return e.coefficient = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(169.529);
}
function Tr(n, t, e) {
  var r = 100, i, a, o;
  e = e === void 0 ? 0 : +e, t = +t;
  do
    a = n(e), o = n(e + L), a === o && (o = a + L), e -= i = -1 * L * (a - t) / (a - o);
  while (r-- > 0 && z(i) > L);
  return r < 0 ? NaN : e;
}
function Da(n, t, e) {
  return t === void 0 && (t = 40), e === void 0 && (e = zt), function(r, i, a, o) {
    var c, l, u;
    a = a === void 0 ? 0 : +a, o = o === void 0 ? 0 : +o;
    for (var f = 0; f < t; f++) {
      var s = n(a, o), h = s[0] - r, g = s[1] - i;
      if (z(h) < e && z(g) < e) break;
      var d = h * h + g * g;
      if (d > c) {
        a -= l /= 2, o -= u /= 2;
        continue;
      }
      c = d;
      var p = (a > 0 ? -1 : 1) * e, w = (o > 0 ? -1 : 1) * e, E = n(a + p, o), x = n(a, o + w), m = (E[0] - s[0]) / p, S = (E[1] - s[1]) / p, A = (x[0] - s[0]) / w, v = (x[1] - s[1]) / w, M = v * m - S * A, T = (z(M) < 0.5 ? 0.5 : 1) / M;
      if (l = (g * A - h * v) * T, u = (h * S - g * m) * T, a += l, o += u, z(l) < e && z(u) < e) break;
    }
    return [a, o];
  };
}
function Ql() {
  var n = Vr(1.68, 2), t = 1.4, e = 12;
  function r(i, a) {
    if (i + a < -t) {
      var o = (i - a + 1.6) * (i + a + t) / 8;
      i += o, a -= 0.8 * o * b(a + P / 2);
    }
    var c = n(i, a), l = (1 - k(i * a)) / e;
    return c[1] < 0 && (c[0] *= 1 + l), c[1] > 0 && (c[1] *= 1 + l / 1.5 * c[0] * c[0]), c;
  }
  return r.invert = Da(r), r;
}
function y3() {
  return q(Ql()).rotate([-16.5, -42]).scale(176.57).center([7.93, 0.09]);
}
function Jl(n, t) {
  var e = n * b(t), r = 30, i;
  do
    t -= i = (t + b(t) - e) / (1 + k(t));
  while (z(i) > L && --r > 0);
  return t / 2;
}
function _a(n, t, e) {
  function r(i, a) {
    return [n * i * k(a = Jl(e, a)), t * b(a)];
  }
  return r.invert = function(i, a) {
    return a = O(a / t), [i / (n * k(a)), O((2 * a + b(2 * a)) / e)];
  }, r;
}
var yt = _a(tn / D, tn, P);
function M3() {
  return q(yt).scale(169.529);
}
var Lr = 2.00276, Kl = 1.11072;
function Ur(n, t) {
  var e = Jl(P, t);
  return [Lr * n / (1 / k(t) + Kl / k(e)), (t + tn * b(e)) / Lr];
}
Ur.invert = function(n, t) {
  var e = Lr * t, r = t < 0 ? -Tn : Tn, i = 25, a, o;
  do
    o = e - tn * b(r), r -= a = (b(2 * r) + 2 * r - P * b(o)) / (2 * k(2 * r) + 2 + P * k(o) * tn * k(r));
  while (z(a) > L && --i > 0);
  return o = e - tn * b(r), [n * (1 / k(o) + Kl / k(r)) / Lr, o];
};
function m3() {
  return q(Ur).scale(160.857);
}
function Vt(n) {
  var t = 0, e = gn(n), r = e(t);
  return r.parallel = function(i) {
    return arguments.length ? e(t = i * Y) : t * K;
  }, r;
}
function lt(n, t) {
  return [n * k(t), t];
}
lt.invert = function(n, t) {
  return [n / k(t), t];
};
function S3() {
  return q(lt).scale(152.63);
}
function nu(n) {
  if (!n) return lt;
  var t = 1 / Z(n);
  function e(r, i) {
    var a = t + n - i, o = a && r * k(i) / a;
    return [a * b(o), t - a * k(o)];
  }
  return e.invert = function(r, i) {
    var a = R(r * r + (i = t - i) * i), o = t + n - a;
    return [a / k(o) * Q(r, i), o];
  }, e;
}
function b3() {
  return Vt(nu).scale(123.082).center([0, 26.1441]).parallel(45);
}
function tu(n) {
  function t(e, r) {
    var i = D - r, a = i && e * n * b(i) / i;
    return [i * b(a) / n, D - i * k(a)];
  }
  return t.invert = function(e, r) {
    var i = e * n, a = D - r, o = R(i * i + a * a), c = Q(i, a);
    return [(o ? o / b(o) : 1) * c / n, D - o];
  }, t;
}
function k3() {
  var n = 0.5, t = gn(tu), e = t(n);
  return e.fraction = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(158.837);
}
var eu = _a(1, 4 / P, P);
function P3() {
  return q(eu).scale(152.63);
}
function G0(n, t, e, r, i, a) {
  var o = k(a), c;
  if (z(n) > 1 || z(a) > 1)
    c = pn(e * i + t * r * o);
  else {
    var l = b(n / 2), u = b(a / 2);
    c = 2 * O(R(l * l + t * r * u * u));
  }
  return z(c) > L ? [c, Q(r * b(a), t * i - e * r * o)] : [0, 0];
}
function Si(n, t, e) {
  return pn((n * n + t * t - e * e) / (2 * n * t));
}
function E3(n) {
  return n - 2 * P * Ot((n + P) / (2 * P));
}
function ru(n, t, e) {
  for (var r = [
    [n[0], n[1], b(n[1]), k(n[1])],
    [t[0], t[1], b(t[1]), k(t[1])],
    [e[0], e[1], b(e[1]), k(e[1])]
  ], i = r[2], a, o = 0; o < 3; ++o, i = a)
    a = r[o], i.v = G0(a[1] - i[1], i[3], i[2], a[3], a[2], a[0] - i[0]), i.point = [0, 0];
  var c = Si(r[0].v[0], r[2].v[0], r[1].v[0]), l = Si(r[0].v[0], r[1].v[0], r[2].v[0]), u = P - c;
  r[2].point[1] = 0, r[0].point[0] = -(r[1].point[0] = r[0].v[0] / 2);
  var f = [
    r[2].point[0] = r[0].point[0] + r[2].v[0] * k(c),
    2 * (r[0].point[1] = r[1].point[1] = r[2].v[0] * b(c))
  ];
  function s(h, g) {
    var d = b(g), p = k(g), w = new Array(3), E;
    for (E = 0; E < 3; ++E) {
      var x = r[E];
      if (w[E] = G0(g - x[1], x[3], x[2], p, d, h - x[0]), !w[E][0]) return x.point;
      w[E][1] = E3(w[E][1] - x.v[1]);
    }
    var m = f.slice();
    for (E = 0; E < 3; ++E) {
      var S = E == 2 ? 0 : E + 1, A = Si(r[E].v[0], w[E][0], w[S][0]);
      w[E][1] < 0 && (A = -A), E ? E == 1 ? (A = l - A, m[0] -= w[E][0] * k(A), m[1] -= w[E][0] * b(A)) : (A = u - A, m[0] += w[E][0] * k(A), m[1] += w[E][0] * b(A)) : (m[0] += w[E][0] * k(A), m[1] -= w[E][0] * b(A));
    }
    return m[0] /= 3, m[1] /= 3, m;
  }
  return s;
}
function bi(n) {
  return n[0] *= Y, n[1] *= Y, n;
}
function x3() {
  return iu([0, 22], [45, 22], [22.5, -22]).scale(380).center([22.5, 2]);
}
function iu(n, t, e) {
  var r = Wt({ type: "MultiPoint", coordinates: [n, t, e] }), i = [-r[0], -r[1]], a = Ct(i), o = ru(bi(a(n)), bi(a(t)), bi(a(e)));
  o.invert = Da(o);
  var c = q(o).rotate(i), l = c.center;
  return delete c.rotate, c.center = function(u) {
    return arguments.length ? l(a(u)) : a.invert(l());
  }, c.clipAngle(90);
}
function Zn(n, t) {
  var e = R(1 - b(t));
  return [2 / Gn * n * e, Gn * (1 - e)];
}
Zn.invert = function(n, t) {
  var e = (e = t / Gn - 1) * e;
  return [e > 0 ? n * R(P / e) / 2 : 0, O(1 - e)];
};
function R3() {
  return q(Zn).scale(95.6464).center([0, 30]);
}
function au(n) {
  var t = Z(n);
  function e(r, i) {
    return [r, (r ? r / b(r) : 1) * (b(i) * k(r) - t * k(i))];
  }
  return e.invert = t ? function(r, i) {
    r && (i *= b(r) / r);
    var a = k(r);
    return [r, 2 * Q(R(a * a + t * t - i * i) - a, t - i)];
  } : function(r, i) {
    return [r, O(r ? i * Z(r) / r : i)];
  }, e;
}
function A3() {
  return Vt(au).scale(249.828).clipAngle(90);
}
var Ir = R(3);
function qa(n, t) {
  return [Ir * n * (2 * k(2 * t / 3) - 1) / Gn, Ir * Gn * b(t / 3)];
}
qa.invert = function(n, t) {
  var e = 3 * O(t / (Ir * Gn));
  return [Gn * n / (Ir * (2 * k(2 * e / 3) - 1)), e];
};
function z3() {
  return q(qa).scale(156.19);
}
function Ca(n) {
  var t = k(n);
  function e(r, i) {
    return [r * t, b(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, O(i * t)];
  }, e;
}
function N3() {
  return Vt(Ca).parallel(38.58).scale(195.044);
}
function ou(n) {
  var t = k(n);
  function e(r, i) {
    return [r * t, (1 + t) * Z(i / 2)];
  }
  return e.invert = function(r, i) {
    return [r / t, un(i / (1 + t)) * 2];
  }, e;
}
function $3() {
  return Vt(ou).scale(124.75);
}
function Fa(n, t) {
  var e = R(8 / (3 * P));
  return [
    e * n * (1 - z(t) / P),
    e * t
  ];
}
Fa.invert = function(n, t) {
  var e = R(8 / (3 * P)), r = t / e;
  return [
    n / (e * (1 - z(r) / P)),
    r
  ];
};
function T3() {
  return q(Fa).scale(165.664);
}
function Ga(n, t) {
  var e = R(4 - 3 * b(z(t)));
  return [
    2 / R(6 * P) * n * e,
    B(t) * R(2 * P / 3) * (2 - e)
  ];
}
Ga.invert = function(n, t) {
  var e = 2 - z(t) / R(2 * P / 3);
  return [
    n * R(6 * P) / (2 * e),
    B(t) * O((4 - e * e) / 3)
  ];
};
function L3() {
  return q(Ga).scale(165.664);
}
function Oa(n, t) {
  var e = R(P * (4 + P));
  return [
    2 / e * n * (1 + R(1 - 4 * t * t / (P * P))),
    4 / e * t
  ];
}
Oa.invert = function(n, t) {
  var e = R(P * (4 + P)) / 2;
  return [
    n * e / (1 + R(1 - t * t * (4 + P) / (4 * P))),
    t * e / 2
  ];
};
function I3() {
  return q(Oa).scale(180.739);
}
function Ha(n, t) {
  var e = (2 + D) * b(t);
  t /= 2;
  for (var r = 0, i = 1 / 0; r < 10 && z(i) > L; r++) {
    var a = k(t);
    t -= i = (t + b(t) * (a + 2) - e) / (2 * a * (1 + a));
  }
  return [
    2 / R(P * (4 + P)) * n * (1 + k(t)),
    2 * R(P / (4 + P)) * b(t)
  ];
}
Ha.invert = function(n, t) {
  var e = t * R((4 + P) / P) / 2, r = O(e), i = k(r);
  return [
    n / (2 / R(P * (4 + P)) * (1 + i)),
    O((r + e * (i + 2)) / (2 + D))
  ];
};
function D3() {
  return q(Ha).scale(180.739);
}
function ja(n, t) {
  return [
    n * (1 + k(t)) / R(2 + P),
    2 * t / R(2 + P)
  ];
}
ja.invert = function(n, t) {
  var e = R(2 + P), r = t * e / 2;
  return [
    e * n / (1 + k(r)),
    r
  ];
};
function _3() {
  return q(ja).scale(173.044);
}
function Wa(n, t) {
  for (var e = (1 + D) * b(t), r = 0, i = 1 / 0; r < 10 && z(i) > L; r++)
    t -= i = (t + b(t) - e) / (1 + k(t));
  return e = R(2 + P), [
    n * (1 + k(t)) / e,
    2 * t / e
  ];
}
Wa.invert = function(n, t) {
  var e = 1 + D, r = R(e / 2);
  return [
    n * 2 * r / (1 + k(t *= r)),
    O((t + b(t)) / e)
  ];
};
function q3() {
  return q(Wa).scale(173.044);
}
var Dr = 3 + 2 * tn;
function Va(n, t) {
  var e = b(n /= 2), r = k(n), i = R(k(t)), a = k(t /= 2), o = b(t) / (a + tn * r * i), c = R(2 / (1 + o * o)), l = R((tn * a + (r + e) * i) / (tn * a + (r - e) * i));
  return [
    Dr * (c * (l - 1 / l) - 2 * hn(l)),
    Dr * (c * o * (l + 1 / l) - 2 * un(o))
  ];
}
Va.invert = function(n, t) {
  if (!(a = Wr.invert(n / 1.2, t * 1.065))) return null;
  var e = a[0], r = a[1], i = 20, a;
  n /= Dr, t /= Dr;
  do {
    var o = e / 2, c = r / 2, l = b(o), u = k(o), f = b(c), s = k(c), h = k(r), g = R(h), d = f / (s + tn * u * g), p = d * d, w = R(2 / (1 + p)), E = tn * s + (u + l) * g, x = tn * s + (u - l) * g, m = E / x, S = R(m), A = S - 1 / S, v = S + 1 / S, M = w * A - 2 * hn(S) - n, T = w * d * v - 2 * un(d) - t, _ = f && _n * g * l * p / f, H = (tn * u * s + g) / (2 * (s + tn * u * g) * (s + tn * u * g) * g), $ = -0.5 * d * w * w * w, I = $ * _, U = $ * H, F = (F = 2 * s + tn * g * (u - l)) * F * S, N = (tn * u * s * g + h) / F, V = -(tn * l * f) / (g * F), J = A * I - 2 * N / S + w * (N + N / m), en = A * U - 2 * V / S + w * (V + V / m), rn = d * v * I - 2 * _ / (1 + p) + w * v * _ + w * d * (N - N / m), on = d * v * U - 2 * H / (1 + p) + w * v * H + w * d * (V - V / m), dn = en * rn - on * J;
    if (!dn) break;
    var Sn = (T * en - M * on) / dn, bn = (M * rn - T * J) / dn;
    e -= Sn, r = at(-D, xn(D, r - bn));
  } while ((z(Sn) > L || z(bn) > L) && --i > 0);
  return z(z(r) - D) < L ? [0, r] : i && [e, r];
};
function C3() {
  return q(Va).scale(62.5271);
}
var _r = k(35 * Y);
function Ua(n, t) {
  var e = Z(t / 2);
  return [n * _r * R(1 - e * e), (1 + _r) * e];
}
Ua.invert = function(n, t) {
  var e = t / (1 + _r);
  return [n && n / (_r * R(1 - e * e)), 2 * un(e)];
};
function F3() {
  return q(Ua).scale(137.152);
}
function Ba(n, t) {
  var e = t / 2, r = k(e);
  return [2 * n / Gn * k(t) * r * r, Gn * Z(e)];
}
Ba.invert = function(n, t) {
  var e = un(t / Gn), r = k(e), i = 2 * e;
  return [n * Gn / 2 / (k(i) * r * r), i];
};
function G3() {
  return q(Ba).scale(135.264);
}
function cu(n) {
  var t = 1 - n, e = a(P, 0)[0] - a(-P, 0)[0], r = a(0, D)[1] - a(0, -D)[1], i = R(2 * r / e);
  function a(l, u) {
    var f = k(u), s = b(u);
    return [
      f / (t + n * f) * l,
      t * u + n * s
    ];
  }
  function o(l, u) {
    var f = a(l, u);
    return [f[0] * i, f[1] / i];
  }
  function c(l) {
    return o(0, l)[1];
  }
  return o.invert = function(l, u) {
    var f = Tr(c, u), s = l / i * (n + t / k(f));
    return [s, f];
  }, o;
}
function O3() {
  var n = 0.5, t = gn(cu), e = t(n);
  return e.alpha = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(168.725);
}
function O0(n) {
  return [n[0] / 2, O(Z(n[1] / 2 * Y)) * K];
}
function H0(n) {
  return [n[0] * 2, 2 * un(b(n[1] * Y)) * K];
}
function H3(n) {
  n == null && (n = $l);
  var t = n(), e = Al().scale(K).precision(0).clipAngle(null).translate([0, 0]);
  function r(a) {
    return t(O0(a));
  }
  t.invert && (r.invert = function(a) {
    return H0(t.invert(a));
  }), r.stream = function(a) {
    var o = t.stream(a), c = e.stream({
      point: function(l, u) {
        o.point(l / 2, O(Z(-u / 2 * Y)) * K);
      },
      lineStart: function() {
        o.lineStart();
      },
      lineEnd: function() {
        o.lineEnd();
      },
      polygonStart: function() {
        o.polygonStart();
      },
      polygonEnd: function() {
        o.polygonEnd();
      }
    });
    return c.sphere = o.sphere, c;
  };
  function i(a) {
    r[a] = function() {
      return arguments.length ? (t[a].apply(t, arguments), r) : t[a]();
    };
  }
  return r.rotate = function(a) {
    return arguments.length ? (e.rotate(a), r) : e.rotate();
  }, r.center = function(a) {
    return arguments.length ? (t.center(O0(a)), r) : H0(t.center());
  }, i("angle"), i("clipAngle"), i("clipExtent"), i("fitExtent"), i("fitHeight"), i("fitSize"), i("fitWidth"), i("scale"), i("translate"), i("precision"), r.scale(249.5);
}
function lu(n, t) {
  var e = 2 * P / t, r = n * n;
  function i(a, o) {
    var c = vt(a, o), l = c[0], u = c[1], f = l * l + u * u;
    if (f > r) {
      var s = R(f), h = Q(u, l), g = e * $r(h / e), d = h - g, p = n * k(d), w = (n * b(d) - d * b(p)) / (D - p), E = j0(d, w), x = (P - n) / Ge(E, p, P);
      l = s;
      var m = 50, S;
      do
        l -= S = (n + Ge(E, p, l) * x - s) / (E(l) * x);
      while (z(S) > L && --m > 0);
      u = d * b(l), l < D && (u -= w * (l - D));
      var A = b(g), v = k(g);
      c[0] = l * v - u * A, c[1] = l * A + u * v;
    }
    return c;
  }
  return i.invert = function(a, o) {
    var c = a * a + o * o;
    if (c > r) {
      var l = R(c), u = Q(o, a), f = e * $r(u / e), s = u - f;
      a = l * k(s), o = l * b(s);
      for (var h = a - D, g = b(a), d = o / g, p = a < D ? 1 / 0 : 0, w = 10; ; ) {
        var E = n * b(d), x = n * k(d), m = b(x), S = D - x, A = (E - d * m) / S, v = j0(d, A);
        if (z(p) < zt || !--w) break;
        d -= p = (d * g - A * h - o) / (g - h * 2 * (S * (x + d * E * k(x) - m) - E * (E - d * m)) / (S * S));
      }
      l = n + Ge(v, x, a) * (P - n) / Ge(v, x, P), u = f + d, a = l * k(u), o = l * b(u);
    }
    return vt.invert(a, o);
  }, i;
}
function j0(n, t) {
  return function(e) {
    var r = n * k(e);
    return e < D && (r -= t), R(1 + r * r);
  };
}
function Ge(n, t, e) {
  for (var r = 50, i = (e - t) / r, a = n(t) + n(e), o = 1, c = t; o < r; ++o) a += 2 * n(c += i);
  return a * 0.5 * i;
}
function j3() {
  var n = 6, t = 30 * Y, e = k(t), r = b(t), i = gn(lu), a = i(t, n), o = a.stream, c = 0.01, l = -k(c * Y), u = b(c * Y);
  return a.radius = function(f) {
    return arguments.length ? (e = k(t = f * Y), r = b(t), i(t, n)) : t * K;
  }, a.lobes = function(f) {
    return arguments.length ? i(t, n = +f) : n;
  }, a.stream = function(f) {
    var s = a.rotate(), h = o(f), g = (a.rotate([0, 0]), o(f));
    return a.rotate(s), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var d = 0, p = 2 * P / n, w = 0; d < n; ++d, w -= p)
        g.point(Q(u * k(w), l) * K, O(u * b(w)) * K), g.point(Q(r * k(w - p / 2), e) * K, O(r * b(w - p / 2)) * K);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, a.rotate([90, -40]).scale(91.7095).clipAngle(180 - 1e-3);
}
function Br(n, t, e, r, i, a, o, c) {
  arguments.length < 8 && (c = 0);
  function l(u, f) {
    if (!f) return [n * u / P, 0];
    var s = f * f, h = n + s * (t + s * (e + s * r)), g = f * (i - 1 + s * (a - c + s * o)), d = (h * h + g * g) / (2 * g), p = u * O(h / d) / P;
    return [d * b(p), f * (1 + s * c) + d * (1 - k(p))];
  }
  return l.invert = function(u, f) {
    var s = P * u / n, h = f, g, d, p = 50;
    do {
      var w = h * h, E = n + w * (t + w * (e + w * r)), x = h * (i - 1 + w * (a - c + w * o)), m = E * E + x * x, S = 2 * x, A = m / S, v = A * A, M = O(E / A) / P, T = s * M, _ = E * E, H = (2 * t + w * (4 * e + w * 6 * r)) * h, $ = i + w * (3 * a + w * 5 * o), I = 2 * (E * H + x * ($ - 1)), U = 2 * ($ - 1), F = (I * S - m * U) / (S * S), N = k(T), V = b(T), J = A * N, en = A * V, rn = s / P * (1 / R(1 - _ / v)) * (H * A - E * F) / v, on = en - u, dn = h * (1 + w * c) + A - J - f, Sn = F * V + J * rn, bn = J * M, mt = 1 + F - (F * N - en * rn), nt = en * M, ti = Sn * nt - mt * bn;
      if (!ti) break;
      s -= g = (dn * Sn - on * mt) / ti, h -= d = (on * nt - dn * bn) / ti;
    } while ((z(g) > L || z(d) > L) && --p > 0);
    return [s, h];
  }, l;
}
var uu = Br(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
function W3() {
  return q(uu).scale(149.995);
}
var fu = Br(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
function V3() {
  return q(fu).scale(153.93);
}
var su = Br(5 / 6 * P, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
function U3() {
  return q(su).scale(130.945);
}
function Za(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e),
    t * (1 + r / 12)
  ];
}
Za.invert = function(n, t) {
  var e = n, r = t, i = 50, a;
  do {
    var o = r * r;
    r -= a = (r * (1 + o / 12) - t) / (1 + o / 4);
  } while (z(a) > L && --i > 0);
  i = 50, n /= 1 - 0.162388 * o;
  do {
    var c = (c = e * e) * c;
    e -= a = (e * (0.87 - 952426e-9 * c) - n) / (0.87 - 476213e-8 * c);
  } while (z(a) > L && --i > 0);
  return [e, r];
};
function B3() {
  return q(Za).scale(131.747);
}
var hu = Br(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
function Z3() {
  return q(hu).scale(131.087);
}
function gu(n) {
  var t = n(D, 0)[0] - n(-D, 0)[0];
  function e(r, i) {
    var a = r > 0 ? -0.5 : 0.5, o = n(r + a * P, i);
    return o[0] -= a * t, o;
  }
  return n.invert && (e.invert = function(r, i) {
    var a = r > 0 ? -0.5 : 0.5, o = n.invert(r + a * t, i), c = o[0] - a * P;
    return c < -P ? c += 2 * P : c > P && (c -= 2 * P), o[0] = c, o;
  }), e;
}
function Zr(n, t) {
  var e = B(n), r = B(t), i = k(t), a = k(n) * i, o = b(n) * i, c = b(r * t);
  n = z(Q(o, c)), t = O(a), z(n - D) > L && (n %= D);
  var l = Y3(n > P / 4 ? D - n : n, t);
  return n > P / 4 && (c = l[0], l[0] = -l[1], l[1] = -c), l[0] *= e, l[1] *= -r, l;
}
Zr.invert = function(n, t) {
  z(n) > 1 && (n = B(n) * 2 - n), z(t) > 1 && (t = B(t) * 2 - t);
  var e = B(n), r = B(t), i = -e * n, a = -r * t, o = a / i < 1, c = X3(o ? a : i, o ? i : a), l = c[0], u = c[1], f = k(u);
  return o && (l = -D - l), [e * (Q(b(l) * f, -b(u)) + P), r * O(k(l) * f)];
};
function Y3(n, t) {
  if (t === D) return [0, 0];
  var e = b(t), r = e * e, i = r * r, a = 1 + i, o = 1 + 3 * i, c = 1 - i, l = O(1 / R(a)), u = c + r * a * l, f = (1 - e) / u, s = R(f), h = f * a, g = R(h), d = s * c, p, w;
  if (n === 0) return [0, -(d + r * g)];
  var E = k(t), x = 1 / E, m = 2 * e * E, S = (-3 * r + l * o) * m, A = (-u * E - (1 - e) * S) / (u * u), v = 0.5 * A / s, M = c * v - 2 * r * s * m, T = r * a * A + f * o * m, _ = -x * m, H = -x * T, $ = -2 * x * M, I = 4 * n / P, U;
  if (n > 0.222 * P || t < P / 4 && n > 0.175 * P) {
    if (p = (d + r * R(h * (1 + i) - d * d)) / (1 + i), n > P / 4) return [p, p];
    var F = p, N = 0.5 * p;
    p = 0.5 * (N + F), w = 50;
    do {
      var V = R(h - p * p), J = p * ($ + _ * V) + H * O(p / g) - I;
      if (!J) break;
      J < 0 ? N = p : F = p, p = 0.5 * (N + F);
    } while (z(F - N) > L && --w > 0);
  } else {
    p = L, w = 25;
    do {
      var en = p * p, rn = R(h - en), on = $ + _ * rn, dn = p * on + H * O(p / g) - I, Sn = on + (H - _ * en) / rn;
      p -= U = rn ? dn / Sn : 0;
    } while (z(U) > L && --w > 0);
  }
  return [p, -d - r * R(h - p * p)];
}
function X3(n, t) {
  for (var e = 0, r = 1, i = 0.5, a = 50; ; ) {
    var o = i * i, c = R(i), l = O(1 / R(1 + o)), u = 1 - o + i * (1 + o) * l, f = (1 - c) / u, s = R(f), h = f * (1 + o), g = s * (1 - o), d = h - n * n, p = R(d), w = t + g + i * p;
    if (z(r - e) < zt || --a === 0 || w === 0) break;
    w > 0 ? e = i : r = i, i = 0.5 * (e + r);
  }
  if (!a) return null;
  var E = O(c), x = k(E), m = 1 / x, S = 2 * c * x, A = (-3 * i + l * (1 + 3 * o)) * S, v = (-u * x - (1 - c) * A) / (u * u), M = 0.5 * v / s, T = (1 - o) * M - 2 * i * s * S, _ = -2 * m * T, H = -m * S, $ = -m * (i * (1 + o) * v + f * (1 + 3 * o) * S);
  return [P / 4 * (n * (_ + H * p) + $ * O(n / R(h))), E];
}
function Q3() {
  return q(gu(Zr)).scale(239.75);
}
function J3(n, t, e) {
  var r, i, a;
  return n ? (r = ki(n, e), t ? (i = ki(t, 1 - e), a = i[1] * i[1] + e * r[0] * r[0] * i[0] * i[0], [
    [r[0] * i[2] / a, r[1] * r[2] * i[0] * i[1] / a],
    [r[1] * i[1] / a, -r[0] * r[2] * i[0] * i[2] / a],
    [r[2] * i[1] * i[2] / a, -e * r[0] * r[1] * i[0] / a]
  ]) : [[r[0], 0], [r[1], 0], [r[2], 0]]) : (i = ki(t, 1 - e), [
    [0, i[0] / i[1]],
    [1 / i[1], 0],
    [i[2] / i[1], 0]
  ]);
}
function ki(n, t) {
  var e, r, i, a, o;
  if (t < L)
    return a = b(n), r = k(n), e = t * (n - a * r) / 4, [
      a - e * r,
      r + e * a,
      1 - t * a * a / 2,
      n - e
    ];
  if (t >= 1 - L)
    return e = (1 - t) / 4, r = Ul(n), a = c3(n), i = 1 / r, o = r * La(n), [
      a + e * (o - n) / (r * r),
      i - e * a * i * (o - n),
      i + e * a * i * (o + n),
      2 * un(Kn(n)) - D + e * (o - n) / r
    ];
  var c = [1, 0, 0, 0, 0, 0, 0, 0, 0], l = [R(t), 0, 0, 0, 0, 0, 0, 0, 0], u = 0;
  for (r = R(1 - t), o = 1; z(l[u] / c[u]) > L && u < 8; )
    e = c[u++], l[u] = (e - r) / 2, c[u] = (e + r) / 2, r = R(e * r), o *= 2;
  i = o * c[u] * n;
  do
    a = l[u] * b(r = i) / c[u], i = (O(a) + i) / 2;
  while (--u);
  return [b(i), a = k(i), a / k(i - r), i];
}
function K3(n, t, e) {
  var r = z(n), i = z(t), a = La(i);
  if (r) {
    var o = 1 / b(r), c = 1 / (Z(r) * Z(r)), l = -(c + e * (a * a * o * o) - 1 + e), u = (e - 1) * c, f = (-l + R(l * l - 4 * u)) / 2;
    return [
      ce(un(1 / R(f)), e) * B(n),
      ce(un(R((f / c - 1) / e)), 1 - e) * B(t)
    ];
  }
  return [
    0,
    ce(un(a), 1 - e) * B(t)
  ];
}
function ce(n, t) {
  if (!t) return n;
  if (t === 1) return hn(Z(n / 2 + Tn));
  for (var e = 1, r = R(1 - t), i = R(t), a = 0; z(i) > L; a++) {
    if (n % P) {
      var o = un(r * Z(n) / e);
      o < 0 && (o += P), n += o + ~~(n / P) * P;
    } else n += n;
    i = (e + r) / 2, r = R(e * r), i = ((e = i) - r) / 2;
  }
  return n / (me(2, a) * e);
}
function Yr(n, t) {
  var e = (tn - 1) / (tn + 1), r = R(1 - e * e), i = ce(D, r * r), a = -1, o = hn(Z(P / 4 + z(t) / 2)), c = Kn(a * o) / R(e), l = nd(c * k(a * n), c * b(a * n)), u = K3(l[0], l[1], r * r);
  return [-u[1], (t >= 0 ? 1 : -1) * (0.5 * i - u[0])];
}
function nd(n, t) {
  var e = n * n, r = t + 1, i = 1 - e - t * t;
  return [
    0.5 * ((n >= 0 ? D : -D) - Q(i, 2 * n)),
    -0.25 * hn(i * i + 4 * e) + 0.5 * hn(r * r + e)
  ];
}
function td(n, t) {
  var e = t[0] * t[0] + t[1] * t[1];
  return [
    (n[0] * t[0] + n[1] * t[1]) / e,
    (n[1] * t[0] - n[0] * t[1]) / e
  ];
}
Yr.invert = function(n, t) {
  var e = (tn - 1) / (tn + 1), r = R(1 - e * e), i = ce(D, r * r), a = -1, o = J3(0.5 * i - t, -n, r * r), c = td(o[0], o[1]), l = Q(c[1], c[0]) / a;
  return [
    l,
    2 * un(Kn(0.5 / a * hn(e * c[0] * c[0] + e * c[1] * c[1]))) - D
  ];
};
function ed() {
  return q(gu(Yr)).scale(151.496);
}
function du(n) {
  var t = b(n), e = k(n), r = W0(n);
  r.invert = W0(-n);
  function i(a, o) {
    var c = r(a, o);
    a = c[0], o = c[1];
    var l = b(o), u = k(o), f = k(a), s = pn(t * l + e * u * f), h = b(s), g = z(h) > L ? s / h : 1;
    return [
      g * e * b(a),
      (z(a) > D ? g : -g) * (t * u - e * l * f)
    ];
  }
  return i.invert = function(a, o) {
    var c = R(a * a + o * o), l = -b(c), u = k(c), f = c * u, s = -o * l, h = c * t, g = R(f * f + s * s - h * h), d = Q(f * h + s * g, s * h - f * g), p = (c > D ? -1 : 1) * Q(a * l, c * k(d) * u + o * b(d) * l);
    return r.invert(p, d);
  }, i;
}
function W0(n) {
  var t = b(n), e = k(n);
  return function(r, i) {
    var a = k(i), o = k(r) * a, c = b(r) * a, l = b(i);
    return [
      Q(c, o * e - l * t),
      O(l * e + o * t)
    ];
  };
}
function rd() {
  var n = 0, t = gn(du), e = t(n), r = e.rotate, i = e.stream, a = ge();
  return e.parallel = function(o) {
    if (!arguments.length) return n * K;
    var c = e.rotate();
    return t(n = o * Y).rotate(c);
  }, e.rotate = function(o) {
    return arguments.length ? (r.call(e, [o[0], o[1] - n * K]), a.center([-o[0], -o[1]]), e) : (o = r.call(e), o[1] += n * K, o);
  }, e.stream = function(o) {
    return o = i(o), o.sphere = function() {
      o.polygonStart();
      var c = 0.01, l = a.radius(90 - c)().coordinates[0], u = l.length - 1, f = -1, s;
      for (o.lineStart(); ++f < u; ) o.point((s = l[f])[0], s[1]);
      for (o.lineEnd(), l = a.radius(90 + c)().coordinates[0], u = l.length - 1, o.lineStart(); --f >= 0; ) o.point((s = l[f])[0], s[1]);
      o.lineEnd(), o.polygonEnd();
    }, o;
  }, e.scale(79.4187).parallel(45).clipAngle(180 - 1e-3);
}
var id = 3, Ya = O(1 - 1 / id) * K, Pi = Ca(0);
function pu(n) {
  var t = Ya * Y, e = Zn(P, t)[0] - Zn(-P, t)[0], r = Pi(0, t)[1], i = Zn(0, t)[1], a = Gn - i, o = On / n, c = 4 / On, l = r + a * a * 4 / On;
  function u(f, s) {
    var h, g = z(s);
    if (g > t) {
      var d = xn(n - 1, at(0, Ot((f + P) / o)));
      f += P * (n - 1) / n - d * o, h = Zn(f, g), h[0] = h[0] * On / e - On * (n - 1) / (2 * n) + d * On / n, h[1] = r + (h[1] - i) * 4 * a / On, s < 0 && (h[1] = -h[1]);
    } else
      h = Pi(f, s);
    return h[0] *= c, h[1] /= l, h;
  }
  return u.invert = function(f, s) {
    f /= c, s *= l;
    var h = z(s);
    if (h > r) {
      var g = xn(n - 1, at(0, Ot((f + P) / o)));
      f = (f + P * (n - 1) / n - g * o) * e / On;
      var d = Zn.invert(f, 0.25 * (h - r) * On / a + i);
      return d[0] -= P * (n - 1) / n - g * o, s < 0 && (d[1] = -d[1]), d;
    }
    return Pi.invert(f, s);
  }, u;
}
function ad(n, t) {
  return [n, t & 1 ? 90 - L : Ya];
}
function od(n, t) {
  return [n, t & 1 ? -90 + L : -Ya];
}
function cd(n) {
  return [n[0] * (1 - L), n[1]];
}
function ld(n) {
  var t = [].concat(
    dt(-180, 180 + n / 2, n).map(ad),
    dt(180, -180 - n / 2, -n).map(od)
  );
  return {
    type: "Polygon",
    coordinates: [n === 180 ? t.map(cd) : t]
  };
}
function ud() {
  var n = 4, t = gn(pu), e = t(n), r = e.stream;
  return e.lobes = function(i) {
    return arguments.length ? t(n = +i) : n;
  }, e.stream = function(i) {
    var a = e.rotate(), o = r(i), c = (e.rotate([0, 0]), r(i));
    return e.rotate(a), o.sphere = function() {
      $n(ld(180 / n), c);
    }, o;
  }, e.scale(239.75);
}
function vu(n) {
  var t = 1 + n, e = b(1 / t), r = O(e), i = 2 * R(P / (a = P + 4 * r * t)), a, o = 0.5 * i * (t + R(n * (2 + n))), c = n * n, l = t * t;
  function u(f, s) {
    var h = 1 - b(s), g, d;
    if (h && h < 2) {
      var p = D - s, w = 25, E;
      do {
        var x = b(p), m = k(p), S = r + Q(x, t - m), A = 1 + l - 2 * t * m;
        p -= E = (p - c * r - t * x + A * S - 0.5 * h * a) / (2 * t * x * S);
      } while (z(E) > zt && --w > 0);
      g = i * R(A), d = f * S / P;
    } else
      g = i * (n + h), d = f * r / P;
    return [
      g * b(d),
      o - g * k(d)
    ];
  }
  return u.invert = function(f, s) {
    var h = f * f + (s -= o) * s, g = (1 + l - h / (i * i)) / (2 * t), d = pn(g), p = b(d), w = r + Q(p, t - g);
    return [
      O(f / R(h)) * P / w,
      O(1 - 2 * (d - c * r - t * p + (1 + l - 2 * t * g) * w) / a)
    ];
  }, u;
}
function fd() {
  var n = 1, t = gn(vu), e = t(n);
  return e.ratio = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(167.774).center([0, 18.67]);
}
var Xr = 0.7109889596207567, Ht = 0.0528035274542;
function Qr(n, t) {
  return t > -Xr ? (n = yt(n, t), n[1] += Ht, n) : lt(n, t);
}
Qr.invert = function(n, t) {
  return t > -Xr ? yt.invert(n, t - Ht) : lt.invert(n, t);
};
function sd() {
  return q(Qr).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
function Jr(n, t) {
  return z(t) > Xr ? (n = yt(n, t), n[1] -= t > 0 ? Ht : -Ht, n) : lt(n, t);
}
Jr.invert = function(n, t) {
  return z(t) > Xr ? yt.invert(n, t + (t > 0 ? Ht : -Ht)) : lt.invert(n, t);
};
function hd() {
  return q(Jr).scale(152.63);
}
function wu(n, t, e, r) {
  var i = R(
    4 * P / (2 * e + (1 + n - t / 2) * b(2 * e) + (n + t) / 2 * b(4 * e) + t / 2 * b(6 * e))
  ), a = R(
    r * b(e) * R((1 + n * k(2 * e) + t * k(4 * e)) / (1 + n + t))
  ), o = e * l(1);
  function c(s) {
    return R(1 + n * k(2 * s) + t * k(4 * s));
  }
  function l(s) {
    var h = s * e;
    return (2 * h + (1 + n - t / 2) * b(2 * h) + (n + t) / 2 * b(4 * h) + t / 2 * b(6 * h)) / e;
  }
  function u(s) {
    return c(s) * b(s);
  }
  var f = function(s, h) {
    var g = e * Tr(l, o * b(h) / e, h / P);
    isNaN(g) && (g = e * B(h));
    var d = i * c(g);
    return [d * a * s / P * k(g), d / a * b(g)];
  };
  return f.invert = function(s, h) {
    var g = Tr(u, h * a / i);
    return [
      s * P / (k(g) * i * a * c(g)),
      O(e * l(g / e) / o)
    ];
  }, e === 0 && (i = R(r / P), f = function(s, h) {
    return [s * i, b(h) / i];
  }, f.invert = function(s, h) {
    return [s / i, O(h * i)];
  }), f;
}
function gd() {
  var n = 1, t = 0, e = 45 * Y, r = 2, i = gn(wu), a = i(n, t, e, r);
  return a.a = function(o) {
    return arguments.length ? i(n = +o, t, e, r) : n;
  }, a.b = function(o) {
    return arguments.length ? i(n, t = +o, e, r) : t;
  }, a.psiMax = function(o) {
    return arguments.length ? i(n, t, e = +o * Y, r) : e * K;
  }, a.ratio = function(o) {
    return arguments.length ? i(n, t, e, r = +o) : r;
  }, a.scale(180.739);
}
function ca(n, t, e, r, i, a, o, c, l, u, f) {
  if (f.nanEncountered)
    return NaN;
  var s, h, g, d, p, w, E, x, m, S;
  if (s = e - t, h = n(t + s * 0.25), g = n(e - s * 0.25), isNaN(h)) {
    f.nanEncountered = !0;
    return;
  }
  if (isNaN(g)) {
    f.nanEncountered = !0;
    return;
  }
  return d = s * (r + 4 * h + i) / 12, p = s * (i + 4 * g + a) / 12, w = d + p, S = (w - o) / 15, u > l ? (f.maxDepthCount++, w + S) : Math.abs(S) < c ? w + S : (E = t + s * 0.5, x = ca(n, t, E, r, h, i, d, c * 0.5, l, u + 1, f), isNaN(x) ? (f.nanEncountered = !0, NaN) : (m = ca(n, E, e, i, g, a, p, c * 0.5, l, u + 1, f), isNaN(m) ? (f.nanEncountered = !0, NaN) : x + m));
}
function dd(n, t, e, r, i) {
  var a = {
    maxDepthCount: 0,
    nanEncountered: !1
  };
  i === void 0 && (i = 20);
  var o = n(t), c = n(0.5 * (t + e)), l = n(e), u = (o + 4 * c + l) * (e - t) / 6, f = ca(n, t, e, o, c, l, u, r, i, 1, a);
  return f;
}
function yu(n, t, e) {
  function r(g) {
    return n + (1 - n) * me(1 - me(g, t), 1 / t);
  }
  function i(g) {
    return dd(r, 0, g, 1e-4);
  }
  for (var a = 1 / i(1), o = 1e3, c = (1 + 1e-8) * a, l = [], u = 0; u <= o; u++)
    l.push(i(u / o) * c);
  function f(g) {
    var d = 0, p = o, w = o >> 1;
    do
      l[w] > g ? p = w : d = w, w = d + p >> 1;
    while (w > d);
    var E = l[w + 1] - l[w];
    return E && (E = (g - l[w + 1]) / E), (w + 1 + E) / o;
  }
  var s = 2 * f(1) / P * a / e, h = function(g, d) {
    var p = f(z(b(d))), w = r(p) * g;
    return p /= s, [w, d >= 0 ? p : -p];
  };
  return h.invert = function(g, d) {
    var p;
    return d *= s, z(d) < 1 && (p = B(d) * O(i(z(d)) * a)), [g / r(z(d)), p];
  }, h;
}
function pd() {
  var n = 0, t = 2.5, e = 1.183136, r = gn(yu), i = r(n, t, e);
  return i.alpha = function(a) {
    return arguments.length ? r(n = +a, t, e) : n;
  }, i.k = function(a) {
    return arguments.length ? r(n, t = +a, e) : t;
  }, i.gamma = function(a) {
    return arguments.length ? r(n, t, e = +a) : e;
  }, i.scale(152.63);
}
function vd(n, t) {
  return z(n[0] - t[0]) < L && z(n[1] - t[1]) < L;
}
function V0(n, t) {
  for (var e = -1, r = n.length, i = n[0], a, o, c, l = []; ++e < r; ) {
    a = n[e], o = (a[0] - i[0]) / t, c = (a[1] - i[1]) / t;
    for (var u = 0; u < t; ++u) l.push([i[0] + u * o, i[1] + u * c]);
    i = a;
  }
  return l.push(a), l;
}
function wd(n) {
  var t = [], e, r, i, a, o, c, l, u = n[0].length;
  for (l = 0; l < u; ++l)
    e = n[0][l], r = e[0][0], i = e[0][1], a = e[1][1], o = e[2][0], c = e[2][1], t.push(V0([
      [r + L, i + L],
      [r + L, a - L],
      [o - L, a - L],
      [o - L, c + L]
    ], 30));
  for (l = n[1].length - 1; l >= 0; --l)
    e = n[1][l], r = e[0][0], i = e[0][1], a = e[1][1], o = e[2][0], c = e[2][1], t.push(V0([
      [o - L, c - L],
      [o - L, a + L],
      [r + L, a + L],
      [r + L, i - L]
    ], 30));
  return {
    type: "Polygon",
    coordinates: [ha(t)]
  };
}
function Mt(n, t, e) {
  var r, i;
  function a(l, u) {
    for (var f = u < 0 ? -1 : 1, s = t[+(u < 0)], h = 0, g = s.length - 1; h < g && l > s[h][2][0]; ++h) ;
    var d = n(l - s[h][1][0], u);
    return d[0] += n(s[h][1][0], f * u > f * s[h][0][1] ? s[h][0][1] : u)[0], d;
  }
  e ? a.invert = e(a) : n.invert && (a.invert = function(l, u) {
    for (var f = i[+(u < 0)], s = t[+(u < 0)], h = 0, g = f.length; h < g; ++h) {
      var d = f[h];
      if (d[0][0] <= l && l < d[1][0] && d[0][1] <= u && u < d[1][1]) {
        var p = n.invert(l - n(s[h][1][0], 0)[0], u);
        return p[0] += s[h][1][0], vd(a(p[0], p[1]), [l, u]) ? p : null;
      }
    }
  });
  var o = q(a), c = o.stream;
  return o.stream = function(l) {
    var u = o.rotate(), f = c(l), s = (o.rotate([0, 0]), c(l));
    return o.rotate(u), f.sphere = function() {
      $n(r, s);
    }, f;
  }, o.lobes = function(l) {
    return arguments.length ? (r = wd(l), t = l.map(function(u) {
      return u.map(function(f) {
        return [
          [f[0][0] * Y, f[0][1] * Y],
          [f[1][0] * Y, f[1][1] * Y],
          [f[2][0] * Y, f[2][1] * Y]
        ];
      });
    }), i = t.map(function(u) {
      return u.map(function(f) {
        var s = n(f[0][0], f[0][1])[0], h = n(f[2][0], f[2][1])[0], g = n(f[1][0], f[0][1])[1], d = n(f[1][0], f[1][1])[1], p;
        return g > d && (p = g, g = d, d = p), [[s, g], [h, d]];
      });
    }), o) : t.map(function(u) {
      return u.map(function(f) {
        return [
          [f[0][0] * K, f[0][1] * K],
          [f[1][0] * K, f[1][1] * K],
          [f[2][0] * K, f[2][1] * K]
        ];
      });
    });
  }, t != null && o.lobes(t), o;
}
var yd = [[
  // northern hemisphere
  [[-180, 0], [-100, 90], [-40, 0]],
  [[-40, 0], [30, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-160, -90], [-100, 0]],
  [[-100, 0], [-60, -90], [-20, 0]],
  [[-20, 0], [20, -90], [80, 0]],
  [[80, 0], [140, -90], [180, 0]]
]];
function Md() {
  return Mt(Ur, yd).scale(160.857);
}
var md = [[
  // northern hemisphere
  [[-180, 0], [-100, 90], [-40, 0]],
  [[-40, 0], [30, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-160, -90], [-100, 0]],
  [[-100, 0], [-60, -90], [-20, 0]],
  [[-20, 0], [20, -90], [80, 0]],
  [[80, 0], [140, -90], [180, 0]]
]];
function Sd() {
  return Mt(Jr, md).scale(152.63);
}
var bd = [[
  // northern hemisphere
  [[-180, 0], [-100, 90], [-40, 0]],
  [[-40, 0], [30, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-160, -90], [-100, 0]],
  [[-100, 0], [-60, -90], [-20, 0]],
  [[-20, 0], [20, -90], [80, 0]],
  [[80, 0], [140, -90], [180, 0]]
]];
function kd() {
  return Mt(yt, bd).scale(169.529);
}
var Pd = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function Ed() {
  return Mt(yt, Pd).scale(169.529).rotate([20, 0]);
}
var xd = [[
  // northern hemisphere
  [[-180, 35], [-30, 90], [0, 35]],
  [[0, 35], [30, 90], [180, 35]]
], [
  // southern hemisphere
  [[-180, -10], [-102, -90], [-65, -10]],
  [[-65, -10], [5, -90], [77, -10]],
  [[77, -10], [103, -90], [180, -10]]
]];
function Rd() {
  return Mt(Qr, xd, Da).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
var Ad = [[
  // northern hemisphere
  [[-180, 0], [-110, 90], [-40, 0]],
  [[-40, 0], [0, 90], [40, 0]],
  [[40, 0], [110, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-110, -90], [-40, 0]],
  [[-40, 0], [0, -90], [40, 0]],
  [[40, 0], [110, -90], [180, 0]]
]];
function zd() {
  return Mt(lt, Ad).scale(152.63).rotate([-20, 0]);
}
function Xa(n, t) {
  return [3 / On * n * R(P * P / 3 - t * t), t];
}
Xa.invert = function(n, t) {
  return [On / 3 * n / R(P * P / 3 - t * t), t];
};
function Nd() {
  return q(Xa).scale(158.837);
}
function Mu(n) {
  function t(e, r) {
    if (z(z(r) - D) < L) return [0, r < 0 ? -2 : 2];
    var i = b(r), a = me((1 + i) / (1 - i), n / 2), o = 0.5 * (a + 1 / a) + k(e *= n);
    return [
      2 * b(e) / o,
      (a - 1 / a) / o
    ];
  }
  return t.invert = function(e, r) {
    var i = z(r);
    if (z(i - 2) < L) return e ? null : [0, B(r) * D];
    if (i > 2) return null;
    e /= 2, r /= 2;
    var a = e * e, o = r * r, c = 2 * r / (1 + a + o);
    return c = me((1 + c) / (1 - c), 1 / n), [
      Q(2 * e, 1 - a - o) / n,
      O((c - 1) / (c + 1))
    ];
  }, t;
}
function $d() {
  var n = 0.5, t = gn(Mu), e = t(n);
  return e.spacing = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(124.75);
}
var Ei = P / tn;
function Qa(n, t) {
  return [
    n * (1 + R(k(t))) / 2,
    t / (k(t / 2) * k(n / 6))
  ];
}
Qa.invert = function(n, t) {
  var e = z(n), r = z(t), i = L, a = D;
  r < Ei ? a *= r / Ei : i += 6 * pn(Ei / r);
  for (var o = 0; o < 25; o++) {
    var c = b(a), l = R(k(a)), u = b(a / 2), f = k(a / 2), s = b(i / 6), h = k(i / 6), g = 0.5 * i * (1 + l) - e, d = a / (f * h) - r, p = l ? -0.25 * i * c / l : 0, w = 0.5 * (1 + l), E = (1 + 0.5 * a * u / f) / (f * h), x = a / f * (s / 6) / (h * h), m = p * x - E * w, S = (g * x - d * w) / m, A = (d * p - g * E) / m;
    if (a -= S, i -= A, z(S) < L && z(A) < L) break;
  }
  return [n < 0 ? -i : i, t < 0 ? -a : a];
};
function Td() {
  return q(Qa).scale(97.2672);
}
function Ja(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)),
    t * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))
  ];
}
Ja.invert = function(n, t) {
  var e = B(n) * P, r = t / 2, i = 50;
  do {
    var a = e * e, o = r * r, c = e * r, l = e * (0.975534 + o * (-0.119161 + a * -0.0143059 + o * -0.0547009)) - n, u = r * (1.00384 + a * (0.0802894 + o * -0.02855 + a * 199025e-9) + o * (0.0998909 + o * -0.0491032)) - t, f = 0.975534 - o * (0.119161 + 3 * a * 0.0143059 + o * 0.0547009), s = -c * (2 * 0.119161 + 4 * 0.0547009 * o + 2 * 0.0143059 * a), h = c * (2 * 0.0802894 + 4 * 199025e-9 * a + 2 * -0.02855 * o), g = 1.00384 + a * (0.0802894 + 199025e-9 * a) + o * (3 * (0.0998909 - 0.02855 * a) - 5 * 0.0491032 * o), d = s * h - g * f, p = (u * s - l * g) / d, w = (l * h - u * f) / d;
    e -= p, r -= w;
  } while ((z(p) > L || z(w) > L) && --i > 0);
  return i && [e, r];
};
function Ld() {
  return q(Ja).scale(139.98);
}
function Ka(n, t) {
  return [
    b(n) / k(t),
    Z(t) * k(n)
  ];
}
Ka.invert = function(n, t) {
  var e = n * n, r = t * t, i = r + 1, a = e + i, o = n ? _n * R((a - R(a * a - 4 * e)) / e) : 1 / R(i);
  return [
    O(n * o),
    B(t) * pn(o)
  ];
};
function Id() {
  return q(Ka).scale(144.049).clipAngle(90 - 1e-3);
}
function mu(n) {
  var t = k(n), e = Z(Tn + n / 2);
  function r(i, a) {
    var o = a - n, c = z(o) < L ? i * t : z(c = Tn + a / 2) < L || z(z(c) - D) < L ? 0 : i * o / hn(Z(c) / e);
    return [c, o];
  }
  return r.invert = function(i, a) {
    var o, c = a + n;
    return [
      z(a) < L ? i / t : z(o = Tn + c / 2) < L || z(z(o) - D) < L ? 0 : i * hn(Z(o) / e) / a,
      c
    ];
  }, r;
}
function Dd() {
  return Vt(mu).parallel(40).scale(158.837);
}
function no(n, t) {
  return [n, 1.25 * hn(Z(Tn + 0.4 * t))];
}
no.invert = function(n, t) {
  return [n, 2.5 * un(Kn(0.8 * t)) - 0.625 * P];
};
function _d() {
  return q(no).scale(108.318);
}
function Su(n) {
  var t = n.length - 1;
  function e(r, i) {
    for (var a = k(i), o = 2 / (1 + a * k(r)), c = o * a * b(r), l = o * b(i), u = t, f = n[u], s = f[0], h = f[1], g; --u >= 0; )
      f = n[u], s = f[0] + c * (g = s) - l * h, h = f[1] + c * h + l * g;
    return s = c * (g = s) - l * h, h = c * h + l * g, [s, h];
  }
  return e.invert = function(r, i) {
    var a = 20, o = r, c = i;
    do {
      for (var l = t, u = n[l], f = u[0], s = u[1], h = 0, g = 0, d; --l >= 0; )
        u = n[l], h = f + o * (d = h) - c * g, g = s + o * g + c * d, f = u[0] + o * (d = f) - c * s, s = u[1] + o * s + c * d;
      h = f + o * (d = h) - c * g, g = s + o * g + c * d, f = o * (d = f) - c * s - r, s = o * s + c * d - i;
      var p = h * h + g * g, w, E;
      o -= w = (f * h + s * g) / p, c -= E = (s * h - f * g) / p;
    } while (z(w) + z(E) > L * L && --a > 0);
    if (a) {
      var x = R(o * o + c * c), m = 2 * un(x * 0.5), S = b(m);
      return [Q(o * S, x * k(m)), x ? O(c * S / x) : 0];
    }
  }, e;
}
var qd = [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]], Cd = [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]], Fd = [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]], Gd = [[0.9245, 0], [0, 0], [0.01943, 0]], Od = [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]];
function Hd() {
  return Ut(qd, [152, -64]).scale(1400).center([-160.908, 62.4864]).clipAngle(30).angle(7.8);
}
function jd() {
  return Ut(Cd, [95, -38]).scale(1e3).clipAngle(55).center([-96.5563, 38.8675]);
}
function Wd() {
  return Ut(Fd, [120, -45]).scale(359.513).clipAngle(55).center([-117.474, 53.0628]);
}
function Vd() {
  return Ut(Gd, [-20, -18]).scale(209.091).center([20, 16.7214]).clipAngle(82);
}
function Ud() {
  return Ut(Od, [165, 10]).scale(250).clipAngle(130).center([-165, -10]);
}
function Ut(n, t) {
  var e = q(Su(n)).rotate(t).clipAngle(90), r = Ct(t), i = e.center;
  return delete e.rotate, e.center = function(a) {
    return arguments.length ? i(r(a)) : r.invert(i());
  }, e;
}
var qr = R(6), Cr = R(7);
function to(n, t) {
  var e = O(7 * b(t) / (3 * qr));
  return [
    qr * n * (2 * k(2 * e / 3) - 1) / Cr,
    9 * b(e / 3) / Cr
  ];
}
to.invert = function(n, t) {
  var e = 3 * O(t * Cr / 9);
  return [
    n * Cr / (qr * (2 * k(2 * e / 3) - 1)),
    O(b(e) * 3 * qr / 7)
  ];
};
function Bd() {
  return q(to).scale(164.859);
}
function eo(n, t) {
  for (var e = (1 + _n) * b(t), r = t, i = 0, a; i < 25 && (r -= a = (b(r / 2) + b(r) - e) / (0.5 * k(r / 2) + k(r)), !(z(a) < L)); i++)
    ;
  return [
    n * (1 + 2 * k(r) / k(r / 2)) / (3 * tn),
    2 * R(3) * b(r / 2) / R(2 + tn)
  ];
}
eo.invert = function(n, t) {
  var e = t * R(2 + tn) / (2 * R(3)), r = 2 * O(e);
  return [
    3 * tn * n / (1 + 2 * k(r) / k(r / 2)),
    O((e + b(r)) / (1 + _n))
  ];
};
function Zd() {
  return q(eo).scale(188.209);
}
function ro(n, t) {
  for (var e = R(6 / (4 + P)), r = (1 + P / 4) * b(t), i = t / 2, a = 0, o; a < 25 && (i -= o = (i / 2 + b(i) - r) / (0.5 + k(i)), !(z(o) < L)); a++)
    ;
  return [
    e * (0.5 + k(i)) * n / 1.5,
    e * i
  ];
}
ro.invert = function(n, t) {
  var e = R(6 / (4 + P)), r = t / e;
  return z(z(r) - D) < L && (r = r < 0 ? -D : D), [
    1.5 * n / (e * (0.5 + k(r))),
    O((r / 2 + b(r)) / (1 + P / 4))
  ];
};
function Yd() {
  return q(ro).scale(166.518);
}
function io(n, t) {
  var e = t * t, r = e * e, i = e * r;
  return [
    n * (0.84719 - 0.13063 * e + i * i * (-0.04515 + 0.05494 * e - 0.02326 * r + 331e-5 * i)),
    t * (1.01183 + r * r * (-0.02625 + 0.01926 * e - 396e-5 * r))
  ];
}
io.invert = function(n, t) {
  var e = t, r = 25, i, a, o, c;
  do
    a = e * e, o = a * a, e -= i = (e * (1.01183 + o * o * (-0.02625 + 0.01926 * a - 396e-5 * o)) - t) / (1.01183 + o * o * (9 * -0.02625 + 11 * 0.01926 * a + 13 * -396e-5 * o));
  while (z(i) > zt && --r > 0);
  return a = e * e, o = a * a, c = a * o, [
    n / (0.84719 - 0.13063 * a + c * c * (-0.04515 + 0.05494 * a - 0.02326 * o + 331e-5 * c)),
    e
  ];
};
function Xd() {
  return q(io).scale(175.295);
}
function ao(n, t) {
  return [
    n * (1 + k(t)) / 2,
    2 * (t - Z(t / 2))
  ];
}
ao.invert = function(n, t) {
  for (var e = t / 2, r = 0, i = 1 / 0; r < 10 && z(i) > L; ++r) {
    var a = k(t / 2);
    t -= i = (t - Z(t / 2) - e) / (1 - 0.5 / (a * a));
  }
  return [
    2 * n / (1 + k(t)),
    t
  ];
};
function Qd() {
  return q(ao).scale(152.63);
}
var Jd = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function Kd() {
  return Mt(Vr(1 / 0), Jd).rotate([20, 0]).scale(152.63);
}
function oo(n, t) {
  var e = b(t), r = k(t), i = B(n);
  if (n === 0 || z(t) === D) return [0, t];
  if (t === 0) return [n, 0];
  if (z(n) === D) return [n * r, D * e];
  var a = P / (2 * n) - 2 * n / P, o = 2 * t / P, c = (1 - o * o) / (e - o), l = a * a, u = c * c, f = 1 + l / u, s = 1 + u / l, h = (a * e / c - a / 2) / f, g = (u * e / l + c / 2) / s, d = h * h + r * r / f, p = g * g - (u * e * e / l + c * e - 1) / s;
  return [
    D * (h + R(d) * i),
    D * (g + R(p < 0 ? 0 : p) * B(-t * a) * i)
  ];
}
oo.invert = function(n, t) {
  n /= D, t /= D;
  var e = n * n, r = t * t, i = e + r, a = P * P;
  return [
    n ? (i - 1 + R((1 - i) * (1 - i) + 4 * e)) / (2 * n) * D : 0,
    Tr(function(o) {
      return i * (P * b(o) - 2 * o) * P + 4 * o * o * (t - b(o)) + 2 * P * o - a * t;
    }, 0)
  ];
};
function n5() {
  return q(oo).scale(127.267);
}
var co = 1.0148, lo = 0.23185, uo = -0.14499, fo = 0.02406, t5 = co, e5 = 5 * lo, r5 = 7 * uo, i5 = 9 * fo, Oe = 1.790857183;
function so(n, t) {
  var e = t * t;
  return [
    n,
    t * (co + e * e * (lo + e * (uo + fo * e)))
  ];
}
so.invert = function(n, t) {
  t > Oe ? t = Oe : t < -Oe && (t = -Oe);
  var e = t, r;
  do {
    var i = e * e;
    e -= r = (e * (co + i * i * (lo + i * (uo + fo * i))) - t) / (t5 + i * i * (e5 + i * (r5 + i5 * i)));
  } while (z(r) > L);
  return [n, e];
};
function a5() {
  return q(so).scale(139.319);
}
function ho(n, t) {
  if (z(t) < L) return [n, 0];
  var e = Z(t), r = n * b(t);
  return [
    b(r) / e,
    t + (1 - k(r)) / e
  ];
}
ho.invert = function(n, t) {
  if (z(t) < L) return [n, 0];
  var e = n * n + t * t, r = t * 0.5, i = 10, a;
  do {
    var o = Z(r), c = 1 / k(r), l = e - 2 * t * r + r * r;
    r -= a = (o * l + 2 * (r - t)) / (2 + l * c * c + 2 * (r - t) * o);
  } while (z(a) > L && --i > 0);
  return o = Z(r), [
    (z(t) < z(r + 1 / o) ? O(n * o) : B(t) * B(n) * (pn(z(n * o)) + D)) / b(r),
    r
  ];
};
function o5() {
  return q(ho).scale(103.74);
}
function c5(n, t) {
  var e = U0(n[1], n[0]), r = U0(t[1], t[0]), i = u5(e, r), a = B0(e) / B0(r);
  return Ue([
    1,
    0,
    n[0][0],
    0,
    1,
    n[0][1]
  ], Ue([
    a,
    0,
    0,
    0,
    a,
    0
  ], Ue([
    k(i),
    b(i),
    0,
    -b(i),
    k(i),
    0
  ], [
    1,
    0,
    -t[0][0],
    0,
    1,
    -t[0][1]
  ])));
}
function l5(n) {
  var t = 1 / (n[0] * n[4] - n[1] * n[3]);
  return [
    t * n[4],
    -t * n[1],
    t * (n[1] * n[5] - n[2] * n[4]),
    -t * n[3],
    t * n[0],
    t * (n[2] * n[3] - n[0] * n[5])
  ];
}
function Ue(n, t) {
  return [
    n[0] * t[0] + n[1] * t[3],
    n[0] * t[1] + n[1] * t[4],
    n[0] * t[2] + n[1] * t[5] + n[2],
    n[3] * t[0] + n[4] * t[3],
    n[3] * t[1] + n[4] * t[4],
    n[3] * t[2] + n[4] * t[5] + n[5]
  ];
}
function U0(n, t) {
  return [n[0] - t[0], n[1] - t[1]];
}
function B0(n) {
  return R(n[0] * n[0] + n[1] * n[1]);
}
function u5(n, t) {
  return Q(n[0] * t[1] - n[1] * t[0], n[0] * t[0] + n[1] * t[1]);
}
function Kr(n, t) {
  e(n, { transform: null });
  function e(l, u) {
    if (l.edges = s5(l.face), u.face) {
      var f = l.shared = f5(l.face, u.face), s = c5(f.map(u.project), f.map(l.project));
      l.transform = u.transform ? Ue(u.transform, s) : s;
      for (var h = u.edges, g = 0, d = h.length; g < d; ++g)
        st(f[0], h[g][1]) && st(f[1], h[g][0]) && (h[g] = l), st(f[0], h[g][0]) && st(f[1], h[g][1]) && (h[g] = l);
      for (h = l.edges, g = 0, d = h.length; g < d; ++g)
        st(f[0], h[g][0]) && st(f[1], h[g][1]) && (h[g] = u), st(f[0], h[g][1]) && st(f[1], h[g][0]) && (h[g] = u);
    } else
      l.transform = u.transform;
    return l.children && l.children.forEach(function(p) {
      e(p, l);
    }), l;
  }
  function r(l, u) {
    var f = t(l, u), s = f.project([l * K, u * K]), h;
    return (h = f.transform) ? [
      h[0] * s[0] + h[1] * s[1] + h[2],
      -(h[3] * s[0] + h[4] * s[1] + h[5])
    ] : (s[1] = -s[1], s);
  }
  ku(n) && (r.invert = function(l, u) {
    var f = i(n, [l, -u]);
    return f && (f[0] *= Y, f[1] *= Y, f);
  });
  function i(l, u) {
    var f = l.project.invert, s = l.transform, h = u;
    if (s && (s = l5(s), h = [
      s[0] * h[0] + s[1] * h[1] + s[2],
      s[3] * h[0] + s[4] * h[1] + s[5]
    ]), f && l === a(g = f(h))) return g;
    for (var g, d = l.children, p = 0, w = d && d.length; p < w; ++p)
      if (g = i(d[p], u)) return g;
  }
  function a(l) {
    return t(l[0] * Y, l[1] * Y);
  }
  var o = q(r), c = o.stream;
  return o.stream = function(l) {
    var u = o.rotate(), f = c(l), s = (o.rotate([0, 0]), c(l));
    return o.rotate(u), f.sphere = function() {
      s.polygonStart(), s.lineStart(), bu(s, n), s.lineEnd(), s.polygonEnd();
    }, f;
  }, o.angle(-30);
}
function bu(n, t, e) {
  var r, i = t.edges, a = i.length, o, c = { type: "MultiPoint", coordinates: t.face }, l = t.face.filter(function(p) {
    return z(p[1]) !== 90;
  }), u = Kc({ type: "MultiPoint", coordinates: l }), f = !1, s = -1, h = u[1][0] - u[0][0], g = h === 180 || h === 360 ? [(u[0][0] + u[1][0]) / 2, (u[0][1] + u[1][1]) / 2] : Wt(c);
  if (e) for (; ++s < a && i[s] !== e; )
    ;
  ++s;
  for (var d = 0; d < a; ++d)
    o = i[(d + s) % a], Array.isArray(o) ? (f || (n.point((r = de(o[0], g)(L))[0], r[1]), f = !0), n.point((r = de(o[1], g)(L))[0], r[1])) : (f = !1, o !== e && bu(n, o, t));
}
function st(n, t) {
  return n && t && n[0] === t[0] && n[1] === t[1];
}
function f5(n, t) {
  for (var e, r, i = n.length, a = null, o = 0; o < i; ++o) {
    e = n[o];
    for (var c = t.length; --c >= 0; )
      if (r = t[c], e[0] === r[0] && e[1] === r[1]) {
        if (a) return [a, e];
        a = e;
      }
  }
}
function s5(n) {
  for (var t = n.length, e = [], r = n[t - 1], i = 0; i < t; ++i) e.push([r, r = n[i]]);
  return e;
}
function ku(n) {
  return n.project.invert || n.children && n.children.some(ku);
}
var h5 = [
  [0, 90],
  [-90, 0],
  [0, 0],
  [90, 0],
  [180, 0],
  [0, -90]
];
const Fr = [
  [0, 2, 1],
  [0, 3, 2],
  [5, 1, 2],
  [5, 2, 3],
  [0, 1, 4],
  [0, 4, 3],
  [5, 4, 1],
  [5, 3, 4]
].map(function(n) {
  return n.map(function(t) {
    return h5[t];
  });
});
function g5(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return Aa().scale(1).translate([0, 0]).rotate([-r[0], -r[1]]);
  };
  var t = Fr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Kr(t[0], function(e, r) {
    return t[e < -P / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < P / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(101.858).center([0, 45]);
}
var Pu = 2 / R(3);
function Eu(n, t) {
  var e = Zn(n, t);
  return [e[0] * Pu, e[1]];
}
Eu.invert = function(n, t) {
  return Zn.invert(n / Pu, t);
};
function d5(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return q(Eu).translate([0, 0]).scale(1).rotate(r[1] > 0 ? [-r[0], 0] : [180 - r[0], 180]);
  };
  var t = Fr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Kr(t[0], function(e, r) {
    return t[e < -P / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < P / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(121.906).center([0, 48.5904]);
}
function p5(n) {
  n = n || function(o) {
    var c = o.length === 6 ? Wt({ type: "MultiPoint", coordinates: o }) : o[0];
    return Aa().scale(1).translate([0, 0]).rotate([-c[0], -c[1]]);
  };
  var t = Fr.map(function(o) {
    for (var c = o.map(Ri), l = c.length, u = c[l - 1], f, s = [], h = 0; h < l; ++h)
      f = c[h], s.push(Z0([
        u[0] * 0.9486832980505138 + f[0] * 0.31622776601683794,
        u[1] * 0.9486832980505138 + f[1] * 0.31622776601683794,
        u[2] * 0.9486832980505138 + f[2] * 0.31622776601683794
      ]), Z0([
        f[0] * 0.9486832980505138 + u[0] * 0.31622776601683794,
        f[1] * 0.9486832980505138 + u[1] * 0.31622776601683794,
        f[2] * 0.9486832980505138 + u[2] * 0.31622776601683794
      ])), u = f;
    return s;
  }), e = [], r = [-1, 0, 0, 1, 0, 1, 4, 5];
  t.forEach(function(o, c) {
    for (var l = Fr[c], u = l.length, f = e[c] = [], s = 0; s < u; ++s)
      t.push([
        l[s],
        o[(s * 2 + 2) % (2 * u)],
        o[(s * 2 + 1) % (2 * u)]
      ]), r.push(c), f.push(v5(
        Ri(o[(s * 2 + 2) % (2 * u)]),
        Ri(o[(s * 2 + 1) % (2 * u)])
      ));
  });
  var i = t.map(function(o) {
    return {
      project: n(o),
      face: o
    };
  });
  r.forEach(function(o, c) {
    var l = i[o];
    l && (l.children || (l.children = [])).push(i[c]);
  });
  function a(o, c) {
    var l = k(c), u = [l * k(o), l * b(o), b(c)], f = o < -P / 2 ? c < 0 ? 6 : 4 : o < 0 ? c < 0 ? 2 : 0 : o < P / 2 ? c < 0 ? 3 : 1 : c < 0 ? 7 : 5, s = e[f];
    return i[xi(s[0], u) < 0 ? 8 + 3 * f : xi(s[1], u) < 0 ? 8 + 3 * f + 1 : xi(s[2], u) < 0 ? 8 + 3 * f + 2 : f];
  }
  return Kr(i[0], a).angle(-30).scale(110.625).center([0, 45]);
}
function xi(n, t) {
  for (var e = 0, r = n.length, i = 0; e < r; ++e) i += n[e] * t[e];
  return i;
}
function v5(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
function Z0(n) {
  return [
    Q(n[1], n[0]) * K,
    O(at(-1, xn(1, n[2]))) * K
  ];
}
function Ri(n) {
  var t = n[0] * Y, e = n[1] * Y, r = k(e);
  return [
    r * k(t),
    r * b(t),
    b(e)
  ];
}
const Be = () => {
};
function w5(n) {
  if ((e = n.length) < 4) return !1;
  for (var t = 0, e, r = n[e - 1][1] * n[0][0] - n[e - 1][0] * n[0][1]; ++t < e; ) r += n[t - 1][1] * n[t][0] - n[t - 1][0] * n[t][1];
  return r <= 0;
}
function y5(n, t) {
  for (var e = t[0], r = t[1], i = !1, a = 0, o = n.length, c = o - 1; a < o; c = a++) {
    var l = n[a], u = l[0], f = l[1], s = n[c], h = s[0], g = s[1];
    f > r ^ g > r && e < (h - u) * (r - f) / (g - f) + u && (i = !i);
  }
  return i;
}
function M5(n, t) {
  var e = t.stream, r;
  if (!e) throw new Error("invalid projection");
  switch (n && n.type) {
    case "Feature":
      r = xu;
      break;
    case "FeatureCollection":
      r = m5;
      break;
    default:
      r = go;
      break;
  }
  return r(n, e);
}
function m5(n, t) {
  return {
    type: "FeatureCollection",
    features: n.features.map(function(e) {
      return xu(e, t);
    })
  };
}
function xu(n, t) {
  return {
    type: "Feature",
    id: n.id,
    properties: n.properties,
    geometry: go(n.geometry, t)
  };
}
function S5(n, t) {
  return {
    type: "GeometryCollection",
    geometries: n.geometries.map(function(e) {
      return go(e, t);
    })
  };
}
function go(n, t) {
  if (!n) return null;
  if (n.type === "GeometryCollection") return S5(n, t);
  var e;
  switch (n.type) {
    case "Point":
      e = Y0;
      break;
    case "MultiPoint":
      e = Y0;
      break;
    case "LineString":
      e = X0;
      break;
    case "MultiLineString":
      e = X0;
      break;
    case "Polygon":
      e = Ai;
      break;
    case "MultiPolygon":
      e = Ai;
      break;
    case "Sphere":
      e = Ai;
      break;
    default:
      return null;
  }
  return $n(n, t(e)), e.result();
}
var yn = [], Vn = [], Y0 = {
  point: function(n, t) {
    yn.push([n, t]);
  },
  result: function() {
    var n = yn.length ? yn.length < 2 ? { type: "Point", coordinates: yn[0] } : { type: "MultiPoint", coordinates: yn } : null;
    return yn = [], n;
  }
}, X0 = {
  lineStart: Be,
  point: function(n, t) {
    yn.push([n, t]);
  },
  lineEnd: function() {
    yn.length && (Vn.push(yn), yn = []);
  },
  result: function() {
    var n = Vn.length ? Vn.length < 2 ? { type: "LineString", coordinates: Vn[0] } : { type: "MultiLineString", coordinates: Vn } : null;
    return Vn = [], n;
  }
}, Ai = {
  polygonStart: Be,
  lineStart: Be,
  point: function(n, t) {
    yn.push([n, t]);
  },
  lineEnd: function() {
    var n = yn.length;
    if (n) {
      do
        yn.push(yn[0].slice());
      while (++n < 4);
      Vn.push(yn), yn = [];
    }
  },
  polygonEnd: Be,
  result: function() {
    if (!Vn.length) return null;
    var n = [], t = [];
    return Vn.forEach(function(e) {
      w5(e) ? n.push([e]) : t.push(e);
    }), t.forEach(function(e) {
      var r = e[0];
      n.some(function(i) {
        if (y5(i[0], r))
          return i.push(e), !0;
      }) || n.push([e]);
    }), Vn = [], n.length ? n.length > 1 ? { type: "MultiPolygon", coordinates: n } : { type: "Polygon", coordinates: n[0] } : null;
  }
};
function po(n) {
  var t = n(D, 0)[0] - n(-D, 0)[0];
  function e(r, i) {
    var a = z(r) < D, o = n(a ? r : r > 0 ? r - P : r + P, i), c = (o[0] - o[1]) * _n, l = (o[0] + o[1]) * _n;
    if (a) return [c, l];
    var u = t * _n, f = c > 0 ^ l > 0 ? -1 : 1;
    return [f * c - B(l) * u, f * l - B(c) * u];
  }
  return n.invert && (e.invert = function(r, i) {
    var a = (r + i) * _n, o = (i - r) * _n, c = z(a) < 0.5 * t && z(o) < 0.5 * t;
    if (!c) {
      var l = t * _n, u = a > 0 ^ o > 0 ? -1 : 1, f = -u * r + (o > 0 ? 1 : -1) * l, s = -u * i + (a > 0 ? 1 : -1) * l;
      a = (-f - s) * _n, o = (f - s) * _n;
    }
    var h = n.invert(a, o);
    return c || (h[0] += a > 0 ? P : -P), h;
  }), q(e).rotate([-90, -90, 45]).clipAngle(180 - 1e-3);
}
function b5() {
  return po(Zr).scale(176.423);
}
function Ru() {
  return po(Yr).scale(111.48);
}
function k5(n, t) {
  if (!(0 <= (t = +t) && t <= 20)) throw new Error("invalid digits");
  function e(u) {
    var f = u.length, s = 2, h = new Array(f);
    for (h[0] = +u[0].toFixed(t), h[1] = +u[1].toFixed(t); s < f; ) h[s] = u[s], ++s;
    return h;
  }
  function r(u) {
    return u.map(e);
  }
  function i(u) {
    for (var f = e(u[0]), s = [f], h = 1; h < u.length; h++) {
      var g = e(u[h]);
      (g.length > 2 || g[0] != f[0] || g[1] != f[1]) && (s.push(g), f = g);
    }
    return s.length === 1 && u.length > 1 && s.push(e(u[u.length - 1])), s;
  }
  function a(u) {
    return u.map(i);
  }
  function o(u) {
    if (u == null) return u;
    var f;
    switch (u.type) {
      case "GeometryCollection":
        f = { type: "GeometryCollection", geometries: u.geometries.map(o) };
        break;
      case "Point":
        f = { type: "Point", coordinates: e(u.coordinates) };
        break;
      case "MultiPoint":
        f = { type: u.type, coordinates: r(u.coordinates) };
        break;
      case "LineString":
        f = { type: u.type, coordinates: i(u.coordinates) };
        break;
      case "MultiLineString":
      case "Polygon":
        f = { type: u.type, coordinates: a(u.coordinates) };
        break;
      case "MultiPolygon":
        f = { type: "MultiPolygon", coordinates: u.coordinates.map(a) };
        break;
      default:
        return u;
    }
    return u.bbox != null && (f.bbox = u.bbox), f;
  }
  function c(u) {
    var f = { type: "Feature", properties: u.properties, geometry: o(u.geometry) };
    return u.id != null && (f.id = u.id), u.bbox != null && (f.bbox = u.bbox), f;
  }
  if (n != null) switch (n.type) {
    case "Feature":
      return c(n);
    case "FeatureCollection": {
      var l = { type: "FeatureCollection", features: n.features.map(c) };
      return n.bbox != null && (l.bbox = n.bbox), l;
    }
    default:
      return o(n);
  }
  return n;
}
function Au(n) {
  var t = b(n);
  function e(r, i) {
    var a = t ? Z(r * t / 2) / t : r / 2;
    if (!i) return [2 * a, -n];
    var o = 2 * un(a * b(i)), c = 1 / Z(i);
    return [
      b(o) * c,
      i + (1 - k(o)) * c - n
    ];
  }
  return e.invert = function(r, i) {
    if (z(i += n) < L) return [t ? 2 * un(t * r / 2) / t : r, 0];
    var a = r * r + i * i, o = 0, c = 10, l;
    do {
      var u = Z(o), f = 1 / k(o), s = a - 2 * i * o + o * o;
      o -= l = (u * s + 2 * (o - i)) / (2 + s * f * f + 2 * (o - i) * u);
    } while (z(l) > L && --c > 0);
    var h = r * (u = Z(o)), g = Z(z(i) < z(o + 1 / u) ? O(h) * 0.5 : pn(h) * 0.5 + P / 4) / b(o);
    return [
      t ? 2 * un(t * g) / t : 2 * g,
      o
    ];
  }, e;
}
function P5() {
  return Vt(Au).scale(131.215);
}
var Ln = [
  [0.9986, -0.062],
  [1, 0],
  [0.9986, 0.062],
  [0.9954, 0.124],
  [0.99, 0.186],
  [0.9822, 0.248],
  [0.973, 0.31],
  [0.96, 0.372],
  [0.9427, 0.434],
  [0.9216, 0.4958],
  [0.8962, 0.5571],
  [0.8679, 0.6176],
  [0.835, 0.6769],
  [0.7986, 0.7346],
  [0.7597, 0.7903],
  [0.7186, 0.8435],
  [0.6732, 0.8936],
  [0.6213, 0.9394],
  [0.5722, 0.9761],
  [0.5322, 1]
];
Ln.forEach(function(n) {
  n[1] *= 1.593415793900743;
});
function vo(n, t) {
  var e = xn(18, z(t) * 36 / P), r = Ot(e), i = e - r, a = (s = Ln[r])[0], o = s[1], c = (s = Ln[++r])[0], l = s[1], u = (s = Ln[xn(19, ++r)])[0], f = s[1], s;
  return [
    n * (c + i * (u - a) / 2 + i * i * (u - 2 * c + a) / 2),
    B(t) * (l + i * (f - o) / 2 + i * i * (f - 2 * l + o) / 2)
  ];
}
vo.invert = function(n, t) {
  var e = t * 90, r = xn(18, z(e / 5)), i = at(0, Ot(r));
  do {
    var a = Ln[i][1], o = Ln[i + 1][1], c = Ln[xn(19, i + 2)][1], l = c - a, u = c - 2 * o + a, f = 2 * (z(t) - o) / l, s = u / l, h = f * (1 - s * f * (1 - 2 * s * f));
    if (h >= 0 || i === 1) {
      e = (t >= 0 ? 5 : -5) * (h + r);
      var g = 50, d;
      do
        r = xn(18, z(e) / 5), i = Ot(r), h = r - i, a = Ln[i][1], o = Ln[i + 1][1], c = Ln[xn(19, i + 2)][1], e -= (d = B(t) * (o + h * (c - a) / 2 + h * h * (c - 2 * o + a) / 2) - t) * K;
      while (z(d) > zt && --g > 0);
      break;
    }
  } while (--i >= 0);
  var p = Ln[i][0], w = Ln[i + 1][0], E = Ln[xn(19, i + 2)][0];
  return [
    n / (w + h * (E - p) / 2 + h * h * (E - 2 * w + p) / 2),
    e * Y
  ];
};
function E5() {
  return q(vo).scale(152.63);
}
function x5(n) {
  function t(e, r) {
    var i = k(r), a = (n - 1) / (n - i * k(e));
    return [
      a * i * b(e),
      a * b(r)
    ];
  }
  return t.invert = function(e, r) {
    var i = e * e + r * r, a = R(i), o = (n - R(1 - i * (n + 1) / (n - 1))) / ((n - 1) / a + a / (n - 1));
    return [
      Q(e * o, a * R(1 - o * o)),
      a ? O(r * o / a) : 0
    ];
  }, t;
}
function zu(n, t) {
  var e = x5(n);
  if (!t) return e;
  var r = k(t), i = b(t);
  function a(o, c) {
    var l = e(o, c), u = l[1], f = u * i / (n - 1) + r;
    return [
      l[0] * r / f,
      u / f
    ];
  }
  return a.invert = function(o, c) {
    var l = (n - 1) / (n - 1 - c * i);
    return e.invert(l * o, l * c * r);
  }, a;
}
function R5() {
  var n = 2, t = 0, e = gn(zu), r = e(n, t);
  return r.distance = function(i) {
    return arguments.length ? e(n = +i, t) : n;
  }, r.tilt = function(i) {
    return arguments.length ? e(n, t = i * Y) : t * K;
  }, r.scale(432.147).clipAngle(pn(1 / n) * K - 1e-6);
}
var ni = 1e-4, Q0 = 1e4, wo = -180, la = wo + ni, Nu = 180, ua = Nu - ni, yo = -90, fa = yo + ni, Mo = 90, sa = Mo - ni;
function A5(n) {
  return n.length > 0;
}
function z5(n) {
  return Math.floor(n * Q0) / Q0;
}
function J0(n) {
  return n === yo || n === Mo ? [0, n] : [wo, z5(n)];
}
function mo(n) {
  var t = n[0], e = n[1], r = !1;
  return t <= la ? (t = wo, r = !0) : t >= ua && (t = Nu, r = !0), e <= fa ? (e = yo, r = !0) : e >= sa && (e = Mo, r = !0), r ? [t, e] : n;
}
function K0(n) {
  return n.map(mo);
}
function nc(n, t, e) {
  for (var r = 0, i = n.length; r < i; ++r) {
    var a = n[r].slice();
    e.push({ index: -1, polygon: t, ring: a });
    for (var o = 0, c = a.length; o < c; ++o) {
      var l = a[o], u = l[0], f = l[1];
      if (u <= la || u >= ua || f <= fa || f >= sa) {
        a[o] = mo(l);
        for (var s = o + 1; s < c; ++s) {
          var h = a[s], g = h[0], d = h[1];
          if (g > la && g < ua && d > fa && d < sa) break;
        }
        if (s === o + 1) continue;
        if (o) {
          var p = { index: -1, polygon: t, ring: a.slice(0, o + 1) };
          p.ring[p.ring.length - 1] = J0(f), e[e.length - 1] = p;
        } else e.pop();
        if (s >= c) break;
        e.push({ index: -1, polygon: t, ring: a = a.slice(s - 1) }), a[0] = J0(a[0][1]), o = -1, c = a.length;
      }
    }
  }
}
function tc(n) {
  var t, e = n.length, r = {}, i = {}, a, o, c, l, u;
  for (t = 0; t < e; ++t) {
    if (a = n[t], o = a.ring[0], l = a.ring[a.ring.length - 1], o[0] === l[0] && o[1] === l[1]) {
      a.polygon.push(a.ring), n[t] = null;
      continue;
    }
    a.index = t, r[o] = i[l] = a;
  }
  for (t = 0; t < e; ++t)
    if (a = n[t], a) {
      if (o = a.ring[0], l = a.ring[a.ring.length - 1], c = i[o], u = r[l], delete r[o], delete i[l], o[0] === l[0] && o[1] === l[1]) {
        a.polygon.push(a.ring);
        continue;
      }
      c ? (delete i[o], delete r[c.ring[0]], c.ring.pop(), n[c.index] = null, a = { index: -1, polygon: c.polygon, ring: c.ring.concat(a.ring) }, c === u ? a.polygon.push(a.ring) : (a.index = e++, n.push(r[a.ring[0]] = i[a.ring[a.ring.length - 1]] = a))) : u ? (delete r[l], delete i[u.ring[u.ring.length - 1]], a.ring.pop(), a = { index: e++, polygon: u.polygon, ring: a.ring.concat(u.ring) }, n[u.index] = null, n.push(r[a.ring[0]] = i[a.ring[a.ring.length - 1]] = a)) : (a.ring.push(a.ring[0]), a.polygon.push(a.ring));
    }
}
function ec(n) {
  var t = { type: "Feature", geometry: So(n.geometry) };
  return n.id != null && (t.id = n.id), n.bbox != null && (t.bbox = n.bbox), n.properties != null && (t.properties = n.properties), t;
}
function So(n) {
  if (n == null) return n;
  var t, e, r, i;
  switch (n.type) {
    case "GeometryCollection":
      t = { type: "GeometryCollection", geometries: n.geometries.map(So) };
      break;
    case "Point":
      t = { type: "Point", coordinates: mo(n.coordinates) };
      break;
    case "MultiPoint":
    case "LineString":
      t = { type: n.type, coordinates: K0(n.coordinates) };
      break;
    case "MultiLineString":
      t = { type: "MultiLineString", coordinates: n.coordinates.map(K0) };
      break;
    case "Polygon": {
      var a = [];
      nc(n.coordinates, a, e = []), tc(e), t = { type: "Polygon", coordinates: a };
      break;
    }
    case "MultiPolygon": {
      e = [], r = -1, i = n.coordinates.length;
      for (var o = new Array(i); ++r < i; ) nc(n.coordinates[r], o[r] = [], e);
      tc(e), t = { type: "MultiPolygon", coordinates: o.filter(A5) };
      break;
    }
    default:
      return n;
  }
  return n.bbox != null && (t.bbox = n.bbox), t;
}
function N5(n) {
  if (n == null) return n;
  switch (n.type) {
    case "Feature":
      return ec(n);
    case "FeatureCollection": {
      var t = { type: "FeatureCollection", features: n.features.map(ec) };
      return n.bbox != null && (t.bbox = n.bbox), t;
    }
    default:
      return So(n);
  }
}
function bo(n, t) {
  var e = Z(t / 2), r = b(Tn * e);
  return [
    n * (0.74482 - 0.34588 * r * r),
    1.70711 * e
  ];
}
bo.invert = function(n, t) {
  var e = t / 1.70711, r = b(Tn * e);
  return [
    n / (0.74482 - 0.34588 * r * r),
    2 * un(e)
  ];
};
function $5() {
  return q(bo).scale(146.153);
}
function $u(n, t, e) {
  var r = de(t, e), i = r(0.5), a = Ct([-i[0], -i[1]])(t), o = r.distance / 2, c = -O(b(a[1] * Y) / b(o)), l = [-i[0], -i[1], -(a[0] > 0 ? P - c : c) * K], u = q(n(o)).rotate(l), f = Ct(l), s = u.center;
  return delete u.rotate, u.center = function(h) {
    return arguments.length ? s(f(h)) : f.invert(s());
  }, u.clipAngle(90);
}
function Tu(n) {
  var t = k(n);
  function e(r, i) {
    var a = Me(r, i);
    return a[0] *= t, a;
  }
  return e.invert = function(r, i) {
    return Me.invert(r / t, i);
  }, e;
}
function T5() {
  return Lu([-158, 21.5], [-77, 39]).clipAngle(60).scale(400);
}
function Lu(n, t) {
  return $u(Tu, n, t);
}
function Iu(n) {
  if (!(n *= 2)) return vt;
  var t = -n / 2, e = -t, r = n * n, i = Z(e), a = 0.5 / b(e);
  function o(c, l) {
    var u = pn(k(l) * k(c - t)), f = pn(k(l) * k(c - e)), s = l < 0 ? -1 : 1;
    return u *= u, f *= f, [
      (u - f) / (2 * n),
      s * R(4 * r * f - (r - u + f) * (r - u + f)) / (2 * n)
    ];
  }
  return o.invert = function(c, l) {
    var u = l * l, f = k(R(u + (h = c + t) * h)), s = k(R(u + (h = c + e) * h)), h, g;
    return [
      Q(g = f - s, h = (f + s) * i),
      (l < 0 ? -1 : 1) * pn(R(h * h + g * g) * a)
    ];
  }, o;
}
function L5() {
  return ko([-158, 21.5], [-77, 39]).clipAngle(130).scale(122.571);
}
function ko(n, t) {
  return $u(Iu, n, t);
}
function Po(n, t) {
  if (z(t) < L) return [n, 0];
  var e = z(t / D), r = O(e);
  if (z(n) < L || z(z(t) - D) < L) return [0, B(t) * P * Z(r / 2)];
  var i = k(r), a = z(P / n - n / P) / 2, o = a * a, c = i / (e + i - 1), l = c * (2 / e - 1), u = l * l, f = u + o, s = c - u, h = o + c;
  return [
    B(n) * P * (a * s + R(o * s * s - f * (c * c - u))) / f,
    B(t) * P * (l * h - a * R((o + 1) * f - h * h)) / f
  ];
}
Po.invert = function(n, t) {
  if (z(t) < L) return [n, 0];
  if (z(n) < L) return [0, D * b(2 * un(t / P))];
  var e = (n /= P) * n, r = (t /= P) * t, i = e + r, a = i * i, o = -z(t) * (1 + i), c = o - 2 * r + e, l = -2 * o + 1 + 2 * r + a, u = r / l + (2 * c * c * c / (l * l * l) - 9 * o * c / (l * l)) / 27, f = (o - c * c / (3 * l)) / l, s = 2 * R(-f / 3), h = pn(3 * u / (f * s)) / 3;
  return [
    P * (i - 1 + R(1 + 2 * (e - r) + a)) / (2 * n),
    B(t) * P * (-s * k(h + P / 3) - c / (3 * l))
  ];
};
function I5() {
  return q(Po).scale(79.4183);
}
function Eo(n, t) {
  if (z(t) < L) return [n, 0];
  var e = z(t / D), r = O(e);
  if (z(n) < L || z(z(t) - D) < L) return [0, B(t) * P * Z(r / 2)];
  var i = k(r), a = z(P / n - n / P) / 2, o = a * a, c = i * (R(1 + o) - a * i) / (1 + o * e * e);
  return [
    B(n) * P * c,
    B(t) * P * R(1 - c * (2 * a + c))
  ];
}
Eo.invert = function(n, t) {
  if (!n) return [0, D * b(2 * un(t / P))];
  var e = z(n / P), r = (1 - e * e - (t /= P) * t) / (2 * e), i = r * r, a = R(i + 1);
  return [
    B(n) * P * (a - r),
    B(t) * D * b(2 * Q(R((1 - 2 * r * e) * (r + a) - e), R(a + r + e)))
  ];
};
function D5() {
  return q(Eo).scale(79.4183);
}
function xo(n, t) {
  if (z(t) < L) return [n, 0];
  var e = t / D, r = O(e);
  if (z(n) < L || z(z(t) - D) < L) return [0, P * Z(r / 2)];
  var i = (P / n - n / P) / 2, a = e / (1 + k(r));
  return [
    P * (B(n) * R(i * i + 1 - a * a) - i),
    P * a
  ];
}
xo.invert = function(n, t) {
  if (!t) return [n, 0];
  var e = t / P, r = (P * P * (1 - e * e) - n * n) / (2 * P * n);
  return [
    n ? P * (B(n) * R(r * r + 1) - r) : 0,
    D * b(2 * un(e))
  ];
};
function _5() {
  return q(xo).scale(79.4183);
}
function Ro(n, t) {
  if (!t) return [n, 0];
  var e = z(t);
  if (!n || e === D) return [0, t];
  var r = e / D, i = r * r, a = (8 * r - i * (i + 2) - 5) / (2 * i * (r - 1)), o = a * a, c = r * a, l = i + o + 2 * c, u = r + 3 * a, f = n / D, s = f + 1 / f, h = B(z(n) - D) * R(s * s - 4), g = h * h, d = l * (i + o * g - 1) + (1 - i) * (i * (u * u + 4 * o) + 12 * c * o + 4 * o * o), p = (h * (l + o - 1) + 2 * R(d)) / (4 * l + g);
  return [
    B(n) * D * p,
    B(t) * D * R(1 + h * z(p) - p * p)
  ];
}
Ro.invert = function(n, t) {
  var e;
  if (!n || !t) return [n, t];
  var r = B(t);
  t = z(t) / P;
  var i = B(n) * n / D, a = (i * i - 1 + 4 * t * t) / z(i), o = a * a, c = t * (2 - (t > 0.5 ? xn(t, z(n)) : 0)), l = n * n + t * t, u = 50;
  do {
    var f = c * c, s = (8 * c - f * (f + 2) - 5) / (2 * f * (c - 1)), h = (3 * c - f * c - 10) / (2 * f * c), g = s * s, d = c * s, p = c + s, w = p * p, E = c + 3 * s, x = w * (f + g * o - 1) + (1 - f) * (f * (E * E + 4 * g) + g * (12 * d + 4 * g)), m = -2 * p * (4 * d * g + (1 - 4 * f + 3 * f * f) * (1 + h) + g * (-6 + 14 * f - o + (-8 + 8 * f - 2 * o) * h) + d * (-8 + 12 * f + (-10 + 10 * f - o) * h)), S = R(x), A = a * (w + g - 1) + 2 * S - i * (4 * w + o), v = a * (2 * s * h + 2 * p * (1 + h)) + m / S - 8 * p * (a * (-1 + g + w) + 2 * S) * (1 + h) / (o + 4 * w);
    c -= e = A / v;
  } while (e * l * l > L && --u > 0);
  return [
    B(n) * (R(a * a + 4) + a) * P / 4,
    r * D * c
  ];
};
function q5() {
  return q(Ro).scale(127.16);
}
function C5(n, t, e, r, i) {
  function a(o, c) {
    var l = e * b(r * c), u = R(1 - l * l), f = R(2 / (1 + u * k(o *= i)));
    return [
      n * u * f * b(o),
      t * l * f
    ];
  }
  return a.invert = function(o, c) {
    var l = o / n, u = c / t, f = R(l * l + u * u), s = 2 * O(f / 2);
    return [
      Q(o * Z(s), n * f) / i,
      f && O(c * b(s) / (t * e * f)) / r
    ];
  }, a;
}
function Du(n, t, e, r) {
  var i = P / 3;
  n = at(n, L), t = at(t, L), n = xn(n, D), t = xn(t, P - L), e = at(e, 0), e = xn(e, 100 - L), r = at(r, L);
  var a = e / 100 + 1, o = r / 100, c = pn(a * k(i)) / i, l = b(n) / b(c * D), u = t / P, f = R(o * b(n / 2) / b(t / 2)), s = f / R(u * l * c), h = 1 / (f * R(u * l * c));
  return C5(s, h, l, c, u);
}
function _u() {
  var n = 65 * Y, t = 60 * Y, e = 20, r = 200, i = gn(Du), a = i(n, t, e, r);
  return a.poleline = function(o) {
    return arguments.length ? i(n = +o * Y, t, e, r) : n * K;
  }, a.parallels = function(o) {
    return arguments.length ? i(n, t = +o * Y, e, r) : t * K;
  }, a.inflation = function(o) {
    return arguments.length ? i(n, t, e = +o, r) : e;
  }, a.ratio = function(o) {
    return arguments.length ? i(n, t, e, r = +o) : r;
  }, a.scale(163.775);
}
function F5() {
  return _u().poleline(65).parallels(60).inflation(0).ratio(200).scale(172.633);
}
var qu = 4 * P + 3 * R(3), rc = 2 * R(2 * P * R(3) / qu), Cu = _a(rc * R(3) / P, rc, qu / 6);
function G5() {
  return q(Cu).scale(176.84);
}
function Ao(n, t) {
  return [n * R(1 - 3 * t * t / (P * P)), t];
}
Ao.invert = function(n, t) {
  return [n / R(1 - 3 * t * t / (P * P)), t];
};
function O5() {
  return q(Ao).scale(152.63);
}
function zo(n, t) {
  var e = k(t), r = k(n) * e, i = 1 - r, a = k(n = Q(b(n) * e, -b(t))), o = b(n);
  return e = R(1 - r * r), [
    o * e - a * i,
    -a * e - o * i
  ];
}
zo.invert = function(n, t) {
  var e = (n * n + t * t) / -2, r = R(-e * (2 + e)), i = t * e + n * r, a = n * e - t * r, o = R(a * a + i * i);
  return [
    Q(r * i, o * (1 + e)),
    o ? -O(r * a / o) : 0
  ];
};
function H5() {
  return q(zo).rotate([0, -90, 45]).scale(124.75).clipAngle(180 - 1e-3);
}
function No(n, t) {
  var e = jr(n, t);
  return [
    (e[0] + n / D) / 2,
    (e[1] + t) / 2
  ];
}
No.invert = function(n, t) {
  var e = n, r = t, i = 25;
  do {
    var a = k(r), o = b(r), c = b(2 * r), l = o * o, u = a * a, f = b(e), s = k(e / 2), h = b(e / 2), g = h * h, d = 1 - u * s * s, p = d ? pn(a * s) * R(w = 1 / d) : w = 0, w, E = 0.5 * (2 * p * a * h + e / D) - n, x = 0.5 * (p * o + r) - t, m = 0.5 * w * (u * g + p * a * s * l) + 0.5 / D, S = w * (f * c / 4 - p * o * h), A = 0.125 * w * (c * h - p * o * u * f), v = 0.5 * w * (l * s + p * g * a) + 0.5, M = S * A - v * m, T = (x * S - E * v) / M, _ = (E * A - x * m) / M;
    e -= T, r -= _;
  } while ((z(T) > L || z(_) > L) && --i > 0);
  return [e, r];
};
function j5() {
  return q(No).scale(158.837);
}
const W5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAiry: f3,
  geoAiryRaw: Bl,
  geoAitoff: s3,
  geoAitoffRaw: jr,
  geoArmadillo: h3,
  geoArmadilloRaw: Zl,
  geoAugust: g3,
  geoAugustRaw: Wr,
  geoBaker: p3,
  geoBakerRaw: Ia,
  geoBerghaus: v3,
  geoBerghausRaw: Yl,
  geoBertin1953: y3,
  geoBertin1953Raw: Ql,
  geoBoggs: m3,
  geoBoggsRaw: Ur,
  geoBonne: b3,
  geoBonneRaw: nu,
  geoBottomley: k3,
  geoBottomleyRaw: tu,
  geoBromley: P3,
  geoBromleyRaw: eu,
  geoChamberlin: iu,
  geoChamberlinAfrica: x3,
  geoChamberlinRaw: ru,
  geoCollignon: R3,
  geoCollignonRaw: Zn,
  geoCraig: A3,
  geoCraigRaw: au,
  geoCraster: z3,
  geoCrasterRaw: qa,
  geoCylindricalEqualArea: N3,
  geoCylindricalEqualAreaRaw: Ca,
  geoCylindricalStereographic: $3,
  geoCylindricalStereographicRaw: ou,
  geoEckert1: T3,
  geoEckert1Raw: Fa,
  geoEckert2: L3,
  geoEckert2Raw: Ga,
  geoEckert3: I3,
  geoEckert3Raw: Oa,
  geoEckert4: D3,
  geoEckert4Raw: Ha,
  geoEckert5: _3,
  geoEckert5Raw: ja,
  geoEckert6: q3,
  geoEckert6Raw: Wa,
  geoEisenlohr: C3,
  geoEisenlohrRaw: Va,
  geoFahey: F3,
  geoFaheyRaw: Ua,
  geoFoucaut: G3,
  geoFoucautRaw: Ba,
  geoFoucautSinusoidal: O3,
  geoFoucautSinusoidalRaw: cu,
  geoGilbert: H3,
  geoGingery: j3,
  geoGingeryRaw: lu,
  geoGinzburg4: W3,
  geoGinzburg4Raw: uu,
  geoGinzburg5: V3,
  geoGinzburg5Raw: fu,
  geoGinzburg6: U3,
  geoGinzburg6Raw: su,
  geoGinzburg8: B3,
  geoGinzburg8Raw: Za,
  geoGinzburg9: Z3,
  geoGinzburg9Raw: hu,
  geoGringorten: Q3,
  geoGringortenQuincuncial: b5,
  geoGringortenRaw: Zr,
  geoGuyou: ed,
  geoGuyouRaw: Yr,
  geoHammer: w3,
  geoHammerRaw: Vr,
  geoHammerRetroazimuthal: rd,
  geoHammerRetroazimuthalRaw: du,
  geoHealpix: ud,
  geoHealpixRaw: pu,
  geoHill: fd,
  geoHillRaw: vu,
  geoHomolosine: hd,
  geoHomolosineRaw: Jr,
  geoHufnagel: gd,
  geoHufnagelRaw: wu,
  geoHyperelliptical: pd,
  geoHyperellipticalRaw: yu,
  geoInterrupt: Mt,
  geoInterruptedBoggs: Md,
  geoInterruptedHomolosine: Sd,
  geoInterruptedMollweide: kd,
  geoInterruptedMollweideHemispheres: Ed,
  geoInterruptedQuarticAuthalic: Kd,
  geoInterruptedSinuMollweide: Rd,
  geoInterruptedSinusoidal: zd,
  geoKavrayskiy7: Nd,
  geoKavrayskiy7Raw: Xa,
  geoLagrange: $d,
  geoLagrangeRaw: Mu,
  geoLarrivee: Td,
  geoLarriveeRaw: Qa,
  geoLaskowski: Ld,
  geoLaskowskiRaw: Ja,
  geoLittrow: Id,
  geoLittrowRaw: Ka,
  geoLoximuthal: Dd,
  geoLoximuthalRaw: mu,
  geoMiller: _d,
  geoMillerRaw: no,
  geoModifiedStereographic: Ut,
  geoModifiedStereographicAlaska: Hd,
  geoModifiedStereographicGs48: jd,
  geoModifiedStereographicGs50: Wd,
  geoModifiedStereographicLee: Ud,
  geoModifiedStereographicMiller: Vd,
  geoModifiedStereographicRaw: Su,
  geoMollweide: M3,
  geoMollweideRaw: yt,
  geoMtFlatPolarParabolic: Bd,
  geoMtFlatPolarParabolicRaw: to,
  geoMtFlatPolarQuartic: Zd,
  geoMtFlatPolarQuarticRaw: eo,
  geoMtFlatPolarSinusoidal: Yd,
  geoMtFlatPolarSinusoidalRaw: ro,
  geoNaturalEarth2: Xd,
  geoNaturalEarth2Raw: io,
  geoNellHammer: Qd,
  geoNellHammerRaw: ao,
  geoNicolosi: n5,
  geoNicolosiRaw: oo,
  geoPatterson: a5,
  geoPattersonRaw: so,
  geoPeirceQuincuncial: Ru,
  geoPolyconic: o5,
  geoPolyconicRaw: ho,
  geoPolyhedral: Kr,
  geoPolyhedralButterfly: g5,
  geoPolyhedralCollignon: d5,
  geoPolyhedralWaterman: p5,
  geoProject: M5,
  geoQuantize: k5,
  geoQuincuncial: po,
  geoRectangularPolyconic: P5,
  geoRectangularPolyconicRaw: Au,
  geoRobinson: E5,
  geoRobinsonRaw: vo,
  geoSatellite: R5,
  geoSatelliteRaw: zu,
  geoSinuMollweide: sd,
  geoSinuMollweideRaw: Qr,
  geoSinusoidal: S3,
  geoSinusoidalRaw: lt,
  geoStitch: N5,
  geoTimes: $5,
  geoTimesRaw: bo,
  geoTwoPointAzimuthal: Lu,
  geoTwoPointAzimuthalRaw: Tu,
  geoTwoPointAzimuthalUsa: T5,
  geoTwoPointEquidistant: ko,
  geoTwoPointEquidistantRaw: Iu,
  geoTwoPointEquidistantUsa: L5,
  geoVanDerGrinten: I5,
  geoVanDerGrinten2: D5,
  geoVanDerGrinten2Raw: Eo,
  geoVanDerGrinten3: _5,
  geoVanDerGrinten3Raw: xo,
  geoVanDerGrinten4: q5,
  geoVanDerGrinten4Raw: Ro,
  geoVanDerGrintenRaw: Po,
  geoWagner: _u,
  geoWagner4: G5,
  geoWagner4Raw: Cu,
  geoWagner6: O5,
  geoWagner6Raw: Ao,
  geoWagner7: F5,
  geoWagnerRaw: Du,
  geoWiechel: H5,
  geoWiechelRaw: zo,
  geoWinkel3: j5,
  geoWinkel3Raw: No
}, Symbol.toStringTag, { value: "Module" })), le = Math.PI / 180, ue = 180 / Math.PI, zi = /* @__PURE__ */ new WeakMap();
function V5(n) {
  return zi.has(n) || zi.set(n, {}), zi.get(n);
}
function Ni(n) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    n.redraw();
    return;
  }
  n.redrawFrameId !== null && n.redrawFrameId !== void 0 || (n.redrawFrameId = window.requestAnimationFrame(() => {
    n.redrawFrameId = null, n.redraw();
  }));
}
function U5(n) {
  n.tweenFrameId !== null && n.tweenFrameId !== void 0 && (window.cancelAnimationFrame(n.tweenFrameId), n.tweenFrameId = null);
}
function Fu(n, t, e) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    e(1);
    return;
  }
  if (U5(n), !t || t <= 0) {
    e(1);
    return;
  }
  const r = performance.now(), i = (a) => {
    const o = Math.min(1, (a - r) / t);
    e(o), o < 1 ? n.tweenFrameId = window.requestAnimationFrame(i) : n.tweenFrameId = null;
  };
  n.tweenFrameId = window.requestAnimationFrame(i);
}
function ic(n) {
  return `geo${n.charAt(0).toUpperCase()}${n.slice(1)}`;
}
function B5(n) {
  return n === "naturalEarth" ? Nl : n === "quincuncial" ? Ru : mh[ic(n)] || W5[ic(n)];
}
function Z5(n, t, e) {
  const r = e * ue;
  if (t === "airy" && typeof n.radius == "function") {
    n.radius(r);
    return;
  }
  if (["armadillo", "bonne", "craig", "cylindricalEqualArea", "cylindricalStereographic", "loximuthal", "rectangularPolyconic"].includes(t) && typeof n.parallel == "function") {
    n.parallel(r);
    return;
  }
  if (["berghaus", "healpix"].includes(t) && typeof n.lobes == "function") {
    n.lobes(Math.max(1, Math.round(e)));
    return;
  }
  if (t === "hammer" && typeof n.coefficient == "function") {
    n.coefficient(e);
    return;
  }
  if (t === "hill" && typeof n.ratio == "function") {
    n.ratio(e);
    return;
  }
  if (t === "lagrange" && typeof n.spacing == "function") {
    n.spacing(e);
    return;
  }
}
function Y5(n, t) {
  let e;
  if (n === "twoPointEquidistant") {
    const i = (t ?? Math.PI / 2) * ue / 2;
    e = ko([-i, 0], [i, 0]);
  } else {
    const r = B5(n);
    if (!r)
      throw new Error(`Unsupported projection "${n}" in current d3-geo stack.`);
    e = r();
  }
  return t !== null && Z5(e, n, t), typeof e.reflectX == "function" && e.reflectX(!0), e;
}
function $i(n, t, e) {
  return Math.min(Math.max(n, t), e);
}
function ac(n, t) {
  const e = t.getBoundingClientRect();
  return [n.clientX - e.left, n.clientY - e.top];
}
function X5(n, t) {
  let e = null, r = null, i = [0, 0], a = null, o = sc(t.rotate()), c = { r: t.rotate(), k: t.scale() }, l = [0, 1 / 0];
  const u = (d) => {
    var p;
    !e || d.button !== 0 || (r = d.pointerId, i = ac(d, e), o = sc(t.rotate()), a = fc(t, i), (p = e.setPointerCapture) == null || p.call(e, d.pointerId), d.preventDefault());
  }, f = (d) => {
    if (!e || r === null || d.pointerId !== r)
      return;
    t.scale(c.k);
    const p = ac(d, e), w = K5(a, fc(t, p));
    t.rotate(c.r = np(o = w ? hc(o, w) : hc(J5(t, i, p), o))), i = p, Ni(n);
  }, s = (d) => {
    r === null || d.pointerId !== r || (r = null, Ni(n));
  }, h = (d) => {
    if (!e)
      return;
    d.preventDefault();
    const p = Math.pow(2, -d.deltaY * (d.deltaMode ? 25e-4 : 2e-3)), w = $i(c.k * p, l[0], l[1]);
    w !== c.k && (c.k = w, t.scale(c.k), Ni(n));
  }, g = {};
  return g.bind = function(d) {
    return e === d || (g.unbind(), e = d, e.style.touchAction = "none", e.addEventListener("pointerdown", u), e.addEventListener("wheel", h, { passive: !1 }), window.addEventListener("pointermove", f), window.addEventListener("pointerup", s), window.addEventListener("pointercancel", s)), g;
  }, g.unbind = function() {
    return e && (e.removeEventListener("pointerdown", u), e.removeEventListener("wheel", h), window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", s), window.removeEventListener("pointercancel", s), r = null, e = null), g;
  }, g.projection = function(d) {
    return arguments.length ? (t = d, c = { r: t.rotate(), k: t.scale() }, g) : t;
  }, g.scaleExtent = function(d) {
    return !arguments.length || !d ? l.slice() : (l = [d[0], d[1]], c.k = $i(c.k, l[0], l[1]), t.scale(c.k), g);
  }, g.scale = function(d) {
    return !arguments.length || d === void 0 ? c.k : (c.k = $i(d, l[0], l[1]), t.scale(c.k), g);
  }, g;
}
function oc(n) {
  var r, i;
  if (n.config.interactive && (!n.geoZoom || !n.parentElement || !n.canvas))
    throw new Error("You must init parentElement and geoZoom first.");
  const t = V5(n), e = typeof n.parentElement == "string" ? document.querySelector(n.parentElement) : n.parentElement;
  if (n.config.interactive) {
    const a = n.canvas.node();
    if (!a)
      throw new Error("Canvas node is missing.");
    n.geoZoom.bind(a), t.dblclickTarget && t.dblclickHandler && t.dblclickTarget !== e && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0), e instanceof HTMLElement && !t.dblclickHandler && (t.dblclickHandler = (o) => {
      o.preventDefault(), n.zoomBy(1.5625);
    }, t.dblclickTarget = e, e.addEventListener("dblclick", t.dblclickHandler));
  } else
    (i = (r = n.geoZoom) == null ? void 0 : r.unbind) == null || i.call(r), n.canvas.attr("style", "cursor: default!important"), t.dblclickTarget && t.dblclickHandler && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0);
  t.resizeHandler || (t.resizeHandler = a3(() => Q5(n), 1e3), window.addEventListener("resize", t.resizeHandler));
}
function cc(n) {
  var t, e;
  if ((e = (t = n.geoZoom) == null ? void 0 : t.unbind) == null || e.call(t), n.projection = Hf[n.config.projection], !n.projection)
    throw new Error(`Unsupported projection "${n.config.projection}". Choose one from constants.PROJECTIONS.`);
  n.mapGeoProjection = Y5(n.config.projection, n.projection.arg).rotate([0, 0, 0]), n.map = bl().projection(n.mapGeoProjection).context(n.ctx), n.geoZoom = X5(n, n.mapGeoProjection);
}
function lc(n) {
  let t = [];
  n.config.follow === "center" && "center" in n.config ? t = ar(n.config.center) : n.config.follow === "zenith" && (t = ar(n.zenith)), t && n.mapGeoProjection.rotate(t);
}
function Ze(n) {
  const t = document.getElementById(n.config.container);
  if (!t)
    throw new Error(`A parent could not be find with ID ${n.config.container}.`);
  const { height: e, width: r } = t.getBoundingClientRect();
  n.setup.container.w = r, n.setup.container.h = e, n.setup.canvas.w = r + (n.config.background.thickness || 1.5), n.setup.canvas.h = e + (n.config.background.thickness || 1.5), n.setup.canvas.top = n.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), n.setup.canvas.left = 0, n.setup.pixelRatio = window.devicePixelRatio || 1, n.canvas.style("top", n.setup.canvas.top + "px").style("left", n.setup.canvas.left + "px").style("width", n.setup.canvas.w + "px").style("height", n.setup.canvas.h + "px").attr("width", n.setup.canvas.w * n.setup.pixelRatio).attr("height", n.setup.canvas.h * n.setup.pixelRatio), n.ctx.setTransform(n.setup.pixelRatio, 0, 0, n.setup.pixelRatio, 0, 0);
}
function Ye(n) {
  n.setup.scale = (n.projection ? n.projection.scale : 1) * n.setup.container.w / 1024, n.mapGeoProjection.translate([n.setup.canvas.w / 2, n.setup.canvas.h / 2]).scale(n.setup.scale * n.setup.zoom.level).clipAngle(n.projection.clip ? 90 : null), n.geoZoom.scaleExtent([n.setup.scale * 0.5, n.setup.scale * n.setup.zoom.extent]).scale(n.setup.scale * n.setup.zoom.level);
}
function Q5(n) {
  Ze(n), Ye(n), n.redraw();
}
function Ti(n) {
  const t = n.config.center || [0, 0, 0], e = n.mapGeoProjection.rotate(), r = n.mapGeoProjection.scale(), i = n.config.orientationfixed, a = e2(xt(t, n.config.center), 2), o = xt([t[2], 0], [n.config.center[2], 0]);
  if (a < Wo && o < Wo || !n.config.animate) {
    const h = ar(n.config.center);
    return n.mapGeoProjection.rotate(h), n.redraw(), 0;
  }
  let c = qf, l = null, u = null, f = null;
  const s = n.projection.scale * n.setup.container.w / 1024;
  return r > s * _f ? u = da(r, s) : u = () => r, o === 0 ? f = () => e[2] : f = r2(t[2], n.config.center[2]), a > 3.14 && (n.config.center[0] -= 0.01), n.config.orientationfixed = !1, a === 0 ? l = () => n.config.center : l = de(t, n.config.center), c = a !== 0 ? c * a : c * o, Fu(n, c, (h) => {
    const g = ar(l(h));
    g[2] = f(h);
    const d = h < 0.5 ? u(h) : u(1 - h);
    g[1] = e[1], n.geoZoom.scale(d), n.mapGeoProjection.rotate(g), n.redraw();
  }), n.config.orientationfixed = i, c;
}
function uc(n, t, e) {
  const r = n.geoZoom.scaleExtent(), i = n.mapGeoProjection.scale(), a = Math.min(Math.max(r[0], t), r[1]);
  if (!n.config.animate && !e)
    return n.geoZoom.scale(a), n.redraw(), 0;
  const o = Cf * Math.sqrt(Math.abs(1 - t / i)), c = da(i, a);
  return Fu(n, o, (l) => {
    n.geoZoom.scale(c(l)), n.redraw();
  }), o;
}
function J5(n, t, e) {
  const r = n.translate(), i = Math.atan2(t[1] - r[1], t[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(i / 2), 0, 0, Math.sin(i / 2)];
}
function fc(n, t) {
  const e = n.invert(t);
  return e && isFinite(e[0]) && isFinite(e[1]) ? tp(e) : null;
}
function sc(n) {
  const t = 0.5 * n[0] * le, e = 0.5 * n[1] * le, r = 0.5 * n[2] * le, i = Math.sin(t), a = Math.cos(t), o = Math.sin(e), c = Math.cos(e), l = Math.sin(r), u = Math.cos(r);
  return [
    a * c * u + i * o * l,
    i * c * u - a * o * l,
    a * o * u + i * c * l,
    a * c * l - i * o * u
  ];
}
function hc(n, t) {
  const e = n[0], r = n[1], i = n[2], a = n[3], o = t[0], c = t[1], l = t[2], u = t[3];
  return [
    e * o - r * c - i * l - a * u,
    e * c + r * o + i * u - a * l,
    e * l - r * u + i * o + a * c,
    e * u + r * l - i * c + a * o
  ];
}
function K5(n, t) {
  if (!n || !t)
    return;
  const e = ep(n, t), r = Math.sqrt(gc(e, e)), i = 0.5 * Math.acos(Math.max(-1, Math.min(1, gc(n, t)))), a = Math.sin(i) / r;
  return r && [Math.cos(i), e[2] * a, -e[1] * a, e[0] * a];
}
function np(n) {
  return [
    Math.atan2(2 * (n[0] * n[1] + n[2] * n[3]), 1 - 2 * (n[1] * n[1] + n[2] * n[2])) * ue,
    Math.asin(Math.max(-1, Math.min(1, 2 * (n[0] * n[2] - n[3] * n[1])))) * ue,
    Math.atan2(2 * (n[0] * n[3] + n[1] * n[2]), 1 - 2 * (n[2] * n[2] + n[3] * n[3])) * ue
  ];
}
function tp(n) {
  const t = n[0] * le, e = n[1] * le, r = Math.cos(e);
  return [
    r * Math.cos(t),
    r * Math.sin(t),
    Math.sin(e)
  ];
}
function gc(n, t) {
  let e = 0;
  for (let r = 0; r < n.length; ++r)
    e += n[r] * t[r];
  return e;
}
function ep(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
const cp = function(n = {}) {
  const t = n2(n);
  return t.updateConfig = async function(e = {}) {
    t.config = jc(t.config, e), "projection" in e && cc(t), "transform" in e && lc(t), "projection" in e || "transform" in e ? (Ye(t), oc(t), await yi(t), Ze(t)) : await yi(t);
  }, t.setTheme = async function(e) {
    await t.updateConfig({ theme: e }), t.redraw();
  }, t.updateSizes = function() {
    Ze(t), Ye(t);
  }, t.redraw = function() {
    Zh(t), Dl(t), T0(t), t.config.mw.show && Fh(t), t.config.lines.graticule.show && L0(t), Ch(t), t.config.constellations.bounds && Gh(t), t.config.constellations.lines && Oh(t), t.config.constellations.names && Hh(t), t.config.stars.show && jh(t), t.config.dsos.show && Wh(t), t.config.planets.show && Vh(t), t.config.horizon.show && Uh(t), rg(t), ig(t), t.config.daylight.show && Bh(t), Nr(t);
  }, t.zoomBy = function(e) {
    !e || e === 1 || uc(t, t.mapGeoProjection.scale() * e);
  }, t.zoomTo = function(e, r = !1) {
    uc(t, e, r);
  }, t.setDate = function(e, r = !1) {
    t.date = e, t.config.follow === "zenith" ? (t.config.center = or(t.date, t.location, t.config.transform), Ti(t)) : t.redraw();
  }, t.setLocation = function(e, r, i = !1) {
    t.location = e || { latitude: 0, longitude: 0 }, t.date = r || t.date, t.config.follow === "zenith" ? (t.config.center = or(t.date, t.location, t.config.transform), Ti(t)) : t.redraw();
  }, t.centerCoordinates = function(e, r = !1) {
    t.config.center = i2(e, t.config.transform), Ti(t);
  }, t.addCustomPoints = function(e) {
    t.customData.points.features.push(...e.map((r) => ({
      type: "Feature",
      id: r.name,
      properties: {
        name: r.name
      },
      geometry: {
        type: "Point",
        coordinates: pt(
          "Point",
          te(r.coordinates),
          t.config.transform
        )
      }
    })));
  }, t.clearCustomPoints = function() {
    t.customData.points.features = [];
  }, t.addCustomLines = function(e) {
    t.customData.lines.features.push(...e.map((r) => ({
      type: "Feature",
      id: r.name,
      properties: {
        labels: r.labels.map((i) => ({
          ...i,
          coordinates: pt(
            "Point",
            te(i.coordinates),
            t.config.transform
          )
        })),
        style: r.options
      },
      geometry: {
        type: "MultiLineString",
        coordinates: [
          pt(
            "MultiLineString",
            r.coordinatesList.map(te),
            t.config.transform
          )
        ]
      }
    })));
  }, t.clearCustomLines = function() {
    t.customData.lines.features = [];
  }, t.clearAllCustomData = function() {
    t.customData = Rc;
  }, t.start = async function() {
    t2(t), cc(t), lc(t), oc(t), Ze(t), Ye(t), ql(t), _l(t), T0(t), Nr(t), t.config.lines.graticule.show && (Cl(t), L0(t)), await yi(t), t.geoZoom.scale(t.mapGeoProjection.scale()), t.mapGeoProjection.scale(t.mapGeoProjection.scale()), t.redraw(), t.ready = !0;
  }, t;
};
export {
  G1 as defaultSkymapTheme,
  O1 as getSkymapThemeConfig,
  li as isSkymapThemeName,
  op as skymapThemes,
  cp as useSkymaps
};
