// The moving compositions behind the four services. Every one of them is made of the same nine shapes, so any
// composition can turn into any other. The compositions fit a box from -1 to 1, with 0,0 in the
// middle of the line.
//
// A shape is a box: centre, size, corner radii as a share of the size (top left, then clockwise) and an angle.
const circle = (x, y, d) => ({ x, y, w: d, h: d, r: [0.5, 0.5, 0.5, 0.5], a: 0 });
const square = (x, y, d) => ({ x, y, w: d, h: d, r: [0, 0, 0, 0], a: 0 });
const quarter = (x, y, d, a) => ({ x, y, w: d, h: d, r: [1, 0, 0, 0], a });
const dot = (x, y) => circle(x, y, 0);

export const COUNT = 9;

const fill = (shapes, spare) => {
  while (shapes.length < COUNT) shapes.push(spare(shapes.length));
  return shapes;
};

const ease = (k) => (k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2);
const { sin, cos, PI, floor, min } = Math;

// Commercial and civil: two equal parties, and what each has to offer changes hands.
function exchange(t) {
  const x = 0.52 * cos(t * 0.75);
  const y = 0.1 * sin(t * 0.75);
  return fill([square(-0.52, 0, 1.04), square(0.52, 0, 1.04), circle(-x, y, 0.78), circle(x, -y, 0.78)], (i) =>
    dot(i % 2 ? -0.52 : 0.52, 0),
  );
}

// Workplace: a team in three rows that slide past each other and keep falling back into line.
function team(t) {
  return Array.from({ length: COUNT }, (_, i) => {
    const row = floor(i / 3);
    const col = (i % 3) - 1;
    const slide = 0.33 * sin(t * 0.8) * (row === 1 ? -1 : 1);
    return circle(col * 0.66 + slide, (row - 1) * 0.66, 0.62);
  });
}

// Family: two parents who come closer and drift apart, and the children always in what they share.
function family(t) {
  const reach = 0.3 + 0.1 * sin(t * 0.55);
  const turn = 0.42 * sin(t * 0.38);
  const x = reach * cos(turn);
  const y = reach * sin(turn);
  const sway = 0.05 * sin(t * 0.9);
  return fill([circle(-x, -y, 1.36), circle(x, y, 1.36), circle(sway, -0.21, 0.32), circle(-sway, 0.23, 0.26)], (i) =>
    dot(i % 2 ? -0.3 : 0.3, 0),
  );
}

// School: four building blocks, turned one at a time until they fit together.
function blocks(t) {
  const beat = t / 1.15;
  const step = floor(beat);
  const now = ease(min(1, (beat - step) * 1.35));
  const at = [
    [-0.47, -0.47],
    [0.47, -0.47],
    [0.47, 0.47],
    [-0.47, 0.47],
  ];
  return fill(
    at.map(([x, y], i) => {
      const done = floor((step + 3 - i) / 4) + (step % 4 === i ? now : 0);
      return quarter(x, y, 0.94, (PI / 2) * (i + done));
    }),
    (i) => dot(...at[i % 4]),
  );
}

export const scenes = [exchange, team, family, blocks];
export const empty = Array.from({ length: COUNT }, () => dot(0, 0));

const mix = (from, to, k) => from + (to - from) * k;

export function blend(from, to, k) {
  return to.map((b, i) => {
    const a = from[i];
    const turn = ((((a.a - b.a) % (2 * PI)) + 3 * PI) % (2 * PI)) - PI; // the short way round
    return {
      x: mix(a.x, b.x, k),
      y: mix(a.y, b.y, k),
      w: mix(a.w, b.w, k),
      h: mix(a.h, b.h, k),
      r: b.r.map((r, c) => mix(a.r[c], r, k)),
      a: b.a + turn * (1 - k),
    };
  });
}

export { ease };
