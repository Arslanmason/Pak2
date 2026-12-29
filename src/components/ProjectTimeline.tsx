import { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useMotionValueEvent } from 'framer-motion';
import {
  Anchor,
  Compass,
  FileCheck2,
  Wrench,
  ShieldCheck,
  Ship,
  Check,
  ArrowRight,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import BlurImage from './BlurImage';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface TimelineStage {
  phase: string;
  windowLabel: string;
  locationLabel: string;
  title: string;
  summary: string;
  deliverables: string[];
  verificationMetricLabel: string;
  verificationMetricValue: string;
  image: string;
  imageAlt: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const REPAIR_TIMELINE_STAGES: TimelineStage[] = [
  {
    phase: '01',
    windowLabel: 'Day 01',
    locationLabel: 'Victoria Island Channel Arrival',
    title: 'Vessel Arrival & Berth Mobilization',
    summary:
      'Pilotage coordination into the Naval Dockyard basin, alongside berthing or slipway positioning, shore-power hookup, and confined-space atmospheric certification.',
    deliverables: [
      'Safe harbor berthing & mooring geometry verification',
      'Gas-free testing & hot-work permit issuance',
    ],
    verificationMetricLabel: 'Mobilization Lead Time',
    verificationMetricValue: '< 6 Hours',
    image: '/images/ndl_osv_drydock_lagos.webp',
    imageAlt: 'Commercial offshore supply vessel entering Naval Dockyard Lagos graving dock basin',
    icon: Anchor,
  },
  {
    phase: '02',
    windowLabel: 'Days 02–03',
    locationLabel: 'Drydock & Joint Survey',
    title: 'Hull Washdown, Inspection & Ultrasonic Gauging',
    summary:
      'High-pressure hull cleaning followed by structural NDT thickness mapping, tailshaft clearance measurements, and machinery teardown alongside classification surveyors.',
    deliverables: [
      'Ultrasonic hull plate & frame thickness report',
      'Main engine & propulsion shaft runout diagnostics',
    ],
    verificationMetricLabel: 'NDT Coverage',
    verificationMetricValue: 'Full Plate Grid',
    image: '/images/v2_ng_marine_inspection_1786695179278.webp',
    imageAlt: 'Marine engineering inspector evaluating hull structure and machinery clearances',
    icon: Compass,
  },
  {
    phase: '03',
    windowLabel: 'Day 04',
    locationLabel: 'Naval Engineering Desk',
    title: 'Technical Scoping & Material Staging',
    summary:
      'Formal lock-in of the repair Scope of Work (SOW), Grade-A marine steel and OEM propulsion component staging, and critical-path scheduling to minimize vessel off-hire.',
    deliverables: [
      'Class-aligned steel & welding procedure spec (WPS)',
      'Fixed-milestone repair schedule & cost transparency',
    ],
    verificationMetricLabel: 'Scope Alignment',
    verificationMetricValue: 'IACS Standard',
    image: '/images/ndl_graving_dock_lagos.webp',
    imageAlt: 'Naval Dockyard Victoria Island graving drydock prepared for keel block alignment and scoping',
    icon: FileCheck2,
  },
  {
    phase: '04',
    windowLabel: 'Days 05–12',
    locationLabel: 'Dockyard Fabrication & Machine Shop',
    title: 'Hull Steel Renewal & Propulsion Overhaul',
    summary:
      'Simultaneous execution of marine steel plate crop-and-renewal, crankshaft/liner overhauls, rudder stock machining, and laser-guided propeller shaft alignment.',
    deliverables: [
      'Procedure-qualified marine structural welding and fit-up',
      'Precision tailshaft, stern tube & azimuth overhaul',
    ],
    verificationMetricLabel: 'Target Tolerance',
    verificationMetricValue: '≤ 0.04 mm',
    image: '/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17_5c3172b5.jpeg',
    imageAlt: 'Twin-screw vessel in graving drydock with technicians on scaffolding rigging and extracting propeller tailshafts',
    icon: Wrench,
  },
  {
    phase: '05',
    windowLabel: 'Days 13–15',
    locationLabel: 'Blasting & NDT Verification Bay',
    title: 'Hydrostatic Testing & Anti-Fouling Preservation',
    summary:
      'Radiographic and magnetic particle weld inspection, hydrostatic tank pressure verification, SA 2.5 abrasive grit blasting, and multi-coat anti-fouling application.',
    deliverables: [
      '1.5x working pressure manifold & tank testing',
      'SA 2.5 hull preparation & foul-release marine coating',
    ],
    verificationMetricLabel: 'Surface Profile',
    verificationMetricValue: 'SA 2.5 Blast Spec',
    image: '/images/ndl_electroplating_workshop.webp',
    imageAlt: 'Industrial corrosion preservation and hard chrome plating bay at Naval Dockyard Lagos',
    icon: ShieldCheck,
  },
  {
    phase: '06',
    windowLabel: 'Days 16–18',
    locationLabel: 'Lagos Harbour Sea Trial',
    title: 'Sea Trials, Survey Support & Final Delivery',
    summary:
      'Full-load dock and harbour sea trials monitoring bearing temperatures, torsional vibration, and propulsion thrust prior to third-party class surveyor sign-off and charter handover.',
    deliverables: [
      'Thermal, vibration & RPM load-curve verification',
      'Final as-built technical dossier & vessel release',
    ],
    verificationMetricLabel: 'Handover Milestone',
    verificationMetricValue: 'Survey Ready',
    image: '/images/ndl_cargo_ship_berth.webp',
    imageAlt: 'Commercial cargo ship assisted by harbor tugboat departing Naval Dockyard Lagos berth',
    icon: Ship,
  },
];

export default function ProjectTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 70%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = REPAIR_TIMELINE_STAGES.length;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const idx = Math.floor(clamped * count);
    if (idx !== activeStageIdx) {
      setActiveStageIdx(idx);
    }
  });

  const scrollToStage = (idx: number) => {
    const el = stageRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="project-timeline"
      className="py-24 lg:py-32 bg-[#0A1526] text-slate-100 relative overflow-hidden border-t border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/[0.08]">
          <div className="max-w-3xl">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
              className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3"
            >
              End-to-End Drydock Execution · Naval Dockyard, Lagos
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-serif font-bold text-white tracking-tight text-balance"
            >
              Ship Repair{' '}
              <span className="text-[#D4AF37] italic font-normal">Project Timeline</span>
            </motion.h2>
          </div>

          <p className="text-sm sm:text-base text-slate-300 font-light max-w-md leading-relaxed">
            Every vessel intervention follows a traceable, class-audited critical path from channel arrival to sea trial handover.
          </p>
        </div>

        {/* Interactive Phase Jump Bar */}
        <div className="py-6 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none max-w-full">
            {REPAIR_TIMELINE_STAGES.map((stage, idx) => {
              const isCurrent = idx === activeStageIdx;
              return (
                <button
                  key={stage.phase}
                  type="button"
                  onClick={() => scrollToStage(idx)}
                  className={`relative px-3.5 py-2 rounded-md text-xs font-mono transition-colors duration-200 whitespace-nowrap shrink-0 flex items-center gap-2 ${
                    isCurrent
                      ? 'text-[#050A14] font-semibold'
                      : 'text-slate-300 hover:text-white bg-[#050A14]/60 border border-white/[0.06]'
                  }`}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId="timeline-active-stage-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 bg-[#D4AF37] rounded-md"
                    />
                  )}
                  <span className="relative z-10 tabular-nums">{stage.phase}</span>
                  <span className="relative z-10 hidden sm:inline">
                    {stage.title.split('&')[0].trim()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="text-xs font-mono text-slate-400 tabular-nums whitespace-nowrap shrink-0">
            Active Stage:{' '}
            <strong className="text-[#D4AF37]">
              {REPAIR_TIMELINE_STAGES[activeStageIdx].phase} / 06
            </strong>
          </div>
        </div>

        {/* Scroll-Driven Vertical Timeline */}
        <div ref={containerRef} className="relative mt-16 lg:mt-20">
          {/* Vertical Track Conduit (Left on Mobile, Centered on Desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-5 lg:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/[0.08]"
          >
            <motion.div
              style={{ scaleY: smoothProgress, originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-[#D4AF37] via-[#D4AF37] to-[#C8102E] will-change-transform"
            />
          </div>

          {/* Stages */}
          <div className="space-y-16 lg:space-y-24">
            {REPAIR_TIMELINE_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={stage.phase}
                  ref={(el) => {
                    stageRefs.current[idx] = el;
                  }}
                  className="relative pl-14 lg:pl-0 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                >
                  {/* Animated Spine Node */}
                  <motion.div
                    initial={{ scale: 0.75, opacity: 0.4 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, margin: '-25% 0px -25% 0px' }}
                    transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                    className={`absolute left-5 lg:left-1/2 top-6 lg:top-1/2 -translate-x-1/2 lg:-translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center border transition-colors duration-300 ${
                      idx <= activeStageIdx
                        ? 'bg-[#D4AF37] border-[#D4AF37] text-[#050A14]'
                        : 'bg-[#050A14] border-white/20 text-[#D4AF37]'
                    }`}
                  >
                    <Icon size={17} />
                  </motion.div>

                  {/* Content Card Column (Alternates Left/Right on Desktop) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -24 : 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:col-start-1 lg:row-start-1' : 'lg:col-start-8 lg:row-start-1'
                    }`}
                  >
                    <article className="bg-[#050A14] border border-white/[0.08] hover:border-[#D4AF37]/40 rounded-xl p-6 sm:p-8 space-y-5 transition-colors duration-200">
                      {/* Unboxed Phase Metadata */}
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                        <span className="text-[#D4AF37] tabular-nums font-semibold">
                          Phase {stage.phase} · {stage.windowLabel}
                        </span>
                        <span className="text-slate-400">{stage.locationLabel}</span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white leading-snug">
                        {stage.title}
                      </h3>

                      <p className="text-sm text-slate-300 font-light leading-relaxed">
                        {stage.summary}
                      </p>

                      {/* Deliverables */}
                      <div className="pt-4 border-t border-white/[0.06] space-y-2">
                        {stage.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 font-light"
                          >
                            <Check size={14} className="text-[#D4AF37] shrink-0 mt-1" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Verification Output Strip */}
                      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-400 uppercase">{stage.verificationMetricLabel}</span>
                        <span className="text-[#D4AF37] font-semibold tabular-nums">
                          {stage.verificationMetricValue}
                        </span>
                      </div>
                    </article>
                  </motion.div>

                  {/* Opposing Documentary Visual Column (Desktop Alternating Depth) */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 24 : -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT_EXPO }}
                    className={`lg:col-span-5 ${
                      isEven ? 'lg:col-start-8 lg:row-start-1' : 'lg:col-start-1 lg:row-start-1'
                    }`}
                  >
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08] bg-[#050A14] group">
                      <BlurImage
                        src={stage.image}
                        alt={stage.imageAlt}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#050A14]/85 via-[#050A14]/20 to-transparent pointer-events-none" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs font-mono">
                        <span className="text-[#D4AF37] tabular-nums">Stage {stage.phase}</span>
                        <span className="text-slate-300 truncate max-w-[70%] text-right">
                          {stage.locationLabel}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Turnaround Summary Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="mt-20 pt-10 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <div className="space-y-1">
            <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
              Critical-Path Accountability
            </p>
            <p className="text-base sm:text-lg font-serif font-semibold text-white">
              Need an immediate drydocking slot or berth repair schedule at Naval Dockyard, Lagos?
            </p>
          </div>

          <Link
            to="/quote"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold rounded-md text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <span>Schedule Berth Assessment</span>
            <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
