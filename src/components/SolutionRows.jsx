"use client"
import Link from "next/link"
import { SOLUTION_ICONS } from "./solutionIcons"

// ─────────────────────────────────────────────────────────────────────────────
// Solution rows: a simple (non-sticky) list of the four solution tracks —
// short heading on the left, short description on the right. Based on the
// sticky wave-video section (DeepDive) on /solutions.
//
// Each row has a small brand-blue square in its top-left corner. Hover a row:
//   1. a brighter background wipes down from the top of the row
//   2. a brand-blue CTA box unclips (top → bottom) in the bottom-right corner
//   3. the description goes from dim to full white
//   4. the row's dotted top and bottom lines fade out
//   5. the square blinks twice (hard on/off, no fade), then grows to
//      SQ_BIG and pushes the heading to the right
//   6. the row's icon blinks in inside it, part by part — some parts blink
//      once, some twice, each on its own delay — until it's fully shown
// Every row is a link, so phones (no hover) can still tap through.
// ─────────────────────────────────────────────────────────────────────────────

const ROWS = [
  {
    title: "Custom software, built to last.",
    desc: "Systems shaped around how your business already works, from internal tools to customer platforms.",
    href: "/product-engineering/product-development",
    icon: 0, // index in SOLUTION_ICONS (public/svg/solutions/1.svg)
  },
  {
    title: "Web and mobile, designed to perform.",
    desc: "Fast websites and apps, from a first MVP to an enterprise platform, built to engage and convert.",
    href: "/product-engineering/web-application-development",
    icon: 1,
  },
  {
    title: "Your dedicated engineering team.",
    desc: "Developers, QA and DevOps who work inside your business and ship alongside you.",
    href: "/product-engineering/managed-engineering-services",
    icon: 2,
  },
  {
    title: "AI that makes products smarter.",
    desc: "Agents, LLMs and automation that take the repetitive work off your team.",
    href: "/ai-development/ai-development-services",
    icon: 3,
  },
]

const CTA_LABEL = "Explore"

// Icon parts: start delay (s, after the square has grown) and whether the part
// blinks once or twice. Cycled through for icons with more parts than this.
const PART_DELAYS = [0, 0.12, 0.05, 0.2, 0.08, 0.16, 0.03, 0.22, 0.1, 0.18, 0.06, 0.14, 0.24]
const blinksTwice = (i) => (i * 7) % 3 === 0

function RowIcon({ icon }) {
  const { viewBox, parts } = SOLUTION_ICONS[icon]
  return (
    <svg viewBox={viewBox} className="sr-icon" aria-hidden="true">
      {parts.map((p, i) => (
        <path
          key={i}
          d={p.d}
          fill="currentColor"
          fillRule={p.evenodd ? "evenodd" : undefined}
          clipRule={p.evenodd ? "evenodd" : undefined}
          className={`sr-part ${blinksTwice(i) ? "sr-part--twice" : "sr-part--once"}`}
          style={{ "--sr-part-delay": `${PART_DELAYS[i % PART_DELAYS.length]}s` }}
        />
      ))}
    </svg>
  )
}

export default function SolutionRows({ rows = ROWS }) {
  return (
    <section data-navbar="light" className="sr-section">
      <style>{`
        .sr-section { background: #050508; color: #fff; padding: 120px 7vw; }
        .sr-list { list-style: none; margin: 0; padding: 0; }

        /* Dotted dividers, drawn as 2px dots repeating every --sr-dot-step
           (CSS "dotted" borders can't space their dots out). Every row has a
           top line (::before), the last one a bottom line too (::after), so
           the lines between rows are shared. */
        .sr-row {
          --sr-dot: 2px;
          --sr-dot-step: 12px; /* dot + gap — raise for more space between dots */
          --sr-dot-color: rgba(255, 255, 255, 0.22);
          --sr-ease: cubic-bezier(0.16, 1, 0.3, 1);
          --sr-pad-top: 25px; /* top padding of the text (the square ignores it) */
          --sr-sq: 20px; /* square at rest */
          --sr-sq-big: 100px; /* square on hover */
          --sr-gap: 22px; /* square → heading */
          --sr-blink: 0.36s; /* the two blinks; the grow starts after this */
          --sr-grow: 0.6s;
          position: relative;
        }
        .sr-row::before,
        .sr-row:last-child::after {
          content: ""; position: absolute; left: 0; right: 0; height: var(--sr-dot);
          background-image: linear-gradient(to right, var(--sr-dot-color) var(--sr-dot), transparent var(--sr-dot));
          background-size: var(--sr-dot-step) var(--sr-dot);
          background-repeat: repeat-x;
          pointer-events: none; z-index: 1;
          transition: opacity 0.5s var(--sr-ease);
        }
        .sr-row::before { top: 0; }
        .sr-row:last-child::after { bottom: 0; }
        /* Hover: hide this row's top and bottom lines (its bottom line is the
           next row's top, or its own on the last row) */
        .sr-row:hover::before,
        .sr-row:hover + .sr-row::before,
        .sr-row:last-child:hover::after { opacity: 0; }

        /* Content starts at the top (not centred), so it lines up with the square */
        .sr-link {
          position: relative; display: grid; grid-template-columns: 1fr 1fr;
          gap: 5vw; align-items: start;
          padding: var(--sr-pad-top) 0 26px;
          min-height: calc(var(--sr-sq-big) + 76px); /* room for the grown square */
          color: inherit; text-decoration: none; overflow: hidden;
        }

        /* Brighter background wiping down from the top */
        .sr-link::before {
          content: ""; position: absolute; inset: 0;
          background: rgba(255, 255, 255, 0.05);
          transform: scaleY(0); transform-origin: top;
          transition: transform 0.7s var(--sr-ease);
        }
        .sr-row:hover .sr-link::before { transform: scaleY(1); }

        /* Square: in the row's very top-left corner (ignores the padding).
           Hover → blink twice (step-end = no fade), then grow. Leaving
           shrinks it straight back. */
        .sr-sq {
          position: absolute; left: 0; top: 0;
          width: var(--sr-sq); height: var(--sr-sq);
          background: #265eed; color: #fff;
          display: flex; align-items: center; justify-content: center;
          transition: width var(--sr-grow) var(--sr-ease), height var(--sr-grow) var(--sr-ease);
        }
        .sr-row:hover .sr-sq {
          width: var(--sr-sq-big); height: var(--sr-sq-big);
          animation: sr-blink var(--sr-blink) step-end;
          transition-delay: var(--sr-blink);
        }
        @keyframes sr-blink {
          0% { opacity: 1; } 25% { opacity: 0; } 50% { opacity: 1; } 75% { opacity: 0; } 100% { opacity: 1; }
        }

        /* Icon inside the square; its parts stay hidden until the square has grown */
        .sr-icon { width: 56%; height: 56%; overflow: visible; }
        .sr-part { opacity: 0; }
        .sr-row:hover .sr-part {
          animation-timing-function: step-end;
          animation-fill-mode: both;
          animation-delay: calc(var(--sr-blink) + var(--sr-grow) * 0.5 + var(--sr-part-delay));
        }
        .sr-row:hover .sr-part--once { animation-name: sr-part-once; animation-duration: 0.42s; }
        .sr-row:hover .sr-part--twice { animation-name: sr-part-twice; animation-duration: 0.6s; }
        @keyframes sr-part-once {
          0% { opacity: 0; } 30% { opacity: 1; } 55% { opacity: 0; } 80%, 100% { opacity: 1; }
        }
        @keyframes sr-part-twice {
          0% { opacity: 0; } 15% { opacity: 1; } 30% { opacity: 0; } 45% { opacity: 1; }
          60% { opacity: 0; } 78%, 100% { opacity: 1; }
        }

        /* Heading starts past the square and is pushed along as it grows */
        .sr-title {
          position: relative; margin: 0; padding-left: calc(var(--sr-sq) + var(--sr-gap));
          font-size: clamp(24px, 2.4vw, 38px); font-weight: 300;
          line-height: 1.1; letter-spacing: -0.02em;
          transition: transform var(--sr-grow) var(--sr-ease);
        }
        .sr-row:hover .sr-title {
          transform: translateX(calc(var(--sr-sq-big) - var(--sr-sq)));
          transition-delay: var(--sr-blink);
        }

        .sr-desc {
          position: relative; margin: 0 0 56px; max-width: 46ch; /* bottom margin: room for the CTA below it */
          font-size: clamp(17px, 1.35vw, 21px); font-weight: 300; line-height: 1.6;
          color: rgba(255, 255, 255, 0.5);
          transition: color 0.5s var(--sr-ease);
        }
        .sr-row:hover .sr-desc { color: #fff; }

        /* CTA box along the bottom of the second column (same width; starts
           after the 5vw column gap), text on the left, unclipping top → bottom */
        .sr-cta {
          position: absolute; left: calc(50% + 2.5vw); right: 0; bottom: 0;
          display: flex; align-items: center; justify-content: flex-start; gap: 10px;
          padding: 14px 24px; background: #265eed; color: #fff;
          font-size: 17px; font-weight: 500;
          clip-path: inset(0 0 100% 0);
          transition: clip-path 0.6s var(--sr-ease);
        }
        .sr-cta-text { opacity: 0; transform: translateY(-6px); transition: opacity 0.4s ease-out, transform 0.5s var(--sr-ease); }
        .sr-row:hover .sr-cta { clip-path: inset(0 0 0 0); }
        .sr-row:hover .sr-cta-text { opacity: 1; transform: none; transition-delay: 0.15s; }

        .sr-link:focus-visible { outline: 2px solid #265eed; outline-offset: -2px; }

        /* Phones: no hover, so the square is a bit bigger with its icon
           always showing, and everything stacks in one column */
        @media (max-width: 767px) {
          .sr-section { padding: 80px 5vw; }
          .sr-row { --sr-pad-top: 32px; --sr-sq: 44px; --sr-gap: 16px; }
          .sr-link { grid-template-columns: 1fr; gap: 14px; padding-bottom: 32px; min-height: 0; }
          .sr-desc { padding-left: calc(var(--sr-sq) + var(--sr-gap)); margin-bottom: 0; }
          .sr-part { opacity: 1; }
          .sr-cta { display: none; } /* the whole row is the link */
        }
        @media (prefers-reduced-motion: reduce) {
          .sr-row *, .sr-row *::before, .sr-row::before, .sr-row::after { transition: none !important; animation: none !important; }
          .sr-row:hover .sr-part { opacity: 1; }
        }
      `}</style>

      <ul className="sr-list">
        {rows.map((r) => (
          <li key={r.title} className="sr-row">
            <Link href={r.href} className="sr-link">
              <span className="sr-sq" aria-hidden="true">
                <RowIcon icon={r.icon} />
              </span>
              <h3 className="sr-title">{r.title}</h3>
              <p className="sr-desc">{r.desc}</p>
              <span className="sr-cta" aria-hidden="true">
                <span className="sr-cta-text">{CTA_LABEL} →</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
