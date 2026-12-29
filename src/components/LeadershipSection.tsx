import BlurImage from './BlurImage';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function LeadershipSection() {
  const credentials = [
    {
      title: 'Naval Marine Engineering Command',
      desc: 'Formally trained in specialized naval marine engineering disciplines covering heavy propulsion, thermodynamics, and auxiliary shipboard systems.',
    },
    {
      title: 'Dockyard & Heavy Machinery Oversight',
      desc: 'Decades of hands-on drydocking command, tailshaft precision machining, structural plate renewal, and main engine overhauls.',
    },
    {
      title: 'IACS Class & SOLAS Compliance',
      desc: 'Extensive track record coordinating statutory surveys with Lloyd’s Register, Bureau Veritas, DNV, and ABS surveyors.',
    },
  ];

  const coreSpecialties = [
    'Main Diesel Engine Overhauls & Diagnostics',
    'Propeller Shaft Alignment & Vibration Analysis',
    'Structural Hull Steel Renewal & NDT Inspection',
    'Auxiliary Generator & Hydraulic Power Systems',
    'Pre-Purchase Marine Survey & Condition Audits',
    'Turnkey Drydocking Supervision & Quality Control',
  ];

  return (
    <section className="py-24 lg:py-28 bg-[#050A14] text-slate-100 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-14">
          <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
            Executive Leadership & Technical Governance
          </p>
          <h2 className="font-serif font-bold text-white tracking-tight text-balance mb-4">
            Engineering Leadership Rooted in{' '}
            <span className="text-[#D4AF37] italic font-normal">Naval Discipline.</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
            Our operational standards are anchored in naval marine command—delivering disciplined project execution, transparent engineering reporting, and verifiable vessel readiness.
          </p>
        </div>

        {/* Main Executive Dossier Container */}
        <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-6 sm:p-10 lg:p-12 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Executive Portrait */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              className="lg:col-span-5"
            >
              <div className="relative h-full min-h-[380px] rounded-lg overflow-hidden border border-white/10 bg-[#050A14] group">
                <BlurImage
                  src="/assets/aistudio/Gemini_Generated_Image_13bc321e.jpeg"
                  alt="Managing Director and Chief Marine Engineer at PAK Engineering Ltd"
                  wrapperClassName="w-full h-full"
                  className="w-full h-full object-cover object-[50%_10%] lg:h-full transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-[#050A14]/25 to-transparent pointer-events-none" />

                <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-white/10 bg-[#050A14]/85 backdrop-blur-md">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">
                    Managing Director & Chief Engineer
                  </p>
                  <p className="text-base font-serif font-bold text-white mt-0.5">
                    Retired Nigerian Navy Marine Engineer
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Narrative & Specialties */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                  Founder Command Background
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
                  Practical Marine Knowledge & Methodical Project Execution
                </h3>
                <div className="space-y-3.5 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                  <p>
                    PAK Engineering Ltd is led by a retired Nigerian Navy officer who served directly as a Marine Engineer within naval fleet operations and dockyard engineering units.
                  </p>
                  <p>
                    That command heritage translates into rigorous machinery diagnostics, disciplined work schedules, and seamless coordination with classification surveyors across commercial tankers, cargo ships, tugboats, and luxury yachts.
                  </p>
                </div>
              </div>

              {/* 2-Column Technical Expertise List */}
              <div className="pt-6 border-t border-white/[0.08]">
                <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-4">
                  Core Technical Specialties
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {coreSpecialties.map((item) => (
                    <div key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200 font-light">
                      <Check size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 3-Column Credentials Row */}
          <div className="pt-10 border-t border-white/[0.08] grid grid-cols-1 md:grid-cols-3 gap-8">
            {credentials.map((cred, idx) => (
              <motion.div
                key={cred.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                className="space-y-2"
              >
                <span className="text-xs font-mono text-[#D4AF37] tabular-nums block">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h4 className="text-base font-serif font-semibold text-white">
                  {cred.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                  {cred.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
