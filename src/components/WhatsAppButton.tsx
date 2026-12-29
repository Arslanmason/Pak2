import { MessageCircle, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { trackEvent } from '../services/analytics';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && isOpen) {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const message = 'Hello PAK Engineering Ltd, I would like to enquire about your marine engineering services.';

  const handleLineClick = (label: string) => {
    trackEvent({ event: 'whatsapp_click', category: 'Contact', label });
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-[4.25rem] sm:bottom-6 sm:right-[5.5rem] z-40 flex flex-col items-end" ref={menuRef}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="whatsapp-lines-menu"
            role="dialog"
            aria-label="WhatsApp contact lines"
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 bg-[#0A1526] border border-[#D4AF37]/30 rounded-xl shadow-2xl p-4 w-64"
          >
            <div className="mb-3 pb-2.5 border-b border-white/10">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#D4AF37] block">
                Direct WhatsApp Desk
              </span>
              <span className="text-white font-serif font-semibold text-sm">
                PAK Engineering Ltd
              </span>
            </div>

            <div className="space-y-2">
              <a
                href={`https://wa.me/2348033338495?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLineClick('WhatsApp Primary Line')}
                className="w-full py-2.5 px-3 bg-emerald-700 hover:bg-emerald-600 text-white rounded-md text-xs font-mono font-medium transition-colors flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>Primary</span>
                <span className="tabular-nums">+234 803 333 8495</span>
              </a>
              <a
                href={`https://wa.me/2348020376918?text=${encodeURIComponent(message)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLineClick('WhatsApp Secondary Line')}
                className="w-full py-2.5 px-3 bg-[#050A14] hover:bg-emerald-700 border border-white/15 hover:border-emerald-600 text-slate-100 rounded-md text-xs font-mono font-medium transition-colors flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <span>Secondary</span>
                <span className="tabular-nums">+234 802 037 6918</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close WhatsApp contact options' : 'Chat on WhatsApp'}
        aria-expanded={isOpen}
        aria-controls="whatsapp-lines-menu"
        className="w-11 h-11 sm:w-14 sm:h-14 bg-[#0A1526] hover:bg-emerald-700 text-emerald-400 hover:text-white rounded-full shadow-2xl transition-colors duration-200 flex items-center justify-center border border-[#D4AF37]/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        {isOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <MessageCircle size={20} className="sm:w-6 sm:h-6" />}
      </button>
    </div>
  );
}
