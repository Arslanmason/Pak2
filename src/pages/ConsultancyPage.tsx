import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Compass, CheckCircle2, FileText, ArrowRight, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function ConsultancyPage() {
  const consultancyServices = [
    {
      title: "Marine Technical Project Advisory",
      description: "Independent engineering consultation for complex vessel repairs, engine modifications, and structural refits."
    },
    {
      title: "Repair & Drydock Specification Scoping",
      description: "Drafting detailed engineering scopes of work (SOW) and technical specifications to ensure competitive dockyard bidding and precise repair execution."
    },
    {
      title: "Machinery Failure & Root Cause Analysis",
      description: "Rigorous marine engineering investigation into engine breakdowns, shaft alignment issues, and system failures."
    },
    {
      title: "Fleet Maintenance Strategy",
      description: "Developing structured preventive maintenance schedules and condition-based monitoring programs to minimize vessel downtime."
    }
  ];

  const workflowSteps = [
    { num: "01", title: "Client Enquiry", desc: "Initial dialogue to identify operational issues, repair goals or consultation objectives." },
    { num: "02", title: "Document & Class Review", desc: "Technical analysis of vessel drawings, class survey records, and maintenance logs." },
    { num: "03", title: "Onsite Technical Assessment", desc: "Physical inspection and engineering review executed onboard or at berth." },
    { num: "04", title: "Engineering Findings & Report", desc: "Formal technical advisory report with prioritized recommendations and cost estimations." },
    { num: "05", title: "Implementation Support", desc: "Ongoing engineering guidance during repair execution or drydocking supervision." }
  ];

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Marine Engineering Consultancy & Drydock Advisory | PAK Engineering Ltd Lagos</title>
        <meta name="description" content="Independent marine engineering consultancy, drydock specification scoping, failure investigation, and naval architectural advisory in Lagos, Nigeria." />
        <meta name="keywords" content="Marine engineering consultancy Lagos, Drydock scoping Nigeria, Marine failure analysis, Naval architect advisory Victoria Island, Fleet maintenance advisory" />
        <link rel="canonical" href="https://pakengineering.com.ng/consultancy" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/consultancy" />
        <meta property="og:title" content="Marine Engineering Consultancy & Advisory | PAK Engineering Ltd" />
        <meta property="og:description" content="Independent marine engineering consultation and drydocking advisory at Naval Dockyard, Victoria Island, Lagos." />
      </Helmet>

      <SEOStructuredData serviceName="Marine Engineering Consultancy" serviceDescription="Independent marine engineering advisory, failure investigation, and drydock specification scoping in Nigeria." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 inline-flex items-center gap-2">
            <Compass size={14} />
            <span>Independent Engineering Advisory</span>
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-white">
            Marine Engineering Consultancy
          </h1>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Led by a retired Nigerian Navy Marine Engineer, PAK Engineering Ltd provides technical clarity, rigorous analysis, and strategic engineering advice for shipowners and fleet managers.
          </p>
        </div>

        {/* Consultancy Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {consultancyServices.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 hover:border-[#D4AF37]/40 transition-colors shadow-xl"
            >
              <div className="p-3 bg-[#D4AF37]/10 text-[#D4AF37] rounded-md inline-block mb-4">
                <Shield size={22} />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Engagement Workflow */}
        <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 sm:p-12 mb-20 shadow-2xl">
          <h2 className="text-3xl font-serif font-bold text-white mb-8 text-center">
            Consultancy Engagement Workflow
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {workflowSteps.map((step) => (
              <div key={step.num} className="bg-white/5 p-6 rounded-xl border border-white/5 space-y-3">
                <span className="text-xs font-mono font-bold text-pak-gold bg-pak-gold/20 px-2.5 py-1 rounded inline-block">
                  {step.num}
                </span>
                <h4 className="text-sm font-bold text-white">{step.title}</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to={`/quote?service=${encodeURIComponent('Marine Engineering Consultancy')}`}
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#D4AF37] text-[#050A14] hover:bg-[#e5c158] font-semibold text-xs uppercase tracking-wider rounded-md transition-colors shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span>Request Marine Consultancy</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

      </div>

      <CTA />
    </div>
  );
}
