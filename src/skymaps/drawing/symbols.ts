function toFunctor (value: any) {
  return typeof value === 'function' ? value : () => value
}

export const makeSymbol = function () {

  let type: any = toFunctor('circle')
  let size: any = toFunctor(64)
  let age: any = toFunctor(Math.PI) //crescent shape 0..2Pi
  let color: any = toFunctor('#fff')
  let text: any = toFunctor('')
  let padding: any = toFunctor([2, 2])
  let pos: any = null

  const drawSymbol = {
    circle: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 2
      ctx.arc(pos[0], pos[1], r, 0, 2 * Math.PI)
      ctx.closePath()
      return r
    },

    square: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 1.7
      ctx.moveTo(pos[0] - r, pos[1] - r)
      ctx.lineTo(pos[0] + r, pos[1] - r)
      ctx.lineTo(pos[0] + r, pos[1] + r)
      ctx.lineTo(pos[0] - r, pos[1] + r)
      ctx.closePath()
      return r
    },

    diamond: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 1.5
      ctx.moveTo(pos[0], pos[1] - r)
      ctx.lineTo(pos[0] + r, pos[1])
      ctx.lineTo(pos[0], pos[1] + r)
      ctx.lineTo(pos[0] - r, pos[1])
      ctx.closePath()
      return r
    },

    triangle: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / Math.sqrt(3)
      ctx.moveTo(pos[0], pos[1] - r)
      ctx.lineTo(pos[0] + r, pos[1] + r)
      ctx.lineTo(pos[0] - r, pos[1] + r)
      ctx.closePath()
      return r
    },

    ellipse: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 2
      ctx.save()
      ctx.translate(pos[0], pos[1])
      ctx.scale(1.6, 0.8)
      ctx.beginPath()
      ctx.arc(0, 0, r, 0, 2 * Math.PI)
      ctx.closePath()
      ctx.restore()
      return r
    },

    marker: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 2
      ctx.moveTo(pos[0], pos[1] - r)
      ctx.lineTo(pos[0], pos[1] + r)
      ctx.moveTo(pos[0] - r, pos[1])
      ctx.lineTo(pos[0] + r, pos[1])
      ctx.closePath()
      return r
    },

    'cross-circle': function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 2
      ctx.moveTo(pos[0], pos[1] - s)
      ctx.lineTo(pos[0], pos[1] + s)
      ctx.moveTo(pos[0] - s, pos[1])
      ctx.lineTo(pos[0] + s, pos[1])
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(pos[0], pos[1])
      ctx.arc(pos[0], pos[1], r, 0, 2 * Math.PI)
      ctx.closePath()
      return r
    },

    'stroke-circle': function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 2
      ctx.moveTo(pos[0], pos[1] - s)
      ctx.lineTo(pos[0], pos[1] + s)
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(pos[0], pos[1])
      ctx.arc(pos[0], pos[1], r, 0, 2 * Math.PI)
      ctx.closePath()
      return r
    },

    crescent: function (ctx: CanvasRenderingContext2D) {
      const s = Math.sqrt(size())
      const r = s / 2
      const ag = age()
      const ph = 0.5 * (1 - Math.cos(ag))
      const e = 1.6 * Math.abs(ph - 0.5) + 0.01
      const dir = ag > Math.PI
      const termdir = Math.abs(ph) > 0.5 ? dir : !dir
      const moonFill = ctx.fillStyle
      const darkFill = ph < 0.157 ? '#669' : '#557'
      ctx.save()
      ctx.fillStyle = darkFill
      ctx.beginPath()
      ctx.moveTo(pos[0], pos[1])
      ctx.arc(pos[0], pos[1], r, 0, 2 * Math.PI)
      ctx.closePath()
      ctx.fill()
      ctx.fillStyle = moonFill
      ctx.beginPath()
      ctx.moveTo(pos[0], pos[1])
      ctx.arc(pos[0], pos[1], r, -Math.PI / 2, Math.PI / 2, dir)
      ctx.scale(e, 1)
      ctx.arc(pos[0] / e, pos[1], r, Math.PI / 2, -Math.PI / 2, termdir)
      ctx.closePath()
      ctx.fill()
      ctx.restore()
      return r
    }
  }

  const canvasSymbol: any = function (ctx: CanvasRenderingContext2D) {
    // @ts-ignore
    drawSymbol[type()](ctx)
  }

  canvasSymbol.type = function (_: any) {
    if (!arguments.length) {
      return type
    }
    type = toFunctor(_)
    return canvasSymbol
  }

  canvasSymbol.size = function (_: any) {
    if (!arguments.length) {
      return size
    }
    size = toFunctor(_)
    return canvasSymbol
  }

  canvasSymbol.age = function (_: any) {
    if (!arguments.length) {
      return age
    }
    age = toFunctor(_)
    return canvasSymbol
  }

  canvasSymbol.text = function (_: any) {
    if (!arguments.length) {
      return text
    }
    text = toFunctor(_)
    return canvasSymbol
  }

  canvasSymbol.position = function (_: any) {
    if (!arguments.length) {
      return
    }
    pos = _
    return canvasSymbol
  }

  return canvasSymbol
}
