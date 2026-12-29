import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  const dockyardMetrics = [
    { value: '25,000 DWT', label: 'Naval Dockyard Berth Access' },
    { value: '24/7', label: 'Lagos Anchorage Attendance' },
    { value: 'IACS-Aligned', label: 'Class Survey Engineering Standards' },
    { value: '9 Disciplines', label: 'Integrated Marine Engineering' },
  ];

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 sm:pb-14 overflow-hidden bg-[#050A14] text-white"
    >
      {/* Scroll-Driven Parallax Shipyard Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.img
          style={{ y: bgY, scale: bgScale }}
          src="/images/ndl_osv_drydock_lagos.webp"
          alt="Commercial offshore vessel entering Naval Dockyard graving dock in Victoria Island, Lagos"
          className="w-full h-full object-cover opacity-50 will-change-transform"
          loading="eager"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
        {/* Measured multi-stop scrims ensuring >= 4.5:1 contrast */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A14]/75 via-[#050A14]/55 to-[#050A14]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050A14] via-[#050A14]/75 to-transparent" />
      </div>

      {/* Subtle Naval Architectural Drafting Lines (SVG Path Animation) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        fill="none"
        className="hidden lg:block absolute right-0 top-16 w-[620px] h-[480px] z-[1] pointer-events-none opacity-25"
      >
        <motion.circle
          cx="480"
          cy="280"
          r="210"
          stroke="#D4AF37"
          strokeWidth="0.75"
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
        />
        <motion.circle
          cx="480"
          cy="280"
          r="145"
          stroke="#FFFFFF"
          strokeWidth="0.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.5 }}
          transition={{ duration: 1.4, delay: 0.2, ease: EASE_OUT_EXPO }}
        />
        <motion.path
          d="M 160 280 L 760 280 M 480 40 L 480 540"
          stroke="#D4AF37"
          strokeWidth="0.6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE_OUT_EXPO }}
        />
      </svg>

      {/* Primary Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-10 sm:py-16"
      >
        <div className="max-w-4xl">
          {/* Unboxed Location & Authority Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#D4AF37] font-mono tracking-wide mb-6"
          >
            <span>Naval Dockyard 28, Victoria Island</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-slate-300">Lagos, Nigeria</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-slate-300">Naval Marine Engineering Leadership</span>
          </motion.div>

          {/* Authoritative Cinzel Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="font-serif font-bold text-white mb-6 tracking-tight text-balance"
            style={{ fontSize: 'var(--fluid-text-hero)', lineHeight: 1.07 }}
          >
            Precision Marine Engineering for{' '}
            <span className="text-[#D4AF37] italic font-semibold">
              Ships, Tankers, Commercial Craft & Yachts.
            </span>
          </motion.h1>

          {/* Concrete Value Proposition */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.16, ease: EASE_OUT_EXPO }}
            className="text-base sm:text-lg text-slate-300 mb-10 max-w-2xl leading-relaxed font-light"
          >
            PAK Engineering Ltd delivers class-compliant vessel repairs, scheduled maintenance, custom shipbuilding, technical consultancy, pre-purchase inspections, and acquisition support from our Lagos dockyard hub.
          </motion.p>

          {/* Dominant Primary Action + Quiet Secondary Link */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.24, ease: EASE_OUT_EXPO }}
            className="flex flex-wrap items-center gap-6"
          >
            <Link
              to="/quote"
              className="group inline-flex items-center justify-center px-7 py-3.5 bg-[#C8102E] hover:bg-[#a90d26] text-white text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-md transition-colors duration-200 whitespace-nowrap shrink-0"
            >
              <span>Request Engineering Quote</span>
              <ArrowRight className="ml-2.5 h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>

            <a
              href="#services"
              className="inline-flex items-center text-sm font-medium text-slate-200 hover:text-[#D4AF37] transition-colors duration-200 py-2 border-b border-white/25 hover:border-[#D4AF37] whitespace-nowrap shrink-0"
            >
              Explore Marine Capabilities
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Bottom 4-Column Dockyard KPI Strip (Full-Width Row) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.32, ease: EASE_OUT_EXPO }}
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/15 pt-7 gap-6 sm:gap-8">
          {dockyardMetrics.map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="text-xl sm:text-2xl font-serif font-bold text-white tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs text-slate-400 font-light">
                {metric.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
