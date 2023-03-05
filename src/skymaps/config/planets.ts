import { PlanetsConfig } from '../types'

// Show planet locations, if date-time is set
export const planetsConfig: PlanetsConfig = {
  show: true,
  // 3-letter designations of all solar system objects that should be displayed
  which: ['sol', 'mer', 'ven', 'ter', 'lun', 'mar', 'jup', 'sat', 'ura', 'nep', 'cer', 'plu'],
  // Symbols as unicode codepoints, letter abbreviations and colors to be displayed
  symbols: {
    'sol': { symbol: '\u2609', letter: 'Su', fill: '#ffff00', size: 12 },
    'mer': { symbol: '\u263f', letter: 'Me', fill: '#cccccc' },
    'ven': { symbol: '\u2640', letter: 'V', fill: '#eeeecc' },
    'ter': { symbol: '\u2295', letter: 'T', fill: '#00ccff' },
    'lun': { symbol: '\u25cf', letter: 'L', fill: '#ffffff', size: 12 },
    'mar': { symbol: '\u2642', letter: 'Ma', fill: '#ff6600' },
    'cer': { symbol: '\u26b3', letter: 'C', fill: '#cccccc' },
    'ves': { symbol: '\u26b6', letter: 'Ma', fill: '#cccccc' },
    'jup': { symbol: '\u2643', letter: 'J', fill: '#ffaa33' },
    'sat': { symbol: '\u2644', letter: 'Sa', fill: '#ffdd66' },
    'ura': { symbol: '\u2645', letter: 'U', fill: '#66ccff' },
    'nep': { symbol: '\u2646', letter: 'N', fill: '#6666ff' },
    'plu': { symbol: '\u2647', letter: 'P', fill: '#aaaaaa' },
    'eri': { symbol: '\u26aa', letter: 'E', fill: '#eeeeee' }
  },
  // Style options for planetary symbols
  symbolStyle: {
    fill: '#cccccc',
    opacity: 1,
    font: 'bold 20px \'DejaVu Sans Mono\', \'Arial Unicode MS\', sans-serif',
    align: 'center',
    baseline: 'middle'
  },
  symbolType: 'symbol',  // Type of planetary symbol to be displayed: 'symbol', 'letter' or 'disk'
  names: false,  // Show name next to symbol
  // Style options for planetary names
  nameStyle: {
    fill: '#cccccc',
    font: '14px \'Lucida Sans Unicode\', \'DejaVu Sans\', sans-serif',
    align: 'right',
    baseline: 'top'
  },
  namesType: 'en'  // Language in which the name is displayed, options desig, ar, cn, en, fr, de, gr, il, in, it, jp, lat, ru, es
}
