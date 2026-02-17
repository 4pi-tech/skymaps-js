import { ProjectionMap } from './types'
import { scaleQuantize } from 'd3-scale'

export const ANIMDISTANCE = 0.035  // Rotation animation threshold, ~2deg in radians
export const ANIMSCALE = 1.4       // Zoom animation threshold, scale factor
export const ANIMINTERVAL_R = 2000 // Rotation duration scale in ms
export const ANIMINTERVAL_P = 2500 // Projection duration in ms
export const ANIMINTERVAL_Z = 1500 // Zoom duration scale in ms
export const ZOOM_EXTENT = 10       // Default maximum extent of zoom (max/min)
export const ZOOM_LEVEL = 1         // Default zoom level, 1 = 100%

export const EMPTY_CUSTOM_DATA = {
  points: {
    type: 'FeatureCollection',
    features: []
  },
  lines: {
    type: 'FeatureCollection',
    features: []
  }
}

//b-v color index to rgb color value scale
export const BVCOLOR =
  scaleQuantize<string>().domain([3.347, -0.335]) //main sequence <= 1.7
    .range([
      '#ff4700', '#ff4b00', '#ff4f00',
      '#ff5300', '#ff5600', '#ff5900', '#ff5b00', '#ff5d00', '#ff6000', '#ff6300', '#ff6500', '#ff6700', '#ff6900', '#ff6b00', '#ff6d00', '#ff7000',
      '#ff7300', '#ff7500', '#ff7800', '#ff7a00', '#ff7c00', '#ff7e00', '#ff8100', '#ff8300', '#ff8506', '#ff870a', '#ff8912', '#ff8b1a', '#ff8e21',
      '#ff9127', '#ff932c', '#ff9631', '#ff9836', '#ff9a3c', '#ff9d3f', '#ffa148', '#ffa34b', '#ffa54f', '#ffa753', '#ffa957', '#ffab5a', '#ffad5e',
      '#ffb165', '#ffb269', '#ffb46b', '#ffb872', '#ffb975', '#ffbb78', '#ffbe7e', '#ffc184', '#ffc489', '#ffc78f', '#ffc892', '#ffc994', '#ffcc99',
      '#ffce9f', '#ffd1a3', '#ffd3a8', '#ffd5ad', '#ffd7b1', '#ffd9b6', '#ffdbba', '#ffddbe', '#ffdfc2', '#ffe1c6', '#ffe3ca', '#ffe4ce', '#ffe8d5',
      '#ffe9d9', '#ffebdc', '#ffece0', '#ffefe6', '#fff0e9', '#fff2ec', '#fff4f2', '#fff5f5', '#fff6f8', '#fff9fd', '#fef9ff', '#f9f6ff', '#f6f4ff',
      '#f3f2ff', '#eff0ff', '#ebeeff', '#e9edff', '#e6ebff', '#e3e9ff', '#e0e7ff', '#dee6ff', '#dce5ff', '#d9e3ff', '#d7e2ff', '#d3e0ff', '#c9d9ff',
      '#bfd3ff', '#b7ceff', '#afc9ff', '#a9c5ff', '#a4c2ff', '#9fbfff', '#9bbcff'
    ])

/* Default parameters for each supported projection
     arg: constructor argument, if any
     scale: scale parameter so that they all have ~equal width, normalized to 1024 pixels
     ratio: width/height ratio, 2.0 if none
     clip: projection clipped to 90 degrees from center, otherwise to antimeridian
*/
export const PROJECTIONS: ProjectionMap = {
  'airy': { n: 'Airy’s Minimum Error', arg: Math.PI / 2, scale: 360, ratio: 1.0, clip: true },
  'aitoff': { n: 'Aitoff', arg: null, scale: 162 },
  'armadillo': { n: 'Armadillo', arg: 0, scale: 250 },
  'august': { n: 'August', arg: null, scale: 94, ratio: 1.4 },
  'azimuthalEqualArea': { n: 'Azimuthal Equal Area', arg: null, scale: 340, ratio: 1.0, clip: true },
  'azimuthalEquidistant': { n: 'Azimuthal Equidistant', arg: null, scale: 320, ratio: 1.0, clip: true },
  'baker': { n: 'Baker Dinomic', arg: null, scale: 160, ratio: 1.4 },
  'berghaus': { n: 'Berghaus Star', arg: 0, scale: 320, ratio: 1.0, clip: true },
  'boggs': { n: 'Boggs Eumorphic', arg: null, scale: 170 },
  'bonne': { n: 'Bonne', arg: Math.PI / 2.5, scale: 225, ratio: 0.88 },
  'bromley': { n: 'Bromley', arg: null, scale: 162 },
//  "butterfly": {n:"Butterfly", arg:null, scale:31, ratio:1.1, clip:true},
  'cassini': { n: 'Cassini', arg: null, scale: 325, ratio: 1.0, clip: true },
  'collignon': { n: 'Collignon', arg: null, scale: 100, ratio: 2.6 },
  'craig': { n: 'Craig Retroazimuthal', arg: 0, scale: 310, ratio: 1.5, clip: true },
  'craster': { n: 'Craster Parabolic', arg: null, scale: 160 },
  'cylindricalEqualArea': { n: 'Cylindrical Equal Area', arg: Math.PI / 6, scale: 190, ratio: 2.3 },
  'cylindricalStereographic': { n: 'Cylindrical Stereographic', arg: Math.PI / 4, scale: 230, ratio: 1.3 },
  'eckert1': { n: 'Eckert I', arg: null, scale: 175 },
  'eckert2': { n: 'Eckert II', arg: null, scale: 175 },
  'eckert3': { n: 'Eckert III', arg: null, scale: 190 },
  'eckert4': { n: 'Eckert IV', arg: null, scale: 190 },
  'eckert5': { n: 'Eckert V', arg: null, scale: 182 },
  'eckert6': { n: 'Eckert VI', arg: null, scale: 182 },
  'eisenlohr': { n: 'Eisenlohr', arg: null, scale: 102 },
  'equirectangular': { n: 'Equirectangular', arg: null, scale: 165 },
  'fahey': { n: 'Fahey', arg: null, scale: 196, ratio: 1.4 },
  'mtFlatPolarParabolic': { n: 'Flat Polar Parabolic', arg: null, scale: 175 },
  'mtFlatPolarQuartic': { n: 'Flat Polar Quartic', arg: null, scale: 230, ratio: 1.65 },
  'mtFlatPolarSinusoidal': { n: 'Flat Polar Sinusoidal', arg: null, scale: 175, ratio: 1.9 },
  'foucaut': { n: 'Foucaut', arg: null, scale: 142 },
  'ginzburg4': { n: 'Ginzburg IV', arg: null, scale: 180, ratio: 1.7 },
  'ginzburg5': { n: 'Ginzburg V', arg: null, scale: 196, ratio: 1.55 },
  'ginzburg6': { n: 'Ginzburg VI', arg: null, scale: 190, ratio: 1.4 },
  'ginzburg8': { n: 'Ginzburg VIII', arg: null, scale: 205, ratio: 1.3 },
  'ginzburg9': { n: 'Ginzburg IX', arg: null, scale: 190, ratio: 1.4 },
  //"guyou": {n:"Guyou", arg:null, scale:160, ratio:2, clip:true},
  //"bonne": {n:"Heart", arg:Math.PI/2.5, scale:225, ratio:0.88},
  'homolosine': { n: 'Goode Homolosine', arg: null, scale: 160, ratio: 2.2 },
  'hammer': { n: 'Hammer', arg: 2, scale: 180 },
  'hatano': { n: 'Hatano', arg: null, scale: 186 },
  'healpix': { n: 'HEALPix', arg: 1, scale: 320, ratio: 1.2 },
  'hill': { n: 'Hill Eucyclic', arg: 2, scale: 190, ratio: 1.1 },
  'kavrayskiy7': { n: 'Kavrayskiy VII', arg: null, scale: 185, ratio: 1.75 },
  'lagrange': { n: 'Lagrange', arg: Math.PI / 4, scale: 88, ratio: 1.6, clip: false },
  'larrivee': { n: 'l\'Arrivée', arg: null, scale: 160, ratio: 1.25 },
  'laskowski': { n: 'Laskowski Tri-Optimal', arg: null, scale: 165, ratio: 1.7 },
  'loximuthal': { n: 'Loximuthal', arg: Math.PI / 4, scale: 175, ratio: 1.8 },
  'mercator': { n: 'Mercator', arg: null, scale: 160, ratio: 1.3 },
  'miller': { n: 'Miller', arg: null, scale: 160, ratio: 1.5 },
  'mollweide': { n: 'Mollweide', arg: null, scale: 180 },
  'naturalEarth': { n: 'Natural Earth', arg: null, scale: 185, ratio: 1.85 },
  'nellHammer': { n: 'Nell Hammer', arg: null, scale: 160, ratio: 2.6 },
  'orthographic': { n: 'Orthographic', arg: null, scale: 480, ratio: 1.0, clip: true },
  'patterson': { n: 'Patterson Cylindrical', arg: null, scale: 160, ratio: 1.75 },
  'polyconic': { n: 'Polyconic', arg: null, scale: 160, ratio: 1.3 },
  'quincuncial': { n: 'Quincuncial', arg: null, scale: 160, ratio: 1.3 },
  'rectangularPolyconic': { n: 'Rectangular Polyconic', arg: 0, scale: 160, ratio: 1.65 },
  'robinson': { n: 'Robinson', arg: null, scale: 160 },
  'sinusoidal': { n: 'Sinusoidal', arg: null, scale: 160, ratio: 2 },
  'stereographic': { n: 'Stereographic', arg: null, scale: 500, ratio: 1.0, clip: true },
  'times': { n: 'Times', arg: null, scale: 210, ratio: 1.4 },
  'twoPointEquidistant': { n: 'Two-Point Equidistant', arg: Math.PI / 2, scale: 320, ratio: 1.15, clip: true },
  'vanDerGrinten': { n: 'van Der Grinten', arg: null, scale: 160, ratio: 1.0 },
  'vanDerGrinten2': { n: 'van Der Grinten II', arg: null, scale: 160, ratio: 1.0 },
  'vanDerGrinten3': { n: 'van Der Grinten III', arg: null, scale: 160, ratio: 1.0 },
  'vanDerGrinten4': { n: 'van Der Grinten IV', arg: null, scale: 160, ratio: 1.6 },
  'wagner4': { n: 'Wagner IV', arg: null, scale: 185 },
  'wagner6': { n: 'Wagner VI', arg: null, scale: 160 },
  'wagner7': { n: 'Wagner VII', arg: null, scale: 190, ratio: 1.8 },
  'wiechel': { n: 'Wiechel', arg: null, scale: 360, ratio: 1.0, clip: true },
  'winkel3': { n: 'Winkel Tripel', arg: null, scale: 196, ratio: 1.7 }
}

export var FORMATS = {
  'starnames': {
    // "name":"","bayer":"","flam":"","var":"","gl":"","hd":"","c":"","desig":""
    'iau': {
      'designation': {
        'desig': 'Designation',
        'bayer': 'Bayer',
        'flam': 'Flamsteed',
        'var': 'Variable',
        'gl': 'Gliese',
        'hd': 'Draper',
        'hip': 'Hipparcos'
      },
      'propername': {
        'name': 'IAU Name',
        'ar': 'Arabic',
        'zh': 'Chinese',
        'en': 'English',
        'fi': 'Finnish',
        'fr': 'French',
        'de': 'German',
        'el': 'Greek',
        'he': 'Hebrew',
        'hi': 'Hindi',
        'it': 'Italian',
        'ja': 'Japanese',
        'ko': 'Korean',
        'la': 'Latin',
        'fa': 'Persian',
        'ru': 'Russian',
        'es': 'Spanish',
        'tr': 'Turkish'
      }
    },
    'cn': {
      'propername': {
        'name': 'Proper name',
        'en': 'English',
        'pinyin': 'Pinyin'
      },
      'designation': {
        'desig': 'IAU Designation'
      }
    }
  },
  'constellations': {
    'iau': {
      'names': {
        'desig': 'Designation',
        'name': 'IAU Name',
        'ar': 'Arabic',
        'zh': 'Chinese',
        'cz': 'Czech',
        'en': 'English',
        'ee': 'Estonian',
        'fi': 'Finnish',
        'fr': 'French',
        'de': 'German',
        'el': 'Greek',
        'he': 'Hebrew',
        'hi': 'Hindi',
        'it': 'Italian',
        'ja': 'Japanese',
        'sw': 'Kiswahili',
        'ko': 'Korean',
        'la': 'Latin',
        'fa': 'Persian',
        'ru': 'Russian',
        'es': 'Spanish',
        'tr': 'Turkish'
      }
    },
    'cn': {
      'names': {
        'name': 'Proper name',
        'en': 'English',
        'pinyin': 'Pinyin'
      }
    }
  },
  'planets': {
    'iau': {
      'symbol': {
        'symbol': '\u263e Symbol',
        'letter': '\u216c Letter',
        'disk': '\u25cf Disk'
      },
      'names': {
        'desig': 'Designation',
        'ar': 'Arabic',
        'zh': 'Chinese',
        'en': 'English',
        'fr': 'French',
        'de': 'German',
        'el': 'Greek',
        'he': 'Hebrew',
        'hi': 'Hindi',
        'it': 'Italian',
        'ja': 'Japanese',
        'ko': 'Korean',
        'la': 'Latin',
        'fa': 'Persian',
        'ru': 'Russian',
        'es': 'Spanish'
      }
    },
    'cn': {
      'symbol': {
        'symbol': '\u263e Symbol',
        'letter': '\u216c Letter',
        'disk': '\u25cf Disk'
      },
      'names': {
        'desig': 'Designation',
        'name': 'Chinese',
        'pinyin': 'Pinyin',
        'en': 'English'
      }
    }
  },
  'dsonames': {
    'iau': {
      'names': {
        'desig': 'Designation',
        'name': 'English',
        'ar': 'Arabic',
        'zh': 'Chinese',
        'fi': 'Finnish',
        'fr': 'French',
        'de': 'German',
        'el': 'Greek',
        //"he": "Hebrew",
        'hi': 'Hindi',
        'it': 'Italian',
        'ja': 'Japanese',
        'ko': 'Korean',
        'la': 'Latin',
        'fa': 'Persian',
        'ru': 'Russian',
        'es': 'Spanish',
        'tr': 'Turkish'
      }
    },
    'cn': {
      'names': {
        'desig': 'Designation',
        'name': 'Chinese',
        'pinyin': 'Pinyin',
        'en': 'English'
      }
    }
  }
}

export const formats_all = {
  'iau': Object.keys(FORMATS.constellations.iau.names).concat(Object.keys(FORMATS.planets.iau.names)).filter(function (value, index, self) {
    return self.indexOf(value) === index
  }),
  'cn': Object.keys(FORMATS.constellations.cn.names).concat(Object.keys(FORMATS.starnames.cn.propername)).filter(function (value, index, self) {
    return self.indexOf(value) === index
  })
}
