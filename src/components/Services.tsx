import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { servicesData, ServiceItem } from '../data/services';
import BlurImage from './BlurImage';
import { ArrowRight, Check, Layers, LayoutGrid } from 'lucide-react';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const EXECUTION_STAGES = [
  {
    step: '01',
    title: 'Diagnostic Survey',
    detail: 'Physical onboard or alongside condition inspection with ultrasonic gauging and machinery telemetry review.',
  },
  {
    step: '02',
    title: 'Engineering Scope',
    detail: 'Transparent scope of work (SOW), class-compliant material specification, and itemized drydock scheduling.',
  },
  {
    step: '03',
    title: 'Precision Execution',
    detail: 'Naval dockyard steel fabrication, shaft laser alignment, engine overhauls, and surface preservation.',
  },
  {
    step: '04',
    title: 'Survey Support & Trial',
    detail: 'NDT documentation packages, hydrostatic pressure verification, and coordinated sea trial commissioning.',
  },
];

function getContextualCta(service: ServiceItem): string {
  switch (service.id) {
    case 'ship-vessel-repairs':
      return 'Discuss Vessel Repair';
    case 'vessel-maintenance':
      return 'Schedule Maintenance';
    case 'ship-vessel-building':
      return 'Discuss New Build';
    case 'marine-engineering-consultancy':
      return 'Request Consultancy';
    case 'vessel-inspection':
      return 'Book Vessel Survey';
    case 'vessel-purchase-acquisition':
      return 'Discuss Acquisition';
    default:
      return 'Request Engineering Quote';
  }
}

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<'stage' | 'grid'>('stage');
  const activeService = servicesData[activeIndex] || servicesData[0];

  const workflowRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: workflowRef,
    offset: ['start 85%', 'end 55%'],
  });
  const conduitProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const ActiveIcon = activeService.icon;

  return (
    <section
      id="services"
      className="py-24 lg:py-32 bg-[#050A14] text-slate-100 relative overflow-hidden border-t border-white/[0.08]"
    >
      {/* Subtle architectural coordinate backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:4.5rem_4.5rem] [mask-image:radial-gradient(ellipse_75%_60%_at_50%_20%,#000_55%,transparent_100%)] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header & View Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3"
            >
              Marine Engineering Capabilities · 09 Disciplines
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-serif font-bold text-white tracking-tight text-balance"
            >
              Integrated Dockyard & Offshore{' '}
              <span className="text-[#D4AF37] italic font-normal">Engineering Services.</span>
            </motion.h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 shrink-0">
            {/* Functional View Switcher */}
            <div
              role="tablist"
              aria-label="Services presentation mode"
              className="inline-flex items-center p-1 bg-[#0A1526] border border-white/10 rounded-lg"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'stage'}
                onClick={() => setViewMode('stage')}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'stage' ? 'text-[#050A14]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {viewMode === 'stage' && (
                  <motion.span
                    layoutId="services-view-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#D4AF37] rounded-md"
                  />
                )}
                <Layers size={14} className="relative z-10" />
                <span className="relative z-10">Interactive Stage</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'grid'}
                onClick={() => setViewMode('grid')}
                className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 flex items-center gap-2 whitespace-nowrap shrink-0 ${
                  viewMode === 'grid' ? 'text-[#050A14]' : 'text-slate-300 hover:text-white'
                }`}
              >
                {viewMode === 'grid' && (
                  <motion.span
                    layoutId="services-view-tab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#D4AF37] rounded-md"
                  />
                )}
                <LayoutGrid size={14} className="relative z-10" />
                <span className="relative z-10">All 9 Grid</span>
              </button>
            </div>
          </div>
        </div>

        {/* INTERACTIVE STAGE MODE */}
        <AnimatePresence mode="wait">
          {viewMode === 'stage' ? (
            <motion.div
              key="stage-mode"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
            >
              {/* Left Column: Interactive Architectural Discipline Index */}
              <div className="lg:col-span-5 flex flex-col justify-between divide-y divide-white/[0.06] border-t border-b border-white/[0.08]">
                {servicesData.map((service, index) => {
                  const isActive = index === activeIndex;
                  const numLabel = String(index + 1).padStart(2, '0');
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`group relative w-full text-left py-4 px-4 transition-colors duration-200 flex items-center justify-between gap-4 focus-visible:outline-none ${
                        isActive ? 'bg-[#0A1526]/90' : 'hover:bg-[#0A1526]/40'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="service-active-rail"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#D4AF37]"
                        />
                      )}

                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`text-xs font-mono tabular-nums shrink-0 transition-colors duration-200 ${
                            isActive ? 'text-[#D4AF37] font-semibold' : 'text-slate-500 group-hover:text-slate-300'
                          }`}
                        >
                          {numLabel}
                        </span>
                        <div className="min-w-0">
                          <h3
                            className={`text-base sm:text-lg font-serif font-semibold truncate transition-colors duration-200 ${
                              isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
                            }`}
                          >
                            {service.title}
                          </h3>
                          <p className="text-xs text-slate-400 truncate mt-0.5 font-light">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>

                      <ArrowRight
                        size={16}
                        className={`shrink-0 transition-all duration-200 ${
                          isActive
                            ? 'text-[#D4AF37] translate-x-0 opacity-100'
                            : 'text-slate-500 -translate-x-1 opacity-0 group-hover:opacity-70 group-hover:translate-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Live Animated Engineering Stage */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="relative flex-1 bg-[#0A1526] border border-white/[0.08] rounded-xl overflow-hidden flex flex-col justify-between min-h-[540px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                      className="flex-1 flex flex-col justify-between"
                    >
                      {/* Stage Visual Viewport */}
                      <div className="relative h-64 sm:h-72 overflow-hidden bg-[#050A14]">
                        <motion.div
                          initial={{ scale: 1.07 }}
                          animate={{ scale: 1 }}
                          transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
                          className="w-full h-full"
                        >
                          <BlurImage
                            src={activeService.image}
                            alt={activeService.title}
                            loading="eager"
                            fetchPriority="high"
                            wrapperClassName="w-full h-full"
                            className="w-full h-full object-cover"
                          />
                        </motion.div>

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1526] via-[#0A1526]/45 to-[#050A14]/30 pointer-events-none" />

                        {/* Animated SVG Technical Reticle Drawing on Service Switch */}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 120 120"
                          fill="none"
                          className="absolute top-4 right-4 w-20 h-20 pointer-events-none opacity-65"
                        >
                          <motion.circle
                            cx="60"
                            cy="60"
                            r="42"
                            stroke="#D4AF37"
                            strokeWidth="0.9"
                            strokeDasharray="3 4"
                            initial={{ pathLength: 0, rotate: -30 }}
                            animate={{ pathLength: 1, rotate: 0 }}
                            transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
                          />
                          <motion.path
                            d="M 60 10 L 60 26 M 60 94 L 60 110 M 10 60 L 26 60 M 94 60 L 110 60"
                            stroke="#D4AF37"
                            strokeWidth="1"
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{ duration: 0.65, delay: 0.1, ease: EASE_OUT_EXPO }}
                          />
                        </svg>

                        {/* Top-Left Discipline Index */}
                        <div className="absolute top-5 left-6 flex items-center gap-3">
                          <span className="p-2.5 bg-[#050A14]/85 border border-white/15 rounded-md text-[#D4AF37]">
                            <ActiveIcon size={18} />
                          </span>
                          <span className="text-xs font-mono text-slate-200 tracking-wider tabular-nums">
                            Discipline {String(activeIndex + 1).padStart(2, '0')} / {String(servicesData.length).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      {/* Stage Technical Content */}
                      <div className="p-6 sm:p-8 lg:p-10 flex-1 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          {activeService.categories && activeService.categories.length > 0 && (
                            <p className="text-xs font-mono text-[#D4AF37] leading-relaxed">
                              {activeService.categories.slice(0, 3).join('  ·  ')}
                            </p>
                          )}

                          <motion.h3
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                            className="text-2xl sm:text-3xl font-serif font-bold text-white"
                          >
                            {activeService.title}
                          </motion.h3>

                          <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: 0.05, ease: EASE_OUT_EXPO }}
                            className="text-sm sm:text-base text-slate-300 font-light leading-relaxed"
                          >
                            {activeService.description}
                          </motion.p>

                          {/* Choreographed Deliverable List */}
                          <div className="pt-4 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {activeService.keyFeatures.slice(0, 4).map((feature, fIdx) => (
                              <motion.div
                                key={feature}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{
                                  duration: 0.3,
                                  delay: 0.08 + fIdx * 0.045,
                                  ease: EASE_OUT_EXPO,
                                }}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light"
                              >
                                <Check size={15} className="text-[#D4AF37] shrink-0 mt-0.5" />
                                <span>{feature}</span>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        {/* Stage Actions */}
                        <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                          <Link
                            to={`/quote?service=${encodeURIComponent(activeService.title)}`}
                            className="inline-flex items-center justify-center px-6 py-3 bg-[#C8102E] hover:bg-[#a90d26] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors duration-200 whitespace-nowrap shrink-0"
                          >
                            <span>{getContextualCta(activeService)}</span>
                            <ArrowRight size={15} className="ml-2" />
                          </Link>

                          <Link
                            to={`/services/${activeService.id}`}
                            className="inline-flex items-center text-xs sm:text-sm font-medium text-[#D4AF37] hover:text-white transition-colors duration-200 group whitespace-nowrap shrink-0"
                          >
                            <span>Full Technical Scope</span>
                            <ArrowRight size={15} className="ml-1.5 group-hover:translate-x-1 transition-transform duration-200" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : (
            /* ASYMMETRIC BENTO MATRIX MODE (ALL 9 CAPABILITIES) */
            <motion.div
              key="grid-mode"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
              className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {servicesData.map((service, idx) => {
                const Icon = service.icon;
                const isMarquee = idx === 0;
                return (
                  <motion.article
                    key={service.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.45, delay: (idx % 3) * 0.06, ease: EASE_OUT_EXPO }}
                    whileHover={{ y: -4 }}
                    className={`group relative bg-[#0A1526] border border-white/[0.08] hover:border-[#D4AF37]/40 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                      isMarquee ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className={`relative overflow-hidden bg-[#050A14] ${isMarquee ? 'h-64' : 'h-52'}`}>
                        <BlurImage
                          src={service.image}
                          alt={service.title}
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1526] via-[#0A1526]/40 to-transparent" />
                        <div className="absolute top-4 left-4 flex items-center gap-2.5">
                          <span className="p-2 bg-[#050A14]/85 border border-white/15 rounded-md text-[#D4AF37]">
                            <Icon size={17} />
                          </span>
                          <span className="text-xs font-mono text-slate-200 tabular-nums">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 sm:p-7 space-y-3">
                        <h3 className="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-200">
                          {service.title}
                        </h3>
                        <p className="text-sm text-slate-300 font-light leading-relaxed line-clamp-3">
                          {service.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-4">
                      <Link
                        to={`/services/${service.id}`}
                        className="inline-flex items-center text-xs font-medium text-[#D4AF37] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Explore Scope</span>
                        <ArrowRight size={14} className="ml-1.5 group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                      <Link
                        to={`/quote?service=${encodeURIComponent(service.title)}`}
                        className="px-3.5 py-2 bg-[#C8102E] hover:bg-[#a90d26] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                      >
                        {getContextualCta(service)}
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll-Driven 4-Stage Dockyard Execution Conduit */}
        <div ref={workflowRef} className="mt-24 pt-16 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-2">
                Dockyard Execution Protocol
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                From Diagnostic Survey to Class Sign-Off
              </h3>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center text-sm font-medium text-slate-200 hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 group"
            >
              <span>Explore Full Services Catalogue</span>
              <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          <div className="relative">
            {/* Scroll-Animated Horizontal SVG Conduit Line (Desktop) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 4"
              preserveAspectRatio="none"
              className="hidden lg:block absolute top-5 left-0 right-0 w-full h-1 pointer-events-none"
            >
              <line x1="0" y1="2" x2="1000" y2="2" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
              <motion.line
                x1="0"
                y1="2"
                x2="1000"
                y2="2"
                stroke="#D4AF37"
                strokeWidth="2"
                style={{ pathLength: conduitProgress }}
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
              {EXECUTION_STAGES.map((stage, idx) => (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="space-y-3"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A1526] border border-[#D4AF37]/40 text-xs font-mono font-bold text-[#D4AF37] tabular-nums">
                    {stage.step}
                  </div>
                  <h4 className="text-lg font-serif font-semibold text-white">
                    {stage.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">
                    {stage.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
