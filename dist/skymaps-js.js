import _l from "axios";
import { strFromU8 as ql, decompressSync as Cl } from "fflate";
import { DEG2RAD as ht, juliandays as Fl, coordinates as Gl } from "aa-js";
function Oe(n, t) {
  return n == null || t == null ? NaN : n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function Ol(n, t) {
  return n == null || t == null ? NaN : t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function uc(n) {
  let t, e, r;
  n.length !== 2 ? (t = Oe, e = (c, u) => Oe(n(c), u), r = (c, u) => n(c) - u) : (t = n === Oe || n === Ol ? n : Hl, e = n, r = n);
  function i(c, u, l = 0, f = c.length) {
    if (l < f) {
      if (t(u, u) !== 0) return f;
      do {
        const s = l + f >>> 1;
        e(c[s], u) < 0 ? l = s + 1 : f = s;
      } while (l < f);
    }
    return l;
  }
  function o(c, u, l = 0, f = c.length) {
    if (l < f) {
      if (t(u, u) !== 0) return f;
      do {
        const s = l + f >>> 1;
        e(c[s], u) <= 0 ? l = s + 1 : f = s;
      } while (l < f);
    }
    return l;
  }
  function a(c, u, l = 0, f = c.length) {
    const s = i(c, u, l, f - 1);
    return s > l && r(c[s - 1], u) > -r(c[s], u) ? s - 1 : s;
  }
  return { left: i, center: a, right: o };
}
function Hl() {
  return 0;
}
function jl(n) {
  return n === null ? NaN : +n;
}
const Wl = uc(Oe), Vl = Wl.right;
uc(jl).center;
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
const Bl = Math.sqrt(50), Ul = Math.sqrt(10), Zl = Math.sqrt(2);
function Ye(n, t, e) {
  const r = (t - n) / Math.max(0, e), i = Math.floor(Math.log10(r)), o = r / Math.pow(10, i), a = o >= Bl ? 10 : o >= Ul ? 5 : o >= Zl ? 2 : 1;
  let c, u, l;
  return i < 0 ? (l = Math.pow(10, -i) / a, c = Math.round(n * l), u = Math.round(t * l), c / l < n && ++c, u / l > t && --u, l = -l) : (l = Math.pow(10, i) * a, c = Math.round(n / l), u = Math.round(t / l), c * l < n && ++c, u * l > t && --u), u < c && 0.5 <= e && e < 2 ? Ye(n, t, e * 2) : [c, u, l];
}
function Yl(n, t, e) {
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
function zi(n, t, e) {
  return t = +t, n = +n, e = +e, Ye(n, t, e)[2];
}
function Xl(n, t, e) {
  t = +t, n = +n, e = +e;
  const r = t < n, i = r ? zi(t, n, e) : zi(n, t, e);
  return (r ? -1 : 1) * (i < 0 ? 1 / -i : i);
}
function* Ql(n) {
  for (const t of n)
    yield* t;
}
function uo(n) {
  return Array.from(Ql(n));
}
function dt(n, t, e) {
  n = +n, t = +t, e = (i = arguments.length) < 2 ? (t = n, n = 0, 1) : i < 3 ? 1 : +e;
  for (var r = -1, i = Math.max(0, Math.ceil((t - n) / e)) | 0, o = new Array(i); ++r < i; )
    o[r] = n + r * e;
  return o;
}
function Jl(n, t) {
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
var le = 0.7, Xe = 1 / le, Tt = "\\s*([+-]?\\d+)\\s*", fe = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", Yn = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", Kl = /^#([0-9a-f]{3,8})$/, nf = new RegExp(`^rgb\\(${Tt},${Tt},${Tt}\\)$`), tf = new RegExp(`^rgb\\(${Yn},${Yn},${Yn}\\)$`), ef = new RegExp(`^rgba\\(${Tt},${Tt},${Tt},${fe}\\)$`), rf = new RegExp(`^rgba\\(${Yn},${Yn},${Yn},${fe}\\)$`), of = new RegExp(`^hsl\\(${fe},${Yn},${Yn}\\)$`), af = new RegExp(`^hsla\\(${fe},${Yn},${Yn},${fe}\\)$`), Ra = {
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
me(At, lo, {
  copy(n) {
    return Object.assign(new this.constructor(), this, n);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: Aa,
  // Deprecated! Use color.formatHex.
  formatHex: Aa,
  formatHex8: cf,
  formatHsl: uf,
  formatRgb: za,
  toString: za
});
function Aa() {
  return this.rgb().formatHex();
}
function cf() {
  return this.rgb().formatHex8();
}
function uf() {
  return fc(this).formatHsl();
}
function za() {
  return this.rgb().formatRgb();
}
function lo(n) {
  var t, e;
  return n = (n + "").trim().toLowerCase(), (t = Kl.exec(n)) ? (e = t[1].length, t = parseInt(t[1], 16), e === 6 ? $a(t) : e === 3 ? new Mn(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : e === 8 ? ke(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : e === 4 ? ke(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = nf.exec(n)) ? new Mn(t[1], t[2], t[3], 1) : (t = tf.exec(n)) ? new Mn(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = ef.exec(n)) ? ke(t[1], t[2], t[3], t[4]) : (t = rf.exec(n)) ? ke(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = of.exec(n)) ? Ia(t[1], t[2] / 100, t[3] / 100, 1) : (t = af.exec(n)) ? Ia(t[1], t[2] / 100, t[3] / 100, t[4]) : Ra.hasOwnProperty(n) ? $a(Ra[n]) : n === "transparent" ? new Mn(NaN, NaN, NaN, 0) : null;
}
function $a(n) {
  return new Mn(n >> 16 & 255, n >> 8 & 255, n & 255, 1);
}
function ke(n, t, e, r) {
  return r <= 0 && (n = t = e = NaN), new Mn(n, t, e, r);
}
function lc(n) {
  return n instanceof At || (n = lo(n)), n ? (n = n.rgb(), new Mn(n.r, n.g, n.b, n.opacity)) : new Mn();
}
function lf(n, t, e, r) {
  return arguments.length === 1 ? lc(n) : new Mn(n, t, e, r ?? 1);
}
function Mn(n, t, e, r) {
  this.r = +n, this.g = +t, this.b = +e, this.opacity = +r;
}
me(Mn, lf, Cr(At, {
  brighter(n) {
    return n = n == null ? Xe : Math.pow(Xe, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? le : Math.pow(le, n), new Mn(this.r * n, this.g * n, this.b * n, this.opacity);
  },
  rgb() {
    return this;
  },
  clamp() {
    return new Mn(Et(this.r), Et(this.g), Et(this.b), Qe(this.opacity));
  },
  displayable() {
    return -0.5 <= this.r && this.r < 255.5 && -0.5 <= this.g && this.g < 255.5 && -0.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
  },
  hex: Na,
  // Deprecated! Use color.formatHex.
  formatHex: Na,
  formatHex8: ff,
  formatRgb: Ta,
  toString: Ta
}));
function Na() {
  return `#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}`;
}
function ff() {
  return `#${Pt(this.r)}${Pt(this.g)}${Pt(this.b)}${Pt((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function Ta() {
  const n = Qe(this.opacity);
  return `${n === 1 ? "rgb(" : "rgba("}${Et(this.r)}, ${Et(this.g)}, ${Et(this.b)}${n === 1 ? ")" : `, ${n})`}`;
}
function Qe(n) {
  return isNaN(n) ? 1 : Math.max(0, Math.min(1, n));
}
function Et(n) {
  return Math.max(0, Math.min(255, Math.round(n) || 0));
}
function Pt(n) {
  return n = Et(n), (n < 16 ? "0" : "") + n.toString(16);
}
function Ia(n, t, e, r) {
  return r <= 0 ? n = t = e = NaN : e <= 0 || e >= 1 ? n = t = NaN : t <= 0 && (n = NaN), new Hn(n, t, e, r);
}
function fc(n) {
  if (n instanceof Hn) return new Hn(n.h, n.s, n.l, n.opacity);
  if (n instanceof At || (n = lo(n)), !n) return new Hn();
  if (n instanceof Hn) return n;
  n = n.rgb();
  var t = n.r / 255, e = n.g / 255, r = n.b / 255, i = Math.min(t, e, r), o = Math.max(t, e, r), a = NaN, c = o - i, u = (o + i) / 2;
  return c ? (t === o ? a = (e - r) / c + (e < r) * 6 : e === o ? a = (r - t) / c + 2 : a = (t - e) / c + 4, c /= u < 0.5 ? o + i : 2 - o - i, a *= 60) : c = u > 0 && u < 1 ? 0 : a, new Hn(a, c, u, n.opacity);
}
function sf(n, t, e, r) {
  return arguments.length === 1 ? fc(n) : new Hn(n, t, e, r ?? 1);
}
function Hn(n, t, e, r) {
  this.h = +n, this.s = +t, this.l = +e, this.opacity = +r;
}
me(Hn, sf, Cr(At, {
  brighter(n) {
    return n = n == null ? Xe : Math.pow(Xe, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  darker(n) {
    return n = n == null ? le : Math.pow(le, n), new Hn(this.h, this.s, this.l * n, this.opacity);
  },
  rgb() {
    var n = this.h % 360 + (this.h < 0) * 360, t = isNaN(n) || isNaN(this.s) ? 0 : this.s, e = this.l, r = e + (e < 0.5 ? e : 1 - e) * t, i = 2 * e - r;
    return new Mn(
      ni(n >= 240 ? n - 240 : n + 120, i, r),
      ni(n, i, r),
      ni(n < 120 ? n + 240 : n - 120, i, r),
      this.opacity
    );
  },
  clamp() {
    return new Hn(La(this.h), xe(this.s), xe(this.l), Qe(this.opacity));
  },
  displayable() {
    return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
  },
  formatHsl() {
    const n = Qe(this.opacity);
    return `${n === 1 ? "hsl(" : "hsla("}${La(this.h)}, ${xe(this.s) * 100}%, ${xe(this.l) * 100}%${n === 1 ? ")" : `, ${n})`}`;
  }
}));
function La(n) {
  return n = (n || 0) % 360, n < 0 ? n + 360 : n;
}
function xe(n) {
  return Math.max(0, Math.min(1, n || 0));
}
function ni(n, t, e) {
  return (n < 60 ? t + (e - t) * n / 60 : n < 180 ? e : n < 240 ? t + (e - t) * (240 - n) / 60 : t) * 255;
}
const hf = Math.PI / 180, gf = 180 / Math.PI, Je = 18, sc = 0.96422, hc = 1, gc = 0.82521, dc = 4 / 29, It = 6 / 29, pc = 3 * It * It, df = It * It * It;
function vc(n) {
  if (n instanceof Xn) return new Xn(n.l, n.a, n.b, n.opacity);
  if (n instanceof it) return wc(n);
  n instanceof Mn || (n = lc(n));
  var t = ii(n.r), e = ii(n.g), r = ii(n.b), i = ti((0.2225045 * t + 0.7168786 * e + 0.0606169 * r) / hc), o, a;
  return t === e && e === r ? o = a = i : (o = ti((0.4360747 * t + 0.3850649 * e + 0.1430804 * r) / sc), a = ti((0.0139322 * t + 0.0971045 * e + 0.7141733 * r) / gc)), new Xn(116 * i - 16, 500 * (o - i), 200 * (i - a), n.opacity);
}
function $i(n, t, e, r) {
  return arguments.length === 1 ? vc(n) : new Xn(n, t, e, r ?? 1);
}
function Xn(n, t, e, r) {
  this.l = +n, this.a = +t, this.b = +e, this.opacity = +r;
}
me(Xn, $i, Cr(At, {
  brighter(n) {
    return new Xn(this.l + Je * (n ?? 1), this.a, this.b, this.opacity);
  },
  darker(n) {
    return new Xn(this.l - Je * (n ?? 1), this.a, this.b, this.opacity);
  },
  rgb() {
    var n = (this.l + 16) / 116, t = isNaN(this.a) ? n : n + this.a / 500, e = isNaN(this.b) ? n : n - this.b / 200;
    return t = sc * ei(t), n = hc * ei(n), e = gc * ei(e), new Mn(
      ri(3.1338561 * t - 1.6168667 * n - 0.4906146 * e),
      ri(-0.9787684 * t + 1.9161415 * n + 0.033454 * e),
      ri(0.0719453 * t - 0.2289914 * n + 1.4052427 * e),
      this.opacity
    );
  }
}));
function ti(n) {
  return n > df ? Math.pow(n, 1 / 3) : n / pc + dc;
}
function ei(n) {
  return n > It ? n * n * n : pc * (n - dc);
}
function ri(n) {
  return 255 * (n <= 31308e-7 ? 12.92 * n : 1.055 * Math.pow(n, 1 / 2.4) - 0.055);
}
function ii(n) {
  return (n /= 255) <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}
function pf(n) {
  if (n instanceof it) return new it(n.h, n.c, n.l, n.opacity);
  if (n instanceof Xn || (n = vc(n)), n.a === 0 && n.b === 0) return new it(NaN, 0 < n.l && n.l < 100 ? 0 : NaN, n.l, n.opacity);
  var t = Math.atan2(n.b, n.a) * gf;
  return new it(t < 0 ? t + 360 : t, Math.sqrt(n.a * n.a + n.b * n.b), n.l, n.opacity);
}
function vf(n, t, e, r) {
  return arguments.length === 1 ? pf(n) : new it(n, t, e, r ?? 1);
}
function it(n, t, e, r) {
  this.h = +n, this.c = +t, this.l = +e, this.opacity = +r;
}
function wc(n) {
  if (isNaN(n.h)) return new Xn(n.l, 0, 0, n.opacity);
  var t = n.h * hf;
  return new Xn(n.l, Math.cos(t) * n.c, Math.sin(t) * n.c, n.opacity);
}
me(it, vf, Cr(At, {
  brighter(n) {
    return new it(this.h, this.c, this.l + Je * (n ?? 1), this.opacity);
  },
  darker(n) {
    return new it(this.h, this.c, this.l - Je * (n ?? 1), this.opacity);
  },
  rgb() {
    return wc(this).rgb();
  }
}));
const wf = (n) => () => n;
function yf(n, t) {
  return function(e) {
    return n + e * t;
  };
}
function Re(n, t) {
  var e = t - n;
  return e ? yf(n, e) : wf(isNaN(n) ? t : n);
}
function fo(n, t) {
  return n = +n, t = +t, function(e) {
    return n * (1 - e) + t * e;
  };
}
function oi(n, t) {
  var e = Re((n = $i(n)).l, (t = $i(t)).l), r = Re(n.a, t.a), i = Re(n.b, t.b), o = Re(n.opacity, t.opacity);
  return function(a) {
    return n.l = e(a), n.a = r(a), n.b = i(a), n.opacity = o(a), n + "";
  };
}
function Mf(n) {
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
function _t(n) {
  return n = Ke(Math.abs(n)), n ? n[1] : NaN;
}
function mf(n, t) {
  return function(e, r) {
    for (var i = e.length, o = [], a = 0, c = n[0], u = 0; i > 0 && c > 0 && (u + c + 1 > r && (c = Math.max(1, r - u)), o.push(e.substring(i -= c, i + c)), !((u += c + 1) > r)); )
      c = n[a = (a + 1) % n.length];
    return o.reverse().join(t);
  };
}
function Sf(n) {
  return function(t) {
    return t.replace(/[0-9]/g, function(e) {
      return n[+e];
    });
  };
}
var bf = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function nr(n) {
  if (!(t = bf.exec(n))) throw new Error("invalid format: " + n);
  var t;
  return new so({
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
nr.prototype = so.prototype;
function so(n) {
  this.fill = n.fill === void 0 ? " " : n.fill + "", this.align = n.align === void 0 ? ">" : n.align + "", this.sign = n.sign === void 0 ? "-" : n.sign + "", this.symbol = n.symbol === void 0 ? "" : n.symbol + "", this.zero = !!n.zero, this.width = n.width === void 0 ? void 0 : +n.width, this.comma = !!n.comma, this.precision = n.precision === void 0 ? void 0 : +n.precision, this.trim = !!n.trim, this.type = n.type === void 0 ? "" : n.type + "";
}
so.prototype.toString = function() {
  return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Pf(n) {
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
function Ef(n, t) {
  var e = Ke(n, t);
  if (!e) return tr = void 0, n.toPrecision(t);
  var r = e[0], i = e[1], o = i - (tr = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, a = r.length;
  return o === a ? r : o > a ? r + new Array(o - a + 1).join("0") : o > 0 ? r.slice(0, o) + "." + r.slice(o) : "0." + new Array(1 - o).join("0") + Ke(n, Math.max(0, t + o - 1))[0];
}
function Da(n, t) {
  var e = Ke(n, t);
  if (!e) return n + "";
  var r = e[0], i = e[1];
  return i < 0 ? "0." + new Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + new Array(i - r.length + 2).join("0");
}
const _a = {
  "%": (n, t) => (n * 100).toFixed(t),
  b: (n) => Math.round(n).toString(2),
  c: (n) => n + "",
  d: Mf,
  e: (n, t) => n.toExponential(t),
  f: (n, t) => n.toFixed(t),
  g: (n, t) => n.toPrecision(t),
  o: (n) => Math.round(n).toString(8),
  p: (n, t) => Da(n * 100, t),
  r: Da,
  s: Ef,
  X: (n) => Math.round(n).toString(16).toUpperCase(),
  x: (n) => Math.round(n).toString(16)
};
function qa(n) {
  return n;
}
var Ca = Array.prototype.map, Fa = ["y", "z", "a", "f", "p", "n", "µ", "m", "", "k", "M", "G", "T", "P", "E", "Z", "Y"];
function kf(n) {
  var t = n.grouping === void 0 || n.thousands === void 0 ? qa : mf(Ca.call(n.grouping, Number), n.thousands + ""), e = n.currency === void 0 ? "" : n.currency[0] + "", r = n.currency === void 0 ? "" : n.currency[1] + "", i = n.decimal === void 0 ? "." : n.decimal + "", o = n.numerals === void 0 ? qa : Sf(Ca.call(n.numerals, String)), a = n.percent === void 0 ? "%" : n.percent + "", c = n.minus === void 0 ? "−" : n.minus + "", u = n.nan === void 0 ? "NaN" : n.nan + "";
  function l(s, h) {
    s = nr(s);
    var g = s.fill, d = s.align, p = s.sign, w = s.symbol, k = s.zero, x = s.width, m = s.comma, S = s.precision, A = s.trim, v = s.type;
    v === "n" ? (m = !0, v = "g") : _a[v] || (S === void 0 && (S = 12), A = !0, v = "g"), (k || g === "0" && d === "=") && (k = !0, g = "0", d = "=");
    var M = (h && h.prefix !== void 0 ? h.prefix : "") + (w === "$" ? e : w === "#" && /[boxX]/.test(v) ? "0" + v.toLowerCase() : ""), T = (w === "$" ? r : /[%p]/.test(v) ? a : "") + (h && h.suffix !== void 0 ? h.suffix : ""), _ = _a[v], H = /[defgprs%]/.test(v);
    S = S === void 0 ? 6 : /[gprs]/.test(v) ? Math.max(1, Math.min(21, S)) : Math.max(0, Math.min(20, S));
    function N(L) {
      var B = M, F = T, $, V, J;
      if (v === "c")
        F = _(L) + F, L = "";
      else {
        L = +L;
        var en = L < 0 || 1 / L < 0;
        if (L = isNaN(L) ? u : _(Math.abs(L), S), A && (L = Pf(L)), en && +L == 0 && p !== "+" && (en = !1), B = (en ? p === "(" ? p : c : p === "-" || p === "(" ? "" : p) + B, F = (v === "s" && !isNaN(L) && tr !== void 0 ? Fa[8 + tr / 3] : "") + F + (en && p === "(" ? ")" : ""), H) {
          for ($ = -1, V = L.length; ++$ < V; )
            if (J = L.charCodeAt($), 48 > J || J > 57) {
              F = (J === 46 ? i + L.slice($ + 1) : L.slice($)) + F, L = L.slice(0, $);
              break;
            }
        }
      }
      m && !k && (L = t(L, 1 / 0));
      var rn = B.length + L.length + F.length, an = rn < x ? new Array(x - rn + 1).join(g) : "";
      switch (m && k && (L = t(an + L, an.length ? x - F.length : 1 / 0), an = ""), d) {
        case "<":
          L = B + L + F + an;
          break;
        case "=":
          L = B + an + L + F;
          break;
        case "^":
          L = an.slice(0, rn = an.length >> 1) + B + L + F + an.slice(rn);
          break;
        default:
          L = an + B + L + F;
          break;
      }
      return o(L);
    }
    return N.toString = function() {
      return s + "";
    }, N;
  }
  function f(s, h) {
    var g = Math.max(-8, Math.min(8, Math.floor(_t(h) / 3))) * 3, d = Math.pow(10, -g), p = l((s = nr(s), s.type = "f", s), { suffix: Fa[8 + g / 3] });
    return function(w) {
      return p(d * w);
    };
  }
  return {
    format: l,
    formatPrefix: f
  };
}
var Ae, yc, Mc;
xf({
  thousands: ",",
  grouping: [3],
  currency: ["$", ""]
});
function xf(n) {
  return Ae = kf(n), yc = Ae.format, Mc = Ae.formatPrefix, Ae;
}
function Rf(n) {
  return Math.max(0, -_t(Math.abs(n)));
}
function Af(n, t) {
  return Math.max(0, Math.max(-8, Math.min(8, Math.floor(_t(t) / 3))) * 3 - _t(Math.abs(n)));
}
function zf(n, t) {
  return n = Math.abs(n), t = Math.abs(t) - n, Math.max(0, _t(t) - _t(n)) + 1;
}
function $f(n, t, e, r) {
  var i = Xl(n, t, e), o;
  switch (r = nr(r ?? ",f"), r.type) {
    case "s": {
      var a = Math.max(Math.abs(n), Math.abs(t));
      return r.precision == null && !isNaN(o = Af(i, a)) && (r.precision = o), Mc(r, a);
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      r.precision == null && !isNaN(o = zf(i, Math.max(Math.abs(n), Math.abs(t)))) && (r.precision = o - (r.type === "e"));
      break;
    }
    case "f":
    case "%": {
      r.precision == null && !isNaN(o = Rf(i)) && (r.precision = o - (r.type === "%") * 2);
      break;
    }
  }
  return yc(r);
}
function Nf(n) {
  var t = n.domain;
  return n.ticks = function(e) {
    var r = t();
    return Yl(r[0], r[r.length - 1], e ?? 10);
  }, n.tickFormat = function(e, r) {
    var i = t();
    return $f(i[0], i[i.length - 1], e ?? 10, r);
  }, n.nice = function(e) {
    e == null && (e = 10);
    var r = t(), i = 0, o = r.length - 1, a = r[i], c = r[o], u, l, f = 10;
    for (c < a && (l = a, a = c, c = l, l = i, i = o, o = l); f-- > 0; ) {
      if (l = zi(a, c, e), l === u)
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
function mc() {
  var n = 0, t = 1, e = 1, r = [0.5], i = [0, 1], o;
  function a(u) {
    return u != null && u <= u ? i[Vl(r, u, 0, e)] : o;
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
    return mc().domain([n, t]).range(i).unknown(o);
  }, Jl.apply(Nf(a), arguments);
}
const Ga = 0.035, Tf = 1.4, If = 2e3, Lf = 1500, Df = 10, _f = 1, Sc = {
  points: {
    type: "FeatureCollection",
    features: []
  },
  lines: {
    type: "FeatureCollection",
    features: []
  }
}, qf = mc().domain([3.347, -0.335]).range([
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
]), Cf = {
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
var Ni = "http://www.w3.org/1999/xhtml";
const Oa = {
  svg: "http://www.w3.org/2000/svg",
  xhtml: Ni,
  xlink: "http://www.w3.org/1999/xlink",
  xml: "http://www.w3.org/XML/1998/namespace",
  xmlns: "http://www.w3.org/2000/xmlns/"
};
function bc(n) {
  var t = n += "", e = t.indexOf(":");
  return e >= 0 && (t = n.slice(0, e)) !== "xmlns" && (n = n.slice(e + 1)), Oa.hasOwnProperty(t) ? { space: Oa[t], local: n } : n;
}
function Ff(n) {
  return function() {
    var t = this.ownerDocument, e = this.namespaceURI;
    return e === Ni && t.documentElement.namespaceURI === Ni ? t.createElement(n) : t.createElementNS(e, n);
  };
}
function Gf(n) {
  return function() {
    return this.ownerDocument.createElementNS(n.space, n.local);
  };
}
function Pc(n) {
  var t = bc(n);
  return (t.local ? Gf : Ff)(t);
}
function Of() {
}
function Ec(n) {
  return n == null ? Of : function() {
    return this.querySelector(n);
  };
}
function Hf(n) {
  typeof n != "function" && (n = Ec(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = t[i], a = o.length, c = r[i] = new Array(a), u, l, f = 0; f < a; ++f)
      (u = o[f]) && (l = n.call(u, u.__data__, f, o)) && ("__data__" in u && (l.__data__ = u.__data__), c[f] = l);
  return new Fn(r, this._parents);
}
function jf(n) {
  return n == null ? [] : Array.isArray(n) ? n : Array.from(n);
}
function Wf() {
  return [];
}
function Vf(n) {
  return n == null ? Wf : function() {
    return this.querySelectorAll(n);
  };
}
function Bf(n) {
  return function() {
    return jf(n.apply(this, arguments));
  };
}
function Uf(n) {
  typeof n == "function" ? n = Bf(n) : n = Vf(n);
  for (var t = this._groups, e = t.length, r = [], i = [], o = 0; o < e; ++o)
    for (var a = t[o], c = a.length, u, l = 0; l < c; ++l)
      (u = a[l]) && (r.push(n.call(u, u.__data__, l, a)), i.push(u));
  return new Fn(r, i);
}
function Zf(n) {
  return function() {
    return this.matches(n);
  };
}
function kc(n) {
  return function(t) {
    return t.matches(n);
  };
}
var Yf = Array.prototype.find;
function Xf(n) {
  return function() {
    return Yf.call(this.children, n);
  };
}
function Qf() {
  return this.firstElementChild;
}
function Jf(n) {
  return this.select(n == null ? Qf : Xf(typeof n == "function" ? n : kc(n)));
}
var Kf = Array.prototype.filter;
function ns() {
  return Array.from(this.children);
}
function ts(n) {
  return function() {
    return Kf.call(this.children, n);
  };
}
function es(n) {
  return this.selectAll(n == null ? ns : ts(typeof n == "function" ? n : kc(n)));
}
function rs(n) {
  typeof n != "function" && (n = Zf(n));
  for (var t = this._groups, e = t.length, r = new Array(e), i = 0; i < e; ++i)
    for (var o = t[i], a = o.length, c = r[i] = [], u, l = 0; l < a; ++l)
      (u = o[l]) && n.call(u, u.__data__, l, o) && c.push(u);
  return new Fn(r, this._parents);
}
function xc(n) {
  return new Array(n.length);
}
function is() {
  return new Fn(this._enter || this._groups.map(xc), this._parents);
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
function os(n) {
  return function() {
    return n;
  };
}
function as(n, t, e, r, i, o) {
  for (var a = 0, c, u = t.length, l = o.length; a < l; ++a)
    (c = t[a]) ? (c.__data__ = o[a], r[a] = c) : e[a] = new er(n, o[a]);
  for (; a < u; ++a)
    (c = t[a]) && (i[a] = c);
}
function cs(n, t, e, r, i, o, a) {
  var c, u, l = /* @__PURE__ */ new Map(), f = t.length, s = o.length, h = new Array(f), g;
  for (c = 0; c < f; ++c)
    (u = t[c]) && (h[c] = g = a.call(u, u.__data__, c, t) + "", l.has(g) ? i[c] = u : l.set(g, u));
  for (c = 0; c < s; ++c)
    g = a.call(n, o[c], c, o) + "", (u = l.get(g)) ? (r[c] = u, u.__data__ = o[c], l.delete(g)) : e[c] = new er(n, o[c]);
  for (c = 0; c < f; ++c)
    (u = t[c]) && l.get(h[c]) === u && (i[c] = u);
}
function us(n) {
  return n.__data__;
}
function ls(n, t) {
  if (!arguments.length) return Array.from(this, us);
  var e = t ? cs : as, r = this._parents, i = this._groups;
  typeof n != "function" && (n = os(n));
  for (var o = i.length, a = new Array(o), c = new Array(o), u = new Array(o), l = 0; l < o; ++l) {
    var f = r[l], s = i[l], h = s.length, g = fs(n.call(f, f && f.__data__, l, r)), d = g.length, p = c[l] = new Array(d), w = a[l] = new Array(d), k = u[l] = new Array(h);
    e(f, s, p, w, k, g, t);
    for (var x = 0, m = 0, S, A; x < d; ++x)
      if (S = p[x]) {
        for (x >= m && (m = x + 1); !(A = w[m]) && ++m < d; ) ;
        S._next = A || null;
      }
  }
  return a = new Fn(a, r), a._enter = c, a._exit = u, a;
}
function fs(n) {
  return typeof n == "object" && "length" in n ? n : Array.from(n);
}
function ss() {
  return new Fn(this._exit || this._groups.map(xc), this._parents);
}
function hs(n, t, e) {
  var r = this.enter(), i = this, o = this.exit();
  return typeof n == "function" ? (r = n(r), r && (r = r.selection())) : r = r.append(n + ""), t != null && (i = t(i), i && (i = i.selection())), e == null ? o.remove() : e(o), r && i ? r.merge(i).order() : i;
}
function gs(n) {
  for (var t = n.selection ? n.selection() : n, e = this._groups, r = t._groups, i = e.length, o = r.length, a = Math.min(i, o), c = new Array(i), u = 0; u < a; ++u)
    for (var l = e[u], f = r[u], s = l.length, h = c[u] = new Array(s), g, d = 0; d < s; ++d)
      (g = l[d] || f[d]) && (h[d] = g);
  for (; u < i; ++u)
    c[u] = e[u];
  return new Fn(c, this._parents);
}
function ds() {
  for (var n = this._groups, t = -1, e = n.length; ++t < e; )
    for (var r = n[t], i = r.length - 1, o = r[i], a; --i >= 0; )
      (a = r[i]) && (o && a.compareDocumentPosition(o) ^ 4 && o.parentNode.insertBefore(a, o), o = a);
  return this;
}
function ps(n) {
  n || (n = vs);
  function t(s, h) {
    return s && h ? n(s.__data__, h.__data__) : !s - !h;
  }
  for (var e = this._groups, r = e.length, i = new Array(r), o = 0; o < r; ++o) {
    for (var a = e[o], c = a.length, u = i[o] = new Array(c), l, f = 0; f < c; ++f)
      (l = a[f]) && (u[f] = l);
    u.sort(t);
  }
  return new Fn(i, this._parents).order();
}
function vs(n, t) {
  return n < t ? -1 : n > t ? 1 : n >= t ? 0 : NaN;
}
function ws() {
  var n = arguments[0];
  return arguments[0] = this, n.apply(null, arguments), this;
}
function ys() {
  return Array.from(this);
}
function Ms() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, o = r.length; i < o; ++i) {
      var a = r[i];
      if (a) return a;
    }
  return null;
}
function ms() {
  let n = 0;
  for (const t of this) ++n;
  return n;
}
function Ss() {
  return !this.node();
}
function bs(n) {
  for (var t = this._groups, e = 0, r = t.length; e < r; ++e)
    for (var i = t[e], o = 0, a = i.length, c; o < a; ++o)
      (c = i[o]) && n.call(c, c.__data__, o, i);
  return this;
}
function Ps(n) {
  return function() {
    this.removeAttribute(n);
  };
}
function Es(n) {
  return function() {
    this.removeAttributeNS(n.space, n.local);
  };
}
function ks(n, t) {
  return function() {
    this.setAttribute(n, t);
  };
}
function xs(n, t) {
  return function() {
    this.setAttributeNS(n.space, n.local, t);
  };
}
function Rs(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttribute(n) : this.setAttribute(n, e);
  };
}
function As(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? this.removeAttributeNS(n.space, n.local) : this.setAttributeNS(n.space, n.local, e);
  };
}
function zs(n, t) {
  var e = bc(n);
  if (arguments.length < 2) {
    var r = this.node();
    return e.local ? r.getAttributeNS(e.space, e.local) : r.getAttribute(e);
  }
  return this.each((t == null ? e.local ? Es : Ps : typeof t == "function" ? e.local ? As : Rs : e.local ? xs : ks)(e, t));
}
function Rc(n) {
  return n.ownerDocument && n.ownerDocument.defaultView || n.document && n || n.defaultView;
}
function $s(n) {
  return function() {
    this.style.removeProperty(n);
  };
}
function Ns(n, t, e) {
  return function() {
    this.style.setProperty(n, t, e);
  };
}
function Ts(n, t, e) {
  return function() {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(n) : this.style.setProperty(n, r, e);
  };
}
function Is(n, t, e) {
  return arguments.length > 1 ? this.each((t == null ? $s : typeof t == "function" ? Ts : Ns)(n, t, e ?? "")) : Ls(this.node(), n);
}
function Ls(n, t) {
  return n.style.getPropertyValue(t) || Rc(n).getComputedStyle(n, null).getPropertyValue(t);
}
function Ds(n) {
  return function() {
    delete this[n];
  };
}
function _s(n, t) {
  return function() {
    this[n] = t;
  };
}
function qs(n, t) {
  return function() {
    var e = t.apply(this, arguments);
    e == null ? delete this[n] : this[n] = e;
  };
}
function Cs(n, t) {
  return arguments.length > 1 ? this.each((t == null ? Ds : typeof t == "function" ? qs : _s)(n, t)) : this.node()[n];
}
function Ac(n) {
  return n.trim().split(/^|\s+/);
}
function ho(n) {
  return n.classList || new zc(n);
}
function zc(n) {
  this._node = n, this._names = Ac(n.getAttribute("class") || "");
}
zc.prototype = {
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
function $c(n, t) {
  for (var e = ho(n), r = -1, i = t.length; ++r < i; ) e.add(t[r]);
}
function Nc(n, t) {
  for (var e = ho(n), r = -1, i = t.length; ++r < i; ) e.remove(t[r]);
}
function Fs(n) {
  return function() {
    $c(this, n);
  };
}
function Gs(n) {
  return function() {
    Nc(this, n);
  };
}
function Os(n, t) {
  return function() {
    (t.apply(this, arguments) ? $c : Nc)(this, n);
  };
}
function Hs(n, t) {
  var e = Ac(n + "");
  if (arguments.length < 2) {
    for (var r = ho(this.node()), i = -1, o = e.length; ++i < o; ) if (!r.contains(e[i])) return !1;
    return !0;
  }
  return this.each((typeof t == "function" ? Os : t ? Fs : Gs)(e, t));
}
function js() {
  this.textContent = "";
}
function Ws(n) {
  return function() {
    this.textContent = n;
  };
}
function Vs(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.textContent = t ?? "";
  };
}
function Bs(n) {
  return arguments.length ? this.each(n == null ? js : (typeof n == "function" ? Vs : Ws)(n)) : this.node().textContent;
}
function Us() {
  this.innerHTML = "";
}
function Zs(n) {
  return function() {
    this.innerHTML = n;
  };
}
function Ys(n) {
  return function() {
    var t = n.apply(this, arguments);
    this.innerHTML = t ?? "";
  };
}
function Xs(n) {
  return arguments.length ? this.each(n == null ? Us : (typeof n == "function" ? Ys : Zs)(n)) : this.node().innerHTML;
}
function Qs() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Js() {
  return this.each(Qs);
}
function Ks() {
  this.previousSibling && this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function n1() {
  return this.each(Ks);
}
function t1(n) {
  var t = typeof n == "function" ? n : Pc(n);
  return this.select(function() {
    return this.appendChild(t.apply(this, arguments));
  });
}
function e1() {
  return null;
}
function r1(n, t) {
  var e = typeof n == "function" ? n : Pc(n), r = t == null ? e1 : typeof t == "function" ? t : Ec(t);
  return this.select(function() {
    return this.insertBefore(e.apply(this, arguments), r.apply(this, arguments) || null);
  });
}
function i1() {
  var n = this.parentNode;
  n && n.removeChild(this);
}
function o1() {
  return this.each(i1);
}
function a1() {
  var n = this.cloneNode(!1), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function c1() {
  var n = this.cloneNode(!0), t = this.parentNode;
  return t ? t.insertBefore(n, this.nextSibling) : n;
}
function u1(n) {
  return this.select(n ? c1 : a1);
}
function l1(n) {
  return arguments.length ? this.property("__data__", n) : this.node().__data__;
}
function f1(n) {
  return function(t) {
    n.call(this, t, this.__data__);
  };
}
function s1(n) {
  return n.trim().split(/^|\s+/).map(function(t) {
    var e = "", r = t.indexOf(".");
    return r >= 0 && (e = t.slice(r + 1), t = t.slice(0, r)), { type: t, name: e };
  });
}
function h1(n) {
  return function() {
    var t = this.__on;
    if (t) {
      for (var e = 0, r = -1, i = t.length, o; e < i; ++e)
        o = t[e], (!n.type || o.type === n.type) && o.name === n.name ? this.removeEventListener(o.type, o.listener, o.options) : t[++r] = o;
      ++r ? t.length = r : delete this.__on;
    }
  };
}
function g1(n, t, e) {
  return function() {
    var r = this.__on, i, o = f1(t);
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
function d1(n, t, e) {
  var r = s1(n + ""), i, o = r.length, a;
  if (arguments.length < 2) {
    var c = this.node().__on;
    if (c) {
      for (var u = 0, l = c.length, f; u < l; ++u)
        for (i = 0, f = c[u]; i < o; ++i)
          if ((a = r[i]).type === f.type && a.name === f.name)
            return f.value;
    }
    return;
  }
  for (c = t ? g1 : h1, i = 0; i < o; ++i) this.each(c(r[i], t, e));
  return this;
}
function Tc(n, t, e) {
  var r = Rc(n), i = r.CustomEvent;
  typeof i == "function" ? i = new i(t, e) : (i = r.document.createEvent("Event"), e ? (i.initEvent(t, e.bubbles, e.cancelable), i.detail = e.detail) : i.initEvent(t, !1, !1)), n.dispatchEvent(i);
}
function p1(n, t) {
  return function() {
    return Tc(this, n, t);
  };
}
function v1(n, t) {
  return function() {
    return Tc(this, n, t.apply(this, arguments));
  };
}
function w1(n, t) {
  return this.each((typeof t == "function" ? v1 : p1)(n, t));
}
function* y1() {
  for (var n = this._groups, t = 0, e = n.length; t < e; ++t)
    for (var r = n[t], i = 0, o = r.length, a; i < o; ++i)
      (a = r[i]) && (yield a);
}
var M1 = [null];
function Fn(n, t) {
  this._groups = n, this._parents = t;
}
function m1() {
  return this;
}
Fn.prototype = {
  constructor: Fn,
  select: Hf,
  selectAll: Uf,
  selectChild: Jf,
  selectChildren: es,
  filter: rs,
  data: ls,
  enter: is,
  exit: ss,
  join: hs,
  merge: gs,
  selection: m1,
  order: ds,
  sort: ps,
  call: ws,
  nodes: ys,
  node: Ms,
  size: ms,
  empty: Ss,
  each: bs,
  attr: zs,
  style: Is,
  property: Cs,
  classed: Hs,
  text: Bs,
  html: Xs,
  raise: Js,
  lower: n1,
  append: t1,
  insert: r1,
  remove: o1,
  clone: u1,
  datum: l1,
  on: d1,
  dispatch: w1,
  [Symbol.iterator]: y1
};
function Ha(n) {
  return typeof n == "string" ? new Fn([[document.querySelector(n)]], [document.documentElement]) : new Fn([[n]], M1);
}
const S1 = {
  show: !0,
  style: {
    fill: "#ffffff",
    opacity: 0.15
  }
}, b1 = {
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
}, P1 = {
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
}, E1 = {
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
}, k1 = {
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
}, x1 = {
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
}, R1 = {
  fill: "#ffffff",
  opacity: 1,
  stroke: "#120450",
  // Outline
  thickness: 1.5
}, A1 = {
  show: !0,
  stroke: "#111111",
  // Line
  width: 1,
  fill: "#000000",
  // Area below horizon
  opacity: 0.05
}, z1 = {
  show: !1
}, $1 = {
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
  mw: S1,
  dsos: b1,
  stars: P1,
  planets: E1,
  constellations: k1,
  lines: x1,
  background: R1,
  horizon: A1,
  daylight: z1
};
function go(n) {
  return new Promise((t, e) => {
    n.oncomplete = n.onsuccess = () => t(n.result), n.onabort = n.onerror = () => e(n.error);
  });
}
function Ic(n, t) {
  const e = indexedDB.open(n);
  e.onupgradeneeded = () => e.result.createObjectStore(t);
  const r = go(e);
  return (i, o) => r.then((a) => o(a.transaction(t, i).objectStore(t)));
}
let ai;
function Lc() {
  return ai || (ai = Ic("keyval-store", "keyval")), ai;
}
function N1(n, t = Lc()) {
  return t("readonly", (e) => go(e.get(n)));
}
function T1(n, t, e = Lc()) {
  return e("readwrite", (r) => (r.put(t, n), go(r.transaction)));
}
const I1 = "skymaps-js-db", L1 = "skymaps-js-data", ja = Ic(I1, L1), D1 = function(n) {
  const t = {
    // Needed for planets ?
    origin: null,
    data: {},
    baseURL: n,
    fetchData: () => null
  };
  return t.fetchData = async function(e) {
    let r = null;
    if (e in Object.keys(t.data) && (r = t.data[e]), r || (r = await N1(e, ja)), !r) {
      const i = await _l.get(n + e + ".json.gz", { responseType: "arraybuffer" });
      if (i.status < 200 && i.status > 300)
        return null;
      const o = new Uint8Array(i.data);
      r = JSON.parse(ql(Cl(o))), await T1(e, r, ja);
    }
    return t.data[e] = r, r;
  }, t;
}, y = Math.PI / 180;
var $e = {
  elements: function(n) {
    var t = (n.jd - 2451545) / 36525, e = t * t, r = t * e, i = t * r, o = e * 1e-4, a = r * 1e-6, c = i * 1e-8, u = 3400.4 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 635.6 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 235.6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 218.1 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 181 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) - 39.9 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 38.4 * Math.cos(y * (233.2295 + 926533.2733 * t - 34.136 * o + 3.705 * a - 1.769 * c)) + 33.8 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) + 28.8 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 12.6 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 11.4 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) - 11.1 * Math.cos(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) - 10.2 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) + 9.7 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 9.6 * Math.cos(y * (240.6422 + 818536.1225 * t - 29.529 * o + 3.582 * a - 1.769 * c)) + 8 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 6.2 * Math.cos(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) + 6 * Math.cos(y * (173.5506 + 13358013346e-4 * t - 48.901 * o + 5.496 * a - 2.653 * c)) + 3.7 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * o + 7.287 * a - 3.538 * c)) + 3.6 * Math.cos(y * (338.9083 + 12678705281e-4 * t - 153.636 * o - 7.061 * a + 3.259 * c)) + 3.2 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * o + 21.675 * a - 10.335 * c)) - 3 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)) + 2.3 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) - 2.2 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 2 * Math.cos(y * (38.5872 + 858602.4669 * t - 138.871 * o - 8.852 * a + 4.144 * c)) - 1.8 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) - 1.7 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 1.6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 1.4 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 1.3 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)), l = -0.55 * Math.cos(y * (238.2 + 854535.2 * t)) + 0.1 * Math.cos(y * (103.2 + 377336.3 * t)) + 0.1 * Math.cos(y * (233.2 + 926533.3 * t)), f = 383397.6 + u + l * t, s = 0.014217 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) + 8551e-6 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 1383e-6 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 1353e-6 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) - 1146e-6 * Math.cos(y * (66.5106 + 349471.8432 * t - 335.112 * o - 35.715 * a + 16.854 * c)) - 915e-6 * Math.cos(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 869e-6 * Math.cos(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 628e-6 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 393e-6 * Math.cos(y * (291.5472 - 127727.0245 * t - 425.082 * o - 50.062 * a + 23.651 * c)) + 284e-6 * Math.cos(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 278e-6 * Math.cos(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 24e-5 * Math.cos(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) + 23e-5 * Math.cos(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 229e-6 * Math.cos(y * (167.2476 + 762807.1986 * t - 457.683 * o - 46.398 * a + 21.882 * c)) - 202e-6 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 19e-5 * Math.cos(y * (190.8102 - 541062.3799 * t - 302.511 * o - 39.379 * a + 18.623 * c)) + 177e-6 * Math.cos(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) + 153e-6 * Math.cos(y * (32.2842 + 285608.3309 * t - 547.653 * o - 60.746 * a + 28.679 * c)) - 137e-6 * Math.cos(y * (44.8902 + 14315966029e-4 * t + 269.911 * o + 43.043 * a - 20.392 * c)) + 122e-6 * Math.cos(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 116e-6 * Math.cos(y * (302.211 + 12400060662e-4 * t - 367.713 * o - 32.051 * a + 15.085 * c)) - 111e-6 * Math.cos(y * (203.9449 + 790671.6605 * t - 243.606 * o - 21.408 * a + 10.057 * c)) - 108e-6 * Math.cos(y * (68.9815 + 313472.7929 * t - 333.576 * o - 35.756 * a + 16.854 * c)) + 96e-6 * Math.cos(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) - 9e-5 * Math.cos(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) + 9e-5 * Math.cos(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 56e-6 * Math.cos(y * (55.8468 - 10182612475e-4 * t - 392.482 * o - 53.726 * a + 25.42 * c)) - 56e-6 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 52e-6 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 5e-5 * Math.cos(y * (133.0212 + 698943.6863 * t - 670.224 * o - 71.429 * a + 33.708 * c)) - 49e-6 * Math.cos(y * (267.9846 + 1176142554e-3 * t - 580.254 * o - 57.082 * a + 26.911 * c)) - 49e-6 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 45e-6 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) + 44e-6 * Math.cos(y * (257.3208 - 191590.5367 * t - 637.623 * o - 75.093 * a + 35.477 * c)) + 42e-6 * Math.cos(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) + 42e-6 * Math.cos(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)) + 4e-5 * Math.cos(y * (246.3642 + 22582673137e-4 * t + 24.769 * o + 21.675 * a - 10.335 * c)) - 4e-5 * Math.cos(y * (156.5838 - 604925.8921 * t - 515.053 * o - 64.41 * a + 30.448 * c)) + 36e-6 * Math.cos(y * (169.7185 + 726808.1483 * t - 456.147 * o - 46.439 * a + 21.882 * c)) + 29e-6 * Math.cos(y * (113.8717 + 17450693958e-4 * t - 63.665 * o + 7.287 * a - 3.538 * c)) - 29e-6 * Math.cos(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 28e-6 * Math.cos(y * (294.0181 - 163726.0747 * t - 423.546 * o - 50.103 * a + 23.651 * c)) + 27e-6 * Math.cos(y * (263.6238 + 381403.5993 * t - 228.841 * o - 23.199 * a + 10.941 * c)) - 26e-6 * Math.cos(y * (358.0578 + 221744.8187 * t - 760.194 * o - 85.777 * a + 40.505 * c)) - 26e-6 * Math.cos(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)), h = -22e-4 * Math.cos(y * (103.2 + 377336.3 * t)), g = 0.055544 + s + 1e-3 * t * h, d = 11776e-7 * Math.cos(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) - 971e-7 * Math.cos(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 908e-7 * Math.cos(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) + 623e-7 * Math.cos(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 483e-7 * Math.cos(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 348e-7 * Math.cos(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 316e-7 * Math.cos(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 253e-7 * Math.cos(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) - 141e-7 * Math.cos(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 127e-7 * Math.cos(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) + 117e-7 * Math.cos(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 78e-7 * Math.cos(y * (98.3124 - 151739.624 * t + 70.916 * o + 8.462 * a - 4.001 * c)) - 63e-7 * Math.cos(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 63e-7 * Math.cos(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 36e-7 * Math.cos(y * (321.5076 + 14436029027e-4 * t + 21.912 * o + 13.78 * a - 6.566 * c)) - 35e-7 * Math.cos(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 24e-7 * Math.cos(y * (149.8932 + 337465.5434 * t - 87.113 * o - 6.453 * a + 3.028 * c)) + 24e-7 * Math.cos(y * (170.9849 - 930404.9848 * t + 66.523 * o + 0.608 * a - 0.232 * c)), p = -0.0203 * Math.cos(y * (125 - 1934.1 * t)) + 34e-4 * Math.cos(y * (220.2 - 1935.5 * t)), w = 0.0449858 + d + 1e-3 * p, k = -15.448 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 9.642 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 2.721 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 2.607 * Math.sin(y * (66.5106 + 349471.8432 * t - 335.112 * o - 35.715 * a + 16.854 * c)) + 2.085 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) + 1.477 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 0.968 * Math.sin(y * (291.5472 - 127727.0245 * t - 425.082 * o - 50.062 * a + 23.651 * c)) - 0.949 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) - 0.703 * Math.sin(y * (167.2476 + 762807.1986 * t - 457.683 * o - 46.398 * a + 21.882 * c)) - 0.66 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) - 0.577 * Math.sin(y * (190.8102 - 541062.3799 * t - 302.511 * o - 39.379 * a + 18.623 * c)) - 0.524 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) - 0.482 * Math.sin(y * (32.2842 + 285608.3309 * t - 547.653 * o - 60.746 * a + 28.679 * c)) + 0.452 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 0.381 * Math.sin(y * (302.211 + 12400060662e-4 * t - 367.713 * o - 32.051 * a + 15.085 * c)) - 0.342 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 0.312 * Math.sin(y * (44.8902 + 14315966029e-4 * t + 269.911 * o + 43.043 * a - 20.392 * c)) + 0.282 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) + 0.255 * Math.sin(y * (203.9449 + 790671.6605 * t - 243.606 * o - 21.408 * a + 10.057 * c)) + 0.252 * Math.sin(y * (68.9815 + 313472.7929 * t - 333.576 * o - 35.756 * a + 16.854 * c)) - 0.211 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 0.193 * Math.sin(y * (267.9846 + 1176142554e-3 * t - 580.254 * o - 57.082 * a + 26.911 * c)) + 0.191 * Math.sin(y * (133.0212 + 698943.6863 * t - 670.224 * o - 71.429 * a + 33.708 * c)) - 0.184 * Math.sin(y * (55.8468 - 10182612475e-4 * t - 392.482 * o - 53.726 * a + 25.42 * c)) + 0.182 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) - 0.158 * Math.sin(y * (257.3208 - 191590.5367 * t - 637.623 * o - 75.093 * a + 35.477 * c)) + 0.148 * Math.sin(y * (156.5838 - 604925.8921 * t - 515.053 * o - 64.41 * a + 30.448 * c)) - 0.111 * Math.sin(y * (169.7185 + 726808.1483 * t - 456.147 * o - 46.439 * a + 21.882 * c)) + 0.101 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) + 0.1 * Math.sin(y * (358.0578 + 221744.8187 * t - 760.194 * o - 85.777 * a + 40.505 * c)) + 0.087 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) + 0.08 * Math.sin(y * (42.948 + 16533414216e-4 * t - 490.283 * o - 42.734 * a + 20.113 * c)) + 0.08 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) + 0.077 * Math.sin(y * (294.0181 - 163726.0747 * t - 423.546 * o - 50.103 * a + 23.651 * c)) - 0.073 * Math.sin(y * (280.8834 - 14954601151e-4 * t - 482.452 * o - 68.074 * a + 32.217 * c)) - 0.071 * Math.sin(y * (304.6819 + 12040070159e-4 * t - 366.177 * o - 32.092 * a + 15.085 * c)) - 0.069 * Math.sin(y * (233.7582 + 11122790417e-4 * t - 792.795 * o - 82.113 * a + 38.736 * c)) - 0.067 * Math.sin(y * (34.7551 + 249609.2807 * t - 546.117 * o - 60.787 * a + 28.679 * c)) - 0.067 * Math.sin(y * (263.6238 + 381403.5993 * t - 228.841 * o - 23.199 * a + 10.941 * c)) + 0.055 * Math.sin(y * (21.6203 - 10821247597e-4 * t - 605.023 * o - 78.757 * a + 37.246 * c)) + 0.055 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) - 0.054 * Math.sin(y * (8.7216 + 15894779094e-4 * t - 702.824 * o - 67.766 * a + 31.939 * c)) - 0.052 * Math.sin(y * (179.8536 + 19087954705e-4 * t + 359.881 * o + 57.39 * a - 27.189 * c)) - 0.05 * Math.sin(y * (98.7948 + 635080.1741 * t - 882.765 * o - 96.461 * a + 45.533 * c)) - 0.049 * Math.sin(y * (128.6604 - 95795.2683 * t - 318.812 * o - 37.547 * a + 17.738 * c)) - 0.047 * Math.sin(y * (17.3544 + 425341.6552 * t - 370.57 * o - 39.946 * a + 18.854 * c)) - 0.044 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)) - 0.043 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 0.042 * Math.sin(y * (270.4555 + 11401435037e-4 * t - 578.718 * o - 57.123 * a + 26.911 * c)) - 0.042 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) - 0.041 * Math.sin(y * (122.3573 - 668789.4043 * t - 727.594 * o - 89.441 * a + 42.274 * c)) - 0.04 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) + 0.038 * Math.sin(y * (135.4921 + 662944.6361 * t - 668.688 * o - 71.47 * a + 33.708 * c)) - 0.037 * Math.sin(y * (242.391 - 51857.2124 * t - 460.54 * o - 54.293 * a + 25.652 * c)) + 0.036 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) + 0.035 * Math.sin(y * (223.0943 - 255454.0489 * t - 850.164 * o - 100.124 * a + 47.302 * c)) - 0.034 * Math.sin(y * (193.2811 - 577061.4302 * t - 300.976 * o - 39.419 * a + 18.623 * c)) + 0.031 * Math.sin(y * (87.6023 - 918398.685 * t - 181.476 * o - 28.654 * a + 13.594 * c)), x = 2.4 * Math.sin(y * (103.2 + 377336.3 * t)), m = 83.353 + 4069.0137 * t - 103.238 * o - 12.492 * a + 5.263 * c + k + 1e-3 * t * x, S = -1.4979 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) - 0.15 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) - 0.1226 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 0.1176 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) - 0.0801 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) - 0.0616 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 0.049 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) + 0.0409 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 0.0327 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) + 0.0324 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) + 0.0196 * Math.sin(y * (98.3124 - 151739.624 * t + 70.916 * o + 8.462 * a - 4.001 * c)) + 0.018 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 0.015 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 0.015 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 78e-4 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) - 45e-4 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 44e-4 * Math.sin(y * (321.5076 + 14436029027e-4 * t + 21.912 * o + 13.78 * a - 6.566 * c)) - 42e-4 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 31e-4 * Math.sin(y * (170.9849 - 930404.9848 * t + 66.523 * o + 0.608 * a - 0.232 * c)) + 31e-4 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) + 29e-4 * Math.sin(y * (222.612 - 10422738471e-4 * t + 103.516 * o + 4.798 * a - 2.232 * c)) + 28e-4 * Math.sin(y * (184.0733 + 10024030853e-4 * t - 69.594 * o - 0.526 * a + 0.232 * c)), A = 25.9 * Math.sin(y * (125 - 1934.1 * t)) - 4.3 * Math.sin(y * (220.2 - 1935.5 * t)), v = 0.38 * Math.sin(y * (357.5 + 35999.1 * t)), M = 125.0446 - 1934.13618 * t + 20.762 * o + 2.139 * a - 1.65 * c + S + 1e-3 * (A + v * t), T = -0.92581 * Math.sin(y * (235.7004 + 890534.223 * t - 32.601 * o + 3.664 * a - 1.769 * c)) + 0.33262 * Math.sin(y * (100.737 + 413335.3554 * t - 122.571 * o - 10.684 * a + 5.028 * c)) - 0.18402 * Math.sin(y * (357.5291 + 35999.0503 * t - 1.536 * o + 0.041 * a + 0 * c)) + 0.11007 * Math.sin(y * (134.9634 + 477198.8676 * t + 89.97 * o + 14.348 * a - 6.797 * c)) - 0.06055 * Math.sin(y * (238.1713 + 854535.1727 * t - 31.065 * o + 3.623 * a - 1.769 * c)) + 0.04741 * Math.sin(y * (325.7736 - 63863.5122 * t - 212.541 * o - 25.031 * a + 11.826 * c)) - 0.03086 * Math.sin(y * (10.6638 + 13677330907e-4 * t + 57.37 * o + 18.011 * a - 8.566 * c)) + 0.02184 * Math.sin(y * (103.2079 + 377336.3051 * t - 121.035 * o - 10.724 * a + 5.028 * c)) + 0.01645 * Math.sin(y * (49.1562 - 75869.812 * t + 35.458 * o + 4.231 * a - 2.001 * c)) + 0.01022 * Math.sin(y * (233.2295 + 926533.2733 * t - 34.136 * o + 3.705 * a - 1.769 * c)) - 756e-5 * Math.sin(y * (336.4374 + 13038695784e-4 * t - 155.171 * o - 7.02 * a + 3.259 * c)) - 53e-4 * Math.sin(y * (222.5657 - 441199.8173 * t - 91.506 * o - 14.307 * a + 6.797 * c)) - 496e-5 * Math.sin(y * (162.8868 - 31931.7561 * t - 106.271 * o - 12.516 * a + 5.913 * c)) - 472e-5 * Math.sin(y * (297.8502 + 445267.1115 * t - 16.3 * o + 1.832 * a - 0.884 * c)) - 271e-5 * Math.sin(y * (240.6422 + 818536.1225 * t - 29.529 * o + 3.582 * a - 1.769 * c)) + 264e-5 * Math.sin(y * (132.4925 + 513197.9179 * t + 88.434 * o + 14.388 * a - 6.797 * c)) - 254e-5 * Math.sin(y * (186.5442 + 966404.0351 * t - 68.058 * o - 0.567 * a + 0.232 * c)) + 234e-5 * Math.sin(y * (269.9268 + 954397.7353 * t + 179.941 * o + 28.695 * a - 13.594 * c)) - 22e-4 * Math.sin(y * (13.1347 + 13317340404e-4 * t + 58.906 * o + 17.971 * a - 8.566 * c)) - 202e-5 * Math.sin(y * (355.0582 + 71998.1006 * t - 3.072 * o + 0.082 * a + 0 * c)) + 167e-5 * Math.sin(y * (328.2445 - 99862.5625 * t - 211.005 * o - 25.072 * a + 11.826 * c)) - 143e-5 * Math.sin(y * (173.5506 + 13358013346e-4 * t - 48.901 * o + 5.496 * a - 2.653 * c)) - 121e-5 * Math.sin(y * (98.2661 + 449334.4057 * t - 124.107 * o - 10.643 * a + 5.028 * c)) - 116e-5 * Math.sin(y * (145.6272 + 18449319583e-4 * t + 147.34 * o + 32.359 * a - 15.363 * c)) + 102e-5 * Math.sin(y * (105.6788 + 341337.2548 * t - 119.499 * o - 10.765 * a + 5.028 * c)) - 9e-4 * Math.sin(y * (184.1196 + 401329.0556 * t + 125.428 * o + 18.579 * a - 8.798 * c)) - 86e-5 * Math.sin(y * (338.9083 + 12678705281e-4 * t - 153.636 * o - 7.061 * a + 3.259 * c)) - 78e-5 * Math.sin(y * (111.4008 + 17810684461e-4 * t - 65.201 * o + 7.328 * a - 3.538 * c)) + 69e-5 * Math.sin(y * (323.3027 - 27864.4619 * t - 214.077 * o - 24.99 * a + 11.826 * c)) + 66e-5 * Math.sin(y * (51.6271 - 111868.8623 * t + 36.994 * o + 4.19 * a - 2.001 * c)) + 65e-5 * Math.sin(y * (38.5872 + 858602.4669 * t - 138.871 * o - 8.852 * a + 4.144 * c)) - 6e-4 * Math.sin(y * (83.3826 - 12006.2998 * t + 247.999 * o + 29.262 * a - 13.826 * c)) + 54e-5 * Math.sin(y * (201.474 + 826670.7108 * t - 245.142 * o - 21.367 * a + 10.057 * c)) - 52e-5 * Math.sin(y * (308.4192 - 489205.1674 * t + 158.029 * o + 14.915 * a - 7.029 * c)) + 48e-5 * Math.sin(y * (8.1929 + 1403732141e-3 * t + 55.834 * o + 18.052 * a - 8.566 * c)) - 41e-5 * Math.sin(y * (46.6853 - 39870.7617 * t + 33.922 * o + 4.272 * a - 2.001 * c)) - 33e-5 * Math.sin(y * (274.1928 - 553068.6797 * t - 54.513 * o - 10.116 * a + 4.797 * c)) + 3e-4 * Math.sin(y * (160.4159 + 4067.2942 * t - 107.806 * o - 12.475 * a + 5.913 * c)), _ = 3.96 * Math.sin(y * (119.7 + 131.8 * t)) + 1.96 * Math.sin(y * (125 - 1934.1 * t)), H = 0.463 * Math.sin(y * (357.5 + 35999.1 * t)) + 0.152 * Math.sin(y * (238.2 + 854535.2 * t)) - 0.071 * Math.sin(y * (27.8 + 131.8 * t)) - 0.055 * Math.sin(y * (103.2 + 377336.3 * t)) - 0.026 * Math.sin(y * (233.2 + 926533.3 * t)), N = 14 * Math.sin(y * (357.5 + 35999.1 * t)) + 5 * Math.sin(y * (238.2 + 854535.2 * t)), L = 218.31665 + 481267.88134 * t - 13.268 * o + 1.856 * a - 1.534 * c + T + 1e-3 * (_ + H * t + N * o);
    return n.a = f, n.e = g, n.i = 2 * Math.asin(w), n.w = wn.normalize(y * (m - M)), n.N = wn.normalize(y * M), n.M = wn.normalize(y * (L - m)), n;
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
function ci(n) {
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
}, Wa = {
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
}, Va = {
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
}, Ne = ["a", "e", "i", "w", "M", "L", "W", "N", "n", "ep", "ref", "lecl", "becl", "Tilt"], Dc = function() {
  var n = Wa.sol, t = "sol", e = {}, r = {}, i, o, a;
  function c(v) {
    return u(v), i === "sol" ? (r.ephemeris.x = 0, r.ephemeris.y = 0, r.ephemeris.z = 0, r.ephemeris.mag = -6, c) : (l(), c);
  }
  var u = function(v) {
    var M, T = r.ephemeris = {};
    v && (v instanceof Date ? M = new Date(v.valueOf()) : M = ci(v)), M || (M = /* @__PURE__ */ new Date()), T.jd = m(M), M = ci(e.ep), M || (M = ci("2000-01-01")), T.jd0 = m(M), T.d = T.jd - T.jd0, T.cy = T.d / 36525;
  }, l = function() {
    var v, M = r.ephemeris;
    if (i === "lun") {
      if (M = S(M), !M) return;
    } else {
      for (var T = 0; T < Ne.length; T++)
        v = Ne[T], v in e && ("d" + v in e ? M[v] = e[v] + e["d" + v] * M.cy : v in e && (M[v] = e[v]));
      "M" in M && !("dM" in M) && "n" in M && (M.M += M.n * M.d);
    }
    g(), h(), k();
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
    return arguments.length ? (t = v, n = Wa[t], c) : t;
  }, c.id = function(v) {
    return arguments.length ? (i = v, a = Va[v], c) : i;
  }, c.Name = function(v) {
    return arguments.length ? (o = v, c) : o;
  }, c.symbol = function(v) {
    return arguments.length ? (a = Va[v], c) : a;
  };
  function f(v, M) {
    for (var T = M > 1 ? v * v : -v * v, _ = M * T * v / 6, H = (1 - M) * v - _, N = 4; Math.abs(_) > 1e-15; )
      _ *= T / (N * (N + 1)), H -= _, N += 2;
    return H;
  }
  function s() {
    var v = r.ephemeris, M, T, _, H, N = v.e, L = v.M, B = 1e-8, F = 0, $ = 1.9, V = !1, J = 0;
    if (!L) return 0;
    if (N < 1 && ((L < -Math.PI || L > Math.PI) && (H = wn.normalize0(L), F = L - H, L = H), N < 0.9)) {
      M = Math.atan2(Math.sin(L), Math.cos(L) - N);
      do
        T = (M - N * Math.sin(M) - L) / (1 - N * Math.cos(M)), M -= T;
      while (Math.abs(T) > B);
      return M;
    }
    if (L < 0 && (L = -L, V = !0), M = L, B = B * Math.abs(1 - N), B < 1e-15 && (B = 1e-15), (N > 0.8 && L < Math.PI / 3 || N > 1) && (_ = L / Math.abs(1 - N), _ * _ > 6 * Math.abs(1 - N) && (L < Math.PI ? _ = Math.pow(6 * L, 1 / 3) : _ = wn.asinh(L / N)), M = _), N > 1 && L > 4 && (M = Math.log(L)), N < 1)
      for (; Math.abs($) > B; )
        J++ > 8 ? T = f(M, N) - L : T = M - N * Math.sin(M) - L, $ = -T / (1 - N * Math.cos(M)), M += $;
    else
      for (; Math.abs($) > B; )
        J++ > 7 ? T = -f(M, N) - L : T = N * wn.sinh(M) - M - L, $ = -T / (N * wn.cosh(M) - 1), M += $;
    return V ? F - M : F + M;
  }
  function h() {
    var v, M, T, _, H, N = r.ephemeris;
    N.e === 1 ? (H = N.jd0 - N.T, _ = N.w0 * H * 0.5, M = Math.pow(_ + Math.sqrt(_ * _ + 1), 1 / 3), N.v = 2 * Math.atan(M - 1 / M)) : (N.E = s(), N.e > 1 ? (v = N.e - wn.cosh(N.E), M = wn.sinh(N.E)) : (v = Math.cos(N.E) - N.e, M = Math.sin(N.E)), M *= Math.sqrt(Math.abs(1 - N.e * N.e)), N.v = Math.atan2(M, v)), T = N.q * (1 + N.e), N.r = T / (1 + N.e * Math.cos(N.v));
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
    let M = r.ephemeris, T = v.ephemeris, _ = (23.439292 - 0.0130042 * M.cy - 1667e-10 * M.cy * M.cy + 5028e-10 * M.cy * M.cy * M.cy) * bt, H = Math.sin(_), N = Math.cos(_);
    var L = i === "lun" ? {} : { x: T.x, y: T.y, z: T.z };
    M.xeq = M.x - L.x, M.yeq = (M.y - L.y) * N - (M.z - L.z) * H, M.zeq = (M.y - L.y) * H + (M.z - L.z) * N, M.ra = wn.normalize(Math.atan2(M.yeq, M.xeq)), M.dec = Math.atan2(M.zeq, Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq)), i === "lun" && (M = A(M, T)), M.pos = [M.ra / bt, M.dec / bt], M.rt = Math.sqrt(M.xeq * M.xeq + M.yeq * M.yeq + M.zeq * M.zeq), i !== "sol" && (M.mag = w());
  }
  function w() {
    var v = r.ephemeris, M = v.r, T = v.rt, _ = Math.acos((M * M + T * T - 1) / (2 * M * T)), H = 0.666 * ((1 - _ / Math.PI) * Math.cos(_) + 1 / Math.PI * Math.sin(_)), N = r.H * 1 + 5 * Math.log(M * T) * Math.LOG10E - 2.5 * Math.log(H) * Math.LOG10E;
    return N;
  }
  function k() {
    var v = r.ephemeris, M = v.v + v.w;
    return v.x = v.r * (Math.cos(v.N) * Math.cos(M) - Math.sin(v.N) * Math.sin(M) * Math.cos(v.i)), v.y = v.r * (Math.sin(v.N) * Math.cos(M) + Math.cos(v.N) * Math.sin(M) * Math.cos(v.i)), v.z = v.r * (Math.sin(M) * Math.sin(v.i)), r;
  }
  function x() {
    var v = r.ephemeris, M = Math.atan2(v.y, v.x), T = Math.atan2(v.z, Math.sqrt(v.x * v.x + v.y * v.y));
    return v.l = wn.normalize(M), v.b = T, r;
  }
  function m(v) {
    var M = v.getUTCFullYear(), T = v.getUTCMonth() + 1, _ = v.getUTCDate(), H = (v.getUTCHours() - 12 + v.getUTCMinutes() / 60 + v.getUTCSeconds() / 3600) / 24, N = -4799;
    if (M < N) return -1;
    var L = Math.floor((14 - T) / 12), B = M + 4800 - L, F = T + 12 * L - 3, $ = _ + Math.floor((153 * F + 2) / 5) + 365 * B + Math.floor(B / 4) - Math.floor(B / 100) + Math.floor(B / 400) - 32045;
    return $ + H;
  }
  function S(v) {
    if (typeof $e < "u") return $e.elements(v);
  }
  function A(v, M) {
    if (x(), typeof $e < "u") return $e.corr(v, M);
  }
  return c;
};
function _1(n) {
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
function q1(n, t) {
  const e = [];
  for (let r in n) {
    if (!Object.keys(n).includes(r) || t.planets.which.indexOf(r) === -1)
      continue;
    const i = Dc().id(r);
    i.elements(n[r].elements[0]).params(n[r]), r !== "ter" && e.push(i);
  }
  return e;
}
function C1() {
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
  }, t = Dc().id("ter");
  return t.elements(n.elements[0]).params(n), t;
}
const F1 = {
  equatorial: [0, 0, 0],
  ecliptic: [-90, 23.4393, 90].map((n) => n * ht),
  "inverse ecliptic": [90, 23.4393, -90].map((n) => n * ht),
  galactic: [-167.1405, 62.8717, 122.9319].map((n) => n * ht),
  "inverse galactic": [122.9319, 62.8717, -167.1405].map((n) => n * ht),
  supergalactic: [283.7542, 74.2911, 26.4504].map((n) => n * ht),
  "inverse supergalactic": [26.4504, 74.2911, 283.7542].map((n) => n * ht)
}, G1 = {
  equatorial: [0, 90],
  ecliptic: [-90, 66.5607],
  galactic: [-167.1405, 27.1283],
  supergalactic: [-76.2458, 15.7089],
  mars: [-42.3186, 52.8865]
};
function O1(n, t) {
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
  let f;
  e !== 0 || r !== 0 ? f = Math.atan2(r, e) : f = a - Math.PI;
  let s = l + f;
  s > Math.PI && (s -= Math.PI * 2);
  let h;
  return a % Math.PI === 0 ? (h = c + Math.cos(a) * u, h > Math.PI / 2 && (h = Math.PI - h), h < -Math.PI / 2 && (h = -Math.PI - h)) : (i = Math.sin(c) * Math.cos(u) + Math.cos(c) * Math.sin(u) * Math.cos(a), Math.abs(i) > 0.99 ? (h = Math.abs(Math.acos(Math.sqrt(e * e + r * r))), i < 0 && (h *= -1)) : h = Math.asin(i)), [s, h, 0];
}
function _c(n, t) {
  return O1(n.map((e) => e * ht), t).map((e) => e / ht);
}
function Ti(n, t) {
  return n.map((e) => _c(e, t));
}
function Ba(n, t) {
  return n.map((e) => Ti(e, t));
}
function pt(n, t, e) {
  if (e === "equatorial")
    return t;
  let r = [];
  const i = F1[e];
  switch (n) {
    case "Point":
      r = _c(t, i);
      break;
    case "LineString":
      r.push(Ti(t, i));
      break;
    case "MultiLineString":
      r = Ba(t, i);
      break;
    case "Polygon":
      r.push(Ti(t[0], i));
      break;
    case "MultiPolygon":
      r.push(Ba(t[0], i));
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
}, H1 = function(n, t, e) {
  const r = Fl.getJulianDay(n), i = Gl.transformHorizontalToEquatorial(r, t, e);
  return ne(i);
}, j1 = function(n) {
  const t = qc($1, {});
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
      zoom: { extent: Df, level: _f }
    },
    dataLoader: D1(t.dataurl),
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
    customData: Sc,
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
function W1(n) {
  n.parentElement = "#onekiloparsec-skymaps-js", n.canvas = Ha(n.parentElement).append("canvas").style("position", "relative"), n.ctx = n.canvas.node().getContext("2d"), n.container = Ha(n.parentElement).append("container");
}
function qc(n, t) {
  var e, r, i, o, a, c, u, l, f, s, h, g;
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
        ...(u = t.constellations) == null ? void 0 : u.boundStyle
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
        ...(l = t.lines) == null ? void 0 : l.graticule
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
function V1(n, t) {
  return Math.round(Math.pow(10, t) * n) / Math.pow(10, t);
}
function rr(n) {
  if (n === null || n.length <= 0)
    return [0, 0, 0];
  const t = [0, 0, 0];
  return n[2] || (n[2] = 0), [t[0] - n[0], t[1] - n[1], t[2] + n[2]];
}
function B1(n, t) {
  const e = Math.PI * 2, r = Math.PI / 180;
  return n = (n * r + e) % e, t = (t * r + e) % e, Math.abs(n - t) > Math.PI && (n > t ? n = n - e : t > n && (t = t - e)), fo(n / r, t / r);
}
function U1(n, t) {
  const e = pt("Point", ne(n), t);
  return e[2] = 0, e;
}
function Z1(n, t, e, r) {
  const i = pt("Point", H1(t, n, e), r);
  return i[2] = 0, i;
}
function ir(n, t, e) {
  const r = Z1({ altitude: 90, azimuth: 0 }, n, t, e);
  return r[2] = 0, r;
}
function Y1(n) {
  const t = -n[1];
  let e = n[0] + 180;
  return e > 180 && (e -= 360), [e, t - 1e-3];
}
function Wn(n, t) {
  for (let e of t)
    n.container.selectAll(n.parentElement + " ." + e).remove();
}
function X1(n) {
  Wn(n, ["graticule", "graticule_lon", "graticule_lat"]);
}
function Q1(n) {
  Wn(n, Object.keys(n.config.lines).filter((t) => t !== "graticule"));
}
function J1(n) {
  Wn(n, ["mw", "mwbg"]);
}
function K1(n) {
  Wn(n, ["constname"]);
}
function n2(n) {
  Wn(n, ["boundaryline"]);
}
function t2(n) {
  Wn(n, ["constline"]);
}
function e2(n) {
  n.drawComponents.stars = [], Wn(n, ["star"]);
}
function r2(n) {
  n.drawComponents.dsos = [], Wn(n, ["dso"]);
}
function i2(n) {
  Wn(n, ["planet"]);
}
var j = 1e-6, se = 1e-12, X = Math.PI, sn = X / 2, or = X / 4, Rn = X * 2, on = 180 / X, W = X / 180, nn = Math.abs, jt = Math.atan, An = Math.atan2, G = Math.cos, Te = Math.ceil, Cc = Math.exp, Ii = Math.hypot, ar = Math.log, ui = Math.pow, C = Math.sin, Cn = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, vn = Math.sqrt, po = Math.tan;
function Fc(n) {
  return n > 1 ? 0 : n < -1 ? X : Math.acos(n);
}
function zn(n) {
  return n > 1 ? sn : n < -1 ? -sn : Math.asin(n);
}
function Ua(n) {
  return (n = C(n / 2)) * n;
}
function un() {
}
function cr(n, t) {
  n && Ya.hasOwnProperty(n.type) && Ya[n.type](n, t);
}
var Za = {
  Feature: function(n, t) {
    cr(n.geometry, t);
  },
  FeatureCollection: function(n, t) {
    for (var e = n.features, r = -1, i = e.length; ++r < i; ) cr(e[r].geometry, t);
  }
}, Ya = {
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
    Li(n.coordinates, t, 0);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) Li(e[r], t, 0);
  },
  Polygon: function(n, t) {
    Xa(n.coordinates, t);
  },
  MultiPolygon: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) Xa(e[r], t);
  },
  GeometryCollection: function(n, t) {
    for (var e = n.geometries, r = -1, i = e.length; ++r < i; ) cr(e[r], t);
  }
};
function Li(n, t, e) {
  var r = -1, i = n.length - e, o;
  for (t.lineStart(); ++r < i; ) o = n[r], t.point(o[0], o[1], o[2]);
  t.lineEnd();
}
function Xa(n, t) {
  var e = -1, r = n.length;
  for (t.polygonStart(); ++e < r; ) Li(n[e], t, 1);
  t.polygonEnd();
}
function Nn(n, t) {
  n && Za.hasOwnProperty(n.type) ? Za[n.type](n, t) : cr(n, t);
}
var ur = new mn(), lr = new mn(), Gc, Oc, Di, _i, qi, Qn = {
  point: un,
  lineStart: un,
  lineEnd: un,
  polygonStart: function() {
    ur = new mn(), Qn.lineStart = o2, Qn.lineEnd = a2;
  },
  polygonEnd: function() {
    var n = +ur;
    lr.add(n < 0 ? Rn + n : n), this.lineStart = this.lineEnd = this.point = un;
  },
  sphere: function() {
    lr.add(Rn);
  }
};
function o2() {
  Qn.point = c2;
}
function a2() {
  Hc(Gc, Oc);
}
function c2(n, t) {
  Qn.point = Hc, Gc = n, Oc = t, n *= W, t *= W, Di = n, _i = G(t = t / 2 + or), qi = C(t);
}
function Hc(n, t) {
  n *= W, t *= W, t = t / 2 + or;
  var e = n - Di, r = e >= 0 ? 1 : -1, i = r * e, o = G(t), a = C(t), c = qi * a, u = _i * o + c * G(i), l = c * r * C(i);
  ur.add(An(l, u)), Di = n, _i = o, qi = a;
}
function u2(n) {
  return lr = new mn(), Nn(n, Qn), lr * 2;
}
function fr(n) {
  return [An(n[1], n[0]), zn(n[2])];
}
function kt(n) {
  var t = n[0], e = n[1], r = G(e);
  return [r * G(t), r * C(t), C(e)];
}
function Ie(n, t) {
  return n[0] * t[0] + n[1] * t[1] + n[2] * t[2];
}
function qt(n, t) {
  return [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]];
}
function li(n, t) {
  n[0] += t[0], n[1] += t[1], n[2] += t[2];
}
function Le(n, t) {
  return [n[0] * t, n[1] * t, n[2] * t];
}
function sr(n) {
  var t = vn(n[0] * n[0] + n[1] * n[1] + n[2] * n[2]);
  n[0] /= t, n[1] /= t, n[2] /= t;
}
var cn, $n, fn, Dn, St, jc, Wc, Lt, te, gt, ct, et = {
  point: Ci,
  lineStart: Qa,
  lineEnd: Ja,
  polygonStart: function() {
    et.point = Bc, et.lineStart = l2, et.lineEnd = f2, te = new mn(), Qn.polygonStart();
  },
  polygonEnd: function() {
    Qn.polygonEnd(), et.point = Ci, et.lineStart = Qa, et.lineEnd = Ja, ur < 0 ? (cn = -(fn = 180), $n = -(Dn = 90)) : te > j ? Dn = 90 : te < -j && ($n = -90), ct[0] = cn, ct[1] = fn;
  },
  sphere: function() {
    cn = -(fn = 180), $n = -(Dn = 90);
  }
};
function Ci(n, t) {
  gt.push(ct = [cn = n, fn = n]), t < $n && ($n = t), t > Dn && (Dn = t);
}
function Vc(n, t) {
  var e = kt([n * W, t * W]);
  if (Lt) {
    var r = qt(Lt, e), i = [r[1], -r[0], 0], o = qt(i, r);
    sr(o), o = fr(o);
    var a = n - St, c = a > 0 ? 1 : -1, u = o[0] * on * c, l, f = nn(a) > 180;
    f ^ (c * St < u && u < c * n) ? (l = o[1] * on, l > Dn && (Dn = l)) : (u = (u + 360) % 360 - 180, f ^ (c * St < u && u < c * n) ? (l = -o[1] * on, l < $n && ($n = l)) : (t < $n && ($n = t), t > Dn && (Dn = t))), f ? n < St ? Ln(cn, n) > Ln(cn, fn) && (fn = n) : Ln(n, fn) > Ln(cn, fn) && (cn = n) : fn >= cn ? (n < cn && (cn = n), n > fn && (fn = n)) : n > St ? Ln(cn, n) > Ln(cn, fn) && (fn = n) : Ln(n, fn) > Ln(cn, fn) && (cn = n);
  } else
    gt.push(ct = [cn = n, fn = n]);
  t < $n && ($n = t), t > Dn && (Dn = t), Lt = e, St = n;
}
function Qa() {
  et.point = Vc;
}
function Ja() {
  ct[0] = cn, ct[1] = fn, et.point = Ci, Lt = null;
}
function Bc(n, t) {
  if (Lt) {
    var e = n - St;
    te.add(nn(e) > 180 ? e + (e > 0 ? 360 : -360) : e);
  } else
    jc = n, Wc = t;
  Qn.point(n, t), Vc(n, t);
}
function l2() {
  Qn.lineStart();
}
function f2() {
  Bc(jc, Wc), Qn.lineEnd(), nn(te) > j && (cn = -(fn = 180)), ct[0] = cn, ct[1] = fn, Lt = null;
}
function Ln(n, t) {
  return (t -= n) < 0 ? t + 360 : t;
}
function s2(n, t) {
  return n[0] - t[0];
}
function Ka(n, t) {
  return n[0] <= n[1] ? n[0] <= t && t <= n[1] : t < n[0] || n[1] < t;
}
function Uc(n) {
  var t, e, r, i, o, a, c;
  if (Dn = fn = -(cn = $n = 1 / 0), gt = [], Nn(n, et), e = gt.length) {
    for (gt.sort(s2), t = 1, r = gt[0], o = [r]; t < e; ++t)
      i = gt[t], Ka(r, i[0]) || Ka(r, i[1]) ? (Ln(r[0], i[1]) > Ln(r[0], r[1]) && (r[1] = i[1]), Ln(i[0], r[1]) > Ln(r[0], r[1]) && (r[0] = i[0])) : o.push(r = i);
    for (a = -1 / 0, e = o.length - 1, t = 0, r = o[e]; t <= e; r = i, ++t)
      i = o[t], (c = Ln(r[1], i[0])) > a && (a = c, cn = i[0], fn = r[1]);
  }
  return gt = ct = null, cn === 1 / 0 || $n === 1 / 0 ? [[NaN, NaN], [NaN, NaN]] : [[cn, $n], [fn, Dn]];
}
var Zt, hr, gr, dr, pr, vr, wr, yr, Fi, Gi, Oi, Zc, Yc, Pn, En, kn, jn = {
  sphere: un,
  point: vo,
  lineStart: n0,
  lineEnd: t0,
  polygonStart: function() {
    jn.lineStart = d2, jn.lineEnd = p2;
  },
  polygonEnd: function() {
    jn.lineStart = n0, jn.lineEnd = t0;
  }
};
function vo(n, t) {
  n *= W, t *= W;
  var e = G(t);
  Se(e * G(n), e * C(n), C(t));
}
function Se(n, t, e) {
  ++Zt, gr += (n - gr) / Zt, dr += (t - dr) / Zt, pr += (e - pr) / Zt;
}
function n0() {
  jn.point = h2;
}
function h2(n, t) {
  n *= W, t *= W;
  var e = G(t);
  Pn = e * G(n), En = e * C(n), kn = C(t), jn.point = g2, Se(Pn, En, kn);
}
function g2(n, t) {
  n *= W, t *= W;
  var e = G(t), r = e * G(n), i = e * C(n), o = C(t), a = An(vn((a = En * o - kn * i) * a + (a = kn * r - Pn * o) * a + (a = Pn * i - En * r) * a), Pn * r + En * i + kn * o);
  hr += a, vr += a * (Pn + (Pn = r)), wr += a * (En + (En = i)), yr += a * (kn + (kn = o)), Se(Pn, En, kn);
}
function t0() {
  jn.point = vo;
}
function d2() {
  jn.point = v2;
}
function p2() {
  Xc(Zc, Yc), jn.point = vo;
}
function v2(n, t) {
  Zc = n, Yc = t, n *= W, t *= W, jn.point = Xc;
  var e = G(t);
  Pn = e * G(n), En = e * C(n), kn = C(t), Se(Pn, En, kn);
}
function Xc(n, t) {
  n *= W, t *= W;
  var e = G(t), r = e * G(n), i = e * C(n), o = C(t), a = En * o - kn * i, c = kn * r - Pn * o, u = Pn * i - En * r, l = Ii(a, c, u), f = zn(l), s = l && -f / l;
  Fi.add(s * a), Gi.add(s * c), Oi.add(s * u), hr += f, vr += f * (Pn + (Pn = r)), wr += f * (En + (En = i)), yr += f * (kn + (kn = o)), Se(Pn, En, kn);
}
function Wt(n) {
  Zt = hr = gr = dr = pr = vr = wr = yr = 0, Fi = new mn(), Gi = new mn(), Oi = new mn(), Nn(n, jn);
  var t = +Fi, e = +Gi, r = +Oi, i = Ii(t, e, r);
  return i < se && (t = vr, e = wr, r = yr, hr < j && (t = gr, e = dr, r = pr), i = Ii(t, e, r), i < se) ? [NaN, NaN] : [An(e, t) * on, zn(r / i) * on];
}
function $t(n) {
  return function() {
    return n;
  };
}
function Hi(n, t) {
  function e(r, i) {
    return r = n(r, i), t(r[0], r[1]);
  }
  return n.invert && t.invert && (e.invert = function(r, i) {
    return r = t.invert(r, i), r && n.invert(r[0], r[1]);
  }), e;
}
function ji(n, t) {
  return nn(n) > X && (n -= Math.round(n / Rn) * Rn), [n, t];
}
ji.invert = ji;
function wo(n, t, e) {
  return (n %= Rn) ? t || e ? Hi(r0(n), i0(t, e)) : r0(n) : t || e ? i0(t, e) : ji;
}
function e0(n) {
  return function(t, e) {
    return t += n, nn(t) > X && (t -= Math.round(t / Rn) * Rn), [t, e];
  };
}
function r0(n) {
  var t = e0(n);
  return t.invert = e0(-n), t;
}
function i0(n, t) {
  var e = G(n), r = C(n), i = G(t), o = C(t);
  function a(c, u) {
    var l = G(u), f = G(c) * l, s = C(c) * l, h = C(u), g = h * e + f * r;
    return [
      An(s * i - g * o, f * e - h * r),
      zn(g * i + s * o)
    ];
  }
  return a.invert = function(c, u) {
    var l = G(u), f = G(c) * l, s = C(c) * l, h = C(u), g = h * i - s * o;
    return [
      An(s * i + h * o, f * e + g * r),
      zn(g * e - f * r)
    ];
  }, a;
}
function Ct(n) {
  n = wo(n[0] * W, n[1] * W, n.length > 2 ? n[2] * W : 0);
  function t(e) {
    return e = n(e[0] * W, e[1] * W), e[0] *= on, e[1] *= on, e;
  }
  return t.invert = function(e) {
    return e = n.invert(e[0] * W, e[1] * W), e[0] *= on, e[1] *= on, e;
  }, t;
}
function Qc(n, t, e, r, i, o) {
  if (e) {
    var a = G(t), c = C(t), u = r * e;
    i == null ? (i = t + r * Rn, o = t - u / 2) : (i = o0(a, i), o = o0(a, o), (r > 0 ? i < o : i > o) && (i += r * Rn));
    for (var l, f = i; r > 0 ? f > o : f < o; f -= u)
      l = fr([a, -c * G(f), -c * C(f)]), n.point(l[0], l[1]);
  }
}
function o0(n, t) {
  t = kt(t), t[0] -= n, sr(t);
  var e = Fc(-t[1]);
  return ((-t[2] < 0 ? -e : e) + Rn - j) % Rn;
}
function he() {
  var n = $t([0, 0]), t = $t(90), e = $t(2), r, i, o = { point: a };
  function a(u, l) {
    r.push(u = i(u, l)), u[0] *= on, u[1] *= on;
  }
  function c() {
    var u = n.apply(this, arguments), l = t.apply(this, arguments) * W, f = e.apply(this, arguments) * W;
    return r = [], i = wo(-u[0] * W, -u[1] * W, 0).invert, Qc(o, l, f, 1), u = { type: "Polygon", coordinates: [r] }, r = i = null, u;
  }
  return c.center = function(u) {
    return arguments.length ? (n = typeof u == "function" ? u : $t([+u[0], +u[1]]), c) : n;
  }, c.radius = function(u) {
    return arguments.length ? (t = typeof u == "function" ? u : $t(+u), c) : t;
  }, c.precision = function(u) {
    return arguments.length ? (e = typeof u == "function" ? u : $t(+u), c) : e;
  }, c;
}
function Jc() {
  var n = [], t;
  return {
    point: function(e, r, i) {
      t.push([e, r, i]);
    },
    lineStart: function() {
      n.push(t = []);
    },
    lineEnd: un,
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
  return nn(n[0] - t[0]) < j && nn(n[1] - t[1]) < j;
}
function De(n, t, e, r) {
  this.x = n, this.z = t, this.o = e, this.e = r, this.v = !1, this.n = this.p = null;
}
function Kc(n, t, e, r, i) {
  var o = [], a = [], c, u;
  if (n.forEach(function(d) {
    if (!((p = d.length - 1) <= 0)) {
      var p, w = d[0], k = d[p], x;
      if (He(w, k)) {
        if (!w[2] && !k[2]) {
          for (i.lineStart(), c = 0; c < p; ++c) i.point((w = d[c])[0], w[1]);
          i.lineEnd();
          return;
        }
        k[0] += 2 * j;
      }
      o.push(x = new De(w, d, null, !0)), a.push(x.o = new De(w, null, x, !1)), o.push(x = new De(k, d, null, !1)), a.push(x.o = new De(k, null, x, !0));
    }
  }), !!o.length) {
    for (a.sort(t), a0(o), a0(a), c = 0, u = a.length; c < u; ++c)
      a[c].e = e = !e;
    for (var l = o[0], f, s; ; ) {
      for (var h = l, g = !0; h.v; ) if ((h = h.n) === l) return;
      f = h.z, i.lineStart();
      do {
        if (h.v = h.o.v = !0, h.e) {
          if (g)
            for (c = 0, u = f.length; c < u; ++c) i.point((s = f[c])[0], s[1]);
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
function a0(n) {
  if (t = n.length) {
    for (var t, e = 0, r = n[0], i; ++e < t; )
      r.n = i = n[e], i.p = r, r = i;
    r.n = i = n[0], i.p = r;
  }
}
function fi(n) {
  return nn(n[0]) <= X ? n[0] : Cn(n[0]) * ((nn(n[0]) + X) % Rn - X);
}
function nu(n, t) {
  var e = fi(t), r = t[1], i = C(r), o = [C(e), -G(e), 0], a = 0, c = 0, u = new mn();
  i === 1 ? r = sn + j : i === -1 && (r = -sn - j);
  for (var l = 0, f = n.length; l < f; ++l)
    if (h = (s = n[l]).length)
      for (var s, h, g = s[h - 1], d = fi(g), p = g[1] / 2 + or, w = C(p), k = G(p), x = 0; x < h; ++x, d = S, w = v, k = M, g = m) {
        var m = s[x], S = fi(m), A = m[1] / 2 + or, v = C(A), M = G(A), T = S - d, _ = T >= 0 ? 1 : -1, H = _ * T, N = H > X, L = w * v;
        if (u.add(An(L * _ * C(H), k * M + L * G(H))), a += N ? T + _ * Rn : T, N ^ d >= e ^ S >= e) {
          var B = qt(kt(g), kt(m));
          sr(B);
          var F = qt(o, B);
          sr(F);
          var $ = (N ^ T >= 0 ? -1 : 1) * zn(F[2]);
          (r > $ || r === $ && (B[0] || B[1])) && (c += N ^ T >= 0 ? 1 : -1);
        }
      }
  return (a < -j || a < j && u < -se) ^ c & 1;
}
function tu(n, t, e, r) {
  return function(i) {
    var o = t(i), a = Jc(), c = t(a), u = !1, l, f, s, h = {
      point: g,
      lineStart: p,
      lineEnd: w,
      polygonStart: function() {
        h.point = k, h.lineStart = x, h.lineEnd = m, f = [], l = [];
      },
      polygonEnd: function() {
        h.point = g, h.lineStart = p, h.lineEnd = w, f = uo(f);
        var S = nu(l, r);
        f.length ? (u || (i.polygonStart(), u = !0), Kc(f, y2, S, e, i)) : S && (u || (i.polygonStart(), u = !0), i.lineStart(), e(null, null, 1, i), i.lineEnd()), u && (i.polygonEnd(), u = !1), f = l = null;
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
    function k(S, A) {
      s.push([S, A]), c.point(S, A);
    }
    function x() {
      c.lineStart(), s = [];
    }
    function m() {
      k(s[0][0], s[0][1]), c.lineEnd();
      var S = c.clean(), A = a.result(), v, M = A.length, T, _, H;
      if (s.pop(), l.push(s), s = null, !!M) {
        if (S & 1) {
          if (_ = A[0], (T = _.length - 1) > 0) {
            for (u || (i.polygonStart(), u = !0), i.lineStart(), v = 0; v < T; ++v) i.point((H = _[v])[0], H[1]);
            i.lineEnd();
          }
          return;
        }
        M > 1 && S & 2 && A.push(A.pop().concat(A.shift())), f.push(A.filter(w2));
      }
    }
    return h;
  };
}
function w2(n) {
  return n.length > 1;
}
function y2(n, t) {
  return ((n = n.x)[0] < 0 ? n[1] - sn - j : sn - n[1]) - ((t = t.x)[0] < 0 ? t[1] - sn - j : sn - t[1]);
}
const Wi = tu(
  function() {
    return !0;
  },
  M2,
  S2,
  [-X, -sn]
);
function M2(n) {
  var t = NaN, e = NaN, r = NaN, i;
  return {
    lineStart: function() {
      n.lineStart(), i = 1;
    },
    point: function(o, a) {
      var c = o > 0 ? X : -X, u = nn(o - t);
      nn(u - X) < j ? (n.point(t, e = (e + a) / 2 > 0 ? sn : -sn), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), n.point(o, e), i = 0) : r !== c && u >= X && (nn(t - r) < j && (t -= r * j), nn(o - c) < j && (o -= c * j), e = m2(t, e, o, a), n.point(r, e), n.lineEnd(), n.lineStart(), n.point(c, e), i = 0), n.point(t = o, e = a), r = c;
    },
    lineEnd: function() {
      n.lineEnd(), t = e = NaN;
    },
    clean: function() {
      return 2 - i;
    }
  };
}
function m2(n, t, e, r) {
  var i, o, a = C(n - e);
  return nn(a) > j ? jt((C(t) * (o = G(r)) * C(e) - C(r) * (i = G(t)) * C(n)) / (i * o * a)) : (t + r) / 2;
}
function S2(n, t, e, r) {
  var i;
  if (n == null)
    i = e * sn, r.point(-X, i), r.point(0, i), r.point(X, i), r.point(X, 0), r.point(X, -i), r.point(0, -i), r.point(-X, -i), r.point(-X, 0), r.point(-X, i);
  else if (nn(n[0] - t[0]) > j) {
    var o = n[0] < t[0] ? X : -X;
    i = e * o / 2, r.point(-o, i), r.point(0, i), r.point(o, i);
  } else
    r.point(t[0], t[1]);
}
function eu(n) {
  var t = G(n), e = 2 * W, r = t > 0, i = nn(t) > j;
  function o(f, s, h, g) {
    Qc(g, n, e, h, f, s);
  }
  function a(f, s) {
    return G(f) * G(s) > t;
  }
  function c(f) {
    var s, h, g, d, p;
    return {
      lineStart: function() {
        d = g = !1, p = 1;
      },
      point: function(w, k) {
        var x = [w, k], m, S = a(w, k), A = r ? S ? 0 : l(w, k) : S ? l(w + (w < 0 ? X : -X), k) : 0;
        if (!s && (d = g = S) && f.lineStart(), S !== g && (m = u(s, x), (!m || He(s, m) || He(x, m)) && (x[2] = 1)), S !== g)
          p = 0, S ? (f.lineStart(), m = u(x, s), f.point(m[0], m[1])) : (m = u(s, x), f.point(m[0], m[1], 2), f.lineEnd()), s = m;
        else if (i && s && r ^ S) {
          var v;
          !(A & h) && (v = u(x, s, !0)) && (p = 0, r ? (f.lineStart(), f.point(v[0][0], v[0][1]), f.point(v[1][0], v[1][1]), f.lineEnd()) : (f.point(v[1][0], v[1][1]), f.lineEnd(), f.lineStart(), f.point(v[0][0], v[0][1], 3)));
        }
        S && (!s || !He(s, x)) && f.point(x[0], x[1]), s = x, g = S, h = A;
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
  function u(f, s, h) {
    var g = kt(f), d = kt(s), p = [1, 0, 0], w = qt(g, d), k = Ie(w, w), x = w[0], m = k - x * x;
    if (!m) return !h && f;
    var S = t * k / m, A = -t * x / m, v = qt(p, w), M = Le(p, S), T = Le(w, A);
    li(M, T);
    var _ = v, H = Ie(M, _), N = Ie(_, _), L = H * H - N * (Ie(M, M) - 1);
    if (!(L < 0)) {
      var B = vn(L), F = Le(_, (-H - B) / N);
      if (li(F, M), F = fr(F), !h) return F;
      var $ = f[0], V = s[0], J = f[1], en = s[1], rn;
      V < $ && (rn = $, $ = V, V = rn);
      var an = V - $, dn = nn(an - X) < j, Sn = dn || an < j;
      if (!dn && en < J && (rn = J, J = en, en = rn), Sn ? dn ? J + en > 0 ^ F[1] < (nn(F[0] - $) < j ? J : en) : J <= F[1] && F[1] <= en : an > X ^ ($ <= F[0] && F[0] <= V)) {
        var bn = Le(_, (-H + B) / N);
        return li(bn, M), [F, fr(bn)];
      }
    }
  }
  function l(f, s) {
    var h = r ? n : X - n, g = 0;
    return f < -h ? g |= 1 : f > h && (g |= 2), s < -h ? g |= 4 : s > h && (g |= 8), g;
  }
  return tu(a, c, o, r ? [0, -n] : [-X, n - X]);
}
function b2(n, t, e, r, i, o) {
  var a = n[0], c = n[1], u = t[0], l = t[1], f = 0, s = 1, h = u - a, g = l - c, d;
  if (d = e - a, !(!h && d > 0)) {
    if (d /= h, h < 0) {
      if (d < f) return;
      d < s && (s = d);
    } else if (h > 0) {
      if (d > s) return;
      d > f && (f = d);
    }
    if (d = i - a, !(!h && d < 0)) {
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
        if (d = o - c, !(!g && d < 0)) {
          if (d /= g, g < 0) {
            if (d > s) return;
            d > f && (f = d);
          } else if (g > 0) {
            if (d < f) return;
            d < s && (s = d);
          }
          return f > 0 && (n[0] = a + f * h, n[1] = c + f * g), s < 1 && (t[0] = a + s * h, t[1] = c + s * g), !0;
        }
      }
    }
  }
}
var Yt = 1e9, _e = -Yt;
function Fr(n, t, e, r) {
  function i(l, f) {
    return n <= l && l <= e && t <= f && f <= r;
  }
  function o(l, f, s, h) {
    var g = 0, d = 0;
    if (l == null || (g = a(l, s)) !== (d = a(f, s)) || u(l, f) < 0 ^ s > 0)
      do
        h.point(g === 0 || g === 3 ? n : e, g > 1 ? r : t);
      while ((g = (g + s + 4) % 4) !== d);
    else
      h.point(f[0], f[1]);
  }
  function a(l, f) {
    return nn(l[0] - n) < j ? f > 0 ? 0 : 3 : nn(l[0] - e) < j ? f > 0 ? 2 : 1 : nn(l[1] - t) < j ? f > 0 ? 1 : 0 : f > 0 ? 3 : 2;
  }
  function c(l, f) {
    return u(l.x, f.x);
  }
  function u(l, f) {
    var s = a(l, 1), h = a(f, 1);
    return s !== h ? s - h : s === 0 ? f[1] - l[1] : s === 1 ? l[0] - f[0] : s === 2 ? l[1] - f[1] : f[0] - l[0];
  }
  return function(l) {
    var f = l, s = Jc(), h, g, d, p, w, k, x, m, S, A, v, M = {
      point: T,
      lineStart: L,
      lineEnd: B,
      polygonStart: H,
      polygonEnd: N
    };
    function T($, V) {
      i($, V) && f.point($, V);
    }
    function _() {
      for (var $ = 0, V = 0, J = g.length; V < J; ++V)
        for (var en = g[V], rn = 1, an = en.length, dn = en[0], Sn, bn, mt = dn[0], nt = dn[1]; rn < an; ++rn)
          Sn = mt, bn = nt, dn = en[rn], mt = dn[0], nt = dn[1], bn <= r ? nt > r && (mt - Sn) * (r - bn) > (nt - bn) * (n - Sn) && ++$ : nt <= r && (mt - Sn) * (r - bn) < (nt - bn) * (n - Sn) && --$;
      return $;
    }
    function H() {
      f = s, h = [], g = [], v = !0;
    }
    function N() {
      var $ = _(), V = v && $, J = (h = uo(h)).length;
      (V || J) && (l.polygonStart(), V && (l.lineStart(), o(null, null, 1, l), l.lineEnd()), J && Kc(h, c, $, o, l), l.polygonEnd()), f = l, h = g = d = null;
    }
    function L() {
      M.point = F, g && g.push(d = []), A = !0, S = !1, x = m = NaN;
    }
    function B() {
      h && (F(p, w), k && S && s.rejoin(), h.push(s.result())), M.point = T, S && f.lineEnd();
    }
    function F($, V) {
      var J = i($, V);
      if (g && d.push([$, V]), A)
        p = $, w = V, k = J, A = !1, J && (f.lineStart(), f.point($, V));
      else if (J && S) f.point($, V);
      else {
        var en = [x = Math.max(_e, Math.min(Yt, x)), m = Math.max(_e, Math.min(Yt, m))], rn = [$ = Math.max(_e, Math.min(Yt, $)), V = Math.max(_e, Math.min(Yt, V))];
        b2(en, rn, n, t, e, r) ? (S || (f.lineStart(), f.point(en[0], en[1])), f.point(rn[0], rn[1]), J || f.lineEnd(), v = !1) : J && (f.lineStart(), f.point($, V), v = !1);
      }
      x = $, m = V, S = J;
    }
    return M;
  };
}
function P2() {
  var n = 0, t = 0, e = 960, r = 500, i, o, a;
  return a = {
    stream: function(c) {
      return i && o === c ? i : i = Fr(n, t, e, r)(o = c);
    },
    extent: function(c) {
      return arguments.length ? (n = +c[0][0], t = +c[0][1], e = +c[1][0], r = +c[1][1], i = o = null, a) : [[n, t], [e, r]];
    }
  };
}
var Vi, Bi, je, We, Ft = {
  sphere: un,
  point: un,
  lineStart: E2,
  lineEnd: un,
  polygonStart: un,
  polygonEnd: un
};
function E2() {
  Ft.point = x2, Ft.lineEnd = k2;
}
function k2() {
  Ft.point = Ft.lineEnd = un;
}
function x2(n, t) {
  n *= W, t *= W, Bi = n, je = C(t), We = G(t), Ft.point = R2;
}
function R2(n, t) {
  n *= W, t *= W;
  var e = C(t), r = G(t), i = nn(n - Bi), o = G(i), a = C(i), c = r * a, u = We * e - je * r * o, l = je * e + We * r * o;
  Vi.add(An(vn(c * c + u * u), l)), Bi = n, je = e, We = r;
}
function ru(n) {
  return Vi = new mn(), Nn(n, Ft), +Vi;
}
var Ui = [null, null], A2 = { type: "LineString", coordinates: Ui };
function xt(n, t) {
  return Ui[0] = n, Ui[1] = t, ru(A2);
}
var c0 = {
  Feature: function(n, t) {
    return Mr(n.geometry, t);
  },
  FeatureCollection: function(n, t) {
    for (var e = n.features, r = -1, i = e.length; ++r < i; ) if (Mr(e[r].geometry, t)) return !0;
    return !1;
  }
}, u0 = {
  Sphere: function() {
    return !0;
  },
  Point: function(n, t) {
    return l0(n.coordinates, t);
  },
  MultiPoint: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (l0(e[r], t)) return !0;
    return !1;
  },
  LineString: function(n, t) {
    return f0(n.coordinates, t);
  },
  MultiLineString: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (f0(e[r], t)) return !0;
    return !1;
  },
  Polygon: function(n, t) {
    return s0(n.coordinates, t);
  },
  MultiPolygon: function(n, t) {
    for (var e = n.coordinates, r = -1, i = e.length; ++r < i; ) if (s0(e[r], t)) return !0;
    return !1;
  },
  GeometryCollection: function(n, t) {
    for (var e = n.geometries, r = -1, i = e.length; ++r < i; ) if (Mr(e[r], t)) return !0;
    return !1;
  }
};
function Mr(n, t) {
  return n && u0.hasOwnProperty(n.type) ? u0[n.type](n, t) : !1;
}
function l0(n, t) {
  return xt(n, t) === 0;
}
function f0(n, t) {
  for (var e, r, i, o = 0, a = n.length; o < a; o++) {
    if (r = xt(n[o], t), r === 0 || o > 0 && (i = xt(n[o], n[o - 1]), i > 0 && e <= i && r <= i && (e + r - i) * (1 - Math.pow((e - r) / i, 2)) < se * i))
      return !0;
    e = r;
  }
  return !1;
}
function s0(n, t) {
  return !!nu(n.map(z2), iu(t));
}
function z2(n) {
  return n = n.map(iu), n.pop(), n;
}
function iu(n) {
  return [n[0] * W, n[1] * W];
}
function $2(n, t) {
  return (n && c0.hasOwnProperty(n.type) ? c0[n.type] : Mr)(n, t);
}
function h0(n, t, e) {
  var r = dt(n, t - j, e).concat(t);
  return function(i) {
    return r.map(function(o) {
      return [i, o];
    });
  };
}
function g0(n, t, e) {
  var r = dt(n, t - j, e).concat(t);
  return function(i) {
    return r.map(function(o) {
      return [o, i];
    });
  };
}
function yo() {
  var n, t, e, r, i, o, a, c, u = 10, l = u, f = 90, s = 360, h, g, d, p, w = 2.5;
  function k() {
    return { type: "MultiLineString", coordinates: x() };
  }
  function x() {
    return dt(Te(r / f) * f, e, f).map(d).concat(dt(Te(c / s) * s, a, s).map(p)).concat(dt(Te(t / u) * u, n, u).filter(function(m) {
      return nn(m % f) > j;
    }).map(h)).concat(dt(Te(o / l) * l, i, l).filter(function(m) {
      return nn(m % s) > j;
    }).map(g));
  }
  return k.lines = function() {
    return x().map(function(m) {
      return { type: "LineString", coordinates: m };
    });
  }, k.outline = function() {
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
  }, k.extent = function(m) {
    return arguments.length ? k.extentMajor(m).extentMinor(m) : k.extentMinor();
  }, k.extentMajor = function(m) {
    return arguments.length ? (r = +m[0][0], e = +m[1][0], c = +m[0][1], a = +m[1][1], r > e && (m = r, r = e, e = m), c > a && (m = c, c = a, a = m), k.precision(w)) : [[r, c], [e, a]];
  }, k.extentMinor = function(m) {
    return arguments.length ? (t = +m[0][0], n = +m[1][0], o = +m[0][1], i = +m[1][1], t > n && (m = t, t = n, n = m), o > i && (m = o, o = i, i = m), k.precision(w)) : [[t, o], [n, i]];
  }, k.step = function(m) {
    return arguments.length ? k.stepMajor(m).stepMinor(m) : k.stepMinor();
  }, k.stepMajor = function(m) {
    return arguments.length ? (f = +m[0], s = +m[1], k) : [f, s];
  }, k.stepMinor = function(m) {
    return arguments.length ? (u = +m[0], l = +m[1], k) : [u, l];
  }, k.precision = function(m) {
    return arguments.length ? (w = +m, h = h0(o, i, 90), g = g0(t, n, w), d = h0(c, a, 90), p = g0(r, e, w), k) : w;
  }, k.extentMajor([[-180, -90 + j], [180, 90 - j]]).extentMinor([[-180, -80 - j], [180, 80 + j]]);
}
function N2() {
  return yo()();
}
function ge(n, t) {
  var e = n[0] * W, r = n[1] * W, i = t[0] * W, o = t[1] * W, a = G(r), c = C(r), u = G(o), l = C(o), f = a * G(e), s = a * C(e), h = u * G(i), g = u * C(i), d = 2 * zn(vn(Ua(o - r) + a * u * Ua(i - e))), p = C(d), w = d ? function(k) {
    var x = C(k *= d) / p, m = C(d - k) / p, S = m * f + x * h, A = m * s + x * g, v = m * c + x * l;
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
var si = new mn(), Zi = new mn(), ou, au, Yi, Xi, rt = {
  point: un,
  lineStart: un,
  lineEnd: un,
  polygonStart: function() {
    rt.lineStart = T2, rt.lineEnd = L2;
  },
  polygonEnd: function() {
    rt.lineStart = rt.lineEnd = rt.point = un, si.add(nn(Zi)), Zi = new mn();
  },
  result: function() {
    var n = si / 2;
    return si = new mn(), n;
  }
};
function T2() {
  rt.point = I2;
}
function I2(n, t) {
  rt.point = cu, ou = Yi = n, au = Xi = t;
}
function cu(n, t) {
  Zi.add(Xi * n - Yi * t), Yi = n, Xi = t;
}
function L2() {
  cu(ou, au);
}
var Gt = 1 / 0, mr = Gt, pe = -Gt, Sr = pe, br = {
  point: D2,
  lineStart: un,
  lineEnd: un,
  polygonStart: un,
  polygonEnd: un,
  result: function() {
    var n = [[Gt, mr], [pe, Sr]];
    return pe = Sr = -(mr = Gt = 1 / 0), n;
  }
};
function D2(n, t) {
  n < Gt && (Gt = n), n > pe && (pe = n), t < mr && (mr = t), t > Sr && (Sr = t);
}
var Qi = 0, Ji = 0, Xt = 0, Pr = 0, Er = 0, Nt = 0, Ki = 0, no = 0, Qt = 0, uu, lu, Bn, Un, qn = {
  point: Rt,
  lineStart: d0,
  lineEnd: p0,
  polygonStart: function() {
    qn.lineStart = C2, qn.lineEnd = F2;
  },
  polygonEnd: function() {
    qn.point = Rt, qn.lineStart = d0, qn.lineEnd = p0;
  },
  result: function() {
    var n = Qt ? [Ki / Qt, no / Qt] : Nt ? [Pr / Nt, Er / Nt] : Xt ? [Qi / Xt, Ji / Xt] : [NaN, NaN];
    return Qi = Ji = Xt = Pr = Er = Nt = Ki = no = Qt = 0, n;
  }
};
function Rt(n, t) {
  Qi += n, Ji += t, ++Xt;
}
function d0() {
  qn.point = _2;
}
function _2(n, t) {
  qn.point = q2, Rt(Bn = n, Un = t);
}
function q2(n, t) {
  var e = n - Bn, r = t - Un, i = vn(e * e + r * r);
  Pr += i * (Bn + n) / 2, Er += i * (Un + t) / 2, Nt += i, Rt(Bn = n, Un = t);
}
function p0() {
  qn.point = Rt;
}
function C2() {
  qn.point = G2;
}
function F2() {
  fu(uu, lu);
}
function G2(n, t) {
  qn.point = fu, Rt(uu = Bn = n, lu = Un = t);
}
function fu(n, t) {
  var e = n - Bn, r = t - Un, i = vn(e * e + r * r);
  Pr += i * (Bn + n) / 2, Er += i * (Un + t) / 2, Nt += i, i = Un * n - Bn * t, Ki += i * (Bn + n), no += i * (Un + t), Qt += i * 3, Rt(Bn = n, Un = t);
}
function su(n) {
  this._context = n;
}
su.prototype = {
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
  result: un
};
var to = new mn(), hi, hu, gu, Jt, Kt, ve = {
  point: un,
  lineStart: function() {
    ve.point = O2;
  },
  lineEnd: function() {
    hi && du(hu, gu), ve.point = un;
  },
  polygonStart: function() {
    hi = !0;
  },
  polygonEnd: function() {
    hi = null;
  },
  result: function() {
    var n = +to;
    return to = new mn(), n;
  }
};
function O2(n, t) {
  ve.point = du, hu = Jt = n, gu = Kt = t;
}
function du(n, t) {
  Jt -= n, Kt -= t, to.add(vn(Jt * Jt + Kt * Kt)), Jt = n, Kt = t;
}
let v0, kr, w0, y0;
class M0 {
  constructor(t) {
    this._append = t == null ? pu : H2(t), this._radius = 4.5, this._ = "";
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
        if (this._append`M${t},${e}`, this._radius !== w0 || this._append !== kr) {
          const r = this._radius, i = this._;
          this._ = "", this._append`m0,${r}a${r},${r} 0 1,1 0,${-2 * r}a${r},${r} 0 1,1 0,${2 * r}z`, w0 = r, kr = this._append, y0 = this._, this._ = i;
        }
        this._ += y0;
        break;
      }
    }
  }
  result() {
    const t = this._;
    return this._ = "", t.length ? t : null;
  }
}
function pu(n) {
  let t = 1;
  this._ += n[0];
  for (const e = n.length; t < e; ++t)
    this._ += arguments[t] + n[t];
}
function H2(n) {
  const t = Math.floor(n);
  if (!(t >= 0)) throw new RangeError(`invalid digits: ${n}`);
  if (t > 15) return pu;
  if (t !== v0) {
    const e = 10 ** t;
    v0 = t, kr = function(i) {
      let o = 1;
      this._ += i[0];
      for (const a = i.length; o < a; ++o)
        this._ += Math.round(arguments[o] * e) / e + i[o];
    };
  }
  return kr;
}
function vu(n, t) {
  let e = 3, r = 4.5, i, o;
  function a(c) {
    return c && (typeof r == "function" && o.pointRadius(+r.apply(this, arguments)), Nn(c, i(o))), o.result();
  }
  return a.area = function(c) {
    return Nn(c, i(rt)), rt.result();
  }, a.measure = function(c) {
    return Nn(c, i(ve)), ve.result();
  }, a.bounds = function(c) {
    return Nn(c, i(br)), br.result();
  }, a.centroid = function(c) {
    return Nn(c, i(qn)), qn.result();
  }, a.projection = function(c) {
    return arguments.length ? (i = c == null ? (n = null, de) : (n = c).stream, a) : n;
  }, a.context = function(c) {
    return arguments.length ? (o = c == null ? (t = null, new M0(e)) : new su(t = c), typeof r != "function" && o.pointRadius(r), a) : t;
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
    return t === null && (o = new M0(e)), a;
  }, a.projection(n).digits(e).context(t);
}
function j2(n) {
  return {
    stream: be(n)
  };
}
function be(n) {
  return function(t) {
    var e = new eo();
    for (var r in n) e[r] = n[r];
    return e.stream = t, e;
  };
}
function eo() {
}
eo.prototype = {
  constructor: eo,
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
function Mo(n, t, e) {
  var r = n.clipExtent && n.clipExtent();
  return n.scale(150).translate([0, 0]), r != null && n.clipExtent(null), Nn(e, n.stream(br)), t(br.result()), r != null && n.clipExtent(r), n;
}
function Gr(n, t, e) {
  return Mo(n, function(r) {
    var i = t[1][0] - t[0][0], o = t[1][1] - t[0][1], a = Math.min(i / (r[1][0] - r[0][0]), o / (r[1][1] - r[0][1])), c = +t[0][0] + (i - a * (r[1][0] + r[0][0])) / 2, u = +t[0][1] + (o - a * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * a).translate([c, u]);
  }, e);
}
function mo(n, t, e) {
  return Gr(n, [[0, 0], t], e);
}
function So(n, t, e) {
  return Mo(n, function(r) {
    var i = +t, o = i / (r[1][0] - r[0][0]), a = (i - o * (r[1][0] + r[0][0])) / 2, c = -o * r[0][1];
    n.scale(150 * o).translate([a, c]);
  }, e);
}
function bo(n, t, e) {
  return Mo(n, function(r) {
    var i = +t, o = i / (r[1][1] - r[0][1]), a = -o * r[0][0], c = (i - o * (r[1][1] + r[0][1])) / 2;
    n.scale(150 * o).translate([a, c]);
  }, e);
}
var m0 = 16, W2 = G(30 * W);
function S0(n, t) {
  return +t ? B2(n, t) : V2(n);
}
function V2(n) {
  return be({
    point: function(t, e) {
      t = n(t, e), this.stream.point(t[0], t[1]);
    }
  });
}
function B2(n, t) {
  function e(r, i, o, a, c, u, l, f, s, h, g, d, p, w) {
    var k = l - r, x = f - i, m = k * k + x * x;
    if (m > 4 * t && p--) {
      var S = a + h, A = c + g, v = u + d, M = vn(S * S + A * A + v * v), T = zn(v /= M), _ = nn(nn(v) - 1) < j || nn(o - s) < j ? (o + s) / 2 : An(A, S), H = n(_, T), N = H[0], L = H[1], B = N - r, F = L - i, $ = x * B - k * F;
      ($ * $ / m > t || nn((k * B + x * F) / m - 0.5) > 0.3 || a * h + c * g + u * d < W2) && (e(r, i, o, a, c, u, N, L, _, S /= M, A /= M, v, p, w), w.point(N, L), e(N, L, _, S, A, v, l, f, s, h, g, d, p, w));
    }
  }
  return function(r) {
    var i, o, a, c, u, l, f, s, h, g, d, p, w = {
      point: k,
      lineStart: x,
      lineEnd: S,
      polygonStart: function() {
        r.polygonStart(), w.lineStart = A;
      },
      polygonEnd: function() {
        r.polygonEnd(), w.lineStart = x;
      }
    };
    function k(T, _) {
      T = n(T, _), r.point(T[0], T[1]);
    }
    function x() {
      s = NaN, w.point = m, r.lineStart();
    }
    function m(T, _) {
      var H = kt([T, _]), N = n(T, _);
      e(s, h, f, g, d, p, s = N[0], h = N[1], f = T, g = H[0], d = H[1], p = H[2], m0, r), r.point(s, h);
    }
    function S() {
      w.point = k, r.lineEnd();
    }
    function A() {
      x(), w.point = v, w.lineEnd = M;
    }
    function v(T, _) {
      m(i = T, _), o = s, a = h, c = g, u = d, l = p, w.point = m;
    }
    function M() {
      e(s, h, f, g, d, p, o, a, i, c, u, l, m0, r), w.lineEnd = S, S();
    }
    return w;
  };
}
var U2 = be({
  point: function(n, t) {
    this.stream.point(n * W, t * W);
  }
});
function Z2(n) {
  return be({
    point: function(t, e) {
      var r = n(t, e);
      return this.stream.point(r[0], r[1]);
    }
  });
}
function Y2(n, t, e, r, i) {
  function o(a, c) {
    return a *= r, c *= i, [t + n * a, e - n * c];
  }
  return o.invert = function(a, c) {
    return [(a - t) / n * r, (e - c) / n * i];
  }, o;
}
function b0(n, t, e, r, i, o) {
  if (!o) return Y2(n, t, e, r, i);
  var a = G(o), c = C(o), u = a * n, l = c * n, f = a / n, s = c / n, h = (c * e - a * t) / n, g = (c * t + a * e) / n;
  function d(p, w) {
    return p *= r, w *= i, [u * p - l * w + t, e - l * p - u * w];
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
  var t, e = 150, r = 480, i = 250, o = 0, a = 0, c = 0, u = 0, l = 0, f, s = 0, h = 1, g = 1, d = null, p = Wi, w = null, k, x, m, S = de, A = 0.5, v, M, T, _, H;
  function N($) {
    return T($[0] * W, $[1] * W);
  }
  function L($) {
    return $ = T.invert($[0], $[1]), $ && [$[0] * on, $[1] * on];
  }
  N.stream = function($) {
    return _ && H === $ ? _ : _ = U2(Z2(f)(p(v(S(H = $)))));
  }, N.preclip = function($) {
    return arguments.length ? (p = $, d = void 0, F()) : p;
  }, N.postclip = function($) {
    return arguments.length ? (S = $, w = k = x = m = null, F()) : S;
  }, N.clipAngle = function($) {
    return arguments.length ? (p = +$ ? eu(d = $ * W) : (d = null, Wi), F()) : d * on;
  }, N.clipExtent = function($) {
    return arguments.length ? (S = $ == null ? (w = k = x = m = null, de) : Fr(w = +$[0][0], k = +$[0][1], x = +$[1][0], m = +$[1][1]), F()) : w == null ? null : [[w, k], [x, m]];
  }, N.scale = function($) {
    return arguments.length ? (e = +$, B()) : e;
  }, N.translate = function($) {
    return arguments.length ? (r = +$[0], i = +$[1], B()) : [r, i];
  }, N.center = function($) {
    return arguments.length ? (o = $[0] % 360 * W, a = $[1] % 360 * W, B()) : [o * on, a * on];
  }, N.rotate = function($) {
    return arguments.length ? (c = $[0] % 360 * W, u = $[1] % 360 * W, l = $.length > 2 ? $[2] % 360 * W : 0, B()) : [c * on, u * on, l * on];
  }, N.angle = function($) {
    return arguments.length ? (s = $ % 360 * W, B()) : s * on;
  }, N.reflectX = function($) {
    return arguments.length ? (h = $ ? -1 : 1, B()) : h < 0;
  }, N.reflectY = function($) {
    return arguments.length ? (g = $ ? -1 : 1, B()) : g < 0;
  }, N.precision = function($) {
    return arguments.length ? (v = S0(M, A = $ * $), F()) : vn(A);
  }, N.fitExtent = function($, V) {
    return Gr(N, $, V);
  }, N.fitSize = function($, V) {
    return mo(N, $, V);
  }, N.fitWidth = function($, V) {
    return So(N, $, V);
  }, N.fitHeight = function($, V) {
    return bo(N, $, V);
  };
  function B() {
    var $ = b0(e, 0, 0, h, g, s).apply(null, t(o, a)), V = b0(e, r - $[0], i - $[1], h, g, s);
    return f = wo(c, u, l), M = Hi(t, V), T = Hi(f, M), v = S0(M, A), F();
  }
  function F() {
    return _ = H = null, N;
  }
  return function() {
    return t = n.apply(this, arguments), N.invert = t.invert && L, B();
  };
}
function Po(n) {
  var t = 0, e = X / 3, r = gn(n), i = r(t, e);
  return i.parallels = function(o) {
    return arguments.length ? r(t = o[0] * W, e = o[1] * W) : [t * on, e * on];
  }, i;
}
function X2(n) {
  var t = G(n);
  function e(r, i) {
    return [r * t, C(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, zn(i * t)];
  }, e;
}
function wu(n, t) {
  var e = C(n), r = (e + C(t)) / 2;
  if (nn(r) < j) return X2(n);
  var i = 1 + e * (2 * r - e), o = vn(i) / r;
  function a(c, u) {
    var l = vn(i - 2 * r * C(u)) / r;
    return [l * C(c *= r), o - l * G(c)];
  }
  return a.invert = function(c, u) {
    var l = o - u, f = An(c, nn(l)) * Cn(l);
    return l * r < 0 && (f -= X * Cn(c) * Cn(l)), [f / r, zn((i - (c * c + l * l) * r * r) / (2 * r))];
  }, a;
}
function xr() {
  return Po(wu).scale(155.424).center([0, 33.6442]);
}
function yu() {
  return xr().parallels([29.5, 45.5]).scale(1070).translate([480, 250]).rotate([96, 0]).center([-0.6, 38.7]);
}
function Q2(n) {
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
function J2() {
  var n, t, e = yu(), r, i = xr().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]), o, a = xr().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]), c, u, l = { point: function(h, g) {
    u = [h, g];
  } };
  function f(h) {
    var g = h[0], d = h[1];
    return u = null, r.point(g, d), u || (o.point(g, d), u) || (c.point(g, d), u);
  }
  f.invert = function(h) {
    var g = e.scale(), d = e.translate(), p = (h[0] - d[0]) / g, w = (h[1] - d[1]) / g;
    return (w >= 0.12 && w < 0.234 && p >= -0.425 && p < -0.214 ? i : w >= 0.166 && w < 0.234 && p >= -0.214 && p < -0.115 ? a : e).invert(h);
  }, f.stream = function(h) {
    return n && t === h ? n : n = Q2([e.stream(t = h), i.stream(h), a.stream(h)]);
  }, f.precision = function(h) {
    return arguments.length ? (e.precision(h), i.precision(h), a.precision(h), s()) : e.precision();
  }, f.scale = function(h) {
    return arguments.length ? (e.scale(h), i.scale(h * 0.35), a.scale(h), f.translate(e.translate())) : e.scale();
  }, f.translate = function(h) {
    if (!arguments.length) return e.translate();
    var g = e.scale(), d = +h[0], p = +h[1];
    return r = e.translate(h).clipExtent([[d - 0.455 * g, p - 0.238 * g], [d + 0.455 * g, p + 0.238 * g]]).stream(l), o = i.translate([d - 0.307 * g, p + 0.201 * g]).clipExtent([[d - 0.425 * g + j, p + 0.12 * g + j], [d - 0.214 * g - j, p + 0.234 * g - j]]).stream(l), c = a.translate([d - 0.205 * g, p + 0.212 * g]).clipExtent([[d - 0.214 * g + j, p + 0.166 * g + j], [d - 0.115 * g - j, p + 0.234 * g - j]]).stream(l), s();
  }, f.fitExtent = function(h, g) {
    return Gr(f, h, g);
  }, f.fitSize = function(h, g) {
    return mo(f, h, g);
  }, f.fitWidth = function(h, g) {
    return So(f, h, g);
  }, f.fitHeight = function(h, g) {
    return bo(f, h, g);
  };
  function s() {
    return n = t = null, f;
  }
  return f.scale(1070);
}
function Mu(n) {
  return function(t, e) {
    var r = G(t), i = G(e), o = n(r * i);
    return o === 1 / 0 ? [2, 0] : [
      o * i * C(t),
      o * C(e)
    ];
  };
}
function Pe(n) {
  return function(t, e) {
    var r = vn(t * t + e * e), i = n(r), o = C(i), a = G(i);
    return [
      An(t * o, r * a),
      zn(r && e * o / r)
    ];
  };
}
var Dt = Mu(function(n) {
  return vn(2 / (1 + n));
});
Dt.invert = Pe(function(n) {
  return 2 * zn(n / 2);
});
function K2() {
  return q(Dt).scale(124.75).clipAngle(180 - 1e-3);
}
var vt = Mu(function(n) {
  return (n = Fc(n)) && n / C(n);
});
vt.invert = Pe(function(n) {
  return n;
});
function nh() {
  return q(vt).scale(79.4188).clipAngle(180 - 1e-3);
}
function Ee(n, t) {
  return [n, ar(po((sn + t) / 2))];
}
Ee.invert = function(n, t) {
  return [n, 2 * jt(Cc(t)) - sn];
};
function th() {
  return mu(Ee).scale(961 / Rn);
}
function mu(n) {
  var t = q(n), e = t.center, r = t.scale, i = t.translate, o = t.clipExtent, a = null, c, u, l;
  t.scale = function(s) {
    return arguments.length ? (r(s), f()) : r();
  }, t.translate = function(s) {
    return arguments.length ? (i(s), f()) : i();
  }, t.center = function(s) {
    return arguments.length ? (e(s), f()) : e();
  }, t.clipExtent = function(s) {
    return arguments.length ? (s == null ? a = c = u = l = null : (a = +s[0][0], c = +s[0][1], u = +s[1][0], l = +s[1][1]), f()) : a == null ? null : [[a, c], [u, l]];
  };
  function f() {
    var s = X * r(), h = t(Ct(t.rotate()).invert([0, 0]));
    return o(a == null ? [[h[0] - s, h[1] - s], [h[0] + s, h[1] + s]] : n === Ee ? [[Math.max(h[0] - s, a), c], [Math.min(h[0] + s, u), l]] : [[a, Math.max(h[1] - s, c)], [u, Math.min(h[1] + s, l)]]);
  }
  return f();
}
function qe(n) {
  return po((sn + n) / 2);
}
function Su(n, t) {
  var e = G(n), r = n === t ? C(n) : ar(e / G(t)) / ar(qe(t) / qe(n)), i = e * ui(qe(n), r) / r;
  if (!r) return Ee;
  function o(a, c) {
    i > 0 ? c < -sn + j && (c = -sn + j) : c > sn - j && (c = sn - j);
    var u = i / ui(qe(c), r);
    return [u * C(r * a), i - u * G(r * a)];
  }
  return o.invert = function(a, c) {
    var u = i - c, l = Cn(r) * vn(a * a + u * u), f = An(a, nn(u)) * Cn(u);
    return u * r < 0 && (f -= X * Cn(a) * Cn(u)), [f / r, 2 * jt(ui(i / l, 1 / r)) - sn];
  }, o;
}
function eh() {
  return Po(Su).scale(109.5).parallels([30, 30]);
}
function we(n, t) {
  return [n, t];
}
we.invert = we;
function bu() {
  return q(we).scale(152.63);
}
function Pu(n, t) {
  var e = G(n), r = n === t ? C(n) : (e - G(t)) / (t - n), i = e / r + n;
  if (nn(r) < j) return we;
  function o(a, c) {
    var u = i - c, l = r * a;
    return [u * C(l), i - u * G(l)];
  }
  return o.invert = function(a, c) {
    var u = i - c, l = An(a, nn(u)) * Cn(u);
    return u * r < 0 && (l -= X * Cn(a) * Cn(u)), [l / r, i - Cn(r) * vn(a * a + u * u)];
  }, o;
}
function rh() {
  return Po(Pu).scale(131.154).center([0, 13.9389]);
}
var ee = 1.340264, re = -0.081106, ie = 893e-6, oe = 3796e-6, Rr = vn(3) / 2, ih = 12;
function Eo(n, t) {
  var e = zn(Rr * C(t)), r = e * e, i = r * r * r;
  return [
    n * G(e) / (Rr * (ee + 3 * re * r + i * (7 * ie + 9 * oe * r))),
    e * (ee + re * r + i * (ie + oe * r))
  ];
}
Eo.invert = function(n, t) {
  for (var e = t, r = e * e, i = r * r * r, o = 0, a, c, u; o < ih && (c = e * (ee + re * r + i * (ie + oe * r)) - t, u = ee + 3 * re * r + i * (7 * ie + 9 * oe * r), e -= a = c / u, r = e * e, i = r * r * r, !(nn(a) < se)); ++o)
    ;
  return [
    Rr * n * (ee + 3 * re * r + i * (7 * ie + 9 * oe * r)) / G(e),
    zn(C(e) / Rr)
  ];
};
function oh() {
  return q(Eo).scale(177.158);
}
function ye(n, t) {
  var e = G(t), r = G(n) * e;
  return [e * C(n) / r, C(t) / r];
}
ye.invert = Pe(jt);
function ko() {
  return q(ye).scale(144.049).clipAngle(60);
}
function ah() {
  var n = 1, t = 0, e = 0, r = 1, i = 1, o = 0, a, c, u = null, l, f, s, h = 1, g = 1, d = be({
    point: function(S, A) {
      var v = m([S, A]);
      this.stream.point(v[0], v[1]);
    }
  }), p = de, w, k;
  function x() {
    return h = n * r, g = n * i, w = k = null, m;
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
    return w && k === S ? w : w = d(p(k = S));
  }, m.postclip = function(S) {
    return arguments.length ? (p = S, u = l = f = s = null, x()) : p;
  }, m.clipExtent = function(S) {
    return arguments.length ? (p = S == null ? (u = l = f = s = null, de) : Fr(u = +S[0][0], l = +S[0][1], f = +S[1][0], s = +S[1][1]), x()) : u == null ? null : [[u, l], [f, s]];
  }, m.scale = function(S) {
    return arguments.length ? (n = +S, x()) : n;
  }, m.translate = function(S) {
    return arguments.length ? (t = +S[0], e = +S[1], x()) : [t, e];
  }, m.angle = function(S) {
    return arguments.length ? (o = S % 360 * W, c = C(o), a = G(o), x()) : o * on;
  }, m.reflectX = function(S) {
    return arguments.length ? (r = S ? -1 : 1, x()) : r < 0;
  }, m.reflectY = function(S) {
    return arguments.length ? (i = S ? -1 : 1, x()) : i < 0;
  }, m.fitExtent = function(S, A) {
    return Gr(m, S, A);
  }, m.fitSize = function(S, A) {
    return mo(m, S, A);
  }, m.fitWidth = function(S, A) {
    return So(m, S, A);
  }, m.fitHeight = function(S, A) {
    return bo(m, S, A);
  }, m;
}
function xo(n, t) {
  var e = t * t, r = e * e;
  return [
    n * (0.8707 - 0.131979 * e + r * (-0.013791 + r * (3971e-6 * e - 1529e-6 * r))),
    t * (1.007226 + e * (0.015085 + r * (-0.044475 + 0.028874 * e - 5916e-6 * r)))
  ];
}
xo.invert = function(n, t) {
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
function Eu() {
  return q(xo).scale(175.295);
}
function Ro(n, t) {
  return [G(t) * C(n), C(t)];
}
Ro.invert = Pe(zn);
function ku() {
  return q(Ro).scale(249.5).clipAngle(90 + j);
}
function Ao(n, t) {
  var e = G(t), r = 1 + G(n) * e;
  return [e * C(n) / r, C(t) / r];
}
Ao.invert = Pe(function(n) {
  return 2 * jt(n);
});
function ch() {
  return q(Ao).scale(250).clipAngle(142);
}
function zo(n, t) {
  return [ar(po((sn + t) / 2)), -n];
}
zo.invert = function(n, t) {
  return [-t, 2 * jt(Cc(n)) - sn];
};
function xu() {
  var n = mu(zo), t = n.center, e = n.rotate;
  return n.center = function(r) {
    return arguments.length ? t([-r[1], r[0]]) : (r = t(), [r[1], -r[0]]);
  }, n.rotate = function(r) {
    return arguments.length ? e([r[0], r[1], r.length > 2 ? r[2] + 90 : 90]) : (r = e(), [r[0], r[1], r[2] - 90]);
  }, e([0, 0, 90]).scale(159.155);
}
const uh = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAlbers: yu,
  geoAlbersUsa: J2,
  geoArea: u2,
  geoAzimuthalEqualArea: K2,
  geoAzimuthalEqualAreaRaw: Dt,
  geoAzimuthalEquidistant: nh,
  geoAzimuthalEquidistantRaw: vt,
  geoBounds: Uc,
  geoCentroid: Wt,
  geoCircle: he,
  geoClipAntimeridian: Wi,
  geoClipCircle: eu,
  geoClipExtent: P2,
  geoClipRectangle: Fr,
  geoConicConformal: eh,
  geoConicConformalRaw: Su,
  geoConicEqualArea: xr,
  geoConicEqualAreaRaw: wu,
  geoConicEquidistant: rh,
  geoConicEquidistantRaw: Pu,
  geoContains: $2,
  geoDistance: xt,
  geoEqualEarth: oh,
  geoEqualEarthRaw: Eo,
  geoEquirectangular: bu,
  geoEquirectangularRaw: we,
  geoGnomonic: ko,
  geoGnomonicRaw: ye,
  geoGraticule: yo,
  geoGraticule10: N2,
  geoIdentity: ah,
  geoInterpolate: ge,
  geoLength: ru,
  geoMercator: th,
  geoMercatorRaw: Ee,
  geoNaturalEarth1: Eu,
  geoNaturalEarth1Raw: xo,
  geoOrthographic: ku,
  geoOrthographicRaw: Ro,
  geoPath: vu,
  geoProjection: q,
  geoProjectionMutator: gn,
  geoRotation: Ct,
  geoStereographic: ch,
  geoStereographicRaw: Ao,
  geoStream: Nn,
  geoTransform: j2,
  geoTransverseMercator: xu,
  geoTransverseMercatorRaw: zo
}, Symbol.toStringTag, { value: "Module" }));
function lt(n) {
  return typeof n == "function" ? n : () => n;
}
const Ru = function() {
  let n = lt("circle"), t = lt(64), e = lt(Math.PI), r = lt(""), i = null;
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
      const l = Math.sqrt(t()) / 2, f = e(), s = 0.5 * (1 - Math.cos(f)), h = 1.6 * Math.abs(s - 0.5) + 0.01, g = f > Math.PI, d = Math.abs(s) > 0.5 ? g : !g, p = c.fillStyle, w = s < 0.157 ? "#669" : "#557";
      return c.save(), c.fillStyle = w, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], l, 0, 2 * Math.PI), c.closePath(), c.fill(), c.fillStyle = p, c.beginPath(), c.moveTo(i[0], i[1]), c.arc(i[0], i[1], l, -Math.PI / 2, Math.PI / 2, g), c.scale(h, 1), c.arc(i[0] / h, i[1], l, Math.PI / 2, -Math.PI / 2, d), c.closePath(), c.fill(), c.restore(), l;
    }
  }, a = function(c) {
    o[n()](c);
  };
  return a.type = function(c) {
    return arguments.length ? (n = lt(c), a) : n;
  }, a.size = function(c) {
    return arguments.length ? (t = lt(c), a) : t;
  }, a.age = function(c) {
    return arguments.length ? (e = lt(c), a) : e;
  }, a.text = function(c) {
    return arguments.length ? (r = lt(c), a) : r;
  }, a.position = function(c) {
    if (arguments.length)
      return i = c, a;
  }, a;
}, gi = Math.PI / 180;
function lh(n, t, e, r) {
  var i = (e - n) * gi, o = t * gi, a = r * gi, c = Math.sin(i), u = Math.cos(i), l = Math.sin(o), f = Math.cos(o), s = Math.sin(a), h = Math.cos(a), g = h * c, d = f * s - l * h * u;
  return Math.atan2(Math.sqrt(g * g + d * d), l * s + f * h * u);
}
function Jn(n, t, e, r) {
  return lh(n, t, e, r) > Math.PI / 2 ? 0 : 1;
}
function wt(n, t) {
  n.ctx.fillStyle = t.fill || null, n.ctx.strokeStyle = t.stroke || null, n.ctx.lineWidth = t.width || null, n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font || null, "dash" in t ? n.ctx.setLineDash(t.dash) : n.ctx.setLineDash([]), n.ctx.beginPath();
}
function at(n, t) {
  n.ctx.fillStyle = t.fill, n.ctx.textAlign = t.align || "left", n.ctx.textBaseline = t.baseline || "bottom", n.ctx.globalAlpha = t.opacity !== null ? t.opacity : 1, n.ctx.font = t.font;
}
function Au(n, t, e) {
  t = t || 1, n.ctx.fillStyle = Array.isArray(e.fill) ? e.fill[t - 1] : e.fill, n.ctx.strokeStyle = Array.isArray(e.stroke) ? e.stroke[t - 1] : e.stroke, n.ctx.lineWidth = Array.isArray(e.width) ? e.width[t - 1] : e.width, n.ctx.globalAlpha = Array.isArray(e.opacity) ? e.opacity[t - 1] : e.opacity, n.ctx.font = Array.isArray(e.font) ? e.font[t - 1] : e.font, "dash" in e ? n.ctx.setLineDash(e.dash) : n.ctx.setLineDash([]), n.ctx.textAlign = e.align || "left", n.ctx.textBaseline = e.baseline || "bottom", n.ctx.beginPath();
}
function fh(n, t, e) {
  var r, i, o, a, c = 1.36, u = 1.885;
  if (t > u) {
    n.ctx.fillStyle = "transparent", n.ctx.globalAlpha = 0;
    return;
  }
  t <= c ? (i = "#daf1fa", o = "#93d7f0", a = "#57c0e8", r = -(c - t) / 10) : (r = (t - c) / (u - c), i = oi("#daf1fa", "#e8c866")(r), o = oi("#93c7d0", "#ff854a")(r), a = oi("#57b0c8", "#6caae2")(r));
  var l = n.ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], 300);
  l.addColorStop(0, i), l.addColorStop(0.2 + 0.4 * r, o), l.addColorStop(1, a), n.ctx.fillStyle = l, n.ctx.globalAlpha = 0.9 * (1 - sh(r, 1.4));
}
function sh(n, t) {
  return (Math.pow(Math.E, n * t) - 1) / (Math.pow(Math.E, t) - 1);
}
function P0(n, t, e) {
  return t.mag === 999 && Math.sqrt(parseInt(t.dim)) > e || t.mag !== 999 && t.mag <= e;
}
function hh(n, t, e) {
  const r = dh(n, t) || 9, i = gh(n, t.type);
  return Ru().type(i).size(r).position(e)(n.ctx), Math.sqrt(r) / 2;
}
function gh(n, t) {
  return !t || !(t in n.config.dsos.symbols) ? "circle" : n.config.dsos.symbols[t].shape;
}
function dh(n, t) {
  return !t.mag || t.mag === 999 ? Math.pow(parseInt(t.dim) * n.drawParams.dsobase * n.drawParams.adapt / 7, 0.5) : Math.pow(2 * n.drawParams.dsobase * n.drawParams.adapt - t.mag, n.drawParams.dsoexp);
}
function ph(n, t) {
  const e = n.config.dsos.namesType, r = t.id, i = t.properties;
  return e === "desig" || !(r in n.dataLoader.data.dsonames) ? i.desig : e in n.dataLoader.data.dsonames[r] ? n.dataLoader.data.dsonames[r][e] : i.desig;
}
function vh(n, t) {
  const e = n.dataLoader.data.starnames[t];
  return e ? e[n.config.stars.designationType] : "";
}
function wh(n, t) {
  const e = n.config.stars.propernameType, r = n.dataLoader.data.starnames[t];
  return r ? e in r ? r[e] : r : "";
}
function yh(n, t) {
  if (t.mag === null) return 0.1;
  var e = n.config.stars.size * n.drawParams.adapt * Math.exp(n.config.stars.exponent * (t.mag + 2));
  return Math.max(e, 0.1);
}
function Mh(n, t = 0.6) {
  n = n.replace(/^#/, ""), n.length === 3 && (n = n.split("").map((f) => f + f).join(""));
  let e = 255 - parseInt(n.substring(0, 2), 16), r = 255 - parseInt(n.substring(2, 4), 16), i = 255 - parseInt(n.substring(4, 6), 16);
  const o = (f, s, h) => {
    f /= 255, s /= 255, h /= 255;
    const g = Math.max(f, s, h), d = Math.min(f, s, h);
    let [p, w, k] = [(g + d) / 2, (g + d) / 2, (g + d) / 2];
    if (g === d)
      p = w = 0;
    else {
      const x = g - d;
      switch (w = k > 0.5 ? x / (2 - g - d) : x / (g + d), g) {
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
    return [p * 360, w, k];
  }, a = (f, s, h) => {
    let g, d, p;
    if (f /= 360, s === 0)
      g = d = p = h;
    else {
      const w = (m, S, A) => (A < 0 && (A += 1), A > 1 && (A -= 1), A < 0.16666666666666666 ? m + (S - m) * 6 * A : A < 0.5 ? S : A < 0.6666666666666666 ? m + (S - m) * (0.6666666666666666 - A) * 6 : m), k = h < 0.5 ? h * (1 + s) : h + s - h * s, x = 2 * h - k;
      g = w(x, k, f + 1 / 3), d = w(x, k, f), p = w(x, k, f - 1 / 3);
    }
    return [
      Math.round(g * 255),
      Math.round(d * 255),
      Math.round(p * 255)
    ];
  };
  let [c, u, l] = o(e, r, i);
  return l < t && (l = t), [e, r, i] = a(c, u, l), "#" + [e, r, i].map((f) => f.toString(16).padStart(2, "0")).join("");
}
function mh(n, t) {
  var e = t.bv;
  return !n.config.stars.colors || isNaN(e) ? n.config.stars.style.fill : Mh(qf(e));
}
function Sh(n, t) {
  return t.properties[n.config.constellations.namesType] || "";
}
function bh(n, t) {
  var e = t.mag;
  if (e === null) return 2;
  var r = 4 * n.drawParams.adapt * Math.exp(-0.05 * (e + 2));
  return Math.max(r, 2);
}
function Ph(n, t) {
  const e = Math.round(n.drawParams.adapt * parseFloat(t.replace(/(^\D*)(\d+)(\D.+$)/i, "$2")));
  return t.replace(/(^\D*)(\d+)(\D.+$)/i, "$1" + e + "$3");
}
function E0(n, t, e) {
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
function k0(n, t, e) {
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
  return Eh(r);
}
function Eh(n) {
  let t = [];
  for (let e = 0; e < n.length; e++) {
    let r = { type: "Feature", id: e, properties: {}, geometry: { type: "Point" } };
    r.properties.value = n[e].value, r.properties.orientation = n[e].orientation, r.geometry.coordinates = n[e].coordinates, t.push(r);
  }
  return t;
}
function ft(n, t, e, r) {
  var i, o, a, c, u, l = n, f = [], s = t;
  r === "equatorial" && l === "lon" && (l = "ra"), l === "ra" ? (i = 0, o = 23, a = 1) : l === "lon" ? (i = 0, o = 350, a = 10) : (i = -80, o = 80, a = 10);
  for (var h = i; h <= o; h += a) {
    var g = e;
    l === "lat" ? (u = [s, h], c = h.toString() + "°", h < 0 ? g += "S" : g += "N") : l === "ra" ? (u = [h * 15, s], c = h.toString() + "ʰ") : (u = [h, s], c = h.toString() + "°"), f.push({ coordinates: u, value: c, orientation: g });
  }
  return f;
}
function kh(n, t, e) {
  if (!n.dataLoader.origin)
    return;
  var r = n.dataLoader.origin(e).spherical();
  let i;
  return n.container.selectAll(".planet").each(function(o) {
    (t === o.id() || t === o.id) && (i = o(e).equatorial(r));
  }), i;
}
function zu(n, t) {
  n.ctx.save();
  const e = n.mapGeoProjection.rotate();
  n.mapGeoProjection.rotate([0, 0, 0]), wt(n, n.config.background), n.container.selectAll(n.parentElement + " .outline").attr("d", n.map), t ? (n.ctx.globalAlpha = 1, n.ctx.stroke()) : n.ctx.fill(), n.mapGeoProjection.rotate(e), n.ctx.restore();
}
function Ar(n) {
  zu(n, !0);
}
function x0(n) {
  zu(n, !1);
}
function xh(n) {
  var t, e;
  (t = n.ctx) == null || t.save();
  for (let r in n.config.lines)
    n.config.lines[r].show && (wt(n, n.config.lines[r]), n.container.selectAll(n.parentElement + " ." + r).attr("d", n.map), n.ctx.stroke());
  (e = n.ctx) == null || e.restore();
}
function R0(n) {
  var i, o;
  (i = n.ctx) == null || i.save();
  const t = n.projection.clip, [e, r] = n.config.center;
  "lon" in n.config.lines.graticule && (at(n, n.config.lines.graticule.lon), n.container.selectAll(n.parentElement + " .graticule_lon").each(function(a) {
    const c = a.properties, [u, l] = a.geometry.coordinates;
    if (t && Jn(e, r, u, l)) {
      const f = n.mapGeoProjection(a.geometry.coordinates);
      E0(n, f, c.orientation), n.ctx.fillText(c.value, f[0], f[1]);
    }
  })), "lat" in n.config.lines.graticule && (at(n, n.config.lines.graticule.lat), n.container.selectAll(n.parentElement + " .graticule_lat").each(function(a) {
    const c = a.properties, [u, l] = a.geometry.coordinates;
    if (t && Jn(e, r, u, l)) {
      var f = n.mapGeoProjection(a.geometry.coordinates);
      E0(n, f, c.orientation), n.ctx.fillText(c.value, f[0], f[1]);
    }
  })), (o = n.ctx) == null || o.restore();
}
function Rh(n) {
  var e, r;
  (e = n.ctx) == null || e.save();
  const t = n.config.mw.style;
  n.container.selectAll(n.parentElement + " .mw").each(function(i) {
    wt(n, t), n.map(i), n.ctx.fill();
  }), n.config.transform !== "supergalactic" && n.config.background.opacity > 0.95 && n.container.selectAll(n.parentElement + " .mwbg").each(function(i) {
    wt(n, n.config.background), n.map(i), n.ctx.fill();
  }), (r = n.ctx) == null || r.restore();
}
function Ah(n) {
  var t, e;
  (t = n.ctx) == null || t.save(), n.container.selectAll(n.parentElement + " .boundaryline").each(function(r) {
    wt(n, n.config.constellations.boundStyle), n.map(r), n.ctx.stroke();
  }), n.ctx.setLineDash([]), (e = n.ctx) == null || e.restore(), Ar(n);
}
function zh(n) {
  var t, e;
  (t = n.ctx) == null || t.save(), n.container.selectAll(n.parentElement + " .constline").each(function(r) {
    const i = r.properties;
    Au(n, i.rank, n.config.constellations.lineStyle), n.map(r), n.ctx.stroke();
  }), (e = n.ctx) == null || e.restore(), Ar(n);
}
function $h(n) {
  var i;
  at(n, n.config.constellations.nameStyle);
  const t = n.projection.clip, [e, r] = n.config.center;
  n.container.selectAll(n.parentElement + " .constname").each(function(o) {
    const a = o.properties, [c, u] = o.geometry.coordinates;
    if (t && Jn(e, r, c, u)) {
      Au(n, a.rank, n.config.constellations.nameStyle);
      var l = n.mapGeoProjection(o.geometry.coordinates);
      n.ctx.fillText(Sh(n, o), l[0], l[1]);
    }
  }), (i = n.ctx) == null || i.restore();
}
function Nh(n) {
  var o, a;
  (o = n.ctx) == null || o.save(), wt(n, n.config.stars.style);
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.stars || [];
  for (const c of i) {
    const u = c.properties, [l, f] = c.geometry.coordinates;
    if (!(t && u.mag <= n.config.stars.limit && Jn(e, r, l, f)))
      continue;
    const s = n.mapGeoProjection(c.geometry.coordinates), h = yh(n, u);
    n.ctx.fillStyle = mh(n, u), n.ctx.beginPath(), n.ctx.arc(s[0], s[1], h, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill(), n.dataLoader.data.starnames && (n.config.stars.designation && u.mag <= n.config.stars.designationLimit * n.drawParams.adapt && (at(n, n.config.stars.designationStyle), n.ctx.fillText(vh(n, c.id), s[0] + h, s[1])), n.config.stars.propername && u.mag <= n.config.stars.propernameLimit * n.drawParams.adapt && (at(n, n.config.stars.propernameStyle), n.ctx.fillText(wh(n, c.id), s[0] - h, s[1])));
  }
  (a = n.ctx) == null || a.restore();
}
function Th(n) {
  var o, a;
  (o = n.ctx) == null || o.save();
  const t = n.projection.clip, [e, r] = n.config.center, i = n.drawComponents.dsos || [];
  for (const c of i) {
    const u = c.properties, [l, f] = c.geometry.coordinates;
    if (!(t && P0(n, u, n.config.dsos.limit) && Jn(e, r, l, f)))
      continue;
    const s = n.mapGeoProjection(c.geometry.coordinates), h = u.type;
    wt(n, n.config.dsos.colors ? n.config.dsos.symbols[h] : n.config.dsos.style);
    const g = hh(n, u, s);
    "stroke" in n.config.dsos.symbols[h] ? n.ctx.stroke() : n.ctx.fill(), n.config.dsos.names && P0(n, u, n.config.dsos.nameLimit * n.drawParams.adapt) && (at(n, n.config.dsos.nameStyle), n.config.dsos.colors && (n.ctx.fillStyle = n.config.dsos.symbols[h].fill), n.ctx.fillText(ph(n, c), s[0] + g, s[1] - g));
  }
  (a = n.ctx) == null || a.restore();
}
function Ih(n) {
  var a, c;
  const t = n.date, e = n.dataLoader.origin(t).spherical(), r = n.projection.clip, [i, o] = n.config.center;
  (a = n.ctx) == null || a.save(), n.container.selectAll(n.parentElement + " .planet").each(function(u) {
    const l = u.id();
    let f = 12 * n.drawParams.adapt;
    const s = u(t).equatorial(e), h = pt("Point", s.ephemeris.pos, n.config.transform), g = Ru();
    if (r && Jn(i, o, h[0], h[1])) {
      const p = n.mapGeoProjection(h), w = n.config.planets.symbols[l];
      if (n.config.planets.symbolType === "letter" ? (at(n, n.config.planets.symbolStyle), n.ctx.fillStyle = w.fill, n.ctx.fillText(w.letter, p[0], p[1])) : l === "lun" ? ("size" in w && Number.isFinite(w.size) && (f = w.size * n.drawParams.adapt), n.ctx.fillStyle = w.fill, g.type("crescent").size(f * f).age(s.ephemeris.age).position(p)(n.ctx)) : n.config.planets.symbolType === "disk" ? (f = "size" in w && Number.isFinite(w.size) ? w.size * n.drawParams.adapt : bh(n, s.ephemeris), n.ctx.fillStyle = w.fill, g.type("circle").size(f * f).position(p)(n.ctx), n.ctx.fill()) : n.config.planets.symbolType === "symbol" && (at(n, n.config.planets.symbolStyle), n.ctx.font = Ph(n, n.config.planets.symbolStyle.font), n.ctx.fillStyle = w.fill, n.ctx.fillText(w[n.config.planets.symbolType], p[0], p[1])), n.config.planets.names) {
        var d = s[n.config.planets.namesType];
        at(n, n.config.planets.nameStyle), n.ctx.fillStyle = w.fill, n.ctx.fillText(d, p[0] - f / 2, p[1] + f / 2);
      }
    }
  }), (c = n.ctx) == null || c.restore();
}
function Lh(n) {
  if (n.date && n.location && n.drawComponents.horizon) {
    const t = Y1(ir(n.date, n.location, n.config.transform));
    n.drawComponents.horizon.center(t), n.ctx.save(), wt(n, n.config.horizon), n.container.selectAll(n.parentElement + " .horizon").datum(n.drawComponents.horizon()).attr("d", n.map), n.ctx.fill(), n.config.horizon.stroke && n.ctx.stroke(), n.ctx.restore();
  }
}
function Dh(n) {
  if (n.date && n.location && n.drawComponents.daylight) {
    var t = kh(n, "sol", n.date);
    if (t) {
      let e = ir(n.date, n.location, n.config.transform), r = t.ephemeris.pos, i = xt(e, r), o = n.mapGeoProjection(r);
      n.drawComponents.daylight.center(r), n.ctx.save(), fh(n, i, o), n.container.selectAll(n.parentElement + " .daylight").datum(n.drawComponents.daylight()).attr("d", n.map), n.ctx.fill(), n.ctx.fillStyle = "#fff";
      const a = n.projection.clip, [c, u] = n.config.center;
      a && Jn(c, u, r[0], r[1]) && (n.ctx.beginPath(), n.ctx.arc(o[0], o[1], 6, 0, 2 * Math.PI), n.ctx.closePath(), n.ctx.fill()), n.ctx.restore();
    }
  }
}
function $u(n) {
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
function _h(n) {
  var t;
  (t = n.ctx) == null || t.clearRect(0, 0, n.setup.canvas.w, n.setup.canvas.h);
}
async function di(n) {
  if ($u(n), n.ready || (Nu(n), Tu(n)), n.config.mw.show) {
    const t = await n.dataLoader.fetchData("mw"), e = tt(n.config.transform, t);
    Ch(n, e);
  } else
    J1(n);
  if (n.config.lines.graticule.show ? Iu(n) : X1(n), Q1(n), qh(n), n.config.constellations.bounds) {
    const t = await n.dataLoader.fetchData("constellations.borders"), e = tt(n.config.transform, t);
    Gh(n, e);
  } else
    n2(n);
  if (n.config.constellations.lines) {
    const t = await n.dataLoader.fetchData("constellations.lines"), e = tt(n.config.transform, t);
    Oh(n, e);
  } else
    t2(n);
  if (n.config.constellations.names) {
    const t = await n.dataLoader.fetchData("constellations"), e = tt(n.config.transform, t);
    Fh(n, e);
  } else
    K1(n);
  if (n.config.stars.show) {
    const t = await n.dataLoader.fetchData(n.config.stars.data), e = tt(n.config.transform, t);
    Hh(n, e), await n.dataLoader.fetchData("starnames");
  } else
    e2(n);
  if (n.config.dsos.show) {
    const t = await n.dataLoader.fetchData("dsos.bright"), e = tt(n.config.transform, t);
    jh(n, e), await n.dataLoader.fetchData("dsonames");
  } else
    r2(n);
  if (i2(n), n.dataLoader.origin = C1(), n.config.planets.show) {
    const t = await n.dataLoader.fetchData("planets"), e = tt(n.config.transform, t), r = q1(e, n.config);
    Wh(n, r);
  }
}
function Nu(n) {
  const t = n.config.transform === "equatorial" ? [15, 10] : [10, 10];
  n.drawComponents.graticule = yo().stepMinor(t), n.container.selectAll(n.parentElement + " .outline").empty() && n.container.append("path").datum(n.drawComponents.graticule.outline()).attr("class", "outline");
}
function Tu(n) {
  n.container.selectAll(n.parentElement + " .horizon").empty() && (n.drawComponents.horizon = he().radius(90), n.container.append("path").datum(n.drawComponents.horizon()).attr("class", "horizon")), n.container.selectAll(n.parentElement + " .daylight").empty() && (n.drawComponents.daylight = he().radius(179.9), n.container.append("path").datum(n.drawComponents.daylight()).attr("class", "daylight"));
}
function Iu(n) {
  n.container.selectAll(n.parentElement + " .graticule").empty() && Object.keys(n.config.lines).includes("graticule") && n.config.lines.graticule.show && (n.container.append("path").datum(n.drawComponents.graticule).attr("class", "graticule"), "lon" in n.config.lines.graticule && n.config.lines.graticule.lon.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lon").data(k0("lon", n.config.lines.graticule.lon.pos, n.config)).enter().append("path").attr("class", "graticule_lon"), "lat" in n.config.lines.graticule && n.config.lines.graticule.lat.pos.length > 0 && n.container.selectAll(n.parentElement + " .gridvalues_lat").data(k0("lat", n.config.lines.graticule.lat.pos, n.config)).enter().append("path").attr("class", "graticule_lat"));
}
function qh(n) {
  for (let t in n.config.lines)
    t !== "graticule" && n.container.selectAll(n.parentElement + " ." + t).empty() && n.container.append("path").datum(he().radius(90).center(pt("Point", G1[t], n.config.transform))()).attr("class", t);
}
function Ch(n, t) {
  if (n.container.selectAll(n.parentElement + " .mw").empty() && n.container.selectAll(n.parentElement + " .mway").data(t.features).enter().append("path").attr("class", "mw"), n.container.selectAll(n.parentElement + " .mwbg").empty()) {
    const e = _1(t);
    n.container.selectAll(n.parentElement + " .mwaybg").data(e.features).enter().append("path").attr("class", "mwbg");
  }
}
function Fh(n, t) {
  n.container.selectAll(n.parentElement + " .constname").empty() && n.container.selectAll(n.parentElement + " .constnames").data(t.features).enter().append("text").attr("class", "constname");
}
function Gh(n, t) {
  n.container.selectAll(n.parentElement + " .boundaryline").empty() && n.container.selectAll(n.parentElement + " .bounds").data(t.features).enter().append("path").attr("class", "boundaryline");
}
function Oh(n, t) {
  n.container.selectAll(n.parentElement + " .lines").empty() && n.container.selectAll(n.parentElement + " .lines").data(t.features).enter().append("path").attr("class", "constline");
}
function Hh(n, t) {
  n.drawComponents.stars = t.features;
}
function jh(n, t) {
  n.drawComponents.dsos = t.features;
}
function Wh(n, t) {
  n.container.selectAll(n.parentElement + " .planet").empty() && n.container.selectAll(n.parentElement + " .planets").data(t).enter().append("path").attr("class", "planet");
}
function Lu(n, t, e, r) {
  n.container.selectAll(n.parentElement + " ." + e).empty() && n.container.selectAll(n.parentElement + " " + t).data(r.features).enter().append("path").attr("class", e);
}
const Du = function(n, t, e, r, i, o, a = {}) {
  n.save(), n.strokeStyle = "black", n.fillStyle = "rgba(255, 255, 255, 0.8)", r < 2 * o && (o = r / 2), i < 2 * o && (o = i / 2);
  for (const c of Object.keys(a))
    n[c] = a[c];
  n.beginPath(), n.moveTo(t + o, e), a.skipCorner === "top-right" ? n.lineTo(t + r, e) : n.arcTo(t + r, e, t + r, e + i, o), n.arcTo(t + r, e + i, t, e + i, o), n.arcTo(t, e + i, t, e, o), n.arcTo(t, e, t + r, e, o), n.closePath(), n.fill(), n.stroke(), n.restore();
}, _u = function(n, t, e, r, i = {}) {
  n.save(), n.textAlign = "center";
  for (const o of Object.keys(i))
    n[o] = i[o];
  n.fillText(r, t, e), n.restore();
};
function Vh(n) {
  var u, l;
  Wn(n, ["custompoints"]);
  const t = tt(n.config.transform, n.customData.points || []);
  Lu(n, ".cpoints", "custompoints", t);
  const e = { fillStyle: "transparent", lineWidth: 1, strokeStyle: "red" }, r = { fillStyle: "rgba(255, 255, 255, 0.7)", opacity: 0.5, strokeStyle: "lightgray" }, i = {
    textAlign: "center",
    fillStyle: "black",
    font: "15px 'Lucida Sans Unicode', 'DejaVu Sans', Helvetica, Arial, serif"
  }, o = n.projection.clip, [a, c] = n.config.center;
  (u = n.ctx) == null || u.save(), n.container.selectAll(n.parentElement + " .custompoints").each(function(f) {
    const [s, h] = f.geometry.coordinates;
    if (o && Jn(a, c, s, h)) {
      const g = f.properties, d = { ...e, ...g.style };
      for (const m of Object.keys(d))
        n.ctx[m] = d[m];
      const p = n.mapGeoProjection(f.geometry.coordinates), w = g.dim || 6;
      n.ctx.beginPath(), n.ctx.arc(p[0], p[1], w, 0, 2 * Math.PI), n.ctx.stroke(), n.ctx.closePath(), n.ctx.fill(), n.ctx.beginPath(), n.ctx.moveTo(p[0], p[1] + w), n.ctx.lineTo(p[0], p[1] - w), n.ctx.moveTo(p[0] - w, p[1]), n.ctx.lineTo(p[0] + w, p[1]), n.ctx.stroke();
      const [k, x] = [n.ctx.measureText(g.name).width, 20];
      Du(n.ctx, p[0] - k / 2, p[1] - w * 3 - 10, k, x, 3, r), _u(n.ctx, p[0], p[1] + x - 19 - w * 3, g.name, i);
    }
  }), (l = n.ctx) == null || l.restore();
}
function Bh(n) {
  var c, u;
  Wn(n, ["customlines"]);
  const t = tt(n.config.transform, n.customData.lines || []);
  Lu(n, ".clines", "customlines", t);
  const e = { fillStyle: "yellow", lineWidth: 3, strokeStyle: "yellow" }, r = { textAlign: "center", fillStyle: "black" };
  (c = n.ctx) == null || c.save();
  const i = n.projection.clip, [o, a] = n.config.center;
  n.container.selectAll(n.parentElement + " .customlines").each(function(l) {
    n.ctx.beginPath();
    const f = l.properties, s = { ...e, ...f.style };
    for (const p of Object.keys(s))
      n.ctx[p] = s[p];
    l.geometry.coordinates.forEach((p) => {
      p.forEach((w, k) => {
        const [x, m] = w;
        if (i && Jn(o, a, x, m)) {
          const S = n.mapGeoProjection(w);
          k === 0 ? n.ctx.moveTo(S[0], S[1]) : n.ctx.lineTo(S[0], S[1]);
        }
      });
    }), n.ctx.stroke();
    const g = { ...e, ...f.style };
    for (const p of Object.keys(g))
      n.ctx[p] = g[p];
    const d = -12;
    f.labels.forEach((p) => {
      const [w, k] = p.coordinates;
      if (i && Jn(o, a, w, k)) {
        const x = n.mapGeoProjection(p.coordinates);
        n.ctx.beginPath(), n.ctx.moveTo(x[0], x[1]), n.ctx.lineTo(x[0] + d, x[1]), n.ctx.stroke();
        const [m, S] = [n.ctx.measureText(p.text).width + 4, 14];
        Du(n.ctx, x[0] - m - 10 + d, x[1] - 10, m + 8, S, 3, { strokeStyle: "white" }), _u(n.ctx, x[0] - m / 2 - 4 + d, x[1] + S - 14, p.text, r);
      }
    });
  }), (u = n.ctx) == null || u.restore();
}
var Ce = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Uh(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
function Zh(n) {
  var t = typeof n;
  return n != null && (t == "object" || t == "function");
}
var qu = Zh, Yh = typeof Ce == "object" && Ce && Ce.Object === Object && Ce, Xh = Yh, Qh = Xh, Jh = typeof self == "object" && self && self.Object === Object && self, Kh = Qh || Jh || Function("return this")(), Cu = Kh, ng = Cu, tg = function() {
  return ng.Date.now();
}, eg = tg, rg = /\s/;
function ig(n) {
  for (var t = n.length; t-- && rg.test(n.charAt(t)); )
    ;
  return t;
}
var og = ig, ag = og, cg = /^\s+/;
function ug(n) {
  return n && n.slice(0, ag(n) + 1).replace(cg, "");
}
var lg = ug, fg = Cu, sg = fg.Symbol, Fu = sg, A0 = Fu, Gu = Object.prototype, hg = Gu.hasOwnProperty, gg = Gu.toString, Ut = A0 ? A0.toStringTag : void 0;
function dg(n) {
  var t = hg.call(n, Ut), e = n[Ut];
  try {
    n[Ut] = void 0;
    var r = !0;
  } catch {
  }
  var i = gg.call(n);
  return r && (t ? n[Ut] = e : delete n[Ut]), i;
}
var pg = dg, vg = Object.prototype, wg = vg.toString;
function yg(n) {
  return wg.call(n);
}
var Mg = yg, z0 = Fu, mg = pg, Sg = Mg, bg = "[object Null]", Pg = "[object Undefined]", $0 = z0 ? z0.toStringTag : void 0;
function Eg(n) {
  return n == null ? n === void 0 ? Pg : bg : $0 && $0 in Object(n) ? mg(n) : Sg(n);
}
var kg = Eg;
function xg(n) {
  return n != null && typeof n == "object";
}
var Rg = xg, Ag = kg, zg = Rg, $g = "[object Symbol]";
function Ng(n) {
  return typeof n == "symbol" || zg(n) && Ag(n) == $g;
}
var Tg = Ng, Ig = lg, N0 = qu, Lg = Tg, T0 = NaN, Dg = /^[-+]0x[0-9a-f]+$/i, _g = /^0b[01]+$/i, qg = /^0o[0-7]+$/i, Cg = parseInt;
function Fg(n) {
  if (typeof n == "number")
    return n;
  if (Lg(n))
    return T0;
  if (N0(n)) {
    var t = typeof n.valueOf == "function" ? n.valueOf() : n;
    n = N0(t) ? t + "" : t;
  }
  if (typeof n != "string")
    return n === 0 ? n : +n;
  n = Ig(n);
  var e = _g.test(n);
  return e || qg.test(n) ? Cg(n.slice(2), e ? 2 : 8) : Dg.test(n) ? T0 : +n;
}
var Gg = Fg, Og = qu, pi = eg, I0 = Gg, Hg = "Expected a function", jg = Math.max, Wg = Math.min;
function Vg(n, t, e) {
  var r, i, o, a, c, u, l = 0, f = !1, s = !1, h = !0;
  if (typeof n != "function")
    throw new TypeError(Hg);
  t = I0(t) || 0, Og(e) && (f = !!e.leading, s = "maxWait" in e, o = s ? jg(I0(e.maxWait) || 0, t) : o, h = "trailing" in e ? !!e.trailing : h);
  function g(v) {
    var M = r, T = i;
    return r = i = void 0, l = v, a = n.apply(T, M), a;
  }
  function d(v) {
    return l = v, c = setTimeout(k, t), f ? g(v) : a;
  }
  function p(v) {
    var M = v - u, T = v - l, _ = t - M;
    return s ? Wg(_, o - T) : _;
  }
  function w(v) {
    var M = v - u, T = v - l;
    return u === void 0 || M >= t || M < 0 || s && T >= o;
  }
  function k() {
    var v = pi();
    if (w(v))
      return x(v);
    c = setTimeout(k, p(v));
  }
  function x(v) {
    return c = void 0, h && r ? g(v) : (r = i = void 0, a);
  }
  function m() {
    c !== void 0 && clearTimeout(c), l = 0, r = u = i = c = void 0;
  }
  function S() {
    return c === void 0 ? a : x(pi());
  }
  function A() {
    var v = pi(), M = w(v);
    if (r = arguments, i = this, u = v, M) {
      if (c === void 0)
        return d(u);
      if (s)
        return clearTimeout(c), c = setTimeout(k, t), g(u);
    }
    return c === void 0 && (c = setTimeout(k, t)), a;
  }
  return A.cancel = m, A.flush = S, A;
}
var Bg = Vg;
const Ug = /* @__PURE__ */ Uh(Bg);
var z = Math.abs, ln = Math.atan, Q = Math.atan2, P = Math.cos, Kn = Math.exp, Ot = Math.floor, hn = Math.log, ot = Math.max, xn = Math.min, Me = Math.pow, zr = Math.round, U = Math.sign || function(n) {
  return n > 0 ? 1 : n < 0 ? -1 : 0;
}, b = Math.sin, Z = Math.tan, I = 1e-6, zt = 1e-12, E = Math.PI, D = E / 2, Tn = E / 4, _n = Math.SQRT1_2, tn = R(2), Gn = R(E), On = E * 2, K = 180 / E, Y = E / 180;
function Zg(n) {
  return n ? n / Math.sin(n) : 1;
}
function O(n) {
  return n > 1 ? D : n < -1 ? -D : Math.asin(n);
}
function pn(n) {
  return n > 1 ? 0 : n < -1 ? E : Math.acos(n);
}
function R(n) {
  return n > 0 ? Math.sqrt(n) : 0;
}
function Yg(n) {
  return n = Kn(2 * n), (n - 1) / (n + 1);
}
function $o(n) {
  return (Kn(n) - Kn(-n)) / 2;
}
function Ou(n) {
  return (Kn(n) + Kn(-n)) / 2;
}
function Xg(n) {
  return hn(n + R(n * n + 1));
}
function Qg(n) {
  return hn(n + R(n * n - 1));
}
function Hu(n) {
  var t = Z(n / 2), e = 2 * hn(P(n / 2)) / (t * t);
  function r(i, o) {
    var a = P(i), c = P(o), u = b(o), l = c * a, f = -((1 - l ? hn((1 + l) / 2) / (1 - l) : -0.5) + e / (1 + l));
    return [f * c * b(i), f * u];
  }
  return r.invert = function(i, o) {
    var a = R(i * i + o * o), c = -n / 2, u = 50, l;
    if (!a) return [0, 0];
    do {
      var f = c / 2, s = P(f), h = b(f), g = h / s, d = -hn(z(s));
      c -= l = (2 / g * d - e * g - a) / (-d / (h * h) + 1 - e / (2 * s * s)) * (s < 0 ? 0.7 : 1);
    } while (z(l) > I && --u > 0);
    var p = b(c);
    return [Q(i * p, a * P(c)), O(o * p / a)];
  }, r;
}
function Jg() {
  var n = D, t = gn(Hu), e = t(n);
  return e.radius = function(r) {
    return arguments.length ? t(n = r * Y) : n * K;
  }, e.scale(179.976).clipAngle(147);
}
function Or(n, t) {
  var e = P(t), r = Zg(pn(e * P(n /= 2)));
  return [2 * e * b(n) * r, b(t) * r];
}
Or.invert = function(n, t) {
  if (!(n * n + 4 * t * t > E * E + I)) {
    var e = n, r = t, i = 25;
    do {
      var o = b(e), a = b(e / 2), c = P(e / 2), u = b(r), l = P(r), f = b(2 * r), s = u * u, h = l * l, g = a * a, d = 1 - h * c * c, p = d ? pn(l * c) * R(w = 1 / d) : w = 0, w, k = 2 * p * l * a - n, x = p * u - t, m = w * (h * g + p * l * c * s), S = w * (0.5 * o * f - p * 2 * u * a), A = w * 0.25 * (f * a - p * u * h * o), v = w * (s * c + p * g * l), M = S * A - v * m;
      if (!M) break;
      var T = (x * S - k * v) / M, _ = (k * A - x * m) / M;
      e -= T, r -= _;
    } while ((z(T) > I || z(_) > I) && --i > 0);
    return [e, r];
  }
};
function Kg() {
  return q(Or).scale(152.63);
}
function ju(n) {
  var t = b(n), e = P(n), r = n >= 0 ? 1 : -1, i = Z(r * n), o = (1 + t - e) / 2;
  function a(c, u) {
    var l = P(u), f = P(c /= 2);
    return [
      (1 + l) * b(c),
      (r * u > -Q(f, i) - 1e-3 ? 0 : -r * 10) + o + b(u) * e - (1 + l) * t * f
      // TODO D3 core should allow null or [NaN, NaN] to be returned.
    ];
  }
  return a.invert = function(c, u) {
    var l = 0, f = 0, s = 50;
    do {
      var h = P(l), g = b(l), d = P(f), p = b(f), w = 1 + d, k = w * g - c, x = o + p * e - w * t * h - u, m = w * h / 2, S = -g * p, A = t * w * g / 2, v = e * d + t * h * p, M = S * A - v * m, T = (x * S - k * v) / M / 2, _ = (k * A - x * m) / M;
      z(_) > 2 && (_ /= 2), l -= T, f -= _;
    } while ((z(T) > I || z(_) > I) && --s > 0);
    return r * f > -Q(P(l), i) - 1e-3 ? [l * 2, f] : null;
  }, a;
}
function n3() {
  var n = 20 * Y, t = n >= 0 ? 1 : -1, e = Z(t * n), r = gn(ju), i = r(n), o = i.stream;
  return i.parallel = function(a) {
    return arguments.length ? (e = Z((t = (n = a * Y) >= 0 ? 1 : -1) * n), r(n)) : n * K;
  }, i.stream = function(a) {
    var c = i.rotate(), u = o(a), l = (i.rotate([0, 0]), o(a)), f = i.precision();
    return i.rotate(c), u.sphere = function() {
      l.polygonStart(), l.lineStart();
      for (var s = t * -180; t * s < 180; s += t * 90)
        l.point(s, t * 90);
      if (n) for (; t * (s -= 3 * t * f) >= -180; )
        l.point(s, t * -Q(P(s * Y / 2), e) * K);
      l.lineEnd(), l.polygonEnd();
    }, u;
  }, i.scale(218.695).center([0, 28.0974]);
}
function Hr(n, t) {
  var e = Z(t / 2), r = R(1 - e * e), i = 1 + r * P(n /= 2), o = b(n) * r / i, a = e / i, c = o * o, u = a * a;
  return [
    4 / 3 * o * (3 + c - 3 * u),
    4 / 3 * a * (3 + 3 * c - u)
  ];
}
Hr.invert = function(n, t) {
  if (n *= 3 / 8, t *= 3 / 8, !n && z(t) > 1) return null;
  var e = n * n, r = t * t, i = 1 + e + r, o = R((i - R(i * i - 4 * t * t)) / 2), a = O(o) / 3, c = o ? Qg(z(t / o)) / 3 : Xg(z(n)) / 3, u = P(a), l = Ou(c), f = l * l - u * u;
  return [
    U(n) * 2 * Q($o(c) * u, 0.25 - f),
    U(t) * 2 * Q(l * b(a), 0.25 + f)
  ];
};
function t3() {
  return q(Hr).scale(66.1603);
}
var vi = R(8), e3 = hn(1 + tn);
function No(n, t) {
  var e = z(t);
  return e < Tn ? [n, hn(Z(Tn + t / 2))] : [n * P(e) * (2 * tn - 1 / b(e)), U(t) * (2 * tn * (e - Tn) - hn(Z(e / 2)))];
}
No.invert = function(n, t) {
  if ((o = z(t)) < e3) return [n, 2 * ln(Kn(t)) - D];
  var e = Tn, r = 25, i, o;
  do {
    var a = P(e / 2), c = Z(e / 2);
    e -= i = (vi * (e - Tn) - hn(c) - o) / (vi - a * a / (2 * c));
  } while (z(i) > zt && --r > 0);
  return [n / (P(e) * (vi - 1 / b(e))), U(t) * e];
};
function r3() {
  return q(No).scale(112.314);
}
function Wu(n) {
  var t = 2 * E / n;
  function e(r, i) {
    var o = vt(r, i);
    if (z(r) > D) {
      var a = Q(o[1], o[0]), c = R(o[0] * o[0] + o[1] * o[1]), u = t * zr((a - D) / t) + D, l = Q(b(a -= u), 2 - P(a));
      a = u + O(E / c * b(l)) - l, o[0] = c * P(a), o[1] = c * b(a);
    }
    return o;
  }
  return e.invert = function(r, i) {
    var o = R(r * r + i * i);
    if (o > D) {
      var a = Q(i, r), c = t * zr((a - D) / t) + D, u = a > c ? -1 : 1, l = o * P(c - a), f = 1 / Z(u * pn((l - E) / R(E * (E - 2 * l) + o * o)));
      a = c + 2 * ln((f + u * R(f * f - 3)) / 3), r = o * P(a), i = o * b(a);
    }
    return vt.invert(r, i);
  }, e;
}
function i3() {
  var n = 5, t = gn(Wu), e = t(n), r = e.stream, i = 0.01, o = -P(i * Y), a = b(i * Y);
  return e.lobes = function(c) {
    return arguments.length ? t(n = +c) : n;
  }, e.stream = function(c) {
    var u = e.rotate(), l = r(c), f = (e.rotate([0, 0]), r(c));
    return e.rotate(u), l.sphere = function() {
      f.polygonStart(), f.lineStart();
      for (var s = 0, h = 360 / n, g = 2 * E / n, d = 90 - 180 / n, p = D; s < n; ++s, d -= h, p -= g)
        f.point(Q(a * P(p), o) * K, O(a * b(p)) * K), d < -90 ? (f.point(-90, -180 - d - i), f.point(-90, -180 - d + i)) : (f.point(90, d + i), f.point(90, d - i));
      f.lineEnd(), f.polygonEnd();
    }, l;
  }, e.scale(87.8076).center([0, 17.1875]).clipAngle(180 - 1e-3);
}
function jr(n, t) {
  if (arguments.length < 2 && (t = n), t === 1) return Dt;
  if (t === 1 / 0) return Vu;
  function e(r, i) {
    var o = Dt(r / t, i);
    return o[0] *= n, o;
  }
  return e.invert = function(r, i) {
    var o = Dt.invert(r / n, i);
    return o[0] *= t, o;
  }, e;
}
function Vu(n, t) {
  return [
    n * P(t) / P(t /= 2),
    2 * b(t)
  ];
}
Vu.invert = function(n, t) {
  var e = 2 * O(t / 2);
  return [
    n * P(e / 2) / P(e),
    e
  ];
};
function o3() {
  var n = 2, t = gn(jr), e = t(n);
  return e.coefficient = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(169.529);
}
function $r(n, t, e) {
  var r = 100, i, o, a;
  e = e === void 0 ? 0 : +e, t = +t;
  do
    o = n(e), a = n(e + I), o === a && (a = o + I), e -= i = -1 * I * (o - t) / (o - a);
  while (r-- > 0 && z(i) > I);
  return r < 0 ? NaN : e;
}
function To(n, t, e) {
  return t === void 0 && (t = 40), e === void 0 && (e = zt), function(r, i, o, a) {
    var c, u, l;
    o = o === void 0 ? 0 : +o, a = a === void 0 ? 0 : +a;
    for (var f = 0; f < t; f++) {
      var s = n(o, a), h = s[0] - r, g = s[1] - i;
      if (z(h) < e && z(g) < e) break;
      var d = h * h + g * g;
      if (d > c) {
        o -= u /= 2, a -= l /= 2;
        continue;
      }
      c = d;
      var p = (o > 0 ? -1 : 1) * e, w = (a > 0 ? -1 : 1) * e, k = n(o + p, a), x = n(o, a + w), m = (k[0] - s[0]) / p, S = (k[1] - s[1]) / p, A = (x[0] - s[0]) / w, v = (x[1] - s[1]) / w, M = v * m - S * A, T = (z(M) < 0.5 ? 0.5 : 1) / M;
      if (u = (g * A - h * v) * T, l = (h * S - g * m) * T, o += u, a += l, z(u) < e && z(l) < e) break;
    }
    return [o, a];
  };
}
function Bu() {
  var n = jr(1.68, 2), t = 1.4, e = 12;
  function r(i, o) {
    if (i + o < -t) {
      var a = (i - o + 1.6) * (i + o + t) / 8;
      i += a, o -= 0.8 * a * b(o + E / 2);
    }
    var c = n(i, o), u = (1 - P(i * o)) / e;
    return c[1] < 0 && (c[0] *= 1 + u), c[1] > 0 && (c[1] *= 1 + u / 1.5 * c[0] * c[0]), c;
  }
  return r.invert = To(r), r;
}
function a3() {
  return q(Bu()).rotate([-16.5, -42]).scale(176.57).center([7.93, 0.09]);
}
function Uu(n, t) {
  var e = n * b(t), r = 30, i;
  do
    t -= i = (t + b(t) - e) / (1 + P(t));
  while (z(i) > I && --r > 0);
  return t / 2;
}
function Io(n, t, e) {
  function r(i, o) {
    return [n * i * P(o = Uu(e, o)), t * b(o)];
  }
  return r.invert = function(i, o) {
    return o = O(o / t), [i / (n * P(o)), O((2 * o + b(2 * o)) / e)];
  }, r;
}
var yt = Io(tn / D, tn, E);
function Zu() {
  return q(yt).scale(169.529);
}
var Nr = 2.00276, Yu = 1.11072;
function Wr(n, t) {
  var e = Uu(E, t);
  return [Nr * n / (1 / P(t) + Yu / P(e)), (t + tn * b(e)) / Nr];
}
Wr.invert = function(n, t) {
  var e = Nr * t, r = t < 0 ? -Tn : Tn, i = 25, o, a;
  do
    a = e - tn * b(r), r -= o = (b(2 * r) + 2 * r - E * b(a)) / (2 * P(2 * r) + 2 + E * P(a) * tn * P(r));
  while (z(o) > I && --i > 0);
  return a = e - tn * b(r), [n * (1 / P(a) + Yu / P(r)) / Nr, a];
};
function c3() {
  return q(Wr).scale(160.857);
}
function Vt(n) {
  var t = 0, e = gn(n), r = e(t);
  return r.parallel = function(i) {
    return arguments.length ? e(t = i * Y) : t * K;
  }, r;
}
function ut(n, t) {
  return [n * P(t), t];
}
ut.invert = function(n, t) {
  return [n / P(t), t];
};
function u3() {
  return q(ut).scale(152.63);
}
function Xu(n) {
  if (!n) return ut;
  var t = 1 / Z(n);
  function e(r, i) {
    var o = t + n - i, a = o && r * P(i) / o;
    return [o * b(a), t - o * P(a)];
  }
  return e.invert = function(r, i) {
    var o = R(r * r + (i = t - i) * i), a = t + n - o;
    return [o / P(a) * Q(r, i), a];
  }, e;
}
function l3() {
  return Vt(Xu).scale(123.082).center([0, 26.1441]).parallel(45);
}
function Qu(n) {
  function t(e, r) {
    var i = D - r, o = i && e * n * b(i) / i;
    return [i * b(o) / n, D - i * P(o)];
  }
  return t.invert = function(e, r) {
    var i = e * n, o = D - r, a = R(i * i + o * o), c = Q(i, o);
    return [(a ? a / b(a) : 1) * c / n, D - a];
  }, t;
}
function f3() {
  var n = 0.5, t = gn(Qu), e = t(n);
  return e.fraction = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(158.837);
}
var Ju = Io(1, 4 / E, E);
function s3() {
  return q(Ju).scale(152.63);
}
function L0(n, t, e, r, i, o) {
  var a = P(o), c;
  if (z(n) > 1 || z(o) > 1)
    c = pn(e * i + t * r * a);
  else {
    var u = b(n / 2), l = b(o / 2);
    c = 2 * O(R(u * u + t * r * l * l));
  }
  return z(c) > I ? [c, Q(r * b(o), t * i - e * r * a)] : [0, 0];
}
function wi(n, t, e) {
  return pn((n * n + t * t - e * e) / (2 * n * t));
}
function h3(n) {
  return n - 2 * E * Ot((n + E) / (2 * E));
}
function Ku(n, t, e) {
  for (var r = [
    [n[0], n[1], b(n[1]), P(n[1])],
    [t[0], t[1], b(t[1]), P(t[1])],
    [e[0], e[1], b(e[1]), P(e[1])]
  ], i = r[2], o, a = 0; a < 3; ++a, i = o)
    o = r[a], i.v = L0(o[1] - i[1], i[3], i[2], o[3], o[2], o[0] - i[0]), i.point = [0, 0];
  var c = wi(r[0].v[0], r[2].v[0], r[1].v[0]), u = wi(r[0].v[0], r[1].v[0], r[2].v[0]), l = E - c;
  r[2].point[1] = 0, r[0].point[0] = -(r[1].point[0] = r[0].v[0] / 2);
  var f = [
    r[2].point[0] = r[0].point[0] + r[2].v[0] * P(c),
    2 * (r[0].point[1] = r[1].point[1] = r[2].v[0] * b(c))
  ];
  function s(h, g) {
    var d = b(g), p = P(g), w = new Array(3), k;
    for (k = 0; k < 3; ++k) {
      var x = r[k];
      if (w[k] = L0(g - x[1], x[3], x[2], p, d, h - x[0]), !w[k][0]) return x.point;
      w[k][1] = h3(w[k][1] - x.v[1]);
    }
    var m = f.slice();
    for (k = 0; k < 3; ++k) {
      var S = k == 2 ? 0 : k + 1, A = wi(r[k].v[0], w[k][0], w[S][0]);
      w[k][1] < 0 && (A = -A), k ? k == 1 ? (A = u - A, m[0] -= w[k][0] * P(A), m[1] -= w[k][0] * b(A)) : (A = l - A, m[0] += w[k][0] * P(A), m[1] += w[k][0] * b(A)) : (m[0] += w[k][0] * P(A), m[1] -= w[k][0] * b(A));
    }
    return m[0] /= 3, m[1] /= 3, m;
  }
  return s;
}
function yi(n) {
  return n[0] *= Y, n[1] *= Y, n;
}
function g3() {
  return nl([0, 22], [45, 22], [22.5, -22]).scale(380).center([22.5, 2]);
}
function nl(n, t, e) {
  var r = Wt({ type: "MultiPoint", coordinates: [n, t, e] }), i = [-r[0], -r[1]], o = Ct(i), a = Ku(yi(o(n)), yi(o(t)), yi(o(e)));
  a.invert = To(a);
  var c = q(a).rotate(i), u = c.center;
  return delete c.rotate, c.center = function(l) {
    return arguments.length ? u(o(l)) : o.invert(u());
  }, c.clipAngle(90);
}
function Zn(n, t) {
  var e = R(1 - b(t));
  return [2 / Gn * n * e, Gn * (1 - e)];
}
Zn.invert = function(n, t) {
  var e = (e = t / Gn - 1) * e;
  return [e > 0 ? n * R(E / e) / 2 : 0, O(1 - e)];
};
function d3() {
  return q(Zn).scale(95.6464).center([0, 30]);
}
function tl(n) {
  var t = Z(n);
  function e(r, i) {
    return [r, (r ? r / b(r) : 1) * (b(i) * P(r) - t * P(i))];
  }
  return e.invert = t ? function(r, i) {
    r && (i *= b(r) / r);
    var o = P(r);
    return [r, 2 * Q(R(o * o + t * t - i * i) - o, t - i)];
  } : function(r, i) {
    return [r, O(r ? i * Z(r) / r : i)];
  }, e;
}
function p3() {
  return Vt(tl).scale(249.828).clipAngle(90);
}
var Tr = R(3);
function Lo(n, t) {
  return [Tr * n * (2 * P(2 * t / 3) - 1) / Gn, Tr * Gn * b(t / 3)];
}
Lo.invert = function(n, t) {
  var e = 3 * O(t / (Tr * Gn));
  return [Gn * n / (Tr * (2 * P(2 * e / 3) - 1)), e];
};
function v3() {
  return q(Lo).scale(156.19);
}
function Do(n) {
  var t = P(n);
  function e(r, i) {
    return [r * t, b(i) / t];
  }
  return e.invert = function(r, i) {
    return [r / t, O(i * t)];
  }, e;
}
function w3() {
  return Vt(Do).parallel(38.58).scale(195.044);
}
function el(n) {
  var t = P(n);
  function e(r, i) {
    return [r * t, (1 + t) * Z(i / 2)];
  }
  return e.invert = function(r, i) {
    return [r / t, ln(i / (1 + t)) * 2];
  }, e;
}
function y3() {
  return Vt(el).scale(124.75);
}
function _o(n, t) {
  var e = R(8 / (3 * E));
  return [
    e * n * (1 - z(t) / E),
    e * t
  ];
}
_o.invert = function(n, t) {
  var e = R(8 / (3 * E)), r = t / e;
  return [
    n / (e * (1 - z(r) / E)),
    r
  ];
};
function M3() {
  return q(_o).scale(165.664);
}
function qo(n, t) {
  var e = R(4 - 3 * b(z(t)));
  return [
    2 / R(6 * E) * n * e,
    U(t) * R(2 * E / 3) * (2 - e)
  ];
}
qo.invert = function(n, t) {
  var e = 2 - z(t) / R(2 * E / 3);
  return [
    n * R(6 * E) / (2 * e),
    U(t) * O((4 - e * e) / 3)
  ];
};
function m3() {
  return q(qo).scale(165.664);
}
function Co(n, t) {
  var e = R(E * (4 + E));
  return [
    2 / e * n * (1 + R(1 - 4 * t * t / (E * E))),
    4 / e * t
  ];
}
Co.invert = function(n, t) {
  var e = R(E * (4 + E)) / 2;
  return [
    n * e / (1 + R(1 - t * t * (4 + E) / (4 * E))),
    t * e / 2
  ];
};
function S3() {
  return q(Co).scale(180.739);
}
function Fo(n, t) {
  var e = (2 + D) * b(t);
  t /= 2;
  for (var r = 0, i = 1 / 0; r < 10 && z(i) > I; r++) {
    var o = P(t);
    t -= i = (t + b(t) * (o + 2) - e) / (2 * o * (1 + o));
  }
  return [
    2 / R(E * (4 + E)) * n * (1 + P(t)),
    2 * R(E / (4 + E)) * b(t)
  ];
}
Fo.invert = function(n, t) {
  var e = t * R((4 + E) / E) / 2, r = O(e), i = P(r);
  return [
    n / (2 / R(E * (4 + E)) * (1 + i)),
    O((r + e * (i + 2)) / (2 + D))
  ];
};
function b3() {
  return q(Fo).scale(180.739);
}
function Go(n, t) {
  return [
    n * (1 + P(t)) / R(2 + E),
    2 * t / R(2 + E)
  ];
}
Go.invert = function(n, t) {
  var e = R(2 + E), r = t * e / 2;
  return [
    e * n / (1 + P(r)),
    r
  ];
};
function P3() {
  return q(Go).scale(173.044);
}
function Oo(n, t) {
  for (var e = (1 + D) * b(t), r = 0, i = 1 / 0; r < 10 && z(i) > I; r++)
    t -= i = (t + b(t) - e) / (1 + P(t));
  return e = R(2 + E), [
    n * (1 + P(t)) / e,
    2 * t / e
  ];
}
Oo.invert = function(n, t) {
  var e = 1 + D, r = R(e / 2);
  return [
    n * 2 * r / (1 + P(t *= r)),
    O((t + b(t)) / e)
  ];
};
function E3() {
  return q(Oo).scale(173.044);
}
var Ir = 3 + 2 * tn;
function Ho(n, t) {
  var e = b(n /= 2), r = P(n), i = R(P(t)), o = P(t /= 2), a = b(t) / (o + tn * r * i), c = R(2 / (1 + a * a)), u = R((tn * o + (r + e) * i) / (tn * o + (r - e) * i));
  return [
    Ir * (c * (u - 1 / u) - 2 * hn(u)),
    Ir * (c * a * (u + 1 / u) - 2 * ln(a))
  ];
}
Ho.invert = function(n, t) {
  if (!(o = Hr.invert(n / 1.2, t * 1.065))) return null;
  var e = o[0], r = o[1], i = 20, o;
  n /= Ir, t /= Ir;
  do {
    var a = e / 2, c = r / 2, u = b(a), l = P(a), f = b(c), s = P(c), h = P(r), g = R(h), d = f / (s + tn * l * g), p = d * d, w = R(2 / (1 + p)), k = tn * s + (l + u) * g, x = tn * s + (l - u) * g, m = k / x, S = R(m), A = S - 1 / S, v = S + 1 / S, M = w * A - 2 * hn(S) - n, T = w * d * v - 2 * ln(d) - t, _ = f && _n * g * u * p / f, H = (tn * l * s + g) / (2 * (s + tn * l * g) * (s + tn * l * g) * g), N = -0.5 * d * w * w * w, L = N * _, B = N * H, F = (F = 2 * s + tn * g * (l - u)) * F * S, $ = (tn * l * s * g + h) / F, V = -(tn * u * f) / (g * F), J = A * L - 2 * $ / S + w * ($ + $ / m), en = A * B - 2 * V / S + w * (V + V / m), rn = d * v * L - 2 * _ / (1 + p) + w * v * _ + w * d * ($ - $ / m), an = d * v * B - 2 * H / (1 + p) + w * v * H + w * d * (V - V / m), dn = en * rn - an * J;
    if (!dn) break;
    var Sn = (T * en - M * an) / dn, bn = (M * rn - T * J) / dn;
    e -= Sn, r = ot(-D, xn(D, r - bn));
  } while ((z(Sn) > I || z(bn) > I) && --i > 0);
  return z(z(r) - D) < I ? [0, r] : i && [e, r];
};
function k3() {
  return q(Ho).scale(62.5271);
}
var Lr = P(35 * Y);
function jo(n, t) {
  var e = Z(t / 2);
  return [n * Lr * R(1 - e * e), (1 + Lr) * e];
}
jo.invert = function(n, t) {
  var e = t / (1 + Lr);
  return [n && n / (Lr * R(1 - e * e)), 2 * ln(e)];
};
function x3() {
  return q(jo).scale(137.152);
}
function Wo(n, t) {
  var e = t / 2, r = P(e);
  return [2 * n / Gn * P(t) * r * r, Gn * Z(e)];
}
Wo.invert = function(n, t) {
  var e = ln(t / Gn), r = P(e), i = 2 * e;
  return [n * Gn / 2 / (P(i) * r * r), i];
};
function R3() {
  return q(Wo).scale(135.264);
}
function rl(n) {
  var t = 1 - n, e = o(E, 0)[0] - o(-E, 0)[0], r = o(0, D)[1] - o(0, -D)[1], i = R(2 * r / e);
  function o(u, l) {
    var f = P(l), s = b(l);
    return [
      f / (t + n * f) * u,
      t * l + n * s
    ];
  }
  function a(u, l) {
    var f = o(u, l);
    return [f[0] * i, f[1] / i];
  }
  function c(u) {
    return a(0, u)[1];
  }
  return a.invert = function(u, l) {
    var f = $r(c, l), s = u / i * (n + t / P(f));
    return [s, f];
  }, a;
}
function A3() {
  var n = 0.5, t = gn(rl), e = t(n);
  return e.alpha = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(168.725);
}
function D0(n) {
  return [n[0] / 2, O(Z(n[1] / 2 * Y)) * K];
}
function _0(n) {
  return [n[0] * 2, 2 * ln(b(n[1] * Y)) * K];
}
function z3(n) {
  n == null && (n = ku);
  var t = n(), e = bu().scale(K).precision(0).clipAngle(null).translate([0, 0]);
  function r(o) {
    return t(D0(o));
  }
  t.invert && (r.invert = function(o) {
    return _0(t.invert(o));
  }), r.stream = function(o) {
    var a = t.stream(o), c = e.stream({
      point: function(u, l) {
        a.point(u / 2, O(Z(-l / 2 * Y)) * K);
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
    return arguments.length ? (t.center(D0(o)), r) : _0(t.center());
  }, i("angle"), i("clipAngle"), i("clipExtent"), i("fitExtent"), i("fitHeight"), i("fitSize"), i("fitWidth"), i("scale"), i("translate"), i("precision"), r.scale(249.5);
}
function il(n, t) {
  var e = 2 * E / t, r = n * n;
  function i(o, a) {
    var c = vt(o, a), u = c[0], l = c[1], f = u * u + l * l;
    if (f > r) {
      var s = R(f), h = Q(l, u), g = e * zr(h / e), d = h - g, p = n * P(d), w = (n * b(d) - d * b(p)) / (D - p), k = q0(d, w), x = (E - n) / Fe(k, p, E);
      u = s;
      var m = 50, S;
      do
        u -= S = (n + Fe(k, p, u) * x - s) / (k(u) * x);
      while (z(S) > I && --m > 0);
      l = d * b(u), u < D && (l -= w * (u - D));
      var A = b(g), v = P(g);
      c[0] = u * v - l * A, c[1] = u * A + l * v;
    }
    return c;
  }
  return i.invert = function(o, a) {
    var c = o * o + a * a;
    if (c > r) {
      var u = R(c), l = Q(a, o), f = e * zr(l / e), s = l - f;
      o = u * P(s), a = u * b(s);
      for (var h = o - D, g = b(o), d = a / g, p = o < D ? 1 / 0 : 0, w = 10; ; ) {
        var k = n * b(d), x = n * P(d), m = b(x), S = D - x, A = (k - d * m) / S, v = q0(d, A);
        if (z(p) < zt || !--w) break;
        d -= p = (d * g - A * h - a) / (g - h * 2 * (S * (x + d * k * P(x) - m) - k * (k - d * m)) / (S * S));
      }
      u = n + Fe(v, x, o) * (E - n) / Fe(v, x, E), l = f + d, o = u * P(l), a = u * b(l);
    }
    return vt.invert(o, a);
  }, i;
}
function q0(n, t) {
  return function(e) {
    var r = n * P(e);
    return e < D && (r -= t), R(1 + r * r);
  };
}
function Fe(n, t, e) {
  for (var r = 50, i = (e - t) / r, o = n(t) + n(e), a = 1, c = t; a < r; ++a) o += 2 * n(c += i);
  return o * 0.5 * i;
}
function $3() {
  var n = 6, t = 30 * Y, e = P(t), r = b(t), i = gn(il), o = i(t, n), a = o.stream, c = 0.01, u = -P(c * Y), l = b(c * Y);
  return o.radius = function(f) {
    return arguments.length ? (e = P(t = f * Y), r = b(t), i(t, n)) : t * K;
  }, o.lobes = function(f) {
    return arguments.length ? i(t, n = +f) : n;
  }, o.stream = function(f) {
    var s = o.rotate(), h = a(f), g = (o.rotate([0, 0]), a(f));
    return o.rotate(s), h.sphere = function() {
      g.polygonStart(), g.lineStart();
      for (var d = 0, p = 2 * E / n, w = 0; d < n; ++d, w -= p)
        g.point(Q(l * P(w), u) * K, O(l * b(w)) * K), g.point(Q(r * P(w - p / 2), e) * K, O(r * b(w - p / 2)) * K);
      g.lineEnd(), g.polygonEnd();
    }, h;
  }, o.rotate([90, -40]).scale(91.7095).clipAngle(180 - 1e-3);
}
function Vr(n, t, e, r, i, o, a, c) {
  arguments.length < 8 && (c = 0);
  function u(l, f) {
    if (!f) return [n * l / E, 0];
    var s = f * f, h = n + s * (t + s * (e + s * r)), g = f * (i - 1 + s * (o - c + s * a)), d = (h * h + g * g) / (2 * g), p = l * O(h / d) / E;
    return [d * b(p), f * (1 + s * c) + d * (1 - P(p))];
  }
  return u.invert = function(l, f) {
    var s = E * l / n, h = f, g, d, p = 50;
    do {
      var w = h * h, k = n + w * (t + w * (e + w * r)), x = h * (i - 1 + w * (o - c + w * a)), m = k * k + x * x, S = 2 * x, A = m / S, v = A * A, M = O(k / A) / E, T = s * M, _ = k * k, H = (2 * t + w * (4 * e + w * 6 * r)) * h, N = i + w * (3 * o + w * 5 * a), L = 2 * (k * H + x * (N - 1)), B = 2 * (N - 1), F = (L * S - m * B) / (S * S), $ = P(T), V = b(T), J = A * $, en = A * V, rn = s / E * (1 / R(1 - _ / v)) * (H * A - k * F) / v, an = en - l, dn = h * (1 + w * c) + A - J - f, Sn = F * V + J * rn, bn = J * M, mt = 1 + F - (F * $ - en * rn), nt = en * M, Kr = Sn * nt - mt * bn;
      if (!Kr) break;
      s -= g = (dn * Sn - an * mt) / Kr, h -= d = (an * nt - dn * bn) / Kr;
    } while ((z(g) > I || z(d) > I) && --p > 0);
    return [s, h];
  }, u;
}
var ol = Vr(2.8284, -1.6988, 0.75432, -0.18071, 1.76003, -0.38914, 0.042555);
function N3() {
  return q(ol).scale(149.995);
}
var al = Vr(2.583819, -0.835827, 0.170354, -0.038094, 1.543313, -0.411435, 0.082742);
function T3() {
  return q(al).scale(153.93);
}
var cl = Vr(5 / 6 * E, -0.62636, -0.0344, 0, 1.3493, -0.05524, 0, 0.045);
function I3() {
  return q(cl).scale(130.945);
}
function Vo(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (1 - 0.162388 * r) * (0.87 - 952426e-9 * e * e),
    t * (1 + r / 12)
  ];
}
Vo.invert = function(n, t) {
  var e = n, r = t, i = 50, o;
  do {
    var a = r * r;
    r -= o = (r * (1 + a / 12) - t) / (1 + a / 4);
  } while (z(o) > I && --i > 0);
  i = 50, n /= 1 - 0.162388 * a;
  do {
    var c = (c = e * e) * c;
    e -= o = (e * (0.87 - 952426e-9 * c) - n) / (0.87 - 476213e-8 * c);
  } while (z(o) > I && --i > 0);
  return [e, r];
};
function L3() {
  return q(Vo).scale(131.747);
}
var ul = Vr(2.6516, -0.76534, 0.19123, -0.047094, 1.36289, -0.13965, 0.031762);
function D3() {
  return q(ul).scale(131.087);
}
function ll(n) {
  var t = n(D, 0)[0] - n(-D, 0)[0];
  function e(r, i) {
    var o = r > 0 ? -0.5 : 0.5, a = n(r + o * E, i);
    return a[0] -= o * t, a;
  }
  return n.invert && (e.invert = function(r, i) {
    var o = r > 0 ? -0.5 : 0.5, a = n.invert(r + o * t, i), c = a[0] - o * E;
    return c < -E ? c += 2 * E : c > E && (c -= 2 * E), a[0] = c, a;
  }), e;
}
function Br(n, t) {
  var e = U(n), r = U(t), i = P(t), o = P(n) * i, a = b(n) * i, c = b(r * t);
  n = z(Q(a, c)), t = O(o), z(n - D) > I && (n %= D);
  var u = _3(n > E / 4 ? D - n : n, t);
  return n > E / 4 && (c = u[0], u[0] = -u[1], u[1] = -c), u[0] *= e, u[1] *= -r, u;
}
Br.invert = function(n, t) {
  z(n) > 1 && (n = U(n) * 2 - n), z(t) > 1 && (t = U(t) * 2 - t);
  var e = U(n), r = U(t), i = -e * n, o = -r * t, a = o / i < 1, c = q3(a ? o : i, a ? i : o), u = c[0], l = c[1], f = P(l);
  return a && (u = -D - u), [e * (Q(b(u) * f, -b(l)) + E), r * O(P(u) * f)];
};
function _3(n, t) {
  if (t === D) return [0, 0];
  var e = b(t), r = e * e, i = r * r, o = 1 + i, a = 1 + 3 * i, c = 1 - i, u = O(1 / R(o)), l = c + r * o * u, f = (1 - e) / l, s = R(f), h = f * o, g = R(h), d = s * c, p, w;
  if (n === 0) return [0, -(d + r * g)];
  var k = P(t), x = 1 / k, m = 2 * e * k, S = (-3 * r + u * a) * m, A = (-l * k - (1 - e) * S) / (l * l), v = 0.5 * A / s, M = c * v - 2 * r * s * m, T = r * o * A + f * a * m, _ = -x * m, H = -x * T, N = -2 * x * M, L = 4 * n / E, B;
  if (n > 0.222 * E || t < E / 4 && n > 0.175 * E) {
    if (p = (d + r * R(h * (1 + i) - d * d)) / (1 + i), n > E / 4) return [p, p];
    var F = p, $ = 0.5 * p;
    p = 0.5 * ($ + F), w = 50;
    do {
      var V = R(h - p * p), J = p * (N + _ * V) + H * O(p / g) - L;
      if (!J) break;
      J < 0 ? $ = p : F = p, p = 0.5 * ($ + F);
    } while (z(F - $) > I && --w > 0);
  } else {
    p = I, w = 25;
    do {
      var en = p * p, rn = R(h - en), an = N + _ * rn, dn = p * an + H * O(p / g) - L, Sn = an + (H - _ * en) / rn;
      p -= B = rn ? dn / Sn : 0;
    } while (z(B) > I && --w > 0);
  }
  return [p, -d - r * R(h - p * p)];
}
function q3(n, t) {
  for (var e = 0, r = 1, i = 0.5, o = 50; ; ) {
    var a = i * i, c = R(i), u = O(1 / R(1 + a)), l = 1 - a + i * (1 + a) * u, f = (1 - c) / l, s = R(f), h = f * (1 + a), g = s * (1 - a), d = h - n * n, p = R(d), w = t + g + i * p;
    if (z(r - e) < zt || --o === 0 || w === 0) break;
    w > 0 ? e = i : r = i, i = 0.5 * (e + r);
  }
  if (!o) return null;
  var k = O(c), x = P(k), m = 1 / x, S = 2 * c * x, A = (-3 * i + u * (1 + 3 * a)) * S, v = (-l * x - (1 - c) * A) / (l * l), M = 0.5 * v / s, T = (1 - a) * M - 2 * i * s * S, _ = -2 * m * T, H = -m * S, N = -m * (i * (1 + a) * v + f * (1 + 3 * a) * S);
  return [E / 4 * (n * (_ + H * p) + N * O(n / R(h))), k];
}
function C3() {
  return q(ll(Br)).scale(239.75);
}
function F3(n, t, e) {
  var r, i, o;
  return n ? (r = Mi(n, e), t ? (i = Mi(t, 1 - e), o = i[1] * i[1] + e * r[0] * r[0] * i[0] * i[0], [
    [r[0] * i[2] / o, r[1] * r[2] * i[0] * i[1] / o],
    [r[1] * i[1] / o, -r[0] * r[2] * i[0] * i[2] / o],
    [r[2] * i[1] * i[2] / o, -e * r[0] * r[1] * i[0] / o]
  ]) : [[r[0], 0], [r[1], 0], [r[2], 0]]) : (i = Mi(t, 1 - e), [
    [0, i[0] / i[1]],
    [1 / i[1], 0],
    [i[2] / i[1], 0]
  ]);
}
function Mi(n, t) {
  var e, r, i, o, a;
  if (t < I)
    return o = b(n), r = P(n), e = t * (n - o * r) / 4, [
      o - e * r,
      r + e * o,
      1 - t * o * o / 2,
      n - e
    ];
  if (t >= 1 - I)
    return e = (1 - t) / 4, r = Ou(n), o = Yg(n), i = 1 / r, a = r * $o(n), [
      o + e * (a - n) / (r * r),
      i - e * o * i * (a - n),
      i + e * o * i * (a + n),
      2 * ln(Kn(n)) - D + e * (a - n) / r
    ];
  var c = [1, 0, 0, 0, 0, 0, 0, 0, 0], u = [R(t), 0, 0, 0, 0, 0, 0, 0, 0], l = 0;
  for (r = R(1 - t), a = 1; z(u[l] / c[l]) > I && l < 8; )
    e = c[l++], u[l] = (e - r) / 2, c[l] = (e + r) / 2, r = R(e * r), a *= 2;
  i = a * c[l] * n;
  do
    o = u[l] * b(r = i) / c[l], i = (O(o) + i) / 2;
  while (--l);
  return [b(i), o = P(i), o / P(i - r), i];
}
function G3(n, t, e) {
  var r = z(n), i = z(t), o = $o(i);
  if (r) {
    var a = 1 / b(r), c = 1 / (Z(r) * Z(r)), u = -(c + e * (o * o * a * a) - 1 + e), l = (e - 1) * c, f = (-u + R(u * u - 4 * l)) / 2;
    return [
      ae(ln(1 / R(f)), e) * U(n),
      ae(ln(R((f / c - 1) / e)), 1 - e) * U(t)
    ];
  }
  return [
    0,
    ae(ln(o), 1 - e) * U(t)
  ];
}
function ae(n, t) {
  if (!t) return n;
  if (t === 1) return hn(Z(n / 2 + Tn));
  for (var e = 1, r = R(1 - t), i = R(t), o = 0; z(i) > I; o++) {
    if (n % E) {
      var a = ln(r * Z(n) / e);
      a < 0 && (a += E), n += a + ~~(n / E) * E;
    } else n += n;
    i = (e + r) / 2, r = R(e * r), i = ((e = i) - r) / 2;
  }
  return n / (Me(2, o) * e);
}
function Ur(n, t) {
  var e = (tn - 1) / (tn + 1), r = R(1 - e * e), i = ae(D, r * r), o = -1, a = hn(Z(E / 4 + z(t) / 2)), c = Kn(o * a) / R(e), u = O3(c * P(o * n), c * b(o * n)), l = G3(u[0], u[1], r * r);
  return [-l[1], (t >= 0 ? 1 : -1) * (0.5 * i - l[0])];
}
function O3(n, t) {
  var e = n * n, r = t + 1, i = 1 - e - t * t;
  return [
    0.5 * ((n >= 0 ? D : -D) - Q(i, 2 * n)),
    -0.25 * hn(i * i + 4 * e) + 0.5 * hn(r * r + e)
  ];
}
function H3(n, t) {
  var e = t[0] * t[0] + t[1] * t[1];
  return [
    (n[0] * t[0] + n[1] * t[1]) / e,
    (n[1] * t[0] - n[0] * t[1]) / e
  ];
}
Ur.invert = function(n, t) {
  var e = (tn - 1) / (tn + 1), r = R(1 - e * e), i = ae(D, r * r), o = -1, a = F3(0.5 * i - t, -n, r * r), c = H3(a[0], a[1]), u = Q(c[1], c[0]) / o;
  return [
    u,
    2 * ln(Kn(0.5 / o * hn(e * c[0] * c[0] + e * c[1] * c[1]))) - D
  ];
};
function j3() {
  return q(ll(Ur)).scale(151.496);
}
function fl(n) {
  var t = b(n), e = P(n), r = C0(n);
  r.invert = C0(-n);
  function i(o, a) {
    var c = r(o, a);
    o = c[0], a = c[1];
    var u = b(a), l = P(a), f = P(o), s = pn(t * u + e * l * f), h = b(s), g = z(h) > I ? s / h : 1;
    return [
      g * e * b(o),
      (z(o) > D ? g : -g) * (t * l - e * u * f)
    ];
  }
  return i.invert = function(o, a) {
    var c = R(o * o + a * a), u = -b(c), l = P(c), f = c * l, s = -a * u, h = c * t, g = R(f * f + s * s - h * h), d = Q(f * h + s * g, s * h - f * g), p = (c > D ? -1 : 1) * Q(o * u, c * P(d) * l + a * b(d) * u);
    return r.invert(p, d);
  }, i;
}
function C0(n) {
  var t = b(n), e = P(n);
  return function(r, i) {
    var o = P(i), a = P(r) * o, c = b(r) * o, u = b(i);
    return [
      Q(c, a * e - u * t),
      O(u * e + a * t)
    ];
  };
}
function W3() {
  var n = 0, t = gn(fl), e = t(n), r = e.rotate, i = e.stream, o = he();
  return e.parallel = function(a) {
    if (!arguments.length) return n * K;
    var c = e.rotate();
    return t(n = a * Y).rotate(c);
  }, e.rotate = function(a) {
    return arguments.length ? (r.call(e, [a[0], a[1] - n * K]), o.center([-a[0], -a[1]]), e) : (a = r.call(e), a[1] += n * K, a);
  }, e.stream = function(a) {
    return a = i(a), a.sphere = function() {
      a.polygonStart();
      var c = 0.01, u = o.radius(90 - c)().coordinates[0], l = u.length - 1, f = -1, s;
      for (a.lineStart(); ++f < l; ) a.point((s = u[f])[0], s[1]);
      for (a.lineEnd(), u = o.radius(90 + c)().coordinates[0], l = u.length - 1, a.lineStart(); --f >= 0; ) a.point((s = u[f])[0], s[1]);
      a.lineEnd(), a.polygonEnd();
    }, a;
  }, e.scale(79.4187).parallel(45).clipAngle(180 - 1e-3);
}
var V3 = 3, Bo = O(1 - 1 / V3) * K, mi = Do(0);
function sl(n) {
  var t = Bo * Y, e = Zn(E, t)[0] - Zn(-E, t)[0], r = mi(0, t)[1], i = Zn(0, t)[1], o = Gn - i, a = On / n, c = 4 / On, u = r + o * o * 4 / On;
  function l(f, s) {
    var h, g = z(s);
    if (g > t) {
      var d = xn(n - 1, ot(0, Ot((f + E) / a)));
      f += E * (n - 1) / n - d * a, h = Zn(f, g), h[0] = h[0] * On / e - On * (n - 1) / (2 * n) + d * On / n, h[1] = r + (h[1] - i) * 4 * o / On, s < 0 && (h[1] = -h[1]);
    } else
      h = mi(f, s);
    return h[0] *= c, h[1] /= u, h;
  }
  return l.invert = function(f, s) {
    f /= c, s *= u;
    var h = z(s);
    if (h > r) {
      var g = xn(n - 1, ot(0, Ot((f + E) / a)));
      f = (f + E * (n - 1) / n - g * a) * e / On;
      var d = Zn.invert(f, 0.25 * (h - r) * On / o + i);
      return d[0] -= E * (n - 1) / n - g * a, s < 0 && (d[1] = -d[1]), d;
    }
    return mi.invert(f, s);
  }, l;
}
function B3(n, t) {
  return [n, t & 1 ? 90 - I : Bo];
}
function U3(n, t) {
  return [n, t & 1 ? -90 + I : -Bo];
}
function Z3(n) {
  return [n[0] * (1 - I), n[1]];
}
function Y3(n) {
  var t = [].concat(
    dt(-180, 180 + n / 2, n).map(B3),
    dt(180, -180 - n / 2, -n).map(U3)
  );
  return {
    type: "Polygon",
    coordinates: [n === 180 ? t.map(Z3) : t]
  };
}
function X3() {
  var n = 4, t = gn(sl), e = t(n), r = e.stream;
  return e.lobes = function(i) {
    return arguments.length ? t(n = +i) : n;
  }, e.stream = function(i) {
    var o = e.rotate(), a = r(i), c = (e.rotate([0, 0]), r(i));
    return e.rotate(o), a.sphere = function() {
      Nn(Y3(180 / n), c);
    }, a;
  }, e.scale(239.75);
}
function hl(n) {
  var t = 1 + n, e = b(1 / t), r = O(e), i = 2 * R(E / (o = E + 4 * r * t)), o, a = 0.5 * i * (t + R(n * (2 + n))), c = n * n, u = t * t;
  function l(f, s) {
    var h = 1 - b(s), g, d;
    if (h && h < 2) {
      var p = D - s, w = 25, k;
      do {
        var x = b(p), m = P(p), S = r + Q(x, t - m), A = 1 + u - 2 * t * m;
        p -= k = (p - c * r - t * x + A * S - 0.5 * h * o) / (2 * t * x * S);
      } while (z(k) > zt && --w > 0);
      g = i * R(A), d = f * S / E;
    } else
      g = i * (n + h), d = f * r / E;
    return [
      g * b(d),
      a - g * P(d)
    ];
  }
  return l.invert = function(f, s) {
    var h = f * f + (s -= a) * s, g = (1 + u - h / (i * i)) / (2 * t), d = pn(g), p = b(d), w = r + Q(p, t - g);
    return [
      O(f / R(h)) * E / w,
      O(1 - 2 * (d - c * r - t * p + (1 + u - 2 * t * g) * w) / o)
    ];
  }, l;
}
function Q3() {
  var n = 1, t = gn(hl), e = t(n);
  return e.ratio = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(167.774).center([0, 18.67]);
}
var Zr = 0.7109889596207567, Ht = 0.0528035274542;
function Yr(n, t) {
  return t > -Zr ? (n = yt(n, t), n[1] += Ht, n) : ut(n, t);
}
Yr.invert = function(n, t) {
  return t > -Zr ? yt.invert(n, t - Ht) : ut.invert(n, t);
};
function J3() {
  return q(Yr).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
function Xr(n, t) {
  return z(t) > Zr ? (n = yt(n, t), n[1] -= t > 0 ? Ht : -Ht, n) : ut(n, t);
}
Xr.invert = function(n, t) {
  return z(t) > Zr ? yt.invert(n, t + (t > 0 ? Ht : -Ht)) : ut.invert(n, t);
};
function K3() {
  return q(Xr).scale(152.63);
}
function gl(n, t, e, r) {
  var i = R(
    4 * E / (2 * e + (1 + n - t / 2) * b(2 * e) + (n + t) / 2 * b(4 * e) + t / 2 * b(6 * e))
  ), o = R(
    r * b(e) * R((1 + n * P(2 * e) + t * P(4 * e)) / (1 + n + t))
  ), a = e * u(1);
  function c(s) {
    return R(1 + n * P(2 * s) + t * P(4 * s));
  }
  function u(s) {
    var h = s * e;
    return (2 * h + (1 + n - t / 2) * b(2 * h) + (n + t) / 2 * b(4 * h) + t / 2 * b(6 * h)) / e;
  }
  function l(s) {
    return c(s) * b(s);
  }
  var f = function(s, h) {
    var g = e * $r(u, a * b(h) / e, h / E);
    isNaN(g) && (g = e * U(h));
    var d = i * c(g);
    return [d * o * s / E * P(g), d / o * b(g)];
  };
  return f.invert = function(s, h) {
    var g = $r(l, h * o / i);
    return [
      s * E / (P(g) * i * o * c(g)),
      O(e * u(g / e) / a)
    ];
  }, e === 0 && (i = R(r / E), f = function(s, h) {
    return [s * i, b(h) / i];
  }, f.invert = function(s, h) {
    return [s / i, O(h * i)];
  }), f;
}
function n5() {
  var n = 1, t = 0, e = 45 * Y, r = 2, i = gn(gl), o = i(n, t, e, r);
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
function ro(n, t, e, r, i, o, a, c, u, l, f) {
  if (f.nanEncountered)
    return NaN;
  var s, h, g, d, p, w, k, x, m, S;
  if (s = e - t, h = n(t + s * 0.25), g = n(e - s * 0.25), isNaN(h)) {
    f.nanEncountered = !0;
    return;
  }
  if (isNaN(g)) {
    f.nanEncountered = !0;
    return;
  }
  return d = s * (r + 4 * h + i) / 12, p = s * (i + 4 * g + o) / 12, w = d + p, S = (w - a) / 15, l > u ? (f.maxDepthCount++, w + S) : Math.abs(S) < c ? w + S : (k = t + s * 0.5, x = ro(n, t, k, r, h, i, d, c * 0.5, u, l + 1, f), isNaN(x) ? (f.nanEncountered = !0, NaN) : (m = ro(n, k, e, i, g, o, p, c * 0.5, u, l + 1, f), isNaN(m) ? (f.nanEncountered = !0, NaN) : x + m));
}
function t5(n, t, e, r, i) {
  var o = {
    maxDepthCount: 0,
    nanEncountered: !1
  };
  i === void 0 && (i = 20);
  var a = n(t), c = n(0.5 * (t + e)), u = n(e), l = (a + 4 * c + u) * (e - t) / 6, f = ro(n, t, e, a, c, u, l, r, i, 1, o);
  return f;
}
function dl(n, t, e) {
  function r(g) {
    return n + (1 - n) * Me(1 - Me(g, t), 1 / t);
  }
  function i(g) {
    return t5(r, 0, g, 1e-4);
  }
  for (var o = 1 / i(1), a = 1e3, c = (1 + 1e-8) * o, u = [], l = 0; l <= a; l++)
    u.push(i(l / a) * c);
  function f(g) {
    var d = 0, p = a, w = a >> 1;
    do
      u[w] > g ? p = w : d = w, w = d + p >> 1;
    while (w > d);
    var k = u[w + 1] - u[w];
    return k && (k = (g - u[w + 1]) / k), (w + 1 + k) / a;
  }
  var s = 2 * f(1) / E * o / e, h = function(g, d) {
    var p = f(z(b(d))), w = r(p) * g;
    return p /= s, [w, d >= 0 ? p : -p];
  };
  return h.invert = function(g, d) {
    var p;
    return d *= s, z(d) < 1 && (p = U(d) * O(i(z(d)) * o)), [g / r(z(d)), p];
  }, h;
}
function e5() {
  var n = 0, t = 2.5, e = 1.183136, r = gn(dl), i = r(n, t, e);
  return i.alpha = function(o) {
    return arguments.length ? r(n = +o, t, e) : n;
  }, i.k = function(o) {
    return arguments.length ? r(n, t = +o, e) : t;
  }, i.gamma = function(o) {
    return arguments.length ? r(n, t, e = +o) : e;
  }, i.scale(152.63);
}
function r5(n, t) {
  return z(n[0] - t[0]) < I && z(n[1] - t[1]) < I;
}
function F0(n, t) {
  for (var e = -1, r = n.length, i = n[0], o, a, c, u = []; ++e < r; ) {
    o = n[e], a = (o[0] - i[0]) / t, c = (o[1] - i[1]) / t;
    for (var l = 0; l < t; ++l) u.push([i[0] + l * a, i[1] + l * c]);
    i = o;
  }
  return u.push(o), u;
}
function i5(n) {
  var t = [], e, r, i, o, a, c, u, l = n[0].length;
  for (u = 0; u < l; ++u)
    e = n[0][u], r = e[0][0], i = e[0][1], o = e[1][1], a = e[2][0], c = e[2][1], t.push(F0([
      [r + I, i + I],
      [r + I, o - I],
      [a - I, o - I],
      [a - I, c + I]
    ], 30));
  for (u = n[1].length - 1; u >= 0; --u)
    e = n[1][u], r = e[0][0], i = e[0][1], o = e[1][1], a = e[2][0], c = e[2][1], t.push(F0([
      [a - I, c - I],
      [a - I, o + I],
      [r + I, o + I],
      [r + I, i - I]
    ], 30));
  return {
    type: "Polygon",
    coordinates: [uo(t)]
  };
}
function Mt(n, t, e) {
  var r, i;
  function o(u, l) {
    for (var f = l < 0 ? -1 : 1, s = t[+(l < 0)], h = 0, g = s.length - 1; h < g && u > s[h][2][0]; ++h) ;
    var d = n(u - s[h][1][0], l);
    return d[0] += n(s[h][1][0], f * l > f * s[h][0][1] ? s[h][0][1] : l)[0], d;
  }
  e ? o.invert = e(o) : n.invert && (o.invert = function(u, l) {
    for (var f = i[+(l < 0)], s = t[+(l < 0)], h = 0, g = f.length; h < g; ++h) {
      var d = f[h];
      if (d[0][0] <= u && u < d[1][0] && d[0][1] <= l && l < d[1][1]) {
        var p = n.invert(u - n(s[h][1][0], 0)[0], l);
        return p[0] += s[h][1][0], r5(o(p[0], p[1]), [u, l]) ? p : null;
      }
    }
  });
  var a = q(o), c = a.stream;
  return a.stream = function(u) {
    var l = a.rotate(), f = c(u), s = (a.rotate([0, 0]), c(u));
    return a.rotate(l), f.sphere = function() {
      Nn(r, s);
    }, f;
  }, a.lobes = function(u) {
    return arguments.length ? (r = i5(u), t = u.map(function(l) {
      return l.map(function(f) {
        return [
          [f[0][0] * Y, f[0][1] * Y],
          [f[1][0] * Y, f[1][1] * Y],
          [f[2][0] * Y, f[2][1] * Y]
        ];
      });
    }), i = t.map(function(l) {
      return l.map(function(f) {
        var s = n(f[0][0], f[0][1])[0], h = n(f[2][0], f[2][1])[0], g = n(f[1][0], f[0][1])[1], d = n(f[1][0], f[1][1])[1], p;
        return g > d && (p = g, g = d, d = p), [[s, g], [h, d]];
      });
    }), a) : t.map(function(l) {
      return l.map(function(f) {
        return [
          [f[0][0] * K, f[0][1] * K],
          [f[1][0] * K, f[1][1] * K],
          [f[2][0] * K, f[2][1] * K]
        ];
      });
    });
  }, t != null && a.lobes(t), a;
}
var o5 = [[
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
function a5() {
  return Mt(Wr, o5).scale(160.857);
}
var c5 = [[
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
function u5() {
  return Mt(Xr, c5).scale(152.63);
}
var l5 = [[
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
function f5() {
  return Mt(yt, l5).scale(169.529);
}
var s5 = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function h5() {
  return Mt(yt, s5).scale(169.529).rotate([20, 0]);
}
var g5 = [[
  // northern hemisphere
  [[-180, 35], [-30, 90], [0, 35]],
  [[0, 35], [30, 90], [180, 35]]
], [
  // southern hemisphere
  [[-180, -10], [-102, -90], [-65, -10]],
  [[-65, -10], [5, -90], [77, -10]],
  [[77, -10], [103, -90], [180, -10]]
]];
function d5() {
  return Mt(Yr, g5, To).rotate([-20, -55]).scale(164.263).center([0, -5.4036]);
}
var p5 = [[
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
function v5() {
  return Mt(ut, p5).scale(152.63).rotate([-20, 0]);
}
function Uo(n, t) {
  return [3 / On * n * R(E * E / 3 - t * t), t];
}
Uo.invert = function(n, t) {
  return [On / 3 * n / R(E * E / 3 - t * t), t];
};
function w5() {
  return q(Uo).scale(158.837);
}
function pl(n) {
  function t(e, r) {
    if (z(z(r) - D) < I) return [0, r < 0 ? -2 : 2];
    var i = b(r), o = Me((1 + i) / (1 - i), n / 2), a = 0.5 * (o + 1 / o) + P(e *= n);
    return [
      2 * b(e) / a,
      (o - 1 / o) / a
    ];
  }
  return t.invert = function(e, r) {
    var i = z(r);
    if (z(i - 2) < I) return e ? null : [0, U(r) * D];
    if (i > 2) return null;
    e /= 2, r /= 2;
    var o = e * e, a = r * r, c = 2 * r / (1 + o + a);
    return c = Me((1 + c) / (1 - c), 1 / n), [
      Q(2 * e, 1 - o - a) / n,
      O((c - 1) / (c + 1))
    ];
  }, t;
}
function y5() {
  var n = 0.5, t = gn(pl), e = t(n);
  return e.spacing = function(r) {
    return arguments.length ? t(n = +r) : n;
  }, e.scale(124.75);
}
var Si = E / tn;
function Zo(n, t) {
  return [
    n * (1 + R(P(t))) / 2,
    t / (P(t / 2) * P(n / 6))
  ];
}
Zo.invert = function(n, t) {
  var e = z(n), r = z(t), i = I, o = D;
  r < Si ? o *= r / Si : i += 6 * pn(Si / r);
  for (var a = 0; a < 25; a++) {
    var c = b(o), u = R(P(o)), l = b(o / 2), f = P(o / 2), s = b(i / 6), h = P(i / 6), g = 0.5 * i * (1 + u) - e, d = o / (f * h) - r, p = u ? -0.25 * i * c / u : 0, w = 0.5 * (1 + u), k = (1 + 0.5 * o * l / f) / (f * h), x = o / f * (s / 6) / (h * h), m = p * x - k * w, S = (g * x - d * w) / m, A = (d * p - g * k) / m;
    if (o -= S, i -= A, z(S) < I && z(A) < I) break;
  }
  return [n < 0 ? -i : i, t < 0 ? -o : o];
};
function M5() {
  return q(Zo).scale(97.2672);
}
function Yo(n, t) {
  var e = n * n, r = t * t;
  return [
    n * (0.975534 + r * (-0.119161 + e * -0.0143059 + r * -0.0547009)),
    t * (1.00384 + e * (0.0802894 + r * -0.02855 + e * 199025e-9) + r * (0.0998909 + r * -0.0491032))
  ];
}
Yo.invert = function(n, t) {
  var e = U(n) * E, r = t / 2, i = 50;
  do {
    var o = e * e, a = r * r, c = e * r, u = e * (0.975534 + a * (-0.119161 + o * -0.0143059 + a * -0.0547009)) - n, l = r * (1.00384 + o * (0.0802894 + a * -0.02855 + o * 199025e-9) + a * (0.0998909 + a * -0.0491032)) - t, f = 0.975534 - a * (0.119161 + 3 * o * 0.0143059 + a * 0.0547009), s = -c * (2 * 0.119161 + 4 * 0.0547009 * a + 2 * 0.0143059 * o), h = c * (2 * 0.0802894 + 4 * 199025e-9 * o + 2 * -0.02855 * a), g = 1.00384 + o * (0.0802894 + 199025e-9 * o) + a * (3 * (0.0998909 - 0.02855 * o) - 5 * 0.0491032 * a), d = s * h - g * f, p = (l * s - u * g) / d, w = (u * h - l * f) / d;
    e -= p, r -= w;
  } while ((z(p) > I || z(w) > I) && --i > 0);
  return i && [e, r];
};
function m5() {
  return q(Yo).scale(139.98);
}
function Xo(n, t) {
  return [
    b(n) / P(t),
    Z(t) * P(n)
  ];
}
Xo.invert = function(n, t) {
  var e = n * n, r = t * t, i = r + 1, o = e + i, a = n ? _n * R((o - R(o * o - 4 * e)) / e) : 1 / R(i);
  return [
    O(n * a),
    U(t) * pn(a)
  ];
};
function S5() {
  return q(Xo).scale(144.049).clipAngle(90 - 1e-3);
}
function vl(n) {
  var t = P(n), e = Z(Tn + n / 2);
  function r(i, o) {
    var a = o - n, c = z(a) < I ? i * t : z(c = Tn + o / 2) < I || z(z(c) - D) < I ? 0 : i * a / hn(Z(c) / e);
    return [c, a];
  }
  return r.invert = function(i, o) {
    var a, c = o + n;
    return [
      z(o) < I ? i / t : z(a = Tn + c / 2) < I || z(z(a) - D) < I ? 0 : i * hn(Z(a) / e) / o,
      c
    ];
  }, r;
}
function b5() {
  return Vt(vl).parallel(40).scale(158.837);
}
function Qo(n, t) {
  return [n, 1.25 * hn(Z(Tn + 0.4 * t))];
}
Qo.invert = function(n, t) {
  return [n, 2.5 * ln(Kn(0.8 * t)) - 0.625 * E];
};
function P5() {
  return q(Qo).scale(108.318);
}
function wl(n) {
  var t = n.length - 1;
  function e(r, i) {
    for (var o = P(i), a = 2 / (1 + o * P(r)), c = a * o * b(r), u = a * b(i), l = t, f = n[l], s = f[0], h = f[1], g; --l >= 0; )
      f = n[l], s = f[0] + c * (g = s) - u * h, h = f[1] + c * h + u * g;
    return s = c * (g = s) - u * h, h = c * h + u * g, [s, h];
  }
  return e.invert = function(r, i) {
    var o = 20, a = r, c = i;
    do {
      for (var u = t, l = n[u], f = l[0], s = l[1], h = 0, g = 0, d; --u >= 0; )
        l = n[u], h = f + a * (d = h) - c * g, g = s + a * g + c * d, f = l[0] + a * (d = f) - c * s, s = l[1] + a * s + c * d;
      h = f + a * (d = h) - c * g, g = s + a * g + c * d, f = a * (d = f) - c * s - r, s = a * s + c * d - i;
      var p = h * h + g * g, w, k;
      a -= w = (f * h + s * g) / p, c -= k = (s * h - f * g) / p;
    } while (z(w) + z(k) > I * I && --o > 0);
    if (o) {
      var x = R(a * a + c * c), m = 2 * ln(x * 0.5), S = b(m);
      return [Q(a * S, x * P(m)), x ? O(c * S / x) : 0];
    }
  }, e;
}
var E5 = [[0.9972523, 0], [52513e-7, -41175e-7], [74606e-7, 48125e-7], [-0.0153783, -0.1968253], [0.0636871, -0.1408027], [0.3660976, -0.2937382]], k5 = [[0.98879, 0], [0, 0], [-0.050909, 0], [0, 0], [0.075528, 0]], x5 = [[0.984299, 0], [0.0211642, 37608e-7], [-0.1036018, -0.0575102], [-0.0329095, -0.0320119], [0.0499471, 0.1223335], [0.026046, 0.0899805], [7388e-7, -0.1435792], [75848e-7, -0.1334108], [-0.0216473, 0.0776645], [-0.0225161, 0.0853673]], R5 = [[0.9245, 0], [0, 0], [0.01943, 0]], A5 = [[0.721316, 0], [0, 0], [-881625e-8, -617325e-8]];
function z5() {
  return Bt(E5, [152, -64]).scale(1400).center([-160.908, 62.4864]).clipAngle(30).angle(7.8);
}
function $5() {
  return Bt(k5, [95, -38]).scale(1e3).clipAngle(55).center([-96.5563, 38.8675]);
}
function N5() {
  return Bt(x5, [120, -45]).scale(359.513).clipAngle(55).center([-117.474, 53.0628]);
}
function T5() {
  return Bt(R5, [-20, -18]).scale(209.091).center([20, 16.7214]).clipAngle(82);
}
function I5() {
  return Bt(A5, [165, 10]).scale(250).clipAngle(130).center([-165, -10]);
}
function Bt(n, t) {
  var e = q(wl(n)).rotate(t).clipAngle(90), r = Ct(t), i = e.center;
  return delete e.rotate, e.center = function(o) {
    return arguments.length ? i(r(o)) : r.invert(i());
  }, e;
}
var Dr = R(6), _r = R(7);
function Jo(n, t) {
  var e = O(7 * b(t) / (3 * Dr));
  return [
    Dr * n * (2 * P(2 * e / 3) - 1) / _r,
    9 * b(e / 3) / _r
  ];
}
Jo.invert = function(n, t) {
  var e = 3 * O(t * _r / 9);
  return [
    n * _r / (Dr * (2 * P(2 * e / 3) - 1)),
    O(b(e) * 3 * Dr / 7)
  ];
};
function L5() {
  return q(Jo).scale(164.859);
}
function Ko(n, t) {
  for (var e = (1 + _n) * b(t), r = t, i = 0, o; i < 25 && (r -= o = (b(r / 2) + b(r) - e) / (0.5 * P(r / 2) + P(r)), !(z(o) < I)); i++)
    ;
  return [
    n * (1 + 2 * P(r) / P(r / 2)) / (3 * tn),
    2 * R(3) * b(r / 2) / R(2 + tn)
  ];
}
Ko.invert = function(n, t) {
  var e = t * R(2 + tn) / (2 * R(3)), r = 2 * O(e);
  return [
    3 * tn * n / (1 + 2 * P(r) / P(r / 2)),
    O((e + b(r)) / (1 + _n))
  ];
};
function D5() {
  return q(Ko).scale(188.209);
}
function na(n, t) {
  for (var e = R(6 / (4 + E)), r = (1 + E / 4) * b(t), i = t / 2, o = 0, a; o < 25 && (i -= a = (i / 2 + b(i) - r) / (0.5 + P(i)), !(z(a) < I)); o++)
    ;
  return [
    e * (0.5 + P(i)) * n / 1.5,
    e * i
  ];
}
na.invert = function(n, t) {
  var e = R(6 / (4 + E)), r = t / e;
  return z(z(r) - D) < I && (r = r < 0 ? -D : D), [
    1.5 * n / (e * (0.5 + P(r))),
    O((r / 2 + b(r)) / (1 + E / 4))
  ];
};
function _5() {
  return q(na).scale(166.518);
}
function ta(n, t) {
  var e = t * t, r = e * e, i = e * r;
  return [
    n * (0.84719 - 0.13063 * e + i * i * (-0.04515 + 0.05494 * e - 0.02326 * r + 331e-5 * i)),
    t * (1.01183 + r * r * (-0.02625 + 0.01926 * e - 396e-5 * r))
  ];
}
ta.invert = function(n, t) {
  var e = t, r = 25, i, o, a, c;
  do
    o = e * e, a = o * o, e -= i = (e * (1.01183 + a * a * (-0.02625 + 0.01926 * o - 396e-5 * a)) - t) / (1.01183 + a * a * (9 * -0.02625 + 11 * 0.01926 * o + 13 * -396e-5 * a));
  while (z(i) > zt && --r > 0);
  return o = e * e, a = o * o, c = o * a, [
    n / (0.84719 - 0.13063 * o + c * c * (-0.04515 + 0.05494 * o - 0.02326 * a + 331e-5 * c)),
    e
  ];
};
function q5() {
  return q(ta).scale(175.295);
}
function ea(n, t) {
  return [
    n * (1 + P(t)) / 2,
    2 * (t - Z(t / 2))
  ];
}
ea.invert = function(n, t) {
  for (var e = t / 2, r = 0, i = 1 / 0; r < 10 && z(i) > I; ++r) {
    var o = P(t / 2);
    t -= i = (t - Z(t / 2) - e) / (1 - 0.5 / (o * o));
  }
  return [
    2 * n / (1 + P(t)),
    t
  ];
};
function C5() {
  return q(ea).scale(152.63);
}
var F5 = [[
  // northern hemisphere
  [[-180, 0], [-90, 90], [0, 0]],
  [[0, 0], [90, 90], [180, 0]]
], [
  // southern hemisphere
  [[-180, 0], [-90, -90], [0, 0]],
  [[0, 0], [90, -90], [180, 0]]
]];
function G5() {
  return Mt(jr(1 / 0), F5).rotate([20, 0]).scale(152.63);
}
function ra(n, t) {
  var e = b(t), r = P(t), i = U(n);
  if (n === 0 || z(t) === D) return [0, t];
  if (t === 0) return [n, 0];
  if (z(n) === D) return [n * r, D * e];
  var o = E / (2 * n) - 2 * n / E, a = 2 * t / E, c = (1 - a * a) / (e - a), u = o * o, l = c * c, f = 1 + u / l, s = 1 + l / u, h = (o * e / c - o / 2) / f, g = (l * e / u + c / 2) / s, d = h * h + r * r / f, p = g * g - (l * e * e / u + c * e - 1) / s;
  return [
    D * (h + R(d) * i),
    D * (g + R(p < 0 ? 0 : p) * U(-t * o) * i)
  ];
}
ra.invert = function(n, t) {
  n /= D, t /= D;
  var e = n * n, r = t * t, i = e + r, o = E * E;
  return [
    n ? (i - 1 + R((1 - i) * (1 - i) + 4 * e)) / (2 * n) * D : 0,
    $r(function(a) {
      return i * (E * b(a) - 2 * a) * E + 4 * a * a * (t - b(a)) + 2 * E * a - o * t;
    }, 0)
  ];
};
function O5() {
  return q(ra).scale(127.267);
}
var ia = 1.0148, oa = 0.23185, aa = -0.14499, ca = 0.02406, H5 = ia, j5 = 5 * oa, W5 = 7 * aa, V5 = 9 * ca, Ge = 1.790857183;
function ua(n, t) {
  var e = t * t;
  return [
    n,
    t * (ia + e * e * (oa + e * (aa + ca * e)))
  ];
}
ua.invert = function(n, t) {
  t > Ge ? t = Ge : t < -Ge && (t = -Ge);
  var e = t, r;
  do {
    var i = e * e;
    e -= r = (e * (ia + i * i * (oa + i * (aa + ca * i))) - t) / (H5 + i * i * (j5 + i * (W5 + V5 * i)));
  } while (z(r) > I);
  return [n, e];
};
function B5() {
  return q(ua).scale(139.319);
}
function la(n, t) {
  if (z(t) < I) return [n, 0];
  var e = Z(t), r = n * b(t);
  return [
    b(r) / e,
    t + (1 - P(r)) / e
  ];
}
la.invert = function(n, t) {
  if (z(t) < I) return [n, 0];
  var e = n * n + t * t, r = t * 0.5, i = 10, o;
  do {
    var a = Z(r), c = 1 / P(r), u = e - 2 * t * r + r * r;
    r -= o = (a * u + 2 * (r - t)) / (2 + u * c * c + 2 * (r - t) * a);
  } while (z(o) > I && --i > 0);
  return a = Z(r), [
    (z(t) < z(r + 1 / a) ? O(n * a) : U(t) * U(n) * (pn(z(n * a)) + D)) / b(r),
    r
  ];
};
function U5() {
  return q(la).scale(103.74);
}
function Z5(n, t) {
  var e = G0(n[1], n[0]), r = G0(t[1], t[0]), i = X5(e, r), o = O0(e) / O0(r);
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
    P(i),
    b(i),
    0,
    -b(i),
    P(i),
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
function Y5(n) {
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
function G0(n, t) {
  return [n[0] - t[0], n[1] - t[1]];
}
function O0(n) {
  return R(n[0] * n[0] + n[1] * n[1]);
}
function X5(n, t) {
  return Q(n[0] * t[1] - n[1] * t[0], n[0] * t[0] + n[1] * t[1]);
}
function Qr(n, t) {
  e(n, { transform: null });
  function e(u, l) {
    if (u.edges = J5(u.face), l.face) {
      var f = u.shared = Q5(u.face, l.face), s = Z5(f.map(l.project), f.map(u.project));
      u.transform = l.transform ? Ve(l.transform, s) : s;
      for (var h = l.edges, g = 0, d = h.length; g < d; ++g)
        st(f[0], h[g][1]) && st(f[1], h[g][0]) && (h[g] = u), st(f[0], h[g][0]) && st(f[1], h[g][1]) && (h[g] = u);
      for (h = u.edges, g = 0, d = h.length; g < d; ++g)
        st(f[0], h[g][0]) && st(f[1], h[g][1]) && (h[g] = l), st(f[0], h[g][1]) && st(f[1], h[g][0]) && (h[g] = l);
    } else
      u.transform = l.transform;
    return u.children && u.children.forEach(function(p) {
      e(p, u);
    }), u;
  }
  function r(u, l) {
    var f = t(u, l), s = f.project([u * K, l * K]), h;
    return (h = f.transform) ? [
      h[0] * s[0] + h[1] * s[1] + h[2],
      -(h[3] * s[0] + h[4] * s[1] + h[5])
    ] : (s[1] = -s[1], s);
  }
  Ml(n) && (r.invert = function(u, l) {
    var f = i(n, [u, -l]);
    return f && (f[0] *= Y, f[1] *= Y, f);
  });
  function i(u, l) {
    var f = u.project.invert, s = u.transform, h = l;
    if (s && (s = Y5(s), h = [
      s[0] * h[0] + s[1] * h[1] + s[2],
      s[3] * h[0] + s[4] * h[1] + s[5]
    ]), f && u === o(g = f(h))) return g;
    for (var g, d = u.children, p = 0, w = d && d.length; p < w; ++p)
      if (g = i(d[p], l)) return g;
  }
  function o(u) {
    return t(u[0] * Y, u[1] * Y);
  }
  var a = q(r), c = a.stream;
  return a.stream = function(u) {
    var l = a.rotate(), f = c(u), s = (a.rotate([0, 0]), c(u));
    return a.rotate(l), f.sphere = function() {
      s.polygonStart(), s.lineStart(), yl(s, n), s.lineEnd(), s.polygonEnd();
    }, f;
  }, a.angle(-30);
}
function yl(n, t, e) {
  var r, i = t.edges, o = i.length, a, c = { type: "MultiPoint", coordinates: t.face }, u = t.face.filter(function(p) {
    return z(p[1]) !== 90;
  }), l = Uc({ type: "MultiPoint", coordinates: u }), f = !1, s = -1, h = l[1][0] - l[0][0], g = h === 180 || h === 360 ? [(l[0][0] + l[1][0]) / 2, (l[0][1] + l[1][1]) / 2] : Wt(c);
  if (e) for (; ++s < o && i[s] !== e; )
    ;
  ++s;
  for (var d = 0; d < o; ++d)
    a = i[(d + s) % o], Array.isArray(a) ? (f || (n.point((r = ge(a[0], g)(I))[0], r[1]), f = !0), n.point((r = ge(a[1], g)(I))[0], r[1])) : (f = !1, a !== e && yl(n, a, t));
}
function st(n, t) {
  return n && t && n[0] === t[0] && n[1] === t[1];
}
function Q5(n, t) {
  for (var e, r, i = n.length, o = null, a = 0; a < i; ++a) {
    e = n[a];
    for (var c = t.length; --c >= 0; )
      if (r = t[c], e[0] === r[0] && e[1] === r[1]) {
        if (o) return [o, e];
        o = e;
      }
  }
}
function J5(n) {
  for (var t = n.length, e = [], r = n[t - 1], i = 0; i < t; ++i) e.push([r, r = n[i]]);
  return e;
}
function Ml(n) {
  return n.project.invert || n.children && n.children.some(Ml);
}
var K5 = [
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
    return K5[t];
  });
});
function nd(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return ko().scale(1).translate([0, 0]).rotate([-r[0], -r[1]]);
  };
  var t = qr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Qr(t[0], function(e, r) {
    return t[e < -E / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < E / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(101.858).center([0, 45]);
}
var ml = 2 / R(3);
function Sl(n, t) {
  var e = Zn(n, t);
  return [e[0] * ml, e[1]];
}
Sl.invert = function(n, t) {
  return Zn.invert(n / ml, t);
};
function td(n) {
  n = n || function(e) {
    var r = Wt({ type: "MultiPoint", coordinates: e });
    return q(Sl).translate([0, 0]).scale(1).rotate(r[1] > 0 ? [-r[0], 0] : [180 - r[0], 180]);
  };
  var t = qr.map(function(e) {
    return { face: e, project: n(e) };
  });
  return [-1, 0, 0, 1, 0, 1, 4, 5].forEach(function(e, r) {
    var i = t[e];
    i && (i.children || (i.children = [])).push(t[r]);
  }), Qr(t[0], function(e, r) {
    return t[e < -E / 2 ? r < 0 ? 6 : 4 : e < 0 ? r < 0 ? 2 : 0 : e < E / 2 ? r < 0 ? 3 : 1 : r < 0 ? 7 : 5];
  }).angle(-30).scale(121.906).center([0, 48.5904]);
}
function ed(n) {
  n = n || function(a) {
    var c = a.length === 6 ? Wt({ type: "MultiPoint", coordinates: a }) : a[0];
    return ko().scale(1).translate([0, 0]).rotate([-c[0], -c[1]]);
  };
  var t = qr.map(function(a) {
    for (var c = a.map(Pi), u = c.length, l = c[u - 1], f, s = [], h = 0; h < u; ++h)
      f = c[h], s.push(H0([
        l[0] * 0.9486832980505138 + f[0] * 0.31622776601683794,
        l[1] * 0.9486832980505138 + f[1] * 0.31622776601683794,
        l[2] * 0.9486832980505138 + f[2] * 0.31622776601683794
      ]), H0([
        f[0] * 0.9486832980505138 + l[0] * 0.31622776601683794,
        f[1] * 0.9486832980505138 + l[1] * 0.31622776601683794,
        f[2] * 0.9486832980505138 + l[2] * 0.31622776601683794
      ])), l = f;
    return s;
  }), e = [], r = [-1, 0, 0, 1, 0, 1, 4, 5];
  t.forEach(function(a, c) {
    for (var u = qr[c], l = u.length, f = e[c] = [], s = 0; s < l; ++s)
      t.push([
        u[s],
        a[(s * 2 + 2) % (2 * l)],
        a[(s * 2 + 1) % (2 * l)]
      ]), r.push(c), f.push(rd(
        Pi(a[(s * 2 + 2) % (2 * l)]),
        Pi(a[(s * 2 + 1) % (2 * l)])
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
    var u = P(c), l = [u * P(a), u * b(a), b(c)], f = a < -E / 2 ? c < 0 ? 6 : 4 : a < 0 ? c < 0 ? 2 : 0 : a < E / 2 ? c < 0 ? 3 : 1 : c < 0 ? 7 : 5, s = e[f];
    return i[bi(s[0], l) < 0 ? 8 + 3 * f : bi(s[1], l) < 0 ? 8 + 3 * f + 1 : bi(s[2], l) < 0 ? 8 + 3 * f + 2 : f];
  }
  return Qr(i[0], o).angle(-30).scale(110.625).center([0, 45]);
}
function bi(n, t) {
  for (var e = 0, r = n.length, i = 0; e < r; ++e) i += n[e] * t[e];
  return i;
}
function rd(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
function H0(n) {
  return [
    Q(n[1], n[0]) * K,
    O(ot(-1, xn(1, n[2]))) * K
  ];
}
function Pi(n) {
  var t = n[0] * Y, e = n[1] * Y, r = P(e);
  return [
    r * P(t),
    r * b(t),
    b(e)
  ];
}
const Be = () => {
};
function id(n) {
  if ((e = n.length) < 4) return !1;
  for (var t = 0, e, r = n[e - 1][1] * n[0][0] - n[e - 1][0] * n[0][1]; ++t < e; ) r += n[t - 1][1] * n[t][0] - n[t - 1][0] * n[t][1];
  return r <= 0;
}
function od(n, t) {
  for (var e = t[0], r = t[1], i = !1, o = 0, a = n.length, c = a - 1; o < a; c = o++) {
    var u = n[o], l = u[0], f = u[1], s = n[c], h = s[0], g = s[1];
    f > r ^ g > r && e < (h - l) * (r - f) / (g - f) + l && (i = !i);
  }
  return i;
}
function ad(n, t) {
  var e = t.stream, r;
  if (!e) throw new Error("invalid projection");
  switch (n && n.type) {
    case "Feature":
      r = bl;
      break;
    case "FeatureCollection":
      r = cd;
      break;
    default:
      r = fa;
      break;
  }
  return r(n, e);
}
function cd(n, t) {
  return {
    type: "FeatureCollection",
    features: n.features.map(function(e) {
      return bl(e, t);
    })
  };
}
function bl(n, t) {
  return {
    type: "Feature",
    id: n.id,
    properties: n.properties,
    geometry: fa(n.geometry, t)
  };
}
function ud(n, t) {
  return {
    type: "GeometryCollection",
    geometries: n.geometries.map(function(e) {
      return fa(e, t);
    })
  };
}
function fa(n, t) {
  if (!n) return null;
  if (n.type === "GeometryCollection") return ud(n, t);
  var e;
  switch (n.type) {
    case "Point":
      e = j0;
      break;
    case "MultiPoint":
      e = j0;
      break;
    case "LineString":
      e = W0;
      break;
    case "MultiLineString":
      e = W0;
      break;
    case "Polygon":
      e = Ei;
      break;
    case "MultiPolygon":
      e = Ei;
      break;
    case "Sphere":
      e = Ei;
      break;
    default:
      return null;
  }
  return Nn(n, t(e)), e.result();
}
var yn = [], Vn = [], j0 = {
  point: function(n, t) {
    yn.push([n, t]);
  },
  result: function() {
    var n = yn.length ? yn.length < 2 ? { type: "Point", coordinates: yn[0] } : { type: "MultiPoint", coordinates: yn } : null;
    return yn = [], n;
  }
}, W0 = {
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
}, Ei = {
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
      id(e) ? n.push([e]) : t.push(e);
    }), t.forEach(function(e) {
      var r = e[0];
      n.some(function(i) {
        if (od(i[0], r))
          return i.push(e), !0;
      }) || n.push([e]);
    }), Vn = [], n.length ? n.length > 1 ? { type: "MultiPolygon", coordinates: n } : { type: "Polygon", coordinates: n[0] } : null;
  }
};
function sa(n) {
  var t = n(D, 0)[0] - n(-D, 0)[0];
  function e(r, i) {
    var o = z(r) < D, a = n(o ? r : r > 0 ? r - E : r + E, i), c = (a[0] - a[1]) * _n, u = (a[0] + a[1]) * _n;
    if (o) return [c, u];
    var l = t * _n, f = c > 0 ^ u > 0 ? -1 : 1;
    return [f * c - U(u) * l, f * u - U(c) * l];
  }
  return n.invert && (e.invert = function(r, i) {
    var o = (r + i) * _n, a = (i - r) * _n, c = z(o) < 0.5 * t && z(a) < 0.5 * t;
    if (!c) {
      var u = t * _n, l = o > 0 ^ a > 0 ? -1 : 1, f = -l * r + (a > 0 ? 1 : -1) * u, s = -l * i + (o > 0 ? 1 : -1) * u;
      o = (-f - s) * _n, a = (f - s) * _n;
    }
    var h = n.invert(o, a);
    return c || (h[0] += o > 0 ? E : -E), h;
  }), q(e).rotate([-90, -90, 45]).clipAngle(180 - 1e-3);
}
function ld() {
  return sa(Br).scale(176.423);
}
function Pl() {
  return sa(Ur).scale(111.48);
}
function fd(n, t) {
  if (!(0 <= (t = +t) && t <= 20)) throw new Error("invalid digits");
  function e(l) {
    var f = l.length, s = 2, h = new Array(f);
    for (h[0] = +l[0].toFixed(t), h[1] = +l[1].toFixed(t); s < f; ) h[s] = l[s], ++s;
    return h;
  }
  function r(l) {
    return l.map(e);
  }
  function i(l) {
    for (var f = e(l[0]), s = [f], h = 1; h < l.length; h++) {
      var g = e(l[h]);
      (g.length > 2 || g[0] != f[0] || g[1] != f[1]) && (s.push(g), f = g);
    }
    return s.length === 1 && l.length > 1 && s.push(e(l[l.length - 1])), s;
  }
  function o(l) {
    return l.map(i);
  }
  function a(l) {
    if (l == null) return l;
    var f;
    switch (l.type) {
      case "GeometryCollection":
        f = { type: "GeometryCollection", geometries: l.geometries.map(a) };
        break;
      case "Point":
        f = { type: "Point", coordinates: e(l.coordinates) };
        break;
      case "MultiPoint":
        f = { type: l.type, coordinates: r(l.coordinates) };
        break;
      case "LineString":
        f = { type: l.type, coordinates: i(l.coordinates) };
        break;
      case "MultiLineString":
      case "Polygon":
        f = { type: l.type, coordinates: o(l.coordinates) };
        break;
      case "MultiPolygon":
        f = { type: "MultiPolygon", coordinates: l.coordinates.map(o) };
        break;
      default:
        return l;
    }
    return l.bbox != null && (f.bbox = l.bbox), f;
  }
  function c(l) {
    var f = { type: "Feature", properties: l.properties, geometry: a(l.geometry) };
    return l.id != null && (f.id = l.id), l.bbox != null && (f.bbox = l.bbox), f;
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
function El(n) {
  var t = b(n);
  function e(r, i) {
    var o = t ? Z(r * t / 2) / t : r / 2;
    if (!i) return [2 * o, -n];
    var a = 2 * ln(o * b(i)), c = 1 / Z(i);
    return [
      b(a) * c,
      i + (1 - P(a)) * c - n
    ];
  }
  return e.invert = function(r, i) {
    if (z(i += n) < I) return [t ? 2 * ln(t * r / 2) / t : r, 0];
    var o = r * r + i * i, a = 0, c = 10, u;
    do {
      var l = Z(a), f = 1 / P(a), s = o - 2 * i * a + a * a;
      a -= u = (l * s + 2 * (a - i)) / (2 + s * f * f + 2 * (a - i) * l);
    } while (z(u) > I && --c > 0);
    var h = r * (l = Z(a)), g = Z(z(i) < z(a + 1 / l) ? O(h) * 0.5 : pn(h) * 0.5 + E / 4) / b(a);
    return [
      t ? 2 * ln(t * g) / t : 2 * g,
      a
    ];
  }, e;
}
function sd() {
  return Vt(El).scale(131.215);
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
function ha(n, t) {
  var e = xn(18, z(t) * 36 / E), r = Ot(e), i = e - r, o = (s = In[r])[0], a = s[1], c = (s = In[++r])[0], u = s[1], l = (s = In[xn(19, ++r)])[0], f = s[1], s;
  return [
    n * (c + i * (l - o) / 2 + i * i * (l - 2 * c + o) / 2),
    U(t) * (u + i * (f - a) / 2 + i * i * (f - 2 * u + a) / 2)
  ];
}
ha.invert = function(n, t) {
  var e = t * 90, r = xn(18, z(e / 5)), i = ot(0, Ot(r));
  do {
    var o = In[i][1], a = In[i + 1][1], c = In[xn(19, i + 2)][1], u = c - o, l = c - 2 * a + o, f = 2 * (z(t) - a) / u, s = l / u, h = f * (1 - s * f * (1 - 2 * s * f));
    if (h >= 0 || i === 1) {
      e = (t >= 0 ? 5 : -5) * (h + r);
      var g = 50, d;
      do
        r = xn(18, z(e) / 5), i = Ot(r), h = r - i, o = In[i][1], a = In[i + 1][1], c = In[xn(19, i + 2)][1], e -= (d = U(t) * (a + h * (c - o) / 2 + h * h * (c - 2 * a + o) / 2) - t) * K;
      while (z(d) > zt && --g > 0);
      break;
    }
  } while (--i >= 0);
  var p = In[i][0], w = In[i + 1][0], k = In[xn(19, i + 2)][0];
  return [
    n / (w + h * (k - p) / 2 + h * h * (k - 2 * w + p) / 2),
    e * Y
  ];
};
function hd() {
  return q(ha).scale(152.63);
}
function gd(n) {
  function t(e, r) {
    var i = P(r), o = (n - 1) / (n - i * P(e));
    return [
      o * i * b(e),
      o * b(r)
    ];
  }
  return t.invert = function(e, r) {
    var i = e * e + r * r, o = R(i), a = (n - R(1 - i * (n + 1) / (n - 1))) / ((n - 1) / o + o / (n - 1));
    return [
      Q(e * a, o * R(1 - a * a)),
      o ? O(r * a / o) : 0
    ];
  }, t;
}
function kl(n, t) {
  var e = gd(n);
  if (!t) return e;
  var r = P(t), i = b(t);
  function o(a, c) {
    var u = e(a, c), l = u[1], f = l * i / (n - 1) + r;
    return [
      u[0] * r / f,
      l / f
    ];
  }
  return o.invert = function(a, c) {
    var u = (n - 1) / (n - 1 - c * i);
    return e.invert(u * a, u * c * r);
  }, o;
}
function dd() {
  var n = 2, t = 0, e = gn(kl), r = e(n, t);
  return r.distance = function(i) {
    return arguments.length ? e(n = +i, t) : n;
  }, r.tilt = function(i) {
    return arguments.length ? e(n, t = i * Y) : t * K;
  }, r.scale(432.147).clipAngle(pn(1 / n) * K - 1e-6);
}
var Jr = 1e-4, V0 = 1e4, ga = -180, io = ga + Jr, xl = 180, oo = xl - Jr, da = -90, ao = da + Jr, pa = 90, co = pa - Jr;
function pd(n) {
  return n.length > 0;
}
function vd(n) {
  return Math.floor(n * V0) / V0;
}
function B0(n) {
  return n === da || n === pa ? [0, n] : [ga, vd(n)];
}
function va(n) {
  var t = n[0], e = n[1], r = !1;
  return t <= io ? (t = ga, r = !0) : t >= oo && (t = xl, r = !0), e <= ao ? (e = da, r = !0) : e >= co && (e = pa, r = !0), r ? [t, e] : n;
}
function U0(n) {
  return n.map(va);
}
function Z0(n, t, e) {
  for (var r = 0, i = n.length; r < i; ++r) {
    var o = n[r].slice();
    e.push({ index: -1, polygon: t, ring: o });
    for (var a = 0, c = o.length; a < c; ++a) {
      var u = o[a], l = u[0], f = u[1];
      if (l <= io || l >= oo || f <= ao || f >= co) {
        o[a] = va(u);
        for (var s = a + 1; s < c; ++s) {
          var h = o[s], g = h[0], d = h[1];
          if (g > io && g < oo && d > ao && d < co) break;
        }
        if (s === a + 1) continue;
        if (a) {
          var p = { index: -1, polygon: t, ring: o.slice(0, a + 1) };
          p.ring[p.ring.length - 1] = B0(f), e[e.length - 1] = p;
        } else e.pop();
        if (s >= c) break;
        e.push({ index: -1, polygon: t, ring: o = o.slice(s - 1) }), o[0] = B0(o[0][1]), a = -1, c = o.length;
      }
    }
  }
}
function Y0(n) {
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
function X0(n) {
  var t = { type: "Feature", geometry: wa(n.geometry) };
  return n.id != null && (t.id = n.id), n.bbox != null && (t.bbox = n.bbox), n.properties != null && (t.properties = n.properties), t;
}
function wa(n) {
  if (n == null) return n;
  var t, e, r, i;
  switch (n.type) {
    case "GeometryCollection":
      t = { type: "GeometryCollection", geometries: n.geometries.map(wa) };
      break;
    case "Point":
      t = { type: "Point", coordinates: va(n.coordinates) };
      break;
    case "MultiPoint":
    case "LineString":
      t = { type: n.type, coordinates: U0(n.coordinates) };
      break;
    case "MultiLineString":
      t = { type: "MultiLineString", coordinates: n.coordinates.map(U0) };
      break;
    case "Polygon": {
      var o = [];
      Z0(n.coordinates, o, e = []), Y0(e), t = { type: "Polygon", coordinates: o };
      break;
    }
    case "MultiPolygon": {
      e = [], r = -1, i = n.coordinates.length;
      for (var a = new Array(i); ++r < i; ) Z0(n.coordinates[r], a[r] = [], e);
      Y0(e), t = { type: "MultiPolygon", coordinates: a.filter(pd) };
      break;
    }
    default:
      return n;
  }
  return n.bbox != null && (t.bbox = n.bbox), t;
}
function wd(n) {
  if (n == null) return n;
  switch (n.type) {
    case "Feature":
      return X0(n);
    case "FeatureCollection": {
      var t = { type: "FeatureCollection", features: n.features.map(X0) };
      return n.bbox != null && (t.bbox = n.bbox), t;
    }
    default:
      return wa(n);
  }
}
function ya(n, t) {
  var e = Z(t / 2), r = b(Tn * e);
  return [
    n * (0.74482 - 0.34588 * r * r),
    1.70711 * e
  ];
}
ya.invert = function(n, t) {
  var e = t / 1.70711, r = b(Tn * e);
  return [
    n / (0.74482 - 0.34588 * r * r),
    2 * ln(e)
  ];
};
function yd() {
  return q(ya).scale(146.153);
}
function Rl(n, t, e) {
  var r = ge(t, e), i = r(0.5), o = Ct([-i[0], -i[1]])(t), a = r.distance / 2, c = -O(b(o[1] * Y) / b(a)), u = [-i[0], -i[1], -(o[0] > 0 ? E - c : c) * K], l = q(n(a)).rotate(u), f = Ct(u), s = l.center;
  return delete l.rotate, l.center = function(h) {
    return arguments.length ? s(f(h)) : f.invert(s());
  }, l.clipAngle(90);
}
function Al(n) {
  var t = P(n);
  function e(r, i) {
    var o = ye(r, i);
    return o[0] *= t, o;
  }
  return e.invert = function(r, i) {
    return ye.invert(r / t, i);
  }, e;
}
function Md() {
  return zl([-158, 21.5], [-77, 39]).clipAngle(60).scale(400);
}
function zl(n, t) {
  return Rl(Al, n, t);
}
function $l(n) {
  if (!(n *= 2)) return vt;
  var t = -n / 2, e = -t, r = n * n, i = Z(e), o = 0.5 / b(e);
  function a(c, u) {
    var l = pn(P(u) * P(c - t)), f = pn(P(u) * P(c - e)), s = u < 0 ? -1 : 1;
    return l *= l, f *= f, [
      (l - f) / (2 * n),
      s * R(4 * r * f - (r - l + f) * (r - l + f)) / (2 * n)
    ];
  }
  return a.invert = function(c, u) {
    var l = u * u, f = P(R(l + (h = c + t) * h)), s = P(R(l + (h = c + e) * h)), h, g;
    return [
      Q(g = f - s, h = (f + s) * i),
      (u < 0 ? -1 : 1) * pn(R(h * h + g * g) * o)
    ];
  }, a;
}
function md() {
  return Ma([-158, 21.5], [-77, 39]).clipAngle(130).scale(122.571);
}
function Ma(n, t) {
  return Rl($l, n, t);
}
function ma(n, t) {
  if (z(t) < I) return [n, 0];
  var e = z(t / D), r = O(e);
  if (z(n) < I || z(z(t) - D) < I) return [0, U(t) * E * Z(r / 2)];
  var i = P(r), o = z(E / n - n / E) / 2, a = o * o, c = i / (e + i - 1), u = c * (2 / e - 1), l = u * u, f = l + a, s = c - l, h = a + c;
  return [
    U(n) * E * (o * s + R(a * s * s - f * (c * c - l))) / f,
    U(t) * E * (u * h - o * R((a + 1) * f - h * h)) / f
  ];
}
ma.invert = function(n, t) {
  if (z(t) < I) return [n, 0];
  if (z(n) < I) return [0, D * b(2 * ln(t / E))];
  var e = (n /= E) * n, r = (t /= E) * t, i = e + r, o = i * i, a = -z(t) * (1 + i), c = a - 2 * r + e, u = -2 * a + 1 + 2 * r + o, l = r / u + (2 * c * c * c / (u * u * u) - 9 * a * c / (u * u)) / 27, f = (a - c * c / (3 * u)) / u, s = 2 * R(-f / 3), h = pn(3 * l / (f * s)) / 3;
  return [
    E * (i - 1 + R(1 + 2 * (e - r) + o)) / (2 * n),
    U(t) * E * (-s * P(h + E / 3) - c / (3 * u))
  ];
};
function Sd() {
  return q(ma).scale(79.4183);
}
function Sa(n, t) {
  if (z(t) < I) return [n, 0];
  var e = z(t / D), r = O(e);
  if (z(n) < I || z(z(t) - D) < I) return [0, U(t) * E * Z(r / 2)];
  var i = P(r), o = z(E / n - n / E) / 2, a = o * o, c = i * (R(1 + a) - o * i) / (1 + a * e * e);
  return [
    U(n) * E * c,
    U(t) * E * R(1 - c * (2 * o + c))
  ];
}
Sa.invert = function(n, t) {
  if (!n) return [0, D * b(2 * ln(t / E))];
  var e = z(n / E), r = (1 - e * e - (t /= E) * t) / (2 * e), i = r * r, o = R(i + 1);
  return [
    U(n) * E * (o - r),
    U(t) * D * b(2 * Q(R((1 - 2 * r * e) * (r + o) - e), R(o + r + e)))
  ];
};
function bd() {
  return q(Sa).scale(79.4183);
}
function ba(n, t) {
  if (z(t) < I) return [n, 0];
  var e = t / D, r = O(e);
  if (z(n) < I || z(z(t) - D) < I) return [0, E * Z(r / 2)];
  var i = (E / n - n / E) / 2, o = e / (1 + P(r));
  return [
    E * (U(n) * R(i * i + 1 - o * o) - i),
    E * o
  ];
}
ba.invert = function(n, t) {
  if (!t) return [n, 0];
  var e = t / E, r = (E * E * (1 - e * e) - n * n) / (2 * E * n);
  return [
    n ? E * (U(n) * R(r * r + 1) - r) : 0,
    D * b(2 * ln(e))
  ];
};
function Pd() {
  return q(ba).scale(79.4183);
}
function Pa(n, t) {
  if (!t) return [n, 0];
  var e = z(t);
  if (!n || e === D) return [0, t];
  var r = e / D, i = r * r, o = (8 * r - i * (i + 2) - 5) / (2 * i * (r - 1)), a = o * o, c = r * o, u = i + a + 2 * c, l = r + 3 * o, f = n / D, s = f + 1 / f, h = U(z(n) - D) * R(s * s - 4), g = h * h, d = u * (i + a * g - 1) + (1 - i) * (i * (l * l + 4 * a) + 12 * c * a + 4 * a * a), p = (h * (u + a - 1) + 2 * R(d)) / (4 * u + g);
  return [
    U(n) * D * p,
    U(t) * D * R(1 + h * z(p) - p * p)
  ];
}
Pa.invert = function(n, t) {
  var e;
  if (!n || !t) return [n, t];
  var r = U(t);
  t = z(t) / E;
  var i = U(n) * n / D, o = (i * i - 1 + 4 * t * t) / z(i), a = o * o, c = t * (2 - (t > 0.5 ? xn(t, z(n)) : 0)), u = n * n + t * t, l = 50;
  do {
    var f = c * c, s = (8 * c - f * (f + 2) - 5) / (2 * f * (c - 1)), h = (3 * c - f * c - 10) / (2 * f * c), g = s * s, d = c * s, p = c + s, w = p * p, k = c + 3 * s, x = w * (f + g * a - 1) + (1 - f) * (f * (k * k + 4 * g) + g * (12 * d + 4 * g)), m = -2 * p * (4 * d * g + (1 - 4 * f + 3 * f * f) * (1 + h) + g * (-6 + 14 * f - a + (-8 + 8 * f - 2 * a) * h) + d * (-8 + 12 * f + (-10 + 10 * f - a) * h)), S = R(x), A = o * (w + g - 1) + 2 * S - i * (4 * w + a), v = o * (2 * s * h + 2 * p * (1 + h)) + m / S - 8 * p * (o * (-1 + g + w) + 2 * S) * (1 + h) / (a + 4 * w);
    c -= e = A / v;
  } while (e * u * u > I && --l > 0);
  return [
    U(n) * (R(o * o + 4) + o) * E / 4,
    r * D * c
  ];
};
function Ed() {
  return q(Pa).scale(127.16);
}
function kd(n, t, e, r, i) {
  function o(a, c) {
    var u = e * b(r * c), l = R(1 - u * u), f = R(2 / (1 + l * P(a *= i)));
    return [
      n * l * f * b(a),
      t * u * f
    ];
  }
  return o.invert = function(a, c) {
    var u = a / n, l = c / t, f = R(u * u + l * l), s = 2 * O(f / 2);
    return [
      Q(a * Z(s), n * f) / i,
      f && O(c * b(s) / (t * e * f)) / r
    ];
  }, o;
}
function Nl(n, t, e, r) {
  var i = E / 3;
  n = ot(n, I), t = ot(t, I), n = xn(n, D), t = xn(t, E - I), e = ot(e, 0), e = xn(e, 100 - I), r = ot(r, I);
  var o = e / 100 + 1, a = r / 100, c = pn(o * P(i)) / i, u = b(n) / b(c * D), l = t / E, f = R(a * b(n / 2) / b(t / 2)), s = f / R(l * u * c), h = 1 / (f * R(l * u * c));
  return kd(s, h, u, c, l);
}
function Tl() {
  var n = 65 * Y, t = 60 * Y, e = 20, r = 200, i = gn(Nl), o = i(n, t, e, r);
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
function xd() {
  return Tl().poleline(65).parallels(60).inflation(0).ratio(200).scale(172.633);
}
var Il = 4 * E + 3 * R(3), Q0 = 2 * R(2 * E * R(3) / Il), Ll = Io(Q0 * R(3) / E, Q0, Il / 6);
function Rd() {
  return q(Ll).scale(176.84);
}
function Ea(n, t) {
  return [n * R(1 - 3 * t * t / (E * E)), t];
}
Ea.invert = function(n, t) {
  return [n / R(1 - 3 * t * t / (E * E)), t];
};
function Ad() {
  return q(Ea).scale(152.63);
}
function ka(n, t) {
  var e = P(t), r = P(n) * e, i = 1 - r, o = P(n = Q(b(n) * e, -b(t))), a = b(n);
  return e = R(1 - r * r), [
    a * e - o * i,
    -o * e - a * i
  ];
}
ka.invert = function(n, t) {
  var e = (n * n + t * t) / -2, r = R(-e * (2 + e)), i = t * e + n * r, o = n * e - t * r, a = R(o * o + i * i);
  return [
    Q(r * i, a * (1 + e)),
    a ? -O(r * o / a) : 0
  ];
};
function zd() {
  return q(ka).rotate([0, -90, 45]).scale(124.75).clipAngle(180 - 1e-3);
}
function xa(n, t) {
  var e = Or(n, t);
  return [
    (e[0] + n / D) / 2,
    (e[1] + t) / 2
  ];
}
xa.invert = function(n, t) {
  var e = n, r = t, i = 25;
  do {
    var o = P(r), a = b(r), c = b(2 * r), u = a * a, l = o * o, f = b(e), s = P(e / 2), h = b(e / 2), g = h * h, d = 1 - l * s * s, p = d ? pn(o * s) * R(w = 1 / d) : w = 0, w, k = 0.5 * (2 * p * o * h + e / D) - n, x = 0.5 * (p * a + r) - t, m = 0.5 * w * (l * g + p * o * s * u) + 0.5 / D, S = w * (f * c / 4 - p * a * h), A = 0.125 * w * (c * h - p * a * l * f), v = 0.5 * w * (u * s + p * g * o) + 0.5, M = S * A - v * m, T = (x * S - k * v) / M, _ = (k * A - x * m) / M;
    e -= T, r -= _;
  } while ((z(T) > I || z(_) > I) && --i > 0);
  return [e, r];
};
function $d() {
  return q(xa).scale(158.837);
}
const Nd = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  geoAiry: Jg,
  geoAiryRaw: Hu,
  geoAitoff: Kg,
  geoAitoffRaw: Or,
  geoArmadillo: n3,
  geoArmadilloRaw: ju,
  geoAugust: t3,
  geoAugustRaw: Hr,
  geoBaker: r3,
  geoBakerRaw: No,
  geoBerghaus: i3,
  geoBerghausRaw: Wu,
  geoBertin1953: a3,
  geoBertin1953Raw: Bu,
  geoBoggs: c3,
  geoBoggsRaw: Wr,
  geoBonne: l3,
  geoBonneRaw: Xu,
  geoBottomley: f3,
  geoBottomleyRaw: Qu,
  geoBromley: s3,
  geoBromleyRaw: Ju,
  geoChamberlin: nl,
  geoChamberlinAfrica: g3,
  geoChamberlinRaw: Ku,
  geoCollignon: d3,
  geoCollignonRaw: Zn,
  geoCraig: p3,
  geoCraigRaw: tl,
  geoCraster: v3,
  geoCrasterRaw: Lo,
  geoCylindricalEqualArea: w3,
  geoCylindricalEqualAreaRaw: Do,
  geoCylindricalStereographic: y3,
  geoCylindricalStereographicRaw: el,
  geoEckert1: M3,
  geoEckert1Raw: _o,
  geoEckert2: m3,
  geoEckert2Raw: qo,
  geoEckert3: S3,
  geoEckert3Raw: Co,
  geoEckert4: b3,
  geoEckert4Raw: Fo,
  geoEckert5: P3,
  geoEckert5Raw: Go,
  geoEckert6: E3,
  geoEckert6Raw: Oo,
  geoEisenlohr: k3,
  geoEisenlohrRaw: Ho,
  geoFahey: x3,
  geoFaheyRaw: jo,
  geoFoucaut: R3,
  geoFoucautRaw: Wo,
  geoFoucautSinusoidal: A3,
  geoFoucautSinusoidalRaw: rl,
  geoGilbert: z3,
  geoGingery: $3,
  geoGingeryRaw: il,
  geoGinzburg4: N3,
  geoGinzburg4Raw: ol,
  geoGinzburg5: T3,
  geoGinzburg5Raw: al,
  geoGinzburg6: I3,
  geoGinzburg6Raw: cl,
  geoGinzburg8: L3,
  geoGinzburg8Raw: Vo,
  geoGinzburg9: D3,
  geoGinzburg9Raw: ul,
  geoGringorten: C3,
  geoGringortenQuincuncial: ld,
  geoGringortenRaw: Br,
  geoGuyou: j3,
  geoGuyouRaw: Ur,
  geoHammer: o3,
  geoHammerRaw: jr,
  geoHammerRetroazimuthal: W3,
  geoHammerRetroazimuthalRaw: fl,
  geoHealpix: X3,
  geoHealpixRaw: sl,
  geoHill: Q3,
  geoHillRaw: hl,
  geoHomolosine: K3,
  geoHomolosineRaw: Xr,
  geoHufnagel: n5,
  geoHufnagelRaw: gl,
  geoHyperelliptical: e5,
  geoHyperellipticalRaw: dl,
  geoInterrupt: Mt,
  geoInterruptedBoggs: a5,
  geoInterruptedHomolosine: u5,
  geoInterruptedMollweide: f5,
  geoInterruptedMollweideHemispheres: h5,
  geoInterruptedQuarticAuthalic: G5,
  geoInterruptedSinuMollweide: d5,
  geoInterruptedSinusoidal: v5,
  geoKavrayskiy7: w5,
  geoKavrayskiy7Raw: Uo,
  geoLagrange: y5,
  geoLagrangeRaw: pl,
  geoLarrivee: M5,
  geoLarriveeRaw: Zo,
  geoLaskowski: m5,
  geoLaskowskiRaw: Yo,
  geoLittrow: S5,
  geoLittrowRaw: Xo,
  geoLoximuthal: b5,
  geoLoximuthalRaw: vl,
  geoMiller: P5,
  geoMillerRaw: Qo,
  geoModifiedStereographic: Bt,
  geoModifiedStereographicAlaska: z5,
  geoModifiedStereographicGs48: $5,
  geoModifiedStereographicGs50: N5,
  geoModifiedStereographicLee: I5,
  geoModifiedStereographicMiller: T5,
  geoModifiedStereographicRaw: wl,
  geoMollweide: Zu,
  geoMollweideRaw: yt,
  geoMtFlatPolarParabolic: L5,
  geoMtFlatPolarParabolicRaw: Jo,
  geoMtFlatPolarQuartic: D5,
  geoMtFlatPolarQuarticRaw: Ko,
  geoMtFlatPolarSinusoidal: _5,
  geoMtFlatPolarSinusoidalRaw: na,
  geoNaturalEarth2: q5,
  geoNaturalEarth2Raw: ta,
  geoNellHammer: C5,
  geoNellHammerRaw: ea,
  geoNicolosi: O5,
  geoNicolosiRaw: ra,
  geoPatterson: B5,
  geoPattersonRaw: ua,
  geoPeirceQuincuncial: Pl,
  geoPolyconic: U5,
  geoPolyconicRaw: la,
  geoPolyhedral: Qr,
  geoPolyhedralButterfly: nd,
  geoPolyhedralCollignon: td,
  geoPolyhedralWaterman: ed,
  geoProject: ad,
  geoQuantize: fd,
  geoQuincuncial: sa,
  geoRectangularPolyconic: sd,
  geoRectangularPolyconicRaw: El,
  geoRobinson: hd,
  geoRobinsonRaw: ha,
  geoSatellite: dd,
  geoSatelliteRaw: kl,
  geoSinuMollweide: J3,
  geoSinuMollweideRaw: Yr,
  geoSinusoidal: u3,
  geoSinusoidalRaw: ut,
  geoStitch: wd,
  geoTimes: yd,
  geoTimesRaw: ya,
  geoTwoPointAzimuthal: zl,
  geoTwoPointAzimuthalRaw: Al,
  geoTwoPointAzimuthalUsa: Md,
  geoTwoPointEquidistant: Ma,
  geoTwoPointEquidistantRaw: $l,
  geoTwoPointEquidistantUsa: md,
  geoVanDerGrinten: Sd,
  geoVanDerGrinten2: bd,
  geoVanDerGrinten2Raw: Sa,
  geoVanDerGrinten3: Pd,
  geoVanDerGrinten3Raw: ba,
  geoVanDerGrinten4: Ed,
  geoVanDerGrinten4Raw: Pa,
  geoVanDerGrintenRaw: ma,
  geoWagner: Tl,
  geoWagner4: Rd,
  geoWagner4Raw: Ll,
  geoWagner6: Ad,
  geoWagner6Raw: Ea,
  geoWagner7: xd,
  geoWagnerRaw: Nl,
  geoWiechel: zd,
  geoWiechelRaw: ka,
  geoWinkel3: $d,
  geoWinkel3Raw: xa
}, Symbol.toStringTag, { value: "Module" })), ce = Math.PI / 180, ue = 180 / Math.PI, ki = /* @__PURE__ */ new WeakMap();
function Td(n) {
  return ki.has(n) || ki.set(n, {}), ki.get(n);
}
function xi(n) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    n.redraw();
    return;
  }
  n.redrawFrameId !== null && n.redrawFrameId !== void 0 || (n.redrawFrameId = window.requestAnimationFrame(() => {
    n.redrawFrameId = null, n.redraw();
  }));
}
function Id(n) {
  n.tweenFrameId !== null && n.tweenFrameId !== void 0 && (window.cancelAnimationFrame(n.tweenFrameId), n.tweenFrameId = null);
}
function Dl(n, t, e) {
  if (typeof window > "u" || typeof window.requestAnimationFrame != "function") {
    e(1);
    return;
  }
  if (Id(n), !t || t <= 0) {
    e(1);
    return;
  }
  const r = performance.now(), i = (o) => {
    const a = Math.min(1, (o - r) / t);
    e(a), a < 1 ? n.tweenFrameId = window.requestAnimationFrame(i) : n.tweenFrameId = null;
  };
  n.tweenFrameId = window.requestAnimationFrame(i);
}
function J0(n) {
  return `geo${n.charAt(0).toUpperCase()}${n.slice(1)}`;
}
function Ld(n) {
  return n === "naturalEarth" ? Eu : n === "cassini" ? xu : n === "hatano" ? Zu : n === "quincuncial" ? Pl : uh[J0(n)] || Nd[J0(n)];
}
function Dd(n, t, e) {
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
function _d(n, t) {
  let e;
  if (n === "twoPointEquidistant") {
    const i = (t ?? Math.PI / 2) * ue / 2;
    e = Ma([-i, 0], [i, 0]);
  } else {
    const r = Ld(n);
    if (!r)
      throw new Error(`Unsupported projection "${n}" in current d3-geo stack.`);
    e = r();
  }
  return t !== null && Dd(e, n, t), typeof e.reflectX == "function" && e.reflectX(!0), e;
}
function Ri(n, t, e) {
  return Math.min(Math.max(n, t), e);
}
function K0(n, t) {
  const e = t.getBoundingClientRect();
  return [n.clientX - e.left, n.clientY - e.top];
}
function qd(n, t) {
  let e = null, r = null, i = [0, 0], o = null, a = oc(t.rotate()), c = { r: t.rotate(), k: t.scale() }, u = [0, 1 / 0];
  const l = (d) => {
    var p;
    !e || d.button !== 0 || (r = d.pointerId, i = K0(d, e), a = oc(t.rotate()), o = ic(t, i), (p = e.setPointerCapture) == null || p.call(e, d.pointerId), d.preventDefault());
  }, f = (d) => {
    if (!e || r === null || d.pointerId !== r)
      return;
    t.scale(c.k);
    const p = K0(d, e), w = Gd(o, ic(t, p));
    t.rotate(c.r = Od(a = w ? ac(a, w) : ac(Fd(t, i, p), a))), i = p, xi(n);
  }, s = (d) => {
    r === null || d.pointerId !== r || (r = null, xi(n));
  }, h = (d) => {
    if (!e)
      return;
    d.preventDefault();
    const p = Math.pow(2, -d.deltaY * (d.deltaMode ? 25e-4 : 2e-3)), w = Ri(c.k * p, u[0], u[1]);
    w !== c.k && (c.k = w, t.scale(c.k), xi(n));
  }, g = {};
  return g.bind = function(d) {
    return e === d || (g.unbind(), e = d, e.style.touchAction = "none", e.addEventListener("pointerdown", l), e.addEventListener("wheel", h, { passive: !1 }), window.addEventListener("pointermove", f), window.addEventListener("pointerup", s), window.addEventListener("pointercancel", s)), g;
  }, g.unbind = function() {
    return e && (e.removeEventListener("pointerdown", l), e.removeEventListener("wheel", h), window.removeEventListener("pointermove", f), window.removeEventListener("pointerup", s), window.removeEventListener("pointercancel", s), r = null, e = null), g;
  }, g.projection = function(d) {
    return arguments.length ? (t = d, c = { r: t.rotate(), k: t.scale() }, g) : t;
  }, g.scaleExtent = function(d) {
    return !arguments.length || !d ? u.slice() : (u = [d[0], d[1]], c.k = Ri(c.k, u[0], u[1]), t.scale(c.k), g);
  }, g.scale = function(d) {
    return !arguments.length || d === void 0 ? c.k : (c.k = Ri(d, u[0], u[1]), t.scale(c.k), g);
  }, g;
}
function nc(n) {
  var r, i;
  if (n.config.interactive && (!n.geoZoom || !n.parentElement || !n.canvas))
    throw new Error("You must init parentElement and geoZoom first.");
  const t = Td(n), e = typeof n.parentElement == "string" ? document.querySelector(n.parentElement) : n.parentElement;
  if (n.config.interactive) {
    const o = n.canvas.node();
    if (!o)
      throw new Error("Canvas node is missing.");
    n.geoZoom.bind(o), t.dblclickTarget && t.dblclickHandler && t.dblclickTarget !== e && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0), e instanceof HTMLElement && !t.dblclickHandler && (t.dblclickHandler = (a) => {
      a.preventDefault(), n.zoomBy(1.5625);
    }, t.dblclickTarget = e, e.addEventListener("dblclick", t.dblclickHandler));
  } else
    (i = (r = n.geoZoom) == null ? void 0 : r.unbind) == null || i.call(r), n.canvas.attr("style", "cursor: default!important"), t.dblclickTarget && t.dblclickHandler && (t.dblclickTarget.removeEventListener("dblclick", t.dblclickHandler), t.dblclickTarget = null, t.dblclickHandler = void 0);
  t.resizeHandler || (t.resizeHandler = Ug(() => Cd(n), 1e3), window.addEventListener("resize", t.resizeHandler));
}
function tc(n) {
  var t, e;
  (e = (t = n.geoZoom) == null ? void 0 : t.unbind) == null || e.call(t), n.projection = Cf[n.config.projection], n.mapGeoProjection = _d(n.config.projection, n.projection.arg).rotate([0, 0, 0]), n.map = vu().projection(n.mapGeoProjection).context(n.ctx), n.geoZoom = qd(n, n.mapGeoProjection);
}
function ec(n) {
  let t = [];
  n.config.follow === "center" && "center" in n.config ? t = rr(n.config.center) : n.config.follow === "zenith" && (t = rr(n.zenith)), t && n.mapGeoProjection.rotate(t);
}
function Ue(n) {
  const t = document.getElementById(n.config.container);
  if (!t)
    throw new Error(`A parent could not be find with ID ${n.config.container}.`);
  const { height: e, width: r } = t.getBoundingClientRect();
  n.setup.container.w = r, n.setup.container.h = e, n.setup.canvas.w = r + (n.config.background.thickness || 1.5), n.setup.canvas.h = e + (n.config.background.thickness || 1.5), n.setup.canvas.top = n.config.keepOnTop ? 0 : Math.max(0, (e - Math.max(e, r)) / 2), n.setup.canvas.left = 0, n.setup.pixelRatio = window.devicePixelRatio || 1, n.canvas.style("top", n.setup.canvas.top + "px").style("left", n.setup.canvas.left + "px").style("width", n.setup.canvas.w + "px").style("height", n.setup.canvas.h + "px").attr("width", n.setup.canvas.w * n.setup.pixelRatio).attr("height", n.setup.canvas.h * n.setup.pixelRatio), n.ctx.setTransform(n.setup.pixelRatio, 0, 0, n.setup.pixelRatio, 0, 0);
}
function Ze(n) {
  n.setup.scale = (n.projection ? n.projection.scale : 1) * n.setup.container.w / 1024, n.mapGeoProjection.translate([n.setup.canvas.w / 2, n.setup.canvas.h / 2]).scale(n.setup.scale * n.setup.zoom.level).clipAngle(n.projection.clip ? 90 : null), n.geoZoom.scaleExtent([n.setup.scale * 0.5, n.setup.scale * n.setup.zoom.extent]).scale(n.setup.scale * n.setup.zoom.level);
}
function Cd(n) {
  Ue(n), Ze(n), n.redraw();
}
function Ai(n) {
  const t = n.config.center || [0, 0, 0], e = n.mapGeoProjection.rotate(), r = n.mapGeoProjection.scale(), i = n.config.orientationfixed, o = V1(xt(t, n.config.center), 2), a = xt([t[2], 0], [n.config.center[2], 0]);
  if (o < Ga && a < Ga || !n.config.animate) {
    const h = rr(n.config.center);
    return n.mapGeoProjection.rotate(h), n.redraw(), 0;
  }
  let c = If, u = null, l = null, f = null;
  const s = n.projection.scale * n.setup.container.w / 1024;
  return r > s * Tf ? l = fo(r, s) : l = () => r, a === 0 ? f = () => e[2] : f = B1(t[2], n.config.center[2]), o > 3.14 && (n.config.center[0] -= 0.01), n.config.orientationfixed = !1, o === 0 ? u = () => n.config.center : u = ge(t, n.config.center), c = o !== 0 ? c * o : c * a, Dl(n, c, (h) => {
    const g = rr(u(h));
    g[2] = f(h);
    const d = h < 0.5 ? l(h) : l(1 - h);
    g[1] = e[1], n.geoZoom.scale(d), n.mapGeoProjection.rotate(g), n.redraw();
  }), n.config.orientationfixed = i, c;
}
function rc(n, t, e) {
  const r = n.geoZoom.scaleExtent(), i = n.mapGeoProjection.scale(), o = Math.min(Math.max(r[0], t), r[1]);
  if (!n.config.animate && !e)
    return n.geoZoom.scale(o), n.redraw(), 0;
  const a = Lf * Math.sqrt(Math.abs(1 - t / i)), c = fo(i, o);
  return Dl(n, a, (u) => {
    n.geoZoom.scale(c(u)), n.redraw();
  }), a;
}
function Fd(n, t, e) {
  const r = n.translate(), i = Math.atan2(t[1] - r[1], t[0] - r[0]) - Math.atan2(e[1] - r[1], e[0] - r[0]);
  return [Math.cos(i / 2), 0, 0, Math.sin(i / 2)];
}
function ic(n, t) {
  const e = n.invert(t);
  return e && isFinite(e[0]) && isFinite(e[1]) ? Hd(e) : null;
}
function oc(n) {
  const t = 0.5 * n[0] * ce, e = 0.5 * n[1] * ce, r = 0.5 * n[2] * ce, i = Math.sin(t), o = Math.cos(t), a = Math.sin(e), c = Math.cos(e), u = Math.sin(r), l = Math.cos(r);
  return [
    o * c * l + i * a * u,
    i * c * l - o * a * u,
    o * a * l + i * c * u,
    o * c * u - i * a * l
  ];
}
function ac(n, t) {
  const e = n[0], r = n[1], i = n[2], o = n[3], a = t[0], c = t[1], u = t[2], l = t[3];
  return [
    e * a - r * c - i * u - o * l,
    e * c + r * a + i * l - o * u,
    e * u - r * l + i * a + o * c,
    e * l + r * u - i * c + o * a
  ];
}
function Gd(n, t) {
  if (!n || !t)
    return;
  const e = jd(n, t), r = Math.sqrt(cc(e, e)), i = 0.5 * Math.acos(Math.max(-1, Math.min(1, cc(n, t)))), o = Math.sin(i) / r;
  return r && [Math.cos(i), e[2] * o, -e[1] * o, e[0] * o];
}
function Od(n) {
  return [
    Math.atan2(2 * (n[0] * n[1] + n[2] * n[3]), 1 - 2 * (n[1] * n[1] + n[2] * n[2])) * ue,
    Math.asin(Math.max(-1, Math.min(1, 2 * (n[0] * n[2] - n[3] * n[1])))) * ue,
    Math.atan2(2 * (n[0] * n[3] + n[1] * n[2]), 1 - 2 * (n[2] * n[2] + n[3] * n[3])) * ue
  ];
}
function Hd(n) {
  const t = n[0] * ce, e = n[1] * ce, r = Math.cos(e);
  return [
    r * Math.cos(t),
    r * Math.sin(t),
    Math.sin(e)
  ];
}
function cc(n, t) {
  let e = 0;
  for (let r = 0; r < n.length; ++r)
    e += n[r] * t[r];
  return e;
}
function jd(n, t) {
  return [
    n[1] * t[2] - n[2] * t[1],
    n[2] * t[0] - n[0] * t[2],
    n[0] * t[1] - n[1] * t[0]
  ];
}
const Ud = function() {
  const n = j1();
  return n.updateConfig = async function(t) {
    n.config = qc(n.config, t), "projection" in t && tc(n), "transform" in t && ec(n), "projection" in t || "transform" in t ? (Ze(n), nc(n), await di(n), Ue(n)) : await di(n);
  }, n.updateSizes = function() {
    Ue(n), Ze(n);
  }, n.redraw = function() {
    _h(n), $u(n), x0(n), n.config.mw.show && Rh(n), n.config.lines.graticule.show && R0(n), xh(n), n.config.constellations.bounds && Ah(n), n.config.constellations.lines && zh(n), n.config.constellations.names && $h(n), n.config.stars.show && Nh(n), n.config.dsos.show && Th(n), n.config.planets.show && Ih(n), n.config.horizon.show && Lh(n), Vh(n), Bh(n), n.config.daylight.show && Dh(n), Ar(n);
  }, n.zoomBy = function(t) {
    !t || t === 1 || rc(n, n.mapGeoProjection.scale() * t);
  }, n.zoomTo = function(t, e = !1) {
    rc(n, t, e);
  }, n.setDate = function(t, e = !1) {
    n.date = t, n.config.follow === "zenith" ? (n.config.center = ir(n.date, n.location, n.config.transform), Ai(n)) : n.redraw();
  }, n.setLocation = function(t, e, r = !1) {
    n.location = t || { latitude: 0, longitude: 0 }, n.date = e || n.date, n.config.follow === "zenith" ? (n.config.center = ir(n.date, n.location, n.config.transform), Ai(n)) : n.redraw();
  }, n.centerCoordinates = function(t, e = !1) {
    n.config.center = U1(t, n.config.transform), Ai(n);
  }, n.addCustomPoints = function(t) {
    n.customData.points.features.push(...t.map((e) => ({
      type: "Feature",
      id: e.name,
      properties: {
        name: e.name
      },
      geometry: {
        type: "Point",
        coordinates: pt(
          "Point",
          ne(e.coordinates),
          n.config.transform
        )
      }
    })));
  }, n.clearCustomPoints = function() {
    n.customData.points.features = [];
  }, n.addCustomLines = function(t) {
    n.customData.lines.features.push(...t.map((e) => ({
      type: "Feature",
      id: e.name,
      properties: {
        labels: e.labels.map((r) => ({
          ...r,
          coordinates: pt(
            "Point",
            ne(r.coordinates),
            n.config.transform
          )
        })),
        style: e.options
      },
      geometry: {
        type: "MultiLineString",
        coordinates: [
          pt(
            "MultiLineString",
            e.coordinatesList.map(ne),
            n.config.transform
          )
        ]
      }
    })));
  }, n.clearCustomLines = function() {
    n.customData.lines.features = [];
  }, n.clearAllCustomData = function() {
    n.customData = Sc;
  }, n.start = async function() {
    W1(n), tc(n), ec(n), nc(n), Ue(n), Ze(n), Tu(n), Nu(n), x0(n), Ar(n), n.config.lines.graticule.show && (Iu(n), R0(n)), await di(n), n.geoZoom.scale(n.mapGeoProjection.scale()), n.mapGeoProjection.scale(n.mapGeoProjection.scale()), n.redraw(), n.ready = !0;
  }, n;
};
export {
  Ud as useSkymaps
};
