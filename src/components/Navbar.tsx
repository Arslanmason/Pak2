import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const primaryLinks = [
    { name: 'Services', path: '/services' },
    { name: 'Vessels', path: '/vessels' },
    { name: 'Projects', path: '/projects' },
    { name: 'Photo Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const mobileLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Vessel Service Finder', path: '/vessel-finder' },
    { name: 'Vessels We Serve', path: '/vessels' },
    { name: 'Project Showcase', path: '/projects' },
    { name: 'Photo Gallery', path: '/gallery' },
    { name: 'Marine Insights', path: '/insights' },
    { name: 'About Us', path: '/about' },
    { name: 'Why Choose Us', path: '/why-us' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050A14]/92 backdrop-blur-xl border-b border-white/[0.08] py-3.5'
          : 'bg-gradient-to-b from-[#050A14]/85 to-transparent border-b border-white/[0.04] py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <Link
          to="/"
          className="font-serif font-bold text-lg sm:text-xl tracking-wide text-white hover:text-[#D4AF37] transition-colors duration-200 whitespace-nowrap shrink-0"
        >
          PAK Engineering
        </Link>

        {/* Zone 2: Concise Single-Line Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8">
          {primaryLinks.map((link) => {
            const isActive =
              link.path === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(link.path);

            return (
              <Link
                key={link.name}
                to={link.path}
                className={`relative py-1.5 text-xs lg:text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 group ${
                  isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{link.name}</span>
                {isActive ? (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]"
                  />
                ) : (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#D4AF37]/60 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-200" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <Link
            to="/quote"
            className="px-5 py-2.5 bg-[#C8102E] hover:bg-[#a90d26] text-white text-xs font-semibold tracking-wider uppercase rounded-md transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            Request Quote
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden p-2 rounded-md text-slate-200 hover:text-white hover:bg-white/[0.06] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
        >
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-[#050A14]/98 backdrop-blur-xl border-b border-white/10 px-4 pt-4 pb-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
              {mobileLinks.map((link) => {
                const isActive =
                  link.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(link.path);

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`py-2.5 px-3 rounded-md text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-[#D4AF37] bg-white/[0.06]'
                        : 'text-slate-200 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 pt-4 border-t border-white/10 space-y-3">
              <Link
                to="/quote"
                className="block w-full py-3 px-4 bg-[#C8102E] hover:bg-[#a90d26] text-white text-center rounded-md font-semibold text-xs uppercase tracking-wider transition-colors"
              >
                Request Engineering Quote
              </Link>
              <p className="text-xs text-slate-400 leading-relaxed">
                Naval Dockyard 28, Ahmadu Bello Way, Victoria Island, Lagos
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
