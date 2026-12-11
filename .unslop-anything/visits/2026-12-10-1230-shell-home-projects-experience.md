# Unslop Visit — Shell, Home, Projects, Experience

- **Date:** 2026-12-10
- **Command:** `treat`
- **Scope:** App shell (`AppShell`, `Sidebar`, `Topbar`, `PlaybackBar`), shared motion/UI (`index.css`, `ScrollReveal`, `StaggerContainer`, `PageWrapper`, `GlassCard`, `TagBadge`, `AlbumCard`, `EqualizerBars`), `HomePage`, `ProjectsPage`, `ExperiencePage`
- **Case:** Heavy

## Before / After Detector Summary
- **Before (in-scope files):** 41 hits (including `focus-removed`, `clickable-div`, `placeholder-label`, `hidden-at-rest`, `reduced-motion`, `transition-all`, `glow-shadow`, `decorative-pulse`, `tracked-caps-label`, `hover-scale`)
- **After (in-scope files):** 10 hits (all intentional Spotify brand elements: circular Play buttons flagged as `icon-tile`, live equalizer bars flagged as `decorative-pulse` and paused on pause / reduced motion, range slider thumbs & timeline node flagged as `status-dot`, and subtle album cover hover tilt in `ProjectsPage.jsx`)
- **Wiring (`record.js --check`):** 7/7 links, 11/11 routes, 10/10 files preserved. 9 replaced handlers accounted for (hover state moved to CSS `:hover`, volume/seek moved to native `<input type="range">`, lightbox moved to accessible `<div role="dialog">` with backdrop `<button>`).

## Self-Check
1. **Cover the logo:** Reads unmistakably as Aayush Chauhan's Spotify-themed engineering portfolio, not a generic SaaS template.
2. **The neighbor test:** Synced-lyrics bio, album-crate project stack with ambient cover-color tinting, and tour-timeline experience with ISG Mars simulation photos distinguish it from standard dark portfolios.
3. **Count the containers:** Removed the 4-card Quick Stats grid, blurred hero orb, and nested `GlassCard` wrappers on Home.
4. **Count the colors:** `#1DB954` green is reserved for Play actions, active tracks, and scroll progress; ambient tints derive from project artwork.
5. **Find the dots:** Timeline milestone dots indicate tour stops alongside dates/locations; repeat-one uses a `1` badge; equalizer bars pair with explicit Play/Pause icons and labels.
6. **Find the task:** Primary Play, Resume, Contact, Projects, and Experience controls remain at the top of Home and in the sidebar, keyboard-focusable with visible green focus rings.
7. **Detector & wiring:** Verified via `detect.js` and `record.js --check`; production build (`npm run build`) succeeded cleanly.
8. **Fresh look:** Verified rendered desktop (1280px) and mobile (375px) screenshots via headless Firefox; fixed initial-paint `AnimatePresence` fade lag, mobile hero height, and above-the-fold lazy-loading on thumbnails.
9. **Not checked:** Runtime FPS/layout-shift profiling (not profiled), 1920px / 768px / 200% zoom screenshots, and out-of-scope pages (`About`, `Research`, `Contact`, `OtherSide`, detail pages).
