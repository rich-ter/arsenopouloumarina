import s from './TablePlan.module.css';

// The mediation table seen from above. One scene per service, in the order they appear on the page.
// Seats: [x, y, rotation, scale, visible], in hundredths of the stage. 0° faces down the page.
const HIDDEN = 0;
const SHOWN = 1;

const TABLES = [
  { w: 26, h: 44, y: 54, r: 0.8 },
  { w: 26, h: 64, y: 57, r: 0.8 },
  { w: 38, h: 38, y: 53, r: 19 },
  { w: 34, h: 34, y: 52, r: 17 },
];

// A place on the ring of the last scene, facing the middle.
const ring = (deg, turn) => {
  const a = (deg * Math.PI) / 180;
  return [+(50 + 22.5 * Math.cos(a)).toFixed(2), +(52 + 22.5 * Math.sin(a)).toFixed(2), turn, 0.72, SHOWN];
};

const SEATS = [
  { kind: 'mediator', at: [[50, 27.5, 0, 1, SHOWN], [50, 20.5, 0, 1, SHOWN], [50, 29.5, 0, 1, SHOWN], ring(-90, 0)] },
  {
    kind: 'one',
    at: [[32.5, 43, -90, 1, SHOWN], [32.5, 36.5, -90, 1, SHOWN], [26.5, 53, -90, 1, SHOWN], ring(-130, -40)],
  },
  {
    kind: 'one',
    at: [[32.5, 65, -90, 1, SHOWN], [32.5, 57, -90, 1, SHOWN], [14, 70, -90, 0.8, HIDDEN], ring(70, 160)],
  },
  {
    kind: 'one',
    at: [[18, 80, -90, 0.8, HIDDEN], [32.5, 77.5, -90, 1, SHOWN], [39.6, 73.4, -153, 0.62, SHOWN], ring(150, -120)],
  },
  {
    kind: 'one',
    at: [[12, 54, -90, 0.7, HIDDEN], [12, 57, -90, 0.7, HIDDEN], [12, 53, -90, 0.7, HIDDEN], ring(-10, 80)],
  },
  { kind: 'two', at: [[67.5, 43, 90, 1, SHOWN], [67.5, 36.5, 90, 1, SHOWN], [73.5, 53, 90, 1, SHOWN], ring(-50, 40)] },
  { kind: 'two', at: [[67.5, 65, 90, 1, SHOWN], [67.5, 57, 90, 1, SHOWN], [86, 70, 90, 0.8, HIDDEN], ring(110, 200)] },
  {
    kind: 'two',
    at: [[82, 80, 90, 0.8, HIDDEN], [67.5, 77.5, 90, 1, SHOWN], [60.4, 73.4, 153, 0.62, SHOWN], ring(30, 120)],
  },
  {
    kind: 'two',
    at: [[88, 54, 90, 0.7, HIDDEN], [88, 57, 90, 0.7, HIDDEN], [88, 53, 90, 0.7, HIDDEN], ring(190, 280)],
  },
];

function Chair() {
  return (
    <svg viewBox="-60 -60 120 120" className={s.shape}>
      <g className={s.legs}>
        <rect x="-5" y="-9" width="10" height="18" rx="3" transform="translate(-34 29) rotate(28)" />
        <rect x="-5" y="-9" width="10" height="18" rx="3" transform="translate(34 29) rotate(-28)" />
        <rect x="-5" y="-9" width="10" height="18" rx="3" transform="translate(-31 -29) rotate(-20)" />
        <rect x="-5" y="-9" width="10" height="18" rx="3" transform="translate(31 -29) rotate(20)" />
      </g>
      <path
        className={s.seat}
        d="M-25-25C-33-14-40 6-39 18-38 31-24 37 0 37S38 31 39 18C40 6 33-14 25-25 17-31-17-31-25-25Z"
      />
      <path className={s.fold} d="M-29-20C-15-27 15-27 29-20" />
      <path className={s.back} d="M-43-27C-30-46 30-46 43-27 45-22 41-18 36-21 23-32-23-32-36-21-41-18-45-22-43-27Z" />
    </svg>
  );
}

export default function TablePlan({ scene, seated = true }) {
  const table = TABLES[scene];
  return (
    <div className={s.stage} data-seated={seated} aria-hidden="true">
      {SEATS.map(({ kind, at }, i) => {
        const [x, y, turn, scale, visible] = at[scene];
        return (
          <div
            key={i}
            className={`${s.seatbox} ${s[kind]}`}
            style={{
              '--x': x,
              '--y': y,
              '--turn': `${turn}deg`,
              '--scale': scale,
              '--delay': `${(i % 4) * 45}ms`,
              opacity: visible,
            }}
          >
            <Chair />
          </div>
        );
      })}
      <div className={s.table} style={{ '--w': table.w, '--h': table.h, '--y': table.y, '--r': table.r }} />
    </div>
  );
}
