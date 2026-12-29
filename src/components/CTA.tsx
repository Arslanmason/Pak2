import BlurImage from './BlurImage';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-24 lg:py-28 overflow-hidden bg-[#050A14] text-white border-t border-white/[0.08]">
      {/* Background Photo with Measured Contrast Scrim */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <BlurImage
          src="/images/ndl_graving_dock_lagos.webp"
          alt="Naval Dockyard graving drydock chamber in Victoria Island, Lagos"
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050A14] via-[#050A14]/90 to-[#050A14]/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase">
              Immediate Response Engineering Desk · Victoria Island, Lagos
            </p>

            <h2 className="font-serif font-bold text-white leading-tight text-balance">
              Ready to Scope Your Next{' '}
              <span className="text-[#D4AF37] italic font-normal">
                Vessel Repair or Survey?
              </span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base max-w-2xl font-light leading-relaxed">
              Coordinate directly with our Naval Dockyard engineering team for drydocking schedules, emergency anchorage repairs, routine fleet maintenance, or pre-purchase condition inspections.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col items-stretch sm:items-start lg:items-end gap-4">
            <Link
              to="/quote"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold rounded-md text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Engineering Quote</span>
              <ArrowRight size={16} />
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 font-mono tabular-nums">
              <a
                href="https://wa.me/2348033338495?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20your%20marine%20engineering%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
              >
                <MessageCircle size={14} className="text-[#D4AF37]" />
                <span>+234 803 333 8495</span>
              </a>
              <span aria-hidden="true" className="text-white/20">·</span>
              <a
                href="tel:+2348020376918"
                className="inline-flex items-center gap-1.5 hover:text-[#D4AF37] transition-colors"
              >
                <Phone size={14} className="text-[#D4AF37]" />
                <span>+234 802 037 6918</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
