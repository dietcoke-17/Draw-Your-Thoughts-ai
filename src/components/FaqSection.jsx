import React, { useState } from 'react';
import { ChevronDown, ShieldCheck, HelpCircle, FileText, Lock } from 'lucide-react';

const CX_FAQS = [
  {
    q: "How does Stax.ai automate annual census scrubbing?",
    a: "Stax.ai ingests payroll export files (CSV, Excel, PDF) and automatically parses employee records against your firm's plan document provisions (e.g. 21 years of age, 1,000 service hours, dual entry dates, and HCE thresholds). Flagged items are highlighted for immediate TPA review."
  },
  {
    q: "What payroll platforms does Stax.ai integrate with?",
    a: "Stax.ai integrates natively with ADP, Paychex, QuickBooks Online, Gusto, Rippling, Paylocity, and Paycom. For custom payroll providers, our smart file ingestion tool parses any structured spreadsheet format."
  },
  {
    q: "Is data shared with plan sponsors secure?",
    a: "Yes. Stax.ai is SOC 2 Type II certified and compliant with AICPA security standards. All data in transit and at rest is encrypted using bank-grade AES-256 encryption within isolated tenant vaults."
  },
  {
    q: "Can we brand the Plan Sponsor Portal with our TPA logo?",
    a: "Absolutely. The Client Portal is fully white-labeled with your TPA firm's logo, colors, custom domain, and email notification signatures."
  }
];

const TA_FAQS = [
  {
    q: "Which custodian brokerage statements are supported for Trust Accounting?",
    a: "Stax.ai supports statements from Charles Schwab, Fidelity Investments, Matrix Trust, Empower, Vanguard, Principal, and Voya. Our OCR engine accurately identifies dividend, contribution, distribution, fee, and market movement line items."
  },
  {
    q: "How does Stax.ai handle Form 5500 Schedule H and I reconciliations?",
    a: "Our trust reconciliation engine aggregates beginning/ending asset balances, net cash flows, and unrealized gains into an audit-ready Schedule H / I workpaper ready for instant export to your 5500 software."
  },
  {
    q: "How long does setup and onboarding take for a TPA firm?",
    a: "Most TPA firms are fully operational on Stax.ai within 5 business days. Our dedicated TPA onboarding team handles plan provision rule imports and team training."
  }
];

export const FaqSection = () => {
  const [activeCategory, setActiveCategory] = useState('cx');

  return (
    <section id="faq" className="py-24 bg-white border-t border-gray-100">
      <div className="site-max">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="eyebrow text-[#00BDE9] mb-3">Frequently Asked Questions</div>
          <h2 className="h2 text-[#002032] mb-4">
            Everything you need to know about Stax.ai
          </h2>
          <p className="txt-lead text-gray-600">
            Got questions about census automation, trust accounting, or security compliance? We have answers.
          </p>

          {/* Category Tabs */}
          <div className="flex justify-center gap-3 mt-8">
            <button 
              onClick={() => setActiveCategory('cx')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase transition-all ${
                activeCategory === 'cx'
                  ? 'bg-[#002032] text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Client Experience FAQ
            </button>

            <button 
              onClick={() => setActiveCategory('ta')}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase transition-all ${
                activeCategory === 'ta'
                  ? 'bg-[#002032] text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Trust Accounting FAQ
            </button>
          </div>
        </div>

        {/* Accordions Container */}
        <div className="max-w-4xl mx-auto space-y-4">
          {(activeCategory === 'cx' ? CX_FAQS : TA_FAQS).map((faq, idx) => (
            <details 
              key={idx}
              name="stax-faq"
              className="bg-white rounded-xl border border-gray-200 overflow-hidden group transition-all"
            >
              <summary className="p-6 cursor-pointer font-bold text-gray-900 flex items-center justify-between text-lg select-none list-none group-open:text-[#00BDE9] transition-colors">
                <span className="flex items-center gap-3">
                  <HelpCircle className="w-5 h-5 text-[#00BDE9] shrink-0" />
                  {faq.q}
                </span>
                <ChevronDown className="w-5 h-5 text-gray-400 group-open:rotate-180 transition-transform duration-200 shrink-0" />
              </summary>
              <div className="px-6 pb-6 pt-2 text-gray-600 text-base leading-relaxed border-t border-gray-100 bg-[#f4fcfe]/40">
                {faq.a}
              </div>
            </details>
          ))}
        </div>

        {/* SOC 2 / Security Badge Callout */}
        <div className="mt-16 max-w-2xl mx-auto bg-[#dff7fd]/50 border border-[#00BDE9]/30 rounded-2xl p-6 text-center flex items-center justify-center gap-4">
          <ShieldCheck className="w-8 h-8 text-[#00BDE9] shrink-0" />
          <div className="text-left text-xs md:text-sm text-gray-700">
            <span className="font-bold text-[#002032] font-mono">SOC 2 Type II Certified:</span> All TPA data is protected by enterprise end-to-end encryption, strict role-based access control, and continuous security audits.
          </div>
        </div>

      </div>
    </section>
  );
};

export default FaqSection;
