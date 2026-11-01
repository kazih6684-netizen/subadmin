import React from 'react';

interface UnityLogoProps {
  customLogoUrl?: string | null;
  className?: string;
  size?: number;
}

export const UnityLogo: React.FC<UnityLogoProps> = ({
  customLogoUrl,
  className = '',
  size = 46,
}) => {
  if (customLogoUrl) {
    return (
      <img
        src={customLogoUrl}
        alt="Unity Earning Logo"
        className={`rounded-full object-cover shadow-sm border-2 border-white ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  // Crisp, high-contrast, fully legible Unity Earning Platform Emblem
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-sm ${className}`}
      aria-label="Unity Earning Emblem"
    >
      <defs>
        <linearGradient id="ueLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#082563" />
          <stop offset="50%" stopColor="#0a327e" />
          <stop offset="100%" stopColor="#051944" />
        </linearGradient>
        <linearGradient id="ueWings" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#93c5fd" />
        </linearGradient>
        <path
          id="ueTextTop"
          d="M 20 80 A 60 60 0 0 1 140 80"
          fill="none"
        />
        <path
          id="ueTextBottom"
          d="M 140 80 A 60 60 0 0 1 20 80"
          fill="none"
        />
      </defs>

      {/* Outer Blue Circle with Thick Crisp White Border */}
      <circle cx="80" cy="80" r="77" fill="url(#ueLogoBg)" stroke="#ffffff" strokeWidth="5" />
      <circle cx="80" cy="80" r="68" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
      <circle cx="80" cy="80" r="48" fill="#08245b" stroke="#ffffff" strokeWidth="3" />

      {/* Top Arc Text: UNITY EARNING - Bold, High-Contrast White */}
      <text fill="#ffffff" fontSize="15" fontWeight="900" letterSpacing="2.8" fontFamily="sans-serif">
        <textPath href="#ueTextTop" startOffset="50%" textAnchor="middle">
          ★ UNITY EARNING ★
        </textPath>
      </text>

      {/* Bottom Arc Text: E-LEARNING PLATFORM - Clear Sky Blue */}
      <text fill="#7dd3fc" fontSize="10.5" fontWeight="800" letterSpacing="1.8" fontFamily="sans-serif">
        <textPath href="#ueTextBottom" startOffset="50%" textAnchor="middle">
          • E-LEARNING PLATFORM •
        </textPath>
      </text>

      {/* Center Emblem: Book + Upraised Wings / Figure */}
      <g transform="translate(80, 80) scale(0.95)">
        {/* Laurel Wreath */}
        <path
          d="M -26 12 C -32 -2, -26 -16, -14 -22 C -18 -14, -18 -6, -14 0"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M 26 12 C 32 -2, 26 -16, 14 -22 C 18 -14, 18 -6, 14 0"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Open Book */}
        <path
          d="M 0 14 C -10 9, -20 12, -24 15 C -24 6, -12 3, 0 7 C 12 3, 24 6, 24 15 C 20 12, 10 9, 0 14 Z"
          fill="#ffffff"
        />
        <line x1="0" y1="7" x2="0" y2="15" stroke="#08245b" strokeWidth="1.8" />

        {/* Figure Head & Upraised Wings */}
        <circle cx="0" cy="-14" r="5" fill="#ffffff" />
        <path
          d="M 0 -6 C -7 -12, -18 -15, -22 -9 C -19 -3, -10 -2, -4 -1 Z"
          fill="url(#ueWings)"
        />
        <path
          d="M 0 -6 C 7 -12, 18 -15, 22 -9 C 19 -3, 10 -2, 4 -1 Z"
          fill="url(#ueWings)"
        />

        {/* Top Gold/Cyan Star */}
        <polygon
          points="0,-24 2,-20 6,-20 3,-17 4,-13 0,-15 -4,-13 -3,-17 -6,-20 -2,-20"
          fill="#38bdf8"
        />
      </g>
    </svg>
  );
};
