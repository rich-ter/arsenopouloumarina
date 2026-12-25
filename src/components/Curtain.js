'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import s from './Curtain.module.css';

const PAIRS = { '/': 'home', '/ypiresies': 'services', '/diamesolavitria': 'marina' };
const CLOSE = 560;

// Between pages, two halves in the next page's colours close on the middle line. The next page opens on exactly that
// split, so when they lift there is nothing left to hide.
export default function Curtain() {
  const router = useRouter();
  const path = usePathname();
  const el = useRef(null);
  const going = useRef(null);

  useEffect(() => {
    const click = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest?.('a[href]');
      if (!link || link.target) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || !PAIRS[url.pathname] || url.pathname === location.pathname) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      e.preventDefault();
      if (going.current) return;

      el.current.className = `${s.curtain} pair-${PAIRS[url.pathname]}`;
      el.current.dataset.state = 'shut';
      going.current = setTimeout(() => {
        router.push(url.pathname + url.hash);
        going.current = setTimeout(() => location.assign(url), 6000); // never leave anyone behind a closed curtain
      }, CLOSE);
    };

    const back = (e) => {
      if (e.persisted) el.current.dataset.state = 'away';
    };

    document.addEventListener('click', click, true);
    addEventListener('pageshow', back);
    return () => {
      document.removeEventListener('click', click, true);
      removeEventListener('pageshow', back);
    };
  }, [router]);

  useEffect(() => {
    if (!going.current) return;
    clearTimeout(going.current);
    const lift = setTimeout(() => {
      el.current.dataset.state = 'lifting';
      going.current = setTimeout(() => {
        el.current.dataset.state = 'away';
        going.current = null;
      }, 320);
    }, 90);
    return () => clearTimeout(lift);
  }, [path]);

  return (
    <div ref={el} className={s.curtain} data-state="away" aria-hidden="true">
      <span />
      <span />
    </div>
  );
}
