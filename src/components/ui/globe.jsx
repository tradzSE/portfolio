import createGlobe from 'cobe'
import { useEffect, useRef, useState } from 'react'

const MARKERS = [
  { location: [14.5995, 120.9842], size: 0.05 }, // Manila, PH
  { location: [15.7367, 120.9301], size: 0.04 }, // Nueva Ecija, PH
  { location: [19.076, 72.8777], size: 0.04 },
  { location: [23.8103, 90.4125], size: 0.035 },
  { location: [30.0444, 31.2357], size: 0.04 },
  { location: [39.9042, 116.4074], size: 0.045 },
  { location: [-23.5505, -46.6333], size: 0.045 },
  { location: [19.4326, -99.1332], size: 0.045 },
  { location: [40.7128, -74.006], size: 0.05 },
  { location: [34.6937, 135.5022], size: 0.04 },
  { location: [41.0082, 28.9784], size: 0.04 },
]

export function Globe({ className = '' }) {
  const canvasRef = useRef(null)
  const phiRef = useRef(1.9)
  const thetaRef = useRef(0.25)
  const dragRef = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    vx: 0,
    vy: 0,
  })
  const [webglError, setWebglError] = useState(false)
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 960px)').matches,
  )
  const [isDark, setIsDark] = useState(
    () => document.documentElement.getAttribute('data-theme') === 'dark',
  )

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 960px)')
    const onChange = (e) => setIsMobile(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.getAttribute('data-theme') === 'dark')
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (isMobile) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined

    let width = canvas.offsetWidth || 400
    let globe = null
    let frameId = 0

    const onResize = () => {
      if (canvasRef.current) {
        width = canvasRef.current.offsetWidth || 400
      }
    }

    window.addEventListener('resize', onResize)
    onResize()

    try {
      const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches

      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: width * 2,
        height: width * 2,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark: isDark ? 1 : 0,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: isDark ? 6 : 1.4,
        baseColor: isDark ? [0.18, 0.18, 0.18] : [0.96, 0.96, 0.96],
        markerColor: isDark ? [0.98, 0.98, 0.98] : [0.06, 0.06, 0.06],
        glowColor: isDark ? [0.15, 0.15, 0.15] : [0.92, 0.92, 0.92],
        markers: MARKERS,
      })

      const tick = () => {
        const drag = dragRef.current
        if (!drag.active) {
          phiRef.current += drag.vx + (reducedMotion ? 0 : 0.0045)
          thetaRef.current = Math.max(
            -0.8,
            Math.min(0.8, thetaRef.current + drag.vy),
          )
          drag.vx *= 0.92
          drag.vy *= 0.92
        }

        globe.update({
          phi: phiRef.current,
          theta: thetaRef.current,
          width: width * 2,
          height: width * 2,
        })

        frameId = window.requestAnimationFrame(tick)
      }

      frameId = window.requestAnimationFrame(tick)

      const fadeTimer = window.setTimeout(() => {
        if (canvasRef.current) {
          canvasRef.current.style.opacity = '1'
        }
      }, 40)

      return () => {
        window.cancelAnimationFrame(frameId)
        window.clearTimeout(fadeTimer)
        window.removeEventListener('resize', onResize)
        if (globe) globe.destroy()
      }
    } catch {
      setWebglError(true)
      window.removeEventListener('resize', onResize)
      return undefined
    }
  }, [isDark, isMobile])

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId)
    dragRef.current.active = true
    dragRef.current.lastX = e.clientX
    dragRef.current.lastY = e.clientY
    dragRef.current.vx = 0
    dragRef.current.vy = 0
    if (canvasRef.current) {
      canvasRef.current.style.cursor = 'grabbing'
    }
  }

  const handlePointerMove = (e) => {
    const drag = dragRef.current
    if (!drag.active) return
    const dx = e.clientX - drag.lastX
    const dy = e.clientY - drag.lastY
    drag.lastX = e.clientX
    drag.lastY = e.clientY

    const dPhi = dx * 0.0075
    const dTheta = dy * 0.0055
    phiRef.current += dPhi
    thetaRef.current = Math.max(-0.8, Math.min(0.8, thetaRef.current + dTheta))
    drag.vx = dPhi
    drag.vy = dTheta
  }

  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
    dragRef.current.active = false
    if (canvasRef.current) {
      canvasRef.current.style.cursor = 'grab'
    }
  }

  if (isMobile) return null

  if (webglError) {
    return (
      <div className={`cobe-globe-wrap cobe-globe-fallback ${className}`}>
        <span>Interactive WebGL globe unavailable.</span>
      </div>
    )
  }

  return (
    <div
      className={`cobe-globe-wrap ${className}`}
      role="img"
      aria-label="Interactive 3D dotted globe. Drag to rotate."
    >
      <canvas
        ref={canvasRef}
        className="cobe-globe-canvas"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      />
    </div>
  )
}
