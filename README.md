# arsenopouloumarina.com

One-page site for Marina Arsenopoulou's mediation centre in Larissa. Next.js (App Router), plain CSS Modules, no UI libraries.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run lint
```

## Where things are

| To change | Edit |
| --- | --- |
| Any text, phone, email or address | `src/content/site.js` |
| Colours, type sizes, spacing | `src/app/globals.css` (top of the file) |
| A section's layout | `src/components/<Section>.js` and its `.module.css` |
| Photos | `src/images/` (keep the file names, or update the import in the component) |

## Notes

- The hero title is set on a 14-column grid: both long words have 14 letters and ΚΕΝΤΡΟ sits in the exact centre. The rest of the page uses the same 14 columns.
- The typeface is Commissioner (`src/fonts`, SIL Open Font License), cut down to Greek and Latin in two versions: plain for text, flared for headings.
- The monitor in `office-4.jpg` is blanked out on purpose: the original photo shows a legible inbox. Don't swap the original back in.

## Deployment

Vercel builds every branch. `master` is production (www.arsenopouloumarina.com); every other branch gets its own preview URL, and those are kept out of search engines by `next.config.js`.
