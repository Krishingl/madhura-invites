export const siteConfig = {
  brandName: 'Madhura Invites',
  tagline: 'Your Moments, Our Designs, Memories Forever.',
  footerTagline: 'Making Every Celebration More Beautiful.',
  domain: 'madhurainvites.com',
  // Configurable studio contact details
  contact: {
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '919518971585',
    whatsappDisplay: import.meta.env.VITE_WHATSAPP_DISPLAY || '+91 95189 71585',
    email: import.meta.env.VITE_CONTACT_EMAIL || 'madhurainvites@gmail.com',
    instagramHandle: import.meta.env.VITE_INSTAGRAM_HANDLE || '@madhurainvites',
    instagramUrl: import.meta.env.VITE_INSTAGRAM_URL || 'https://instagram.com/madhurainvites',
    studioCity: 'Pune & Mumbai, India',
    workingHours: 'Mon – Sat, 10:00 AM – 7:30 PM IST',
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.contact.whatsappNumber.replace(/[^\d]/g, '');
  const text = encodeURIComponent(
    customMessage ||
      'Namaste Madhura Invites! I would love to enquire about a bespoke digital invitation.'
  );
  return `https://wa.me/${digits}?text=${text}`;
}
