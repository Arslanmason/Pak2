import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ShieldCheck, Anchor, MapPin, Award } from 'lucide-react';
import About from '../components/About';
import LeadershipSection from '../components/LeadershipSection';
import MissionValues from '../components/MissionValues';
import ClientSuccessStories from '../components/ClientSuccessStories';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function AboutUs() {
  return (
    <div className="flex-grow pt-20 bg-[#050A14] text-slate-100">
      <Helmet>
        <title>About PAK Engineering Ltd | Premier Marine Engineers Naval Dockyard Lagos</title>
        <meta name="description" content="Discover PAK Engineering Ltd, located at Naval Dockyard, Victoria Island, Lagos. Founded by a retired Nigerian Navy Marine Engineer, delivering high-precision ship repair, vessel building, and marine consultancy." />
        <meta name="keywords" content="PAK Engineering Ltd Lagos, Marine engineering company Victoria Island, Ship repair Naval Dockyard, Nigerian Navy retired marine engineer, Vessel maintenance company Nigeria" />
        <link rel="canonical" href="https://pakengineering.com.ng/about" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/about" />
        <meta property="og:title" content="About PAK Engineering Ltd | Marine Engineering Naval Dockyard Lagos" />
        <meta property="og:description" content="Professional marine engineering services delivered from Naval Dockyard, Victoria Island, Lagos, Nigeria." />
      </Helmet>

      <SEOStructuredData type="Organization" />

      {/* Hero Header */}

      <section className="relative py-24 flex items-center justify-center overflow-hidden bg-slate-900 border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img loading="lazy" 
            src="/images/ndl_graving_dock_lagos.webp" 
            alt="Naval Dockyard graving drydock basin in Victoria Island, Lagos" 
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/90 to-slate-950"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-pak-gold text-xs font-mono font-bold tracking-widest uppercase mb-3 block">Corporate Profile</span>
            <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white mb-6">About PAK Engineering Ltd</h1>
            <div className="h-1 w-20 bg-pak-red mx-auto mb-6"></div>
            <p className="text-gray-300 text-sm sm:text-base font-light leading-relaxed max-w-2xl mx-auto">
              Professional marine engineering services delivered from our strategic office location within the Naval Dockyard complex in Victoria Island, Lagos.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Primary About Component */}
      <About />

      {/* Leadership & Marine Engineering Expertise */}
      <LeadershipSection />

      {/* Mission & Core Values */}
      <MissionValues />

      {/* Location & Facility Context Section */}
      <section className="py-20 bg-slate-900 text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-pak-gold/10 text-pak-gold text-xs font-mono uppercase tracking-widest">
                <MapPin size={14} />
                <span>Naval Dockyard Victoria Island</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                Strategic Location in Lagos Maritime Hub
              </h2>

              <p className="text-gray-300 text-sm font-light leading-relaxed">
                PAK Engineering Ltd operates from its office located at <strong>Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos, Nigeria</strong>.
              </p>

              <p className="text-gray-400 text-xs font-light leading-relaxed">
                This location provides strategic proximity to major Lagos commercial berths, anchorages, and maritime channels, enabling rapid technical response and seamless collaboration with vessel operators, superintendents, and classification surveyors.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-pak-gold block uppercase font-bold mb-1">Official Address</span>
                  <span className="text-gray-300">Naval Dockyard 28, Ahmadu Bello Way, VI, Lagos</span>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <span className="text-pak-gold block uppercase font-bold mb-1">Direct Lines</span>
                  <span className="text-gray-300">+234 803 333 8495<br />+234 802 037 6918</span>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img loading="lazy" 
                src="/images/ndl_cargo_ship_berth.webp" 
                alt="Commercial cargo vessel and tugboat moored at Naval Dockyard, Victoria Island, Lagos" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-slate-950/80 backdrop-blur-md border border-white/10 rounded-xl text-xs text-gray-300 font-light">
                PAK Engineering Ltd — Servicing Commercial, Naval & Private Vessels in Lagos & Regional Waters.
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Client Success Stories Carousel */}
      <ClientSuccessStories 
        title="Client Success Stories"
        subtitle="Direct evaluations and operational appraisals from Nigerian and international shipping lines, vessel superintendents, and marine surveyors."
      />

      <CTA />
    </div>
  );
}
