import React, { useState } from 'react';
import { 
  Workflow, 
  TrendingUp, 
  ShieldCheck, 
  Inbox, 
  Lock, 
  ArrowRight, 
  CheckCircle2,
  Sparkles,
  Zap,
  BarChart,
  FileCheck
} from 'lucide-react';

const SOLUTIONS_DATA = [
  {
    id: 'onboarding',
    title: 'Automate New Plan-Sponsor Deal Flow and Onboarding',
    shortTitle: 'Deal Flow & Onboarding',
    desc: 'Streamline deal management, onboarding, and payroll data collection with a modern, automated workflow that saves time and reduces friction.',
    icon: Workflow,
    metrics: '75% Faster Onboarding',
    highlights: [
      'Automated onboarding checklists for plan sponsors',
      'Instant document request triggers and tracking',
      'Seamless payroll system authorization setup'
    ],
    diagramTitle: 'Onboarding Workflow Matrix',
    diagramData: [
      { step: '01', title: 'Sponsor Agreement', status: 'Completed', detail: 'Digital signature captured' },
      { step: '02', title: 'Payroll API Connect', status: 'Live', detail: 'ADP / QuickBooks connected' },
      { step: '03', title: 'Census Scrub Rules', status: 'Active', detail: 'Plan document provisions loaded' }
    ]
  },
  {
    id: 'reconciliation',
    title: 'Boost Margins with Automated Trust Reconciliation',
    shortTitle: 'Trust Reconciliation',
    desc: 'Scale high-margin services with AI-driven brokerage statement processing, automated reconciliation, and audit-ready compliance—without the manual work.',
    icon: TrendingUp,
    metrics: '90% Time Saved per Reconciliation',
    highlights: [
      'AI OCR parses Schwab, Fidelity, Matrix & Empower PDFs',
      'Auto-matches dividend, contribution, and distribution lines',
      'Generates Form 5500 Schedule H / I audit workpapers'
    ],
    diagramTitle: 'Brokerage Statement Parsing',
    diagramData: [
      { step: '01', title: 'Statement Upload', status: 'Parsed', detail: '100% text recognition' },
      { step: '02', title: 'Line Matching', status: 'Matched', detail: '0 unallocated dollars' },
      { step: '03', title: 'Audit Export', status: 'Ready', detail: 'Schedule H workpaper created' }
    ]
  },
  {
    id: 'payroll',
    title: 'Seamless 3(16) Payroll Processing & Compliance',
    shortTitle: '3(16) Payroll Compliance',
    desc: 'Eliminate manual payroll submissions with live payroll data, automated 3(16) task tracking, and real-time compliance insights in one platform.',
    icon: ShieldCheck,
    metrics: 'Zero Manual Data Entry',
    highlights: [
      'Direct API sync with top payroll providers',
      'Automated 3(16) fiduciary task tracking and alerts',
      'Real-time contribution discrepancy notifications'
    ],
    diagramTitle: 'Live Payroll Processing Monitor',
    diagramData: [
      { step: '01', title: 'Payroll Ingest', status: 'Active', detail: 'Pay period 08/15 synced' },
      { step: '02', title: 'Deferral Check', status: 'Passed', detail: 'Matched plan election caps' },
      { step: '03', title: 'Fiduciary Log', status: 'Logged', detail: 'Timestamped 3(16) approval' }
    ]
  },
  {
    id: 'inbox',
    title: 'Integrated Smart Inbox for Seamless Communications',
    shortTitle: 'Integrated Smart Inbox',
    desc: 'Centralize emails, client messages, and meeting notes in one AI-powered inbox that prioritizes tasks and turns conversations into actions.',
    icon: Inbox,
    metrics: 'Smart Priority Sorting',
    highlights: [
      'Auto-links email threads to plan sponsor records',
      'Extracts census updates directly from client messages',
      'AI draft responses tailored for TPA compliance'
    ],
    diagramTitle: 'Smart AI Inbox Categorization',
    diagramData: [
      { step: '01', title: 'Incoming Email', status: 'Linked', detail: 'Plan #042 - Census file attached' },
      { step: '02', title: 'AI Extraction', status: 'Processed', detail: 'Detected 3 new hires' },
      { step: '03', title: 'Task Creation', status: 'Assigned', detail: 'Assigned to TPA Administrator' }
    ]
  },
  {
    id: 'portal',
    title: 'Securely Share Files with Plan Sponsors',
    shortTitle: 'Secure Plan Sponsor Portal',
    desc: 'Ditch email for a secure, white-label Client Portal that simplifies file sharing, document requests, and compliance-ready recordkeeping.',
    icon: Lock,
    metrics: 'SOC 2 Type II Encrypted',
    highlights: [
      'White-label portal with your TPA firm logo',
      'Encrypted vault for 5500 filings & census reports',
      'Audit log tracking when sponsors view or download files'
    ],
    diagramTitle: 'Plan Sponsor Document Vault',
    diagramData: [
      { step: '01', title: '5500 Draft', status: 'Uploaded', detail: 'Awaiting sponsor signature' },
      { step: '02', title: 'Annual Census', status: 'Received', detail: 'Encrypted submission' },
      { step: '03', title: 'Audit Trail', status: 'Recorded', detail: 'Access logged with IP' }
    ]
  }
];

export const SolutionsSection = ({ onOpenSchedule }) => {
  const [selectedSolution, setSelectedSolution] = useState(SOLUTIONS_DATA[0]);

  return (
    <section id="use-cases" className="py-24 bg-[#f4fcfe] border-t border-gray-100">
      <div className="site-max">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="eyebrow text-[#00BDE9] mb-3">TPA Use Cases & Solutions</div>
          <h2 className="h2 text-[#002032] mb-4">
            Solutions tailored for TPAs. Engineered for productivity.
          </h2>
          <p className="txt-lead text-gray-600">
            Discover how Stax.ai solves critical operational bottlenecks across retirement plan administration.
          </p>
        </div>

        {/* Interactive Matrix Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Solution Selector List (Left Column) */}
          <div className="lg:col-span-5 space-y-3">
            {SOLUTIONS_DATA.map((solution) => {
              const IconComponent = solution.icon;
              const isSelected = selectedSolution.id === solution.id;

              return (
                <button
                  key={solution.id}
                  onClick={() => setSelectedSolution(solution)}
                  className={`w-full text-left p-5 rounded-xl border transition-all flex items-start gap-4 ${
                    isSelected
                      ? 'bg-white border-[#00BDE9] shadow-md ring-1 ring-[#00BDE9]'
                      : 'bg-white/60 border-gray-200/80 hover:bg-white hover:border-gray-300'
                  }`}
                >
                  <div className={`p-2.5 rounded-lg shrink-0 transition-colors ${
                    isSelected ? 'bg-[#00BDE9] text-white' : 'bg-gray-100 text-gray-600'
                  }`}>
                    <IconComponent className="w-5 h-5" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className={`text-base font-bold truncate ${
                        isSelected ? 'text-[#002032]' : 'text-gray-800'
                      }`}>
                        {solution.shortTitle}
                      </div>
                      <span className="font-mono text-[10px] uppercase font-bold text-[#00BDE9] bg-[#00BDE9]/10 px-2 py-0.5 rounded shrink-0">
                        {solution.metrics}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 line-clamp-2">
                      {solution.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Solution Detail Panel (Right Column) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-200 p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center gap-2 text-[#00BDE9] font-mono text-xs uppercase font-bold mb-4">
              <Sparkles className="w-4 h-4" /> Live Interactive Solution Spotlight
            </div>

            <h3 className="h3 text-[#002032] mb-4">
              {selectedSolution.title}
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed">
              {selectedSolution.desc}
            </p>

            {/* Key Feature Highlights */}
            <div className="space-y-3 mb-8">
              {selectedSolution.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-sm text-gray-800 font-medium">
                  <div className="w-5 h-5 rounded-full bg-[#00BDE9]/15 text-[#00BDE9] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Interactive Workflow Visualizer */}
            <div className="bg-[#002032] rounded-xl p-5 text-white mb-8 border border-gray-800">
              <div className="flex items-center justify-between border-b border-gray-800 pb-3 mb-4">
                <span className="font-mono text-xs uppercase text-[#00BDE9] font-bold">
                  {selectedSolution.diagramTitle}
                </span>
                <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                  <Zap className="w-3 h-3 fill-current" /> Live Sync Active
                </span>
              </div>

              <div className="space-y-3">
                {selectedSolution.diagramData.map((row, idx) => (
                  <div key={idx} className="bg-white/5 p-3 rounded-lg flex items-center justify-between border border-white/10 text-xs">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-gray-400 font-bold">{row.step}</span>
                      <span className="font-semibold text-white">{row.title}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-400 text-[11px] font-mono">{row.detail}</span>
                      <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 font-mono font-bold rounded">
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-100">
              <span className="text-xs font-mono text-gray-500">
                Ready to transform your TPA operations?
              </span>
              <button 
                onClick={onOpenSchedule}
                className="btn-primary text-xs px-5 py-2.5"
              >
                <span>Schedule a Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
