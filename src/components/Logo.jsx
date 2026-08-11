import React from 'react';

export const StaxLogo = ({ className = "h-7" }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* 3D Generative Canvas Icon */}
      <svg width="34" height="30" viewBox="0 0 38 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
        {/* Top layer canvas */}
        <path d="M19 2L35 10L19 18L3 10L19 2Z" fill="#00C8F0" />
        {/* Middle canvas grid */}
        <path d="M3 15L19 23L35 15" stroke="#00C8F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Bottom canvas foundation */}
        <path d="M3 20L19 28L35 20" stroke="#00C8F0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Sparkle spark point */}
        <circle cx="28" cy="8" r="2.5" fill="#FFFFFF" />
      </svg>

      {/* Brand Text */}
      <span className="font-extrabold text-lg sm:text-xl tracking-wider uppercase font-sans text-white">
        DRAW YOUR THOUGHTS<span className="text-[#00C8F0] font-normal">•</span>AI
      </span>
    </div>
  );
};

export default StaxLogo;
