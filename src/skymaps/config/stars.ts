import { StarsConfig } from '../types'

export const starsConfig: StarsConfig = {
  show: true,    // Show stars
  limit: 6,      // Show only stars brighter than limit magnitude
  colors: true,  // Show stars in spectral colors, if not use fill-style
  style: { fill: '#777777', opacity: 1 }, // Default style for stars
  designation: false, // Show catalog designations (HD numbers etc.). Off by default to avoid clutter;
                      // proper names are preferred (see propername below). Enable in the host if needed.
  designationType: 'hd',  // Which kind of name is displayed as designation (fieldname in starnames.json)
  designationLimit: 3,  // Show only designations for stars brighter than this magnitude (× zoom adapt)
  designationStyle: {
    fill: '#737367',
    font: '11px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif',
    align: 'left',
    baseline: 'top'
  },
  propername: true,   // Show proper name (if present)
  propernameType: 'name', // Field in starnames.json that contains proper name; may vary with culture setting
  propernameLimit: 2.5,  // Show proper names for stars brighter than this magnitude (× zoom adapt)
  propernameStyle: {
    fill: '#737367',
    font: '12px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif',
    align: 'right',
    baseline: 'bottom'
  },
  size: 8,        // Scale size (radius) of star circle in pixels
  exponent: -0.28, // Scale exponent for star size, larger = more linear
  scale: 1,        // Host-tunable multiplier (clamped ~0.6-1.6) for star marker size
  labelScale: 1,   // Host-tunable multiplier (clamped ~0.6-1.6) for star label font size
  data: 'stars.14' // Data source for stellar data
}
