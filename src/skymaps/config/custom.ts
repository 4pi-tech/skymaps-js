import { CustomLinesConfig, CustomPointsConfig } from '../types'

export const customPointsConfig: CustomPointsConfig = {
  markerStyle: {
    fillStyle: 'transparent',
    strokeStyle: '#4c6e9f',
    lineWidth: 1.3
  },
  capsuleStyle: {
    fillStyle: '#f4f8ff',
    strokeStyle: '#5a6f8c',
    lineWidth: 1.1,
    globalAlpha: 0.9
  },
  textStyle: {
    fillStyle: '#23374e',
    font: '15px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif',
    textAlign: 'center',
    textBaseline: 'middle'
  },
  labelHeight: 20,
  labelPaddingX: 8,
  labelOffsetY: 12
}

export const customLinesConfig: CustomLinesConfig = {
  style: {
    fillStyle: '#4c6e9f',
    strokeStyle: '#4c6e9f',
    lineWidth: 2.4
  },
  capsuleStyle: {
    fillStyle: '#f4f8ff',
    strokeStyle: '#5a6f8c',
    lineWidth: 1.0,
    globalAlpha: 0.9
  },
  textStyle: {
    fillStyle: '#23374e',
    font: '13px \'Lucida Sans Unicode\', \'DejaVu Sans\', Helvetica, Arial, serif',
    textAlign: 'center',
    textBaseline: 'middle'
  },
  labelHeight: 16,
  labelPaddingX: 6,
  labelShiftX: -12,
  labelShiftY: 10,
  icon: {
    show: false,
    src: '',
    size: 13,
    gap: 6,
    opacity: 0.95
  }
}
