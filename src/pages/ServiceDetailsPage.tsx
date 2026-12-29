import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, ArrowRight, Phone, MapPin, MessageCircle } from 'lucide-react';
import { servicesData } from '../data/services';
import ImageCarousel from '../components/ImageCarousel';
import CTA from '../components/CTA';
import SEOStructuredData from '../components/SEOStructuredData';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ServiceDetailsPage() {
  const { serviceId } = useParams();
  const service = servicesData.find((s) => s.id === serviceId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return (
      <div className="flex-grow pt-36 pb-24 text-center bg-[#050A14] text-white min-h-screen px-4">
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-4">Service Not Found</h1>
        <p className="text-slate-400 mb-8 font-light">The marine engineering discipline you requested is unavailable.</p>
        <Link to="/services" className="text-[#D4AF37] text-sm font-medium hover:underline">
          Back to All Marine Services
        </Link>
      </div>
    );
  }

  const Icon = service.icon;

  const getCtaLabel = (id: string) => {
    switch (id) {
      case 'ship-vessel-repairs':
        return 'Discuss Your Vessel Repair';
      case 'vessel-maintenance':
        return 'Request Maintenance Support';
      case 'ship-vessel-building':
        return 'Discuss Your Vessel Project';
      case 'marine-engineering-consultancy':
        return 'Request Marine Consultancy';
      case 'vessel-inspection':
        return 'Request a Vessel Inspection';
      case 'vessel-purchase-acquisition':
        return 'Discuss Vessel Acquisition';
      default:
        return `Request Quote`;
    }
  };

  return (
    <div className="flex-grow pt-24 bg-[#050A14] text-slate-100 min-h-screen">
      <Helmet>
        <title>{`${service.title} | PAK Engineering Ltd Lagos`}</title>
        <meta
          name="description"
          content={`${service.description} Delivered by PAK Engineering Ltd at Naval Dockyard 28, Victoria Island, Lagos, Nigeria.`}
        />
        <meta
          name="keywords"
          content={`${service.title}, Marine engineering Lagos, Ship repair Nigeria, Naval Dockyard Victoria Island`}
        />
        <link rel="canonical" href={`https://pakengineering.com.ng/services/${service.id}`} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`https://pakengineering.com.ng/services/${service.id}`} />
        <meta property="og:title" content={`${service.title} | PAK Engineering Ltd`} />
        <meta property="og:description" content={service.description} />
      </Helmet>

      <SEOStructuredData
        serviceName={service.title}
        serviceDescription={service.description}
        url={`https://pakengineering.com.ng/services/${service.id}`}
        imageUrl={`https://pakengineering.com.ng${service.image}`}
      />

      {/* Cinematic Discipline Header */}
      <div className="relative py-20 border-b border-white/[0.08] overflow-hidden bg-[#0A1526]">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <img
            fetchPriority="high"
            src={service.image}
            alt={service.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050A14]/80 via-[#050A14]/85 to-[#050A14]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center text-[#D4AF37] hover:text-white transition-colors mb-8 text-xs font-mono uppercase tracking-wider"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            <span>Back to All Services</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
            className="flex items-start gap-4 mb-5"
          >
            <div className="p-3 bg-[#050A14]/80 border border-white/15 text-[#D4AF37] rounded-lg shrink-0 mt-1">
              <Icon size={26} />
            </div>
            <h1 className="font-serif font-bold text-white text-balance">{service.title}</h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="text-slate-300 text-base sm:text-lg max-w-3xl font-light leading-relaxed"
          >
            {service.description}
          </motion.p>
        </div>
      </div>

      {/* Main Details & Quote Sidebar */}
      <section className="py-16 bg-[#050A14]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Technical Narrative */}
            <div className="lg:col-span-8 space-y-10">
              {service.images && service.images.length > 0 && (
                <div className="h-72 sm:h-96 rounded-xl overflow-hidden border border-white/[0.08] bg-[#0A1526]">
                  <ImageCarousel images={service.images} altText={service.title} />
                </div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                className="bg-[#0A1526] p-8 rounded-xl border border-white/[0.08] space-y-4"
              >
                <h2 className="text-2xl font-serif font-bold text-white border-b border-white/[0.08] pb-4">
                  Technical Execution Overview
                </h2>
                <div className="space-y-4 text-slate-300 text-sm sm:text-base font-light leading-relaxed">
                  {service.detailedDescription.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {service.categories && service.categories.length > 0 && (
                  <div className="pt-4 border-t border-white/[0.06]">
                    <p className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-1.5">
                      Specialized Categories
                    </p>
                    <p className="text-xs sm:text-sm text-[#D4AF37]">
                      {service.categories.join('  ·  ')}
                    </p>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
                className="bg-[#0A1526] p-8 rounded-xl border border-white/[0.08] space-y-6"
              >
                <h2 className="text-2xl font-serif font-bold text-white border-b border-white/[0.08] pb-4">
                  Key Technical Deliverables
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.keyFeatures.map((feature, idx) => (
                    <motion.div
                      key={feature}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05, ease: EASE_OUT_EXPO }}
                      className="flex items-start gap-3 p-4 bg-[#050A14]/60 rounded-lg border border-white/[0.06]"
                    >
                      <Check className="text-[#D4AF37] h-4 w-4 shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-200 font-light">{feature}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sticky Formal Quotation Sidebar */}
            <div className="lg:col-span-4">
              <div className="bg-[#0A1526] p-8 rounded-xl border border-white/[0.08] space-y-6 sticky top-28">
                <p className="text-xs font-mono text-[#D4AF37] uppercase tracking-wider">
                  Formal Engineering Quotation
                </p>

                <h3 className="text-xl font-serif font-bold text-white">
                  Request Service for Your Vessel
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
                  Receive a tailored technical estimate matching your vessel class, anchorage location, and operational window.
                </p>

                <div className="space-y-3">
                  <Link
                    to={`/quote?service=${encodeURIComponent(service.title)}`}
                    className="flex items-center justify-between w-full py-3.5 px-5 bg-[#C8102E] hover:bg-[#a90d26] text-white rounded-md text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    <span>{getCtaLabel(service.id)}</span>
                    <ArrowRight size={16} />
                  </Link>

                  <div className="pt-3 space-y-2">
                    <span className="text-xs text-slate-400 font-mono block">Direct WhatsApp Desk</span>
                    <a
                      href={`https://wa.me/2348033338495?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(service.title)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full py-2.5 px-4 bg-[#050A14] hover:bg-white/[0.06] border border-white/10 text-slate-200 rounded-md text-xs font-medium transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <MessageCircle size={14} className="text-[#D4AF37]" />
                        <span>+234 803 333 8495</span>
                      </span>
                      <ArrowRight size={13} className="text-slate-400" />
                    </a>
                    <a
                      href={`https://wa.me/2348020376918?text=Hello%20PAK%20Engineering%20Ltd,%20I%20would%20like%20to%20enquire%20about%20${encodeURIComponent(service.title)}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between w-full py-2.5 px-4 bg-[#050A14] hover:bg-white/[0.06] border border-white/10 text-slate-200 rounded-md text-xs font-medium transition-colors"
                    >
                      <span className="flex items-center gap-2">
                        <MessageCircle size={14} className="text-[#D4AF37]" />
                        <span>+234 802 037 6918</span>
                      </span>
                      <ArrowRight size={13} className="text-slate-400" />
                    </a>
                  </div>
                </div>

                <div className="pt-5 border-t border-white/[0.08] space-y-2.5 text-xs text-slate-400 font-light">
                  <div className="flex items-center gap-2.5">
                    <MapPin size={14} className="text-[#D4AF37] shrink-0" />
                    <span>Naval Dockyard 28, Victoria Island, Lagos</span>
                  </div>
                  <div className="flex items-center gap-2.5 tabular-nums">
                    <Phone size={14} className="text-[#D4AF37] shrink-0" />
                    <span>+234 803 333 8495</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </div>
  );
}
