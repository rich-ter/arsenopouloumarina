// The map in the colours of the site. The streets come from OpenStreetMap through OpenFreeMap: free, no key, no cookies.
const width = (...stops) => ['interpolate', ['exponential', 1.6], ['zoom'], ...stops];
const main = ['match', ['get', 'class'], ['motorway', 'trunk', 'primary', 'secondary', 'tertiary'], true, false];
const street = ['match', ['get', 'class'], ['minor', 'service', 'busway'], true, false];
const onFoot = ['match', ['get', 'class'], ['path', 'pedestrian'], true, false];

const layer = (id, type, source, paint, rest) => ({
  id,
  type,
  source: 'streets',
  'source-layer': source,
  paint,
  ...rest,
});
const round = { 'line-cap': 'round', 'line-join': 'round' };

export const mapStyle = (lang, font) => ({
  version: 8,
  sources: { streets: { type: 'vector', url: 'https://tiles.openfreemap.org/planet' } },
  layers: [
    { id: 'land', type: 'background', paint: { 'background-color': '#e9eef3' } },
    layer(
      'green',
      'fill',
      'landcover',
      { 'fill-color': '#d7e2dc' },
      { filter: ['in', ['get', 'class'], ['literal', ['grass', 'wood']]] },
    ),
    layer('park', 'fill', 'park', { 'fill-color': '#d7e2dc' }),
    layer('water', 'fill', 'water', { 'fill-color': '#bccddd' }),
    layer(
      'foot',
      'line',
      'transportation',
      { 'line-color': '#f8fafc', 'line-width': width(14, 1, 18, 9) },
      { filter: onFoot, layout: round },
    ),
    layer(
      'street',
      'line',
      'transportation',
      { 'line-color': '#fff', 'line-width': width(13, 1.5, 18, 20) },
      { filter: street, layout: round },
    ),
    layer(
      'main',
      'line',
      'transportation',
      { 'line-color': '#fff', 'line-width': width(12, 2.5, 18, 32) },
      { filter: main, layout: round },
    ),
    layer(
      'buildings',
      'fill',
      'building',
      { 'fill-color': '#d9e1e9', 'fill-outline-color': '#c7d2dd' },
      { minzoom: 14 },
    ),
    layer(
      'names',
      'symbol',
      'transportation_name',
      { 'text-color': '#3c5167', 'text-halo-color': '#fff', 'text-halo-width': 1.6 },
      {
        minzoom: 14,
        layout: {
          'symbol-placement': 'line',
          'symbol-spacing': 320,
          'text-field': [
            'coalesce',
            ['get', `name:${lang}`],
            ...(lang === 'el' ? [] : [['get', 'name:latin']]),
            ['get', 'name'],
          ],
          'text-font': [font],
          'text-size': ['interpolate', ['linear'], ['zoom'], 14, 11.5, 18, 16],
          'text-max-angle': 35,
        },
      },
    ),
  ],
});
