# Design System Master File — Aayush Chauhan Portfolio

**Project:** Aayush Portfolio (AI/ML & Software Engineering)
**Direction:** Alabaster & Cobalt Light-First Editorial (Apple / Linear / Vercel craft)
**Theme Support:** Light-first default (`#FAFAFA`) with full Dark Mode toggle (`#09090B`)
**Token files:** `tokens.json` (W3C DTCG JSON) · `tokens.css` (CSS custom properties)

---

## Color Palette

### Light Mode (Default)

| Role | Hex | CSS Variable |
|---|---|---|
| Canvas / Background | `#FAFAFA` | `--color-background` |
| Surface / Card | `#FFFFFF` | `--color-card` |
| Muted Surface | `#F4F4F5` | `--color-muted` |
| Primary Ink / Foreground | `#09090B` | `--color-foreground` |
| Secondary Ink | `#52525B` | `--color-muted-foreground` |
| Subtle Ink | `#71717A` | `--color-subtle-foreground` |
| Hairline Border | `#E4E4E7` | `--color-border` |
| Strong Border | `#D4D4D8` | `--color-border-strong` |
| Accent (Cobalt Blue) | `#2563EB` | `--color-accent` |
| Accent Hover | `#1D4ED8` | `--color-accent-hover` |
| Primary CTA | `#09090B` | `--color-primary` |
| On Primary CTA | `#FAFAFA` | `--color-on-primary` |

### Dark Mode

| Role | Hex | CSS Variable |
|---|---|---|
| Canvas / Background | `#09090B` | `--color-background` |
| Surface / Card | `#111114` | `--color-card` |
| Muted Surface | `#18181B` | `--color-muted` |
| Primary Ink / Foreground | `#FAFAFA` | `--color-foreground` |
| Secondary Ink | `#A1A1AA` | `--color-muted-foreground` |
| Subtle Ink | `#71717A` | `--color-subtle-foreground` |
| Hairline Border | `#27272A` | `--color-border` |
| Strong Border | `#3F3F46` | `--color-border-strong` |
| Accent (Luminous Blue) | `#3B82F6` | `--color-accent` |
| Accent Hover | `#60A5FA` | `--color-accent-hover` |
| Primary CTA | `#FAFAFA` | `--color-primary` |
| On Primary CTA | `#09090B` | `--color-on-primary` |

---

## Typography

- **Primary Sans (Headings & Body):** `Plus Jakarta Sans` (400, 500, 600, 700, 800)
- **Technical Monospace (Metrics, Dates, Stack Tags):** `JetBrains Mono` (400, 500, 600) with `tabular-nums`
- **Rules:** Left-aligned editorial hierarchy, negative display tracking (`-0.03em`), line lengths under 75 characters for prose, no arbitrary skill percentages, no all-caps decorative eyebrows.

---

## Motion & Accessibility

- Framer Motion spring and cubic-bezier `[0.16, 1, 0.3, 1]` transitions.
- Full `prefers-reduced-motion` support via `<MotionConfig reducedMotion="user">` and CSS media fallback.
- Visible 2px cobalt focus rings (`:focus-visible`), semantic HTML landmarks, ARIA tabs and dialogs, WCAG AA+ contrast in both light and dark modes.
