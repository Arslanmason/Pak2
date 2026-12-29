import { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  Anchor,
  Cog,
  Wrench,
  Flame,
  Gauge,
  Ship,
  Maximize2,
  AlertCircle,
  RotateCcw,
} from 'lucide-react';

const LOCAL_ASSET_FALLBACK_MAP: Record<string, string> = {
  "WhatsApp Image 2026-12-29 at 06.27.14.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.14_dc5b3840.jpeg",
  "WhatsApp Image 2026-12-29 at 06.27.23.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.23_7cc84da2.jpeg",
  "WhatsApp Image 2026-12-29 at 06.27.24 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.24__1__bbd00f7c.jpeg",
  "WhatsApp Image 2026-12-29 at 06.27.24.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.27.24_817ca18a.jpeg",
  "WhatsApp Image 2026-12-29 at 06.30.17 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17__1__b54b835a.jpeg",
  "WhatsApp Image 2026-12-29 at 06.30.17.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.30.17_5c3172b5.jpeg",
  "WhatsApp Image 2026-12-29 at 06.32.56.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.32.56_c040ac69.jpeg",
  "WhatsApp Image 2026-12-29 at 06.33.00 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.33.00__1__06ab0c70.jpeg",
  "WhatsApp Image 2026-12-29 at 06.35.38.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.35.38_d3898f8c.jpeg",
  "WhatsApp Image 2026-12-29 at 06.35.39.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.35.39_e11cbc9d.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.44 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44__1__db364b5f.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.44 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44__2__f7e52f18.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.44.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.44_818f7fb1.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.45.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.45_da563b13.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.46 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46__1__d8784db8.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.46 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46__2__8def0fa7.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.46.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.46_c459c7d8.jpeg",
  "WhatsApp Image 2026-12-29 at 06.38.47.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.38.47_f1a4ecf1.jpeg",
  "WhatsApp Image 2026-12-29 at 06.41.19.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.19_aabf07db.jpeg",
  "WhatsApp Image 2026-12-29 at 06.41.20 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20__1__2a994edb.jpeg",
  "WhatsApp Image 2026-12-29 at 06.41.20 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20__2__02fa0c23.jpeg",
  "WhatsApp Image 2026-12-29 at 06.41.20 (3).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20__3__52b4609d.jpeg",
  "WhatsApp Image 2026-12-29 at 06.41.20.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.41.20_9cdcdf2f.jpeg",
  "WhatsApp Image 2026-12-29 at 06.43.18 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18__1__d1b918e0.jpeg",
  "WhatsApp Image 2026-12-29 at 06.43.18 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18__2__7b58b1ce.jpeg",
  "WhatsApp Image 2026-12-29 at 06.43.18.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.18_eb9537a0.jpeg",
  "WhatsApp Image 2026-12-29 at 06.43.19.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.43.19_2c5ec65d.jpeg",
  "WhatsApp Image 2026-12-29 at 06.45.45 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__1__4d45ae7a.jpeg",
  "WhatsApp Image 2026-12-29 at 06.45.45 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.45.45__2__c03f47ad.jpeg",
  "WhatsApp Image 2026-12-29 at 06.48.03 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03__1__fc2573fb.jpeg",
  "WhatsApp Image 2026-12-29 at 06.48.03.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.03_c62d453e.jpeg",
  "WhatsApp Image 2026-12-29 at 06.48.04 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04__1__937b0790.jpeg",
  "WhatsApp Image 2026-12-29 at 06.48.04 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04__2__a723b74a.jpeg",
  "WhatsApp Image 2026-12-29 at 06.48.04 (3).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.04__3__9c4a65c4.jpeg",
  "WhatsApp Image 2026-12-29 at 06.48.05.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.48.05_0cd21d47.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.17 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.17__1__71250cad.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.17.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.17_5b05ab67.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.20 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__1__143bd8f7.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.20 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__2__f4a3158f.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.20 (4).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20__4__f8d0185c.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.20.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.20_531c860c.jpeg",
  "WhatsApp Image 2026-12-29 at 06.50.21.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.50.21_7d881230.jpeg",
  "WhatsApp Image 2026-12-29 at 06.52.29.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.29_39f51118.jpeg",
  "WhatsApp Image 2026-12-29 at 06.52.30 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.30__1__f9dcf877.jpeg",
  "WhatsApp Image 2026-12-29 at 06.52.31 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.31__1__6e4003a9.jpeg",
  "WhatsApp Image 2026-12-29 at 06.52.31.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.31_673f3336.jpeg",
  "WhatsApp Image 2026-12-29 at 06.52.32.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.52.32_0d8622fa.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.26 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__1__a49b4144.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.26 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__2__07c3ac72.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.26 (3).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.26__3__14b66a72.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.27 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__1__b92efeb0.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.27 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__2__07f77270.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.27 (3).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27__3__3507d565.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.27.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.27_ce1c4855.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.28 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.28__1__1f039a89.jpeg",
  "WhatsApp Image 2026-12-29 at 06.55.28.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.55.28_19e63a21.jpeg",
  "WhatsApp Image 2026-12-29 at 06.57.47.jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.47_8e7854f1.jpeg",
  "WhatsApp Image 2026-12-29 at 06.57.48 (1).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.48__1__e5dab229.jpeg",
  "WhatsApp Image 2026-12-29 at 06.57.48 (2).jpeg": "/assets/aistudio/WhatsApp_Image_2026-12-29_at_06.57.48__2__e8008068.jpeg",
};

const MANIFEST_URL = '/assets/aistudio/marine_gallery_manifest_full_221_06e90d6f.json';

export interface MarineManifestRecord {
  exact_filename: string;
  suggested_tab: string;
  folder_name: string;
  service_title: string;
  technical_description: string;
  needs_review?: boolean;
}

interface RawManifestPayload {
  categories?: string[];
  publish_ready?: MarineManifestRecord[];
  images?: MarineManifestRecord[];
  manifest?: MarineManifestRecord[];
  review_queue?: Array<{ exact_filename: string }>;
}

/**
 * Maps each record strictly to /images/<folder_name>/<exact_filename>
 * without modifying exact_filename.
 */
function getPrimaryImagePath(record: MarineManifestRecord): string {
  return `/images/${record.folder_name}/${record.exact_filename}`;
}

function getCategoryIcon(category: string) {
  const key = category.toLowerCase();
  if (key.includes('propulsion') || key.includes('shaft')) return Cog;
  if (key.includes('hull') || key.includes('drydock')) return Anchor;
  if (key.includes('engine')) return Gauge;
  if (key.includes('weld') || key.includes('steel')) return Flame;
  if (key.includes('piping') || key.includes('valve')) return Wrench;
  if (key.includes('deck') || key.includes('winch')) return Ship;
  return Anchor;
}

type ImageStage = 'primary' | 'fallback' | 'placeholder';

interface GalleryImageProps {
  record: MarineManifestRecord;
  className?: string;
  imgClassName?: string;
  lazy?: boolean;
  onExpandHint?: boolean;
}

function GalleryImage({
  record,
  className = '',
  imgClassName = 'w-full h-full object-cover',
  lazy = true,
  onExpandHint = false,
}: GalleryImageProps) {
  const primarySrc = getPrimaryImagePath(record);
  const fallbackSrc = LOCAL_ASSET_FALLBACK_MAP[record.exact_filename];

  const [stage, setStage] = useState<ImageStage>('primary');

  useEffect(() => {
    setStage('primary');
  }, [record.folder_name, record.exact_filename]);

  const handleError = () => {
    if (stage === 'primary') {
      if (fallbackSrc) {
        setStage('fallback');
      } else {
        setStage('placeholder');
      }
    } else if (stage === 'fallback') {
      setStage('placeholder');
    }
  };

  if (stage === 'placeholder') {
    const Icon = getCategoryIcon(record.suggested_tab);
    return (
      <div
        className={`relative flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#0A1526] via-[#07101F] to-[#050A14] select-none ${className}`}
        role="img"
        aria-label={record.service_title}
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(212,175,55,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.45) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="relative z-10 w-11 h-11 rounded-md border border-[#D4AF37]/30 bg-[#050A14]/70 flex items-center justify-center text-[#D4AF37] mb-3">
          <Icon size={20} strokeWidth={1.6} />
        </div>
        <p className="relative z-10 text-xs font-serif font-semibold text-slate-200 line-clamp-2 max-w-[90%] leading-snug">
          {record.service_title}
        </p>
        <p className="relative z-10 mt-1.5 text-[11px] font-mono text-slate-400 tracking-wide">
          {record.folder_name}
        </p>
      </div>
    );
  }

  const activeSrc = stage === 'primary' ? primarySrc : fallbackSrc;

  return (
    <div className={`relative overflow-hidden bg-[#07101F] ${className}`}>
      <img
        src={activeSrc}
        alt={record.service_title}
        loading={lazy ? 'lazy' : 'eager'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleError}
        className={imgClassName}
      />
      {onExpandHint && (
        <div className="absolute top-3 right-3 w-8 h-8 rounded bg-[#050A14]/75 border border-white/15 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
          <Maximize2 size={14} />
        </div>
      )}
    </div>
  );
}

export default function MarineProjectGallery() {
  const [records, setRecords] = useState<MarineManifestRecord[]>([]);
  const [manifestCategories, setManifestCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const loadManifest = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(MANIFEST_URL);
      if (!response.ok) {
        throw new Error(`Unable to load gallery manifest (${response.status}).`);
      }
      const data: RawManifestPayload = await response.json();

      // Strictly keep publish_ready records only (supports publish_ready, images, or manifest minus review_queue)
      let publishReady: MarineManifestRecord[] = [];
      if (Array.isArray(data.publish_ready)) {
        publishReady = data.publish_ready;
      } else if (Array.isArray(data.images)) {
        publishReady = data.images;
      } else if (Array.isArray(data.manifest)) {
        const reviewSet = new Set(
          (data.review_queue ?? []).map((entry) => entry.exact_filename)
        );
        publishReady = data.manifest.filter(
          (entry) => !reviewSet.has(entry.exact_filename)
        );
      }

      // Compute categories array (use manifest categories when provided, else derive from publish_ready)
      let orderedCategories: string[];
      if (Array.isArray(data.categories) && data.categories.length > 0) {
        orderedCategories = data.categories.filter((cat) => cat !== 'All');
      } else {
        const freq = new Map<string, number>();
        for (const item of publishReady) {
          freq.set(item.suggested_tab, (freq.get(item.suggested_tab) ?? 0) + 1);
        }
        orderedCategories = Array.from(freq.entries())
          .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
          .map(([cat]) => cat);
      }

      setRecords(publishReady);
      setManifestCategories(['All', ...orderedCategories]);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'An error occurred while loading the project gallery.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadManifest();
  }, [loadManifest]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: records.length };
    for (const item of records) {
      counts[item.suggested_tab] = (counts[item.suggested_tab] ?? 0) + 1;
    }
    return counts;
  }, [records]);

  const filteredRecords = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return records.filter((item) => {
      const matchesCategory =
        activeCategory === 'All' || item.suggested_tab === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.service_title.toLowerCase().includes(q) ||
        item.technical_description.toLowerCase().includes(q) ||
        item.suggested_tab.toLowerCase().includes(q) ||
        item.exact_filename.toLowerCase().includes(q)
      );
    });
  }, [records, activeCategory, searchQuery]);

  const activeRecord =
    selectedIndex !== null ? filteredRecords[selectedIndex] ?? null : null;

  const openLightbox = (index: number) => {
    setSelectedIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredRecords.length === 0) return prev;
      return (prev - 1 + filteredRecords.length) % filteredRecords.length;
    });
  }, [filteredRecords.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) => {
      if (prev === null || filteredRecords.length === 0) return prev;
      return (prev + 1) % filteredRecords.length;
    });
  }, [filteredRecords.length]);

  // Reset lightbox when filters change out from under it
  useEffect(() => {
    if (selectedIndex !== null && selectedIndex >= filteredRecords.length) {
      setSelectedIndex(null);
    }
  }, [filteredRecords.length, selectedIndex]);

  // Keyboard navigation & scroll lock for lightbox
  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        showPrev();
      } else if (e.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow || 'unset';
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="marine-engineering-gallery"
      className="py-20 lg:py-24 bg-[#070E1B] text-slate-100 border-t border-white/[0.08] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-3xl">
            <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-3">
              Publish-Ready Archive · Field & Workshop Documentation
            </p>
            <h2 className="font-serif font-bold tracking-tight text-white mb-3 text-balance">
              Marine Engineering & Drydocking Project Gallery
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              Browse verified propulsion, hull drydocking, deck machinery, engine overhaul, welding, and piping records. Select any frame to inspect its full technical description.
            </p>
          </div>

          {/* Search Bar */}
          <div className="w-full lg:w-80 xl:w-96 shrink-0">
            <label htmlFor="gallery-search" className="sr-only">
              Search gallery by title or technical description
            </label>
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                id="gallery-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or description..."
                className="w-full pl-10 pr-10 py-2.5 bg-[#050A14] border border-white/[0.12] rounded-md text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-[#D4AF37] transition-colors"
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

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="bg-[#0A1526] border border-white/[0.08] rounded-lg overflow-hidden animate-pulse"
              >
                <div className="aspect-[4/3] bg-white/[0.04]" />
                <div className="p-4 space-y-2.5">
                  <div className="h-3 w-28 bg-white/[0.06] rounded" />
                  <div className="h-4 w-3/4 bg-white/[0.08] rounded" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="bg-[#0A1526] border border-red-500/30 rounded-lg p-8 text-center max-w-xl mx-auto">
            <AlertCircle size={28} className="text-red-400 mx-auto mb-3" />
            <h3 className="text-lg font-serif font-semibold text-white mb-2">
              Gallery Manifest Unavailable
            </h3>
            <p className="text-sm text-slate-300 mb-5">{error}</p>
            <button
              type="button"
              onClick={() => void loadManifest()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
            >
              <RotateCcw size={14} />
              Retry
            </button>
          </div>
        )}

        {/* Loaded Gallery */}
        {!loading && !error && (
          <>
            {/* Filter Tabs */}
            <div className="mb-6 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto scrollbar-none">
              <div
                role="tablist"
                aria-label="Filter gallery by marine engineering category"
                className="flex items-center gap-2 min-w-max pb-2 border-b border-white/[0.08]"
              >
                {manifestCategories.map((category) => {
                  const isActive = activeCategory === category;
                  const count = categoryCounts[category] ?? 0;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(category)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-medium whitespace-nowrap shrink-0 border transition-colors ${
                        isActive
                          ? 'bg-[#D4AF37] text-[#050A14] border-[#D4AF37] font-semibold'
                          : 'bg-[#0A1526] text-slate-300 border-white/[0.08] hover:border-[#D4AF37]/40 hover:text-white'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`inline-flex items-center justify-center min-w-[1.5rem] px-1.5 py-0.5 rounded text-[11px] font-mono tabular-nums leading-none ${
                          isActive
                            ? 'bg-[#050A14]/15 text-[#050A14]'
                            : 'bg-white/[0.07] text-slate-300'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Result Summary */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6 text-xs font-mono text-slate-400">
              <p className="tabular-nums">
                Showing <span className="text-white">{filteredRecords.length}</span> of{' '}
                <span className="text-white">{records.length}</span> publish-ready records
                {activeCategory !== 'All' ? ` · ${activeCategory}` : ''}
                {searchQuery.trim() ? ` · matching "${searchQuery.trim()}"` : ''}
              </p>
              {(activeCategory !== 'All' || searchQuery.trim()) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="text-[#D4AF37] hover:text-white transition-colors underline underline-offset-4"
                >
                  Reset filters
                </button>
              )}
            </div>

            {/* Empty Search Results */}
            {filteredRecords.length === 0 ? (
              <div className="bg-[#0A1526] border border-white/[0.08] rounded-lg py-16 px-6 text-center">
                <Search size={26} className="text-slate-500 mx-auto mb-3" />
                <h3 className="text-lg font-serif font-semibold text-white mb-1.5">
                  No matching records found
                </h3>
                <p className="text-sm text-slate-400 mb-5">
                  Try another search term or switch back to the All category tab.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory('All');
                    setSearchQuery('');
                  }}
                  className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] text-xs font-semibold uppercase tracking-wider rounded-md transition-colors"
                >
                  Show All Records
                </button>
              </div>
            ) : (
              /* Responsive Card Grid */
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filteredRecords.map((item, idx) => (
                  <article
                    key={`${item.folder_name}/${item.exact_filename}`}
                    className="group bg-[#0A1526] border border-white/[0.08] hover:border-[#D4AF37]/45 rounded-lg overflow-hidden flex flex-col transition-colors duration-200"
                  >
                    <button
                      type="button"
                      onClick={() => openLightbox(idx)}
                      className="text-left flex flex-col h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-inset"
                    >
                      <GalleryImage
                        record={item}
                        className="aspect-[4/3] w-full shrink-0 border-b border-white/[0.06]"
                        imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        lazy
                        onExpandHint
                      />

                      <div className="p-4 flex flex-col flex-1 gap-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <span className="inline-block px-2 py-0.5 rounded border border-[#D4AF37]/25 bg-[#D4AF37]/[0.08] text-[#E6C766] text-[11px] font-medium leading-snug">
                            {item.suggested_tab}
                          </span>
                        </div>

                        <h3 className="font-serif text-[15px] font-semibold text-white leading-snug line-clamp-2 group-hover:text-[#F1D38E] transition-colors">
                          {item.service_title}
                        </h3>

                        <p className="mt-auto pt-1 text-[11px] font-mono text-slate-400 truncate">
                          {item.exact_filename}
                        </p>
                      </div>
                    </button>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeRecord && selectedIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03060D]/95 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-6xl max-h-[92vh] bg-[#0A1526] border border-white/[0.12] rounded-xl overflow-hidden flex flex-col lg:flex-row shadow-2xl"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-md bg-[#050A14]/85 hover:bg-[#C8102E] border border-white/20 text-white flex items-center justify-center transition-colors"
              >
                <X size={18} />
              </button>

              {/* Media Viewer */}
              <div className="relative bg-[#050A14] flex-1 min-h-[260px] max-h-[55vh] lg:max-h-[92vh] flex items-center justify-center">
                <GalleryImage
                  record={activeRecord}
                  className="w-full h-full min-h-[260px] max-h-[55vh] lg:max-h-[92vh] flex items-center justify-center"
                  imgClassName="w-full h-full max-h-[55vh] lg:max-h-[92vh] object-contain"
                  lazy={false}
                />

                {filteredRecords.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#050A14]/80 hover:bg-[#050A14] border border-white/20 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-md bg-[#050A14]/80 hover:bg-[#050A14] border border-white/20 text-white flex items-center justify-center transition-colors"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                )}
              </div>

              {/* Technical Description Panel */}
              <div className="w-full lg:w-[380px] xl:w-[420px] shrink-0 p-6 sm:p-7 flex flex-col overflow-y-auto border-t lg:border-t-0 lg:border-l border-white/[0.08]">
                <div className="flex items-center justify-between gap-3 pr-10 mb-4">
                  <span className="inline-block px-2.5 py-1 rounded border border-[#D4AF37]/30 bg-[#D4AF37]/[0.1] text-[#E6C766] text-xs font-medium">
                    {activeRecord.suggested_tab}
                  </span>
                  <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                    {selectedIndex + 1} / {filteredRecords.length}
                  </span>
                </div>

                <h3
                  id="lightbox-title"
                  className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug mb-4"
                >
                  {activeRecord.service_title}
                </h3>

                <div className="space-y-2 mb-6">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37]">
                    Technical Description
                  </p>
                  <p className="text-sm text-slate-200 leading-relaxed font-light">
                    {activeRecord.technical_description}
                  </p>
                </div>

                <div className="mt-auto pt-5 border-t border-white/[0.08] space-y-2 text-xs font-mono text-slate-400">
                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 uppercase tracking-wider text-[10px]">
                      Folder
                    </span>
                    <span className="text-slate-200 break-all">
                      {activeRecord.folder_name}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 uppercase tracking-wider text-[10px]">
                      Filename
                    </span>
                    <span className="text-slate-200 break-all">
                      {activeRecord.exact_filename}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <span className="text-slate-500 uppercase tracking-wider text-[10px]">
                      Mapped Path
                    </span>
                    <span className="text-slate-300 break-all">
                      {getPrimaryImagePath(activeRecord)}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
