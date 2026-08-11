import React from 'react';

export const MissionSection = ({ onOpenSchedule }) => {
  return (
    <section className="relative bg-[#001b29] text-white py-24 md:py-36 overflow-hidden border-t border-gray-800/60">
      
      {/* Bottom Right Isometric Canvas Stack Artwork */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] pointer-events-none opacity-35">
        <svg className="w-full h-full" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="#00c8f0" strokeWidth="1.2" opacity="0.6">
            {[...Array(18)].map((_, i) => (
              <path 
                key={i} 
                d={`M ${180 + i * 22} ${380 - i * 14} L ${380 + i * 22} ${260 - i * 14} L ${580 + i * 22} ${340 - i * 14} L ${380 + i * 22} ${460 - i * 14} Z`} 
                fill="#002538"
                fillOpacity="0.4"
              />
            ))}
          </g>
        </svg>
      </div>

      <div className="site-max relative z-10">
        <div className="max-w-4xl">
          
          {/* Main Headline Statement */}
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.18] mb-10">
            Creators using Draw Your Thoughts AI{' '}
            <span className="inline-flex items-center align-baseline mx-1.5 translate-y-1">
              <svg width="34" height="28" viewBox="0 0 36 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="inline-block shrink-0">
                <path d="M18 2L34 10L18 18L2 10L18 2Z" fill="#00C8F0" />
                <path d="M2 15L18 23L34 15" stroke="#00C8F0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 20L18 28L34 20" stroke="#00C8F0" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>{' '}
            are scaling faster than ever — automating visual asset generation, eliminating repetitive drafting, and delivering extraordinary designs that clients love.
          </h2>

          {/* Our Mission Button */}
          <div>
            <button 
              onClick={onOpenSchedule}
              className="btn-outline-cyan-thin text-xs font-mono font-bold uppercase tracking-wider px-5 py-2.5 rounded hover:bg-[#00c8f0] hover:text-[#001b29] transition-all"
            >
              Our Mission
            </button>
          </div>

        </div>
      </div>

    </section>
  );
};

export default MissionSection;
