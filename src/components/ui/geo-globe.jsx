import { useEffect, useRef, useState } from 'react'

const DEFAULT_LOCATIONS = [
  { id: 'nueva-ecija', label: 'Nueva Ecija, PH', lat: 15.73, lon: 120.93 },
  { id: 'manila', label: 'Manila, PH', lat: 14.6, lon: 120.98 },
  { id: 'singapore', label: 'Singapore', lat: 1.35, lon: 103.82 },
  { id: 'tokyo', label: 'Tokyo', lat: 35.68, lon: 139.69 },
  { id: 'sydney', label: 'Sydney', lat: -33.87, lon: 151.21 },
  { id: 'london', label: 'London', lat: 51.51, lon: -0.13 },
  { id: 'frankfurt', label: 'Frankfurt', lat: 50.11, lon: 8.68 },
  { id: 'nyc', label: 'New York', lat: 40.71, lon: -74.01 },
  { id: 'sf', label: 'San Francisco', lat: 37.77, lon: -122.42 },
  { id: 'sao-paulo', label: 'Sao Paulo', lat: -23.55, lon: -46.63 },
]

// Simplified continent & major island polygons [lon, lat]
const LAND_POLYGONS = [
  // North America
  [[-168,65],[-162,70],[-140,70],[-125,71],[-95,74],[-80,70],[-65,62],[-55,52],[-64,45],[-70,42],[-75,35],[-81,25],[-83,29],[-90,29],[-97,26],[-96,19],[-88,21],[-84,10],[-78,8],[-84,8],[-92,15],[-105,20],[-112,28],[-117,32],[-124,42],[-125,49],[-135,57],[-152,60],[-165,60]],
  // Greenland
  [[-52,60],[-42,60],[-22,70],[-18,78],[-35,83],[-60,81],[-70,76],[-56,68]],
  // South America
  [[-78,9],[-72,11],[-62,10],[-50,1],[-35,-6],[-38,-14],[-40,-22],[-48,-28],[-54,-34],[-64,-41],[-68,-52],[-74,-54],[-74,-43],[-71,-30],[-71,-18],[-78,-12],[-81,-5],[-78,2]],
  // Europe
  [[-9,37],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[8,58],[5,61],[14,68],[28,71],[42,67],[55,65],[55,52],[40,46],[29,41],[24,38],[16,38],[12,44],[6,43],[0,39],[-5,36]],
  // UK & Ireland
  [[-6,50],[1,51],[1,53],[-2,58],[-6,57],[-6,54],[-10,54],[-10,52]],
  // Africa
  [[-17,15],[-16,28],[-6,36],[10,37],[12,33],[25,32],[33,31],[43,12],[51,12],[49,4],[41,-2],[40,-11],[35,-24],[28,-33],[18,-35],[14,-22],[12,-12],[9,4],[3,6],[-8,4],[-14,9]],
  // Madagascar
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-18]],
  // Asia (mainland)
  [[27,41],[36,36],[35,31],[44,13],[59,22],[56,26],[62,25],[68,23],[73,15],[77,8],[81,14],[88,22],[92,21],[98,16],[103,2],[105,9],[109,13],[108,21],[116,23],[121,31],[120,37],[122,40],[126,35],[129,35],[129,41],[136,44],[141,53],[155,60],[170,65],[178,66],[160,70],[125,73],[95,76],[70,73],[58,69],[55,52],[46,45],[40,43],[32,42]],
  // Japan
  [[130,31],[133,34],[137,35],[141,38],[145,44],[141,45],[139,40],[135,36],[130,33]],
  // Philippines
  [[120,18],[122,18],[124,14],[126,9],[126,6],[122,7],[120,13]],
  // Indonesia / Borneo / Sumatra / Java
  [[95,5],[105,-6],[114,-8],[114,-7],[104,1],[98,4]],
  [[109,-3],[117,-3],[119,1],[117,6],[112,2]],
  // Australia
  [[114,-22],[122,-17],[131,-12],[136,-12],[137,-15],[142,-11],[146,-18],[153,-26],[150,-37],[144,-38],[138,-35],[130,-32],[122,-34],[115,-34],[114,-28]],
  // New Zealand
  [[167,-46],[172,-44],[178,-38],[174,-35],[172,-41],[166,-45]],
]

const DEG = Math.PI / 180

function pointInRing(lon, lat, ring) {
  let inside = false
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0], yi = ring[i][1]
    const xj = ring[j][0], yj = ring[j][1]
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi
    if (intersect) inside = !inside
  }
  return inside
}

function isLand(lat, lon) {
  for (let i = 0; i < LAND_POLYGONS.length; i++) {
    if (pointInRing(lon, lat, LAND_POLYGONS[i])) return true
  }
  return false
}

function latLonToVec(lat, lon) {
  const phi = lat * DEG
  const lam = lon * DEG
  const cosPhi = Math.cos(phi)
  return [cosPhi * Math.sin(lam), Math.sin(phi), cosPhi * Math.cos(lam)]
}

function buildLandLattice(count = 2600) {
  const points = []
  const goldenAngle = Math.PI * (3 - Math.sqrt(5))
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2
    const r = Math.sqrt(Math.max(0, 1 - y * y))
    const theta = goldenAngle * i
    const x = Math.cos(theta) * r
    const z = Math.sin(theta) * r
    const lat = Math.asin(y) / DEG
    const lon = Math.atan2(x, z) / DEG
    if (isLand(lat, lon)) {
      points.push([x, y, z, ((i * 17) % 10) / 10])
    }
  }
  return points
}

function rotatePoint(x, y, z, lonDeg, latDeg) {
  const yaw = -lonDeg * DEG
  const pitch = latDeg * DEG
  const cy = Math.cos(yaw)
  const sy = Math.sin(yaw)
  const x1 = x * cy + z * sy
  const z1 = -x * sy + z * cy

  const cp = Math.cos(pitch)
  const sp = Math.sin(pitch)
  const y2 = y * cp - z1 * sp
  const z2 = y * sp + z1 * cp
  return [x1, y2, z2]
}

function slerpVec(a, b, t) {
  const dot = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]))
  const omega = Math.acos(dot)
  if (omega < 1e-4) return a
  const sinOmega = Math.sin(omega)
  const s0 = Math.sin((1 - t) * omega) / sinOmega
  const s1 = Math.sin(t * omega) / sinOmega
  return [a[0] * s0 + b[0] * s1, a[1] * s0 + b[1] * s1, a[2] * s0 + b[2] * s1]
}

function cubicEase(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function GeoGlobe({ locations = DEFAULT_LOCATIONS, className = '' }) {
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const markerRefs = useRef(new Map())
  const chipRef = useRef(null)

  const [selectedId, setSelectedId] = useState(null)
  const [hoverId, setHoverId] = useState(null)
  const [dragging, setDragging] = useState(false)
  const [stats, setStats] = useState({})

  const activeChipId = hoverId ?? selectedId
  const activeChipPlace = locations.find((l) => l.id === activeChipId) || null
  const activeChipStats = (activeChipId && stats[activeChipId]) || { in: 0, out: 0 }

  const stateRef = useRef({
    lon: 112,
    lat: 18,
    targetLon: null,
    targetLat: null,
    velLon: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    lastInteract: 0,
    landDots: buildLandLattice(2800),
    arcs: [],
    ripples: [],
    sparks: [],
    nextArcAt: 0,
    width: 0,
    height: 0,
    selectedId: null,
    chipId: null,
  })

  useEffect(() => {
    stateRef.current.selectedId = selectedId
    if (selectedId) {
      const loc = locations.find((l) => l.id === selectedId)
      if (loc) {
        stateRef.current.targetLon = loc.lon
        stateRef.current.targetLat = Math.max(-35, Math.min(35, loc.lat))
      }
    }
  }, [selectedId, locations])

  useEffect(() => {
    stateRef.current.chipId = activeChipId
  }, [activeChipId])

  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    let rafId = 0
    let lastTime = performance.now()

    const spawnArc = (progress = 0) => {
      const s = stateRef.current
      if (locations.length < 2) return
      const fromIdx = Math.floor(Math.random() * locations.length)
      let toIdx = Math.floor(Math.random() * locations.length)
      if (toIdx === fromIdx) toIdx = (fromIdx + 1) % locations.length
      const from = locations[fromIdx]
      const to = locations[toIdx]
      const v0 = latLonToVec(from.lat, from.lon)
      const v1 = latLonToVec(to.lat, to.lon)
      const dot = Math.max(-1, Math.min(1, v0[0] * v1[0] + v0[1] * v1[1] + v0[2] * v1[2]))
      const angle = Math.acos(dot)
      const duration = 0.8 + (0.9 * angle) / Math.PI
      s.arcs.push({
        from,
        to,
        v0,
        v1,
        angle,
        duration,
        age: progress * duration,
        departed: progress > 0,
        arrived: false,
      })
    }

    // Seed 3 arcs in flight
    spawnArc(0.65)
    spawnArc(0.35)
    spawnArc(0.1)

    const resize = () => {
      const rect = stage.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      stateRef.current.width = rect.width
      stateRef.current.height = rect.height
      canvas.width = Math.max(1, Math.floor(rect.width * dpr))
      canvas.height = Math.max(1, Math.floor(rect.height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    const observer = new ResizeObserver(resize)
    observer.observe(stage)

    const getPalette = () => {
      const styles = getComputedStyle(document.documentElement)
      return {
        ink: styles.getPropertyValue('--ink').trim() || '#0a0a0a',
        surface: styles.getPropertyValue('--surface').trim() || '#ffffff',
        border: styles.getPropertyValue('--border-strong').trim() || '#c4c4c4',
        borderSoft: styles.getPropertyValue('--border').trim() || '#e4e4e4',
        accent: styles.getPropertyValue('--hover-accent').trim() || '#65a30d',
      }
    }

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000)
      lastTime = now
      const s = stateRef.current
      const w = s.width
      const h = s.height
      const cx = w / 2
      const cy = h / 2
      const radius = Math.min(w, h) * 0.38

      // Motion
      if (!s.dragging) {
        if (s.targetLon !== null && s.targetLat !== null) {
          const dLon = ((s.targetLon - s.lon + 540) % 360) - 180
          const dLat = s.targetLat - s.lat
          s.lon += dLon * Math.min(1, dt * 5)
          s.lat += dLat * Math.min(1, dt * 5)
          if (Math.abs(dLon) < 0.25 && Math.abs(dLat) < 0.25) {
            s.targetLon = null
            s.targetLat = null
          }
        } else if (Math.abs(s.velLon) > 0.2) {
          s.lon += s.velLon * dt
          s.velLon *= Math.pow(0.06, dt)
        } else if (!reducedMotion && now - s.lastInteract > 2200) {
          s.lon += 6 * dt
        }
      }

      // Spawn periodic arcs
      if (!reducedMotion && now > s.nextArcAt && s.arcs.length < 6) {
        spawnArc(0)
        s.nextArcAt = now + 900
      }

      const palette = getPalette()
      ctx.clearRect(0, 0, w, h)

      if (radius > 0) {
        // Subtle atmosphere halo
        const atmo = ctx.createRadialGradient(cx, cy, radius * 0.98, cx, cy, radius * 1.1)
        atmo.addColorStop(0, `${palette.accent}18`)
        atmo.addColorStop(1, 'transparent')
        ctx.fillStyle = atmo
        ctx.beginPath()
        ctx.arc(cx, cy, radius * 1.1, 0, Math.PI * 2)
        ctx.fill()

        // Globe disc & hairline limb
        ctx.fillStyle = palette.surface
        ctx.beginPath()
        ctx.arc(cx, cy, radius, 0, Math.PI * 2)
        ctx.fill()

        ctx.strokeStyle = palette.border
        ctx.lineWidth = 1
        ctx.stroke()

        // Hairline coastlines
        ctx.beginPath()
        for (const ring of LAND_POLYGONS) {
          let penDown = false
          for (let i = 0; i <= ring.length; i++) {
            const pt = ring[i % ring.length]
            const v = latLonToVec(pt[1], pt[0])
            const [rx, ry, rz] = rotatePoint(v[0], v[1], v[2], s.lon, s.lat)
            if (rz < 0.02) {
              penDown = false
              continue
            }
            const px = cx + rx * radius
            const py = cy - ry * radius
            if (!penDown) {
              ctx.moveTo(px, py)
              penDown = true
            } else {
              ctx.lineTo(px, py)
            }
          }
        }
        ctx.strokeStyle = palette.borderSoft
        ctx.lineWidth = 0.8
        ctx.stroke()

        // Age ripples
        for (let r = s.ripples.length - 1; r >= 0; r--) {
          const rip = s.ripples[r]
          rip.age += dt
          if (rip.age >= 0.9) s.ripples.splice(r, 1)
        }

        // Dotted land masses
        for (let i = 0; i < s.landDots.length; i++) {
          const [x, y, z, jitter] = s.landDots[i]
          const [rx, ry, rz] = rotatePoint(x, y, z, s.lon, s.lat)
          if (rz < 0.06) continue
          const px = cx + rx * radius
          const py = cy - ry * radius
          let alpha = 0.22 + 0.72 * Math.pow(rz, 0.65)
          let dotR = 1.4
          let lit = false

          for (let r = 0; r < s.ripples.length; r++) {
            const rip = s.ripples[r]
            const cos = x * rip.vec[0] + y * rip.vec[1] + z * rip.vec[2]
            if (cos < 0.88) continue
            const dist = Math.acos(Math.min(1, cos)) * radius
            const t = rip.age / 0.9
            const reach = 42 * (1 - Math.pow(1 - t, 3))
            const band = Math.abs(dist - reach - (jitter - 0.5) * 4)
            if (band < 6) {
              lit = true
              dotR = 1.85
              alpha = Math.min(1, alpha + (1 - t) * 0.7)
            }
          }

          ctx.globalAlpha = alpha
          ctx.fillStyle = lit ? palette.accent : palette.ink
          ctx.beginPath()
          ctx.arc(px, py, dotR, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1

        // Advance & draw dotted arcs
        const statsEvents = []
        for (let i = s.arcs.length - 1; i >= 0; i--) {
          const arc = s.arcs[i]
          arc.age += dt
          if (!arc.departed && arc.age >= 0) {
            arc.departed = true
            statsEvents.push({ id: arc.from.id, type: 'out' })
          }
          if (arc.departed && !arc.arrived && arc.age >= arc.duration) {
            arc.arrived = true
            statsEvents.push({ id: arc.to.id, type: 'in' })
            if (!reducedMotion) {
              s.ripples.push({ vec: arc.v1, age: 0 })
              const [rx, ry, rz] = rotatePoint(arc.v1[0], arc.v1[1], arc.v1[2], s.lon, s.lat)
              if (rz > 0.05) {
                const px = cx + rx * radius
                const py = cy - ry * radius
                const baseAngle = Math.atan2(py - cy, px - cx)
                for (let sp = 0; sp < 10; sp++) {
                  const ang = baseAngle + (Math.random() - 0.5) * 1.5
                  const spd = 45 + Math.random() * 110
                  s.sparks.push({
                    x: px,
                    y: py,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd,
                    age: 0,
                    life: 0.35 + Math.random() * 0.4,
                  })
                }
              }
            }
          }

          const end = arc.duration * 2 + 0.45
          if (arc.age >= end) {
            s.arcs.splice(i, 1)
            continue
          }

          const head = cubicEase(Math.min(1, Math.max(0, arc.age / arc.duration)))
          const tail = cubicEase(
            Math.min(1, Math.max(0, (arc.age - arc.duration - 0.45) / arc.duration))
          )
          if (tail >= 1) continue

          const emphasized =
            s.selectedId === null ||
            arc.from.id === s.selectedId ||
            arc.to.id === s.selectedId
          const arcAlpha = emphasized ? 0.85 : 0.16
          const liftMax = 0.14 + (arc.angle / Math.PI) * 0.34

          const samples = 44
          for (let step = 0; step <= samples; step++) {
            const t = step / samples
            if (t < tail || t > head) continue
            const sv = slerpVec(arc.v0, arc.v1, t)
            const lift = 1 + Math.sin(t * Math.PI) * liftMax
            const [rx, ry, rz] = rotatePoint(
              sv[0] * lift,
              sv[1] * lift,
              sv[2] * lift,
              s.lon,
              s.lat
            )
            if (rz < -0.05 && rx * rx + ry * ry < 0.98) continue
            const px = cx + rx * radius
            const py = cy - ry * radius
            ctx.globalAlpha = arcAlpha * (rz < 0 ? 0.45 : 1)
            ctx.fillStyle = palette.accent
            ctx.beginPath()
            ctx.arc(px, py, 1.4, 0, Math.PI * 2)
            ctx.fill()
          }

          // Packet head
          if (head < 1 && emphasized) {
            const hv = slerpVec(arc.v0, arc.v1, head)
            const lift = 1 + Math.sin(head * Math.PI) * liftMax
            const [rx, ry, rz] = rotatePoint(
              hv[0] * lift,
              hv[1] * lift,
              hv[2] * lift,
              s.lon,
              s.lat
            )
            if (rz > 0) {
              ctx.globalAlpha = 1
              ctx.fillStyle = palette.accent
              ctx.beginPath()
              ctx.arc(cx + rx * radius, cy - ry * radius, 3, 0, Math.PI * 2)
              ctx.fill()
            }
          }
          ctx.globalAlpha = 1
        }

        if (statsEvents.length > 0) {
          setStats((prev) => {
            const next = { ...prev }
            for (const ev of statsEvents) {
              const cur = next[ev.id] || { in: 0, out: 0 }
              next[ev.id] = {
                in: cur.in + (ev.type === 'in' ? 1 : 0),
                out: cur.out + (ev.type === 'out' ? 1 : 0),
              }
            }
            return next
          })
        }

        // Draw sparks
        for (let i = s.sparks.length - 1; i >= 0; i--) {
          const sp = s.sparks[i]
          sp.age += dt
          if (sp.age >= sp.life) {
            s.sparks.splice(i, 1)
            continue
          }
          sp.x += sp.vx * dt
          sp.y += sp.vy * dt
          ctx.globalAlpha = 1 - sp.age / sp.life
          ctx.fillStyle = palette.accent
          ctx.fillRect(sp.x - 1, sp.y - 1, 2.2, 2.2)
        }
        ctx.globalAlpha = 1

        // Position DOM marker buttons & floating chip
        for (const loc of locations) {
          const btn = markerRefs.current.get(loc.id)
          if (!btn) continue
          const v = latLonToVec(loc.lat, loc.lon)
          const [rx, ry, rz] = rotatePoint(v[0], v[1], v[2], s.lon, s.lat)
          const px = cx + rx * radius
          const py = cy - ry * radius
          const visible = rz > 0.12
          btn.style.transform = `translate3d(${(px - 12).toFixed(1)}px, ${(py - 12).toFixed(1)}px, 0)`
          btn.style.opacity = visible ? '1' : '0'
          btn.style.pointerEvents = visible ? 'auto' : 'none'

          if (loc.id === s.chipId && chipRef.current) {
            if (visible) {
              const chipW = chipRef.current.offsetWidth || 140
              const placeLeft = px > cx + 20
              const chipX = placeLeft
                ? Math.max(8, px - chipW - 12)
                : Math.min(w - chipW - 8, px + 12)
              const chipY = Math.max(8, Math.min(h - 36, py - 14))
              chipRef.current.style.transform = `translate3d(${chipX.toFixed(1)}px, ${chipY.toFixed(1)}px, 0)`
              chipRef.current.style.opacity = '1'
            } else {
              chipRef.current.style.opacity = '0'
            }
          }
        }
        if (!s.chipId && chipRef.current) {
          chipRef.current.style.opacity = '0'
        }
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
    }
  }, [locations])

  const handlePointerDown = (event) => {
    const s = stateRef.current
    s.dragging = true
    s.targetLon = null
    s.targetLat = null
    s.lastX = event.clientX
    s.lastY = event.clientY
    s.lastInteract = performance.now()
    setDragging(true)
    event.currentTarget.setPointerCapture?.(event.pointerId)
  }

  const handlePointerMove = (event) => {
    const s = stateRef.current
    if (!s.dragging) return
    const dx = event.clientX - s.lastX
    const dy = event.clientY - s.lastY
    s.lastX = event.clientX
    s.lastY = event.clientY
    s.lon -= dx * 0.45
    s.lat = Math.max(-35, Math.min(35, s.lat + dy * 0.35))
    s.velLon = -dx * 8
    s.lastInteract = performance.now()
  }

  const handlePointerUp = () => {
    stateRef.current.dragging = false
    stateRef.current.lastInteract = performance.now()
    setDragging(false)
  }

  return (
    <div
      ref={stageRef}
      className={`geo-globe-pure ${dragging ? 'is-dragging' : ''} ${className}`.trim()}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      role="group"
      aria-roledescription="globe"
      aria-label="Interactive world globe"
    >
      <canvas ref={canvasRef} className="geo-globe-canvas" aria-hidden="true" />

      <div className="geo-markers-layer">
        {locations.map((loc) => {
          const isSelected = loc.id === selectedId
          return (
            <button
              key={loc.id}
              ref={(el) => {
                if (el) markerRefs.current.set(loc.id, el)
                else markerRefs.current.delete(loc.id)
              }}
              type="button"
              className={`geo-marker ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
              aria-label={loc.label}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() =>
                setSelectedId((prev) => (prev === loc.id ? null : loc.id))
              }
              onPointerEnter={() => setHoverId(loc.id)}
              onPointerLeave={() =>
                setHoverId((prev) => (prev === loc.id ? null : prev))
              }
              onFocus={() => setHoverId(loc.id)}
              onBlur={() => setHoverId((prev) => (prev === loc.id ? null : prev))}
            >
              <span className="geo-marker-ring" aria-hidden="true" />
              <span className="geo-marker-dot" aria-hidden="true" />
            </button>
          )
        })}
      </div>

      <div ref={chipRef} className="geo-chip-float" aria-hidden="true">
        <span className="geo-chip-label">{activeChipPlace?.label ?? ''}</span>
        <span className="geo-chip-sep" />
        <span className="geo-chip-stats">
          In <strong>{activeChipStats.in}</strong> | Out <strong>{activeChipStats.out}</strong>
        </span>
      </div>
    </div>
  )
}
