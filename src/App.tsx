import { useEffect, useMemo, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence } from 'framer-motion';

import {
  INVITATION_CATEGORIES,
  INVITATION_DESIGNS,
  PRICING_TIERS,
  type InvitationCategory,
  type InvitationDesign,
  type PricingTier,
} from './data/invitations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryFilter } from './components/CategoryFilter';
import { InvitationCard } from './components/InvitationCard';
import { InvitationDetailModal } from './components/InvitationDetailModal';
import { SignatureExperiences } from './components/SignatureExperiences';
import { HowItWorks } from './components/HowItWorks';
import { PricingCard } from './components/PricingCard';
import {
  LiveInvitationExperience,
  type LiveDemoMode,
} from './components/LiveInvitationExperience';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { ContactForm, type OrderPrefill } from './components/ContactForm';
import { Footer } from './components/Footer';
import { LotusDivider } from './components/OrnamentalMotifs';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [activeCategory, setActiveCategory] = useState<InvitationCategory>('All');
  const [selectedDesign, setSelectedDesign] = useState<InvitationDesign | null>(null);
  const [liveDemoMode, setLiveDemoMode] = useState<LiveDemoMode>('website');
  const [orderPrefill, setOrderPrefill] = useState<OrderPrefill | null>(null);

  // Smooth scrolling with Lenis (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const filteredDesigns = useMemo(() => {
    if (activeCategory === 'All') return INVITATION_DESIGNS;
    if (activeCategory === 'Marathi') return INVITATION_DESIGNS.filter((d) => d.isMarathi);
    return INVITATION_DESIGNS.filter((d) => d.category === activeCategory);
  }, [activeCategory]);

  const scrollToSection = (selector: string) => {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCustomizeDesign = (design: InvitationDesign) => {
    setSelectedDesign(null);
    setOrderPrefill({
      eventType: design.category,
      selectedPackage: design.recommendedPackage,
      designTitle: design.title,
    });
    setTimeout(() => scrollToSection('#contact'), 120);
  };

  const handleOrderPackage = (tier: PricingTier) => {
    setOrderPrefill({
      selectedPackage: `${tier.name} – ${tier.price}`,
    });
    scrollToSection('#contact');
  };

  const handleExploreExperienceCategory = (category: InvitationCategory) => {
    setActiveCategory(category);
    scrollToSection('#invitations');
  };

  const handleOpenLiveExperience = (mode: LiveDemoMode) => {
    setLiveDemoMode(mode);
    scrollToSection('#live-experience');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF9F0] text-[#35251F]">
      <Navbar />

      <main className="flex-1">
        {/* 1. Advanced Animated Hero */}
        <Hero />

        {/* 2. Invitation Collection Section */}
        <section id="invitations" className="py-20 sm:py-28 bg-[#FFF9F0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
                Curated Stationery Collection
              </p>
              <h2
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F] leading-tight"
              >
                Find the Perfect Invitation for Your Celebration
              </h2>
              <LotusDivider className="my-5" />
              <p className="text-sm sm:text-base text-[#6A534A] leading-relaxed">
                Explore authentic Indian wedding, ritual, and milestone designs tailored in your
                preferred regional language and digital sharing format.
              </p>
            </div>

            <div className="mt-10">
              <CategoryFilter
                categories={INVITATION_CATEGORIES}
                activeCategory={activeCategory}
                onSelect={setActiveCategory}
              />
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
              <AnimatePresence mode="popLayout">
                {filteredDesigns.map((design) => (
                  <InvitationCard
                    key={design.id}
                    design={design}
                    onViewDesign={setSelectedDesign}
                  />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 3. Signature Wedding Experiences */}
        <SignatureExperiences
          onExploreCategory={handleExploreExperienceCategory}
          onOpenLiveExperience={handleOpenLiveExperience}
        />

        {/* 4. How It Works (4-Step Process) */}
        <HowItWorks />

        {/* 5. Pricing Section */}
        <section
          id="pricing"
          className="py-20 sm:py-28 bg-[#F7EFE2]/65 border-y border-[#C8A45D]/20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
                Transparent Craft Pricing
              </p>
              <h2
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F]"
              >
                Simple, Honest Packages
              </h2>
              <LotusDivider className="my-5" />
              <p className="text-sm sm:text-base text-[#6A534A]">
                Choose a single personalized invite or our Celebration Bundle to unify every event
                across your wedding festivities.
              </p>
            </div>

            <div className="mt-14 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
              {PRICING_TIERS.map((tier, idx) => (
                <PricingCard
                  key={tier.id}
                  tier={tier}
                  index={idx}
                  onOrderNow={handleOrderPackage}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 6. Live Invitation Experience */}
        <LiveInvitationExperience
          activeMode={liveDemoMode}
          onChangeMode={setLiveDemoMode}
          onOrderSample={(pkg) => {
            setOrderPrefill({ selectedPackage: pkg });
            scrollToSection('#contact');
          }}
        />

        {/* 7. Why Choose Madhura Invites (Editorial + About Us) */}
        <WhyChooseUs />

        {/* 8. Demonstration Testimonials */}
        <Testimonials />

        {/* 9. Frequently Asked Questions */}
        <FAQ />

        {/* 10. Contact & Order Section */}
        <ContactForm prefill={orderPrefill} />
      </main>

      <Footer />

      {/* Detailed Invitation Preview Modal */}
      <InvitationDetailModal
        design={selectedDesign}
        onClose={() => setSelectedDesign(null)}
        onCustomize={handleCustomizeDesign}
      />
    </div>
  );
}

export default App;
