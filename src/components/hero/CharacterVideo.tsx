import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'
import {
  ALL_FRAMES,
  CHARACTER,
  INTRO_FRAMES,
  LOOK_PATH,
  REMOVE_FRAMES,
  WAVE_FRAMES,
  frameSrc,
  type FrameId,
} from '../../models/character'

interface CharacterVideoProps {
  /** normalised, spring-smoothed look direction, -1..1 */
  lookX: MotionValue<number>
  /** goes up by one on every click in the hero */
  greet: number
}

/**
 * intro   headphones on, she looks right, left and to the front (plays once)
 * listen  headphones on, her head follows the pointer
 * remove  first click: she takes the headphones off and waves hi (once)
 * wave    later clicks: she waves hi again
 * done    headphones off, resting after saying hi
 */
type Mode = 'intro' | 'listen' | 'remove' | 'wave' | 'done'

interface Clip {
  frames: FrameId[]
  start: number
  onEnd: () => void
}

const FRAME_MS = 1000 / CHARACTER.fps
/** cross-fade between clips */
const BLEND_MS = 240
const LAST_FRAME = REMOVE_FRAMES[REMOVE_FRAMES.length - 1]

/**
 * Aseel's animated character, drawn frame by frame on a canvas. She wears her headphones and her head
 * follows the pointer along the video's own head-turn frames; when the visitor clicks she takes them off
 * (once) and waves hi.
 */
export default function CharacterVideo({ lookX, greet }: CharacterVideoProps) {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const images = useRef(new Map<FrameId, HTMLImageElement>())
  const mode = useRef<Mode>(reduce ? 'listen' : 'intro')
  const clip = useRef<Clip | null>(null)
  /** last frame drawn and when the current clip / mode started, for cross-fades */
  const last = useRef<{ frame: FrameId; at: number }>({ frame: INTRO_FRAMES[0], at: 0 })

  const play = (m: Mode, frames: FrameId[], onEnd: () => void, delay = 0) => {
    mode.current = m
    clip.current = { frames, onEnd, start: performance.now() + delay }
    last.current.at = performance.now()
  }
  const enter = (m: Mode) => {
    mode.current = m
    clip.current = null
    last.current.at = performance.now()
  }

  // the whole figure leans a little toward the pointer
  const tiltY = useTransform(lookX, (v) => v * 3)
  const shadowX = useTransform(lookX, (v) => v * -10)

  // preload every frame; the intro starts once its frames are decoded, so none are skipped
  useEffect(() => {
    let cancelled = false
    const loads = new Map<FrameId, Promise<unknown>>()
    for (const id of ALL_FRAMES) {
      const img = new Image()
      img.decoding = 'async'
      img.src = frameSrc(id)
      images.current.set(id, img)
      loads.set(id, img.decode().catch(() => undefined))
    }
    if (!reduce) {
      Promise.all(INTRO_FRAMES.map((id) => loads.get(id))).then(() => {
        if (!cancelled && mode.current === 'intro') play('intro', INTRO_FRAMES, () => enter('listen'), 500)
      })
    }
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // a click: the first one takes the headphones off and says hi, later ones say hi again
  useEffect(() => {
    if (!greet || reduce) return
    if (mode.current === 'listen' || mode.current === 'intro') play('remove', REMOVE_FRAMES, () => enter('done'))
    else if (mode.current === 'done') play('wave', WAVE_FRAMES, () => enter('done'))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [greet, reduce])

  // draw loop
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(r.width * dpr)
      canvas.height = Math.round(r.height * dpr)
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    const draw = (id: FrameId, alpha = 1) => {
      const img = images.current.get(id)
      if (!img || !img.complete || !img.naturalWidth) return
      ctx.globalAlpha = alpha
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
    }

    /** head-turn frame for the pointer: walk the path, blending only neighbouring video frames */
    const look = (alpha: number) => {
      const x = Math.max(-1, Math.min(1, lookX.get()))
      let i = 0
      while (i < LOOK_PATH.length - 2 && LOOK_PATH[i + 1].x < x) i++
      const a = LOOK_PATH[i]
      const b = LOOK_PATH[i + 1]
      const t = Math.max(0, Math.min(1, (x - a.x) / (b.x - a.x || 1)))
      draw(a.id, alpha)
      if (t > 0.02) draw(b.id, alpha * t)
      return t > 0.5 ? b.id : a.id
    }

    const tick = (now: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const fade = Math.min(1, Math.max(0, (now - last.current.at) / BLEND_MS))
      if (fade < 1) draw(last.current.frame, 1)
      let frame: FrameId
      const c = clip.current

      if (c) {
        const i = Math.max(0, Math.floor((now - c.start) / FRAME_MS))
        if (i < c.frames.length) frame = c.frames[i]
        else {
          frame = c.frames[c.frames.length - 1]
          clip.current = null
          c.onEnd()
        }
        draw(frame, fade)
      } else if (mode.current === 'listen') {
        frame = look(fade)
      } else if (mode.current === 'done') {
        frame = LAST_FRAME
        draw(frame, fade)
      } else {
        frame = INTRO_FRAMES[0]
        draw(frame)
      }

      if (fade >= 1) last.current.frame = frame
      ctx.globalAlpha = 1
      canvas.dataset.state = mode.current
      canvas.dataset.frame = frame
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
    }
  }, [lookX])

  return (
    <div className="relative h-full w-full select-none" style={{ perspective: 1200 }} aria-hidden="true">
      {/* desk */}
      <div className="absolute inset-x-[2%] bottom-[-2.5%] h-[5.5%] rounded-[10px] bg-gradient-to-b from-[#f6f3f1] to-[#ebe6e3] shadow-[0_18px_30px_-18px_rgba(60,30,50,.35)]" />
      <motion.div
        style={{ x: shadowX }}
        className="absolute inset-x-[14%] bottom-[-1%] h-[5%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(60,30,50,.14),transparent)]"
      />
      <motion.div className="absolute inset-0" style={{ rotateY: tiltY }}>
        <canvas ref={canvasRef} data-character="" className="absolute inset-0 h-full w-full" />
      </motion.div>
    </div>
  )
}
