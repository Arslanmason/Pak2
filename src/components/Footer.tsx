import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck, FileText, X, Scale, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

type LegalTab = 'privacy' | 'terms' | 'cookie' | 'disclaimers';

export default function Footer() {
  const [activeLegalModal, setActiveLegalModal] = useState<LegalTab | null>(null);

  useEffect(() => {
    if (!activeLegalModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLegalModal(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLegalModal]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050A14] text-slate-200 pt-20 pb-10 border-t border-white/[0.08] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/[0.08]">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-5">
            <div>
              <span className="font-serif font-bold text-xl text-white block">
                PAK Engineering Ltd
              </span>
              <span className="text-xs font-mono text-[#D4AF37] mt-1 block">
                Naval Dockyard 28 · Victoria Island, Lagos
              </span>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              Independent private marine engineering contractor in Lagos, Nigeria—delivering vessel repairs, maintenance, fabrication, inspections, and technical consultancy.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-light">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/vessel-finder" className="hover:text-[#D4AF37] transition-colors">Vessel Finder</Link></li>
              <li><Link to="/vessels" className="hover:text-white transition-colors">Vessels & 3D Viewer</Link></li>
              <li><Link to="/projects" className="hover:text-white transition-colors">Projects</Link></li>
              <li><Link to="/insights" className="hover:text-white transition-colors">Marine Insights</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">Core Disciplines</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-300 font-light">
              <li><Link to="/services/ship-vessel-repairs" className="hover:text-white transition-colors">Ship & Vessel Repairs</Link></li>
              <li><Link to="/services/vessel-maintenance" className="hover:text-white transition-colors">Vessel Maintenance</Link></li>
              <li><Link to="/services/ship-vessel-building" className="hover:text-white transition-colors">Ship & Vessel Building</Link></li>
              <li><Link to="/consultancy" className="hover:text-white transition-colors">Marine Consultancy</Link></li>
              <li><Link to="/inspection" className="hover:text-white transition-colors">Vessel Inspection</Link></li>
              <li><Link to="/acquisition" className="hover:text-white transition-colors">Vessel Acquisition</Link></li>
            </ul>
          </div>

          {/* Direct Office & Quote */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#D4AF37]">Dockyard Office</h4>

            <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-light">
              <div className="flex items-start gap-2.5">
                <MapPin size={15} className="text-[#D4AF37] mt-1 shrink-0" />
                <span>Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos, Nigeria.</span>
              </div>

              <div className="flex items-start gap-2.5 tabular-nums">
                <Phone size={15} className="text-[#D4AF37] mt-0.5 shrink-0" />
                <div className="flex flex-col space-y-1">
                  <a href="tel:+2348033338495" className="hover:text-white transition-colors">+234 803 333 8495</a>
                  <a href="tel:+2348020376918" className="hover:text-white transition-colors">+234 802 037 6918</a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-[#D4AF37] shrink-0" />
                <a href="mailto:pakengineeringltd@gmail.com" className="hover:text-white transition-colors break-all">
                  pakengineeringltd@gmail.com
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/quote"
                className="inline-block w-full py-2.5 px-4 bg-[#C8102E] hover:bg-[#a90d26] text-white font-semibold rounded-md text-center text-xs uppercase tracking-wider transition-colors"
              >
                Request Engineering Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Independent Status & Legal Bar */}
        <div className="pt-6 pb-4 border-b border-white/[0.06] text-[11px] text-slate-400 font-light leading-relaxed">
          PAK Engineering Ltd is an independent private marine engineering enterprise headquartered at Naval Dockyard 28, Victoria Island, Lagos. References to classification societies (LR, BV, ABS, DNV, RINA), NIMASA, OEM equipment brands, Naval Dockyard facilities, and sample project profiles denote engineering alignment and illustrative context only, not official government or OEM endorsement.
        </div>

        {/* Quiet Bottom Bar */}
        <div className="pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 font-mono gap-4">
          <p className="tabular-nums">&copy; {new Date().getFullYear()} PAK Engineering Ltd. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-4 justify-center">
            <button
              type="button"
              onClick={() => setActiveLegalModal('privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy (NDPA 2023)
            </button>
            <span aria-hidden="true" className="text-white/20">·</span>
            <button
              type="button"
              onClick={() => setActiveLegalModal('terms')}
              className="hover:text-white transition-colors"
            >
              Terms of Use
            </button>
            <span aria-hidden="true" className="text-white/20">·</span>
            <button
              type="button"
              onClick={() => setActiveLegalModal('cookie')}
              className="hover:text-white transition-colors"
            >
              Cookie Policy
            </button>
            <span aria-hidden="true" className="text-white/20">·</span>
            <button
              type="button"
              onClick={() => setActiveLegalModal('disclaimers')}
              className="hover:text-white transition-colors"
            >
              Disclaimers & Media Credits
            </button>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="px-3 py-1.5 bg-[#0A1526] hover:bg-white/[0.08] border border-white/10 text-slate-200 rounded-md transition-colors inline-flex items-center gap-1.5"
            aria-label="Scroll to top"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>

      {/* Comprehensive Legal & Compliance Modal */}
      {activeLegalModal && (
        <div
          className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-[#050A14]/85 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveLegalModal(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            className="bg-[#0A1526] border border-white/15 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 relative text-white space-y-5"
          >
            <button
              type="button"
              onClick={() => setActiveLegalModal(null)}
              aria-label="Close legal notice"
              className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white rounded-md hover:bg-white/[0.06]"
            >
              <X size={18} />
            </button>

            <div className="flex flex-wrap gap-2 pr-8 border-b border-white/10 pb-3 text-xs font-mono">
              {(
                [
                  { id: 'privacy', label: 'Privacy Policy' },
                  { id: 'terms', label: 'Terms of Use' },
                  { id: 'cookie', label: 'Cookies' },
                  { id: 'disclaimers', label: 'Disclaimers & Media' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveLegalModal(tab.id)}
                  className={`px-3 py-1.5 rounded transition-colors ${
                    activeLegalModal === tab.id
                      ? 'bg-[#D4AF37] text-[#050A14] font-semibold'
                      : 'bg-white/5 text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeLegalModal === 'privacy' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                <h3 id="legal-modal-title" className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="text-[#D4AF37]" size={20} />
                  <span>Privacy Notice (Nigeria Data Protection Act 2023)</span>
                </h3>
                <p>
                  <strong className="text-white">Data Controller:</strong> PAK Engineering Ltd, Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos, Nigeria (<span className="text-[#D4AF37]">pakengineeringltd@gmail.com</span>).
                </p>
                <p>
                  <strong className="text-white">How Enquiries Work:</strong> This website has no user accounts, login portals, or server-side databases. When you prepare a quote request, vessel assessment, or contact message, the form formats your message directly on your device so you can send it straight to our engineering desk via WhatsApp or your email app.
                </p>
                <p>
                  <strong className="text-white">Direct Contact & Rights:</strong> Any correspondence sent directly to <span className="text-[#D4AF37]">pakengineeringltd@gmail.com</span> or via WhatsApp is used solely to prepare engineering estimates and coordinate vessel services. Under the Nigeria Data Protection Act (NDPA 2023), you may request access or deletion of your correspondence at any time.
                </p>
              </div>
            )}

            {activeLegalModal === 'terms' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                <h3 id="legal-modal-title" className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <FileText className="text-[#D4AF37]" size={20} />
                  <span>Website Terms of Use & Commercial Scope</span>
                </h3>
                <p>
                  All technical content, service descriptions, turnaround indicators, and 3D structural schematics on this platform are published for preliminary informational scoping only and do not constitute a binding commercial quotation, classification certificate, seaworthiness warranty, or engineering sign-off.
                </p>
                <p>
                  All marine engineering repairs, drydocking interventions, pre-purchase inspections, and vessel construction works undertaken by PAK Engineering Ltd are governed exclusively by written work scopes, executed master service agreements, and formal mutual non-disclosure terms agreed with clients prior to mobilization.
                </p>
                <p>
                  For emergency vessel triage or urgent drydocking enquiries, contact our duty engineers directly on <span className="text-[#D4AF37]">+234 803 333 8495</span>.
                </p>
              </div>
            )}

            {activeLegalModal === 'cookie' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                <h3 id="legal-modal-title" className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <FileText className="text-[#D4AF37]" size={20} />
                  <span>Cookie & Local Storage Policy</span>
                </h3>
                <p>
                  This website uses essential browser storage strictly to preserve accessibility toolbar settings (contrast, text scaling, reduced motion), Progressive Web App offline caching, and active navigation state.
                </p>
                <p>
                  We do not deploy third-party advertising trackers, behavioral profiling pixels, login cookies, or cross-site ad cookies.
                </p>
              </div>
            )}

            {activeLegalModal === 'disclaimers' && (
              <div className="space-y-3 text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                <h3 id="legal-modal-title" className="text-xl font-serif font-bold text-white flex items-center gap-2">
                  <Scale className="text-[#D4AF37]" size={20} />
                  <span>Non-Affiliation, Case Profiles & Media Attribution</span>
                </h3>
                <p>
                  <strong className="text-white">Independent Private Entity:</strong> PAK Engineering Ltd is a private marine engineering contractor maintaining an office at Naval Dockyard 28, Victoria Island, Lagos. PAK Engineering Ltd is not a military organ or official government agency of the Nigerian Navy or Naval Dockyard Limited, nor an affiliate or agent of external classification societies (Lloyd’s Register, Bureau Veritas, ABS, DNV, RINA), NIMASA, or marine propulsion OEMs (Wärtsilä, Schottel, Yanmar, MTU, Caterpillar), which are referenced solely to describe relevant industry standards and serviced equipment.
                </p>
                <p>
                  <strong className="text-white">Representative Case & Partner Profiles:</strong> Published engineering case profiles and maritime partner feedback represent typical technical methodologies and composite/anonymized commercial scopes executed to protect client confidentiality; specific client outcomes depend on vessel condition and formal survey inspection.
                </p>
                <p className="flex items-start gap-2 pt-1">
                  <ImageIcon size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-white">Media Attribution:</strong> Facility context photography depicts non-military civil/commercial drydock and vessel operations sourced from public maritime archives, Wikimedia Commons (CC BY / CC BY-SA / Public Domain maritime vessel photography), and Lagos port illustrative media. Inquiries regarding media credit or removal requests may be directed to <span className="text-[#D4AF37]">pakengineeringltd@gmail.com</span>.
                  </span>
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-white/10 text-right">
              <button
                type="button"
                onClick={() => setActiveLegalModal(null)}
                className="px-5 py-2 bg-[#D4AF37] text-[#050A14] font-semibold text-xs uppercase rounded-md"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
