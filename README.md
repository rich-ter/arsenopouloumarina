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
| Page titles and descriptions for Google | `search` in `src/content/site.js` |
| Colours, type sizes, spacing | `src/app/globals.css` (top of the file) |
| A section's layout | `src/components/<Section>.js` and its `.module.css` |
| Photos | `src/images/` (keep the file names, or update the import in the component) |

| Page | File |
| --- | --- |
| `/` | `src/app/page.js` |
| `/ypiresies` | `src/app/ypiresies/page.js` |
| `/diamesolavitria` | `src/app/diamesolavitria/page.js` |

A new page also needs a line in `pages` in `src/content/site.js` and in `public/sitemap.xml`.

## Notes

- `Split` is the text-and-photo block that opens every page and closes it with the contact details.
- The line work on the navy panels (`src/images/seal-*.svg`) is drawn like the rosettes on certificates.
- The photos share one colour treatment: dark neutral walls are shifted to slate so they sit next to the navy. New photos should get the same.
- The monitor in `office-4.jpg` is blanked out on purpose: the original photo shows a legible inbox. Don't swap the original back in.
- Typefaces: Literata and Source Sans 3 (`src/fonts`, SIL Open Font License), cut down to Greek and basic Latin.

## Deployment

Vercel builds every branch. `master` is production (www.arsenopouloumarina.com); every other branch gets its own preview URL, and those are kept out of search engines by `next.config.js`.
