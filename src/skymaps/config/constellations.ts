import { ConstellationsConfig } from '../types'

export const constellationsConfig: ConstellationsConfig = {
  show: true,
  names: true,
  namesType: 'en',   // What kind of name to show (default 3 letter designations) all options: name, desig, lat, en, ar, cn, cz, ee, fi, fr, de, gr, il, it, jp, kr, in, ir, ru, es, tr
  nameStyle: {
    fill: '#7876AF',
    align: 'center',
    baseline: 'middle',
    font: [
      '14px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',  // Different fonts for brighter &
      '13px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',  // darker constellations
      '12px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif'
    ]
  },
  lines: true,   // Show constellation lines
  lineStyle: {
    stroke: '#7876AF', // '#a5a8cc' // '$ccff00',
    width: 1.3,
    opacity: 0.5
  },
  bounds: true,  // Show constellation boundaries
  boundStyle: {
    stroke: '#7876AF',
    width: 1.0,
    opacity: 0.5,
    dash: [4, 4]
  },
  lineScale: 1,   // Host-tunable multiplier (clamped ~0.6-1.6) for line & boundary width
  labelScale: 1   // Host-tunable multiplier (clamped ~0.6-1.6) for constellation name font size
}
