import React, { useState } from 'react';
import { Calculator, ArrowRight, Clock, DollarSign, ShieldCheck, Sparkles, RefreshCcw } from 'lucide-react';

export const RoiCalculator = ({ onOpenSchedule }) => {
  const [plansCount, setPlansCount] = useState(120);

  // ROI Math metrics per plan:
  // - Avg 4.5 hours saved per plan annually on census scrubbing
  // - Avg 6.0 hours saved per plan annually on trust reconciliation
  // - Avg TPA hourly labor cost: $75/hr
  const totalHoursSaved = Math.round(plansCount * 10.5);
  const totalDollarSavings = Math.round(totalHoursSaved * 75);
  const errorReductionPercentage = 99.4;

  return (
    <section id="roi-calculator" className="py-24 bg-white border-t border-gray-100 relative overflow-hidden">
      <div className="site-max">
        
        {/* Container Box */}
        <div className="bg-[#002032] rounded-3xl p-8 md:p-14 text-white shadow-2xl relative">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Controls */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00BDE9]/15 text-[#00BDE9] text-xs font-mono font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" /> Interactive TPA ROI Calculator
              </div>

              <h2 className="h2 text-white">
                Calculate Your Firm's Annual Time & Cost Savings
              </h2>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                See how much time and money Stax.ai can save your TPA by automating annual census scrubbing, payroll ingestion, and brokerage trust statement reconciliation.
              </p>

              {/* Range Slider Control */}
              <div className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-4">
                <div className="flex justify-between items-baseline">
                  <label htmlFor="plan-slider" className="text-sm font-mono uppercase text-gray-300 font-semibold">
                    Number of Active Retirement Plans:
                  </label>
                  <span className="text-3xl font-extrabold font-mono text-[#00BDE9]">
                    {plansCount} <span className="text-sm text-gray-400 font-normal">plans</span>
                  </span>
                </div>

                <input 
                  id="plan-slider"
                  type="range"
                  min="20"
                  max="1000"
                  step="10"
                  value={plansCount}
                  onChange={(e) => setPlansCount(Number(e.target.value))}
                  className="w-full h-3 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-[#00BDE9]"
                />

                <div className="flex justify-between text-xs font-mono text-gray-400">
                  <span>20 plans</span>
                  <span>250 plans</span>
                  <span>500 plans</span>
                  <span>1,000 plans</span>
                </div>
              </div>
            </div>

            {/* Right Calculated Results Cards */}
            <div className="lg:col-span-6 space-y-4">
              
              <div className="bg-[#f4fcfe] text-[#002032] p-6 rounded-2xl border border-[#00BDE9]/30 flex items-center justify-between shadow-lg">
                <div>
                  <div className="text-xs font-mono uppercase text-gray-500 font-bold mb-1">
                    Annual Labor Hours Saved
                  </div>
                  <div className="text-4xl font-extrabold font-mono text-[#002032]">
                    {totalHoursSaved.toLocaleString()} <span className="text-lg font-normal text-gray-600">hrs/yr</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#00BDE9] text-white">
                  <Clock className="w-7 h-7" />
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono uppercase text-gray-300 font-bold mb-1">
                    Estimated Annual Operating Savings
                  </div>
                  <div className="text-4xl font-extrabold font-mono text-emerald-400">
                    ${totalDollarSavings.toLocaleString()}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <DollarSign className="w-7 h-7" />
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/15 flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono uppercase text-gray-300 font-bold mb-1">
                    Census & Audit Data Accuracy Rate
                  </div>
                  <div className="text-4xl font-extrabold font-mono text-[#00BDE9]">
                    {errorReductionPercentage}%
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#00BDE9]/20 text-[#00BDE9]">
                  <ShieldCheck className="w-7 h-7" />
                </div>
              </div>

              <div className="pt-2">
                <button 
                  onClick={onOpenSchedule}
                  className="btn-primary w-full py-4 text-base justify-center shadow-lg"
                >
                  <span>Get Custom Savings Audit for Your TPA</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default RoiCalculator;
