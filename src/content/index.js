import el from './el';
import en from './en';

// Greek first: it is the main language, at the plain addresses. English lives under /en.
export const languages = [el, en];

// The same page in every language, for the switch in the header and for Google.
export const versions = (key) => languages.map(({ lang, pages }) => ({ lang, href: pages[key].href }));
