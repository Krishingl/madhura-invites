import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  RotateCcw,
  MapPin,
  Calendar,
  Heart,
  Smartphone,
  Monitor,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { brandLogos, invitationArtImages } from '../assets/artRegistry';
import { LotusDivider } from './OrnamentalMotifs';

export type LiveDemoMode = 'traditional' | 'modern' | 'animated' | 'website';

interface LiveInvitationExperienceProps {
  activeMode: LiveDemoMode;
  onChangeMode: (mode: LiveDemoMode) => void;
  onOrderSample: (packageLabel: string) => void;
}

const DEMO_SAMPLES: Record<
  LiveDemoMode,
  {
    tabLabel: string;
    badge: string;
    devanagari: string;
    couple: string;
    parentsNote: string;
    date: string;
    time: string;
    venue: string;
    city: string;
    theme: 'light' | 'dark';
    bgImage: string;
    events: { name: string; time: string; place: string }[];
  }
> = {
  traditional: {
    tabLabel: 'Traditional Royal',
    badge: 'Sample Demonstration • Royal Heritage',
    devanagari: '॥ श्री गणेशाय नमः ॥',
    couple: 'Aarav & Meera',
    parentsNote: 'With the blessings of Smt. Vasudha & Shri Rajesh Kulkarni',
    date: '14 February 2026',
    time: 'Muhurat at 11:32 AM',
    venue: 'Jagmandir Island Courtyard',
    city: 'Udaipur, Rajasthan',
    theme: 'light',
    bgImage: invitationArtImages['royal-wedding'],
    events: [
      { name: 'Haldi', time: '13 Feb • 10:00 AM', place: 'Courtyard Lawns' },
      { name: 'Shubh Vivah', time: '14 Feb • 11:32 AM', place: 'Main Mandap' },
      { name: 'Reception', time: '14 Feb • 7:30 PM', place: 'Darbar Pavilion' },
    ],
  },
  modern: {
    tabLabel: 'Modern Pastel',
    badge: 'Sample Demonstration • Minimal Botanical',
    devanagari: 'शुभ साखरपुडा',
    couple: 'Rohan & Ananya',
    parentsNote: 'Together with our families, we joyfully invite you',
    date: '08 March 2026',
    time: '5:30 PM Onwards',
    venue: 'The Taj West End Lawns',
    city: 'Bengaluru, Karnataka',
    theme: 'light',
    bgImage: invitationArtImages['modern-engagement'],
    events: [
      { name: 'Welcome Tea', time: '08 Mar • 5:30 PM', place: 'Botanical Deck' },
      { name: 'Ring Exchange', time: '08 Mar • 6:45 PM', place: 'Garden Arch' },
      { name: 'Dinner Soirée', time: '08 Mar • 8:00 PM', place: 'Glass Conservatory' },
    ],
  },
  animated: {
    tabLabel: 'Animated Video Preview',
    badge: 'Sample Demonstration • Motion Card',
    devanagari: 'शुभ विवाह निमंत्रण',
    couple: 'Siddharth & Tanvi',
    parentsNote: 'Join us for an evening of timeless music & sacred vows',
    date: '22 November 2026',
    time: '7:30 PM Ceremony',
    venue: 'Dhepe Wada Heritage Courtyard',
    city: 'Pune, Maharashtra',
    theme: 'dark',
    bgImage: invitationArtImages['reception-night'],
    events: [
      { name: 'Sangeet Night', time: '21 Nov • 7:00 PM', place: 'Chandelier Hall' },
      { name: 'Mangalashtak', time: '22 Nov • 12:15 PM', place: 'Wada Courtyard' },
      { name: 'Grand Feast', time: '22 Nov • 2:00 PM', place: 'Peshwa Dining' },
    ],
  },
  website: {
    tabLabel: 'Digital Wedding Site',
    badge: 'Sample Demonstration • Interactive Web Suite',
    devanagari: 'मेहंदी व विवाह सोहळा',
    couple: 'Kabir & Naina',
    parentsNote: 'Three days of color, folk melodies, and heartfelt blessings',
    date: '13 – 15 February 2026',
    time: '3-Day Celebration',
    venue: 'Chunda Bagh Heritage Estate',
    city: 'Udaipur, Rajasthan',
    theme: 'light',
    bgImage: invitationArtImages['mehendi-emerald'],
    events: [
      { name: 'Mehendi', time: '13 Feb • 3:00 PM', place: 'Emerald Bagh' },
      { name: 'Pheras', time: '14 Feb • 4:30 PM', place: 'Lotus Courtyard' },
      { name: 'Brunch', time: '15 Feb • 11:00 AM', place: 'Terrace Pool' },
    ],
  },
};

export const LiveInvitationExperience: React.FC<LiveInvitationExperienceProps> = ({
  activeMode,
  onChangeMode,
  onOrderSample,
}) => {
  const [replayKey, setReplayKey] = useState(0);
  const [layoutView, setLayoutView] = useState<'mobile' | 'desktop'>('mobile');
  const [selectedEventIdx, setSelectedEventIdx] = useState(0);
  const [rsvpSent, setRsvpSent] = useState(false);

  const sample = DEMO_SAMPLES[activeMode];
  const isDark = sample.theme === 'dark';

  const handleSwitchMode = (mode: LiveDemoMode) => {
    onChangeMode(mode);
    setSelectedEventIdx(0);
    setRsvpSent(false);
    setReplayKey((k) => k + 1);
  };

  return (
    <section
      id="live-experience"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FFF9F0] via-[#F7EFE2]/60 to-[#FFF9F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Interactive Live Preview Studio
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F]"
          >
            Experience an Invitation Before You Order
          </h2>
          <LotusDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#6A534A]">
            Switch between traditional, modern, animated, and wedding website layouts below. All
            names, dates, and venues shown are sample demonstrations.
          </p>
        </div>

        {/* Mode Tabs & Device Toggle */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 rounded-2xl bg-[#FFFFFF] border border-[#C8A45D]/35 p-3 shadow-sm">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {(Object.keys(DEMO_SAMPLES) as LiveDemoMode[]).map((mode) => {
              const active = activeMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => handleSwitchMode(mode)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#671F32] text-[#FFF9F0] shadow-sm'
                      : 'bg-[#FFF9F0] text-[#35251F] hover:bg-[#EBCFD0]/40'
                  }`}
                >
                  {DEMO_SAMPLES[mode].tabLabel}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-full bg-[#FFF9F0] border border-[#C8A45D]/40 p-1">
              <button
                type="button"
                onClick={() => setLayoutView('mobile')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  layoutView === 'mobile'
                    ? 'bg-[#35251F] text-[#FFF9F0]'
                    : 'text-[#6A534A] hover:text-[#35251F]'
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                Mobile
              </button>
              <button
                type="button"
                onClick={() => setLayoutView('desktop')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  layoutView === 'desktop'
                    ? 'bg-[#35251F] text-[#FFF9F0]'
                    : 'text-[#6A534A] hover:text-[#35251F]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" />
                Expanded
              </button>
            </div>

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#C8A45D] bg-[#FFF9F0] px-3.5 py-2 text-xs font-medium text-[#671F32] hover:bg-[#671F32] hover:text-[#FFF9F0] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Entrance
            </button>
          </div>
        </div>

        {/* Interactive Stage */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left/Center: Interactive Phone or Expanded Frame */}
          <div className="lg:col-span-7 flex justify-center">
            <motion.div
              layout
              className={`relative overflow-hidden transition-all duration-500 ${
                layoutView === 'mobile'
                  ? 'w-full max-w-[350px] rounded-[2.5rem] border-[8px] border-[#35251F] shadow-[0_24px_60px_rgba(53,37,31,0.24)]'
                  : 'w-full max-w-[600px] rounded-3xl border border-[#C8A45D]/60 shadow-[0_20px_50px_rgba(53,37,31,0.16)]'
              } bg-[#FFF9F0]`}
            >
              {/* Demonstration Watermark Pill */}
              <div className="absolute top-3 inset-x-0 z-20 flex justify-center pointer-events-none">
                <span className="rounded-full bg-[#35251F]/80 backdrop-blur-md px-3 py-1 text-[10px] font-medium tracking-wider uppercase text-[#E2C685]">
                  {sample.badge}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeMode}-${replayKey}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative min-h-[540px] flex flex-col justify-between p-6 pt-12 text-center ${
                    isDark ? 'bg-[#4A0C16]' : 'bg-[#FFF9F0]'
                  }`}
                >
                  <img
                    src={sample.bgImage}
                    alt={`${sample.couple} demonstration invitation`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  {/* Center Readability Veil */}
                  <div
                    className={`relative z-10 my-auto mx-auto w-[86%] rounded-3xl px-5 py-7 border ${
                      isDark
                        ? 'bg-[#350810]/72 border-[#C8A45D]/45 text-[#FFF9F0]'
                        : 'bg-[#FFF9F0]/86 border-[#C8A45D]/50 text-[#35251F]'
                    } backdrop-blur-[3px] shadow-lg`}
                  >
                    <motion.img
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15, duration: 0.5 }}
                      src={isDark ? brandLogos.primaryDark : brandLogos.crestIcon}
                      alt=""
                      aria-hidden="true"
                      className="mx-auto h-11 w-auto object-contain mb-2"
                    />

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.25 }}
                      style={{ fontFamily: 'var(--font-devanagari)' }}
                      className={`text-xs font-medium ${
                        isDark ? 'text-[#E2C685]' : 'text-[#671F32]'
                      }`}
                    >
                      {sample.devanagari}
                    </motion.p>

                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.32 }}
                      className={`mt-2 text-[11px] leading-snug ${
                        isDark ? 'text-[#EBCFD0]/90' : 'text-[#6A534A]'
                      }`}
                    >
                      {sample.parentsNote}
                    </motion.p>

                    <motion.h3
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.6 }}
                      style={{ fontFamily: 'var(--font-serif)' }}
                      className={`mt-3 text-3xl sm:text-4xl font-semibold ${
                        isDark ? 'text-[#FFF9F0]' : 'text-[#671F32]'
                      }`}
                    >
                      {sample.couple}
                    </motion.h3>

                    <div className="my-3 h-[1px] w-20 mx-auto bg-gradient-to-r from-transparent via-[#C8A45D] to-transparent" />

                    {/* Selected Event Highlight */}
                    <div className="space-y-1 text-xs">
                      <p className="inline-flex items-center justify-center gap-1.5 font-semibold">
                        <Calendar className="h-3.5 w-3.5 text-[#C8A45D]" />
                        {sample.events[selectedEventIdx].time}
                      </p>
                      <p className="flex items-center justify-center gap-1 text-[11px] opacity-85">
                        <MapPin className="h-3 w-3 text-[#C8A45D]" />
                        {sample.events[selectedEventIdx].place} • {sample.city}
                      </p>
                    </div>

                    {/* Interactive Event Switcher */}
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                      {sample.events.map((ev, idx) => (
                        <button
                          key={ev.name}
                          type="button"
                          onClick={() => setSelectedEventIdx(idx)}
                          className={`rounded-full px-2.5 py-1 text-[10px] font-medium transition-all cursor-pointer ${
                            selectedEventIdx === idx
                              ? 'bg-[#C8A45D] text-[#35251F]'
                              : isDark
                                ? 'bg-white/10 text-[#FFF9F0] hover:bg-white/20'
                                : 'bg-[#671F32]/10 text-[#671F32] hover:bg-[#671F32]/20'
                          }`}
                        >
                          {ev.name}
                        </button>
                      ))}
                    </div>

                    {/* Demo RSVP Button */}
                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={() => setRsvpSent(true)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-medium transition-all cursor-pointer ${
                          rsvpSent
                            ? 'bg-emerald-700 text-white'
                            : isDark
                              ? 'bg-[#FFF9F0] text-[#671F32]'
                              : 'bg-[#671F32] text-[#FFF9F0]'
                        }`}
                      >
                        {rsvpSent ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> Demo RSVP Recorded
                          </>
                        ) : (
                          <>
                            <Heart className="h-3 w-3" /> Confirm Demo RSVP
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right: Live Experience Explanation & Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#C8A45D]/35 p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EBCFD0]/55 px-3.5 py-1 text-xs font-semibold text-[#671F32]">
                <Sparkles className="h-3.5 w-3.5" />
                Demonstration Interactive Preview
              </div>

              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-4 text-2xl sm:text-3xl font-semibold text-[#35251F]"
              >
                {sample.tabLabel} Experience
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#6A534A] leading-relaxed">
                Every invitation is thoughtfully balanced for mobile guests—zero pinch-to-zoom,
                instant Google Maps venue links, and harmonious Hindi, Marathi, or English
                typography.
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-start gap-3 rounded-2xl bg-[#FFF9F0] p-3.5 border border-[#C8A45D]/25">
                  <Play className="h-4 w-4 text-[#671F32] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#35251F]">Tap Event Pills in the Preview</p>
                    <p className="text-xs text-[#6A534A]">
                      Switch between Haldi, Pheras, and Reception timings live inside the card.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-[#FFF9F0] p-3.5 border border-[#C8A45D]/25">
                  <Smartphone className="h-4 w-4 text-[#671F32] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#35251F]">Mobile &amp; Expanded Views</p>
                    <p className="text-xs text-[#6A534A]">
                      Preview how your family members experience the invitation on WhatsApp mobile
                      screens.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOrderSample(
                      activeMode === 'animated' || activeMode === 'website'
                        ? 'PREMIUM – ₹1,999'
                        : 'CELEBRATION BUNDLE – ₹999'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#671F32] px-6 py-3 text-sm font-medium text-[#FFF9F0] hover:bg-[#4A0C16] transition-all cursor-pointer shadow-md"
                >
                  Book This Experience
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
