import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function WhyChooseUs() {
  const differentiators = [
    {
      num: '01',
      title: 'Comprehensive Marine Scope',
      description:
        'End-to-end engineering spanning vessel repair, routine fleet maintenance, new building, technical consultancy, condition inspection, and acquisition support.',
    },
    {
      num: '02',
      title: 'Multi-Vessel Technical Capability',
      description:
        'Proven engineering procedures tailored specifically to ocean ships, commercial vessels, tankers, utility boats, yachts, and offshore craft.',
    },
    {
      num: '03',
      title: 'Experienced Naval Leadership',
      description:
        'Guided by a retired Nigerian Navy Marine Engineer bringing naval discipline, structured safety governance, and practical sea-trial rigor.',
    },
    {
      num: '04',
      title: 'Strategic Lagos Dockyard Hub',
      description:
        'Positioned within the Naval Dockyard complex on Victoria Island with direct channel proximity to Lagos Harbour and offshore anchorages.',
    },
    {
      num: '05',
      title: 'Transparent Technical Reporting',
      description:
        'Clear photographic defect documentation, rapid anchorage mobilization, and itemized cost scoping to minimize vessel off-hire downtime.',
    },
    {
      num: '06',
      title: 'Integrated Class Execution',
      description:
        'Structured workflow from ultrasonic diagnostic inspection through dockyard fabrication and IACS-aligned survey documentation.',
    },
  ];

  return (
    <section className="py-24 lg:py-28 bg-[#0A1526] text-slate-100 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
              Operational Credibility
            </p>
            <h2 className="font-serif font-bold text-white tracking-tight">
              Why Fleet Operators Choose{' '}
              <span className="text-[#D4AF37] italic font-normal">PAK Engineering Ltd</span>
            </h2>
          </div>

          <Link
            to="/quote"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold rounded-md text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 self-start lg:self-auto"
          >
            <span>Discuss Vessel Requirement</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Hairline Architectural Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12 pt-12">
          {differentiators.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: EASE_OUT_EXPO }}
              className="space-y-2.5 border-t border-white/[0.08] pt-6"
            >
              <span className="text-xs font-mono text-[#D4AF37] tabular-nums block">
                {item.num}
              </span>
              <h3 className="text-xl font-serif font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-slate-300 text-sm font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
