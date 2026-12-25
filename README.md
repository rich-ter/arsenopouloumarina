# arsenopouloumarina.com

Site for Marina Arsenopoulou's mediation centre in Larissa. Three pages, Next.js (App Router), plain CSS Modules, no UI libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Where things are

| To change                                                    | Edit                                                                                                                                |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------- |
| Any text, number, phone, email or address                    | `src/content/site.js`                                                                                                               |
| Page titles and descriptions for Google                      | `pages` in `src/content/site.js`                                                                                                    |
| The facts search engines read behind the scenes (schema.org) | `src/lib/seo.js`                                                                                                                    |
| Colours, type sizes, spacing                                 | `src/app/globals.css` (top of the file)                                                                                             |
| A section's layout                                           | `src/components/<Section>.js` and its `.module.css`                                                                                 |
| Photos                                                       | `src/images/` (keep the file names, or update the import in the component; the names are descriptive on purpose, Google reads them) |
| The order of the office photos                               | `photos` in `src/components/Office.js`, with their descriptions in `office` in `src/content/site.js`                                |

| Page               | File                              |
| ------------------ | --------------------------------- |
| `/`                | `src/app/page.js`                 |
| `/ypiresies`       | `src/app/ypiresies/page.js`       |
| `/diamesolavitria` | `src/app/diamesolavitria/page.js` |

A new page also needs an entry in `pages` in `src/content/site.js` and its photos in `src/lib/seo.js`. The sitemap follows from those.

## Notes

- `Split` is the text-and-photo block that opens every page and closes it with the contact details.
- The line work on the navy panels (`src/images/seal-*.svg`) is drawn like the rosettes on certificates.
- The photos share one colour treatment: dark neutral walls are shifted to slate so they sit next to the navy, and yellow light is taken out of white walls. New photos should get the same.
- Wall sockets, a sticker on the whiteboard and the air conditioner in the library were painted out of plain wall.
- `grafeio-diamesolavisis-larisa.jpg` (next to the contact details) is cut on purpose to leave out a monitor: the full photo shows a legible inbox. Don't swap the original back in.
- Typefaces: Literata and Source Sans 3 (`src/fonts`, SIL Open Font License), cut down to Greek and basic Latin.

## Deployment

Vercel builds every branch. `master` is production (www.arsenopouloumarina.com); every other branch gets its own preview URL, and those are kept out of search engines by `next.config.js`.
