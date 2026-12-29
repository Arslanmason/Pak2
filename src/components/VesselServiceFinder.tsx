import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ship,
  Anchor,
  Wrench,
  ShieldCheck,
  FileSearch,
  Compass,
  ShoppingCart,
  Clock,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Send,
  Building2,
  Check,
} from 'lucide-react';
import { trackEvent } from '../services/analytics';

export type VesselTypeOption =
  | 'Ship'
  | 'Commercial Vessel'
  | 'Tanker'
  | 'Boat'
  | 'Yacht'
  | 'Other Marine Craft';

export type RequiredServiceOption =
  | 'Repair'
  | 'Maintenance'
  | 'Building / Construction'
  | 'Consultancy'
  | 'Inspection'
  | 'Purchase / Acquisition'
  | 'Other';

export type VesselStatusOption =
  | 'Operational'
  | 'Under Repair'
  | 'In Need of Maintenance'
  | 'Under Construction'
  | 'Being Considered for Purchase'
  | 'Pre-Purchase Assessment'
  | 'Other';

interface IntelligentRoutingInfo {
  title: string;
  summary: string;
  keyAspects: string[];
  recommendedTimeline: string;
  navalDockyardCapability: string;
}

export function getIntelligentServiceRouting(
  vessel: VesselTypeOption | string,
  service: RequiredServiceOption | string
): IntelligentRoutingInfo {
  const v = vessel.toLowerCase();
  const s = service.toLowerCase();

  if (v.includes('tanker') && s.includes('repair')) {
    return {
      title: 'Tanker Repair Solutions',
      summary:
        'Specialized structural, piping, and valve overhaul services for product carriers and oil tankers in compliance with MARPOL and class standards.',
      keyAspects: [
        'Cargo manifold & discharge pump repairs',
        'Gas-free tank welding & steel plate renewal',
        'High-pressure hydro-blasting & tank lining',
        'Class-aligned ultrasonic thickness gauging',
      ],
      recommendedTimeline: 'Emergency anchorage attendance available in 12–24 hours',
      navalDockyardCapability: 'Naval Dockyard berth coordination for alongside repair work',
    };
  }

  if (v.includes('yacht') && s.includes('maintenance')) {
    return {
      title: 'Yacht Maintenance Solutions',
      summary:
        'Precision mechanical, shaft alignment, generator servicing, and aesthetic surface preservation tailored for luxury motor yachts.',
      keyAspects: [
        'Inboard engine routine service & filter overhauls',
        'Precision prop-shaft alignment & cutless bearing replacement',
        'Anti-fouling bottom coating & hull polishing',
        'Teak deck care & stainless steel refurbishment',
      ],
      recommendedTimeline: 'Scheduled seasonal maintenance window',
      navalDockyardCapability: 'Controlled dockside access coordination',
    };
  }

  if (v.includes('commercial') && s.includes('inspection')) {
    return {
      title: 'Commercial Vessel Inspection',
      summary:
        'Thorough technical condition assessment, machinery health audits, and hull structural surveys for tugs, supply boats, and barges.',
      keyAspects: [
        'Main propulsion & auxiliary machinery health check',
        'Hydraulic winch & towing gear safety assessment',
        'Ultrasonic hull thickness & frame integrity evaluation',
        'Detailed photographic technical survey report',
      ],
      recommendedTimeline: 'Inspection completed within 24–48 hours',
      navalDockyardCapability: 'Dedicated marine surveyor team at Lagos Port',
    };
  }

  if (v.includes('ship') && (s.includes('purchase') || s.includes('acquisition'))) {
    return {
      title: 'Ship Acquisition Support',
      summary:
        'Comprehensive pre-purchase marine surveys, valuation audits, and technical due diligence to protect ship buyers and charterers.',
      keyAspects: [
        'Pre-purchase condition & defect valuation report',
        'Class record verification & flag compliance check',
        'Engine room condition & oil sample testing analysis',
        'Estimated capital expenditure roadmap for buyer',
      ],
      recommendedTimeline: 'Turnaround within 3–5 business days',
      navalDockyardCapability: 'Independent senior marine engineering consultants',
    };
  }

  const cleanTitle = `${vessel} ${service.includes('Building') ? 'Construction' : service} Solutions`;
  return {
    title: cleanTitle,
    summary: `Tailored ${service.toLowerCase()} marine engineering support specifically adapted for ${vessel.toLowerCase()} operations in West African waters.`,
    keyAspects: [
      `Engine & mechanical overhaul tailored to ${vessel}`,
      'Hull & structural integrity evaluation',
      'Class-standard compliant engineering execution',
      'Transparent technical reporting and scope roadmap',
    ],
    recommendedTimeline: 'Custom timeline based on vessel availability',
    navalDockyardCapability: 'Direct engineering support from Naval Dockyard, Victoria Island, Lagos',
  };
}

export default function VesselServiceFinder() {
  const [currentStep, setCurrentStep] = useState(1);
  const [vesselType, setVesselType] = useState<VesselTypeOption>('Ship');
  const [requiredService, setRequiredService] = useState<RequiredServiceOption>('Repair');
  const [vesselStatus, setVesselStatus] = useState<VesselStatusOption>('Operational');

  const [locationData, setLocationData] = useState({
    country: 'Nigeria',
    cityPort: 'Lagos Port / Anchorage',
    currentLocationDetails: 'Naval Dockyard / Anchorage Quay 2',
  });

  const [requirementData, setRequirementData] = useState({
    whatTheyNeed: '',
    currentCondition: '',
    urgency: 'Within 2 Weeks',
    preferredTimeline: '',
    additionalRequirements: '',
  });

  const [contactData, setContactData] = useState({
    fullName: '',
    company: '',
    email: '',
    phone: '',
    preferredMethod: 'Phone / Call',
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState('');

  const vesselTypes: { name: VesselTypeOption; icon: React.ComponentType<{ size?: number }>; desc: string }[] = [
    { name: 'Ship', icon: Ship, desc: 'Ocean cargo, container ships, bulk carriers' },
    { name: 'Commercial Vessel', icon: Building2, desc: 'Tug boats, supply vessels, barges, utility craft' },
    { name: 'Tanker', icon: Anchor, desc: 'Product tankers, crude carriers, chemical vessels' },
    { name: 'Boat', icon: Compass, desc: 'Patrol boats, crew launches, workboats, RIBs' },
    { name: 'Yacht', icon: ShieldCheck, desc: 'Luxury motor yachts, sailing yachts, leisure craft' },
    { name: 'Other Marine Craft', icon: Wrench, desc: 'Dredgers, floating docks, offshore structures' },
  ];

  const services: { name: RequiredServiceOption; icon: React.ComponentType<{ size?: number }>; desc: string }[] = [
    { name: 'Repair', icon: Wrench, desc: 'Hull steel repair, engine overhaul, electrical repairs' },
    { name: 'Maintenance', icon: Clock, desc: 'Routine servicing, anti-fouling, preventive care' },
    { name: 'Building / Construction', icon: Anchor, desc: 'New vessel build, aluminum & steel boat construction' },
    { name: 'Consultancy', icon: Compass, desc: 'Naval architecture, technical advisory, class surveys' },
    { name: 'Inspection', icon: FileSearch, desc: 'Pre-purchase inspection, condition audit, hull surveys' },
    { name: 'Purchase / Acquisition', icon: ShoppingCart, desc: 'Pre-acquisition evaluation, sea trial, valuation' },
    { name: 'Other', icon: ShieldCheck, desc: 'Specialized marine engineering & custom requirements' },
  ];

  const statusOptions: VesselStatusOption[] = [
    'Operational',
    'Under Repair',
    'In Need of Maintenance',
    'Under Construction',
    'Being Considered for Purchase',
    'Pre-Purchase Assessment',
    'Other',
  ];

  const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLocationData({ ...locationData, [e.target.name]: e.target.value });
  };

  const handleRequirementChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setRequirementData({ ...requirementData, [e.target.name]: e.target.value });
  };

  const handleContactChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setContactData({ ...contactData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError(null);

    const generatedRef = `PAK-FINDER-${Math.floor(100000 + Math.random() * 900000)}`;

    trackEvent({
      event: 'service_finder_complete',
      vesselType,
      serviceCategory: requiredService,
    });
    setReferenceId(generatedRef);
    setSubmitted(true);
    setSubmitting(false);
  };

  const routingInfo = getIntelligentServiceRouting(vesselType, requiredService);

  return (
    <section className="bg-[#050A14] border border-white/[0.08] rounded-xl p-6 sm:p-10">
      {/* Section Header */}
      <div className="max-w-3xl mb-10">
        <p className="text-xs font-mono text-[#D4AF37] tracking-widest uppercase mb-2">
          Interactive Vessel Scoping Tool
        </p>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-2">
          Tell Us About Your Vessel
        </h2>
        <p className="text-slate-300 text-sm font-light leading-relaxed">
          Configure your vessel category and service scope below for an immediate engineering pathway recommendation.
        </p>
      </div>

      {/* Live Routing Recommendation Panel */}
      <div className="mb-10 p-6 bg-[#0A1526] border border-[#D4AF37]/30 rounded-lg">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider mb-1">
              Recommended Technical Pathway
            </p>
            <h3 className="text-xl font-serif font-bold text-white">{routingInfo.title}</h3>
            <p className="text-xs sm:text-sm text-slate-300 font-light mt-1">{routingInfo.summary}</p>
          </div>
          <div className="shrink-0 lg:text-right lg:border-l lg:border-white/10 lg:pl-6">
            <span className="text-[11px] text-[#D4AF37] font-mono uppercase block">
              Naval Dockyard Capability
            </span>
            <span className="text-xs text-slate-200 font-light">{routingInfo.navalDockyardCapability}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/[0.08]">
          {routingInfo.keyAspects.map((aspect) => (
            <div key={aspect} className="flex items-start gap-2 text-xs text-slate-300 font-light">
              <Check size={14} className="text-[#D4AF37] shrink-0 mt-0.5" />
              <span>{aspect}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Wizard Progress Indicator */}
      {!submitted && (
        <div className="mb-10">
          <div className="flex justify-between text-xs font-mono text-slate-400 mb-2 tabular-nums">
            <span>Step {currentStep} of 6</span>
            <span className="text-[#D4AF37]">
              {currentStep === 1 && '01 · Vessel Category'}
              {currentStep === 2 && '02 · Engineering Service'}
              {currentStep === 3 && '03 · Operational Status'}
              {currentStep === 4 && '04 · Berth & Location'}
              {currentStep === 5 && '05 · Project Scope'}
              {currentStep === 6 && '06 · Contact Details'}
            </span>
          </div>
          <div className="w-full bg-white/[0.06] h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-[#D4AF37] h-full transition-all duration-300 rounded-full"
              style={{ width: `${(currentStep / 6) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Submitted View */}
      {submitted ? (
        <div className="text-center py-12 space-y-6">
          <div className="w-14 h-14 bg-[#0A1526] text-[#D4AF37] rounded-full flex items-center justify-center mx-auto border border-[#D4AF37]/40">
            <CheckCircle2 size={30} />
          </div>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
            Your Vessel Summary Is Ready
          </h3>

          <p className="text-slate-300 text-sm max-w-lg mx-auto font-light leading-relaxed">
            Use WhatsApp or Email below to send your vessel parameters straight to our marine engineering team at Naval Dockyard, Victoria Island.
          </p>

          <div className="inline-block px-6 py-3 bg-[#0A1526] border border-[#D4AF37]/40 rounded-md text-[#D4AF37] font-mono font-bold text-sm tracking-wider tabular-nums">
            Reference: {referenceId}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={`https://wa.me/2348033338495?text=${encodeURIComponent(
                `Hello PAK Engineering Ltd,\nRef: ${referenceId}\nName: ${contactData.fullName}\nCompany: ${contactData.company || 'N/A'}\nPhone: ${contactData.phone}\nEmail: ${contactData.email}\nVessel Type: ${vesselType}\nService: ${requiredService}\nStatus: ${vesselStatus}\nLocation: ${locationData.currentLocationDetails}, ${locationData.cityPort}, ${locationData.country}`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Send via WhatsApp
            </a>
            <a
              href={`mailto:pakengineeringltd@gmail.com?subject=${encodeURIComponent(
                `Vessel Enquiry ${referenceId} — ${vesselType}`
              )}&body=${encodeURIComponent(
                `Ref: ${referenceId}\nName: ${contactData.fullName}\nCompany: ${contactData.company || 'N/A'}\nPhone: ${contactData.phone}\nEmail: ${contactData.email}\nVessel Type: ${vesselType}\nService: ${requiredService}\nStatus: ${vesselStatus}\nLocation: ${locationData.currentLocationDetails}, ${locationData.cityPort}, ${locationData.country}\nDetails:\n${JSON.stringify(requirementData, null, 2)}`
              )}`}
              className="px-6 py-2.5 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] rounded-md text-xs font-semibold uppercase tracking-wider transition-colors"
            >
              Send via Email
            </a>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setCurrentStep(1);
              }}
              className="px-6 py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-md text-xs font-medium uppercase tracking-wider transition-colors"
            >
              Start New Assessment
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {currentStep === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">01. Select Vessel Category</h3>
                  <p className="text-xs text-slate-400 font-light">
                    Choose the marine craft classification that best matches your vessel.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vesselTypes.map((type) => {
                    const IconComp = type.icon;
                    const isSelected = vesselType === type.name;
                    return (
                      <button
                        type="button"
                        key={type.name}
                        onClick={() => setVesselType(type.name)}
                        className={`p-5 rounded-lg text-left border transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#0A1526] border-[#D4AF37] text-white'
                            : 'bg-[#0A1526]/50 border-white/[0.08] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`p-2 rounded-md ${
                              isSelected ? 'bg-[#D4AF37] text-[#050A14]' : 'bg-white/5 text-[#D4AF37]'
                            }`}
                          >
                            <IconComp size={18} />
                          </div>
                          {isSelected && <CheckCircle2 size={16} className="text-[#D4AF37]" />}
                        </div>
                        <div>
                          <span className="font-semibold text-sm block text-white">{type.name}</span>
                          <span className="text-xs text-slate-400 font-light block mt-1">{type.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] font-semibold text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <span>Continue to Required Service</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">02. Select Required Service</h3>
                  <p className="text-xs text-slate-400 font-light">
                    Select the primary engineering discipline needed for your {vesselType}.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((srv) => {
                    const IconComp = srv.icon;
                    const isSelected = requiredService === srv.name;
                    return (
                      <button
                        type="button"
                        key={srv.name}
                        onClick={() => setRequiredService(srv.name)}
                        className={`p-5 rounded-lg text-left border transition-all flex flex-col justify-between ${
                          isSelected
                            ? 'bg-[#0A1526] border-[#D4AF37] text-white'
                            : 'bg-[#0A1526]/50 border-white/[0.08] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-3">
                          <div
                            className={`p-2 rounded-md ${
                              isSelected ? 'bg-[#D4AF37] text-[#050A14]' : 'bg-white/5 text-[#D4AF37]'
                            }`}
                          >
                            <IconComp size={18} />
                          </div>
                          {isSelected && <CheckCircle2 size={16} className="text-[#D4AF37]" />}
                        </div>
                        <div>
                          <span className="font-semibold text-sm block text-white">{srv.name}</span>
                          <span className="text-xs text-slate-400 font-light block mt-1">{srv.desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(1)}
                    className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 text-xs uppercase font-semibold rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] font-semibold text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <span>Continue to Vessel Status</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">03. Operational Vessel Status</h3>
                  <p className="text-xs text-slate-400 font-light">
                    Indicate the current operational readiness of the vessel.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {statusOptions.map((status) => {
                    const isSelected = vesselStatus === status;
                    return (
                      <button
                        type="button"
                        key={status}
                        onClick={() => setVesselStatus(status)}
                        className={`p-4 rounded-lg text-left border transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-[#0A1526] border-[#D4AF37] text-white'
                            : 'bg-[#0A1526]/50 border-white/[0.08] text-slate-300 hover:border-white/25'
                        }`}
                      >
                        <span className="font-medium text-sm text-white">{status}</span>
                        {isSelected && <CheckCircle2 size={16} className="text-[#D4AF37]" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 text-xs uppercase font-semibold rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] font-semibold text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <span>Continue to Location</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">04. Vessel Berth & Location</h3>
                  <p className="text-xs text-slate-400 font-light">
                    Specify where the vessel is currently berthed or anchored.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Country *</label>
                    <input
                      type="text"
                      name="country"
                      required
                      value={locationData.country}
                      onChange={handleLocationChange}
                      placeholder="e.g. Nigeria"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">City / Port *</label>
                    <input
                      type="text"
                      name="cityPort"
                      required
                      value={locationData.cityPort}
                      onChange={handleLocationChange}
                      placeholder="e.g. Lagos / Port Harcourt"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono text-slate-300 mb-2">
                      Anchorage / Berth Details
                    </label>
                    <input
                      type="text"
                      name="currentLocationDetails"
                      value={locationData.currentLocationDetails}
                      onChange={handleLocationChange}
                      placeholder="e.g. Lagos Anchorage Quay 2 / Naval Dockyard Berth"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(3)}
                    className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 text-xs uppercase font-semibold rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(5)}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] font-semibold text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <span>Continue to Requirements</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">05. Project Requirement</h3>
                  <p className="text-xs text-slate-400 font-light">
                    Outline the engineering scope, defect, or inspection timeline.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">
                      Engineering Scope Required *
                    </label>
                    <textarea
                      name="whatTheyNeed"
                      required
                      rows={3}
                      value={requirementData.whatTheyNeed}
                      onChange={handleRequirementChange}
                      placeholder="Describe the defect, maintenance task, construction spec, or inspection goal..."
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">
                        Current Vessel Condition
                      </label>
                      <input
                        type="text"
                        name="currentCondition"
                        value={requirementData.currentCondition}
                        onChange={handleRequirementChange}
                        placeholder="e.g. Engine non-operational, pre-docking"
                        className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">Urgency Level</label>
                      <select
                        name="urgency"
                        value={requirementData.urgency}
                        onChange={handleRequirementChange}
                        className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                      >
                        <option value="Emergency Breakdown (Immediate)">
                          Emergency Breakdown (Immediate)
                        </option>
                        <option value="Within 2 Weeks">Within 2 Weeks</option>
                        <option value="Within 1 Month">Within 1 Month</option>
                        <option value="Planning / Budgetary Phase">Planning / Budgetary Phase</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">Preferred Timeline</label>
                      <input
                        type="text"
                        name="preferredTimeline"
                        value={requirementData.preferredTimeline}
                        onChange={handleRequirementChange}
                        placeholder="e.g. During next 3-day port call"
                        className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-slate-300 mb-2">
                        Class / Permit Notes
                      </label>
                      <input
                        type="text"
                        name="additionalRequirements"
                        value={requirementData.additionalRequirements}
                        onChange={handleRequirementChange}
                        placeholder="e.g. Hot work permit, class surveyor attendance"
                        className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 text-xs uppercase font-semibold rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(6)}
                    className="px-6 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] font-semibold text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <span>Continue to Contact Info</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {currentStep === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-serif font-bold text-white">06. Contact Details</h3>
                  <p className="text-xs text-slate-400 font-light">
                    Where should our Naval Dockyard engineering team deliver your assessment?
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={contactData.fullName}
                      onChange={handleContactChange}
                      placeholder="e.g. Capt. James Okafor"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Company / Fleet Name</label>
                    <input
                      type="text"
                      name="company"
                      value={contactData.company}
                      onChange={handleContactChange}
                      placeholder="e.g. Apex Maritime Services"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={contactData.email}
                      onChange={handleContactChange}
                      placeholder="e.g. superintendent@fleet.com"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-slate-300 mb-2">Phone / WhatsApp *</label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={contactData.phone}
                      onChange={handleContactChange}
                      placeholder="e.g. +234 803 000 0000"
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono text-slate-300 mb-2">
                      Preferred Contact Method
                    </label>
                    <select
                      name="preferredMethod"
                      value={contactData.preferredMethod}
                      onChange={handleContactChange}
                      className="w-full px-4 py-3 bg-[#0A1526] border border-white/10 rounded-md text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="Phone / Call">Phone Call</option>
                      <option value="WhatsApp Message">WhatsApp Message</option>
                      <option value="Email Proposal">Email Technical Proposal</option>
                    </select>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 font-light leading-relaxed">
                  Privacy Notice (NDPA 2023): Contact and vessel details submitted here are processed solely to prepare a preliminary technical scope assessment by PAK Engineering Ltd.
                </p>

                {submitError && (
                  <p className="text-xs font-mono text-red-400 bg-red-950/30 border border-red-500/30 rounded-md px-4 py-2.5">
                    {submitError}
                  </p>
                )}

                <div className="pt-4 flex justify-between">
                  <button
                    type="button"
                    onClick={() => setCurrentStep(5)}
                    className="px-5 py-3 bg-white/5 hover:bg-white/10 text-slate-300 text-xs uppercase font-semibold rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold text-xs uppercase tracking-wider rounded-md transition-colors inline-flex items-center gap-2"
                  >
                    {submitting ? (
                      <span>Submitting...</span>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Submit Vessel Enquiry</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      )}
    </section>
  );
}
