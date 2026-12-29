import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Eye,
  Sliders,
  BookOpen,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Radar,
  BarChart3,
  Filter,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import { AuditReport, PrincipleScore, WCAGPrinciple } from '../utils/wcagAuditEngine';

interface Props {
  report: AuditReport;
  selectedCategory: WCAGPrinciple | 'all';
  onSelectCategory: (category: WCAGPrinciple | 'all') => void;
}

const CATEGORY_META: Record<
  WCAGPrinciple,
  {
    icon: React.ElementType;
    label: string;
    wcagRange: string;
    description: string;
    color: string;
    accentBg: string;
    borderColor: string;
  }
> = {
  Perceivable: {
    icon: Eye,
    label: 'Perceivable',
    wcagRange: 'WCAG 1.1 - 1.4',
    description: 'Information and user interface components must be presentable to users in ways they can perceive.',
    color: '#38BDF8', // sky-400
    accentBg: 'bg-sky-500/10',
    borderColor: 'border-sky-500/30',
  },
  Operable: {
    icon: Sliders,
    label: 'Operable',
    wcagRange: 'WCAG 2.1 - 2.5',
    description: 'Interface components and navigation must be operable via keyboard, touch, and assistive tools.',
    color: '#D4AF37', // PAK Gold
    accentBg: 'bg-amber-500/10',
    borderColor: 'border-amber-500/30',
  },
  Understandable: {
    icon: BookOpen,
    label: 'Understandable',
    wcagRange: 'WCAG 3.1 - 3.3',
    description: 'Information and the operation of user interface must be clear, readable, and predictable.',
    color: '#34D399', // emerald-400
    accentBg: 'bg-emerald-500/10',
    borderColor: 'border-emerald-500/30',
  },
  Robust: {
    icon: ShieldCheck,
    label: 'Robust',
    wcagRange: 'WCAG 4.1',
    description: 'Content must be robust enough to be interpreted reliably by a wide variety of user agents and assistive technologies.',
    color: '#A78BFA', // purple-400
    accentBg: 'bg-purple-500/10',
    borderColor: 'border-purple-500/30',
  },
};

export default function WCAGCategoryChart({ report, selectedCategory, onSelectCategory }: Props) {
  const [viewMode, setViewMode] = useState<'both' | 'radar' | 'bars'>('both');
  const [hoveredPrinciple, setHoveredPrinciple] = useState<WCAGPrinciple | null>(null);

  const categories: WCAGPrinciple[] = ['Perceivable', 'Operable', 'Understandable', 'Robust'];
  const scores = report.categoryScores;

  // Radar chart geometry calculations
  // Center is (150, 150), maximum radius is 95
  const cx = 150;
  const cy = 150;
  const maxR = 95;

  // Axis angles:
  // Perceivable (Top): -90 deg (-pi/2)
  // Operable (Right): 0 deg (0)
  // Understandable (Bottom): 90 deg (pi/2)
  // Robust (Left): 180 deg (pi)
  const angleMap: Record<WCAGPrinciple, number> = {
    Perceivable: -Math.PI / 2,
    Operable: 0,
    Understandable: Math.PI / 2,
    Robust: Math.PI,
  };

  // Get point coordinates for given principle & percentage (0 to 100)
  const getPoint = (principle: WCAGPrinciple, scorePct: number) => {
    const angle = angleMap[principle];
    const r = (Math.max(10, Math.min(100, scorePct)) / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  // Calculate Radar Polygon Points
  const polygonPoints = categories
    .map((p) => {
      const pt = getPoint(p, scores[p]?.score ?? 100);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');

  // Grid steps (25%, 50%, 75%, 100%)
  const gridSteps = [25, 50, 75, 100];

  return (
    <div className="rounded-2xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-white/15 p-4 sm:p-5 shadow-xl relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-pak-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-white/10 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-serif font-bold text-sm sm:text-base text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-pak-gold" />
              <span>WCAG 2.1 Compliance by Category</span>
            </h3>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-pak-gold/20 text-pak-gold border border-pak-gold/30">
              POUR Matrix
            </span>
          </div>
          <p className="text-[11px] text-gray-400 font-mono mt-0.5">
            Perceivable • Operable • Understandable • Robust compliance ratings
          </p>
        </div>

        {/* View mode toggle & reset filter */}
        <div className="flex items-center gap-1.5 self-end sm:self-auto">
          {selectedCategory !== 'all' && (
            <button
              onClick={() => onSelectCategory('all')}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-pak-gold/20 hover:bg-pak-gold/30 text-pak-gold border border-pak-gold/40 text-[11px] font-mono font-bold transition-all"
              title="Reset category filter"
            >
              <Filter className="w-3 h-3" />
              <span>Clear Filter ({selectedCategory})</span>
            </button>
          )}

          <div className="flex items-center bg-slate-950/80 p-0.5 rounded-xl border border-white/10 text-xs font-mono">
            <button
              onClick={() => setViewMode('both')}
              className={`px-2 py-1 rounded-lg transition-all ${
                viewMode === 'both' ? 'bg-white/15 text-white font-bold' : 'text-gray-400 hover:text-white'
              }`}
              title="Show radar chart and pillar breakdown"
            >
              All
            </button>
            <button
              onClick={() => setViewMode('radar')}
              className={`p-1 rounded-lg transition-all ${
                viewMode === 'radar' ? 'bg-white/15 text-pak-gold font-bold' : 'text-gray-400 hover:text-white'
              }`}
              title="Radar Chart View"
            >
              <Radar className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setViewMode('bars')}
              className={`p-1 rounded-lg transition-all ${
                viewMode === 'bars' ? 'bg-white/15 text-pak-gold font-bold' : 'text-gray-400 hover:text-white'
              }`}
              title="Pillars Progress Bar View"
            >
              <BarChart3 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Visual Display */}
      <div className={`mt-4 grid gap-5 items-center relative z-10 ${
        viewMode === 'both' ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
      }`}>
        {/* =========================================================================
            CHART 1: RADAR / POLAR SPIDER CHART
            ========================================================================= */}
        {(viewMode === 'both' || viewMode === 'radar') && (
          <div className={`flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-950/60 border border-white/10 ${
            viewMode === 'both' ? 'lg:col-span-5' : 'max-w-md mx-auto w-full'
          }`}>
            <div className="w-full flex items-center justify-between text-[11px] font-mono text-gray-400 mb-1 px-1">
              <span className="uppercase tracking-wider text-pak-gold flex items-center gap-1">
                <Radar className="w-3 h-3" /> Radar Matrix
              </span>
              <span>100% Target AAA</span>
            </div>

            <div className="relative w-full max-w-[270px] aspect-square flex items-center justify-center">
              <svg
                viewBox="0 0 300 300"
                className="w-full h-full overflow-visible drop-shadow-md select-none"
              >
                <defs>
                  {/* Radar Fill Gradient */}
                  <linearGradient id="radarGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.45" />
                  </linearGradient>
                  {/* Glow filter */}
                  <filter id="radarGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Concentric diamond grid rings */}
                {gridSteps.map((step) => {
                  const r = (step / 100) * maxR;
                  const pts = categories
                    .map((p) => {
                      const angle = angleMap[p];
                      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
                    })
                    .join(' ');

                  return (
                    <g key={step}>
                      <polygon
                        points={pts}
                        fill="none"
                        stroke="rgba(255, 255, 255, 0.12)"
                        strokeDasharray={step === 100 ? 'none' : '3 3'}
                        strokeWidth={step === 100 ? '1.5' : '1'}
                      />
                      {/* Grid label on top axis */}
                      <text
                        x={cx + 4}
                        y={cy - r + 3}
                        fill="rgba(255, 255, 255, 0.35)"
                        fontSize="8"
                        fontFamily="monospace"
                      >
                        {step}%
                      </text>
                    </g>
                  );
                })}

                {/* 4 Cardinal Axis Lines */}
                {categories.map((p) => {
                  const angle = angleMap[p];
                  const x2 = cx + maxR * Math.cos(angle);
                  const y2 = cy + maxR * Math.sin(angle);
                  const isHovered = hoveredPrinciple === p;
                  const isSelected = selectedCategory === p;

                  return (
                    <line
                      key={p}
                      x1={cx}
                      y1={cy}
                      x2={x2}
                      y2={y2}
                      stroke={isSelected ? '#D4AF37' : isHovered ? '#38BDF8' : 'rgba(255, 255, 255, 0.2)'}
                      strokeWidth={isSelected || isHovered ? '2' : '1'}
                    />
                  );
                })}

                {/* Animated Filled Radar Polygon */}
                <polygon
                  points={polygonPoints}
                  fill="url(#radarGoldGradient)"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  filter="url(#radarGlow)"
                  className="transition-all duration-300"
                />

                {/* Category Vertices & Hit Anchors */}
                {categories.map((p) => {
                  const score = scores[p]?.score ?? 100;
                  const pt = getPoint(p, score);
                  const isHovered = hoveredPrinciple === p;
                  const isSelected = selectedCategory === p;
                  const meta = CATEGORY_META[p];

                  // Outer label positioning
                  const labelRadius = maxR + 24;
                  const angle = angleMap[p];
                  const lx = cx + labelRadius * Math.cos(angle);
                  const ly = cy + labelRadius * Math.sin(angle);

                  let textAnchor: 'middle' | 'start' | 'end' = 'middle';
                  if (Math.abs(Math.cos(angle)) > 0.5) {
                    textAnchor = Math.cos(angle) > 0 ? 'start' : 'end';
                  }

                  return (
                    <g
                      key={p}
                      className="cursor-pointer"
                      onMouseEnter={() => setHoveredPrinciple(p)}
                      onMouseLeave={() => setHoveredPrinciple(null)}
                      onClick={() => onSelectCategory(selectedCategory === p ? 'all' : p)}
                    >
                      {/* Halo ring */}
                      {(isHovered || isSelected) && (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="9"
                          fill="none"
                          stroke={meta.color}
                          strokeWidth="2"
                          opacity="0.8"
                          className="animate-ping"
                        />
                      )}

                      {/* Vertex point */}
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSelected || isHovered ? '6' : '4.5'}
                        fill={meta.color}
                        stroke="#0F172A"
                        strokeWidth="2"
                        className="transition-transform duration-200"
                      />

                      {/* Axis Label */}
                      <text
                        x={lx}
                        y={ly + (p === 'Perceivable' ? -2 : p === 'Understandable' ? 10 : 4)}
                        textAnchor={textAnchor}
                        fill={isSelected ? '#D4AF37' : isHovered ? '#FFFFFF' : 'rgba(255, 255, 255, 0.8)'}
                        fontSize="10"
                        fontWeight="bold"
                        fontFamily="monospace"
                        className="transition-colors select-none"
                      >
                        {meta.label}
                      </text>

                      {/* Score Badge Text */}
                      <text
                        x={lx}
                        y={ly + (p === 'Perceivable' ? 9 : p === 'Understandable' ? 20 : 15)}
                        textAnchor={textAnchor}
                        fill={score >= 90 ? '#34D399' : score >= 75 ? '#FBBF24' : '#F87171'}
                        fontSize="9"
                        fontWeight="bold"
                        fontFamily="monospace"
                        className="select-none"
                      >
                        {score}%
                      </text>
                    </g>
                  );
                })}

                {/* Center Core Hub */}
                <circle cx={cx} cy={cy} r="3" fill="#D4AF37" opacity="0.6" />
              </svg>
            </div>

            <div className="text-[10px] font-mono text-gray-400 text-center mt-2">
              Tip: Click any quadrant on the chart to filter findings
            </div>
          </div>
        )}

        {/* =========================================================================
            CHART 2: HORIZONTAL CATEGORY PILLAR GAUGES
            ========================================================================= */}
        {(viewMode === 'both' || viewMode === 'bars') && (
          <div className={`space-y-2.5 ${viewMode === 'both' ? 'lg:col-span-7' : 'w-full'}`}>
            {categories.map((p) => {
              const meta = CATEGORY_META[p];
              const scoreData = scores[p] || {
                score: 100,
                totalEvaluated: 0,
                violationsCount: 0,
                warningsCount: 0,
                passesCount: 0,
                status: 'Full Pass',
                summary: '',
              };
              const isSelected = selectedCategory === p;
              const isHovered = hoveredPrinciple === p;
              const Icon = meta.icon;

              return (
                <div
                  key={p}
                  onClick={() => onSelectCategory(isSelected ? 'all' : p)}
                  onMouseEnter={() => setHoveredPrinciple(p)}
                  onMouseLeave={() => setHoveredPrinciple(null)}
                  className={`p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'bg-pak-gold/10 border-pak-gold ring-1 ring-pak-gold shadow-lg shadow-pak-gold/10'
                      : isHovered
                      ? 'bg-white/10 border-white/30'
                      : 'bg-slate-950/70 border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Category Title & Score Header */}
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border transition-colors"
                        style={{
                          backgroundColor: `${meta.color}15`,
                          borderColor: `${meta.color}40`,
                          color: meta.color,
                        }}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono font-bold text-xs text-white group-hover:text-pak-gold transition-colors">
                            {meta.label}
                          </span>
                          <span className="text-[10px] font-mono text-gray-400">
                            {meta.wcagRange}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Status Tag */}
                      <span
                        className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold uppercase tracking-wider ${
                          scoreData.score >= 95
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : scoreData.score >= 80
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-red-500/20 text-red-300 border border-red-500/30'
                        }`}
                      >
                        {scoreData.status}
                      </span>

                      {/* Score Value */}
                      <span
                        className="font-mono font-bold text-sm"
                        style={{ color: meta.color }}
                      >
                        {scoreData.score}%
                      </span>
                    </div>
                  </div>

                  {/* Horizontal Segmented Progress Bar */}
                  <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden flex my-2 border border-white/5">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${scoreData.score}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className="h-full rounded-full transition-all"
                      style={{
                        background:
                          scoreData.score >= 90
                            ? `linear-gradient(90deg, ${meta.color}, #10B981)`
                            : scoreData.score >= 75
                            ? `linear-gradient(90deg, ${meta.color}, #F59E0B)`
                            : `linear-gradient(90deg, #F87171, #EF4444)`,
                      }}
                    />
                  </div>

                  {/* Criteria stats footer */}
                  <div className="flex items-center justify-between text-[10px] font-mono text-gray-400 pt-1">
                    <span className="truncate max-w-[220px] sm:max-w-xs text-gray-300">
                      {meta.description}
                    </span>

                    <div className="flex items-center gap-2 shrink-0 ml-2">
                      <span className="flex items-center gap-1 text-emerald-400">
                        <CheckCircle2 className="w-3 h-3" /> {scoreData.passesCount}
                      </span>
                      {scoreData.warningsCount > 0 && (
                        <span className="flex items-center gap-1 text-amber-400">
                          <AlertTriangle className="w-3 h-3" /> {scoreData.warningsCount}
                        </span>
                      )}
                      {scoreData.violationsCount > 0 && (
                        <span className="flex items-center gap-1 text-red-400">
                          <AlertOctagon className="w-3 h-3" /> {scoreData.violationsCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Selected Category Drill-Down Banner */}
      {selectedCategory !== 'all' && (
        <div className="mt-4 p-2.5 rounded-xl bg-pak-gold/15 border border-pak-gold/30 flex items-center justify-between text-xs font-mono text-gray-200">
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-pak-gold" />
            <span>
              Filtered findings by <strong>{selectedCategory}</strong> ({scores[selectedCategory]?.totalEvaluated} criteria evaluated)
            </span>
          </div>
          <button
            onClick={() => onSelectCategory('all')}
            className="text-[11px] underline text-pak-gold hover:text-white transition-colors"
          >
            Show All Principles
          </button>
        </div>
      )}
    </div>
  );
}
