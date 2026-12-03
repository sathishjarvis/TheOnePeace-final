# The One Peace - animated, SEO-ready site (plain CSS + Framer Motion)

## Setup
1. Vite + React project. Replace `src/`, and copy `index.html` and `public/` to the project root.
2. `npm i framer-motion lucide-react`  (Tailwind and react-icons are NOT needed any more)
3. Delete old `App.css` / `index.css` (the Tailwind import).
4. Optimized image assets in `src/assets/` use WebP (including `toplogo.webp`, `founder.webp`, `favicon.webp`, and `laptop-og.webp`).
5. Brand icons and the 1200x630 social preview image are in `public/`; `og-image.png` is used when the link is shared.
6. `.env` -> `VITE_WEB3FORMS=your_access_key`
7. Optional AdSense: add the script from the comment in `AdSlot.jsx` to `index.html`.

## Where to edit
- Text, services, projects, FAQ: `src/lib/content.js`
- SEO title, description, keywords: `index.html` (+ `src/lib/seo.js`)
- Styles: `src/styles/<component>.css`
