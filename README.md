# The One Peace - animated, SEO-ready site (plain CSS + Framer Motion)

## Setup
1. Vite + React project. Application code is in `src/`, with `index.html` and static files in `public/`.
2. Install the dependencies declared in `package.json` with `npm install`. Tailwind is not used; `react-icons` and `lucide-react` provide the site's icons.
3. Styles are plain CSS files in `src/styles/`.
4. Optimized content images in `src/assets/` use WebP (including `toplogo.webp`, `founder.webp`, and `laptop-og.webp`).
5. Brand icons and the 1200x630 social preview image are in `public/`; `og-image.png` is used when the link is shared.
6. Self-hosted WOFF2 fonts and their OFL licenses are in `public/fonts/`.
7. `.env` -> `VITE_WEB3FORMS=your_access_key`
8. Optional AdSense: add the script from the comment in `AdSlot.jsx` to `index.html`.

## Where to edit
- Text, services, projects, FAQ: `src/lib/content.js`
- SEO title, description, keywords: `index.html` (+ `src/lib/seo.js`)
- Styles: `src/styles/<component>.css`
