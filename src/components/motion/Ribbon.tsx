import { memo } from "react";

export const Ribbon = memo(function Ribbon() {
  return (
    <svg
      viewBox="0 0 760 370"
      preserveAspectRatio="none"
      aria-hidden
      className="pointer-events-none absolute inset-0 size-full"
    >
      <defs>
        <linearGradient id="strands">
          <stop stopColor="var(--neon-pink)" />
          <stop offset=".29" stopColor="#ff46cd" />
          <stop offset=".57" stopColor="#6d29ed" />
          <stop offset=".8" stopColor="#7761ff" />
          <stop offset="1" stopColor="var(--neon-cyan)" />
        </linearGradient>
        <radialGradient id="glass">
          <stop stopColor="#040408" stopOpacity=".93" />
          <stop offset=".85" stopColor="#070709" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="url(#strands)" strokeWidth=".85">
        {Array.from({ length: 58 }, (_, i) => (
          <path
            key={i}
            opacity={0.2 + 0.52 * Math.sin((Math.PI * i) / 58) ** 2}
            d={`M-8 ${106 + i * 2.7} C 186 ${540 - i * 6.6} 182 ${-100 + i * 7.7} 376 ${164 + i * 0.65} S 635 ${465 - i * 8.7} 768 ${97 + i * 3.1}`}
          />
        ))}
      </g>
      <ellipse cx="380" cy="188" rx="300" ry="185" fill="url(#glass)" />
    </svg>
  );
});
