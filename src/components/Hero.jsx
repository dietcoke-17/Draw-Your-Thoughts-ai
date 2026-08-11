import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero = ({ onOpenSchedule, onOpenVideo }) => {
  return (
    <section className="bg-[#001b29] text-white pt-16 pb-12 md:pt-24 md:pb-16 overflow-hidden">
      <div className="site-max">
        
        {/* Main Headline & Subtitle matching layout */}
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]">
            Trusted by 8 of Top 10 Creative Studios
          </h1>
          
          <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-2xl mx-auto font-normal leading-relaxed mb-8">
            Convert text prompts, napkin sketches, and raw ideas into stunning visual art, interactive prototypes, and production code—all powered by real-time generative AI.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button 
              onClick={onOpenSchedule}
              className="btn-solid-cyan text-sm font-bold px-6 py-3"
            >
              <span>Start Drawing Free</span>
              <ArrowRight className="w-4 h-4 text-[#001b29]" />
            </button>

            <button 
              onClick={onOpenVideo}
              className="btn-outline-cyan-thin text-sm font-semibold px-6 py-3"
            >
              <span>Explore Showcase</span>
            </button>
          </div>
        </div>

        {/* 4 Graphic Cards displaying 3D Generative Canvas Wireframes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 my-12">
          
          {/* Card 1: Napkin Sketch to 3D */}
          <div className="relative aspect-[16/13] rounded-2xl bg-[#00c8f0] overflow-hidden shadow-xl group hover:scale-[1.02] transition-transform duration-300">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#001b29" strokeWidth="1.5" opacity="0.85">
                {[...Array(14)].map((_, i) => (
                  <path 
                    key={i} 
                    d={`M ${30 + i * 7} 210 L ${150} ${40 + i * 8} L ${270 - i * 7} 210`} 
                    fill="none" 
                  />
                ))}
                <line x1="30" y1="210" x2="150" y2="40" />
                <line x1="270" y1="210" x2="150" y2="40" />
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 bg-[#001b29]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-mono font-bold text-white uppercase">
              Sketch to 3D Render
            </div>
          </div>

          {/* Card 2: Mind Map to Code */}
          <div className="relative aspect-[16/13] rounded-2xl bg-[#00c8f0] overflow-hidden shadow-xl group hover:scale-[1.02] transition-transform duration-300">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#001b29" strokeWidth="1.5" opacity="0.85">
                {[...Array(16)].map((_, i) => (
                  <path 
                    key={i} 
                    d={`M ${20 + i * 8} 220 Q 150 ${20 + i * 9} ${280 - i * 8} 220`} 
                    fill="none" 
                  />
                ))}
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 bg-[#001b29]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-mono font-bold text-white uppercase">
              Mind Map to Code
            </div>
          </div>

          {/* Card 3: Wireframe to UI */}
          <div className="relative aspect-[16/13] rounded-2xl bg-[#00c8f0] overflow-hidden shadow-xl group hover:scale-[1.02] transition-transform duration-300">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#001b29" strokeWidth="1.5" opacity="0.85">
                {[...Array(14)].map((_, i) => (
                  <rect 
                    key={i} 
                    x={40 + i * 7} 
                    y={30 + i * 8} 
                    width={220 - i * 14} 
                    height={160 - i * 12} 
                    rx="4"
                    fill="none"
                  />
                ))}
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 bg-[#001b29]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-mono font-bold text-white uppercase">
              Wireframe to UI Prototype
            </div>
          </div>

          {/* Card 4: Concept to Production */}
          <div className="relative aspect-[16/13] rounded-2xl bg-[#00c8f0] overflow-hidden shadow-xl group hover:scale-[1.02] transition-transform duration-300">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 300 240" fill="none" xmlns="http://www.w3.org/2000/svg">
              <g stroke="#001b29" strokeWidth="1.5" opacity="0.85">
                {[...Array(14)].map((_, i) => (
                  <path 
                    key={i} 
                    d={`M ${20 + i * 10} ${20 + i * 6} L ${280 - i * 6} ${40 + i * 8} L ${200 - i * 8} ${230 - i * 4}`} 
                    fill="none" 
                  />
                ))}
              </g>
            </svg>
            <div className="absolute bottom-3 left-3 bg-[#001b29]/80 backdrop-blur-md px-3 py-1 rounded text-[11px] font-mono font-bold text-white uppercase">
              Concept to Production
            </div>
          </div>

        </div>

        {/* News Bar at Bottom */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-gray-800/80 text-xs sm:text-sm">
          <div className="flex items-center gap-3">
            <span className="px-3 py-0.5 rounded-full border border-[#00c8f0] text-[#00c8f0] font-mono text-xs uppercase font-bold tracking-wider">
              NEWS
            </span>
            <span className="text-gray-300 font-medium">
              8 of the Top 10 Creative Studios Choose Draw Your Thoughts AI to Power Innovation and Production
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
