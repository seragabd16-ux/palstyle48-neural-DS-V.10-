import React from 'react';

export const BrandLogo = ({ className = "h-8", showText = true }: { className?: string, showText?: boolean }) => {
  return (
    <svg viewBox={showText ? "0 0 420 100" : "0 0 100 100"} fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      {/* Icon */}
      <g transform="translate(10, 10) scale(0.8)">
        <path d="M 50 5 L 95 50 L 50 95 L 5 50 Z" fill="none" stroke="currentColor" strokeWidth="6" strokeLinejoin="round"/>
        <ellipse cx="5" cy="50" rx="12" ry="22" fill="currentColor" transform="rotate(-25 5 50)"/>
        <ellipse cx="95" cy="50" rx="12" ry="22" fill="currentColor" transform="rotate(25 95 50)"/>
      </g>
      
      {showText && (
        <>
          {/* Text PALSTYL */}
          <text x="100" y="74" fontFamily="Inter, sans-serif" fontWeight="900" fontSize="68" fill="currentColor" letterSpacing="2">PALSTYL</text>
          
          {/* Stylized E */}
          <g transform="translate(375, 24)">
            {/* Red vertical bar */}
            <rect x="0" y="0" width="12" height="50" fill="#EE2A35" rx="3"/>
            {/* Black top bar */}
            <rect x="16" y="0" width="28" height="12" fill="#111111" stroke="currentColor" strokeWidth="1.5" rx="3"/>
            {/* White middle bar */}
            <rect x="16" y="19" width="28" height="12" fill="#FFFFFF" stroke="#111111" strokeWidth="0.5" rx="3"/>
            {/* Green bottom bar */}
            <rect x="16" y="38" width="28" height="12" fill="#009736" rx="3"/>
          </g>
        </>
      )}
    </svg>
  );
};
