'use client'

import * as React from 'react'
import { ARKANSAS_H, ARKANSAS_PATH, ARKANSAS_W, FAYETTEVILLE } from '@/lib/arkansas'

/**
 * Crag Hero: a painted Ozark valley before sunrise, with a traveler and a
 * lantern on Hawksbill Crag. Adapted from the "Cloud Ledge Hero" component.
 *
 * The big italic word sits between the two painted layers: the valley is
 * behind it, the crag and the traveler are in front of it. On scroll the
 * whole scene closes down into the outline of Arkansas, with Fayetteville
 * marked. Under prefers-reduced-motion nothing is pinned or animated and the
 * Arkansas scene is a plain section below the hero.
 */

export interface CragHeroProps {
  eyebrow: string
  /** Each word takes its own line on phones. */
  words: string[]
  /** Hero blurb and buttons. */
  children: React.ReactNode
  /** Copy that sits beside the finished Arkansas outline. */
  reveal: React.ReactNode
}

/** The paintings are 3:2. These points are fractions of the painting. */
const ASPECT = 1.5
const TRAVELER_X = 0.545
const LANTERN = { x: 0.559, y: 0.567 }
/** The art overhangs the stage so drift and parallax never open an edge. */
const BLEED = 28
/** Centre of the state in its own box; well inside the border on every side. */
const CORE = { x: 470, y: 425 }

const INK = [239, 231, 216]
const WARM = [255, 200, 134]

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))
const smooth = (v: number, a = 0, b = 1) => {
  const t = clamp((v - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

interface Layout {
  w: number
  h: number
  art: { x: number; y: number; w: number; h: number }
  /** Final state outline: top-left corner and scale. */
  state: { x: number; y: number; s: number }
  /** Outline on top, copy below it, instead of side by side. */
  stacked: boolean
}

function computeLayout(w: number, h: number): Layout {
  const ah = Math.max(h + 2 * BLEED, (w + 2 * BLEED) / ASPECT)
  const aw = ah * ASPECT
  const phone = w < 760
  const ax = clamp((phone ? 0.64 : TRAVELER_X) * w - TRAVELER_X * aw, w + BLEED - aw, -BLEED)
  const ay = clamp(0.54 * h - 0.5 * ah, h + BLEED - ah, -BLEED)

  const ratio = ARKANSAS_W / ARKANSAS_H
  // short, wide screens (a phone on its side) keep the two-column layout
  const stacked = w < 760 && h > w
  const sw = stacked ? Math.min(0.88 * w, 0.42 * h * ratio, Math.max(130, h - 84 - 28 - 290) * ratio) : Math.min(0.5 * w, 0.76 * (h - 64) * ratio)
  const s = sw / ARKANSAS_W
  const cx = stacked ? w / 2 : 0.69 * w
  // stacked: outline plus about 270px of copy, sitting a little above centre
  const top = Math.max(84, 64 + (h - 64 - sw / ratio - 270) * 0.4)
  const cy = stacked ? top + sw / ratio / 2 : 64 + (h - 64) / 2
  return {
    w,
    h,
    art: { x: ax, y: ay, w: aw, h: ah },
    state: { x: cx - sw / 2, y: cy - sw / ratio / 2, s },
    stacked,
  }
}

function Scene({ words, eyebrow, letters }: { words: string[]; eyebrow: string; letters: React.MutableRefObject<(HTMLSpanElement | null)[]> }) {
  let n = 0
  return (
    <>
      <div className="crag-layer" data-layer="sky" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet="/crag/valley-1536.webp" />
          <img className="crag-drift" src="/crag/valley-2496.webp" alt="" draggable={false} fetchPriority="high" />
        </picture>
      </div>
      <div className="crag-mist" aria-hidden="true">
        <i />
        <i />
      </div>
      <div className="crag-shade" aria-hidden="true" />

      <div className="crag-words" data-layer="word">
        <p className="crag-eyebrow">{eyebrow}</p>
        <h1 className="crag-title" aria-label={words.join(' ')}>
          {words.map((word) => (
            <span key={word} className="crag-word" aria-hidden="true">
              {Array.from(word).map((ch) => {
                const i = n++
                return (
                  <span key={i} className="crag-ch" style={{ animationDelay: `${0.25 + i * 0.045}s` }}>
                    <span
                      ref={(el) => {
                        letters.current[i] = el
                      }}
                    >
                      {ch}
                    </span>
                  </span>
                )
              })}
            </span>
          ))}
        </h1>
      </div>

      <div className="crag-layer" data-layer="land">
        <picture>
          <source media="(max-width: 767px)" srcSet="/crag/crag-1536.webp" />
          <img
            src="/crag/crag-2496.webp"
            alt="Painting of a traveler with a backpack and a lit lantern standing on Hawksbill Crag, looking out over a foggy Ozark valley before sunrise"
            draggable={false}
            fetchPriority="high"
          />
        </picture>
        <span className="crag-glow" aria-hidden="true" style={{ left: `${LANTERN.x * 100}%`, top: `${LANTERN.y * 100}%` }} />
      </div>
      <div className="crag-vignette" aria-hidden="true" />
    </>
  )
}

export default function CragHero({ eyebrow, words, children, reveal }: CragHeroProps) {
  const wrap = React.useRef<HTMLElement>(null)
  const stage = React.useRef<HTMLDivElement>(null)
  const scene = React.useRef<HTMLDivElement>(null)
  const copy = React.useRef<HTMLDivElement>(null)
  const panel = React.useRef<HTMLDivElement>(null)
  const overlay = React.useRef<SVGSVGElement>(null)
  const hole = React.useRef<SVGPathElement>(null)
  const outline = React.useRef<SVGPathElement>(null)
  const pin = React.useRef<SVGGElement>(null)
  const letters = React.useRef<(HTMLSpanElement | null)[]>([])
  const [still, setStill] = React.useState(false)

  React.useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setStill(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  React.useEffect(() => {
    const root = wrap.current
    const st = stage.current
    const sc = scene.current
    if (!root || !st || !sc) return
    const layers = {
      sky: sc.querySelector<HTMLElement>('[data-layer=sky]')!,
      word: sc.querySelector<HTMLElement>('[data-layer=word]')!,
      land: sc.querySelector<HTMLElement>('[data-layer=land]')!,
    }

    let L = computeLayout(st.clientWidth, st.clientHeight)
    let centres: { x: number; y: number }[] = []
    let em = 1
    let dirty = true

    const measure = () => {
      L = computeLayout(st.clientWidth, st.clientHeight)
      const set = (k: string, v: number) => st.style.setProperty(k, `${v.toFixed(2)}px`)
      set('--ax', L.art.x)
      set('--ay', L.art.y)
      set('--aw', L.art.w)
      set('--ah', L.art.h)
      set('--panel-top', L.state.y + ARKANSAS_H * L.state.s + 28)
      // offset* ignores transforms, so parallax and scroll never feed back
      centres = letters.current.map((el) => {
        const ch = el?.parentElement as HTMLElement | null | undefined
        let x = 0
        let y = 0
        let node: HTMLElement | null = ch ?? null
        while (node && node !== sc) {
          x += node.offsetLeft
          y += node.offsetTop
          node = node.offsetParent as HTMLElement | null
        }
        return ch ? { x: x + ch.offsetWidth / 2, y: y + ch.offsetHeight / 2 } : { x: -1e6, y: 0 }
      })
      em = letters.current[0] ? parseFloat(getComputedStyle(letters.current[0]).fontSize) : 1
      dirty = true
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(st)
    document.fonts?.ready.then(measure)

    if (still) {
      sc.style.transform = ''
      return () => ro.disconnect()
    }

    const p = { x: 0, y: 0, tx: 0, ty: 0, k: 0, tk: 0 }
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = st.getBoundingClientRect()
      p.tx = e.clientX - r.left
      p.ty = e.clientY - r.top
      if (!p.tk && p.k < 0.05) {
        p.x = p.tx
        p.y = p.ty
      }
      p.tk = 1
    }
    const onLeave = () => {
      p.tk = 0
    }
    st.addEventListener('pointermove', onMove)
    st.addEventListener('pointerleave', onLeave)

    /** t: 0 = full-bleed hero, 1 = the finished Arkansas outline. */
    const place = (t: number) => {
      const { w, h, art, state } = L
      const S1 = state.s
      const box = { w: ARKANSAS_W * S1, h: ARKANSAS_H * S1 }
      // final art box: covers the state, traveler near its middle
      const ah = Math.max(box.h * 1.04, (box.w * 1.22) / ASPECT)
      const aw = ah * ASPECT
      const fx = clamp(state.x + box.w * 0.52 - TRAVELER_X * aw, state.x + box.w - aw, state.x)
      const fy = state.y + (box.h - ah) / 2
      const k1 = aw / art.w
      const t1 = { x: fx - k1 * art.x, y: fy - k1 * art.y }

      // a phone already sees little more than the state's width, so the
      // pull-back has to start sooner there for the border to show
      const e = smooth(t, L.stacked ? 0.08 : 0.4, 1)
      const k = Math.pow(k1, e)
      const m = k1 === 1 ? e : (k - 1) / (k1 - 1)
      const tx = t1.x * m
      const ty = t1.y * m
      sc.style.transform = t > 0 ? `translate3d(${tx.toFixed(2)}px,${ty.toFixed(2)}px,0) scale(${k.toFixed(5)})` : ''

      const fade = 1 - smooth(t, 0.02, 0.2)
      layers.word.style.opacity = String(fade)
      if (copy.current) {
        copy.current.style.opacity = String(fade)
        copy.current.style.visibility = fade < 0.02 ? 'hidden' : ''
      }

      if (overlay.current && hole.current && outline.current && pin.current) {
        overlay.current.style.visibility = t > 0 ? 'visible' : 'hidden'
        if (t > 0) {
          // where the state's core sits, in un-scrolled scene coordinates
          const qx = (state.x + CORE.x * S1 - t1.x) / k1
          const qy = (state.y + CORE.y * S1 - t1.y) / k1
          const base = S1 / k1
          // the largest upright box around CORE that stays inside the border
          const cover = Math.max(qx / 350, (w - qx) / 180, qy / 410, (h - qy) / 420) * 1.04
          const z = Math.pow(Math.max(1, cover / base), 1 - smooth(t, 0, 0.58))
          const scale = base * z * k
          const x = qx * k + tx - CORE.x * scale
          const y = qy * k + ty - CORE.y * scale
          const tr = `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(5)})`
          hole.current.setAttribute('transform', tr)
          outline.current.setAttribute('transform', tr)
          outline.current.style.strokeDashoffset = String(1 - smooth(t, 0.5, 0.95))
          const px = x + FAYETTEVILLE.x * scale
          const py = y + FAYETTEVILLE.y * scale
          const ps = smooth(t, 0.8, 0.96)
          pin.current.setAttribute('transform', `translate(${px.toFixed(2)} ${py.toFixed(2)}) scale(${ps.toFixed(3)})`)
        }
      }
      if (panel.current) {
        const v = L.stacked ? smooth(t, 0.84, 0.98) : smooth(t, 0.7, 0.94)
        panel.current.style.opacity = String(v)
        panel.current.style.visibility = v < 0.02 ? 'hidden' : 'visible'
        panel.current.style.transform = `translate3d(0,${((1 - v) * 28).toFixed(1)}px,0)`
      }
    }

    const glow = letters.current.map(() => 0)
    let visible = true
    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting
    })
    io.observe(root)

    let last = -1
    let prev = performance.now()
    const start = prev
    let raf = 0
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(64, now - prev)
      prev = now
      if (!visible) return

      const range = root.offsetHeight - st.clientHeight
      // the last stretch of the pin holds the finished state still
      const t = range > 0 ? clamp(-root.getBoundingClientRect().top / (range * 0.84), 0, 1) : 0
      if (dirty || t !== last) {
        place(t)
        last = t
        dirty = false
      }
      if (t > 0.25) return

      const ease = 1 - Math.pow(0.93, dt / 16.67)
      p.x += (p.tx - p.x) * ease
      p.y += (p.ty - p.y) * ease
      p.k += (p.tk - p.k) * ease
      const nx = ((p.x / L.w) * 2 - 1) * p.k
      const ny = ((p.y / L.h) * 2 - 1) * p.k
      const move = (el: HTMLElement, dx: number, dy: number) => {
        el.style.transform = `translate3d(${(-nx * dx).toFixed(2)}px,${(-ny * dy).toFixed(2)}px,0)`
      }
      move(layers.sky, 6, 4)
      move(layers.word, 11, 6)
      move(layers.land, 20, 10)

      // letters lift and warm near the pointer, or in a slow sweep with no pointer
      let lx = p.x
      let ly = p.y
      let power = p.k
      if (p.k < 0.05) {
        const u = ((now - start - 3200) % 9000) / 3800
        power = u > 0 && u < 1 ? 0.85 * Math.sin(Math.PI * u) : 0
        lx = L.w * (-0.1 + 1.2 * u)
        ly = NaN
      }
      for (let i = 0; i < letters.current.length; i++) {
        const el = letters.current[i]
        const c = centres[i]
        if (!el || !c) continue
        const dx = (c.x - lx) / (em * 0.62)
        const dy = Number.isNaN(ly) ? 0 : (c.y - ly) / (em * 0.9)
        const target = Math.exp(-(dx * dx + dy * dy) * 1.3) * power
        const g = glow[i] + (target - glow[i]) * (1 - Math.pow(0.91, dt / 16.67))
        if (g < 0.003 && glow[i] < 0.003) continue
        glow[i] = g
        const rgb = INK.map((v, j) => Math.round(v + (WARM[j] - v) * g))
        el.style.transform = `translateY(${(-g * 0.06).toFixed(4)}em) rotate(${((dx > 0 ? 1 : -1) * g * 2.6).toFixed(2)}deg)`
        el.style.color = `rgb(${rgb.join(',')})`
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      st.removeEventListener('pointermove', onMove)
      st.removeEventListener('pointerleave', onLeave)
    }
  }, [still])

  return (
    <>
      <section ref={wrap} className={still ? 'crag-root crag-still' : 'crag-root'}>
        <div ref={stage} className="crag-stage">
          <div ref={scene} className="crag-scene">
            <Scene words={words} eyebrow={eyebrow} letters={letters} />
          </div>
          <div ref={copy} className="crag-copy">
            {children}
          </div>
          {!still && (
            <>
              <svg ref={overlay} className="crag-overlay" style={{ visibility: 'hidden' }} aria-hidden="true">
                <path
                  ref={hole}
                  className="crag-hole"
                  fillRule="evenodd"
                  d={`M-20000 -20000H20000V20000H-20000Z${ARKANSAS_PATH}`}
                />
                <path ref={outline} className="crag-outline" d={ARKANSAS_PATH} pathLength={1} />
                <g ref={pin} transform="scale(0)">
                  <circle className="crag-ping" r="11" />
                  <circle r="11" fill="#fff6e6" />
                  <circle r="6.5" fill="#d9822b" />
                </g>
              </svg>
              <div ref={panel} className="crag-panel" style={{ visibility: 'hidden', opacity: 0 }}>
                {reveal}
              </div>
            </>
          )}
        </div>
      </section>
      {still && (
        <section className="crag-flat">
          <ArkansasPicture />
          <div>{reveal}</div>
        </section>
      )}
    </>
  )
}

/** The painting inside the outline of Arkansas, with Fayetteville marked. */
function ArkansasPicture() {
  const w = 1330
  return (
    <svg viewBox={`0 0 ${ARKANSAS_W} ${ARKANSAS_H}`} role="img" aria-label="Map of Arkansas with Fayetteville marked">
      <defs>
        <clipPath id="crag-ar">
          <path d={ARKANSAS_PATH} />
        </clipPath>
      </defs>
      <g clipPath="url(#crag-ar)">
        <image href="/crag/valley-1536.webp" x={-205} y={-11} width={w} height={w / ASPECT} />
        <image href="/crag/crag-1536.webp" x={-205} y={-11} width={w} height={w / ASPECT} />
      </g>
      <circle cx={FAYETTEVILLE.x} cy={FAYETTEVILLE.y} r="20" fill="#fff6e6" />
      <circle cx={FAYETTEVILLE.x} cy={FAYETTEVILLE.y} r="12" fill="#d9822b" />
    </svg>
  )
}
