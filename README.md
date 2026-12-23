# Muhamad Bagus Pradita Kalifatullah | Portfolio

Personal portfolio website for Muhamad Bagus Pradita Kalifatullah, a Full-Stack Web Developer based in Yogyakarta, Indonesia.

[Live Site](https://www.baguspradita.web.id/) | [English](https://www.baguspradita.web.id/en/) | [GitHub](https://github.com/baguspradita) | [LinkedIn](https://www.linkedin.com/in/bagus-pradita/) | [Email](mailto:baguspradita050205@gmail.com)

![Muhamad Bagus Pradita Kalifatullah Portfolio Preview](./public/og-cover.png)

## Features

- **Bilingual subpath routing**: Indonesian is served at the root (`/`) as the default locale, and English is served under `/en/`, with synchronized `hreflang` alternates and a persistent language switcher.
- **Static export**: Built with Next.js App Router using `output: "export"` and `trailingSlash: true`, producing plain static assets in `out/` with no runtime server dependency.
- **Project case studies and filter catalog**: Dedicated project detail pages generated statically via `generateStaticParams()`, paired with a client-side catalog (`src/components/ProjectsCatalog.jsx`) that filters published projects by category or technology (`Full-Stack`, `REST API`, `Laravel`, `PHP`, `Flutter`).
- **Experience timeline and certificate modal**: Work, organization, education, and certification timeline with an accessible certificate preview dialog (`src/components/CertificatePreviewButton.jsx`) portaled to `document.body` using `createPortal`, background `inert`, keyboard focus trapping, focus restoration, and `Escape` dismissal.
- **A4 print-to-PDF portfolio builder**: Dedicated print views at `/portfolio-pdf/` and `/en/portfolio-pdf/` styled with `@page` (`size: A4 portrait`) and `@media print` rules for clean browser PDF export.
- **Technical SEO**: Static `sitemap.xml` (`src/app/sitemap.js`), `robots.txt` (`src/app/robots.js`), JSON-LD `Schema.org` site graph (`src/lib/i18n/schema.js`), Open Graph cover image (`public/og-cover.png`), canonical URLs, and bilingual `hreflang` tags.
- **Performance**: Local WebP assets, persistent `(site)` layouts shared across sibling routes, native `IntersectionObserver` reveal transitions (`src/components/ui/ScrollReveal.jsx`), and content/UI dictionaries resolved in Server Components rather than imported into client bundles.
- **Editorial loading indicators and guards**: Pending route transitions via `useLinkStatus` (`src/components/LinkPendingIndicator.jsx`), hairline progress and spinner components, language-switch locking, and clipboard/print cooldown guards.
- **Accessibility and theming**: WCAG AA contrast targets, `>= 44px` mobile touch targets, skip link, keyboard focus rings, light/dark theme toggle via `next-themes`, and `prefers-reduced-motion` support.

## Routes

All routes are statically exported with trailing slashes. Project detail pages are generated for every published project slug defined in `src/lib/default-content.js`.

| Indonesian (Default) | English | Purpose | Indexing |
|---|---|---|---|
| `/` | `/en/` | Home overview (hero, about, skills, featured projects, contact CTA) | Indexed |
| `/projects/` | `/en/projects/` | Full project catalog with category and stack filters | Indexed |
| `/projects/[slug]/` | `/en/projects/[slug]/` | Individual project case study detail page | Indexed |
| `/experience/` | `/en/experience/` | Work history, organizations, education, and certifications | Indexed |
| `/blog/` | `/en/blog/` | Blog posts and peer-reviewed journal publications | Indexed |
| `/blog/[slug]/` | `/en/blog/[slug]/` | Individual blog post or journal publication summary and citation page | Indexed |
| `/contact/` | `/en/contact/` | Direct email copy action and external profile links | Indexed |
| `/portfolio-pdf/` | `/en/portfolio-pdf/` | Printable A4 portfolio view for PDF export | `noindex, nofollow` |

`src/app/robots.js` disallows `/portfolio-pdf/` and `/en/portfolio-pdf/` and points crawlers to `https://www.baguspradita.web.id/sitemap.xml`.

## Tech Stack

| Layer | Technology | Version / Notes |
|---|---|---|
| Framework | Next.js (App Router, static export) | `16.2.9` |
| UI Library | React / React DOM | `19.2.4` |
| Styling | Tailwind CSS / `@tailwindcss/postcss` | `^4` |
| Theming | `next-themes` | `^0.4.6` |
| Icons | `lucide-react` | `^1.17.0` |
| UI Primitives & Utilities | `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge` | `^1.2.5`, `^0.7.1`, `^2.1.1`, `^3.6.0` |
| Typography | `Inter` and `JetBrains Mono` | Loaded via `next/font/google` |
| Linting | ESLint / `eslint-config-next` | `^9` / `16.2.9` |
| Hosting & Edge | Vercel + Cloudflare | Static deployment, DNS, and edge SSL |

## Project Structure

```text
.
├── public/
│   ├── assets/
│   │   ├── bagus.webp
│   │   └── favicon.svg
│   ├── certificates/
│   │   ├── bnsp-operator-komputer-madya.webp
│   │   └── inixindo-ai-prompt-engineering.webp
│   ├── projects/
│   │   ├── perpustakaan-muhi.webp
│   │   ├── restapi-kede.webp
│   │   ├── simagang-sleman.webp
│   │   └── stunting.webp
│   ├── .htaccess
│   ├── apple-touch-icon.png
│   ├── CV_Muhamad_Bagus_Pradita_Kalifatullah.pdf
│   ├── favicon.ico
│   └── og-cover.png
├── scripts/
│   └── normalize-export-segments.mjs
├── src/
│   ├── app/
│   │   ├── (site)/
│   │   │   ├── blog/
│   │   │   │   ├── [slug]/page.js
│   │   │   │   └── page.js
│   │   │   ├── contact/page.js
│   │   │   ├── experience/page.js
│   │   │   ├── projects/
│   │   │   │   ├── [slug]/page.js
│   │   │   │   └── page.js
│   │   │   ├── layout.js
│   │   │   └── page.js
│   │   ├── en/
│   │   │   ├── (site)/
│   │   │   │   ├── blog/
│   │   │   │   │   ├── [slug]/page.js
│   │   │   │   │   └── page.js
│   │   │   │   ├── contact/page.js
│   │   │   │   ├── experience/page.js
│   │   │   │   ├── projects/
│   │   │   │   │   ├── [slug]/page.js
│   │   │   │   │   └── page.js
│   │   │   │   ├── layout.js
│   │   │   │   └── page.js
│   │   │   └── portfolio-pdf/page.js
│   │   ├── portfolio-pdf/page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   ├── robots.js
│   │   └── sitemap.js
│   ├── components/
│   │   ├── pages/
│   │   │   ├── BlogListPageView.jsx
│   │   │   ├── BlogPostPageView.jsx
│   │   │   ├── ContactPageView.jsx
│   │   │   ├── ExperiencePageView.jsx
│   │   │   ├── HomePageView.jsx
│   │   │   ├── PortfolioPdfPageView.jsx
│   │   │   ├── ProjectDetailPageView.jsx
│   │   │   └── ProjectsPageView.jsx
│   │   ├── ui/
│   │   │   ├── badge.jsx
│   │   │   ├── button.jsx
│   │   │   ├── card.jsx
│   │   │   ├── LoadingIndicator.jsx
│   │   │   ├── ScrollReveal.jsx
│   │   │   └── separator.jsx
│   │   ├── About.jsx
│   │   ├── BlogCatalog.jsx
│   │   ├── CertificatePreviewButton.jsx
│   │   ├── CitationCopyButton.jsx
│   │   ├── Contact.jsx
│   │   ├── ExperienceTimeline.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── HomeContactCta.jsx
│   │   ├── JsonLd.jsx
│   │   ├── LanguageToggle.jsx
│   │   ├── LinkPendingIndicator.jsx
│   │   ├── LocaleHtmlLang.jsx
│   │   ├── Navbar.jsx
│   │   ├── PortfolioPrintView.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── ProjectImage.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectsCatalog.jsx
│   │   ├── Skills.jsx
│   │   ├── SkipLink.jsx
│   │   ├── theme-provider.jsx
│   │   └── ThemeToggle.jsx
│   └── lib/
│       ├── i18n/
│       │   ├── chrome-labels.js
│       │   ├── config.js
│       │   ├── content-id.js
│       │   ├── content.js
│       │   ├── metadata.js
│       │   ├── schema.js
│       │   └── ui.js
│       ├── blog.js
│       ├── default-content.js
│       ├── icons.js
│       ├── projects.js
│       └── utils.js
├── DESIGN.md
├── next.config.mjs
├── package.json
└── vercel.json
```

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Local Setup

```bash
git clone https://github.com/baguspradita/portofolio-new.git
cd portofolio-new
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. The GitHub repository can be kept private while still deploying publicly to Vercel.

### Scripts

| Command | Script | Description |
|---|---|---|
| `npm run dev` | `next dev` | Starts the local development server |
| `npm run build` | `next build && node scripts/normalize-export-segments.mjs` | Generates the static export in `out/` and flattens nested `__next.*` RSC segment folders on Windows (no-op on POSIX) |
| `npm run start` | `next start` | Default Next.js start script; for `output: "export"` builds, preview `out/` with a static file server instead |
| `npm run lint` | `eslint` | Runs ESLint across the repository using `eslint.config.mjs` |

## Updating Content

| Content Type | File / Folder | Notes |
|---|---|---|
| Canonical English data | `src/lib/default-content.js` | Profile, focus areas, skills, projects, social links, experiences, education, and certifications |
| Indonesian translations | `src/lib/i18n/content-id.js` | Localized overlay merged onto canonical English data by `src/lib/i18n/content.js` |
| UI labels and SEO metadata | `src/lib/i18n/ui.js`, `src/lib/i18n/chrome-labels.js` | Page metadata, headings, buttons, navigation, skip link, and toggle labels |
| Canonical site URL | `src/lib/i18n/config.js` | Update `SITE_URL` if deploying under a different domain |
| CV PDF | `public/CV_Muhamad_Bagus_Pradita_Kalifatullah.pdf` | Keep the filename in sync with `profile.cv_url` and `vercel.json` |
| Project, certificate, and profile images | `public/projects/`, `public/certificates/`, `public/assets/` | Store optimized WebP assets and reference them from `src/lib/default-content.js` |
| Favicon and app icons | `public/assets/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png` | Configured in `src/app/layout.js` |
| Design system and visual rules | `DESIGN.md` | Color tokens, typography, section rhythm, motion, and accessibility guidance |

## Deployment

- **Vercel**: Connect the repository to Vercel and deploy from the `main` branch. Vercel runs `npm run build` and serves the generated static export from `out/` with automatic deployments on push.
- **Caching headers**: `vercel.json` configures `Cache-Control` headers for immutable `/_next/static/*` bundles (`max-age=31536000, immutable`), static media under `/assets/`, `/projects/`, `/certificates/`, and `/og-cover.png` (`max-age=604800, stale-while-revalidate=86400`), and `/CV_Muhamad_Bagus_Pradita_Kalifatullah.pdf` (`max-age=86400, stale-while-revalidate=604800`).
- **Cloudflare**: When routing the custom domain through Cloudflare, set the SSL/TLS encryption mode to `Full (strict)` and verify the canonical domain matches `SITE_URL` in `src/lib/i18n/config.js`.

## Contact

Live site: [baguspradita.web.id](https://www.baguspradita.web.id/) | GitHub: [@baguspradita](https://github.com/baguspradita) | LinkedIn: [bagus-pradita](https://www.linkedin.com/in/bagus-pradita/) | Email: [baguspradita050205@gmail.com](mailto:baguspradita050205@gmail.com)
