'use client';

import { useEffect, useRef, useState } from 'react';
import { mapStyle } from '@/lib/mapStyle';
import Icon from './Icon';
import s from './Location.module.css';

// The map is heavy, so it is fetched only when it is about to be seen. Until then, and if it can't be drawn, there is a
// plain field with the card on it.
export default function LocationMap({ lang, place, labels }) {
  const box = useRef(null);
  const pin = useRef(null);
  const map = useRef(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let gone = false;

    const draw = async () => {
      const { Map, Marker, setWorkerUrl } = await import('maplibre-gl');
      if (gone) return;
      setWorkerUrl(new URL('maplibre-gl/dist/maplibre-gl-worker.mjs', import.meta.url).href);
      const wide = matchMedia('(min-width: 64rem)');
      const center = [place.longitude, place.latitude];
      // The office stays in the middle of what the card leaves free.
      const free = () =>
        wide.matches
          ? { left: box.current.clientWidth * 0.36, right: 0, top: 0, bottom: 0 }
          : { left: 0, right: 0, top: 24, bottom: box.current.clientHeight * 0.42 };
      const drawn = new Map({
        container: box.current,
        style: mapStyle(lang, getComputedStyle(document.body).fontFamily.split(',')[0].replace(/["']/g, '')),
        center,
        zoom: 16,
        minZoom: 11,
        maxZoom: 18.5,
        pitchWithRotate: false,
        dragRotate: false,
        attributionControl: false,
        cooperativeGestures: true,
        locale: {
          'Map.Title': labels.label,
          'CooperativeGesturesHandler.WindowsHelpText': labels.scroll,
          'CooperativeGesturesHandler.MacHelpText': labels.scrollMac,
          'CooperativeGesturesHandler.MobileHelpText': labels.touch,
        },
      });
      map.current = drawn;
      drawn.touchZoomRotate.disableRotation();
      drawn.jumpTo({ center, padding: free() });
      new Marker({ element: pin.current, anchor: 'bottom' }).setLngLat(center).addTo(drawn);
      drawn.once('load', () => setReady(true));
      wide.addEventListener('change', () => !gone && drawn.jumpTo({ center, padding: free() }));
    };

    const near = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        if (!isIntersecting) return;
        near.disconnect();
        draw().catch(() => {}); // no WebGL: the plain field stays
      },
      { rootMargin: '300px' },
    );
    near.observe(box.current);
    return () => {
      gone = true;
      near.disconnect();
      map.current?.remove();
      map.current = null;
    };
  }, [lang, place, labels]);

  return (
    <div className={s.map} data-ready={ready || undefined}>
      <div ref={box} className={s.canvas} />
      <div hidden>
        <div ref={pin} className={s.pin}>
          <svg viewBox="0 0 48 60" width="48" height="60" aria-hidden="true">
            <path d="M24 58C24 58 45 38.5 45 23.5a21 21 0 1 0-42 0C3 38.5 24 58 24 58Z" />
            <circle cx="24" cy="23.5" r="7.5" />
          </svg>
        </div>
      </div>
      <div className={s.zoom}>
        <button type="button" aria-label={labels.zoomIn} onClick={() => map.current?.zoomIn()}>
          <Icon name="plus" size={20} />
        </button>
        <button type="button" aria-label={labels.zoomOut} onClick={() => map.current?.zoomOut()}>
          <Icon name="minus" size={20} />
        </button>
      </div>
      <p className={s.credit}>
        <a href="https://openfreemap.org" target="_blank" rel="noopener">
          OpenFreeMap
        </a>{' '}
        <a href="https://www.openmaptiles.org/" target="_blank" rel="noopener">
          © OpenMapTiles
        </a>{' '}
        <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">
          © OpenStreetMap
        </a>
      </p>
    </div>
  );
}
