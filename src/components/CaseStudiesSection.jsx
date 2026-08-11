import React, { useState } from 'react';
import { Quote, ArrowRight, X, Building2, CheckCircle2, Star } from 'lucide-react';

const CASE_STUDIES = [
  {
    id: 'birdseye',
    firm: 'Birdseye Pension Group',
    speaker: 'Michael Moore, Founder',
    title: "We’re Doing It Our Way: It’s Working For Us",
    quote: "Stax.ai allowed our team to handle 40% more plans during tax season without hiring extra administrative temp staff.",
    metrics: '+40% Capacity Increase',
    detail: "Birdseye Pension Group integrated Stax.ai to automate complex census scrubbing across multi-tier plan documents. The result was zero backlog during peak annual administration season.",
    image: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'crossplans',
    firm: 'CrossPlans',
    speaker: 'Sarah Lin, Lead Accountant',
    title: "This AI Thinks Like An Accountant – And Saves CrossPlans Hours Every Month",
    quote: "The trust reconciliation feature parses 80-page brokerage statements with complete precision. What took 3 hours now takes under 5 minutes.",
    metrics: '95% Time Reduction in Trust Recon',
    detail: "CrossPlans replaced manual spreadsheet reconciliations with Stax.ai Trust Accounting. Automatic transaction matching freed up senior accountants for high-value consulting.",
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'planperfect',
    firm: 'PlanPerfect',
    speaker: 'David Miller, Operations Director',
    title: "Frictionless Admin: A Myth No Longer",
    quote: "Plan sponsors love the white-label portal. Census collection compliance reached 98% before the first deadline notification.",
    metrics: '98% On-Time Census Submission',
    detail: "PlanPerfect eliminated endless follow-up emails by giving plan sponsors an intuitive portal to upload payroll files and review census flags in real time.",
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'hunter',
    firm: 'Hunter Benefits',
    speaker: 'Rachel Hunter, Managing Director',
    title: "Compliance Geeks: 401(k)s Meet The Wizard of Middle Earth",
    quote: "Stax.ai's 3(16) task tracking ensures we never miss a fiduciary deadline or deferral cap check.",
    metrics: '100% Audit Readiness',
    detail: "Hunter Benefits uses Stax.ai to automate live 3(16) fiduciary compliance monitoring across 200+ employer 401(k) plans.",
    image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'evergreen',
    firm: 'Evergreen Retirement',
    speaker: 'Arthur Vance, Chief Actuary',
    title: "Hard Questions: A Math Nerd Finds Easy Answers",
    quote: "The AI logic handles complex dual-entry dates, HCE determinations, and top-heavy testing edge cases effortlessly.",
    metrics: 'Instant Actuarial Exports',
    detail: "Evergreen Retirement leveraged Stax.ai rules engines to automate edge-case census calculations that used to require manual actuarial review.",
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'
  }
];

export const CaseStudiesSection = ({ onOpenSchedule }) => {
  const [activeModalStudy, setActiveModalStudy] = useState(null);

  return (
    <section id="case-studies" className="py-24 bg-white border-t border-gray-100">
      <div className="site-max">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow text-[#00BDE9] mb-3">TPA Success Stories</div>
          <h2 className="h2 text-[#002032] mb-4">
            Trusted by leading TPAs across America
          </h2>
          <p className="txt-lead text-gray-600">
            Read how retirement plan administrators save hundreds of hours and boost profit margins with Stax.ai.
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {CASE_STUDIES.map((study) => (
            <div 
              key={study.id}
              className="bg-white border border-gray-200 rounded-2xl p-7 flex flex-col justify-between hover:border-[#00BDE9] hover:shadow-xl transition-all group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs uppercase font-bold text-[#00BDE9] bg-[#00BDE9]/10 px-3 py-1 rounded-full">
                    {study.firm}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded">
                    {study.metrics}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#00BDE9] transition-colors leading-snug">
                  "{study.title}"
                </h3>

                <p className="text-sm text-gray-600 italic mb-6">
                  "{study.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <span className="text-xs font-mono text-gray-500 font-semibold">{study.speaker}</span>
                <button 
                  onClick={() => setActiveModalStudy(study)}
                  className="text-xs font-mono uppercase text-[#00BDE9] font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  Read Story <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {activeModalStudy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setActiveModalStudy(null)}
              className="absolute top-5 right-5 p-2 text-gray-400 hover:text-gray-800 rounded-full hover:bg-gray-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-2 text-[#00BDE9] font-mono text-xs uppercase font-bold mb-2">
              <Building2 className="w-4 h-4" /> TPA Case Study Breakdown
            </div>

            <h3 className="h3 text-[#002032] mb-2">
              {activeModalStudy.firm}
            </h3>
            <div className="text-sm font-mono text-gray-500 mb-6">{activeModalStudy.speaker}</div>

            <div className="bg-[#f4fcfe] border border-[#00BDE9]/30 rounded-xl p-5 mb-6 text-gray-800 italic font-medium">
              "{activeModalStudy.quote}"
            </div>

            <h4 className="font-bold text-gray-900 mb-2">Operational Impact:</h4>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              {activeModalStudy.detail}
            </p>

            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center justify-between mb-6">
              <span className="font-mono text-xs uppercase font-bold text-emerald-800">Verified Result</span>
              <span className="font-mono text-lg font-extrabold text-emerald-700">{activeModalStudy.metrics}</span>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
              <button 
                onClick={() => { setActiveModalStudy(null); onOpenSchedule(); }}
                className="btn-primary text-xs px-6 py-3"
              >
                <span>Schedule a Call Like {activeModalStudy.firm}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default CaseStudiesSection;
