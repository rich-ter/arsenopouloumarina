import { VectorTile } from '@mapbox/vector-tile';
import { PbfReader } from 'pbf';
import { reach } from '@/content/shared';

// The streets around the office, drawn once, when the site is built. The data is OpenStreetMap's, through OpenFreeMap (no
// key, no cookies). Visitors get a finished drawing and never contact anyone else for it.
export const size = { width: 2400, height: 1080 };
const zoom = 14;
const metresPerPixel = 0.72;

const { latitude, longitude } = reach.place;
const rad = (latitude * Math.PI) / 180;
const tilePixels = (40075016.7 * Math.cos(rad)) / 2 ** zoom / metresPerPixel;
const office = [((longitude + 180) / 360) * 2 ** zoom, ((1 - Math.asinh(Math.tan(rad)) / Math.PI) / 2) * 2 ** zoom];
const middle = { x: size.width / 2, y: size.height / 2 };

const get = async (url) => {
  const answer = await fetch(url, { cache: 'force-cache', signal: AbortSignal.timeout(20000) });
  if (!answer.ok) throw new Error(`${url}: ${answer.status}`);
  return answer;
};

const range = (centre, half) => {
  const from = Math.floor(centre - half);
  return Array.from({ length: Math.floor(centre + half) - from + 1 }, (_, i) => from + i);
};

// Tiles overlap. A building belongs to the one its middle is in; drawn from both, the two copies cancel each other out.
const within = (line, extent) =>
  ['x', 'y'].every((axis) => {
    const middle = line.reduce((sum, p) => sum + p[axis], 0) / line.length;
    return middle >= 0 && middle < extent;
  });

// Every feature near the office as { layer, type, properties, lines }, in pixels of the drawing.
const load = async () => {
  const { tiles } = await (await get('https://tiles.openfreemap.org/planet')).json();
  const xs = range(office[0], middle.x / tilePixels);
  const ys = range(office[1], middle.y / tilePixels);
  const parts = await Promise.all(
    xs.flatMap((x) =>
      ys.map(async (y) => {
        const url = tiles[0].replace('{z}', zoom).replace('{x}', x).replace('{y}', y);
        const { layers } = new VectorTile(new PbfReader(await (await get(url)).arrayBuffer()));
        return Object.values(layers).flatMap((layer) =>
          Array.from({ length: layer.length }, (_, i) => {
            const feature = layer.feature(i);
            const place = (p) => ({
              x: middle.x + (x + p.x / layer.extent - office[0]) * tilePixels,
              y: middle.y + (y + p.y / layer.extent - office[1]) * tilePixels,
            });
            return {
              layer: layer.name,
              type: feature.type,
              properties: feature.properties,
              lines: feature
                .loadGeometry()
                .filter((line) => layer.name !== 'building' || within(line, layer.extent))
                .map((line) => line.map(place)),
            };
          }),
        );
      }),
    ),
  );
  // Features come in groups that reach far beyond the drawing: only the outlines that touch it are kept.
  const seen = (line) =>
    line.some(({ x }) => x > -40 && x < size.width + 40) && line.some(({ y }) => y > -40 && y < size.height + 40);
  return parts
    .flat()
    .map((f) => ({ ...f, lines: f.lines.filter(seen) }))
    .filter(({ lines }) => lines.length);
};

// Without a connection the site can still be worked on: the map is an empty field. A real build has to have it.
let loading;
const features = () =>
  (loading ??= load().catch((error) => {
    if (process.env.VERCEL) throw error;
    console.warn('The map is left empty:', error.message);
    return [];
  }));

const path = (found, close) =>
  found
    .flatMap(({ lines }) => lines)
    .map((line) => `M${line.map(({ x, y }) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L')}${close ? 'Z' : ''}`)
    .join('');

const inside = (ring) =>
  ring.reduce((odd, a, i) => {
    const b = ring.at(i - 1);
    const crosses = a.y > middle.y !== b.y > middle.y;
    return crosses && middle.x < ((b.x - a.x) * (middle.y - a.y)) / (b.y - a.y) + a.x ? !odd : odd;
  }, false);

const roads = [
  { classes: ['path', 'pedestrian'], width: 5 },
  { classes: ['service'], width: 5 },
  { classes: ['minor', 'busway'], width: 9 },
  { classes: ['tertiary', 'secondary'], width: 14 },
  { classes: ['primary', 'trunk', 'motorway'], width: 17 },
];

export const drawing = async () => {
  const all = await features();
  const area = (name, test = () => true) => all.filter((f) => f.type === 3 && f.layer === name && test(f));
  const fill = (color, found) => `<path fill="${color}" d="${path(found, true)}"/>`;
  const line = ({ classes, width }) =>
    `<path stroke-width="${width}" d="${path(all.filter((f) => f.type === 2 && f.layer === 'transportation' && classes.includes(f.properties.class)))}"/>`;
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size.width} ${size.height}">`,
    `<path fill="#e6ecf2" d="M0 0h${size.width}v${size.height}H0z"/>`,
    fill('#d3e0d9', [...area('landcover', (f) => ['grass', 'wood'].includes(f.properties.class)), ...area('park')]),
    fill('#b9cadb', area('water')),
    `<g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round">${roads.map(line).join('')}</g>`,
    `<g stroke="#c9d4df" stroke-width=".8">${fill('#d8e0e9', area('building'))}</g>`,
    // Her building. The outlines come in groups, so it is looked for among all of them.
    fill('#c8a76a', [
      {
        lines: area('building')
          .flatMap(({ lines }) => lines.filter(inside))
          .slice(0, 1),
      },
    ]),
    '</svg>',
  ].join('');
};

// Greek names in Latin letters, the way the signs have them. The data has only some of them, and spelled in many ways.
const pairs = { ου: 'ou', ού: 'ou', γγ: 'ng', γξ: 'nx', γχ: 'nch' };
const letters = Object.fromEntries(
  ['α a', 'β v', 'γ g', 'δ d', 'ε e', 'ζ z', 'η i', 'θ th', 'ι i', 'κ k', 'λ l', 'μ m', 'ν n', 'ξ x', 'ο o', 'π p']
    .concat(['ρ r', 'σ s', 'ς s', 'τ t', 'υ y', 'φ f', 'χ ch', 'ψ ps', 'ω o'])
    .map((pair) => pair.split(' ')),
);
const latin = (name) =>
  name.replace(/\p{L}+/gu, (word) => {
    const plain = word
      .toLowerCase()
      .replace(/ου|ού|γγ|γξ|γχ/g, (pair) => pairs[pair])
      .replace(/^μπ/, 'b')
      .replace(/([αεηάέή])[υύ](?=[θκξπσςτφχψ]|$)/g, '$1f')
      .replace(/([αεηάέή])[υύ]/g, '$1v')
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[α-ω]/g, (letter) => letters[letter]);
    return word[0] === word[0].toUpperCase() ? plain[0].toUpperCase() + plain.slice(1) : plain;
  });

// Street names, each laid along a straight stretch of its street and clear of the others.
const distance = (a, b) => {
  const [dx, dy] = [b.x - a.x, b.y - a.y];
  const t = Math.max(0, Math.min(1, ((middle.x - a.x) * dx + (middle.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
  return Math.hypot(a.x + t * dx - middle.x, a.y + t * dy - middle.y);
};
const nearness = (line) => Math.min(...line.slice(1).map((b, i) => distance(line[i], b)));

// `ours` is the street of the office. It is too short for the data to carry its name, so it goes on the road that passes
// closest to the building.
export const streetNames = async (lang, ours) => {
  const letter = 7.6;
  const taken = [{ x: middle.x, y: middle.y - 30, r: 34 }];
  const placed = [];
  const all = await features();
  const own = all
    .filter((f) => f.type === 2 && f.layer === 'transportation')
    .flatMap(({ lines }) => lines)
    .filter((line) => line.length > 1)
    .sort((a, b) => nearness(a) - nearness(b))
    .slice(0, 1);
  const streets = all
    .filter((f) => f.type === 2 && f.layer === 'transportation_name')
    .map(({ properties: p, lines }) => ({
      name: p.name && (lang === 'el' ? p.name : latin(p.name)),
      theirs: p.name !== ours,
      minor: ['path', 'service', 'pedestrian'].includes(p.class),
      lines,
    }))
    .filter(({ name, theirs }) => name && theirs)
    .sort((a, b) => a.minor - b.minor);
  if (own.length) streets.unshift({ name: lang === 'el' ? ours : latin(ours), ours: true, lines: own });

  for (const { name, ours: mine, lines } of streets) {
    const length = name.length * letter + 12;
    for (const points of lines) {
      const spots = points.slice(1).flatMap((b, i) => {
        // From each corner, the furthest point that can still be reached in a straight line.
        const a = points[i];
        let end = b;
        for (const next of points.slice(i + 2)) {
          const bend = Math.abs(Math.atan2(next.y - a.y, next.x - a.x) - Math.atan2(end.y - a.y, end.x - a.x));
          if (bend > 0.045 && bend < 2 * Math.PI - 0.045) break;
          end = next;
        }
        const reachable = Math.hypot(end.x - a.x, end.y - a.y);
        const count = Math.floor(reachable / length) || (mine ? 1 : 0);
        return Array.from({ length: count }, (_, n) => {
          const t = (n + 0.5) / count;
          let angle = (Math.atan2(end.y - a.y, end.x - a.x) * 180) / Math.PI;
          if (angle > 90) angle -= 180;
          if (angle <= -90) angle += 180;
          return { x: a.x + (end.x - a.x) * t, y: a.y + (end.y - a.y) * t, angle, reachable };
        });
      });
      const far = ({ x, y }) => Math.hypot(x - middle.x, y - middle.y);
      spots.sort((a, b) => (mine ? b.reachable - a.reachable : far(a) - far(b)));
      for (const spot of mine ? spots.slice(0, 1) : spots) {
        const turn = (spot.angle * Math.PI) / 180;
        const dots = Array.from({ length: Math.ceil(length / 16) + 1 }, (_, n) => {
          const along = -length / 2 + n * 16;
          return { x: spot.x + Math.cos(turn) * along, y: spot.y + Math.sin(turn) * along, r: 11 };
        });
        const again = placed.some((p) => p.name === name && Math.hypot(p.x - spot.x, p.y - spot.y) < 420);
        if (!mine && (again || dots.some((d) => taken.some((o) => Math.hypot(d.x - o.x, d.y - o.y) < d.r + o.r))))
          continue;
        taken.push(...dots);
        placed.push({ name, ours: mine, ...spot });
      }
    }
  }
  return placed.filter(({ x, y }) => x > 0 && y > 0 && x < size.width && y < size.height);
};
