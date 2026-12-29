import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, BookOpen, Clock, ArrowRight, CheckCircle2, ShieldCheck, X, FileText, Anchor } from 'lucide-react';
import { Link } from 'react-router-dom';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

interface InsightArticle {

  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  keyTakeaways: string[];
  fullContent: string[];
}

const articlesData: InsightArticle[] = [
  {
    id: 'insight-1',
    title: 'Vessel Maintenance Best Practices for West African Waters',
    category: 'Vessel Maintenance',
    readTime: '4 min read',
    summary: 'Operational strategies to prevent accelerated marine growth, bio-fouling, and seawater cooling line corrosion in tropical high-humidity coastal environments.',
    keyTakeaways: [
      'Implement scheduled sea-chest strainer cleaning every 60-90 days.',
      'Maintain active cathodic protection & sacrificial anode monitoring.',
      'Enforce routine lube oil sampling and viscosity tests.'
    ],
    fullContent: [
      'Operating marine vessels in tropical marine environments presents heightened technical challenges. High sea water temperatures accelerate bio-fouling and barnacle accumulation on hull surfaces, while elevated salinity speeds up electrolytic galvanic corrosion.',
      'To maintain fuel efficiency and avoid unexpected engine overheating, ship engineers must strictly adhere to preventive maintenance schedules. Key practices include monitoring cooling water heat exchanger pressure drops, regularly inspecting outboard sea valves, and ensuring anti-fouling hull coatings are inspected during scheduled port calls.',
      'At PAK Engineering Ltd, our marine team at Naval Dockyard Lagos offers full maintenance audits and hull cleaning solutions to keep commercial vessels operating at peak thermodynamic efficiency.'
    ]
  },
  {
    id: 'insight-2',
    title: 'What to Consider Before Purchasing a Used Vessel',
    category: 'Acquisition & Purchase',
    readTime: '5 min read',
    summary: 'A technical buyer checklist covering machinery overhaul histories, class survey status, remaining hull plate thickness, and hidden defect risks.',
    keyTakeaways: [
      'Verify continuous classification society survey records.',
      'Conduct ultrasonic thickness testing on bottom and keel plating.',
      'Inspect crankshaft deflection readings for main engines.'
    ],
    fullContent: [
      'Acquiring a second-hand ship or commercial vessel represents a major capital investment. Buyers must look beyond surface paintwork and cosmetic presentation to evaluate underlying structural and mechanical integrity.',
      'Essential pre-acquisition verification steps include inspecting class survey status certificates, reviewing logbook maintenance entries, checking main engine crankshaft deflection history, and executing independent ultrasonic hull thickness measurements.',
      'Engaging an independent marine engineering firm like PAK Engineering Ltd ensures objective pre-purchase inspection surveys that protect buyers from undisclosed repair liabilities.'
    ]
  },
  {
    id: 'insight-3',
    title: 'Importance of Pre-Purchase Vessel Inspection',
    category: 'Inspection',
    readTime: '4 min read',
    summary: 'Why independent condition surveys protect buyers, charterers, and maritime investors from undisclosed mechanical failure liabilities.',
    keyTakeaways: [
      'Identifies immediate safety and class non-compliance items.',
      'Provides accurate capital expenditure estimates for required repairs.',
      'Establishes an objective baseline for commercial negotiation.'
    ],
    fullContent: [
      'A pre-purchase vessel survey provides an unvarnished technical assessment of a vessel’s current physical and operational state. Without a rigorous survey, buyers risk inheriting deferred maintenance debt, failing class inspections, or experiencing catastrophic propulsion breakdown shortly after acquisition.',
      'Our senior surveyors at PAK Engineering Ltd conduct holistic assessments covering main auxiliary engines, steering gear, electrical switchboards, cargo handling equipment, and structural hull condition at Lagos anchorage or berths.'
    ]
  },
  {
    id: 'insight-4',
    title: 'Common Causes of Vessel Repair Requirements',
    category: 'Vessel Repair',
    readTime: '4 min read',
    summary: 'Analysis of recurring marine equipment defects, including shaft misalignment, sea water pump cavitation, and hull frame fatigue.',
    keyTakeaways: [
      'Improper engine alignment leads to stern tube seal failure and vibration.',
      'Lack of fuel oil purification causes fuel injector scoring.',
      'Uncontrolled ballast water corrosion weakens internal tank frames.'
    ],
    fullContent: [
      'Frequent marine equipment failures can usually be traced to root causes that develop over months of operation. Propeller shaft misalignment creates excessive stress on bearings and seals, eventually causing water ingress or coupling failure.',
      'By identifying early warning signs such as unusual machinery vibration, thermal spikes, or oil contamination, vessel operators can schedule targeted repairs at Naval Dockyard before major structural failure occurs.'
    ]
  },
  {
    id: 'insight-5',
    title: 'Ship Maintenance Planning & Dry-Dock Preparation',
    category: 'Vessel Maintenance',
    readTime: '5 min read',
    summary: 'How structured maintenance roadmaps reduce off-hire duration and streamline shipyard repair execution.',
    keyTakeaways: [
      'Prepare a detailed repair specification 60 days before dry-docking.',
      'Pre-order long-lead mechanical spare parts and class steel plates.',
      'Define clear work boundaries between ship crew and dockyard engineers.'
    ],
    fullContent: [
      'Minimizing off-hire time is crucial for ship profitability. Effective shipyard repair execution depends on comprehensive pre-docking preparation, clear technical specifications, and early material procurement.',
      'PAK Engineering Ltd works closely with vessel managers to draft precise repair work scopes, coordinate class surveyor attendance, and execute steel renewals and overhauls on time.'
    ]
  },
  {
    id: 'insight-6',
    title: 'Marine Engineering Project Considerations',
    category: 'Consultancy',
    readTime: '4 min read',
    summary: 'Key technical factors when planning vessel modifications, repowering projects, or structural barge conversions.',
    keyTakeaways: [
      'Recalculate stability and trim parameters prior to structural modification.',
      'Ensure electrical generator capacity matches new auxiliary loads.',
      'Coordinate hot-work permits and gas-free certifications.'
    ],
    fullContent: [
      'Structural conversions or engine repowering projects require thorough engineering feasibility studies. Altering vessel weight distribution affects stability, freeboard, and draft parameters.',
      'Our consultancy services provide engineering calculations, CAD drawings, and technical supervision to guarantee project success and regulatory compliance.'
    ]
  },
  {
    id: 'insight-7',
    title: 'Boat and Yacht Maintenance Best Practices',
    category: 'Vessel Maintenance',
    readTime: '3 min read',
    summary: 'Specialized maintenance guidelines for aluminum, fiberglass, and steel leisure and utility craft.',
    keyTakeaways: [
      'Routinely inspect hull-thru-fittings and sea cocks.',
      'Flush inboard cooling systems after extended idle periods.',
      'Maintain trim tab hydraulics and steering fluid integrity.'
    ],
    fullContent: [
      'Boats and motor yachts require refined mechanical and cosmetic care. Galvanic corrosion on aluminum hulls or stern drives can cause rapid pitting if sacrificial anodes are neglected.',
      'PAK Engineering Ltd offers specialized yacht maintenance, engine tuning, shaft alignment, and hull re-coating services.'
    ]
  },
  {
    id: 'insight-8',
    title: 'Tanker Inspection Considerations & Safety Standards',
    category: 'Inspection',
    readTime: '5 min read',
    summary: 'Key compliance aspects for liquid product carriers, cargo pump integrity, and gas-free safety protocols.',
    keyTakeaways: [
      'Verify inert gas generator operating pressures.',
      'Inspect cargo piping expansion joints and manifold valves.',
      'Ensure emergency shut-down (ESD) systems pass functional testing.'
    ],
    fullContent: [
      'Tanker operations carry strict safety and environmental regulations. Pre-charter and routine inspections must verify that cargo tanks, inert gas systems, and discharge valves operate flawlessly without leakage.',
      'Our team provides certified tanker inspection support in compliance with international maritime safety codes.'
    ]
  }
];

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);

  const categories = ['All', 'Vessel Maintenance', 'Vessel Repair', 'Inspection', 'Acquisition & Purchase', 'Consultancy'];

  const filteredArticles = selectedCategory === 'All'
    ? articlesData
    : articlesData.filter(a => a.category === selectedCategory);

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Marine Engineering Insights & Technical Articles | PAK Engineering Ltd Lagos</title>
        <meta name="description" content="Technical guidelines on vessel maintenance, pre-purchase surveys, ship repair, generator overhauls, and drydocking preparation from marine engineers at Naval Dockyard, Victoria Island, Lagos." />
        <meta name="keywords" content="Marine engineering articles Nigeria, Ship maintenance guidelines, Pre-purchase survey checklist, Drydocking preparation Lagos, Vessel repair insights" />
        <link rel="canonical" href="https://pakengineering.com.ng/insights" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/insights" />
        <meta property="og:title" content="Marine Engineering Insights & Technical Articles | PAK Engineering Ltd" />
        <meta property="og:description" content="Technical considerations and preventive maintenance best practices for shipowners, fleet operators, and charterers in West Africa." />
      </Helmet>

      <SEOStructuredData serviceName="Marine Engineering Articles & Knowledge" serviceDescription="Technical articles and preventive maintenance guidelines for shipowners and fleet managers." />


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pak-gold/10 border border-pak-gold/20 text-pak-gold text-xs font-mono uppercase tracking-widest mb-4">
            <BookOpen size={14} />
            <span>Maritime Technical Knowledge</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-white">
            Marine Engineering Insights
          </h1>
          <p className="text-gray-300 text-sm font-light leading-relaxed">
            Professional technical considerations, preventive maintenance best practices, and inspection guidelines for vessel owners, ship managers, and charterers.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded text-xs font-mono uppercase font-bold transition-colors ${
                selectedCategory === cat
                  ? 'bg-pak-gold text-pak-blue'
                  : 'bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredArticles.map((article) => (
            <motion.div
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-900 border border-white/10 rounded-2xl p-6 flex flex-col justify-between hover:border-pak-gold/40 transition-colors shadow-xl"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-pak-gold">
                  <span className="uppercase tracking-wider font-bold">{article.category}</span>
                  <span className="flex items-center space-x-1 text-gray-400">
                    <Clock size={12} />
                    <span>{article.readTime}</span>
                  </span>
                </div>

                <h3 className="text-lg font-serif font-bold text-white leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  {article.summary}
                </p>

                <div className="pt-3 border-t border-white/10 space-y-1.5">
                  <span className="text-[10px] font-mono uppercase text-pak-gold font-bold block">Key Technical Points:</span>
                  {article.keyTakeaways.slice(0, 2).map((takeaway, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-[11px] text-gray-300 font-light">
                      <CheckCircle2 size={12} className="text-emerald-400 mt-0.5 shrink-0" />
                      <span>{takeaway}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6">
                <button
                  onClick={() => setActiveArticle(article)}
                  className="w-full py-2.5 bg-white/5 hover:bg-pak-gold/10 text-pak-gold border border-pak-gold/30 hover:border-pak-gold rounded text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center space-x-2"
                >
                  <span>Read Full Insight</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal Article Reader */}
        <AnimatePresence>
          {activeArticle && (
            <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/20 rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl space-y-6 text-white"
              >
                <button
                  onClick={() => setActiveArticle(null)}
                  className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white bg-white/5 rounded-full transition-colors"
                  aria-label="Close article"
                >
                  <X size={20} />
                </button>

                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 text-pak-gold font-mono text-xs uppercase font-bold">
                    <FileText size={14} />
                    <span>{activeArticle.category} • {activeArticle.readTime}</span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
                    {activeArticle.title}
                  </h2>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-pak-gold/30 space-y-2">
                  <span className="text-xs font-mono font-bold uppercase text-pak-gold block">Key Technical Takeaways:</span>
                  <ul className="space-y-1.5 text-xs text-gray-300 font-light">
                    {activeArticle.keyTakeaways.map((t, idx) => (
                      <li key={idx} className="flex items-start space-x-2">
                        <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 shrink-0" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                  {activeArticle.fullContent.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-gray-400 font-light">
                    Need engineering support for your vessel?
                  </div>
                  <Link
                    to="/quote"
                    className="px-6 py-2.5 bg-pak-red hover:bg-red-700 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-lg"
                  >
                    Discuss Requirement With Engineers
                  </Link>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>

      <div className="mt-16">
        <CTA />
      </div>
    </div>
  );
}
