import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ShoppingBag, CheckCircle2, ArrowRight, ShieldCheck, FileCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

export default function AcquisitionPage() {
  const steps = [
    { num: '01', title: 'Define Vessel Requirements', desc: 'Establishing operational specifications, draft limits, cargo capacities, machinery preferences, and capital budget.' },
    { num: '02', title: 'Identify Options', desc: 'Sourcing candidate vessels in local Nigerian or regional maritime markets matching operational criteria.' },
    { num: '03', title: 'Initial Technical Review', desc: 'Evaluating class survey history, vessel certificates, maintenance records, and operational logs.' },
    { num: '04', title: 'Condition Assessment', desc: 'Conducting physical pre-purchase inspection of hull structure, engine room, and deck machinery.' },
    { num: '05', title: 'Commercial Evaluation', desc: 'Estimating immediate repair liabilities, drydocking requirements, and overall asset valuation.' },
    { num: '06', title: 'Purchase Decision', desc: 'Providing clear technical summary to help the buyer make a risk-mitigated acquisition decision.' },
    { num: '07', title: 'Acquisition Support', desc: 'Assisting with technical handovers, reactivation maintenance, and initial operational setup.' }
  ];

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Vessel Purchase & Acquisition Support | PAK Engineering Ltd Lagos</title>
        <meta name="description" content="Technical vessel acquisition advisory, pre-purchase evaluation, valuation audits, and technical due diligence by PAK Engineering Ltd marine consultants in Lagos, Nigeria." />
        <meta name="keywords" content="Vessel acquisition advisory Nigeria, Buy ship Lagos, Pre-purchase technical due diligence, Ship valuation Nigeria, Marine asset evaluation" />
        <link rel="canonical" href="https://pakengineering.com.ng/acquisition" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/acquisition" />
        <meta property="og:title" content="Vessel Purchase & Acquisition Technical Advisory | PAK Engineering Ltd" />
        <meta property="og:description" content="Risk-mitigated vessel acquisition advisory and technical due diligence by PAK Engineering Ltd." />
      </Helmet>

      <SEOStructuredData serviceName="Vessel Acquisition Technical Advisory" serviceDescription="Technical due diligence, pre-purchase valuation, and vessel acquisition advisory in Nigeria." />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 inline-flex items-center gap-2">
            <ShoppingBag size={14} />
            <span>Investment Technical Assurance</span>
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-white">
            Vessel Purchase & Acquisition Support
          </h1>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Protecting shipowners, corporate buyers, and maritime investors through rigorous technical due diligence before capital commitment.
          </p>
        </div>

        {/* Acquisition Journey */}
        <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 sm:p-12 mb-20 shadow-2xl space-y-8">
          <h2 className="text-3xl font-serif font-bold text-white text-center">
            The 7-Step Acquisition Technical Process
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((step) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white/5 p-6 rounded-xl border border-white/10 space-y-3"
              >
                <span className="text-xs font-mono font-bold text-pak-gold bg-pak-gold/20 px-3 py-1 rounded inline-block">
                  Step {step.num}
                </span>
                <h3 className="text-lg font-bold text-white">{step.title}</h3>
                <p className="text-xs text-gray-300 font-light leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="pt-6 text-center">
            <Link
              to={`/quote?service=${encodeURIComponent('Vessel Purchase & Acquisition')}`}
              className="inline-flex items-center space-x-2 px-8 py-3.5 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold text-xs uppercase tracking-wider rounded-md transition-colors shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>Discuss Vessel Acquisition</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

      </div>

      <CTA />
    </div>
  );
}
