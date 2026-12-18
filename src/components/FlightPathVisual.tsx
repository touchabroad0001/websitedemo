import React from "react";

export function FlightPathVisual({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 72"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M14 56 C 180 18, 360 66, 610 16"
        stroke="url(#taFlightGrad)"
        strokeWidth="2.4"
        strokeDasharray="6 6"
        className="flight-dash"
      />
      <path
        d="M598 10 L626 14 L608 34 L610 19 Z"
        fill="#C9000A"
      />
      <circle cx="14" cy="56" r="5" fill="#08265C" />
      <circle cx="312" cy="41" r="4" fill="#08265C" fillOpacity="0.45" />
      <defs>
        <linearGradient id="taFlightGrad" x1="14" y1="56" x2="610" y2="16" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#08265C" stopOpacity="0.35" />
          <stop offset="65%" stopColor="#08265C" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#C9000A" stopOpacity="0.9" />
        </linearGradient>
      </defs>
    </svg>
  );
}
