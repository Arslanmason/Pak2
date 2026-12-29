import { motion } from 'framer-motion';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function CorporateTrustSection() {
  const trustPillars = [
    {
      num: '01',
      title: 'Technical Perspective & Rigor',
      desc: 'Marine engineering solutions anchored in naval architecture standards, class directives, and structural stress analysis.',
    },
    {
      num: '02',
      title: 'Comprehensive Marine Services',
      desc: 'End-to-end execution covering hull steel fabrication, main engine overhauls, surface preservation, and auxiliary machinery.',
    },
    {
      num: '03',
      title: 'Vessel-Focused Solutions',
      desc: 'Customized work scopes matching specific operational profiles across cargo ships, tankers, commercial tugs, and yachts.',
    },
    {
      num: '04',
      title: 'Direct Dockyard Consultation',
      desc: 'Direct technical coordination with senior marine engineers operating from the Naval Dockyard complex in Victoria Island.',
    },
    {
      num: '05',
      title: 'Objective Inspection & Surveys',
      desc: 'Physical and mechanical surveys delivering clear photographic defect documentation and prioritized repair roadmaps.',
    },
    {
      num: '06',
      title: 'Acquisition Due Diligence',
      desc: 'Independent pre-purchase technical evaluations protecting buyers from hidden structural or machinery liabilities.',
    },
  ];

  return (
    <section className="py-20 bg-[#050A14] text-slate-100 border-t border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
            Operational Engineering Integrity
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">
            Verifiable Engineering Standards Without Compromise
          </h2>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            In maritime operations, technical accuracy directly governs vessel safety, class certification, and fleet uptime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
          {trustPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
              className="bg-[#0A1526] p-7 sm:p-8 space-y-3 hover:bg-[#0F1D32] transition-colors duration-200"
            >
              <span className="text-xs font-mono text-[#D4AF37] tabular-nums block">
                {pillar.num}
              </span>
              <h3 className="text-lg font-serif font-bold text-white">{pillar.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
