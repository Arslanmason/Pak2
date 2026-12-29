import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Search, ShieldCheck, CheckCircle2, ArrowRight, FileText } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function InspectionPage() {
  const inspectionTypes = [
    {
      title: "Pre-Purchase Technical Inspection",
      description: "Thorough pre-acquisition evaluation of hull structure, engine room machinery, safety gear, and navigation electronics to reveal hidden liabilities prior to purchase."
    },
    {
      title: "Vessel General Condition Assessment",
      description: "Comprehensive physical and mechanical audit assessing overall seaworthiness, operational readiness, and compliance status."
    },
    {
      title: "Structural & Hull Integrity Survey",
      description: "Close visual and non-destructive ultrasonic thickness evaluation of hull plating, decks, frames, and ballast tanks."
    },
    {
      title: "Maintenance & Repair Scope Assessment",
      description: "Detailed pre-docking inspection identifying essential repair items, steel renewal quantities, and machinery overhaul priorities."
    }
  ];

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Pre-Purchase Vessel Inspection & Condition Surveys | PAK Engineering Ltd Lagos</title>
        <meta name="description" content="Independent pre-purchase vessel inspection, condition surveys, hull thickness NDT audits, and maintenance scoping by PAK Engineering Ltd marine engineers in Lagos, Nigeria." />
        <meta name="keywords" content="Vessel inspection Lagos, Pre-purchase ship survey Nigeria, Hull thickness testing, Marine condition report, Ship survey Victoria Island" />
        <link rel="canonical" href="https://pakengineering.com.ng/inspection" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/inspection" />
        <meta property="og:title" content="Pre-Purchase Vessel Inspection & Condition Surveys | PAK Engineering Ltd" />
        <meta property="og:description" content="Independent pre-purchase vessel inspection and hull audits by PAK Engineering Ltd marine engineers in Lagos, Nigeria." />
      </Helmet>

      <SEOStructuredData serviceName="Pre-Purchase Vessel Inspection" serviceDescription="Technical pre-purchase vessel surveys, hull thickness audits, and machinery inspections at Lagos Anchorage and Nigerian Ports." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 inline-flex items-center gap-2">
            <Search size={14} />
            <span>Condition Audits & Surveys</span>
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-white">
            Vessel Inspection Services
          </h1>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Transparent, objective, and detailed technical inspections conducted by experienced marine engineers to protect your maritime investments.
          </p>
        </div>

        {/* Inspection Types */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {inspectionTypes.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 hover:border-[#D4AF37]/40 transition-colors shadow-xl space-y-4"
            >
              <div className="p-3 bg-[#D4AF37]/10 text-[#D4AF37] rounded-md inline-block">
                <Search size={22} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">
                {item.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Inspection Scope Deliverables */}
        <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 sm:p-12 mb-20 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-pak-gold text-xs font-mono uppercase tracking-widest font-semibold block">Deliverable Standards</span>
            <h2 className="text-3xl font-serif font-bold text-white">
              What Is Included in Our Inspection Report
            </h2>
            <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
              Every inspection concludes with a clear, photographic technical report delivered within 48 hours of inspection completion.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 text-xs font-light text-gray-300">
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Engine Room & Machinery Condition Audit</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Hull Plate & Structural Thickness Overview</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Electrical & Navigation Systems Testing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                <span>Defect Categorization & Estimated Repair Costs</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 p-6 rounded-xl border border-white/10 text-center space-y-4">
            <FileText size={40} className="text-pak-gold mx-auto" />
            <h3 className="text-lg font-bold text-white">Book an Inspection</h3>
            <p className="text-xs text-gray-400 font-light">
              Available for vessels berthed in Lagos, Port Harcourt, Delta Ports, or anchorage locations.
            </p>
            <Link
              to={`/quote?service=${encodeURIComponent('Vessel Inspection')}`}
              className="inline-block w-full py-3 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold rounded-md text-xs uppercase tracking-wider transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Request a Vessel Inspection
            </Link>
          </div>
        </div>

      </div>

      <CTA />
    </div>
  );
}
