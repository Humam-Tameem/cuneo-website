# Humam Tameem · personal site

React site in English and Arabic for Humam Tameem, AI & automation engineer in Baghdad.

- **React 19 + Vite + TypeScript**
- **GSAP** (with `@gsap/react`, ScrollTrigger and SplitText) for the motion: headline lines rise on load, sections fade in on scroll, the project steps line draws as you scroll, demo answers and chart bars animate. Everything respects `prefers-reduced-motion`.
- **ThreeUI** (`@designcodeio/threeui`, component `StructureFlowCollection`): one Three.js background in the home page hero, a slowly turning dome of points drawn as ink on paper. It loads after the text, pauses off screen, stands still with reduced motion, and is skipped when WebGL is unavailable.
- Fonts: IBM Plex Sans, IBM Plex Sans Arabic and IBM Plex Mono, bundled with the site.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static site in dist/
```

## Where things are

| What | File |
|---|---|
| All English text | `src/content/en.ts` |
| All Arabic text | `src/content/ar.ts` |
| Colours, type, layout | `src/styles/global.css` |
| Home page | `src/pages/Home.tsx` |
| Solution pages (documents, support, tenders, data) | `src/pages/SolutionPage.tsx` and `src/components/demos/` |
| Pricing, contact | `src/pages/Pricing.tsx`, `src/pages/Contact.tsx` |
| GSAP motion | `src/motion/` |
| ThreeUI hero background | `src/components/HeroField.tsx` |

Pages use hash links (`#/pricing`, `#/ar/pricing`) so they work on GitHub Pages without server setup. The old page addresses (`tender-analyzer.html`, `ar/pricing.html` and so on) redirect to the new ones.

## Still to fill in

Search the content files for these placeholders:

- `[YOUR PRICE]` and `[CUSTOM QUOTE]` on the pricing page
- `[X WEEKS]` (pilot length) in the pricing questions
- `[YOUR EMAIL]` on the contact page

## How it is published

Every push to the `react` branch runs `.github/workflows/build.yml` on GitHub: it installs the packages, builds the site and pushes the result to the `react-build` branch. To serve it, set **Settings → Pages → Branch** to `react-build` and folder `/ (root)`.
