import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Eye, EyeOff, Move } from 'lucide-react'
import { MascotSVG, type MascotState } from './MascotSVG'
import { pickLine, type DialogueKey } from '../../data/dialogue'
import { useLocale } from '../../i18n'
import type { WorldId } from '../../data/worlds'

interface Point {
  x: number
  y: number
}

const DOCK_MARGIN = 20
const REACTION_STATES: MascotState[] = ['laugh', 'celebrate', 'think', 'point']

const worldDialogue: Record<WorldId, DialogueKey> = {
  about: 'about',
  skills: 'skills',
  projects: 'projects',
  experience: 'experience',
  education: 'education',
  contact: 'contact',
}

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

export function MascotLayer({ activeWorld }: { activeWorld: WorldId }) {
  const { t, dir } = useLocale()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    return window.localStorage.getItem('omar-mascot') !== 'hidden'
  })
  const [size, setSize] = useState({ w: 132, h: 212 })
  const [pos, setPos] = useState<Point>({ x: 0, y: 0 })
  const [placed, setPlaced] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [tilt, setTilt] = useState(0)
  const [state, setState] = useState<MascotState>('idle')
  const [line, setLine] = useState('')
  const [lineVisible, setLineVisible] = useState(false)
  const [moving, setMoving] = useState(false)
  const [announcement, setAnnouncement] = useState('')

  const dragRef = useRef<{ px: number; py: number; ox: number; oy: number; moved: boolean } | null>(null)
  const lastDock = useRef<Point>({ x: 0, y: 0 })
  const recentLines = useRef<string[]>([])
  const stateTimer = useRef<number | null>(null)
  const lineTimer = useRef<number | null>(null)
  const lastInteraction = useRef<number>(Date.now())
  const lastIdleGag = useRef<number>(0)
  const draggingRef = useRef(false)

  const docks = useMemo<Point[]>(() => {
    if (typeof window === 'undefined') return []
    const vw = window.innerWidth
    const vh = window.innerHeight
    const rtl = dir === 'rtl'
    const near = rtl ? DOCK_MARGIN : vw - size.w - DOCK_MARGIN
    const far = rtl ? vw - size.w - DOCK_MARGIN : DOCK_MARGIN
    const bottom = vh - size.h - DOCK_MARGIN
    if (vw < 640) {
      return [
        { x: near, y: bottom },
        { x: far, y: bottom },
      ]
    }
    return [
      { x: near, y: bottom },
      { x: near, y: Math.max(96, vh * 0.42) },
      { x: far, y: bottom },
    ]
  }, [size.w, size.h, dir])

  const clamp = useCallback(
    (point: Point): Point => {
      const vw = window.innerWidth
      const vh = window.innerHeight
      return {
        x: Math.min(Math.max(point.x, 4), vw - size.w - 4),
        y: Math.min(Math.max(point.y, 72), vh - size.h - 4),
      }
    },
    [size.w, size.h],
  )

  useEffect(() => {
    const measure = () => {
      const w = window.innerWidth
      const nextSize = w < 640 ? { w: 96, h: 154 } : { w: 132, h: 212 }
      setSize(nextSize)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  useEffect(() => {
    if (docks.length === 0 || draggingRef.current) return
    const dock = docks[0]
    setPos(dock)
    lastDock.current = dock
    setPlaced(true)
  }, [docks])

  useEffect(() => {
    if (!placed) return
    const onResize = () => {
      setPos((current) => clamp(current))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [clamp, placed])

  useEffect(() => {
    window.localStorage.setItem('omar-mascot', visible ? 'shown' : 'hidden')
  }, [visible])

  const say = useCallback((key: DialogueKey) => {
    const next = pickLine(key, recentLines.current)
    recentLines.current = [...recentLines.current, next].slice(-4)
    setLine(next)
    setLineVisible(true)
    if (lineTimer.current) window.clearTimeout(lineTimer.current)
    lineTimer.current = window.setTimeout(() => setLineVisible(false), 5200)
  }, [])

  const flash = useCallback((next: MascotState, duration = 1900) => {
    if (stateTimer.current) window.clearTimeout(stateTimer.current)
    setState(next)
    stateTimer.current = window.setTimeout(() => setState('idle'), duration)
  }, [])

  const firstWorld = useRef(true)
  useEffect(() => {
    if (firstWorld.current) {
      firstWorld.current = false
      window.setTimeout(() => say('welcome'), 1400)
      return
    }
    say(worldDialogue[activeWorld])
  }, [activeWorld, say])

  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.hidden || draggingRef.current) return
      const now = Date.now()
      if (now - lastInteraction.current < 45000) return
      if (now - lastIdleGag.current < 60000) return
      lastIdleGag.current = now
      const roll = Math.random()
      const gag: MascotState = roll > 0.62 ? 'sleep' : roll > 0.3 ? 'peek' : 'laptop'
      flash(gag, 5200)
      say(gag === 'sleep' ? 'sleep' : gag === 'peek' ? 'peek' : 'laptop')
    }, 12000)
    return () => window.clearInterval(interval)
  }, [flash, say])

  useEffect(
    () => () => {
      if (stateTimer.current) window.clearTimeout(stateTimer.current)
      if (lineTimer.current) window.clearTimeout(lineTimer.current)
    },
    [],
  )

  const settleToNearestDock = useCallback(() => {
    if (docks.length === 0) return
    const nearest = docks.reduce((best, dock) => {
      const bestDistance = (best.x - pos.x) ** 2 + (best.y - pos.y) ** 2
      const dockDistance = (dock.x - pos.x) ** 2 + (dock.y - pos.y) ** 2
      return dockDistance < bestDistance ? dock : best
    }, docks[0])
    lastDock.current = nearest
    setPos(nearest)
  }, [docks, pos.x, pos.y])

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    event.preventDefault()
    ;(event.target as HTMLElement).setPointerCapture?.(event.pointerId)
    dragRef.current = { px: event.clientX, py: event.clientY, ox: pos.x, oy: pos.y, moved: false }
    draggingRef.current = true
    setDragging(true)
    setState('dragged')
    setTilt(0)
    lastInteraction.current = Date.now()
    say('grab')
  }

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag) return
    const dx = event.clientX - drag.px
    const dy = event.clientY - drag.py
    if (Math.abs(dx) + Math.abs(dy) > 6) drag.moved = true
    setPos(clamp({ x: drag.ox + dx, y: drag.oy + dy }))
    setTilt(Math.max(-14, Math.min(14, dx * 0.05)))
  }

  const endDrag = () => {
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    draggingRef.current = false
    setDragging(false)
    setTilt(0)
    if (!drag.moved) {
      setState('idle')
      lastInteraction.current = Date.now()
      onActivate()
      return
    }
    settleToNearestDock()
    setState('idle')
    lastInteraction.current = Date.now()
    say('release')
    setAnnouncement(t.ui.mascotLabel)
  }

  const onActivate = () => {
    lastInteraction.current = Date.now()
    const next = REACTION_STATES[Math.floor(Math.random() * REACTION_STATES.length)]
    flash(next, 1800)
    say(next === 'celebrate' ? 'celebrate' : 'click')
  }

  const moveToNextDock = () => {
    if (docks.length === 0) return
    const currentIndex = docks.findIndex((dock) => dock.x === pos.x && dock.y === pos.y)
    const next = docks[(currentIndex + 1) % docks.length]
    lastDock.current = next
    setPos(next)
    setState('walk')
    window.setTimeout(() => setState('idle'), 1400)
    setAnnouncement(t.ui.moveNextDock)
    lastInteraction.current = Date.now()
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const step = 40
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (moving) {
        setMoving(false)
        settleToNearestDock()
        setAnnouncement(t.ui.mascotLabel)
      } else {
        setMoving(true)
        setAnnouncement(t.ui.dragHint)
      }
      return
    }
    if (event.key === 'Escape') {
      setMoving(false)
      setPos(lastDock.current)
      setAnnouncement(t.ui.mascotLabel)
      return
    }
    if (!moving) return
    const moves: Record<string, Point> = {
      ArrowLeft: { x: -step, y: 0 },
      ArrowRight: { x: step, y: 0 },
      ArrowUp: { x: 0, y: -step },
      ArrowDown: { x: 0, y: step },
    }
    const delta = moves[event.key]
    if (!delta) return
    event.preventDefault()
    setPos((current) => clamp({ x: current.x + delta.x, y: current.y + delta.y }))
  }

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="fixed bottom-4 end-4 z-40 flex h-11 items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/90 px-4 text-xs font-semibold text-white shadow-lg backdrop-blur"
      >
        <Eye size={16} aria-hidden="true" />
        {t.ui.mascotToggleShow}
      </button>
    )
  }

  const bubbleSide = pos.x + size.w / 2 > (typeof window !== 'undefined' ? window.innerWidth / 2 : 0)
  const reduced = prefersReducedMotion()

  return (
    <div className="pointer-events-none fixed inset-0 z-40" aria-live="polite" aria-atomic="true">
      <span className="sr-only">{announcement}</span>
      <div
        className="pointer-events-auto absolute left-0 top-0"
        style={{
          width: size.w,
          height: size.h,
          transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
          transition: dragging || !placed || reduced ? 'none' : 'transform 340ms cubic-bezier(.22,1,.36,1)',
        }}
      >
        {lineVisible && line ? (
          <div
            dir="rtl"
            className="bubble absolute bottom-full mb-2 whitespace-normal"
            style={{
              [bubbleSide ? 'right' : 'left']: 0,
              width: 'max-content',
              maxWidth: 230,
            }}
          >
            {line}
          </div>
        ) : null}

        <div
          role="img"
          aria-label={t.ui.mascotLabel}
          tabIndex={0}
          className="grab-handle h-full w-full outline-offset-4"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onDoubleClick={onActivate}
          onKeyDown={onKeyDown}
          style={{
            transform: `rotate(${tilt}deg)`,
            transition: dragging ? 'none' : 'transform 260ms ease-out',
            filter: 'drop-shadow(0 10px 18px rgba(0,0,0,0.18))',
          }}
        >
          <MascotSVG state={state} />
        </div>

        <div className="absolute -top-1 flex gap-1" style={{ [bubbleSide ? 'left' : 'right']: -6 }}>
          <button
            type="button"
            onClick={moveToNextDock}
            title={t.ui.moveNextDock}
            aria-label={t.ui.moveNextDock}
            className="grid h-8 w-8 place-items-center rounded-full border border-black/15 bg-white/85 text-neutral-800 shadow-sm backdrop-blur transition hover:bg-white"
          >
            <Move size={14} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            title={t.ui.mascotToggleHide}
            aria-label={t.ui.mascotToggleHide}
            className="grid h-8 w-8 place-items-center rounded-full border border-black/15 bg-white/85 text-neutral-800 shadow-sm backdrop-blur transition hover:bg-white"
          >
            <EyeOff size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
