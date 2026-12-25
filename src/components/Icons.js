const base = {
  viewBox: '0 0 24 24',
  width: 24,
  height: 24,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
};

export const PhoneIcon = () => (
  <svg {...base}>
    <path d="M6.2 3.5h2.9l1.6 4.3-2.1 1.5a12.6 12.6 0 0 0 6.1 6.1l1.5-2.1 4.3 1.6v2.9a2.2 2.2 0 0 1-2.4 2.2A16.4 16.4 0 0 1 4 5.9a2.2 2.2 0 0 1 2.2-2.4Z" />
  </svg>
);

export const MenuIcon = () => (
  <svg {...base}>
    <path d="M3.5 8.5h17M3.5 15.5h17" />
  </svg>
);

export const CloseIcon = () => (
  <svg {...base}>
    <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
  </svg>
);

export const ForwardIcon = () => (
  <svg {...base}>
    <path d="M4 12h15.5M13 5.5l6.5 6.5-6.5 6.5" />
  </svg>
);

export const BackIcon = () => (
  <svg {...base}>
    <path d="M20 12H4.5M11 5.5 4.5 12l6.5 6.5" />
  </svg>
);
