import React from 'react';

interface SignatureElementProps {
  customSignatureUrl?: string | null;
  className?: string;
  width?: number;
  height?: number;
}

export const SignatureElement: React.FC<SignatureElementProps> = ({
  customSignatureUrl,
  className = '',
  width = 95,
  height = 36,
}) => {
  if (customSignatureUrl) {
    return (
      <img
        src={customSignatureUrl}
        alt="Authorized Signature"
        className={`object-contain ${className}`}
        style={{ width, height, maxHeight: height }}
      />
    );
  }

  // Authentic executive signature: Prominent recognizable "J", followed by swift cursive flourish and underline stroke
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 200 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Authorized Signature: J with cursive flourish"
    >
      <g stroke="#091b3e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Prominent, clearly recognizable cursive 'J' */}
        {/* Top entry hook */}
        <path d="M 22 22 C 26 17, 34 14, 42 17 C 47 19, 46 27, 41 38 C 34 52, 26 64, 15 65 C 10 65, 7 61, 8 55 C 11 46, 23 32, 38 27" />

        {/* Stem of J looping into cursive body */}
        <path d="M 38 28 L 42 42" />

        {/* Cursive administrative scribble (fast fluid waves where individual letters are not distinct) */}
        <path d="M 43 40 C 47 34, 52 32, 57 37 C 62 42, 66 38, 71 33 C 76 28, 80 34, 85 36 C 90 38, 95 31, 101 29 C 107 27, 110 33, 116 35 C 122 37, 128 32, 134 26 C 137 23, 140 28, 142 34" />

        {/* Dynamic swift underline sweep tapering off */}
        <path
          d="M 14 58 C 45 61, 95 56, 145 49 C 165 46, 185 42, 196 38"
          strokeWidth="3.2"
        />
      </g>
    </svg>
  );
};
