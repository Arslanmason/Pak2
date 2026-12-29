import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

const maritimeStandards = [
  { name: 'SOLAS & MARPOL Conventions', detail: 'International Maritime Safety & Environmental Alignment' },
  { name: 'IACS Classification Rules', detail: 'Survey Preparation for LR, BV, ABS, DNV & RINA Classed Fleets' },
  { name: 'NIMASA Maritime Framework', detail: 'Nigerian Coastal & Inland Vessel Technical Readiness' },
  { name: 'ISO Structural & NDT Standards', detail: 'Ultrasonic, Radiographic & Mechanical Alignment Tolerances' },
];

export default function Partners() {
  return (
    <section className="py-16 bg-[#0A1526] border-y border-white/[0.08] text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-[#D4AF37] text-xs font-mono tracking-widest uppercase mb-3 block">
            Technical Standards & Maritime Alignment
          </span>
          <h2 className="text-3xl font-serif font-bold text-white">
            Codes & Frameworks We Execute To
          </h2>
          <p className="text-xs text-slate-400 font-light mt-2 max-w-2xl mx-auto">
            As an independent contractor, PAK Engineering Ltd prepares vessels for third-party statutory and classification surveys—not acting as an affiliate of these regulatory bodies.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {maritimeStandards.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="p-6 bg-[#050A14] border border-white/[0.08] rounded-xl space-y-2"
            >
              <ShieldCheck size={18} className="text-[#D4AF37]" />
              <h3 className="text-sm font-serif font-semibold text-white">{item.name}</h3>
              <p className="text-xs text-slate-400 font-light leading-relaxed">{item.detail}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
