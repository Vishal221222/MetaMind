import { useId } from 'react';

export default function ChessPiece({ type, color }) {
  const uniqueId = useId().replace(/:/g, '');
  const bodyId = `piece-body-${uniqueId}`;
  const baseId = `piece-base-${uniqueId}`;

  const white = color === 'w';

  const palette = white
    ? {
        light: '#fffdf0',
        middle: '#e8d5ad',
        dark: '#ae8550',
        outline: '#765632',
        shine: '#ffffff',
        detail: '#947044',
      }
    : {
        light: '#9b879f',
        middle: '#49374e',
        dark: '#201725',
        outline: '#170e1d',
        shine: '#dac5e3',
        detail: '#b29abb',
      };

  function renderShape() {
    switch (type) {
      case 'p':
        return (
          <>
            <circle cx="50" cy="27" r="12" />
            <path d="M42 40h16l-3 10c0 10 5 18 12 23H33c7-5 12-13 12-23z" />
            <path d="M39 41h22v6H39z" />
          </>
        );

      case 'r':
        return (
          <>
            <path d="M29 16h10v11h7V16h8v11h7V16h10v24H29z" />
            <path d="M35 40h30l-4 9v17l7 8H32l7-8V49z" />
            <path d="M32 37h36v7H32z" />
            <path
              d="M43 49v15M57 49v15"
              fill="none"
              stroke={palette.detail}
              strokeWidth="2"
            />
          </>
        );

      case 'n':
        return (
          <>
            <path d="M31 73c1-13 7-22 16-30l-12 5-10-8 13-17 4-12 10 7c14 1 22 13 22 28 0 11-4 20-8 27z" />

            <path
              d="M52 23c11 7 15 18 11 34"
              fill="none"
              stroke={palette.detail}
              strokeWidth="4"
            />

            <path
              d="M38 24l10-1-5 9"
              fill="none"
              stroke={palette.outline}
              strokeWidth="2"
            />

            <circle
              cx="43"
              cy="31"
              r="2.5"
              fill={white ? '#382a20' : '#fff0c9'}
              stroke="none"
            />

            <path
              d="M28 40l8 2"
              fill="none"
              stroke={palette.outline}
              strokeWidth="2"
            />

            <path
              d="M50 50c-9 8-13 14-13 20"
              fill="none"
              stroke={palette.shine}
              strokeOpacity=".45"
              strokeWidth="3"
            />
          </>
        );

      case 'b':
        return (
          <>
            <path d="M50 12c-5 8-17 15-17 27 0 9 7 15 17 15s17-6 17-15c0-12-12-19-17-27z" />

            <path
              d="M54 23l-9 18"
              fill="none"
              stroke={palette.outline}
              strokeWidth="4"
            />

            <path d="M42 53h16l-2 9 10 12H34l10-12z" />
            <path d="M38 51h24v6H38z" />
            <circle cx="50" cy="11" r="4" />
          </>
        );

      case 'q':
        return (
          <>
            <path d="M29 28l9 9 3-17 9 15 9-15 3 17 9-9-7 28H36z" />
            <path d="M39 55h22l-3 9 9 10H33l9-10z" />
            <path d="M35 51h30v7H35z" />

            <circle cx="28" cy="25" r="4" />
            <circle cx="40" cy="17" r="4" />
            <circle cx="50" cy="13" r="4" />
            <circle cx="60" cy="17" r="4" />
            <circle cx="72" cy="25" r="4" />

            <path
              d="M42 43h16"
              fill="none"
              stroke={palette.shine}
              strokeOpacity=".6"
              strokeWidth="3"
            />
          </>
        );

      case 'k':
        return (
          <>
            <path d="M46 8h8v8h8v7h-8v10h-8V23h-8v-7h8z" />
            <path d="M32 35c0-8 9-11 18-5 9-6 18-3 18 5 0 8-7 13-9 19H41c-2-6-9-11-9-19z" />
            <path d="M41 54h18l-2 10 10 10H33l10-10z" />
            <path d="M37 51h26v7H37z" />

            <path
              d="M40 35c2-2 5-2 8 0"
              fill="none"
              stroke={palette.shine}
              strokeOpacity=".65"
              strokeWidth="3"
            />
          </>
        );

      default:
        return null;
    }
  }

  return (
    <svg
      className={`chess-piece-art chess-piece-art--${color}`}
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={bodyId} x1="0%" y1="0%" x2="100%" y2="25%">
          <stop offset="0%" stopColor={palette.dark} />
          <stop offset="24%" stopColor={palette.light} />
          <stop offset="46%" stopColor={palette.middle} />
          <stop offset="78%" stopColor={palette.dark} />
          <stop offset="100%" stopColor={palette.middle} />
        </linearGradient>

        <linearGradient id={baseId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.light} />
          <stop offset="45%" stopColor={palette.middle} />
          <stop offset="100%" stopColor={palette.dark} />
        </linearGradient>
      </defs>

      {/* Soft shadow underneath the piece */}
      <ellipse
        cx="52"
        cy="89"
        rx="29"
        ry="6"
        fill="#17101c"
        opacity=".22"
      />
      <ellipse
        cx="51"
        cy="87"
        rx="23"
        ry="4"
        fill="#17101c"
        opacity=".18"
      />

      {/* Sculpted piece body */}
      <g
        fill={`url(#${bodyId})`}
        stroke={palette.outline}
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {renderShape()}
      </g>

      {/* Stacked pedestal */}
      <g
        fill={`url(#${baseId})`}
        stroke={palette.outline}
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path d="M33 70h34l4 7H29z" />
        <rect x="27" y="76" width="46" height="7" rx="3" />
        <path d="M29 82h42l5 6H24z" />
      </g>

      {/* Highlight across the front rim */}
      <path
        d="M32 78h34"
        fill="none"
        stroke={palette.shine}
        strokeWidth="2"
        strokeLinecap="round"
        opacity={white ? '.8' : '.4'}
      />
    </svg>
  );
}