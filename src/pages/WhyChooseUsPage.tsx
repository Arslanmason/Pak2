import { Helmet } from 'react-helmet-async';
import { Award } from 'lucide-react';
import WhyChooseUs from '../components/WhyChooseUs';
import LeadershipSection from '../components/LeadershipSection';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function WhyChooseUsPage() {
  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Why Choose PAK Engineering Ltd | Trusted Marine Engineering Lagos</title>
        <meta name="description" content="Discover why shipowners and fleet managers choose PAK Engineering Ltd for marine repairs, maintenance, consultancy, and pre-purchase inspection in Lagos, Nigeria." />
        <meta name="keywords" content="Why choose PAK Engineering, Trusted marine engineer Lagos, Naval Dockyard ship repair team, Professional marine services Nigeria" />
        <link rel="canonical" href="https://pakengineering.com.ng/why-choose-us" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/why-choose-us" />
        <meta property="og:title" content="Why Choose PAK Engineering Ltd | Trusted Marine Engineering" />
        <meta property="og:description" content="Naval architectural precision, multi-vessel competence, and dependable dockyard execution in Victoria Island, Lagos." />
      </Helmet>

      <SEOStructuredData type="Organization" />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 text-center">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pak-gold/10 border border-pak-gold/20 text-pak-gold text-xs font-mono uppercase tracking-widest mb-4">
          <Award size={14} />
          <span>Proven Technical Credibility</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-white mb-4">
          Why Choose PAK Engineering Ltd
        </h1>
        <p className="text-gray-300 text-sm font-light leading-relaxed max-w-2xl mx-auto">
          Delivering engineering discipline, multi-vessel technical competence, and dependable support from Naval Dockyard, Victoria Island, Lagos.
        </p>
      </div>

      <WhyChooseUs />
      <LeadershipSection />
      <CTA />
    </div>
  );
}
