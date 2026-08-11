import React, { useState } from 'react';
import { StaxLogo } from './Logo';
import { ArrowRight, Menu, X } from 'lucide-react';

export const Navbar = ({ onOpenSchedule, onOpenLogin }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#001b29] border-b border-gray-800/80 py-4">
      <div className="site-max flex items-center justify-between">
        
        {/* Left: Brand Logo */}
        <a href="#" className="flex items-center gap-2">
          <StaxLogo />
        </a>

        {/* Center: Navigation Links */}
        <nav className="hidden lg:flex items-center gap-9 font-mono text-[11px] font-semibold tracking-widest text-gray-300">
          <a href="#products" className="hover:text-[#00C8F0] transition-colors uppercase">
            PRODUCTS
          </a>

          <a href="#solutions" className="hover:text-[#00C8F0] transition-colors uppercase">
            SOLUTIONS
          </a>

          <a href="#showcase" className="hover:text-[#00C8F0] transition-colors uppercase">
            SHOWCASE
          </a>

          <a href="#company" className="hover:text-[#00C8F0] transition-colors uppercase">
            COMPANY
          </a>

          <a href="#resources" className="hover:text-[#00C8F0] transition-colors uppercase">
            RESOURCES
          </a>
        </nav>

        {/* Right: LOGIN & Start Drawing Button */}
        <div className="hidden lg:flex items-center gap-6">
          <button 
            onClick={onOpenLogin}
            className="font-mono text-xs uppercase tracking-widest font-semibold text-gray-200 hover:text-[#00C8F0] transition-colors"
          >
            LOGIN
          </button>

          <button 
            onClick={onOpenSchedule}
            className="btn-solid-cyan"
          >
            <span>Start Drawing</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#001b29]" />
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-gray-200 hover:bg-white/10 rounded transition-colors"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#001724] border-t border-gray-800 px-6 py-6 space-y-4 font-mono text-xs uppercase tracking-widest">
          <a href="#products" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-200 hover:text-[#00C8F0]">
            PRODUCTS
          </a>
          <a href="#solutions" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-200 hover:text-[#00C8F0]">
            SOLUTIONS
          </a>
          <a href="#showcase" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-200 hover:text-[#00C8F0]">
            SHOWCASE
          </a>
          <a href="#company" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-200 hover:text-[#00C8F0]">
            COMPANY
          </a>
          <a href="#resources" onClick={() => setMobileOpen(false)} className="block py-2 text-gray-200 hover:text-[#00C8F0]">
            RESOURCES
          </a>

          <div className="pt-4 border-t border-gray-800 flex flex-col gap-3">
            <button 
              onClick={() => { setMobileOpen(false); onOpenLogin(); }}
              className="w-full btn-outline-cyan-thin justify-center"
            >
              LOGIN
            </button>
            <button 
              onClick={() => { setMobileOpen(false); onOpenSchedule(); }}
              className="w-full btn-solid-cyan justify-center"
            >
              <span>Start Drawing</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
