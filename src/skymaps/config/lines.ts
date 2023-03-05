import { LinesConfig } from '../types'

export const linesConfig: LinesConfig = {
  graticule: {
    show: true,
    stroke: '#cccccc',
    width: 0.6,
    opacity: 0.8,      // Show graticule lines
    // grid values: "outline", "center", or [lat,...] specific position
    lon: { pos: [], fill: '#eee', font: '10px \'Lucida Sans Unicode\', Helvetica, Arial, sans-serif' },
    // grid values: "outline", "center", or [lon,...] specific position
    lat: { pos: [], fill: '#eee', font: '10px \'Lucida Sans Unicode\', Helvetica, Arial, sans-serif' }
  },
  equatorial: {
    show: true,
    stroke: '#aaaaaa',
    width: 1.3,
    opacity: 0.7
  },    // Show equatorial plane
  ecliptic: {
    show: true,
    stroke: '#66cc66',
    width: 1.3,
    opacity: 0.7
  },      // Show ecliptic plane
  galactic: {
    show: false,
    stroke: '#cc6666',
    width: 1.3,
    opacity: 0.7
  },     // Show galactic plane
  supergalactic: {
    show: false,
    stroke: '#cc66cc',
    width: 1.3,
    opacity: 0.7
  } // Show supergalactic plane
  //mars: { show: false, stroke:"#cc0000", width:1.3, opacity:.7 }
}
