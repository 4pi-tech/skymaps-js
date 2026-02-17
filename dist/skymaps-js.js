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
  function i(c, l, u = 0, s = c.length) {
    if (u < s) {
      if (t(l, l) !== 0) return s;
      do {
        const f = u + s >>> 1;
        e(c[f], l) < 0 ? u = f + 1 : s = f;
      } while (u < s);
    }
    return u;
  }
  function o(c, l, u = 0, s = c.length) {
    if (u < s) {
      if (t(l, l) !== 0) return s;
      do {
        const f = u + s >>> 1;
        e(c[f], l) <= 0 ? u = f + 1 : s = f;
      } while (u < s);
    }
    return u;
  }
  function a(c, l, u = 0, s = c.length) {
    const f = i(c, l, u, s - 1);
    return f > u && r(c[f - 1], l) > -r(c[f], l) ? f - 1 : f;
  }
  return { left: i, center: a, right: o };
}
function Uu() {
  return 0;
}
function Bu(n) {
  return n === null ? NaN : +n;
}
const Xu = dc(He), Yu = Xu.right;
dc(Bu).center;
class mn {
  constructor() {
    this._partials = new Float64Array(32), this._n = 0;
  }
  add(t) {
    const e = this._partials;
    let r = 0;
    for (let i = 0; i < this._n && i < 32; i++) {
      const o = e[i], a = t + o, c = Math.abs(t) < Math.abs(o) ? t - (a - o) : o - (a - t);
      c && (e[r++] = c), t = a;
    }
    return e[r] = t, this._n = r + 1, this;
  }
  valueOf() {
    const t = this._partials;
    let e = this._n, r, i, o, a = 0;
    if (e > 0) {
      for (a = t[--e]; e > 0 && (r = a, i = t[--e], a = r + i, o = i - (a - r), !o); )
        ;
      e > 0 && (o < 0 && t[e - 1] < 0 || o > 0 && t[e - 1] > 0) && (i = o * 2, r = a + i, i == r - a && (a = r));
    }
    return a;
  }
}
const Zu = Math.sqrt(50), Qu = Math.sqrt(10), Ju = Math.sqrt(2);
function Ze(n, t, e) {
  const r = (t - n) / Math.max(0, e), i = Math.floor(Math.log10(r)), o = r / Math.pow(10, i), a = o >= Zu ? 10 : o >= Qu ? 5 : o >= Ju ? 2 : 1;
  let c, l, u;
  return i < 0 ? (u = Math.pow(10, -i) / a, c = Math.round(n * u), l = Math.round(t * u), c / u < n && ++c, l / u > t && --l, u = -u) : (u = Math.pow(10, i) * a, c = Math.round(n / u), l = Math.round(t / u), c * u < n && ++c, l * u > t && --l), l < c && 0.5 <= e && e < 2 ? Ze(n, t, e * 2) : [c, l, u];
}
function Ku(n, t, e) {
  if (t = +t, n = +n, e = +e, !(e > 0)) return [];
  if (n === t) return [n];
  const r = t < n, [i, o, a] = r ? Ze(t, n, e) : Ze(n, t, e);
  if (!(o >= i)) return [];
  const c = o - i + 1, l = new Array(c);
  if (r)
    if (a < 0) for (let u = 0; u < c; ++u) l[u] = (o - u) / -a;
    else for (let u = 0; u < c; ++u) l[u] = (o - u) * a;
  else if (a < 0) for (let u = 0; u < c; ++u) l[u] = (i + u) / -a;
  else for (let u = 0; u < c; ++u) l[u] = (i + u) * a;
  return l;
}
function $i(n, t, e) {
  return t = +t, n = +n, e = +e, Ze(n, t, e)[2];
}
function ns(n, t, e) {
  t = +t, n = +n, e = +e;
  const r = t < n, i = r ? $i(t, n, e) : $i(n, t, e);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function* ts(n) {
  for (const t of n)
    yield* t;
}
function ho(n) {
  return Array.from(ts(n));
}
function dt(n, t, e) {
  n = +n, t = +t, e = (i = arguments.length) < 2 ? (t = n, n = 0, 1) : i < 3 ? 1 : +e;
  for (var r = -1, i = Math.max(0, Math.ceil((t - n) / e)) | 0, o = new Array(i); ++r < i; )
    o[r] = n + r * e;
  return o;
}
function es(n, t) {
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
var se = 0.7, Qe = 1 / se, Nt = "\\s*([+-]?\\d+)\\s*", fe = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Yn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", rs = /^#([0-9a-f]{3,8})$/, is = new RegExp(`^rgb\\(${Nt},${Nt},${Nt}\\)$`), os = new RegExp(`^rgb\\(${Yn},${Yn},${Yn}\\)$`), as = new RegExp(`^rgba\\(${Nt},${Nt},${Nt},${fe}\\)$`), cs = new RegExp(`^rgba\\(${Yn},${Yn},${Yn},${fe}\\)$`), ls = new RegExp(`^hsl\\(${fe},${Yn},${Yn}\\)$`), us = new RegExp(`^hsla\\(${fe},${Yn},${Yn},${fe}\\)$`), Ta = {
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
Se(At, go, {
  copy(n) {
    return Object.assign(new this.constructor(), this, n);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Na,
  // Deprecated! Use color.formatHex.
  formatHex: Na,
  formatHex8: ss,
  formatHsl: fs,
  formatRgb: $a,
  toString: $a
});
function Na() {
  return this.rgb().formatHex();
}
function ss() {
  return this.rgb().formatHex8();
}
function fs() {
  return vc(this).formatHsl();
}
function $a() {
  return this.rgb().formatRgb();
}
function go(n) {
  var t, e;
  return n = (n + "").trim().toLowerCase(), (t = rs.exec(n)) ? (e = t[1].length, t = parseInt(t[1], 16), e === 6 ? Ia(t) : e === 3 ? new Mn(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : e === 8 ? xe(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : e === 4 ? xe(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = is.exec(n)) ? new Mn(t[1], t[2], t[3], 1) : (t = os.exec(n)) ? new Mn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = as.exec(n)) ? xe(t[1], t[2], t[3], t[4]) : (t = cs.exec(n)) ? xe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = ls.exec(n)) ? Ca(t[1], t[2] / 100, t[3] / 100, 1) : (t = us.exec(n)) ? Ca(t[1], t[2] / 100, t[3] / 100, t[4]) : Ta.hasOwnProperty(n) ? Ia(Ta[n]) : n === "transparent" ? new Mn(NaN, NaN, NaN, 0) : null;
}
function Ia(n) {
  return new Mn(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
}
function xe(n, t, e, r) {
  return r <= 0 && (n = t = e = NaN), new Mn(n, t, e, r);
}
function pc(n) {
  return n instanceof At || (n = go(n)), n ? (n = n.rgb(), new Mn(n.r, n.g, n.b, n.opacity)) : new Mn();
}
function hs(n, t, e, r) {
  return arguments.length === 1 ? pc(n) : new Mn(n, t, e, r ?? 1);
}
function Mn(n, t, e, r) {
  this.r = +n, this.g = +t, this.b = +e, this.opacity = +r;
}
Se(Mn, hs, Gr(At, {
  brighter(n) {
    return n = n == null ? Qe : Math.pow(Qe, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? se : Math.pow(se, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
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
  hex: Da,
  // Deprecated! Use color.formatHex.
  formatHex: Da,
  formatHex8: gs,
  formatRgb: Fa,
  toString: Fa
}));
function Da() {
  return `#${kt(this.r)}${kt(this.g)}${kt(this.b)}`;
}
function gs() {
  return `#${kt(this.r)}${kt(this.g)}${kt(this.b)}${kt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Fa() {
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
function Ca(n, t, e, r) {
  return r <= 0 ? n = t = e = NaN : e <= 0 || e >= 1 ? n = t = NaN : t <= 0 && (n = NaN), new Hn(n, t, e, r);
}
function vc(n) {
  if (n instanceof Hn) return new Hn(n.h, n.s, n.l, n.opacity);
  if (n instanceof At || (n = go(n)), !n) return new Hn();
  if (n instanceof Hn) return n;
  n = n.rgb();
  var t = n.r / 255, e = n.g / 255, r = n.b / 255, i = Math.min(t, e, r), o = Math.max(t, e, r), a = NaN, c = o - i, l = (o + i) / 2;
  return c ? (t === o ? a = (e - r) / c + (e < r) * 6 : e === o ? a = (r - t) / c + 2 : a = (t - e) / c + 4, c /= l < 0.5 ? o + i : 2 - o - i, a *= 60) : c = l > 0 && l < 1 ? 0 : a, new Hn(a, c, l, n.opacity);
}
function ds(n, t, e, r) {
  return arguments.length === 1 ? vc(n) : new Hn(n, t, e, r ?? 1);
}
function Hn(n, t, e, r) {
  this.h = +n, this.s = +t, this.l = +e, this.opacity = +r;
}
Se(Hn, ds, Gr(At, {
  brighter(n) {
    return n = n == null ? Qe : Math.pow(Qe, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? se : Math.pow(se, n), new Hn(this.h, this.s, this.l * n, this.opacity);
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
    return new Hn(_a(this.h), Re(this.s), Re(this.l), Je(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const n = Je(this.opacity);
    return `${n === 1 ? "hsl(" : "hsla("}${_a(this.h)}, ${Re(this.s) * 100}%, ${Re(this.l) * 100}%${n === 1 ? ")" : `, ${n})`}`;
  }
}));
function _a(n) {
  return n = (n || 0) % 360, n < 0 ? n + 360 : n;
}
function Re(n) {
  return Math.max(0, Math.min(1, n || 0));
}
function ei(n, t, e) {
  return (n < 60 ? t + (e - t) * n / 60 : n < 180 ? e : n < 240 ? t + (e - t) * (240 - n) / 60 : t) * 255;
}
const ps = Math.PI / 180, vs = 180 / Math.PI, Ke = 18, wc = 0.96422, yc = 1, Mc = 0.82521, mc = 4 / 29, $t = 6 / 29, Sc = 3 * $t * $t, ws = $t * $t * $t;
function bc(n) {
  if (n instanceof Zn) return new Zn(n.l, n.a, n.b, n.opacity);
  if (n instanceof it) return kc(n);
  n instanceof Mn || (n = pc(n));
  var t = ai(n.r), e = ai(n.g), r = ai(n.b), i = ri((0.2225045 * t + 0.7168786 * e + 0.0606169 * r) / yc), o, a;
  return t === e && e === r ? o = a = i : (o = ri((0.4360747 * t + 0.3850649 * e + 0.1430804 * r) / wc), a = ri((0.0139322 * t + 0.0971045 * e + 0.7141733 * r) / Mc)), new Zn(116 * i - 16, 500 * (o - i), 200 * (i - a), n.opacity);
}
function Ii(n, t, e, r) {
  return arguments.length === 1 ? bc(n) : new Zn(n, t, e, r ?? 1);
}
function Zn(n, t, e, r) {
  this.l = +n, this.a = +t, this.b = +e, this.opacity = +r;
}
Se(Zn, Ii, Gr(At, {
  brighter(n) {
    return new Zn(this.l + Ke * (n ?? 1), this.a, this.b, this.opacity);
  },
  darker(n) {
    return new Zn(this.l - Ke * (n ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var n = (this.l + 16) / 116, t = isNaN(this.a) ? n : n + this.a / 500, e = isNaN(this.b) ? n : n - this.b / 200;
    return t = wc * ii(t), n = yc * ii(n), e = Mc * ii(e), new Mn(
      oi(3.1338561 * t - 1.6168667 * n - 0.4906146 * e),
      oi(-0.9787684 * t + 1.9161415 * n + 0.033454 * e),
      oi(0.0719453 * t - 0.2289914 * n + 1.4052427 * e),
      this.opacity
    );
  }
}));
function ri(n) {
  return n > ws ? Math.pow(n, 1 / 3) : n / Sc + mc;
}
function ii(n) {
  return n > $t ? n * n * n : Sc * (n - mc);
}
function oi(n) {
  return 255 * (n <= 31308e-7 ? 12.92 * n : 1.055 * Math.pow(n, 1 / 2.4) - 0.055);
}
function ai(n) {
  return (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}
function ys(n) {
  if (n instanceof it) return new it(n.h, n.c, n.l, n.opacity);
  if (n instanceof Zn || (n = bc(n)), n.a === 0 && n.b === 0) return new it(NaN, 0 < n.l && n.l < 100 ? 0 : NaN, n.l, n.opacity);
  var t = Math.atan2(n.b, n.a) * vs;
  return new it(t < 0 ? t + 360 : t, Math.sqrt(n.a * n.a + n.b * n.b), n.l, n.opacity);
}
function Ms(n, t, e, r) {
  return arguments.length === 1 ? ys(n) : new it(n, t, e, r ?? 1);
}
function it(n, t, e, r) {
  this.h = +n, this.c = +t, this.l = +e, this.opacity = +r;
}
function kc(n) {
  if (isNaN(n.h)) return new Zn(n.l, 0, 0, n.opacity);
  var t = n.h * ps;
  return new Zn(n.l, Math.cos(t) * n.c, Math.sin(t) * n.c, n.opacity);
}
Se(it, Ms, Gr(At, {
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
const ms = (n) => () => n;
function Ss(n, t) {
  return function(e) {
    return n + e * t;
  };
}
function Ae(n, t) {
  var e = t - n;
  return e ? Ss(n, e) : ms(isNaN(n) ? t : n);
}
function po(n, t) {
  return n = +n, t = +t, function(e) {
    return n * (1 - e) + t * e;
  };
}
function ci(n, t) {
  var e = Ae((n = Ii(n)).l, (t = Ii(t)).l), r = Ae(n.a, t.a), i = Ae(n.b, t.b), o = Ae(n.opacity, t.opacity);
  return function(a) {
    return n.l = e(a), n.a = r(a), n.b = i(a), n.opacity = o(a), n + "";
  };
}
function bs(n) {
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
function Ft(n) {
  return n = nr(Math.abs(n)), n ? n[1] : NaN;
}
function ks(n, t) {
  return function(e, r) {
    for (var i = e.length, o = [], a = 0, c = n[0], l = 0; i > 0 && c > 0 && (l + c + 1 > r && (c = Math.max(1, r - l)), o.push(e.substring(i -= c, i + c)), !((l += c + 1) > r)); )
      c = n[a = (a + 1) % n.length];
    return o.reverse().join(t);
  };
}
function Ps(n) {
  return function(t) {
    return t.replace(/[0-9]/g, function(e) {
      return n[+e];
    });
  };
}
var Es = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function tr(n) {
  if (!(t = Es.exec(n))) throw new Error("invalid format: " + n);
  var t;
  return new vo({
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
tr.prototype = vo.prototype;
function vo(n) {
  this.fill = n.fill === void 0 ? " " : n.fill + "", this.align = n.align === void 0 ? ">" : n.align + "", this.sign = n.sign === void 0 ? "-" : n.sign + "", this.symbol = n.symbol === void 0 ? "" : n.symbol + "", this.zero = !!n.zero, this.width = n.width === void 0 ? void 0 : +n.width, this.comma = !!n.comma, this.precision = n.precision === void 0 ? void 0 : +n.precision, this.trim = !!n.trim, this.type = n.type === void 0 ? "" : n.type + "";
}
vo.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function xs(n) {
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
function Rs(n, t) {
  var e = nr(n, t);
  if (!e) return er = void 0, n.toPrecision(t);
  var r = e[0], i = e[1], o = i - (er = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, a = r.length;
  return o === a ? r : o > a ? r + new Array(o - a + 1).join("0") : o > 0 ? r.slice(0, o) + "." + r.slice(o) : "0." + new Array(1 - o).join("0") + nr(n, Math.max(0, t + o - 1))[0];
}
function qa(n, t) {
  var e = nr(n, t);
  if (!e) return n + "";
  var r = e[0], i = e[1];
  return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0");
}
const Ga = {
  "%": (n, t) => (n * 100).toFixed(t),
  b: (n) => Math.round(n).toString(2),
  c: (n) => n + "",
  d: bs,
  e: (n, t) => n.toExponential(t),
  f: (n, t) => n.toFixed(t),
  g: (n, t) => n.toPrecision(t),
  o: (n) => Math.round(n).toString(8),
  p: (n, t) => qa(n * 100, t),
  r: qa,
  s: Rs,
  X: (n) => Math.round(n).toString(16).toUpperCase(),
  x: (n) => Math.round(n).toString(16)
};
function Oa(n) {
  return n;
}
var Ha = Array.prototype.map, ja = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function As(n) {
  var t = n.grouping === void 0 || n.thousands === void 0 ? Oa : ks(Ha.call(n.grouping, Number), n.thousands + ""), e = n.currency === void 0 ? "" : n.currency[0] + "", r = n.currency === void 0 ? "" : n.currency[1] + "", i = n.decimal === void 0 ? "." : n.decimal + "", o = n.numerals === void 0 ? Oa : Ps(Ha.call(n.numerals, String)), a = n.percent === void 0 ? "%" : n.percent + "", c = n.minus === void 0 ? "−" : n.minus + "", l = n.nan === void 0 ? "NaN" : n.nan + "";
  function u(f, h) {
    f = tr(f);
    var g = f.fill, d = f.align, p = f.sign, w = f.symbol, E = f.zero, x = f.width, m = f.comma, S = f.precision, R = f.trim, v = f.type;
    v === "n" ? (m = !0, v = "g") : Ga[v] || (S === void 0 && (S = 12), R = !0, v = "g"), (E || g === "0" && d === "=") && (E = !0, g = "0", d = "=");
    var M = (h && h.prefix !== void 0 ? h.prefix : "") + (w === "$" ? e : w === "#" && /[boxX]/.test(v) ? "0" + v.toLowerCase() : ""), T = (w === "$" ? r : /[%p]/.test(v) ? a : "") + (h && h.suffix !== void 0 ? h.suffix : ""), I = Ga[v], O = /[defgprs%]/.test(v);
    S = S === void 0 ? 6 : /[gprs]/.test(v) ? Math.max(1, Math.min(21, S)) : Math.max(0, Math.min(20, S));
    function N(D) {
      var U = M, q = T, z, V, J;
      if (v === "c")
        q = I(D) + q, D = "";
      else {
        D = +D;
        var en = D < 0 || 1 / D < 0;
        if (D = isNaN(D) ? l : I(Math.abs(D), S), R && (D = xs(D)), en && +D == 0 && p !== "+" && (en = !1), U = (en ? p === "(" ? p : c : p === "-" || p === "(" ? "" : p) + U, q = (v === "s" && !isNaN(D) && er !== void 0 ? ja[8 + er / 3] : "") + q + (en && p === "(" ? ")" : ""), O) {
          for (z = -1, V = D.length; ++z < V; )
            if (J = D.charCodeAt(z), 48 > J || J > 57) {
              q = (J === 46 ? i + D.slice(z + 1) : D.slice(z)) + q, D = D.slice(0, z);
              break;
            }
        }
      }
      m && !E && (D = t(D, 1 / 0));
      var rn = U.length + D.length + q.length, an = rn < x ? new Array(x - rn + 1).join(g) : "";
      switch (m && E && (D = t(an + D, an.length ? x - q.length : 1 / 0), an = ""), d) {
        case "<":
          D = U + D + q + an;
          break;
        case "=":
          D = U + an + D + q;
          break;
        case "^":
          D = an.slice(0, rn = an.length >> 1) + U + D + q + an.slice(rn);
          break;
        default:
          D = an + U + D + q;
          break;
      }
      return o(D);
    }
    return N.toString = function() {
      return f + "";
    }, N;
  }
  function s(f, h) {
    var g = Math.max(-8, Math.min(8, Math.floor(Ft(h) / 3))) * 3, d = Math.pow(10, -g), p = u((f = tr(f), f.type = "f", f), { suffix: ja[8 + g / 3] });
    return function(w) {
      return p(d * w);
    };
  }
  return {
    format: u,
    formatPrefix: s
  };
}
var Le, Pc, Ec;
Ls({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function Ls(n) {
  return Le = As(n), Pc = Le.format, Ec = Le.formatPrefix, Le;
}
function zs(n) {
  return Math.max(0, -Ft(Math.abs(n)));
}
function Ts(n, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Ft(t) / 3))) * 3 - Ft(Math.abs(n)));
}
function Ns(n, t) {
  return n = Math.abs(n), t = Math.abs(t) - n, Math.max(0, Ft(t) - Ft(n)) + 1;
}
function $s(n, t, e, r) {
  var i = ns(n, t, e), o;
  switch (r = tr(r ?? ",f"), r.type) {
    case "s": {
      var a = Math.max(Math.abs(n), Math.abs(t));
      return r.precision == null && !isNaN(o = Ts(i, a)) && (r.precision = o), Ec(r, a);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      r.precision == null && !isNaN(o = Ns(i, Math.max(Math.abs(n), Math.abs(t)))) && (r.precision = o - (r.type === "e"));
      break;
    }
    case "f":
    case "%": {
      r.precision == null && !isNaN(o = zs(i)) && (r.precision = o - (r.type === "%") * 2);
      break;
    }
  }
  return Pc(r);
}
function Is(n) {
  var t = n.domain;
  return n.ticks = function(e) {
    var r = t();
    return Ku(r[0], r[r.length - 1], e ?? 10);
  }, n.tickFormat = function(e, r) {
    var i = t();
    return $s(i[0], i[i.length - 1], e ?? 10, r);
  }, n.nice = function(e) {
    e == null && (e = 10);
    var r = t(), i = 0, o = r.length - 1, a = r[i], c = r[o], l, u, s = 10;
    for (c < a && (u = a, a = c, c = u, u = i, i = o, o = u); s-- > 0; ) {
      if (u = $i(a, c, e), u === l)
        return r[i] = a, r[o] = c, t(r);
      if (u > 0)
        a = Math.floor(a / u) * u, c = Math.ceil(c / u) * u;
      else if (u < 0)
        a = Math.ceil(a * u) / u, c = Math.floor(c * u) / u;
      else
        break;
      l = u;
    }
    return n;
  }, n;
}
function xc() {
  var n = 0, t = 1, e = 1, r = [0.5], i = [0, 1], o;
  function a(l) {
    return l != null && l <= l ? i[Yu(r, l, 0, e)] : o;
  }
  function c() {
    var l = -1;
    for (r = new Array(e); ++l < e; ) r[l] = ((l + 1) * t - (l - e) * n) / (e + 1);
    return a;
  }
  return a.domain = function(l) {
    return arguments.length ? ([n, t] = l, n = +n, t = +t, c()) : [n, t];
  }, a.range = function(l) {
    return arguments.length ? (e = (i = Array.from(l)).length - 1, c()) : i.slice();
  }, a.invertExtent = function(l) {
    var u = i.indexOf(l);
    return u < 0 ? [NaN, NaN] : u < 1 ? [n, r[0]] : u >= e ? [r[e - 1], t] : [r[u - 1], r[u]];
  }, a.unknown = function(l) {
    return arguments.length && (o = l), a;
  }, a.thresholds = function() {
    return r.slice();
  }, a.copy = function() {
    return xc().domain([n, t]).range(i).unknown(o);
  }, es.apply(Is(a), arguments);
}
const Wa = 0.035, Ds = 1.4, Fs = 2e3, Cs = 1500, _s = 10, qs = 1, Rc = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, Gs = xc().domain([3.347, -0.335]).range([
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
]), Os = {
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
var ze = {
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
Object.keys(ze.constellations.iau.names).concat(Object.keys(ze.planets.iau.names)).filter(function(n, t, e) {
  return e.indexOf(n) === t;
}), Object.keys(ze.constellations.cn.names).concat(Object.keys(ze.starnames.cn.propername)).filter(function(n, t, e) {
  return e.indexOf(n) === t;
});
var Di = "http://www.w3.org/1999/xhtml";
const Va = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Di,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Ac(n) {
  var t = n += "", e = t.indexOf(":");
  return e >= 0 && (t = n.slice(0, e)) !== "xmlns" && (n = n.slice(e + 1)), Va.hasOwnProperty(t) ? { space: Va[t], local: n } : n;
}
function Hs(n) {
  return function() {
    var t = this.ownerDocument, e = this.namespaceURI;
    return e === Di && t.documentElement.namespaceURI === Di ? t.createElement(n) : t.createElementNS(e, n);
  };
}
function js(n) {
  return function() {
    return this.ownerDocument.createElementNS(n.space, n.local);
  };
}
function Lc(n) {
  var t = Ac(n);
  return (t.local ? js : Hs)(t);
}
function Ws() {
}
function zc(n) {
  return n == null ? Ws : function() {
    return this.querySelector(n);
  };
}
function Vs(n) {
  typeof n != "function" && (n = zc(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = t[i], a = o.length, c = r[i] = new Array(a), l, u, s = 0; s < a; ++s)
      (l = o[s]) && (u = n.call(l, l.__data__, s, o)) && ("__data__" in l && (u.__data__ = l.__data__), c[s] = u);
  return new qn(r, this._parents);
}
function Us(n) {
  return n == null ? [] : Array.isArray(n) ? n : Array.from(n);
}
function Bs() {
  return [];
}
function Xs(n) {
  return n == null ? Bs : function() {
    return this.querySelectorAll(n);
  };
}
function Ys(n) {
  return function() {
    return Us(n.apply(this, arguments));
  };
}
function Zs(n) {
  typeof n == "function" ? n = Ys(n) : n = Xs(n);
  for (var t = this._groups, e = t.length, r = [], i = [], o = 0; o < e; ++o)
    for (var a = t[o], c = a.length, l, u = 0; u < c; ++u)
      (l = a[u]) && (r.push(n.call(l, l.__data__, u, a)), i.push(l));
  return new qn(r, i);
}
function Qs(n) {
  return function() {
    return this.matches(n);
  };
}
function Tc(n) {
  return function(t) {
    return t.matches(n);
  };
}
var Js = Array.prototype.find;
function Ks(n) {
  return function() {
    return Js.call(this.children, n);
  };
}
function nf() {
  return this.firstElementChild;
}
function tf(n) {
  return this.select(n == null ? nf : Ks(typeof n == "function" ? n : Tc(n)));
}
var ef = Array.prototype.filter;
function rf() {
  return Array.from(this.children);
}
function of(n) {
  return function() {
    return ef.call(this.children, n);
  };
}
function af(n) {
  return this.selectAll(n == null ? rf : of(typeof n == "function" ? n : Tc(n)));
}
function cf(n) {
  typeof n != "function" && (n = Qs(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = t[i], a = o.length, c = r[i] = [], l, u = 0; u < a; ++u)
      (l = o[u]) && n.call(l, l.__data__, u, o) && c.push(l);
  return new qn(r, this._parents);
}
function Nc(n) {
  return new Array(n.length);
}
function lf() {
  return new qn(this._enter || this._groups.map(Nc), this._parents);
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
function uf(n) {
  return function() {
    return n;
  };
}
function sf(n, t, e, r, i, o) {
  for (var a = 0, c, l = t.length, u = o.length; a < u; ++a)
    (c = t[a]) ? (c.__data__ = o[a], r[a] = c) : e[a] = new rr(n, o[a]);
  for (; a < l; ++a)
    (c = t[a]) && (i[a] = c);
}
function ff(n, t, e, r, i, o, a) {
  var c, l, u = /* @__PURE__ */ new Map(), s = t.length, f = o.length, h = new Array(s), g;
  for (c = 0; c < s; ++c)
    (l = t[c]) && (h[c] = g = a.call(l, l.__data__, c, t) + "", u.has(g) ? i[c] = l : u.set(g, l));
  for (c = 0; c < f; ++c)
    g = a.call(n, o[c], c, o) + "", (l = u.get(g)) ? (r[c] = l, l.__data__ = o[c], u.delete(g)) : e[c] = new rr(n, o[c]);
  for (c = 0; c < s; ++c)
    (l = t[c]) && u.get(h[c]) === l && (i[c] = l);
}
function hf(n) {
  return n.__data__;
}
function gf(n, t) {
  if (!arguments.length) return Array.from(this, hf);
  var e = t ? ff : sf, r = this._parents, i = this._groups;
  typeof n != "function" && (n = uf(n));
  for (var o = i.length, a = new Array(o), c = new Array(o), l = new Array(o), u = 0; u < o; ++u) {
    var s = r[u], f = i[u], h = f.length, g = df(n.call(s, s && s.__data__, u, r)), d = g.length, p = c[u] = new Array(d), w = a[u] = new Array(d), E = l[u] = new Array(h);
    e(s, f, p, w, E, g, t);
    for (var x = 0, m = 0, S, R; x < d; ++x)
      if (S = p[x]) {
        for (x >= m && (m = x + 1); !(R = w[m]) && ++m < d; ) ;
        S._next = R || null;
      }
  }
  return a = new qn(a, r), a._enter = c, a._exit = l, a;
}
function df(n) {
  return typeof n == "object" && "length" in n ? n : Array.from(n);
}
function pf() {
  return new qn(this._exit || this._groups.map(Nc), this._parents);
}
function vf(n, t, e) {
  var r = this.enter(), i = this, o = this.exit();
  return typeof n == "function" ? (r = n(r), r && (r = r.selection())) : r = r.append(n + ""), t != null && (i = t(i), i && (i = i.selection())), e == null ? o.remove() : e(o), r && i ? r.merge(i).order() : i;
}
function wf(n) {
  for (var t = n.selection ? n.selection() : n, e = this._groups, r = t._groups, i = e.length, o = r.length, a = Math.min(i, o), c = new Array(i), l = 0; l < a; ++l)
    for (var u = e[l], s = r[l], f = u.length, h = c[l] = new Array(f), g, d = 0; d < f; ++d)
      (g = u[d] || s[d]) && (h[d] = g);
  for (; l < i; ++l)
    c[l] = e[l];
  return new qn(c, this._parents);
}
function yf() {
  for (var n = this._groups, t = -1, e = n.length; ++t < e; )
    for (var r = n[t], i = r.length - 1, o = r[i], a; --i >= 0; )
      (a = r[i]) && (o && a.compareDocumentPosition(o) ^ 4 && o.parentNode.insertBefore(a, o), o = a);
  return this;
}
function Mf(n) {
  n || (n = mf);
  function t(f, h) {
    return f && h ? n(f.__data__, h.__data__) : !f - !h;
  }
  for (var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o) {
    for (var a = e[o], c = a.length, l = i[o] = new Array(c), u, s = 0; s < c; ++s)
      (u = a[s]) && (l[s] = u);
    l.sort(t);
  }
  return new qn(i, this._parents).order();
}
function mf(n, t) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function Sf() {
  var n = arguments[0];
  return arguments[0] = this, n.apply(null, arguments), this;
}
function bf() {
  return Array.from(this);
}
function kf() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, o = r.length; i < o; ++i) {
      var a = r[i];
      if (a) return a;
    }
  return null;
}
function Pf() {
  let n = 0;
  for (const t of this) ++n;
  return n;
}
function Ef() {
  return !this.node();
}
function xf(n) {
  for (var t = this._groups, e = 0, r = t.length; e < r; ++e)
    for (var i = t[e], o = 0, a = i.length, c; o < a; ++o)
      (c = i[o]) && n.call(c, c.__data__, o, i);
  return this;
}
function Rf(n) {
  return function() {
    this.removeAttribute(n);
  };
}
function Af(n) {
  return function() {
    this.removeAttributeNS(n.space, n.local);
  };
}
function Lf(n, t) {
  return function() {
    this.setAttribute(n, t);
  };
}
function zf(n, t) {
  return function() {
    this.setAttributeNS(n.space, n.local, t);
  };
}
function Tf(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttribute(n) : this.setAttribute(n, e);
  };
}
function Nf(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttributeNS(n.space, n.local) : this.setAttributeNS(n.space, n.local, e);
  };
}
function $f(n, t) {
  var e = Ac(n);
  if (arguments.length < 2) {
    var r = this.node();
    return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
  }
  return this.each((t == null ? e.local ? Af : Rf : typeof t == "function" ? e.local ? Nf : Tf : e.local ? zf : Lf)(e, t));
}
function $c(n) {
  return n.ownerDocument && n.ownerDocument.defaultView || n.document && n || n.defaultView;
}
function If(n) {
  return function() {
    this.style.removeProperty(n);
  };
}
function Df(n, t, e) {
  return function() {
    this.style.setProperty(n, t, e);
  };
}
function Ff(n, t, e) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(n) : this.style.setProperty(n, r, e);
  };
}
function Cf(n, t, e) {
  return arguments.length > 1 ? this.each((t == null ? If : typeof t == "function" ? Ff : Df)(n, t, e ?? "")) : _f(this.node(), n);
}
function _f(n, t) {
  return n.style.getPropertyValue(t) || $c(n).getComputedStyle(n, null).getPropertyValue(t);
}
function qf(n) {
  return function() {
    delete this[n];
  };
}
function Gf(n, t) {
  return function() {
    this[n] = t;
  };
}
function Of(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? delete this[n] : this[n] = e;
  };
}
function Hf(n, t) {
  return arguments.length > 1 ? this.each((t == null ? qf : typeof t == "function" ? Of : Gf)(n, t)) : this.node()[n];
}
function Ic(n) {
  return n.trim().split(/^|\s+/);
}
function wo(n) {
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
function Fc(n, t) {
  for (var e = wo(n), r = -1, i = t.length; ++r < i; ) e.add(t[r]);
}
function Cc(n, t) {
  for (var e = wo(n), r = -1, i = t.length; ++r < i; ) e.remove(t[r]);
}
function jf(n) {
  return function() {
    Fc(this, n);
  };
}
function Wf(n) {
  return function() {
    Cc(this, n);
  };
}
function Vf(n, t) {
  return function() {
    (t.apply(this, arguments) ? Fc : Cc)(this, n);
  };
}
function Uf(n, t) {
  var e = Ic(n + "");
  if (arguments.length < 2) {
    for (var r = wo(this.node()), i = -1, o = e.length; ++i < o; ) if (!r.contains(e[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Vf : t ? jf : Wf)(e, t));
}
function Bf() {
  this.textContent = "";
}
function Xf(n) {
  return function() {
    this.textContent = n;
  };
}
function Yf(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Zf(n) {
  return arguments.length ? this.each(n == null ? Bf : (typeof n == "function" ? Yf : Xf)(n)) : this.node().textContent;
}
function Qf() {
  this.innerHTML = "";
}
function Jf(n) {
  return function() {
    this.innerHTML = n;
  };
}
function Kf(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function n1(n) {
  return arguments.length ? this.each(n == null ? Qf : (typeof n == "function" ? Kf : Jf)(n)) : this.node().innerHTML;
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
function o1(n) {
  var t = typeof n == "function" ? n : Lc(n);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function a1() {
  return null;
}
function c1(n, t) {
  var e = typeof n == "function" ? n : Lc(n), r = t == null ? a1 : typeof t == "function" ? t : zc(t);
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
function s1() {
  var n = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function f1() {
  var n = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function h1(n) {
  return this.select(n ? f1 : s1);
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
      for (var e = 0, r = -1, i = t.length, o; e < i; ++e)
        o = t[e], (!n.type || o.type === n.type) && o.name === n.name ? this.removeEventListener(o.type, o.listener, o.options) : t[++r] = o;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function w1(n, t, e) {
  return function() {
    var r = this.__on, i, o = d1(t);
    if (r) {
      for (var a = 0, c = r.length; a < c; ++a)
        if ((i = r[a]).type === n.type && i.name === n.name) {
          this.removeEventListener(i.type, i.listener, i.options), this.addEventListener(i.type, i.listener = o, i.options = e), i.value = t;
          return;
        }
    }
    this.addEventListener(n.type, o, e), i = { type: n.type, name: n.name, value: t, listener: o, options: e }, r ? r.push(i) : this.__on = [i];
  };
}
function y1(n, t, e) {
  var r = p1(n + ""), i, o = r.length, a;
  if (arguments.length < 2) {
    var c = this.node().__on;
    if (c) {
      for (var l = 0, u = c.length, s; l < u; ++l)
        for (i = 0, s = c[l]; i < o; ++i)
          if ((a = r[i]).type === s.type && a.name === s.name)
            return s.value;
    }
    return;
  }
  for (c = t ? w1 : v1, i = 0; i < o; ++i) this.each(c(r[i], t, e));
  return this;
}
function _c(n, t, e) {
  var r = $c(n), i = r.CustomEvent;
  typeof i == "function" ? i = new i(t, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(t, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(t, !1, !1)), n.dispatchEvent(i);
}
function M1(n, t) {
  return function() {
    return _c(this, n, t);
  };
}
function m1(n, t) {
  return function() {
    return _c(this, n, t.apply(this, arguments));
  };
}
function S1(n, t) {
  return this.each((typeof t == "function" ? m1 : M1)(n, t));
}
function* b1() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, o = r.length, a; i < o; ++i)
      (a = r[i]) && (yield a);
}
var k1 = [null];
function qn(n, t) {
  this._groups = n, this._parents = t;
}
function P1() {
  return this;
}
qn.prototype = {
  constructor: qn,
  select: Vs,
  selectAll: Zs,
  selectChild: tf,
  selectChildren: af,
  filter: cf,
  data: gf,
  enter: lf,
  exit: pf,
  join: vf,
  merge: wf,
  selection: P1,
  order: yf,
  sort: Mf,
  call: Sf,
  nodes: bf,
  node: kf,
  size: Pf,
  empty: Ef,
  each: xf,
  attr: $f,
  style: Cf,
  property: Hf,
  classed: Uf,
  text: Zf,
  html: n1,
  raise: e1,
  lower: i1,
  append: o1,
  insert: c1,
  remove: u1,
  clone: h1,
  datum: g1,
  on: y1,
  dispatch: S1,
  [Symbol.iterator]: b1
};
function Ua(n) {
  return typeof n == "string" ? new qn([[document.querySelector(n)]], [document.documentElement]) : new qn([[n]], k1);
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
}, L1 = {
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
}, z1 = {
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
}, T1 = {
  fill: "#ffffff",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, N1 = {
  show: !0,
  stroke: "#111111",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.05
}, $1 = {
  show: !1
}, I1 = {
  markerStyle: {
    fillStyle: "transparent",
    strokeStyle: "#4c6e9f",
    lineWidth: 1.3
  },
  capsuleStyle: {
    fillStyle: "#f4f8ff",
    strokeStyle: "#5a6f8c",
    lineWidth: 1.1,
    globalAlpha: 0.9
  },
  textStyle: {
    fillStyle: "#23374e",
    font: "15px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif",
    textAlign: "center",
    textBaseline: "middle"
  },
  labelHeight: 20,
  labelPaddingX: 8,
  labelOffsetY: 12
}, D1 = {
  style: {
    fillStyle: "#4c6e9f",
    strokeStyle: "#4c6e9f",
    lineWidth: 2.4
  },
  capsuleStyle: {
    fillStyle: "#f4f8ff",
    strokeStyle: "#5a6f8c",
    lineWidth: 1,
    globalAlpha: 0.9
  },
  textStyle: {
    fillStyle: "#23374e",
    font: "13px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif",
    textAlign: "center",
    textBaseline: "middle"
  },
  labelHeight: 16,
  labelPaddingX: 6,
  labelShiftX: -12,
  labelShiftY: 10
}, F1 = "11px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif", C1 = "13px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif", _1 = "11px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif", Ba = "10px 'Lucida Sans Unicode', Helvetica, Arial, sans-serif", q1 = "bold 20px 'DejaVu Sans Mono', 'Arial Unicode MS', sans-serif", G1 = "14px 'Lucida Sans Unicode', 'DejaVu Sans', sans-serif", O1 = "15px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif", H1 = [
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
      designationStyle: { fill: n.starLabels, font: F1, align: "left", baseline: "top" },
      propernameStyle: { fill: n.starLabels, font: C1, align: "right", baseline: "bottom" }
    },
    dsos: {
      colors: n.dsosColored,
      style: { fill: n.dsoDefault, stroke: n.dsoDefault, width: 2, opacity: 1 },
      nameStyle: { fill: n.dsoLabels, font: _1, align: "left", baseline: "bottom" }
    },
    constellations: {
      nameStyle: { fill: n.constellations, align: "center", baseline: "middle", font: H1 },
      lineStyle: { stroke: n.constellations, width: 3.2, opacity: 0.55 },
      boundStyle: { stroke: n.constellations, width: 2.6, opacity: 0.45, dash: [4, 4] }
    },
    lines: {
      graticule: {
        show: !0,
        stroke: n.graticule,
        width: 0.6,
        opacity: 0.75,
        lon: { pos: [], fill: n.graticuleLabels, font: Ba },
        lat: { pos: [], fill: n.graticuleLabels, font: Ba }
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
        font: G1,
        align: "right",
        baseline: "top"
      }
    },
    customPoints: {
      markerStyle: {
        fillStyle: n.customPointFill,
        strokeStyle: n.customPointStroke,
        lineWidth: 1.4
      },
      capsuleStyle: {
        fillStyle: n.customCapsuleFill,
        strokeStyle: n.customCapsuleStroke,
        lineWidth: 1.1,
        globalAlpha: 0.93
      },
      textStyle: {
        fillStyle: n.customText,
        font: O1,
        textAlign: "center",
        textBaseline: "middle"
      },
      labelHeight: 20,
      labelPaddingX: 8,
      labelOffsetY: 12
    },
    customLines: {
      style: {
        fillStyle: n.customLineFill,
        strokeStyle: n.customLineStroke,
        lineWidth: 2.4
      },
      capsuleStyle: {
        fillStyle: n.customLineCapsuleFill,
        strokeStyle: n.customLineCapsuleStroke,
        lineWidth: 1,
        globalAlpha: 0.93
      },
      textStyle: {
        fillStyle: n.customLineText,
        font: "13px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif",
        textAlign: "center",
        textBaseline: "middle"
      },
      labelHeight: 16,
      labelPaddingX: 6,
      labelShiftX: -12,
      labelShiftY: 10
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
      planetLabels: "#707070",
      customPointStroke: "#4f6a8f",
      customPointFill: "transparent",
      customCapsuleFill: "#f3f8ff",
      customCapsuleStroke: "#4f6a8f",
      customText: "#25384f",
      customLineStroke: "#4f6a8f",
      customLineFill: "#4f6a8f",
      customLineCapsuleFill: "#f3f8ff",
      customLineCapsuleStroke: "#4f6a8f",
      customLineText: "#25384f"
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
      planetLabels: "#f2d06d",
      customPointStroke: "#f2d06d",
      customPointFill: "transparent",
      customCapsuleFill: "#081c3f",
      customCapsuleStroke: "#f2d06d",
      customText: "#f8e7a8",
      customLineStroke: "#f2d06d",
      customLineFill: "#f2d06d",
      customLineCapsuleFill: "#081c3f",
      customLineCapsuleStroke: "#f2d06d",
      customLineText: "#f8e7a8"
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
      planetLabels: "#82d6f3",
      customPointStroke: "#74ddff",
      customPointFill: "transparent",
      customCapsuleFill: "#041120",
      customCapsuleStroke: "#74ddff",
      customText: "#b8ecff",
      customLineStroke: "#74ddff",
      customLineFill: "#74ddff",
      customLineCapsuleFill: "#041120",
      customLineCapsuleStroke: "#74ddff",
      customLineText: "#b8ecff"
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
      planetLabels: "#d96666",
      customPointStroke: "#ff7a7a",
      customPointFill: "transparent",
      customCapsuleFill: "#250000",
      customCapsuleStroke: "#ff7a7a",
      customText: "#ff9a9a",
      customLineStroke: "#ff7a7a",
      customLineFill: "#ff7a7a",
      customLineCapsuleFill: "#250000",
      customLineCapsuleStroke: "#ff7a7a",
      customLineText: "#ff9a9a"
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
      planetLabels: "#3d5e97",
      customPointStroke: "#2f5f9d",
      customPointFill: "transparent",
      customCapsuleFill: "#fafdff",
      customCapsuleStroke: "#2f5f9d",
      customText: "#224872",
      customLineStroke: "#2f5f9d",
      customLineFill: "#2f5f9d",
      customLineCapsuleFill: "#fafdff",
      customLineCapsuleStroke: "#2f5f9d",
      customLineText: "#224872"
    })
  }
}, j1 = "findingChart", u5 = Object.keys(ir).map((n) => {
  const { config: t, ...e } = ir[n];
  return e;
});
function li(n) {
  return typeof n == "string" && n in ir;
}
function W1(n) {
  return JSON.parse(JSON.stringify(ir[n].config));
}
const Xa = {
  container: "onekiloparsec-skymaps-js",
  // ID of parent element, e.g. div
  keepOnTop: !0,
  dataurl: "https://statics.arcsecond.io/data/skymaps/",
  theme: j1,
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
  constellations: L1,
  lines: z1,
  background: T1,
  horizon: N1,
  daylight: $1,
  customPoints: I1,
  customLines: D1
};
function yo(n) {
  return new Promise((t, e) => {
    n.oncomplete = n.onsuccess = () => t(n.result), n.onabort = n.onerror = () => e(n.error);
  });
}
function qc(n, t) {
  const e = indexedDB.open(n);
  e.onupgradeneeded = () => e.result.createObjectStore(t);
  const r = yo(e);
  return (i, o) => r.then((a) => o(a.transaction(t, i).objectStore(t)));
}
let ui;
function Gc() {
  return ui || (ui = qc("keyval-store", "keyval")), ui;
}
function V1(n, t = Gc()) {
  return t("readonly", (e) => yo(e.get(n)));
}
function U1(n, t, e = Gc()) {
  return e("readwrite", (r) => (r.put(t, n), yo(r.transaction)));
}
const B1 = "skymaps-js-db", X1 = "skymaps-js-data", Ya = qc(B1, X1), Y1 = function(n) {
  const t = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: n,
    fetchData: () => null
  };
  return t.fetchData = async function(e) {
    let r = null;
    if (e in Object.keys(t.data) && (r = t.data[e]), r || (r = await V1(e, Ya)), !r) {
      const i = await Gu.get(n + e + ".json.gz", { responseType: "arraybuffer" });
      if (i.status < 200 && i.status > 300)
        return null;
      const o = new Uint8Array(i.data);
      r = JSON.parse(Ou(Hu(o))), await U1(e, r, Ya);
    }
    return t.data[e] = r, r;
  }, t;
}, y = Math.PI / 180;
var Te = {
  elements: function(n) {
    var t = (n.jd - 2451545) / 36525, e = t * t, r = t * e, i = t * r, o = e * 1e-4, a = r * 1e-6, c = i * 1e-8, l = 3400.4 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 635.6 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 235.6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 218.1 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 181 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) - 39.9 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 38.4 * Math.cos(y * (233.2295 + 926533.2733 * t - 34.136 * o + 3.705 * a - 1.769 * c)) + 33.8 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) + 28.8 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 12.6 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 11.4 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) - 11.1 * Math.cos(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) - 10.2 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) + 9.7 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 9.6 * Math.cos(y * (240.6422 + 818536.1225 * t - 29.529 * o + 3.582 * a - 1.769 * c)) + 8 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 6.2 * Math.cos(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) + 6 * Math.cos(y * (173.5506 + 13358013346e-4 * t - 48.901 * o + 5.496 * a - 2.653 * c)) + 3.7 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * o + 7.287 * a - 3.538 * c)) + 3.6 * Math.cos(y * (338.9083 + 12678705281e-4 * t - 153.636 * o - 7.061 * a + 3.259 * c)) + 3.2 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * o + 21.675 * a - 10.335 * c)) - 3 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)) + 2.3 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) - 2.2 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 2 * Math.cos(y * (38.5872 + 858602.4669 * t - 138.871 * o - 8.852 * a + 4.144 * c)) - 1.8 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) - 1.7 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 1.6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 1.4 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 1.3 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)), u = -0.55 * Math.cos(y * (238.2 + 854535.2 * t)) + 0.1 * Math.cos(y * (103.2 + 377336.3 * t)) + 0.1 * Math.cos(y * (233.2 + 926533.3 * t)), s = 383397.6 + l + u * t, f = 0.014217 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) + 8551e-6 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 1383e-6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 1353e-6 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) - 1146e-6 * Math.cos(y * (66.5106 + 349471.8432 * t - 335.112 * o - 35.715 * a + 16.854 * c)) - 915e-6 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 869e-6 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 628e-6 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 393e-6 * Math.cos(y * (291.5472 - 127727.0245 * t - 425.082 * o - 50.062 * a + 23.651 * c)) + 284e-6 * Math.cos(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 278e-6 * Math.cos(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 24e-5 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) + 23e-5 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 229e-6 * Math.cos(y * (167.2476 + 762807.1986 * t - 457.683 * o - 46.398 * a + 21.882 * c)) - 202e-6 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 19e-5 * Math.cos(y * (190.8102 - 541062.3799 * t - 302.511 * o - 39.379 * a + 18.623 * c)) + 177e-6 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) + 153e-6 * Math.cos(y * (32.2842 + 285608.3309 * t - 547.653 * o - 60.746 * a + 28.679 * c)) - 137e-6 * Math.cos(y * (44.8902 + 14315966029e-4 * t + 269.911 * o + 43.043 * a - 20.392 * c)) + 122e-6 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 116e-6 * Math.cos(y * (302.211 + 12400060662e-4 * t - 367.713 * o - 32.051 * a + 15.085 * c)) - 111e-6 * Math.cos(y * (203.9449 + 790671.6605 * t - 243.606 * o - 21.408 * a + 10.057 * c)) - 108e-6 * Math.cos(y * (68.9815 + 313472.7929 * t - 333.576 * o - 35.756 * a + 16.854 * c)) + 96e-6 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) - 9e-5 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) + 9e-5 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 56e-6 * Math.cos(y * (55.8468 - 10182612475e-4 * t - 392.482 * o - 53.726 * a + 25.42 * c)) - 56e-6 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 52e-6 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 5e-5 * Math.cos(y * (133.0212 + 698943.6863 * t - 670.224 * o - 71.429 * a + 33.708 * c)) - 49e-6 * Math.cos(y * (267.9846 + 1176142554e-3 * t - 580.254 * o - 57.082 * a + 26.911 * c)) - 49e-6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 45e-6 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) + 44e-6 * Math.cos(y * (257.3208 - 191590.5367 * t - 637.623 * o - 75.093 * a + 35.477 * c)) + 42e-6 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) + 42e-6 * Math.cos(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)) + 4e-5 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * o + 21.675 * a - 10.335 * c)) - 4e-5 * Math.cos(y * (156.5838 - 604925.8921 * t - 515.053 * o - 64.41 * a + 30.448 * c)) + 36e-6 * Math.cos(y * (169.7185 + 726808.1483 * t - 456.147 * o - 46.439 * a + 21.882 * c)) + 29e-6 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * o + 7.287 * a - 3.538 * c)) - 29e-6 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 28e-6 * Math.cos(y * (294.0181 - 163726.0747 * t - 423.546 * o - 50.103 * a + 23.651 * c)) + 27e-6 * Math.cos(y * (263.6238 + 381403.5993 * t - 228.841 * o - 23.199 * a + 10.941 * c)) - 26e-6 * Math.cos(y * (358.0578 + 221744.8187 * t - 760.194 * o - 85.777 * a + 40.505 * c)) - 26e-6 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)), h = -22e-4 * Math.cos(y * (103.2 + 377336.3 * t)), g = 0.055544 + f + 1e-3 * t * h, d = 11776e-7 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) - 971e-7 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 908e-7 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) + 623e-7 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 483e-7 * Math.cos(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 348e-7 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 316e-7 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 253e-7 * Math.cos(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) - 141e-7 * Math.cos(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 127e-7 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) + 117e-7 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 78e-7 * Math.cos(y * (98.3124 - 151739.624 * t + 70.916 * o + 8.462 * a - 4.001 * c)) - 63e-7 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 63e-7 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 36e-7 * Math.cos(y * (321.5076 + 14436029027e-4 * t + 21.912 * o + 13.78 * a - 6.566 * c)) - 35e-7 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 24e-7 * Math.cos(y * (149.8932 + 337465.5434 * t - 87.113 * o - 6.453 * a + 3.028 * c)) + 24e-7 * Math.cos(y * (170.9849 - 930404.9848 * t + 66.523 * o + 0.608 * a - 0.232 * c)), p = -0.0203 * Math.cos(y * (125 - 1934.1 * t)) + 34e-4 * Math.cos(y * (220.2 - 1935.5 * t)), w = 0.0449858 + d + 1e-3 * p, E = -15.448 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 9.642 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 2.721 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 2.607 * Math.sin(y * (66.5106 + 349471.8432 * t - 335.112 * o - 35.715 * a + 16.854 * c)) + 2.085 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 1.477 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 0.968 * Math.sin(y * (291.5472 - 127727.0245 * t - 425.082 * o - 50.062 * a + 23.651 * c)) - 0.949 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 0.703 * Math.sin(y * (167.2476 + 762807.1986 * t - 457.683 * o - 46.398 * a + 21.882 * c)) - 0.66 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 0.577 * Math.sin(y * (190.8102 - 541062.3799 * t - 302.511 * o - 39.379 * a + 18.623 * c)) - 0.524 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) - 0.482 * Math.sin(y * (32.2842 + 285608.3309 * t - 547.653 * o - 60.746 * a + 28.679 * c)) + 0.452 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 0.381 * Math.sin(y * (302.211 + 12400060662e-4 * t - 367.713 * o - 32.051 * a + 15.085 * c)) - 0.342 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 0.312 * Math.sin(y * (44.8902 + 14315966029e-4 * t + 269.911 * o + 43.043 * a - 20.392 * c)) + 0.282 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) + 0.255 * Math.sin(y * (203.9449 + 790671.6605 * t - 243.606 * o - 21.408 * a + 10.057 * c)) + 0.252 * Math.sin(y * (68.9815 + 313472.7929 * t - 333.576 * o - 35.756 * a + 16.854 * c)) - 0.211 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 0.193 * Math.sin(y * (267.9846 + 1176142554e-3 * t - 580.254 * o - 57.082 * a + 26.911 * c)) + 0.191 * Math.sin(y * (133.0212 + 698943.6863 * t - 670.224 * o - 71.429 * a + 33.708 * c)) - 0.184 * Math.sin(y * (55.8468 - 10182612475e-4 * t - 392.482 * o - 53.726 * a + 25.42 * c)) + 0.182 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) - 0.158 * Math.sin(y * (257.3208 - 191590.5367 * t - 637.623 * o - 75.093 * a + 35.477 * c)) + 0.148 * Math.sin(y * (156.5838 - 604925.8921 * t - 515.053 * o - 64.41 * a + 30.448 * c)) - 0.111 * Math.sin(y * (169.7185 + 726808.1483 * t - 456.147 * o - 46.439 * a + 21.882 * c)) + 0.101 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 0.1 * Math.sin(y * (358.0578 + 221744.8187 * t - 760.194 * o - 85.777 * a + 40.505 * c)) + 0.087 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) + 0.08 * Math.sin(y * (42.948 + 16533414216e-4 * t - 490.283 * o - 42.734 * a + 20.113 * c)) + 0.08 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) + 0.077 * Math.sin(y * (294.0181 - 163726.0747 * t - 423.546 * o - 50.103 * a + 23.651 * c)) - 0.073 * Math.sin(y * (280.8834 - 14954601151e-4 * t - 482.452 * o - 68.074 * a + 32.217 * c)) - 0.071 * Math.sin(y * (304.6819 + 12040070159e-4 * t - 366.177 * o - 32.092 * a + 15.085 * c)) - 0.069 * Math.sin(y * (233.7582 + 11122790417e-4 * t - 792.795 * o - 82.113 * a + 38.736 * c)) - 0.067 * Math.sin(y * (34.7551 + 249609.2807 * t - 546.117 * o - 60.787 * a + 28.679 * c)) - 0.067 * Math.sin(y * (263.6238 + 381403.5993 * t - 228.841 * o - 23.199 * a + 10.941 * c)) + 0.055 * Math.sin(y * (21.6203 - 10821247597e-4 * t - 605.023 * o - 78.757 * a + 37.246 * c)) + 0.055 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 0.054 * Math.sin(y * (8.7216 + 15894779094e-4 * t - 702.824 * o - 67.766 * a + 31.939 * c)) - 0.052 * Math.sin(y * (179.8536 + 19087954705e-4 * t + 359.881 * o + 57.39 * a - 27.189 * c)) - 0.05 * Math.sin(y * (98.7948 + 635080.1741 * t - 882.765 * o - 96.461 * a + 45.533 * c)) - 0.049 * Math.sin(y * (128.6604 - 95795.2683 * t - 318.812 * o - 37.547 * a + 17.738 * c)) - 0.047 * Math.sin(y * (17.3544 + 425341.6552 * t - 370.57 * o - 39.946 * a + 18.854 * c)) - 0.044 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)) - 0.043 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 0.042 * Math.sin(y * (270.4555 + 11401435037e-4 * t - 578.718 * o - 57.123 * a + 26.911 * c)) - 0.042 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) - 0.041 * Math.sin(y * (122.3573 - 668789.4043 * t - 727.594 * o - 89.441 * a + 42.274 * c)) - 0.04 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) + 0.038 * Math.sin(y * (135.4921 + 662944.6361 * t - 668.688 * o - 71.47 * a + 33.708 * c)) - 0.037 * Math.sin(y * (242.391 - 51857.2124 * t - 460.54 * o - 54.293 * a + 25.652 * c)) + 0.036 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) + 0.035 * Math.sin(y * (223.0943 - 255454.0489 * t - 850.164 * o - 100.124 * a + 47.302 * c)) - 0.034 * Math.sin(y * (193.2811 - 577061.4302 * t - 300.976 * o - 39.419 * a + 18.623 * c)) + 0.031 * Math.sin(y * (87.6023 - 918398.685 * t - 181.476 * o - 28.654 * a + 13.594 * c)), x = 2.4 * Math.sin(y * (103.2 + 377336.3 * t)), m = 83.353 + 4069.0137 * t - 103.238 * o - 12.492 * a + 5.263 * c + E + 1e-3 * t * x, S = -1.4979 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) - 0.15 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 0.1226 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 0.1176 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) - 0.0801 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) - 0.0616 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 0.049 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) + 0.0409 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 0.0327 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 0.0324 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) + 0.0196 * Math.sin(y * (98.3124 - 151739.624 * t + 70.916 * o + 8.462 * a - 4.001 * c)) + 0.018 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 0.015 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 0.015 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 78e-4 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) - 45e-4 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 44e-4 * Math.sin(y * (321.5076 + 14436029027e-4 * t + 21.912 * o + 13.78 * a - 6.566 * c)) - 42e-4 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 31e-4 * Math.sin(y * (170.9849 - 930404.9848 * t + 66.523 * o + 0.608 * a - 0.232 * c)) + 31e-4 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) + 29e-4 * Math.sin(y * (222.612 - 10422738471e-4 * t + 103.516 * o + 4.798 * a - 2.232 * c)) + 28e-4 * Math.sin(y * (184.0733 + 10024030853e-4 * t - 69.594 * o - 0.526 * a + 0.232 * c)), R = 25.9 * Math.sin(y * (125 - 1934.1 * t)) - 4.3 * Math.sin(y * (220.2 - 1935.5 * t)), v = 0.38 * Math.sin(y * (357.5 + 35999.1 * t)), M = 125.0446 - 1934.13618 * t + 20.762 * o + 2.139 * a - 1.65 * c + S + 1e-3 * (R + v * t), T = -0.92581 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 0.33262 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 0.18402 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) + 0.11007 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) - 0.06055 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 0.04741 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 0.03086 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 0.02184 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) + 0.01645 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) + 0.01022 * Math.sin(y * (233.2295 + 926533.2733 * t - 34.136 * o + 3.705 * a - 1.769 * c)) - 756e-5 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) - 53e-4 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) - 496e-5 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 472e-5 * Math.sin(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 271e-5 * Math.sin(y * (240.6422 + 818536.1225 * t - 29.529 * o + 3.582 * a - 1.769 * c)) + 264e-5 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) - 254e-5 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) + 234e-5 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) - 22e-4 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) - 202e-5 * Math.sin(y * (355.0582 + 71998.1006 * t - 3.072 * o + 0.082 * a + 0 * c)) + 167e-5 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 143e-5 * Math.sin(y * (173.5506 + 13358013346e-4 * t - 48.901 * o + 5.496 * a - 2.653 * c)) - 121e-5 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) - 116e-5 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 102e-5 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) - 9e-4 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 86e-5 * Math.sin(y * (338.9083 + 12678705281e-4 * t - 153.636 * o - 7.061 * a + 3.259 * c)) - 78e-5 * Math.sin(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 69e-5 * Math.sin(y * (323.3027 - 27864.4619 * t - 214.077 * o - 24.99 * a + 11.826 * c)) + 66e-5 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 65e-5 * Math.sin(y * (38.5872 + 858602.4669 * t - 138.871 * o - 8.852 * a + 4.144 * c)) - 6e-4 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 54e-5 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) - 52e-5 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 48e-5 * Math.sin(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)) - 41e-5 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) - 33e-5 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 3e-4 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)), I = 3.96 * Math.sin(y * (119.7 + 131.8 * t)) + 1.96 * Math.sin(y * (125 - 1934.1 * t)), O = 0.463 * Math.sin(y * (357.5 + 35999.1 * t)) + 0.152 * Math.sin(y * (238.2 + 854535.2 * t)) - 0.071 * Math.sin(y * (27.8 + 131.8 * t)) - 0.055 * Math.sin(y * (103.2 + 377336.3 * t)) - 0.026 * Math.sin(y * (233.2 + 926533.3 * t)), N = 14 * Math.sin(y * (357.5 + 35999.1 * t)) + 5 * Math.sin(y * (238.2 + 854535.2 * t)), D = 218.31665 + 481267.88134 * t - 13.268 * o + 1.856 * a - 1.534 * c + T + 1e-3 * (I + O * t + N * o);
    return n.a = s, n.e = g, n.i = 2 * Math.asin(w), n.w = wn.normalize(y * (m - M)), n.N = wn.normalize(y * M), n.M = wn.normalize(y * (D - m)), n;
  },
  corr: function(n, t) {
    var e = wn.normalize(t.M + Math.PI), r = wn.normalize(t.w + Math.PI), i = n.M + n.w, o = i + n.N - e - r, a = -0.022234 * Math.sin(n.M - 2 * o) + // Evection
    0.011494 * Math.sin(2 * o) + // Variation
    -3246e-6 * Math.sin(e) + // Yearly Equation
    -1029e-6 * Math.sin(2 * n.M - 2 * o) + -994838e-9 * Math.sin(n.M - 2 * o + e) + 925025e-9 * Math.sin(n.M + 2 * o) + 802851e-9 * Math.sin(2 * o - e) + 715585e-9 * Math.sin(n.M - e) + -610865e-9 * Math.sin(o) + -541052e-9 * Math.sin(n.M + e) + -261799e-9 * Math.sin(2 * i - 2 * o) + 191986e-9 * Math.sin(n.M - 4 * o);
    n.ra += a;
    var c = -3019e-6 * Math.sin(i - 2 * o) + -959931e-9 * Math.sin(n.M - i - 2 * o) + -802851e-9 * Math.sin(n.M + i - 2 * o) + 575958e-9 * Math.sin(i + 2 * o) + 296706e-9 * Math.sin(2 * n.M + i);
    return n.dec += c, n.age = wn.normalize(n.l - t.l + Math.PI), n.phase = 0.5 * (1 - Math.cos(n.age)), n;
  }
};
const bt = Math.PI / 180;
function si(n) {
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
}, Za = {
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
}, Qa = {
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
}, Ne = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], Oc = function() {
  var n = Za.sol, t = "sol", e = {}, r = {}, i, o, a;
  function c(v) {
    return l(v), i === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, c) : (u(), c);
  }
  var l = function(v) {
    var M, T = r.ephemeris = {};
    v && (v instanceof Date ? M = new Date(v.valueOf()) : M = si(v)), M || (M = /* @__PURE__ */ new Date()), T.jd = m(M), M = si(e.ep), M || (M = si("2000-01-01")), T.jd0 = m(M), T.d = T.jd - T.jd0, T.cy = T.d / 36525;
  }, u = function() {
    var v, M = r.ephemeris;
    if (i === "lun") {
      if (M = S(M), !M) return;
    } else {
      for (var T = 0; T < Ne.length; T++)
        v = Ne[T], v in e && ("d" + v in e ? M[v] = e[v] + e["d" + v] * M.cy : v in e && (M[v] = e[v]));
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
    for (var T = 0; T < Ne.length; T++)
      M = Ne[T], M in v && (e[M] = v[M], M === "a" || M === "e" ? e[M] *= 1 : M !== "ref" && M !== "ep" && (e[M] *= bt), "d" + M in v && (M = "d" + M, e[M] = v[M], M === "da" || M === "de" ? e[M] *= 1 : e[M] *= bt));
    return c;
  }, c.params = function(v) {
    if (!arguments.length) return c;
    for (var M in v)
      M in v && v[M] !== "elements" && (r[M] = v[M]);
    return c;
  }, c.parentBody = function(v) {
    return arguments.length ? (t = v, n = Za[t], c) : t;
  }, c.id = function(v) {
    return arguments.length ? (i = v, a = Qa[v], c) : i;
  }, c.Name = function(v) {
    return arguments.length ? (o = v, c) : o;
  }, c.symbol = function(v) {
    return arguments.length ? (a = Qa[v], c) : a;
  };
  function s(v, M) {
    for (var T = M > 1 ? v * v : -v * v, I = M * T * v / 6, O = (1 - M) * v - I, N = 4; Math.abs(I) > 1e-15; )
      I *= T / (N * (N + 1)), O -= I, N += 2;
    return O;
  }
  function f() {
    var v = r.ephemeris, M, T, I, O, N = v.e, D = v.M, U = 1e-8, q = 0, z = 1.9, V = !1, J = 0;
    if (!D) return 0;
    if (N < 1 && ((D < -Math.PI || D > Math.PI) && (O = wn.normalize0(D), q = D - O, D = O), N < 0.9)) {
      M = Math.atan2(Math.sin(D), Math.cos(D) - N);
      do
        T = (M - N * Math.sin(M) - D) / (1 - N * Math.cos(M)), M -= T;
      while (Math.abs(T) > U);
      return M;
    }
    if (D < 0 && (D = -D, V = !0), M = D, U = U * Math.abs(1 - N), U < 1e-15 && (U = 1e-15), (N > 0.8 && D < Math.PI / 3 || N > 1) && (I = D / Math.abs(1 - N), I * I > 6 * Math.abs(1 - N) && (D < Math.PI ? I = Math.pow(6 * D, 1 / 3) : I = wn.asinh(D / N)), M = I), N > 1 && D > 4 && (M = Math.log(D)), N < 1)
      for (; Math.abs(z) > U; )
        J++ > 8 ? T = s(M, N) - D : T = M - N * Math.sin(M) - D, z = -T / (1 - N * Math.cos(M)), M += z;
    else
      for (; Math.abs(z) > U; )
        J++ > 7 ? T = -s(M, N) - D : T = N * wn.sinh(M) - M - D, z = -T / (N * wn.cosh(M) - 1), M += z;
    return V ? q - M : q + M;
  }
  function h() {
    var v, M, T, I, O, N = r.ephemeris;
    N.e === 1 ? (O = N.jd0 - N.T, I = N.w0 * O * 0.5, M = Math.pow(I + Math.sqrt(I * I + 1), 1 / 3), N.v = 2 * Math.atan(M - 1 / M)) : (N.E = f(), N.e > 1 ? (v = N.e - wn.cosh(N.E), M = wn.sinh(N.E)) : (v = Math.cos(N.E) - N.e, M = Math.sin(N.E)), M *= Math.sqrt(Math.abs(1 - N.e * N.e)), N.v = Math.atan2(M, v)), T = N.q * (1 + N.e), N.r = T / (1 + N.e * Math.cos(N.v));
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
    let M = r.ephemeris, T = v.ephemeris, I = (23.439292 - 0.0130042 * M.cy - 1667e-10 * M.cy * M.cy + 5028e-10 * M.cy * M.cy * M.cy) * bt, O = Math.sin(I), N = Math.cos(I);
    var D = i === "lun" ? {} : { x: T.x, y: T.y, z: T.z };
    M.xeq = M.x - D.x, M.yeq = (M.y - D.y) * N - (M.z - D.z) * O, M.zeq = (M.y - D.y) * O + (M.z - D.z) * N, M.ra = wn.normalize(Math.atan2(M.yeq, M.xeq)), M.dec = Math.atan2(M.zeq, Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq)), i === "lun" && (M = R(M, T)), M.pos = [M.ra / bt, M.dec / bt], M.rt = Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq + M.zeq * M.zeq), i !== "sol" && (M.mag = w());
  }
  function w() {
    var v = r.ephemeris, M = v.r, T = v.rt, I = Math.acos((M * M + T * T - 1) / (2 * M * T)), O = 0.666 * ((1 - I / Math.PI) * Math.cos(I) + 1 / Math.PI * Math.sin(I)), N = r.H * 1 + 5 * Math.log(M * T) * Math.LOG10E - 2.5 * Math.log(O) * Math.LOG10E;
    return N;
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
    var M = v.getUTCFullYear(), T = v.getUTCMonth() + 1, I = v.getUTCDate(), O = (v.getUTCHours() - 12 + v.getUTCMinutes() / 60 + v.getUTCSeconds() / 3600) / 24, N = -4799;
    if (M < N) return -1;
    var D = Math.floor((14 - T) / 12), U = M + 4800 - D, q = T + 12 * D - 3, z = I + Math.floor((153 * q + 2) / 5) + 365 * U + Math.floor(U / 4) - Math.floor(U / 100) + Math.floor(U / 400) - 32045;
    return z + O;
  }
  function S(v) {
    if (typeof Te < "u") return Te.elements(v);
  }
  function R(v, M) {
    if (x(), typeof Te < "u") return Te.corr(v, M);
  }
  return c;
};
function Z1(n) {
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
function Q1(n, t) {
  const e = [];
  for (let r in n) {
    if (!Object.keys(n).includes(r) || t.planets.which.indexOf(r) === -1)
      continue;
    const i = Oc().id(r);
    i.elements(n[r].elements[0]).params(n[r]), r !== "ter" && e.push(i);
  }
  return e;
}
function J1() {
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
const K1 = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((n) => n * ht),
  "inverse ecliptic": [90, 23.4393, -90].map((n) => n * ht),
  galactic: [-167.1405, 62.8717, 122.9319].map((n) => n * ht),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((n) => n * ht),
  supergalactic: [283.7542, 74.2911, 26.4504].map((n) => n * ht),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((n) => n * ht)
}, n2 = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function t2(n, t) {
  if (!t)
    return n;
  var e, r, i;
  const o = 1e-5;
  let a = n[0];
  a < 0 && (a += Math.PI * 2);
  let c = n[1];
  a -= t[0];
  let l = t[1], u = t[2];
  e = Math.sin(c) * Math.sin(l) - Math.cos(c) * Math.cos(l) * Math.cos(a), Math.abs(e) < o && (e = -Math.cos(c + l) + Math.cos(c) * Math.cos(l) * (1 - Math.cos(a))), r = -Math.cos(c) * Math.sin(a);
  let s;
  e !== 0 || r !== 0 ? s = Math.atan2(r, e) : s = a - Math.PI;
  let f = u + s;
  f > Math.PI && (f -= Math.PI * 2);
  let h;
  return a % Math.PI === 0 ? (h = c + Math.cos(a) * l, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (i = Math.sin(c) * Math.cos(l) + Math.cos(c) * Math.sin(l) * Math.cos(a), Math.abs(i) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), i < 0 && (h *= -1)) : h = Math.asin(i)), [f, h, 0];
}
function Hc(n, t) {
  return t2(n.map((e) => e * ht), t).map((e) => e / ht);
}
function Fi(n, t) {
  return n.map((e) => Hc(e, t));
}
function Ja(n, t) {
  return n.map((e) => Fi(e, t));
}
function pt(n, t, e) {
  if (e === "equatorial")
    return t;
  let r = [];
  const i = K1[e];
  switch (n) {
    case "Point":
      r = Hc(t, i);
      break;
    case "LineString":
      r.push(Fi(t, i));
      break;
    case "MultiLineString":
      r = Ja(t, i);
      break;
    case "Polygon":
      r.push(Fi(t[0], i));
      break;
    case "MultiPolygon":
      r.push(Ja(t[0], i));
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
}, e2 = function(n, t, e) {
  const r = ju.getJulianDay(n), i = Wu.transformHorizontalToEquatorial(r, t, e);
  return te(i);
}, r2 = function(n) {
  const t = jc(Xa, {
    theme: Xa.theme,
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
      zoom: { extent: _s, level: qs }
    },
    dataLoader: Y1(t.dataurl),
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
function i2(n) {
  n.parentElement = "#onekiloparsec-skymaps-js", n.canvas = Ua(n.parentElement).append("canvas").style("position", "relative"), n.ctx = n.canvas.node().getContext("2d"), n.container = Ua(n.parentElement).append("container");
}
function fi(n, t) {
  var e, r, i, o, a, c, l, u, s, f, h, g, d, p, w, E, x, m;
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
        ...(o = t.planets) == null ? void 0 : o.nameStyle
      }
    },
    constellations: {
      ...n.constellations,
      ...t.constellations,
      nameStyle: {
        ...n.constellations.nameStyle,
        ...(a = t.constellations) == null ? void 0 : a.nameStyle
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
    customPoints: {
      ...n.customPoints,
      ...t.customPoints,
      markerStyle: {
        ...n.customPoints.markerStyle,
        ...(u = t.customPoints) == null ? void 0 : u.markerStyle
      },
      capsuleStyle: {
        ...n.customPoints.capsuleStyle,
        ...(s = t.customPoints) == null ? void 0 : s.capsuleStyle
      },
      textStyle: {
        ...n.customPoints.textStyle,
        ...(f = t.customPoints) == null ? void 0 : f.textStyle
      }
    },
    customLines: {
      ...n.customLines,
      ...t.customLines,
      style: {
        ...n.customLines.style,
        ...(h = t.customLines) == null ? void 0 : h.style
      },
      capsuleStyle: {
        ...n.customLines.capsuleStyle,
        ...(g = t.customLines) == null ? void 0 : g.capsuleStyle
      },
      textStyle: {
        ...n.customLines.textStyle,
        ...(d = t.customLines) == null ? void 0 : d.textStyle
      }
    },
    lines: {
      ...n.lines,
      ...t.lines,
      graticule: {
        ...n.lines.graticule,
        ...(p = t.lines) == null ? void 0 : p.graticule
      },
      equatorial: {
        ...n.lines.equatorial,
        ...(w = t.lines) == null ? void 0 : w.equatorial
      },
      ecliptic: {
        ...n.lines.ecliptic,
        ...(E = t.lines) == null ? void 0 : E.ecliptic
      },
      galactic: {
        ...n.lines.galactic,
        ...(x = t.lines) == null ? void 0 : x.galactic
      },
      supergalactic: {
        ...n.lines.supergalactic,
        ...(m = t.lines) == null ? void 0 : m.supergalactic
      }
    }
  };
}
function jc(n, t) {
  if (!t)
    return fi(n, {});
  const e = t.theme;
  if (e !== void 0 && !li(e))
    throw new Error(`Unknown skymap theme "${String(e)}".`);
  let r = n;
  li(e) && (r = fi(n, {
    ...W1(e),
    theme: e
  }));
  const i = { ...t };
  delete i.theme;
  const o = fi(r, i);
  return li(e) ? { ...o, theme: e } : o;
}
function o2(n, t) {
  return Math.round(Math.pow(10, t) * n) / Math.pow(10, t);
}
function or(n) {
  if (n === null || n.length <= 0)
    return [0, 0, 0];
  const t = [0, 0, 0];
  return n[2] || (n[2] = 0), [t[0] - n[0], t[1] - n[1], t[2] + n[2]];
}
function a2(n, t) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return n = (n * r + e) % e, t = (t * r + e) % e, Math.abs(n - t) > Math.PI && (n > t ? n = n - e : t > n && (t = t - e)), po(n / r, t / r);
}
function c2(n, t) {
  const e = pt("Point", te(n), t);
  return e[2] = 0, e;
}
function l2(n, t, e, r) {
  const i = pt("Point", e2(t, n, e), r);
  return i[2] = 0, i;
}
function ar(n, t, e) {
  const r = l2({ altitude: 90, azimuth: 0 }, n, t, e);
  return r[2] = 0, r;
}
function u2(n) {
  const t = -n[1];
  let e = n[0] + 180;
  return e > 180 && (e -= 360), [e, t - 1e-3];
}
function Wn(n, t) {
  for (let e of t)
    n.container.selectAll(n.parentElement + " ." + e).remove();
}
function s2(n) {
  Wn(n, ["graticule", "graticule_lon", "graticule_lat"]);
}
function f2(n) {
  Wn(n, Object.keys(n.config.lines).filter((t) => t !== "graticule"));
}
function h2(n) {
  Wn(n, ["mw", "mwbg"]);
}
function g2(n) {
  Wn(n, ["constname"]);
}
function d2(n) {
  Wn(n, ["boundaryline"]);
}
function p2(n) {
  Wn(n, ["constline"]);
}
function v2(n) {
  n.drawComponents.stars = [], Wn(n, ["star"]);
}
function w2(n) {
  n.drawComponents.dsos = [], Wn(n, ["dso"]);
}
function y2(n) {
  Wn(n, ["planet"]);
}
var j = 1e-6, he = 1e-12, Z = Math.PI, fn = Z / 2, cr = Z / 4, Rn = Z * 2, on = 180 / Z, W = Z / 180, nn = Math.abs, jt = Math.atan, An = Math.atan2, G = Math.cos, $e = Math.ceil, Wc = Math.exp, Ci = Math.hypot, lr = Math.log, hi = Math.pow, _ = Math.sin, _n = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, vn = Math.sqrt, Mo = Math.tan;
function Vc(n) {
  return n > 1 ? 0 : n < -1 ? Z : Math.acos(n);
}
function Ln(n) {
  return n > 1 ? fn : n < -1 ? -fn : Math.asin(n);
}
function Ka(n) {
  return (n = _(n / 2)) * n;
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
    _i(n.coordinates, t, 0);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) _i(e[r], t, 0);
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
function _i(n, t, e) {
  var r = -1, i = n.length - e, o;
  for (t.lineStart(); ++r < i; ) o = n[r], t.point(o[0], o[1], o[2]);
  t.lineEnd();
}
function e0(n, t) {
  var e = -1, r = n.length;
  for (t.polygonStart(); ++e < r; ) _i(n[e], t, 1);
  t.polygonEnd();
}
function Tn(n, t) {
  n && n0.hasOwnProperty(n.type) ? n0[n.type](n, t) : ur(n, t);
}
var sr = new mn(), fr = new mn(), Uc, Bc, qi, Gi, Oi, Qn = {
  point: ln,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: function() {
    sr = new mn(), Qn.lineStart = M2, Qn.lineEnd = m2;
  },
  polygonEnd: function() {
    var n = +sr;
    fr.add(n < 0 ? Rn + n : n), this.lineStart = this.lineEnd = this.point = ln;
  },
  sphere: function() {
    fr.add(Rn);
  }
};
function M2() {
  Qn.point = S2;
}
function m2() {
  Xc(Uc, Bc);
}
function S2(n, t) {
  Qn.point = Xc, Uc = n, Bc = t, n *= W, t *= W, qi = n, Gi = G(t = t / 2 + cr), Oi = _(t);
}
function Xc(n, t) {
  n *= W, t *= W, t = t / 2 + cr;
  var e = n - qi, r = e >= 0 ? 1 : -1, i = r * e, o = G(t), a = _(t), c = Oi * a, l = Gi * o + c * G(i), u = c * r * _(i);
  sr.add(An(u, l)), qi = n, Gi = o, Oi = a;
}
function b2(n) {
  return fr = new mn(), Tn(n, Qn), fr * 2;
}
function hr(n) {
  return [An(n[1], n[0]), Ln(n[2])];
}
function Et(n) {
  var t = n[0], e = n[1], r = G(e);
  return [r * G(t), r * _(t), _(e)];
}
function Ie(n, t) {
  return n[0] * t[0] + n[1] * t[1] + n[2] * t[2];
}
function Ct(n, t) {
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
var cn, zn, sn, Dn, St, Yc, Zc, It, ee, gt, ct, et = {
  point: Hi,
  lineStart: r0,
  lineEnd: i0,
  polygonStart: function() {
    et.point = Jc, et.lineStart = k2, et.lineEnd = P2, ee = new mn(), Qn.polygonStart();
  },
  polygonEnd: function() {
    Qn.polygonEnd(), et.point = Hi, et.lineStart = r0, et.lineEnd = i0, sr < 0 ? (cn = -(sn = 180), zn = -(Dn = 90)) : ee > j ? Dn = 90 : ee < -j && (zn = -90), ct[0] = cn, ct[1] = sn;
  },
  sphere: function() {
    cn = -(sn = 180), zn = -(Dn = 90);
  }
};
function Hi(n, t) {
  gt.push(ct = [cn = n, sn = n]), t < zn && (zn = t), t > Dn && (Dn = t);
}
function Qc(n, t) {
  var e = Et([n * W, t * W]);
  if (It) {
    var r = Ct(It, e), i = [r[1], -r[0], 0], o = Ct(i, r);
    gr(o), o = hr(o);
    var a = n - St, c = a > 0 ? 1 : -1, l = o[0] * on * c, u, s = nn(a) > 180;
    s ^ (c * St < l && l < c * n) ? (u = o[1] * on, u > Dn && (Dn = u)) : (l = (l + 360) % 360 - 180, s ^ (c * St < l && l < c * n) ? (u = -o[1] * on, u < zn && (zn = u)) : (t < zn && (zn = t), t > Dn && (Dn = t))), s ? n < St ? In(cn, n) > In(cn, sn) && (sn = n) : In(n, sn) > In(cn, sn) && (cn = n) : sn >= cn ? (n < cn && (cn = n), n > sn && (sn = n)) : n > St ? In(cn, n) > In(cn, sn) && (sn = n) : In(n, sn) > In(cn, sn) && (cn = n);
  } else
    gt.push(ct = [cn = n, sn = n]);
  t < zn && (zn = t), t > Dn && (Dn = t), It = e, St = n;
}
function r0() {
  et.point = Qc;
}
function i0() {
  ct[0] = cn, ct[1] = sn, et.point = Hi, It = null;
}
function Jc(n, t) {
  if (It) {
    var e = n - St;
    ee.add(nn(e) > 180 ? e + (e > 0 ? 360 : -360) : e);
  } else
    Yc = n, Zc = t;
  Qn.point(n, t), Qc(n, t);
}
function k2() {
  Qn.lineStart();
}
function P2() {
  Jc(Yc, Zc), Qn.lineEnd(), nn(ee) > j && (cn = -(sn = 180)), ct[0] = cn, ct[1] = sn, It = null;
}
function In(n, t) {
  return (t -= n) < 0 ? t + 360 : t;
}
function E2(n, t) {
  return n[0] - t[0];
}
function o0(n, t) {
  return n[0] <= n[1] ? n[0] <= t && t <= n[1] : t < n[0] || n[1] < t;
}
function Kc(n) {
  var t, e, r, i, o, a, c;
  if (Dn = sn = -(cn = zn = 1 / 0), gt = [], Tn(n, et), e = gt.length) {
    for (gt.sort(E2), t = 1, r = gt[0], o = [r]; t < e; ++t)
      i = gt[t], o0(r, i[0]) || o0(r, i[1]) ? (In(r[0], i[1]) > In(r[0], r[1]) && (r[1] = i[1]), In(i[0], r[1]) > In(r[0], r[1]) && (r[0] = i[0])) : o.push(r = i);
    for (a = -1 / 0, e = o.length - 1, t = 0, r = o[e]; t <= e; r = i, ++t)
      i = o[t], (c = In(r[1], i[0])) > a && (a = c, cn = i[0], sn = r[1]);
  }
  return gt = ct = null, cn === 1 / 0 || zn === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[cn, zn], [sn, Dn]];
}
var Yt, dr, pr, vr, wr, yr, Mr, mr, ji, Wi, Vi, nl, tl, kn, Pn, En, jn = {
  sphere: ln,
  point: mo,
  lineStart: a0,
  lineEnd: c0,
  polygonStart: function() {
    jn.lineStart = A2, jn.lineEnd = L2;
  },
  polygonEnd: function() {
    jn.lineStart = a0, jn.lineEnd = c0;
  }
};
function mo(n, t) {
  n *= W, t *= W;
  var e = G(t);
  be(e * G(n), e * _(n), _(t));
}
function be(n, t, e) {
  ++Yt, pr += (n - pr) / Yt, vr += (t - vr) / Yt, wr += (e - wr) / Yt;
}
function a0() {
  jn.point = x2;
}
function x2(n, t) {
  n *= W, t *= W;
  var e = G(t);
  kn = e * G(n), Pn = e * _(n), En = _(t), jn.point = R2, be(kn, Pn, En);
}
function R2(n, t) {
  n *= W, t *= W;
  var e = G(t), r = e * G(n), i = e * _(n), o = _(t), a = An(vn((a = Pn * o - En * i) * a + (a = En * r - kn * o) * a + (a = kn * i - Pn * r) * a), kn * r + Pn * i + En * o);
  dr += a, yr += a * (kn + (kn = r)), Mr += a * (Pn + (Pn = i)), mr += a * (En + (En = o)), be(kn, Pn, En);
}
function c0() {
  jn.point = mo;
}
function A2() {
  jn.point = z2;
}
function L2() {
  el(nl, tl), jn.point = mo;
}
function z2(n, t) {
  nl = n, tl = t, n *= W, t *= W, jn.point = el;
  var e = G(t);
  kn = e * G(n), Pn = e * _(n), En = _(t), be(kn, Pn, En);
}
function el(n, t) {
  n *= W, t *= W;
  var e = G(t), r = e * G(n), i = e * _(n), o = _(t), a = Pn * o - En * i, c = En * r - kn * o, l = kn * i - Pn * r, u = Ci(a, c, l), s = Ln(u), f = u && -s / u;
  ji.add(f * a), Wi.add(f * c), Vi.add(f * l), dr += s, yr += s * (kn + (kn = r)), Mr += s * (Pn + (Pn = i)), mr += s * (En + (En = o)), be(kn, Pn, En);
}
function Wt(n) {
  Yt = dr = pr = vr = wr = yr = Mr = mr = 0, ji = new mn(), Wi = new mn(), Vi = new mn(), Tn(n, jn);
  var t = +ji, e = +Wi, r = +Vi, i = Ci(t, e, r);
  return i < he && (t = yr, e = Mr, r = mr, dr < j && (t = pr, e = vr, r = wr), i = Ci(t, e, r), i < he) ? [NaN, NaN] : [An(e, t) * on, Ln(r / i) * on];
}
function zt(n) {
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
  return nn(n) > Z && (n -= Math.round(n / Rn) * Rn), [n, t];
}
Bi.invert = Bi;
function So(n, t, e) {
  return (n %= Rn) ? t || e ? Ui(u0(n), s0(t, e)) : u0(n) : t || e ? s0(t, e) : Bi;
}
function l0(n) {
  return function(t, e) {
    return t += n, nn(t) > Z && (t -= Math.round(t / Rn) * Rn), [t, e];
  };
}
function u0(n) {
  var t = l0(n);
  return t.invert = l0(-n), t;
}
function s0(n, t) {
  var e = G(n), r = _(n), i = G(t), o = _(t);
  function a(c, l) {
    var u = G(l), s = G(c) * u, f = _(c) * u, h = _(l), g = h * e + s * r;
    return [
      An(f * i - g * o, s * e - h * r),
      Ln(g * i + f * o)
    ];
  }
  return a.invert = function(c, l) {
    var u = G(l), s = G(c) * u, f = _(c) * u, h = _(l), g = h * i - f * o;
    return [
      An(f * i + h * o, s * e + g * r),
      Ln(g * e - s * r)
    ];
  }, a;
}
function _t(n) {
  n = So(n[0] * W, n[1] * W, n.length > 2 ? n[2] * W : 0);
  function t(e) {
    return e = n(e[0] * W, e[1] * W), e[0] *= on, e[1] *= on, e;
  }
  return t.invert = function(e) {
    return e = n.invert(e[0] * W, e[1] * W), e[0] *= on, e[1] *= on, e;
  }, t;
}
function rl(n, t, e, r, i, o) {
  if (e) {
    var a = G(t), c = _(t), l = r * e;
    i == null ? (i = t + r * Rn, o = t - l / 2) : (i = f0(a, i), o = f0(a, o), (r > 0 ? i < o : i > o) && (i += r * Rn));
    for (var u, s = i; r > 0 ? s > o : s < o; s -= l)
      u = hr([a, -c * G(s), -c * _(s)]), n.point(u[0], u[1]);
  }
}
function f0(n, t) {
  t = Et(t), t[0] -= n, gr(t);
  var e = Vc(-t[1]);
  return ((-t[2] < 0 ? -e : e) + Rn - j) % Rn;
}
function ge() {
  var n = zt([0, 0]), t = zt(90), e = zt(2), r, i, o = { point: a };
  function a(l, u) {
    r.push(l = i(l, u)), l[0] *= on, l[1] *= on;
  }
  function c() {
    var l = n.apply(this, arguments), u = t.apply(this, arguments) * W, s = e.apply(this, arguments) * W;
    return r = [], i = So(-l[0] * W, -l[1] * W, 0).invert, rl(o, u, s, 1), l = { type: "Polygon", coordinates: [r] }, r = i = null, l;
  }
  return c.center = function(l) {
    return arguments.length ? (n = typeof l == "function" ? l : zt([+l[0], +l[1]]), c) : n;
  }, c.radius = function(l) {
    return arguments.length ? (t = typeof l == "function" ? l : zt(+l), c) : t;
  }, c.precision = function(l) {
    return arguments.length ? (e = typeof l == "function" ? l : zt(+l), c) : e;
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
function Fe(n, t, e, r) {
  this.x = n, this.z = t, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function ol(n, t, e, r, i) {
  var o = [], a = [], c, l;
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
      o.push(x = new Fe(w, d, null, !0)), a.push(x.o = new Fe(w, null, x, !1)), o.push(x = new Fe(E, d, null, !1)), a.push(x.o = new Fe(E, null, x, !0));
    }
  }), !!o.length) {
    for (a.sort(t), h0(o), h0(a), c = 0, l = a.length; c < l; ++c)
      a[c].e = e = !e;
    for (var u = o[0], s, f; ; ) {
      for (var h = u, g = !0; h.v; ) if ((h = h.n) === u) return;
      s = h.z, i.lineStart();
      do {
        if (h.v = h.o.v = !0, h.e) {
          if (g)
            for (c = 0, l = s.length; c < l; ++c) i.point((f = s[c])[0], f[1]);
          else
            r(h.x, h.n.x, 1, i);
          h = h.n;
        } else {
          if (g)
            for (s = h.p.z, c = s.length - 1; c >= 0; --c) i.point((f = s[c])[0], f[1]);
          else
            r(h.x, h.p.x, -1, i);
          h = h.p;
        }
        h = h.o, s = h.z, g = !g;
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
  return nn(n[0]) <= Z ? n[0] : _n(n[0]) * ((nn(n[0]) + Z) % Rn - Z);
}
function al(n, t) {
  var e = di(t), r = t[1], i = _(r), o = [_(e), -G(e), 0], a = 0, c = 0, l = new mn();
  i === 1 ? r = fn + j : i === -1 && (r = -fn - j);
  for (var u = 0, s = n.length; u < s; ++u)
    if (h = (f = n[u]).length)
      for (var f, h, g = f[h - 1], d = di(g), p = g[1] / 2 + cr, w = _(p), E = G(p), x = 0; x < h; ++x, d = S, w = v, E = M, g = m) {
        var m = f[x], S = di(m), R = m[1] / 2 + cr, v = _(R), M = G(R), T = S - d, I = T >= 0 ? 1 : -1, O = I * T, N = O > Z, D = w * v;
        if (l.add(An(D * I * _(O), E * M + D * G(O))), a += N ? T + I * Rn : T, N ^ d >= e ^ S >= e) {
          var U = Ct(Et(g), Et(m));
          gr(U);
          var q = Ct(o, U);
          gr(q);
          var z = (N ^ T >= 0 ? -1 : 1) * Ln(q[2]);
          (r > z || r === z && (U[0] || U[1])) && (c += N ^ T >= 0 ? 1 : -1);
        }
      }
  return (a < -j || a < j && l < -he) ^ c & 1;
}
function cl(n, t, e, r) {
  return function(i) {
    var o = t(i), a = il(), c = t(a), l = !1, u, s, f, h = {
      point: g,
      lineStart: p,
      lineEnd: w,
      polygonStart: function() {
        h.point = E, h.lineStart = x, h.lineEnd = m, s = [], u = [];
      },
      polygonEnd: function() {
        h.point = g, h.lineStart = p, h.lineEnd = w, s = ho(s);
        var S = al(u, r);
        s.length ? (l || (i.polygonStart(), l = !0), ol(s, N2, S, e, i)) : S && (l || (i.polygonStart(), l = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), l && (i.polygonEnd(), l = !1), s = u = null;
      },
      sphere: function() {
        i.polygonStart(), i.lineStart(), e(null, null, 1, i), i.lineEnd(), i.polygonEnd();
      }
    };
    function g(S, R) {
      n(S, R) && i.point(S, R);
    }
    function d(S, R) {
      o.point(S, R);
    }
    function p() {
      h.point = d, o.lineStart();
    }
    function w() {
      h.point = g, o.lineEnd();
    }
    function E(S, R) {
      f.push([S, R]), c.point(S, R);
    }
    function x() {
      c.lineStart(), f = [];
    }
    function m() {
      E(f[0][0], f[0][1]), c.lineEnd();
      var S = c.clean(), R = a.result(), v, M = R.length, T, I, O;
      if (f.pop(), u.push(f), f = null, !!M) {
        if (S & 1) {
          if (I = R[0], (T = I.length - 1) > 0) {
            for (l || (i.polygonStart(), l = !0), i.lineStart(), v = 0; v < T; ++v) i.point((O = I[v])[0], O[1]);
            i.lineEnd();
          }
          return;
        }
        M > 1 && S & 2 && R.push(R.pop().concat(R.shift())), s.push(R.filter(T2));
      }
    }
    return h;
  };
}
function T2(n) {
  return n.length > 1;
}
function N2(n, t) {
  return ((n = n.x)[0] < 0 ? n[1] - fn - j : fn - n[1]) - ((t = t.x)[0] < 0 ? t[1] - fn - j : fn - t[1]);
}
const Xi = cl(
  function() {
    return !0;
  },
  $2,
  D2,
  [-Z, -fn]
);
function $2(n) {
  var t = NaN, e = NaN, r = NaN, i;
  return {
    lineStart: function() {
      n.lineStart(), i = 1;
    },
    point: function(o, a) {
      var c = o > 0 ? Z : -Z, l = nn(o - t);
      nn(l - Z) < j ? (n.point(t, e = (e + a) / 2 > 0 ? fn : -fn), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), n.point(o, e), i = 0) : r !== c && l >= Z && (nn(t - r) < j && (t -= r * j), nn(o - c) < j && (o -= c * j), e = I2(t, e, o, a), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), i = 0), n.point(t = o, e = a), r = c;
    },
    lineEnd: function() {
      n.lineEnd(), t = e = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function I2(n, t, e, r) {
  var i, o, a = _(n - e);
  return nn(a) > j ? jt((_(t) * (o = G(r)) * _(e) - _(r) * (i = G(t)) * _(n)) / (i * o * a)) : (t + r) / 2;
}
function D2(n, t, e, r) {
  var i;
  if (n == null)
    i = e * fn, r.point(-Z, i), r.point(0, i), r.point(Z, i), r.point(Z, 0), r.point(Z, -i), r.point(0, -i), r.point(-Z, -i), r.point(-Z, 0), r.point(-Z, i);
  else if (nn(n[0] - t[0]) > j) {
    var o = n[0] < t[0] ? Z : -Z;
    i = e * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
  } else
    r.point(t[0], t[1]);
}
function ll(n) {
  var t = G(n), e = 2 * W, r = t > 0, i = nn(t) > j;
  function o(s, f, h, g) {
    rl(g, n, e, h, s, f);
  }
  function a(s, f) {
    return G(s) * G(f) > t;
  }
  function c(s) {
    var f, h, g, d, p;
    return {
      lineStart: function() {
        d = g = !1, p = 1;
      },
      point: function(w, E) {
        var x = [w, E], m, S = a(w, E), R = r ? S ? 0 : u(w, E) : S ? u(w + (w < 0 ? Z : -Z), E) : 0;
        if (!f && (d = g = S) && s.lineStart(), S !== g && (m = l(f, x), (!m || je(f, m) || je(x, m)) && (x[2] = 1)), S !== g)
          p = 0, S ? (s.lineStart(), m = l(x, f), s.point(m[0], m[1])) : (m = l(f, x), s.point(m[0], m[1], 2), s.lineEnd()), f = m;
        else if (i && f && r ^ S) {
          var v;
          !(R & h) && (v = l(x, f, !0)) && (p = 0, r ? (s.lineStart(), s.point(v[0][0], v[0][1]), s.point(v[1][0], v[1][1]), s.lineEnd()) : (s.point(v[1][0], v[1][1]), s.lineEnd(), s.lineStart(), s.point(v[0][0], v[0][1], 3)));
        }
        S && (!f || !je(f, x)) && s.point(x[0], x[1]), f = x, g = S, h = R;
      },
      lineEnd: function() {
        g && s.lineEnd(), f = null;
      },
      // Rejoin first and last segments if there were intersections and the first
      // and last points were visible.
      clean: function() {
        return p | (d && g) << 1;
      }
    };
  }
  function l(s, f, h) {
    var g = Et(s), d = Et(f), p = [1, 0, 0], w = Ct(g, d), E = Ie(w, w), x = w[0], m = E - x * x;
    if (!m) return !h && s;
    var S = t * E / m, R = -t * x / m, v = Ct(p, w), M = De(p, S), T = De(w, R);
    gi(M, T);
    var I = v, O = Ie(M, I), N = Ie(I, I), D = O * O - N * (Ie(M, M) - 1);
    if (!(D < 0)) {
      var U = vn(D), q = De(I, (-O - U) / N);
      if (gi(q, M), q = hr(q), !h) return q;
      var z = s[0], V = f[0], J = s[1], en = f[1], rn;
      V < z && (rn = z, z = V, V = rn);
      var an = V - z, dn = nn(an - Z) < j, Sn = dn || an < j;
      if (!dn && en < J && (rn = J, J = en, en = rn), Sn ? dn ? J + en > 0 ^ q[1] < (nn(q[0] - z) < j ? J : en) : J <= q[1] && q[1] <= en : an > Z ^ (z <= q[0] && q[0] <= V)) {
        var bn = De(I, (-O + U) / N);
        return gi(bn, M), [q, hr(bn)];
      }
    }
  }
  function u(s, f) {
    var h = r ? n : Z - n, g = 0;
    return s < -h ? g |= 1 : s > h && (g |= 2), f < -h ? g |= 4 : f > h && (g |= 8), g;
  }
  return cl(a, c, o, r ? [0, -n] : [-Z, n - Z]);
}
function F2(n, t, e, r, i, o) {
  var a = n[0], c = n[1], l = t[0], u = t[1], s = 0, f = 1, h = l - a, g = u - c, d;
  if (d = e - a, !(!h && d > 0)) {
    if (d /= h, h < 0) {
      if (d < s) return;
      d < f && (f = d);
    } else if (h > 0) {
      if (d > f) return;
      d > s && (s = d);
    }
    if (d = i - a, !(!h && d < 0)) {
      if (d /= h, h < 0) {
        if (d > f) return;
        d > s && (s = d);
      } else if (h > 0) {
        if (d < s) return;
        d < f && (f = d);
      }
      if (d = r - c, !(!g && d > 0)) {
        if (d /= g, g < 0) {
          if (d < s) return;
          d < f && (f = d);
        } else if (g > 0) {
          if (d > f) return;
          d > s && (s = d);
        }
        if (d = o - c, !(!g && d < 0)) {
          if (d /= g, g < 0) {
            if (d > f) return;
            d > s && (s = d);
          } else if (g > 0) {
            if (d < s) return;
            d < f && (f = d);
          }
          return s > 0 && (n[0] = a + s * h, n[1] = c + s * g), f < 1 && (t[0] = a + f * h, t[1] = c + f * g), !0;
        }
      }
    }
  }
}
var Zt = 1e9, Ce = -Zt;
function Or(n, t, e, r) {
  function i(u, s) {
    return n <= u && u <= e && t <= s && s <= r;
  }
  function o(u, s, f, h) {
    var g = 0, d = 0;
    if (u == null || (g = a(u, f)) !== (d = a(s, f)) || l(u, s) < 0 ^ f > 0)
      do
        h.point(g === 0 || g === 3 ? n : e, g > 1 ? r : t);
      while ((g = (g + f + 4) % 4) !== d);
    else
      h.point(s[0], s[1]);
  }
  function a(u, s) {
    return nn(u[0] - n) < j ? s > 0 ? 0 : 3 : nn(u[0] - e) < j ? s > 0 ? 2 : 1 : nn(u[1] - t) < j ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
  }
  function c(u, s) {
    return l(u.x, s.x);
  }
  function l(u, s) {
    var f = a(u, 1), h = a(s, 1);
    return f !== h ? f - h : f === 0 ? s[1] - u[1] : f === 1 ? u[0] - s[0] : f === 2 ? u[1] - s[1] : s[0] - u[0];
  }
  return function(u) {
    var s = u, f = il(), h, g, d, p, w, E, x, m, S, R, v, M = {
      point: T,
      lineStart: D,
      lineEnd: U,
      polygonStart: O,
      polygonEnd: N
    };
    function T(z, V) {
      i(z, V) && s.point(z, V);
    }
    function I() {
      for (var z = 0, V = 0, J = g.length; V < J; ++V)
        for (var en = g[V], rn = 1, an = en.length, dn = en[0], Sn, bn, mt = dn[0], nt = dn[1]; rn < an; ++rn)
          Sn = mt, bn = nt, dn = en[rn], mt = dn[0], nt = dn[1], bn <= r ? nt > r && (mt - Sn) * (r - bn) > (nt - bn) * (n - Sn) && ++z : nt <= r && (mt - Sn) * (r - bn) < (nt - bn) * (n - Sn) && --z;
      return z;
    }
    function O() {
      s = f, h = [], g = [], v = !0;
    }
    function N() {
      var z = I(), V = v && z, J = (h = ho(h)).length;
      (V || J) && (u.polygonStart(), V && (u.lineStart(), o(null, null, 1, u), u.lineEnd()), J && ol(h, c, z, o, u), u.polygonEnd()), s = u, h = g = d = null;
    }
    function D() {
      M.point = q, g && g.push(d = []), R = !0, S = !1, x = m = NaN;
    }
    function U() {
      h && (q(p, w), E && S && f.rejoin(), h.push(f.result())), M.point = T, S && s.lineEnd();
    }
    function q(z, V) {
      var J = i(z, V);
      if (g && d.push([z, V]), R)
        p = z, w = V, E = J, R = !1, J && (s.lineStart(), s.point(z, V));
      else if (J && S) s.point(z, V);
      else {
        var en = [x = Math.max(Ce, Math.min(Zt, x)), m = Math.max(Ce, Math.min(Zt, m))], rn = [z = Math.max(Ce, Math.min(Zt, z)), V = Math.max(Ce, Math.min(Zt, V))];
        F2(en, rn, n, t, e, r) ? (S || (s.lineStart(), s.point(en[0], en[1])), s.point(rn[0], rn[1]), J || s.lineEnd(), v = !1) : J && (s.lineStart(), s.point(z, V), v = !1);
      }
      x = z, m = V, S = J;
    }
    return M;
  };
}
function C2() {
  var n = 0, t = 0, e = 960, r = 500, i, o, a;
  return a = {
    stream: function(c) {
      return i && o === c ? i : i = Or(n, t, e, r)(o = c);
    },
    extent: function(c) {
      return arguments.length ? (n = +c[0][0], t = +c[0][1], e = +c[1][0], r = +c[1][1], i = o = null, a) : [[n, t], [e, r]];
    }
  };
}
var Yi, Zi, We, Ve, qt = {
  sphere: ln,
  point: ln,
  lineStart: _2,
  lineEnd: ln,
  polygonStart: ln,
  polygonEnd: ln
};
function _2() {
  qt.point = G2, qt.lineEnd = q2;
}
function q2() {
  qt.point = qt.lineEnd = ln;
}
function G2(n, t) {
  n *= W, t *= W, Zi = n, We = _(t), Ve = G(t), qt.point = O2;
}
function O2(n, t) {
  n *= W, t *= W;
  var e = _(t), r = G(t), i = nn(n - Zi), o = G(i), a = _(i), c = r * a, l = Ve * e - We * r * o, u = We * e + Ve * r * o;
  Yi.add(An(vn(c * c + l * l), u)), Zi = n, We = e, Ve = r;
}
function ul(n) {
  return Yi = new mn(), Tn(n, qt), +Yi;
}
var Qi = [null, null], H2 = { type: "LineString", coordinates: Qi };
function xt(n, t) {
  return Qi[0] = n, Qi[1] = t, ul(H2);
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
  for (var e, r, i, o = 0, a = n.length; o < a; o++) {
    if (r = xt(n[o], t), r === 0 || o > 0 && (i = xt(n[o], n[o - 1]), i > 0 && e <= i && r <= i && (e + r - i) * (1 - Math.pow((e - r) / i, 2)) < he * i))
      return !0;
    e = r;
  }
  return !1;
}
function w0(n, t) {
  return !!al(n.map(j2), sl(t));
}
function j2(n) {
  return n = n.map(sl), n.pop(), n;
}
function sl(n) {
  return [n[0] * W, n[1] * W];
}
function W2(n, t) {
  return (n && g0.hasOwnProperty(n.type) ? g0[n.type] : Sr)(n, t);
}
function y0(n, t, e) {
  var r = dt(n, t - j, e).concat(t);
  return function(i) {
    return r.map(function(o) {
      return [i, o];
    });
  };
}
function M0(n, t, e) {
  var r = dt(n, t - j, e).concat(t);
  return function(i) {
    return r.map(function(o) {
      return [o, i];
    });
  };
}
function bo() {
  var n, t, e, r, i, o, a, c, l = 10, u = l, s = 90, f = 360, h, g, d, p, w = 2.5;
  function E() {
    return { type: "MultiLineString", coordinates: x() };
  }
  function x() {
    return dt($e(r / s) * s, e, s).map(d).concat(dt($e(c / f) * f, a, f).map(p)).concat(dt($e(t / l) * l, n, l).filter(function(m) {
      return nn(m % s) > j;
    }).map(h)).concat(dt($e(o / u) * u, i, u).filter(function(m) {
      return nn(m % f) > j;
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
          p(a).slice(1),
          d(e).reverse().slice(1),
          p(c).reverse().slice(1)
        )
      ]
    };
  }, E.extent = function(m) {
    return arguments.length ? E.extentMajor(m).extentMinor(m) : E.extentMinor();
  }, E.extentMajor = function(m) {
    return arguments.length ? (r = +m[0][0], e = +m[1][0], c = +m[0][1], a = +m[1][1], r > e && (m = r, r = e, e = m), c > a && (m = c, c = a, a = m), E.precision(w)) : [[r, c], [e, a]];
  }, E.extentMinor = function(m) {
    return arguments.length ? (t = +m[0][0], n = +m[1][0], o = +m[0][1], i = +m[1][1], t > n && (m = t, t = n, n = m), o > i && (m = o, o = i, i = m), E.precision(w)) : [[t, o], [n, i]];
  }, E.step = function(m) {
    return arguments.length ? E.stepMajor(m).stepMinor(m) : E.stepMinor();
  }, E.stepMajor = function(m) {
    return arguments.length ? (s = +m[0], f = +m[1], E) : [s, f];
  }, E.stepMinor = function(m) {
    return arguments.length ? (l = +m[0], u = +m[1], E) : [l, u];
  }, E.precision = function(m) {
    return arguments.length ? (w = +m, h = y0(o, i, 90), g = M0(t, n, w), d = y0(c, a, 90), p = M0(r, e, w), E) : w;
  }, E.extentMajor([[-180, -90 + j], [180, 90 - j]]).extentMinor([[-180, -80 - j], [180, 80 + j]]);
}
function V2() {
  return bo()();
}
function de(n, t) {
  var e = n[0] * W, r = n[1] * W, i = t[0] * W, o = t[1] * W, a = G(r), c = _(r), l = G(o), u = _(o), s = a * G(e), f = a * _(e), h = l * G(i), g = l * _(i), d = 2 * Ln(vn(Ka(o - r) + a * l * Ka(i - e))), p = _(d), w = d ? function(E) {
    var x = _(E *= d) / p, m = _(d - E) / p, S = m * s + x * h, R = m * f + x * g, v = m * c + x * u;
    return [
      An(R, S) * on,
      An(v, vn(S * S + R * R)) * on
    ];
  } : function() {
    return [e * on, r * on];
  };
  return w.distance = d, w;
}
const pe = (n) => n;
var pi = new mn(), Ji = new mn(), fl, hl, Ki, no, rt = {
  point: ln,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: function() {
    rt.lineStart = U2, rt.lineEnd = X2;
  },
  polygonEnd: function() {
    rt.lineStart = rt.lineEnd = rt.point = ln, pi.add(nn(Ji)), Ji = new mn();
  },
  result: function() {
    var n = pi / 2;
    return pi = new mn(), n;
  }
};
function U2() {
  rt.point = B2;
}
function B2(n, t) {
  rt.point = gl, fl = Ki = n, hl = no = t;
}
function gl(n, t) {
  Ji.add(no * n - Ki * t), Ki = n, no = t;
}
function X2() {
  gl(fl, hl);
}
var Gt = 1 / 0, br = Gt, ve = -Gt, kr = ve, Pr = {
  point: Y2,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: ln,
  polygonEnd: ln,
  result: function() {
    var n = [[Gt, br], [ve, kr]];
    return ve = kr = -(br = Gt = 1 / 0), n;
  }
};
function Y2(n, t) {
  n < Gt && (Gt = n), n > ve && (ve = n), t < br && (br = t), t > kr && (kr = t);
}
var to = 0, eo = 0, Qt = 0, Er = 0, xr = 0, Tt = 0, ro = 0, io = 0, Jt = 0, dl, pl, Un, Bn, Cn = {
  point: Rt,
  lineStart: m0,
  lineEnd: S0,
  polygonStart: function() {
    Cn.lineStart = J2, Cn.lineEnd = K2;
  },
  polygonEnd: function() {
    Cn.point = Rt, Cn.lineStart = m0, Cn.lineEnd = S0;
  },
  result: function() {
    var n = Jt ? [ro / Jt, io / Jt] : Tt ? [Er / Tt, xr / Tt] : Qt ? [to / Qt, eo / Qt] : [NaN, NaN];
    return to = eo = Qt = Er = xr = Tt = ro = io = Jt = 0, n;
  }
};
function Rt(n, t) {
  to += n, eo += t, ++Qt;
}
function m0() {
  Cn.point = Z2;
}
function Z2(n, t) {
  Cn.point = Q2, Rt(Un = n, Bn = t);
}
function Q2(n, t) {
  var e = n - Un, r = t - Bn, i = vn(e * e + r * r);
  Er += i * (Un + n) / 2, xr += i * (Bn + t) / 2, Tt += i, Rt(Un = n, Bn = t);
}
function S0() {
  Cn.point = Rt;
}
function J2() {
  Cn.point = nh;
}
function K2() {
  vl(dl, pl);
}
function nh(n, t) {
  Cn.point = vl, Rt(dl = Un = n, pl = Bn = t);
}
function vl(n, t) {
  var e = n - Un, r = t - Bn, i = vn(e * e + r * r);
  Er += i * (Un + n) / 2, xr += i * (Bn + t) / 2, Tt += i, i = Bn * n - Un * t, ro += i * (Un + n), io += i * (Bn + t), Jt += i * 3, Rt(Un = n, Bn = t);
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
var oo = new mn(), vi, yl, Ml, Kt, ne, we = {
  point: ln,
  lineStart: function() {
    we.point = th;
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
    var n = +oo;
    return oo = new mn(), n;
  }
};
function th(n, t) {
  we.point = ml, yl = Kt = n, Ml = ne = t;
}
function ml(n, t) {
  Kt -= n, ne -= t, oo.add(vn(Kt * Kt + ne * ne)), Kt = n, ne = t;
}
let b0, Rr, k0, P0;
class E0 {
  constructor(t) {
    this._append = t == null ? Sl : eh(t), this._radius = 4.5, this._ = "";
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
function eh(n) {
  const t = Math.floor(n);
  if (!(t >= 0)) throw new RangeError(`invalid digits: ${n}`);
  if (t > 15) return Sl;
  if (t !== b0) {
    const e = 10 ** t;
    b0 = t, Rr = function(i) {
      let o = 1;
      this._ += i[0];
      for (const a = i.length; o < a; ++o)
        this._ += Math.round(arguments[o] * e) / e + i[o];
    };
  }
  return Rr;
}
function bl(n, t) {
  let e = 3, r = 4.5, i, o;
  function a(c) {
    return c && (typeof r == "function" && o.pointRadius(+r.apply(this, arguments)), Tn(c, i(o))), o.result();
  }
  return a.area = function(c) {
    return Tn(c, i(rt)), rt.result();
  }, a.measure = function(c) {
    return Tn(c, i(we)), we.result();
  }, a.bounds = function(c) {
    return Tn(c, i(Pr)), Pr.result();
  }, a.centroid = function(c) {
    return Tn(c, i(Cn)), Cn.result();
  }, a.projection = function(c) {
    return arguments.length ? (i = c == null ? (n = null, pe) : (n = c).stream, a) : n;
  }, a.context = function(c) {
    return arguments.length ? (o = c == null ? (t = null, new E0(e)) : new wl(t = c), typeof r != "function" && o.pointRadius(r), a) : t;
  }, a.pointRadius = function(c) {
    return arguments.length ? (r = typeof c == "function" ? c : (o.pointRadius(+c), +c), a) : r;
  }, a.digits = function(c) {
    if (!arguments.length) return e;
    if (c == null) e = null;
    else {
      const l = Math.floor(c);
      if (!(l >= 0)) throw new RangeError(`invalid digits: ${c}`);
      e = l;
    }
    return t === null && (o = new E0(e)), a;
  }, a.projection(n).digits(e).context(t);
}
function rh(n) {
  return {
    stream: ke(n)
  };
}
function ke(n) {
  return function(t) {
    var e = new ao();
    for (var r in n) e[r] = n[r];
    return e.stream = t, e;
  };
}
function ao() {
}
ao.prototype = {
  constructor: ao,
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
function ko(n, t, e) {
  var r = n.clipExtent && n.clipExtent();
  return n.scale(150).translate([0, 0]), r != null && n.clipExtent(null), Tn(e, n.stream(Pr)), t(Pr.result()), r != null && n.clipExtent(r), n;
}
function Hr(n, t, e) {
  return ko(n, function(r) {
    var i = t[1][0] - t[0][0], o = t[1][1] - t[0][1], a = Math.min(i / (r[1][0] - r[0][0]), o / (r[1][1] - r[0][1])), c = +t[0][0] + (i - a * (r[1][0] + r[0][0])) / 2, l = +t[0][1] + (o - a * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * a).translate([c, l]);
  }, e);
}
function Po(n, t, e) {
  return Hr(n, [[0, 0], t], e);
}
function Eo(n, t, e) {
  return ko(n, function(r) {
    var i = +t, o = i / (r[1][0] - r[0][0]), a = (i - o * (r[1][0] + r[0][0])) / 2, c = -o * r[0][1];
    n.scale(150 * o).translate([a, c]);
  }, e);
}
function xo(n, t, e) {
  return ko(n, function(r) {
    var i = +t, o = i / (r[1][1] - r[0][1]), a = -o * r[0][0], c = (i - o * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * o).translate([a, c]);
  }, e);
}
var x0 = 16, ih = G(30 * W);
function R0(n, t) {
  return +t ? ah(n, t) : oh(n);
}
function oh(n) {
  return ke({
    point: function(t, e) {
      t = n(t, e), this.stream.point(t[0], t[1]);
    }
  });
}
function ah(n, t) {
  function e(r, i, o, a, c, l, u, s, f, h, g, d, p, w) {
    var E = u - r, x = s - i, m = E * E + x * x;
    if (m > 4 * t && p--) {
      var S = a + h, R = c + g, v = l + d, M = vn(S * S + R * R + v * v), T = Ln(v /= M), I = nn(nn(v) - 1) < j || nn(o - f) < j ? (o + f) / 2 : An(R, S), O = n(I, T), N = O[0], D = O[1], U = N - r, q = D - i, z = x * U - E * q;
      (z * z / m > t || nn((E * U + x * q) / m - 0.5) > 0.3 || a * h + c * g + l * d < ih) && (e(r, i, o, a, c, l, N, D, I, S /= M, R /= M, v, p, w), w.point(N, D), e(N, D, I, S, R, v, u, s, f, h, g, d, p, w));
    }
  }
  return function(r) {
    var i, o, a, c, l, u, s, f, h, g, d, p, w = {
      point: E,
      lineStart: x,
      lineEnd: S,
      polygonStart: function() {
        r.polygonStart(), w.lineStart = R;
      },
      polygonEnd: function() {
        r.polygonEnd(), w.lineStart = x;
      }
    };
    function E(T, I) {
      T = n(T, I), r.point(T[0], T[1]);
    }
    function x() {
      f = NaN, w.point = m, r.lineStart();
    }
    function m(T, I) {
      var O = Et([T, I]), N = n(T, I);
      e(f, h, s, g, d, p, f = N[0], h = N[1], s = T, g = O[0], d = O[1], p = O[2], x0, r), r.point(f, h);
    }
    function S() {
      w.point = E, r.lineEnd();
    }
    function R() {
      x(), w.point = v, w.lineEnd = M;
    }
    function v(T, I) {
      m(i = T, I), o = f, a = h, c = g, l = d, u = p, w.point = m;
    }
    function M() {
      e(f, h, s, g, d, p, o, a, i, c, l, u, x0, r), w.lineEnd = S, S();
    }
    return w;
  };
}
var ch = ke({
  point: function(n, t) {
    this.stream.point(n * W, t * W);
  }
});
function lh(n) {
  return ke({
    point: function(t, e) {
      var r = n(t, e);
      return this.stream.point(r[0], r[1]);
    }
  });
}
function uh(n, t, e, r, i) {
  function o(a, c) {
    return a *= r, c *= i, [t + n * a, e - n * c];
  }
  return o.invert = function(a, c) {
    return [(a - t) / n * r, (e - c) / n * i];
  }, o;
}
function A0(n, t, e, r, i, o) {
  if (!o) return uh(n, t, e, r, i);
  var a = G(o), c = _(o), l = a * n, u = c * n, s = a / n, f = c / n, h = (c * e - a * t) / n, g = (c * t + a * e) / n;
  function d(p, w) {
    return p *= r, w *= i, [l * p - u * w + t, e - u * p - l * w];
  }
  return d.invert = function(p, w) {
    return [r * (s * p - f * w + h), i * (g - f * p - s * w)];
  }, d;
}
function C(n) {
  return gn(function() {
    return n;
  })();
}
function gn(n) {
  var t, e = 150, r = 480, i = 250, o = 0, a = 0, c = 0, l = 0, u = 0, s, f = 0, h = 1, g = 1, d = null, p = Xi, w = null, E, x, m, S = pe, R = 0.5, v, M, T, I, O;
  function N(z) {
    return T(z[0] * W, z[1] * W);
  }
  function D(z) {
    return z = T.invert(z[0], z[1]), z && [z[0] * on, z[1] * on];
  }
  N.stream = function(z) {
    return I && O === z ? I : I = ch(lh(s)(p(v(S(O = z)))));
  }, N.preclip = function(z) {
    return arguments.length ? (p = z, d = void 0, q()) : p;
  }, N.postclip = function(z) {
    return arguments.length ? (S = z, w = E = x = m = null, q()) : S;
  }, N.clipAngle = function(z) {
    return arguments.length ? (p = +z ? ll(d = z * W) : (d = null, Xi), q()) : d * on;
  }, N.clipExtent = function(z) {
    return arguments.length ? (S = z == null ? (w = E = x = m = null, pe) : Or(w = +z[0][0], E = +z[0][1], x = +z[1][0], m = +z[1][1]), q()) : w == null ? null : [[w, E], [x, m]];
  }, N.scale = function(z) {
    return arguments.length ? (e = +z, U()) : e;
  }, N.translate = function(z) {
    return arguments.length ? (r = +z[0], i = +z[1], U()) : [r, i];
  }, N.center = function(z) {
    return arguments.length ? (o = z[0] % 360 * W, a = z[1] % 360 * W, U()) : [o * on, a * on];
  }, N.rotate = function(z) {
    return arguments.length ? (c = z[0] % 360 * W, l = z[1] % 360 * W, u = z.length > 2 ? z[2] % 360 * W : 0, U()) : [c * on, l * on, u * on];
  }, N.angle = function(z) {
    return arguments.length ? (f = z % 360 * W, U()) : f * on;
  }, N.reflectX = function(z) {
    return arguments.length ? (h = z ? -1 : 1, U()) : h < 0;
  }, N.reflectY = function(z) {
    return arguments.length ? (g = z ? -1 : 1, U()) : g < 0;
  }, N.precision = function(z) {
    return arguments.length ? (v = R0(M, R = z * z), q()) : vn(R);
  }, N.fitExtent = function(z, V) {
    return Hr(N, z, V);
  }, N.fitSize = function(z, V) {
    return Po(N, z, V);
  }, N.fitWidth = function(z, V) {
    return Eo(N, z, V);
  }, N.fitHeight = function(z, V) {
    return xo(N, z, V);
  };
  function U() {
    var z = A0(e, 0, 0, h, g, f).apply(null, t(o, a)), V = A0(e, r - z[0], i - z[1], h, g, f);
    return s = So(c, l, u), M = Ui(t, V), T = Ui(s, M), v = R0(M, R), q();
  }
  function q() {
    return I = O = null, N;
  }
  return function() {
    return t = n.apply(this, arguments), N.invert = t.invert && D, U();
  };
}
function Ro(n) {
  var t = 0, e = Z / 3, r = gn(n), i = r(t, e);
  return i.parallels = function(o) {
    return arguments.length ? r(t = o[0] * W, e = o[1] * W) : [t * on, e * on];
  }, i;
}
function sh(n) {
  var t = G(n);
  function e(r, i) {
    return [r * t, _(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, Ln(i * t)];
  }, e;
}
function kl(n, t) {
  var e = _(n), r = (e + _(t)) / 2;
  if (nn(r) < j) return sh(n);
  var i = 1 + e * (2 * r - e), o = vn(i) / r;
  function a(c, l) {
    var u = vn(i - 2 * r * _(l)) / r;
    return [u * _(c *= r), o - u * G(c)];
  }
  return a.invert = function(c, l) {
    var u = o - l, s = An(c, nn(u)) * _n(u);
    return u * r < 0 && (s -= Z * _n(c) * _n(u)), [s / r, Ln((i - (c * c + u * u) * r * r) / (2 * r))];
  }, a;
}
function Ar() {
  return Ro(kl).scale(155.424).center([0, 33.6442]);
}
function Pl() {
  return Ar().parallels([29.5, 45.5]).scale(1070).translate([480, 250]).rotate([96, 0]).center([-0.6, 38.7]);
}
function fh(n) {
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
function hh() {
  var n, t, e = Pl(), r, i = Ar().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o, a = Ar().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), c, l, u = { point: function(h, g) {
    l = [h, g];
  } };
  function s(h) {
    var g = h[0], d = h[1];
    return l = null, r.point(g, d), l || (o.point(g, d), l) || (c.point(g, d), l);
  }
  s.invert = function(h) {
    var g = e.scale(), d = e.translate(), p = (h[0] - d[0]) / g, w = (h[1] - d[1]) / g;
    return (w >= 0.12 && w < 0.234 && p >= -0.425 && p < -0.214 ? i : w >= 0.166 && w < 0.234 && p >= -0.214 && p < -0.115 ? a : e).invert(h);
  }, s.stream = function(h) {
    return n && t === h ? n : n = fh([e.stream(t = h), i.stream(h), a.stream(h)]);
  }, s.precision = function(h) {
    return arguments.length ? (e.precision(h), i.precision(h), a.precision(h), f()) : e.precision();
  }, s.scale = function(h) {
    return arguments.length ? (e.scale(h), i.scale(h * 0.35), a.scale(h), s.translate(e.translate())) : e.scale();
  }, s.translate = function(h) {
    if (!arguments.length) return e.translate();
    var g = e.scale(), d = +h[0], p = +h[1];
    return r = e.translate(h).clipExtent([[d - 0.455 * g, p - 0.238 * g], [d + 0.455 * g, p + 0.238 * g]]).stream(u), o = i.translate([d - 0.307 * g, p + 0.201 * g]).clipExtent([[d - 0.425 * g + j, p + 0.12 * g + j], [d - 0.214 * g - j, p + 0.234 * g - j]]).stream(u), c = a.translate([d - 0.205 * g, p + 0.212 * g]).clipExtent([[d - 0.214 * g + j, p + 0.166 * g + j], [d - 0.115 * g - j, p + 0.234 * g - j]]).stream(u), f();
  }, s.fitExtent = function(h, g) {
    return Hr(s, h, g);
  }, s.fitSize = function(h, g) {
    return Po(s, h, g);
  }, s.fitWidth = function(h, g) {
    return Eo(s, h, g);
  }, s.fitHeight = function(h, g) {
    return xo(s, h, g);
  };
  function f() {
    return n = t = null, s;
  }
  return s.scale(1070);
}
function El(n) {
  return function(t, e) {
    var r = G(t), i = G(e), o = n(r * i);
    return o === 1 / 0 ? [2, 0] : [
      o * i * _(t),
      o * _(e)
    ];
  };
}
function Pe(n) {
  return function(t, e) {
    var r = vn(t * t + e * e), i = n(r), o = _(i), a = G(i);
    return [
      An(t * o, r * a),
      Ln(r && e * o / r)
    ];
  };
}
var Dt = El(function(n) {
  return vn(2 / (1 + n));
});
Dt.invert = Pe(function(n) {
  return 2 * Ln(n / 2);
});
function gh() {
  return C(Dt).scale(124.75).clipAngle(180 - 1e-3);
}
var vt = El(function(n) {
  return (n = Vc(n)) && n / _(n);
});
vt.invert = Pe(function(n) {
  return n;
});
function dh() {
  return C(vt).scale(79.4188).clipAngle(180 - 1e-3);
}
function Ee(n, t) {
  return [n, lr(Mo((fn + t) / 2))];
}
Ee.invert = function(n, t) {
  return [n, 2 * jt(Wc(t)) - fn];
};
function ph() {
  return xl(Ee).scale(961 / Rn);
}
function xl(n) {
  var t = C(n), e = t.center, r = t.scale, i = t.translate, o = t.clipExtent, a = null, c, l, u;
  t.scale = function(f) {
    return arguments.length ? (r(f), s()) : r();
  }, t.translate = function(f) {
    return arguments.length ? (i(f), s()) : i();
  }, t.center = function(f) {
    return arguments.length ? (e(f), s()) : e();
  }, t.clipExtent = function(f) {
    return arguments.length ? (f == null ? a = c = l = u = null : (a = +f[0][0], c = +f[0][1], l = +f[1][0], u = +f[1][1]), s()) : a == null ? null : [[a, c], [l, u]];
  };
  function s() {
    var f = Z * r(), h = t(_t(t.rotate()).invert([0, 0]));
    return o(a == null ? [[h[0] - f, h[1] - f], [h[0] + f, h[1] + f]] : n === Ee ? [[Math.max(h[0] - f, a), c], [Math.min(h[0] + f, l), u]] : [[a, Math.max(h[1] - f, c)], [l, Math.min(h[1] + f, u)]]);
  }
  return s();
}
function _e(n) {
  return Mo((fn + n) / 2);
}
function Rl(n, t) {
  var e = G(n), r = n === t ? _(n) : lr(e / G(t)) / lr(_e(t) / _e(n)), i = e * hi(_e(n), r) / r;
  if (!r) return Ee;
  function o(a, c) {
    i > 0 ? c < -fn + j && (c = -fn + j) : c > fn - j && (c = fn - j);
    var l = i / hi(_e(c), r);
    return [l * _(r * a), i - l * G(r * a)];
  }
  return o.invert = function(a, c) {
    var l = i - c, u = _n(r) * vn(a * a + l * l), s = An(a, nn(l)) * _n(l);
    return l * r < 0 && (s -= Z * _n(a) * _n(l)), [s / r, 2 * jt(hi(i / u, 1 / r)) - fn];
  }, o;
}
function vh() {
  return Ro(Rl).scale(109.5).parallels([30, 30]);
}
function ye(n, t) {
  return [n, t];
}
ye.invert = ye;
function Al() {
  return C(ye).scale(152.63);
}
function Ll(n, t) {
  var e = G(n), r = n === t ? _(n) : (e - G(t)) / (t - n), i = e / r + n;
  if (nn(r) < j) return ye;
  function o(a, c) {
    var l = i - c, u = r * a;
    return [l * _(u), i - l * G(u)];
  }
  return o.invert = function(a, c) {
    var l = i - c, u = An(a, nn(l)) * _n(l);
    return l * r < 0 && (u -= Z * _n(a) * _n(l)), [u / r, i - _n(r) * vn(a * a + l * l)];
  }, o;
}
function wh() {
  return Ro(Ll).scale(131.154).center([0, 13.9389]);
}
var re = 1.340264, ie = -0.081106, oe = 893e-6, ae = 3796e-6, Lr = vn(3) / 2, yh = 12;
function Ao(n, t) {
  var e = Ln(Lr * _(t)), r = e * e, i = r * r * r;
  return [
    n * G(e) / (Lr * (re + 3 * ie * r + i * (7 * oe + 9 * ae * r))),
    e * (re + ie * r + i * (oe + ae * r))
  ];
}
Ao.invert = function(n, t) {
  for (var e = t, r = e * e, i = r * r * r, o = 0, a, c, l; o < yh && (c = e * (re + ie * r + i * (oe + ae * r)) - t, l = re + 3 * ie * r + i * (7 * oe + 9 * ae * r), e -= a = c / l, r = e * e, i = r * r * r, !(nn(a) < he)); ++o)
    ;
  return [
    Lr * n * (re + 3 * ie * r + i * (7 * oe + 9 * ae * r)) / G(e),
    Ln(_(e) / Lr)
  ];
};
function Mh() {
  return C(Ao).scale(177.158);
}
function Me(n, t) {
  var e = G(t), r = G(n) * e;
  return [e * _(n) / r, _(t) / r];
}
Me.invert = Pe(jt);
function Lo() {
  return C(Me).scale(144.049).clipAngle(60);
}
function mh() {
  var n = 1, t = 0, e = 0, r = 1, i = 1, o = 0, a, c, l = null, u, s, f, h = 1, g = 1, d = ke({
    point: function(S, R) {
      var v = m([S, R]);
      this.stream.point(v[0], v[1]);
    }
  }), p = pe, w, E;
  function x() {
    return h = n * r, g = n * i, w = E = null, m;
  }
  function m(S) {
    var R = S[0] * h, v = S[1] * g;
    if (o) {
      var M = v * a - R * c;
      R = R * a + v * c, v = M;
    }
    return [R + t, v + e];
  }
  return m.invert = function(S) {
    var R = S[0] - t, v = S[1] - e;
    if (o) {
      var M = v * a + R * c;
      R = R * a - v * c, v = M;
    }
    return [R / h, v / g];
  }, m.stream = function(S) {
    return w && E === S ? w : w = d(p(E = S));
  }, m.postclip = function(S) {
    return arguments.length ? (p = S, l = u = s = f = null, x()) : p;
  }, m.clipExtent = function(S) {
    return arguments.length ? (p = S == null ? (l = u = s = f = null, pe) : Or(l = +S[0][0], u = +S[0][1], s = +S[1][0], f = +S[1][1]), x()) : l == null ? null : [[l, u], [s, f]];
  }, m.scale = function(S) {
    return arguments.length ? (n = +S, x()) : n;
  }, m.translate = function(S) {
    return arguments.length ? (t = +S[0], e = +S[1], x()) : [t, e];
  }, m.angle = function(S) {
    return arguments.length ? (o = S % 360 * W, c = _(o), a = G(o), x()) : o * on;
  }, m.reflectX = function(S) {
    return arguments.length ? (r = S ? -1 : 1, x()) : r < 0;
  }, m.reflectY = function(S) {
    return arguments.length ? (i = S ? -1 : 1, x()) : i < 0;
  }, m.fitExtent = function(S, R) {
    return Hr(m, S, R);
  }, m.fitSize = function(S, R) {
    return Po(m, S, R);
  }, m.fitWidth = function(S, R) {
    return Eo(m, S, R);
  }, m.fitHeight = function(S, R) {
    return xo(m, S, R);
  }, m;
}
function zo(n, t) {
  var e = t * t, r = e * e;
  return [
    n * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))),
    t * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))
  ];
}
zo.invert = function(n, t) {
  var e = t, r = 25, i;
  do {
    var o = e * e, a = o * o;
    e -= i = (e * (1.007226 + o * (0.015085 + a * (-0.044475 + 0.028874 * o - 5916e-6 * a))) - t) / (1.007226 + o * (0.015085 * 3 + a * (-0.044475 * 7 + 0.028874 * 9 * o - 5916e-6 * 11 * a)));
  } while (nn(i) > j && --r > 0);
  return [
    n / (0.8707 + (o = e * e) * (-0.131979 + o * (-0.013791 + o * o * o * (3971e-6 - 1529e-6 * o)))),
    e
  ];
};
function zl() {
  return C(zo).scale(175.295);
}
function To(n, t) {
  return [G(t) * _(n), _(t)];
}
To.invert = Pe(Ln);
function Tl() {
  return C(To).scale(249.5).clipAngle(90 + j);
}
function No(n, t) {
  var e = G(t), r = 1 + G(n) * e;
  return [e * _(n) / r, _(t) / r];
}
No.invert = Pe(function(n) {
  return 2 * jt(n);
});
function Sh() {
  return C(No).scale(250).clipAngle(142);
}
function $o(n, t) {
  return [lr(Mo((fn + t) / 2)), -n];
}
$o.invert = function(n, t) {
  return [-t, 2 * jt(Wc(n)) - fn];
};
function bh() {
  var n = xl($o), t = n.center, e = n.rotate;
  return n.center = function(r) {
    return arguments.length ? t([-r[1], r[0]]) : (r = t(), [r[1], -r[0]]);
  }, n.rotate = function(r) {
    return arguments.length ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]).scale(159.155);
}
const kh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAlbers: Pl,
  geoAlbersUsa: hh,
  geoArea: b2,
  geoAzimuthalEqualArea: gh,
  geoAzimuthalEqualAreaRaw: Dt,
  geoAzimuthalEquidistant: dh,
  geoAzimuthalEquidistantRaw: vt,
  geoBounds: Kc,
  geoCentroid: Wt,
  geoCircle: ge,
  geoClipAntimeridian: Xi,
  geoClipCircle: ll,
  geoClipExtent: C2,
  geoClipRectangle: Or,
  geoConicConformal: vh,
  geoConicConformalRaw: Rl,
  geoConicEqualArea: Ar,
  geoConicEqualAreaRaw: kl,
  geoConicEquidistant: wh,
  geoConicEquidistantRaw: Ll,
  geoContains: W2,
  geoDistance: xt,
  geoEqualEarth: Mh,
  geoEqualEarthRaw: Ao,
  geoEquirectangular: Al,
  geoEquirectangularRaw: ye,
  geoGnomonic: Lo,
  geoGnomonicRaw: Me,
  geoGraticule: bo,
  geoGraticule10: V2,
  geoIdentity: mh,
  geoInterpolate: de,
  geoLength: ul,
  geoMercator: ph,
  geoMercatorRaw: Ee,
  geoNaturalEarth1: zl,
  geoNaturalEarth1Raw: zo,
  geoOrthographic: Tl,
  geoOrthographicRaw: To,
  geoPath: bl,
  geoProjection: C,
  geoProjectionMutator: gn,
  geoRotation: _t,
  geoStereographic: Sh,
  geoStereographicRaw: No,
  geoStream: Tn,
  geoTransform: rh,
  geoTransverseMercator: bh,
  geoTransverseMercatorRaw: $o
}, Symbol.toStringTag, { value: "Module" }));
function ut(n) {
  return typeof n == "function" ? n : () => n;
}
const Nl = function() {
  let n = ut("circle"), t = ut(64), e = ut(Math.PI), r = ut(""), i = null;
  const o = {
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
      const u = Math.sqrt(t()) / 2, s = e(), f = 0.5 * (1 - Math.cos(s)), h = 1.6 * Math.abs(f - 0.5) + 0.01, g = s > Math.PI, d = Math.abs(f) > 0.5 ? g : !g, p = c.fillStyle, w = f < 0.157 ? "#669" : "#557";
      return c.save(), c.fillStyle = w, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], u, 0, 2 * Math.PI), c.closePath(), c.fill(), c.fillStyle = p, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], u, -Math.PI / 2, Math.PI / 2, g), c.scale(h, 1), c.arc(i[0] / h, i[1], u, Math.PI / 2, -Math.PI / 2, d), c.closePath(), c.fill(), c.restore(), u;
    }
  }, a = function(c) {
    o[n()](c);
  };
  return a.type = function(c) {
    return arguments.length ? (n = ut(c), a) : n;
  }, a.size = function(c) {
    return arguments.length ? (t = ut(c), a) : t;
  }, a.age = function(c) {
    return arguments.length ? (e = ut(c), a) : e;
  }, a.text = function(c) {
    return arguments.length ? (r = ut(c), a) : r;
  }, a.position = function(c) {
    if (arguments.length)
      return i = c, a;
  }, a;
}, wi = Math.PI / 180;
function Ph(n, t, e, r) {
  var i = (e - n) * wi, o = t * wi, a = r * wi, c = Math.sin(i), l = Math.cos(i), u = Math.sin(o), s = Math.cos(o), f = Math.sin(a), h = Math.cos(a), g = h * c, d = s * f - u * h * l;
  return Math.atan2(Math.sqrt(g * g + d * d), u * f + s * h * l);
}
function Jn(n, t, e, r) {
  return Ph(n, t, e, r) > Math.PI / 2 ? 0 : 1;
}
function wt(n, t) {
  n.ctx.fillStyle = t.fill || null, n.ctx.strokeStyle = t.stroke || null, n.ctx.lineWidth = t.width || null, n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font || null, "dash" in t ? n.ctx.setLineDash(t.dash) : n.ctx.setLineDash([]), n.ctx.beginPath();
}
function at(n, t) {
  n.ctx.fillStyle = t.fill, n.ctx.textAlign = t.align || "left", n.ctx.textBaseline = t.baseline || "bottom", n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font;
}
function $l(n, t, e) {
  t = t || 1, n.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[t - 1] : e.fill, n.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[t - 1] : e.stroke, n.ctx.lineWidth = Array.isArray(e.width) ? e.width[t - 1] : e.width, n.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[t - 1] : e.opacity, n.ctx.font = Array.isArray(e.font) ? e.font[t - 1] : e.font, "dash" in e ? n.ctx.setLineDash(e.dash) : n.ctx.setLineDash([]), n.ctx.textAlign = e.align || "left", n.ctx.textBaseline = e.baseline || "bottom", n.ctx.beginPath();
}
function Eh(n, t, e) {
  var r, i, o, a, c = 1.36, l = 1.885;
  if (t > l) {
    n.ctx.fillStyle = "transparent", n.ctx.globalAlpha = 0;
    return;
  }
  t <= c ? (i = "#daf1fa", o = "#93d7f0", a = "#57c0e8", r = -(c - t) / 10) : (r = (t - c) / (l - c), i = ci("#daf1fa", "#e8c866")(r), o = ci("#93c7d0", "#ff854a")(r), a = ci("#57b0c8", "#6caae2")(r));
  var u = n.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  u.addColorStop(0, i), u.addColorStop(0.2 + 0.4 * r, o), u.addColorStop(1, a), n.ctx.fillStyle = u, n.ctx.globalAlpha = 0.9 * (1 - xh(r, 1.4));
}
function xh(n, t) {
  return (Math.pow(Math.E, n * t) - 1) / (Math.pow(Math.E, t) - 1);
}
function L0(n, t, e) {
  return t.mag === 999 && Math.sqrt(parseInt(t.dim)) > e || t.mag !== 999 && t.mag <= e;
}
function Rh(n, t, e) {
  const r = Lh(n, t) || 9, i = Ah(n, t.type);
  return Nl().type(i).size(r).position(e)(n.ctx), Math.sqrt(r) / 2;
}
function Ah(n, t) {
  return !t || !(t in n.config.dsos.symbols) ? "circle" : n.config.dsos.symbols[t].shape;
}
function Lh(n, t) {
  return !t.mag || t.mag === 999 ? Math.pow(parseInt(t.dim) * n.drawParams.dsobase * n.drawParams.adapt / 7, 0.5) : Math.pow(2 * n.drawParams.dsobase * n.drawParams.adapt - t.mag, n.drawParams.dsoexp);
}
function zh(n, t) {
  const e = n.config.dsos.namesType, r = t.id, i = t.properties;
  return e === "desig" || !(r in n.dataLoader.data.dsonames) ? i.desig : e in n.dataLoader.data.dsonames[r] ? n.dataLoader.data.dsonames[r][e] : i.desig;
}
function Th(n, t) {
  const e = n.dataLoader.data.starnames[t];
  return e ? e[n.config.stars.designationType] : "";
}
function Nh(n, t) {
  const e = n.config.stars.propernameType, r = n.dataLoader.data.starnames[t];
  return r ? e in r ? r[e] : r : "";
}
function $h(n, t) {
  if (t.mag === null) return 0.1;
  var e = n.config.stars.size * n.drawParams.adapt * Math.exp(n.config.stars.exponent * (t.mag + 2));
  return Math.max(e, 0.1);
}
function Ih(n, t = 0.6) {
  n = n.replace(/^#/, ""), n.length === 3 && (n = n.split("").map((s) => s + s).join(""));
  let e = 255 - parseInt(n.substring(0, 2), 16), r = 255 - parseInt(n.substring(2, 4), 16), i = 255 - parseInt(n.substring(4, 6), 16);
  const o = (s, f, h) => {
    s /= 255, f /= 255, h /= 255;
    const g = Math.max(s, f, h), d = Math.min(s, f, h);
    let [p, w, E] = [(g + d) / 2, (g + d) / 2, (g + d) / 2];
    if (g === d)
      p = w = 0;
    else {
      const x = g - d;
      switch (w = E > 0.5 ? x / (2 - g - d) : x / (g + d), g) {
        case s:
          p = (f - h) / x + (f < h ? 6 : 0);
          break;
        case f:
          p = (h - s) / x + 2;
          break;
        case h:
          p = (s - f) / x + 4;
          break;
      }
      p /= 6;
    }
    return [p * 360, w, E];
  }, a = (s, f, h) => {
    let g, d, p;
    if (s /= 360, f === 0)
      g = d = p = h;
    else {
      const w = (m, S, R) => (R < 0 && (R += 1), R > 1 && (R -= 1), R < 0.16666666666666666 ? m + (S - m) * 6 * R : R < 0.5 ? S : R < 0.6666666666666666 ? m + (S - m) * (0.6666666666666666 - R) * 6 : m), E = h < 0.5 ? h * (1 + f) : h + f - h * f, x = 2 * h - E;
      g = w(x, E, s + 1 / 3), d = w(x, E, s), p = w(x, E, s - 1 / 3);
    }
    return [
      Math.round(g * 255),
      Math.round(d * 255),
      Math.round(p * 255)
    ];
  };
  let [c, l, u] = o(e, r, i);
  return u < t && (u = t), [e, r, i] = a(c, l, u), "#" + [e, r, i].map((s) => s.toString(16).padStart(2, "0")).join("");
}
function Dh(n, t) {
  var e = t.bv;
  return !n.config.stars.colors || isNaN(e) ? n.config.stars.style.fill : Ih(Gs(e));
}
function Fh(n, t) {
  return t.properties[n.config.constellations.namesType] || "";
}
function Ch(n, t) {
  var e = t.mag;
  if (e === null) return 2;
  var r = 4 * n.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function _h(n, t) {
  const e = Math.round(n.drawParams.adapt * parseFloat(t.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return t.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function z0(n, t, e) {
  let r = e.split(""), i = "center", o = "middle";
  for (let a = r.length - 1; a >= 0; a--)
    switch (r[a]) {
      case "N":
        o = "bottom";
        break;
      case "S":
        o = "top";
        break;
      case "E":
        i = "left", t[0] += 2;
        break;
      case "W":
        i = "right", t[0] -= 2;
        break;
    }
  return n.ctx.textAlign = i, n.ctx.textBaseline = o, t;
}
function T0(n, t, e) {
  if (!t)
    return [];
  Array.isArray(t) || (t = [t]);
  let r = [];
  for (var i = 0; i < t.length; i++)
    switch (t[i]) {
      case "center":
        n === "lat" ? r = r.concat(st(n, e.center[0], "N", e.transform)) : r = r.concat(st(n, e.center[1], "S", e.transform));
        break;
      case "outline":
        n === "lon" ? (r = r.concat(st(n, e.center[1] - 89.99, "S", e.transform)), r = r.concat(st(n, e.center[1] + 89.99, "N", e.transform))) : (r = r.concat(st(n, e.center[0] - 179.99, "E", e.transform)), r = r.concat(st(n, e.center[0] + 179.99, "W", e.transform)));
        break;
      default:
        if (Number.isFinite(t[i])) {
          n === "lat" ? r = r.concat(st(n, t[i], "N", e.transform)) : r = r.concat(st(n, t[i], "S", e.transform));
          break;
        }
    }
  return qh(r);
}
function qh(n) {
  let t = [];
  for (let e = 0; e < n.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = n[e].value, r.properties.orientation = n[e].orientation, r.geometry.coordinates = n[e].coordinates, t.push(r);
  }
  return t;
}
function st(n, t, e, r) {
  var i, o, a, c, l, u = n, s = [], f = t;
  r === "equatorial" && u === "lon" && (u = "ra"), u === "ra" ? (i = 0, o = 23, a = 1) : u === "lon" ? (i = 0, o = 350, a = 10) : (i = -80, o = 80, a = 10);
  for (var h = i; h <= o; h += a) {
    var g = e;
    u === "lat" ? (l = [f, h], c = h.toString() + "°", h < 0 ? g += "S" : g += "N") : u === "ra" ? (l = [h * 15, f], c = h.toString() + "ʰ") : (l = [h, f], c = h.toString() + "°"), s.push({ coordinates: l, value: c, orientation: g });
  }
  return s;
}
function Gh(n, t, e) {
  if (!n.dataLoader.origin)
    return;
  var r = n.dataLoader.origin(e).spherical();
  let i;
  return n.container.selectAll(".planet").each(function(o) {
    (t === o.id() || t === o.id) && (i = o(e).equatorial(r));
  }), i;
}
function Il(n, t) {
  n.ctx.save();
  const e = n.mapGeoProjection.rotate();
  n.mapGeoProjection.rotate([0, 0, 0]), wt(n, n.config.background), n.container.selectAll(n.parentElement + " .outline").attr("d", n.map), t ? (n.ctx.globalAlpha = 1, n.ctx.stroke()) : n.ctx.fill(), n.mapGeoProjection.rotate(e), n.ctx.restore();
}
function zr(n) {
  Il(n, !0);
}
function N0(n) {
  Il(n, !1);
}
function Oh(n) {
  var t, e;
  (t = n.ctx) == null || t.save();
  for (let r in n.config.lines)
    n.config.lines[r].show && (wt(n, n.config.lines[r]), n.container.selectAll(n.parentElement + " ." + r).attr("d", n.map), n.ctx.stroke());
  (e = n.ctx) == null || e.restore();
}
function $0(n) {
  var i, o;
  (i = n.ctx) == null || i.save();
  const t = n.projection.clip, [e, r] = n.config.center;
  "lon" in n.config.lines.graticule && (at(n, n.config.lines.graticule.lon), n.container.selectAll(n.parentElement + " .graticule_lon").each(function(a) {
    const c = a.properties, [l, u] = a.geometry.coordinates;
    if (t && Jn(e, r, l, u)) {
      const s = n.mapGeoProjection(a.geometry.coordinates);
      z0(n, s, c.orientation), n.ctx.fillText(c.value, s[0], s[1]);
    }
  })), "lat" in n.config.lines.graticule && (at(n, n.config.lines.graticule.lat), n.container.selectAll(n.parentElement + " .graticule_lat").each(function(a) {
    const c = a.properties, [l, u] = a.geometry.coordinates;
    if (t && Jn(e, r, l, u)) {
      var s = n.mapGeoProjection(a.geometry.coordinates);
      z0(n, s, c.orientation), n.ctx.fillText(c.value, s[0], s[1]);
    }
  })), (o = n.ctx) == null || o.restore();
}
function Hh(n) {
  var e, r;
  (e = n.ctx) == null || e.save();
  const t = n.config.mw.style;
  n.container.selectAll(n.parentElement + " .mw").each(function(i) {
    wt(n, t), n.map(i), n.ctx.fill();
  }), n.config.transform !== "supergalactic" && n.config.background.opacity > 0.95 && n.container.selectAll(n.parentElement + " .mwbg").each(function(i) {
    wt(n, n.config.background), n.map(i), n.ctx.fill();
  }), (r = n.ctx) == null || r.restore();
}
function jh(n) {
  var t, e;
  (t = n.ctx) == null || t.save(), n.container.selectAll(n.parentElement + " .boundaryline").each(function(r) {
    wt(n, n.config.constellations.boundStyle), n.map(r), n.ctx.stroke();
  }), n.ctx.setLineDash([]), (e = n.ctx) == null || e.restore(), zr(n);
}
function Wh(n) {
  var t, e;
  (t = n.ctx) == null || t.save(), n.container.selectAll(n.parentElement + " .constline").each(function(r) {
    const i = r.properties;
    $l(n, i.rank, n.config.constellations.lineStyle), n.map(r), n.ctx.stroke();
  }), (e = n.ctx) == null || e.restore(), zr(n);
}
function Vh(n) {
  var i;
  at(n, n.config.constellations.nameStyle);
  const t = n.projection.clip, [e, r] = n.config.center;
  n.container.selectAll(n.parentElement + " .constname").each(function(o) {
    const a = o.properties, [c, l] = o.geometry.coordinates;
    if (t && Jn(e, r, c, l)) {
      $l(n, a.rank, n.config.constellations.nameStyle);
      var u = n.mapGeoProjection(o.geometry.coordinates);
      n.ctx.fillText(Fh(n, o), u[0], u[1]);
    }
  }), (i = n.ctx) == null || i.restore();
}
function Uh(n) {
  var o, a;
  (o = n.ctx) == null || o.save(), wt(n, n.config.stars.style);
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.stars || [];
  for (const c of i) {
    const l = c.properties, [u, s] = c.geometry.coordinates;
    if (!(t && l.mag <= n.config.stars.limit && Jn(e, r, u, s)))
      continue;
    const f = n.mapGeoProjection(c.geometry.coordinates), h = $h(n, l);
    n.ctx.fillStyle = Dh(n, l), n.ctx.beginPath(), n.ctx.arc(f[0], f[1], h, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill(), n.dataLoader.data.starnames && (n.config.stars.designation && l.mag <= n.config.stars.designationLimit * n.drawParams.adapt && (at(n, n.config.stars.designationStyle), n.ctx.fillText(Th(n, c.id), f[0] + h, f[1])), n.config.stars.propername && l.mag <= n.config.stars.propernameLimit * n.drawParams.adapt && (at(n, n.config.stars.propernameStyle), n.ctx.fillText(Nh(n, c.id), f[0] - h, f[1])));
  }
  (a = n.ctx) == null || a.restore();
}
function Bh(n) {
  var o, a;
  (o = n.ctx) == null || o.save();
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.dsos || [];
  for (const c of i) {
    const l = c.properties, [u, s] = c.geometry.coordinates;
    if (!(t && L0(n, l, n.config.dsos.limit) && Jn(e, r, u, s)))
      continue;
    const f = n.mapGeoProjection(c.geometry.coordinates), h = l.type;
    wt(n, n.config.dsos.colors ? n.config.dsos.symbols[h] : n.config.dsos.style);
    const g = Rh(n, l, f);
    "stroke" in n.config.dsos.symbols[h] ? n.ctx.stroke() : n.ctx.fill(), n.config.dsos.names && L0(n, l, n.config.dsos.nameLimit * n.drawParams.adapt) && (at(n, n.config.dsos.nameStyle), n.config.dsos.colors && (n.ctx.fillStyle = n.config.dsos.symbols[h].fill), n.ctx.fillText(zh(n, c), f[0] + g, f[1] - g));
  }
  (a = n.ctx) == null || a.restore();
}
function Xh(n) {
  var a, c;
  const t = n.date, e = n.dataLoader.origin(t).spherical(), r = n.projection.clip, [i, o] = n.config.center;
  (a = n.ctx) == null || a.save(), n.container.selectAll(n.parentElement + " .planet").each(function(l) {
    const u = l.id();
    let s = 12 * n.drawParams.adapt;
    const f = l(t).equatorial(e), h = pt("Point", f.ephemeris.pos, n.config.transform), g = Nl();
    if (r && Jn(i, o, h[0], h[1])) {
      const p = n.mapGeoProjection(h), w = n.config.planets.symbols[u];
      if (n.config.planets.symbolType === "letter" ? (at(n, n.config.planets.symbolStyle), n.ctx.fillStyle = w.fill, n.ctx.fillText(w.letter, p[0], p[1])) : u === "lun" ? ("size" in w && Number.isFinite(w.size) && (s = w.size * n.drawParams.adapt), n.ctx.fillStyle = w.fill, g.type("crescent").size(s * s).age(f.ephemeris.age).position(p)(n.ctx)) : n.config.planets.symbolType === "disk" ? (s = "size" in w && Number.isFinite(w.size) ? w.size * n.drawParams.adapt : Ch(n, f.ephemeris), n.ctx.fillStyle = w.fill, g.type("circle").size(s * s).position(p)(n.ctx), n.ctx.fill()) : n.config.planets.symbolType === "symbol" && (at(n, n.config.planets.symbolStyle), n.ctx.font = _h(n, n.config.planets.symbolStyle.font), n.ctx.fillStyle = w.fill, n.ctx.fillText(w[n.config.planets.symbolType], p[0], p[1])), n.config.planets.names) {
        var d = f[n.config.planets.namesType];
        at(n, n.config.planets.nameStyle), n.ctx.fillStyle = w.fill, n.ctx.fillText(d, p[0] - s / 2, p[1] + s / 2);
      }
    }
  }), (c = n.ctx) == null || c.restore();
}
function Yh(n) {
  if (n.date && n.location && n.drawComponents.horizon) {
    const t = u2(ar(n.date, n.location, n.config.transform));
    n.drawComponents.horizon.center(t), n.ctx.save(), wt(n, n.config.horizon), n.container.selectAll(n.parentElement + " .horizon").datum(n.drawComponents.horizon()).attr("d", n.map), n.ctx.fill(), n.config.horizon.stroke && n.ctx.stroke(), n.ctx.restore();
  }
}
function Zh(n) {
  if (n.date && n.location && n.drawComponents.daylight) {
    var t = Gh(n, "sol", n.date);
    if (t) {
      let e = ar(n.date, n.location, n.config.transform), r = t.ephemeris.pos, i = xt(e, r), o = n.mapGeoProjection(r);
      n.drawComponents.daylight.center(r), n.ctx.save(), Eh(n, i, o), n.container.selectAll(n.parentElement + " .daylight").datum(n.drawComponents.daylight()).attr("d", n.map), n.ctx.fill(), n.ctx.fillStyle = "#fff";
      const a = n.projection.clip, [c, l] = n.config.center;
      a && Jn(c, l, r[0], r[1]) && (n.ctx.beginPath(), n.ctx.arc(o[0], o[1], 6, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill()), n.ctx.restore();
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
function Qh(n) {
  var t;
  (t = n.ctx) == null || t.clearRect(0, 0, n.setup.canvas.w, n.setup.canvas.h);
}
async function yi(n) {
  if (Dl(n), n.ready || (Fl(n), Cl(n)), n.config.mw.show) {
    const t = await n.dataLoader.fetchData("mw"), e = tt(n.config.transform, t);
    Kh(n, e);
  } else
    h2(n);
  if (n.config.lines.graticule.show ? _l(n) : s2(n), f2(n), Jh(n), n.config.constellations.bounds) {
    const t = await n.dataLoader.fetchData("constellations.borders"), e = tt(n.config.transform, t);
    tg(n, e);
  } else
    d2(n);
  if (n.config.constellations.lines) {
    const t = await n.dataLoader.fetchData("constellations.lines"), e = tt(n.config.transform, t);
    eg(n, e);
  } else
    p2(n);
  if (n.config.constellations.names) {
    const t = await n.dataLoader.fetchData("constellations"), e = tt(n.config.transform, t);
    ng(n, e);
  } else
    g2(n);
  if (n.config.stars.show) {
    const t = await n.dataLoader.fetchData(n.config.stars.data), e = tt(n.config.transform, t);
    rg(n, e), await n.dataLoader.fetchData("starnames");
  } else
    v2(n);
  if (n.config.dsos.show) {
    const t = await n.dataLoader.fetchData("dsos.bright"), e = tt(n.config.transform, t);
    ig(n, e), await n.dataLoader.fetchData("dsonames");
  } else
    w2(n);
  if (y2(n), n.dataLoader.origin = J1(), n.config.planets.show) {
    const t = await n.dataLoader.fetchData("planets"), e = tt(n.config.transform, t), r = Q1(e, n.config);
    og(n, r);
  }
}
function Fl(n) {
  const t = n.config.transform === "equatorial" ? [15, 10] : [10, 10];
  n.drawComponents.graticule = bo().stepMinor(t), n.container.selectAll(n.parentElement + " .outline").empty() && n.container.append("path").datum(n.drawComponents.graticule.outline()).attr("class", "outline");
}
function Cl(n) {
  n.container.selectAll(n.parentElement + " .horizon").empty() && (n.drawComponents.horizon = ge().radius(90), n.container.append("path").datum(n.drawComponents.horizon()).attr("class", "horizon")), n.container.selectAll(n.parentElement + " .daylight").empty() && (n.drawComponents.daylight = ge().radius(179.9), n.container.append("path").datum(n.drawComponents.daylight()).attr("class", "daylight"));
}
function _l(n) {
  n.container.selectAll(n.parentElement + " .graticule").empty() && Object.keys(n.config.lines).includes("graticule") && n.config.lines.graticule.show && (n.container.append("path").datum(n.drawComponents.graticule).attr("class", "graticule"), "lon" in n.config.lines.graticule && n.config.lines.graticule.lon.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lon").data(T0("lon", n.config.lines.graticule.lon.pos, n.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in n.config.lines.graticule && n.config.lines.graticule.lat.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lat").data(T0("lat", n.config.lines.graticule.lat.pos, n.config)).enter().append("path").attr("class", "graticule_lat"));
}
function Jh(n) {
  for (let t in n.config.lines)
    t !== "graticule" && n.container.selectAll(n.parentElement + " ." + t).empty() && n.container.append("path").datum(ge().radius(90).center(pt("Point", n2[t], n.config.transform))()).attr("class", t);
}
function Kh(n, t) {
  if (n.container.selectAll(n.parentElement + " .mw").empty() && n.container.selectAll(n.parentElement + " .mway").data(t.features).enter().append("path").attr("class", "mw"), n.container.selectAll(n.parentElement + " .mwbg").empty()) {
    const e = Z1(t);
    n.container.selectAll(n.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function ng(n, t) {
  n.container.selectAll(n.parentElement + " .constname").empty() && n.container.selectAll(n.parentElement + " .constnames").data(t.features).enter().append("text").attr("class", "constname");
}
function tg(n, t) {
  n.container.selectAll(n.parentElement + " .boundaryline").empty() && n.container.selectAll(n.parentElement + " .bounds").data(t.features).enter().append("path").attr("class", "boundaryline");
}
function eg(n, t) {
  n.container.selectAll(n.parentElement + " .lines").empty() && n.container.selectAll(n.parentElement + " .lines").data(t.features).enter().append("path").attr("class", "constline");
}
function rg(n, t) {
  n.drawComponents.stars = t.features;
}
function ig(n, t) {
  n.drawComponents.dsos = t.features;
}
function og(n, t) {
  n.container.selectAll(n.parentElement + " .planet").empty() && n.container.selectAll(n.parentElement + " .planets").data(t).enter().append("path").attr("class", "planet");
}
function ql(n, t, e, r) {
  n.container.selectAll(n.parentElement + " ." + e).empty() && n.container.selectAll(n.parentElement + " " + t).data(r.features).enter().append("path").attr("class", e);
}
const Gl = function(n, t, e, r, i, o, a = {}) {
  n.save(), n.strokeStyle = "black", n.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * o && (o = r / 2), i < 2 * o && (o = i / 2);
  for (const c of Object.keys(a))
    n[c] = a[c];
  n.beginPath(), n.moveTo(t + o, e), a.skipCorner === "top-right" ? n.lineTo(t + r, e) : n.arcTo(t + r, e, t + r, e + i, o), n.arcTo(t + r, e + i, t, e + i, o), n.arcTo(t, e + i, t, e, o), n.arcTo(t, e, t + r, e, o), n.closePath(), n.fill(), n.stroke(), n.restore();
}, Ol = function(n, t, e, r, i = {}) {
  n.save(), n.textAlign = "center";
  for (const o of Object.keys(i))
    n[o] = i[o];
  n.fillText(r, t, e), n.restore();
};
function ag(n) {
  var f, h;
  Wn(n, ["custompoints"]);
  const t = tt(n.config.transform, n.customData.points || []);
  ql(n, ".cpoints", "custompoints", t);
  const e = n.config.customPoints.markerStyle, r = n.config.customPoints.capsuleStyle, i = n.config.customPoints.textStyle, o = n.config.customPoints.labelHeight, a = n.config.customPoints.labelPaddingX, c = n.config.customPoints.labelOffsetY, l = n.projection.clip, [u, s] = n.config.center;
  (f = n.ctx) == null || f.save(), n.container.selectAll(n.parentElement + " .custompoints").each(function(g) {
    const [d, p] = g.geometry.coordinates;
    if (l && Jn(u, s, d, p)) {
      const w = g.properties, E = { ...e, ...w.style };
      for (const M of Object.keys(E))
        n.ctx[M] = E[M];
      const x = n.mapGeoProjection(g.geometry.coordinates), m = w.dim || 6;
      n.ctx.beginPath(), n.ctx.arc(x[0], x[1], m, 0, 2 * Math.PI), n.ctx.stroke(), n.ctx.closePath(), n.ctx.fill(), n.ctx.beginPath(), n.ctx.moveTo(x[0], x[1] + m), n.ctx.lineTo(x[0], x[1] - m), n.ctx.moveTo(x[0] - m, x[1]), n.ctx.lineTo(x[0] + m, x[1]), n.ctx.stroke(), n.ctx.font = i.font;
      const S = n.ctx.measureText(w.name).width + a * 2, R = o, v = x[1] - m * 3 - c;
      Gl(n.ctx, x[0] - S / 2, v, S, R, 3, r), Ol(n.ctx, x[0], v + R / 2, w.name, i);
    }
  }), (h = n.ctx) == null || h.restore();
}
function cg(n) {
  var h, g;
  Wn(n, ["customlines"]);
  const t = tt(n.config.transform, n.customData.lines || []);
  ql(n, ".clines", "customlines", t);
  const e = n.config.customLines.style, r = n.config.customLines.capsuleStyle, i = n.config.customLines.textStyle, o = n.config.customLines.labelHeight, a = n.config.customLines.labelPaddingX, c = n.config.customLines.labelShiftX, l = n.config.customLines.labelShiftY;
  (h = n.ctx) == null || h.save();
  const u = n.projection.clip, [s, f] = n.config.center;
  n.container.selectAll(n.parentElement + " .customlines").each(function(d) {
    n.ctx.beginPath();
    const p = d.properties, w = { ...e, ...p.style };
    for (const S of Object.keys(w))
      n.ctx[S] = w[S];
    d.geometry.coordinates.forEach((S) => {
      S.forEach((R, v) => {
        const [M, T] = R;
        if (u && Jn(s, f, M, T)) {
          const I = n.mapGeoProjection(R);
          v === 0 ? n.ctx.moveTo(I[0], I[1]) : n.ctx.lineTo(I[0], I[1]);
        }
      });
    }), n.ctx.stroke();
    const x = { ...e, ...p.style };
    for (const S of Object.keys(x))
      n.ctx[S] = x[S];
    const m = c;
    p.labels.forEach((S) => {
      const [R, v] = S.coordinates;
      if (u && Jn(s, f, R, v)) {
        const M = n.mapGeoProjection(S.coordinates);
        n.ctx.beginPath(), n.ctx.moveTo(M[0], M[1]), n.ctx.lineTo(M[0] + m, M[1]), n.ctx.stroke(), n.ctx.font = i.font;
        const T = n.ctx.measureText(S.text).width + a * 2, I = o, N = M[0] + m - T - 6, D = M[1] - l;
        Gl(n.ctx, N, D, T, I, 3, r), Ol(n.ctx, N + T / 2, D + I / 2, S.text, i);
      }
    });
  }), (g = n.ctx) == null || g.restore();
}
var qe = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function lg(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function ug(n) {
  var t = typeof n;
  return n != null && (t == "object" || t == "function");
}
var Hl = ug, sg = typeof qe == "object" && qe && qe.Object === Object && qe, fg = sg, hg = fg, gg = typeof self == "object" && self && self.Object === Object && self, dg = hg || gg || Function("return this")(), jl = dg, pg = jl, vg = function() {
  return pg.Date.now();
}, wg = vg, yg = /\s/;
function Mg(n) {
  for (var t = n.length; t-- && yg.test(n.charAt(t)); )
    ;
  return t;
}
var mg = Mg, Sg = mg, bg = /^\s+/;
function kg(n) {
  return n && n.slice(0, Sg(n) + 1).replace(bg, "");
}
var Pg = kg, Eg = jl, xg = Eg.Symbol, Wl = xg, I0 = Wl, Vl = Object.prototype, Rg = Vl.hasOwnProperty, Ag = Vl.toString, Xt = I0 ? I0.toStringTag : void 0;
function Lg(n) {
  var t = Rg.call(n, Xt), e = n[Xt];
  try {
    n[Xt] = void 0;
    var r = !0;
  } catch {
  }
  var i = Ag.call(n);
  return r && (t ? n[Xt] = e : delete n[Xt]), i;
}
var zg = Lg, Tg = Object.prototype, Ng = Tg.toString;
function $g(n) {
  return Ng.call(n);
}
var Ig = $g, D0 = Wl, Dg = zg, Fg = Ig, Cg = "[object Null]", _g = "[object Undefined]", F0 = D0 ? D0.toStringTag : void 0;
function qg(n) {
  return n == null ? n === void 0 ? _g : Cg : F0 && F0 in Object(n) ? Dg(n) : Fg(n);
}
var Gg = qg;
function Og(n) {
  return n != null && typeof n == "object";
}
var Hg = Og, jg = Gg, Wg = Hg, Vg = "[object Symbol]";
function Ug(n) {
  return typeof n == "symbol" || Wg(n) && jg(n) == Vg;
}
var Bg = Ug, Xg = Pg, C0 = Hl, Yg = Bg, _0 = NaN, Zg = /^[-+]0x[0-9a-f]+$/i, Qg = /^0b[01]+$/i, Jg = /^0o[0-7]+$/i, Kg = parseInt;
function nd(n) {
  if (typeof n == "number")
    return n;
  if (Yg(n))
    return _0;
  if (C0(n)) {
    var t = typeof n.valueOf == "function" ? n.valueOf() : n;
    n = C0(t) ? t + "" : t;
  }
  if (typeof n != "string")
    return n === 0 ? n : +n;
  n = Xg(n);
  var e = Qg.test(n);
  return e || Jg.test(n) ? Kg(n.slice(2), e ? 2 : 8) : Zg.test(n) ? _0 : +n;
}
var td = nd, ed = Hl, Mi = wg, q0 = td, rd = "Expected a function", id = Math.max, od = Math.min;
function ad(n, t, e) {
  var r, i, o, a, c, l, u = 0, s = !1, f = !1, h = !0;
  if (typeof n != "function")
    throw new TypeError(rd);
  t = q0(t) || 0, ed(e) && (s = !!e.leading, f = "maxWait" in e, o = f ? id(q0(e.maxWait) || 0, t) : o, h = "trailing" in e ? !!e.trailing : h);
  function g(v) {
    var M = r, T = i;
    return r = i = void 0, u = v, a = n.apply(T, M), a;
  }
  function d(v) {
    return u = v, c = setTimeout(E, t), s ? g(v) : a;
  }
  function p(v) {
    var M = v - l, T = v - u, I = t - M;
    return f ? od(I, o - T) : I;
  }
  function w(v) {
    var M = v - l, T = v - u;
    return l === void 0 || M >= t || M < 0 || f && T >= o;
  }
  function E() {
    var v = Mi();
    if (w(v))
      return x(v);
    c = setTimeout(E, p(v));
  }
  function x(v) {
    return c = void 0, h && r ? g(v) : (r = i = void 0, a);
  }
  function m() {
    c !== void 0 && clearTimeout(c), u = 0, r = l = i = c = void 0;
  }
  function S() {
    return c === void 0 ? a : x(Mi());
  }
  function R() {
    var v = Mi(), M = w(v);
    if (r = arguments, i = this, l = v, M) {
      if (c === void 0)
        return d(l);
      if (f)
        return clearTimeout(c), c = setTimeout(E, t), g(l);
    }
    return c === void 0 && (c = setTimeout(E, t)), a;
  }
  return R.cancel = m, R.flush = S, R;
}
var cd = ad;
const ld = /* @__PURE__ */ lg(cd);
var L = Math.abs, un = Math.atan, Q = Math.atan2, k = Math.cos, Kn = Math.exp, Ot = Math.floor, hn = Math.log, ot = Math.max, xn = Math.min, me = Math.pow, Tr = Math.round, B = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, b = Math.sin, X = Math.tan, $ = 1e-6, Lt = 1e-12, P = Math.PI, F = P / 2, Nn = P / 4, Fn = Math.SQRT1_2, tn = A(2), Gn = A(P), On = P * 2, K = 180 / P, Y = P / 180;
function ud(n) {
  return n ? n / Math.sin(n) : 1;
}
function H(n) {
  return n > 1 ? F : n < -1 ? -F : Math.asin(n);
}
function pn(n) {
  return n > 1 ? 0 : n < -1 ? P : Math.acos(n);
}
function A(n) {
  return n > 0 ? Math.sqrt(n) : 0;
}
function sd(n) {
  return n = Kn(2 * n), (n - 1) / (n + 1);
}
function Io(n) {
  return (Kn(n) - Kn(-n)) / 2;
}
function Ul(n) {
  return (Kn(n) + Kn(-n)) / 2;
}
function fd(n) {
  return hn(n + A(n * n + 1));
}
function hd(n) {
  return hn(n + A(n * n - 1));
}
function Bl(n) {
  var t = X(n / 2), e = 2 * hn(k(n / 2)) / (t * t);
  function r(i, o) {
    var a = k(i), c = k(o), l = b(o), u = c * a, s = -((1 - u ? hn((1 + u) / 2) / (1 - u) : -0.5) + e / (1 + u));
    return [s * c * b(i), s * l];
  }
  return r.invert = function(i, o) {
    var a = A(i * i + o * o), c = -n / 2, l = 50, u;
    if (!a) return [0, 0];
    do {
      var s = c / 2, f = k(s), h = b(s), g = h / f, d = -hn(L(f));
      c -= u = (2 / g * d - e * g - a) / (-d / (h * h) + 1 - e / (2 * f * f)) * (f < 0 ? 0.7 : 1);
    } while (L(u) > $ && --l > 0);
    var p = b(c);
    return [Q(i * p, a * k(c)), H(o * p / a)];
  }, r;
}
function gd() {
  var n = F, t = gn(Bl), e = t(n);
  return e.radius = function(r) {
    return arguments.length ? t(n = r * Y) : n * K;
  }, e.scale(179.976).clipAngle(147);
}
function jr(n, t) {
  var e = k(t), r = ud(pn(e * k(n /= 2)));
  return [2 * e * b(n) * r, b(t) * r];
}
jr.invert = function(n, t) {
  if (!(n * n + 4 * t * t > P * P + $)) {
    var e = n, r = t, i = 25;
    do {
      var o = b(e), a = b(e / 2), c = k(e / 2), l = b(r), u = k(r), s = b(2 * r), f = l * l, h = u * u, g = a * a, d = 1 - h * c * c, p = d ? pn(u * c) * A(w = 1 / d) : w = 0, w, E = 2 * p * u * a - n, x = p * l - t, m = w * (h * g + p * u * c * f), S = w * (0.5 * o * s - p * 2 * l * a), R = w * 0.25 * (s * a - p * l * h * o), v = w * (f * c + p * g * u), M = S * R - v * m;
      if (!M) break;
      var T = (x * S - E * v) / M, I = (E * R - x * m) / M;
      e -= T, r -= I;
    } while ((L(T) > $ || L(I) > $) && --i > 0);
    return [e, r];
  }
};
function dd() {
  return C(jr).scale(152.63);
}
function Xl(n) {
  var t = b(n), e = k(n), r = n >= 0 ? 1 : -1, i = X(r * n), o = (1 + t - e) / 2;
  function a(c, l) {
    var u = k(l), s = k(c /= 2);
    return [
      (1 + u) * b(c),
      (r * l > -Q(s, i) - 1e-3 ? 0 : -r * 10) + o + b(l) * e - (1 + u) * t * s
      // TODO D3 core should allow null or [NaN, NaN] to be returned.
    ];
  }
  return a.invert = function(c, l) {
    var u = 0, s = 0, f = 50;
    do {
      var h = k(u), g = b(u), d = k(s), p = b(s), w = 1 + d, E = w * g - c, x = o + p * e - w * t * h - l, m = w * h / 2, S = -g * p, R = t * w * g / 2, v = e * d + t * h * p, M = S * R - v * m, T = (x * S - E * v) / M / 2, I = (E * R - x * m) / M;
      L(I) > 2 && (I /= 2), u -= T, s -= I;
    } while ((L(T) > $ || L(I) > $) && --f > 0);
    return r * s > -Q(k(u), i) - 1e-3 ? [u * 2, s] : null;
  }, a;
}
function pd() {
  var n = 20 * Y, t = n >= 0 ? 1 : -1, e = X(t * n), r = gn(Xl), i = r(n), o = i.stream;
  return i.parallel = function(a) {
    return arguments.length ? (e = X((t = (n = a * Y) >= 0 ? 1 : -1) * n), r(n)) : n * K;
  }, i.stream = function(a) {
    var c = i.rotate(), l = o(a), u = (i.rotate([0, 0]), o(a)), s = i.precision();
    return i.rotate(c), l.sphere = function() {
      u.polygonStart(), u.lineStart();
      for (var f = t * -180; t * f < 180; f += t * 90)
        u.point(f, t * 90);
      if (n) for (; t * (f -= 3 * t * s) >= -180; )
        u.point(f, t * -Q(k(f * Y / 2), e) * K);
      u.lineEnd(), u.polygonEnd();
    }, l;
  }, i.scale(218.695).center([0, 28.0974]);
}
function Wr(n, t) {
  var e = X(t / 2), r = A(1 - e * e), i = 1 + r * k(n /= 2), o = b(n) * r / i, a = e / i, c = o * o, l = a * a;
  return [
    4 / 3 * o * (3 + c - 3 * l),
    4 / 3 * a * (3 + 3 * c - l)
  ];
}
Wr.invert = function(n, t) {
  if (n *= 3 / 8, t *= 3 / 8, !n && L(t) > 1) return null;
  var e = n * n, r = t * t, i = 1 + e + r, o = A((i - A(i * i - 4 * t * t)) / 2), a = H(o) / 3, c = o ? hd(L(t / o)) / 3 : fd(L(n)) / 3, l = k(a), u = Ul(c), s = u * u - l * l;
  return [
    B(n) * 2 * Q(Io(c) * l, 0.25 - s),
    B(t) * 2 * Q(u * b(a), 0.25 + s)
  ];
};
function vd() {
  return C(Wr).scale(66.1603);
}
var mi = A(8), wd = hn(1 + tn);
function Do(n, t) {
  var e = L(t);
  return e < Nn ? [n, hn(X(Nn + t / 2))] : [n * k(e) * (2 * tn - 1 / b(e)), B(t) * (2 * tn * (e - Nn) - hn(X(e / 2)))];
}
Do.invert = function(n, t) {
  if ((o = L(t)) < wd) return [n, 2 * un(Kn(t)) - F];
  var e = Nn, r = 25, i, o;
  do {
    var a = k(e / 2), c = X(e / 2);
    e -= i = (mi * (e - Nn) - hn(c) - o) / (mi - a * a / (2 * c));
  } while (L(i) > Lt && --r > 0);
  return [n / (k(e) * (mi - 1 / b(e))), B(t) * e];
};
function yd() {
  return C(Do).scale(112.314);
}
function Yl(n) {
  var t = 2 * P / n;
  function e(r, i) {
    var o = vt(r, i);
    if (L(r) > F) {
      var a = Q(o[1], o[0]), c = A(o[0] * o[0] + o[1] * o[1]), l = t * Tr((a - F) / t) + F, u = Q(b(a -= l), 2 - k(a));
      a = l + H(P / c * b(u)) - u, o[0] = c * k(a), o[1] = c * b(a);
    }
    return o;
  }
  return e.invert = function(r, i) {
    var o = A(r * r + i * i);
    if (o > F) {
      var a = Q(i, r), c = t * Tr((a - F) / t) + F, l = a > c ? -1 : 1, u = o * k(c - a), s = 1 / X(l * pn((u - P) / A(P * (P - 2 * u) + o * o)));
      a = c + 2 * un((s + l * A(s * s - 3)) / 3), r = o * k(a), i = o * b(a);
    }
    return vt.invert(r, i);
  }, e;
}
function Md() {
  var n = 5, t = gn(Yl), e = t(n), r = e.stream, i = 0.01, o = -k(i * Y), a = b(i * Y);
  return e.lobes = function(c) {
    return arguments.length ? t(n = +c) : n;
  }, e.stream = function(c) {
    var l = e.rotate(), u = r(c), s = (e.rotate([0, 0]), r(c));
    return e.rotate(l), u.sphere = function() {
      s.polygonStart(), s.lineStart();
      for (var f = 0, h = 360 / n, g = 2 * P / n, d = 90 - 180 / n, p = F; f < n; ++f, d -= h, p -= g)
        s.point(Q(a * k(p), o) * K, H(a * b(p)) * K), d < -90 ? (s.point(-90, -180 - d - i), s.point(-90, -180 - d + i)) : (s.point(90, d + i), s.point(90, d - i));
      s.lineEnd(), s.polygonEnd();
    }, u;
  }, e.scale(87.8076).center([0, 17.1875]).clipAngle(180 - 1e-3);
}
function Vr(n, t) {
  if (arguments.length < 2 && (t = n), t === 1) return Dt;
  if (t === 1 / 0) return Zl;
  function e(r, i) {
    var o = Dt(r / t, i);
    return o[0] *= n, o;
  }
  return e.invert = function(r, i) {
    var o = Dt.invert(r / n, i);
    return o[0] *= t, o;
  }, e;
}
function Zl(n, t) {
  return [
    n * k(t) / k(t /= 2),
    2 * b(t)
  ];
}
Zl.invert = function(n, t) {
  var e = 2 * H(t / 2);
  return [
    n * k(e / 2) / k(e),
    e
  ];
};
function md() {
  var n = 2, t = gn(Vr), e = t(n);
  return e.coefficient = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(169.529);
}
function Nr(n, t, e) {
  var r = 100, i, o, a;
  e = e === void 0 ? 0 : +e, t = +t;
  do
    o = n(e), a = n(e + $), o === a && (a = o + $), e -= i = -1 * $ * (o - t) / (o - a);
  while (r-- > 0 && L(i) > $);
  return r < 0 ? NaN : e;
}
function Fo(n, t, e) {
  return t === void 0 && (t = 40), e === void 0 && (e = Lt), function(r, i, o, a) {
    var c, l, u;
    o = o === void 0 ? 0 : +o, a = a === void 0 ? 0 : +a;
    for (var s = 0; s < t; s++) {
      var f = n(o, a), h = f[0] - r, g = f[1] - i;
      if (L(h) < e && L(g) < e) break;
      var d = h * h + g * g;
      if (d > c) {
        o -= l /= 2, a -= u /= 2;
        continue;
      }
      c = d;
      var p = (o > 0 ? -1 : 1) * e, w = (a > 0 ? -1 : 1) * e, E = n(o + p, a), x = n(o, a + w), m = (E[0] - f[0]) / p, S = (E[1] - f[1]) / p, R = (x[0] - f[0]) / w, v = (x[1] - f[1]) / w, M = v * m - S * R, T = (L(M) < 0.5 ? 0.5 : 1) / M;
      if (l = (g * R - h * v) * T, u = (h * S - g * m) * T, o += l, a += u, L(l) < e && L(u) < e) break;
    }
    return [o, a];
  };
}
function Ql() {
  var n = Vr(1.68, 2), t = 1.4, e = 12;
  function r(i, o) {
    if (i + o < -t) {
      var a = (i - o + 1.6) * (i + o + t) / 8;
      i += a, o -= 0.8 * a * b(o + P / 2);
    }
    var c = n(i, o), l = (1 - k(i * o)) / e;
    return c[1] < 0 && (c[0] *= 1 + l), c[1] > 0 && (c[1] *= 1 + l / 1.5 * c[0] * c[0]), c;
  }
  return r.invert = Fo(r), r;
}
function Sd() {
  return C(Ql()).rotate([-16.5, -42]).scale(176.57).center([7.93, 0.09]);
}
function Jl(n, t) {
  var e = n * b(t), r = 30, i;
  do
    t -= i = (t + b(t) - e) / (1 + k(t));
  while (L(i) > $ && --r > 0);
  return t / 2;
}
function Co(n, t, e) {
  function r(i, o) {
    return [n * i * k(o = Jl(e, o)), t * b(o)];
  }
  return r.invert = function(i, o) {
    return o = H(o / t), [i / (n * k(o)), H((2 * o + b(2 * o)) / e)];
  }, r;
}
var yt = Co(tn / F, tn, P);
function bd() {
  return C(yt).scale(169.529);
}
var $r = 2.00276, Kl = 1.11072;
function Ur(n, t) {
  var e = Jl(P, t);
  return [$r * n / (1 / k(t) + Kl / k(e)), (t + tn * b(e)) / $r];
}
Ur.invert = function(n, t) {
  var e = $r * t, r = t < 0 ? -Nn : Nn, i = 25, o, a;
  do
    a = e - tn * b(r), r -= o = (b(2 * r) + 2 * r - P * b(a)) / (2 * k(2 * r) + 2 + P * k(a) * tn * k(r));
  while (L(o) > $ && --i > 0);
  return a = e - tn * b(r), [n * (1 / k(a) + Kl / k(r)) / $r, a];
};
function kd() {
  return C(Ur).scale(160.857);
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
function Pd() {
  return C(lt).scale(152.63);
}
function nu(n) {
  if (!n) return lt;
  var t = 1 / X(n);
  function e(r, i) {
    var o = t + n - i, a = o && r * k(i) / o;
    return [o * b(a), t - o * k(a)];
  }
  return e.invert = function(r, i) {
    var o = A(r * r + (i = t - i) * i), a = t + n - o;
    return [o / k(a) * Q(r, i), a];
  }, e;
}
function Ed() {
  return Vt(nu).scale(123.082).center([0, 26.1441]).parallel(45);
}
function tu(n) {
  function t(e, r) {
    var i = F - r, o = i && e * n * b(i) / i;
    return [i * b(o) / n, F - i * k(o)];
  }
  return t.invert = function(e, r) {
    var i = e * n, o = F - r, a = A(i * i + o * o), c = Q(i, o);
    return [(a ? a / b(a) : 1) * c / n, F - a];
  }, t;
}
function xd() {
  var n = 0.5, t = gn(tu), e = t(n);
  return e.fraction = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(158.837);
}
var eu = Co(1, 4 / P, P);
function Rd() {
  return C(eu).scale(152.63);
}
function G0(n, t, e, r, i, o) {
  var a = k(o), c;
  if (L(n) > 1 || L(o) > 1)
    c = pn(e * i + t * r * a);
  else {
    var l = b(n / 2), u = b(o / 2);
    c = 2 * H(A(l * l + t * r * u * u));
  }
  return L(c) > $ ? [c, Q(r * b(o), t * i - e * r * a)] : [0, 0];
}
function Si(n, t, e) {
  return pn((n * n + t * t - e * e) / (2 * n * t));
}
function Ad(n) {
  return n - 2 * P * Ot((n + P) / (2 * P));
}
function ru(n, t, e) {
  for (var r = [
    [n[0], n[1], b(n[1]), k(n[1])],
    [t[0], t[1], b(t[1]), k(t[1])],
    [e[0], e[1], b(e[1]), k(e[1])]
  ], i = r[2], o, a = 0; a < 3; ++a, i = o)
    o = r[a], i.v = G0(o[1] - i[1], i[3], i[2], o[3], o[2], o[0] - i[0]), i.point = [0, 0];
  var c = Si(r[0].v[0], r[2].v[0], r[1].v[0]), l = Si(r[0].v[0], r[1].v[0], r[2].v[0]), u = P - c;
  r[2].point[1] = 0, r[0].point[0] = -(r[1].point[0] = r[0].v[0] / 2);
  var s = [
    r[2].point[0] = r[0].point[0] + r[2].v[0] * k(c),
    2 * (r[0].point[1] = r[1].point[1] = r[2].v[0] * b(c))
  ];
  function f(h, g) {
    var d = b(g), p = k(g), w = new Array(3), E;
    for (E = 0; E < 3; ++E) {
      var x = r[E];
      if (w[E] = G0(g - x[1], x[3], x[2], p, d, h - x[0]), !w[E][0]) return x.point;
      w[E][1] = Ad(w[E][1] - x.v[1]);
    }
    var m = s.slice();
    for (E = 0; E < 3; ++E) {
      var S = E == 2 ? 0 : E + 1, R = Si(r[E].v[0], w[E][0], w[S][0]);
      w[E][1] < 0 && (R = -R), E ? E == 1 ? (R = l - R, m[0] -= w[E][0] * k(R), m[1] -= w[E][0] * b(R)) : (R = u - R, m[0] += w[E][0] * k(R), m[1] += w[E][0] * b(R)) : (m[0] += w[E][0] * k(R), m[1] -= w[E][0] * b(R));
    }
    return m[0] /= 3, m[1] /= 3, m;
  }
  return f;
}
function bi(n) {
  return n[0] *= Y, n[1] *= Y, n;
}
function Ld() {
  return iu([0, 22], [45, 22], [22.5, -22]).scale(380).center([22.5, 2]);
}
function iu(n, t, e) {
  var r = Wt({ type: "MultiPoint", coordinates: [n, t, e] }), i = [-r[0], -r[1]], o = _t(i), a = ru(bi(o(n)), bi(o(t)), bi(o(e)));
  a.invert = Fo(a);
  var c = C(a).rotate(i), l = c.center;
  return delete c.rotate, c.center = function(u) {
    return arguments.length ? l(o(u)) : o.invert(l());
  }, c.clipAngle(90);
}
function Xn(n, t) {
  var e = A(1 - b(t));
  return [2 / Gn * n * e, Gn * (1 - e)];
}
Xn.invert = function(n, t) {
  var e = (e = t / Gn - 1) * e;
  return [e > 0 ? n * A(P / e) / 2 : 0, H(1 - e)];
};
function zd() {
  return C(Xn).scale(95.6464).center([0, 30]);
}
function ou(n) {
  var t = X(n);
  function e(r, i) {
    return [r, (r ? r / b(r) : 1) * (b(i) * k(r) - t * k(i))];
  }
  return e.invert = t ? function(r, i) {
    r && (i *= b(r) / r);
    var o = k(r);
    return [r, 2 * Q(A(o * o + t * t - i * i) - o, t - i)];
  } : function(r, i) {
    return [r, H(r ? i * X(r) / r : i)];
  }, e;
}
function Td() {
  return Vt(ou).scale(249.828).clipAngle(90);
}
var Ir = A(3);
function _o(n, t) {
  return [Ir * n * (2 * k(2 * t / 3) - 1) / Gn, Ir * Gn * b(t / 3)];
}
_o.invert = function(n, t) {
  var e = 3 * H(t / (Ir * Gn));
  return [Gn * n / (Ir * (2 * k(2 * e / 3) - 1)), e];
};
function Nd() {
  return C(_o).scale(156.19);
}
function qo(n) {
  var t = k(n);
  function e(r, i) {
    return [r * t, b(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, H(i * t)];
  }, e;
}
function $d() {
  return Vt(qo).parallel(38.58).scale(195.044);
}
function au(n) {
  var t = k(n);
  function e(r, i) {
    return [r * t, (1 + t) * X(i / 2)];
  }
  return e.invert = function(r, i) {
    return [r / t, un(i / (1 + t)) * 2];
  }, e;
}
function Id() {
  return Vt(au).scale(124.75);
}
function Go(n, t) {
  var e = A(8 / (3 * P));
  return [
    e * n * (1 - L(t) / P),
    e * t
  ];
}
Go.invert = function(n, t) {
  var e = A(8 / (3 * P)), r = t / e;
  return [
    n / (e * (1 - L(r) / P)),
    r
  ];
};
function Dd() {
  return C(Go).scale(165.664);
}
function Oo(n, t) {
  var e = A(4 - 3 * b(L(t)));
  return [
    2 / A(6 * P) * n * e,
    B(t) * A(2 * P / 3) * (2 - e)
  ];
}
Oo.invert = function(n, t) {
  var e = 2 - L(t) / A(2 * P / 3);
  return [
    n * A(6 * P) / (2 * e),
    B(t) * H((4 - e * e) / 3)
  ];
};
function Fd() {
  return C(Oo).scale(165.664);
}
function Ho(n, t) {
  var e = A(P * (4 + P));
  return [
    2 / e * n * (1 + A(1 - 4 * t * t / (P * P))),
    4 / e * t
  ];
}
Ho.invert = function(n, t) {
  var e = A(P * (4 + P)) / 2;
  return [
    n * e / (1 + A(1 - t * t * (4 + P) / (4 * P))),
    t * e / 2
  ];
};
function Cd() {
  return C(Ho).scale(180.739);
}
function jo(n, t) {
  var e = (2 + F) * b(t);
  t /= 2;
  for (var r = 0, i = 1 / 0; r < 10 && L(i) > $; r++) {
    var o = k(t);
    t -= i = (t + b(t) * (o + 2) - e) / (2 * o * (1 + o));
  }
  return [
    2 / A(P * (4 + P)) * n * (1 + k(t)),
    2 * A(P / (4 + P)) * b(t)
  ];
}
jo.invert = function(n, t) {
  var e = t * A((4 + P) / P) / 2, r = H(e), i = k(r);
  return [
    n / (2 / A(P * (4 + P)) * (1 + i)),
    H((r + e * (i + 2)) / (2 + F))
  ];
};
function _d() {
  return C(jo).scale(180.739);
}
function Wo(n, t) {
  return [
    n * (1 + k(t)) / A(2 + P),
    2 * t / A(2 + P)
  ];
}
Wo.invert = function(n, t) {
  var e = A(2 + P), r = t * e / 2;
  return [
    e * n / (1 + k(r)),
    r
  ];
};
function qd() {
  return C(Wo).scale(173.044);
}
function Vo(n, t) {
  for (var e = (1 + F) * b(t), r = 0, i = 1 / 0; r < 10 && L(i) > $; r++)
    t -= i = (t + b(t) - e) / (1 + k(t));
  return e = A(2 + P), [
    n * (1 + k(t)) / e,
    2 * t / e
  ];
}
Vo.invert = function(n, t) {
  var e = 1 + F, r = A(e / 2);
  return [
    n * 2 * r / (1 + k(t *= r)),
    H((t + b(t)) / e)
  ];
};
function Gd() {
  return C(Vo).scale(173.044);
}
var Dr = 3 + 2 * tn;
function Uo(n, t) {
  var e = b(n /= 2), r = k(n), i = A(k(t)), o = k(t /= 2), a = b(t) / (o + tn * r * i), c = A(2 / (1 + a * a)), l = A((tn * o + (r + e) * i) / (tn * o + (r - e) * i));
  return [
    Dr * (c * (l - 1 / l) - 2 * hn(l)),
    Dr * (c * a * (l + 1 / l) - 2 * un(a))
  ];
}
Uo.invert = function(n, t) {
  if (!(o = Wr.invert(n / 1.2, t * 1.065))) return null;
  var e = o[0], r = o[1], i = 20, o;
  n /= Dr, t /= Dr;
  do {
    var a = e / 2, c = r / 2, l = b(a), u = k(a), s = b(c), f = k(c), h = k(r), g = A(h), d = s / (f + tn * u * g), p = d * d, w = A(2 / (1 + p)), E = tn * f + (u + l) * g, x = tn * f + (u - l) * g, m = E / x, S = A(m), R = S - 1 / S, v = S + 1 / S, M = w * R - 2 * hn(S) - n, T = w * d * v - 2 * un(d) - t, I = s && Fn * g * l * p / s, O = (tn * u * f + g) / (2 * (f + tn * u * g) * (f + tn * u * g) * g), N = -0.5 * d * w * w * w, D = N * I, U = N * O, q = (q = 2 * f + tn * g * (u - l)) * q * S, z = (tn * u * f * g + h) / q, V = -(tn * l * s) / (g * q), J = R * D - 2 * z / S + w * (z + z / m), en = R * U - 2 * V / S + w * (V + V / m), rn = d * v * D - 2 * I / (1 + p) + w * v * I + w * d * (z - z / m), an = d * v * U - 2 * O / (1 + p) + w * v * O + w * d * (V - V / m), dn = en * rn - an * J;
    if (!dn) break;
    var Sn = (T * en - M * an) / dn, bn = (M * rn - T * J) / dn;
    e -= Sn, r = ot(-F, xn(F, r - bn));
  } while ((L(Sn) > $ || L(bn) > $) && --i > 0);
  return L(L(r) - F) < $ ? [0, r] : i && [e, r];
};
function Od() {
  return C(Uo).scale(62.5271);
}
var Fr = k(35 * Y);
function Bo(n, t) {
  var e = X(t / 2);
  return [n * Fr * A(1 - e * e), (1 + Fr) * e];
}
Bo.invert = function(n, t) {
  var e = t / (1 + Fr);
  return [n && n / (Fr * A(1 - e * e)), 2 * un(e)];
};
function Hd() {
  return C(Bo).scale(137.152);
}
function Xo(n, t) {
  var e = t / 2, r = k(e);
  return [2 * n / Gn * k(t) * r * r, Gn * X(e)];
}
Xo.invert = function(n, t) {
  var e = un(t / Gn), r = k(e), i = 2 * e;
  return [n * Gn / 2 / (k(i) * r * r), i];
};
function jd() {
  return C(Xo).scale(135.264);
}
function cu(n) {
  var t = 1 - n, e = o(P, 0)[0] - o(-P, 0)[0], r = o(0, F)[1] - o(0, -F)[1], i = A(2 * r / e);
  function o(l, u) {
    var s = k(u), f = b(u);
    return [
      s / (t + n * s) * l,
      t * u + n * f
    ];
  }
  function a(l, u) {
    var s = o(l, u);
    return [s[0] * i, s[1] / i];
  }
  function c(l) {
    return a(0, l)[1];
  }
  return a.invert = function(l, u) {
    var s = Nr(c, u), f = l / i * (n + t / k(s));
    return [f, s];
  }, a;
}
function Wd() {
  var n = 0.5, t = gn(cu), e = t(n);
  return e.alpha = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(168.725);
}
function O0(n) {
  return [n[0] / 2, H(X(n[1] / 2 * Y)) * K];
}
function H0(n) {
  return [n[0] * 2, 2 * un(b(n[1] * Y)) * K];
}
function Vd(n) {
  n == null && (n = Tl);
  var t = n(), e = Al().scale(K).precision(0).clipAngle(null).translate([0, 0]);
  function r(o) {
    return t(O0(o));
  }
  t.invert && (r.invert = function(o) {
    return H0(t.invert(o));
  }), r.stream = function(o) {
    var a = t.stream(o), c = e.stream({
      point: function(l, u) {
        a.point(l / 2, H(X(-u / 2 * Y)) * K);
      },
      lineStart: function() {
        a.lineStart();
      },
      lineEnd: function() {
        a.lineEnd();
      },
      polygonStart: function() {
        a.polygonStart();
      },
      polygonEnd: function() {
        a.polygonEnd();
      }
    });
    return c.sphere = a.sphere, c;
  };
  function i(o) {
    r[o] = function() {
      return arguments.length ? (t[o].apply(t, arguments), r) : t[o]();
    };
  }
  return r.rotate = function(o) {
    return arguments.length ? (e.rotate(o), r) : e.rotate();
  }, r.center = function(o) {
    return arguments.length ? (t.center(O0(o)), r) : H0(t.center());
  }, i("angle"), i("clipAngle"), i("clipExtent"), i("fitExtent"), i("fitHeight"), i("fitSize"), i("fitWidth"), i("scale"), i("translate"), i("precision"), r.scale(249.5);
}
function lu(n, t) {
  var e = 2 * P / t, r = n * n;
  function i(o, a) {
    var c = vt(o, a), l = c[0], u = c[1], s = l * l + u * u;
    if (s > r) {
      var f = A(s), h = Q(u, l), g = e * Tr(h / e), d = h - g, p = n * k(d), w = (n * b(d) - d * b(p)) / (F - p), E = j0(d, w), x = (P - n) / Ge(E, p, P);
      l = f;
      var m = 50, S;
      do
        l -= S = (n + Ge(E, p, l) * x - f) / (E(l) * x);
      while (L(S) > $ && --m > 0);
      u = d * b(l), l < F && (u -= w * (l - F));
      var R = b(g), v = k(g);
      c[0] = l * v - u * R, c[1] = l * R + u * v;
    }
    return c;
  }
  return i.invert = function(o, a) {
    var c = o * o + a * a;
    if (c > r) {
      var l = A(c), u = Q(a, o), s = e * Tr(u / e), f = u - s;
      o = l * k(f), a = l * b(f);
      for (var h = o - F, g = b(o), d = a / g, p = o < F ? 1 / 0 : 0, w = 10; ; ) {
        var E = n * b(d), x = n * k(d), m = b(x), S = F - x, R = (E - d * m) / S, v = j0(d, R);
        if (L(p) < Lt || !--w) break;
        d -= p = (d * g - R * h - a) / (g - h * 2 * (S * (x + d * E * k(x) - m) - E * (E - d * m)) / (S * S));
      }
      l = n + Ge(v, x, o) * (P - n) / Ge(v, x, P), u = s + d, o = l * k(u), a = l * b(u);
    }
    return vt.invert(o, a);
  }, i;
}
function j0(n, t) {
  return function(e) {
    var r = n * k(e);
    return e < F && (r -= t), A(1 + r * r);
  };
}
function Ge(n, t, e) {
  for (var r = 50, i = (e - t) / r, o = n(t) + n(e), a = 1, c = t; a < r; ++a) o += 2 * n(c += i);
  return o * 0.5 * i;
}
function Ud() {
  var n = 6, t = 30 * Y, e = k(t), r = b(t), i = gn(lu), o = i(t, n), a = o.stream, c = 0.01, l = -k(c * Y), u = b(c * Y);
  return o.radius = function(s) {
    return arguments.length ? (e = k(t = s * Y), r = b(t), i(t, n)) : t * K;
  }, o.lobes = function(s) {
    return arguments.length ? i(t, n = +s) : n;
  }, o.stream = function(s) {
    var f = o.rotate(), h = a(s), g = (o.rotate([0, 0]), a(s));
    return o.rotate(f), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var d = 0, p = 2 * P / n, w = 0; d < n; ++d, w -= p)
        g.point(Q(u * k(w), l) * K, H(u * b(w)) * K), g.point(Q(r * k(w - p / 2), e) * K, H(r * b(w - p / 2)) * K);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, o.rotate([90, -40]).scale(91.7095).clipAngle(180 - 1e-3);
}
function Br(n, t, e, r, i, o, a, c) {
  arguments.length < 8 && (c = 0);
  function l(u, s) {
    if (!s) return [n * u / P, 0];
    var f = s * s, h = n + f * (t + f * (e + f * r)), g = s * (i - 1 + f * (o - c + f * a)), d = (h * h + g * g) / (2 * g), p = u * H(h / d) / P;
    return [d * b(p), s * (1 + f * c) + d * (1 - k(p))];
  }
  return l.invert = function(u, s) {
    var f = P * u / n, h = s, g, d, p = 50;
    do {
      var w = h * h, E = n + w * (t + w * (e + w * r)), x = h * (i - 1 + w * (o - c + w * a)), m = E * E + x * x, S = 2 * x, R = m / S, v = R * R, M = H(E / R) / P, T = f * M, I = E * E, O = (2 * t + w * (4 * e + w * 6 * r)) * h, N = i + w * (3 * o + w * 5 * a), D = 2 * (E * O + x * (N - 1)), U = 2 * (N - 1), q = (D * S - m * U) / (S * S), z = k(T), V = b(T), J = R * z, en = R * V, rn = f / P * (1 / A(1 - I / v)) * (O * R - E * q) / v, an = en - u, dn = h * (1 + w * c) + R - J - s, Sn = q * V + J * rn, bn = J * M, mt = 1 + q - (q * z - en * rn), nt = en * M, ti = Sn * nt - mt * bn;
      if (!ti) break;
      f -= g = (dn * Sn - an * mt) / ti, h -= d = (an * nt - dn * bn) / ti;
    } while ((L(g) > $ || L(d) > $) && --p > 0);
    return [f, h];
  }, l;
}
var uu = Br(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
function Bd() {
  return C(uu).scale(149.995);
}
var su = Br(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
function Xd() {
  return C(su).scale(153.93);
}
var fu = Br(5 / 6 * P, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
function Yd() {
  return C(fu).scale(130.945);
}
function Yo(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e),
    t * (1 + r / 12)
  ];
}
Yo.invert = function(n, t) {
  var e = n, r = t, i = 50, o;
  do {
    var a = r * r;
    r -= o = (r * (1 + a / 12) - t) / (1 + a / 4);
  } while (L(o) > $ && --i > 0);
  i = 50, n /= 1 - 0.162388 * a;
  do {
    var c = (c = e * e) * c;
    e -= o = (e * (0.87 - 952426e-9 * c) - n) / (0.87 - 476213e-8 * c);
  } while (L(o) > $ && --i > 0);
  return [e, r];
};
function Zd() {
  return C(Yo).scale(131.747);
}
var hu = Br(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
function Qd() {
  return C(hu).scale(131.087);
}
function gu(n) {
  var t = n(F, 0)[0] - n(-F, 0)[0];
  function e(r, i) {
    var o = r > 0 ? -0.5 : 0.5, a = n(r + o * P, i);
    return a[0] -= o * t, a;
  }
  return n.invert && (e.invert = function(r, i) {
    var o = r > 0 ? -0.5 : 0.5, a = n.invert(r + o * t, i), c = a[0] - o * P;
    return c < -P ? c += 2 * P : c > P && (c -= 2 * P), a[0] = c, a;
  }), e;
}
function Xr(n, t) {
  var e = B(n), r = B(t), i = k(t), o = k(n) * i, a = b(n) * i, c = b(r * t);
  n = L(Q(a, c)), t = H(o), L(n - F) > $ && (n %= F);
  var l = Jd(n > P / 4 ? F - n : n, t);
  return n > P / 4 && (c = l[0], l[0] = -l[1], l[1] = -c), l[0] *= e, l[1] *= -r, l;
}
Xr.invert = function(n, t) {
  L(n) > 1 && (n = B(n) * 2 - n), L(t) > 1 && (t = B(t) * 2 - t);
  var e = B(n), r = B(t), i = -e * n, o = -r * t, a = o / i < 1, c = Kd(a ? o : i, a ? i : o), l = c[0], u = c[1], s = k(u);
  return a && (l = -F - l), [e * (Q(b(l) * s, -b(u)) + P), r * H(k(l) * s)];
};
function Jd(n, t) {
  if (t === F) return [0, 0];
  var e = b(t), r = e * e, i = r * r, o = 1 + i, a = 1 + 3 * i, c = 1 - i, l = H(1 / A(o)), u = c + r * o * l, s = (1 - e) / u, f = A(s), h = s * o, g = A(h), d = f * c, p, w;
  if (n === 0) return [0, -(d + r * g)];
  var E = k(t), x = 1 / E, m = 2 * e * E, S = (-3 * r + l * a) * m, R = (-u * E - (1 - e) * S) / (u * u), v = 0.5 * R / f, M = c * v - 2 * r * f * m, T = r * o * R + s * a * m, I = -x * m, O = -x * T, N = -2 * x * M, D = 4 * n / P, U;
  if (n > 0.222 * P || t < P / 4 && n > 0.175 * P) {
    if (p = (d + r * A(h * (1 + i) - d * d)) / (1 + i), n > P / 4) return [p, p];
    var q = p, z = 0.5 * p;
    p = 0.5 * (z + q), w = 50;
    do {
      var V = A(h - p * p), J = p * (N + I * V) + O * H(p / g) - D;
      if (!J) break;
      J < 0 ? z = p : q = p, p = 0.5 * (z + q);
    } while (L(q - z) > $ && --w > 0);
  } else {
    p = $, w = 25;
    do {
      var en = p * p, rn = A(h - en), an = N + I * rn, dn = p * an + O * H(p / g) - D, Sn = an + (O - I * en) / rn;
      p -= U = rn ? dn / Sn : 0;
    } while (L(U) > $ && --w > 0);
  }
  return [p, -d - r * A(h - p * p)];
}
function Kd(n, t) {
  for (var e = 0, r = 1, i = 0.5, o = 50; ; ) {
    var a = i * i, c = A(i), l = H(1 / A(1 + a)), u = 1 - a + i * (1 + a) * l, s = (1 - c) / u, f = A(s), h = s * (1 + a), g = f * (1 - a), d = h - n * n, p = A(d), w = t + g + i * p;
    if (L(r - e) < Lt || --o === 0 || w === 0) break;
    w > 0 ? e = i : r = i, i = 0.5 * (e + r);
  }
  if (!o) return null;
  var E = H(c), x = k(E), m = 1 / x, S = 2 * c * x, R = (-3 * i + l * (1 + 3 * a)) * S, v = (-u * x - (1 - c) * R) / (u * u), M = 0.5 * v / f, T = (1 - a) * M - 2 * i * f * S, I = -2 * m * T, O = -m * S, N = -m * (i * (1 + a) * v + s * (1 + 3 * a) * S);
  return [P / 4 * (n * (I + O * p) + N * H(n / A(h))), E];
}
function n3() {
  return C(gu(Xr)).scale(239.75);
}
function t3(n, t, e) {
  var r, i, o;
  return n ? (r = ki(n, e), t ? (i = ki(t, 1 - e), o = i[1] * i[1] + e * r[0] * r[0] * i[0] * i[0], [
    [r[0] * i[2] / o, r[1] * r[2] * i[0] * i[1] / o],
    [r[1] * i[1] / o, -r[0] * r[2] * i[0] * i[2] / o],
    [r[2] * i[1] * i[2] / o, -e * r[0] * r[1] * i[0] / o]
  ]) : [[r[0], 0], [r[1], 0], [r[2], 0]]) : (i = ki(t, 1 - e), [
    [0, i[0] / i[1]],
    [1 / i[1], 0],
    [i[2] / i[1], 0]
  ]);
}
function ki(n, t) {
  var e, r, i, o, a;
  if (t < $)
    return o = b(n), r = k(n), e = t * (n - o * r) / 4, [
      o - e * r,
      r + e * o,
      1 - t * o * o / 2,
      n - e
    ];
  if (t >= 1 - $)
    return e = (1 - t) / 4, r = Ul(n), o = sd(n), i = 1 / r, a = r * Io(n), [
      o + e * (a - n) / (r * r),
      i - e * o * i * (a - n),
      i + e * o * i * (a + n),
      2 * un(Kn(n)) - F + e * (a - n) / r
    ];
  var c = [1, 0, 0, 0, 0, 0, 0, 0, 0], l = [A(t), 0, 0, 0, 0, 0, 0, 0, 0], u = 0;
  for (r = A(1 - t), a = 1; L(l[u] / c[u]) > $ && u < 8; )
    e = c[u++], l[u] = (e - r) / 2, c[u] = (e + r) / 2, r = A(e * r), a *= 2;
  i = a * c[u] * n;
  do
    o = l[u] * b(r = i) / c[u], i = (H(o) + i) / 2;
  while (--u);
  return [b(i), o = k(i), o / k(i - r), i];
}
function e3(n, t, e) {
  var r = L(n), i = L(t), o = Io(i);
  if (r) {
    var a = 1 / b(r), c = 1 / (X(r) * X(r)), l = -(c + e * (o * o * a * a) - 1 + e), u = (e - 1) * c, s = (-l + A(l * l - 4 * u)) / 2;
    return [
      ce(un(1 / A(s)), e) * B(n),
      ce(un(A((s / c - 1) / e)), 1 - e) * B(t)
    ];
  }
  return [
    0,
    ce(un(o), 1 - e) * B(t)
  ];
}
function ce(n, t) {
  if (!t) return n;
  if (t === 1) return hn(X(n / 2 + Nn));
  for (var e = 1, r = A(1 - t), i = A(t), o = 0; L(i) > $; o++) {
    if (n % P) {
      var a = un(r * X(n) / e);
      a < 0 && (a += P), n += a + ~~(n / P) * P;
    } else n += n;
    i = (e + r) / 2, r = A(e * r), i = ((e = i) - r) / 2;
  }
  return n / (me(2, o) * e);
}
function Yr(n, t) {
  var e = (tn - 1) / (tn + 1), r = A(1 - e * e), i = ce(F, r * r), o = -1, a = hn(X(P / 4 + L(t) / 2)), c = Kn(o * a) / A(e), l = r3(c * k(o * n), c * b(o * n)), u = e3(l[0], l[1], r * r);
  return [-u[1], (t >= 0 ? 1 : -1) * (0.5 * i - u[0])];
}
function r3(n, t) {
  var e = n * n, r = t + 1, i = 1 - e - t * t;
  return [
    0.5 * ((n >= 0 ? F : -F) - Q(i, 2 * n)),
    -0.25 * hn(i * i + 4 * e) + 0.5 * hn(r * r + e)
  ];
}
function i3(n, t) {
  var e = t[0] * t[0] + t[1] * t[1];
  return [
    (n[0] * t[0] + n[1] * t[1]) / e,
    (n[1] * t[0] - n[0] * t[1]) / e
  ];
}
Yr.invert = function(n, t) {
  var e = (tn - 1) / (tn + 1), r = A(1 - e * e), i = ce(F, r * r), o = -1, a = t3(0.5 * i - t, -n, r * r), c = i3(a[0], a[1]), l = Q(c[1], c[0]) / o;
  return [
    l,
    2 * un(Kn(0.5 / o * hn(e * c[0] * c[0] + e * c[1] * c[1]))) - F
  ];
};
function o3() {
  return C(gu(Yr)).scale(151.496);
}
function du(n) {
  var t = b(n), e = k(n), r = W0(n);
  r.invert = W0(-n);
  function i(o, a) {
    var c = r(o, a);
    o = c[0], a = c[1];
    var l = b(a), u = k(a), s = k(o), f = pn(t * l + e * u * s), h = b(f), g = L(h) > $ ? f / h : 1;
    return [
      g * e * b(o),
      (L(o) > F ? g : -g) * (t * u - e * l * s)
    ];
  }
  return i.invert = function(o, a) {
    var c = A(o * o + a * a), l = -b(c), u = k(c), s = c * u, f = -a * l, h = c * t, g = A(s * s + f * f - h * h), d = Q(s * h + f * g, f * h - s * g), p = (c > F ? -1 : 1) * Q(o * l, c * k(d) * u + a * b(d) * l);
    return r.invert(p, d);
  }, i;
}
function W0(n) {
  var t = b(n), e = k(n);
  return function(r, i) {
    var o = k(i), a = k(r) * o, c = b(r) * o, l = b(i);
    return [
      Q(c, a * e - l * t),
      H(l * e + a * t)
    ];
  };
}
function a3() {
  var n = 0, t = gn(du), e = t(n), r = e.rotate, i = e.stream, o = ge();
  return e.parallel = function(a) {
    if (!arguments.length) return n * K;
    var c = e.rotate();
    return t(n = a * Y).rotate(c);
  }, e.rotate = function(a) {
    return arguments.length ? (r.call(e, [a[0], a[1] - n * K]), o.center([-a[0], -a[1]]), e) : (a = r.call(e), a[1] += n * K, a);
  }, e.stream = function(a) {
    return a = i(a), a.sphere = function() {
      a.polygonStart();
      var c = 0.01, l = o.radius(90 - c)().coordinates[0], u = l.length - 1, s = -1, f;
      for (a.lineStart(); ++s < u; ) a.point((f = l[s])[0], f[1]);
      for (a.lineEnd(), l = o.radius(90 + c)().coordinates[0], u = l.length - 1, a.lineStart(); --s >= 0; ) a.point((f = l[s])[0], f[1]);
      a.lineEnd(), a.polygonEnd();
    }, a;
  }, e.scale(79.4187).parallel(45).clipAngle(180 - 1e-3);
}
var c3 = 3, Zo = H(1 - 1 / c3) * K, Pi = qo(0);
function pu(n) {
  var t = Zo * Y, e = Xn(P, t)[0] - Xn(-P, t)[0], r = Pi(0, t)[1], i = Xn(0, t)[1], o = Gn - i, a = On / n, c = 4 / On, l = r + o * o * 4 / On;
  function u(s, f) {
    var h, g = L(f);
    if (g > t) {
      var d = xn(n - 1, ot(0, Ot((s + P) / a)));
      s += P * (n - 1) / n - d * a, h = Xn(s, g), h[0] = h[0] * On / e - On * (n - 1) / (2 * n) + d * On / n, h[1] = r + (h[1] - i) * 4 * o / On, f < 0 && (h[1] = -h[1]);
    } else
      h = Pi(s, f);
    return h[0] *= c, h[1] /= l, h;
  }
  return u.invert = function(s, f) {
    s /= c, f *= l;
    var h = L(f);
    if (h > r) {
      var g = xn(n - 1, ot(0, Ot((s + P) / a)));
      s = (s + P * (n - 1) / n - g * a) * e / On;
      var d = Xn.invert(s, 0.25 * (h - r) * On / o + i);
      return d[0] -= P * (n - 1) / n - g * a, f < 0 && (d[1] = -d[1]), d;
    }
    return Pi.invert(s, f);
  }, u;
}
function l3(n, t) {
  return [n, t & 1 ? 90 - $ : Zo];
}
function u3(n, t) {
  return [n, t & 1 ? -90 + $ : -Zo];
}
function s3(n) {
  return [n[0] * (1 - $), n[1]];
}
function f3(n) {
  var t = [].concat(
    dt(-180, 180 + n / 2, n).map(l3),
    dt(180, -180 - n / 2, -n).map(u3)
  );
  return {
    type: "Polygon",
    coordinates: [n === 180 ? t.map(s3) : t]
  };
}
function h3() {
  var n = 4, t = gn(pu), e = t(n), r = e.stream;
  return e.lobes = function(i) {
    return arguments.length ? t(n = +i) : n;
  }, e.stream = function(i) {
    var o = e.rotate(), a = r(i), c = (e.rotate([0, 0]), r(i));
    return e.rotate(o), a.sphere = function() {
      Tn(f3(180 / n), c);
    }, a;
  }, e.scale(239.75);
}
function vu(n) {
  var t = 1 + n, e = b(1 / t), r = H(e), i = 2 * A(P / (o = P + 4 * r * t)), o, a = 0.5 * i * (t + A(n * (2 + n))), c = n * n, l = t * t;
  function u(s, f) {
    var h = 1 - b(f), g, d;
    if (h && h < 2) {
      var p = F - f, w = 25, E;
      do {
        var x = b(p), m = k(p), S = r + Q(x, t - m), R = 1 + l - 2 * t * m;
        p -= E = (p - c * r - t * x + R * S - 0.5 * h * o) / (2 * t * x * S);
      } while (L(E) > Lt && --w > 0);
      g = i * A(R), d = s * S / P;
    } else
      g = i * (n + h), d = s * r / P;
    return [
      g * b(d),
      a - g * k(d)
    ];
  }
  return u.invert = function(s, f) {
    var h = s * s + (f -= a) * f, g = (1 + l - h / (i * i)) / (2 * t), d = pn(g), p = b(d), w = r + Q(p, t - g);
    return [
      H(s / A(h)) * P / w,
      H(1 - 2 * (d - c * r - t * p + (1 + l - 2 * t * g) * w) / o)
    ];
  }, u;
}
function g3() {
  var n = 1, t = gn(vu), e = t(n);
  return e.ratio = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(167.774).center([0, 18.67]);
}
var Zr = 0.7109889596207567, Ht = 0.0528035274542;
function Qr(n, t) {
  return t > -Zr ? (n = yt(n, t), n[1] += Ht, n) : lt(n, t);
}
Qr.invert = function(n, t) {
  return t > -Zr ? yt.invert(n, t - Ht) : lt.invert(n, t);
};
function d3() {
  return C(Qr).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
function Jr(n, t) {
  return L(t) > Zr ? (n = yt(n, t), n[1] -= t > 0 ? Ht : -Ht, n) : lt(n, t);
}
Jr.invert = function(n, t) {
  return L(t) > Zr ? yt.invert(n, t + (t > 0 ? Ht : -Ht)) : lt.invert(n, t);
};
function p3() {
  return C(Jr).scale(152.63);
}
function wu(n, t, e, r) {
  var i = A(
    4 * P / (2 * e + (1 + n - t / 2) * b(2 * e) + (n + t) / 2 * b(4 * e) + t / 2 * b(6 * e))
  ), o = A(
    r * b(e) * A((1 + n * k(2 * e) + t * k(4 * e)) / (1 + n + t))
  ), a = e * l(1);
  function c(f) {
    return A(1 + n * k(2 * f) + t * k(4 * f));
  }
  function l(f) {
    var h = f * e;
    return (2 * h + (1 + n - t / 2) * b(2 * h) + (n + t) / 2 * b(4 * h) + t / 2 * b(6 * h)) / e;
  }
  function u(f) {
    return c(f) * b(f);
  }
  var s = function(f, h) {
    var g = e * Nr(l, a * b(h) / e, h / P);
    isNaN(g) && (g = e * B(h));
    var d = i * c(g);
    return [d * o * f / P * k(g), d / o * b(g)];
  };
  return s.invert = function(f, h) {
    var g = Nr(u, h * o / i);
    return [
      f * P / (k(g) * i * o * c(g)),
      H(e * l(g / e) / a)
    ];
  }, e === 0 && (i = A(r / P), s = function(f, h) {
    return [f * i, b(h) / i];
  }, s.invert = function(f, h) {
    return [f / i, H(h * i)];
  }), s;
}
function v3() {
  var n = 1, t = 0, e = 45 * Y, r = 2, i = gn(wu), o = i(n, t, e, r);
  return o.a = function(a) {
    return arguments.length ? i(n = +a, t, e, r) : n;
  }, o.b = function(a) {
    return arguments.length ? i(n, t = +a, e, r) : t;
  }, o.psiMax = function(a) {
    return arguments.length ? i(n, t, e = +a * Y, r) : e * K;
  }, o.ratio = function(a) {
    return arguments.length ? i(n, t, e, r = +a) : r;
  }, o.scale(180.739);
}
function co(n, t, e, r, i, o, a, c, l, u, s) {
  if (s.nanEncountered)
    return NaN;
  var f, h, g, d, p, w, E, x, m, S;
  if (f = e - t, h = n(t + f * 0.25), g = n(e - f * 0.25), isNaN(h)) {
    s.nanEncountered = !0;
    return;
  }
  if (isNaN(g)) {
    s.nanEncountered = !0;
    return;
  }
  return d = f * (r + 4 * h + i) / 12, p = f * (i + 4 * g + o) / 12, w = d + p, S = (w - a) / 15, u > l ? (s.maxDepthCount++, w + S) : Math.abs(S) < c ? w + S : (E = t + f * 0.5, x = co(n, t, E, r, h, i, d, c * 0.5, l, u + 1, s), isNaN(x) ? (s.nanEncountered = !0, NaN) : (m = co(n, E, e, i, g, o, p, c * 0.5, l, u + 1, s), isNaN(m) ? (s.nanEncountered = !0, NaN) : x + m));
}
function w3(n, t, e, r, i) {
  var o = {
    maxDepthCount: 0,
    nanEncountered: !1
  };
  i === void 0 && (i = 20);
  var a = n(t), c = n(0.5 * (t + e)), l = n(e), u = (a + 4 * c + l) * (e - t) / 6, s = co(n, t, e, a, c, l, u, r, i, 1, o);
  return s;
}
function yu(n, t, e) {
  function r(g) {
    return n + (1 - n) * me(1 - me(g, t), 1 / t);
  }
  function i(g) {
    return w3(r, 0, g, 1e-4);
  }
  for (var o = 1 / i(1), a = 1e3, c = (1 + 1e-8) * o, l = [], u = 0; u <= a; u++)
    l.push(i(u / a) * c);
  function s(g) {
    var d = 0, p = a, w = a >> 1;
    do
      l[w] > g ? p = w : d = w, w = d + p >> 1;
    while (w > d);
    var E = l[w + 1] - l[w];
    return E && (E = (g - l[w + 1]) / E), (w + 1 + E) / a;
  }
  var f = 2 * s(1) / P * o / e, h = function(g, d) {
    var p = s(L(b(d))), w = r(p) * g;
    return p /= f, [w, d >= 0 ? p : -p];
  };
  return h.invert = function(g, d) {
    var p;
    return d *= f, L(d) < 1 && (p = B(d) * H(i(L(d)) * o)), [g / r(L(d)), p];
  }, h;
}
function y3() {
  var n = 0, t = 2.5, e = 1.183136, r = gn(yu), i = r(n, t, e);
  return i.alpha = function(o) {
    return arguments.length ? r(n = +o, t, e) : n;
  }, i.k = function(o) {
    return arguments.length ? r(n, t = +o, e) : t;
  }, i.gamma = function(o) {
    return arguments.length ? r(n, t, e = +o) : e;
  }, i.scale(152.63);
}
function M3(n, t) {
  return L(n[0] - t[0]) < $ && L(n[1] - t[1]) < $;
}
function V0(n, t) {
  for (var e = -1, r = n.length, i = n[0], o, a, c, l = []; ++e < r; ) {
    o = n[e], a = (o[0] - i[0]) / t, c = (o[1] - i[1]) / t;
    for (var u = 0; u < t; ++u) l.push([i[0] + u * a, i[1] + u * c]);
    i = o;
  }
  return l.push(o), l;
}
function m3(n) {
  var t = [], e, r, i, o, a, c, l, u = n[0].length;
  for (l = 0; l < u; ++l)
    e = n[0][l], r = e[0][0], i = e[0][1], o = e[1][1], a = e[2][0], c = e[2][1], t.push(V0([
      [r + $, i + $],
      [r + $, o - $],
      [a - $, o - $],
      [a - $, c + $]
    ], 30));
  for (l = n[1].length - 1; l >= 0; --l)
    e = n[1][l], r = e[0][0], i = e[0][1], o = e[1][1], a = e[2][0], c = e[2][1], t.push(V0([
      [a - $, c - $],
      [a - $, o + $],
      [r + $, o + $],
      [r + $, i - $]
    ], 30));
  return {
    type: "Polygon",
    coordinates: [ho(t)]
  };
}
function Mt(n, t, e) {
  var r, i;
  function o(l, u) {
    for (var s = u < 0 ? -1 : 1, f = t[+(u < 0)], h = 0, g = f.length - 1; h < g && l > f[h][2][0]; ++h) ;
    var d = n(l - f[h][1][0], u);
    return d[0] += n(f[h][1][0], s * u > s * f[h][0][1] ? f[h][0][1] : u)[0], d;
  }
  e ? o.invert = e(o) : n.invert && (o.invert = function(l, u) {
    for (var s = i[+(u < 0)], f = t[+(u < 0)], h = 0, g = s.length; h < g; ++h) {
      var d = s[h];
      if (d[0][0] <= l && l < d[1][0] && d[0][1] <= u && u < d[1][1]) {
        var p = n.invert(l - n(f[h][1][0], 0)[0], u);
        return p[0] += f[h][1][0], M3(o(p[0], p[1]), [l, u]) ? p : null;
      }
    }
  });
  var a = C(o), c = a.stream;
  return a.stream = function(l) {
    var u = a.rotate(), s = c(l), f = (a.rotate([0, 0]), c(l));
    return a.rotate(u), s.sphere = function() {
      Tn(r, f);
    }, s;
  }, a.lobes = function(l) {
    return arguments.length ? (r = m3(l), t = l.map(function(u) {
      return u.map(function(s) {
        return [
          [s[0][0] * Y, s[0][1] * Y],
          [s[1][0] * Y, s[1][1] * Y],
          [s[2][0] * Y, s[2][1] * Y]
        ];
      });
    }), i = t.map(function(u) {
      return u.map(function(s) {
        var f = n(s[0][0], s[0][1])[0], h = n(s[2][0], s[2][1])[0], g = n(s[1][0], s[0][1])[1], d = n(s[1][0], s[1][1])[1], p;
        return g > d && (p = g, g = d, d = p), [[f, g], [h, d]];
      });
    }), a) : t.map(function(u) {
      return u.map(function(s) {
        return [
          [s[0][0] * K, s[0][1] * K],
          [s[1][0] * K, s[1][1] * K],
          [s[2][0] * K, s[2][1] * K]
        ];
      });
    });
  }, t != null && a.lobes(t), a;
}
var S3 = [[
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
function b3() {
  return Mt(Ur, S3).scale(160.857);
}
var k3 = [[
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
function P3() {
  return Mt(Jr, k3).scale(152.63);
}
var E3 = [[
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
function x3() {
  return Mt(yt, E3).scale(169.529);
}
var R3 = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function A3() {
  return Mt(yt, R3).scale(169.529).rotate([20, 0]);
}
var L3 = [[
  // northern hemisphere
  [[-180, 35], [-30, 90], [0, 35]],
  [[0, 35], [30, 90], [180, 35]]
], [
  // southern hemisphere
  [[-180, -10], [-102, -90], [-65, -10]],
  [[-65, -10], [5, -90], [77, -10]],
  [[77, -10], [103, -90], [180, -10]]
]];
function z3() {
  return Mt(Qr, L3, Fo).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
var T3 = [[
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
function N3() {
  return Mt(lt, T3).scale(152.63).rotate([-20, 0]);
}
function Qo(n, t) {
  return [3 / On * n * A(P * P / 3 - t * t), t];
}
Qo.invert = function(n, t) {
  return [On / 3 * n / A(P * P / 3 - t * t), t];
};
function $3() {
  return C(Qo).scale(158.837);
}
function Mu(n) {
  function t(e, r) {
    if (L(L(r) - F) < $) return [0, r < 0 ? -2 : 2];
    var i = b(r), o = me((1 + i) / (1 - i), n / 2), a = 0.5 * (o + 1 / o) + k(e *= n);
    return [
      2 * b(e) / a,
      (o - 1 / o) / a
    ];
  }
  return t.invert = function(e, r) {
    var i = L(r);
    if (L(i - 2) < $) return e ? null : [0, B(r) * F];
    if (i > 2) return null;
    e /= 2, r /= 2;
    var o = e * e, a = r * r, c = 2 * r / (1 + o + a);
    return c = me((1 + c) / (1 - c), 1 / n), [
      Q(2 * e, 1 - o - a) / n,
      H((c - 1) / (c + 1))
    ];
  }, t;
}
function I3() {
  var n = 0.5, t = gn(Mu), e = t(n);
  return e.spacing = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(124.75);
}
var Ei = P / tn;
function Jo(n, t) {
  return [
    n * (1 + A(k(t))) / 2,
    t / (k(t / 2) * k(n / 6))
  ];
}
Jo.invert = function(n, t) {
  var e = L(n), r = L(t), i = $, o = F;
  r < Ei ? o *= r / Ei : i += 6 * pn(Ei / r);
  for (var a = 0; a < 25; a++) {
    var c = b(o), l = A(k(o)), u = b(o / 2), s = k(o / 2), f = b(i / 6), h = k(i / 6), g = 0.5 * i * (1 + l) - e, d = o / (s * h) - r, p = l ? -0.25 * i * c / l : 0, w = 0.5 * (1 + l), E = (1 + 0.5 * o * u / s) / (s * h), x = o / s * (f / 6) / (h * h), m = p * x - E * w, S = (g * x - d * w) / m, R = (d * p - g * E) / m;
    if (o -= S, i -= R, L(S) < $ && L(R) < $) break;
  }
  return [n < 0 ? -i : i, t < 0 ? -o : o];
};
function D3() {
  return C(Jo).scale(97.2672);
}
function Ko(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)),
    t * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))
  ];
}
Ko.invert = function(n, t) {
  var e = B(n) * P, r = t / 2, i = 50;
  do {
    var o = e * e, a = r * r, c = e * r, l = e * (0.975534 + a * (-0.119161 + o * -0.0143059 + a * -0.0547009)) - n, u = r * (1.00384 + o * (0.0802894 + a * -0.02855 + o * 199025e-9) + a * (0.0998909 + a * -0.0491032)) - t, s = 0.975534 - a * (0.119161 + 3 * o * 0.0143059 + a * 0.0547009), f = -c * (2 * 0.119161 + 4 * 0.0547009 * a + 2 * 0.0143059 * o), h = c * (2 * 0.0802894 + 4 * 199025e-9 * o + 2 * -0.02855 * a), g = 1.00384 + o * (0.0802894 + 199025e-9 * o) + a * (3 * (0.0998909 - 0.02855 * o) - 5 * 0.0491032 * a), d = f * h - g * s, p = (u * f - l * g) / d, w = (l * h - u * s) / d;
    e -= p, r -= w;
  } while ((L(p) > $ || L(w) > $) && --i > 0);
  return i && [e, r];
};
function F3() {
  return C(Ko).scale(139.98);
}
function na(n, t) {
  return [
    b(n) / k(t),
    X(t) * k(n)
  ];
}
na.invert = function(n, t) {
  var e = n * n, r = t * t, i = r + 1, o = e + i, a = n ? Fn * A((o - A(o * o - 4 * e)) / e) : 1 / A(i);
  return [
    H(n * a),
    B(t) * pn(a)
  ];
};
function C3() {
  return C(na).scale(144.049).clipAngle(90 - 1e-3);
}
function mu(n) {
  var t = k(n), e = X(Nn + n / 2);
  function r(i, o) {
    var a = o - n, c = L(a) < $ ? i * t : L(c = Nn + o / 2) < $ || L(L(c) - F) < $ ? 0 : i * a / hn(X(c) / e);
    return [c, a];
  }
  return r.invert = function(i, o) {
    var a, c = o + n;
    return [
      L(o) < $ ? i / t : L(a = Nn + c / 2) < $ || L(L(a) - F) < $ ? 0 : i * hn(X(a) / e) / o,
      c
    ];
  }, r;
}
function _3() {
  return Vt(mu).parallel(40).scale(158.837);
}
function ta(n, t) {
  return [n, 1.25 * hn(X(Nn + 0.4 * t))];
}
ta.invert = function(n, t) {
  return [n, 2.5 * un(Kn(0.8 * t)) - 0.625 * P];
};
function q3() {
  return C(ta).scale(108.318);
}
function Su(n) {
  var t = n.length - 1;
  function e(r, i) {
    for (var o = k(i), a = 2 / (1 + o * k(r)), c = a * o * b(r), l = a * b(i), u = t, s = n[u], f = s[0], h = s[1], g; --u >= 0; )
      s = n[u], f = s[0] + c * (g = f) - l * h, h = s[1] + c * h + l * g;
    return f = c * (g = f) - l * h, h = c * h + l * g, [f, h];
  }
  return e.invert = function(r, i) {
    var o = 20, a = r, c = i;
    do {
      for (var l = t, u = n[l], s = u[0], f = u[1], h = 0, g = 0, d; --l >= 0; )
        u = n[l], h = s + a * (d = h) - c * g, g = f + a * g + c * d, s = u[0] + a * (d = s) - c * f, f = u[1] + a * f + c * d;
      h = s + a * (d = h) - c * g, g = f + a * g + c * d, s = a * (d = s) - c * f - r, f = a * f + c * d - i;
      var p = h * h + g * g, w, E;
      a -= w = (s * h + f * g) / p, c -= E = (f * h - s * g) / p;
    } while (L(w) + L(E) > $ * $ && --o > 0);
    if (o) {
      var x = A(a * a + c * c), m = 2 * un(x * 0.5), S = b(m);
      return [Q(a * S, x * k(m)), x ? H(c * S / x) : 0];
    }
  }, e;
}
var G3 = [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]], O3 = [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]], H3 = [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]], j3 = [[0.9245, 0], [0, 0], [0.01943, 0]], W3 = [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]];
function V3() {
  return Ut(G3, [152, -64]).scale(1400).center([-160.908, 62.4864]).clipAngle(30).angle(7.8);
}
function U3() {
  return Ut(O3, [95, -38]).scale(1e3).clipAngle(55).center([-96.5563, 38.8675]);
}
function B3() {
  return Ut(H3, [120, -45]).scale(359.513).clipAngle(55).center([-117.474, 53.0628]);
}
function X3() {
  return Ut(j3, [-20, -18]).scale(209.091).center([20, 16.7214]).clipAngle(82);
}
function Y3() {
  return Ut(W3, [165, 10]).scale(250).clipAngle(130).center([-165, -10]);
}
function Ut(n, t) {
  var e = C(Su(n)).rotate(t).clipAngle(90), r = _t(t), i = e.center;
  return delete e.rotate, e.center = function(o) {
    return arguments.length ? i(r(o)) : r.invert(i());
  }, e;
}
var Cr = A(6), _r = A(7);
function ea(n, t) {
  var e = H(7 * b(t) / (3 * Cr));
  return [
    Cr * n * (2 * k(2 * e / 3) - 1) / _r,
    9 * b(e / 3) / _r
  ];
}
ea.invert = function(n, t) {
  var e = 3 * H(t * _r / 9);
  return [
    n * _r / (Cr * (2 * k(2 * e / 3) - 1)),
    H(b(e) * 3 * Cr / 7)
  ];
};
function Z3() {
  return C(ea).scale(164.859);
}
function ra(n, t) {
  for (var e = (1 + Fn) * b(t), r = t, i = 0, o; i < 25 && (r -= o = (b(r / 2) + b(r) - e) / (0.5 * k(r / 2) + k(r)), !(L(o) < $)); i++)
    ;
  return [
    n * (1 + 2 * k(r) / k(r / 2)) / (3 * tn),
    2 * A(3) * b(r / 2) / A(2 + tn)
  ];
}
ra.invert = function(n, t) {
  var e = t * A(2 + tn) / (2 * A(3)), r = 2 * H(e);
  return [
    3 * tn * n / (1 + 2 * k(r) / k(r / 2)),
    H((e + b(r)) / (1 + Fn))
  ];
};
function Q3() {
  return C(ra).scale(188.209);
}
function ia(n, t) {
  for (var e = A(6 / (4 + P)), r = (1 + P / 4) * b(t), i = t / 2, o = 0, a; o < 25 && (i -= a = (i / 2 + b(i) - r) / (0.5 + k(i)), !(L(a) < $)); o++)
    ;
  return [
    e * (0.5 + k(i)) * n / 1.5,
    e * i
  ];
}
ia.invert = function(n, t) {
  var e = A(6 / (4 + P)), r = t / e;
  return L(L(r) - F) < $ && (r = r < 0 ? -F : F), [
    1.5 * n / (e * (0.5 + k(r))),
    H((r / 2 + b(r)) / (1 + P / 4))
  ];
};
function J3() {
  return C(ia).scale(166.518);
}
function oa(n, t) {
  var e = t * t, r = e * e, i = e * r;
  return [
    n * (0.84719 - 0.13063 * e + i * i * (-0.04515 + 0.05494 * e - 0.02326 * r + 331e-5 * i)),
    t * (1.01183 + r * r * (-0.02625 + 0.01926 * e - 396e-5 * r))
  ];
}
oa.invert = function(n, t) {
  var e = t, r = 25, i, o, a, c;
  do
    o = e * e, a = o * o, e -= i = (e * (1.01183 + a * a * (-0.02625 + 0.01926 * o - 396e-5 * a)) - t) / (1.01183 + a * a * (9 * -0.02625 + 11 * 0.01926 * o + 13 * -396e-5 * a));
  while (L(i) > Lt && --r > 0);
  return o = e * e, a = o * o, c = o * a, [
    n / (0.84719 - 0.13063 * o + c * c * (-0.04515 + 0.05494 * o - 0.02326 * a + 331e-5 * c)),
    e
  ];
};
function K3() {
  return C(oa).scale(175.295);
}
function aa(n, t) {
  return [
    n * (1 + k(t)) / 2,
    2 * (t - X(t / 2))
  ];
}
aa.invert = function(n, t) {
  for (var e = t / 2, r = 0, i = 1 / 0; r < 10 && L(i) > $; ++r) {
    var o = k(t / 2);
    t -= i = (t - X(t / 2) - e) / (1 - 0.5 / (o * o));
  }
  return [
    2 * n / (1 + k(t)),
    t
  ];
};
function np() {
  return C(aa).scale(152.63);
}
var tp = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function ep() {
  return Mt(Vr(1 / 0), tp).rotate([20, 0]).scale(152.63);
}
function ca(n, t) {
  var e = b(t), r = k(t), i = B(n);
  if (n === 0 || L(t) === F) return [0, t];
  if (t === 0) return [n, 0];
  if (L(n) === F) return [n * r, F * e];
  var o = P / (2 * n) - 2 * n / P, a = 2 * t / P, c = (1 - a * a) / (e - a), l = o * o, u = c * c, s = 1 + l / u, f = 1 + u / l, h = (o * e / c - o / 2) / s, g = (u * e / l + c / 2) / f, d = h * h + r * r / s, p = g * g - (u * e * e / l + c * e - 1) / f;
  return [
    F * (h + A(d) * i),
    F * (g + A(p < 0 ? 0 : p) * B(-t * o) * i)
  ];
}
ca.invert = function(n, t) {
  n /= F, t /= F;
  var e = n * n, r = t * t, i = e + r, o = P * P;
  return [
    n ? (i - 1 + A((1 - i) * (1 - i) + 4 * e)) / (2 * n) * F : 0,
    Nr(function(a) {
      return i * (P * b(a) - 2 * a) * P + 4 * a * a * (t - b(a)) + 2 * P * a - o * t;
    }, 0)
  ];
};
function rp() {
  return C(ca).scale(127.267);
}
var la = 1.0148, ua = 0.23185, sa = -0.14499, fa = 0.02406, ip = la, op = 5 * ua, ap = 7 * sa, cp = 9 * fa, Oe = 1.790857183;
function ha(n, t) {
  var e = t * t;
  return [
    n,
    t * (la + e * e * (ua + e * (sa + fa * e)))
  ];
}
ha.invert = function(n, t) {
  t > Oe ? t = Oe : t < -Oe && (t = -Oe);
  var e = t, r;
  do {
    var i = e * e;
    e -= r = (e * (la + i * i * (ua + i * (sa + fa * i))) - t) / (ip + i * i * (op + i * (ap + cp * i)));
  } while (L(r) > $);
  return [n, e];
};
function lp() {
  return C(ha).scale(139.319);
}
function ga(n, t) {
  if (L(t) < $) return [n, 0];
  var e = X(t), r = n * b(t);
  return [
    b(r) / e,
    t + (1 - k(r)) / e
  ];
}
ga.invert = function(n, t) {
  if (L(t) < $) return [n, 0];
  var e = n * n + t * t, r = t * 0.5, i = 10, o;
  do {
    var a = X(r), c = 1 / k(r), l = e - 2 * t * r + r * r;
    r -= o = (a * l + 2 * (r - t)) / (2 + l * c * c + 2 * (r - t) * a);
  } while (L(o) > $ && --i > 0);
  return a = X(r), [
    (L(t) < L(r + 1 / a) ? H(n * a) : B(t) * B(n) * (pn(L(n * a)) + F)) / b(r),
    r
  ];
};
function up() {
  return C(ga).scale(103.74);
}
function sp(n, t) {
  var e = U0(n[1], n[0]), r = U0(t[1], t[0]), i = hp(e, r), o = B0(e) / B0(r);
  return Ue([
    1,
    0,
    n[0][0],
    0,
    1,
    n[0][1]
  ], Ue([
    o,
    0,
    0,
    0,
    o,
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
function fp(n) {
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
  return A(n[0] * n[0] + n[1] * n[1]);
}
function hp(n, t) {
  return Q(n[0] * t[1] - n[1] * t[0], n[0] * t[0] + n[1] * t[1]);
}
function Kr(n, t) {
  e(n, { transform: null });
  function e(l, u) {
    if (l.edges = dp(l.face), u.face) {
      var s = l.shared = gp(l.face, u.face), f = sp(s.map(u.project), s.map(l.project));
      l.transform = u.transform ? Ue(u.transform, f) : f;
      for (var h = u.edges, g = 0, d = h.length; g < d; ++g)
        ft(s[0], h[g][1]) && ft(s[1], h[g][0]) && (h[g] = l), ft(s[0], h[g][0]) && ft(s[1], h[g][1]) && (h[g] = l);
      for (h = l.edges, g = 0, d = h.length; g < d; ++g)
        ft(s[0], h[g][0]) && ft(s[1], h[g][1]) && (h[g] = u), ft(s[0], h[g][1]) && ft(s[1], h[g][0]) && (h[g] = u);
    } else
      l.transform = u.transform;
    return l.children && l.children.forEach(function(p) {
      e(p, l);
    }), l;
  }
  function r(l, u) {
    var s = t(l, u), f = s.project([l * K, u * K]), h;
    return (h = s.transform) ? [
      h[0] * f[0] + h[1] * f[1] + h[2],
      -(h[3] * f[0] + h[4] * f[1] + h[5])
    ] : (f[1] = -f[1], f);
  }
  ku(n) && (r.invert = function(l, u) {
    var s = i(n, [l, -u]);
    return s && (s[0] *= Y, s[1] *= Y, s);
  });
  function i(l, u) {
    var s = l.project.invert, f = l.transform, h = u;
    if (f && (f = fp(f), h = [
      f[0] * h[0] + f[1] * h[1] + f[2],
      f[3] * h[0] + f[4] * h[1] + f[5]
    ]), s && l === o(g = s(h))) return g;
    for (var g, d = l.children, p = 0, w = d && d.length; p < w; ++p)
      if (g = i(d[p], u)) return g;
  }
  function o(l) {
    return t(l[0] * Y, l[1] * Y);
  }
  var a = C(r), c = a.stream;
  return a.stream = function(l) {
    var u = a.rotate(), s = c(l), f = (a.rotate([0, 0]), c(l));
    return a.rotate(u), s.sphere = function() {
      f.polygonStart(), f.lineStart(), bu(f, n), f.lineEnd(), f.polygonEnd();
    }, s;
  }, a.angle(-30);
}
function bu(n, t, e) {
  var r, i = t.edges, o = i.length, a, c = { type: "MultiPoint", coordinates: t.face }, l = t.face.filter(function(p) {
    return L(p[1]) !== 90;
  }), u = Kc({ type: "MultiPoint", coordinates: l }), s = !1, f = -1, h = u[1][0] - u[0][0], g = h === 180 || h === 360 ? [(u[0][0] + u[1][0]) / 2, (u[0][1] + u[1][1]) / 2] : Wt(c);
  if (e) for (; ++f < o && i[f] !== e; )
    ;
  ++f;
  for (var d = 0; d < o; ++d)
    a = i[(d + f) % o], Array.isArray(a) ? (s || (n.point((r = de(a[0], g)($))[0], r[1]), s = !0), n.point((r = de(a[1], g)($))[0], r[1])) : (s = !1, a !== e && bu(n, a, t));
}
function ft(n, t) {
  return n && t && n[0] === t[0] && n[1] === t[1];
}
function gp(n, t) {
  for (var e, r, i = n.length, o = null, a = 0; a < i; ++a) {
    e = n[a];
    for (var c = t.length; --c >= 0; )
      if (r = t[c], e[0] === r[0] && e[1] === r[1]) {
        if (o) return [o, e];
        o = e;
      }
  }
}
function dp(n) {
  for (var t = n.length, e = [], r = n[t - 1], i = 0; i < t; ++i) e.push([r, r = n[i]]);
  return e;
}
function ku(n) {
  return n.project.invert || n.children && n.children.some(ku);
}
var pp = [
  [0, 90],
  [-90, 0],
  [0, 0],
  [90, 0],
  [180, 0],
  [0, -90]
];
const qr = [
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
    return pp[t];
  });
});
function vp(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return Lo().scale(1).translate([0, 0]).rotate([-r[0], -r[1]]);
  };
  var t = qr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Kr(t[0], function(e, r) {
    return t[e < -P / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < P / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(101.858).center([0, 45]);
}
var Pu = 2 / A(3);
function Eu(n, t) {
  var e = Xn(n, t);
  return [e[0] * Pu, e[1]];
}
Eu.invert = function(n, t) {
  return Xn.invert(n / Pu, t);
};
function wp(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return C(Eu).translate([0, 0]).scale(1).rotate(r[1] > 0 ? [-r[0], 0] : [180 - r[0], 180]);
  };
  var t = qr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Kr(t[0], function(e, r) {
    return t[e < -P / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < P / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(121.906).center([0, 48.5904]);
}
function yp(n) {
  n = n || function(a) {
    var c = a.length === 6 ? Wt({ type: "MultiPoint", coordinates: a }) : a[0];
    return Lo().scale(1).translate([0, 0]).rotate([-c[0], -c[1]]);
  };
  var t = qr.map(function(a) {
    for (var c = a.map(Ri), l = c.length, u = c[l - 1], s, f = [], h = 0; h < l; ++h)
      s = c[h], f.push(X0([
        u[0] * 0.9486832980505138 + s[0] * 0.31622776601683794,
        u[1] * 0.9486832980505138 + s[1] * 0.31622776601683794,
        u[2] * 0.9486832980505138 + s[2] * 0.31622776601683794
      ]), X0([
        s[0] * 0.9486832980505138 + u[0] * 0.31622776601683794,
        s[1] * 0.9486832980505138 + u[1] * 0.31622776601683794,
        s[2] * 0.9486832980505138 + u[2] * 0.31622776601683794
      ])), u = s;
    return f;
  }), e = [], r = [-1, 0, 0, 1, 0, 1, 4, 5];
  t.forEach(function(a, c) {
    for (var l = qr[c], u = l.length, s = e[c] = [], f = 0; f < u; ++f)
      t.push([
        l[f],
        a[(f * 2 + 2) % (2 * u)],
        a[(f * 2 + 1) % (2 * u)]
      ]), r.push(c), s.push(Mp(
        Ri(a[(f * 2 + 2) % (2 * u)]),
        Ri(a[(f * 2 + 1) % (2 * u)])
      ));
  });
  var i = t.map(function(a) {
    return {
      project: n(a),
      face: a
    };
  });
  r.forEach(function(a, c) {
    var l = i[a];
    l && (l.children || (l.children = [])).push(i[c]);
  });
  function o(a, c) {
    var l = k(c), u = [l * k(a), l * b(a), b(c)], s = a < -P / 2 ? c < 0 ? 6 : 4 : a < 0 ? c < 0 ? 2 : 0 : a < P / 2 ? c < 0 ? 3 : 1 : c < 0 ? 7 : 5, f = e[s];
    return i[xi(f[0], u) < 0 ? 8 + 3 * s : xi(f[1], u) < 0 ? 8 + 3 * s + 1 : xi(f[2], u) < 0 ? 8 + 3 * s + 2 : s];
  }
  return Kr(i[0], o).angle(-30).scale(110.625).center([0, 45]);
}
function xi(n, t) {
  for (var e = 0, r = n.length, i = 0; e < r; ++e) i += n[e] * t[e];
  return i;
}
function Mp(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
function X0(n) {
  return [
    Q(n[1], n[0]) * K,
    H(ot(-1, xn(1, n[2]))) * K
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
function mp(n) {
  if ((e = n.length) < 4) return !1;
  for (var t = 0, e, r = n[e - 1][1] * n[0][0] - n[e - 1][0] * n[0][1]; ++t < e; ) r += n[t - 1][1] * n[t][0] - n[t - 1][0] * n[t][1];
  return r <= 0;
}
function Sp(n, t) {
  for (var e = t[0], r = t[1], i = !1, o = 0, a = n.length, c = a - 1; o < a; c = o++) {
    var l = n[o], u = l[0], s = l[1], f = n[c], h = f[0], g = f[1];
    s > r ^ g > r && e < (h - u) * (r - s) / (g - s) + u && (i = !i);
  }
  return i;
}
function bp(n, t) {
  var e = t.stream, r;
  if (!e) throw new Error("invalid projection");
  switch (n && n.type) {
    case "Feature":
      r = xu;
      break;
    case "FeatureCollection":
      r = kp;
      break;
    default:
      r = da;
      break;
  }
  return r(n, e);
}
function kp(n, t) {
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
    geometry: da(n.geometry, t)
  };
}
function Pp(n, t) {
  return {
    type: "GeometryCollection",
    geometries: n.geometries.map(function(e) {
      return da(e, t);
    })
  };
}
function da(n, t) {
  if (!n) return null;
  if (n.type === "GeometryCollection") return Pp(n, t);
  var e;
  switch (n.type) {
    case "Point":
      e = Y0;
      break;
    case "MultiPoint":
      e = Y0;
      break;
    case "LineString":
      e = Z0;
      break;
    case "MultiLineString":
      e = Z0;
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
  return Tn(n, t(e)), e.result();
}
var yn = [], Vn = [], Y0 = {
  point: function(n, t) {
    yn.push([n, t]);
  },
  result: function() {
    var n = yn.length ? yn.length < 2 ? { type: "Point", coordinates: yn[0] } : { type: "MultiPoint", coordinates: yn } : null;
    return yn = [], n;
  }
}, Z0 = {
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
      mp(e) ? n.push([e]) : t.push(e);
    }), t.forEach(function(e) {
      var r = e[0];
      n.some(function(i) {
        if (Sp(i[0], r))
          return i.push(e), !0;
      }) || n.push([e]);
    }), Vn = [], n.length ? n.length > 1 ? { type: "MultiPolygon", coordinates: n } : { type: "Polygon", coordinates: n[0] } : null;
  }
};
function pa(n) {
  var t = n(F, 0)[0] - n(-F, 0)[0];
  function e(r, i) {
    var o = L(r) < F, a = n(o ? r : r > 0 ? r - P : r + P, i), c = (a[0] - a[1]) * Fn, l = (a[0] + a[1]) * Fn;
    if (o) return [c, l];
    var u = t * Fn, s = c > 0 ^ l > 0 ? -1 : 1;
    return [s * c - B(l) * u, s * l - B(c) * u];
  }
  return n.invert && (e.invert = function(r, i) {
    var o = (r + i) * Fn, a = (i - r) * Fn, c = L(o) < 0.5 * t && L(a) < 0.5 * t;
    if (!c) {
      var l = t * Fn, u = o > 0 ^ a > 0 ? -1 : 1, s = -u * r + (a > 0 ? 1 : -1) * l, f = -u * i + (o > 0 ? 1 : -1) * l;
      o = (-s - f) * Fn, a = (s - f) * Fn;
    }
    var h = n.invert(o, a);
    return c || (h[0] += o > 0 ? P : -P), h;
  }), C(e).rotate([-90, -90, 45]).clipAngle(180 - 1e-3);
}
function Ep() {
  return pa(Xr).scale(176.423);
}
function Ru() {
  return pa(Yr).scale(111.48);
}
function xp(n, t) {
  if (!(0 <= (t = +t) && t <= 20)) throw new Error("invalid digits");
  function e(u) {
    var s = u.length, f = 2, h = new Array(s);
    for (h[0] = +u[0].toFixed(t), h[1] = +u[1].toFixed(t); f < s; ) h[f] = u[f], ++f;
    return h;
  }
  function r(u) {
    return u.map(e);
  }
  function i(u) {
    for (var s = e(u[0]), f = [s], h = 1; h < u.length; h++) {
      var g = e(u[h]);
      (g.length > 2 || g[0] != s[0] || g[1] != s[1]) && (f.push(g), s = g);
    }
    return f.length === 1 && u.length > 1 && f.push(e(u[u.length - 1])), f;
  }
  function o(u) {
    return u.map(i);
  }
  function a(u) {
    if (u == null) return u;
    var s;
    switch (u.type) {
      case "GeometryCollection":
        s = { type: "GeometryCollection", geometries: u.geometries.map(a) };
        break;
      case "Point":
        s = { type: "Point", coordinates: e(u.coordinates) };
        break;
      case "MultiPoint":
        s = { type: u.type, coordinates: r(u.coordinates) };
        break;
      case "LineString":
        s = { type: u.type, coordinates: i(u.coordinates) };
        break;
      case "MultiLineString":
      case "Polygon":
        s = { type: u.type, coordinates: o(u.coordinates) };
        break;
      case "MultiPolygon":
        s = { type: "MultiPolygon", coordinates: u.coordinates.map(o) };
        break;
      default:
        return u;
    }
    return u.bbox != null && (s.bbox = u.bbox), s;
  }
  function c(u) {
    var s = { type: "Feature", properties: u.properties, geometry: a(u.geometry) };
    return u.id != null && (s.id = u.id), u.bbox != null && (s.bbox = u.bbox), s;
  }
  if (n != null) switch (n.type) {
    case "Feature":
      return c(n);
    case "FeatureCollection": {
      var l = { type: "FeatureCollection", features: n.features.map(c) };
      return n.bbox != null && (l.bbox = n.bbox), l;
    }
    default:
      return a(n);
  }
  return n;
}
function Au(n) {
  var t = b(n);
  function e(r, i) {
    var o = t ? X(r * t / 2) / t : r / 2;
    if (!i) return [2 * o, -n];
    var a = 2 * un(o * b(i)), c = 1 / X(i);
    return [
      b(a) * c,
      i + (1 - k(a)) * c - n
    ];
  }
  return e.invert = function(r, i) {
    if (L(i += n) < $) return [t ? 2 * un(t * r / 2) / t : r, 0];
    var o = r * r + i * i, a = 0, c = 10, l;
    do {
      var u = X(a), s = 1 / k(a), f = o - 2 * i * a + a * a;
      a -= l = (u * f + 2 * (a - i)) / (2 + f * s * s + 2 * (a - i) * u);
    } while (L(l) > $ && --c > 0);
    var h = r * (u = X(a)), g = X(L(i) < L(a + 1 / u) ? H(h) * 0.5 : pn(h) * 0.5 + P / 4) / b(a);
    return [
      t ? 2 * un(t * g) / t : 2 * g,
      a
    ];
  }, e;
}
function Rp() {
  return Vt(Au).scale(131.215);
}
var $n = [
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
$n.forEach(function(n) {
  n[1] *= 1.593415793900743;
});
function va(n, t) {
  var e = xn(18, L(t) * 36 / P), r = Ot(e), i = e - r, o = (f = $n[r])[0], a = f[1], c = (f = $n[++r])[0], l = f[1], u = (f = $n[xn(19, ++r)])[0], s = f[1], f;
  return [
    n * (c + i * (u - o) / 2 + i * i * (u - 2 * c + o) / 2),
    B(t) * (l + i * (s - a) / 2 + i * i * (s - 2 * l + a) / 2)
  ];
}
va.invert = function(n, t) {
  var e = t * 90, r = xn(18, L(e / 5)), i = ot(0, Ot(r));
  do {
    var o = $n[i][1], a = $n[i + 1][1], c = $n[xn(19, i + 2)][1], l = c - o, u = c - 2 * a + o, s = 2 * (L(t) - a) / l, f = u / l, h = s * (1 - f * s * (1 - 2 * f * s));
    if (h >= 0 || i === 1) {
      e = (t >= 0 ? 5 : -5) * (h + r);
      var g = 50, d;
      do
        r = xn(18, L(e) / 5), i = Ot(r), h = r - i, o = $n[i][1], a = $n[i + 1][1], c = $n[xn(19, i + 2)][1], e -= (d = B(t) * (a + h * (c - o) / 2 + h * h * (c - 2 * a + o) / 2) - t) * K;
      while (L(d) > Lt && --g > 0);
      break;
    }
  } while (--i >= 0);
  var p = $n[i][0], w = $n[i + 1][0], E = $n[xn(19, i + 2)][0];
  return [
    n / (w + h * (E - p) / 2 + h * h * (E - 2 * w + p) / 2),
    e * Y
  ];
};
function Ap() {
  return C(va).scale(152.63);
}
function Lp(n) {
  function t(e, r) {
    var i = k(r), o = (n - 1) / (n - i * k(e));
    return [
      o * i * b(e),
      o * b(r)
    ];
  }
  return t.invert = function(e, r) {
    var i = e * e + r * r, o = A(i), a = (n - A(1 - i * (n + 1) / (n - 1))) / ((n - 1) / o + o / (n - 1));
    return [
      Q(e * a, o * A(1 - a * a)),
      o ? H(r * a / o) : 0
    ];
  }, t;
}
function Lu(n, t) {
  var e = Lp(n);
  if (!t) return e;
  var r = k(t), i = b(t);
  function o(a, c) {
    var l = e(a, c), u = l[1], s = u * i / (n - 1) + r;
    return [
      l[0] * r / s,
      u / s
    ];
  }
  return o.invert = function(a, c) {
    var l = (n - 1) / (n - 1 - c * i);
    return e.invert(l * a, l * c * r);
  }, o;
}
function zp() {
  var n = 2, t = 0, e = gn(Lu), r = e(n, t);
  return r.distance = function(i) {
    return arguments.length ? e(n = +i, t) : n;
  }, r.tilt = function(i) {
    return arguments.length ? e(n, t = i * Y) : t * K;
  }, r.scale(432.147).clipAngle(pn(1 / n) * K - 1e-6);
}
var ni = 1e-4, Q0 = 1e4, wa = -180, lo = wa + ni, zu = 180, uo = zu - ni, ya = -90, so = ya + ni, Ma = 90, fo = Ma - ni;
function Tp(n) {
  return n.length > 0;
}
function Np(n) {
  return Math.floor(n * Q0) / Q0;
}
function J0(n) {
  return n === ya || n === Ma ? [0, n] : [wa, Np(n)];
}
function ma(n) {
  var t = n[0], e = n[1], r = !1;
  return t <= lo ? (t = wa, r = !0) : t >= uo && (t = zu, r = !0), e <= so ? (e = ya, r = !0) : e >= fo && (e = Ma, r = !0), r ? [t, e] : n;
}
function K0(n) {
  return n.map(ma);
}
function nc(n, t, e) {
  for (var r = 0, i = n.length; r < i; ++r) {
    var o = n[r].slice();
    e.push({ index: -1, polygon: t, ring: o });
    for (var a = 0, c = o.length; a < c; ++a) {
      var l = o[a], u = l[0], s = l[1];
      if (u <= lo || u >= uo || s <= so || s >= fo) {
        o[a] = ma(l);
        for (var f = a + 1; f < c; ++f) {
          var h = o[f], g = h[0], d = h[1];
          if (g > lo && g < uo && d > so && d < fo) break;
        }
        if (f === a + 1) continue;
        if (a) {
          var p = { index: -1, polygon: t, ring: o.slice(0, a + 1) };
          p.ring[p.ring.length - 1] = J0(s), e[e.length - 1] = p;
        } else e.pop();
        if (f >= c) break;
        e.push({ index: -1, polygon: t, ring: o = o.slice(f - 1) }), o[0] = J0(o[0][1]), a = -1, c = o.length;
      }
    }
  }
}
function tc(n) {
  var t, e = n.length, r = {}, i = {}, o, a, c, l, u;
  for (t = 0; t < e; ++t) {
    if (o = n[t], a = o.ring[0], l = o.ring[o.ring.length - 1], a[0] === l[0] && a[1] === l[1]) {
      o.polygon.push(o.ring), n[t] = null;
      continue;
    }
    o.index = t, r[a] = i[l] = o;
  }
  for (t = 0; t < e; ++t)
    if (o = n[t], o) {
      if (a = o.ring[0], l = o.ring[o.ring.length - 1], c = i[a], u = r[l], delete r[a], delete i[l], a[0] === l[0] && a[1] === l[1]) {
        o.polygon.push(o.ring);
        continue;
      }
      c ? (delete i[a], delete r[c.ring[0]], c.ring.pop(), n[c.index] = null, o = { index: -1, polygon: c.polygon, ring: c.ring.concat(o.ring) }, c === u ? o.polygon.push(o.ring) : (o.index = e++, n.push(r[o.ring[0]] = i[o.ring[o.ring.length - 1]] = o))) : u ? (delete r[l], delete i[u.ring[u.ring.length - 1]], o.ring.pop(), o = { index: e++, polygon: u.polygon, ring: o.ring.concat(u.ring) }, n[u.index] = null, n.push(r[o.ring[0]] = i[o.ring[o.ring.length - 1]] = o)) : (o.ring.push(o.ring[0]), o.polygon.push(o.ring));
    }
}
function ec(n) {
  var t = { type: "Feature", geometry: Sa(n.geometry) };
  return n.id != null && (t.id = n.id), n.bbox != null && (t.bbox = n.bbox), n.properties != null && (t.properties = n.properties), t;
}
function Sa(n) {
  if (n == null) return n;
  var t, e, r, i;
  switch (n.type) {
    case "GeometryCollection":
      t = { type: "GeometryCollection", geometries: n.geometries.map(Sa) };
      break;
    case "Point":
      t = { type: "Point", coordinates: ma(n.coordinates) };
      break;
    case "MultiPoint":
    case "LineString":
      t = { type: n.type, coordinates: K0(n.coordinates) };
      break;
    case "MultiLineString":
      t = { type: "MultiLineString", coordinates: n.coordinates.map(K0) };
      break;
    case "Polygon": {
      var o = [];
      nc(n.coordinates, o, e = []), tc(e), t = { type: "Polygon", coordinates: o };
      break;
    }
    case "MultiPolygon": {
      e = [], r = -1, i = n.coordinates.length;
      for (var a = new Array(i); ++r < i; ) nc(n.coordinates[r], a[r] = [], e);
      tc(e), t = { type: "MultiPolygon", coordinates: a.filter(Tp) };
      break;
    }
    default:
      return n;
  }
  return n.bbox != null && (t.bbox = n.bbox), t;
}
function $p(n) {
  if (n == null) return n;
  switch (n.type) {
    case "Feature":
      return ec(n);
    case "FeatureCollection": {
      var t = { type: "FeatureCollection", features: n.features.map(ec) };
      return n.bbox != null && (t.bbox = n.bbox), t;
    }
    default:
      return Sa(n);
  }
}
function ba(n, t) {
  var e = X(t / 2), r = b(Nn * e);
  return [
    n * (0.74482 - 0.34588 * r * r),
    1.70711 * e
  ];
}
ba.invert = function(n, t) {
  var e = t / 1.70711, r = b(Nn * e);
  return [
    n / (0.74482 - 0.34588 * r * r),
    2 * un(e)
  ];
};
function Ip() {
  return C(ba).scale(146.153);
}
function Tu(n, t, e) {
  var r = de(t, e), i = r(0.5), o = _t([-i[0], -i[1]])(t), a = r.distance / 2, c = -H(b(o[1] * Y) / b(a)), l = [-i[0], -i[1], -(o[0] > 0 ? P - c : c) * K], u = C(n(a)).rotate(l), s = _t(l), f = u.center;
  return delete u.rotate, u.center = function(h) {
    return arguments.length ? f(s(h)) : s.invert(f());
  }, u.clipAngle(90);
}
function Nu(n) {
  var t = k(n);
  function e(r, i) {
    var o = Me(r, i);
    return o[0] *= t, o;
  }
  return e.invert = function(r, i) {
    return Me.invert(r / t, i);
  }, e;
}
function Dp() {
  return $u([-158, 21.5], [-77, 39]).clipAngle(60).scale(400);
}
function $u(n, t) {
  return Tu(Nu, n, t);
}
function Iu(n) {
  if (!(n *= 2)) return vt;
  var t = -n / 2, e = -t, r = n * n, i = X(e), o = 0.5 / b(e);
  function a(c, l) {
    var u = pn(k(l) * k(c - t)), s = pn(k(l) * k(c - e)), f = l < 0 ? -1 : 1;
    return u *= u, s *= s, [
      (u - s) / (2 * n),
      f * A(4 * r * s - (r - u + s) * (r - u + s)) / (2 * n)
    ];
  }
  return a.invert = function(c, l) {
    var u = l * l, s = k(A(u + (h = c + t) * h)), f = k(A(u + (h = c + e) * h)), h, g;
    return [
      Q(g = s - f, h = (s + f) * i),
      (l < 0 ? -1 : 1) * pn(A(h * h + g * g) * o)
    ];
  }, a;
}
function Fp() {
  return ka([-158, 21.5], [-77, 39]).clipAngle(130).scale(122.571);
}
function ka(n, t) {
  return Tu(Iu, n, t);
}
function Pa(n, t) {
  if (L(t) < $) return [n, 0];
  var e = L(t / F), r = H(e);
  if (L(n) < $ || L(L(t) - F) < $) return [0, B(t) * P * X(r / 2)];
  var i = k(r), o = L(P / n - n / P) / 2, a = o * o, c = i / (e + i - 1), l = c * (2 / e - 1), u = l * l, s = u + a, f = c - u, h = a + c;
  return [
    B(n) * P * (o * f + A(a * f * f - s * (c * c - u))) / s,
    B(t) * P * (l * h - o * A((a + 1) * s - h * h)) / s
  ];
}
Pa.invert = function(n, t) {
  if (L(t) < $) return [n, 0];
  if (L(n) < $) return [0, F * b(2 * un(t / P))];
  var e = (n /= P) * n, r = (t /= P) * t, i = e + r, o = i * i, a = -L(t) * (1 + i), c = a - 2 * r + e, l = -2 * a + 1 + 2 * r + o, u = r / l + (2 * c * c * c / (l * l * l) - 9 * a * c / (l * l)) / 27, s = (a - c * c / (3 * l)) / l, f = 2 * A(-s / 3), h = pn(3 * u / (s * f)) / 3;
  return [
    P * (i - 1 + A(1 + 2 * (e - r) + o)) / (2 * n),
    B(t) * P * (-f * k(h + P / 3) - c / (3 * l))
  ];
};
function Cp() {
  return C(Pa).scale(79.4183);
}
function Ea(n, t) {
  if (L(t) < $) return [n, 0];
  var e = L(t / F), r = H(e);
  if (L(n) < $ || L(L(t) - F) < $) return [0, B(t) * P * X(r / 2)];
  var i = k(r), o = L(P / n - n / P) / 2, a = o * o, c = i * (A(1 + a) - o * i) / (1 + a * e * e);
  return [
    B(n) * P * c,
    B(t) * P * A(1 - c * (2 * o + c))
  ];
}
Ea.invert = function(n, t) {
  if (!n) return [0, F * b(2 * un(t / P))];
  var e = L(n / P), r = (1 - e * e - (t /= P) * t) / (2 * e), i = r * r, o = A(i + 1);
  return [
    B(n) * P * (o - r),
    B(t) * F * b(2 * Q(A((1 - 2 * r * e) * (r + o) - e), A(o + r + e)))
  ];
};
function _p() {
  return C(Ea).scale(79.4183);
}
function xa(n, t) {
  if (L(t) < $) return [n, 0];
  var e = t / F, r = H(e);
  if (L(n) < $ || L(L(t) - F) < $) return [0, P * X(r / 2)];
  var i = (P / n - n / P) / 2, o = e / (1 + k(r));
  return [
    P * (B(n) * A(i * i + 1 - o * o) - i),
    P * o
  ];
}
xa.invert = function(n, t) {
  if (!t) return [n, 0];
  var e = t / P, r = (P * P * (1 - e * e) - n * n) / (2 * P * n);
  return [
    n ? P * (B(n) * A(r * r + 1) - r) : 0,
    F * b(2 * un(e))
  ];
};
function qp() {
  return C(xa).scale(79.4183);
}
function Ra(n, t) {
  if (!t) return [n, 0];
  var e = L(t);
  if (!n || e === F) return [0, t];
  var r = e / F, i = r * r, o = (8 * r - i * (i + 2) - 5) / (2 * i * (r - 1)), a = o * o, c = r * o, l = i + a + 2 * c, u = r + 3 * o, s = n / F, f = s + 1 / s, h = B(L(n) - F) * A(f * f - 4), g = h * h, d = l * (i + a * g - 1) + (1 - i) * (i * (u * u + 4 * a) + 12 * c * a + 4 * a * a), p = (h * (l + a - 1) + 2 * A(d)) / (4 * l + g);
  return [
    B(n) * F * p,
    B(t) * F * A(1 + h * L(p) - p * p)
  ];
}
Ra.invert = function(n, t) {
  var e;
  if (!n || !t) return [n, t];
  var r = B(t);
  t = L(t) / P;
  var i = B(n) * n / F, o = (i * i - 1 + 4 * t * t) / L(i), a = o * o, c = t * (2 - (t > 0.5 ? xn(t, L(n)) : 0)), l = n * n + t * t, u = 50;
  do {
    var s = c * c, f = (8 * c - s * (s + 2) - 5) / (2 * s * (c - 1)), h = (3 * c - s * c - 10) / (2 * s * c), g = f * f, d = c * f, p = c + f, w = p * p, E = c + 3 * f, x = w * (s + g * a - 1) + (1 - s) * (s * (E * E + 4 * g) + g * (12 * d + 4 * g)), m = -2 * p * (4 * d * g + (1 - 4 * s + 3 * s * s) * (1 + h) + g * (-6 + 14 * s - a + (-8 + 8 * s - 2 * a) * h) + d * (-8 + 12 * s + (-10 + 10 * s - a) * h)), S = A(x), R = o * (w + g - 1) + 2 * S - i * (4 * w + a), v = o * (2 * f * h + 2 * p * (1 + h)) + m / S - 8 * p * (o * (-1 + g + w) + 2 * S) * (1 + h) / (a + 4 * w);
    c -= e = R / v;
  } while (e * l * l > $ && --u > 0);
  return [
    B(n) * (A(o * o + 4) + o) * P / 4,
    r * F * c
  ];
};
function Gp() {
  return C(Ra).scale(127.16);
}
function Op(n, t, e, r, i) {
  function o(a, c) {
    var l = e * b(r * c), u = A(1 - l * l), s = A(2 / (1 + u * k(a *= i)));
    return [
      n * u * s * b(a),
      t * l * s
    ];
  }
  return o.invert = function(a, c) {
    var l = a / n, u = c / t, s = A(l * l + u * u), f = 2 * H(s / 2);
    return [
      Q(a * X(f), n * s) / i,
      s && H(c * b(f) / (t * e * s)) / r
    ];
  }, o;
}
function Du(n, t, e, r) {
  var i = P / 3;
  n = ot(n, $), t = ot(t, $), n = xn(n, F), t = xn(t, P - $), e = ot(e, 0), e = xn(e, 100 - $), r = ot(r, $);
  var o = e / 100 + 1, a = r / 100, c = pn(o * k(i)) / i, l = b(n) / b(c * F), u = t / P, s = A(a * b(n / 2) / b(t / 2)), f = s / A(u * l * c), h = 1 / (s * A(u * l * c));
  return Op(f, h, l, c, u);
}
function Fu() {
  var n = 65 * Y, t = 60 * Y, e = 20, r = 200, i = gn(Du), o = i(n, t, e, r);
  return o.poleline = function(a) {
    return arguments.length ? i(n = +a * Y, t, e, r) : n * K;
  }, o.parallels = function(a) {
    return arguments.length ? i(n, t = +a * Y, e, r) : t * K;
  }, o.inflation = function(a) {
    return arguments.length ? i(n, t, e = +a, r) : e;
  }, o.ratio = function(a) {
    return arguments.length ? i(n, t, e, r = +a) : r;
  }, o.scale(163.775);
}
function Hp() {
  return Fu().poleline(65).parallels(60).inflation(0).ratio(200).scale(172.633);
}
var Cu = 4 * P + 3 * A(3), rc = 2 * A(2 * P * A(3) / Cu), _u = Co(rc * A(3) / P, rc, Cu / 6);
function jp() {
  return C(_u).scale(176.84);
}
function Aa(n, t) {
  return [n * A(1 - 3 * t * t / (P * P)), t];
}
Aa.invert = function(n, t) {
  return [n / A(1 - 3 * t * t / (P * P)), t];
};
function Wp() {
  return C(Aa).scale(152.63);
}
function La(n, t) {
  var e = k(t), r = k(n) * e, i = 1 - r, o = k(n = Q(b(n) * e, -b(t))), a = b(n);
  return e = A(1 - r * r), [
    a * e - o * i,
    -o * e - a * i
  ];
}
La.invert = function(n, t) {
  var e = (n * n + t * t) / -2, r = A(-e * (2 + e)), i = t * e + n * r, o = n * e - t * r, a = A(o * o + i * i);
  return [
    Q(r * i, a * (1 + e)),
    a ? -H(r * o / a) : 0
  ];
};
function Vp() {
  return C(La).rotate([0, -90, 45]).scale(124.75).clipAngle(180 - 1e-3);
}
function za(n, t) {
  var e = jr(n, t);
  return [
    (e[0] + n / F) / 2,
    (e[1] + t) / 2
  ];
}
za.invert = function(n, t) {
  var e = n, r = t, i = 25;
  do {
    var o = k(r), a = b(r), c = b(2 * r), l = a * a, u = o * o, s = b(e), f = k(e / 2), h = b(e / 2), g = h * h, d = 1 - u * f * f, p = d ? pn(o * f) * A(w = 1 / d) : w = 0, w, E = 0.5 * (2 * p * o * h + e / F) - n, x = 0.5 * (p * a + r) - t, m = 0.5 * w * (u * g + p * o * f * l) + 0.5 / F, S = w * (s * c / 4 - p * a * h), R = 0.125 * w * (c * h - p * a * u * s), v = 0.5 * w * (l * f + p * g * o) + 0.5, M = S * R - v * m, T = (x * S - E * v) / M, I = (E * R - x * m) / M;
    e -= T, r -= I;
  } while ((L(T) > $ || L(I) > $) && --i > 0);
  return [e, r];
};
function Up() {
  return C(za).scale(158.837);
}
const Bp = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAiry: gd,
  geoAiryRaw: Bl,
  geoAitoff: dd,
  geoAitoffRaw: jr,
  geoArmadillo: pd,
  geoArmadilloRaw: Xl,
  geoAugust: vd,
  geoAugustRaw: Wr,
  geoBaker: yd,
  geoBakerRaw: Do,
  geoBerghaus: Md,
  geoBerghausRaw: Yl,
  geoBertin1953: Sd,
  geoBertin1953Raw: Ql,
  geoBoggs: kd,
  geoBoggsRaw: Ur,
  geoBonne: Ed,
  geoBonneRaw: nu,
  geoBottomley: xd,
  geoBottomleyRaw: tu,
  geoBromley: Rd,
  geoBromleyRaw: eu,
  geoChamberlin: iu,
  geoChamberlinAfrica: Ld,
  geoChamberlinRaw: ru,
  geoCollignon: zd,
  geoCollignonRaw: Xn,
  geoCraig: Td,
  geoCraigRaw: ou,
  geoCraster: Nd,
  geoCrasterRaw: _o,
  geoCylindricalEqualArea: $d,
  geoCylindricalEqualAreaRaw: qo,
  geoCylindricalStereographic: Id,
  geoCylindricalStereographicRaw: au,
  geoEckert1: Dd,
  geoEckert1Raw: Go,
  geoEckert2: Fd,
  geoEckert2Raw: Oo,
  geoEckert3: Cd,
  geoEckert3Raw: Ho,
  geoEckert4: _d,
  geoEckert4Raw: jo,
  geoEckert5: qd,
  geoEckert5Raw: Wo,
  geoEckert6: Gd,
  geoEckert6Raw: Vo,
  geoEisenlohr: Od,
  geoEisenlohrRaw: Uo,
  geoFahey: Hd,
  geoFaheyRaw: Bo,
  geoFoucaut: jd,
  geoFoucautRaw: Xo,
  geoFoucautSinusoidal: Wd,
  geoFoucautSinusoidalRaw: cu,
  geoGilbert: Vd,
  geoGingery: Ud,
  geoGingeryRaw: lu,
  geoGinzburg4: Bd,
  geoGinzburg4Raw: uu,
  geoGinzburg5: Xd,
  geoGinzburg5Raw: su,
  geoGinzburg6: Yd,
  geoGinzburg6Raw: fu,
  geoGinzburg8: Zd,
  geoGinzburg8Raw: Yo,
  geoGinzburg9: Qd,
  geoGinzburg9Raw: hu,
  geoGringorten: n3,
  geoGringortenQuincuncial: Ep,
  geoGringortenRaw: Xr,
  geoGuyou: o3,
  geoGuyouRaw: Yr,
  geoHammer: md,
  geoHammerRaw: Vr,
  geoHammerRetroazimuthal: a3,
  geoHammerRetroazimuthalRaw: du,
  geoHealpix: h3,
  geoHealpixRaw: pu,
  geoHill: g3,
  geoHillRaw: vu,
  geoHomolosine: p3,
  geoHomolosineRaw: Jr,
  geoHufnagel: v3,
  geoHufnagelRaw: wu,
  geoHyperelliptical: y3,
  geoHyperellipticalRaw: yu,
  geoInterrupt: Mt,
  geoInterruptedBoggs: b3,
  geoInterruptedHomolosine: P3,
  geoInterruptedMollweide: x3,
  geoInterruptedMollweideHemispheres: A3,
  geoInterruptedQuarticAuthalic: ep,
  geoInterruptedSinuMollweide: z3,
  geoInterruptedSinusoidal: N3,
  geoKavrayskiy7: $3,
  geoKavrayskiy7Raw: Qo,
  geoLagrange: I3,
  geoLagrangeRaw: Mu,
  geoLarrivee: D3,
  geoLarriveeRaw: Jo,
  geoLaskowski: F3,
  geoLaskowskiRaw: Ko,
  geoLittrow: C3,
  geoLittrowRaw: na,
  geoLoximuthal: _3,
  geoLoximuthalRaw: mu,
  geoMiller: q3,
  geoMillerRaw: ta,
  geoModifiedStereographic: Ut,
  geoModifiedStereographicAlaska: V3,
  geoModifiedStereographicGs48: U3,
  geoModifiedStereographicGs50: B3,
  geoModifiedStereographicLee: Y3,
  geoModifiedStereographicMiller: X3,
  geoModifiedStereographicRaw: Su,
  geoMollweide: bd,
  geoMollweideRaw: yt,
  geoMtFlatPolarParabolic: Z3,
  geoMtFlatPolarParabolicRaw: ea,
  geoMtFlatPolarQuartic: Q3,
  geoMtFlatPolarQuarticRaw: ra,
  geoMtFlatPolarSinusoidal: J3,
  geoMtFlatPolarSinusoidalRaw: ia,
  geoNaturalEarth2: K3,
  geoNaturalEarth2Raw: oa,
  geoNellHammer: np,
  geoNellHammerRaw: aa,
  geoNicolosi: rp,
  geoNicolosiRaw: ca,
  geoPatterson: lp,
  geoPattersonRaw: ha,
  geoPeirceQuincuncial: Ru,
  geoPolyconic: up,
  geoPolyconicRaw: ga,
  geoPolyhedral: Kr,
  geoPolyhedralButterfly: vp,
  geoPolyhedralCollignon: wp,
  geoPolyhedralWaterman: yp,
  geoProject: bp,
  geoQuantize: xp,
  geoQuincuncial: pa,
  geoRectangularPolyconic: Rp,
  geoRectangularPolyconicRaw: Au,
  geoRobinson: Ap,
  geoRobinsonRaw: va,
  geoSatellite: zp,
  geoSatelliteRaw: Lu,
  geoSinuMollweide: d3,
  geoSinuMollweideRaw: Qr,
  geoSinusoidal: Pd,
  geoSinusoidalRaw: lt,
  geoStitch: $p,
  geoTimes: Ip,
  geoTimesRaw: ba,
  geoTwoPointAzimuthal: $u,
  geoTwoPointAzimuthalRaw: Nu,
  geoTwoPointAzimuthalUsa: Dp,
  geoTwoPointEquidistant: ka,
  geoTwoPointEquidistantRaw: Iu,
  geoTwoPointEquidistantUsa: Fp,
  geoVanDerGrinten: Cp,
  geoVanDerGrinten2: _p,
  geoVanDerGrinten2Raw: Ea,
  geoVanDerGrinten3: qp,
  geoVanDerGrinten3Raw: xa,
  geoVanDerGrinten4: Gp,
  geoVanDerGrinten4Raw: Ra,
  geoVanDerGrintenRaw: Pa,
  geoWagner: Fu,
  geoWagner4: jp,
  geoWagner4Raw: _u,
  geoWagner6: Wp,
  geoWagner6Raw: Aa,
  geoWagner7: Hp,
  geoWagnerRaw: Du,
  geoWiechel: Vp,
  geoWiechelRaw: La,
  geoWinkel3: Up,
  geoWinkel3Raw: za
}, Symbol.toStringTag, { value: "Module" })), le = Math.PI / 180, ue = 180 / Math.PI, Li = /* @__PURE__ */ new WeakMap();
function Xp(n) {
  return Li.has(n) || Li.set(n, {}), Li.get(n);
}
function zi(n) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    n.redraw();
    return;
  }
  n.redrawFrameId !== null && n.redrawFrameId !== void 0 || (n.redrawFrameId = window.requestAnimationFrame(() => {
    n.redrawFrameId = null, n.redraw();
  }));
}
function Yp(n) {
  n.tweenFrameId !== null && n.tweenFrameId !== void 0 && (window.cancelAnimationFrame(n.tweenFrameId), n.tweenFrameId = null);
}
function qu(n, t, e) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    e(1);
    return;
  }
  if (Yp(n), !t || t <= 0) {
    e(1);
    return;
  }
  const r = performance.now(), i = (o) => {
    const a = Math.min(1, (o - r) / t);
    e(a), a < 1 ? n.tweenFrameId = window.requestAnimationFrame(i) : n.tweenFrameId = null;
  };
  n.tweenFrameId = window.requestAnimationFrame(i);
}
function ic(n) {
  return `geo${n.charAt(0).toUpperCase()}${n.slice(1)}`;
}
function Zp(n) {
  return n === "naturalEarth" ? zl : n === "quincuncial" ? Ru : kh[ic(n)] || Bp[ic(n)];
}
function Qp(n, t, e) {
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
function Jp(n, t) {
  let e;
  if (n === "twoPointEquidistant") {
    const i = (t ?? Math.PI / 2) * ue / 2;
    e = ka([-i, 0], [i, 0]);
  } else {
    const r = Zp(n);
    if (!r)
      throw new Error(`Unsupported projection "${n}" in current d3-geo stack.`);
    e = r();
  }
  return t !== null && Qp(e, n, t), typeof e.reflectX == "function" && e.reflectX(!0), e;
}
function Ti(n, t, e) {
  return Math.min(Math.max(n, t), e);
}
function oc(n, t) {
  const e = t.getBoundingClientRect();
  return [n.clientX - e.left, n.clientY - e.top];
}
function Kp(n, t) {
  let e = null, r = null, i = [0, 0], o = null, a = fc(t.rotate()), c = { r: t.rotate(), k: t.scale() }, l = [0, 1 / 0];
  const u = (d) => {
    var p;
    !e || d.button !== 0 || (r = d.pointerId, i = oc(d, e), a = fc(t.rotate()), o = sc(t, i), (p = e.setPointerCapture) == null || p.call(e, d.pointerId), d.preventDefault());
  }, s = (d) => {
    if (!e || r === null || d.pointerId !== r)
      return;
    t.scale(c.k);
    const p = oc(d, e), w = e5(o, sc(t, p));
    t.rotate(c.r = r5(a = w ? hc(a, w) : hc(t5(t, i, p), a))), i = p, zi(n);
  }, f = (d) => {
    r === null || d.pointerId !== r || (r = null, zi(n));
  }, h = (d) => {
    if (!e)
      return;
    d.preventDefault();
    const p = Math.pow(2, -d.deltaY * (d.deltaMode ? 25e-4 : 2e-3)), w = Ti(c.k * p, l[0], l[1]);
    w !== c.k && (c.k = w, t.scale(c.k), zi(n));
  }, g = {};
  return g.bind = function(d) {
    return e === d || (g.unbind(), e = d, e.style.touchAction = "none", e.addEventListener("pointerdown", u), e.addEventListener("wheel", h, { passive: !1 }), window.addEventListener("pointermove", s), window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f)), g;
  }, g.unbind = function() {
    return e && (e.removeEventListener("pointerdown", u), e.removeEventListener("wheel", h), window.removeEventListener("pointermove", s), window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), r = null, e = null), g;
  }, g.projection = function(d) {
    return arguments.length ? (t = d, c = { r: t.rotate(), k: t.scale() }, g) : t;
  }, g.scaleExtent = function(d) {
    return !arguments.length || !d ? l.slice() : (l = [d[0], d[1]], c.k = Ti(c.k, l[0], l[1]), t.scale(c.k), g);
  }, g.scale = function(d) {
    return !arguments.length || d === void 0 ? c.k : (c.k = Ti(d, l[0], l[1]), t.scale(c.k), g);
  }, g;
}
function ac(n) {
  var r, i;
  if (n.config.interactive && (!n.geoZoom || !n.parentElement || !n.canvas))
    throw new Error("You must init parentElement and geoZoom first.");
  const t = Xp(n), e = typeof n.parentElement == "string" ? document.querySelector(n.parentElement) : n.parentElement;
  if (n.config.interactive) {
    const o = n.canvas.node();
    if (!o)
      throw new Error("Canvas node is missing.");
    n.geoZoom.bind(o), t.dblclickTarget && t.dblclickHandler && t.dblclickTarget !== e && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0), e instanceof HTMLElement && !t.dblclickHandler && (t.dblclickHandler = (a) => {
      a.preventDefault(), n.zoomBy(1.5625);
    }, t.dblclickTarget = e, e.addEventListener("dblclick", t.dblclickHandler));
  } else
    (i = (r = n.geoZoom) == null ? void 0 : r.unbind) == null || i.call(r), n.canvas.attr("style", "cursor: default!important"), t.dblclickTarget && t.dblclickHandler && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0);
  t.resizeHandler || (t.resizeHandler = ld(() => n5(n), 1e3), window.addEventListener("resize", t.resizeHandler));
}
function cc(n) {
  var t, e;
  if ((e = (t = n.geoZoom) == null ? void 0 : t.unbind) == null || e.call(t), n.projection = Os[n.config.projection], !n.projection)
    throw new Error(`Unsupported projection "${n.config.projection}". Choose one from constants.PROJECTIONS.`);
  n.mapGeoProjection = Jp(n.config.projection, n.projection.arg).rotate([0, 0, 0]), n.map = bl().projection(n.mapGeoProjection).context(n.ctx), n.geoZoom = Kp(n, n.mapGeoProjection);
}
function lc(n) {
  let t = [];
  n.config.follow === "center" && "center" in n.config ? t = or(n.config.center) : n.config.follow === "zenith" && (t = or(n.zenith)), t && n.mapGeoProjection.rotate(t);
}
function Xe(n) {
  const t = document.getElementById(n.config.container);
  if (!t)
    throw new Error(`A parent could not be find with ID ${n.config.container}.`);
  const { height: e, width: r } = t.getBoundingClientRect();
  n.setup.container.w = r, n.setup.container.h = e, n.setup.canvas.w = r + (n.config.background.thickness || 1.5), n.setup.canvas.h = e + (n.config.background.thickness || 1.5), n.setup.canvas.top = n.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), n.setup.canvas.left = 0, n.setup.pixelRatio = window.devicePixelRatio || 1, n.canvas.style("top", n.setup.canvas.top + "px").style("left", n.setup.canvas.left + "px").style("width", n.setup.canvas.w + "px").style("height", n.setup.canvas.h + "px").attr("width", n.setup.canvas.w * n.setup.pixelRatio).attr("height", n.setup.canvas.h * n.setup.pixelRatio), n.ctx.setTransform(n.setup.pixelRatio, 0, 0, n.setup.pixelRatio, 0, 0);
}
function Ye(n) {
  n.setup.scale = (n.projection ? n.projection.scale : 1) * n.setup.container.w / 1024, n.mapGeoProjection.translate([n.setup.canvas.w / 2, n.setup.canvas.h / 2]).scale(n.setup.scale * n.setup.zoom.level).clipAngle(n.projection.clip ? 90 : null), n.geoZoom.scaleExtent([n.setup.scale * 0.5, n.setup.scale * n.setup.zoom.extent]).scale(n.setup.scale * n.setup.zoom.level);
}
function n5(n) {
  Xe(n), Ye(n), n.redraw();
}
function Ni(n) {
  const t = n.config.center || [0, 0, 0], e = n.mapGeoProjection.rotate(), r = n.mapGeoProjection.scale(), i = n.config.orientationfixed, o = o2(xt(t, n.config.center), 2), a = xt([t[2], 0], [n.config.center[2], 0]);
  if (o < Wa && a < Wa || !n.config.animate) {
    const h = or(n.config.center);
    return n.mapGeoProjection.rotate(h), n.redraw(), 0;
  }
  let c = Fs, l = null, u = null, s = null;
  const f = n.projection.scale * n.setup.container.w / 1024;
  return r > f * Ds ? u = po(r, f) : u = () => r, a === 0 ? s = () => e[2] : s = a2(t[2], n.config.center[2]), o > 3.14 && (n.config.center[0] -= 0.01), n.config.orientationfixed = !1, o === 0 ? l = () => n.config.center : l = de(t, n.config.center), c = o !== 0 ? c * o : c * a, qu(n, c, (h) => {
    const g = or(l(h));
    g[2] = s(h);
    const d = h < 0.5 ? u(h) : u(1 - h);
    g[1] = e[1], n.geoZoom.scale(d), n.mapGeoProjection.rotate(g), n.redraw();
  }), n.config.orientationfixed = i, c;
}
function uc(n, t, e) {
  const r = n.geoZoom.scaleExtent(), i = n.mapGeoProjection.scale(), o = Math.min(Math.max(r[0], t), r[1]);
  if (!n.config.animate && !e)
    return n.geoZoom.scale(o), n.redraw(), 0;
  const a = Cs * Math.sqrt(Math.abs(1 - t / i)), c = po(i, o);
  return qu(n, a, (l) => {
    n.geoZoom.scale(c(l)), n.redraw();
  }), a;
}
function t5(n, t, e) {
  const r = n.translate(), i = Math.atan2(t[1] - r[1], t[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(i / 2), 0, 0, Math.sin(i / 2)];
}
function sc(n, t) {
  const e = n.invert(t);
  return e && isFinite(e[0]) && isFinite(e[1]) ? i5(e) : null;
}
function fc(n) {
  const t = 0.5 * n[0] * le, e = 0.5 * n[1] * le, r = 0.5 * n[2] * le, i = Math.sin(t), o = Math.cos(t), a = Math.sin(e), c = Math.cos(e), l = Math.sin(r), u = Math.cos(r);
  return [
    o * c * u + i * a * l,
    i * c * u - o * a * l,
    o * a * u + i * c * l,
    o * c * l - i * a * u
  ];
}
function hc(n, t) {
  const e = n[0], r = n[1], i = n[2], o = n[3], a = t[0], c = t[1], l = t[2], u = t[3];
  return [
    e * a - r * c - i * l - o * u,
    e * c + r * a + i * u - o * l,
    e * l - r * u + i * a + o * c,
    e * u + r * l - i * c + o * a
  ];
}
function e5(n, t) {
  if (!n || !t)
    return;
  const e = o5(n, t), r = Math.sqrt(gc(e, e)), i = 0.5 * Math.acos(Math.max(-1, Math.min(1, gc(n, t)))), o = Math.sin(i) / r;
  return r && [Math.cos(i), e[2] * o, -e[1] * o, e[0] * o];
}
function r5(n) {
  return [
    Math.atan2(2 * (n[0] * n[1] + n[2] * n[3]), 1 - 2 * (n[1] * n[1] + n[2] * n[2])) * ue,
    Math.asin(Math.max(-1, Math.min(1, 2 * (n[0] * n[2] - n[3] * n[1])))) * ue,
    Math.atan2(2 * (n[0] * n[3] + n[1] * n[2]), 1 - 2 * (n[2] * n[2] + n[3] * n[3])) * ue
  ];
}
function i5(n) {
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
function o5(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
const s5 = function(n = {}) {
  const t = r2(n);
  return t.updateConfig = async function(e = {}) {
    t.config = jc(t.config, e), "projection" in e && cc(t), "transform" in e && lc(t), "projection" in e || "transform" in e ? (Ye(t), ac(t), await yi(t), Xe(t)) : await yi(t);
  }, t.setTheme = async function(e) {
    await t.updateConfig({ theme: e }), t.redraw();
  }, t.updateSizes = function() {
    Xe(t), Ye(t);
  }, t.redraw = function() {
    Qh(t), Dl(t), N0(t), t.config.mw.show && Hh(t), t.config.lines.graticule.show && $0(t), Oh(t), t.config.constellations.bounds && jh(t), t.config.constellations.lines && Wh(t), t.config.constellations.names && Vh(t), t.config.stars.show && Uh(t), t.config.dsos.show && Bh(t), t.config.planets.show && Xh(t), t.config.horizon.show && Yh(t), ag(t), cg(t), t.config.daylight.show && Zh(t), zr(t);
  }, t.zoomBy = function(e) {
    !e || e === 1 || uc(t, t.mapGeoProjection.scale() * e);
  }, t.zoomTo = function(e, r = !1) {
    uc(t, e, r);
  }, t.setDate = function(e, r = !1) {
    t.date = e, t.config.follow === "zenith" ? (t.config.center = ar(t.date, t.location, t.config.transform), Ni(t)) : t.redraw();
  }, t.setLocation = function(e, r, i = !1) {
    t.location = e || { latitude: 0, longitude: 0 }, t.date = r || t.date, t.config.follow === "zenith" ? (t.config.center = ar(t.date, t.location, t.config.transform), Ni(t)) : t.redraw();
  }, t.centerCoordinates = function(e, r = !1) {
    t.config.center = c2(e, t.config.transform), Ni(t);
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
    i2(t), cc(t), lc(t), ac(t), Xe(t), Ye(t), Cl(t), Fl(t), N0(t), zr(t), t.config.lines.graticule.show && (_l(t), $0(t)), await yi(t), t.geoZoom.scale(t.mapGeoProjection.scale()), t.mapGeoProjection.scale(t.mapGeoProjection.scale()), t.redraw(), t.ready = !0;
  }, t;
};
export {
  j1 as defaultSkymapTheme,
  W1 as getSkymapThemeConfig,
  li as isSkymapThemeName,
  u5 as skymapThemes,
  s5 as useSkymaps
};
