import React, { useState } from 'react';
import { Instagram, MessageCircle, Mail, X } from 'lucide-react';
import { brandLogos } from '../assets/artRegistry';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';

export const Footer: React.FC = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#35251F] text-[#FFF9F0] border-t border-[#C8A45D]/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left Brand Block */}
          <div className="md:col-span-5 space-y-4">
            <img
              src={brandLogos.navbarDark}
              alt="Madhura Invites Logo"
              className="h-14 w-auto object-contain"
            />
            <p
              style={{ fontFamily: 'var(--font-serif)' }}
              className="text-lg italic text-[#E2C685]"
            >
              “Making Every Celebration More Beautiful.”
            </p>
            <p className="text-xs sm:text-sm text-[#EBCFD0]/80 max-w-sm leading-relaxed">
              Bespoke digital wedding invitations, animated celebration cards, and personalized
              wedding websites crafted with timeless Indian artistry.
            </p>
          </div>

          {/* Middle Navigation Links */}
          <div className="md:col-span-4 grid grid-cols-2 gap-6 text-sm">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A45D] mb-3">
                Explore
              </h4>
              <ul className="space-y-2.5 text-[#FFF9F0]/85">
                <li>
                  <a
                    href="#home"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#home');
                    }}
                    className="hover:text-[#E2C685] transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#invitations"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#invitations');
                    }}
                    className="hover:text-[#E2C685] transition-colors"
                  >
                    Invitations
                  </a>
                </li>
                <li>
                  <a
                    href="#about-us"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#about-us');
                    }}
                    className="hover:text-[#E2C685] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo('#contact');
                    }}
                    className="hover:text-[#E2C685] transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A45D] mb-3">
                Policies
              </h4>
              <ul className="space-y-2.5 text-[#FFF9F0]/85">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('privacy')}
                    className="hover:text-[#E2C685] transition-colors cursor-pointer text-left"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalModal('terms')}
                    className="hover:text-[#E2C685] transition-colors cursor-pointer text-left"
                  >
                    Terms &amp; Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Socials */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8A45D] mb-4">
              Connect With Us
            </h4>
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A45D]/45 bg-white/5 text-[#FFF9F0] hover:bg-[#671F32] hover:border-[#C8A45D] transition-all"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A45D]/45 bg-white/5 text-[#FFF9F0] hover:bg-[#671F32] hover:border-[#C8A45D] transition-all"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                aria-label="Email"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#C8A45D]/45 bg-white/5 text-[#FFF9F0] hover:bg-[#671F32] hover:border-[#C8A45D] transition-all"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#C8A45D]/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EBCFD0]/70">
          <p>© 2026 Madhura Invites. All Rights Reserved.</p>
          <p>{siteConfig.tagline}</p>
        </div>
      </div>

      {/* Legal Policy Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          onClick={() => setLegalModal(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#FFF9F0] text-[#35251F] border border-[#C8A45D]/50 p-6 sm:p-8 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#C8A45D]/25">
              <h3 style={{ fontFamily: 'var(--font-serif)' }} className="text-2xl font-semibold">
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label="Close dialog"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A45D]/45 text-[#35251F] hover:bg-[#671F32] hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {legalModal === 'privacy' ? (
              <div className="mt-4 space-y-3 text-sm text-[#6A534A] leading-relaxed">
                <p>
                  Madhura Invites respects the privacy of every family and couple. Event details,
                  names, photographs, and contact information shared with us are used exclusively to
                  design and deliver your requested digital invitations.
                </p>
                <p>
                  We never sell or distribute personal phone numbers, email addresses, or private
                  family photographs to third parties.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3 text-sm text-[#6A534A] leading-relaxed">
                <p>
                  Starter and Celebration Bundle orders include two minor revisions per invitation
                  design. Delivery timelines begin once complete event details, venue addresses, and
                  requested media are received.
                </p>
                <p>
                  All custom artwork and motion templates remain licensed for personal event
                  invitation sharing by the commissioning family.
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
};
