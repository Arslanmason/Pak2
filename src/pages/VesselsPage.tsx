import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Ship, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { vesselCategories } from '../data/vessels';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function VesselsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredVessels = selectedCategory === 'all' 
    ? vesselCategories 
    : vesselCategories.filter(v => v.id === selectedCategory);

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Vessels We Serve | Ship, Tanker, Barge, Yacht & Boat Repair Lagos</title>
        <meta name="description" content="Engineering solutions for Ocean Ships, Commercial Vessels, Product Tankers, Cargo Barges, Patrol Launches, and Yachts by PAK Engineering Ltd in Lagos, Nigeria." />
        <meta name="keywords" content="Ship repair Lagos, Tanker repair Nigeria, Barge maintenance Lagos, Boat building Lagos, Yacht repair Victoria Island, Tug boat overhaul" />
        <link rel="canonical" href="https://pakengineering.com.ng/vessels" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/vessels" />
        <meta property="og:title" content="Vessels We Serve | PAK Engineering Ltd Lagos" />
        <meta property="og:description" content="Dedicated marine engineering and repair capabilities across ships, tankers, barges, boats, and yachts at Naval Dockyard, Lagos." />
      </Helmet>

      <SEOStructuredData serviceName="Multi-Vessel Marine Engineering" serviceDescription="Marine repair, maintenance, building, and inspection across ships, tankers, barges, boats, and yachts in Lagos." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 inline-flex items-center gap-2">
            <Ship size={14} />
            <span>Multi-Vessel Capabilities</span>
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-white">
            Vessels We Serve
          </h1>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            PAK Engineering Ltd provides technical repairs, routine maintenance, specialized building, inspection, and acquisition support across all primary marine craft categories at Naval Dockyard, Lagos.
          </p>
        </div>

        {/* Section Heading for Vessel Fleet Categories */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">
            Fleet Categories & Engineering Capabilities
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-light">
            Filter our core maritime service sectors or select a vessel class to review full technical scopes and drydock capabilities.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-16">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all ${
              selectedCategory === 'all' 
                ? 'bg-pak-gold text-pak-blue shadow-lg' 
                : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
            }`}
          >
            All Vessel Categories
          </button>
          {vesselCategories.map((v) => (
            <button
              key={v.id}
              onClick={() => setSelectedCategory(v.id)}
              className={`px-5 py-2.5 rounded-lg text-xs font-mono font-bold uppercase tracking-wider transition-all ${
                selectedCategory === v.id 
                  ? 'bg-pak-gold text-pak-blue shadow-lg' 
                  : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
              }`}
            >
              {v.title}
            </button>
          ))}
        </div>

        {/* Vessel Category Cards */}
        <div className="space-y-16">
          {filteredVessels.map((vessel) => {
            const Icon = vessel.icon;
            return (
              <motion.div
                key={vessel.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-[#0A1526] border border-white/[0.08] rounded-xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10"
              >
                {/* Image */}
                <div className="lg:col-span-5 relative aspect-[16/10] rounded-lg overflow-hidden border border-white/10">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={vessel.image}
                    alt={vessel.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-transparent to-transparent"></div>
                  <div className="absolute top-4 left-4 p-2.5 bg-[#050A14]/90 border border-white/15 rounded-md text-[#D4AF37]">
                    <Icon size={20} />
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <span className="text-pak-gold text-xs font-mono uppercase tracking-widest block font-semibold mb-1">
                      {vessel.subtitle}
                    </span>
                    <h2 className="text-3xl font-serif font-bold text-white mb-3">
                      {vessel.title}
                    </h2>
                    <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
                      {vessel.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                    <div>
                      <h4 className="text-xs font-mono uppercase text-pak-gold font-bold mb-2">Vessel Types Covered:</h4>
                      <ul className="space-y-1 text-xs text-gray-300 font-light">
                        {vessel.types.map((t, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <span className="w-1.5 h-1.5 bg-pak-gold rounded-full"></span>
                            <span>{t}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase text-pak-gold font-bold mb-2">Key Engineering Capabilities:</h4>
                      <ul className="space-y-1 text-xs text-gray-300 font-light">
                        {vessel.keyServices.map((s, idx) => (
                          <li key={idx} className="flex items-center space-x-2">
                            <CheckCircle2 size={12} className="text-emerald-400 shrink-0" />
                            <span>{s}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to={`/quote?vesselType=${encodeURIComponent(vessel.title)}`}
                      className="px-5 py-2.5 bg-[#C8102E] hover:bg-[#a90d26] text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors flex items-center space-x-2 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      <span>Request Quote</span>
                      <ArrowRight size={14} />
                    </Link>

                    <Link
                      to="/contact"
                      className="px-5 py-2.5 bg-white/10 hover:bg-white/15 border border-white/10 text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      Speak to Engineer
                    </Link>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      <div className="mt-20">
        <CTA />
      </div>
    </div>
  );
}
