'use client';

import { useEffect, useState } from 'react';
import { palette } from '../constants/theming';

/** Tarin logo as inline SVG so it themes with the site's light/dark colors. */
const SPOKE_COUNT = 16;
const STEP = 360 / SPOKE_COUNT;
// Spoke 0 is the first one clockwise from the top; angles are degrees from 12 o'clock.
const SPOKES = Array.from({ length: SPOKE_COUNT }, (_, i) => STEP / 2 + i * STEP);
// Hover rainbow, clockwise starting at the top-right spoke.
const RAINBOW = [
  'lavender-purple', 'electric-green', 'coral-red', 'cerulean-blue',
  'hot-pink', 'cerulean-blue', 'marigold-yellow', 'lavender-purple',
  'electric-green', 'coral-red', 'hot-pink', 'lavender-purple',
  'electric-green', 'cerulean-blue', 'hot-pink', 'marigold-yellow',
].map((c) => `var(--${c})`);
const TICK_MS = 90; // one spoke is revealed per tick, then colors shift every 3 ticks
const SHIFT_TICKS = 3;
const SPIN_EVENT = 'logo-spin';

// Master's theming sets the accent by putting a palette class on <html>.
function randomizeAccent() {
  const root = document.documentElement;
  const current = palette.find((c) => root.classList.contains(c));
  const options = palette.filter((c) => c !== current);
  palette.forEach((c) => root.classList.remove(c));
  root.classList.add(options[Math.floor(Math.random() * options.length)]);
  window.dispatchEvent(new Event(SPIN_EVENT));
}

export function Logo({ className }: { className?: string } ) {
  const [rotation, setRotation] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [tick, setTick] = useState(0);

  // All logos on the page spin together, whichever one was clicked.
  useEffect(() => {
    const spin = () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      setRotation((r) => r + 360);
    };
    window.addEventListener(SPIN_EVENT, spin);
    return () => window.removeEventListener(SPIN_EVENT, spin);
  }, []);

  // While hovered: spokes take their rainbow colors one by one (clockwise from the
  // top right), then the colors keep circling clockwise.
  useEffect(() => {
    if (!hovering) {
      setTick(0);
      return;
    }
    const id = setInterval(() => setTick((t) => t + 1), TICK_MS);
    return () => clearInterval(id);
  }, [hovering]);

  const revealed = Math.min(tick, SPOKE_COUNT);
  const offset = Math.max(0, Math.floor((tick - SPOKE_COUNT) / SHIFT_TICKS));

  return (
    <svg
      viewBox="0 0 132 132"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label="Tarin: change theme color"
      className={`cursor-pointer ${className ?? ''}`}
      onClick={randomizeAccent}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <g
        fill="var(--color-accent)"
        style={{
          transformOrigin: '66px 66px',
          transform: `rotate(${rotation}deg)`,
          transition: 'transform 0.9s cubic-bezier(0.4, 0, 0.2, 1), fill 0.9s ease',
        }}
      >
        {SPOKES.map((deg, i) => (
          <rect
            key={deg}
            x="63"
            y="3.5"
            width="6"
            height="12"
            rx="0.5"
            transform={`rotate(${deg} 66 66)`}
            style={{
              fill: i < revealed ? RAINBOW[(((i - offset) % SPOKE_COUNT) + SPOKE_COUNT) % SPOKE_COUNT] : undefined,
              transition: 'fill 0.25s ease',
            }}
          />
        ))}
      </g>
      <path
        d="M66.9577 84.7886C63.075 84.7886 60.131 83.7646 58.1257 81.7166C56.1204 79.626 55.587 76.554 56.5257 72.5006L62.7337 45.3006L74.3817 42.2286L67.4697 72.2446C67.043 73.9086 67.2137 75.1673 67.9817 76.0206C68.7497 76.8313 69.923 77.2366 71.5017 77.2366C72.4404 77.2366 73.187 77.1513 73.7417 76.9806C74.339 76.81 74.8724 76.5966 75.3417 76.3406L74.5737 83.3166C73.4644 83.8713 72.2484 84.2553 70.9257 84.4686C69.6457 84.682 68.323 84.7886 66.9577 84.7886ZM53.6457 59.9566L55.5017 52.2126H80.3977L78.5417 59.9566H53.6457Z"
        fill="var(--color-base)"
      />
    </svg>
  );
}
