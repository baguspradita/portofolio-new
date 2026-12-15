# Design Direction

## Identity

- **Name:** Muhamad Bagus Pradita Kalifatullah (`bagusprdta`)
- **Role:** Backend & Frontend Developer (6th-semester Informatics student)
- **Voice:** Calm, factual, editorial and technical-documentation style. Bilingual Indonesian (default at `/`) and English (`/en/`) throughout all UI copy and metadata.
- **Dial:** ENERGY 1 / RHYTHM 2 / MOTION 1

## Color Palette

Neutral base surfaces paired with a single deliberate indigo-blue accent (`--primary`). Neutral ink and surfaces carry content hierarchy, while `--primary` is reserved for primary calls to action, keyboard focus indicators (`--ring`), editorial section labels, project index markers (`01` to `04`), skill category icons, the hero spec rail border, and key status confirmation.

| Token | Light Mode | Dark Mode | Purpose |
|---|---|---|---|
| `--background` | `oklch(1 0 0)` | `oklch(0.145 0 0)` | Primary page canvas |
| `--foreground` | `oklch(0.145 0 0)` | `oklch(0.985 0 0)` | Primary body and heading text |
| `--card` | `oklch(1 0 0)` | `oklch(0.205 0.006 264)` | Elevated form and project surfaces |
| `--muted` | `oklch(0.97 0.001 264)` | `oklch(0.269 0.015 264)` | Subtle alternating section surface (`bg-muted/30`) |
| `--muted-foreground` | `oklch(0.45 0.015 264)` | `oklch(0.70 0.015 264)` | Secondary text and metadata (WCAG AA >= 4.5:1) |
| `--border` | `oklch(0.922 0.004 264)` | `oklch(0.309 0.015 264)` | `1px` hairline structural dividers |
| `--primary` | `oklch(0.488 0.207 264.376)` | `oklch(0.637 0.187 264.376)` | Single accent for primary CTA and focus rings |
| `--primary-foreground` | `oklch(0.985 0.002 264)` | `oklch(0.145 0.02 264)` | Text on primary CTA buttons |

Light and dark themes are both supported via `next-themes` because the portfolio targets engineering peers and hiring reviewers who inspect work across both environments.

## Typography

- **Sans (`Inter`, `--font-inter`):** Selected for neutral, high-legibility editorial prose and clean heading hierarchy across mobile and desktop viewports.
- **Monospace (`JetBrains Mono`, `--font-jetbrains`):** Restricted strictly to technical stack badges, hero spec labels, structural section labels, and quiet project index markers. Avoids decorative terminal blocks and wide-tracked uppercase headers.

## Identity Motif & Section Rhythm (RHYTHM 2)

- **Motif:** Crisp `1px` hairline borders (`border-border`, `divide-y`, `border-t`), structured asymmetric splits, a Hero spec rail (`border-l-2 border-primary/60` on desktop), and `--primary` section labels and project index markers (`01` to `04`) establish visual rhythm without uniform boxed mosaics. Cards stay flat (`shadow-none`) so layout lines carry structure without floating elevation noise.
- **Section Progression:**
  1. **Hero:** Content-sized spacing (`pt-28 pb-20 md:pt-36 md:pb-28`) with an asymmetric `8:4` desktop split (`lg:grid-cols-12`) pairing a single focal headline, role subtitle, and two specific CTAs (`View Projects`, `Get in Touch`) on the left with a concise editorial spec rail (`Status`, `Focus`, `Core Stack`) anchored by `--primary` on the right.
  2. **About:** Asymmetric `3:2` split pairing two prose bio paragraphs with a hairline-divided focus list (`divide-y divide-border border-y border-border`).
  3. **Skills (`Technologies & Tools`):** Open 3-column index (`grid md:grid-cols-3 gap-8`) anchored by top hairline borders (`border-t border-border pt-6`) and `--primary` category icons instead of boxed cards.
  4. **Projects (`Selected Projects`):** Balanced `2x2` grid (`grid md:grid-cols-2 gap-6`) presenting 4 concrete projects with numbered mono index labels (`01` to `04`), project type tags, `hover:border-primary/50` border feedback, up to 6 core stack tags per card, and repository/demo links.
  5. **Contact (`Get in Touch`):** Asymmetric `5:7` desktop split (`lg:grid-cols-12`) pairing the heading, subheading, and availability status on the left with a channel card (`bg-card border-border`, no form) on the right featuring a Direct Email panel (`mailto:` link and button + Copy action with live feedback) and external profile links.
  6. **Footer:** Compact single-row bar with handle and copyright separated by a hairline rule.

## Motion & Accessibility (MOTION 1)

- **Motion:** Subtle vertical reveal (`y: 12`, `0.35s`, `easeOut`) and quiet hover/active color transitions only. `ScrollReveal` checks `useReducedMotion()` and renders a plain `<div>` when reduced motion is preferred.
- **Controls & Targets:** Native `<button>` and `<a href>` semantics, `cursor: pointer` on enabled controls, `cursor: not-allowed` on disabled controls, `>= 44px` mobile touch targets, `2px` offset focus rings, and `Escape` dismissal for the mobile navigation drawer.
