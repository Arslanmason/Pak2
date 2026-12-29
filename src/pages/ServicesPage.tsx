import { useState, useMemo, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { ArrowRight, Check, X, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { servicesData, ServiceItem } from '../data/services';
import BlurImage from '../components/BlurImage';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

type ServiceFilterGroup =
  | 'All Disciplines'
  | 'Repairs & Propulsion'
  | 'Construction & Hull'
  | 'Consultancy & Survey'
  | 'Preservation & Tanks';

const FILTER_GROUPS: ServiceFilterGroup[] = [
  'All Disciplines',
  'Repairs & Propulsion',
  'Construction & Hull',
  'Consultancy & Survey',
  'Preservation & Tanks',
];

function getServiceGroup(id: string): ServiceFilterGroup {
  if (id === 'ship-vessel-repairs' || id === 'vessel-maintenance') return 'Repairs & Propulsion';
  if (id === 'ship-vessel-building') return 'Construction & Hull';
  if (
    id === 'marine-engineering-consultancy' ||
    id === 'vessel-inspection' ||
    id === 'vessel-purchase-acquisition'
  ) {
    return 'Consultancy & Survey';
  }
  return 'Preservation & Tanks';
}

const EXECUTION_METHODOLOGY = [
  {
    step: '01',
    title: 'Initial Technical Brief',
    detail: 'Vessel class records, drydock history, and defect logs reviewed within hours of enquiry.',
  },
  {
    step: '02',
    title: 'Physical Yard Survey',
    detail: 'Marine engineers board alongside or at Lagos anchorage for ultrasonic gauging and machinery diagnostics.',
  },
  {
    step: '03',
    title: 'Precision Yard Execution',
    detail: 'Dedicated welders, machinists, and propulsion specialists execute repairs under naval supervision.',
  },
  {
    step: '04',
    title: 'Class Verification & Handover',
    detail: 'NDT reporting, pressure tests, and IACS surveyor witness sign-off prior to vessel departure.',
  },
];

export default function ServicesPage() {
  const [activeGroup, setActiveGroup] = useState<ServiceFilterGroup>('All Disciplines');
  const [inspectedService, setInspectedService] = useState<ServiceItem | null>(null);

  const methodologyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: methodologyRef,
    offset: ['start 85%', 'end 55%'],
  });
  const conduitProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
  });

  const filteredServices = useMemo(() => {
    if (activeGroup === 'All Disciplines') return servicesData;
    return servicesData.filter((s) => getServiceGroup(s.id) === activeGroup);
  }, [activeGroup]);

  useEffect(() => {
    if (!inspectedService) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setInspectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [inspectedService]);

  return (
    <div className="pt-28 pb-0 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Marine Engineering & Ship Repair Services | PAK Engineering Ltd Lagos</title>
        <meta
          name="description"
          content="Explore PAK Engineering Ltd's core marine services: ship repairs, vessel maintenance, vessel building, pre-purchase inspection, marine consultancy, and vessel acquisition in Lagos, Nigeria."
        />
        <meta
          name="keywords"
          content="Ship repair services Lagos, Marine engineering solutions Nigeria, Vessel maintenance dockyard, Ship building Lagos, Pre-purchase vessel survey, Naval consultancy West Africa"
        />
        <link rel="canonical" href="https://pakengineering.com.ng/services" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/services" />
        <meta property="og:title" content="Marine Engineering & Ship Repair Services | PAK Engineering Ltd" />
        <meta
          property="og:description"
          content="Ship repairs, vessel building, maintenance, pre-purchase surveys, and marine consultancy at Naval Dockyard, Lagos."
        />
        <meta
          property="og:image"
          content="https://pakengineering.com.ng/images/ndl_osv_drydock_lagos.webp"
        />
      </Helmet>

      <SEOStructuredData
        serviceName="Marine Engineering Services"
        serviceDescription="Full spectrum of marine engineering, ship repair, vessel construction, maintenance, inspection, and consultancy at Naval Dockyard Lagos."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Editorial Hero Header */}
        <div className="max-w-3xl pb-12 border-b border-white/[0.08]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-4"
          >
            Naval Dockyard 28, Victoria Island · Full Capabilities Spectrum
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
            className="font-serif font-bold text-white tracking-tight text-balance mb-5"
          >
            Marine Engineering &{' '}
            <span className="text-[#D4AF37] italic font-normal">Dockyard Capabilities.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="text-base text-slate-300 font-light leading-relaxed"
          >
            PAK Engineering Ltd delivers class-certified ship repairs, scheduled fleet maintenance, custom vessel construction, pre-purchase inspections, and technical consultancy across West African coastal waters.
          </motion.p>
        </div>

        {/* Interactive Discipline Filter Tabs */}
        <div className="py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Filter marine engineering services by category"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none p-1 bg-[#0A1526] border border-white/[0.08] rounded-lg"
          >
            {FILTER_GROUPS.map((group) => {
              const isActive = activeGroup === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveGroup(group)}
                  className={`relative px-3.5 py-2 text-xs font-medium rounded-md transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive ? 'text-[#050A14] font-semibold' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="services-page-filter-tab"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 bg-[#D4AF37] rounded-md"
                    />
                  )}
                  <span className="relative z-10">{group}</span>
                </button>
              );
            })}
          </div>

          <p className="text-xs font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            Showing {filteredServices.length} of {servicesData.length} disciplines
          </p>
        </div>

        {/* Animated Bento Grid of Services */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const Icon = service.icon;
              const isMarquee = activeGroup === 'All Disciplines' && idx === 0;

              return (
                <motion.article
                  key={service.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -5 }}
                  className={`group relative bg-[#0A1526] border border-white/[0.08] hover:border-[#D4AF37]/45 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 ${
                    isMarquee ? 'lg:col-span-2' : ''
                  }`}
                >
                  <div>
                    <div className={`relative overflow-hidden bg-[#050A14] ${isMarquee ? 'h-64' : 'h-52'}`}>
                      <BlurImage
                        src={service.image}
                        alt={service.title}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1526] via-[#0A1526]/45 to-transparent" />

                      {/* Blueprint Corner Reticle on Hover */}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 40 40"
                        className="absolute top-4 right-4 w-7 h-7 opacity-0 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none"
                      >
                        <path d="M 10 2 L 38 2 L 38 30" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
                      </svg>

                      <div className="absolute top-4 left-4 flex items-center gap-2.5">
                        <span className="p-2.5 bg-[#050A14]/85 border border-white/15 rounded-md text-[#D4AF37]">
                          <Icon size={18} />
                        </span>
                        <span className="text-xs font-mono text-slate-200 tabular-nums">
                          {String(servicesData.findIndex((s) => s.id === service.id) + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 space-y-4">
                      <div>
                        <p className="text-xs font-mono text-[#D4AF37] mb-1.5">
                          {getServiceGroup(service.id)}
                        </p>
                        <h2 className="text-xl sm:text-2xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors duration-200">
                          {service.title}
                        </h2>
                      </div>

                      <p className="text-sm text-slate-300 font-light leading-relaxed">
                        {service.shortDescription}
                      </p>

                      <div className="pt-4 border-t border-white/[0.06] space-y-2">
                        {service.keyFeatures.slice(0, 3).map((feat) => (
                          <div key={feat} className="flex items-start gap-2.5 text-xs text-slate-300 font-light">
                            <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() => setInspectedService(service)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <SlidersHorizontal size={13} />
                        <span>Quick Specs</span>
                      </button>

                      <Link
                        to={`/services/${service.id}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#D4AF37] hover:text-white transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Full Scope</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>

                    <Link
                      to={`/quote?service=${encodeURIComponent(service.title)}`}
                      className="px-4 py-2 bg-[#C8102E] hover:bg-[#a90d26] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      Request Quote
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Scroll-Driven Methodology Strip */}
        <div ref={methodologyRef} className="mt-24 pt-16 border-t border-white/[0.08]">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-2">
              Standardized Yard Workflow
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Structured Engineering Accountability
            </h2>
          </div>

          <div className="relative">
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
              {EXECUTION_METHODOLOGY.map((stage, idx) => (
                <motion.div
                  key={stage.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: EASE_OUT_EXPO }}
                  className="space-y-3"
                >
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0A1526] border border-[#D4AF37]/40 text-xs font-mono font-bold text-[#D4AF37] tabular-nums">
                    {stage.step}
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-white">{stage.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed">{stage.detail}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Animated Quick-Inspect Technical Drawer Modal */}
      <AnimatePresence>
        {inspectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-[#050A14]/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setInspectedService(null)}
              className="absolute inset-0"
            />

            <motion.aside
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 w-full max-w-xl h-full bg-[#0A1526] border-l border-white/10 overflow-y-auto p-6 sm:p-8 flex flex-col justify-between"
              aria-label={`${inspectedService.title} quick specifications`}
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <span className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                    Technical Specification Sheet
                  </span>
                  <button
                    type="button"
                    onClick={() => setInspectedService(null)}
                    aria-label="Close specifications"
                    className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                  >
                    <X size={18} />
                  </button>
                </div>

                <div className="relative h-52 rounded-lg overflow-hidden bg-[#050A14] border border-white/10">
                  <BlurImage
                    src={inspectedService.image}
                    alt={inspectedService.title}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    {inspectedService.title}
                  </h2>
                  <p className="text-sm text-slate-300 font-light leading-relaxed">
                    {inspectedService.description}
                  </p>
                </div>

                {inspectedService.detailedDescription.length > 0 && (
                  <div className="space-y-2.5 text-sm text-slate-300 font-light leading-relaxed">
                    {inspectedService.detailedDescription.map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                )}

                {inspectedService.categories && inspectedService.categories.length > 0 && (
                  <div className="pt-4 border-t border-white/10">
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">
                      Covered Scopes
                    </p>
                    <p className="text-xs sm:text-sm text-[#D4AF37] leading-relaxed">
                      {inspectedService.categories.join('  ·  ')}
                    </p>
                  </div>
                )}

                <div className="pt-4 border-t border-white/10 space-y-2.5">
                  <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                    Core Deliverables
                  </p>
                  {inspectedService.keyFeatures.map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-sm text-slate-200 font-light">
                      <Check size={15} className="text-[#D4AF37] shrink-0 mt-1" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/services/${inspectedService.id}`}
                  className="text-sm font-medium text-[#D4AF37] hover:text-white transition-colors"
                >
                  Open Dedicated Discipline Page
                </Link>
                <Link
                  to={`/quote?service=${encodeURIComponent(inspectedService.title)}`}
                  className="px-5 py-2.5 bg-[#C8102E] hover:bg-[#a90d26] text-white text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
                >
                  Request Quote
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <CTA />
    </div>
  );
}
