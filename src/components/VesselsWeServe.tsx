import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { vesselCategories } from '../data/vessels';
import BlurImage from './BlurImage';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function VesselsWeServe() {
  return (
    <section className="py-24 lg:py-28 bg-[#0A1526] text-slate-100 border-t border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6 pb-8 border-b border-white/[0.08]">
          <div>
            <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
              Multi-Vessel Fleet Coverage
            </p>
            <h2 className="font-serif font-bold text-white tracking-tight">
              Vessels We Serve
            </h2>
          </div>
          <p className="text-slate-300 text-sm sm:text-base max-w-md font-light leading-relaxed">
            Tailored repair, scheduled maintenance, inspection, and fabrication across major commercial and private craft classes.
          </p>
        </div>

        {/* Vessel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vesselCategories.map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.article
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: EASE_OUT_EXPO }}
                whileHover={{ y: -4 }}
                className="bg-[#050A14] border border-white/[0.08] hover:border-[#D4AF37]/40 rounded-xl overflow-hidden group transition-colors duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 overflow-hidden bg-[#0A1526]">
                    <BlurImage
                      src={category.image}
                      alt={category.title}
                      wrapperClassName="w-full h-full"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-[#050A14]/45 to-transparent" />

                    <div className="absolute top-4 left-4 p-2.5 bg-[#050A14]/85 border border-white/15 rounded-md text-[#D4AF37]">
                      <Icon size={18} />
                    </div>

                    <div className="absolute bottom-4 left-5 right-5">
                      <p className="text-xs font-mono text-[#D4AF37] mb-0.5">{category.subtitle}</p>
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <p className="text-slate-300 text-sm leading-relaxed font-light line-clamp-3">
                      {category.description}
                    </p>

                    <div className="pt-4 border-t border-white/[0.06]">
                      <p className="text-xs font-mono text-slate-400 mb-1.5">Craft Covered</p>
                      <p className="text-xs text-slate-300 font-light leading-relaxed">
                        {category.types.join('  ·  ')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <Link
                    to={`/quote?vesselType=${encodeURIComponent(category.title)}`}
                    aria-label={`Request service quote for ${category.title}`}
                    className="w-full py-2.5 px-4 bg-[#0A1526] hover:bg-[#D4AF37] hover:text-[#050A14] border border-white/10 hover:border-[#D4AF37] text-slate-200 rounded-md text-xs font-semibold uppercase tracking-wider transition-colors duration-200 flex items-center justify-between gap-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <span>Request {category.title.split(' ')[0]} Quote</span>
                    <ArrowRight size={14} className="shrink-0" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Footer Link */}
        <div className="mt-14 pt-8 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-slate-400 font-light">
            Inspect vessel hull profiles interactively in our 3D Naval Viewer.
          </p>
          <Link
            to="/vessels"
            className="inline-flex items-center gap-2 text-[#D4AF37] hover:text-white text-sm font-medium transition-colors group"
          >
            <span>Explore Complete Vessel Capabilities & 3D Viewer</span>
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </section>
  );
}
