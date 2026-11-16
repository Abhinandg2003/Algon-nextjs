"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import MuxVideo, { muxPoster } from "../MuxVideo"

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────────────────────────────────────
// About page: minimal text hero + a full-width media band under it.
// ─────────────────────────────────────────────────────────────────────────────

// Media shown in the band. Swap the image for a real About photo; to use a
// video instead, uncomment the <video> in AboutMedia and remove the <img>.
const MEDIA_IMAGE = "/images/algon-ai.jpg"
// Band video, streamed from Mux (adaptive quality). The local MP4 is the
// fallback if the stream fails.
const MEDIA_MUX = {
  desktop: "kHjPa01z6CA4yPlw9pzSm6EqFKH8qDXfSHwTqBFVs538", // Mux: "about"
  mobile: "wzWeOePhL8hK6fpHZewXCfXPiuTSbUzqJUCkT5EOGZk", // Mux: "about-mobile"
}
// Local files (before Mux). The WebM is no longer used.
const MEDIA_VIDEO = { webm: "/videos/aboutwebm.webm", mp4: "/videos/aboutwebm.mp4" }

// Band animation settings
const START_INSET = { mobile: 5, desktop: 5 } // % trimmed off each side at the start (90vw / 80vw wide)
const ZOOM = 1.2 // media scale at the start and again at the end
const OVERLAY_MAX = 0.6 // black overlay opacity at the end

// Hero word that swaps with an image
const SWAP_IMAGE = "/images/thoughtful.webp"
const SWAP_MS = 2500 // time each state stays before switching
const SWAP_IMG_H = "0.86em" // image height (the square on hover is this wide too)
const SWAP_IMG_W = "1.9em" // image width while looping
const SWAP_EASE = "cubic-bezier(0.65, 0, 0.35, 1)"

// A word in the heading that turns into an image every SWAP_MS, then back.
// Hovering shows the same image as a square of the same height.
// The width animates, so the rest of the line slides to make room and stays
// centred. The word stays in the DOM, so the heading still reads correctly.
function SwapWord({ word }) {
  const wordRef = useRef(null)
  const [wordW, setWordW] = useState(null) // px, measured from the word
  const [phase, setPhase] = useState("word") // "word" | "image"
  const [hovered, setHovered] = useState(false)
  const [motion, setMotion] = useState(false)

  // Measure the word (and again when the font size changes with the screen)
  useEffect(() => {
    const el = wordRef.current
    const measure = () => setWordW(el.offsetWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const update = () => setMotion(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Loop: word ⇄ image. Paused while hovered.
  useEffect(() => {
    if (!motion || hovered) return
    const t = setTimeout(() => setPhase((p) => (p === "word" ? "image" : "word")), SWAP_MS)
    return () => clearTimeout(t)
  }, [phase, hovered, motion])

  const mode = hovered ? "square" : phase
  const width = mode === "word" ? (wordW ?? "auto") : mode === "image" ? SWAP_IMG_W : SWAP_IMG_H
  const showImage = mode !== "word"
  const ease = `0.9s ${SWAP_EASE}`

  return (
    <span
      className="relative inline-block"
      style={{ width, transition: wordW ? `width ${ease}` : "none" }}
      // Mouse only: a tap on phones would otherwise leave it stuck as a square
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return
        setHovered(false)
        setPhase("image") // back to the wide image, then the loop carries on
      }}
    >
      {/* In the flow, so the line keeps the word's baseline */}
      <span
        ref={wordRef}
        className="relative left-1/2 inline-block -translate-x-1/2 whitespace-nowrap"
        style={{ opacity: showImage ? 0 : 1, transition: `opacity 0.5s ${SWAP_EASE} ${showImage ? "0s" : "0.3s"}` }}
      >
        {word}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-1/2 overflow-hidden rounded-[0.1em]"
        style={{
          height: SWAP_IMG_H,
          opacity: showImage ? 1 : 0,
          transform: `translateY(-50%) scale(${showImage ? 1 : 0.92})`,
          transition: `opacity 0.5s ${SWAP_EASE} ${showImage ? "0.25s" : "0s"}, transform ${ease}`,
        }}
      >
        <img src={SWAP_IMAGE} alt="" draggable={false} className="h-full w-full object-cover" />
      </span>
    </span>
  )
}

// Hero word that twists into the next word, letter by letter. Each letter is a
// box rolling up 90°: the old letter tips up and away while the new one comes
// up from underneath, each letter a little after the one before, so mid-turn
// the word reads like a band twisting along its length.
// All words must have the same number of letters (one box per letter).
const FLIP_WORDS = ["thoughtful", "purposeful", "meaningful"]
const FLIP_HOLD_MS = 2600 // time each word stays before twisting
const FLIP_MS = 900 // one letter's turn
const FLIP_STAGGER_MS = 65 // delay between neighbouring letters
const FLIP_EASE = "cubic-bezier(0.65, 0, 0.35, 1)"
const FLIP_DEPTH = "0.54em" // half the line height: the box's depth
const FLIP_PERSPECTIVE = "2.6em" // smaller = stronger warp
const FLIP_SLOT_EXTRA = "0.15em" // spare room in the word's fixed slot, beyond the widest word

function FlipWord({ words = FLIP_WORDS }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [snap, setSnap] = useState(false) // one frame with no transitions while the faces swap
  const [widths, setWidths] = useState(null) // px per letter, per word
  const [motion, setMotion] = useState(false)
  const len = words[0].length

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: no-preference)")
    const update = () => setMotion(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Each letter's width in the heading's font (again when the size changes or
  // the web font loads), so every slot can ease to the next letter's width
  useEffect(() => {
    const el = ref.current
    const ctx = document.createElement("canvas").getContext("2d")
    const measure = () => {
      const cs = getComputedStyle(el)
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      const spacing = parseFloat(cs.letterSpacing) || 0
      setWidths(words.map((w) => [...w].map((c) => ctx.measureText(c).width + spacing)))
    }
    measure()
    document.fonts?.ready.then(measure)
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [words])

  // hold → twist → swap faces (no transition) → hold …
  useEffect(() => {
    if (!motion) return
    const t = flipping
      ? setTimeout(() => {
          setSnap(true)
          setFlipping(false)
          setIndex((i) => (i + 1) % words.length)
        }, FLIP_MS + FLIP_STAGGER_MS * (len - 1))
      : setTimeout(() => setFlipping(true), FLIP_HOLD_MS)
    return () => clearTimeout(t)
  }, [flipping, motion, words.length, len])

  useEffect(() => {
    if (!snap) return
    let r = requestAnimationFrame(() => (r = requestAnimationFrame(() => setSnap(false))))
    return () => cancelAnimationFrame(r)
  }, [snap])

  const next = (index + 1) % words.length
  const cur = words[index]
  // Fixed slot as wide as the widest word (+ a little): the word twists and
  // changes width inside it, centred, so the words around it never move
  const slot = widths ? Math.max(...widths.map((w) => w.reduce((a, b) => a + b, 0))) : null

  return (
    <span
      ref={ref}
      className="relative inline-block whitespace-nowrap text-center"
      style={{ width: slot ? `calc(${slot}px + ${FLIP_SLOT_EXTRA})` : undefined }}
    >
      {/* The heading's real text stays the first word; the letters below are
          drawn with CSS (data-ch), so crawlers and screen readers never see
          a jumble of every word's letters */}
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true">
        {[...cur].map((ch, i) => {
          const t = snap ? "none" : `${FLIP_MS}ms ${FLIP_EASE} ${i * FLIP_STAGGER_MS}ms`
          return (
            <span
              key={i}
              className="ab-flip-slot"
              data-ch={ch}
              style={{
                width: widths ? widths[flipping ? next : index][i] : undefined,
                transition: snap ? "none" : `width ${t}`,
                perspective: FLIP_PERSPECTIVE,
              }}
            >
              <span
                className="ab-flip-box"
                style={{
                  transform: `translateZ(-${FLIP_DEPTH}) rotateX(${flipping ? 90 : 0}deg)`,
                  transition: snap ? "none" : `transform ${t}`,
                }}
              >
                <span className="ab-flip-face" data-ch={ch} style={{ transform: `translateZ(${FLIP_DEPTH})` }} />
                <span
                  className="ab-flip-face"
                  data-ch={words[next][i]}
                  style={{ transform: `rotateX(-90deg) translateZ(${FLIP_DEPTH})` }}
                />
              </span>
            </span>
          )
        })}
      </span>
    </span>
  )
}

// Full-screen video hero (100vh × 100vw): the "about" video from Mux, a dark
// overlay for readability, and the heading + two CTAs centred at the bottom.
// "Our journey" smooth-scrolls (SmoothAnchors) to the Story timeline, which
// carries id="our-journey" in AboutPage.
// Replaces AboutHeroMinimal + AboutMedia (both kept below, unused).
export function AboutHeroVideo() {
  const videoRef = useRef(null)
  // null until mounted, so nothing downloads before we know which version to use
  const [isMobile, setIsMobile] = useState(null)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Muted from code too: React leaves `muted` out of the server HTML, and the
  // browser would block autoplay without it. MuxVideo starts playback itself.
  useEffect(() => {
    const v = videoRef.current
    if (v) v.muted = true
  }, [])

  const id = isMobile === null ? null : isMobile ? MEDIA_MUX.mobile : MEDIA_MUX.desktop

  return (
    <section data-navbar="light" className="relative h-[100svh] w-full overflow-hidden bg-[#050508] text-white">
      <MuxVideo
        ref={videoRef}
        playbackId={id}
        fallbackSrc={MEDIA_VIDEO.mp4}
        poster={id ? muxPoster(id) : undefined}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
      />

      {/* Overlay: an even tint, plus a gradient that's darkest behind the text */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[#050508]/35" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,5,8,0.9)_0%,rgba(5,5,8,0.55)_35%,rgba(5,5,8,0)_70%)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(to_bottom,rgba(5,5,8,0.6),transparent)]" />

      {/* Heading + CTAs, centred at the bottom */}
      <div className="ab-hero-rise relative z-10 flex h-full flex-col items-center justify-end px-[5vw] pb-[7svh] text-start md:text-center md:pb-[7vh]">
        <h1 className="max-w-[1240px] text-[clamp(28px,3.9vw,60px)] font-extralight leading-[1.08] tracking-[-0.02em]">
          {/* Phones: "thoughtful" gets its own line, so its width change never re-wraps the text */}
          We build
           <FlipWord />
          <br className="md:hidden" /> systems, <br className="hidden md:block" /> refining every detail for people who use them.
        </h1>
        <div className="mt-10 flex md:flex-wrap flex-col md:items-center justify-start w-full items-start md:flex-row  md:justify-center gap-3 z-999">
          <a
            href="#our-journey"
            className="rounded-full border border-white bg-white px-7 z-999 py-3 text-[15px] font-medium text-[#050508] transition-colors duration-[400ms] ease-out hover:bg-transparent hover:text-white"
          >
            Our journey
          </a>
          <Link
            href="/services"
            className="rounded-full border border-white bg-transparent px-7 py-3 text-[15px] font-medium text-white transition-colors duration-[400ms] ease-out hover:bg-white hover:text-[#050508]"
          >
            Our services
          </Link>
        </div>
      </div>

      <style>{`
        @keyframes ab-hero-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        .ab-hero-rise > * { animation: ab-hero-rise 1s cubic-bezier(0.16, 1, 0.3, 1) both; }
        .ab-hero-rise > *:nth-child(2) { animation-delay: 0.15s; }
        @media (prefers-reduced-motion: reduce) { .ab-hero-rise > * { animation: none; } }
        /* FlipWord: kept out of the <h1> so its text stays just the heading */
        .ab-flip-slot { position: relative; display: inline-block; text-align: center; }
        .ab-flip-slot::after { content: attr(data-ch); visibility: hidden; } /* keeps the baseline and height */
        .ab-flip-box { position: absolute; inset: 0; transform-style: preserve-3d; }
        .ab-flip-face { position: absolute; inset: 0; backface-visibility: hidden; }
        .ab-flip-face::before { content: attr(data-ch); }
      `}</style>
    </section>
  )
}

export function AboutHeroMinimal() {
  return (
    // Short hero: top padding clears the fixed navbar (72px).
    // Two columns on md+ in a 5-column grid: eyebrow 1, text 4. Phones: stacked.
    <section data-navbar="light" className="relative bg-[#050508] pb-14 h-[55vh] pt-[120px] text-white md:pb-20 md:pt-[140px]">
      <div className="mx-auto grid w-full max-w-[90vw] gap-4 md:max-w-[80vw]  md:gap-10">
        {/* <p className="text-[18px]  text-white md:col-span-1 md:pt-3">About Algon</p> */}
        <div className="md:col-span-4">
          <h1 className=" text-[clamp(40px,4.4vw,60px)] font-extralight text-center leading-[1.05] tracking-[-0.02em]">
            {/* Phones: "thoughtful" gets its own line, so its width change never re-wraps the text */}
            We build
            <br className="md:hidden" /> <SwapWord word="thoughtful" />
            <br className="md:hidden" /> systems, <br /> refining every detail for people who use them.
          </h1>
          {/* <p className="mt-6 max-w-[76ch] font-light text-[clamp(15px,1.2vw,18px)] leading-[1.7] text-white">
            Founded in 2023 in Kochi, India, Algon builds hospital systems, AI automation and dedicated
            engineering teams for clients in the USA, India and the UAE.
          </p> */}
        </div>
      </div>
    </section>
  )
}

// Scroll-driven band:
//   entering → container opens from 80vw (90vw on phones) to full width and
//              the media settles from 120% to 100%; exactly full width / 100%
//              when the band's centre reaches the centre of the screen.
//   leaving  → the media zooms back to 120% and a black overlay fades in to 60%.
export function AboutMedia() {
  const wrapRef = useRef(null)
  const frameRef = useRef(null)
  const mediaRef = useRef(null)
  const overlayRef = useRef(null)
  // null until mounted, so nothing downloads before we know which version to use
  const [isMobile, setIsMobile] = useState(null)

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const update = () => setIsMobile(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  // Make sure it's muted from code (see the note on the video below);
  // MuxVideo starts playback itself once the stream is ready.
  useEffect(() => {
    const v = mediaRef.current
    if (v) v.muted = true
  }, [])

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add(
      {
        isMobile: "(max-width: 767px)",
        motion: "(prefers-reduced-motion: no-preference)",
      },
      ({ conditions }) => {
        if (!conditions.motion) return
        const inset = conditions.isMobile ? START_INSET.mobile : START_INSET.desktop

        // In: until the band's centre meets the screen's centre.
        // clamp(): the band already peeks in under the short hero on load, so
        // "top bottom" would sit above the top of the page and the band would
        // load half-opened. Clamping starts the animation at scroll 0 instead,
        // so the band really starts at START_INSET.
        const enter = gsap.timeline({
          scrollTrigger: { trigger: wrapRef.current, start: "clamp(top bottom)", end: "center center", scrub: 0.6 },
        })
        enter
          .fromTo(frameRef.current, { clipPath: `inset(0% ${inset}% 0% ${inset}%)` }, { clipPath: "inset(0% 0% 0% 0%)", ease: "power2.out" }, 0)
          .fromTo(mediaRef.current, { scale: ZOOM }, { scale: 1, ease: "power2.out" }, 0)

        // Out: from the centre until the band has left the top of the screen
        const leave = gsap.timeline({
          scrollTrigger: { trigger: wrapRef.current, start: "center center", end: "bottom top", scrub: 0.6 },
        })
        leave
          .fromTo(mediaRef.current, { scale: 1 }, { scale: ZOOM, ease: "power1.in", immediateRender: false }, 0)
          .fromTo(overlayRef.current, { opacity: 0 }, { opacity: OVERLAY_MAX, ease: "power1.in" }, 0)
      },
    )
    return () => mm.revert()
  }, [])

  return (
    <section ref={wrapRef} data-navbar="light" className="relative bg-[#050508]">
      <div ref={frameRef} className="relative h-[70vh] w-full overflow-hidden md:h-screen" style={{ willChange: "clip-path" }}>
        {/* Autoplay needs muted + playsInline (iOS); the effect above also
            starts it from code, because React leaves `muted` out of the
            server HTML and the browser would block the native autoplay. */}
        <MuxVideo
          ref={mediaRef}
          playbackId={isMobile === null ? null : isMobile ? MEDIA_MUX.mobile : MEDIA_MUX.desktop}
          fallbackSrc={MEDIA_VIDEO.mp4}
          poster={isMobile === null ? undefined : muxPoster(isMobile ? MEDIA_MUX.mobile : MEDIA_MUX.desktop)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: "transform" }}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          aria-hidden="true"
        />
        {/* Local version (before Mux):
        <video
          ref={mediaRef}
          poster={MEDIA_IMAGE}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: "transform" }}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        >
          <source src={MEDIA_VIDEO.webm} type="video/webm" />
          <source src={MEDIA_VIDEO.mp4} type="video/mp4" />
        </video>
        */}
        {/* Video version: uncomment, and remove the <img> above (keep ref={mediaRef}).
        <video
          ref={mediaRef}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ willChange: "transform" }}
          src={MEDIA_VIDEO}
          poster={MEDIA_IMAGE}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        */}
        <div ref={overlayRef} className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: 0 }} aria-hidden="true" />
      </div>
    </section>
  )
}
