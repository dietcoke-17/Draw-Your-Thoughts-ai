import React from 'react';
import { StaxLogo } from './Logo';
import { ChevronUp, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

export const Footer = ({ onOpenSchedule, onOpenLogin, onOpenEbook }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#001724] text-white pt-16 pb-12 overflow-hidden border-t border-gray-800" role="contentinfo" aria-label="Site footer">
      <div className="site-max relative z-10">
        
        {/* Top Action Bar */}
        <div className="flex items-center justify-between pb-10 border-b border-[#00C8F0]/20">
          <StaxLogo />

          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[#00C8F0] hover:text-white px-4 py-2 rounded-full border border-[#00C8F0]/30 hover:bg-[#00C8F0]/15 transition-all group"
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ChevronUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>

        {/* 5-Column Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 py-14 border-b border-[#00C8F0]/20 text-sm">
          
          {/* Column 1 */}
          <div>
            <h4 className="font-mono text-xs uppercase text-[#00C8F0] font-bold tracking-wider mb-5">
              Products
            </h4>
            <ul className="space-y-3 font-medium text-xs">
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">AI Sketch Canvas</a></li>
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Vector Art Engine</a></li>
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Prompt to Code</a></li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h4 className="font-mono text-xs uppercase text-[#00C8F0] font-bold tracking-wider mb-5">
              Solutions
            </h4>
            <ul className="space-y-3 font-medium text-xs">
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Napkin Sketch to 3D</a></li>
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Wireframe to UI Prototype</a></li>
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Mind Map Code Generator</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="font-mono text-xs uppercase text-[#00C8F0] font-bold tracking-wider mb-5">
              Company
            </h4>
            <ul className="space-y-3 font-medium text-xs">
              <li><a href="#mission" className="uline text-gray-300 hover:text-white">About Draw Your Thoughts</a></li>
              <li><button onClick={onOpenSchedule} className="uline text-gray-300 hover:text-white text-left">Start Free Trial</button></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h4 className="font-mono text-xs uppercase text-[#00C8F0] font-bold tracking-wider mb-5">
              Resources
            </h4>
            <ul className="space-y-3 font-medium text-xs">
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">AI Creator Library</a></li>
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Documentation</a></li>
              <li><a href="#hero" className="uline text-gray-300 hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Column 5 */}
          <div>
            <h4 className="font-mono text-xs uppercase text-[#00C8F0] font-bold tracking-wider mb-5">
              Contact
            </h4>
            <ul className="space-y-3 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#00C8F0] shrink-0" />
                <a href="mailto:hello@drawyourthoughts.ai" className="hover:text-white font-mono">hello@drawyourthoughts.ai</a>
              </li>
              <li className="pt-2">
                <button 
                  onClick={onOpenLogin}
                  className="font-mono text-[11px] uppercase font-bold text-[#00C8F0] bg-[#00C8F0]/15 border border-[#00C8F0]/30 px-4 py-2 rounded hover:bg-[#00C8F0] hover:text-[#001b29] transition-colors"
                >
                  Creator Login
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-400 font-mono">
          <div>
            <p>Copyright © 2019-2026 Draw Your Thoughts AI, Inc. All rights reserved.</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-3 py-1 bg-white/10 rounded border border-white/15 text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#00C8F0]" />
              <span>ENTERPRISE AI SECURE</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
