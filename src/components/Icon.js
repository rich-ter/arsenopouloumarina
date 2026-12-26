const paths = {
  phone:
    'M6.4 3.8h2.7l1.6 4.1-2 1.5a12.4 12.4 0 0 0 5.9 5.9l1.5-2 4.1 1.6v2.7a2.1 2.1 0 0 1-2.3 2.1A15.9 15.9 0 0 1 4.3 6.1a2.1 2.1 0 0 1 2.1-2.3Z',
  menu: 'M3.5 8h17M3.5 16h17',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M5.5 5.5l13 13M18.5 5.5l-13 13',
  next: 'M9 5l7 7-7 7',
  previous: 'M15 5l-7 7 7 7',
};

export default function Icon({ name, size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[name]} />
    </svg>
  );
}
