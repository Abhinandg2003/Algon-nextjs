"use client"
import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

// ─────────────────────────────────────────────────────────────────────────
// Desktop sticky overview: text on the LEFT, pinned images on the RIGHT,
// progress squares between them. Used by the home page ("Our services, built
// to deliver") and the Solutions page ("Four tracks, one company").
//   items:   [{ id, title, desc, picsticky }]
//   heading: the section heading (JSX, so it can include <br />)
// ─────────────────────────────────────────────────────────────────────────

// Dotted column between the two columns: 2px dots that scroll with the page
// and fade out at the top and bottom. Scrolling grows a blue line out from
// the centre, up and down equally — the faster the scroll, the longer the
// line. A 10px white square rides one end: the top end while scrolling down,
// the bottom end while scrolling up. Both ease back to the centre when
// scrolling stops.
const DOT_SIZE = 2;               // px — dot size, and the width of the line
const DOT_GAP = 12;               // px from one dot to the next
const DOT_COLOR = "#fcfcf7";
const SQUARE_SIZE = 12;           // px — the white square
const LINE_COLOR = "#265eed";     // brand blue
const LINE_MAX = 180;             // px — longest the line gets
const SPEED_FOR_MAX = 2500;       // px/s of scrolling that gives LINE_MAX
const LINE_EASE = { duration: 0.6, ease: "power3.out" };

export default function StickyOverviewPC({ items, heading }) {
  const sectionRef = useRef();
  const imageColRef = useRef();
  const dotsRef = useRef();
  const lineRef = useRef();
  const squareRef = useRef();
  const imageRefs = useRef([]);
  const textRefs = useRef([]);

  const activateImage = (i, isEnteringFromBelow = false) => {
    const lastIndex = imageRefs.current.length - 1;

    imageRefs.current.forEach((img, j) => {
      if (!img) return;

      if (j === i) {
        if (j === 0) {
          gsap.set(img, { clipPath: "inset(0% 0% 0% 0%)" });
        } else if (j === lastIndex && isEnteringFromBelow) {
          gsap.set(img, { clipPath: "inset(0% 0% 0% 0%)" });
        } else {
          gsap.set(img, { clipPath: "inset(0% 100% 0% 0%)" });
          gsap.to(img, {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.35,
            ease: "power2.out",
          });
        }
      } else {
        if (j === 0 || j === lastIndex) {
          gsap.set(img, { clipPath: "inset(0% 0% 0% 100%)" });
        } else {
          gsap.to(img, {
            clipPath: "inset(0% 0% 0% 100%)",
            duration: 0.35,
            ease: "power2.out",
          });
        }
      }
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      imageRefs.current.forEach((img, i) => {
        gsap.set(img, {
          clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 0% 100%)",
        });
      });
      // Text items rest at 20% opacity; the one in the middle of the screen
      // eases up to full and back down as it enters / leaves.
      const DIM = 0.2;
      textRefs.current.forEach((el) => {
        gsap.set(el, { autoAlpha: DIM, y: 0 });
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: imageColRef.current,
        pinSpacing: false,
      });

      // Dots + speed line. A ticker runs only while the section is on screen:
      // it moves the dots with the scroll position and measures scroll speed
      // each frame (so the line also shrinks back once scrolling stops).
      const motionOK = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
      // Line: centred on the column's middle (yPercent -50), so it grows up
      // and down equally. Square: centred on the middle too, then moved to
      // the line's top or bottom end.
      gsap.set(lineRef.current, { yPercent: -50 });
      gsap.set(squareRef.current, { xPercent: -50, yPercent: -50 });
      const toHeight = gsap.quickTo(lineRef.current, "height", LINE_EASE);
      const toSquareY = gsap.quickTo(squareRef.current, "y", LINE_EASE);
      let lastY = window.scrollY;
      let lastT = performance.now();
      let velocity = 0; // px/s, + = scrolling down
      const tick = () => {
        const y = window.scrollY;
        const t = performance.now();
        const dt = Math.max(t - lastT, 1) / 1000;
        velocity += ((y - lastY) / dt - velocity) * 0.25; // smoothed
        lastY = y;
        lastT = t;
        if (dotsRef.current) dotsRef.current.style.backgroundPositionY = `${-y}px`;
        if (!motionOK) return;
        const len = gsap.utils.clamp(-1, 1, velocity / SPEED_FOR_MAX) * LINE_MAX;
        toHeight(Math.abs(len));
        toSquareY(-len / 2); // scrolling down → top end; up → bottom end
      };
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) {
            lastY = window.scrollY;
            lastT = performance.now();
            gsap.ticker.add(tick);
          } else {
            gsap.ticker.remove(tick);
            toHeight(0);
            toSquareY(0);
          }
        },
      });

      textRefs.current.forEach((el, i) => {
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => activateImage(i, false),
          onEnterBack: () => activateImage(i, true),
          onToggle: (self) =>
            gsap.to(el, {
              autoAlpha: self.isActive ? 1 : DIM,
              duration: 0.6,
              ease: "power2.out",
              overwrite: true,
            }),
        });
      });

      // Runs on ctx.revert(): the ticker isn't tracked by the context
      return () => gsap.ticker.remove(tick);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#050508] hidden md:block"
      data-navbar="light"
    >
      <div className="flex w-full">
        {/* ── LEFT: text column — scrolls normally, determines section height ── */}
        <div className="w-1/2 flex flex-col">
          <div className="px-[7vw] mt-20">
            <h2 className="text-[clamp(40px,9vw,70px)] font-light leading-[1.08] tracking-normal text-white mb-5">
              {heading}
            </h2>
          </div>

          {items.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => (textRefs.current[i] = el)}
              className="min-h-[60vh] flex flex-col justify-center px-[7vw] py-16"
            >
              <h3
                className="text-[clamp(38px,3vw,48px)] font-light leading-[1.08] text-white mb-5"
                style={{ fontFamily: "DisplayFont" }}
              >
                {item.title}
              </h3>

              <p className="text-[clamp(13px,1.5vw,17px)] font-light leading-[1.75] text-white max-w-[42ch] mb-8">
                {item.desc}
              </p>
            </div>
          ))}

          <div className="h-[40vh]" />
        </div>

        {/* ── RIGHT: image column — pinned to viewport top ──
            `relative` so the centred image box sits inside this column. */}
        <div
          ref={imageColRef}
          // No overflow-hidden here: the dotted column sits on this column's left
          // edge, and clipping would cut off the left half of the white square.
          // (The images clip themselves in their own box below.)
          className="relative w-1/2 h-screen flex-shrink-0"
        >
          {/* Dotted column on this column's left edge (= the centre of the
              screen), as tall as the image box (380px, or less on short
              screens). See DOT_* / LINE_* above the component. */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-1/2 -translate-y-1/2 h-[min(calc(100vh-6rem),380px)]"
            style={{ width: DOT_SIZE }}
          >
            {/* DOT_SIZE dots every DOT_GAP px, faded out at the top and bottom */}
            <div
              ref={dotsRef}
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(to bottom, ${DOT_COLOR} ${DOT_SIZE}px, transparent ${DOT_SIZE}px)`,
                backgroundSize: `${DOT_SIZE}px ${DOT_GAP}px`,
                maskImage: "linear-gradient(to bottom, transparent, #000 25%, #000 75%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 25%, #000 75%, transparent)",
              }}
            />
            {/* Blue line over the dots, always centred on the column's middle
                (positioned by GSAP), the same width as the dots */}
            <div
              ref={lineRef}
              className="absolute inset-x-0 top-1/2"
              style={{ height: 0, background: LINE_COLOR }}
            />
            {/* White square, centred on the line; GSAP moves it to the line's
                top end (scrolling down) or bottom end (scrolling up) */}
            <span
              ref={squareRef}
              className="absolute left-1/2 top-1/2 rounded-sm bg-[#fcfcf7]"
              style={{ width: SQUARE_SIZE, height: SQUARE_SIZE }}
            />
          </div>

          <div className="absolute inset-0 flex items-center justify-center p-12">
            <div className="relative w-full h-full max-w-[520px] max-h-[380px] rounded-md overflow-hidden">
              {items.map((item, i) => (
                <img
                  key={item.id}
                  ref={(el) => (imageRefs.current[i] = el)}
                  src={item.picsticky}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ willChange: "clip-path" }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
