// Home-page preloader settings.
//
// PRELOADER picks which preloader the home page shows (first visit per tab):
//   "logo"   → the Algon "A" outline draws itself in white on #050508, then
//              the whole screen slides up to reveal the site
//   "loader" → the original short loader, then a crossfade into the site
//   "video"  → the intro video (with Skip), then a crossfade into the site
export const PRELOADER = "logo"

// Kept for the "video" / "loader" code paths: true only when the video plays.
export const PRELOADER_VIDEO = PRELOADER === "video"

// Intro video files, one per device. The breakpoint is shared by the <video>
// sources and the <link rel="preload"> tags so only one file is ever fetched.
export const INTRO_VIDEO = {
  mobile: "/algon-intro-black-mb.mp4",
  desktop: "/algon-intro-black.mp4",
  mobileQuery: "(max-width: 768px)",
  desktopQuery: "(min-width: 769px)",
}

// How long the loader shows when PRELOADER is "loader" (ms).
export const LOADER_ONLY_MS = 500

// The reveal after the "video" / "loader" preloaders: the overlay crossfades
// out over the already-rendered site while the hero content eases in.
// Ease-out curve: starts quickly, settles softly.
export const REVEAL_MS = 1400
export const REVEAL_EASE = "cubic-bezier(0.16, 1, 0.3, 1)"

// "logo" preloader timing (ms). The outline draws on one smooth curve (gentle
// start, steady glide, long soft finish), then each shape fades in filled
// with its colour; after a short hold the screen slides up as one block.
export const LOGO_DRAW_MS = 2400
export const LOGO_DRAW_EASE = "cubic-bezier(0.65, 0, 0.25, 1)"
export const LOGO_FILL_MS = 800
export const LOGO_FILL_EASE = "cubic-bezier(0.33, 0, 0.2, 1)" // eases in gently, settles softly
export const LOGO_HOLD_MS = 250
export const LOGO_SLIDE_MS = 1100
export const LOGO_SLIDE_EASE = "cubic-bezier(0.76, 0, 0.24, 1)" // slow start, fast middle, soft landing

// sessionStorage key: set after the preloader has been seen in this tab.
export const PRELOADER_SEEN_KEY = "loaded"
