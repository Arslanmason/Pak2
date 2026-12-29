import { Helmet } from 'react-helmet-async';
import { Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';
import ProjectShowcase from '../components/ProjectShowcase';
import MarineProjectGallery from '../components/MarineProjectGallery';
import ProjectTimeline from '../components/ProjectTimeline';

export default function ProjectsPage() {
  return (
    <div className="pt-20 pb-0 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Marine Engineering Case Studies & Project Portfolio | PAK Engineering Ltd Lagos</title>
        <meta 
          name="description" 
          content="Explore verified case studies of ship repairs, diesel generator overhauls, barge steel plate renewals, pre-purchase surveys, and aluminum patrol boat builds executed by PAK Engineering Ltd in Lagos, Nigeria." 
        />
        <meta 
          name="keywords" 
          content="Ship repair case studies Lagos, Marine engineering portfolio Nigeria, Generator overhaul ship, Hull plate renewal barge, Vessel inspection case study" 
        />
        <link rel="canonical" href="https://pakengineering.com.ng/projects" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/projects" />
        <meta property="og:title" content="Marine Engineering Project Portfolio | PAK Engineering Ltd" />
        <meta 
          property="og:description" 
          content="Verified marine engineering case studies across ship repairs, generator overhauls, and boat building in Lagos, Nigeria." 
        />
      </Helmet>

      <SEOStructuredData 
        serviceName="Marine Engineering Case Studies" 
        serviceDescription="Portfolio of completed marine engineering, ship repair, and boat building projects in Lagos, Nigeria." 
      />

      {/* Main Responsive Project Showcase Component */}
      <ProjectShowcase 
        title="Representative Ship Repair & Engineering Showcase"
        subtitle="Explore representative marine engineering scopes across commercial cargo vessels, azimuth escort tugs, offshore barges, and product tankers at Naval Dockyard, Victoria Island, Lagos."
      />

      {/* Full Publish-Ready Marine Engineering & Drydocking Manifest Gallery */}
      <MarineProjectGallery />

      {/* Scroll-Triggered End-to-End Ship Repair Timeline */}
      <ProjectTimeline />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-20">
        {/* Client Confidentiality Notice */}
        <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 text-center space-y-4 max-w-3xl mx-auto">
          <div className="w-11 h-11 bg-[#050A14] text-[#D4AF37] rounded-lg flex items-center justify-center mx-auto border border-white/10">
            <Lock size={18} />
          </div>
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
            Client Confidentiality & Restricted Naval Records
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
            To safeguard client commercial advantages and proprietary maritime operations, specific commercial terms for defense, naval, and private tanker fleets are protected. Technical drawing packages, class certificates, and ultrasonic test records are available upon authorized NDA request.
          </p>
          <div className="pt-2">
            <Link
              to="/quote"
              className="inline-block px-6 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] font-semibold rounded-md text-xs uppercase tracking-wider transition-colors"
            >
              Request Confidential Project Case Studies
            </Link>
          </div>
        </div>
      </div>

      <CTA />
    </div>
  );
}
