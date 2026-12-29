import BlurImage from './BlurImage';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function About() {
  return (
    <section
      id="about"
      className="py-24 lg:py-28 bg-[#0A1526] text-slate-100 border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Photography Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
            className="lg:col-span-5 flex flex-col"
          >
            <div className="relative flex-1 min-h-[420px] overflow-hidden rounded-xl border border-white/10 bg-[#050A14]">
              <BlurImage
                src="/images/ndl_shipbuilding_slipway.webp"
                alt="Marine welders fabricating steel vessel hull under the Naval Dockyard slipway canopy in Lagos"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover lg:h-full transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-[#050A14]/30 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-white/10 bg-[#050A14]/80 backdrop-blur-md">
                <p className="text-xs font-mono text-[#D4AF37] tracking-wider uppercase mb-1">
                  Lagos Operational Hub
                </p>
                <p className="text-sm text-slate-200 font-light">
                  Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6"
          >
            <div>
              <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
                Company Profile · Victoria Island, Lagos
              </p>
              <h2 className="font-serif font-bold text-white leading-tight text-balance">
                Reliable Marine Engineering{' '}
                <span className="text-[#D4AF37] italic font-normal">
                  Across Nigerian & International Waters.
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl">
              <p>
                <strong className="text-white font-medium">PAK Engineering Ltd</strong> is an independent marine engineering organization operating out of Lagos, Nigeria. We deliver end-to-end technical solutions for ocean ships, commercial vessels, tankers, utility craft, and motor yachts.
              </p>
              <p>
                Positioned within the Naval Dockyard complex on Victoria Island, our engineering division pairs direct waterfront channel access with structured mechanical, structural, and classification methodologies.
              </p>
              <p>
                Led by a retired Nigerian Navy Marine Engineer, our operations are built on disciplined project schedules, transparent defect documentation, and uncompromised seaworthiness standards.
              </p>
            </div>

            {/* Clean Hairline Pillars */}
            <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-serif font-semibold text-white mb-1">
                  Integrated Engineering Scope
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                  Repairs, scheduled fleet maintenance, shipbuilding, consultancy, and pre-purchase surveys.
                </p>
              </div>

              <div>
                <h3 className="text-sm font-serif font-semibold text-white mb-1">
                  Strategic Dockyard Access
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                  Immediate proximity to Lagos Harbour, Apapa channels, and offshore anchorage berths.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center text-sm font-medium text-[#D4AF37] hover:text-white transition-colors group"
              >
                <span>Read Our Full Company & Leadership Dossier</span>
                <ArrowRight size={15} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
