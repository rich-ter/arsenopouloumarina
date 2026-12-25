# arsenopouloumarina.com

Site for Marina Arsenopoulou's mediation centre in Larissa. Three pages in Greek and English, Next.js (App Router), plain CSS Modules, no UI libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Two languages

Greek is the main language, at the plain addresses. English is under `/en`, with the same pages.

| Page         | Greek              | English        |
| ------------ | ------------------ | -------------- |
| Home         | `/`                | `/en`          |
| Services     | `/ypiresies`       | `/en/services` |
| The mediator | `/diamesolavitria` | `/en/mediator` |

The words are in `src/content/el.js` and `src/content/en.js`, under the same names. When you change one, change the other. The files in `src/app/(el)` and `src/app/(en)` only connect an address to a page and a language; the pages themselves are in `src/screens`.

Each page tells Google about its counterpart (`hreflang`), and the switch in the header opens the same page at the same section.

## Where things are

| To change                                                               | Edit                                                                                                                                |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Any text                                                                | `src/content/el.js` and `src/content/en.js`                                                                                         |
| Phones, email, map link, and the numbers that count up on the home page | `src/content/shared.js`                                                                                                             |
| Page titles and descriptions for Google                                 | `pages` in `src/content/el.js` and `en.js`                                                                                          |
| The facts search engines read behind the scenes (schema.org)            | `src/lib/seo.js`                                                                                                                    |
| Colours, type sizes, spacing, the shared animations                     | `src/app/globals.css`                                                                                                               |
| A section's layout                                                      | `src/components/<Section>.js` and its `.module.css`                                                                                 |
| Photos                                                                  | `src/images/` (keep the file names, or update the import in the component; the names are descriptive on purpose, Google reads them) |
| The order of the office photos                                          | `photos` in `src/components/Office.js`, with their descriptions in `office` in the content files                                    |

A new page needs an entry in `pages` in both content files, its photos in `src/lib/seo.js`, a screen, and a file under `src/app/(el)` and `src/app/(en)`. The sitemap follows from those.

## Animations

One idea throughout: things are written, or drawn, from left to right, as with a pen. Titles are written, hairlines drawn, photos uncovered, and the word on the whiteboard is written as it comes into view (`Board.js`: a patch of clean board lies over the word and is taken away).

`Motion.js` holds back whatever is marked `data-reveal` until it is scrolled into view. People who ask their device for less motion get none of it, and neither does a browser without JavaScript: everything is simply there.

## Notes

- `Split` is the text-and-photo block that opens every page and closes it with the contact details.
- The line work on the navy panels (`src/images/seal-*.svg`) is drawn like the rosettes on certificates.
- The photos share one colour treatment: dark neutral walls are shifted to slate so they sit next to the navy, and yellow light is taken out of white walls. New photos should get the same.
- Wall sockets, a sticker on the whiteboard and the air conditioner in the library were painted out of plain wall.
- `grafeio-diamesolavisis-larisa.jpg` (next to the contact details) is cut on purpose to leave out a monitor: the full photo shows a legible inbox. Don't swap the original back in.
- Typefaces: Literata and Source Sans 3 (`src/fonts`, SIL Open Font License), cut down to Greek and basic Latin.

## Deployment

Vercel builds every branch. `master` is production (www.arsenopouloumarina.com); every other branch gets its own preview URL, and those are kept out of search engines by `next.config.js`.
