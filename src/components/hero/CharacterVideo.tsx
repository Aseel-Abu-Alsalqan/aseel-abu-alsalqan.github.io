import { motion, useReducedMotion, useTransform, type MotionValue } from 'framer-motion'
import { useEffect, useRef } from 'react'
import {
  ALL_FRAMES,
  CHARACTER,
  INTRO_FRAMES,
  LISTEN_LOOK_FRAMES,
  LISTEN_MS,
  LOOK_FRAMES,
  REMOVE_FRAMES,
  WAVE_IN_FRAMES,
  WAVE_LOOP_FRAMES,
  WAVE_OUT_FRAMES,
  frameSrc,
  type FrameId,
} from '../../models/character'
import type { Mood } from '../../models/types'

interface CharacterVideoProps {
  mood: Mood
  /** normalised, spring-smoothed look direction, -1..1 */
  lookX: MotionValue<number>
}

/**
 * intro   headphones on, she looks right, left and to the front (plays once)
 * listen  headphones on, her head follows the pointer
 * remove  she takes the headphones off and waves hi (plays once)
 * follow  headphones off, her head follows the pointer
 * wave    waving hi on hover / click (after the headphones are off)
 */
type Mode = 'intro' | 'listen' | 'remove' | 'follow' | 'wave'

interface Clip {
  frames: FrameId[]
  start: number
  /** after the clip: loop these frames while the visitor still hovers */
  loop?: FrameId[]
  onEnd: () => void
}

const FRAME_MS = 1000 / CHARACTER.fps
/** cross-fade between clips and head-turn frames */
const BLEND_MS = 240

/**
 * Aseel's animated character, drawn frame by frame on a canvas. On load she wears her headphones,
 * looks around and follows the pointer; when the visitor interacts (or after a few seconds) she takes
 * them off once and waves hi; from then on her head follows the pointer and she waves on hover or click.
 */
export default function CharacterVideo({ mood, lookX }: CharacterVideoProps) {
  const reduce = useReducedMotion()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const images = useRef(new Map<FrameId, HTMLImageElement>())
  const mode = useRef<Mode>(reduce ? 'follow' : 'intro')
  const clip = useRef<Clip | null>(null)
  /** last frame drawn and when the current clip / mode started, for cross-fades */
  const last = useRef<{ frame: FrameId; at: number }>({ frame: INTRO_FRAMES[0], at: 0 })
  const listenTimer = useRef(0)
  const moodRef = useRef(mood)
  moodRef.current = mood

  /** start a clip, cross-fading from whatever is on screen */
  const play = (m: Mode, c: Omit<Clip, 'start'>, delay = 0) => {
    mode.current = m
    clip.current = { ...c, start: performance.now() + delay }
    last.current.at = performance.now()
  }
  const enter = (m: 'listen' | 'follow') => {
    mode.current = m
    clip.current = null
    last.current.at = performance.now()
  }
  const removeHeadphones = () => {
    window.clearTimeout(listenTimer.current)
    if (mode.current === 'listen') play('remove', { frames: REMOVE_FRAMES, onEnd: () => enter('follow') })
  }
  const listen = () => {
    enter('listen')
    listenTimer.current = window.setTimeout(removeHeadphones, LISTEN_MS)
  }

  const tiltY = useTransform(lookX, (v) => v * 4)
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
      Promise.all([...INTRO_FRAMES, ...LISTEN_LOOK_FRAMES].map((id) => loads.get(id))).then(() => {
        if (!cancelled && mode.current === 'intro') play('intro', { frames: INTRO_FRAMES, onEnd: listen }, 500)
      })
    }
    return () => {
      cancelled = true
      window.clearTimeout(listenTimer.current)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // visitor interaction (hover a call-to-action, click her, come back to the hero)
  useEffect(() => {
    if (reduce || (mood !== 'wave' && mood !== 'happy')) return
    if (mode.current === 'listen') removeHeadphones()
    else if (mode.current === 'follow') play('wave', { frames: WAVE_IN_FRAMES, loop: WAVE_LOOP_FRAMES, onEnd: () => enter('follow') })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mood, reduce])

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

    /** head-turn frame for the pointer, blended between the two nearest */
    const look = (frames: FrameId[], alpha: number) => {
      const pos = ((Math.max(-1, Math.min(1, lookX.get())) + 1) / 2) * (frames.length - 1)
      const a = Math.floor(pos)
      const b = Math.min(frames.length - 1, a + 1)
      const t = pos - a
      draw(frames[a], alpha)
      if (t > 0.02) draw(frames[b], alpha * t)
      return frames[t > 0.5 ? b : a]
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
        else if (c.loop) {
          // keep waving while hovered; once the hover ends, lower the hand
          const stillHovering = moodRef.current === 'happy' || moodRef.current === 'wave'
          clip.current = stillHovering
            ? { frames: c.loop, start: now, loop: c.loop, onEnd: c.onEnd }
            : { frames: WAVE_OUT_FRAMES, start: now, onEnd: c.onEnd }
          frame = clip.current.frames[0]
        } else {
          frame = c.frames[c.frames.length - 1]
          clip.current = null
          c.onEnd()
        }
        draw(frame, fade)
      } else if (mode.current === 'listen') {
        frame = look(LISTEN_LOOK_FRAMES, fade)
      } else if (mode.current === 'follow') {
        frame = look(LOOK_FRAMES, fade)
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
