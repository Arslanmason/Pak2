import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { ArrowRight, Camera, Search, X } from 'lucide-react';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';
import { photoGalleryItems } from '../data/photoGallery';
import { servicesData } from '../data/services';

export default function PhotoGalleryPage() {
  const [activeServiceId, setActiveServiceId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const serviceCounts = useMemo(() => {
    const counts: Record<string, number> = { all: photoGalleryItems.length };
    for (const item of photoGalleryItems) {
      counts[item.serviceId] = (counts[item.serviceId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const tabs = useMemo(() => {
    const serviceTabs = servicesData
      .filter((s) => (serviceCounts[s.id] ?? 0) > 0)
      .map((s) => ({
        id: s.id,
        label: s.title,
        count: serviceCounts[s.id] ?? 0,
      }));
    return [
      { id: 'all', label: 'All Photos', count: photoGalleryItems.length },
      ...serviceTabs,
    ];
  }, [serviceCounts]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return photoGalleryItems.filter((item) => {
      const matchesService =
        activeServiceId === 'all' || item.serviceId === activeServiceId;
      if (!matchesService) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.serviceTitle.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    });
  }, [activeServiceId, searchQuery]);

  return (
    <div className="pt-28 pb-0 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Photo Gallery | Workshop & Drydock Marine Engineering | PAK Engineering Ltd</title>
        <meta
          name="description"
          content="Browse all verified workshop, drydocking, propulsion, hull coating, tank cleaning, and marine engineering photos from PAK Engineering Ltd in Lagos, Nigeria."
        />
        <link rel="canonical" href="https://pakengineering.com.ng/gallery" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/gallery" />
        <meta property="og:title" content="Marine Engineering Photo Gallery | PAK Engineering Ltd" />
        <meta
          property="og:description"
          content="Explore workshop and drydock photos with descriptions. Click any photo to open the matching marine engineering service."
        />
      </Helmet>

      <SEOStructuredData
        serviceName="Marine Engineering Photo Gallery"
        serviceDescription="Complete gallery of workshop machining, drydocking, hull repair, propulsion overhaul, and vessel inspection photography in Lagos, Nigeria."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {/* Page Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 inline-flex items-center gap-2">
              <Camera size={14} />
              <span>Naval Dockyard Lagos · Field & Workshop Photography</span>
            </p>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-white mb-4">
              Photo Gallery
            </h1>
            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              Browse all workshop, drydock, propulsion, coating, and vessel photography with technical descriptions. Click any photo to go directly to its corresponding marine engineering service.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-80 xl:w-96 shrink-0">
            <label htmlFor="photo-gallery-search" className="sr-only">
              Search photos by title, description, or service
            </label>
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                id="photo-gallery-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search photos or descriptions..."
                className="w-full pl-10 pr-10 py-2.5 bg-[#0A1526] border border-white/[0.12] rounded-md text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Service Filter Tabs */}
        <div className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto scrollbar-none">
          <div
            role="tablist"
            aria-label="Filter photos by service"
            className="flex items-center gap-2 min-w-max pb-2 border-b border-white/[0.08]"
          >
            {tabs.map((tab) => {
              const isActive = activeServiceId === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveServiceId(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#050A14] border-[#D4AF37] font-semibold'
                      : 'bg-[#0A1526] text-slate-300 border-white/[0.08] hover:border-[#D4AF37]/40 hover:text-white'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[1.5rem] px-1.5 py-0.5 rounded text-[11px] font-mono tabular-nums leading-none ${
                      isActive
                        ? 'bg-[#050A14]/15 text-[#050A14]'
                        : 'bg-white/[0.07] text-slate-300'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7 text-xs font-mono text-slate-400">
          <p className="tabular-nums">
            Showing <span className="text-white">{filteredItems.length}</span> of{' '}
            <span className="text-white">{photoGalleryItems.length}</span> photos
            {searchQuery.trim() ? ` · matching "${searchQuery.trim()}"` : ''}
          </p>
          {(activeServiceId !== 'all' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={() => {
                setActiveServiceId('all');
                setSearchQuery('');
              }}
              className="text-[#D4AF37] hover:text-white transition-colors underline underline-offset-4"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 ? (
          <div className="bg-[#0A1526] border border-white/[0.08] rounded-lg py-16 px-6 text-center">
            <Search size={26} className="text-slate-500 mx-auto mb-3" />
            <h2 className="text-xl font-serif font-semibold text-white mb-2">
              No matching photos found
            </h2>
            <p className="text-sm text-slate-400 mb-5">
              Try a different keyword or select the All Photos tab.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveServiceId('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
            >
              Show All Photos
            </button>
          </div>
        ) : (
          /* Photo Grid — Clicking any card navigates straight to its service page */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredItems.map((item) => (
              <Link
                key={item.id}
                to={`/services/${item.serviceId}`}
                aria-label={`${item.title} — Open ${item.serviceTitle} service`}
                className="group bg-[#0A1526] border border-white/[0.08] hover:border-[#D4AF37]/50 rounded-lg overflow-hidden flex flex-col transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#07101F] border-b border-white/[0.06] shrink-0">
                  <img
                    src={item.src}
                    alt={item.description}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A14]/65 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                </div>

                <div className="p-4 flex flex-col flex-1 gap-2.5">
                  <span className="inline-block self-start px-2 py-0.5 rounded border border-[#D4AF37]/25 bg-[#D4AF37]/[0.08] text-[#E6C766] text-[11px] font-medium leading-snug">
                    {item.serviceTitle}
                  </span>

                  <h2 className="font-serif text-[15px] font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#F1D38E] transition-colors">
                    {item.title}
                  </h2>

                  <p className="text-xs text-slate-300 font-light leading-relaxed flex-1">
                    {item.description}
                  </p>

                  <div className="pt-2.5 mt-1 border-t border-white/[0.06] flex items-center justify-between gap-2 text-xs font-medium text-[#D4AF37] group-hover:text-white transition-colors">
                    <span>View Service</span>
                    <ArrowRight
                      size={14}
                      className="shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <CTA />
    </div>
  );
}
