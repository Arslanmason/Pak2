import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wrench,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  X,
  Search,
  Phone,
  ChevronRight,
  Grid,
  List,
  Compass,
  Ship,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockProjects, projectCategories, ProjectItem, ProjectCategory } from '../data/projects';
import BlurImage from './BlurImage';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ProjectShowcaseProps {
  initialCategory?: ProjectCategory;
  showAllControls?: boolean;
  limit?: number;
  title?: string;
  subtitle?: string;
  compactHeading?: boolean;
}

export default function ProjectShowcase({
  initialCategory = 'All Repairs',
  showAllControls = true,
  limit,
  title = 'Ship Repair & Marine Engineering Profiles',
  subtitle = 'Review representative naval dockyard technical scopes, from crankshaft deflection analysis and azimuth thruster overhauls to class-aligned DH-36 hull plating renewals.',
  compactHeading = false,
}: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeModalTab, setActiveModalTab] = useState<'overview' | 'scope' | 'specs' | 'outcomes'>('overview');
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filteredProjects = useMemo(() => {
    return mockProjects.filter((item) => {
      const matchesCategory =
        activeCategory === 'All Repairs' ? true : item.category === activeCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.vesselName.toLowerCase().includes(q) ||
        item.vesselType.toLowerCase().includes(q) ||
        item.specs.classSociety.toLowerCase().includes(q) ||
        item.technicalDescription.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const displayedProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects;

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { 'All Repairs': mockProjects.length };
    projectCategories.forEach((cat) => {
      if (cat !== 'All Repairs') {
        counts[cat] = mockProjects.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, []);

  const openProjectModal = (project: ProjectItem) => {
    setSelectedProject(project);
    setActiveModalTab('overview');
    setActiveImageIndex(0);
    document.body.style.overflow = 'hidden';
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedProject) {
        closeProjectModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);

  return (
    <section
      className="py-24 lg:py-28 bg-[#050A14] text-slate-100 relative overflow-hidden border-t border-white/[0.08]"
      id="project-showcase"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className={`max-w-3xl ${compactHeading ? 'mb-10' : 'mb-12'}`}>
          <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
            Naval Dockyard Lagos · Technical Scope Profiles
          </p>
          <h2 className="font-serif font-bold tracking-tight text-white mb-4 text-balance">
            {title}
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
            {subtitle}
          </p>
        </div>

        {/* 4-Column Tabular Engineering Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-t border-b border-white/[0.08] py-7 mb-12">
          <div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums">
              Multi-Vessel
            </div>
            <div className="text-xs font-mono text-[#D4AF37] uppercase mt-1">Technical Scopes</div>
            <p className="text-xs text-slate-400 mt-0.5 font-light">Cargo ships, tugs, barges & tankers</p>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums">
              IACS Rules
            </div>
            <div className="text-xs font-mono text-[#D4AF37] uppercase mt-1">Survey Preparation</div>
            <p className="text-xs text-slate-400 mt-0.5 font-light">Aligned with LR, BV, ABS, DNV & RINA</p>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-white tabular-nums">
              25,000 DWT
            </div>
            <div className="text-xs font-mono text-[#D4AF37] uppercase mt-1">Dockyard Coordination</div>
            <p className="text-xs text-slate-400 mt-0.5 font-light">Naval Dockyard Victoria Island</p>
          </div>

          <div>
            <div className="text-2xl sm:text-3xl font-serif font-bold text-[#D4AF37] tabular-nums">
              Critical Path
            </div>
            <div className="text-xs font-mono text-[#D4AF37] uppercase mt-1">Milestone Control</div>
            <p className="text-xs text-slate-400 mt-0.5 font-light">Structured berth & sea trial planning</p>
          </div>
        </div>

        {/* Filter Tabs & Search Bar */}
        {showAllControls && (
          <div className="mb-10 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-1 overflow-x-auto p-1 bg-[#0A1526] border border-white/[0.08] rounded-lg scrollbar-none max-w-full">
                {projectCategories.map((cat) => {
                  const isActive = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setActiveCategory(cat)}
                      className={`relative px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 flex items-center gap-1.5 ${
                        isActive ? 'text-[#050A14] font-semibold' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="project-filter-tab"
                          className="absolute inset-0 bg-[#D4AF37] rounded-md"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                      <span
                        className={`relative z-10 text-[11px] font-mono tabular-nums ${
                          isActive ? 'text-[#050A14]/75' : 'text-slate-500'
                        }`}
                      >
                        ({categoryCounts[cat] || 0})
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="hidden sm:flex items-center gap-1 bg-[#0A1526] border border-white/[0.08] rounded-lg p-1">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-label="Grid View"
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'grid' ? 'bg-white/10 text-[#D4AF37]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Grid size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('table')}
                  aria-label="Detailed List View"
                  className={`p-1.5 rounded-md transition-colors ${
                    viewMode === 'table' ? 'bg-white/10 text-[#D4AF37]' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <List size={16} />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#0A1526] border border-white/[0.08] rounded-lg px-4 py-2.5">
              <div className="relative flex-grow max-w-md">
                <Search
                  size={15}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter by vessel name, class society, engine, or repair scope..."
                  className="w-full bg-[#050A14] border border-white/10 rounded-md pl-9 pr-8 py-1.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X size={13} />
                  </button>
                )}
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 text-xs text-slate-400 font-mono tabular-nums">
                <span>
                  Showing <strong className="text-white">{displayedProjects.length}</strong> of{' '}
                  <strong className="text-white">{mockProjects.length}</strong> dossiers
                </span>
                {activeCategory !== 'All Repairs' && (
                  <button
                    type="button"
                    onClick={() => setActiveCategory('All Repairs')}
                    className="text-[#D4AF37] hover:underline text-xs"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {displayedProjects.length === 0 && (
          <div className="text-center py-16 bg-[#0A1526] border border-white/[0.08] rounded-xl p-8">
            <Compass size={36} className="mx-auto text-[#D4AF37]/70 mb-3" />
            <h3 className="text-lg font-serif font-bold text-white mb-1">
              No matching marine projects found
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-5 font-light">
              No records match "{searchQuery}". Try searching for "hull", "Yanmar", "azimuth", or "tanker".
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Repairs');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#D4AF37] text-[#050A14] font-semibold text-xs uppercase rounded-md hover:bg-[#c29d2f] transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}

        {/* GRID VIEW */}
        {viewMode === 'grid' && displayedProjects.length > 0 && (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          >
            <AnimatePresence mode="popLayout">
              {displayedProjects.map((project, index) => (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: (index % 3) * 0.05, ease: EASE_OUT_EXPO }}
                  whileHover={{ y: -5 }}
                  className="bg-[#0A1526] border border-white/[0.08] hover:border-[#D4AF37]/45 rounded-xl overflow-hidden flex flex-col justify-between transition-colors duration-200 group"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#050A14]">
                      <BlurImage
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        wrapperClassName="w-full h-full"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1526] via-[#0A1526]/40 to-transparent pointer-events-none" />

                      {/* Clean Unboxed Bottom Metadata Over Image */}
                      <div className="absolute bottom-3 left-5 right-5 pointer-events-none">
                        <p className="text-xs font-mono text-[#D4AF37] truncate">
                          {project.vesselName} · {project.specs.classSociety}
                        </p>
                        <p className="text-xs text-slate-300 font-light truncate">
                          {project.vesselType}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      {/* Unboxed Metadata Line */}
                      <div className="flex items-center gap-2 text-xs font-mono text-slate-400 truncate">
                        <span>{project.badge}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="tabular-nums">{project.specs.turnaroundTime}</span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-snug line-clamp-2">
                        {project.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed line-clamp-3">
                        {project.shortDescription}
                      </p>

                      {/* Key Engineering Metrics (Clean Hairline Split) */}
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/[0.06]">
                        {project.metrics.slice(0, 2).map((m, idx) => (
                          <div key={idx}>
                            <span className="block text-[11px] text-slate-400 font-mono truncate">
                              {m.label}
                            </span>
                            <span className="block text-sm font-mono font-semibold text-[#D4AF37] tabular-nums truncate mt-0.5">
                              {m.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="flex-grow inline-flex items-center justify-between px-4 py-2.5 rounded-md bg-[#050A14] hover:bg-[#D4AF37] text-slate-200 hover:text-[#050A14] border border-white/10 hover:border-[#D4AF37] text-xs font-semibold uppercase tracking-wider transition-colors duration-200 group/btn"
                    >
                      <span>Technical Breakdown</span>
                      <ChevronRight
                        size={14}
                        className="group-hover/btn:translate-x-0.5 transition-transform"
                      />
                    </button>

                    <Link
                      to={`/quote?service=${encodeURIComponent(project.category)}&vessel=${encodeURIComponent(project.vesselType)}`}
                      title="Inquire about similar yard scope"
                      aria-label={`Request quote for scope similar to ${project.title}`}
                      className="p-2.5 rounded-md bg-[#050A14] hover:bg-white/[0.08] border border-white/10 text-slate-300 hover:text-white transition-colors"
                    >
                      <Wrench size={15} />
                    </Link>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* TABLE VIEW */}
        {viewMode === 'table' && displayedProjects.length > 0 && (
          <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl overflow-hidden mb-16">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#050A14] border-b border-white/[0.08] font-mono uppercase text-slate-400 text-xs tracking-wider">
                  <tr>
                    <th className="py-4 px-5">Vessel & Work Scope</th>
                    <th className="py-4 px-5">Discipline</th>
                    <th className="py-4 px-5">Class Society</th>
                    <th className="py-4 px-5">Key Metric</th>
                    <th className="py-4 px-5">Yard Location</th>
                    <th className="py-4 px-5 text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {displayedProjects.map((project) => (
                    <tr key={project.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="py-4 px-5 max-w-xs">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-10 rounded overflow-hidden shrink-0 bg-[#050A14] border border-white/10">
                            <img
                              src={project.image}
                              alt={project.vesselName}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div>
                            <div className="font-serif font-semibold text-white group-hover:text-[#D4AF37] transition-colors">
                              {project.vesselName}
                            </div>
                            <div className="text-xs text-slate-400 line-clamp-1">{project.title}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap text-xs font-mono text-slate-300">
                        {project.category}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap font-mono text-xs text-slate-300">
                        {project.specs.classSociety}
                      </td>
                      <td className="py-4 px-5 whitespace-nowrap tabular-nums">
                        <span className="font-mono font-semibold text-[#D4AF37] text-xs block">
                          {project.metrics[0]?.value}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {project.metrics[0]?.label}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-300 text-xs max-w-[180px] truncate">
                        {project.location}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openProjectModal(project)}
                          className="px-3.5 py-1.5 rounded-md bg-[#D4AF37] text-[#050A14] font-semibold text-xs hover:bg-[#c29d2f] transition-colors"
                        >
                          Inspect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Bottom Yard Assessment Strip */}
        <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
              Drydocking & Emergency Mobilization
            </p>
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
              Naval Dockyard Berth & Slipway Ready For Mobilization
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
              From laser shaft alignment to structural hull renewals, our Victoria Island engineering teams execute work aligned with IACS classification survey rules (Lloyd’s Register, Bureau Veritas, ABS, DNV, and RINA).
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/quote"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Yard Assessment</span>
              <ArrowRight size={14} />
            </Link>

            <a
              href="https://wa.me/2348033338495?text=Hello%20PAK%20Engineering,%20I%20would%20like%20to%20discuss%20a%20vessel%20repair%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#050A14] hover:bg-white/[0.08] text-slate-200 text-xs font-medium border border-white/10 transition-colors whitespace-nowrap shrink-0"
            >
              <Phone size={14} className="text-[#D4AF37]" />
              <span>Yard Duty Engineer</span>
            </a>
          </div>
        </div>
        <p className="mt-5 text-[11px] text-slate-500 font-light">
          Disclaimer: Case files shown represent anonymized technical methodologies and indicative benchmark parameters for prospective scoping.
        </p>
      </div>

      {/* DETAILED TECHNICAL MODAL */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 md:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeProjectModal}
              className="fixed inset-0 bg-[#050A14]/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="relative w-full max-w-4xl bg-[#0A1526] border border-white/15 rounded-xl overflow-hidden my-auto z-10 flex flex-col max-h-[92vh]"
            >
              {/* Modal Top Header Bar */}
              <div className="bg-[#050A14] border-b border-white/10 px-5 sm:px-6 py-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-2.5 text-xs font-mono">
                  <span className="text-[#D4AF37] uppercase font-semibold">{selectedProject.badge}</span>
                  <span aria-hidden="true" className="text-white/25">·</span>
                  <span className="text-slate-300 truncate max-w-xs sm:max-w-md">
                    Aligned with {selectedProject.specs.classSociety}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={closeProjectModal}
                  aria-label="Close modal"
                  className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
                <div className="space-y-3">
                  <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-lg overflow-hidden bg-[#050A14] border border-white/10">
                    <img
                      src={
                        activeImageIndex === 0
                          ? selectedProject.image
                          : selectedProject.secondaryImages?.[activeImageIndex - 1] || selectedProject.image
                      }
                      alt={selectedProject.imageCaptions?.[activeImageIndex] || selectedProject.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050A14]/90 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-4">
                      <div>
                        <div className="text-[#D4AF37] text-xs font-mono uppercase tracking-wider flex items-center gap-1.5">
                          <Ship size={14} />
                          <span>{selectedProject.vesselName}</span>
                        </div>
                        <div className="text-white font-serif font-bold text-lg sm:text-xl">
                          {selectedProject.title}
                        </div>
                      </div>
                      <div className="hidden sm:block text-right">
                        <span className="text-[11px] font-mono text-slate-400 uppercase block">Profile</span>
                        <span className="text-xs font-mono text-white tabular-nums">
                          {selectedProject.completionDate}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedProject.imageCaptions?.[activeImageIndex] && (
                    <p className="text-xs text-slate-300 font-light leading-relaxed bg-[#050A14]/70 border border-white/[0.08] rounded-md px-3.5 py-2.5">
                      <span className="font-mono text-[#D4AF37] uppercase tracking-wider mr-2">
                        Photo {activeImageIndex + 1} / {(selectedProject.secondaryImages?.length || 0) + 1}:
                      </span>
                      {selectedProject.imageCaptions[activeImageIndex]}
                    </p>
                  )}

                  {selectedProject.secondaryImages && selectedProject.secondaryImages.length > 0 && (
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveImageIndex(0)}
                        aria-label={selectedProject.imageCaptions?.[0] || 'Primary view'}
                        className={`w-16 h-12 rounded-md overflow-hidden border-2 transition-all ${
                          activeImageIndex === 0 ? 'border-[#D4AF37]' : 'border-white/10 opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={selectedProject.image}
                          alt={selectedProject.imageCaptions?.[0] || 'Primary view'}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                      {selectedProject.secondaryImages.map((secImg, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveImageIndex(idx + 1)}
                          aria-label={selectedProject.imageCaptions?.[idx + 1] || `Stage view ${idx + 2}`}
                          className={`w-16 h-12 rounded-md overflow-hidden border-2 transition-all ${
                            activeImageIndex === idx + 1
                              ? 'border-[#D4AF37]'
                              : 'border-white/10 opacity-60 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={secImg}
                            alt={selectedProject.imageCaptions?.[idx + 1] || `Stage view ${idx + 2}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Specs Bar */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-[#050A14] border border-white/10 rounded-lg p-4">
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase block">Vessel Type</span>
                    <span className="text-xs text-white font-medium truncate block">
                      {selectedProject.vesselType}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase block">Turnaround</span>
                    <span className="text-xs text-[#D4AF37] font-mono font-semibold tabular-nums block">
                      {selectedProject.specs.turnaroundTime}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase block">Class Alignment</span>
                    <span className="text-xs text-white font-medium block">
                      {selectedProject.specs.classSociety}
                    </span>
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 uppercase block">Berth Location</span>
                    <span className="text-xs text-slate-300 truncate block">
                      {selectedProject.location.split(',')[0]}
                    </span>
                  </div>
                </div>

                {/* Quantitative Metrics */}
                <div>
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
                    Representative Technical Targets
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {selectedProject.metrics.map((metric, i) => (
                      <div key={i} className="bg-[#050A14] border border-white/10 rounded-lg p-3">
                        <div className="text-[11px] font-mono text-slate-400 uppercase">{metric.label}</div>
                        <div className="text-base font-mono font-bold text-[#D4AF37] tabular-nums mt-0.5">
                          {metric.value}
                        </div>
                        {metric.detail && (
                          <div className="text-[11px] text-slate-400 font-light mt-0.5 truncate">
                            {metric.detail}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Tabs Navigation */}
                <div className="border-b border-white/10 flex items-center gap-4 overflow-x-auto pt-2">
                  {[
                    { id: 'overview', label: 'Engineering Narrative' },
                    { id: 'scope', label: `Scope of Work (${selectedProject.scopeOfWork.length})` },
                    { id: 'specs', label: 'Technical Tolerances' },
                    { id: 'outcomes', label: 'Expected Deliverables' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveModalTab(tab.id as typeof activeModalTab)}
                      className={`pb-2.5 text-xs font-mono uppercase font-semibold whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                        activeModalTab === tab.id
                          ? 'border-[#D4AF37] text-[#D4AF37]'
                          : 'border-transparent text-slate-400 hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {/* Tab Content */}
                <div className="text-xs sm:text-sm font-light text-slate-300 leading-relaxed min-h-[140px]">
                  {activeModalTab === 'overview' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                      <div className="bg-[#050A14] border border-white/10 rounded-lg p-4">
                        <strong className="text-red-400 font-mono text-xs uppercase block mb-1">
                          Defect / Problem Statement
                        </strong>
                        <p className="text-slate-200">{selectedProject.problemStatement}</p>
                      </div>

                      <div className="bg-[#050A14] border border-white/10 rounded-lg p-4">
                        <strong className="text-[#D4AF37] font-mono text-xs uppercase block mb-1">
                          Engineering Intervention
                        </strong>
                        <p className="text-slate-200">{selectedProject.engineeringIntervention}</p>
                      </div>

                      <div>
                        <strong className="text-white font-mono text-xs uppercase block mb-1.5">
                          Technical Procedure Summary
                        </strong>
                        <p className="text-slate-300 font-light leading-relaxed">
                          {selectedProject.technicalDescription}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {activeModalTab === 'scope' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2.5">
                      {selectedProject.scopeOfWork.map((step, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 bg-[#050A14] p-3 rounded-lg border border-white/[0.06]"
                        >
                          <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                          <span className="text-slate-200">{step}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeModalTab === 'specs' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                    >
                      {selectedProject.specs.steelGrade && (
                        <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06]">
                          <span className="text-[11px] font-mono text-slate-400 uppercase block">
                            Steel Grade Standard
                          </span>
                          <span className="text-xs text-white font-mono font-semibold">
                            {selectedProject.specs.steelGrade}
                          </span>
                        </div>
                      )}
                      {selectedProject.specs.shaftTolerance && (
                        <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06]">
                          <span className="text-[11px] font-mono text-slate-400 uppercase block">
                            Machining & Shaft Runout
                          </span>
                          <span className="text-xs text-[#D4AF37] font-mono font-semibold tabular-nums">
                            {selectedProject.specs.shaftTolerance}
                          </span>
                        </div>
                      )}
                      {selectedProject.specs.coatingSpecification && (
                        <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06]">
                          <span className="text-[11px] font-mono text-slate-400 uppercase block">
                            Coating / Blast Profile
                          </span>
                          <span className="text-xs text-white font-mono font-semibold">
                            {selectedProject.specs.coatingSpecification}
                          </span>
                        </div>
                      )}
                      {selectedProject.specs.propulsionType && (
                        <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06]">
                          <span className="text-[11px] font-mono text-slate-400 uppercase block">
                            Engine / Propulsion Machinery
                          </span>
                          <span className="text-xs text-white font-mono font-semibold">
                            {selectedProject.specs.propulsionType}
                          </span>
                        </div>
                      )}
                      {selectedProject.specs.dwtTonnage && (
                        <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06]">
                          <span className="text-[11px] font-mono text-slate-400 uppercase block">
                            Vessel Displacement
                          </span>
                          <span className="text-xs text-white font-mono font-semibold tabular-nums">
                            {selectedProject.specs.dwtTonnage}
                          </span>
                        </div>
                      )}
                      {selectedProject.specs.operatingPressure && (
                        <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06]">
                          <span className="text-[11px] font-mono text-slate-400 uppercase block">
                            Pressure Test Rating
                          </span>
                          <span className="text-xs text-[#D4AF37] font-mono font-semibold tabular-nums">
                            {selectedProject.specs.operatingPressure}
                          </span>
                        </div>
                      )}
                      <div className="bg-[#050A14] p-3 rounded-lg border border-white/[0.06] sm:col-span-2">
                        <span className="text-[11px] font-mono text-slate-400 uppercase block">
                          Yard Infrastructure Facility
                        </span>
                        <span className="text-xs text-white font-mono">
                          {selectedProject.specs.dockyardLocation}
                        </span>
                      </div>
                    </motion.div>
                  )}

                  {activeModalTab === 'outcomes' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-3">
                      {selectedProject.outcomes.map((outcome, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 bg-[#050A14] p-3.5 rounded-lg border border-white/10"
                        >
                          <ShieldCheck size={17} className="text-[#D4AF37] shrink-0 mt-0.5" />
                          <span className="text-slate-200">{outcome}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="bg-[#050A14] border-t border-white/10 px-5 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <div className="text-xs text-slate-400 font-mono text-center sm:text-left">
                  Need an engineering consultation for a similar vessel?
                </div>

                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                  <Link
                    to={`/quote?project=${encodeURIComponent(selectedProject.id)}&service=${encodeURIComponent(selectedProject.category)}`}
                    onClick={closeProjectModal}
                    className="flex-grow sm:flex-grow-0 px-4 py-2 rounded-md bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold text-xs uppercase tracking-wider transition-colors text-center"
                  >
                    Request Similar Yard Scope
                  </Link>

                  <button
                    type="button"
                    onClick={closeProjectModal}
                    className="px-4 py-2 rounded-md bg-white/10 text-white text-xs uppercase hover:bg-white/15 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
