import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Pause, Play, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurImage from './BlurImage';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const AUTOPLAY_DURATION_MS = 7000;

export interface ClientSuccessStory {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  vesselOrProject: string;
  classSociety: string;
  serviceCategory: string;
  year: string;
  outcomeHeadline: string;
  impactMetricValue: string;
  impactMetricLabel: string;
  secondaryMetricValue: string;
  secondaryMetricLabel: string;
  feedback: string;
  image: string;
  imageAlt: string;
}

export const CLIENT_SUCCESS_STORIES: ClientSuccessStory[] = [
  {
    id: 'story-atlantic-pioneer',
    name: 'Fleet Operations Director',
    role: 'Offshore Support & Towage Operations',
    company: 'Gulf of Guinea Logistics Client',
    location: 'Naval Dockyard, Victoria Island & Warri Corridor',
    vesselOrProject: 'Representative AHTS Supply & Tug Scope',
    classSociety: "Lloyd's Register (LR) Standards",
    serviceCategory: 'Drydock & Propulsion Overhaul',
    year: 'Case Profile 01',
    outcomeHeadline: 'Twin Propulsion Alignment & Charter Readiness',
    impactMetricValue: 'Critical Path',
    impactMetricLabel: 'Accelerated Dock Turnaround',
    secondaryMetricValue: '≤ 0.04 mm',
    secondaryMetricLabel: 'Target Shaft Alignment Tolerance',
    feedback:
      'PAK Engineering’s intervention during our scheduled drydocking window in Lagos was thorough and disciplined. Their team executed twin propulsion shaft alignment and DH-36 hull plating renewal systematically to meet our offshore charter mobilization.',
    image: '/images/ndl_tug_drydock_lagos.webp',
    imageAlt: 'Commercial offshore anchor handling tug dry-docked on keel blocks at Naval Dockyard Lagos',
  },
  {
    id: 'story-ocean-empress',
    name: 'Technical Superintendent',
    role: 'Product & Coastal Tanker Fleet',
    company: 'West African Petroleum Carrier',
    location: 'Lagos Harbour Anchorage',
    vesselOrProject: 'Representative Product Tanker Integrity Scope',
    classSociety: 'Bureau Veritas (BV) Standards',
    serviceCategory: 'Tanker Integrity & Piping Renewal',
    year: 'Case Profile 02',
    outcomeHeadline: 'Special Survey Ultrasonic & Piping Preparation',
    impactMetricValue: 'Full Grid',
    impactMetricLabel: 'NDT Weld & Hydrostatic Checks',
    secondaryMetricValue: '420+ Points',
    secondaryMetricLabel: 'Ultrasonic Hull Thickness Survey',
    feedback:
      'Coordinating classification standards alongside tight coastal turnaround schedules requires reliable dockyard engineering. Their engineers completed ultrasonic hull thickness gauging and cargo manifold overhauls in clear alignment with survey expectations.',
    image: '/images/vessel_tanker_commercial.webp',
    imageAlt: 'Commercial product tanker alongside petroleum terminal jetty',
  },
  {
    id: 'story-sapele-explorer',
    name: 'Senior Marine Risk Advisor',
    role: 'Vessel Acquisition & Condition Audit',
    company: 'Maritime Buyers & Charterers Desk',
    location: 'Apapa & Lagos Port Complex',
    vesselOrProject: 'Representative Pre-Purchase Technical Audit',
    classSociety: 'ABS & Flag Guidelines',
    serviceCategory: 'Pre-Purchase Vessel Inspection',
    year: 'Case Profile 03',
    outcomeHeadline: 'Pre-Acquisition Defect & CAPEX Transparency',
    impactMetricValue: '48 Hours',
    impactMetricLabel: 'Structured Technical Report Delivery',
    secondaryMetricValue: 'Borescope + NDT',
    secondaryMetricLabel: 'Diagnostic Inspection Protocol',
    feedback:
      'Their pre-purchase technical inspection report gave our acquisition team an objective engineering dossier—combining engine condition checks, ultrasonic hull readings, and a realistic drydock CAPEX estimate prior to final contract signing.',
    image: '/images/v2_ng_marine_inspection_1786695179278.webp',
    imageAlt: 'Marine inspector performing ultrasonic hull thickness measurement in drydock',
  },
  {
    id: 'story-lagoon-fleet',
    name: 'Fleet Engineering Manager',
    role: 'Coastal Utility & Launch Fleet',
    company: 'Lagos Coastal Marine Operator',
    location: 'Victoria Island–Lagos Lagoon Corridor',
    vesselOrProject: 'High-Speed Aluminum Utility Craft Fleet',
    classSociety: 'NIMASA Coastal Standards',
    serviceCategory: 'Scheduled Fleet Maintenance',
    year: 'Case Profile 04',
    outcomeHeadline: 'Preventive Maintenance & Rapid Berth Mobilization',
    impactMetricValue: 'Preventive PM',
    impactMetricLabel: 'Scheduled Fleet Readiness',
    secondaryMetricValue: 'Rapid Callout',
    secondaryMetricLabel: 'Lagos Harbour Mobilization',
    feedback:
      'For routine auxiliary engine servicing and aluminum hull repairs, PAK Engineering provides dependable Victoria Island dockside access that reduces towage delays and keeps our coastal utility craft in consistent service.',
    image: '/images/vessel_pilot_boat.webp',
    imageAlt: 'High-speed commercial utility launch operating cleanly in coastal waters',
  },
  {
    id: 'story-motor-yacht',
    name: 'Yacht Operations Representative',
    role: 'Private Vessel Technical Management',
    company: 'Private Maritime Portfolio',
    location: 'Naval Dockyard Slipway, Lagos',
    vesselOrProject: 'Representative Motor Yacht Shaft & Coating Refit',
    classSociety: 'RINA Yacht Standards',
    serviceCategory: 'Yacht Propulsion & Refit',
    year: 'Case Profile 05',
    outcomeHeadline: 'Stern Tube Seal Renewal & Vibration Mitigation',
    impactMetricValue: 'Sea Trialed',
    impactMetricLabel: 'Restored Propulsion Balance',
    secondaryMetricValue: '≤ 0.015 mm',
    secondaryMetricLabel: 'Lathe-Trued Shaft Runout Target',
    feedback:
      'PAK Engineering’s naval discipline stands out in careful haul-out handling and tolerance verification. They withdrew and trued twin stainless shafts, serviced heat exchangers, and prepared the yacht cleanly for sea trials.',
    image: '/images/ndl_yacht_crane_lift.webp',
    imageAlt: 'Luxury white motor yacht lifted cleanly by twin cranes at Naval Dockyard Lagos',
  },
];

interface ClientSuccessStoriesProps {
  className?: string;
  id?: string;
  title?: string;
  subtitle?: string;
}

export default function ClientSuccessStories({
  className = '',
  id = 'client-success-stories',
  title = 'Partner Case Profiles',
  subtitle = 'Representative engineering outcomes and anonymized feedback from maritime operators, fleet superintendents, commercial owners, and vessel advisors.',
}: ClientSuccessStoriesProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const stories = CLIENT_SUCCESS_STORIES;
  const current = stories[currentIndex];
  const activelyRotating = isAutoPlaying && !isPausedByHover;

  const handleNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % stories.length);
  }, [stories.length]);

  const handlePrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
  }, [stories.length]);

  const handleSelect = (idx: number) => {
    if (idx === currentIndex) return;
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  useEffect(() => {
    if (!activelyRotating) return;
    const timer = window.setInterval(handleNext, AUTOPLAY_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [activelyRotating, currentIndex, handleNext]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -400) {
      handleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 400) {
      handlePrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const contentVariants = {
    enter: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            x: dir > 0 ? 36 : -36,
            opacity: 0,
            scale: 0.99,
          },
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.15 : 0.4,
        ease: EASE_OUT_EXPO,
      },
    },
    exit: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            x: dir > 0 ? -36 : 36,
            opacity: 0,
            scale: 0.99,
            transition: {
              duration: 0.22,
              ease: EASE_OUT_EXPO,
            },
          },
  };

  const mediaVariants = {
    enter: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            scale: 1.07,
            x: dir > 0 ? 24 : -24,
          },
    center: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        duration: shouldReduceMotion ? 0.15 : 0.65,
        ease: EASE_OUT_EXPO,
      },
    },
    exit: (dir: number) =>
      shouldReduceMotion
        ? { opacity: 0 }
        : {
            opacity: 0,
            scale: 1.03,
            x: dir > 0 ? -24 : 24,
            transition: {
              duration: 0.3,
              ease: EASE_OUT_EXPO,
            },
          },
  };

  return (
    <section
      id={id}
      aria-roledescription="carousel"
      aria-label="Client Success Stories from Maritime Partners"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`py-24 lg:py-28 bg-[#050A14] text-slate-100 border-t border-white/[0.08] focus:outline-none ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3"
            >
              Maritime Partner Outcomes · Naval Dockyard, Lagos
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: 0.05, ease: EASE_OUT_EXPO }}
              className="font-serif font-bold text-white tracking-tight text-balance"
            >
              {title}{' '}
              <span className="text-[#D4AF37] italic font-normal">& Sector Feedback</span>
            </motion.h2>
          </div>

          <p className="text-slate-300 text-sm sm:text-base font-light max-w-md leading-relaxed">
            {subtitle}
          </p>
        </div>

        {/* Main Interactive Carousel Stage */}
        <div
          className="mt-10 bg-[#0A1526] border border-white/[0.08] rounded-xl overflow-hidden"
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onFocusCapture={() => setIsPausedByHover(true)}
          onBlurCapture={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) {
              setIsPausedByHover(false);
            }
          }}
        >
          {/* Autoplay Progress Conduit (GPU ScaleX Only) */}
          <div className="h-[2px] w-full bg-white/[0.06] overflow-hidden" aria-hidden="true">
            {activelyRotating ? (
              <motion.div
                key={`${current.id}-progress`}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : AUTOPLAY_DURATION_MS / 1000,
                  ease: 'linear',
                }}
                style={{ transformOrigin: '0% 50%' }}
                className="h-full w-full bg-gradient-to-r from-[#D4AF37] to-[#C8102E] will-change-transform"
              />
            ) : (
              <div
                style={{
                  transform: `scaleX(${(currentIndex + 1) / stories.length})`,
                  transformOrigin: '0% 50%',
                }}
                className="h-full w-full bg-[#D4AF37]/60 transition-transform duration-300"
              />
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Editorial Narrative Column (7 Cols) */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              {/* Unboxed Story Metadata Line */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono">
                  <Quote size={16} className="text-[#D4AF37] shrink-0" />
                  <span className="text-[#D4AF37] uppercase tracking-wider font-semibold">
                    {current.serviceCategory}
                  </span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span className="text-slate-300">{current.classSociety}</span>
                </div>

                <span className="text-xs font-mono text-slate-400 tabular-nums">
                  {current.year} · {current.vesselOrProject}
                </span>
              </div>

              {/* Swipeable / Animated Testimonial Body */}
              <motion.div
                drag={shouldReduceMotion ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.18}
                onDragEnd={handleDragEnd}
                aria-live="polite"
                className="py-8 cursor-grab active:cursor-grabbing select-none"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={current.id}
                    custom={direction}
                    variants={contentVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="space-y-6"
                  >
                    <p className="text-xs sm:text-sm font-mono text-[#D4AF37] tracking-wide">
                      Scope Focus: {current.outcomeHeadline}
                    </p>

                    <blockquote className="text-lg sm:text-2xl font-serif font-normal text-white leading-relaxed">
                      “{current.feedback}”
                    </blockquote>

                    {/* Engineering Proof Pair */}
                    <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/[0.06]">
                      <div>
                        <div className="text-xl sm:text-2xl font-serif font-bold text-[#D4AF37] tabular-nums">
                          {current.impactMetricValue}
                        </div>
                        <div className="text-xs text-slate-400 font-light mt-0.5">
                          {current.impactMetricLabel}
                        </div>
                      </div>
                      <div>
                        <div className="text-xl sm:text-2xl font-serif font-bold text-white tabular-nums">
                          {current.secondaryMetricValue}
                        </div>
                        <div className="text-xs text-slate-400 font-light mt-0.5">
                          {current.secondaryMetricLabel}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Author Attribution & Navigation Controls */}
              <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`${current.id}-author`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                  >
                    <h3 className="text-white font-serif font-semibold text-base sm:text-lg">
                      {current.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5 font-light">
                      <span>{current.role}</span>
                      <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                      <span className="text-slate-200">{current.company}</span>
                      <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                      <span>{current.location}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-2.5 shrink-0 self-end sm:self-center">
                  <span className="text-xs font-mono text-slate-400 tabular-nums mr-1.5">
                    {String(currentIndex + 1).padStart(2, '0')} / {String(stories.length).padStart(2, '0')}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsAutoPlaying((prev) => !prev)}
                    aria-label={isAutoPlaying ? 'Pause story rotation' : 'Resume story rotation'}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-[#050A14] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>

                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous client success story"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-[#050A14] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next client success story"
                    className="w-11 h-11 inline-flex items-center justify-center rounded-md bg-[#050A14] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>

            {/* Opposing Dockyard Visual Panel (5 Cols, lg:h-full) */}
            <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full bg-[#050A14] border-t lg:border-t-0 lg:border-l border-white/[0.08] overflow-hidden">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`${current.id}-media`}
                  custom={direction}
                  variants={mediaVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className="absolute inset-0 w-full h-full will-change-transform"
                >
                  <BlurImage
                    src={current.image}
                    alt={current.imageAlt}
                    wrapperClassName="w-full h-full"
                    className="w-full h-full object-cover lg:h-full"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-[#050A14]/35 to-transparent pointer-events-none" />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Caption & Case Study Action */}
              <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-8">
                <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider mb-1">
                  Representative Dockyard Scope
                </p>
                <p className="text-sm sm:text-base font-serif font-semibold text-white mb-4">
                  {current.vesselOrProject}
                </p>

                <Link
                  to="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-[#D4AF37] transition-colors self-start whitespace-nowrap shrink-0"
                >
                  <span>Inspect Engineering Case Profiles</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive Story Roster Rail (Partner Tabs with Shared Layout Highlight) */}
          <div
            role="tablist"
            aria-label="Select maritime partner case profile"
            className="border-t border-white/[0.08] bg-[#050A14]/60 px-4 sm:px-6 py-3 flex items-center gap-2 overflow-x-auto scrollbar-none"
          >
            {stories.map((story, idx) => {
              const isSelected = idx === currentIndex;
              return (
                <button
                  key={story.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(idx)}
                  className={`relative px-4 py-2.5 rounded-md text-left transition-colors whitespace-nowrap shrink-0 flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isSelected
                      ? 'text-[#050A14] font-semibold'
                      : 'text-slate-300 hover:text-white hover:bg-white/[0.04]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="active-success-story-tab"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#D4AF37] rounded-md"
                    />
                  )}
                  <span className="relative z-10 text-xs font-mono tabular-nums opacity-80">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="relative z-10 text-xs">{story.company}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Tabular Operational Standards Strip */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-white/[0.08] pt-8">
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37] tabular-nums block">
              IACS Rules
            </span>
            <span className="text-xs text-slate-400 font-light mt-1 block">
              Classification Survey Alignment
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums block">
              24/7
            </span>
            <span className="text-xs text-slate-400 font-light mt-1 block">
              Lagos Anchorage Mobilization
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37] tabular-nums block">
              25+ Years
            </span>
            <span className="text-xs text-slate-400 font-light mt-1 block">
              Naval Marine Command Leadership
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums block">
              NDT Verified
            </span>
            <span className="text-xs text-slate-400 font-light mt-1 block">
              Ultrasonic & Trial Traceability
            </span>
          </div>
        </div>
        <p className="mt-6 text-[11px] text-slate-500 font-light">
          Note: Vessel names, company identities, and project summaries above are representative and anonymized to respect commercial client confidentiality.
        </p>
      </div>
    </section>
  );
}
