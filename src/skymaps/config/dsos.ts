import { DSOSConfig } from '../types'

export const dsosConfig: DSOSConfig = {
  show: true,    // Show Deep Space Objects
  limit: 5,      // Show only DSOs brighter than limit magnitude
  colors: true,  // Show DSOs in symbol colors if true, use style setting below if false
  style: { fill: '#cccccc', stroke: '#cccccc', width: 2, opacity: 1 }, // Default style for dsos
  names: true,   // Show DSO names
  namesType: 'desig',  // Type of displayed name: desig, name, or 15 different language codes from dsonames.json
  nameStyle: {
    fill: '#cccccc',
    font: '11px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif',
    align: 'left',
    baseline: 'bottom'
  },
  nameLimit: 4,  // Show only names for DSOs brighter than nameLimit
  size: null,    // Optional seperate scale size for DSOs, null = stars.size
  exponent: 1.4, // Scale exponent for DSO size, larger = more non-linear
  scale: 1,      // Host-tunable multiplier (clamped ~0.6-1.6) for DSO symbol size
  labelScale: 1, // Host-tunable multiplier (clamped ~0.6-1.6) for DSO label font size
  data: 'dsos.6',  // Data source for DSOs
  symbols: {  // DSO symbol styles
    gg: { shape: 'circle', fill: '#ff0000' },                                 // Galaxy cluster
    g: { shape: 'ellipse', fill: '#ff0000' },                                // Generic galaxy
    s: { shape: 'ellipse', fill: '#ff0000' },                                // Spiral galaxy
    s0: { shape: 'ellipse', fill: '#ff0000' },                                // Lenticular galaxy
    sd: { shape: 'ellipse', fill: '#ff0000' },                                // Dwarf galaxy
    e: { shape: 'ellipse', fill: '#ff0000' },                                // Elliptical galaxy
    i: { shape: 'ellipse', fill: '#ff0000' },                                // Irregular galaxy
    oc: { shape: 'circle', fill: '#ff9900', stroke: '#ff9900', width: 2 },    // Open cluster
    gc: { shape: 'circle', fill: '#ff9900' },                                 // Globular cluster
    en: { shape: 'square', fill: '#ff00cc' },                                 // Emission nebula
    bn: { shape: 'square', fill: '#ff00cc' },                                 // Generic bright nebula
    sfr: { shape: 'square', fill: '#cc00ff' },                                 // Star forming region
    rn: { shape: 'square', fill: '#0000ff' },                                 // Reflection nebula
    pn: { shape: 'diamond', fill: '#00cccc' },                                // Planetary nebula
    snr: { shape: 'diamond', fill: '#ff00cc' },                                // Supernova remnant
    dn: { shape: 'square', fill: '#999999', stroke: '#999999', width: 2 },    // Dark nebula
    pos: { shape: 'marker', fill: '#cccccc', stroke: '#cccccc', width: 1.5 }   // Generic marker
  }
}
