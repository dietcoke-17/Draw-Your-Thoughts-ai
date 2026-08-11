import React, { useState } from 'react';
import { 
  Users, 
  Calculator, 
  ArrowRight, 
  CheckCircle, 
  ShieldCheck, 
  FileSpreadsheet, 
  BrainCircuit,
  Workflow,
  Sparkles
} from 'lucide-react';

export const ProductsSection = ({ onOpenSchedule }) => {
  const [activeProduct, setActiveProduct] = useState('cx');

  return (
    <section id="products" className="py-24 bg-white border-t border-gray-100">
      <div className="site-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow text-[#00BDE9] mb-3">Our Core Products</div>
          <h2 className="h2 text-[#002032] mb-4">
            Engineered specifically for Third Party Administrators
          </h2>
          <p className="txt-lead text-gray-600">
            Combine powerful AI document processing with purpose-built TPA administrative workflows.
          </p>
        </div>

        {/* Dual Product Toggle / Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          
          {/* Card 1: Client Experience (CX) */}
          <div 
            onClick={() => setActiveProduct('cx')}
            className={`p-8 rounded-2xl border transition-all cursor-pointer ${
              activeProduct === 'cx' 
                ? 'bg-[#f4fcfe] border-[#00BDE9] shadow-lg ring-1 ring-[#00BDE9]' 
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-3.5 rounded-xl bg-[#00BDE9] text-white">
                <Users className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs uppercase px-3 py-1 bg-white border border-gray-200 rounded-full font-bold text-[#002032]">
                Product 01
              </span>
            </div>

            <h3 className="h3 text-[#002032] mb-3">Client Experience (CX)</h3>
            <p className="text-gray-600 mb-6 font-medium">
              Seamless collaboration, effortless census administration, and automated payroll scrubbing based on plan document provisions.
            </p>

            <ul className="space-y-3 mb-8 text-sm text-gray-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#00BDE9] shrink-0" />
                <span>Automated Census Collection & Scrubbing Rules</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#00BDE9] shrink-0" />
                <span>White-Label Plan Sponsor Document Portal</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#00BDE9] shrink-0" />
                <span>Live Payroll Data Integration & 3(16) Task Tracking</span>
              </li>
            </ul>

            <button 
              onClick={onOpenSchedule}
              className="btn-outline-cyan w-full justify-center"
            >
              <span>Explore CX Features</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Trust Accounting (TA) */}
          <div 
            onClick={() => setActiveProduct('ta')}
            className={`p-8 rounded-2xl border transition-all cursor-pointer ${
              activeProduct === 'ta' 
                ? 'bg-[#f4fcfe] border-[#00BDE9] shadow-lg ring-1 ring-[#00BDE9]' 
                : 'bg-white border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="p-3.5 rounded-xl bg-[#002032] text-[#00BDE9]">
                <Calculator className="w-6 h-6" />
              </div>
              <span className="font-mono text-xs uppercase px-3 py-1 bg-white border border-gray-200 rounded-full font-bold text-[#002032]">
                Product 02
              </span>
            </div>

            <h3 className="h3 text-[#002032] mb-3">Trust Accounting (TA)</h3>
            <p className="text-gray-600 mb-6 font-medium">
              Automate trust accounting—streamline reconciliations, eliminate manual calculation errors, and save hours every month.
            </p>

            <ul className="space-y-3 mb-8 text-sm text-gray-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#00BDE9] shrink-0" />
                <span>AI Brokerage Statement OCR & Data Extraction</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#00BDE9] shrink-0" />
                <span>Automated Cash & Asset Transaction Reconciliation</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-4 h-4 text-[#00BDE9] shrink-0" />
                <span>Form 5500 Schedule H / I Audit-Ready Reporting</span>
              </li>
            </ul>

            <button 
              onClick={onOpenSchedule}
              className="btn-outline-cyan w-full justify-center"
            >
              <span>Explore TA Features</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Highlight Banner matching Stax Census Banner */}
        <div className="bg-[#002032] rounded-2xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#00BDE9]/10 rounded-full blur-2xl"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-[#00BDE9] font-mono text-xs uppercase tracking-wider mb-2 font-semibold">
                <Sparkles className="w-4 h-4" /> Census Automation Banner
              </div>
              <h3 className="text-2xl md:text-3xl font-extrabold mb-3">
                Automate your Census Workflow.
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                Simplify annual census collection through effortless payroll data gathering and automated scrubbing based on plan document provisions.
              </p>
            </div>

            <button 
              onClick={onOpenSchedule}
              className="btn-primary whitespace-nowrap px-6 py-3 text-sm shrink-0"
            >
              <span>Book a Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
