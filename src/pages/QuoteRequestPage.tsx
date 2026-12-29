import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  FileText, Send, CheckCircle2, Shield, Phone, Mail, MapPin, Clock, 
  MessageCircle, Anchor, Sparkles, User, Building2, Globe, AlertTriangle,
  Upload, FileCheck, X, ArrowRight, ArrowLeft, RefreshCw, Eye, Download, Lock
} from 'lucide-react';
import { trackEvent } from '../services/analytics';

const QuoteVesselZone3D = React.lazy(() => import('../components/QuoteVesselZone3D'));

interface AttachmentFile {
  id: string;
  name: string;
  size: number;
  type: string;
  category: 'photograph' | 'tech_doc' | 'inspection_report' | 'specification' | 'other';
  dataUrl?: string; // Client-side thumbnail / preview representation
}

function normalizeService(param: string | null): string {
  if (!param) return 'Ship & Vessel Repairs';
  const lower = param.toLowerCase();
  if (lower.includes('repair')) return 'Ship & Vessel Repairs';
  if (lower.includes('maint')) return 'Vessel Maintenance';
  if (lower.includes('build') || lower.includes('construct')) return 'Ship & Vessel Building';
  if (lower.includes('consult')) return 'Marine Engineering Consultancy';
  if (lower.includes('inspect') || lower.includes('survey')) return 'Vessel Inspection';
  if (lower.includes('acquisit') || lower.includes('purchase') || lower.includes('buy')) return 'Vessel Purchase & Acquisition';
  if (lower.includes('hull') || lower.includes('corrosion') || lower.includes('tank') || lower.includes('clean')) {
    return 'Other Specialized Service';
  }
  return param;
}

function normalizeVessel(param: string | null): string {
  if (!param) return 'Ship / Ocean Cargo Vessel';
  const lower = param.toLowerCase();
  if (lower.includes('tanker')) return 'Tanker / Product Carrier';
  if (lower.includes('yacht') || lower.includes('pleasure')) return 'Motor Yacht / Luxury Craft';
  if (lower.includes('patrol') || lower.includes('utility') || lower.includes('launch') || lower === 'boats') {
    return 'Utility Launch / Patrol Boat';
  }
  if (lower.includes('tug') || lower.includes('barge') || lower.includes('workboat') || lower.includes('commercial')) {
    return 'Commercial Vessel / Tug / Barge';
  }
  if (lower.includes('other') || lower.includes('pontoon') || lower.includes('dredger')) {
    return 'Other Marine Craft';
  }
  if (lower.includes('ship') || lower.includes('cargo') || lower.includes('ocean') || lower.includes('freighter')) {
    return 'Ship / Ocean Cargo Vessel';
  }
  return 'Other Marine Craft';
}

function normalizeUrgency(param: string | null): string {
  if (!param) return 'Normal Inquiry';
  const lower = param.toLowerCase();
  if (lower.includes('emerg') || lower.includes('breakdown') || lower.includes('immed')) return 'Emergency / Immediate Assistance';
  if (lower.includes('high') || lower.includes('urgent')) return 'High Priority';
  return 'Normal Inquiry';
}

export default function QuoteRequestPage() {
  const [searchParams] = useSearchParams();
  const rawVessel = searchParams.get('vesselType') || searchParams.get('vessel');
  const rawService = searchParams.get('service');
  const rawUrgency = searchParams.get('urgency');

  const initialVesselType = normalizeVessel(rawVessel);
  const initialService = normalizeService(rawService);
  const initialUrgency = normalizeUrgency(rawUrgency);

  // Multi-step Wizard state (Steps 1 to 7)
  const [currentStep, setCurrentStep] = useState<number>(1);

  // Form Data state covering all steps
  const [formData, setFormData] = useState({
    // Step 1: Client Information
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    country: 'Nigeria',

    // Step 2: Vessel Information
    vesselName: '',
    vesselType: initialVesselType,
    vesselLocation: 'Lagos Anchorage, Victoria Island, Nigeria',
    vesselStatus: 'In Port / At Anchorage', // Operational / In Port, Laid Up / Drydocked, Underway / At Sea, Emergency Breakdown

    // Step 3: Service Required
    serviceRequired: initialService, // Repair, Maintenance, Building, Consultancy, Inspection, Purchase / Acquisition, Other

    // Step 4: Project Information
    projectDescription: '',
    urgency: initialUrgency, // Normal Inquiry, High Priority, Emergency / Immediate Assistance
    preferredTimeline: 'Within 2 Weeks', // Immediate / Emergency, Within 1-2 Weeks, Within 1 Month, Annual Port Call
    additionalRequirements: '',

    // Confirmation Checkbox in Step 6 Review
    termsConfirmed: false,
  });

  // Step 5 Attachments State
  const [attachments, setAttachments] = useState<AttachmentFile[]>([]);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Step 7 Submission States
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState('');
  const [hasSubmittedToken, setHasSubmittedToken] = useState(false);

  // Validation Errors per step
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Listen to URL query params for preselection
  useEffect(() => {
    const s = normalizeService(searchParams.get('service'));
    const v = normalizeVessel(searchParams.get('vesselType') || searchParams.get('vessel'));
    const u = normalizeUrgency(searchParams.get('urgency'));
    
    setFormData(prev => ({
      ...prev,
      serviceRequired: s,
      vesselType: v,
      urgency: u
    }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  // Step 5: File Drag & Drop / Selection handling
  const handleFiles = (files: FileList | null) => {
    if (!files) return;

    setErrors(prev => ({ ...prev, attachments: '' }));

    const incoming = Array.from(files);
    if (attachments.length + incoming.length > 3) {
      setErrors(prev => ({
        ...prev,
        attachments: 'Maximum 3 supporting files per enquiry (up to 1.5MB each).'
      }));
      return;
    }

    incoming.forEach((file) => {
      if (file.size > 1.5 * 1024 * 1024) {
        setErrors(prev => ({
          ...prev,
          attachments: `File "${file.name}" exceeds the 1.5MB limit per attachment.`
        }));
        return;
      }

      // Infer category
      let category: AttachmentFile['category'] = 'other';
      if (file.type.startsWith('image/')) category = 'photograph';
      else if (file.name.toLowerCase().includes('report')) category = 'inspection_report';
      else if (file.name.toLowerCase().includes('spec')) category = 'specification';
      else if (file.type.includes('pdf') || file.type.includes('word')) category = 'tech_doc';

      const reader = new FileReader();
      reader.onload = (e) => {
        const item: AttachmentFile = {
          id: `file-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          name: file.name,
          size: file.size,
          type: file.type || 'application/octet-stream',
          category,
          dataUrl: e.target?.result as string,
        };
        setAttachments(prev => [...prev, item].slice(0, 3));
      };
      reader.readAsDataURL(file);
    });
  };

  const removeAttachment = (id: string) => {
    setAttachments(prev => prev.filter(f => f.id !== id));
  };

  // Step Validation logic
  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full Name is required.';
      if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Valid corporate email required.';
      if (!formData.phone.trim()) newErrors.phone = 'Contact phone/WhatsApp number is required.';
      if (!formData.country.trim()) newErrors.country = 'Country is required.';
    }

    if (step === 2) {
      if (!formData.vesselName.trim()) newErrors.vesselName = 'Vessel name or IMO/Registration ID is required.';
      if (!formData.vesselType.trim()) newErrors.vesselType = 'Vessel type selection is required.';
      if (!formData.vesselLocation.trim()) newErrors.vesselLocation = 'Current vessel location is required.';
    }

    if (step === 3) {
      if (!formData.serviceRequired.trim()) newErrors.serviceRequired = 'Please select a required service category.';
    }

    if (step === 4) {
      if (!formData.projectDescription.trim() || formData.projectDescription.length < 15) {
        newErrors.projectDescription = 'Please provide a brief description (at least 15 characters) of the scope or technical requirement.';
      }
    }

    if (step === 6) {
      if (!formData.termsConfirmed) {
        newErrors.termsConfirmed = 'Please confirm technical accuracy and data processing consent before submitting.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      const targetStep = Math.min(currentStep + 1, 6);
      trackEvent({
        event: 'quote_step_progress',
        category: 'Quote Funnel',
        label: `Step ${currentStep} -> ${targetStep}`,
        vesselType: formData.vesselType || undefined,
        serviceCategory: formData.serviceRequired || undefined,
      });
      setCurrentStep(targetStep);
      window.scrollTo({ top: 250, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 250, behavior: 'smooth' });
  };

  // Step 7: Client-side confirmation with direct WhatsApp / Email handoff
  const handleSubmitEnquiry = (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!validateStep(6)) return;

    if (hasSubmittedToken || submitting) {
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const generatedRef = `PAK-REQ-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;

    trackEvent({
      event: 'quote_request_submitted',
      vesselType: formData.vesselType,
      serviceCategory: formData.serviceRequired,
    });

    setReferenceId(generatedRef);
    setHasSubmittedToken(true);
    setSubmitted(true);
    setSubmitting(false);
    setCurrentStep(7);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KB';
    else return (bytes / 1048576).toFixed(1) + ' MB';
  };

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Request Marine Engineering Quote | PAK Engineering Ltd Lagos</title>
        <meta name="description" content="Submit an official B2B marine engineering enquiry to PAK Engineering Ltd at Naval Dockyard, Victoria Island, Lagos. Fast quote response for vessel repair, maintenance, building, pre-purchase survey, or consultancy." />
        <meta name="keywords" content="Request ship repair quote Lagos, Vessel maintenance quote Nigeria, Marine engineering enquiry Victoria Island, Shipbuilding quote Lagos" />
        <link rel="canonical" href="https://pakengineering.com.ng/quote" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/quote" />
        <meta property="og:title" content="Request Marine Engineering Quote | PAK Engineering Ltd" />
        <meta property="og:description" content="Official B2B marine engineering enquiry desk at Naval Dockyard, Victoria Island, Lagos." />
      </Helmet>


      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-pak-gold/10 border border-pak-gold/20 text-pak-gold text-xs font-mono uppercase tracking-widest mb-4">
            <Anchor size={14} />
            <span>Naval Dockyard Technical Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-white mb-4">
            Official B2B Marine Engineering Enquiry
          </h1>
          <p className="text-gray-300 text-xs sm:text-sm font-light leading-relaxed">
            Complete the guided 7-step enquiry process below. Our naval engineers analyze technical parameters and issue formal engineering scopes and quotations promptly.
          </p>
        </div>

        {/* Wizard Progress Steps Indicator Bar */}
        <div className="mb-12 bg-slate-900 border border-white/10 rounded-2xl p-4 sm:p-6 shadow-xl">
          <div className="hidden md:grid grid-cols-6 gap-2 text-center text-xs font-mono">
            {[
              { num: 1, label: 'Client Info' },
              { num: 2, label: 'Vessel Specs' },
              { num: 3, label: 'Service' },
              { num: 4, label: 'Project Scope' },
              { num: 5, label: 'Attachments' },
              { num: 6, label: 'Review & Send' },
            ].map((step) => {
              const isActive = currentStep === step.num;
              const isCompleted = currentStep > step.num || submitted;
              return (
                <div 
                  key={step.num}
                  onClick={() => {
                    if (isCompleted && !submitted) setCurrentStep(step.num);
                  }}
                  className={`py-3 px-2 rounded-xl border transition-all duration-300 cursor-pointer ${
                    isActive 
                      ? 'bg-pak-gold/15 border-pak-gold text-pak-gold font-bold shadow-lg' 
                      : isCompleted 
                        ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-400' 
                        : 'bg-slate-950/50 border-white/5 text-gray-500'
                  }`}
                >
                  <div className="flex items-center justify-center space-x-1.5 mb-1">
                    {isCompleted ? (
                      <CheckCircle2 size={14} className="text-emerald-400" />
                    ) : (
                      <span className={`w-5 h-5 rounded-full text-[10px] flex items-center justify-center font-bold ${isActive ? 'bg-pak-gold text-slate-950' : 'bg-white/10 text-gray-400'}`}>
                        {step.num}
                      </span>
                    )}
                    <span className="uppercase text-[11px] tracking-wider">{step.label}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Step Indicator */}
          <div className="md:hidden flex items-center justify-between text-xs font-mono text-gray-300">
            <span className="text-pak-gold font-bold uppercase tracking-wider">
              Step {currentStep > 6 ? 6 : currentStep} of 6: {
                currentStep === 1 ? 'Client Information' :
                currentStep === 2 ? 'Vessel Specifications' :
                currentStep === 3 ? 'Required Marine Service' :
                currentStep === 4 ? 'Project & Timeline' :
                currentStep === 5 ? 'Document Attachments' : 'Review & Confirm'
              }
            </span>
            <span className="text-gray-400">{Math.round((Math.min(currentStep, 6) / 6) * 100)}%</span>
          </div>
          <div className="md:hidden w-full h-1.5 bg-slate-950 rounded-full mt-2 overflow-hidden">
            <div 
              className="h-full bg-pak-gold transition-all duration-300"
              style={{ width: `${(Math.min(currentStep, 6) / 6) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Main Grid: Form / Review Step Column + Sidebar Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Main Wizard Card */}
          <div className="lg:col-span-8 bg-slate-900 border border-white/10 rounded-2xl p-6 sm:p-10 shadow-2xl relative">
            
            {/* Submit Error Banner */}
            {submitError && (
              <div className="mb-8 p-4 bg-red-950/80 border border-red-500/50 rounded-xl text-xs text-red-200 flex items-start space-x-3">
                <AlertTriangle size={18} className="text-red-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-red-100">Transmission Error</p>
                  <p>{submitError}</p>
                </div>
              </div>
            )}

            {/* STEP 1: CLIENT INFORMATION */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                    <User className="text-pak-gold" size={20} />
                    <span>STEP 1: Client & Organization Details</span>
                  </h2>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Provide point of contact details for official engineering communications and quote delivery.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Full Name *</label>
                    <input 
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Chief Engr. Babatunde Ogunlesi"
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.fullName ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold`}
                    />
                    {errors.fullName && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.fullName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Company / Fleet Organization</label>
                    <input 
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. West African Tanker Lines Ltd"
                      className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Corporate Email Address *</label>
                    <input 
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. technical@maritimefleet.com"
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold`}
                    />
                    {errors.email && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Phone / Direct WhatsApp *</label>
                    <input 
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. +234 803 000 0000"
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.phone ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.phone}</p>}
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono text-gray-300 mb-2">Country / Region of Operation *</label>
                    <input 
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      placeholder="e.g. Nigeria / Gulf of Guinea / International"
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.country ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white focus:outline-none focus:border-pak-gold`}
                    />
                    {errors.country && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.country}</p>}
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3.5 bg-pak-gold hover:bg-yellow-500 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Proceed to Vessel Specs</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: VESSEL INFORMATION */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                    <Anchor className="text-pak-gold" size={20} />
                    <span>STEP 2: Vessel Specifications</span>
                  </h2>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Identify your vessel parameters to help our dockyard engineers evaluate berth availability, craneage, and machinery requirements.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Vessel Name / IMO Number *</label>
                    <input 
                      type="text"
                      name="vesselName"
                      value={formData.vesselName}
                      onChange={handleChange}
                      placeholder="e.g. MT Atlantic Express / IMO 9481230"
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.vesselName ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold`}
                    />
                    {errors.vesselName && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.vesselName}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Vessel Category *</label>
                    <select 
                      name="vesselType"
                      value={formData.vesselType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-pak-gold"
                    >
                      <option value="Ship / Ocean Cargo Vessel">Ship / Ocean Cargo Vessel</option>
                      <option value="Tanker / Product Carrier">Tanker / Product Carrier</option>
                      <option value="Commercial Vessel / Tug / Barge">Commercial Vessel / Tug / Barge</option>
                      <option value="Utility Launch / Patrol Boat">Utility Launch / Patrol Boat</option>
                      <option value="Motor Yacht / Luxury Craft">Motor Yacht / Luxury Craft</option>
                      <option value="Other Marine Craft">Other Marine Craft</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Current Vessel Location *</label>
                    <input 
                      type="text"
                      name="vesselLocation"
                      value={formData.vesselLocation}
                      onChange={handleChange}
                      placeholder="e.g. Lagos Anchorage Berth 4 / Naval Dockyard Jetty"
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.vesselLocation ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white focus:outline-none focus:border-pak-gold`}
                    />
                    {errors.vesselLocation && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.vesselLocation}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Vessel Operational Status</label>
                    <select 
                      name="vesselStatus"
                      value={formData.vesselStatus}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-pak-gold"
                    >
                      <option value="In Port / At Anchorage">In Port / At Anchorage</option>
                      <option value="Laid Up / Drydocked">Laid Up / Drydocked</option>
                      <option value="Underway / At Sea (En Route)">Underway / At Sea (En Route to Lagos)</option>
                      <option value="Emergency Breakdown / Stranded">Emergency Breakdown / Stranded</option>
                    </select>
                  </div>
                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3.5 bg-pak-gold hover:bg-yellow-500 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Proceed to Required Service</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: SERVICE REQUIRED */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                    <FileText className="text-pak-gold" size={20} />
                    <span>STEP 3: Select Required Marine Service</span>
                  </h2>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Select the primary marine engineering discipline required for your project.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { title: 'Ship & Vessel Repairs', desc: 'Engine overhauls, hull steel fabrication, shaft alignment, electrical & piping repairs.' },
                    { title: 'Vessel Maintenance', desc: 'Preventative servicing, anti-fouling coating, generator overhaul, annual dockyard maintenance.' },
                    { title: 'Ship & Vessel Building', desc: 'Turnkey vessel construction, patrol launch fabrication, structural modifications.' },
                    { title: 'Vessel Inspection', desc: 'Pre-purchase condition surveys, NDT hull testing, class compliance assessments.' },
                    { title: 'Vessel Purchase & Acquisition', desc: 'Pre-acquisition technical advisory, fleet evaluation, valuation report.' },
                    { title: 'Marine Engineering Consultancy', desc: 'Naval architecture calculations, stability booklets, propulsion re-powering studies.' },
                    { title: 'Other Specialized Service', desc: 'Specialized marine engineering task or custom technical request.' },
                  ].map((srv, idx) => {
                    const isSelected = formData.serviceRequired === srv.title;
                    return (
                      <div 
                        key={idx}
                        onClick={() => {
                          setFormData(prev => ({ ...prev, serviceRequired: srv.title }));
                          if (errors.serviceRequired) setErrors(prev => ({ ...prev, serviceRequired: '' }));
                        }}
                        className={`p-4 rounded-xl border transition-all duration-300 cursor-pointer ${
                          isSelected 
                            ? 'bg-pak-gold/15 border-pak-gold shadow-lg ring-1 ring-pak-gold' 
                            : 'bg-slate-950 hover:bg-slate-950/80 border-white/10'
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <h3 className={`text-sm font-serif font-bold ${isSelected ? 'text-pak-gold' : 'text-white'}`}>{srv.title}</h3>
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${isSelected ? 'border-pak-gold bg-pak-gold' : 'border-gray-500'}`}>
                            {isSelected && <div className="w-1.5 h-1.5 bg-slate-950 rounded-full"></div>}
                          </div>
                        </div>
                        <p className="text-xs text-gray-400 font-light mt-1.5 leading-relaxed">{srv.desc}</p>
                      </div>
                    );
                  })}
                </div>
                {errors.serviceRequired && <p className="text-[11px] text-red-400 font-mono">{errors.serviceRequired}</p>}

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3.5 bg-pak-gold hover:bg-yellow-500 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Proceed to Project Scope</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: PROJECT INFORMATION */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                    <Sparkles className="text-pak-gold" size={20} />
                    <span>STEP 4: Project Scope & Timeline</span>
                  </h2>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Describe the technical problem, machinery symptoms, required scope, or timeline constraints.
                  </p>
                </div>

                <div className="space-y-6">
                  <React.Suspense fallback={null}>
                    <QuoteVesselZone3D
                      vesselType={formData.vesselType}
                      onAddZoneScope={(snippet) => {
                        setFormData((prev) => {
                          if (prev.projectDescription.includes(snippet)) return prev;
                          const nextDesc = prev.projectDescription.trim()
                            ? `${prev.projectDescription.trim()}\n${snippet}`
                            : snippet;
                          return { ...prev, projectDescription: nextDesc };
                        });
                        if (errors.projectDescription) {
                          setErrors((prev) => ({ ...prev, projectDescription: '' }));
                        }
                      }}
                    />
                  </React.Suspense>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Detailed Technical Scope / Problem Description *</label>
                    <textarea 
                      name="projectDescription"
                      rows={4}
                      value={formData.projectDescription}
                      onChange={handleChange}
                      placeholder="e.g. Main engine Caterpillar 3512 excessive exhaust gas temperature and oil leak on port cylinder bank. Requires top overhaul and valve replacement before departure..."
                      className={`w-full px-4 py-3 bg-slate-950 border ${errors.projectDescription ? 'border-red-500' : 'border-white/10'} rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold resize-none`}
                    ></textarea>
                    {errors.projectDescription && <p className="text-[11px] text-red-400 mt-1 font-mono">{errors.projectDescription}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2">Urgency Level</label>
                      <select 
                        name="urgency"
                        value={formData.urgency}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-pak-gold"
                      >
                        <option value="Normal Inquiry">Normal Inquiry (Planning Phase)</option>
                        <option value="High Priority">High Priority (Upcoming Port Call / Slot Booking)</option>
                        <option value="Emergency / Immediate Assistance">Emergency Breakdown (Immediate Attendance)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-gray-300 mb-2">Preferred Timeline</label>
                      <select 
                        name="preferredTimeline"
                        value={formData.preferredTimeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-lg text-sm text-white focus:outline-none focus:border-pak-gold"
                      >
                        <option value="Immediate / Emergency">Immediate / Emergency (1-3 Days)</option>
                        <option value="Within 2 Weeks">Within 2 Weeks</option>
                        <option value="Within 1 Month">Within 1 Month</option>
                        <option value="Annual Port Call">Scheduled Annual Port Call</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-gray-300 mb-2">Additional Technical Requirements / Notes (Optional)</label>
                    <input 
                      type="text"
                      name="additionalRequirements"
                      value={formData.additionalRequirements}
                      onChange={handleChange}
                      placeholder="e.g. Requires Lloyd's Register class surveyor attendance, NDT ultrasonic thickness report needed..."
                      className="w-full px-4 py-3 bg-slate-950 border border-white/10 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pak-gold"
                    />
                  </div>
                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3.5 bg-pak-gold hover:bg-yellow-500 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Proceed to Attachments</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 5: ATTACHMENTS */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                    <Upload className="text-pak-gold" size={20} />
                    <span>STEP 5: Document & Photo Attachments (Optional)</span>
                  </h2>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Upload vessel photographs, class inspection reports, damage photos, or technical drawings. Uploaded documents are kept strictly confidential.
                  </p>
                </div>

                {/* Dropzone */}
                <div 
                  onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                  onDragLeave={() => setDragActive(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragActive(false);
                    handleFiles(e.dataTransfer.files);
                  }}
                  className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                    dragActive 
                      ? 'border-pak-gold bg-pak-gold/10' 
                      : 'border-white/20 bg-slate-950/60 hover:border-pak-gold/50'
                  }`}
                >
                  <Upload size={32} className="text-pak-gold mx-auto mb-3" />
                  <p className="text-xs font-mono font-bold text-white uppercase tracking-wider mb-1">
                    Drag & Drop Files Here or Click to Browse
                  </p>
                  <p className="text-[11px] text-gray-400 font-light mb-4">
                    Supports photographs (JPG, PNG), technical PDFs, class inspection reports, and CAD drawings (Up to 3 files, 1.5MB max each).
                  </p>

                  <input 
                    type="file" 
                    id="attachment-upload-input"
                    multiple 
                    onChange={(e) => handleFiles(e.target.files)}
                    className="hidden"
                  />
                  <label 
                    htmlFor="attachment-upload-input"
                    className="inline-flex items-center space-x-2 px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
                  >
                    <Upload size={14} />
                    <span>Select Files</span>
                  </label>
                </div>

                {errors.attachments && (
                  <p className="text-xs text-red-400 font-mono">{errors.attachments}</p>
                )}

                {/* File Attachment Previews */}
                {attachments.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <p className="text-xs font-mono text-pak-gold font-bold uppercase tracking-wider">
                      Attached Documents ({attachments.length})
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {attachments.map((file) => (
                        <div key={file.id} className="p-3 bg-slate-950 border border-white/10 rounded-lg flex items-center justify-between space-x-3">
                          <div className="flex items-center space-x-3 min-w-0">
                            <FileCheck size={18} className="text-pak-gold shrink-0" />
                            <div className="min-w-0">
                              <p className="text-xs text-white font-medium truncate">{file.name}</p>
                              <p className="text-[10px] text-gray-400 font-mono">{formatFileSize(file.size)} • {file.category.replace('_', ' ').toUpperCase()}</p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeAttachment(file.id)}
                            className="p-1 text-gray-400 hover:text-red-400 rounded transition-colors"
                            title="Remove file"
                          >
                            <X size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={nextStep}
                    className="px-8 py-3.5 bg-pak-gold hover:bg-yellow-500 text-slate-950 font-bold rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Proceed to Review Summary</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* STEP 6: REVIEW SUMMARY BEFORE SUBMISSION */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <div className="border-b border-white/10 pb-4">
                  <h2 className="text-xl font-serif font-bold text-white flex items-center space-x-2">
                    <Eye className="text-pak-gold" size={20} />
                    <span>STEP 6: Review & Final Confirmation</span>
                  </h2>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    Please verify your enquiry details below before submitting to PAK Engineering Ltd technical desk.
                  </p>
                </div>

                <div className="space-y-4">
                  
                  {/* Summary Block 1: Client & Vessel */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-white/10 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <span className="text-xs font-mono font-bold text-pak-gold uppercase tracking-wider flex items-center space-x-1.5">
                        <User size={14} />
                        <span>Client & Vessel Identity</span>
                      </span>
                      <button 
                        type="button" 
                        onClick={() => setCurrentStep(1)} 
                        className="text-[11px] text-pak-gold hover:underline font-mono"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div><span className="text-gray-400 font-light">Client Name:</span> <strong className="text-white block font-medium">{formData.fullName}</strong></div>
                      <div><span className="text-gray-400 font-light">Company:</span> <strong className="text-white block font-medium">{formData.companyName || 'N/A'}</strong></div>
                      <div><span className="text-gray-400 font-light">Email:</span> <strong className="text-white block font-medium">{formData.email}</strong></div>
                      <div><span className="text-gray-400 font-light">Phone:</span> <strong className="text-white block font-medium">{formData.phone}</strong></div>
                      <div><span className="text-gray-400 font-light">Country:</span> <strong className="text-white block font-medium">{formData.country}</strong></div>
                      <div><span className="text-gray-400 font-light">Vessel Name:</span> <strong className="text-white block font-medium">{formData.vesselName}</strong></div>
                    </div>
                  </div>

                  {/* Summary Block 2: Service & Scope */}
                  <div className="p-4 bg-slate-950 rounded-xl border border-white/10 space-y-3">
                    <div className="flex items-center justify-between border-b border-white/5 pb-2">
                      <span className="text-xs font-mono font-bold text-pak-gold uppercase tracking-wider flex items-center space-x-1.5">
                        <FileText size={14} />
                        <span>Service & Technical Scope</span>
                      </span>
                      <button 
                        type="button" 
                        onClick={() => setCurrentStep(3)} 
                        className="text-[11px] text-pak-gold hover:underline font-mono"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="space-y-2 text-xs">
                      <div><span className="text-gray-400 font-light">Required Service:</span> <strong className="text-pak-gold font-serif font-bold text-sm block">{formData.serviceRequired}</strong></div>
                      <div><span className="text-gray-400 font-light">Vessel Type & Status:</span> <strong className="text-white block font-medium">{formData.vesselType} ({formData.vesselStatus})</strong></div>
                      <div><span className="text-gray-400 font-light">Scope Description:</span> <p className="text-gray-200 mt-0.5 font-light leading-relaxed bg-slate-900 p-2.5 rounded border border-white/5">{formData.projectDescription}</p></div>
                      <div className="grid grid-cols-2 gap-2 pt-1">
                        <div><span className="text-gray-400 font-light">Urgency:</span> <strong className="text-emerald-400 block font-medium">{formData.urgency}</strong></div>
                        <div><span className="text-gray-400 font-light">Timeline:</span> <strong className="text-white block font-medium">{formData.preferredTimeline}</strong></div>
                      </div>
                      {formData.additionalRequirements && (
                        <div><span className="text-gray-400 font-light">Additional Requirements:</span> <strong className="text-white block font-medium">{formData.additionalRequirements}</strong></div>
                      )}
                      <div>
                        <span className="text-gray-400 font-light">Attachments:</span> <strong className="text-white font-medium ml-1">{attachments.length} files attached</strong>
                      </div>
                    </div>
                  </div>

                  {/* Checkbox confirmation */}
                  <div className="p-4 bg-slate-950/80 border border-pak-gold/30 rounded-xl space-y-2">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input 
                        type="checkbox"
                        name="termsConfirmed"
                        checked={formData.termsConfirmed}
                        onChange={(e) => {
                          setFormData(prev => ({ ...prev, termsConfirmed: e.target.checked }));
                          if (errors.termsConfirmed) setErrors(prev => ({ ...prev, termsConfirmed: '' }));
                        }}
                        className="mt-1 w-4 h-4 rounded border-gray-600 bg-slate-900 text-pak-gold focus:ring-pak-gold"
                      />
                      <span className="text-xs text-gray-300 font-light leading-relaxed">
                        I confirm that the technical specifications provided above are accurate for preliminary quotation assessment, and consent to PAK Engineering Ltd processing my submitted contact and vessel data in accordance with the Nigeria Data Protection Act (NDPA 2023) solely to prepare and follow up on this engineering enquiry.
                      </span>
                    </label>
                    {errors.termsConfirmed && <p className="text-[11px] text-red-400 font-mono">{errors.termsConfirmed}</p>}
                  </div>

                  {submitError && (
                    <p className="text-xs font-mono text-red-400 bg-red-950/40 border border-red-500/30 rounded-lg px-4 py-3">
                      {submitError}
                    </p>
                  )}

                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={submitting}
                    className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-colors flex items-center space-x-2"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleSubmitEnquiry()}
                    disabled={submitting || hasSubmittedToken}
                    className="px-8 py-4 bg-pak-red hover:bg-red-700 text-white font-bold rounded-lg text-xs uppercase tracking-wider transition-all duration-300 flex items-center space-x-3 shadow-xl disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <RefreshCw size={16} className="animate-spin text-white" />
                        <span>Recording Enquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Submit Official Enquiry to PAK Engineering</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}

            {/* STEP 7: SUBMISSION CONFIRMATION */}
            {currentStep === 7 && submitted && (
              <div className="text-center py-8 space-y-6">
                <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/30">
                  <CheckCircle2 size={44} />
                </div>

                <h2 className="text-3xl font-serif font-bold text-white">
                  Enquiry Summary Ready to Send
                </h2>

                <p className="text-gray-300 text-xs sm:text-sm max-w-lg mx-auto font-light leading-relaxed">
                  Your quote request summary has been prepared on your device. Send it straight to our Technical Desk in Victoria Island, Lagos using WhatsApp or Email below.
                </p>

                <div className="p-6 bg-slate-950 border border-pak-gold/30 rounded-xl inline-block max-w-md w-full space-y-2">
                  <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">Enquiry Reference Number</p>
                  <p className="text-2xl font-mono font-bold text-pak-gold tracking-widest">{referenceId}</p>
                  <p className="text-[11px] text-gray-400 font-light">Include this reference ID when sending your enquiry.</p>
                </div>

                {/* Timeline expectations */}
                <div className="p-4 bg-slate-950/60 border border-white/10 rounded-xl max-w-md mx-auto text-left text-xs space-y-2">
                  <p className="font-bold font-mono text-pak-gold uppercase tracking-wider text-[11px]">Next Steps</p>
                  <ul className="text-gray-300 space-y-1.5 font-light list-disc list-inside">
                    <li>Tap WhatsApp or Email below to send your pre-filled details</li>
                    <li>Attach any technical drawings or photos directly in the message</li>
                    <li>Our marine engineering desk will reply to {formData.email}</li>
                  </ul>
                </div>

                <div className="pt-4 flex flex-col items-center justify-center gap-4">
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/2348033338495?text=${encodeURIComponent(
                        `Hello PAK Engineering Ltd,\nRef: ${referenceId}\nName: ${formData.fullName}\nCompany: ${formData.companyName || 'N/A'}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nVessel: ${formData.vesselName} (${formData.vesselType})\nLocation: ${formData.vesselLocation}\nService: ${formData.serviceRequired}\nTimeline: ${formData.preferredTimeline}\n\n${formData.projectDescription}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-colors justify-center"
                    >
                      <MessageCircle size={16} />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:pakengineeringltd@gmail.com?subject=${encodeURIComponent(
                        `Quote Request ${referenceId} — ${formData.vesselName}`
                      )}&body=${encodeURIComponent(
                        `Ref: ${referenceId}\nName: ${formData.fullName}\nCompany: ${formData.companyName || 'N/A'}\nEmail: ${formData.email}\nPhone: ${formData.phone}\nCountry: ${formData.country}\nVessel: ${formData.vesselName} (${formData.vesselType})\nLocation: ${formData.vesselLocation}\nService: ${formData.serviceRequired}\nTimeline: ${formData.preferredTimeline}\n\n${formData.projectDescription}`
                      )}`}
                      className="px-6 py-3.5 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] rounded-lg text-xs font-bold uppercase tracking-wider flex items-center space-x-2 transition-colors justify-center"
                    >
                      <Mail size={16} />
                      <span>Send via Email</span>
                    </a>
                    <button
                      onClick={() => window.print()}
                      className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-lg text-xs font-bold uppercase tracking-wider transition-colors flex items-center space-x-2 justify-center"
                    >
                      <Download size={16} />
                      <span>Print Record</span>
                    </button>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Sidebar Column */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Security & Confidentiality Card */}
            <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-pak-gold font-bold flex items-center space-x-2">
                <Lock size={16} />
                <span>Confidentiality & Privacy</span>
              </h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Submitted vessel specifications and documents (up to 3 files, 1.5MB each) are processed strictly for engineering quotation purposes in line with the Nigeria Data Protection Act (NDPA 2023). Formal mutual NDAs may be executed prior to sharing proprietary plans.
              </p>
            </div>

            {/* Direct Naval Dockyard Contacts */}
            <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-pak-gold font-bold flex items-center space-x-2">
                <MapPin size={16} />
                <span>Naval Dockyard Technical Desk</span>
              </h3>

              <div className="text-xs text-gray-300 space-y-3 font-light leading-relaxed">
                <p>
                  <strong>PAK Engineering Ltd</strong><br />
                  Naval Dockyard 28, Ahmadu Bello Way,<br />
                  Victoria Island, Lagos, Nigeria.
                </p>

                <div className="pt-2 border-t border-white/10 space-y-2 font-mono">
                  <div className="flex items-center space-x-2">
                    <Phone size={14} className="text-pak-gold" />
                    <a href="tel:+2348033338495" className="hover:text-pak-gold">+234 803 333 8495</a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone size={14} className="text-pak-gold" />
                    <a href="tel:+2348020376918" className="hover:text-pak-gold">+234 802 037 6918</a>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Mail size={14} className="text-pak-gold" />
                    <a href="mailto:pakengineeringltd@gmail.com" className="hover:text-pak-gold break-all">pakengineeringltd@gmail.com</a>
                  </div>
                </div>
              </div>
            </div>

            {/* Response Time SLA */}
            <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 space-y-3">
              <div className="flex items-center space-x-2 text-pak-gold text-xs font-mono uppercase font-bold">
                <Clock size={16} />
                <span>Response SLA</span>
              </div>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Standard technical enquiries receive engineering scope evaluation within 12 business hours. Emergency breakdown notifications are routed directly to on-call dockyard superintendents.
              </p>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
