import { StarsConfig } from '../types'

export const starsConfig: StarsConfig = {
  show: true,    // Show stars
  limit: 6,      // Show only stars brighter than limit magnitude
  colors: true,  // Show stars in spectral colors, if not use fill-style
  style: { fill: '#ffffff', opacity: 1 }, // Default style for stars
  designation: true, // Show star names (Bayer, Flamsteed, Variable star, Gliese or designation,
                     // i.e. whichever of the previous applies first); may vary with culture setting
  designationType: 'desig',  // Which kind of name is displayed as designation (fieldname in starnames.json)
  designationStyle: {
    fill: '#ddddbb',
    font: '11px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif',
    align: 'left',
    baseline: 'top'
  },
  designationLimit: 2.5,  // Show only names for stars brighter than nameLimit
  propername: false,   // Show proper name (if present)
  propernameType: 'name', // Field in starnames.json that contains proper name; may vary with culture setting
  propernameStyle: {
    fill: '#ddddbb',
    font: '13px \'Palatino Linotype\', Georgia, Times, \'Times Roman\', serif',
    align: 'right',
    baseline: 'bottom'
  },
  propernameLimit: 1.5,  // Show proper names for stars brighter than propernameLimit
  size: 7,       // Scale size (radius) of star circle in pixels
  exponent: -0.28, // Scale exponent for star size, larger = more linear
  data: 'stars.14' // Data source for stellar data
}
