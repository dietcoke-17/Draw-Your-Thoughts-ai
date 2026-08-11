import React from 'react';
import { BookOpen, Download, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const EbookSection = ({ onOpenEbook }) => {
  return (
    <section id="ebook" className="py-20 bg-gradient-to-br from-[#002032] via-[#002a42] to-[#001522] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#00BDE9]/15 rounded-full blur-3xl pointer-events-none"></div>

      <div className="site-max relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Ebook Graphic Mockup (Left) */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group cursor-pointer" onClick={onOpenEbook}>
              {/* Glow backdrop */}
              <div className="absolute -inset-2 bg-gradient-to-r from-[#00BDE9] to-cyan-400 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-300"></div>
              
              {/* Ebook Cover Mockup */}
              <div className="relative bg-[#002032] border-2 border-[#00BDE9] rounded-2xl p-8 shadow-2xl text-center w-72 h-[380px] flex flex-col justify-between items-center select-none">
                <div className="w-full flex justify-between items-center text-xs font-mono text-[#00BDE9]">
                  <span>STAX.AI GUIDE</span>
                  <BookOpen className="w-4 h-4" />
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-mono uppercase tracking-widest text-cyan-300">Free Industry Report</div>
                  <h3 className="text-xl font-extrabold text-white leading-tight">
                    Discover how AI simplifies life for TPAs
                  </h3>
                  <p className="text-[11px] text-gray-300 font-mono">
                    Unlocking Human-AI Synergy in 401(k) Administration
                  </p>
                </div>

                <div className="w-full pt-4 border-t border-gray-800 flex items-center justify-between text-xs font-mono text-[#00BDE9] font-bold">
                  <span>PDF DOWNLOAD</span>
                  <Download className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>

          {/* Ebook Text & Lead Callout (Right) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00BDE9]/15 text-[#00BDE9] text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Free TPA Industry E-Book
            </div>

            <h2 className="h2 text-white">
              Discover how AI simplifies life for TPAs
            </h2>

            <p className="text-gray-300 text-base leading-relaxed">
              Download your free comprehensive guide on leveraging artificial intelligence, census automation, and automated trust reconciliation to modernise retirement plan administration.
            </p>

            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sm text-gray-200">
                <CheckCircle2 className="w-5 h-5 text-[#00BDE9] shrink-0" />
                <span>How top TPAs scale plan capacity without increasing overhead</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-200">
                <CheckCircle2 className="w-5 h-5 text-[#00BDE9] shrink-0" />
                <span>Standard operating procedures for AI-assisted census scrubbing</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-gray-200">
                <CheckCircle2 className="w-5 h-5 text-[#00BDE9] shrink-0" />
                <span>Eliminating Form 5500 trust reconciliation errors cleanly</span>
              </div>
            </div>

            <div className="pt-4">
              <button 
                onClick={onOpenEbook}
                className="btn-primary text-base px-8 py-4 shadow-xl"
              >
                <Download className="w-5 h-5" />
                <span>Download Free E-Book (PDF)</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default EbookSection;
