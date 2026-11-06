"use client";
import { useEffect, useRef } from "react";
import { LOGO_DRAW_EASE, LOGO_DRAW_MS, LOGO_FILL_EASE, LOGO_FILL_MS, LOGO_HOLD_MS } from "@/config/preloader";

// "logo" preloader (see src/config/preloader.js): the Algon "A" from
// public/algon-a-animation.svg, in two steps:
//   1. draw: each outline traces itself from its start point round to its end
//      (outer A in white, inner teardrop in brand blue), on one smooth curve
//   2. fill: once both lines have joined, each shape fades in filled with its
//      own colour
// Then MainWebsite slides the screen up. (.lp-track is an optional faint copy
// of the full outline underneath; raise its stroke-opacity to show it.)
//
// The shapes are inlined (not an <img>) so they can animate; if the SVG file
// changes, copy its shapes in here. Each has pathLength="1", so
// stroke-dashoffset 1 → 0 draws the whole line. The CSS animations start with
// the server HTML, before React hydrates.

const OUTER = "4.38 1348.68 303.86 1348.68 877.08 304.48 1473.69 1348.68 1789.55 1348.68 1059.57 5 743.72 5 4.38 1348.68";
const INNER = "M980.52,976.72l407.32,695.12-431.71-2.44c-22.87-18.81-142.07-120.56-143.9-278.05-.6-51.89,11.71-95.38,24.39-126.83Z";

// The inner teardrop starts while the outer A is still drawing; both lines
// are complete at LOGO_DRAW_MS, when the fill begins.
const OUTER_MS = Math.round(LOGO_DRAW_MS * 0.8);
const INNER_DELAY_MS = Math.round(LOGO_DRAW_MS * 0.45);
const INNER_MS = LOGO_DRAW_MS - INNER_DELAY_MS;

export default function LogoPreloader({ onDone }) {
  const svgRef = useRef(null);

  // Finish when the last animation (the fill) does. Measured from the running
  // animations rather than from mount, because they may already be part-way
  // (or done) by the time React hydrates.
  useEffect(() => {
    const anims = svgRef.current?.getAnimations?.({ subtree: true }) || [];
    const left = anims.length
      ? Math.max(...anims.map((a) => a.effect.getComputedTiming().endTime - (a.currentTime ?? 0)))
      : LOGO_DRAW_MS + LOGO_FILL_MS;
    const t = setTimeout(onDone, Math.max(0, left) + LOGO_HOLD_MS);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="lp-screen" aria-hidden="true">
      <style>{`
        .lp-screen {
          position: absolute; inset: 0; background: #050508;
          display: flex; align-items: center; justify-content: center;
        }
        .lp-logo { width: clamp(150px, 20vw, 280px); height: auto; overflow: visible; }
        .lp-track { fill: none; stroke: #2581a9; stroke-opacity: 0; stroke-width: 10; stroke-miterlimit: 10; }
        .lp-line {
          stroke-width: 6; stroke-miterlimit: 10;
          stroke-dasharray: 1 1; stroke-dashoffset: 1; fill-opacity: 0;
          animation-name: lp-draw, lp-fill;
          animation-timing-function: ${LOGO_DRAW_EASE}, ${LOGO_FILL_EASE};
          animation-fill-mode: forwards;
        }
        .lp-outer {
          stroke: #ffffff; fill: #ffffff;
          animation-duration: ${OUTER_MS}ms, ${LOGO_FILL_MS}ms;
          animation-delay: 0ms, ${LOGO_DRAW_MS}ms;
        }
        .lp-inner {
          stroke: #298dff; fill: #298dff;
          animation-duration: ${INNER_MS}ms, ${LOGO_FILL_MS}ms;
          animation-delay: ${INNER_DELAY_MS}ms, ${LOGO_DRAW_MS}ms;
        }

        /* Draw: one continuous curve, no pauses. Fill: a soft fade. */
        @keyframes lp-draw {
          from { stroke-dashoffset: 1; }
          to   { stroke-dashoffset: 0; }
        }
        @keyframes lp-fill {
          from { fill-opacity: 0; }
          to   { fill-opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .lp-line { animation: none; stroke-dashoffset: 0; fill-opacity: 1; }
        }
      `}</style>

      <svg ref={svgRef} className="lp-logo" viewBox="0 0 1797.95 1353.73" xmlns="http://www.w3.org/2000/svg">
        <polyline className="lp-track" points={OUTER} />
        <path className="lp-track" d={INNER} transform="translate(-103.04 -323.16)" />
        <polyline className="lp-line lp-outer" points={OUTER} pathLength="1" />
        <path className="lp-line lp-inner" d={INNER} transform="translate(-103.04 -323.16)" pathLength="1" />
      </svg>
    </div>
  );
}
