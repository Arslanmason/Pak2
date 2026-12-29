import { MapPin, Phone, Mail, MessageCircle, Send, CheckCircle2, FileText, ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SEOStructuredData from '../components/SEOStructuredData';
import { trackEvent } from '../services/analytics';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submittedData, setSubmittedData] = useState<{ name: string; email: string; phone: string; subject: string; message: string } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const officeAddress = "Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos, Nigeria";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      subject: formData.subject.trim() || 'General Enquiry',
      message: formData.message.trim(),
    };

    setSubmittedData(payload);
    setIsSuccess(true);
    setIsSubmitting(false);
    trackEvent({ event: 'contact_submitted', category: 'Contact', label: payload.subject });
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-28 pb-20 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>Contact PAK Engineering Ltd | Naval Dockyard Victoria Island Lagos</title>
        <meta name="description" content="Contact PAK Engineering Ltd at Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos. Phone: +234 803 333 8495. Direct marine engineering enquiry desk." />
        <meta name="keywords" content="Contact PAK Engineering Ltd, Naval Dockyard Lagos address, Marine engineer phone Nigeria, Ship repair contact Lagos" />
        <link rel="canonical" href="https://pakengineering.com.ng/contact" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://pakengineering.com.ng/contact" />
        <meta property="og:title" content="Contact PAK Engineering Ltd | Naval Dockyard Lagos" />
        <meta property="og:description" content="Get in touch with PAK Engineering Ltd at Naval Dockyard 28, Victoria Island, Lagos, Nigeria." />
      </Helmet>

      <SEOStructuredData type="LocalBusiness" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-[#D4AF37] mb-3 inline-flex items-center gap-2">
            <Mail size={14} />
            <span>Direct Communication Channel</span>
          </p>

          <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight mb-4 text-white">
            Contact PAK Engineering Ltd
          </h1>
          <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
            Reach our marine engineering team directly at our Naval Dockyard office in Victoria Island, Lagos.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-20">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-8">
            
            <div className="bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 space-y-6 shadow-xl">
              <h2 className="text-2xl font-serif font-bold text-white border-b border-white/10 pb-4">
                Head Office & Location
              </h2>

              <div className="space-y-6 text-sm text-gray-300 font-light">
                
                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-pak-gold/10 text-pak-gold rounded-lg mt-0.5 shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white uppercase text-xs font-mono">Office Address</h3>
                    <p className="text-gray-300 mt-1 leading-relaxed">{officeAddress}</p>
                    <p className="text-[11px] text-pak-gold mt-1 font-mono">Located within the Naval Dockyard Complex, VI, Lagos</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-pak-gold/10 text-pak-gold rounded-lg mt-0.5 shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white uppercase text-xs font-mono">Direct Phone Lines</h3>
                    <div className="mt-1 space-y-1 tabular-nums">
                      <a href="tel:+2348033338495" onClick={() => trackEvent({ event: 'phone_click', category: 'Contact', label: 'Contact Page Primary Phone' })} className="block text-slate-300 hover:text-[#D4AF37] transition-colors">+234 803 333 8495</a>
                      <a href="tel:+2348020376918" onClick={() => trackEvent({ event: 'phone_click', category: 'Contact', label: 'Contact Page Secondary Phone' })} className="block text-slate-300 hover:text-[#D4AF37] transition-colors">+234 802 037 6918</a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="p-2.5 bg-[#D4AF37]/10 text-[#D4AF37] rounded-md mt-0.5 shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white uppercase text-xs font-mono">Email Communication</h3>
                    <a href="mailto:pakengineeringltd@gmail.com" onClick={() => trackEvent({ event: 'email_click', category: 'Contact', label: 'Contact Page Email' })} className="block text-slate-300 hover:text-[#D4AF37] transition-colors mt-1 break-all">
                      pakengineeringltd@gmail.com
                    </a>
                  </div>
                </div>

              </div>

              <div className="pt-4 border-t border-white/10 space-y-3">
                <div className="space-y-2">
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest block text-center">Chat with PAK Engineering</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <a
                      href="https://wa.me/2348033338495?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20make%20an%20enquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent({ event: 'whatsapp_click', category: 'Contact', label: 'Contact Page WhatsApp Primary' })}
                      className="py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-md text-xs font-semibold tracking-wider flex items-center justify-center space-x-1.5 transition-colors tabular-nums"
                    >
                      <MessageCircle size={14} />
                      <span className="whitespace-nowrap">+234 803 333 8495</span>
                    </a>
                    <a
                      href="https://wa.me/2348020376918?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20make%20an%20enquiry."
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent({ event: 'whatsapp_click', category: 'Contact', label: 'Contact Page WhatsApp Secondary' })}
                      className="py-2.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-md text-xs font-semibold tracking-wider flex items-center justify-center space-x-1.5 transition-colors tabular-nums"
                    >
                      <MessageCircle size={14} />
                      <span className="whitespace-nowrap">+234 802 037 6918</span>
                    </a>
                  </div>
                </div>

                <Link
                  to="/quote"
                  className="w-full py-3 bg-[#C8102E] hover:bg-[#a90d26] text-white rounded-md text-xs font-semibold uppercase tracking-wider flex items-center justify-center space-x-2 transition-colors text-center shadow-lg"
                >
                  <span>Request a Formal Quote</span>
                </Link>
              </div>

            </div>

          </div>

          {/* Contact Message Form Column */}
          <div className="lg:col-span-7 bg-[#0A1526] border border-white/[0.08] rounded-xl p-8 sm:p-10 shadow-xl">
            
            {/* Quote Engine Cross-Link Banner */}
            <div className="bg-gradient-to-r from-pak-blue/40 to-pak-red/30 border border-pak-gold/40 rounded-xl p-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xs font-bold text-pak-gold font-mono uppercase tracking-wider flex items-center gap-2">
                  <FileText size={15} />
                  <span>Looking for an Official Vessel Scope Estimate?</span>
                </h3>
                <p className="text-xs text-gray-300 font-light mt-1">
                  Use our guided Quote Engine to select your vessel type, service scope, and upload technical files.
                </p>
              </div>
              <Link
                to="/quote"
                className="px-4 py-2 bg-pak-red hover:bg-red-700 text-white rounded text-xs font-bold uppercase tracking-wider transition-colors shrink-0 flex items-center space-x-1.5 shadow-md"
              >
                <span>Request a Quote</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <h2 className="text-2xl font-serif font-bold text-white mb-6 border-b border-white/10 pb-4">
              Send an Enquiry Message
            </h2>

            {isSuccess && submittedData ? (
              <div className="p-8 bg-white/5 border border-emerald-500/30 rounded-xl text-center space-y-5">
                <CheckCircle2 size={40} className="text-emerald-400 mx-auto" />
                <h3 className="text-xl font-serif font-bold text-white">Your Message Is Ready to Send</h3>
                <p className="text-xs sm:text-sm text-gray-300 font-light leading-relaxed max-w-md mx-auto">
                  Choose WhatsApp or Email below to send your enquiry straight to PAK Engineering Ltd with all your details pre-filled.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
                  <a
                    href={`https://wa.me/2348033338495?text=${encodeURIComponent(
                      `Hello PAK Engineering Ltd,\nName: ${submittedData.name}\nEmail: ${submittedData.email}${submittedData.phone ? `\nPhone: ${submittedData.phone}` : ''}\nSubject: ${submittedData.subject}\n\n${submittedData.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-md text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle size={15} />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:pakengineeringltd@gmail.com?subject=${encodeURIComponent(
                      submittedData.subject
                    )}&body=${encodeURIComponent(
                      `Name: ${submittedData.name}\nEmail: ${submittedData.email}${submittedData.phone ? `\nPhone: ${submittedData.phone}` : ''}\n\n${submittedData.message}`
                    )}`}
                    className="w-full sm:w-auto px-5 py-3 bg-[#D4AF37] hover:bg-[#c29d2f] text-[#050A14] rounded-md text-xs font-semibold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Mail size={15} />
                    <span>Send via Email</span>
                  </a>
                </div>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setSubmittedData(null);
                  }}
                  className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white rounded text-xs uppercase font-mono font-bold transition-colors"
                >
                  Write Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono text-slate-300 mb-2">Full Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#050A14] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                      placeholder="e.g. Capt. Marcus Smith"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono text-slate-300 mb-2">Email Address *</label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#050A14] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                      placeholder="e.g. marcus@fleetops.com"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-mono text-slate-300 mb-2">Phone / WhatsApp</label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#050A14] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                      placeholder="e.g. +234 803 000 0000"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-mono text-slate-300 mb-2">Subject / Topic *</label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-[#050A14] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                      placeholder="e.g. Vessel Repair Inquiry"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono text-slate-300 mb-2">Message Details *</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#050A14] border border-white/10 rounded-md text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] resize-none"
                    placeholder="Describe your marine engineering requirement or query..."
                  ></textarea>
                </div>

                {submitError && (
                  <p className="text-xs font-mono text-red-400 bg-red-950/40 border border-red-500/30 rounded-lg px-4 py-3">
                    {submitError}
                  </p>
                )}

                <p className="text-[11px] text-gray-400 font-light leading-relaxed">
                  Privacy Notice (NDPA 2023): By submitting this form, you consent to PAK Engineering Ltd processing your contact details strictly to evaluate and respond to your engineering enquiry.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#D4AF37] hover:bg-[#e5c158] disabled:opacity-60 text-[#050A14] font-semibold rounded-md text-xs uppercase tracking-wider transition-colors flex items-center justify-center space-x-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send size={16} />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message to PAK Engineering'}</span>
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
