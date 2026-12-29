import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import React, { Suspense } from 'react';
import Services from '../components/Services';
import About from '../components/About';
import SEOStructuredData from '../components/SEOStructuredData';

const LeadershipSection = React.lazy(() => import('../components/LeadershipSection'));
const VesselServiceFinder = React.lazy(() => import('../components/VesselServiceFinder'));
const VesselsWeServe = React.lazy(() => import('../components/VesselsWeServe'));
const ConsultancyAndAcquisition = React.lazy(() => import('../components/ConsultancyAndAcquisition'));
const ProjectShowcase = React.lazy(() => import('../components/ProjectShowcase'));
const ProjectTimeline = React.lazy(() => import('../components/ProjectTimeline'));
const ClientSuccessStories = React.lazy(() => import('../components/ClientSuccessStories'));
const WhyChooseUs = React.lazy(() => import('../components/WhyChooseUs'));
const CTA = React.lazy(() => import('../components/CTA'));

export default function Home() {
  return (
    <div className="flex-grow bg-[#050A14] text-slate-100">
      <Helmet>
        <title>PAK Engineering Ltd | Marine Engineering & Ship Repair Services | Naval Dockyard, Lagos</title>
        <meta
          name="description"
          content="PAK Engineering Ltd delivers precision marine engineering, ship repairs, vessel building, maintenance, pre-purchase vessel inspection, and technical consultancy at Naval Dockyard, Victoria Island, Lagos, Nigeria."
        />
        <meta
          name="keywords"
          content="Ship repair Lagos, Marine engineering Nigeria, Naval Dockyard Victoria Island, Vessel maintenance, Ship building, Pre-purchase vessel inspection, Marine consultancy, Tanker repairs, Boat building Lagos"
        />
        <link rel="canonical" href="https://pakengineering.com.ng/" />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/" />
        <meta property="og:title" content="PAK Engineering Ltd | Marine Engineering & Ship Repair Services" />
        <meta
          property="og:description"
          content="Naval architectural precision, vessel repairs, ship building, and marine consultancy at Naval Dockyard, Victoria Island, Lagos, Nigeria."
        />
        <meta
          property="og:image"
          content="https://pakengineering.com.ng/images/ndl_osv_drydock_lagos.webp"
        />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="PAK Engineering Ltd | Marine Engineering Services Lagos" />
        <meta
          name="twitter:description"
          content="Ship repair, vessel construction, maintenance, and marine inspection services at Naval Dockyard, Lagos, Nigeria."
        />
        <meta
          name="twitter:image"
          content="https://pakengineering.com.ng/images/ndl_osv_drydock_lagos.webp"
        />
      </Helmet>

      <SEOStructuredData type="LocalBusiness" />

      <Hero />

      {/* Flagship Animated Services Architecture */}
      <Services />

      <About />

      <Suspense fallback={null}>
        <LeadershipSection />
        <div className="bg-[#0A1526] border-t border-white/[0.08] py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <VesselServiceFinder />
          </div>
        </div>
        <VesselsWeServe />
        <ProjectShowcase limit={12} title="Representative Ship Repair & Engineering Profiles" />
        <ProjectTimeline />
        <ClientSuccessStories />
        <ConsultancyAndAcquisition />
        <WhyChooseUs />
        <CTA />
      </Suspense>
    </div>
  );
}
