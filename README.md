# arsenopouloumarina.com

Site for Marina Arsenopoulou's mediation centre in Larissa. Three pages, Next.js (App Router), plain CSS Modules, no UI libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Where things are

| To change | Edit |
| --- | --- |
| Any text, number, phone, email or address | `src/content/site.js` |
| Colours, type sizes, spacing | `src/app/globals.css` (top of the file) |
| A section's layout | `src/components/<Section>.js` and its `.module.css` |
| The moving shapes behind the four services | `src/components/scenes.js` |
| Photos | `src/images/` (keep the file names, or update the import in the component) |

| Page | File |
| --- | --- |
| `/` | `src/app/page.js` |
| `/ypiresies` | `src/app/ypiresies/page.js` |
| `/diamesolavitria` | `src/app/diamesolavitria/page.js` |

A new page also needs a line in `pages` in `src/content/site.js`, an entry in `PAIRS` in `src/components/Curtain.js` and a line in `public/sitemap.xml`.

## How the design works

- Every page has two colours, `--a` and `--b`, and each is the exact negative of the other: their red, green and blue values add up to 255. Shapes and headings are white and painted in `difference`, which is why they turn into the other colour wherever they cross the line or each other. A new colour pair only works if it keeps to that rule.
- An element between a `.field` and something painted in `difference` must not create a stacking context of its own (no `transform`, `opacity`, `filter` or `z-index` on it), or the text inside it stays white.
- Nothing moves for visitors who have asked their device for less motion, and nothing moves off screen.
- Typefaces: Noto Serif Display and Sofia Sans (`src/fonts`, SIL Open Font License), cut down to Greek and Latin.
- The monitor in `office-4.jpg` is blanked out on purpose: the original photo shows a legible inbox. Don't swap the original back in.

## Deployment

Vercel builds every branch. `master` is production (www.arsenopouloumarina.com); every other branch gets its own preview URL, and those are kept out of search engines by `next.config.js`.
