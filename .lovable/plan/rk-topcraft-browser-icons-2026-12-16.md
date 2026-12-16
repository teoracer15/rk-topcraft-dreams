# RK Topcraft browser icons

Replace the default Lovable favicon with the compact symbol from the uploaded official `logo_rk.png`, leaving the website design, functionality, routes and SEO metadata unchanged.

## Current state
- `public/favicon.ico` is the only favicon file in the project.
- `src/routes/__root.tsx` contains the only browser-icon declaration: `/favicon.ico`.
- The uploaded 341 × 341 PNG is fully opaque and includes both the RK symbol and the TOPCRAFT wordmark on a light background, so the symbol needs to be isolated and its background removed.

## Changes
1. Derive a clean, square, symbol-only version of the uploaded logo. Remove the TOPCRAFT wordmark and light background while preserving the official RK linework, proportions and transparent padding. Do not redraw or substitute the brand mark.
2. Create real static files in `public/`:
   - `public/favicon.png`: a padded 64 × 64 transparent PNG for desktop and mobile browser tabs.
   - `public/apple-touch-icon.png`: a 180 × 180 PNG using the same compact RK symbol for iPhone and iPad bookmarks and home-screen shortcuts.
3. In `src/routes/__root.tsx`, replace only the existing favicon link with the PNG favicon declaration and add the Apple Touch Icon declaration, including its `180x180` size.
4. Delete `public/favicon.ico` so browsers and crawlers requesting the conventional URL no longer receive the Lovable icon. Add no Lovable-hosted icon URLs or replacement default references.
5. Leave all titles, descriptions, canonical links, Open Graph/Twitter metadata, structured data, page content, styling and behavior untouched.

## Verification
- Inspect both exported icons for the correct symbol crop, clean transparency, readable linework and square dimensions.
- Check the rendered document head contains exactly the RK PNG favicon and Apple Touch Icon declarations, with no `/favicon.ico` or Lovable favicon reference.
- Confirm `/favicon.png` and `/apple-touch-icon.png` return the new images with the expected dimensions and `/favicon.ico` no longer serves the old icon.
- Open the site at desktop and mobile viewport sizes to confirm the page still renders normally, with no icon-related browser errors.
- Confirm the build reports no errors and that no unrelated project files or SEO metadata changed.
