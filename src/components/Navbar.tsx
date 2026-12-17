import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle, Sparkles } from 'lucide-react';
import { brandLogos } from '../assets/artRegistry';
import { buildWhatsAppUrl } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Invitations', href: '#invitations' },
  { label: 'Wedding', href: '#wedding-experiences' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#FFF9F0]/95 backdrop-blur-md shadow-[0_6px_30px_rgba(53,37,31,0.08)] border-b border-[#C8A45D]/25 py-2.5'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Left: Official Madhura Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] rounded-lg"
          aria-label="Madhura Invites Home"
        >
          <img
            src={brandLogos.navbarLight}
            alt="Madhura Invites Logo"
            className="h-10 sm:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </a>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.href);
              }}
              className="relative text-sm font-medium tracking-wide text-[#35251F] hover:text-[#671F32] transition-colors py-1 group"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#C8A45D] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* Right: Explore Designs + WhatsApp Enquiry */}
        <div className="hidden lg:flex items-center gap-3">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
            title="WhatsApp Enquiry"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#FFF9F0]/80 text-[#671F32] hover:bg-[#671F32] hover:text-[#FFF9F0] hover:border-[#671F32] transition-all duration-300 shadow-sm"
          >
            <MessageCircle className="h-4.5 w-4.5" />
          </a>

          <a
            href="#invitations"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#invitations');
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#671F32] px-5 py-2.5 text-sm font-medium text-[#FFF9F0] shadow-[0_8px_20px_rgba(103,31,50,0.22)] hover:bg-[#4A0C16] hover:shadow-[0_10px_24px_rgba(103,31,50,0.3)] transition-all duration-300 border border-[#C8A45D]/40"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E2C685]" />
            Explore Designs
          </a>
        </div>

        {/* Mobile Actions */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Enquiry"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#FFF9F0]/90 text-[#671F32]"
          >
            <MessageCircle className="h-4.5 w-4.5" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/55 bg-[#FFF9F0]/90 text-[#35251F]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-x-0 top-[68px] bottom-0 bg-[#FFF9F0]/98 backdrop-blur-lg border-t border-[#C8A45D]/30 px-6 py-8 flex flex-col justify-between z-40"
          >
            <div className="space-y-2">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="block py-3.5 text-xl font-medium text-[#35251F] border-b border-[#C8A45D]/20 hover:text-[#671F32]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-3 pt-6">
              <a
                href="#invitations"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('#invitations');
                }}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#671F32] px-6 py-3.5 text-sm font-medium text-[#FFF9F0] shadow-md"
              >
                <Sparkles className="h-4 w-4 text-[#E2C685]" />
                Explore Designs
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-[#C8A45D] bg-white px-6 py-3.5 text-sm font-medium text-[#671F32]"
              >
                <MessageCircle className="h-4 w-4" />
                Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
