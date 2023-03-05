import { ConstellationsConfig } from '../types'

export const constellationsConfig: ConstellationsConfig = {
  show: false,
  names: false,
  namesType: 'desig',   // What kind of name to show (default 3 letter designations) all options: name, desig, lat, en, ar, cn, cz, ee, fi, fr, de, gr, il, it, jp, kr, in, ir, ru, es, tr
  nameStyle: {
    fill: '#cccc99', align: 'center', baseline: 'middle', opacity: 0.8,
    font: [
      '14px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',  // Different fonts for brighter &
      '12px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif',  // darker constellations
      '11px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, sans-serif'
    ]
  },
  lines: false,   // Show constellation lines
  lineStyle: {
    stroke: '#cccccc',
    width: 1.5,
    opacity: 0.6
  },
  bounds: false,  // Show constellation boundaries
  boundStyle: {
    stroke: '#ccff00',
    width: 1.0,
    opacity: 0.8,
    dash: [4, 4]
  }
}
