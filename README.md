# STITCHLAB

Single-page marketing site for STITCHLAB — custom machine embroidery on polos,
aprons, and workwear (plus caps, totes, patches, and bulk/team orders).

**Stack:** React + Vite + TypeScript, plain CSS. No backend — the quote form
shows a success state on submit.

## Run

Requires Node.js 18+.

```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # type-check + production build to /dist
npm run preview  # preview the production build
```

## Structure

```
index.html                # fonts + root
src/
  main.tsx                # React entry
  index.css               # design tokens + all styles
  data.ts                 # copy + placeholder image URLs (owner can swap)
  App.tsx                 # all sections
  components/
    Header.tsx            # sticky nav (responsive menu)
    QuoteForm.tsx         # form → success state
    Img.tsx               # image with graceful fallback
public/favicon.svg
```

## Swapping images

All imagery lives in `src/data.ts` as Unsplash placeholder URLs. Replace each
`img` value (or the `hero` / `aboutImg` exports) with your own studio photos.
`Img.tsx` falls back to a neutral tile if a URL fails to load.

## Brand tokens

Defined as CSS custom properties in `src/index.css` (`:root`): ink `#0b0b0d`,
blue `#2f6bff`, deep blue `#1b4fe0`, gradient `linear-gradient(120deg,#2f6bff,#5b8cff)`.
Fonts: Space Grotesk (headings/wordmark), Manrope (body).
