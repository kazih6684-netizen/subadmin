import React from 'react';

interface RosetteSealProps {
  size?: number;
  className?: string;
}

export const RosetteSeal: React.FC<RosetteSealProps> = ({ size = 68, className = '' }) => {
  return (
    <svg
      width={size}
      height={size * 1.15}
      viewBox="0 0 100 115"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 drop-shadow-sm ${className}`}
      aria-label="Verified Authentic Rosette"
    >
      <defs>
        <linearGradient id="sealGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#15803d" />
        </linearGradient>
        <linearGradient id="ribbonGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#16a34a" />
          <stop offset="100%" stopColor="#166534" />
        </linearGradient>
      </defs>

      {/* Ribbon Tails hanging behind rosette */}
      {/* Left Ribbon */}
      <path
        d="M 36 68 L 22 108 L 34 100 L 44 112 L 44 68 Z"
        fill="url(#ribbonGreen)"
      />
      {/* Right Ribbon */}
      <path
        d="M 64 68 L 78 108 L 66 100 L 56 112 L 56 68 Z"
        fill="url(#ribbonGreen)"
      />

      {/* Scalloped / Serrated Rosette Flower (16 points) */}
      <g transform="translate(50, 48)">
        {[...Array(16)].map((_, i) => {
          const angle = (i * 360) / 16;
          return (
            <circle
              key={i}
              cx={28 * Math.cos((angle * Math.PI) / 180)}
              cy={28 * Math.sin((angle * Math.PI) / 180)}
              r="7.5"
              fill="url(#sealGreen)"
            />
          );
        })}
        {/* Main Base Disc */}
        <circle cx="0" cy="0" r="30" fill="url(#sealGreen)" />
        {/* White Inner Ring */}
        <circle cx="0" cy="0" r="23" fill="#ffffff" stroke="#16a34a" strokeWidth="1.8" />
        {/* Green Inner Shield Base */}
        <circle cx="0" cy="0" r="18" fill="url(#sealGreen)" />

        {/* Crisp White Checkmark */}
        <path
          d="M -7 0.5 L -2 5.5 L 8 -4.5"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
};
