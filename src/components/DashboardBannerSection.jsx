import React from 'react';

export const DashboardBannerSection = () => {
  return (
    <section className="relative bg-[#001b29] text-white min-h-[550px] md:min-h-[680px] flex flex-col justify-between py-20 overflow-hidden border-t border-gray-800/50">
      
      {/* Cyan Ambient Spotlight Glow */}
      <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] bg-[#00c8f0]/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Sweeping 3D Arch Curve of Stacked Canvas Sheets */}
      <div className="absolute inset-0 w-full h-full pointer-events-none opacity-40">
        <svg className="w-full h-full" viewBox="0 0 1200 700" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
          <g stroke="#00c8f0" strokeWidth="1.2" opacity="0.65">
            {[...Array(38)].map((_, i) => {
              const t = i / 38;
              const angle = t * Math.PI * 0.85;
              const cx = 950 - Math.sin(angle) * 350 + i * 4;
              const cy = 80 + (1 - Math.cos(angle)) * 260 + i * 6;
              const w = 180;
              const h = 120;
              
              return (
                <path 
                  key={i} 
                  d={`M ${cx} ${cy} L ${cx + w} ${cy - 40} L ${cx + w + 40} ${cy + h - 40} L ${cx + 40} ${cy + h} Z`} 
                  fill="#00283c"
                  fillOpacity="0.35"
                />
              );
            })}
          </g>
        </svg>
      </div>

      <div className="site-max relative z-10 my-auto">
        {/* Bottom Left Statement Text for Draw Your Thoughts AI */}
        <div className="max-w-xl mt-40">
          <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed font-normal">
            Stay in creative flow—generate vector art, prototype interactive UIs, and transform napkin sketches into production-ready assets, all from one powerful canvas.
          </p>
        </div>
      </div>

    </section>
  );
};

export default DashboardBannerSection;
