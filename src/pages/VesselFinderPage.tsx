import React from 'react';
import { Helmet } from 'react-helmet-async';
import VesselServiceFinder from '../components/VesselServiceFinder';
import CorporateTrustSection from '../components/CorporateTrustSection';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function VesselFinderPage() {
  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Vessel Service Finder | PAK Engineering Ltd Lagos</title>
        <meta name="description" content="Match your vessel type (Ship, Tanker, Barge, Patrol Craft, Yacht) with specialized marine repair, maintenance, building, or inspection services in Lagos, Nigeria." />
        <meta name="keywords" content="Vessel service finder Lagos, Marine repair matching tool, Ship repair finder Nigeria, Vessel maintenance selector" />
        <link rel="canonical" href="https://pakengineering.com.ng/vessel-finder" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/vessel-finder" />
        <meta property="og:title" content="Vessel Service Finder | PAK Engineering Ltd" />
        <meta property="og:description" content="Find the exact engineering service for your vessel category in Lagos, Nigeria." />
      </Helmet>

      <SEOStructuredData serviceName="Vessel Service Finder Tool" serviceDescription="Interactive vessel service matching tool for shipowners and fleet operators in West Africa." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <VesselServiceFinder />
        <CorporateTrustSection />
      </div>

      <div className="mt-16">
        <CTA />
      </div>
    </div>
  );
}
