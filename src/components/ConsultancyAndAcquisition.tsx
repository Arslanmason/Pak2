import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ConsultancyAndAcquisition() {
  const consultancySteps = [
    { num: '01', title: 'Client Enquiry', desc: 'Initial briefing to understand vessel issues, operational targets, or survey goals.' },
    { num: '02', title: 'Information Review', desc: 'Audit of vessel specifications, general arrangement drawings, and class records.' },
    { num: '03', title: 'Technical Assessment', desc: 'Physical review of propulsion machinery, hull structure, and onboard auxiliaries.' },
    { num: '04', title: 'Inspection & Testing', desc: 'Ultrasonic thickness gauging, compression checks, and safety compliance verification.' },
    { num: '05', title: 'Findings & CAPEX Estimate', desc: 'Detailed photographic defect dossier with prioritized engineering cost estimates.' },
    { num: '06', title: 'Execution Oversight', desc: 'Direct engineering supervision through drydocking repairs or sea trials.' },
  ];

  const acquisitionSteps = [
    { num: '01', title: 'Requirement Specification', desc: 'Establishing operational profile, deadweight capacity, draft limits, and budget.' },
    { num: '02', title: 'Candidate Sourcing', desc: 'Identifying vetted marine vessels across Nigerian, regional, and international markets.' },
    { num: '03', title: 'Class Record Audit', desc: 'Preliminary verification of survey history, statutory certificates, and maintenance logs.' },
    { num: '04', title: 'Pre-Purchase Survey', desc: 'Physical dockside or afloat inspection of hull integrity, engine room, and bridge.' },
    { num: '05', title: 'Valuation & Risk Forecast', desc: 'Technical valuation and calculation of immediate and long-term maintenance liabilities.' },
    { num: '06', title: 'Handover & Activation', desc: 'Technical guidance during closing, flag/class registration, and fleet mobilization.' },
  ];

  return (
    <section className="py-24 lg:py-28 bg-[#050A14] text-slate-100 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
            Technical Advisory & Asset Due Diligence
          </p>
          <h2 className="font-serif font-bold text-white tracking-tight mb-4">
            Marine Consultancy &{' '}
            <span className="text-[#D4AF37] italic font-normal">Vessel Acquisition</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Independent technical representation, pre-purchase condition surveys, and end-to-end acquisition due diligence protecting fleet capital investments.
          </p>
        </div>

        {/* Two-Column Workflow Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Consultancy & Inspection Workflow */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="bg-[#0A1526] p-7 sm:p-10 rounded-xl border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/[0.08]">
                <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                  Track 01 · Inspection & Advisory
                </span>
                <span className="text-xs font-mono text-slate-400 tabular-nums">6 Stages</span>
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-3">
                Marine Consultancy & Inspection Process
              </h3>
              <p className="text-slate-300 text-sm font-light leading-relaxed mb-8">
                A structured diagnostic workflow ensuring objective technical reporting and actionable drydock roadmaps.
              </p>

              <div className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {consultancySteps.map((step) => (
                  <div
                    key={step.num}
                    className="py-3.5 flex items-start gap-4 group hover:bg-white/[0.02] px-2 -mx-2 rounded transition-colors"
                  >
                    <span className="text-xs font-mono font-semibold text-[#D4AF37] tabular-nums shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-light mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/inspection"
                className="text-xs sm:text-sm font-medium text-[#D4AF37] hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>Inspection Methodology</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to={`/quote?service=${encodeURIComponent('Vessel Inspection')}`}
                className="px-5 py-2.5 bg-[#C8102E] hover:bg-[#a90d26] text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Book Inspection
              </Link>
            </div>
          </motion.div>

          {/* Card 2: Vessel Purchase & Acquisition Journey */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: EASE_OUT_EXPO }}
            className="bg-[#0A1526] p-7 sm:p-10 rounded-xl border border-white/[0.08] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-5 mb-6 border-b border-white/[0.08]">
                <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                  Track 02 · Acquisition Advisory
                </span>
                <span className="text-xs font-mono text-slate-400 tabular-nums">6 Stages</span>
              </div>

              <h3 className="text-2xl font-serif font-bold text-white mb-3">
                Vessel Purchase & Acquisition Support
              </h3>
              <p className="text-slate-300 text-sm font-light leading-relaxed mb-8">
                Protecting maritime acquisitions through technical due diligence, class record audits, and realistic repair forecasting.
              </p>

              <div className="divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
                {acquisitionSteps.map((step) => (
                  <div
                    key={step.num}
                    className="py-3.5 flex items-start gap-4 group hover:bg-white/[0.02] px-2 -mx-2 rounded transition-colors"
                  >
                    <span className="text-xs font-mono font-semibold text-[#D4AF37] tabular-nums shrink-0 mt-0.5">
                      {step.num}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-400 font-light mt-0.5 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 flex flex-wrap items-center justify-between gap-4">
              <Link
                to="/acquisition"
                className="text-xs sm:text-sm font-medium text-[#D4AF37] hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>Acquisition Journey</span>
                <ArrowRight size={14} />
              </Link>
              <Link
                to={`/quote?service=${encodeURIComponent('Vessel Purchase & Acquisition')}`}
                className="px-5 py-2.5 bg-white/10 hover:bg-[#D4AF37] text-white hover:text-[#050A14] border border-white/15 hover:border-[#D4AF37] rounded-md text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Consult on Acquisition
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
