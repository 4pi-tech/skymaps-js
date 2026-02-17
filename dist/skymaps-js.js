import as from "axios";
import { strFromU8 as cs, decompressSync as ls } from "fflate";
import { DEG2RAD as ht, juliandays as us, coordinates as ss } from "aa-js";
function Ge(n, t) {
  return n == null || t == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function fs(n, t) {
  return n == null || t == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function Dl(n) {
  let t, e, r;
  n.length !== 2 ? (t = Ge, e = (c, u) => Ge(n(c), u), r = (c, u) => n(c) - u) : (t = n === Ge || n === fs ? n : hs, e = n, r = n);
  function i(c, u, l = 0, s = c.length) {
    if (l < s) {
      if (t(u, u) !== 0) return s;
      do {
        const f = l + s >>> 1;
        e(c[f], u) < 0 ? l = f + 1 : s = f;
      } while (l < s);
    }
    return l;
  }
  function o(c, u, l = 0, s = c.length) {
    if (l < s) {
      if (t(u, u) !== 0) return s;
      do {
        const f = l + s >>> 1;
        e(c[f], u) <= 0 ? l = f + 1 : s = f;
      } while (l < s);
    }
    return l;
  }
  function a(c, u, l = 0, s = c.length) {
    const f = i(c, u, l, s - 1);
    return f > l && r(c[f - 1], u) > -r(c[f], u) ? f - 1 : f;
  }
  return { left: i, center: a, right: o };
}
function hs() {
  return 0;
}
function gs(n) {
  return n === null ? NaN : +n;
}
const ds = Dl(Ge), ps = ds.right;
Dl(gs).center;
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
const vs = Math.sqrt(50), ws = Math.sqrt(10), ys = Math.sqrt(2);
function Ye(n, t, e) {
  const r = (t - n) / Math.max(0, e), i = Math.floor(Math.log10(r)), o = r / Math.pow(10, i), a = o >= vs ? 10 : o >= ws ? 5 : o >= ys ? 2 : 1;
  let c, u, l;
  return i < 0 ? (l = Math.pow(10, -i) / a, c = Math.round(n * l), u = Math.round(t * l), c / l < n && ++c, u / l > t && --u, l = -l) : (l = Math.pow(10, i) * a, c = Math.round(n / l), u = Math.round(t / l), c * l < n && ++c, u * l > t && --u), u < c && 0.5 <= e && e < 2 ? Ye(n, t, e * 2) : [c, u, l];
}
function Ms(n, t, e) {
  if (t = +t, n = +n, e = +e, !(e > 0)) return [];
  if (n === t) return [n];
  const r = t < n, [i, o, a] = r ? Ye(t, n, e) : Ye(n, t, e);
  if (!(o >= i)) return [];
  const c = o - i + 1, u = new Array(c);
  if (r)
    if (a < 0) for (let l = 0; l < c; ++l) u[l] = (o - l) / -a;
    else for (let l = 0; l < c; ++l) u[l] = (o - l) * a;
  else if (a < 0) for (let l = 0; l < c; ++l) u[l] = (i + l) / -a;
  else for (let l = 0; l < c; ++l) u[l] = (i + l) * a;
  return u;
}
function Vi(n, t, e) {
  return t = +t, n = +n, e = +e, Ye(n, t, e)[2];
}
function ms(n, t, e) {
  t = +t, n = +n, e = +e;
  const r = t < n, i = r ? Vi(t, n, e) : Vi(n, t, e);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function* Ss(n) {
  for (const t of n)
    yield* t;
}
function xo(n) {
  return Array.from(Ss(n));
}
function dt(n, t, e) {
  n = +n, t = +t, e = (i = arguments.length) < 2 ? (t = n, n = 0, 1) : i < 3 ? 1 : +e;
  for (var r = -1, i = Math.max(0, Math.ceil((t - n) / e)) | 0, o = new Array(i); ++r < i; )
    o[r] = n + r * e;
  return o;
}
function bs(n, t) {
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
function me(n, t, e) {
  n.prototype = t.prototype = e, e.constructor = n;
}
function Cr(n, t) {
  var e = Object.create(n.prototype);
  for (var r in t) e[r] = t[r];
  return e;
}
function At() {
}
var ue = 0.7, Ze = 1 / ue, Nt = "\\s*([+-]?\\d+)\\s*", se = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Yn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", ks = /^#([0-9a-f]{3,8})$/, Ps = new RegExp(`^rgb\\(${Nt},${Nt},${Nt}\\)$`), xs = new RegExp(`^rgb\\(${Yn},${Yn},${Yn}\\)$`), Es = new RegExp(`^rgba\\(${Nt},${Nt},${Nt},${se}\\)$`), Rs = new RegExp(`^rgba\\(${Yn},${Yn},${Yn},${se}\\)$`), As = new RegExp(`^hsl\\(${se},${Yn},${Yn}\\)$`), Ls = new RegExp(`^hsla\\(${se},${Yn},${Yn},${se}\\)$`), ja = {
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
me(At, Eo, {
  copy(n) {
    return Object.assign(new this.constructor(), this, n);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Wa,
  // Deprecated! Use color.formatHex.
  formatHex: Wa,
  formatHex8: zs,
  formatHsl: Ts,
  formatRgb: Va,
  toString: Va
});
function Wa() {
  return this.rgb().formatHex();
}
function zs() {
  return this.rgb().formatHex8();
}
function Ts() {
  return _l(this).formatHsl();
}
function Va() {
  return this.rgb().formatRgb();
}
function Eo(n) {
  var t, e;
  return n = (n + "").trim().toLowerCase(), (t = ks.exec(n)) ? (e = t[1].length, t = parseInt(t[1], 16), e === 6 ? Ua(t) : e === 3 ? new Mn(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : e === 8 ? xe(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : e === 4 ? xe(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = Ps.exec(n)) ? new Mn(t[1], t[2], t[3], 1) : (t = xs.exec(n)) ? new Mn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = Es.exec(n)) ? xe(t[1], t[2], t[3], t[4]) : (t = Rs.exec(n)) ? xe(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = As.exec(n)) ? Ya(t[1], t[2] / 100, t[3] / 100, 1) : (t = Ls.exec(n)) ? Ya(t[1], t[2] / 100, t[3] / 100, t[4]) : ja.hasOwnProperty(n) ? Ua(ja[n]) : n === "transparent" ? new Mn(NaN, NaN, NaN, 0) : null;
}
function Ua(n) {
  return new Mn(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
}
function xe(n, t, e, r) {
  return r <= 0 && (n = t = e = NaN), new Mn(n, t, e, r);
}
function ql(n) {
  return n instanceof At || (n = Eo(n)), n ? (n = n.rgb(), new Mn(n.r, n.g, n.b, n.opacity)) : new Mn();
}
function Ns(n, t, e, r) {
  return arguments.length === 1 ? ql(n) : new Mn(n, t, e, r ?? 1);
}
function Mn(n, t, e, r) {
  this.r = +n, this.g = +t, this.b = +e, this.opacity = +r;
}
me(Mn, Ns, Cr(At, {
  brighter(n) {
    return n = n == null ? Ze : Math.pow(Ze, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? ue : Math.pow(ue, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Mn(Pt(this.r), Pt(this.g), Pt(this.b), Qe(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Ba,
  // Deprecated! Use color.formatHex.
  formatHex: Ba,
  formatHex8: Is,
  formatRgb: Xa,
  toString: Xa
}));
function Ba() {
  return `#${kt(this.r)}${kt(this.g)}${kt(this.b)}`;
}
function Is() {
  return `#${kt(this.r)}${kt(this.g)}${kt(this.b)}${kt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Xa() {
  const n = Qe(this.opacity);
  return `${n === 1 ? "rgb(" : "rgba("}${Pt(this.r)}, ${Pt(this.g)}, ${Pt(this.b)}${n === 1 ? ")" : `, ${n})`}`;
}
function Qe(n) {
  return isNaN(n) ? 1 : Math.max(0, Math.min(1, n));
}
function Pt(n) {
  return Math.max(0, Math.min(255, Math.round(n) || 0));
}
function kt(n) {
  return n = Pt(n), (n < 16 ? "0" : "") + n.toString(16);
}
function Ya(n, t, e, r) {
  return r <= 0 ? n = t = e = NaN : e <= 0 || e >= 1 ? n = t = NaN : t <= 0 && (n = NaN), new Hn(n, t, e, r);
}
function _l(n) {
  if (n instanceof Hn) return new Hn(n.h, n.s, n.l, n.opacity);
  if (n instanceof At || (n = Eo(n)), !n) return new Hn();
  if (n instanceof Hn) return n;
  n = n.rgb();
  var t = n.r / 255, e = n.g / 255, r = n.b / 255, i = Math.min(t, e, r), o = Math.max(t, e, r), a = NaN, c = o - i, u = (o + i) / 2;
  return c ? (t === o ? a = (e - r) / c + (e < r) * 6 : e === o ? a = (r - t) / c + 2 : a = (t - e) / c + 4, c /= u < 0.5 ? o + i : 2 - o - i, a *= 60) : c = u > 0 && u < 1 ? 0 : a, new Hn(a, c, u, n.opacity);
}
function $s(n, t, e, r) {
  return arguments.length === 1 ? _l(n) : new Hn(n, t, e, r ?? 1);
}
function Hn(n, t, e, r) {
  this.h = +n, this.s = +t, this.l = +e, this.opacity = +r;
}
me(Hn, $s, Cr(At, {
  brighter(n) {
    return n = n == null ? Ze : Math.pow(Ze, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? ue : Math.pow(ue, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  rgb() {
    var n = this.h % 360 + (this.h < 0) * 360, t = isNaN(n) || isNaN(this.s) ? 0 : this.s, e = this.l, r = e + (e < 0.5 ? e : 1 - e) * t, i = 2 * e - r;
    return new Mn(
      ti(n >= 240 ? n - 240 : n + 120, i, r),
      ti(n, i, r),
      ti(n < 120 ? n + 240 : n - 120, i, r),
      this.opacity
    );
  },
  clamp() {
    return new Hn(Za(this.h), Ee(this.s), Ee(this.l), Qe(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const n = Qe(this.opacity);
    return `${n === 1 ? "hsl(" : "hsla("}${Za(this.h)}, ${Ee(this.s) * 100}%, ${Ee(this.l) * 100}%${n === 1 ? ")" : `, ${n})`}`;
  }
}));
function Za(n) {
  return n = (n || 0) % 360, n < 0 ? n + 360 : n;
}
function Ee(n) {
  return Math.max(0, Math.min(1, n || 0));
}
function ti(n, t, e) {
  return (n < 60 ? t + (e - t) * n / 60 : n < 180 ? e : n < 240 ? t + (e - t) * (240 - n) / 60 : t) * 255;
}
const Ds = Math.PI / 180, qs = 180 / Math.PI, Je = 18, Fl = 0.96422, Cl = 1, Ol = 0.82521, Gl = 4 / 29, It = 6 / 29, Hl = 3 * It * It, _s = It * It * It;
function jl(n) {
  if (n instanceof Zn) return new Zn(n.l, n.a, n.b, n.opacity);
  if (n instanceof it) return Wl(n);
  n instanceof Mn || (n = ql(n));
  var t = oi(n.r), e = oi(n.g), r = oi(n.b), i = ei((0.2225045 * t + 0.7168786 * e + 0.0606169 * r) / Cl), o, a;
  return t === e && e === r ? o = a = i : (o = ei((0.4360747 * t + 0.3850649 * e + 0.1430804 * r) / Fl), a = ei((0.0139322 * t + 0.0971045 * e + 0.7141733 * r) / Ol)), new Zn(116 * i - 16, 500 * (o - i), 200 * (i - a), n.opacity);
}
function Ui(n, t, e, r) {
  return arguments.length === 1 ? jl(n) : new Zn(n, t, e, r ?? 1);
}
function Zn(n, t, e, r) {
  this.l = +n, this.a = +t, this.b = +e, this.opacity = +r;
}
me(Zn, Ui, Cr(At, {
  brighter(n) {
    return new Zn(this.l + Je * (n ?? 1), this.a, this.b, this.opacity);
  },
  darker(n) {
    return new Zn(this.l - Je * (n ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var n = (this.l + 16) / 116, t = isNaN(this.a) ? n : n + this.a / 500, e = isNaN(this.b) ? n : n - this.b / 200;
    return t = Fl * ri(t), n = Cl * ri(n), e = Ol * ri(e), new Mn(
      ii(3.1338561 * t - 1.6168667 * n - 0.4906146 * e),
      ii(-0.9787684 * t + 1.9161415 * n + 0.033454 * e),
      ii(0.0719453 * t - 0.2289914 * n + 1.4052427 * e),
      this.opacity
    );
  }
}));
function ei(n) {
  return n > _s ? Math.pow(n, 1 / 3) : n / Hl + Gl;
}
function ri(n) {
  return n > It ? n * n * n : Hl * (n - Gl);
}
function ii(n) {
  return 255 * (n <= 31308e-7 ? 12.92 * n : 1.055 * Math.pow(n, 1 / 2.4) - 0.055);
}
function oi(n) {
  return (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}
function Fs(n) {
  if (n instanceof it) return new it(n.h, n.c, n.l, n.opacity);
  if (n instanceof Zn || (n = jl(n)), n.a === 0 && n.b === 0) return new it(NaN, 0 < n.l && n.l < 100 ? 0 : NaN, n.l, n.opacity);
  var t = Math.atan2(n.b, n.a) * qs;
  return new it(t < 0 ? t + 360 : t, Math.sqrt(n.a * n.a + n.b * n.b), n.l, n.opacity);
}
function Cs(n, t, e, r) {
  return arguments.length === 1 ? Fs(n) : new it(n, t, e, r ?? 1);
}
function it(n, t, e, r) {
  this.h = +n, this.c = +t, this.l = +e, this.opacity = +r;
}
function Wl(n) {
  if (isNaN(n.h)) return new Zn(n.l, 0, 0, n.opacity);
  var t = n.h * Ds;
  return new Zn(n.l, Math.cos(t) * n.c, Math.sin(t) * n.c, n.opacity);
}
me(it, Cs, Cr(At, {
  brighter(n) {
    return new it(this.h, this.c, this.l + Je * (n ?? 1), this.opacity);
  },
  darker(n) {
    return new it(this.h, this.c, this.l - Je * (n ?? 1), this.opacity);
  },
  rgb() {
    return Wl(this).rgb();
  }
}));
const Os = (n) => () => n;
function Gs(n, t) {
  return function(e) {
    return n + e * t;
  };
}
function Re(n, t) {
  var e = t - n;
  return e ? Gs(n, e) : Os(isNaN(n) ? t : n);
}
function Ro(n, t) {
  return n = +n, t = +t, function(e) {
    return n * (1 - e) + t * e;
  };
}
function ai(n, t) {
  var e = Re((n = Ui(n)).l, (t = Ui(t)).l), r = Re(n.a, t.a), i = Re(n.b, t.b), o = Re(n.opacity, t.opacity);
  return function(a) {
    return n.l = e(a), n.a = r(a), n.b = i(a), n.opacity = o(a), n + "";
  };
}
function Hs(n) {
  return Math.abs(n = Math.round(n)) >= 1e21 ? n.toLocaleString("en").replace(/,/g, "") : n.toString(10);
}
function Ke(n, t) {
  if (!isFinite(n) || n === 0) return null;
  var e = (n = t ? n.toExponential(t - 1) : n.toExponential()).indexOf("e"), r = n.slice(0, e);
  return [
    r.length > 1 ? r[0] + r.slice(2) : r,
    +n.slice(e + 1)
  ];
}
function qt(n) {
  return n = Ke(Math.abs(n)), n ? n[1] : NaN;
}
function js(n, t) {
  return function(e, r) {
    for (var i = e.length, o = [], a = 0, c = n[0], u = 0; i > 0 && c > 0 && (u + c + 1 > r && (c = Math.max(1, r - u)), o.push(e.substring(i -= c, i + c)), !((u += c + 1) > r)); )
      c = n[a = (a + 1) % n.length];
    return o.reverse().join(t);
  };
}
function Ws(n) {
  return function(t) {
    return t.replace(/[0-9]/g, function(e) {
      return n[+e];
    });
  };
}
var Vs = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function nr(n) {
  if (!(t = Vs.exec(n))) throw new Error("invalid format: " + n);
  var t;
  return new Ao({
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
nr.prototype = Ao.prototype;
function Ao(n) {
  this.fill = n.fill === void 0 ? " " : n.fill + "", this.align = n.align === void 0 ? ">" : n.align + "", this.sign = n.sign === void 0 ? "-" : n.sign + "", this.symbol = n.symbol === void 0 ? "" : n.symbol + "", this.zero = !!n.zero, this.width = n.width === void 0 ? void 0 : +n.width, this.comma = !!n.comma, this.precision = n.precision === void 0 ? void 0 : +n.precision, this.trim = !!n.trim, this.type = n.type === void 0 ? "" : n.type + "";
}
Ao.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Us(n) {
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
var tr;
function Bs(n, t) {
  var e = Ke(n, t);
  if (!e) return tr = void 0, n.toPrecision(t);
  var r = e[0], i = e[1], o = i - (tr = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, a = r.length;
  return o === a ? r : o > a ? r + new Array(o - a + 1).join("0") : o > 0 ? r.slice(0, o) + "." + r.slice(o) : "0." + new Array(1 - o).join("0") + Ke(n, Math.max(0, t + o - 1))[0];
}
function Qa(n, t) {
  var e = Ke(n, t);
  if (!e) return n + "";
  var r = e[0], i = e[1];
  return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0");
}
const Ja = {
  "%": (n, t) => (n * 100).toFixed(t),
  b: (n) => Math.round(n).toString(2),
  c: (n) => n + "",
  d: Hs,
  e: (n, t) => n.toExponential(t),
  f: (n, t) => n.toFixed(t),
  g: (n, t) => n.toPrecision(t),
  o: (n) => Math.round(n).toString(8),
  p: (n, t) => Qa(n * 100, t),
  r: Qa,
  s: Bs,
  X: (n) => Math.round(n).toString(16).toUpperCase(),
  x: (n) => Math.round(n).toString(16)
};
function Ka(n) {
  return n;
}
var nc = Array.prototype.map, tc = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function Xs(n) {
  var t = n.grouping === void 0 || n.thousands === void 0 ? Ka : js(nc.call(n.grouping, Number), n.thousands + ""), e = n.currency === void 0 ? "" : n.currency[0] + "", r = n.currency === void 0 ? "" : n.currency[1] + "", i = n.decimal === void 0 ? "." : n.decimal + "", o = n.numerals === void 0 ? Ka : Ws(nc.call(n.numerals, String)), a = n.percent === void 0 ? "%" : n.percent + "", c = n.minus === void 0 ? "−" : n.minus + "", u = n.nan === void 0 ? "NaN" : n.nan + "";
  function l(f, h) {
    f = nr(f);
    var g = f.fill, d = f.align, p = f.sign, w = f.symbol, P = f.zero, E = f.width, m = f.comma, S = f.precision, A = f.trim, v = f.type;
    v === "n" ? (m = !0, v = "g") : Ja[v] || (S === void 0 && (S = 12), A = !0, v = "g"), (P || g === "0" && d === "=") && (P = !0, g = "0", d = "=");
    var M = (h && h.prefix !== void 0 ? h.prefix : "") + (w === "$" ? e : w === "#" && /[boxX]/.test(v) ? "0" + v.toLowerCase() : ""), N = (w === "$" ? r : /[%p]/.test(v) ? a : "") + (h && h.suffix !== void 0 ? h.suffix : ""), D = Ja[v], G = /[defgprs%]/.test(v);
    S = S === void 0 ? 6 : /[gprs]/.test(v) ? Math.max(1, Math.min(21, S)) : Math.max(0, Math.min(20, S));
    function T($) {
      var _ = M, F = N, z, W, J;
      if (v === "c")
        F = D($) + F, $ = "";
      else {
        $ = +$;
        var en = $ < 0 || 1 / $ < 0;
        if ($ = isNaN($) ? u : D(Math.abs($), S), A && ($ = Us($)), en && +$ == 0 && p !== "+" && (en = !1), _ = (en ? p === "(" ? p : c : p === "-" || p === "(" ? "" : p) + _, F = (v === "s" && !isNaN($) && tr !== void 0 ? tc[8 + tr / 3] : "") + F + (en && p === "(" ? ")" : ""), G) {
          for (z = -1, W = $.length; ++z < W; )
            if (J = $.charCodeAt(z), 48 > J || J > 57) {
              F = (J === 46 ? i + $.slice(z + 1) : $.slice(z)) + F, $ = $.slice(0, z);
              break;
            }
        }
      }
      m && !P && ($ = t($, 1 / 0));
      var rn = _.length + $.length + F.length, an = rn < E ? new Array(E - rn + 1).join(g) : "";
      switch (m && P && ($ = t(an + $, an.length ? E - F.length : 1 / 0), an = ""), d) {
        case "<":
          $ = _ + $ + F + an;
          break;
        case "=":
          $ = _ + an + $ + F;
          break;
        case "^":
          $ = an.slice(0, rn = an.length >> 1) + _ + $ + F + an.slice(rn);
          break;
        default:
          $ = an + _ + $ + F;
          break;
      }
      return o($);
    }
    return T.toString = function() {
      return f + "";
    }, T;
  }
  function s(f, h) {
    var g = Math.max(-8, Math.min(8, Math.floor(qt(h) / 3))) * 3, d = Math.pow(10, -g), p = l((f = nr(f), f.type = "f", f), { suffix: tc[8 + g / 3] });
    return function(w) {
      return p(d * w);
    };
  }
  return {
    format: l,
    formatPrefix: s
  };
}
var Ae, Vl, Ul;
Ys({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function Ys(n) {
  return Ae = Xs(n), Vl = Ae.format, Ul = Ae.formatPrefix, Ae;
}
function Zs(n) {
  return Math.max(0, -qt(Math.abs(n)));
}
function Qs(n, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(qt(t) / 3))) * 3 - qt(Math.abs(n)));
}
function Js(n, t) {
  return n = Math.abs(n), t = Math.abs(t) - n, Math.max(0, qt(t) - qt(n)) + 1;
}
function Ks(n, t, e, r) {
  var i = ms(n, t, e), o;
  switch (r = nr(r ?? ",f"), r.type) {
    case "s": {
      var a = Math.max(Math.abs(n), Math.abs(t));
      return r.precision == null && !isNaN(o = Qs(i, a)) && (r.precision = o), Ul(r, a);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      r.precision == null && !isNaN(o = Js(i, Math.max(Math.abs(n), Math.abs(t)))) && (r.precision = o - (r.type === "e"));
      break;
    }
    case "f":
    case "%": {
      r.precision == null && !isNaN(o = Zs(i)) && (r.precision = o - (r.type === "%") * 2);
      break;
    }
  }
  return Vl(r);
}
function nf(n) {
  var t = n.domain;
  return n.ticks = function(e) {
    var r = t();
    return Ms(r[0], r[r.length - 1], e ?? 10);
  }, n.tickFormat = function(e, r) {
    var i = t();
    return Ks(i[0], i[i.length - 1], e ?? 10, r);
  }, n.nice = function(e) {
    e == null && (e = 10);
    var r = t(), i = 0, o = r.length - 1, a = r[i], c = r[o], u, l, s = 10;
    for (c < a && (l = a, a = c, c = l, l = i, i = o, o = l); s-- > 0; ) {
      if (l = Vi(a, c, e), l === u)
        return r[i] = a, r[o] = c, t(r);
      if (l > 0)
        a = Math.floor(a / l) * l, c = Math.ceil(c / l) * l;
      else if (l < 0)
        a = Math.ceil(a * l) / l, c = Math.floor(c * l) / l;
      else
        break;
      u = l;
    }
    return n;
  }, n;
}
function Bl() {
  var n = 0, t = 1, e = 1, r = [0.5], i = [0, 1], o;
  function a(u) {
    return u != null && u <= u ? i[ps(r, u, 0, e)] : o;
  }
  function c() {
    var u = -1;
    for (r = new Array(e); ++u < e; ) r[u] = ((u + 1) * t - (u - e) * n) / (e + 1);
    return a;
  }
  return a.domain = function(u) {
    return arguments.length ? ([n, t] = u, n = +n, t = +t, c()) : [n, t];
  }, a.range = function(u) {
    return arguments.length ? (e = (i = Array.from(u)).length - 1, c()) : i.slice();
  }, a.invertExtent = function(u) {
    var l = i.indexOf(u);
    return l < 0 ? [NaN, NaN] : l < 1 ? [n, r[0]] : l >= e ? [r[e - 1], t] : [r[l - 1], r[l]];
  }, a.unknown = function(u) {
    return arguments.length && (o = u), a;
  }, a.thresholds = function() {
    return r.slice();
  }, a.copy = function() {
    return Bl().domain([n, t]).range(i).unknown(o);
  }, bs.apply(nf(a), arguments);
}
const ec = 0.035, tf = 1.4, ef = 2e3, rf = 1500, of = 10, af = 1, Xl = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, cf = Bl().domain([3.347, -0.335]).range([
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
]), lf = {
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
var Le = {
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
Object.keys(Le.constellations.iau.names).concat(Object.keys(Le.planets.iau.names)).filter(function(n, t, e) {
  return e.indexOf(n) === t;
}), Object.keys(Le.constellations.cn.names).concat(Object.keys(Le.starnames.cn.propername)).filter(function(n, t, e) {
  return e.indexOf(n) === t;
});
var Bi = "http://www.w3.org/1999/xhtml";
const rc = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Bi,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function Yl(n) {
  var t = n += "", e = t.indexOf(":");
  return e >= 0 && (t = n.slice(0, e)) !== "xmlns" && (n = n.slice(e + 1)), rc.hasOwnProperty(t) ? { space: rc[t], local: n } : n;
}
function uf(n) {
  return function() {
    var t = this.ownerDocument, e = this.namespaceURI;
    return e === Bi && t.documentElement.namespaceURI === Bi ? t.createElement(n) : t.createElementNS(e, n);
  };
}
function sf(n) {
  return function() {
    return this.ownerDocument.createElementNS(n.space, n.local);
  };
}
function Zl(n) {
  var t = Yl(n);
  return (t.local ? sf : uf)(t);
}
function ff() {
}
function Ql(n) {
  return n == null ? ff : function() {
    return this.querySelector(n);
  };
}
function hf(n) {
  typeof n != "function" && (n = Ql(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = t[i], a = o.length, c = r[i] = new Array(a), u, l, s = 0; s < a; ++s)
      (u = o[s]) && (l = n.call(u, u.__data__, s, o)) && ("__data__" in u && (l.__data__ = u.__data__), c[s] = l);
  return new Cn(r, this._parents);
}
function gf(n) {
  return n == null ? [] : Array.isArray(n) ? n : Array.from(n);
}
function df() {
  return [];
}
function pf(n) {
  return n == null ? df : function() {
    return this.querySelectorAll(n);
  };
}
function vf(n) {
  return function() {
    return gf(n.apply(this, arguments));
  };
}
function wf(n) {
  typeof n == "function" ? n = vf(n) : n = pf(n);
  for (var t = this._groups, e = t.length, r = [], i = [], o = 0; o < e; ++o)
    for (var a = t[o], c = a.length, u, l = 0; l < c; ++l)
      (u = a[l]) && (r.push(n.call(u, u.__data__, l, a)), i.push(u));
  return new Cn(r, i);
}
function yf(n) {
  return function() {
    return this.matches(n);
  };
}
function Jl(n) {
  return function(t) {
    return t.matches(n);
  };
}
var Mf = Array.prototype.find;
function mf(n) {
  return function() {
    return Mf.call(this.children, n);
  };
}
function Sf() {
  return this.firstElementChild;
}
function bf(n) {
  return this.select(n == null ? Sf : mf(typeof n == "function" ? n : Jl(n)));
}
var kf = Array.prototype.filter;
function Pf() {
  return Array.from(this.children);
}
function xf(n) {
  return function() {
    return kf.call(this.children, n);
  };
}
function Ef(n) {
  return this.selectAll(n == null ? Pf : xf(typeof n == "function" ? n : Jl(n)));
}
function Rf(n) {
  typeof n != "function" && (n = yf(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = t[i], a = o.length, c = r[i] = [], u, l = 0; l < a; ++l)
      (u = o[l]) && n.call(u, u.__data__, l, o) && c.push(u);
  return new Cn(r, this._parents);
}
function Kl(n) {
  return new Array(n.length);
}
function Af() {
  return new Cn(this._enter || this._groups.map(Kl), this._parents);
}
function er(n, t) {
  this.ownerDocument = n.ownerDocument, this.namespaceURI = n.namespaceURI, this._next = null, this._parent = n, this.__data__ = t;
}
er.prototype = {
  constructor: er,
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
function Lf(n) {
  return function() {
    return n;
  };
}
function zf(n, t, e, r, i, o) {
  for (var a = 0, c, u = t.length, l = o.length; a < l; ++a)
    (c = t[a]) ? (c.__data__ = o[a], r[a] = c) : e[a] = new er(n, o[a]);
  for (; a < u; ++a)
    (c = t[a]) && (i[a] = c);
}
function Tf(n, t, e, r, i, o, a) {
  var c, u, l = /* @__PURE__ */ new Map(), s = t.length, f = o.length, h = new Array(s), g;
  for (c = 0; c < s; ++c)
    (u = t[c]) && (h[c] = g = a.call(u, u.__data__, c, t) + "", l.has(g) ? i[c] = u : l.set(g, u));
  for (c = 0; c < f; ++c)
    g = a.call(n, o[c], c, o) + "", (u = l.get(g)) ? (r[c] = u, u.__data__ = o[c], l.delete(g)) : e[c] = new er(n, o[c]);
  for (c = 0; c < s; ++c)
    (u = t[c]) && l.get(h[c]) === u && (i[c] = u);
}
function Nf(n) {
  return n.__data__;
}
function If(n, t) {
  if (!arguments.length) return Array.from(this, Nf);
  var e = t ? Tf : zf, r = this._parents, i = this._groups;
  typeof n != "function" && (n = Lf(n));
  for (var o = i.length, a = new Array(o), c = new Array(o), u = new Array(o), l = 0; l < o; ++l) {
    var s = r[l], f = i[l], h = f.length, g = $f(n.call(s, s && s.__data__, l, r)), d = g.length, p = c[l] = new Array(d), w = a[l] = new Array(d), P = u[l] = new Array(h);
    e(s, f, p, w, P, g, t);
    for (var E = 0, m = 0, S, A; E < d; ++E)
      if (S = p[E]) {
        for (E >= m && (m = E + 1); !(A = w[m]) && ++m < d; ) ;
        S._next = A || null;
      }
  }
  return a = new Cn(a, r), a._enter = c, a._exit = u, a;
}
function $f(n) {
  return typeof n == "object" && "length" in n ? n : Array.from(n);
}
function Df() {
  return new Cn(this._exit || this._groups.map(Kl), this._parents);
}
function qf(n, t, e) {
  var r = this.enter(), i = this, o = this.exit();
  return typeof n == "function" ? (r = n(r), r && (r = r.selection())) : r = r.append(n + ""), t != null && (i = t(i), i && (i = i.selection())), e == null ? o.remove() : e(o), r && i ? r.merge(i).order() : i;
}
function _f(n) {
  for (var t = n.selection ? n.selection() : n, e = this._groups, r = t._groups, i = e.length, o = r.length, a = Math.min(i, o), c = new Array(i), u = 0; u < a; ++u)
    for (var l = e[u], s = r[u], f = l.length, h = c[u] = new Array(f), g, d = 0; d < f; ++d)
      (g = l[d] || s[d]) && (h[d] = g);
  for (; u < i; ++u)
    c[u] = e[u];
  return new Cn(c, this._parents);
}
function Ff() {
  for (var n = this._groups, t = -1, e = n.length; ++t < e; )
    for (var r = n[t], i = r.length - 1, o = r[i], a; --i >= 0; )
      (a = r[i]) && (o && a.compareDocumentPosition(o) ^ 4 && o.parentNode.insertBefore(a, o), o = a);
  return this;
}
function Cf(n) {
  n || (n = Of);
  function t(f, h) {
    return f && h ? n(f.__data__, h.__data__) : !f - !h;
  }
  for (var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o) {
    for (var a = e[o], c = a.length, u = i[o] = new Array(c), l, s = 0; s < c; ++s)
      (l = a[s]) && (u[s] = l);
    u.sort(t);
  }
  return new Cn(i, this._parents).order();
}
function Of(n, t) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function Gf() {
  var n = arguments[0];
  return arguments[0] = this, n.apply(null, arguments), this;
}
function Hf() {
  return Array.from(this);
}
function jf() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, o = r.length; i < o; ++i) {
      var a = r[i];
      if (a) return a;
    }
  return null;
}
function Wf() {
  let n = 0;
  for (const t of this) ++n;
  return n;
}
function Vf() {
  return !this.node();
}
function Uf(n) {
  for (var t = this._groups, e = 0, r = t.length; e < r; ++e)
    for (var i = t[e], o = 0, a = i.length, c; o < a; ++o)
      (c = i[o]) && n.call(c, c.__data__, o, i);
  return this;
}
function Bf(n) {
  return function() {
    this.removeAttribute(n);
  };
}
function Xf(n) {
  return function() {
    this.removeAttributeNS(n.space, n.local);
  };
}
function Yf(n, t) {
  return function() {
    this.setAttribute(n, t);
  };
}
function Zf(n, t) {
  return function() {
    this.setAttributeNS(n.space, n.local, t);
  };
}
function Qf(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttribute(n) : this.setAttribute(n, e);
  };
}
function Jf(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttributeNS(n.space, n.local) : this.setAttributeNS(n.space, n.local, e);
  };
}
function Kf(n, t) {
  var e = Yl(n);
  if (arguments.length < 2) {
    var r = this.node();
    return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
  }
  return this.each((t == null ? e.local ? Xf : Bf : typeof t == "function" ? e.local ? Jf : Qf : e.local ? Zf : Yf)(e, t));
}
function nu(n) {
  return n.ownerDocument && n.ownerDocument.defaultView || n.document && n || n.defaultView;
}
function n1(n) {
  return function() {
    this.style.removeProperty(n);
  };
}
function t1(n, t, e) {
  return function() {
    this.style.setProperty(n, t, e);
  };
}
function e1(n, t, e) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(n) : this.style.setProperty(n, r, e);
  };
}
function r1(n, t, e) {
  return arguments.length > 1 ? this.each((t == null ? n1 : typeof t == "function" ? e1 : t1)(n, t, e ?? "")) : i1(this.node(), n);
}
function i1(n, t) {
  return n.style.getPropertyValue(t) || nu(n).getComputedStyle(n, null).getPropertyValue(t);
}
function o1(n) {
  return function() {
    delete this[n];
  };
}
function a1(n, t) {
  return function() {
    this[n] = t;
  };
}
function c1(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? delete this[n] : this[n] = e;
  };
}
function l1(n, t) {
  return arguments.length > 1 ? this.each((t == null ? o1 : typeof t == "function" ? c1 : a1)(n, t)) : this.node()[n];
}
function tu(n) {
  return n.trim().split(/^|\s+/);
}
function Lo(n) {
  return n.classList || new eu(n);
}
function eu(n) {
  this._node = n, this._names = tu(n.getAttribute("class") || "");
}
eu.prototype = {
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
function ru(n, t) {
  for (var e = Lo(n), r = -1, i = t.length; ++r < i; ) e.add(t[r]);
}
function iu(n, t) {
  for (var e = Lo(n), r = -1, i = t.length; ++r < i; ) e.remove(t[r]);
}
function u1(n) {
  return function() {
    ru(this, n);
  };
}
function s1(n) {
  return function() {
    iu(this, n);
  };
}
function f1(n, t) {
  return function() {
    (t.apply(this, arguments) ? ru : iu)(this, n);
  };
}
function h1(n, t) {
  var e = tu(n + "");
  if (arguments.length < 2) {
    for (var r = Lo(this.node()), i = -1, o = e.length; ++i < o; ) if (!r.contains(e[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? f1 : t ? u1 : s1)(e, t));
}
function g1() {
  this.textContent = "";
}
function d1(n) {
  return function() {
    this.textContent = n;
  };
}
function p1(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function v1(n) {
  return arguments.length ? this.each(n == null ? g1 : (typeof n == "function" ? p1 : d1)(n)) : this.node().textContent;
}
function w1() {
  this.innerHTML = "";
}
function y1(n) {
  return function() {
    this.innerHTML = n;
  };
}
function M1(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function m1(n) {
  return arguments.length ? this.each(n == null ? w1 : (typeof n == "function" ? M1 : y1)(n)) : this.node().innerHTML;
}
function S1() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function b1() {
  return this.each(S1);
}
function k1() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function P1() {
  return this.each(k1);
}
function x1(n) {
  var t = typeof n == "function" ? n : Zl(n);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function E1() {
  return null;
}
function R1(n, t) {
  var e = typeof n == "function" ? n : Zl(n), r = t == null ? E1 : typeof t == "function" ? t : Ql(t);
  return this.select(function() {
    return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function A1() {
  var n = this.parentNode;
  n && n.removeChild(this);
}
function L1() {
  return this.each(A1);
}
function z1() {
  var n = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function T1() {
  var n = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function N1(n) {
  return this.select(n ? T1 : z1);
}
function I1(n) {
  return arguments.length ? this.property("__data__", n) : this.node().__data__;
}
function $1(n) {
  return function(t) {
    n.call(this, t, this.__data__);
  };
}
function D1(n) {
  return n.trim().split(/^|\s+/).map(function(t) {
    var e = "", r = t.indexOf(".");
    return r >= 0 && (e = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: e };
  });
}
function q1(n) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var e = 0, r = -1, i = t.length, o; e < i; ++e)
        o = t[e], (!n.type || o.type === n.type) && o.name === n.name ? this.removeEventListener(o.type, o.listener, o.options) : t[++r] = o;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function _1(n, t, e) {
  return function() {
    var r = this.__on, i, o = $1(t);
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
function F1(n, t, e) {
  var r = D1(n + ""), i, o = r.length, a;
  if (arguments.length < 2) {
    var c = this.node().__on;
    if (c) {
      for (var u = 0, l = c.length, s; u < l; ++u)
        for (i = 0, s = c[u]; i < o; ++i)
          if ((a = r[i]).type === s.type && a.name === s.name)
            return s.value;
    }
    return;
  }
  for (c = t ? _1 : q1, i = 0; i < o; ++i) this.each(c(r[i], t, e));
  return this;
}
function ou(n, t, e) {
  var r = nu(n), i = r.CustomEvent;
  typeof i == "function" ? i = new i(t, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(t, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(t, !1, !1)), n.dispatchEvent(i);
}
function C1(n, t) {
  return function() {
    return ou(this, n, t);
  };
}
function O1(n, t) {
  return function() {
    return ou(this, n, t.apply(this, arguments));
  };
}
function G1(n, t) {
  return this.each((typeof t == "function" ? O1 : C1)(n, t));
}
function* H1() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, o = r.length, a; i < o; ++i)
      (a = r[i]) && (yield a);
}
var j1 = [null];
function Cn(n, t) {
  this._groups = n, this._parents = t;
}
function W1() {
  return this;
}
Cn.prototype = {
  constructor: Cn,
  select: hf,
  selectAll: wf,
  selectChild: bf,
  selectChildren: Ef,
  filter: Rf,
  data: If,
  enter: Af,
  exit: Df,
  join: qf,
  merge: _f,
  selection: W1,
  order: Ff,
  sort: Cf,
  call: Gf,
  nodes: Hf,
  node: jf,
  size: Wf,
  empty: Vf,
  each: Uf,
  attr: Kf,
  style: r1,
  property: l1,
  classed: h1,
  text: v1,
  html: m1,
  raise: b1,
  lower: P1,
  append: x1,
  insert: R1,
  remove: L1,
  clone: N1,
  datum: I1,
  on: F1,
  dispatch: G1,
  [Symbol.iterator]: H1
};
function ic(n) {
  return typeof n == "string" ? new Cn([[document.querySelector(n)]], [document.documentElement]) : new Cn([[n]], j1);
}
const V1 = {
  show: !0,
  style: {
    fill: "#ffffff",
    opacity: 0.15
  }
}, U1 = {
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
}, B1 = {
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
}, X1 = {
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
}, Y1 = {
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
}, Z1 = {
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
}, Q1 = {
  fill: "#ffffff",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, J1 = {
  show: !0,
  stroke: "#111111",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.05
}, K1 = {
  show: !1
}, n2 = {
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
}, t2 = {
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
  labelShiftY: 10,
  icon: {
    show: !1,
    src: "",
    size: 13,
    gap: 6,
    opacity: 0.95
  }
}, e2 = "11px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif", r2 = "13px 'Palatino Linotype', Georgia, Times, 'Times Roman', serif", i2 = "11px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif", oc = "10px 'Lucida Sans Unicode', Helvetica, Arial, sans-serif", o2 = "bold 20px 'DejaVu Sans Mono', 'Arial Unicode MS', sans-serif", a2 = "14px 'Lucida Sans Unicode', 'DejaVu Sans', sans-serif", c2 = "15px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif", l2 = [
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
      designationStyle: { fill: n.starLabels, font: e2, align: "left", baseline: "top" },
      propernameStyle: { fill: n.starLabels, font: r2, align: "right", baseline: "bottom" }
    },
    dsos: {
      colors: n.dsosColored,
      style: { fill: n.dsoDefault, stroke: n.dsoDefault, width: 2, opacity: 1 },
      nameStyle: { fill: n.dsoLabels, font: i2, align: "left", baseline: "bottom" }
    },
    constellations: {
      nameStyle: { fill: n.constellations, align: "center", baseline: "middle", font: l2 },
      lineStyle: { stroke: n.constellations, width: 3.2, opacity: 0.55 },
      boundStyle: { stroke: n.constellations, width: 2.6, opacity: 0.45, dash: [4, 4] }
    },
    lines: {
      graticule: {
        show: !0,
        stroke: n.graticule,
        width: 0.6,
        opacity: 0.75,
        lon: { pos: [], fill: n.graticuleLabels, font: oc },
        lat: { pos: [], fill: n.graticuleLabels, font: oc }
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
        font: o2,
        align: "center",
        baseline: "middle"
      },
      nameStyle: {
        fill: n.planetLabels,
        font: a2,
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
        font: c2,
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
const rr = {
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
}, u2 = "findingChart", j5 = Object.keys(rr).map((n) => {
  const { config: t, ...e } = rr[n];
  return e;
});
function ci(n) {
  return typeof n == "string" && n in rr;
}
function s2(n) {
  return JSON.parse(JSON.stringify(rr[n].config));
}
const ac = {
  container: "onekiloparsec-skymaps-js",
  // ID of parent element, e.g. div
  keepOnTop: !0,
  dataurl: "https://statics.arcsecond.io/data/skymaps/",
  theme: u2,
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
  mw: V1,
  dsos: U1,
  stars: B1,
  planets: X1,
  constellations: Y1,
  lines: Z1,
  background: Q1,
  horizon: J1,
  daylight: K1,
  customPoints: n2,
  customLines: t2
};
function zo(n) {
  return new Promise((t, e) => {
    n.oncomplete = n.onsuccess = () => t(n.result), n.onabort = n.onerror = () => e(n.error);
  });
}
function au(n, t) {
  let e;
  const r = () => {
    if (e)
      return e;
    const i = indexedDB.open(n);
    return i.onupgradeneeded = () => i.result.createObjectStore(t), e = zo(i), e.then((o) => {
      o.onclose = () => e = void 0;
    }, () => {
    }), e;
  };
  return (i, o) => r().then((a) => o(a.transaction(t, i).objectStore(t)));
}
let li;
function cu() {
  return li || (li = au("keyval-store", "keyval")), li;
}
function f2(n, t = cu()) {
  return t("readonly", (e) => zo(e.get(n)));
}
function h2(n, t, e = cu()) {
  return e("readwrite", (r) => (r.put(t, n), zo(r.transaction)));
}
const g2 = "skymaps-js-db", d2 = "skymaps-js-data", cc = au(g2, d2), p2 = function(n) {
  const t = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: n,
    fetchData: () => null
  };
  return t.fetchData = async function(e) {
    let r = null;
    if (e in Object.keys(t.data) && (r = t.data[e]), r || (r = await f2(e, cc)), !r) {
      const i = await as.get(n + e + ".json.gz", { responseType: "arraybuffer" });
      if (i.status < 200 && i.status > 300)
        return null;
      const o = new Uint8Array(i.data);
      r = JSON.parse(cs(ls(o))), await h2(e, r, cc);
    }
    return t.data[e] = r, r;
  }, t;
}, y = Math.PI / 180;
var ze = {
  elements: function(n) {
    var t = (n.jd - 2451545) / 36525, e = t * t, r = t * e, i = t * r, o = e * 1e-4, a = r * 1e-6, c = i * 1e-8, u = 3400.4 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 635.6 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 235.6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 218.1 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 181 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) - 39.9 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 38.4 * Math.cos(y * (233.2295 + 926533.2733 * t - 34.136 * o + 3.705 * a - 1.769 * c)) + 33.8 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) + 28.8 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 12.6 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 11.4 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) - 11.1 * Math.cos(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) - 10.2 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) + 9.7 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 9.6 * Math.cos(y * (240.6422 + 818536.1225 * t - 29.529 * o + 3.582 * a - 1.769 * c)) + 8 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 6.2 * Math.cos(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) + 6 * Math.cos(y * (173.5506 + 13358013346e-4 * t - 48.901 * o + 5.496 * a - 2.653 * c)) + 3.7 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * o + 7.287 * a - 3.538 * c)) + 3.6 * Math.cos(y * (338.9083 + 12678705281e-4 * t - 153.636 * o - 7.061 * a + 3.259 * c)) + 3.2 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * o + 21.675 * a - 10.335 * c)) - 3 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)) + 2.3 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) - 2.2 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 2 * Math.cos(y * (38.5872 + 858602.4669 * t - 138.871 * o - 8.852 * a + 4.144 * c)) - 1.8 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) - 1.7 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 1.6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 1.4 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 1.3 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)), l = -0.55 * Math.cos(y * (238.2 + 854535.2 * t)) + 0.1 * Math.cos(y * (103.2 + 377336.3 * t)) + 0.1 * Math.cos(y * (233.2 + 926533.3 * t)), s = 383397.6 + u + l * t, f = 0.014217 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) + 8551e-6 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 1383e-6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 1353e-6 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) - 1146e-6 * Math.cos(y * (66.5106 + 349471.8432 * t - 335.112 * o - 35.715 * a + 16.854 * c)) - 915e-6 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 869e-6 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 628e-6 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 393e-6 * Math.cos(y * (291.5472 - 127727.0245 * t - 425.082 * o - 50.062 * a + 23.651 * c)) + 284e-6 * Math.cos(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 278e-6 * Math.cos(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 24e-5 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) + 23e-5 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 229e-6 * Math.cos(y * (167.2476 + 762807.1986 * t - 457.683 * o - 46.398 * a + 21.882 * c)) - 202e-6 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 19e-5 * Math.cos(y * (190.8102 - 541062.3799 * t - 302.511 * o - 39.379 * a + 18.623 * c)) + 177e-6 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) + 153e-6 * Math.cos(y * (32.2842 + 285608.3309 * t - 547.653 * o - 60.746 * a + 28.679 * c)) - 137e-6 * Math.cos(y * (44.8902 + 14315966029e-4 * t + 269.911 * o + 43.043 * a - 20.392 * c)) + 122e-6 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 116e-6 * Math.cos(y * (302.211 + 12400060662e-4 * t - 367.713 * o - 32.051 * a + 15.085 * c)) - 111e-6 * Math.cos(y * (203.9449 + 790671.6605 * t - 243.606 * o - 21.408 * a + 10.057 * c)) - 108e-6 * Math.cos(y * (68.9815 + 313472.7929 * t - 333.576 * o - 35.756 * a + 16.854 * c)) + 96e-6 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) - 9e-5 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) + 9e-5 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 56e-6 * Math.cos(y * (55.8468 - 10182612475e-4 * t - 392.482 * o - 53.726 * a + 25.42 * c)) - 56e-6 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 52e-6 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 5e-5 * Math.cos(y * (133.0212 + 698943.6863 * t - 670.224 * o - 71.429 * a + 33.708 * c)) - 49e-6 * Math.cos(y * (267.9846 + 1176142554e-3 * t - 580.254 * o - 57.082 * a + 26.911 * c)) - 49e-6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 45e-6 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) + 44e-6 * Math.cos(y * (257.3208 - 191590.5367 * t - 637.623 * o - 75.093 * a + 35.477 * c)) + 42e-6 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) + 42e-6 * Math.cos(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)) + 4e-5 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * o + 21.675 * a - 10.335 * c)) - 4e-5 * Math.cos(y * (156.5838 - 604925.8921 * t - 515.053 * o - 64.41 * a + 30.448 * c)) + 36e-6 * Math.cos(y * (169.7185 + 726808.1483 * t - 456.147 * o - 46.439 * a + 21.882 * c)) + 29e-6 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * o + 7.287 * a - 3.538 * c)) - 29e-6 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 28e-6 * Math.cos(y * (294.0181 - 163726.0747 * t - 423.546 * o - 50.103 * a + 23.651 * c)) + 27e-6 * Math.cos(y * (263.6238 + 381403.5993 * t - 228.841 * o - 23.199 * a + 10.941 * c)) - 26e-6 * Math.cos(y * (358.0578 + 221744.8187 * t - 760.194 * o - 85.777 * a + 40.505 * c)) - 26e-6 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)), h = -22e-4 * Math.cos(y * (103.2 + 377336.3 * t)), g = 0.055544 + f + 1e-3 * t * h, d = 11776e-7 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) - 971e-7 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 908e-7 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) + 623e-7 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 483e-7 * Math.cos(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 348e-7 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 316e-7 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 253e-7 * Math.cos(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) - 141e-7 * Math.cos(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 127e-7 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) + 117e-7 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 78e-7 * Math.cos(y * (98.3124 - 151739.624 * t + 70.916 * o + 8.462 * a - 4.001 * c)) - 63e-7 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 63e-7 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 36e-7 * Math.cos(y * (321.5076 + 14436029027e-4 * t + 21.912 * o + 13.78 * a - 6.566 * c)) - 35e-7 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 24e-7 * Math.cos(y * (149.8932 + 337465.5434 * t - 87.113 * o - 6.453 * a + 3.028 * c)) + 24e-7 * Math.cos(y * (170.9849 - 930404.9848 * t + 66.523 * o + 0.608 * a - 0.232 * c)), p = -0.0203 * Math.cos(y * (125 - 1934.1 * t)) + 34e-4 * Math.cos(y * (220.2 - 1935.5 * t)), w = 0.0449858 + d + 1e-3 * p, P = -15.448 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 9.642 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 2.721 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 2.607 * Math.sin(y * (66.5106 + 349471.8432 * t - 335.112 * o - 35.715 * a + 16.854 * c)) + 2.085 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 1.477 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 0.968 * Math.sin(y * (291.5472 - 127727.0245 * t - 425.082 * o - 50.062 * a + 23.651 * c)) - 0.949 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 0.703 * Math.sin(y * (167.2476 + 762807.1986 * t - 457.683 * o - 46.398 * a + 21.882 * c)) - 0.66 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 0.577 * Math.sin(y * (190.8102 - 541062.3799 * t - 302.511 * o - 39.379 * a + 18.623 * c)) - 0.524 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) - 0.482 * Math.sin(y * (32.2842 + 285608.3309 * t - 547.653 * o - 60.746 * a + 28.679 * c)) + 0.452 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 0.381 * Math.sin(y * (302.211 + 12400060662e-4 * t - 367.713 * o - 32.051 * a + 15.085 * c)) - 0.342 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 0.312 * Math.sin(y * (44.8902 + 14315966029e-4 * t + 269.911 * o + 43.043 * a - 20.392 * c)) + 0.282 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) + 0.255 * Math.sin(y * (203.9449 + 790671.6605 * t - 243.606 * o - 21.408 * a + 10.057 * c)) + 0.252 * Math.sin(y * (68.9815 + 313472.7929 * t - 333.576 * o - 35.756 * a + 16.854 * c)) - 0.211 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 0.193 * Math.sin(y * (267.9846 + 1176142554e-3 * t - 580.254 * o - 57.082 * a + 26.911 * c)) + 0.191 * Math.sin(y * (133.0212 + 698943.6863 * t - 670.224 * o - 71.429 * a + 33.708 * c)) - 0.184 * Math.sin(y * (55.8468 - 10182612475e-4 * t - 392.482 * o - 53.726 * a + 25.42 * c)) + 0.182 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) - 0.158 * Math.sin(y * (257.3208 - 191590.5367 * t - 637.623 * o - 75.093 * a + 35.477 * c)) + 0.148 * Math.sin(y * (156.5838 - 604925.8921 * t - 515.053 * o - 64.41 * a + 30.448 * c)) - 0.111 * Math.sin(y * (169.7185 + 726808.1483 * t - 456.147 * o - 46.439 * a + 21.882 * c)) + 0.101 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 0.1 * Math.sin(y * (358.0578 + 221744.8187 * t - 760.194 * o - 85.777 * a + 40.505 * c)) + 0.087 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) + 0.08 * Math.sin(y * (42.948 + 16533414216e-4 * t - 490.283 * o - 42.734 * a + 20.113 * c)) + 0.08 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) + 0.077 * Math.sin(y * (294.0181 - 163726.0747 * t - 423.546 * o - 50.103 * a + 23.651 * c)) - 0.073 * Math.sin(y * (280.8834 - 14954601151e-4 * t - 482.452 * o - 68.074 * a + 32.217 * c)) - 0.071 * Math.sin(y * (304.6819 + 12040070159e-4 * t - 366.177 * o - 32.092 * a + 15.085 * c)) - 0.069 * Math.sin(y * (233.7582 + 11122790417e-4 * t - 792.795 * o - 82.113 * a + 38.736 * c)) - 0.067 * Math.sin(y * (34.7551 + 249609.2807 * t - 546.117 * o - 60.787 * a + 28.679 * c)) - 0.067 * Math.sin(y * (263.6238 + 381403.5993 * t - 228.841 * o - 23.199 * a + 10.941 * c)) + 0.055 * Math.sin(y * (21.6203 - 10821247597e-4 * t - 605.023 * o - 78.757 * a + 37.246 * c)) + 0.055 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 0.054 * Math.sin(y * (8.7216 + 15894779094e-4 * t - 702.824 * o - 67.766 * a + 31.939 * c)) - 0.052 * Math.sin(y * (179.8536 + 19087954705e-4 * t + 359.881 * o + 57.39 * a - 27.189 * c)) - 0.05 * Math.sin(y * (98.7948 + 635080.1741 * t - 882.765 * o - 96.461 * a + 45.533 * c)) - 0.049 * Math.sin(y * (128.6604 - 95795.2683 * t - 318.812 * o - 37.547 * a + 17.738 * c)) - 0.047 * Math.sin(y * (17.3544 + 425341.6552 * t - 370.57 * o - 39.946 * a + 18.854 * c)) - 0.044 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)) - 0.043 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 0.042 * Math.sin(y * (270.4555 + 11401435037e-4 * t - 578.718 * o - 57.123 * a + 26.911 * c)) - 0.042 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) - 0.041 * Math.sin(y * (122.3573 - 668789.4043 * t - 727.594 * o - 89.441 * a + 42.274 * c)) - 0.04 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) + 0.038 * Math.sin(y * (135.4921 + 662944.6361 * t - 668.688 * o - 71.47 * a + 33.708 * c)) - 0.037 * Math.sin(y * (242.391 - 51857.2124 * t - 460.54 * o - 54.293 * a + 25.652 * c)) + 0.036 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) + 0.035 * Math.sin(y * (223.0943 - 255454.0489 * t - 850.164 * o - 100.124 * a + 47.302 * c)) - 0.034 * Math.sin(y * (193.2811 - 577061.4302 * t - 300.976 * o - 39.419 * a + 18.623 * c)) + 0.031 * Math.sin(y * (87.6023 - 918398.685 * t - 181.476 * o - 28.654 * a + 13.594 * c)), E = 2.4 * Math.sin(y * (103.2 + 377336.3 * t)), m = 83.353 + 4069.0137 * t - 103.238 * o - 12.492 * a + 5.263 * c + P + 1e-3 * t * E, S = -1.4979 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) - 0.15 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 0.1226 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 0.1176 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) - 0.0801 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) - 0.0616 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 0.049 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) + 0.0409 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 0.0327 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 0.0324 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) + 0.0196 * Math.sin(y * (98.3124 - 151739.624 * t + 70.916 * o + 8.462 * a - 4.001 * c)) + 0.018 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 0.015 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 0.015 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 78e-4 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) - 45e-4 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 44e-4 * Math.sin(y * (321.5076 + 14436029027e-4 * t + 21.912 * o + 13.78 * a - 6.566 * c)) - 42e-4 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 31e-4 * Math.sin(y * (170.9849 - 930404.9848 * t + 66.523 * o + 0.608 * a - 0.232 * c)) + 31e-4 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) + 29e-4 * Math.sin(y * (222.612 - 10422738471e-4 * t + 103.516 * o + 4.798 * a - 2.232 * c)) + 28e-4 * Math.sin(y * (184.0733 + 10024030853e-4 * t - 69.594 * o - 0.526 * a + 0.232 * c)), A = 25.9 * Math.sin(y * (125 - 1934.1 * t)) - 4.3 * Math.sin(y * (220.2 - 1935.5 * t)), v = 0.38 * Math.sin(y * (357.5 + 35999.1 * t)), M = 125.0446 - 1934.13618 * t + 20.762 * o + 2.139 * a - 1.65 * c + S + 1e-3 * (A + v * t), N = -0.92581 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 0.33262 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 0.18402 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) + 0.11007 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) - 0.06055 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 0.04741 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 0.03086 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 0.02184 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) + 0.01645 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) + 0.01022 * Math.sin(y * (233.2295 + 926533.2733 * t - 34.136 * o + 3.705 * a - 1.769 * c)) - 756e-5 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) - 53e-4 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) - 496e-5 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 472e-5 * Math.sin(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 271e-5 * Math.sin(y * (240.6422 + 818536.1225 * t - 29.529 * o + 3.582 * a - 1.769 * c)) + 264e-5 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) - 254e-5 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) + 234e-5 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) - 22e-4 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) - 202e-5 * Math.sin(y * (355.0582 + 71998.1006 * t - 3.072 * o + 0.082 * a + 0 * c)) + 167e-5 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 143e-5 * Math.sin(y * (173.5506 + 13358013346e-4 * t - 48.901 * o + 5.496 * a - 2.653 * c)) - 121e-5 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) - 116e-5 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 102e-5 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) - 9e-4 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 86e-5 * Math.sin(y * (338.9083 + 12678705281e-4 * t - 153.636 * o - 7.061 * a + 3.259 * c)) - 78e-5 * Math.sin(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 69e-5 * Math.sin(y * (323.3027 - 27864.4619 * t - 214.077 * o - 24.99 * a + 11.826 * c)) + 66e-5 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 65e-5 * Math.sin(y * (38.5872 + 858602.4669 * t - 138.871 * o - 8.852 * a + 4.144 * c)) - 6e-4 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 54e-5 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) - 52e-5 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 48e-5 * Math.sin(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)) - 41e-5 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) - 33e-5 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 3e-4 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)), D = 3.96 * Math.sin(y * (119.7 + 131.8 * t)) + 1.96 * Math.sin(y * (125 - 1934.1 * t)), G = 0.463 * Math.sin(y * (357.5 + 35999.1 * t)) + 0.152 * Math.sin(y * (238.2 + 854535.2 * t)) - 0.071 * Math.sin(y * (27.8 + 131.8 * t)) - 0.055 * Math.sin(y * (103.2 + 377336.3 * t)) - 0.026 * Math.sin(y * (233.2 + 926533.3 * t)), T = 14 * Math.sin(y * (357.5 + 35999.1 * t)) + 5 * Math.sin(y * (238.2 + 854535.2 * t)), $ = 218.31665 + 481267.88134 * t - 13.268 * o + 1.856 * a - 1.534 * c + N + 1e-3 * (D + G * t + T * o);
    return n.a = s, n.e = g, n.i = 2 * Math.asin(w), n.w = wn.normalize(y * (m - M)), n.N = wn.normalize(y * M), n.M = wn.normalize(y * ($ - m)), n;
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
function ui(n) {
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
}, lc = {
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
}, uc = {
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
}, Te = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], lu = function() {
  var n = lc.sol, t = "sol", e = {}, r = {}, i, o, a;
  function c(v) {
    return u(v), i === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, c) : (l(), c);
  }
  var u = function(v) {
    var M, N = r.ephemeris = {};
    v && (v instanceof Date ? M = new Date(v.valueOf()) : M = ui(v)), M || (M = /* @__PURE__ */ new Date()), N.jd = m(M), M = ui(e.ep), M || (M = ui("2000-01-01")), N.jd0 = m(M), N.d = N.jd - N.jd0, N.cy = N.d / 36525;
  }, l = function() {
    var v, M = r.ephemeris;
    if (i === "lun") {
      if (M = S(M), !M) return;
    } else {
      for (var N = 0; N < Te.length; N++)
        v = Te[N], v in e && ("d" + v in e ? M[v] = e[v] + e["d" + v] * M.cy : v in e && (M[v] = e[v]));
      "M" in M && !("dM" in M) && "n" in M && (M.M += M.n * M.d);
    }
    g(), h(), P();
  };
  c.cartesian = function() {
    return r;
  }, c.spherical = function() {
    return E(), r;
  }, c.equatorial = function(v) {
    return p(v), r;
  }, c.transpose = function() {
    return d(), r;
  }, c.elements = function(v) {
    var M;
    if (!arguments.length || arguments[0] === void 0) return c;
    for (var N = 0; N < Te.length; N++)
      M = Te[N], M in v && (e[M] = v[M], M === "a" || M === "e" ? e[M] *= 1 : M !== "ref" && M !== "ep" && (e[M] *= bt), "d" + M in v && (M = "d" + M, e[M] = v[M], M === "da" || M === "de" ? e[M] *= 1 : e[M] *= bt));
    return c;
  }, c.params = function(v) {
    if (!arguments.length) return c;
    for (var M in v)
      M in v && v[M] !== "elements" && (r[M] = v[M]);
    return c;
  }, c.parentBody = function(v) {
    return arguments.length ? (t = v, n = lc[t], c) : t;
  }, c.id = function(v) {
    return arguments.length ? (i = v, a = uc[v], c) : i;
  }, c.Name = function(v) {
    return arguments.length ? (o = v, c) : o;
  }, c.symbol = function(v) {
    return arguments.length ? (a = uc[v], c) : a;
  };
  function s(v, M) {
    for (var N = M > 1 ? v * v : -v * v, D = M * N * v / 6, G = (1 - M) * v - D, T = 4; Math.abs(D) > 1e-15; )
      D *= N / (T * (T + 1)), G -= D, T += 2;
    return G;
  }
  function f() {
    var v = r.ephemeris, M, N, D, G, T = v.e, $ = v.M, _ = 1e-8, F = 0, z = 1.9, W = !1, J = 0;
    if (!$) return 0;
    if (T < 1 && (($ < -Math.PI || $ > Math.PI) && (G = wn.normalize0($), F = $ - G, $ = G), T < 0.9)) {
      M = Math.atan2(Math.sin($), Math.cos($) - T);
      do
        N = (M - T * Math.sin(M) - $) / (1 - T * Math.cos(M)), M -= N;
      while (Math.abs(N) > _);
      return M;
    }
    if ($ < 0 && ($ = -$, W = !0), M = $, _ = _ * Math.abs(1 - T), _ < 1e-15 && (_ = 1e-15), (T > 0.8 && $ < Math.PI / 3 || T > 1) && (D = $ / Math.abs(1 - T), D * D > 6 * Math.abs(1 - T) && ($ < Math.PI ? D = Math.pow(6 * $, 1 / 3) : D = wn.asinh($ / T)), M = D), T > 1 && $ > 4 && (M = Math.log($)), T < 1)
      for (; Math.abs(z) > _; )
        J++ > 8 ? N = s(M, T) - $ : N = M - T * Math.sin(M) - $, z = -N / (1 - T * Math.cos(M)), M += z;
    else
      for (; Math.abs(z) > _; )
        J++ > 7 ? N = -s(M, T) - $ : N = T * wn.sinh(M) - M - $, z = -N / (T * wn.cosh(M) - 1), M += z;
    return W ? F - M : F + M;
  }
  function h() {
    var v, M, N, D, G, T = r.ephemeris;
    T.e === 1 ? (G = T.jd0 - T.T, D = T.w0 * G * 0.5, M = Math.pow(D + Math.sqrt(D * D + 1), 1 / 3), T.v = 2 * Math.atan(M - 1 / M)) : (T.E = f(), T.e > 1 ? (v = T.e - wn.cosh(T.E), M = wn.sinh(T.E)) : (v = Math.cos(T.E) - T.e, M = Math.sin(T.E)), M *= Math.sqrt(Math.abs(1 - T.e * T.e)), T.v = Math.atan2(M, v)), N = T.q * (1 + T.e), T.r = N / (1 + T.e * Math.cos(T.v));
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
    let M = r.ephemeris, N = v.ephemeris, D = (23.439292 - 0.0130042 * M.cy - 1667e-10 * M.cy * M.cy + 5028e-10 * M.cy * M.cy * M.cy) * bt, G = Math.sin(D), T = Math.cos(D);
    var $ = i === "lun" ? { x: 0, y: 0, z: 0 } : { x: N.x, y: N.y, z: N.z };
    M.xeq = M.x - $.x, M.yeq = (M.y - $.y) * T - (M.z - $.z) * G, M.zeq = (M.y - $.y) * G + (M.z - $.z) * T, M.ra = wn.normalize(Math.atan2(M.yeq, M.xeq)), M.dec = Math.atan2(M.zeq, Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq)), i === "lun" && (M = A(M, N)), M.pos = [M.ra / bt, M.dec / bt], M.rt = Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq + M.zeq * M.zeq), i !== "sol" && (M.mag = w());
  }
  function w() {
    var v = r.ephemeris, M = v.r, N = v.rt, D = Math.acos((M * M + N * N - 1) / (2 * M * N)), G = 0.666 * ((1 - D / Math.PI) * Math.cos(D) + 1 / Math.PI * Math.sin(D)), T = r.H * 1 + 5 * Math.log(M * N) * Math.LOG10E - 2.5 * Math.log(G) * Math.LOG10E;
    return T;
  }
  function P() {
    var v = r.ephemeris, M = v.v + v.w;
    return v.x = v.r * (Math.cos(v.N) * Math.cos(M) - Math.sin(v.N) * Math.sin(M) * Math.cos(v.i)), v.y = v.r * (Math.sin(v.N) * Math.cos(M) + Math.cos(v.N) * Math.sin(M) * Math.cos(v.i)), v.z = v.r * (Math.sin(M) * Math.sin(v.i)), r;
  }
  function E() {
    var v = r.ephemeris, M = Math.atan2(v.y, v.x), N = Math.atan2(v.z, Math.sqrt(v.x * v.x + v.y * v.y));
    return v.l = wn.normalize(M), v.b = N, r;
  }
  function m(v) {
    var M = v.getUTCFullYear(), N = v.getUTCMonth() + 1, D = v.getUTCDate(), G = (v.getUTCHours() - 12 + v.getUTCMinutes() / 60 + v.getUTCSeconds() / 3600) / 24, T = -4799;
    if (M < T) return -1;
    var $ = Math.floor((14 - N) / 12), _ = M + 4800 - $, F = N + 12 * $ - 3, z = D + Math.floor((153 * F + 2) / 5) + 365 * _ + Math.floor(_ / 4) - Math.floor(_ / 100) + Math.floor(_ / 400) - 32045;
    return z + G;
  }
  function S(v) {
    if (typeof ze < "u") return ze.elements(v);
  }
  function A(v, M) {
    if (E(), typeof ze < "u") return ze.corr(v, M);
  }
  return c;
};
function v2(n) {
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
function w2(n, t) {
  const e = [];
  for (let r in n) {
    if (!Object.keys(n).includes(r) || t.planets.which.indexOf(r) === -1)
      continue;
    const i = lu().id(r);
    i.elements(n[r].elements[0]).params(n[r]), r !== "ter" && e.push(i);
  }
  return e;
}
function y2() {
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
  }, t = lu().id("ter");
  return t.elements(n.elements[0]).params(n), t;
}
const M2 = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((n) => n * ht),
  "inverse ecliptic": [90, 23.4393, -90].map((n) => n * ht),
  galactic: [-167.1405, 62.8717, 122.9319].map((n) => n * ht),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((n) => n * ht),
  supergalactic: [283.7542, 74.2911, 26.4504].map((n) => n * ht),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((n) => n * ht)
}, m2 = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function S2(n, t) {
  if (!t)
    return n;
  var e, r, i;
  const o = 1e-5;
  let a = n[0];
  a < 0 && (a += Math.PI * 2);
  let c = n[1];
  a -= t[0];
  let u = t[1], l = t[2];
  e = Math.sin(c) * Math.sin(u) - Math.cos(c) * Math.cos(u) * Math.cos(a), Math.abs(e) < o && (e = -Math.cos(c + u) + Math.cos(c) * Math.cos(u) * (1 - Math.cos(a))), r = -Math.cos(c) * Math.sin(a);
  let s;
  e !== 0 || r !== 0 ? s = Math.atan2(r, e) : s = a - Math.PI;
  let f = l + s;
  f > Math.PI && (f -= Math.PI * 2);
  let h;
  return a % Math.PI === 0 ? (h = c + Math.cos(a) * u, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (i = Math.sin(c) * Math.cos(u) + Math.cos(c) * Math.sin(u) * Math.cos(a), Math.abs(i) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), i < 0 && (h *= -1)) : h = Math.asin(i)), [f, h, 0];
}
function uu(n, t) {
  return S2(n.map((e) => e * ht), t).map((e) => e / ht);
}
function Xi(n, t) {
  return n.map((e) => uu(e, t));
}
function sc(n, t) {
  return n.map((e) => Xi(e, t));
}
function pt(n, t, e) {
  if (e === "equatorial")
    return t;
  let r = [];
  const i = M2[e];
  switch (n) {
    case "Point":
      r = uu(t, i);
      break;
    case "LineString":
      r.push(Xi(t, i));
      break;
    case "MultiLineString":
      r = sc(t, i);
      break;
    case "Polygon":
      r.push(Xi(t[0], i));
      break;
    case "MultiPolygon":
      r.push(sc(t[0], i));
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
const ne = function(n) {
  return [n.rightAscension > 180 ? n.rightAscension - 360 : n.rightAscension, n.declination, 0];
}, b2 = function(n, t, e) {
  const r = us.getJulianDay(n), i = ss.transformHorizontalToEquatorial(r, t, e);
  return ne(i);
}, k2 = function(n) {
  const t = su(ac, {
    theme: ac.theme,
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
      zoom: { extent: of, level: af }
    },
    dataLoader: p2(t.dataurl),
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
    customData: Xl,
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
function P2(n) {
  n.parentElement = "#onekiloparsec-skymaps-js", n.canvas = ic(n.parentElement).append("canvas").style("position", "relative"), n.ctx = n.canvas.node().getContext("2d"), n.container = ic(n.parentElement).append("container");
}
function si(n, t) {
  return {
    ...n,
    ...t,
    mw: {
      ...n.mw,
      ...t.mw,
      style: {
        ...n.mw.style,
        ...t.mw?.style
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
        ...t.stars?.style
      }
    },
    planets: {
      ...n.planets,
      ...t.planets,
      symbolStyle: {
        ...n.planets.symbolStyle,
        ...t.planets?.symbolStyle
      },
      nameStyle: {
        ...n.planets.nameStyle,
        ...t.planets?.nameStyle
      }
    },
    constellations: {
      ...n.constellations,
      ...t.constellations,
      nameStyle: {
        ...n.constellations.nameStyle,
        ...t.constellations?.nameStyle
      },
      lineStyle: {
        ...n.constellations.lineStyle,
        ...t.constellations?.lineStyle
      },
      boundStyle: {
        ...n.constellations.boundStyle,
        ...t.constellations?.boundStyle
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
        ...t.customPoints?.markerStyle
      },
      capsuleStyle: {
        ...n.customPoints.capsuleStyle,
        ...t.customPoints?.capsuleStyle
      },
      textStyle: {
        ...n.customPoints.textStyle,
        ...t.customPoints?.textStyle
      }
    },
    customLines: {
      ...n.customLines,
      ...t.customLines,
      style: {
        ...n.customLines.style,
        ...t.customLines?.style
      },
      capsuleStyle: {
        ...n.customLines.capsuleStyle,
        ...t.customLines?.capsuleStyle
      },
      textStyle: {
        ...n.customLines.textStyle,
        ...t.customLines?.textStyle
      },
      icon: {
        ...n.customLines.icon,
        ...t.customLines?.icon
      }
    },
    lines: {
      ...n.lines,
      ...t.lines,
      graticule: {
        ...n.lines.graticule,
        ...t.lines?.graticule
      },
      equatorial: {
        ...n.lines.equatorial,
        ...t.lines?.equatorial
      },
      ecliptic: {
        ...n.lines.ecliptic,
        ...t.lines?.ecliptic
      },
      galactic: {
        ...n.lines.galactic,
        ...t.lines?.galactic
      },
      supergalactic: {
        ...n.lines.supergalactic,
        ...t.lines?.supergalactic
      }
    }
  };
}
function su(n, t) {
  if (!t)
    return si(n, {});
  const e = t.theme;
  if (e !== void 0 && !ci(e))
    throw new Error(`Unknown skymap theme "${String(e)}".`);
  let r = n;
  ci(e) && (r = si(n, {
    ...s2(e),
    theme: e
  }));
  const i = { ...t };
  delete i.theme;
  const o = si(r, i);
  return ci(e) ? { ...o, theme: e } : o;
}
function x2(n, t) {
  return Math.round(Math.pow(10, t) * n) / Math.pow(10, t);
}
function ir(n) {
  if (n === null || n.length <= 0)
    return [0, 0, 0];
  const t = [0, 0, 0];
  return n[2] || (n[2] = 0), [t[0] - n[0], t[1] - n[1], t[2] + n[2]];
}
function E2(n, t) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return n = (n * r + e) % e, t = (t * r + e) % e, Math.abs(n - t) > Math.PI && (n > t ? n = n - e : t > n && (t = t - e)), Ro(n / r, t / r);
}
function R2(n, t) {
  const e = pt("Point", ne(n), t);
  return e[2] = 0, e;
}
function A2(n, t, e, r) {
  const i = pt("Point", b2(t, n, e), r);
  return i[2] = 0, i;
}
function or(n, t, e) {
  const r = A2({ altitude: 90, azimuth: 0 }, n, t, e);
  return r[2] = 0, r;
}
function L2(n) {
  const t = -n[1];
  let e = n[0] + 180;
  return e > 180 && (e -= 360), [e, t - 1e-3];
}
function Wn(n, t) {
  for (let e of t)
    n.container.selectAll(n.parentElement + " ." + e).remove();
}
function z2(n) {
  Wn(n, ["graticule", "graticule_lon", "graticule_lat"]);
}
function T2(n) {
  Wn(n, Object.keys(n.config.lines).filter((t) => t !== "graticule"));
}
function N2(n) {
  Wn(n, ["mw", "mwbg"]);
}
function I2(n) {
  Wn(n, ["constname"]);
}
function $2(n) {
  Wn(n, ["boundaryline"]);
}
function D2(n) {
  Wn(n, ["constline"]);
}
function q2(n) {
  n.drawComponents.stars = [], Wn(n, ["star"]);
}
function _2(n) {
  n.drawComponents.dsos = [], Wn(n, ["dso"]);
}
function F2(n) {
  Wn(n, ["planet"]);
}
var V = 1e-6, fe = 1e-12, Z = Math.PI, fn = Z / 2, ar = Z / 4, Rn = Z * 2, on = 180 / Z, U = Z / 180, nn = Math.abs, jt = Math.atan, An = Math.atan2, H = Math.cos, Ne = Math.ceil, fu = Math.exp, Yi = Math.hypot, cr = Math.log, fi = Math.pow, O = Math.sin, Fn = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, vn = Math.sqrt, To = Math.tan;
function hu(n) {
  return n > 1 ? 0 : n < -1 ? Z : Math.acos(n);
}
function Ln(n) {
  return n > 1 ? fn : n < -1 ? -fn : Math.asin(n);
}
function fc(n) {
  return (n = O(n / 2)) * n;
}
function ln() {
}
function lr(n, t) {
  n && gc.hasOwnProperty(n.type) && gc[n.type](n, t);
}
var hc = {
  Feature: function(n, t) {
    lr(n.geometry, t);
  },
  FeatureCollection: function(n, t) {
    for (var e = n.features, r = -1, i = e.length; ++r < i; ) lr(e[r].geometry, t);
  }
}, gc = {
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
    Zi(n.coordinates, t, 0);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) Zi(e[r], t, 0);
  },
  Polygon: function(n, t) {
    dc(n.coordinates, t);
  },
  MultiPolygon: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) dc(e[r], t);
  },
  GeometryCollection: function(n, t) {
    for (var e = n.geometries, r = -1, i = e.length; ++r < i; ) lr(e[r], t);
  }
};
function Zi(n, t, e) {
  var r = -1, i = n.length - e, o;
  for (t.lineStart(); ++r < i; ) o = n[r], t.point(o[0], o[1], o[2]);
  t.lineEnd();
}
function dc(n, t) {
  var e = -1, r = n.length;
  for (t.polygonStart(); ++e < r; ) Zi(n[e], t, 1);
  t.polygonEnd();
}
function Tn(n, t) {
  n && hc.hasOwnProperty(n.type) ? hc[n.type](n, t) : lr(n, t);
}
var ur = new mn(), sr = new mn(), gu, du, Qi, Ji, Ki, Qn = {
  point: ln,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: function() {
    ur = new mn(), Qn.lineStart = C2, Qn.lineEnd = O2;
  },
  polygonEnd: function() {
    var n = +ur;
    sr.add(n < 0 ? Rn + n : n), this.lineStart = this.lineEnd = this.point = ln;
  },
  sphere: function() {
    sr.add(Rn);
  }
};
function C2() {
  Qn.point = G2;
}
function O2() {
  pu(gu, du);
}
function G2(n, t) {
  Qn.point = pu, gu = n, du = t, n *= U, t *= U, Qi = n, Ji = H(t = t / 2 + ar), Ki = O(t);
}
function pu(n, t) {
  n *= U, t *= U, t = t / 2 + ar;
  var e = n - Qi, r = e >= 0 ? 1 : -1, i = r * e, o = H(t), a = O(t), c = Ki * a, u = Ji * o + c * H(i), l = c * r * O(i);
  ur.add(An(l, u)), Qi = n, Ji = o, Ki = a;
}
function H2(n) {
  return sr = new mn(), Tn(n, Qn), sr * 2;
}
function fr(n) {
  return [An(n[1], n[0]), Ln(n[2])];
}
function xt(n) {
  var t = n[0], e = n[1], r = H(e);
  return [r * H(t), r * O(t), O(e)];
}
function Ie(n, t) {
  return n[0] * t[0] + n[1] * t[1] + n[2] * t[2];
}
function _t(n, t) {
  return [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]];
}
function hi(n, t) {
  n[0] += t[0], n[1] += t[1], n[2] += t[2];
}
function $e(n, t) {
  return [n[0] * t, n[1] * t, n[2] * t];
}
function hr(n) {
  var t = vn(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
  n[0] /= t, n[1] /= t, n[2] /= t;
}
var cn, zn, sn, Dn, St, vu, wu, $t, te, gt, ct, et = {
  point: no,
  lineStart: pc,
  lineEnd: vc,
  polygonStart: function() {
    et.point = Mu, et.lineStart = j2, et.lineEnd = W2, te = new mn(), Qn.polygonStart();
  },
  polygonEnd: function() {
    Qn.polygonEnd(), et.point = no, et.lineStart = pc, et.lineEnd = vc, ur < 0 ? (cn = -(sn = 180), zn = -(Dn = 90)) : te > V ? Dn = 90 : te < -V && (zn = -90), ct[0] = cn, ct[1] = sn;
  },
  sphere: function() {
    cn = -(sn = 180), zn = -(Dn = 90);
  }
};
function no(n, t) {
  gt.push(ct = [cn = n, sn = n]), t < zn && (zn = t), t > Dn && (Dn = t);
}
function yu(n, t) {
  var e = xt([n * U, t * U]);
  if ($t) {
    var r = _t($t, e), i = [r[1], -r[0], 0], o = _t(i, r);
    hr(o), o = fr(o);
    var a = n - St, c = a > 0 ? 1 : -1, u = o[0] * on * c, l, s = nn(a) > 180;
    s ^ (c * St < u && u < c * n) ? (l = o[1] * on, l > Dn && (Dn = l)) : (u = (u + 360) % 360 - 180, s ^ (c * St < u && u < c * n) ? (l = -o[1] * on, l < zn && (zn = l)) : (t < zn && (zn = t), t > Dn && (Dn = t))), s ? n < St ? $n(cn, n) > $n(cn, sn) && (sn = n) : $n(n, sn) > $n(cn, sn) && (cn = n) : sn >= cn ? (n < cn && (cn = n), n > sn && (sn = n)) : n > St ? $n(cn, n) > $n(cn, sn) && (sn = n) : $n(n, sn) > $n(cn, sn) && (cn = n);
  } else
    gt.push(ct = [cn = n, sn = n]);
  t < zn && (zn = t), t > Dn && (Dn = t), $t = e, St = n;
}
function pc() {
  et.point = yu;
}
function vc() {
  ct[0] = cn, ct[1] = sn, et.point = no, $t = null;
}
function Mu(n, t) {
  if ($t) {
    var e = n - St;
    te.add(nn(e) > 180 ? e + (e > 0 ? 360 : -360) : e);
  } else
    vu = n, wu = t;
  Qn.point(n, t), yu(n, t);
}
function j2() {
  Qn.lineStart();
}
function W2() {
  Mu(vu, wu), Qn.lineEnd(), nn(te) > V && (cn = -(sn = 180)), ct[0] = cn, ct[1] = sn, $t = null;
}
function $n(n, t) {
  return (t -= n) < 0 ? t + 360 : t;
}
function V2(n, t) {
  return n[0] - t[0];
}
function wc(n, t) {
  return n[0] <= n[1] ? n[0] <= t && t <= n[1] : t < n[0] || n[1] < t;
}
function mu(n) {
  var t, e, r, i, o, a, c;
  if (Dn = sn = -(cn = zn = 1 / 0), gt = [], Tn(n, et), e = gt.length) {
    for (gt.sort(V2), t = 1, r = gt[0], o = [r]; t < e; ++t)
      i = gt[t], wc(r, i[0]) || wc(r, i[1]) ? ($n(r[0], i[1]) > $n(r[0], r[1]) && (r[1] = i[1]), $n(i[0], r[1]) > $n(r[0], r[1]) && (r[0] = i[0])) : o.push(r = i);
    for (a = -1 / 0, e = o.length - 1, t = 0, r = o[e]; t <= e; r = i, ++t)
      i = o[t], (c = $n(r[1], i[0])) > a && (a = c, cn = i[0], sn = r[1]);
  }
  return gt = ct = null, cn === 1 / 0 || zn === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[cn, zn], [sn, Dn]];
}
var Xt, gr, dr, pr, vr, wr, yr, Mr, to, eo, ro, Su, bu, kn, Pn, xn, jn = {
  sphere: ln,
  point: No,
  lineStart: yc,
  lineEnd: Mc,
  polygonStart: function() {
    jn.lineStart = X2, jn.lineEnd = Y2;
  },
  polygonEnd: function() {
    jn.lineStart = yc, jn.lineEnd = Mc;
  }
};
function No(n, t) {
  n *= U, t *= U;
  var e = H(t);
  Se(e * H(n), e * O(n), O(t));
}
function Se(n, t, e) {
  ++Xt, dr += (n - dr) / Xt, pr += (t - pr) / Xt, vr += (e - vr) / Xt;
}
function yc() {
  jn.point = U2;
}
function U2(n, t) {
  n *= U, t *= U;
  var e = H(t);
  kn = e * H(n), Pn = e * O(n), xn = O(t), jn.point = B2, Se(kn, Pn, xn);
}
function B2(n, t) {
  n *= U, t *= U;
  var e = H(t), r = e * H(n), i = e * O(n), o = O(t), a = An(vn((a = Pn * o - xn * i) * a + (a = xn * r - kn * o) * a + (a = kn * i - Pn * r) * a), kn * r + Pn * i + xn * o);
  gr += a, wr += a * (kn + (kn = r)), yr += a * (Pn + (Pn = i)), Mr += a * (xn + (xn = o)), Se(kn, Pn, xn);
}
function Mc() {
  jn.point = No;
}
function X2() {
  jn.point = Z2;
}
function Y2() {
  ku(Su, bu), jn.point = No;
}
function Z2(n, t) {
  Su = n, bu = t, n *= U, t *= U, jn.point = ku;
  var e = H(t);
  kn = e * H(n), Pn = e * O(n), xn = O(t), Se(kn, Pn, xn);
}
function ku(n, t) {
  n *= U, t *= U;
  var e = H(t), r = e * H(n), i = e * O(n), o = O(t), a = Pn * o - xn * i, c = xn * r - kn * o, u = kn * i - Pn * r, l = Yi(a, c, u), s = Ln(l), f = l && -s / l;
  to.add(f * a), eo.add(f * c), ro.add(f * u), gr += s, wr += s * (kn + (kn = r)), yr += s * (Pn + (Pn = i)), Mr += s * (xn + (xn = o)), Se(kn, Pn, xn);
}
function Wt(n) {
  Xt = gr = dr = pr = vr = wr = yr = Mr = 0, to = new mn(), eo = new mn(), ro = new mn(), Tn(n, jn);
  var t = +to, e = +eo, r = +ro, i = Yi(t, e, r);
  return i < fe && (t = wr, e = yr, r = Mr, gr < V && (t = dr, e = pr, r = vr), i = Yi(t, e, r), i < fe) ? [NaN, NaN] : [An(e, t) * on, Ln(r / i) * on];
}
function zt(n) {
  return function() {
    return n;
  };
}
function io(n, t) {
  function e(r, i) {
    return r = n(r, i), t(r[0], r[1]);
  }
  return n.invert && t.invert && (e.invert = function(r, i) {
    return r = t.invert(r, i), r && n.invert(r[0], r[1]);
  }), e;
}
function oo(n, t) {
  return nn(n) > Z && (n -= Math.round(n / Rn) * Rn), [n, t];
}
oo.invert = oo;
function Io(n, t, e) {
  return (n %= Rn) ? t || e ? io(Sc(n), bc(t, e)) : Sc(n) : t || e ? bc(t, e) : oo;
}
function mc(n) {
  return function(t, e) {
    return t += n, nn(t) > Z && (t -= Math.round(t / Rn) * Rn), [t, e];
  };
}
function Sc(n) {
  var t = mc(n);
  return t.invert = mc(-n), t;
}
function bc(n, t) {
  var e = H(n), r = O(n), i = H(t), o = O(t);
  function a(c, u) {
    var l = H(u), s = H(c) * l, f = O(c) * l, h = O(u), g = h * e + s * r;
    return [
      An(f * i - g * o, s * e - h * r),
      Ln(g * i + f * o)
    ];
  }
  return a.invert = function(c, u) {
    var l = H(u), s = H(c) * l, f = O(c) * l, h = O(u), g = h * i - f * o;
    return [
      An(f * i + h * o, s * e + g * r),
      Ln(g * e - s * r)
    ];
  }, a;
}
function Ft(n) {
  n = Io(n[0] * U, n[1] * U, n.length > 2 ? n[2] * U : 0);
  function t(e) {
    return e = n(e[0] * U, e[1] * U), e[0] *= on, e[1] *= on, e;
  }
  return t.invert = function(e) {
    return e = n.invert(e[0] * U, e[1] * U), e[0] *= on, e[1] *= on, e;
  }, t;
}
function Pu(n, t, e, r, i, o) {
  if (e) {
    var a = H(t), c = O(t), u = r * e;
    i == null ? (i = t + r * Rn, o = t - u / 2) : (i = kc(a, i), o = kc(a, o), (r > 0 ? i < o : i > o) && (i += r * Rn));
    for (var l, s = i; r > 0 ? s > o : s < o; s -= u)
      l = fr([a, -c * H(s), -c * O(s)]), n.point(l[0], l[1]);
  }
}
function kc(n, t) {
  t = xt(t), t[0] -= n, hr(t);
  var e = hu(-t[1]);
  return ((-t[2] < 0 ? -e : e) + Rn - V) % Rn;
}
function he() {
  var n = zt([0, 0]), t = zt(90), e = zt(2), r, i, o = { point: a };
  function a(u, l) {
    r.push(u = i(u, l)), u[0] *= on, u[1] *= on;
  }
  function c() {
    var u = n.apply(this, arguments), l = t.apply(this, arguments) * U, s = e.apply(this, arguments) * U;
    return r = [], i = Io(-u[0] * U, -u[1] * U, 0).invert, Pu(o, l, s, 1), u = { type: "Polygon", coordinates: [r] }, r = i = null, u;
  }
  return c.center = function(u) {
    return arguments.length ? (n = typeof u == "function" ? u : zt([+u[0], +u[1]]), c) : n;
  }, c.radius = function(u) {
    return arguments.length ? (t = typeof u == "function" ? u : zt(+u), c) : t;
  }, c.precision = function(u) {
    return arguments.length ? (e = typeof u == "function" ? u : zt(+u), c) : e;
  }, c;
}
function xu() {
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
function He(n, t) {
  return nn(n[0] - t[0]) < V && nn(n[1] - t[1]) < V;
}
function De(n, t, e, r) {
  this.x = n, this.z = t, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function Eu(n, t, e, r, i) {
  var o = [], a = [], c, u;
  if (n.forEach(function(d) {
    if (!((p = d.length - 1) <= 0)) {
      var p, w = d[0], P = d[p], E;
      if (He(w, P)) {
        if (!w[2] && !P[2]) {
          for (i.lineStart(), c = 0; c < p; ++c) i.point((w = d[c])[0], w[1]);
          i.lineEnd();
          return;
        }
        P[0] += 2 * V;
      }
      o.push(E = new De(w, d, null, !0)), a.push(E.o = new De(w, null, E, !1)), o.push(E = new De(P, d, null, !1)), a.push(E.o = new De(P, null, E, !0));
    }
  }), !!o.length) {
    for (a.sort(t), Pc(o), Pc(a), c = 0, u = a.length; c < u; ++c)
      a[c].e = e = !e;
    for (var l = o[0], s, f; ; ) {
      for (var h = l, g = !0; h.v; ) if ((h = h.n) === l) return;
      s = h.z, i.lineStart();
      do {
        if (h.v = h.o.v = !0, h.e) {
          if (g)
            for (c = 0, u = s.length; c < u; ++c) i.point((f = s[c])[0], f[1]);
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
function Pc(n) {
  if (t = n.length) {
    for (var t, e = 0, r = n[0], i; ++e < t; )
      r.n = i = n[e], i.p = r, r = i;
    r.n = i = n[0], i.p = r;
  }
}
function gi(n) {
  return nn(n[0]) <= Z ? n[0] : Fn(n[0]) * ((nn(n[0]) + Z) % Rn - Z);
}
function Ru(n, t) {
  var e = gi(t), r = t[1], i = O(r), o = [O(e), -H(e), 0], a = 0, c = 0, u = new mn();
  i === 1 ? r = fn + V : i === -1 && (r = -fn - V);
  for (var l = 0, s = n.length; l < s; ++l)
    if (h = (f = n[l]).length)
      for (var f, h, g = f[h - 1], d = gi(g), p = g[1] / 2 + ar, w = O(p), P = H(p), E = 0; E < h; ++E, d = S, w = v, P = M, g = m) {
        var m = f[E], S = gi(m), A = m[1] / 2 + ar, v = O(A), M = H(A), N = S - d, D = N >= 0 ? 1 : -1, G = D * N, T = G > Z, $ = w * v;
        if (u.add(An($ * D * O(G), P * M + $ * H(G))), a += T ? N + D * Rn : N, T ^ d >= e ^ S >= e) {
          var _ = _t(xt(g), xt(m));
          hr(_);
          var F = _t(o, _);
          hr(F);
          var z = (T ^ N >= 0 ? -1 : 1) * Ln(F[2]);
          (r > z || r === z && (_[0] || _[1])) && (c += T ^ N >= 0 ? 1 : -1);
        }
      }
  return (a < -V || a < V && u < -fe) ^ c & 1;
}
function Au(n, t, e, r) {
  return function(i) {
    var o = t(i), a = xu(), c = t(a), u = !1, l, s, f, h = {
      point: g,
      lineStart: p,
      lineEnd: w,
      polygonStart: function() {
        h.point = P, h.lineStart = E, h.lineEnd = m, s = [], l = [];
      },
      polygonEnd: function() {
        h.point = g, h.lineStart = p, h.lineEnd = w, s = xo(s);
        var S = Ru(l, r);
        s.length ? (u || (i.polygonStart(), u = !0), Eu(s, J2, S, e, i)) : S && (u || (i.polygonStart(), u = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), u && (i.polygonEnd(), u = !1), s = l = null;
      },
      sphere: function() {
        i.polygonStart(), i.lineStart(), e(null, null, 1, i), i.lineEnd(), i.polygonEnd();
      }
    };
    function g(S, A) {
      n(S, A) && i.point(S, A);
    }
    function d(S, A) {
      o.point(S, A);
    }
    function p() {
      h.point = d, o.lineStart();
    }
    function w() {
      h.point = g, o.lineEnd();
    }
    function P(S, A) {
      f.push([S, A]), c.point(S, A);
    }
    function E() {
      c.lineStart(), f = [];
    }
    function m() {
      P(f[0][0], f[0][1]), c.lineEnd();
      var S = c.clean(), A = a.result(), v, M = A.length, N, D, G;
      if (f.pop(), l.push(f), f = null, !!M) {
        if (S & 1) {
          if (D = A[0], (N = D.length - 1) > 0) {
            for (u || (i.polygonStart(), u = !0), i.lineStart(), v = 0; v < N; ++v) i.point((G = D[v])[0], G[1]);
            i.lineEnd();
          }
          return;
        }
        M > 1 && S & 2 && A.push(A.pop().concat(A.shift())), s.push(A.filter(Q2));
      }
    }
    return h;
  };
}
function Q2(n) {
  return n.length > 1;
}
function J2(n, t) {
  return ((n = n.x)[0] < 0 ? n[1] - fn - V : fn - n[1]) - ((t = t.x)[0] < 0 ? t[1] - fn - V : fn - t[1]);
}
const ao = Au(
  function() {
    return !0;
  },
  K2,
  th,
  [-Z, -fn]
);
function K2(n) {
  var t = NaN, e = NaN, r = NaN, i;
  return {
    lineStart: function() {
      n.lineStart(), i = 1;
    },
    point: function(o, a) {
      var c = o > 0 ? Z : -Z, u = nn(o - t);
      nn(u - Z) < V ? (n.point(t, e = (e + a) / 2 > 0 ? fn : -fn), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), n.point(o, e), i = 0) : r !== c && u >= Z && (nn(t - r) < V && (t -= r * V), nn(o - c) < V && (o -= c * V), e = nh(t, e, o, a), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), i = 0), n.point(t = o, e = a), r = c;
    },
    lineEnd: function() {
      n.lineEnd(), t = e = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function nh(n, t, e, r) {
  var i, o, a = O(n - e);
  return nn(a) > V ? jt((O(t) * (o = H(r)) * O(e) - O(r) * (i = H(t)) * O(n)) / (i * o * a)) : (t + r) / 2;
}
function th(n, t, e, r) {
  var i;
  if (n == null)
    i = e * fn, r.point(-Z, i), r.point(0, i), r.point(Z, i), r.point(Z, 0), r.point(Z, -i), r.point(0, -i), r.point(-Z, -i), r.point(-Z, 0), r.point(-Z, i);
  else if (nn(n[0] - t[0]) > V) {
    var o = n[0] < t[0] ? Z : -Z;
    i = e * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
  } else
    r.point(t[0], t[1]);
}
function Lu(n) {
  var t = H(n), e = 2 * U, r = t > 0, i = nn(t) > V;
  function o(s, f, h, g) {
    Pu(g, n, e, h, s, f);
  }
  function a(s, f) {
    return H(s) * H(f) > t;
  }
  function c(s) {
    var f, h, g, d, p;
    return {
      lineStart: function() {
        d = g = !1, p = 1;
      },
      point: function(w, P) {
        var E = [w, P], m, S = a(w, P), A = r ? S ? 0 : l(w, P) : S ? l(w + (w < 0 ? Z : -Z), P) : 0;
        if (!f && (d = g = S) && s.lineStart(), S !== g && (m = u(f, E), (!m || He(f, m) || He(E, m)) && (E[2] = 1)), S !== g)
          p = 0, S ? (s.lineStart(), m = u(E, f), s.point(m[0], m[1])) : (m = u(f, E), s.point(m[0], m[1], 2), s.lineEnd()), f = m;
        else if (i && f && r ^ S) {
          var v;
          !(A & h) && (v = u(E, f, !0)) && (p = 0, r ? (s.lineStart(), s.point(v[0][0], v[0][1]), s.point(v[1][0], v[1][1]), s.lineEnd()) : (s.point(v[1][0], v[1][1]), s.lineEnd(), s.lineStart(), s.point(v[0][0], v[0][1], 3)));
        }
        S && (!f || !He(f, E)) && s.point(E[0], E[1]), f = E, g = S, h = A;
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
  function u(s, f, h) {
    var g = xt(s), d = xt(f), p = [1, 0, 0], w = _t(g, d), P = Ie(w, w), E = w[0], m = P - E * E;
    if (!m) return !h && s;
    var S = t * P / m, A = -t * E / m, v = _t(p, w), M = $e(p, S), N = $e(w, A);
    hi(M, N);
    var D = v, G = Ie(M, D), T = Ie(D, D), $ = G * G - T * (Ie(M, M) - 1);
    if (!($ < 0)) {
      var _ = vn($), F = $e(D, (-G - _) / T);
      if (hi(F, M), F = fr(F), !h) return F;
      var z = s[0], W = f[0], J = s[1], en = f[1], rn;
      W < z && (rn = z, z = W, W = rn);
      var an = W - z, dn = nn(an - Z) < V, Sn = dn || an < V;
      if (!dn && en < J && (rn = J, J = en, en = rn), Sn ? dn ? J + en > 0 ^ F[1] < (nn(F[0] - z) < V ? J : en) : J <= F[1] && F[1] <= en : an > Z ^ (z <= F[0] && F[0] <= W)) {
        var bn = $e(D, (-G + _) / T);
        return hi(bn, M), [F, fr(bn)];
      }
    }
  }
  function l(s, f) {
    var h = r ? n : Z - n, g = 0;
    return s < -h ? g |= 1 : s > h && (g |= 2), f < -h ? g |= 4 : f > h && (g |= 8), g;
  }
  return Au(a, c, o, r ? [0, -n] : [-Z, n - Z]);
}
function eh(n, t, e, r, i, o) {
  var a = n[0], c = n[1], u = t[0], l = t[1], s = 0, f = 1, h = u - a, g = l - c, d;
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
var Yt = 1e9, qe = -Yt;
function Or(n, t, e, r) {
  function i(l, s) {
    return n <= l && l <= e && t <= s && s <= r;
  }
  function o(l, s, f, h) {
    var g = 0, d = 0;
    if (l == null || (g = a(l, f)) !== (d = a(s, f)) || u(l, s) < 0 ^ f > 0)
      do
        h.point(g === 0 || g === 3 ? n : e, g > 1 ? r : t);
      while ((g = (g + f + 4) % 4) !== d);
    else
      h.point(s[0], s[1]);
  }
  function a(l, s) {
    return nn(l[0] - n) < V ? s > 0 ? 0 : 3 : nn(l[0] - e) < V ? s > 0 ? 2 : 1 : nn(l[1] - t) < V ? s > 0 ? 1 : 0 : s > 0 ? 3 : 2;
  }
  function c(l, s) {
    return u(l.x, s.x);
  }
  function u(l, s) {
    var f = a(l, 1), h = a(s, 1);
    return f !== h ? f - h : f === 0 ? s[1] - l[1] : f === 1 ? l[0] - s[0] : f === 2 ? l[1] - s[1] : s[0] - l[0];
  }
  return function(l) {
    var s = l, f = xu(), h, g, d, p, w, P, E, m, S, A, v, M = {
      point: N,
      lineStart: $,
      lineEnd: _,
      polygonStart: G,
      polygonEnd: T
    };
    function N(z, W) {
      i(z, W) && s.point(z, W);
    }
    function D() {
      for (var z = 0, W = 0, J = g.length; W < J; ++W)
        for (var en = g[W], rn = 1, an = en.length, dn = en[0], Sn, bn, mt = dn[0], nt = dn[1]; rn < an; ++rn)
          Sn = mt, bn = nt, dn = en[rn], mt = dn[0], nt = dn[1], bn <= r ? nt > r && (mt - Sn) * (r - bn) > (nt - bn) * (n - Sn) && ++z : nt <= r && (mt - Sn) * (r - bn) < (nt - bn) * (n - Sn) && --z;
      return z;
    }
    function G() {
      s = f, h = [], g = [], v = !0;
    }
    function T() {
      var z = D(), W = v && z, J = (h = xo(h)).length;
      (W || J) && (l.polygonStart(), W && (l.lineStart(), o(null, null, 1, l), l.lineEnd()), J && Eu(h, c, z, o, l), l.polygonEnd()), s = l, h = g = d = null;
    }
    function $() {
      M.point = F, g && g.push(d = []), A = !0, S = !1, E = m = NaN;
    }
    function _() {
      h && (F(p, w), P && S && f.rejoin(), h.push(f.result())), M.point = N, S && s.lineEnd();
    }
    function F(z, W) {
      var J = i(z, W);
      if (g && d.push([z, W]), A)
        p = z, w = W, P = J, A = !1, J && (s.lineStart(), s.point(z, W));
      else if (J && S) s.point(z, W);
      else {
        var en = [E = Math.max(qe, Math.min(Yt, E)), m = Math.max(qe, Math.min(Yt, m))], rn = [z = Math.max(qe, Math.min(Yt, z)), W = Math.max(qe, Math.min(Yt, W))];
        eh(en, rn, n, t, e, r) ? (S || (s.lineStart(), s.point(en[0], en[1])), s.point(rn[0], rn[1]), J || s.lineEnd(), v = !1) : J && (s.lineStart(), s.point(z, W), v = !1);
      }
      E = z, m = W, S = J;
    }
    return M;
  };
}
function rh() {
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
var co, lo, je, We, Ct = {
  sphere: ln,
  point: ln,
  lineStart: ih,
  lineEnd: ln,
  polygonStart: ln,
  polygonEnd: ln
};
function ih() {
  Ct.point = ah, Ct.lineEnd = oh;
}
function oh() {
  Ct.point = Ct.lineEnd = ln;
}
function ah(n, t) {
  n *= U, t *= U, lo = n, je = O(t), We = H(t), Ct.point = ch;
}
function ch(n, t) {
  n *= U, t *= U;
  var e = O(t), r = H(t), i = nn(n - lo), o = H(i), a = O(i), c = r * a, u = We * e - je * r * o, l = je * e + We * r * o;
  co.add(An(vn(c * c + u * u), l)), lo = n, je = e, We = r;
}
function zu(n) {
  return co = new mn(), Tn(n, Ct), +co;
}
var uo = [null, null], lh = { type: "LineString", coordinates: uo };
function Et(n, t) {
  return uo[0] = n, uo[1] = t, zu(lh);
}
var xc = {
  Feature: function(n, t) {
    return mr(n.geometry, t);
  },
  FeatureCollection: function(n, t) {
    for (var e = n.features, r = -1, i = e.length; ++r < i; ) if (mr(e[r].geometry, t)) return !0;
    return !1;
  }
}, Ec = {
  Sphere: function() {
    return !0;
  },
  Point: function(n, t) {
    return Rc(n.coordinates, t);
  },
  MultiPoint: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (Rc(e[r], t)) return !0;
    return !1;
  },
  LineString: function(n, t) {
    return Ac(n.coordinates, t);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (Ac(e[r], t)) return !0;
    return !1;
  },
  Polygon: function(n, t) {
    return Lc(n.coordinates, t);
  },
  MultiPolygon: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (Lc(e[r], t)) return !0;
    return !1;
  },
  GeometryCollection: function(n, t) {
    for (var e = n.geometries, r = -1, i = e.length; ++r < i; ) if (mr(e[r], t)) return !0;
    return !1;
  }
};
function mr(n, t) {
  return n && Ec.hasOwnProperty(n.type) ? Ec[n.type](n, t) : !1;
}
function Rc(n, t) {
  return Et(n, t) === 0;
}
function Ac(n, t) {
  for (var e, r, i, o = 0, a = n.length; o < a; o++) {
    if (r = Et(n[o], t), r === 0 || o > 0 && (i = Et(n[o], n[o - 1]), i > 0 && e <= i && r <= i && (e + r - i) * (1 - Math.pow((e - r) / i, 2)) < fe * i))
      return !0;
    e = r;
  }
  return !1;
}
function Lc(n, t) {
  return !!Ru(n.map(uh), Tu(t));
}
function uh(n) {
  return n = n.map(Tu), n.pop(), n;
}
function Tu(n) {
  return [n[0] * U, n[1] * U];
}
function sh(n, t) {
  return (n && xc.hasOwnProperty(n.type) ? xc[n.type] : mr)(n, t);
}
function zc(n, t, e) {
  var r = dt(n, t - V, e).concat(t);
  return function(i) {
    return r.map(function(o) {
      return [i, o];
    });
  };
}
function Tc(n, t, e) {
  var r = dt(n, t - V, e).concat(t);
  return function(i) {
    return r.map(function(o) {
      return [o, i];
    });
  };
}
function $o() {
  var n, t, e, r, i, o, a, c, u = 10, l = u, s = 90, f = 360, h, g, d, p, w = 2.5;
  function P() {
    return { type: "MultiLineString", coordinates: E() };
  }
  function E() {
    return dt(Ne(r / s) * s, e, s).map(d).concat(dt(Ne(c / f) * f, a, f).map(p)).concat(dt(Ne(t / u) * u, n, u).filter(function(m) {
      return nn(m % s) > V;
    }).map(h)).concat(dt(Ne(o / l) * l, i, l).filter(function(m) {
      return nn(m % f) > V;
    }).map(g));
  }
  return P.lines = function() {
    return E().map(function(m) {
      return { type: "LineString", coordinates: m };
    });
  }, P.outline = function() {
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
  }, P.extent = function(m) {
    return arguments.length ? P.extentMajor(m).extentMinor(m) : P.extentMinor();
  }, P.extentMajor = function(m) {
    return arguments.length ? (r = +m[0][0], e = +m[1][0], c = +m[0][1], a = +m[1][1], r > e && (m = r, r = e, e = m), c > a && (m = c, c = a, a = m), P.precision(w)) : [[r, c], [e, a]];
  }, P.extentMinor = function(m) {
    return arguments.length ? (t = +m[0][0], n = +m[1][0], o = +m[0][1], i = +m[1][1], t > n && (m = t, t = n, n = m), o > i && (m = o, o = i, i = m), P.precision(w)) : [[t, o], [n, i]];
  }, P.step = function(m) {
    return arguments.length ? P.stepMajor(m).stepMinor(m) : P.stepMinor();
  }, P.stepMajor = function(m) {
    return arguments.length ? (s = +m[0], f = +m[1], P) : [s, f];
  }, P.stepMinor = function(m) {
    return arguments.length ? (u = +m[0], l = +m[1], P) : [u, l];
  }, P.precision = function(m) {
    return arguments.length ? (w = +m, h = zc(o, i, 90), g = Tc(t, n, w), d = zc(c, a, 90), p = Tc(r, e, w), P) : w;
  }, P.extentMajor([[-180, -90 + V], [180, 90 - V]]).extentMinor([[-180, -80 - V], [180, 80 + V]]);
}
function fh() {
  return $o()();
}
function ge(n, t) {
  var e = n[0] * U, r = n[1] * U, i = t[0] * U, o = t[1] * U, a = H(r), c = O(r), u = H(o), l = O(o), s = a * H(e), f = a * O(e), h = u * H(i), g = u * O(i), d = 2 * Ln(vn(fc(o - r) + a * u * fc(i - e))), p = O(d), w = d ? function(P) {
    var E = O(P *= d) / p, m = O(d - P) / p, S = m * s + E * h, A = m * f + E * g, v = m * c + E * l;
    return [
      An(A, S) * on,
      An(v, vn(S * S + A * A)) * on
    ];
  } : function() {
    return [e * on, r * on];
  };
  return w.distance = d, w;
}
const de = (n) => n;
var di = new mn(), so = new mn(), Nu, Iu, fo, ho, rt = {
  point: ln,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: function() {
    rt.lineStart = hh, rt.lineEnd = dh;
  },
  polygonEnd: function() {
    rt.lineStart = rt.lineEnd = rt.point = ln, di.add(nn(so)), so = new mn();
  },
  result: function() {
    var n = di / 2;
    return di = new mn(), n;
  }
};
function hh() {
  rt.point = gh;
}
function gh(n, t) {
  rt.point = $u, Nu = fo = n, Iu = ho = t;
}
function $u(n, t) {
  so.add(ho * n - fo * t), fo = n, ho = t;
}
function dh() {
  $u(Nu, Iu);
}
var Ot = 1 / 0, Sr = Ot, pe = -Ot, br = pe, kr = {
  point: ph,
  lineStart: ln,
  lineEnd: ln,
  polygonStart: ln,
  polygonEnd: ln,
  result: function() {
    var n = [[Ot, Sr], [pe, br]];
    return pe = br = -(Sr = Ot = 1 / 0), n;
  }
};
function ph(n, t) {
  n < Ot && (Ot = n), n > pe && (pe = n), t < Sr && (Sr = t), t > br && (br = t);
}
var go = 0, po = 0, Zt = 0, Pr = 0, xr = 0, Tt = 0, vo = 0, wo = 0, Qt = 0, Du, qu, Un, Bn, _n = {
  point: Rt,
  lineStart: Nc,
  lineEnd: Ic,
  polygonStart: function() {
    _n.lineStart = yh, _n.lineEnd = Mh;
  },
  polygonEnd: function() {
    _n.point = Rt, _n.lineStart = Nc, _n.lineEnd = Ic;
  },
  result: function() {
    var n = Qt ? [vo / Qt, wo / Qt] : Tt ? [Pr / Tt, xr / Tt] : Zt ? [go / Zt, po / Zt] : [NaN, NaN];
    return go = po = Zt = Pr = xr = Tt = vo = wo = Qt = 0, n;
  }
};
function Rt(n, t) {
  go += n, po += t, ++Zt;
}
function Nc() {
  _n.point = vh;
}
function vh(n, t) {
  _n.point = wh, Rt(Un = n, Bn = t);
}
function wh(n, t) {
  var e = n - Un, r = t - Bn, i = vn(e * e + r * r);
  Pr += i * (Un + n) / 2, xr += i * (Bn + t) / 2, Tt += i, Rt(Un = n, Bn = t);
}
function Ic() {
  _n.point = Rt;
}
function yh() {
  _n.point = mh;
}
function Mh() {
  _u(Du, qu);
}
function mh(n, t) {
  _n.point = _u, Rt(Du = Un = n, qu = Bn = t);
}
function _u(n, t) {
  var e = n - Un, r = t - Bn, i = vn(e * e + r * r);
  Pr += i * (Un + n) / 2, xr += i * (Bn + t) / 2, Tt += i, i = Bn * n - Un * t, vo += i * (Un + n), wo += i * (Bn + t), Qt += i * 3, Rt(Un = n, Bn = t);
}
function Fu(n) {
  this._context = n;
}
Fu.prototype = {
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
var yo = new mn(), pi, Cu, Ou, Jt, Kt, ve = {
  point: ln,
  lineStart: function() {
    ve.point = Sh;
  },
  lineEnd: function() {
    pi && Gu(Cu, Ou), ve.point = ln;
  },
  polygonStart: function() {
    pi = !0;
  },
  polygonEnd: function() {
    pi = null;
  },
  result: function() {
    var n = +yo;
    return yo = new mn(), n;
  }
};
function Sh(n, t) {
  ve.point = Gu, Cu = Jt = n, Ou = Kt = t;
}
function Gu(n, t) {
  Jt -= n, Kt -= t, yo.add(vn(Jt * Jt + Kt * Kt)), Jt = n, Kt = t;
}
let $c, Er, Dc, qc;
class _c {
  constructor(t) {
    this._append = t == null ? Hu : bh(t), this._radius = 4.5, this._ = "";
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
        if (this._append`M${t},${e}`, this._radius !== Dc || this._append !== Er) {
          const r = this._radius, i = this._;
          this._ = "", this._append`m0,${r}a${r},${r} 0 1,1 0,${-2 * r}a${r},${r} 0 1,1 0,${2 * r}z`, Dc = r, Er = this._append, qc = this._, this._ = i;
        }
        this._ += qc;
        break;
      }
    }
  }
  result() {
    const t = this._;
    return this._ = "", t.length ? t : null;
  }
}
function Hu(n) {
  let t = 1;
  this._ += n[0];
  for (const e = n.length; t < e; ++t)
    this._ += arguments[t] + n[t];
}
function bh(n) {
  const t = Math.floor(n);
  if (!(t >= 0)) throw new RangeError(`invalid digits: ${n}`);
  if (t > 15) return Hu;
  if (t !== $c) {
    const e = 10 ** t;
    $c = t, Er = function(i) {
      let o = 1;
      this._ += i[0];
      for (const a = i.length; o < a; ++o)
        this._ += Math.round(arguments[o] * e) / e + i[o];
    };
  }
  return Er;
}
function ju(n, t) {
  let e = 3, r = 4.5, i, o;
  function a(c) {
    return c && (typeof r == "function" && o.pointRadius(+r.apply(this, arguments)), Tn(c, i(o))), o.result();
  }
  return a.area = function(c) {
    return Tn(c, i(rt)), rt.result();
  }, a.measure = function(c) {
    return Tn(c, i(ve)), ve.result();
  }, a.bounds = function(c) {
    return Tn(c, i(kr)), kr.result();
  }, a.centroid = function(c) {
    return Tn(c, i(_n)), _n.result();
  }, a.projection = function(c) {
    return arguments.length ? (i = c == null ? (n = null, de) : (n = c).stream, a) : n;
  }, a.context = function(c) {
    return arguments.length ? (o = c == null ? (t = null, new _c(e)) : new Fu(t = c), typeof r != "function" && o.pointRadius(r), a) : t;
  }, a.pointRadius = function(c) {
    return arguments.length ? (r = typeof c == "function" ? c : (o.pointRadius(+c), +c), a) : r;
  }, a.digits = function(c) {
    if (!arguments.length) return e;
    if (c == null) e = null;
    else {
      const u = Math.floor(c);
      if (!(u >= 0)) throw new RangeError(`invalid digits: ${c}`);
      e = u;
    }
    return t === null && (o = new _c(e)), a;
  }, a.projection(n).digits(e).context(t);
}
function kh(n) {
  return {
    stream: be(n)
  };
}
function be(n) {
  return function(t) {
    var e = new Mo();
    for (var r in n) e[r] = n[r];
    return e.stream = t, e;
  };
}
function Mo() {
}
Mo.prototype = {
  constructor: Mo,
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
function Do(n, t, e) {
  var r = n.clipExtent && n.clipExtent();
  return n.scale(150).translate([0, 0]), r != null && n.clipExtent(null), Tn(e, n.stream(kr)), t(kr.result()), r != null && n.clipExtent(r), n;
}
function Gr(n, t, e) {
  return Do(n, function(r) {
    var i = t[1][0] - t[0][0], o = t[1][1] - t[0][1], a = Math.min(i / (r[1][0] - r[0][0]), o / (r[1][1] - r[0][1])), c = +t[0][0] + (i - a * (r[1][0] + r[0][0])) / 2, u = +t[0][1] + (o - a * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * a).translate([c, u]);
  }, e);
}
function qo(n, t, e) {
  return Gr(n, [[0, 0], t], e);
}
function _o(n, t, e) {
  return Do(n, function(r) {
    var i = +t, o = i / (r[1][0] - r[0][0]), a = (i - o * (r[1][0] + r[0][0])) / 2, c = -o * r[0][1];
    n.scale(150 * o).translate([a, c]);
  }, e);
}
function Fo(n, t, e) {
  return Do(n, function(r) {
    var i = +t, o = i / (r[1][1] - r[0][1]), a = -o * r[0][0], c = (i - o * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * o).translate([a, c]);
  }, e);
}
var Fc = 16, Ph = H(30 * U);
function Cc(n, t) {
  return +t ? Eh(n, t) : xh(n);
}
function xh(n) {
  return be({
    point: function(t, e) {
      t = n(t, e), this.stream.point(t[0], t[1]);
    }
  });
}
function Eh(n, t) {
  function e(r, i, o, a, c, u, l, s, f, h, g, d, p, w) {
    var P = l - r, E = s - i, m = P * P + E * E;
    if (m > 4 * t && p--) {
      var S = a + h, A = c + g, v = u + d, M = vn(S * S + A * A + v * v), N = Ln(v /= M), D = nn(nn(v) - 1) < V || nn(o - f) < V ? (o + f) / 2 : An(A, S), G = n(D, N), T = G[0], $ = G[1], _ = T - r, F = $ - i, z = E * _ - P * F;
      (z * z / m > t || nn((P * _ + E * F) / m - 0.5) > 0.3 || a * h + c * g + u * d < Ph) && (e(r, i, o, a, c, u, T, $, D, S /= M, A /= M, v, p, w), w.point(T, $), e(T, $, D, S, A, v, l, s, f, h, g, d, p, w));
    }
  }
  return function(r) {
    var i, o, a, c, u, l, s, f, h, g, d, p, w = {
      point: P,
      lineStart: E,
      lineEnd: S,
      polygonStart: function() {
        r.polygonStart(), w.lineStart = A;
      },
      polygonEnd: function() {
        r.polygonEnd(), w.lineStart = E;
      }
    };
    function P(N, D) {
      N = n(N, D), r.point(N[0], N[1]);
    }
    function E() {
      f = NaN, w.point = m, r.lineStart();
    }
    function m(N, D) {
      var G = xt([N, D]), T = n(N, D);
      e(f, h, s, g, d, p, f = T[0], h = T[1], s = N, g = G[0], d = G[1], p = G[2], Fc, r), r.point(f, h);
    }
    function S() {
      w.point = P, r.lineEnd();
    }
    function A() {
      E(), w.point = v, w.lineEnd = M;
    }
    function v(N, D) {
      m(i = N, D), o = f, a = h, c = g, u = d, l = p, w.point = m;
    }
    function M() {
      e(f, h, s, g, d, p, o, a, i, c, u, l, Fc, r), w.lineEnd = S, S();
    }
    return w;
  };
}
var Rh = be({
  point: function(n, t) {
    this.stream.point(n * U, t * U);
  }
});
function Ah(n) {
  return be({
    point: function(t, e) {
      var r = n(t, e);
      return this.stream.point(r[0], r[1]);
    }
  });
}
function Lh(n, t, e, r, i) {
  function o(a, c) {
    return a *= r, c *= i, [t + n * a, e - n * c];
  }
  return o.invert = function(a, c) {
    return [(a - t) / n * r, (e - c) / n * i];
  }, o;
}
function Oc(n, t, e, r, i, o) {
  if (!o) return Lh(n, t, e, r, i);
  var a = H(o), c = O(o), u = a * n, l = c * n, s = a / n, f = c / n, h = (c * e - a * t) / n, g = (c * t + a * e) / n;
  function d(p, w) {
    return p *= r, w *= i, [u * p - l * w + t, e - l * p - u * w];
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
  var t, e = 150, r = 480, i = 250, o = 0, a = 0, c = 0, u = 0, l = 0, s, f = 0, h = 1, g = 1, d = null, p = ao, w = null, P, E, m, S = de, A = 0.5, v, M, N, D, G;
  function T(z) {
    return N(z[0] * U, z[1] * U);
  }
  function $(z) {
    return z = N.invert(z[0], z[1]), z && [z[0] * on, z[1] * on];
  }
  T.stream = function(z) {
    return D && G === z ? D : D = Rh(Ah(s)(p(v(S(G = z)))));
  }, T.preclip = function(z) {
    return arguments.length ? (p = z, d = void 0, F()) : p;
  }, T.postclip = function(z) {
    return arguments.length ? (S = z, w = P = E = m = null, F()) : S;
  }, T.clipAngle = function(z) {
    return arguments.length ? (p = +z ? Lu(d = z * U) : (d = null, ao), F()) : d * on;
  }, T.clipExtent = function(z) {
    return arguments.length ? (S = z == null ? (w = P = E = m = null, de) : Or(w = +z[0][0], P = +z[0][1], E = +z[1][0], m = +z[1][1]), F()) : w == null ? null : [[w, P], [E, m]];
  }, T.scale = function(z) {
    return arguments.length ? (e = +z, _()) : e;
  }, T.translate = function(z) {
    return arguments.length ? (r = +z[0], i = +z[1], _()) : [r, i];
  }, T.center = function(z) {
    return arguments.length ? (o = z[0] % 360 * U, a = z[1] % 360 * U, _()) : [o * on, a * on];
  }, T.rotate = function(z) {
    return arguments.length ? (c = z[0] % 360 * U, u = z[1] % 360 * U, l = z.length > 2 ? z[2] % 360 * U : 0, _()) : [c * on, u * on, l * on];
  }, T.angle = function(z) {
    return arguments.length ? (f = z % 360 * U, _()) : f * on;
  }, T.reflectX = function(z) {
    return arguments.length ? (h = z ? -1 : 1, _()) : h < 0;
  }, T.reflectY = function(z) {
    return arguments.length ? (g = z ? -1 : 1, _()) : g < 0;
  }, T.precision = function(z) {
    return arguments.length ? (v = Cc(M, A = z * z), F()) : vn(A);
  }, T.fitExtent = function(z, W) {
    return Gr(T, z, W);
  }, T.fitSize = function(z, W) {
    return qo(T, z, W);
  }, T.fitWidth = function(z, W) {
    return _o(T, z, W);
  }, T.fitHeight = function(z, W) {
    return Fo(T, z, W);
  };
  function _() {
    var z = Oc(e, 0, 0, h, g, f).apply(null, t(o, a)), W = Oc(e, r - z[0], i - z[1], h, g, f);
    return s = Io(c, u, l), M = io(t, W), N = io(s, M), v = Cc(M, A), F();
  }
  function F() {
    return D = G = null, T;
  }
  return function() {
    return t = n.apply(this, arguments), T.invert = t.invert && $, _();
  };
}
function Co(n) {
  var t = 0, e = Z / 3, r = gn(n), i = r(t, e);
  return i.parallels = function(o) {
    return arguments.length ? r(t = o[0] * U, e = o[1] * U) : [t * on, e * on];
  }, i;
}
function zh(n) {
  var t = H(n);
  function e(r, i) {
    return [r * t, O(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, Ln(i * t)];
  }, e;
}
function Wu(n, t) {
  var e = O(n), r = (e + O(t)) / 2;
  if (nn(r) < V) return zh(n);
  var i = 1 + e * (2 * r - e), o = vn(i) / r;
  function a(c, u) {
    var l = vn(i - 2 * r * O(u)) / r;
    return [l * O(c *= r), o - l * H(c)];
  }
  return a.invert = function(c, u) {
    var l = o - u, s = An(c, nn(l)) * Fn(l);
    return l * r < 0 && (s -= Z * Fn(c) * Fn(l)), [s / r, Ln((i - (c * c + l * l) * r * r) / (2 * r))];
  }, a;
}
function Rr() {
  return Co(Wu).scale(155.424).center([0, 33.6442]);
}
function Vu() {
  return Rr().parallels([29.5, 45.5]).scale(1070).translate([480, 250]).rotate([96, 0]).center([-0.6, 38.7]);
}
function Th(n) {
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
function Nh() {
  var n, t, e = Vu(), r, i = Rr().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o, a = Rr().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), c, u, l = { point: function(h, g) {
    u = [h, g];
  } };
  function s(h) {
    var g = h[0], d = h[1];
    return u = null, r.point(g, d), u || (o.point(g, d), u) || (c.point(g, d), u);
  }
  s.invert = function(h) {
    var g = e.scale(), d = e.translate(), p = (h[0] - d[0]) / g, w = (h[1] - d[1]) / g;
    return (w >= 0.12 && w < 0.234 && p >= -0.425 && p < -0.214 ? i : w >= 0.166 && w < 0.234 && p >= -0.214 && p < -0.115 ? a : e).invert(h);
  }, s.stream = function(h) {
    return n && t === h ? n : n = Th([e.stream(t = h), i.stream(h), a.stream(h)]);
  }, s.precision = function(h) {
    return arguments.length ? (e.precision(h), i.precision(h), a.precision(h), f()) : e.precision();
  }, s.scale = function(h) {
    return arguments.length ? (e.scale(h), i.scale(h * 0.35), a.scale(h), s.translate(e.translate())) : e.scale();
  }, s.translate = function(h) {
    if (!arguments.length) return e.translate();
    var g = e.scale(), d = +h[0], p = +h[1];
    return r = e.translate(h).clipExtent([[d - 0.455 * g, p - 0.238 * g], [d + 0.455 * g, p + 0.238 * g]]).stream(l), o = i.translate([d - 0.307 * g, p + 0.201 * g]).clipExtent([[d - 0.425 * g + V, p + 0.12 * g + V], [d - 0.214 * g - V, p + 0.234 * g - V]]).stream(l), c = a.translate([d - 0.205 * g, p + 0.212 * g]).clipExtent([[d - 0.214 * g + V, p + 0.166 * g + V], [d - 0.115 * g - V, p + 0.234 * g - V]]).stream(l), f();
  }, s.fitExtent = function(h, g) {
    return Gr(s, h, g);
  }, s.fitSize = function(h, g) {
    return qo(s, h, g);
  }, s.fitWidth = function(h, g) {
    return _o(s, h, g);
  }, s.fitHeight = function(h, g) {
    return Fo(s, h, g);
  };
  function f() {
    return n = t = null, s;
  }
  return s.scale(1070);
}
function Uu(n) {
  return function(t, e) {
    var r = H(t), i = H(e), o = n(r * i);
    return o === 1 / 0 ? [2, 0] : [
      o * i * O(t),
      o * O(e)
    ];
  };
}
function ke(n) {
  return function(t, e) {
    var r = vn(t * t + e * e), i = n(r), o = O(i), a = H(i);
    return [
      An(t * o, r * a),
      Ln(r && e * o / r)
    ];
  };
}
var Dt = Uu(function(n) {
  return vn(2 / (1 + n));
});
Dt.invert = ke(function(n) {
  return 2 * Ln(n / 2);
});
function Ih() {
  return C(Dt).scale(124.75).clipAngle(180 - 1e-3);
}
var vt = Uu(function(n) {
  return (n = hu(n)) && n / O(n);
});
vt.invert = ke(function(n) {
  return n;
});
function $h() {
  return C(vt).scale(79.4188).clipAngle(180 - 1e-3);
}
function Pe(n, t) {
  return [n, cr(To((fn + t) / 2))];
}
Pe.invert = function(n, t) {
  return [n, 2 * jt(fu(t)) - fn];
};
function Dh() {
  return Bu(Pe).scale(961 / Rn);
}
function Bu(n) {
  var t = C(n), e = t.center, r = t.scale, i = t.translate, o = t.clipExtent, a = null, c, u, l;
  t.scale = function(f) {
    return arguments.length ? (r(f), s()) : r();
  }, t.translate = function(f) {
    return arguments.length ? (i(f), s()) : i();
  }, t.center = function(f) {
    return arguments.length ? (e(f), s()) : e();
  }, t.clipExtent = function(f) {
    return arguments.length ? (f == null ? a = c = u = l = null : (a = +f[0][0], c = +f[0][1], u = +f[1][0], l = +f[1][1]), s()) : a == null ? null : [[a, c], [u, l]];
  };
  function s() {
    var f = Z * r(), h = t(Ft(t.rotate()).invert([0, 0]));
    return o(a == null ? [[h[0] - f, h[1] - f], [h[0] + f, h[1] + f]] : n === Pe ? [[Math.max(h[0] - f, a), c], [Math.min(h[0] + f, u), l]] : [[a, Math.max(h[1] - f, c)], [u, Math.min(h[1] + f, l)]]);
  }
  return s();
}
function _e(n) {
  return To((fn + n) / 2);
}
function Xu(n, t) {
  var e = H(n), r = n === t ? O(n) : cr(e / H(t)) / cr(_e(t) / _e(n)), i = e * fi(_e(n), r) / r;
  if (!r) return Pe;
  function o(a, c) {
    i > 0 ? c < -fn + V && (c = -fn + V) : c > fn - V && (c = fn - V);
    var u = i / fi(_e(c), r);
    return [u * O(r * a), i - u * H(r * a)];
  }
  return o.invert = function(a, c) {
    var u = i - c, l = Fn(r) * vn(a * a + u * u), s = An(a, nn(u)) * Fn(u);
    return u * r < 0 && (s -= Z * Fn(a) * Fn(u)), [s / r, 2 * jt(fi(i / l, 1 / r)) - fn];
  }, o;
}
function qh() {
  return Co(Xu).scale(109.5).parallels([30, 30]);
}
function we(n, t) {
  return [n, t];
}
we.invert = we;
function Yu() {
  return C(we).scale(152.63);
}
function Zu(n, t) {
  var e = H(n), r = n === t ? O(n) : (e - H(t)) / (t - n), i = e / r + n;
  if (nn(r) < V) return we;
  function o(a, c) {
    var u = i - c, l = r * a;
    return [u * O(l), i - u * H(l)];
  }
  return o.invert = function(a, c) {
    var u = i - c, l = An(a, nn(u)) * Fn(u);
    return u * r < 0 && (l -= Z * Fn(a) * Fn(u)), [l / r, i - Fn(r) * vn(a * a + u * u)];
  }, o;
}
function _h() {
  return Co(Zu).scale(131.154).center([0, 13.9389]);
}
var ee = 1.340264, re = -0.081106, ie = 893e-6, oe = 3796e-6, Ar = vn(3) / 2, Fh = 12;
function Oo(n, t) {
  var e = Ln(Ar * O(t)), r = e * e, i = r * r * r;
  return [
    n * H(e) / (Ar * (ee + 3 * re * r + i * (7 * ie + 9 * oe * r))),
    e * (ee + re * r + i * (ie + oe * r))
  ];
}
Oo.invert = function(n, t) {
  for (var e = t, r = e * e, i = r * r * r, o = 0, a, c, u; o < Fh && (c = e * (ee + re * r + i * (ie + oe * r)) - t, u = ee + 3 * re * r + i * (7 * ie + 9 * oe * r), e -= a = c / u, r = e * e, i = r * r * r, !(nn(a) < fe)); ++o)
    ;
  return [
    Ar * n * (ee + 3 * re * r + i * (7 * ie + 9 * oe * r)) / H(e),
    Ln(O(e) / Ar)
  ];
};
function Ch() {
  return C(Oo).scale(177.158);
}
function ye(n, t) {
  var e = H(t), r = H(n) * e;
  return [e * O(n) / r, O(t) / r];
}
ye.invert = ke(jt);
function Go() {
  return C(ye).scale(144.049).clipAngle(60);
}
function Oh() {
  var n = 1, t = 0, e = 0, r = 1, i = 1, o = 0, a, c, u = null, l, s, f, h = 1, g = 1, d = be({
    point: function(S, A) {
      var v = m([S, A]);
      this.stream.point(v[0], v[1]);
    }
  }), p = de, w, P;
  function E() {
    return h = n * r, g = n * i, w = P = null, m;
  }
  function m(S) {
    var A = S[0] * h, v = S[1] * g;
    if (o) {
      var M = v * a - A * c;
      A = A * a + v * c, v = M;
    }
    return [A + t, v + e];
  }
  return m.invert = function(S) {
    var A = S[0] - t, v = S[1] - e;
    if (o) {
      var M = v * a + A * c;
      A = A * a - v * c, v = M;
    }
    return [A / h, v / g];
  }, m.stream = function(S) {
    return w && P === S ? w : w = d(p(P = S));
  }, m.postclip = function(S) {
    return arguments.length ? (p = S, u = l = s = f = null, E()) : p;
  }, m.clipExtent = function(S) {
    return arguments.length ? (p = S == null ? (u = l = s = f = null, de) : Or(u = +S[0][0], l = +S[0][1], s = +S[1][0], f = +S[1][1]), E()) : u == null ? null : [[u, l], [s, f]];
  }, m.scale = function(S) {
    return arguments.length ? (n = +S, E()) : n;
  }, m.translate = function(S) {
    return arguments.length ? (t = +S[0], e = +S[1], E()) : [t, e];
  }, m.angle = function(S) {
    return arguments.length ? (o = S % 360 * U, c = O(o), a = H(o), E()) : o * on;
  }, m.reflectX = function(S) {
    return arguments.length ? (r = S ? -1 : 1, E()) : r < 0;
  }, m.reflectY = function(S) {
    return arguments.length ? (i = S ? -1 : 1, E()) : i < 0;
  }, m.fitExtent = function(S, A) {
    return Gr(m, S, A);
  }, m.fitSize = function(S, A) {
    return qo(m, S, A);
  }, m.fitWidth = function(S, A) {
    return _o(m, S, A);
  }, m.fitHeight = function(S, A) {
    return Fo(m, S, A);
  }, m;
}
function Ho(n, t) {
  var e = t * t, r = e * e;
  return [
    n * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))),
    t * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))
  ];
}
Ho.invert = function(n, t) {
  var e = t, r = 25, i;
  do {
    var o = e * e, a = o * o;
    e -= i = (e * (1.007226 + o * (0.015085 + a * (-0.044475 + 0.028874 * o - 5916e-6 * a))) - t) / (1.007226 + o * (0.015085 * 3 + a * (-0.044475 * 7 + 0.028874 * 9 * o - 5916e-6 * 11 * a)));
  } while (nn(i) > V && --r > 0);
  return [
    n / (0.8707 + (o = e * e) * (-0.131979 + o * (-0.013791 + o * o * o * (3971e-6 - 1529e-6 * o)))),
    e
  ];
};
function Qu() {
  return C(Ho).scale(175.295);
}
function jo(n, t) {
  return [H(t) * O(n), O(t)];
}
jo.invert = ke(Ln);
function Ju() {
  return C(jo).scale(249.5).clipAngle(90 + V);
}
function Wo(n, t) {
  var e = H(t), r = 1 + H(n) * e;
  return [e * O(n) / r, O(t) / r];
}
Wo.invert = ke(function(n) {
  return 2 * jt(n);
});
function Gh() {
  return C(Wo).scale(250).clipAngle(142);
}
function Vo(n, t) {
  return [cr(To((fn + t) / 2)), -n];
}
Vo.invert = function(n, t) {
  return [-t, 2 * jt(fu(n)) - fn];
};
function Hh() {
  var n = Bu(Vo), t = n.center, e = n.rotate;
  return n.center = function(r) {
    return arguments.length ? t([-r[1], r[0]]) : (r = t(), [r[1], -r[0]]);
  }, n.rotate = function(r) {
    return arguments.length ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]).scale(159.155);
}
const jh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAlbers: Vu,
  geoAlbersUsa: Nh,
  geoArea: H2,
  geoAzimuthalEqualArea: Ih,
  geoAzimuthalEqualAreaRaw: Dt,
  geoAzimuthalEquidistant: $h,
  geoAzimuthalEquidistantRaw: vt,
  geoBounds: mu,
  geoCentroid: Wt,
  geoCircle: he,
  geoClipAntimeridian: ao,
  geoClipCircle: Lu,
  geoClipExtent: rh,
  geoClipRectangle: Or,
  geoConicConformal: qh,
  geoConicConformalRaw: Xu,
  geoConicEqualArea: Rr,
  geoConicEqualAreaRaw: Wu,
  geoConicEquidistant: _h,
  geoConicEquidistantRaw: Zu,
  geoContains: sh,
  geoDistance: Et,
  geoEqualEarth: Ch,
  geoEqualEarthRaw: Oo,
  geoEquirectangular: Yu,
  geoEquirectangularRaw: we,
  geoGnomonic: Go,
  geoGnomonicRaw: ye,
  geoGraticule: $o,
  geoGraticule10: fh,
  geoIdentity: Oh,
  geoInterpolate: ge,
  geoLength: zu,
  geoMercator: Dh,
  geoMercatorRaw: Pe,
  geoNaturalEarth1: Qu,
  geoNaturalEarth1Raw: Ho,
  geoOrthographic: Ju,
  geoOrthographicRaw: jo,
  geoPath: ju,
  geoProjection: C,
  geoProjectionMutator: gn,
  geoRotation: Ft,
  geoStereographic: Gh,
  geoStereographicRaw: Wo,
  geoStream: Tn,
  geoTransform: kh,
  geoTransverseMercator: Hh,
  geoTransverseMercatorRaw: Vo
}, Symbol.toStringTag, { value: "Module" }));
function ut(n) {
  return typeof n == "function" ? n : () => n;
}
const Ku = function() {
  let n = ut("circle"), t = ut(64), e = ut(Math.PI), r = ut(""), i = null;
  const o = {
    circle: function(c) {
      const l = Math.sqrt(t()) / 2;
      return c.arc(i[0], i[1], l, 0, 2 * Math.PI), c.closePath(), l;
    },
    square: function(c) {
      const l = Math.sqrt(t()) / 1.7;
      return c.moveTo(i[0] - l, i[1] - l), c.lineTo(i[0] + l, i[1] - l), c.lineTo(i[0] + l, i[1] + l), c.lineTo(i[0] - l, i[1] + l), c.closePath(), l;
    },
    diamond: function(c) {
      const l = Math.sqrt(t()) / 1.5;
      return c.moveTo(i[0], i[1] - l), c.lineTo(i[0] + l, i[1]), c.lineTo(i[0], i[1] + l), c.lineTo(i[0] - l, i[1]), c.closePath(), l;
    },
    triangle: function(c) {
      const l = Math.sqrt(t()) / Math.sqrt(3);
      return c.moveTo(i[0], i[1] - l), c.lineTo(i[0] + l, i[1] + l), c.lineTo(i[0] - l, i[1] + l), c.closePath(), l;
    },
    ellipse: function(c) {
      const l = Math.sqrt(t()) / 2;
      return c.save(), c.translate(i[0], i[1]), c.scale(1.6, 0.8), c.beginPath(), c.arc(0, 0, l, 0, 2 * Math.PI), c.closePath(), c.restore(), l;
    },
    marker: function(c) {
      const l = Math.sqrt(t()) / 2;
      return c.moveTo(i[0], i[1] - l), c.lineTo(i[0], i[1] + l), c.moveTo(i[0] - l, i[1]), c.lineTo(i[0] + l, i[1]), c.closePath(), l;
    },
    "cross-circle": function(c) {
      const u = Math.sqrt(t()), l = u / 2;
      return c.moveTo(i[0], i[1] - u), c.lineTo(i[0], i[1] + u), c.moveTo(i[0] - u, i[1]), c.lineTo(i[0] + u, i[1]), c.stroke(), c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], l, 0, 2 * Math.PI), c.closePath(), l;
    },
    "stroke-circle": function(c) {
      const u = Math.sqrt(t()), l = u / 2;
      return c.moveTo(i[0], i[1] - u), c.lineTo(i[0], i[1] + u), c.stroke(), c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], l, 0, 2 * Math.PI), c.closePath(), l;
    },
    crescent: function(c) {
      const l = Math.sqrt(t()) / 2, s = e(), f = 0.5 * (1 - Math.cos(s)), h = 1.6 * Math.abs(f - 0.5) + 0.01, g = s > Math.PI, d = Math.abs(f) > 0.5 ? g : !g, p = c.fillStyle, w = f < 0.157 ? "#669" : "#557";
      return c.save(), c.fillStyle = w, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], l, 0, 2 * Math.PI), c.closePath(), c.fill(), c.fillStyle = p, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], l, -Math.PI / 2, Math.PI / 2, g), c.scale(h, 1), c.arc(i[0] / h, i[1], l, Math.PI / 2, -Math.PI / 2, d), c.closePath(), c.fill(), c.restore(), l;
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
}, vi = Math.PI / 180;
function Wh(n, t, e, r) {
  var i = (e - n) * vi, o = t * vi, a = r * vi, c = Math.sin(i), u = Math.cos(i), l = Math.sin(o), s = Math.cos(o), f = Math.sin(a), h = Math.cos(a), g = h * c, d = s * f - l * h * u;
  return Math.atan2(Math.sqrt(g * g + d * d), l * f + s * h * u);
}
function Jn(n, t, e, r) {
  return Wh(n, t, e, r) > Math.PI / 2 ? 0 : 1;
}
function wt(n, t) {
  n.ctx.fillStyle = t.fill || null, n.ctx.strokeStyle = t.stroke || null, n.ctx.lineWidth = t.width || null, n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font || null, "dash" in t ? n.ctx.setLineDash(t.dash) : n.ctx.setLineDash([]), n.ctx.beginPath();
}
function at(n, t) {
  n.ctx.fillStyle = t.fill, n.ctx.textAlign = t.align || "left", n.ctx.textBaseline = t.baseline || "bottom", n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font;
}
function n0(n, t, e) {
  t = t || 1, n.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[t - 1] : e.fill, n.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[t - 1] : e.stroke, n.ctx.lineWidth = Array.isArray(e.width) ? e.width[t - 1] : e.width, n.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[t - 1] : e.opacity, n.ctx.font = Array.isArray(e.font) ? e.font[t - 1] : e.font, "dash" in e ? n.ctx.setLineDash(e.dash) : n.ctx.setLineDash([]), n.ctx.textAlign = e.align || "left", n.ctx.textBaseline = e.baseline || "bottom", n.ctx.beginPath();
}
function Vh(n, t, e) {
  var r, i, o, a, c = 1.36, u = 1.885;
  if (t > u) {
    n.ctx.fillStyle = "transparent", n.ctx.globalAlpha = 0;
    return;
  }
  t <= c ? (i = "#daf1fa", o = "#93d7f0", a = "#57c0e8", r = -(c - t) / 10) : (r = (t - c) / (u - c), i = ai("#daf1fa", "#e8c866")(r), o = ai("#93c7d0", "#ff854a")(r), a = ai("#57b0c8", "#6caae2")(r));
  var l = n.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  l.addColorStop(0, i), l.addColorStop(0.2 + 0.4 * r, o), l.addColorStop(1, a), n.ctx.fillStyle = l, n.ctx.globalAlpha = 0.9 * (1 - Uh(r, 1.4));
}
function Uh(n, t) {
  return (Math.pow(Math.E, n * t) - 1) / (Math.pow(Math.E, t) - 1);
}
function Gc(n, t, e) {
  return t.mag === 999 && Math.sqrt(parseInt(t.dim)) > e || t.mag !== 999 && t.mag <= e;
}
function Bh(n, t, e) {
  const r = Yh(n, t) || 9, i = Xh(n, t.type);
  return Ku().type(i).size(r).position(e)(n.ctx), Math.sqrt(r) / 2;
}
function Xh(n, t) {
  return !t || !(t in n.config.dsos.symbols) ? "circle" : n.config.dsos.symbols[t].shape;
}
function Yh(n, t) {
  return !t.mag || t.mag === 999 ? Math.pow(parseInt(t.dim) * n.drawParams.dsobase * n.drawParams.adapt / 7, 0.5) : Math.pow(2 * n.drawParams.dsobase * n.drawParams.adapt - t.mag, n.drawParams.dsoexp);
}
function Zh(n, t) {
  const e = n.config.dsos.namesType, r = t.id, i = t.properties;
  return e === "desig" || !(r in n.dataLoader.data.dsonames) ? i.desig : e in n.dataLoader.data.dsonames[r] ? n.dataLoader.data.dsonames[r][e] : i.desig;
}
function Qh(n, t) {
  const e = n.dataLoader.data.starnames[t];
  return e ? e[n.config.stars.designationType] : "";
}
function Jh(n, t) {
  const e = n.config.stars.propernameType, r = n.dataLoader.data.starnames[t];
  return r ? e in r ? r[e] : r : "";
}
function Kh(n, t) {
  if (t.mag === null) return 0.1;
  var e = n.config.stars.size * n.drawParams.adapt * Math.exp(n.config.stars.exponent * (t.mag + 2));
  return Math.max(e, 0.1);
}
function ng(n, t = 0.6) {
  n = n.replace(/^#/, ""), n.length === 3 && (n = n.split("").map((s) => s + s).join(""));
  let e = 255 - parseInt(n.substring(0, 2), 16), r = 255 - parseInt(n.substring(2, 4), 16), i = 255 - parseInt(n.substring(4, 6), 16);
  const o = (s, f, h) => {
    s /= 255, f /= 255, h /= 255;
    const g = Math.max(s, f, h), d = Math.min(s, f, h);
    let [p, w, P] = [(g + d) / 2, (g + d) / 2, (g + d) / 2];
    if (g === d)
      p = w = 0;
    else {
      const E = g - d;
      switch (w = P > 0.5 ? E / (2 - g - d) : E / (g + d), g) {
        case s:
          p = (f - h) / E + (f < h ? 6 : 0);
          break;
        case f:
          p = (h - s) / E + 2;
          break;
        case h:
          p = (s - f) / E + 4;
          break;
      }
      p /= 6;
    }
    return [p * 360, w, P];
  }, a = (s, f, h) => {
    let g, d, p;
    if (s /= 360, f === 0)
      g = d = p = h;
    else {
      const w = (m, S, A) => (A < 0 && (A += 1), A > 1 && (A -= 1), A < 0.16666666666666666 ? m + (S - m) * 6 * A : A < 0.5 ? S : A < 0.6666666666666666 ? m + (S - m) * (0.6666666666666666 - A) * 6 : m), P = h < 0.5 ? h * (1 + f) : h + f - h * f, E = 2 * h - P;
      g = w(E, P, s + 1 / 3), d = w(E, P, s), p = w(E, P, s - 1 / 3);
    }
    return [
      Math.round(g * 255),
      Math.round(d * 255),
      Math.round(p * 255)
    ];
  };
  let [c, u, l] = o(e, r, i);
  return l < t && (l = t), [e, r, i] = a(c, u, l), "#" + [e, r, i].map((s) => s.toString(16).padStart(2, "0")).join("");
}
function tg(n, t) {
  var e = t.bv;
  return !n.config.stars.colors || isNaN(e) ? n.config.stars.style.fill : ng(cf(e));
}
function eg(n, t) {
  return t.properties[n.config.constellations.namesType] || "";
}
function rg(n, t) {
  var e = t.mag;
  if (e === null) return 2;
  var r = 4 * n.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function ig(n, t) {
  const e = Math.round(n.drawParams.adapt * parseFloat(t.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return t.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function Hc(n, t, e) {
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
function jc(n, t, e) {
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
  return og(r);
}
function og(n) {
  let t = [];
  for (let e = 0; e < n.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = n[e].value, r.properties.orientation = n[e].orientation, r.geometry.coordinates = n[e].coordinates, t.push(r);
  }
  return t;
}
function st(n, t, e, r) {
  var i, o, a, c, u, l = n, s = [], f = t;
  r === "equatorial" && l === "lon" && (l = "ra"), l === "ra" ? (i = 0, o = 23, a = 1) : l === "lon" ? (i = 0, o = 350, a = 10) : (i = -80, o = 80, a = 10);
  for (var h = i; h <= o; h += a) {
    var g = e;
    l === "lat" ? (u = [f, h], c = h.toString() + "°", h < 0 ? g += "S" : g += "N") : l === "ra" ? (u = [h * 15, f], c = h.toString() + "ʰ") : (u = [h, f], c = h.toString() + "°"), s.push({ coordinates: u, value: c, orientation: g });
  }
  return s;
}
function ag(n, t, e) {
  if (!n.dataLoader.origin)
    return;
  var r = n.dataLoader.origin(e).spherical();
  let i;
  return n.container.selectAll(".planet").each(function(o) {
    (t === o.id() || t === o.id) && (i = o(e).equatorial(r));
  }), i;
}
function t0(n, t) {
  n.ctx.save();
  const e = n.mapGeoProjection.rotate();
  n.mapGeoProjection.rotate([0, 0, 0]), wt(n, n.config.background), n.container.selectAll(n.parentElement + " .outline").attr("d", n.map), t ? (n.ctx.globalAlpha = 1, n.ctx.stroke()) : n.ctx.fill(), n.mapGeoProjection.rotate(e), n.ctx.restore();
}
function Lr(n) {
  t0(n, !0);
}
function Wc(n) {
  t0(n, !1);
}
function cg(n) {
  n.ctx?.save();
  for (let t in n.config.lines)
    n.config.lines[t].show && (wt(n, n.config.lines[t]), n.container.selectAll(n.parentElement + " ." + t).attr("d", n.map), n.ctx.stroke());
  n.ctx?.restore();
}
function Vc(n) {
  n.ctx?.save();
  const t = n.projection.clip, [e, r] = n.config.center;
  "lon" in n.config.lines.graticule && (at(n, n.config.lines.graticule.lon), n.container.selectAll(n.parentElement + " .graticule_lon").each(function(i) {
    const o = i.properties, [a, c] = i.geometry.coordinates;
    if (t && Jn(e, r, a, c)) {
      const u = n.mapGeoProjection(i.geometry.coordinates);
      Hc(n, u, o.orientation), n.ctx.fillText(o.value, u[0], u[1]);
    }
  })), "lat" in n.config.lines.graticule && (at(n, n.config.lines.graticule.lat), n.container.selectAll(n.parentElement + " .graticule_lat").each(function(i) {
    const o = i.properties, [a, c] = i.geometry.coordinates;
    if (t && Jn(e, r, a, c)) {
      var u = n.mapGeoProjection(i.geometry.coordinates);
      Hc(n, u, o.orientation), n.ctx.fillText(o.value, u[0], u[1]);
    }
  })), n.ctx?.restore();
}
function lg(n) {
  n.ctx?.save();
  const t = n.config.mw.style;
  n.container.selectAll(n.parentElement + " .mw").each(function(e) {
    wt(n, t), n.map(e), n.ctx.fill();
  }), n.config.transform !== "supergalactic" && n.config.background.opacity > 0.95 && n.container.selectAll(n.parentElement + " .mwbg").each(function(e) {
    wt(n, n.config.background), n.map(e), n.ctx.fill();
  }), n.ctx?.restore();
}
function ug(n) {
  n.ctx?.save(), n.container.selectAll(n.parentElement + " .boundaryline").each(function(t) {
    wt(n, n.config.constellations.boundStyle), n.map(t), n.ctx.stroke();
  }), n.ctx.setLineDash([]), n.ctx?.restore(), Lr(n);
}
function sg(n) {
  n.ctx?.save(), n.container.selectAll(n.parentElement + " .constline").each(function(t) {
    const e = t.properties;
    n0(n, e.rank, n.config.constellations.lineStyle), n.map(t), n.ctx.stroke();
  }), n.ctx?.restore(), Lr(n);
}
function fg(n) {
  at(n, n.config.constellations.nameStyle);
  const t = n.projection.clip, [e, r] = n.config.center;
  n.container.selectAll(n.parentElement + " .constname").each(function(i) {
    const o = i.properties, [a, c] = i.geometry.coordinates;
    if (t && Jn(e, r, a, c)) {
      n0(n, o.rank, n.config.constellations.nameStyle);
      var u = n.mapGeoProjection(i.geometry.coordinates);
      n.ctx.fillText(eg(n, i), u[0], u[1]);
    }
  }), n.ctx?.restore();
}
function hg(n) {
  n.ctx?.save(), wt(n, n.config.stars.style);
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.stars || [];
  for (const o of i) {
    const a = o.properties, [c, u] = o.geometry.coordinates;
    if (!(t && a.mag <= n.config.stars.limit && Jn(e, r, c, u)))
      continue;
    const l = n.mapGeoProjection(o.geometry.coordinates), s = Kh(n, a);
    n.ctx.fillStyle = tg(n, a), n.ctx.beginPath(), n.ctx.arc(l[0], l[1], s, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill(), n.dataLoader.data.starnames && (n.config.stars.designation && a.mag <= n.config.stars.designationLimit * n.drawParams.adapt && (at(n, n.config.stars.designationStyle), n.ctx.fillText(Qh(n, o.id), l[0] + s, l[1])), n.config.stars.propername && a.mag <= n.config.stars.propernameLimit * n.drawParams.adapt && (at(n, n.config.stars.propernameStyle), n.ctx.fillText(Jh(n, o.id), l[0] - s, l[1])));
  }
  n.ctx?.restore();
}
function gg(n) {
  n.ctx?.save();
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.dsos || [];
  for (const o of i) {
    const a = o.properties, [c, u] = o.geometry.coordinates;
    if (!(t && Gc(n, a, n.config.dsos.limit) && Jn(e, r, c, u)))
      continue;
    const l = n.mapGeoProjection(o.geometry.coordinates), s = a.type;
    wt(n, n.config.dsos.colors ? n.config.dsos.symbols[s] : n.config.dsos.style);
    const f = Bh(n, a, l);
    "stroke" in n.config.dsos.symbols[s] ? n.ctx.stroke() : n.ctx.fill(), n.config.dsos.names && Gc(n, a, n.config.dsos.nameLimit * n.drawParams.adapt) && (at(n, n.config.dsos.nameStyle), n.config.dsos.colors && (n.ctx.fillStyle = n.config.dsos.symbols[s].fill), n.ctx.fillText(Zh(n, o), l[0] + f, l[1] - f));
  }
  n.ctx?.restore();
}
function dg(n) {
  const t = n.date, e = n.dataLoader.origin(t).spherical(), r = n.projection.clip, [i, o] = n.config.center;
  n.ctx?.save(), n.container.selectAll(n.parentElement + " .planet").each(function(a) {
    const c = a.id();
    let u = 12 * n.drawParams.adapt;
    const l = a(t).equatorial(e), s = pt("Point", l.ephemeris.pos, n.config.transform), f = Ku();
    if (r && Jn(i, o, s[0], s[1])) {
      const g = n.mapGeoProjection(s), d = n.config.planets.symbols[c];
      if (n.config.planets.symbolType === "letter" ? (at(n, n.config.planets.symbolStyle), n.ctx.fillStyle = d.fill, n.ctx.fillText(d.letter, g[0], g[1])) : c === "lun" ? ("size" in d && Number.isFinite(d.size) && (u = d.size * n.drawParams.adapt), n.ctx.fillStyle = d.fill, f.type("crescent").size(u * u).age(l.ephemeris.age).position(g)(n.ctx)) : n.config.planets.symbolType === "disk" ? (u = "size" in d && Number.isFinite(d.size) ? d.size * n.drawParams.adapt : rg(n, l.ephemeris), n.ctx.fillStyle = d.fill, f.type("circle").size(u * u).position(g)(n.ctx), n.ctx.fill()) : n.config.planets.symbolType === "symbol" && (at(n, n.config.planets.symbolStyle), n.ctx.font = ig(n, n.config.planets.symbolStyle.font), n.ctx.fillStyle = d.fill, n.ctx.fillText(d[n.config.planets.symbolType], g[0], g[1])), n.config.planets.names) {
        var h = l[n.config.planets.namesType];
        at(n, n.config.planets.nameStyle), n.ctx.fillStyle = d.fill, n.ctx.fillText(h, g[0] - u / 2, g[1] + u / 2);
      }
    }
  }), n.ctx?.restore();
}
function pg(n) {
  if (n.date && n.location && n.drawComponents.horizon) {
    const t = L2(or(n.date, n.location, n.config.transform));
    n.drawComponents.horizon.center(t), n.ctx.save(), wt(n, n.config.horizon), n.container.selectAll(n.parentElement + " .horizon").datum(n.drawComponents.horizon()).attr("d", n.map), n.ctx.fill(), n.config.horizon.stroke && n.ctx.stroke(), n.ctx.restore();
  }
}
function vg(n) {
  if (n.date && n.location && n.drawComponents.daylight) {
    var t = ag(n, "sol", n.date);
    if (t) {
      let e = or(n.date, n.location, n.config.transform), r = t.ephemeris.pos, i = Et(e, r), o = n.mapGeoProjection(r);
      n.drawComponents.daylight.center(r), n.ctx.save(), Vh(n, i, o), n.container.selectAll(n.parentElement + " .daylight").datum(n.drawComponents.daylight()).attr("d", n.map), n.ctx.fill(), n.ctx.fillStyle = "#fff";
      const a = n.projection.clip, [c, u] = n.config.center;
      a && Jn(c, u, r[0], r[1]) && (n.ctx.beginPath(), n.ctx.arc(o[0], o[1], 6, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill()), n.ctx.restore();
    }
  }
}
function e0(n) {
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
function wg(n) {
  n.ctx?.clearRect(0, 0, n.setup.canvas.w, n.setup.canvas.h);
}
async function wi(n) {
  if (e0(n), n.ready || (r0(n), i0(n)), n.config.mw.show) {
    const t = await n.dataLoader.fetchData("mw"), e = tt(n.config.transform, t);
    Mg(n, e);
  } else
    N2(n);
  if (n.config.lines.graticule.show ? o0(n) : z2(n), T2(n), yg(n), n.config.constellations.bounds) {
    const t = await n.dataLoader.fetchData("constellations.borders"), e = tt(n.config.transform, t);
    Sg(n, e);
  } else
    $2(n);
  if (n.config.constellations.lines) {
    const t = await n.dataLoader.fetchData("constellations.lines"), e = tt(n.config.transform, t);
    bg(n, e);
  } else
    D2(n);
  if (n.config.constellations.names) {
    const t = await n.dataLoader.fetchData("constellations"), e = tt(n.config.transform, t);
    mg(n, e);
  } else
    I2(n);
  if (n.config.stars.show) {
    const t = await n.dataLoader.fetchData(n.config.stars.data), e = tt(n.config.transform, t);
    kg(n, e), await n.dataLoader.fetchData("starnames");
  } else
    q2(n);
  if (n.config.dsos.show) {
    const t = await n.dataLoader.fetchData("dsos.bright"), e = tt(n.config.transform, t);
    Pg(n, e), await n.dataLoader.fetchData("dsonames");
  } else
    _2(n);
  if (F2(n), n.dataLoader.origin = y2(), n.config.planets.show) {
    const t = await n.dataLoader.fetchData("planets"), e = tt(n.config.transform, t), r = w2(e, n.config);
    xg(n, r);
  }
}
function r0(n) {
  const t = n.config.transform === "equatorial" ? [15, 10] : [10, 10];
  n.drawComponents.graticule = $o().stepMinor(t), n.container.selectAll(n.parentElement + " .outline").empty() && n.container.append("path").datum(n.drawComponents.graticule.outline()).attr("class", "outline");
}
function i0(n) {
  n.container.selectAll(n.parentElement + " .horizon").empty() && (n.drawComponents.horizon = he().radius(90), n.container.append("path").datum(n.drawComponents.horizon()).attr("class", "horizon")), n.container.selectAll(n.parentElement + " .daylight").empty() && (n.drawComponents.daylight = he().radius(179.9), n.container.append("path").datum(n.drawComponents.daylight()).attr("class", "daylight"));
}
function o0(n) {
  n.container.selectAll(n.parentElement + " .graticule").empty() && Object.keys(n.config.lines).includes("graticule") && n.config.lines.graticule.show && (n.container.append("path").datum(n.drawComponents.graticule).attr("class", "graticule"), "lon" in n.config.lines.graticule && n.config.lines.graticule.lon.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lon").data(jc("lon", n.config.lines.graticule.lon.pos, n.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in n.config.lines.graticule && n.config.lines.graticule.lat.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lat").data(jc("lat", n.config.lines.graticule.lat.pos, n.config)).enter().append("path").attr("class", "graticule_lat"));
}
function yg(n) {
  for (let t in n.config.lines)
    t !== "graticule" && n.container.selectAll(n.parentElement + " ." + t).empty() && n.container.append("path").datum(he().radius(90).center(pt("Point", m2[t], n.config.transform))()).attr("class", t);
}
function Mg(n, t) {
  if (n.container.selectAll(n.parentElement + " .mw").empty() && n.container.selectAll(n.parentElement + " .mway").data(t.features).enter().append("path").attr("class", "mw"), n.container.selectAll(n.parentElement + " .mwbg").empty()) {
    const e = v2(t);
    n.container.selectAll(n.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function mg(n, t) {
  n.container.selectAll(n.parentElement + " .constname").empty() && n.container.selectAll(n.parentElement + " .constnames").data(t.features).enter().append("text").attr("class", "constname");
}
function Sg(n, t) {
  n.container.selectAll(n.parentElement + " .boundaryline").empty() && n.container.selectAll(n.parentElement + " .bounds").data(t.features).enter().append("path").attr("class", "boundaryline");
}
function bg(n, t) {
  n.container.selectAll(n.parentElement + " .lines").empty() && n.container.selectAll(n.parentElement + " .lines").data(t.features).enter().append("path").attr("class", "constline");
}
function kg(n, t) {
  n.drawComponents.stars = t.features;
}
function Pg(n, t) {
  n.drawComponents.dsos = t.features;
}
function xg(n, t) {
  n.container.selectAll(n.parentElement + " .planet").empty() && n.container.selectAll(n.parentElement + " .planets").data(t).enter().append("path").attr("class", "planet");
}
function a0(n, t, e, r) {
  n.container.selectAll(n.parentElement + " ." + e).empty() && n.container.selectAll(n.parentElement + " " + t).data(r.features).enter().append("path").attr("class", e);
}
const c0 = function(n, t, e, r, i, o, a = {}) {
  n.save(), n.strokeStyle = "black", n.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * o && (o = r / 2), i < 2 * o && (o = i / 2);
  for (const c of Object.keys(a))
    n[c] = a[c];
  n.beginPath(), n.moveTo(t + o, e), a.skipCorner === "top-right" ? n.lineTo(t + r, e) : n.arcTo(t + r, e, t + r, e + i, o), n.arcTo(t + r, e + i, t, e + i, o), n.arcTo(t, e + i, t, e, o), n.arcTo(t, e, t + r, e, o), n.closePath(), n.fill(), n.stroke(), n.restore();
}, l0 = function(n, t, e, r, i = {}) {
  n.save(), n.textAlign = "center";
  for (const o of Object.keys(i))
    n[o] = i[o];
  n.fillText(r, t, e), n.restore();
}, Uc = /* @__PURE__ */ new Map();
function Eg(n, t) {
  if (!t || typeof Image > "u")
    return null;
  let e = Uc.get(t);
  if (e)
    e.redraw || (e.redraw = () => n.redraw());
  else {
    const r = new Image();
    e = { image: r, ready: !1, error: !1, redraw: () => n.redraw() }, r.onload = () => {
      e.ready = !0, e.redraw?.();
    }, r.onerror = () => {
      e.error = !0;
    }, r.src = t, Uc.set(t, e);
  }
  return e.ready && !e.error ? e.image : null;
}
function Rg(n) {
  Wn(n, ["custompoints"]);
  const t = tt(n.config.transform, n.customData.points || []);
  a0(n, ".cpoints", "custompoints", t);
  const e = n.config.customPoints.markerStyle, r = n.config.customPoints.capsuleStyle, i = n.config.customPoints.textStyle, o = n.config.customPoints.labelHeight, a = n.config.customPoints.labelPaddingX, c = n.config.customPoints.labelOffsetY, u = n.projection.clip, [l, s] = n.config.center;
  n.ctx?.save(), n.container.selectAll(n.parentElement + " .custompoints").each(function(f) {
    const [h, g] = f.geometry.coordinates;
    if (u && Jn(l, s, h, g)) {
      const d = f.properties, p = { ...e, ...d.style };
      for (const A of Object.keys(p))
        n.ctx[A] = p[A];
      const w = n.mapGeoProjection(f.geometry.coordinates), P = d.dim || 6;
      n.ctx.beginPath(), n.ctx.arc(w[0], w[1], P, 0, 2 * Math.PI), n.ctx.stroke(), n.ctx.closePath(), n.ctx.fill(), n.ctx.beginPath(), n.ctx.moveTo(w[0], w[1] + P), n.ctx.lineTo(w[0], w[1] - P), n.ctx.moveTo(w[0] - P, w[1]), n.ctx.lineTo(w[0] + P, w[1]), n.ctx.stroke(), n.ctx.font = i.font;
      const E = n.ctx.measureText(d.name).width + a * 2, m = o, S = w[1] - P * 3 - c;
      c0(n.ctx, w[0] - E / 2, S, E, m, 3, r), l0(n.ctx, w[0], S + m / 2, d.name, i);
    }
  }), n.ctx?.restore();
}
function Ag(n) {
  Wn(n, ["customlines"]);
  const t = tt(n.config.transform, n.customData.lines || []);
  a0(n, ".clines", "customlines", t);
  const e = n.config.customLines.style, r = n.config.customLines.capsuleStyle, i = n.config.customLines.textStyle, o = n.config.customLines.labelHeight, a = n.config.customLines.labelPaddingX, c = n.config.customLines.labelShiftX, u = n.config.customLines.labelShiftY, l = n.config.customLines.icon;
  n.ctx?.save();
  const s = n.projection.clip, [f, h] = n.config.center;
  n.container.selectAll(n.parentElement + " .customlines").each(function(g) {
    n.ctx.beginPath();
    const d = g.properties, p = { ...e, ...d.style };
    for (const S of Object.keys(p))
      n.ctx[S] = p[S];
    Array.isArray(d.style?.dash) ? n.ctx.setLineDash(d.style.dash) : n.ctx.setLineDash([]), g.geometry.coordinates.forEach((S) => {
      S.forEach((A, v) => {
        const [M, N] = A;
        if (s && Jn(f, h, M, N)) {
          const D = n.mapGeoProjection(A);
          v === 0 ? n.ctx.moveTo(D[0], D[1]) : n.ctx.lineTo(D[0], D[1]);
        }
      });
    }), n.ctx.stroke(), n.ctx.setLineDash([]);
    const P = {
      ...e,
      ...d.style,
      lineWidth: Math.max(1, Number(e.lineWidth || 2) * 0.55),
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0
    };
    for (const S of Object.keys(P))
      n.ctx[S] = P[S];
    const E = c, m = l.show ? Eg(n, l.src) : null;
    d.labels.forEach((S) => {
      const [A, v] = S.coordinates;
      if (s && Jn(f, h, A, v)) {
        const M = n.mapGeoProjection(S.coordinates);
        n.ctx.beginPath(), n.ctx.moveTo(M[0], M[1]), n.ctx.lineTo(M[0] + E, M[1]), n.ctx.stroke(), n.ctx.font = i.font;
        const N = n.ctx.measureText(S.text).width, D = m ? l.size + l.gap : 0, G = N + a * 2 + D, T = o, _ = M[0] + E - G - 6, F = M[1] - u;
        c0(n.ctx, _, F, G, T, 3, r), m && (n.ctx.save(), n.ctx.globalAlpha = l.opacity, n.ctx.drawImage(
          m,
          _ + a,
          F + Math.max(0, (T - l.size) / 2),
          l.size,
          l.size
        ), n.ctx.restore());
        const z = _ + a + D + N / 2;
        l0(n.ctx, z, F + T / 2, S.text, i);
      }
    });
  }), n.ctx?.restore();
}
var Fe = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Lg(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var yi, Bc;
function u0() {
  if (Bc) return yi;
  Bc = 1;
  function n(t) {
    var e = typeof t;
    return t != null && (e == "object" || e == "function");
  }
  return yi = n, yi;
}
var Mi, Xc;
function zg() {
  if (Xc) return Mi;
  Xc = 1;
  var n = typeof Fe == "object" && Fe && Fe.Object === Object && Fe;
  return Mi = n, Mi;
}
var mi, Yc;
function s0() {
  if (Yc) return mi;
  Yc = 1;
  var n = zg(), t = typeof self == "object" && self && self.Object === Object && self, e = n || t || Function("return this")();
  return mi = e, mi;
}
var Si, Zc;
function Tg() {
  if (Zc) return Si;
  Zc = 1;
  var n = s0(), t = function() {
    return n.Date.now();
  };
  return Si = t, Si;
}
var bi, Qc;
function Ng() {
  if (Qc) return bi;
  Qc = 1;
  var n = /\s/;
  function t(e) {
    for (var r = e.length; r-- && n.test(e.charAt(r)); )
      ;
    return r;
  }
  return bi = t, bi;
}
var ki, Jc;
function Ig() {
  if (Jc) return ki;
  Jc = 1;
  var n = Ng(), t = /^\s+/;
  function e(r) {
    return r && r.slice(0, n(r) + 1).replace(t, "");
  }
  return ki = e, ki;
}
var Pi, Kc;
function f0() {
  if (Kc) return Pi;
  Kc = 1;
  var n = s0(), t = n.Symbol;
  return Pi = t, Pi;
}
var xi, nl;
function $g() {
  if (nl) return xi;
  nl = 1;
  var n = f0(), t = Object.prototype, e = t.hasOwnProperty, r = t.toString, i = n ? n.toStringTag : void 0;
  function o(a) {
    var c = e.call(a, i), u = a[i];
    try {
      a[i] = void 0;
      var l = !0;
    } catch {
    }
    var s = r.call(a);
    return l && (c ? a[i] = u : delete a[i]), s;
  }
  return xi = o, xi;
}
var Ei, tl;
function Dg() {
  if (tl) return Ei;
  tl = 1;
  var n = Object.prototype, t = n.toString;
  function e(r) {
    return t.call(r);
  }
  return Ei = e, Ei;
}
var Ri, el;
function qg() {
  if (el) return Ri;
  el = 1;
  var n = f0(), t = $g(), e = Dg(), r = "[object Null]", i = "[object Undefined]", o = n ? n.toStringTag : void 0;
  function a(c) {
    return c == null ? c === void 0 ? i : r : o && o in Object(c) ? t(c) : e(c);
  }
  return Ri = a, Ri;
}
var Ai, rl;
function _g() {
  if (rl) return Ai;
  rl = 1;
  function n(t) {
    return t != null && typeof t == "object";
  }
  return Ai = n, Ai;
}
var Li, il;
function Fg() {
  if (il) return Li;
  il = 1;
  var n = qg(), t = _g(), e = "[object Symbol]";
  function r(i) {
    return typeof i == "symbol" || t(i) && n(i) == e;
  }
  return Li = r, Li;
}
var zi, ol;
function Cg() {
  if (ol) return zi;
  ol = 1;
  var n = Ig(), t = u0(), e = Fg(), r = NaN, i = /^[-+]0x[0-9a-f]+$/i, o = /^0b[01]+$/i, a = /^0o[0-7]+$/i, c = parseInt;
  function u(l) {
    if (typeof l == "number")
      return l;
    if (e(l))
      return r;
    if (t(l)) {
      var s = typeof l.valueOf == "function" ? l.valueOf() : l;
      l = t(s) ? s + "" : s;
    }
    if (typeof l != "string")
      return l === 0 ? l : +l;
    l = n(l);
    var f = o.test(l);
    return f || a.test(l) ? c(l.slice(2), f ? 2 : 8) : i.test(l) ? r : +l;
  }
  return zi = u, zi;
}
var Ti, al;
function Og() {
  if (al) return Ti;
  al = 1;
  var n = u0(), t = Tg(), e = Cg(), r = "Expected a function", i = Math.max, o = Math.min;
  function a(c, u, l) {
    var s, f, h, g, d, p, w = 0, P = !1, E = !1, m = !0;
    if (typeof c != "function")
      throw new TypeError(r);
    u = e(u) || 0, n(l) && (P = !!l.leading, E = "maxWait" in l, h = E ? i(e(l.maxWait) || 0, u) : h, m = "trailing" in l ? !!l.trailing : m);
    function S(_) {
      var F = s, z = f;
      return s = f = void 0, w = _, g = c.apply(z, F), g;
    }
    function A(_) {
      return w = _, d = setTimeout(N, u), P ? S(_) : g;
    }
    function v(_) {
      var F = _ - p, z = _ - w, W = u - F;
      return E ? o(W, h - z) : W;
    }
    function M(_) {
      var F = _ - p, z = _ - w;
      return p === void 0 || F >= u || F < 0 || E && z >= h;
    }
    function N() {
      var _ = t();
      if (M(_))
        return D(_);
      d = setTimeout(N, v(_));
    }
    function D(_) {
      return d = void 0, m && s ? S(_) : (s = f = void 0, g);
    }
    function G() {
      d !== void 0 && clearTimeout(d), w = 0, s = p = f = d = void 0;
    }
    function T() {
      return d === void 0 ? g : D(t());
    }
    function $() {
      var _ = t(), F = M(_);
      if (s = arguments, f = this, p = _, F) {
        if (d === void 0)
          return A(p);
        if (E)
          return clearTimeout(d), d = setTimeout(N, u), S(p);
      }
      return d === void 0 && (d = setTimeout(N, u)), g;
    }
    return $.cancel = G, $.flush = T, $;
  }
  return Ti = a, Ti;
}
var Gg = Og();
const Hg = /* @__PURE__ */ Lg(Gg);
var L = Math.abs, un = Math.atan, Q = Math.atan2, k = Math.cos, Kn = Math.exp, Gt = Math.floor, hn = Math.log, ot = Math.max, En = Math.min, Me = Math.pow, zr = Math.round, B = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, b = Math.sin, X = Math.tan, I = 1e-6, Lt = 1e-12, x = Math.PI, q = x / 2, Nn = x / 4, qn = Math.SQRT1_2, tn = R(2), On = R(x), Gn = x * 2, K = 180 / x, Y = x / 180;
function jg(n) {
  return n ? n / Math.sin(n) : 1;
}
function j(n) {
  return n > 1 ? q : n < -1 ? -q : Math.asin(n);
}
function pn(n) {
  return n > 1 ? 0 : n < -1 ? x : Math.acos(n);
}
function R(n) {
  return n > 0 ? Math.sqrt(n) : 0;
}
function Wg(n) {
  return n = Kn(2 * n), (n - 1) / (n + 1);
}
function Uo(n) {
  return (Kn(n) - Kn(-n)) / 2;
}
function h0(n) {
  return (Kn(n) + Kn(-n)) / 2;
}
function Vg(n) {
  return hn(n + R(n * n + 1));
}
function Ug(n) {
  return hn(n + R(n * n - 1));
}
function g0(n) {
  var t = X(n / 2), e = 2 * hn(k(n / 2)) / (t * t);
  function r(i, o) {
    var a = k(i), c = k(o), u = b(o), l = c * a, s = -((1 - l ? hn((1 + l) / 2) / (1 - l) : -0.5) + e / (1 + l));
    return [s * c * b(i), s * u];
  }
  return r.invert = function(i, o) {
    var a = R(i * i + o * o), c = -n / 2, u = 50, l;
    if (!a) return [0, 0];
    do {
      var s = c / 2, f = k(s), h = b(s), g = h / f, d = -hn(L(f));
      c -= l = (2 / g * d - e * g - a) / (-d / (h * h) + 1 - e / (2 * f * f)) * (f < 0 ? 0.7 : 1);
    } while (L(l) > I && --u > 0);
    var p = b(c);
    return [Q(i * p, a * k(c)), j(o * p / a)];
  }, r;
}
function Bg() {
  var n = q, t = gn(g0), e = t(n);
  return e.radius = function(r) {
    return arguments.length ? t(n = r * Y) : n * K;
  }, e.scale(179.976).clipAngle(147);
}
function Hr(n, t) {
  var e = k(t), r = jg(pn(e * k(n /= 2)));
  return [2 * e * b(n) * r, b(t) * r];
}
Hr.invert = function(n, t) {
  if (!(n * n + 4 * t * t > x * x + I)) {
    var e = n, r = t, i = 25;
    do {
      var o = b(e), a = b(e / 2), c = k(e / 2), u = b(r), l = k(r), s = b(2 * r), f = u * u, h = l * l, g = a * a, d = 1 - h * c * c, p = d ? pn(l * c) * R(w = 1 / d) : w = 0, w, P = 2 * p * l * a - n, E = p * u - t, m = w * (h * g + p * l * c * f), S = w * (0.5 * o * s - p * 2 * u * a), A = w * 0.25 * (s * a - p * u * h * o), v = w * (f * c + p * g * l), M = S * A - v * m;
      if (!M) break;
      var N = (E * S - P * v) / M, D = (P * A - E * m) / M;
      e -= N, r -= D;
    } while ((L(N) > I || L(D) > I) && --i > 0);
    return [e, r];
  }
};
function Xg() {
  return C(Hr).scale(152.63);
}
function d0(n) {
  var t = b(n), e = k(n), r = n >= 0 ? 1 : -1, i = X(r * n), o = (1 + t - e) / 2;
  function a(c, u) {
    var l = k(u), s = k(c /= 2);
    return [
      (1 + l) * b(c),
      (r * u > -Q(s, i) - 1e-3 ? 0 : -r * 10) + o + b(u) * e - (1 + l) * t * s
      // TODO D3 core should allow null or [NaN, NaN] to be returned.
    ];
  }
  return a.invert = function(c, u) {
    var l = 0, s = 0, f = 50;
    do {
      var h = k(l), g = b(l), d = k(s), p = b(s), w = 1 + d, P = w * g - c, E = o + p * e - w * t * h - u, m = w * h / 2, S = -g * p, A = t * w * g / 2, v = e * d + t * h * p, M = S * A - v * m, N = (E * S - P * v) / M / 2, D = (P * A - E * m) / M;
      L(D) > 2 && (D /= 2), l -= N, s -= D;
    } while ((L(N) > I || L(D) > I) && --f > 0);
    return r * s > -Q(k(l), i) - 1e-3 ? [l * 2, s] : null;
  }, a;
}
function Yg() {
  var n = 20 * Y, t = n >= 0 ? 1 : -1, e = X(t * n), r = gn(d0), i = r(n), o = i.stream;
  return i.parallel = function(a) {
    return arguments.length ? (e = X((t = (n = a * Y) >= 0 ? 1 : -1) * n), r(n)) : n * K;
  }, i.stream = function(a) {
    var c = i.rotate(), u = o(a), l = (i.rotate([0, 0]), o(a)), s = i.precision();
    return i.rotate(c), u.sphere = function() {
      l.polygonStart(), l.lineStart();
      for (var f = t * -180; t * f < 180; f += t * 90)
        l.point(f, t * 90);
      if (n) for (; t * (f -= 3 * t * s) >= -180; )
        l.point(f, t * -Q(k(f * Y / 2), e) * K);
      l.lineEnd(), l.polygonEnd();
    }, u;
  }, i.scale(218.695).center([0, 28.0974]);
}
function jr(n, t) {
  var e = X(t / 2), r = R(1 - e * e), i = 1 + r * k(n /= 2), o = b(n) * r / i, a = e / i, c = o * o, u = a * a;
  return [
    4 / 3 * o * (3 + c - 3 * u),
    4 / 3 * a * (3 + 3 * c - u)
  ];
}
jr.invert = function(n, t) {
  if (n *= 3 / 8, t *= 3 / 8, !n && L(t) > 1) return null;
  var e = n * n, r = t * t, i = 1 + e + r, o = R((i - R(i * i - 4 * t * t)) / 2), a = j(o) / 3, c = o ? Ug(L(t / o)) / 3 : Vg(L(n)) / 3, u = k(a), l = h0(c), s = l * l - u * u;
  return [
    B(n) * 2 * Q(Uo(c) * u, 0.25 - s),
    B(t) * 2 * Q(l * b(a), 0.25 + s)
  ];
};
function Zg() {
  return C(jr).scale(66.1603);
}
var Ni = R(8), Qg = hn(1 + tn);
function Bo(n, t) {
  var e = L(t);
  return e < Nn ? [n, hn(X(Nn + t / 2))] : [n * k(e) * (2 * tn - 1 / b(e)), B(t) * (2 * tn * (e - Nn) - hn(X(e / 2)))];
}
Bo.invert = function(n, t) {
  if ((o = L(t)) < Qg) return [n, 2 * un(Kn(t)) - q];
  var e = Nn, r = 25, i, o;
  do {
    var a = k(e / 2), c = X(e / 2);
    e -= i = (Ni * (e - Nn) - hn(c) - o) / (Ni - a * a / (2 * c));
  } while (L(i) > Lt && --r > 0);
  return [n / (k(e) * (Ni - 1 / b(e))), B(t) * e];
};
function Jg() {
  return C(Bo).scale(112.314);
}
function p0(n) {
  var t = 2 * x / n;
  function e(r, i) {
    var o = vt(r, i);
    if (L(r) > q) {
      var a = Q(o[1], o[0]), c = R(o[0] * o[0] + o[1] * o[1]), u = t * zr((a - q) / t) + q, l = Q(b(a -= u), 2 - k(a));
      a = u + j(x / c * b(l)) - l, o[0] = c * k(a), o[1] = c * b(a);
    }
    return o;
  }
  return e.invert = function(r, i) {
    var o = R(r * r + i * i);
    if (o > q) {
      var a = Q(i, r), c = t * zr((a - q) / t) + q, u = a > c ? -1 : 1, l = o * k(c - a), s = 1 / X(u * pn((l - x) / R(x * (x - 2 * l) + o * o)));
      a = c + 2 * un((s + u * R(s * s - 3)) / 3), r = o * k(a), i = o * b(a);
    }
    return vt.invert(r, i);
  }, e;
}
function Kg() {
  var n = 5, t = gn(p0), e = t(n), r = e.stream, i = 0.01, o = -k(i * Y), a = b(i * Y);
  return e.lobes = function(c) {
    return arguments.length ? t(n = +c) : n;
  }, e.stream = function(c) {
    var u = e.rotate(), l = r(c), s = (e.rotate([0, 0]), r(c));
    return e.rotate(u), l.sphere = function() {
      s.polygonStart(), s.lineStart();
      for (var f = 0, h = 360 / n, g = 2 * x / n, d = 90 - 180 / n, p = q; f < n; ++f, d -= h, p -= g)
        s.point(Q(a * k(p), o) * K, j(a * b(p)) * K), d < -90 ? (s.point(-90, -180 - d - i), s.point(-90, -180 - d + i)) : (s.point(90, d + i), s.point(90, d - i));
      s.lineEnd(), s.polygonEnd();
    }, l;
  }, e.scale(87.8076).center([0, 17.1875]).clipAngle(180 - 1e-3);
}
function Wr(n, t) {
  if (arguments.length < 2 && (t = n), t === 1) return Dt;
  if (t === 1 / 0) return v0;
  function e(r, i) {
    var o = Dt(r / t, i);
    return o[0] *= n, o;
  }
  return e.invert = function(r, i) {
    var o = Dt.invert(r / n, i);
    return o[0] *= t, o;
  }, e;
}
function v0(n, t) {
  return [
    n * k(t) / k(t /= 2),
    2 * b(t)
  ];
}
v0.invert = function(n, t) {
  var e = 2 * j(t / 2);
  return [
    n * k(e / 2) / k(e),
    e
  ];
};
function nd() {
  var n = 2, t = gn(Wr), e = t(n);
  return e.coefficient = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(169.529);
}
function Tr(n, t, e) {
  var r = 100, i, o, a;
  e = e === void 0 ? 0 : +e, t = +t;
  do
    o = n(e), a = n(e + I), o === a && (a = o + I), e -= i = -1 * I * (o - t) / (o - a);
  while (r-- > 0 && L(i) > I);
  return r < 0 ? NaN : e;
}
function Xo(n, t, e) {
  return t === void 0 && (t = 40), e === void 0 && (e = Lt), function(r, i, o, a) {
    var c, u, l;
    o = o === void 0 ? 0 : +o, a = a === void 0 ? 0 : +a;
    for (var s = 0; s < t; s++) {
      var f = n(o, a), h = f[0] - r, g = f[1] - i;
      if (L(h) < e && L(g) < e) break;
      var d = h * h + g * g;
      if (d > c) {
        o -= u /= 2, a -= l /= 2;
        continue;
      }
      c = d;
      var p = (o > 0 ? -1 : 1) * e, w = (a > 0 ? -1 : 1) * e, P = n(o + p, a), E = n(o, a + w), m = (P[0] - f[0]) / p, S = (P[1] - f[1]) / p, A = (E[0] - f[0]) / w, v = (E[1] - f[1]) / w, M = v * m - S * A, N = (L(M) < 0.5 ? 0.5 : 1) / M;
      if (u = (g * A - h * v) * N, l = (h * S - g * m) * N, o += u, a += l, L(u) < e && L(l) < e) break;
    }
    return [o, a];
  };
}
function w0() {
  var n = Wr(1.68, 2), t = 1.4, e = 12;
  function r(i, o) {
    if (i + o < -t) {
      var a = (i - o + 1.6) * (i + o + t) / 8;
      i += a, o -= 0.8 * a * b(o + x / 2);
    }
    var c = n(i, o), u = (1 - k(i * o)) / e;
    return c[1] < 0 && (c[0] *= 1 + u), c[1] > 0 && (c[1] *= 1 + u / 1.5 * c[0] * c[0]), c;
  }
  return r.invert = Xo(r), r;
}
function td() {
  return C(w0()).rotate([-16.5, -42]).scale(176.57).center([7.93, 0.09]);
}
function y0(n, t) {
  var e = n * b(t), r = 30, i;
  do
    t -= i = (t + b(t) - e) / (1 + k(t));
  while (L(i) > I && --r > 0);
  return t / 2;
}
function Yo(n, t, e) {
  function r(i, o) {
    return [n * i * k(o = y0(e, o)), t * b(o)];
  }
  return r.invert = function(i, o) {
    return o = j(o / t), [i / (n * k(o)), j((2 * o + b(2 * o)) / e)];
  }, r;
}
var yt = Yo(tn / q, tn, x);
function ed() {
  return C(yt).scale(169.529);
}
var Nr = 2.00276, M0 = 1.11072;
function Vr(n, t) {
  var e = y0(x, t);
  return [Nr * n / (1 / k(t) + M0 / k(e)), (t + tn * b(e)) / Nr];
}
Vr.invert = function(n, t) {
  var e = Nr * t, r = t < 0 ? -Nn : Nn, i = 25, o, a;
  do
    a = e - tn * b(r), r -= o = (b(2 * r) + 2 * r - x * b(a)) / (2 * k(2 * r) + 2 + x * k(a) * tn * k(r));
  while (L(o) > I && --i > 0);
  return a = e - tn * b(r), [n * (1 / k(a) + M0 / k(r)) / Nr, a];
};
function rd() {
  return C(Vr).scale(160.857);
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
function id() {
  return C(lt).scale(152.63);
}
function m0(n) {
  if (!n) return lt;
  var t = 1 / X(n);
  function e(r, i) {
    var o = t + n - i, a = o && r * k(i) / o;
    return [o * b(a), t - o * k(a)];
  }
  return e.invert = function(r, i) {
    var o = R(r * r + (i = t - i) * i), a = t + n - o;
    return [o / k(a) * Q(r, i), a];
  }, e;
}
function od() {
  return Vt(m0).scale(123.082).center([0, 26.1441]).parallel(45);
}
function S0(n) {
  function t(e, r) {
    var i = q - r, o = i && e * n * b(i) / i;
    return [i * b(o) / n, q - i * k(o)];
  }
  return t.invert = function(e, r) {
    var i = e * n, o = q - r, a = R(i * i + o * o), c = Q(i, o);
    return [(a ? a / b(a) : 1) * c / n, q - a];
  }, t;
}
function ad() {
  var n = 0.5, t = gn(S0), e = t(n);
  return e.fraction = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(158.837);
}
var b0 = Yo(1, 4 / x, x);
function cd() {
  return C(b0).scale(152.63);
}
function cl(n, t, e, r, i, o) {
  var a = k(o), c;
  if (L(n) > 1 || L(o) > 1)
    c = pn(e * i + t * r * a);
  else {
    var u = b(n / 2), l = b(o / 2);
    c = 2 * j(R(u * u + t * r * l * l));
  }
  return L(c) > I ? [c, Q(r * b(o), t * i - e * r * a)] : [0, 0];
}
function Ii(n, t, e) {
  return pn((n * n + t * t - e * e) / (2 * n * t));
}
function ld(n) {
  return n - 2 * x * Gt((n + x) / (2 * x));
}
function k0(n, t, e) {
  for (var r = [
    [n[0], n[1], b(n[1]), k(n[1])],
    [t[0], t[1], b(t[1]), k(t[1])],
    [e[0], e[1], b(e[1]), k(e[1])]
  ], i = r[2], o, a = 0; a < 3; ++a, i = o)
    o = r[a], i.v = cl(o[1] - i[1], i[3], i[2], o[3], o[2], o[0] - i[0]), i.point = [0, 0];
  var c = Ii(r[0].v[0], r[2].v[0], r[1].v[0]), u = Ii(r[0].v[0], r[1].v[0], r[2].v[0]), l = x - c;
  r[2].point[1] = 0, r[0].point[0] = -(r[1].point[0] = r[0].v[0] / 2);
  var s = [
    r[2].point[0] = r[0].point[0] + r[2].v[0] * k(c),
    2 * (r[0].point[1] = r[1].point[1] = r[2].v[0] * b(c))
  ];
  function f(h, g) {
    var d = b(g), p = k(g), w = new Array(3), P;
    for (P = 0; P < 3; ++P) {
      var E = r[P];
      if (w[P] = cl(g - E[1], E[3], E[2], p, d, h - E[0]), !w[P][0]) return E.point;
      w[P][1] = ld(w[P][1] - E.v[1]);
    }
    var m = s.slice();
    for (P = 0; P < 3; ++P) {
      var S = P == 2 ? 0 : P + 1, A = Ii(r[P].v[0], w[P][0], w[S][0]);
      w[P][1] < 0 && (A = -A), P ? P == 1 ? (A = u - A, m[0] -= w[P][0] * k(A), m[1] -= w[P][0] * b(A)) : (A = l - A, m[0] += w[P][0] * k(A), m[1] += w[P][0] * b(A)) : (m[0] += w[P][0] * k(A), m[1] -= w[P][0] * b(A));
    }
    return m[0] /= 3, m[1] /= 3, m;
  }
  return f;
}
function $i(n) {
  return n[0] *= Y, n[1] *= Y, n;
}
function ud() {
  return P0([0, 22], [45, 22], [22.5, -22]).scale(380).center([22.5, 2]);
}
function P0(n, t, e) {
  var r = Wt({ type: "MultiPoint", coordinates: [n, t, e] }), i = [-r[0], -r[1]], o = Ft(i), a = k0($i(o(n)), $i(o(t)), $i(o(e)));
  a.invert = Xo(a);
  var c = C(a).rotate(i), u = c.center;
  return delete c.rotate, c.center = function(l) {
    return arguments.length ? u(o(l)) : o.invert(u());
  }, c.clipAngle(90);
}
function Xn(n, t) {
  var e = R(1 - b(t));
  return [2 / On * n * e, On * (1 - e)];
}
Xn.invert = function(n, t) {
  var e = (e = t / On - 1) * e;
  return [e > 0 ? n * R(x / e) / 2 : 0, j(1 - e)];
};
function sd() {
  return C(Xn).scale(95.6464).center([0, 30]);
}
function x0(n) {
  var t = X(n);
  function e(r, i) {
    return [r, (r ? r / b(r) : 1) * (b(i) * k(r) - t * k(i))];
  }
  return e.invert = t ? function(r, i) {
    r && (i *= b(r) / r);
    var o = k(r);
    return [r, 2 * Q(R(o * o + t * t - i * i) - o, t - i)];
  } : function(r, i) {
    return [r, j(r ? i * X(r) / r : i)];
  }, e;
}
function fd() {
  return Vt(x0).scale(249.828).clipAngle(90);
}
var Ir = R(3);
function Zo(n, t) {
  return [Ir * n * (2 * k(2 * t / 3) - 1) / On, Ir * On * b(t / 3)];
}
Zo.invert = function(n, t) {
  var e = 3 * j(t / (Ir * On));
  return [On * n / (Ir * (2 * k(2 * e / 3) - 1)), e];
};
function hd() {
  return C(Zo).scale(156.19);
}
function Qo(n) {
  var t = k(n);
  function e(r, i) {
    return [r * t, b(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, j(i * t)];
  }, e;
}
function gd() {
  return Vt(Qo).parallel(38.58).scale(195.044);
}
function E0(n) {
  var t = k(n);
  function e(r, i) {
    return [r * t, (1 + t) * X(i / 2)];
  }
  return e.invert = function(r, i) {
    return [r / t, un(i / (1 + t)) * 2];
  }, e;
}
function dd() {
  return Vt(E0).scale(124.75);
}
function Jo(n, t) {
  var e = R(8 / (3 * x));
  return [
    e * n * (1 - L(t) / x),
    e * t
  ];
}
Jo.invert = function(n, t) {
  var e = R(8 / (3 * x)), r = t / e;
  return [
    n / (e * (1 - L(r) / x)),
    r
  ];
};
function pd() {
  return C(Jo).scale(165.664);
}
function Ko(n, t) {
  var e = R(4 - 3 * b(L(t)));
  return [
    2 / R(6 * x) * n * e,
    B(t) * R(2 * x / 3) * (2 - e)
  ];
}
Ko.invert = function(n, t) {
  var e = 2 - L(t) / R(2 * x / 3);
  return [
    n * R(6 * x) / (2 * e),
    B(t) * j((4 - e * e) / 3)
  ];
};
function vd() {
  return C(Ko).scale(165.664);
}
function na(n, t) {
  var e = R(x * (4 + x));
  return [
    2 / e * n * (1 + R(1 - 4 * t * t / (x * x))),
    4 / e * t
  ];
}
na.invert = function(n, t) {
  var e = R(x * (4 + x)) / 2;
  return [
    n * e / (1 + R(1 - t * t * (4 + x) / (4 * x))),
    t * e / 2
  ];
};
function wd() {
  return C(na).scale(180.739);
}
function ta(n, t) {
  var e = (2 + q) * b(t);
  t /= 2;
  for (var r = 0, i = 1 / 0; r < 10 && L(i) > I; r++) {
    var o = k(t);
    t -= i = (t + b(t) * (o + 2) - e) / (2 * o * (1 + o));
  }
  return [
    2 / R(x * (4 + x)) * n * (1 + k(t)),
    2 * R(x / (4 + x)) * b(t)
  ];
}
ta.invert = function(n, t) {
  var e = t * R((4 + x) / x) / 2, r = j(e), i = k(r);
  return [
    n / (2 / R(x * (4 + x)) * (1 + i)),
    j((r + e * (i + 2)) / (2 + q))
  ];
};
function yd() {
  return C(ta).scale(180.739);
}
function ea(n, t) {
  return [
    n * (1 + k(t)) / R(2 + x),
    2 * t / R(2 + x)
  ];
}
ea.invert = function(n, t) {
  var e = R(2 + x), r = t * e / 2;
  return [
    e * n / (1 + k(r)),
    r
  ];
};
function Md() {
  return C(ea).scale(173.044);
}
function ra(n, t) {
  for (var e = (1 + q) * b(t), r = 0, i = 1 / 0; r < 10 && L(i) > I; r++)
    t -= i = (t + b(t) - e) / (1 + k(t));
  return e = R(2 + x), [
    n * (1 + k(t)) / e,
    2 * t / e
  ];
}
ra.invert = function(n, t) {
  var e = 1 + q, r = R(e / 2);
  return [
    n * 2 * r / (1 + k(t *= r)),
    j((t + b(t)) / e)
  ];
};
function md() {
  return C(ra).scale(173.044);
}
var $r = 3 + 2 * tn;
function ia(n, t) {
  var e = b(n /= 2), r = k(n), i = R(k(t)), o = k(t /= 2), a = b(t) / (o + tn * r * i), c = R(2 / (1 + a * a)), u = R((tn * o + (r + e) * i) / (tn * o + (r - e) * i));
  return [
    $r * (c * (u - 1 / u) - 2 * hn(u)),
    $r * (c * a * (u + 1 / u) - 2 * un(a))
  ];
}
ia.invert = function(n, t) {
  if (!(o = jr.invert(n / 1.2, t * 1.065))) return null;
  var e = o[0], r = o[1], i = 20, o;
  n /= $r, t /= $r;
  do {
    var a = e / 2, c = r / 2, u = b(a), l = k(a), s = b(c), f = k(c), h = k(r), g = R(h), d = s / (f + tn * l * g), p = d * d, w = R(2 / (1 + p)), P = tn * f + (l + u) * g, E = tn * f + (l - u) * g, m = P / E, S = R(m), A = S - 1 / S, v = S + 1 / S, M = w * A - 2 * hn(S) - n, N = w * d * v - 2 * un(d) - t, D = s && qn * g * u * p / s, G = (tn * l * f + g) / (2 * (f + tn * l * g) * (f + tn * l * g) * g), T = -0.5 * d * w * w * w, $ = T * D, _ = T * G, F = (F = 2 * f + tn * g * (l - u)) * F * S, z = (tn * l * f * g + h) / F, W = -(tn * u * s) / (g * F), J = A * $ - 2 * z / S + w * (z + z / m), en = A * _ - 2 * W / S + w * (W + W / m), rn = d * v * $ - 2 * D / (1 + p) + w * v * D + w * d * (z - z / m), an = d * v * _ - 2 * G / (1 + p) + w * v * G + w * d * (W - W / m), dn = en * rn - an * J;
    if (!dn) break;
    var Sn = (N * en - M * an) / dn, bn = (M * rn - N * J) / dn;
    e -= Sn, r = ot(-q, En(q, r - bn));
  } while ((L(Sn) > I || L(bn) > I) && --i > 0);
  return L(L(r) - q) < I ? [0, r] : i && [e, r];
};
function Sd() {
  return C(ia).scale(62.5271);
}
var Dr = k(35 * Y);
function oa(n, t) {
  var e = X(t / 2);
  return [n * Dr * R(1 - e * e), (1 + Dr) * e];
}
oa.invert = function(n, t) {
  var e = t / (1 + Dr);
  return [n && n / (Dr * R(1 - e * e)), 2 * un(e)];
};
function bd() {
  return C(oa).scale(137.152);
}
function aa(n, t) {
  var e = t / 2, r = k(e);
  return [2 * n / On * k(t) * r * r, On * X(e)];
}
aa.invert = function(n, t) {
  var e = un(t / On), r = k(e), i = 2 * e;
  return [n * On / 2 / (k(i) * r * r), i];
};
function kd() {
  return C(aa).scale(135.264);
}
function R0(n) {
  var t = 1 - n, e = o(x, 0)[0] - o(-x, 0)[0], r = o(0, q)[1] - o(0, -q)[1], i = R(2 * r / e);
  function o(u, l) {
    var s = k(l), f = b(l);
    return [
      s / (t + n * s) * u,
      t * l + n * f
    ];
  }
  function a(u, l) {
    var s = o(u, l);
    return [s[0] * i, s[1] / i];
  }
  function c(u) {
    return a(0, u)[1];
  }
  return a.invert = function(u, l) {
    var s = Tr(c, l), f = u / i * (n + t / k(s));
    return [f, s];
  }, a;
}
function Pd() {
  var n = 0.5, t = gn(R0), e = t(n);
  return e.alpha = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(168.725);
}
function ll(n) {
  return [n[0] / 2, j(X(n[1] / 2 * Y)) * K];
}
function ul(n) {
  return [n[0] * 2, 2 * un(b(n[1] * Y)) * K];
}
function xd(n) {
  n == null && (n = Ju);
  var t = n(), e = Yu().scale(K).precision(0).clipAngle(null).translate([0, 0]);
  function r(o) {
    return t(ll(o));
  }
  t.invert && (r.invert = function(o) {
    return ul(t.invert(o));
  }), r.stream = function(o) {
    var a = t.stream(o), c = e.stream({
      point: function(u, l) {
        a.point(u / 2, j(X(-l / 2 * Y)) * K);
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
    return arguments.length ? (t.center(ll(o)), r) : ul(t.center());
  }, i("angle"), i("clipAngle"), i("clipExtent"), i("fitExtent"), i("fitHeight"), i("fitSize"), i("fitWidth"), i("scale"), i("translate"), i("precision"), r.scale(249.5);
}
function A0(n, t) {
  var e = 2 * x / t, r = n * n;
  function i(o, a) {
    var c = vt(o, a), u = c[0], l = c[1], s = u * u + l * l;
    if (s > r) {
      var f = R(s), h = Q(l, u), g = e * zr(h / e), d = h - g, p = n * k(d), w = (n * b(d) - d * b(p)) / (q - p), P = sl(d, w), E = (x - n) / Ce(P, p, x);
      u = f;
      var m = 50, S;
      do
        u -= S = (n + Ce(P, p, u) * E - f) / (P(u) * E);
      while (L(S) > I && --m > 0);
      l = d * b(u), u < q && (l -= w * (u - q));
      var A = b(g), v = k(g);
      c[0] = u * v - l * A, c[1] = u * A + l * v;
    }
    return c;
  }
  return i.invert = function(o, a) {
    var c = o * o + a * a;
    if (c > r) {
      var u = R(c), l = Q(a, o), s = e * zr(l / e), f = l - s;
      o = u * k(f), a = u * b(f);
      for (var h = o - q, g = b(o), d = a / g, p = o < q ? 1 / 0 : 0, w = 10; ; ) {
        var P = n * b(d), E = n * k(d), m = b(E), S = q - E, A = (P - d * m) / S, v = sl(d, A);
        if (L(p) < Lt || !--w) break;
        d -= p = (d * g - A * h - a) / (g - h * 2 * (S * (E + d * P * k(E) - m) - P * (P - d * m)) / (S * S));
      }
      u = n + Ce(v, E, o) * (x - n) / Ce(v, E, x), l = s + d, o = u * k(l), a = u * b(l);
    }
    return vt.invert(o, a);
  }, i;
}
function sl(n, t) {
  return function(e) {
    var r = n * k(e);
    return e < q && (r -= t), R(1 + r * r);
  };
}
function Ce(n, t, e) {
  for (var r = 50, i = (e - t) / r, o = n(t) + n(e), a = 1, c = t; a < r; ++a) o += 2 * n(c += i);
  return o * 0.5 * i;
}
function Ed() {
  var n = 6, t = 30 * Y, e = k(t), r = b(t), i = gn(A0), o = i(t, n), a = o.stream, c = 0.01, u = -k(c * Y), l = b(c * Y);
  return o.radius = function(s) {
    return arguments.length ? (e = k(t = s * Y), r = b(t), i(t, n)) : t * K;
  }, o.lobes = function(s) {
    return arguments.length ? i(t, n = +s) : n;
  }, o.stream = function(s) {
    var f = o.rotate(), h = a(s), g = (o.rotate([0, 0]), a(s));
    return o.rotate(f), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var d = 0, p = 2 * x / n, w = 0; d < n; ++d, w -= p)
        g.point(Q(l * k(w), u) * K, j(l * b(w)) * K), g.point(Q(r * k(w - p / 2), e) * K, j(r * b(w - p / 2)) * K);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, o.rotate([90, -40]).scale(91.7095).clipAngle(180 - 1e-3);
}
function Ur(n, t, e, r, i, o, a, c) {
  arguments.length < 8 && (c = 0);
  function u(l, s) {
    if (!s) return [n * l / x, 0];
    var f = s * s, h = n + f * (t + f * (e + f * r)), g = s * (i - 1 + f * (o - c + f * a)), d = (h * h + g * g) / (2 * g), p = l * j(h / d) / x;
    return [d * b(p), s * (1 + f * c) + d * (1 - k(p))];
  }
  return u.invert = function(l, s) {
    var f = x * l / n, h = s, g, d, p = 50;
    do {
      var w = h * h, P = n + w * (t + w * (e + w * r)), E = h * (i - 1 + w * (o - c + w * a)), m = P * P + E * E, S = 2 * E, A = m / S, v = A * A, M = j(P / A) / x, N = f * M, D = P * P, G = (2 * t + w * (4 * e + w * 6 * r)) * h, T = i + w * (3 * o + w * 5 * a), $ = 2 * (P * G + E * (T - 1)), _ = 2 * (T - 1), F = ($ * S - m * _) / (S * S), z = k(N), W = b(N), J = A * z, en = A * W, rn = f / x * (1 / R(1 - D / v)) * (G * A - P * F) / v, an = en - l, dn = h * (1 + w * c) + A - J - s, Sn = F * W + J * rn, bn = J * M, mt = 1 + F - (F * z - en * rn), nt = en * M, ni = Sn * nt - mt * bn;
      if (!ni) break;
      f -= g = (dn * Sn - an * mt) / ni, h -= d = (an * nt - dn * bn) / ni;
    } while ((L(g) > I || L(d) > I) && --p > 0);
    return [f, h];
  }, u;
}
var L0 = Ur(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
function Rd() {
  return C(L0).scale(149.995);
}
var z0 = Ur(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
function Ad() {
  return C(z0).scale(153.93);
}
var T0 = Ur(5 / 6 * x, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
function Ld() {
  return C(T0).scale(130.945);
}
function ca(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e),
    t * (1 + r / 12)
  ];
}
ca.invert = function(n, t) {
  var e = n, r = t, i = 50, o;
  do {
    var a = r * r;
    r -= o = (r * (1 + a / 12) - t) / (1 + a / 4);
  } while (L(o) > I && --i > 0);
  i = 50, n /= 1 - 0.162388 * a;
  do {
    var c = (c = e * e) * c;
    e -= o = (e * (0.87 - 952426e-9 * c) - n) / (0.87 - 476213e-8 * c);
  } while (L(o) > I && --i > 0);
  return [e, r];
};
function zd() {
  return C(ca).scale(131.747);
}
var N0 = Ur(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
function Td() {
  return C(N0).scale(131.087);
}
function I0(n) {
  var t = n(q, 0)[0] - n(-q, 0)[0];
  function e(r, i) {
    var o = r > 0 ? -0.5 : 0.5, a = n(r + o * x, i);
    return a[0] -= o * t, a;
  }
  return n.invert && (e.invert = function(r, i) {
    var o = r > 0 ? -0.5 : 0.5, a = n.invert(r + o * t, i), c = a[0] - o * x;
    return c < -x ? c += 2 * x : c > x && (c -= 2 * x), a[0] = c, a;
  }), e;
}
function Br(n, t) {
  var e = B(n), r = B(t), i = k(t), o = k(n) * i, a = b(n) * i, c = b(r * t);
  n = L(Q(a, c)), t = j(o), L(n - q) > I && (n %= q);
  var u = Nd(n > x / 4 ? q - n : n, t);
  return n > x / 4 && (c = u[0], u[0] = -u[1], u[1] = -c), u[0] *= e, u[1] *= -r, u;
}
Br.invert = function(n, t) {
  L(n) > 1 && (n = B(n) * 2 - n), L(t) > 1 && (t = B(t) * 2 - t);
  var e = B(n), r = B(t), i = -e * n, o = -r * t, a = o / i < 1, c = Id(a ? o : i, a ? i : o), u = c[0], l = c[1], s = k(l);
  return a && (u = -q - u), [e * (Q(b(u) * s, -b(l)) + x), r * j(k(u) * s)];
};
function Nd(n, t) {
  if (t === q) return [0, 0];
  var e = b(t), r = e * e, i = r * r, o = 1 + i, a = 1 + 3 * i, c = 1 - i, u = j(1 / R(o)), l = c + r * o * u, s = (1 - e) / l, f = R(s), h = s * o, g = R(h), d = f * c, p, w;
  if (n === 0) return [0, -(d + r * g)];
  var P = k(t), E = 1 / P, m = 2 * e * P, S = (-3 * r + u * a) * m, A = (-l * P - (1 - e) * S) / (l * l), v = 0.5 * A / f, M = c * v - 2 * r * f * m, N = r * o * A + s * a * m, D = -E * m, G = -E * N, T = -2 * E * M, $ = 4 * n / x, _;
  if (n > 0.222 * x || t < x / 4 && n > 0.175 * x) {
    if (p = (d + r * R(h * (1 + i) - d * d)) / (1 + i), n > x / 4) return [p, p];
    var F = p, z = 0.5 * p;
    p = 0.5 * (z + F), w = 50;
    do {
      var W = R(h - p * p), J = p * (T + D * W) + G * j(p / g) - $;
      if (!J) break;
      J < 0 ? z = p : F = p, p = 0.5 * (z + F);
    } while (L(F - z) > I && --w > 0);
  } else {
    p = I, w = 25;
    do {
      var en = p * p, rn = R(h - en), an = T + D * rn, dn = p * an + G * j(p / g) - $, Sn = an + (G - D * en) / rn;
      p -= _ = rn ? dn / Sn : 0;
    } while (L(_) > I && --w > 0);
  }
  return [p, -d - r * R(h - p * p)];
}
function Id(n, t) {
  for (var e = 0, r = 1, i = 0.5, o = 50; ; ) {
    var a = i * i, c = R(i), u = j(1 / R(1 + a)), l = 1 - a + i * (1 + a) * u, s = (1 - c) / l, f = R(s), h = s * (1 + a), g = f * (1 - a), d = h - n * n, p = R(d), w = t + g + i * p;
    if (L(r - e) < Lt || --o === 0 || w === 0) break;
    w > 0 ? e = i : r = i, i = 0.5 * (e + r);
  }
  if (!o) return null;
  var P = j(c), E = k(P), m = 1 / E, S = 2 * c * E, A = (-3 * i + u * (1 + 3 * a)) * S, v = (-l * E - (1 - c) * A) / (l * l), M = 0.5 * v / f, N = (1 - a) * M - 2 * i * f * S, D = -2 * m * N, G = -m * S, T = -m * (i * (1 + a) * v + s * (1 + 3 * a) * S);
  return [x / 4 * (n * (D + G * p) + T * j(n / R(h))), P];
}
function $d() {
  return C(I0(Br)).scale(239.75);
}
function Dd(n, t, e) {
  var r, i, o;
  return n ? (r = Di(n, e), t ? (i = Di(t, 1 - e), o = i[1] * i[1] + e * r[0] * r[0] * i[0] * i[0], [
    [r[0] * i[2] / o, r[1] * r[2] * i[0] * i[1] / o],
    [r[1] * i[1] / o, -r[0] * r[2] * i[0] * i[2] / o],
    [r[2] * i[1] * i[2] / o, -e * r[0] * r[1] * i[0] / o]
  ]) : [[r[0], 0], [r[1], 0], [r[2], 0]]) : (i = Di(t, 1 - e), [
    [0, i[0] / i[1]],
    [1 / i[1], 0],
    [i[2] / i[1], 0]
  ]);
}
function Di(n, t) {
  var e, r, i, o, a;
  if (t < I)
    return o = b(n), r = k(n), e = t * (n - o * r) / 4, [
      o - e * r,
      r + e * o,
      1 - t * o * o / 2,
      n - e
    ];
  if (t >= 1 - I)
    return e = (1 - t) / 4, r = h0(n), o = Wg(n), i = 1 / r, a = r * Uo(n), [
      o + e * (a - n) / (r * r),
      i - e * o * i * (a - n),
      i + e * o * i * (a + n),
      2 * un(Kn(n)) - q + e * (a - n) / r
    ];
  var c = [1, 0, 0, 0, 0, 0, 0, 0, 0], u = [R(t), 0, 0, 0, 0, 0, 0, 0, 0], l = 0;
  for (r = R(1 - t), a = 1; L(u[l] / c[l]) > I && l < 8; )
    e = c[l++], u[l] = (e - r) / 2, c[l] = (e + r) / 2, r = R(e * r), a *= 2;
  i = a * c[l] * n;
  do
    o = u[l] * b(r = i) / c[l], i = (j(o) + i) / 2;
  while (--l);
  return [b(i), o = k(i), o / k(i - r), i];
}
function qd(n, t, e) {
  var r = L(n), i = L(t), o = Uo(i);
  if (r) {
    var a = 1 / b(r), c = 1 / (X(r) * X(r)), u = -(c + e * (o * o * a * a) - 1 + e), l = (e - 1) * c, s = (-u + R(u * u - 4 * l)) / 2;
    return [
      ae(un(1 / R(s)), e) * B(n),
      ae(un(R((s / c - 1) / e)), 1 - e) * B(t)
    ];
  }
  return [
    0,
    ae(un(o), 1 - e) * B(t)
  ];
}
function ae(n, t) {
  if (!t) return n;
  if (t === 1) return hn(X(n / 2 + Nn));
  for (var e = 1, r = R(1 - t), i = R(t), o = 0; L(i) > I; o++) {
    if (n % x) {
      var a = un(r * X(n) / e);
      a < 0 && (a += x), n += a + ~~(n / x) * x;
    } else n += n;
    i = (e + r) / 2, r = R(e * r), i = ((e = i) - r) / 2;
  }
  return n / (Me(2, o) * e);
}
function Xr(n, t) {
  var e = (tn - 1) / (tn + 1), r = R(1 - e * e), i = ae(q, r * r), o = -1, a = hn(X(x / 4 + L(t) / 2)), c = Kn(o * a) / R(e), u = _d(c * k(o * n), c * b(o * n)), l = qd(u[0], u[1], r * r);
  return [-l[1], (t >= 0 ? 1 : -1) * (0.5 * i - l[0])];
}
function _d(n, t) {
  var e = n * n, r = t + 1, i = 1 - e - t * t;
  return [
    0.5 * ((n >= 0 ? q : -q) - Q(i, 2 * n)),
    -0.25 * hn(i * i + 4 * e) + 0.5 * hn(r * r + e)
  ];
}
function Fd(n, t) {
  var e = t[0] * t[0] + t[1] * t[1];
  return [
    (n[0] * t[0] + n[1] * t[1]) / e,
    (n[1] * t[0] - n[0] * t[1]) / e
  ];
}
Xr.invert = function(n, t) {
  var e = (tn - 1) / (tn + 1), r = R(1 - e * e), i = ae(q, r * r), o = -1, a = Dd(0.5 * i - t, -n, r * r), c = Fd(a[0], a[1]), u = Q(c[1], c[0]) / o;
  return [
    u,
    2 * un(Kn(0.5 / o * hn(e * c[0] * c[0] + e * c[1] * c[1]))) - q
  ];
};
function Cd() {
  return C(I0(Xr)).scale(151.496);
}
function $0(n) {
  var t = b(n), e = k(n), r = fl(n);
  r.invert = fl(-n);
  function i(o, a) {
    var c = r(o, a);
    o = c[0], a = c[1];
    var u = b(a), l = k(a), s = k(o), f = pn(t * u + e * l * s), h = b(f), g = L(h) > I ? f / h : 1;
    return [
      g * e * b(o),
      (L(o) > q ? g : -g) * (t * l - e * u * s)
    ];
  }
  return i.invert = function(o, a) {
    var c = R(o * o + a * a), u = -b(c), l = k(c), s = c * l, f = -a * u, h = c * t, g = R(s * s + f * f - h * h), d = Q(s * h + f * g, f * h - s * g), p = (c > q ? -1 : 1) * Q(o * u, c * k(d) * l + a * b(d) * u);
    return r.invert(p, d);
  }, i;
}
function fl(n) {
  var t = b(n), e = k(n);
  return function(r, i) {
    var o = k(i), a = k(r) * o, c = b(r) * o, u = b(i);
    return [
      Q(c, a * e - u * t),
      j(u * e + a * t)
    ];
  };
}
function Od() {
  var n = 0, t = gn($0), e = t(n), r = e.rotate, i = e.stream, o = he();
  return e.parallel = function(a) {
    if (!arguments.length) return n * K;
    var c = e.rotate();
    return t(n = a * Y).rotate(c);
  }, e.rotate = function(a) {
    return arguments.length ? (r.call(e, [a[0], a[1] - n * K]), o.center([-a[0], -a[1]]), e) : (a = r.call(e), a[1] += n * K, a);
  }, e.stream = function(a) {
    return a = i(a), a.sphere = function() {
      a.polygonStart();
      var c = 0.01, u = o.radius(90 - c)().coordinates[0], l = u.length - 1, s = -1, f;
      for (a.lineStart(); ++s < l; ) a.point((f = u[s])[0], f[1]);
      for (a.lineEnd(), u = o.radius(90 + c)().coordinates[0], l = u.length - 1, a.lineStart(); --s >= 0; ) a.point((f = u[s])[0], f[1]);
      a.lineEnd(), a.polygonEnd();
    }, a;
  }, e.scale(79.4187).parallel(45).clipAngle(180 - 1e-3);
}
var Gd = 3, la = j(1 - 1 / Gd) * K, qi = Qo(0);
function D0(n) {
  var t = la * Y, e = Xn(x, t)[0] - Xn(-x, t)[0], r = qi(0, t)[1], i = Xn(0, t)[1], o = On - i, a = Gn / n, c = 4 / Gn, u = r + o * o * 4 / Gn;
  function l(s, f) {
    var h, g = L(f);
    if (g > t) {
      var d = En(n - 1, ot(0, Gt((s + x) / a)));
      s += x * (n - 1) / n - d * a, h = Xn(s, g), h[0] = h[0] * Gn / e - Gn * (n - 1) / (2 * n) + d * Gn / n, h[1] = r + (h[1] - i) * 4 * o / Gn, f < 0 && (h[1] = -h[1]);
    } else
      h = qi(s, f);
    return h[0] *= c, h[1] /= u, h;
  }
  return l.invert = function(s, f) {
    s /= c, f *= u;
    var h = L(f);
    if (h > r) {
      var g = En(n - 1, ot(0, Gt((s + x) / a)));
      s = (s + x * (n - 1) / n - g * a) * e / Gn;
      var d = Xn.invert(s, 0.25 * (h - r) * Gn / o + i);
      return d[0] -= x * (n - 1) / n - g * a, f < 0 && (d[1] = -d[1]), d;
    }
    return qi.invert(s, f);
  }, l;
}
function Hd(n, t) {
  return [n, t & 1 ? 90 - I : la];
}
function jd(n, t) {
  return [n, t & 1 ? -90 + I : -la];
}
function Wd(n) {
  return [n[0] * (1 - I), n[1]];
}
function Vd(n) {
  var t = [].concat(
    dt(-180, 180 + n / 2, n).map(Hd),
    dt(180, -180 - n / 2, -n).map(jd)
  );
  return {
    type: "Polygon",
    coordinates: [n === 180 ? t.map(Wd) : t]
  };
}
function Ud() {
  var n = 4, t = gn(D0), e = t(n), r = e.stream;
  return e.lobes = function(i) {
    return arguments.length ? t(n = +i) : n;
  }, e.stream = function(i) {
    var o = e.rotate(), a = r(i), c = (e.rotate([0, 0]), r(i));
    return e.rotate(o), a.sphere = function() {
      Tn(Vd(180 / n), c);
    }, a;
  }, e.scale(239.75);
}
function q0(n) {
  var t = 1 + n, e = b(1 / t), r = j(e), i = 2 * R(x / (o = x + 4 * r * t)), o, a = 0.5 * i * (t + R(n * (2 + n))), c = n * n, u = t * t;
  function l(s, f) {
    var h = 1 - b(f), g, d;
    if (h && h < 2) {
      var p = q - f, w = 25, P;
      do {
        var E = b(p), m = k(p), S = r + Q(E, t - m), A = 1 + u - 2 * t * m;
        p -= P = (p - c * r - t * E + A * S - 0.5 * h * o) / (2 * t * E * S);
      } while (L(P) > Lt && --w > 0);
      g = i * R(A), d = s * S / x;
    } else
      g = i * (n + h), d = s * r / x;
    return [
      g * b(d),
      a - g * k(d)
    ];
  }
  return l.invert = function(s, f) {
    var h = s * s + (f -= a) * f, g = (1 + u - h / (i * i)) / (2 * t), d = pn(g), p = b(d), w = r + Q(p, t - g);
    return [
      j(s / R(h)) * x / w,
      j(1 - 2 * (d - c * r - t * p + (1 + u - 2 * t * g) * w) / o)
    ];
  }, l;
}
function Bd() {
  var n = 1, t = gn(q0), e = t(n);
  return e.ratio = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(167.774).center([0, 18.67]);
}
var Yr = 0.7109889596207567, Ht = 0.0528035274542;
function Zr(n, t) {
  return t > -Yr ? (n = yt(n, t), n[1] += Ht, n) : lt(n, t);
}
Zr.invert = function(n, t) {
  return t > -Yr ? yt.invert(n, t - Ht) : lt.invert(n, t);
};
function Xd() {
  return C(Zr).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
function Qr(n, t) {
  return L(t) > Yr ? (n = yt(n, t), n[1] -= t > 0 ? Ht : -Ht, n) : lt(n, t);
}
Qr.invert = function(n, t) {
  return L(t) > Yr ? yt.invert(n, t + (t > 0 ? Ht : -Ht)) : lt.invert(n, t);
};
function Yd() {
  return C(Qr).scale(152.63);
}
function _0(n, t, e, r) {
  var i = R(
    4 * x / (2 * e + (1 + n - t / 2) * b(2 * e) + (n + t) / 2 * b(4 * e) + t / 2 * b(6 * e))
  ), o = R(
    r * b(e) * R((1 + n * k(2 * e) + t * k(4 * e)) / (1 + n + t))
  ), a = e * u(1);
  function c(f) {
    return R(1 + n * k(2 * f) + t * k(4 * f));
  }
  function u(f) {
    var h = f * e;
    return (2 * h + (1 + n - t / 2) * b(2 * h) + (n + t) / 2 * b(4 * h) + t / 2 * b(6 * h)) / e;
  }
  function l(f) {
    return c(f) * b(f);
  }
  var s = function(f, h) {
    var g = e * Tr(u, a * b(h) / e, h / x);
    isNaN(g) && (g = e * B(h));
    var d = i * c(g);
    return [d * o * f / x * k(g), d / o * b(g)];
  };
  return s.invert = function(f, h) {
    var g = Tr(l, h * o / i);
    return [
      f * x / (k(g) * i * o * c(g)),
      j(e * u(g / e) / a)
    ];
  }, e === 0 && (i = R(r / x), s = function(f, h) {
    return [f * i, b(h) / i];
  }, s.invert = function(f, h) {
    return [f / i, j(h * i)];
  }), s;
}
function Zd() {
  var n = 1, t = 0, e = 45 * Y, r = 2, i = gn(_0), o = i(n, t, e, r);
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
function mo(n, t, e, r, i, o, a, c, u, l, s) {
  if (s.nanEncountered)
    return NaN;
  var f, h, g, d, p, w, P, E, m, S;
  if (f = e - t, h = n(t + f * 0.25), g = n(e - f * 0.25), isNaN(h)) {
    s.nanEncountered = !0;
    return;
  }
  if (isNaN(g)) {
    s.nanEncountered = !0;
    return;
  }
  return d = f * (r + 4 * h + i) / 12, p = f * (i + 4 * g + o) / 12, w = d + p, S = (w - a) / 15, l > u ? (s.maxDepthCount++, w + S) : Math.abs(S) < c ? w + S : (P = t + f * 0.5, E = mo(n, t, P, r, h, i, d, c * 0.5, u, l + 1, s), isNaN(E) ? (s.nanEncountered = !0, NaN) : (m = mo(n, P, e, i, g, o, p, c * 0.5, u, l + 1, s), isNaN(m) ? (s.nanEncountered = !0, NaN) : E + m));
}
function Qd(n, t, e, r, i) {
  var o = {
    maxDepthCount: 0,
    nanEncountered: !1
  };
  i === void 0 && (i = 20);
  var a = n(t), c = n(0.5 * (t + e)), u = n(e), l = (a + 4 * c + u) * (e - t) / 6, s = mo(n, t, e, a, c, u, l, r, i, 1, o);
  return s;
}
function F0(n, t, e) {
  function r(g) {
    return n + (1 - n) * Me(1 - Me(g, t), 1 / t);
  }
  function i(g) {
    return Qd(r, 0, g, 1e-4);
  }
  for (var o = 1 / i(1), a = 1e3, c = (1 + 1e-8) * o, u = [], l = 0; l <= a; l++)
    u.push(i(l / a) * c);
  function s(g) {
    var d = 0, p = a, w = a >> 1;
    do
      u[w] > g ? p = w : d = w, w = d + p >> 1;
    while (w > d);
    var P = u[w + 1] - u[w];
    return P && (P = (g - u[w + 1]) / P), (w + 1 + P) / a;
  }
  var f = 2 * s(1) / x * o / e, h = function(g, d) {
    var p = s(L(b(d))), w = r(p) * g;
    return p /= f, [w, d >= 0 ? p : -p];
  };
  return h.invert = function(g, d) {
    var p;
    return d *= f, L(d) < 1 && (p = B(d) * j(i(L(d)) * o)), [g / r(L(d)), p];
  }, h;
}
function Jd() {
  var n = 0, t = 2.5, e = 1.183136, r = gn(F0), i = r(n, t, e);
  return i.alpha = function(o) {
    return arguments.length ? r(n = +o, t, e) : n;
  }, i.k = function(o) {
    return arguments.length ? r(n, t = +o, e) : t;
  }, i.gamma = function(o) {
    return arguments.length ? r(n, t, e = +o) : e;
  }, i.scale(152.63);
}
function Kd(n, t) {
  return L(n[0] - t[0]) < I && L(n[1] - t[1]) < I;
}
function hl(n, t) {
  for (var e = -1, r = n.length, i = n[0], o, a, c, u = []; ++e < r; ) {
    o = n[e], a = (o[0] - i[0]) / t, c = (o[1] - i[1]) / t;
    for (var l = 0; l < t; ++l) u.push([i[0] + l * a, i[1] + l * c]);
    i = o;
  }
  return u.push(o), u;
}
function n3(n) {
  var t = [], e, r, i, o, a, c, u, l = n[0].length;
  for (u = 0; u < l; ++u)
    e = n[0][u], r = e[0][0], i = e[0][1], o = e[1][1], a = e[2][0], c = e[2][1], t.push(hl([
      [r + I, i + I],
      [r + I, o - I],
      [a - I, o - I],
      [a - I, c + I]
    ], 30));
  for (u = n[1].length - 1; u >= 0; --u)
    e = n[1][u], r = e[0][0], i = e[0][1], o = e[1][1], a = e[2][0], c = e[2][1], t.push(hl([
      [a - I, c - I],
      [a - I, o + I],
      [r + I, o + I],
      [r + I, i - I]
    ], 30));
  return {
    type: "Polygon",
    coordinates: [xo(t)]
  };
}
function Mt(n, t, e) {
  var r, i;
  function o(u, l) {
    for (var s = l < 0 ? -1 : 1, f = t[+(l < 0)], h = 0, g = f.length - 1; h < g && u > f[h][2][0]; ++h) ;
    var d = n(u - f[h][1][0], l);
    return d[0] += n(f[h][1][0], s * l > s * f[h][0][1] ? f[h][0][1] : l)[0], d;
  }
  e ? o.invert = e(o) : n.invert && (o.invert = function(u, l) {
    for (var s = i[+(l < 0)], f = t[+(l < 0)], h = 0, g = s.length; h < g; ++h) {
      var d = s[h];
      if (d[0][0] <= u && u < d[1][0] && d[0][1] <= l && l < d[1][1]) {
        var p = n.invert(u - n(f[h][1][0], 0)[0], l);
        return p[0] += f[h][1][0], Kd(o(p[0], p[1]), [u, l]) ? p : null;
      }
    }
  });
  var a = C(o), c = a.stream;
  return a.stream = function(u) {
    var l = a.rotate(), s = c(u), f = (a.rotate([0, 0]), c(u));
    return a.rotate(l), s.sphere = function() {
      Tn(r, f);
    }, s;
  }, a.lobes = function(u) {
    return arguments.length ? (r = n3(u), t = u.map(function(l) {
      return l.map(function(s) {
        return [
          [s[0][0] * Y, s[0][1] * Y],
          [s[1][0] * Y, s[1][1] * Y],
          [s[2][0] * Y, s[2][1] * Y]
        ];
      });
    }), i = t.map(function(l) {
      return l.map(function(s) {
        var f = n(s[0][0], s[0][1])[0], h = n(s[2][0], s[2][1])[0], g = n(s[1][0], s[0][1])[1], d = n(s[1][0], s[1][1])[1], p;
        return g > d && (p = g, g = d, d = p), [[f, g], [h, d]];
      });
    }), a) : t.map(function(l) {
      return l.map(function(s) {
        return [
          [s[0][0] * K, s[0][1] * K],
          [s[1][0] * K, s[1][1] * K],
          [s[2][0] * K, s[2][1] * K]
        ];
      });
    });
  }, t != null && a.lobes(t), a;
}
var t3 = [[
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
function e3() {
  return Mt(Vr, t3).scale(160.857);
}
var r3 = [[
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
function i3() {
  return Mt(Qr, r3).scale(152.63);
}
var o3 = [[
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
function a3() {
  return Mt(yt, o3).scale(169.529);
}
var c3 = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function l3() {
  return Mt(yt, c3).scale(169.529).rotate([20, 0]);
}
var u3 = [[
  // northern hemisphere
  [[-180, 35], [-30, 90], [0, 35]],
  [[0, 35], [30, 90], [180, 35]]
], [
  // southern hemisphere
  [[-180, -10], [-102, -90], [-65, -10]],
  [[-65, -10], [5, -90], [77, -10]],
  [[77, -10], [103, -90], [180, -10]]
]];
function s3() {
  return Mt(Zr, u3, Xo).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
var f3 = [[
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
function h3() {
  return Mt(lt, f3).scale(152.63).rotate([-20, 0]);
}
function ua(n, t) {
  return [3 / Gn * n * R(x * x / 3 - t * t), t];
}
ua.invert = function(n, t) {
  return [Gn / 3 * n / R(x * x / 3 - t * t), t];
};
function g3() {
  return C(ua).scale(158.837);
}
function C0(n) {
  function t(e, r) {
    if (L(L(r) - q) < I) return [0, r < 0 ? -2 : 2];
    var i = b(r), o = Me((1 + i) / (1 - i), n / 2), a = 0.5 * (o + 1 / o) + k(e *= n);
    return [
      2 * b(e) / a,
      (o - 1 / o) / a
    ];
  }
  return t.invert = function(e, r) {
    var i = L(r);
    if (L(i - 2) < I) return e ? null : [0, B(r) * q];
    if (i > 2) return null;
    e /= 2, r /= 2;
    var o = e * e, a = r * r, c = 2 * r / (1 + o + a);
    return c = Me((1 + c) / (1 - c), 1 / n), [
      Q(2 * e, 1 - o - a) / n,
      j((c - 1) / (c + 1))
    ];
  }, t;
}
function d3() {
  var n = 0.5, t = gn(C0), e = t(n);
  return e.spacing = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(124.75);
}
var _i = x / tn;
function sa(n, t) {
  return [
    n * (1 + R(k(t))) / 2,
    t / (k(t / 2) * k(n / 6))
  ];
}
sa.invert = function(n, t) {
  var e = L(n), r = L(t), i = I, o = q;
  r < _i ? o *= r / _i : i += 6 * pn(_i / r);
  for (var a = 0; a < 25; a++) {
    var c = b(o), u = R(k(o)), l = b(o / 2), s = k(o / 2), f = b(i / 6), h = k(i / 6), g = 0.5 * i * (1 + u) - e, d = o / (s * h) - r, p = u ? -0.25 * i * c / u : 0, w = 0.5 * (1 + u), P = (1 + 0.5 * o * l / s) / (s * h), E = o / s * (f / 6) / (h * h), m = p * E - P * w, S = (g * E - d * w) / m, A = (d * p - g * P) / m;
    if (o -= S, i -= A, L(S) < I && L(A) < I) break;
  }
  return [n < 0 ? -i : i, t < 0 ? -o : o];
};
function p3() {
  return C(sa).scale(97.2672);
}
function fa(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)),
    t * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))
  ];
}
fa.invert = function(n, t) {
  var e = B(n) * x, r = t / 2, i = 50;
  do {
    var o = e * e, a = r * r, c = e * r, u = e * (0.975534 + a * (-0.119161 + o * -0.0143059 + a * -0.0547009)) - n, l = r * (1.00384 + o * (0.0802894 + a * -0.02855 + o * 199025e-9) + a * (0.0998909 + a * -0.0491032)) - t, s = 0.975534 - a * (0.119161 + 3 * o * 0.0143059 + a * 0.0547009), f = -c * (2 * 0.119161 + 4 * 0.0547009 * a + 2 * 0.0143059 * o), h = c * (2 * 0.0802894 + 4 * 199025e-9 * o + 2 * -0.02855 * a), g = 1.00384 + o * (0.0802894 + 199025e-9 * o) + a * (3 * (0.0998909 - 0.02855 * o) - 5 * 0.0491032 * a), d = f * h - g * s, p = (l * f - u * g) / d, w = (u * h - l * s) / d;
    e -= p, r -= w;
  } while ((L(p) > I || L(w) > I) && --i > 0);
  return i && [e, r];
};
function v3() {
  return C(fa).scale(139.98);
}
function ha(n, t) {
  return [
    b(n) / k(t),
    X(t) * k(n)
  ];
}
ha.invert = function(n, t) {
  var e = n * n, r = t * t, i = r + 1, o = e + i, a = n ? qn * R((o - R(o * o - 4 * e)) / e) : 1 / R(i);
  return [
    j(n * a),
    B(t) * pn(a)
  ];
};
function w3() {
  return C(ha).scale(144.049).clipAngle(90 - 1e-3);
}
function O0(n) {
  var t = k(n), e = X(Nn + n / 2);
  function r(i, o) {
    var a = o - n, c = L(a) < I ? i * t : L(c = Nn + o / 2) < I || L(L(c) - q) < I ? 0 : i * a / hn(X(c) / e);
    return [c, a];
  }
  return r.invert = function(i, o) {
    var a, c = o + n;
    return [
      L(o) < I ? i / t : L(a = Nn + c / 2) < I || L(L(a) - q) < I ? 0 : i * hn(X(a) / e) / o,
      c
    ];
  }, r;
}
function y3() {
  return Vt(O0).parallel(40).scale(158.837);
}
function ga(n, t) {
  return [n, 1.25 * hn(X(Nn + 0.4 * t))];
}
ga.invert = function(n, t) {
  return [n, 2.5 * un(Kn(0.8 * t)) - 0.625 * x];
};
function M3() {
  return C(ga).scale(108.318);
}
function G0(n) {
  var t = n.length - 1;
  function e(r, i) {
    for (var o = k(i), a = 2 / (1 + o * k(r)), c = a * o * b(r), u = a * b(i), l = t, s = n[l], f = s[0], h = s[1], g; --l >= 0; )
      s = n[l], f = s[0] + c * (g = f) - u * h, h = s[1] + c * h + u * g;
    return f = c * (g = f) - u * h, h = c * h + u * g, [f, h];
  }
  return e.invert = function(r, i) {
    var o = 20, a = r, c = i;
    do {
      for (var u = t, l = n[u], s = l[0], f = l[1], h = 0, g = 0, d; --u >= 0; )
        l = n[u], h = s + a * (d = h) - c * g, g = f + a * g + c * d, s = l[0] + a * (d = s) - c * f, f = l[1] + a * f + c * d;
      h = s + a * (d = h) - c * g, g = f + a * g + c * d, s = a * (d = s) - c * f - r, f = a * f + c * d - i;
      var p = h * h + g * g, w, P;
      a -= w = (s * h + f * g) / p, c -= P = (f * h - s * g) / p;
    } while (L(w) + L(P) > I * I && --o > 0);
    if (o) {
      var E = R(a * a + c * c), m = 2 * un(E * 0.5), S = b(m);
      return [Q(a * S, E * k(m)), E ? j(c * S / E) : 0];
    }
  }, e;
}
var m3 = [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]], S3 = [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]], b3 = [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]], k3 = [[0.9245, 0], [0, 0], [0.01943, 0]], P3 = [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]];
function x3() {
  return Ut(m3, [152, -64]).scale(1400).center([-160.908, 62.4864]).clipAngle(30).angle(7.8);
}
function E3() {
  return Ut(S3, [95, -38]).scale(1e3).clipAngle(55).center([-96.5563, 38.8675]);
}
function R3() {
  return Ut(b3, [120, -45]).scale(359.513).clipAngle(55).center([-117.474, 53.0628]);
}
function A3() {
  return Ut(k3, [-20, -18]).scale(209.091).center([20, 16.7214]).clipAngle(82);
}
function L3() {
  return Ut(P3, [165, 10]).scale(250).clipAngle(130).center([-165, -10]);
}
function Ut(n, t) {
  var e = C(G0(n)).rotate(t).clipAngle(90), r = Ft(t), i = e.center;
  return delete e.rotate, e.center = function(o) {
    return arguments.length ? i(r(o)) : r.invert(i());
  }, e;
}
var qr = R(6), _r = R(7);
function da(n, t) {
  var e = j(7 * b(t) / (3 * qr));
  return [
    qr * n * (2 * k(2 * e / 3) - 1) / _r,
    9 * b(e / 3) / _r
  ];
}
da.invert = function(n, t) {
  var e = 3 * j(t * _r / 9);
  return [
    n * _r / (qr * (2 * k(2 * e / 3) - 1)),
    j(b(e) * 3 * qr / 7)
  ];
};
function z3() {
  return C(da).scale(164.859);
}
function pa(n, t) {
  for (var e = (1 + qn) * b(t), r = t, i = 0, o; i < 25 && (r -= o = (b(r / 2) + b(r) - e) / (0.5 * k(r / 2) + k(r)), !(L(o) < I)); i++)
    ;
  return [
    n * (1 + 2 * k(r) / k(r / 2)) / (3 * tn),
    2 * R(3) * b(r / 2) / R(2 + tn)
  ];
}
pa.invert = function(n, t) {
  var e = t * R(2 + tn) / (2 * R(3)), r = 2 * j(e);
  return [
    3 * tn * n / (1 + 2 * k(r) / k(r / 2)),
    j((e + b(r)) / (1 + qn))
  ];
};
function T3() {
  return C(pa).scale(188.209);
}
function va(n, t) {
  for (var e = R(6 / (4 + x)), r = (1 + x / 4) * b(t), i = t / 2, o = 0, a; o < 25 && (i -= a = (i / 2 + b(i) - r) / (0.5 + k(i)), !(L(a) < I)); o++)
    ;
  return [
    e * (0.5 + k(i)) * n / 1.5,
    e * i
  ];
}
va.invert = function(n, t) {
  var e = R(6 / (4 + x)), r = t / e;
  return L(L(r) - q) < I && (r = r < 0 ? -q : q), [
    1.5 * n / (e * (0.5 + k(r))),
    j((r / 2 + b(r)) / (1 + x / 4))
  ];
};
function N3() {
  return C(va).scale(166.518);
}
function wa(n, t) {
  var e = t * t, r = e * e, i = e * r;
  return [
    n * (0.84719 - 0.13063 * e + i * i * (-0.04515 + 0.05494 * e - 0.02326 * r + 331e-5 * i)),
    t * (1.01183 + r * r * (-0.02625 + 0.01926 * e - 396e-5 * r))
  ];
}
wa.invert = function(n, t) {
  var e = t, r = 25, i, o, a, c;
  do
    o = e * e, a = o * o, e -= i = (e * (1.01183 + a * a * (-0.02625 + 0.01926 * o - 396e-5 * a)) - t) / (1.01183 + a * a * (9 * -0.02625 + 11 * 0.01926 * o + 13 * -396e-5 * a));
  while (L(i) > Lt && --r > 0);
  return o = e * e, a = o * o, c = o * a, [
    n / (0.84719 - 0.13063 * o + c * c * (-0.04515 + 0.05494 * o - 0.02326 * a + 331e-5 * c)),
    e
  ];
};
function I3() {
  return C(wa).scale(175.295);
}
function ya(n, t) {
  return [
    n * (1 + k(t)) / 2,
    2 * (t - X(t / 2))
  ];
}
ya.invert = function(n, t) {
  for (var e = t / 2, r = 0, i = 1 / 0; r < 10 && L(i) > I; ++r) {
    var o = k(t / 2);
    t -= i = (t - X(t / 2) - e) / (1 - 0.5 / (o * o));
  }
  return [
    2 * n / (1 + k(t)),
    t
  ];
};
function $3() {
  return C(ya).scale(152.63);
}
var D3 = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function q3() {
  return Mt(Wr(1 / 0), D3).rotate([20, 0]).scale(152.63);
}
function Ma(n, t) {
  var e = b(t), r = k(t), i = B(n);
  if (n === 0 || L(t) === q) return [0, t];
  if (t === 0) return [n, 0];
  if (L(n) === q) return [n * r, q * e];
  var o = x / (2 * n) - 2 * n / x, a = 2 * t / x, c = (1 - a * a) / (e - a), u = o * o, l = c * c, s = 1 + u / l, f = 1 + l / u, h = (o * e / c - o / 2) / s, g = (l * e / u + c / 2) / f, d = h * h + r * r / s, p = g * g - (l * e * e / u + c * e - 1) / f;
  return [
    q * (h + R(d) * i),
    q * (g + R(p < 0 ? 0 : p) * B(-t * o) * i)
  ];
}
Ma.invert = function(n, t) {
  n /= q, t /= q;
  var e = n * n, r = t * t, i = e + r, o = x * x;
  return [
    n ? (i - 1 + R((1 - i) * (1 - i) + 4 * e)) / (2 * n) * q : 0,
    Tr(function(a) {
      return i * (x * b(a) - 2 * a) * x + 4 * a * a * (t - b(a)) + 2 * x * a - o * t;
    }, 0)
  ];
};
function _3() {
  return C(Ma).scale(127.267);
}
var ma = 1.0148, Sa = 0.23185, ba = -0.14499, ka = 0.02406, F3 = ma, C3 = 5 * Sa, O3 = 7 * ba, G3 = 9 * ka, Oe = 1.790857183;
function Pa(n, t) {
  var e = t * t;
  return [
    n,
    t * (ma + e * e * (Sa + e * (ba + ka * e)))
  ];
}
Pa.invert = function(n, t) {
  t > Oe ? t = Oe : t < -Oe && (t = -Oe);
  var e = t, r;
  do {
    var i = e * e;
    e -= r = (e * (ma + i * i * (Sa + i * (ba + ka * i))) - t) / (F3 + i * i * (C3 + i * (O3 + G3 * i)));
  } while (L(r) > I);
  return [n, e];
};
function H3() {
  return C(Pa).scale(139.319);
}
function xa(n, t) {
  if (L(t) < I) return [n, 0];
  var e = X(t), r = n * b(t);
  return [
    b(r) / e,
    t + (1 - k(r)) / e
  ];
}
xa.invert = function(n, t) {
  if (L(t) < I) return [n, 0];
  var e = n * n + t * t, r = t * 0.5, i = 10, o;
  do {
    var a = X(r), c = 1 / k(r), u = e - 2 * t * r + r * r;
    r -= o = (a * u + 2 * (r - t)) / (2 + u * c * c + 2 * (r - t) * a);
  } while (L(o) > I && --i > 0);
  return a = X(r), [
    (L(t) < L(r + 1 / a) ? j(n * a) : B(t) * B(n) * (pn(L(n * a)) + q)) / b(r),
    r
  ];
};
function j3() {
  return C(xa).scale(103.74);
}
function W3(n, t) {
  var e = gl(n[1], n[0]), r = gl(t[1], t[0]), i = U3(e, r), o = dl(e) / dl(r);
  return Ve([
    1,
    0,
    n[0][0],
    0,
    1,
    n[0][1]
  ], Ve([
    o,
    0,
    0,
    0,
    o,
    0
  ], Ve([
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
function V3(n) {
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
function Ve(n, t) {
  return [
    n[0] * t[0] + n[1] * t[3],
    n[0] * t[1] + n[1] * t[4],
    n[0] * t[2] + n[1] * t[5] + n[2],
    n[3] * t[0] + n[4] * t[3],
    n[3] * t[1] + n[4] * t[4],
    n[3] * t[2] + n[4] * t[5] + n[5]
  ];
}
function gl(n, t) {
  return [n[0] - t[0], n[1] - t[1]];
}
function dl(n) {
  return R(n[0] * n[0] + n[1] * n[1]);
}
function U3(n, t) {
  return Q(n[0] * t[1] - n[1] * t[0], n[0] * t[0] + n[1] * t[1]);
}
function Jr(n, t) {
  e(n, { transform: null });
  function e(u, l) {
    if (u.edges = X3(u.face), l.face) {
      var s = u.shared = B3(u.face, l.face), f = W3(s.map(l.project), s.map(u.project));
      u.transform = l.transform ? Ve(l.transform, f) : f;
      for (var h = l.edges, g = 0, d = h.length; g < d; ++g)
        ft(s[0], h[g][1]) && ft(s[1], h[g][0]) && (h[g] = u), ft(s[0], h[g][0]) && ft(s[1], h[g][1]) && (h[g] = u);
      for (h = u.edges, g = 0, d = h.length; g < d; ++g)
        ft(s[0], h[g][0]) && ft(s[1], h[g][1]) && (h[g] = l), ft(s[0], h[g][1]) && ft(s[1], h[g][0]) && (h[g] = l);
    } else
      u.transform = l.transform;
    return u.children && u.children.forEach(function(p) {
      e(p, u);
    }), u;
  }
  function r(u, l) {
    var s = t(u, l), f = s.project([u * K, l * K]), h;
    return (h = s.transform) ? [
      h[0] * f[0] + h[1] * f[1] + h[2],
      -(h[3] * f[0] + h[4] * f[1] + h[5])
    ] : (f[1] = -f[1], f);
  }
  j0(n) && (r.invert = function(u, l) {
    var s = i(n, [u, -l]);
    return s && (s[0] *= Y, s[1] *= Y, s);
  });
  function i(u, l) {
    var s = u.project.invert, f = u.transform, h = l;
    if (f && (f = V3(f), h = [
      f[0] * h[0] + f[1] * h[1] + f[2],
      f[3] * h[0] + f[4] * h[1] + f[5]
    ]), s && u === o(g = s(h))) return g;
    for (var g, d = u.children, p = 0, w = d && d.length; p < w; ++p)
      if (g = i(d[p], l)) return g;
  }
  function o(u) {
    return t(u[0] * Y, u[1] * Y);
  }
  var a = C(r), c = a.stream;
  return a.stream = function(u) {
    var l = a.rotate(), s = c(u), f = (a.rotate([0, 0]), c(u));
    return a.rotate(l), s.sphere = function() {
      f.polygonStart(), f.lineStart(), H0(f, n), f.lineEnd(), f.polygonEnd();
    }, s;
  }, a.angle(-30);
}
function H0(n, t, e) {
  var r, i = t.edges, o = i.length, a, c = { type: "MultiPoint", coordinates: t.face }, u = t.face.filter(function(p) {
    return L(p[1]) !== 90;
  }), l = mu({ type: "MultiPoint", coordinates: u }), s = !1, f = -1, h = l[1][0] - l[0][0], g = h === 180 || h === 360 ? [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2] : Wt(c);
  if (e) for (; ++f < o && i[f] !== e; )
    ;
  ++f;
  for (var d = 0; d < o; ++d)
    a = i[(d + f) % o], Array.isArray(a) ? (s || (n.point((r = ge(a[0], g)(I))[0], r[1]), s = !0), n.point((r = ge(a[1], g)(I))[0], r[1])) : (s = !1, a !== e && H0(n, a, t));
}
function ft(n, t) {
  return n && t && n[0] === t[0] && n[1] === t[1];
}
function B3(n, t) {
  for (var e, r, i = n.length, o = null, a = 0; a < i; ++a) {
    e = n[a];
    for (var c = t.length; --c >= 0; )
      if (r = t[c], e[0] === r[0] && e[1] === r[1]) {
        if (o) return [o, e];
        o = e;
      }
  }
}
function X3(n) {
  for (var t = n.length, e = [], r = n[t - 1], i = 0; i < t; ++i) e.push([r, r = n[i]]);
  return e;
}
function j0(n) {
  return n.project.invert || n.children && n.children.some(j0);
}
var Y3 = [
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
    return Y3[t];
  });
});
function Z3(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return Go().scale(1).translate([0, 0]).rotate([-r[0], -r[1]]);
  };
  var t = Fr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Jr(t[0], function(e, r) {
    return t[e < -x / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < x / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(101.858).center([0, 45]);
}
var W0 = 2 / R(3);
function V0(n, t) {
  var e = Xn(n, t);
  return [e[0] * W0, e[1]];
}
V0.invert = function(n, t) {
  return Xn.invert(n / W0, t);
};
function Q3(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return C(V0).translate([0, 0]).scale(1).rotate(r[1] > 0 ? [-r[0], 0] : [180 - r[0], 180]);
  };
  var t = Fr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Jr(t[0], function(e, r) {
    return t[e < -x / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < x / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(121.906).center([0, 48.5904]);
}
function J3(n) {
  n = n || function(a) {
    var c = a.length === 6 ? Wt({ type: "MultiPoint", coordinates: a }) : a[0];
    return Go().scale(1).translate([0, 0]).rotate([-c[0], -c[1]]);
  };
  var t = Fr.map(function(a) {
    for (var c = a.map(Ci), u = c.length, l = c[u - 1], s, f = [], h = 0; h < u; ++h)
      s = c[h], f.push(pl([
        l[0] * 0.9486832980505138 + s[0] * 0.31622776601683794,
        l[1] * 0.9486832980505138 + s[1] * 0.31622776601683794,
        l[2] * 0.9486832980505138 + s[2] * 0.31622776601683794
      ]), pl([
        s[0] * 0.9486832980505138 + l[0] * 0.31622776601683794,
        s[1] * 0.9486832980505138 + l[1] * 0.31622776601683794,
        s[2] * 0.9486832980505138 + l[2] * 0.31622776601683794
      ])), l = s;
    return f;
  }), e = [], r = [-1, 0, 0, 1, 0, 1, 4, 5];
  t.forEach(function(a, c) {
    for (var u = Fr[c], l = u.length, s = e[c] = [], f = 0; f < l; ++f)
      t.push([
        u[f],
        a[(f * 2 + 2) % (2 * l)],
        a[(f * 2 + 1) % (2 * l)]
      ]), r.push(c), s.push(K3(
        Ci(a[(f * 2 + 2) % (2 * l)]),
        Ci(a[(f * 2 + 1) % (2 * l)])
      ));
  });
  var i = t.map(function(a) {
    return {
      project: n(a),
      face: a
    };
  });
  r.forEach(function(a, c) {
    var u = i[a];
    u && (u.children || (u.children = [])).push(i[c]);
  });
  function o(a, c) {
    var u = k(c), l = [u * k(a), u * b(a), b(c)], s = a < -x / 2 ? c < 0 ? 6 : 4 : a < 0 ? c < 0 ? 2 : 0 : a < x / 2 ? c < 0 ? 3 : 1 : c < 0 ? 7 : 5, f = e[s];
    return i[Fi(f[0], l) < 0 ? 8 + 3 * s : Fi(f[1], l) < 0 ? 8 + 3 * s + 1 : Fi(f[2], l) < 0 ? 8 + 3 * s + 2 : s];
  }
  return Jr(i[0], o).angle(-30).scale(110.625).center([0, 45]);
}
function Fi(n, t) {
  for (var e = 0, r = n.length, i = 0; e < r; ++e) i += n[e] * t[e];
  return i;
}
function K3(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
function pl(n) {
  return [
    Q(n[1], n[0]) * K,
    j(ot(-1, En(1, n[2]))) * K
  ];
}
function Ci(n) {
  var t = n[0] * Y, e = n[1] * Y, r = k(e);
  return [
    r * k(t),
    r * b(t),
    b(e)
  ];
}
const Ue = () => {
};
function n5(n) {
  if ((e = n.length) < 4) return !1;
  for (var t = 0, e, r = n[e - 1][1] * n[0][0] - n[e - 1][0] * n[0][1]; ++t < e; ) r += n[t - 1][1] * n[t][0] - n[t - 1][0] * n[t][1];
  return r <= 0;
}
function t5(n, t) {
  for (var e = t[0], r = t[1], i = !1, o = 0, a = n.length, c = a - 1; o < a; c = o++) {
    var u = n[o], l = u[0], s = u[1], f = n[c], h = f[0], g = f[1];
    s > r ^ g > r && e < (h - l) * (r - s) / (g - s) + l && (i = !i);
  }
  return i;
}
function e5(n, t) {
  var e = t.stream, r;
  if (!e) throw new Error("invalid projection");
  switch (n && n.type) {
    case "Feature":
      r = U0;
      break;
    case "FeatureCollection":
      r = r5;
      break;
    default:
      r = Ea;
      break;
  }
  return r(n, e);
}
function r5(n, t) {
  return {
    type: "FeatureCollection",
    features: n.features.map(function(e) {
      return U0(e, t);
    })
  };
}
function U0(n, t) {
  return {
    type: "Feature",
    id: n.id,
    properties: n.properties,
    geometry: Ea(n.geometry, t)
  };
}
function i5(n, t) {
  return {
    type: "GeometryCollection",
    geometries: n.geometries.map(function(e) {
      return Ea(e, t);
    })
  };
}
function Ea(n, t) {
  if (!n) return null;
  if (n.type === "GeometryCollection") return i5(n, t);
  var e;
  switch (n.type) {
    case "Point":
      e = vl;
      break;
    case "MultiPoint":
      e = vl;
      break;
    case "LineString":
      e = wl;
      break;
    case "MultiLineString":
      e = wl;
      break;
    case "Polygon":
      e = Oi;
      break;
    case "MultiPolygon":
      e = Oi;
      break;
    case "Sphere":
      e = Oi;
      break;
    default:
      return null;
  }
  return Tn(n, t(e)), e.result();
}
var yn = [], Vn = [], vl = {
  point: function(n, t) {
    yn.push([n, t]);
  },
  result: function() {
    var n = yn.length ? yn.length < 2 ? { type: "Point", coordinates: yn[0] } : { type: "MultiPoint", coordinates: yn } : null;
    return yn = [], n;
  }
}, wl = {
  lineStart: Ue,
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
}, Oi = {
  polygonStart: Ue,
  lineStart: Ue,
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
  polygonEnd: Ue,
  result: function() {
    if (!Vn.length) return null;
    var n = [], t = [];
    return Vn.forEach(function(e) {
      n5(e) ? n.push([e]) : t.push(e);
    }), t.forEach(function(e) {
      var r = e[0];
      n.some(function(i) {
        if (t5(i[0], r))
          return i.push(e), !0;
      }) || n.push([e]);
    }), Vn = [], n.length ? n.length > 1 ? { type: "MultiPolygon", coordinates: n } : { type: "Polygon", coordinates: n[0] } : null;
  }
};
function Ra(n) {
  var t = n(q, 0)[0] - n(-q, 0)[0];
  function e(r, i) {
    var o = L(r) < q, a = n(o ? r : r > 0 ? r - x : r + x, i), c = (a[0] - a[1]) * qn, u = (a[0] + a[1]) * qn;
    if (o) return [c, u];
    var l = t * qn, s = c > 0 ^ u > 0 ? -1 : 1;
    return [s * c - B(u) * l, s * u - B(c) * l];
  }
  return n.invert && (e.invert = function(r, i) {
    var o = (r + i) * qn, a = (i - r) * qn, c = L(o) < 0.5 * t && L(a) < 0.5 * t;
    if (!c) {
      var u = t * qn, l = o > 0 ^ a > 0 ? -1 : 1, s = -l * r + (a > 0 ? 1 : -1) * u, f = -l * i + (o > 0 ? 1 : -1) * u;
      o = (-s - f) * qn, a = (s - f) * qn;
    }
    var h = n.invert(o, a);
    return c || (h[0] += o > 0 ? x : -x), h;
  }), C(e).rotate([-90, -90, 45]).clipAngle(180 - 1e-3);
}
function o5() {
  return Ra(Br).scale(176.423);
}
function B0() {
  return Ra(Xr).scale(111.48);
}
function a5(n, t) {
  if (!(0 <= (t = +t) && t <= 20)) throw new Error("invalid digits");
  function e(l) {
    var s = l.length, f = 2, h = new Array(s);
    for (h[0] = +l[0].toFixed(t), h[1] = +l[1].toFixed(t); f < s; ) h[f] = l[f], ++f;
    return h;
  }
  function r(l) {
    return l.map(e);
  }
  function i(l) {
    for (var s = e(l[0]), f = [s], h = 1; h < l.length; h++) {
      var g = e(l[h]);
      (g.length > 2 || g[0] != s[0] || g[1] != s[1]) && (f.push(g), s = g);
    }
    return f.length === 1 && l.length > 1 && f.push(e(l[l.length - 1])), f;
  }
  function o(l) {
    return l.map(i);
  }
  function a(l) {
    if (l == null) return l;
    var s;
    switch (l.type) {
      case "GeometryCollection":
        s = { type: "GeometryCollection", geometries: l.geometries.map(a) };
        break;
      case "Point":
        s = { type: "Point", coordinates: e(l.coordinates) };
        break;
      case "MultiPoint":
        s = { type: l.type, coordinates: r(l.coordinates) };
        break;
      case "LineString":
        s = { type: l.type, coordinates: i(l.coordinates) };
        break;
      case "MultiLineString":
      case "Polygon":
        s = { type: l.type, coordinates: o(l.coordinates) };
        break;
      case "MultiPolygon":
        s = { type: "MultiPolygon", coordinates: l.coordinates.map(o) };
        break;
      default:
        return l;
    }
    return l.bbox != null && (s.bbox = l.bbox), s;
  }
  function c(l) {
    var s = { type: "Feature", properties: l.properties, geometry: a(l.geometry) };
    return l.id != null && (s.id = l.id), l.bbox != null && (s.bbox = l.bbox), s;
  }
  if (n != null) switch (n.type) {
    case "Feature":
      return c(n);
    case "FeatureCollection": {
      var u = { type: "FeatureCollection", features: n.features.map(c) };
      return n.bbox != null && (u.bbox = n.bbox), u;
    }
    default:
      return a(n);
  }
  return n;
}
function X0(n) {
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
    if (L(i += n) < I) return [t ? 2 * un(t * r / 2) / t : r, 0];
    var o = r * r + i * i, a = 0, c = 10, u;
    do {
      var l = X(a), s = 1 / k(a), f = o - 2 * i * a + a * a;
      a -= u = (l * f + 2 * (a - i)) / (2 + f * s * s + 2 * (a - i) * l);
    } while (L(u) > I && --c > 0);
    var h = r * (l = X(a)), g = X(L(i) < L(a + 1 / l) ? j(h) * 0.5 : pn(h) * 0.5 + x / 4) / b(a);
    return [
      t ? 2 * un(t * g) / t : 2 * g,
      a
    ];
  }, e;
}
function c5() {
  return Vt(X0).scale(131.215);
}
var In = [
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
In.forEach(function(n) {
  n[1] *= 1.593415793900743;
});
function Aa(n, t) {
  var e = En(18, L(t) * 36 / x), r = Gt(e), i = e - r, o = (f = In[r])[0], a = f[1], c = (f = In[++r])[0], u = f[1], l = (f = In[En(19, ++r)])[0], s = f[1], f;
  return [
    n * (c + i * (l - o) / 2 + i * i * (l - 2 * c + o) / 2),
    B(t) * (u + i * (s - a) / 2 + i * i * (s - 2 * u + a) / 2)
  ];
}
Aa.invert = function(n, t) {
  var e = t * 90, r = En(18, L(e / 5)), i = ot(0, Gt(r));
  do {
    var o = In[i][1], a = In[i + 1][1], c = In[En(19, i + 2)][1], u = c - o, l = c - 2 * a + o, s = 2 * (L(t) - a) / u, f = l / u, h = s * (1 - f * s * (1 - 2 * f * s));
    if (h >= 0 || i === 1) {
      e = (t >= 0 ? 5 : -5) * (h + r);
      var g = 50, d;
      do
        r = En(18, L(e) / 5), i = Gt(r), h = r - i, o = In[i][1], a = In[i + 1][1], c = In[En(19, i + 2)][1], e -= (d = B(t) * (a + h * (c - o) / 2 + h * h * (c - 2 * a + o) / 2) - t) * K;
      while (L(d) > Lt && --g > 0);
      break;
    }
  } while (--i >= 0);
  var p = In[i][0], w = In[i + 1][0], P = In[En(19, i + 2)][0];
  return [
    n / (w + h * (P - p) / 2 + h * h * (P - 2 * w + p) / 2),
    e * Y
  ];
};
function l5() {
  return C(Aa).scale(152.63);
}
function u5(n) {
  function t(e, r) {
    var i = k(r), o = (n - 1) / (n - i * k(e));
    return [
      o * i * b(e),
      o * b(r)
    ];
  }
  return t.invert = function(e, r) {
    var i = e * e + r * r, o = R(i), a = (n - R(1 - i * (n + 1) / (n - 1))) / ((n - 1) / o + o / (n - 1));
    return [
      Q(e * a, o * R(1 - a * a)),
      o ? j(r * a / o) : 0
    ];
  }, t;
}
function Y0(n, t) {
  var e = u5(n);
  if (!t) return e;
  var r = k(t), i = b(t);
  function o(a, c) {
    var u = e(a, c), l = u[1], s = l * i / (n - 1) + r;
    return [
      u[0] * r / s,
      l / s
    ];
  }
  return o.invert = function(a, c) {
    var u = (n - 1) / (n - 1 - c * i);
    return e.invert(u * a, u * c * r);
  }, o;
}
function s5() {
  var n = 2, t = 0, e = gn(Y0), r = e(n, t);
  return r.distance = function(i) {
    return arguments.length ? e(n = +i, t) : n;
  }, r.tilt = function(i) {
    return arguments.length ? e(n, t = i * Y) : t * K;
  }, r.scale(432.147).clipAngle(pn(1 / n) * K - 1e-6);
}
var Kr = 1e-4, yl = 1e4, La = -180, So = La + Kr, Z0 = 180, bo = Z0 - Kr, za = -90, ko = za + Kr, Ta = 90, Po = Ta - Kr;
function f5(n) {
  return n.length > 0;
}
function h5(n) {
  return Math.floor(n * yl) / yl;
}
function Ml(n) {
  return n === za || n === Ta ? [0, n] : [La, h5(n)];
}
function Na(n) {
  var t = n[0], e = n[1], r = !1;
  return t <= So ? (t = La, r = !0) : t >= bo && (t = Z0, r = !0), e <= ko ? (e = za, r = !0) : e >= Po && (e = Ta, r = !0), r ? [t, e] : n;
}
function ml(n) {
  return n.map(Na);
}
function Sl(n, t, e) {
  for (var r = 0, i = n.length; r < i; ++r) {
    var o = n[r].slice();
    e.push({ index: -1, polygon: t, ring: o });
    for (var a = 0, c = o.length; a < c; ++a) {
      var u = o[a], l = u[0], s = u[1];
      if (l <= So || l >= bo || s <= ko || s >= Po) {
        o[a] = Na(u);
        for (var f = a + 1; f < c; ++f) {
          var h = o[f], g = h[0], d = h[1];
          if (g > So && g < bo && d > ko && d < Po) break;
        }
        if (f === a + 1) continue;
        if (a) {
          var p = { index: -1, polygon: t, ring: o.slice(0, a + 1) };
          p.ring[p.ring.length - 1] = Ml(s), e[e.length - 1] = p;
        } else e.pop();
        if (f >= c) break;
        e.push({ index: -1, polygon: t, ring: o = o.slice(f - 1) }), o[0] = Ml(o[0][1]), a = -1, c = o.length;
      }
    }
  }
}
function bl(n) {
  var t, e = n.length, r = {}, i = {}, o, a, c, u, l;
  for (t = 0; t < e; ++t) {
    if (o = n[t], a = o.ring[0], u = o.ring[o.ring.length - 1], a[0] === u[0] && a[1] === u[1]) {
      o.polygon.push(o.ring), n[t] = null;
      continue;
    }
    o.index = t, r[a] = i[u] = o;
  }
  for (t = 0; t < e; ++t)
    if (o = n[t], o) {
      if (a = o.ring[0], u = o.ring[o.ring.length - 1], c = i[a], l = r[u], delete r[a], delete i[u], a[0] === u[0] && a[1] === u[1]) {
        o.polygon.push(o.ring);
        continue;
      }
      c ? (delete i[a], delete r[c.ring[0]], c.ring.pop(), n[c.index] = null, o = { index: -1, polygon: c.polygon, ring: c.ring.concat(o.ring) }, c === l ? o.polygon.push(o.ring) : (o.index = e++, n.push(r[o.ring[0]] = i[o.ring[o.ring.length - 1]] = o))) : l ? (delete r[u], delete i[l.ring[l.ring.length - 1]], o.ring.pop(), o = { index: e++, polygon: l.polygon, ring: o.ring.concat(l.ring) }, n[l.index] = null, n.push(r[o.ring[0]] = i[o.ring[o.ring.length - 1]] = o)) : (o.ring.push(o.ring[0]), o.polygon.push(o.ring));
    }
}
function kl(n) {
  var t = { type: "Feature", geometry: Ia(n.geometry) };
  return n.id != null && (t.id = n.id), n.bbox != null && (t.bbox = n.bbox), n.properties != null && (t.properties = n.properties), t;
}
function Ia(n) {
  if (n == null) return n;
  var t, e, r, i;
  switch (n.type) {
    case "GeometryCollection":
      t = { type: "GeometryCollection", geometries: n.geometries.map(Ia) };
      break;
    case "Point":
      t = { type: "Point", coordinates: Na(n.coordinates) };
      break;
    case "MultiPoint":
    case "LineString":
      t = { type: n.type, coordinates: ml(n.coordinates) };
      break;
    case "MultiLineString":
      t = { type: "MultiLineString", coordinates: n.coordinates.map(ml) };
      break;
    case "Polygon": {
      var o = [];
      Sl(n.coordinates, o, e = []), bl(e), t = { type: "Polygon", coordinates: o };
      break;
    }
    case "MultiPolygon": {
      e = [], r = -1, i = n.coordinates.length;
      for (var a = new Array(i); ++r < i; ) Sl(n.coordinates[r], a[r] = [], e);
      bl(e), t = { type: "MultiPolygon", coordinates: a.filter(f5) };
      break;
    }
    default:
      return n;
  }
  return n.bbox != null && (t.bbox = n.bbox), t;
}
function g5(n) {
  if (n == null) return n;
  switch (n.type) {
    case "Feature":
      return kl(n);
    case "FeatureCollection": {
      var t = { type: "FeatureCollection", features: n.features.map(kl) };
      return n.bbox != null && (t.bbox = n.bbox), t;
    }
    default:
      return Ia(n);
  }
}
function $a(n, t) {
  var e = X(t / 2), r = b(Nn * e);
  return [
    n * (0.74482 - 0.34588 * r * r),
    1.70711 * e
  ];
}
$a.invert = function(n, t) {
  var e = t / 1.70711, r = b(Nn * e);
  return [
    n / (0.74482 - 0.34588 * r * r),
    2 * un(e)
  ];
};
function d5() {
  return C($a).scale(146.153);
}
function Q0(n, t, e) {
  var r = ge(t, e), i = r(0.5), o = Ft([-i[0], -i[1]])(t), a = r.distance / 2, c = -j(b(o[1] * Y) / b(a)), u = [-i[0], -i[1], -(o[0] > 0 ? x - c : c) * K], l = C(n(a)).rotate(u), s = Ft(u), f = l.center;
  return delete l.rotate, l.center = function(h) {
    return arguments.length ? f(s(h)) : s.invert(f());
  }, l.clipAngle(90);
}
function J0(n) {
  var t = k(n);
  function e(r, i) {
    var o = ye(r, i);
    return o[0] *= t, o;
  }
  return e.invert = function(r, i) {
    return ye.invert(r / t, i);
  }, e;
}
function p5() {
  return K0([-158, 21.5], [-77, 39]).clipAngle(60).scale(400);
}
function K0(n, t) {
  return Q0(J0, n, t);
}
function ns(n) {
  if (!(n *= 2)) return vt;
  var t = -n / 2, e = -t, r = n * n, i = X(e), o = 0.5 / b(e);
  function a(c, u) {
    var l = pn(k(u) * k(c - t)), s = pn(k(u) * k(c - e)), f = u < 0 ? -1 : 1;
    return l *= l, s *= s, [
      (l - s) / (2 * n),
      f * R(4 * r * s - (r - l + s) * (r - l + s)) / (2 * n)
    ];
  }
  return a.invert = function(c, u) {
    var l = u * u, s = k(R(l + (h = c + t) * h)), f = k(R(l + (h = c + e) * h)), h, g;
    return [
      Q(g = s - f, h = (s + f) * i),
      (u < 0 ? -1 : 1) * pn(R(h * h + g * g) * o)
    ];
  }, a;
}
function v5() {
  return Da([-158, 21.5], [-77, 39]).clipAngle(130).scale(122.571);
}
function Da(n, t) {
  return Q0(ns, n, t);
}
function qa(n, t) {
  if (L(t) < I) return [n, 0];
  var e = L(t / q), r = j(e);
  if (L(n) < I || L(L(t) - q) < I) return [0, B(t) * x * X(r / 2)];
  var i = k(r), o = L(x / n - n / x) / 2, a = o * o, c = i / (e + i - 1), u = c * (2 / e - 1), l = u * u, s = l + a, f = c - l, h = a + c;
  return [
    B(n) * x * (o * f + R(a * f * f - s * (c * c - l))) / s,
    B(t) * x * (u * h - o * R((a + 1) * s - h * h)) / s
  ];
}
qa.invert = function(n, t) {
  if (L(t) < I) return [n, 0];
  if (L(n) < I) return [0, q * b(2 * un(t / x))];
  var e = (n /= x) * n, r = (t /= x) * t, i = e + r, o = i * i, a = -L(t) * (1 + i), c = a - 2 * r + e, u = -2 * a + 1 + 2 * r + o, l = r / u + (2 * c * c * c / (u * u * u) - 9 * a * c / (u * u)) / 27, s = (a - c * c / (3 * u)) / u, f = 2 * R(-s / 3), h = pn(3 * l / (s * f)) / 3;
  return [
    x * (i - 1 + R(1 + 2 * (e - r) + o)) / (2 * n),
    B(t) * x * (-f * k(h + x / 3) - c / (3 * u))
  ];
};
function w5() {
  return C(qa).scale(79.4183);
}
function _a(n, t) {
  if (L(t) < I) return [n, 0];
  var e = L(t / q), r = j(e);
  if (L(n) < I || L(L(t) - q) < I) return [0, B(t) * x * X(r / 2)];
  var i = k(r), o = L(x / n - n / x) / 2, a = o * o, c = i * (R(1 + a) - o * i) / (1 + a * e * e);
  return [
    B(n) * x * c,
    B(t) * x * R(1 - c * (2 * o + c))
  ];
}
_a.invert = function(n, t) {
  if (!n) return [0, q * b(2 * un(t / x))];
  var e = L(n / x), r = (1 - e * e - (t /= x) * t) / (2 * e), i = r * r, o = R(i + 1);
  return [
    B(n) * x * (o - r),
    B(t) * q * b(2 * Q(R((1 - 2 * r * e) * (r + o) - e), R(o + r + e)))
  ];
};
function y5() {
  return C(_a).scale(79.4183);
}
function Fa(n, t) {
  if (L(t) < I) return [n, 0];
  var e = t / q, r = j(e);
  if (L(n) < I || L(L(t) - q) < I) return [0, x * X(r / 2)];
  var i = (x / n - n / x) / 2, o = e / (1 + k(r));
  return [
    x * (B(n) * R(i * i + 1 - o * o) - i),
    x * o
  ];
}
Fa.invert = function(n, t) {
  if (!t) return [n, 0];
  var e = t / x, r = (x * x * (1 - e * e) - n * n) / (2 * x * n);
  return [
    n ? x * (B(n) * R(r * r + 1) - r) : 0,
    q * b(2 * un(e))
  ];
};
function M5() {
  return C(Fa).scale(79.4183);
}
function Ca(n, t) {
  if (!t) return [n, 0];
  var e = L(t);
  if (!n || e === q) return [0, t];
  var r = e / q, i = r * r, o = (8 * r - i * (i + 2) - 5) / (2 * i * (r - 1)), a = o * o, c = r * o, u = i + a + 2 * c, l = r + 3 * o, s = n / q, f = s + 1 / s, h = B(L(n) - q) * R(f * f - 4), g = h * h, d = u * (i + a * g - 1) + (1 - i) * (i * (l * l + 4 * a) + 12 * c * a + 4 * a * a), p = (h * (u + a - 1) + 2 * R(d)) / (4 * u + g);
  return [
    B(n) * q * p,
    B(t) * q * R(1 + h * L(p) - p * p)
  ];
}
Ca.invert = function(n, t) {
  var e;
  if (!n || !t) return [n, t];
  var r = B(t);
  t = L(t) / x;
  var i = B(n) * n / q, o = (i * i - 1 + 4 * t * t) / L(i), a = o * o, c = t * (2 - (t > 0.5 ? En(t, L(n)) : 0)), u = n * n + t * t, l = 50;
  do {
    var s = c * c, f = (8 * c - s * (s + 2) - 5) / (2 * s * (c - 1)), h = (3 * c - s * c - 10) / (2 * s * c), g = f * f, d = c * f, p = c + f, w = p * p, P = c + 3 * f, E = w * (s + g * a - 1) + (1 - s) * (s * (P * P + 4 * g) + g * (12 * d + 4 * g)), m = -2 * p * (4 * d * g + (1 - 4 * s + 3 * s * s) * (1 + h) + g * (-6 + 14 * s - a + (-8 + 8 * s - 2 * a) * h) + d * (-8 + 12 * s + (-10 + 10 * s - a) * h)), S = R(E), A = o * (w + g - 1) + 2 * S - i * (4 * w + a), v = o * (2 * f * h + 2 * p * (1 + h)) + m / S - 8 * p * (o * (-1 + g + w) + 2 * S) * (1 + h) / (a + 4 * w);
    c -= e = A / v;
  } while (e * u * u > I && --l > 0);
  return [
    B(n) * (R(o * o + 4) + o) * x / 4,
    r * q * c
  ];
};
function m5() {
  return C(Ca).scale(127.16);
}
function S5(n, t, e, r, i) {
  function o(a, c) {
    var u = e * b(r * c), l = R(1 - u * u), s = R(2 / (1 + l * k(a *= i)));
    return [
      n * l * s * b(a),
      t * u * s
    ];
  }
  return o.invert = function(a, c) {
    var u = a / n, l = c / t, s = R(u * u + l * l), f = 2 * j(s / 2);
    return [
      Q(a * X(f), n * s) / i,
      s && j(c * b(f) / (t * e * s)) / r
    ];
  }, o;
}
function ts(n, t, e, r) {
  var i = x / 3;
  n = ot(n, I), t = ot(t, I), n = En(n, q), t = En(t, x - I), e = ot(e, 0), e = En(e, 100 - I), r = ot(r, I);
  var o = e / 100 + 1, a = r / 100, c = pn(o * k(i)) / i, u = b(n) / b(c * q), l = t / x, s = R(a * b(n / 2) / b(t / 2)), f = s / R(l * u * c), h = 1 / (s * R(l * u * c));
  return S5(f, h, u, c, l);
}
function es() {
  var n = 65 * Y, t = 60 * Y, e = 20, r = 200, i = gn(ts), o = i(n, t, e, r);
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
function b5() {
  return es().poleline(65).parallels(60).inflation(0).ratio(200).scale(172.633);
}
var rs = 4 * x + 3 * R(3), Pl = 2 * R(2 * x * R(3) / rs), is = Yo(Pl * R(3) / x, Pl, rs / 6);
function k5() {
  return C(is).scale(176.84);
}
function Oa(n, t) {
  return [n * R(1 - 3 * t * t / (x * x)), t];
}
Oa.invert = function(n, t) {
  return [n / R(1 - 3 * t * t / (x * x)), t];
};
function P5() {
  return C(Oa).scale(152.63);
}
function Ga(n, t) {
  var e = k(t), r = k(n) * e, i = 1 - r, o = k(n = Q(b(n) * e, -b(t))), a = b(n);
  return e = R(1 - r * r), [
    a * e - o * i,
    -o * e - a * i
  ];
}
Ga.invert = function(n, t) {
  var e = (n * n + t * t) / -2, r = R(-e * (2 + e)), i = t * e + n * r, o = n * e - t * r, a = R(o * o + i * i);
  return [
    Q(r * i, a * (1 + e)),
    a ? -j(r * o / a) : 0
  ];
};
function x5() {
  return C(Ga).rotate([0, -90, 45]).scale(124.75).clipAngle(180 - 1e-3);
}
function Ha(n, t) {
  var e = Hr(n, t);
  return [
    (e[0] + n / q) / 2,
    (e[1] + t) / 2
  ];
}
Ha.invert = function(n, t) {
  var e = n, r = t, i = 25;
  do {
    var o = k(r), a = b(r), c = b(2 * r), u = a * a, l = o * o, s = b(e), f = k(e / 2), h = b(e / 2), g = h * h, d = 1 - l * f * f, p = d ? pn(o * f) * R(w = 1 / d) : w = 0, w, P = 0.5 * (2 * p * o * h + e / q) - n, E = 0.5 * (p * a + r) - t, m = 0.5 * w * (l * g + p * o * f * u) + 0.5 / q, S = w * (s * c / 4 - p * a * h), A = 0.125 * w * (c * h - p * a * l * s), v = 0.5 * w * (u * f + p * g * o) + 0.5, M = S * A - v * m, N = (E * S - P * v) / M, D = (P * A - E * m) / M;
    e -= N, r -= D;
  } while ((L(N) > I || L(D) > I) && --i > 0);
  return [e, r];
};
function E5() {
  return C(Ha).scale(158.837);
}
const R5 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAiry: Bg,
  geoAiryRaw: g0,
  geoAitoff: Xg,
  geoAitoffRaw: Hr,
  geoArmadillo: Yg,
  geoArmadilloRaw: d0,
  geoAugust: Zg,
  geoAugustRaw: jr,
  geoBaker: Jg,
  geoBakerRaw: Bo,
  geoBerghaus: Kg,
  geoBerghausRaw: p0,
  geoBertin1953: td,
  geoBertin1953Raw: w0,
  geoBoggs: rd,
  geoBoggsRaw: Vr,
  geoBonne: od,
  geoBonneRaw: m0,
  geoBottomley: ad,
  geoBottomleyRaw: S0,
  geoBromley: cd,
  geoBromleyRaw: b0,
  geoChamberlin: P0,
  geoChamberlinAfrica: ud,
  geoChamberlinRaw: k0,
  geoCollignon: sd,
  geoCollignonRaw: Xn,
  geoCraig: fd,
  geoCraigRaw: x0,
  geoCraster: hd,
  geoCrasterRaw: Zo,
  geoCylindricalEqualArea: gd,
  geoCylindricalEqualAreaRaw: Qo,
  geoCylindricalStereographic: dd,
  geoCylindricalStereographicRaw: E0,
  geoEckert1: pd,
  geoEckert1Raw: Jo,
  geoEckert2: vd,
  geoEckert2Raw: Ko,
  geoEckert3: wd,
  geoEckert3Raw: na,
  geoEckert4: yd,
  geoEckert4Raw: ta,
  geoEckert5: Md,
  geoEckert5Raw: ea,
  geoEckert6: md,
  geoEckert6Raw: ra,
  geoEisenlohr: Sd,
  geoEisenlohrRaw: ia,
  geoFahey: bd,
  geoFaheyRaw: oa,
  geoFoucaut: kd,
  geoFoucautRaw: aa,
  geoFoucautSinusoidal: Pd,
  geoFoucautSinusoidalRaw: R0,
  geoGilbert: xd,
  geoGingery: Ed,
  geoGingeryRaw: A0,
  geoGinzburg4: Rd,
  geoGinzburg4Raw: L0,
  geoGinzburg5: Ad,
  geoGinzburg5Raw: z0,
  geoGinzburg6: Ld,
  geoGinzburg6Raw: T0,
  geoGinzburg8: zd,
  geoGinzburg8Raw: ca,
  geoGinzburg9: Td,
  geoGinzburg9Raw: N0,
  geoGringorten: $d,
  geoGringortenQuincuncial: o5,
  geoGringortenRaw: Br,
  geoGuyou: Cd,
  geoGuyouRaw: Xr,
  geoHammer: nd,
  geoHammerRaw: Wr,
  geoHammerRetroazimuthal: Od,
  geoHammerRetroazimuthalRaw: $0,
  geoHealpix: Ud,
  geoHealpixRaw: D0,
  geoHill: Bd,
  geoHillRaw: q0,
  geoHomolosine: Yd,
  geoHomolosineRaw: Qr,
  geoHufnagel: Zd,
  geoHufnagelRaw: _0,
  geoHyperelliptical: Jd,
  geoHyperellipticalRaw: F0,
  geoInterrupt: Mt,
  geoInterruptedBoggs: e3,
  geoInterruptedHomolosine: i3,
  geoInterruptedMollweide: a3,
  geoInterruptedMollweideHemispheres: l3,
  geoInterruptedQuarticAuthalic: q3,
  geoInterruptedSinuMollweide: s3,
  geoInterruptedSinusoidal: h3,
  geoKavrayskiy7: g3,
  geoKavrayskiy7Raw: ua,
  geoLagrange: d3,
  geoLagrangeRaw: C0,
  geoLarrivee: p3,
  geoLarriveeRaw: sa,
  geoLaskowski: v3,
  geoLaskowskiRaw: fa,
  geoLittrow: w3,
  geoLittrowRaw: ha,
  geoLoximuthal: y3,
  geoLoximuthalRaw: O0,
  geoMiller: M3,
  geoMillerRaw: ga,
  geoModifiedStereographic: Ut,
  geoModifiedStereographicAlaska: x3,
  geoModifiedStereographicGs48: E3,
  geoModifiedStereographicGs50: R3,
  geoModifiedStereographicLee: L3,
  geoModifiedStereographicMiller: A3,
  geoModifiedStereographicRaw: G0,
  geoMollweide: ed,
  geoMollweideRaw: yt,
  geoMtFlatPolarParabolic: z3,
  geoMtFlatPolarParabolicRaw: da,
  geoMtFlatPolarQuartic: T3,
  geoMtFlatPolarQuarticRaw: pa,
  geoMtFlatPolarSinusoidal: N3,
  geoMtFlatPolarSinusoidalRaw: va,
  geoNaturalEarth2: I3,
  geoNaturalEarth2Raw: wa,
  geoNellHammer: $3,
  geoNellHammerRaw: ya,
  geoNicolosi: _3,
  geoNicolosiRaw: Ma,
  geoPatterson: H3,
  geoPattersonRaw: Pa,
  geoPeirceQuincuncial: B0,
  geoPolyconic: j3,
  geoPolyconicRaw: xa,
  geoPolyhedral: Jr,
  geoPolyhedralButterfly: Z3,
  geoPolyhedralCollignon: Q3,
  geoPolyhedralWaterman: J3,
  geoProject: e5,
  geoQuantize: a5,
  geoQuincuncial: Ra,
  geoRectangularPolyconic: c5,
  geoRectangularPolyconicRaw: X0,
  geoRobinson: l5,
  geoRobinsonRaw: Aa,
  geoSatellite: s5,
  geoSatelliteRaw: Y0,
  geoSinuMollweide: Xd,
  geoSinuMollweideRaw: Zr,
  geoSinusoidal: id,
  geoSinusoidalRaw: lt,
  geoStitch: g5,
  geoTimes: d5,
  geoTimesRaw: $a,
  geoTwoPointAzimuthal: K0,
  geoTwoPointAzimuthalRaw: J0,
  geoTwoPointAzimuthalUsa: p5,
  geoTwoPointEquidistant: Da,
  geoTwoPointEquidistantRaw: ns,
  geoTwoPointEquidistantUsa: v5,
  geoVanDerGrinten: w5,
  geoVanDerGrinten2: y5,
  geoVanDerGrinten2Raw: _a,
  geoVanDerGrinten3: M5,
  geoVanDerGrinten3Raw: Fa,
  geoVanDerGrinten4: m5,
  geoVanDerGrinten4Raw: Ca,
  geoVanDerGrintenRaw: qa,
  geoWagner: es,
  geoWagner4: k5,
  geoWagner4Raw: is,
  geoWagner6: P5,
  geoWagner6Raw: Oa,
  geoWagner7: b5,
  geoWagnerRaw: ts,
  geoWiechel: x5,
  geoWiechelRaw: Ga,
  geoWinkel3: E5,
  geoWinkel3Raw: Ha
}, Symbol.toStringTag, { value: "Module" })), ce = Math.PI / 180, le = 180 / Math.PI, Gi = /* @__PURE__ */ new WeakMap();
function A5(n) {
  return Gi.has(n) || Gi.set(n, {}), Gi.get(n);
}
function Hi(n) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    n.redraw();
    return;
  }
  n.redrawFrameId !== null && n.redrawFrameId !== void 0 || (n.redrawFrameId = window.requestAnimationFrame(() => {
    n.redrawFrameId = null, n.redraw();
  }));
}
function L5(n) {
  n.tweenFrameId !== null && n.tweenFrameId !== void 0 && (window.cancelAnimationFrame(n.tweenFrameId), n.tweenFrameId = null);
}
function os(n, t, e) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    e(1);
    return;
  }
  if (L5(n), !t || t <= 0) {
    e(1);
    return;
  }
  const r = performance.now(), i = (o) => {
    const a = Math.min(1, (o - r) / t);
    e(a), a < 1 ? n.tweenFrameId = window.requestAnimationFrame(i) : n.tweenFrameId = null;
  };
  n.tweenFrameId = window.requestAnimationFrame(i);
}
function xl(n) {
  return `geo${n.charAt(0).toUpperCase()}${n.slice(1)}`;
}
function z5(n) {
  return n === "naturalEarth" ? Qu : n === "quincuncial" ? B0 : jh[xl(n)] || R5[xl(n)];
}
function T5(n, t, e) {
  const r = e * le;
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
function N5(n, t) {
  let e;
  if (n === "twoPointEquidistant") {
    const i = (t ?? Math.PI / 2) * le / 2;
    e = Da([-i, 0], [i, 0]);
  } else {
    const r = z5(n);
    if (!r)
      throw new Error(`Unsupported projection "${n}" in current d3-geo stack.`);
    e = r();
  }
  return t !== null && T5(e, n, t), typeof e.reflectX == "function" && e.reflectX(!0), e;
}
function ji(n, t, e) {
  return Math.min(Math.max(n, t), e);
}
function El(n, t) {
  const e = t.getBoundingClientRect();
  return [n.clientX - e.left, n.clientY - e.top];
}
function I5(n, t) {
  let e = null, r = null, i = [0, 0], o = null, a = Nl(t.rotate()), c = { r: t.rotate(), k: t.scale() }, u = [0, 1 / 0];
  const l = (d) => {
    !e || d.button !== 0 || (r = d.pointerId, i = El(d, e), a = Nl(t.rotate()), o = Tl(t, i), e.setPointerCapture?.(d.pointerId), d.preventDefault());
  }, s = (d) => {
    if (!e || r === null || d.pointerId !== r)
      return;
    t.scale(c.k);
    const p = El(d, e), w = q5(o, Tl(t, p));
    t.rotate(c.r = _5(a = w ? Il(a, w) : Il(D5(t, i, p), a))), i = p, Hi(n);
  }, f = (d) => {
    r === null || d.pointerId !== r || (r = null, Hi(n));
  }, h = (d) => {
    if (!e)
      return;
    d.preventDefault();
    const p = Math.pow(2, -d.deltaY * (d.deltaMode ? 25e-4 : 2e-3)), w = ji(c.k * p, u[0], u[1]);
    w !== c.k && (c.k = w, t.scale(c.k), Hi(n));
  }, g = {};
  return g.bind = function(d) {
    return e === d || (g.unbind(), e = d, e.style.touchAction = "none", e.addEventListener("pointerdown", l), e.addEventListener("wheel", h, { passive: !1 }), window.addEventListener("pointermove", s), window.addEventListener("pointerup", f), window.addEventListener("pointercancel", f)), g;
  }, g.unbind = function() {
    return e && (e.removeEventListener("pointerdown", l), e.removeEventListener("wheel", h), window.removeEventListener("pointermove", s), window.removeEventListener("pointerup", f), window.removeEventListener("pointercancel", f), r = null, e = null), g;
  }, g.projection = function(d) {
    return arguments.length ? (t = d, c = { r: t.rotate(), k: t.scale() }, g) : t;
  }, g.scaleExtent = function(d) {
    return !arguments.length || !d ? u.slice() : (u = [d[0], d[1]], c.k = ji(c.k, u[0], u[1]), t.scale(c.k), g);
  }, g.scale = function(d) {
    return !arguments.length || d === void 0 ? c.k : (c.k = ji(d, u[0], u[1]), t.scale(c.k), g);
  }, g;
}
function Rl(n) {
  if (n.config.interactive && (!n.geoZoom || !n.parentElement || !n.canvas))
    throw new Error("You must init parentElement and geoZoom first.");
  const t = A5(n), e = typeof n.parentElement == "string" ? document.querySelector(n.parentElement) : n.parentElement;
  if (n.config.interactive) {
    const r = n.canvas.node();
    if (!r)
      throw new Error("Canvas node is missing.");
    n.geoZoom.bind(r), t.dblclickTarget && t.dblclickHandler && t.dblclickTarget !== e && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0), e instanceof HTMLElement && !t.dblclickHandler && (t.dblclickHandler = (i) => {
      i.preventDefault(), n.zoomBy(1.5625);
    }, t.dblclickTarget = e, e.addEventListener("dblclick", t.dblclickHandler));
  } else
    n.geoZoom?.unbind?.(), n.canvas.attr("style", "cursor: default!important"), t.dblclickTarget && t.dblclickHandler && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0);
  t.resizeHandler || (t.resizeHandler = Hg(() => $5(n), 1e3), window.addEventListener("resize", t.resizeHandler));
}
function Al(n) {
  if (n.geoZoom?.unbind?.(), n.projection = lf[n.config.projection], !n.projection)
    throw new Error(`Unsupported projection "${n.config.projection}". Choose one from constants.PROJECTIONS.`);
  n.mapGeoProjection = N5(n.config.projection, n.projection.arg).rotate([0, 0, 0]), n.map = ju().projection(n.mapGeoProjection).context(n.ctx), n.geoZoom = I5(n, n.mapGeoProjection);
}
function Ll(n) {
  let t = [];
  n.config.follow === "center" && "center" in n.config ? t = ir(n.config.center) : n.config.follow === "zenith" && (t = ir(n.zenith)), t && n.mapGeoProjection.rotate(t);
}
function Be(n) {
  const t = document.getElementById(n.config.container);
  if (!t)
    throw new Error(`A parent could not be find with ID ${n.config.container}.`);
  const { height: e, width: r } = t.getBoundingClientRect();
  n.setup.container.w = r, n.setup.container.h = e, n.setup.canvas.w = r + (n.config.background.thickness || 1.5), n.setup.canvas.h = e + (n.config.background.thickness || 1.5), n.setup.canvas.top = n.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), n.setup.canvas.left = 0, n.setup.pixelRatio = window.devicePixelRatio || 1, n.canvas.style("top", n.setup.canvas.top + "px").style("left", n.setup.canvas.left + "px").style("width", n.setup.canvas.w + "px").style("height", n.setup.canvas.h + "px").attr("width", n.setup.canvas.w * n.setup.pixelRatio).attr("height", n.setup.canvas.h * n.setup.pixelRatio), n.ctx.setTransform(n.setup.pixelRatio, 0, 0, n.setup.pixelRatio, 0, 0);
}
function Xe(n) {
  n.setup.scale = (n.projection ? n.projection.scale : 1) * n.setup.container.w / 1024, n.mapGeoProjection.translate([n.setup.canvas.w / 2, n.setup.canvas.h / 2]).scale(n.setup.scale * n.setup.zoom.level).clipAngle(n.projection.clip ? 90 : null), n.geoZoom.scaleExtent([n.setup.scale * 0.5, n.setup.scale * n.setup.zoom.extent]).scale(n.setup.scale * n.setup.zoom.level);
}
function $5(n) {
  Be(n), Xe(n), n.redraw();
}
function Wi(n) {
  const t = n.config.center || [0, 0, 0], e = n.mapGeoProjection.rotate(), r = n.mapGeoProjection.scale(), i = n.config.orientationfixed, o = x2(Et(t, n.config.center), 2), a = Et([t[2], 0], [n.config.center[2], 0]);
  if (o < ec && a < ec || !n.config.animate) {
    const h = ir(n.config.center);
    return n.mapGeoProjection.rotate(h), n.redraw(), 0;
  }
  let c = ef, u = null, l = null, s = null;
  const f = n.projection.scale * n.setup.container.w / 1024;
  return r > f * tf ? l = Ro(r, f) : l = () => r, a === 0 ? s = () => e[2] : s = E2(t[2], n.config.center[2]), o > 3.14 && (n.config.center[0] -= 0.01), n.config.orientationfixed = !1, o === 0 ? u = () => n.config.center : u = ge(t, n.config.center), c = o !== 0 ? c * o : c * a, os(n, c, (h) => {
    const g = ir(u(h));
    g[2] = s(h);
    const d = h < 0.5 ? l(h) : l(1 - h);
    g[1] = e[1], n.geoZoom.scale(d), n.mapGeoProjection.rotate(g), n.redraw();
  }), n.config.orientationfixed = i, c;
}
function zl(n, t, e) {
  const r = n.geoZoom.scaleExtent(), i = n.mapGeoProjection.scale(), o = Math.min(Math.max(r[0], t), r[1]);
  if (!n.config.animate && !e)
    return n.geoZoom.scale(o), n.redraw(), 0;
  const a = rf * Math.sqrt(Math.abs(1 - t / i)), c = Ro(i, o);
  return os(n, a, (u) => {
    n.geoZoom.scale(c(u)), n.redraw();
  }), a;
}
function D5(n, t, e) {
  const r = n.translate(), i = Math.atan2(t[1] - r[1], t[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(i / 2), 0, 0, Math.sin(i / 2)];
}
function Tl(n, t) {
  const e = n.invert(t);
  return e && isFinite(e[0]) && isFinite(e[1]) ? F5(e) : null;
}
function Nl(n) {
  const t = 0.5 * n[0] * ce, e = 0.5 * n[1] * ce, r = 0.5 * n[2] * ce, i = Math.sin(t), o = Math.cos(t), a = Math.sin(e), c = Math.cos(e), u = Math.sin(r), l = Math.cos(r);
  return [
    o * c * l + i * a * u,
    i * c * l - o * a * u,
    o * a * l + i * c * u,
    o * c * u - i * a * l
  ];
}
function Il(n, t) {
  const e = n[0], r = n[1], i = n[2], o = n[3], a = t[0], c = t[1], u = t[2], l = t[3];
  return [
    e * a - r * c - i * u - o * l,
    e * c + r * a + i * l - o * u,
    e * u - r * l + i * a + o * c,
    e * l + r * u - i * c + o * a
  ];
}
function q5(n, t) {
  if (!n || !t)
    return;
  const e = C5(n, t), r = Math.sqrt($l(e, e)), i = 0.5 * Math.acos(Math.max(-1, Math.min(1, $l(n, t)))), o = Math.sin(i) / r;
  return r && [Math.cos(i), e[2] * o, -e[1] * o, e[0] * o];
}
function _5(n) {
  return [
    Math.atan2(2 * (n[0] * n[1] + n[2] * n[3]), 1 - 2 * (n[1] * n[1] + n[2] * n[2])) * le,
    Math.asin(Math.max(-1, Math.min(1, 2 * (n[0] * n[2] - n[3] * n[1])))) * le,
    Math.atan2(2 * (n[0] * n[3] + n[1] * n[2]), 1 - 2 * (n[2] * n[2] + n[3] * n[3])) * le
  ];
}
function F5(n) {
  const t = n[0] * ce, e = n[1] * ce, r = Math.cos(e);
  return [
    r * Math.cos(t),
    r * Math.sin(t),
    Math.sin(e)
  ];
}
function $l(n, t) {
  let e = 0;
  for (let r = 0; r < n.length; ++r)
    e += n[r] * t[r];
  return e;
}
function C5(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
const W5 = function(n = {}) {
  const t = k2(n);
  return t.updateConfig = async function(e = {}) {
    t.config = su(t.config, e), "projection" in e && Al(t), "transform" in e && Ll(t), "projection" in e || "transform" in e ? (Xe(t), Rl(t), await wi(t), Be(t)) : await wi(t);
  }, t.setTheme = async function(e) {
    await t.updateConfig({ theme: e }), t.redraw();
  }, t.updateSizes = function() {
    Be(t), Xe(t);
  }, t.redraw = function() {
    wg(t), e0(t), Wc(t), t.config.mw.show && lg(t), t.config.lines.graticule.show && Vc(t), cg(t), t.config.constellations.bounds && ug(t), t.config.constellations.lines && sg(t), t.config.constellations.names && fg(t), t.config.stars.show && hg(t), t.config.dsos.show && gg(t), t.config.planets.show && dg(t), t.config.horizon.show && pg(t), Rg(t), Ag(t), t.config.daylight.show && vg(t), Lr(t);
  }, t.zoomBy = function(e) {
    !e || e === 1 || zl(t, t.mapGeoProjection.scale() * e);
  }, t.zoomTo = function(e, r = !1) {
    zl(t, e, r);
  }, t.setDate = function(e, r = !1) {
    t.date = e, t.config.follow === "zenith" ? (t.config.center = or(t.date, t.location, t.config.transform), Wi(t)) : t.redraw();
  }, t.setLocation = function(e, r, i = !1) {
    t.location = e || { latitude: 0, longitude: 0 }, t.date = r || t.date, t.config.follow === "zenith" ? (t.config.center = or(t.date, t.location, t.config.transform), Wi(t)) : t.redraw();
  }, t.centerCoordinates = function(e, r = !1) {
    t.config.center = R2(e, t.config.transform), Wi(t);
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
          ne(r.coordinates),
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
            ne(i.coordinates),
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
            r.coordinatesList.map(ne),
            t.config.transform
          )
        ]
      }
    })));
  }, t.clearCustomLines = function() {
    t.customData.lines.features = [];
  }, t.clearAllCustomData = function() {
    t.customData = Xl;
  }, t.start = async function() {
    P2(t), Al(t), Ll(t), Rl(t), Be(t), Xe(t), i0(t), r0(t), Wc(t), Lr(t), t.config.lines.graticule.show && (o0(t), Vc(t)), await wi(t), t.geoZoom.scale(t.mapGeoProjection.scale()), t.mapGeoProjection.scale(t.mapGeoProjection.scale()), t.redraw(), t.ready = !0;
  }, t;
};
export {
  u2 as defaultSkymapTheme,
  s2 as getSkymapThemeConfig,
  ci as isSkymapThemeName,
  j5 as skymapThemes,
  W5 as useSkymaps
};
