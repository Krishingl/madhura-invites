# Madhura Invites — Project & Deployment Summary (December 17, 2026)

This document summarizes everything designed, built, configured, and deployed today for the **Madhura Invites** website.

---

## 1. Brand & Project Overview

- **Brand Name**: Madhura Invites
- **Hero Tagline**: *"Your Moments, Our Designs, Memories Forever."*
- **Footer Tagline**: *"Making Every Celebration More Beautiful."*
- **Local Project Folder**: `C:\Users\HP\Desktop\madhurainvites\mi websites`
- **GitHub Repository**: `https://github.com/Krishingl/madhura-invites` (Branch: `main`, Initial Commit: `4ffec5f`)
- **Live Vercel URL**: `https://madhura-invite.vercel.app`
- **Custom Domain**: Connected from **Northwest Registered Agent** to Vercel (`madhuarainvites.com` / `www.madhuarainvites.com` configured in Vercel Domains)

---

## 2. Brand Kit & Media Assets Integrated

Extracted from `C:\Users\HP\Downloads\Madhura_Invitations_Brand_Kit_Complete.zip` and organized into the project:

- **Website Icons & OG Meta (`public/`)**:
  - `favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`
  - `apple-touch-icon-180x180.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`
  - `og-website-preview-1200x630.png` (WhatsApp/social link preview banner)
- **Official Transparent Brand Logos (`src/assets/brand/`)**:
  - `navbar-logo-for-light-bg.png` (Sticky Navigation Bar)
  - `navbar-logo-for-dark-bg.png` (Dark Footer)
  - `Crest_Icon_Only_Transparent.png` (Hero Crest & Light Stationery Cards)
  - `Heritage_Emblem_Seal_Transparent.png` (Editorial "Why Choose Us" Section)
  - `Wax_Seal_Transparent.png` (Invitation Detail Modal)
  - `Primary_Logo_Gold_For_DarkBG_Transparent.png` (Dark Stationery Cards)
- **Bespoke Invitation Artworks (`src/assets/invitations/`)**:
  - `royal-wedding.jpg`, `modern-engagement.jpg`, `mehendi-emerald.jpg`, `reception-night.jpg`, `housewarming-kalash.jpg`, `baby-shower.jpg`, `birthday-gold.jpg`
  - Custom vector SVG marigold & brass urli artwork for Haldi inside `src/components/InvitationArtwork.tsx`

---

## 3. Design System & Technology Stack

### Color Palette (`src/index.css`)
- **Warm Ivory**: `#FFF9F0`
- **Champagne Gold**: `#C8A45D`
- **Deep Maroon**: `#671F32`
- **Soft Blush Pink**: `#EBCFD0`
- **Dark Brown**: `#35251F`
- **White**: `#FFFFFF`

### Typography (`index.html`)
- **Headings**: *Playfair Display*, *Cormorant Garamond*, *Cinzel*
- **Body / UI**: *Plus Jakarta Sans*
- **Marathi / Hindi Script**: *Noto Sans Devanagari*

### Tech Stack (`package.json` & `vite.config.ts`)
- **React** (`^19.0.0`) & **React DOM** (`^19.0.0`)
- **TypeScript** (`^5.7.3`)
- **Vite** (`^6.2.0`) with `@vitejs/plugin-react` and manual vendor chunk splitting
- **Tailwind CSS** (`^4.0.9`) with `@tailwindcss/vite`
- **GSAP** (`^3.12.7`) + **ScrollTrigger** (hero timeline, petals, particles, parallax, step reveals)
- **Framer Motion** (`^12.4.7`) (category tabs, card hovers, preview modal, mobile menu, FAQ accordion)
- **Lenis** (`^1.2.3`) (smooth scrolling synced with GSAP, respecting `prefers-reduced-motion`)
- **Lucide React** (`^0.475.0`)

---

## 4. Website Sections & Components Built

1. **Sticky Navbar (`src/components/Navbar.tsx`)**: Transparent-to-ivory scroll transition, brand logo, navigation links (`Home`, `Invitations`, `Wedding`, `About Us`, `Contact`), `Explore Designs` button, WhatsApp quick link, and animated mobile drawer.
2. **Animated Hero (`src/components/Hero.tsx`, `src/components/OrnamentalMotifs.tsx`)**: Palace jharokha arch frame, corner filigree, floating petals, golden particles, crest entrance, staggered headline (`"Every Celebration Deserves a Beautiful Invitation."`), and dual CTAs.
3. **Invitation Collection & Preview Modal (`src/components/CategoryFilter.tsx`, `src/components/InvitationCard.tsx`, `src/components/InvitationDetailModal.tsx`, `src/data/invitations.ts`)**: Filterable across `All`, `Wedding`, `Engagement`, `Haldi`, `Mehendi`, `Reception`, `Birthday`, `Baby Shower`, and `Housewarming`, with interactive detail modal that pre-fills the order form.
4. **Signature Wedding Experiences (`src/components/SignatureExperiences.tsx`)**: Showcases Traditional, Modern, Animated, and Digital Wedding Website offerings.
5. **How It Works (`src/components/HowItWorks.tsx`)**: 4-step workflow with animated connecting line and ScrollTrigger reveals.
6. **Pricing (`src/components/PricingCard.tsx`)**:
   - **STARTER – ₹499**
   - **CELEBRATION BUNDLE – ₹999** *(Highlighted as Best Value)*
   - **PREMIUM – ₹1,999**
7. **Live Invitation Experience (`src/components/LiveInvitationExperience.tsx`)**: Interactive demonstration studio with *Traditional Royal*, *Modern Pastel*, *Animated Video Preview*, and *Digital Wedding Site* modes, Mobile/Expanded layout switch, Replay Entrance button, event itinerary tabs, and Demo RSVP.
8. **Why Choose Madhura Invites (`src/components/WhyChooseUs.tsx`)**: Editorial brand section highlighting 100% paperless invites, personalization, affordability, animations, Indian languages, WhatsApp sharing, and on-time delivery.
9. **Testimonials (`src/components/Testimonials.tsx`)**: Clearly labeled demonstration sample testimonials until verified customer reviews are collected.
10. **FAQ (`src/components/FAQ.tsx`)**: 8-question smooth Framer Motion accordion.
11. **Contact & Order Form (`src/components/ContactForm.tsx`)**: Full validation, error/success states, and direct WhatsApp summary handoff.
12. **Footer (`src/components/Footer.tsx`)**: Dark maroon/brown brand footer with navigation links, social links, copyright (`© 2026 Madhura Invites. All Rights Reserved.`), and Privacy Policy / Terms & Conditions dialogs.

---

## 5. Contact Information Configured

Configured in `src/config/siteConfig.ts` and `.env.example`:
- **WhatsApp Number**: `+91 95189 71585` (`https://wa.me/919518971585`)
- **Email**: `madhurainvites@gmail.com`
- **Instagram Handle**: `@madhurainvites` *(update in `siteConfig.ts` or Vercel Environment Variables if different)*

---

## 6. Hosting, GitHub & DNS Configuration Completed

- **Build Verification**: `tsc -b && vite build` passed with zero TypeScript or bundler errors.
- **GitHub & Vercel Deployment**:
  - Local Git repository initialized on `main` (`4ffec5f`) with `.gitignore` excluding `node_modules/`, `dist/`, `.env`, and `.zip` archives.
  - Added `vercel.json` for Vite build & SPA rewrites.
  - Pushed to `https://github.com/Krishingl/madhura-invites` and deployed live to `madhura-invite.vercel.app`.
- **Northwest Registered Agent DNS Connection to Vercel**:
  - **A Record**: Host `@` → `216.198.79.1`
  - **CNAME Record**: Host `www` → `97f6f88302d862c9.vercel-dns-017.com.`
  - Verified live and working.
- *(Alternative static/cPanel & Netlify files also preserved in the project: `public/.htaccess`, `public/robots.txt`, `public/_redirects`, `netlify.toml`, `DEPLOY_NORTHWEST_GUIDE.md`, and local `madhura-invites-upload.zip`.)*

---

## 7. Quick Guide for Future Updates

To preview or edit the site locally:

```powershell
cd "C:\Users\HP\Desktop\madhurainvites\mi websites"
npm run dev
```

To test a production build and publish updates live to Vercel:

```powershell
npm run build
git add .
git commit -m "Update website details"
git push
```

Pushing to `main` on GitHub automatically triggers a fresh Vercel deployment.

### Suggested Next Updates When Ready
- Replace the demonstration testimonials in `src/data/invitations.ts` once real client reviews are collected.
- Confirm your Instagram URL (`VITE_INSTAGRAM_URL` / `src/config/siteConfig.ts`) and verify the spelling of your custom domain (`madhuarainvites.com` vs `madhurainvites.com`) across `siteConfig.ts` and `index.html` if needed.
