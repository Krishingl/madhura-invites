import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Volume2,
  VolumeX,
  RotateCcw,
  MapPin,
  Calendar,
  Heart,
  CheckCircle2,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { brandLogos, invitationArtImages } from '../assets/artRegistry';
import { weddingMelody } from '../utils/weddingAudio';

export type InviteLanguage = 'marathi' | 'hindi' | 'english';

export interface GateInviteConfig {
  id: string;
  badge: string;
  defaultLang: InviteLanguage;
  bgImage: string;
  isDarkTheme?: boolean;
  targetDateIso: string;
  copy: Record<
    InviteLanguage,
    {
      gateSubtitle: string;
      openButton: string;
      invocation: string;
      blessings: string;
      couple: string;
      occasion: string;
      dateText: string;
      venueName: string;
      venueCity: string;
      rsvpText: string;
      events: { title: string; time: string; spot: string }[];
    }
  >;
}

interface GateInviteStageProps {
  config: GateInviteConfig;
  compact?: boolean;
  autoCloseAudioOnUnmount?: boolean;
  onBookDesign?: () => void;
}

export const GateInviteStage: React.FC<GateInviteStageProps> = ({
  config,
  compact = false,
  autoCloseAudioOnUnmount = true,
  onBookDesign,
}) => {
  const [gatesOpen, setGatesOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [lang, setLang] = useState<InviteLanguage>(config.defaultLang);
  const [rsvpDone, setRsvpDone] = useState(false);
  const [countdown, setCountdown] = useState({ days: 42, hours: 11, mins: 24, secs: 18 });

  // Reset gates when switching template config
  useEffect(() => {
    setGatesOpen(false);
    setLang(config.defaultLang);
    setRsvpDone(false);
    weddingMelody.stop();
    setMusicOn(false);
  }, [config.id, config.defaultLang]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (autoCloseAudioOnUnmount) {
        weddingMelody.stop();
      }
    };
  }, [autoCloseAudioOnUnmount]);

  // Live countdown ticker
  useEffect(() => {
    const updateTimer = () => {
      const target = new Date(config.targetDateIso).getTime();
      const now = Date.now();
      const diff = Math.max(0, target - now);
      if (diff === 0) {
        setCountdown({ days: 0, hours: 0, mins: 0, secs: 0 });
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      setCountdown({ days, hours, mins, secs });
    };
    updateTimer();
    const id = window.setInterval(updateTimer, 1000);
    return () => window.clearInterval(id);
  }, [config.targetDateIso]);

  const handleOpenGates = () => {
    setGatesOpen(true);
    const started = weddingMelody.start();
    setMusicOn(started);
  };

  const handleCloseReplay = () => {
    setGatesOpen(false);
    weddingMelody.stop();
    setMusicOn(false);
  };

  const toggleMusic = () => {
    if (musicOn) {
      weddingMelody.stop();
      setMusicOn(false);
    } else {
      const started = weddingMelody.start();
      setMusicOn(started);
    }
  };

  const content = config.copy[lang];
  const isDark = Boolean(config.isDarkTheme);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[2.2rem] border-[7px] border-[#35251F] bg-[#2B0B12] shadow-[0_24px_65px_rgba(53,37,31,0.3)] ${
        compact ? 'h-[470px] max-w-[300px]' : 'h-[580px] sm:h-[610px] max-w-[355px]'
      } mx-auto select-none`}
    >
      {/* Top Speaker Notch */}
      <div
        className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 z-40 h-1.5 w-16 rounded-full bg-[#35251F]/80"
        aria-hidden="true"
      />

      {/* Top Controls inside Phone (Music & Replay) */}
      <div className="absolute top-4 inset-x-3 z-30 flex items-center justify-between gap-2 pointer-events-none">
        <span className="pointer-events-auto rounded-full bg-[#35251F]/80 backdrop-blur-md border border-[#C8A45D]/40 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#E2C685]">
          {config.badge}
        </span>

        <div className="pointer-events-auto flex items-center gap-1.5">
          {gatesOpen && (
            <button
              type="button"
              onClick={handleCloseReplay}
              title="Close & Replay Gates"
              aria-label="Close and replay gate animation"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#35251F]/85 border border-[#C8A45D]/50 text-[#FFF9F0] hover:bg-[#671F32] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={toggleMusic}
            title={musicOn ? 'Mute Background Music' : 'Play Wedding Music'}
            aria-label={musicOn ? 'Mute background music' : 'Play wedding background music'}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              musicOn
                ? 'bg-[#C8A45D] border-[#FFF9F0]/60 text-[#35251F]'
                : 'bg-[#35251F]/85 border-[#C8A45D]/50 text-[#FFF9F0]'
            }`}
          >
            {musicOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* INNER MINI-WEBSITE (REVEALED BEHIND THE GATES) */}
      <div
        className={`relative h-full w-full overflow-y-auto pt-12 pb-6 px-4 text-center ${
          isDark ? 'bg-[#3D0914] text-[#FFF9F0]' : 'bg-[#FFF9F0] text-[#35251F]'
        }`}
      >
        {/* Background Artwork */}
        <img
          src={config.bgImage}
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed-background absolute inset-0 h-full w-full object-cover opacity-90"
        />

        {/* Floating Celebration Petals when Gates Open */}
        <AnimatePresence>
          {gatesOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none absolute inset-0 overflow-hidden z-10"
              aria-hidden="true"
            >
              {[12, 28, 48, 66, 84].map((leftPct, i) => (
                <motion.span
                  key={leftPct}
                  initial={{ y: -20, x: 0, opacity: 0.85, rotate: 0 }}
                  animate={{
                    y: 560,
                    x: i % 2 === 0 ? 18 : -18,
                    opacity: [0.85, 0.9, 0],
                    rotate: i % 2 === 0 ? 180 : -180,
                  }}
                  transition={{
                    duration: 5.5 + i * 0.7,
                    delay: i * 0.35,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  style={{ left: `${leftPct}%` }}
                  className="absolute top-0 h-2.5 w-2 rounded-full bg-[#EBCFD0] border border-[#C8A45D]/50"
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scrollable Content Card */}
        <motion.div
          animate={{
            scale: gatesOpen ? 1 : 0.94,
            opacity: gatesOpen ? 1 : 0.4,
          }}
          transition={{ duration: 0.7, delay: gatesOpen ? 0.25 : 0 }}
          className={`relative z-10 mx-auto rounded-3xl px-4 py-5 border backdrop-blur-[3px] shadow-xl ${
            isDark
              ? 'bg-[#310710]/82 border-[#C8A45D]/45 text-[#FFF9F0]'
              : 'bg-[#FFF9F0]/90 border-[#C8A45D]/55 text-[#35251F]'
          }`}
        >
          {/* Language Switcher inside Mini-Website */}
          <div className="mb-3 flex items-center justify-center gap-1">
            {(
              [
                { id: 'marathi', label: 'मराठी' },
                { id: 'hindi', label: 'हिन्दी' },
                { id: 'english', label: 'English' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium transition-all cursor-pointer ${
                  lang === opt.id
                    ? 'bg-[#671F32] text-[#FFF9F0] border border-[#C8A45D]/60'
                    : isDark
                      ? 'bg-white/10 text-[#FFF9F0]/80 hover:bg-white/20'
                      : 'bg-[#671F32]/10 text-[#671F32] hover:bg-[#671F32]/20'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <img
            src={isDark ? brandLogos.primaryDark : brandLogos.crestIcon}
            alt="Madhura Crest"
            className="mx-auto h-9 w-auto object-contain mb-1.5"
          />

          <p
            style={{ fontFamily: 'var(--font-devanagari)' }}
            className={`text-[11px] font-semibold ${isDark ? 'text-[#E2C685]' : 'text-[#671F32]'}`}
          >
            {content.invocation}
          </p>

          <p className={`mt-1 text-[10px] leading-snug ${isDark ? 'text-[#EBCFD0]/90' : 'text-[#6A534A]'}`}>
            {content.blessings}
          </p>

          <p
            className={`mt-2 text-[9px] uppercase tracking-[0.2em] font-semibold ${
              isDark ? 'text-[#E2C685]' : 'text-[#9E7B36]'
            }`}
          >
            {content.occasion}
          </p>

          <h4
            style={{
              fontFamily: lang === 'english' ? 'var(--font-serif)' : 'var(--font-devanagari)',
            }}
            className={`mt-1.5 text-xl sm:text-2xl font-bold leading-snug ${
              isDark ? 'text-[#FFF9F0]' : 'text-[#671F32]'
            }`}
          >
            {content.couple}
          </h4>

          <div className="my-2.5 h-[1px] w-20 mx-auto bg-gradient-to-r from-transparent via-[#C8A45D] to-transparent" />

          <p className="inline-flex items-center justify-center gap-1 text-[11px] font-semibold">
            <Calendar className="h-3 w-3 text-[#C8A45D]" />
            {content.dateText}
          </p>

          {/* Live Countdown Strip */}
          <div className="mt-3 grid grid-cols-4 gap-1.5">
            {[
              { val: countdown.days, lbl: lang === 'marathi' ? 'दिवस' : 'Days' },
              { val: countdown.hours, lbl: lang === 'marathi' ? 'तास' : 'Hrs' },
              { val: countdown.mins, lbl: lang === 'marathi' ? 'मि.' : 'Min' },
              { val: countdown.secs, lbl: lang === 'marathi' ? 'से.' : 'Sec' },
            ].map((unit) => (
              <div
                key={unit.lbl}
                className={`rounded-xl py-1.5 px-1 border ${
                  isDark
                    ? 'bg-white/10 border-[#C8A45D]/30'
                    : 'bg-[#FFFFFF] border-[#C8A45D]/35'
                }`}
              >
                <span className="block text-sm font-bold leading-none">
                  {String(unit.val).padStart(2, '0')}
                </span>
                <span className="block text-[8px] uppercase tracking-wider opacity-75 mt-0.5">
                  {unit.lbl}
                </span>
              </div>
            ))}
          </div>

          {/* Multi-Function Schedule inside Mini-Site */}
          <div className="mt-3.5 space-y-1.5 text-left">
            {content.events.map((ev) => (
              <div
                key={ev.title}
                className={`rounded-xl px-3 py-2 border text-[10px] flex items-center justify-between gap-2 ${
                  isDark
                    ? 'bg-white/8 border-[#C8A45D]/25'
                    : 'bg-[#FFFFFF]/90 border-[#C8A45D]/30'
                }`}
              >
                <div>
                  <p className="font-semibold">{ev.title}</p>
                  <p className="opacity-75 text-[9px]">{ev.spot}</p>
                </div>
                <span className="shrink-0 font-medium text-[#C8A45D]">{ev.time}</span>
              </div>
            ))}
          </div>

          {/* Venue + Map Pin */}
          <div className="mt-3 rounded-xl px-3 py-2 border border-[#C8A45D]/30 text-[10px]">
            <p className="font-semibold flex items-center justify-center gap-1">
              <MapPin className="h-3 w-3 text-[#C8A45D]" />
              {content.venueName}
            </p>
            <p className="opacity-75 text-[9px]">{content.venueCity}</p>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(`${content.venueName} ${content.venueCity}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1 text-[9px] font-semibold underline decoration-[#C8A45D] underline-offset-2"
            >
              Google Maps <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>

          {/* Interactive RSVP + Order Link */}
          <div className="mt-3.5 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setRsvpDone(true)}
              className={`w-full inline-flex items-center justify-center gap-1.5 rounded-full py-2 text-[11px] font-semibold transition-all cursor-pointer ${
                rsvpDone
                  ? 'bg-emerald-700 text-white'
                  : isDark
                    ? 'bg-[#C8A45D] text-[#35251F]'
                    : 'bg-[#671F32] text-[#FFF9F0]'
              }`}
            >
              {rsvpDone ? (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" /> RSVP Confirmed!
                </>
              ) : (
                <>
                  <Heart className="h-3 w-3" /> {content.rsvpText}
                </>
              )}
            </button>

            {onBookDesign && (
              <button
                type="button"
                onClick={onBookDesign}
                className="w-full inline-flex items-center justify-center gap-1 rounded-full border border-[#C8A45D]/60 py-1.5 text-[10px] font-medium hover:bg-[#C8A45D]/15 cursor-pointer"
              >
                <Sparkles className="h-3 w-3 text-[#C8A45D]" />
                Customize This Gate Invite
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* 3D ROYAL PALACE GATES OVERLAY */}
      <div
        className={`absolute inset-0 z-20 flex ${gatesOpen ? 'pointer-events-none' : 'pointer-events-auto'}`}
        style={{ perspective: '1400px' }}
      >
        {/* Top Toran Arch Header over Gates */}
        <motion.div
          animate={{ opacity: gatesOpen ? 0 : 1, y: gatesOpen ? -24 : 0 }}
          transition={{ duration: 0.6 }}
          className="pointer-events-none absolute top-11 inset-x-0 z-30 flex flex-col items-center px-4 text-center"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#E2C685] font-semibold">
            {content.gateSubtitle}
          </span>
          <h4
            style={{
              fontFamily: lang === 'english' ? 'var(--font-serif)' : 'var(--font-devanagari)',
            }}
            className="mt-1 text-lg sm:text-xl font-semibold text-[#FFF9F0] drop-shadow"
          >
            {content.couple}
          </h4>
        </motion.div>

        {/* Left Carved Palace Gate */}
        <motion.div
          animate={{
            rotateY: gatesOpen ? -108 : 0,
            opacity: gatesOpen ? 0.15 : 1,
          }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
          className="relative h-full w-1/2 bg-gradient-to-br from-[#671F32] via-[#4A0C16] to-[#34070F] border-r border-[#C8A45D]/70 shadow-2xl flex items-center justify-end pr-2"
        >
          {/* Ornamental Gate Panel */}
          <div className="absolute inset-3 right-2 rounded-l-2xl border border-[#C8A45D]/45 pointer-events-none">
            <div className="absolute inset-2 rounded-l-xl border border-dashed border-[#C8A45D]/30" />
          </div>
          {/* Brass Ring Knocker Left */}
          <div className="relative z-10 flex flex-col items-center mr-1">
            <span className="h-3 w-3 rounded-full bg-[#C8A45D] shadow" />
            <span className="-mt-0.5 h-6 w-6 rounded-full border-[2.5px] border-[#E2C685] shadow-md" />
          </div>
        </motion.div>

        {/* Right Carved Palace Gate */}
        <motion.div
          animate={{
            rotateY: gatesOpen ? 108 : 0,
            opacity: gatesOpen ? 0.15 : 1,
          }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
          className="relative h-full w-1/2 bg-gradient-to-bl from-[#671F32] via-[#4A0C16] to-[#34070F] border-l border-[#C8A45D]/70 shadow-2xl flex items-center justify-start pl-2"
        >
          {/* Ornamental Gate Panel */}
          <div className="absolute inset-3 left-2 rounded-r-2xl border border-[#C8A45D]/45 pointer-events-none">
            <div className="absolute inset-2 rounded-r-xl border border-dashed border-[#C8A45D]/30" />
          </div>
          {/* Brass Ring Knocker Right */}
          <div className="relative z-10 flex flex-col items-center ml-1">
            <span className="h-3 w-3 rounded-full bg-[#C8A45D] shadow" />
            <span className="-mt-0.5 h-6 w-6 rounded-full border-[2.5px] border-[#E2C685] shadow-md" />
          </div>
        </motion.div>

        {/* Center Wax Seal + Tap to Open Gates Button */}
        <AnimatePresence>
          {!gatesOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{ duration: 0.35 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none"
            >
              <button
                type="button"
                onClick={handleOpenGates}
                className="pointer-events-auto group flex flex-col items-center gap-3 cursor-pointer focus:outline-none"
              >
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  <div className="absolute -inset-3 rounded-full bg-[#C8A45D]/30 blur-lg group-hover:bg-[#C8A45D]/50 transition-all" />
                  <img
                    src={brandLogos.waxSeal}
                    alt="Tap to Open Invitation Gates"
                    className="relative h-20 w-20 object-contain drop-shadow-[0_10px_22px_rgba(0,0,0,0.45)]"
                  />
                </motion.div>

                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF9F0] border border-[#C8A45D] px-5 py-2 text-xs font-semibold text-[#671F32] shadow-[0_10px_26px_rgba(0,0,0,0.35)] group-hover:bg-[#E2C685] group-hover:text-[#35251F] transition-all">
                  <Volume2 className="h-3.5 w-3.5" />
                  {content.openButton}
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export const GATE_DEMO_PRESETS: Record<'marathiRoyal' | 'udaipurPalace' | 'modernPastel' | 'grandReception', GateInviteConfig> = {
  marathiRoyal: {
    id: 'marathi-royal-gate',
    badge: 'Marathi Gate + Music',
    defaultLang: 'marathi',
    bgImage: invitationArtImages['royal-wedding'],
    isDarkTheme: false,
    targetDateIso: '2026-12-28T12:15:00+05:30',
    copy: {
      marathi: {
        gateSubtitle: 'शाही मराठी लग्नपत्रिका',
        openButton: 'द्वार उघडा (संगीत सुरू)',
        invocation: '॥ श्री गणेशाय नमः ॥',
        blessings: 'सप्रेम नमस्कार, कुलकर्णी व देशमुख परिवारातर्फे हार्दिक निमंत्रण',
        couple: 'चि. आदित्य व चि. सौ. कां. सई',
        occasion: 'शुभमंगल व लग्न सोहळा',
        dateText: 'रविवार, २८ डिसेंबर २०२६ • दुपारी १२:१५ वा.',
        venueName: 'ढेपे वाडा, गिरीवन',
        venueCity: 'पुणे, महाराष्ट्र',
        rsvpText: 'उपस्थिती कळवा (Demo RSVP)',
        events: [
          { title: 'हळद समारंभ', time: '२७ डिसें • स. १०:३०', spot: 'वाडा अंगण' },
          { title: 'मंगलाष्टक व लग्न', time: '२८ डिसें • दु. १२:१५', spot: 'मुख्य मंडप' },
          { title: 'स्वागत समारंभ', time: '२८ डिसें • सायं. ७:००', spot: 'दरबार लॉन्स' },
        ],
      },
      hindi: {
        gateSubtitle: 'शाही मराठी व हिन्दी निमंत्रण',
        openButton: 'द्वार खोलें (संगीत सहित)',
        invocation: '॥ श्री गणेशाय नमः ॥',
        blessings: 'कुलकर्णी एवं देशमुख परिवार की ओर से सस्नेह आमंत्रण',
        couple: 'चि. आदित्य एवं सौ. कां. सई',
        occasion: 'शुभ विवाह समारोह',
        dateText: '२८ दिसंबर २०२६ • दोपहर १२:१५ बजे',
        venueName: 'ढेपे वाडा हेरिटेज',
        venueCity: 'पुणे, महाराष्ट्र',
        rsvpText: 'उपस्थिति दर्ज करें (Demo)',
        events: [
          { title: 'हल्दी समारोह', time: '२७ दिसं • प्रातः १०:३०', spot: 'आंगन लॉन' },
          { title: 'शुभ विवाह', time: '२८ दिसं • दोप. १२:१५', spot: 'मुख्य मंडप' },
          { title: 'प्रीतिभोज', time: '२८ दिसं • सायं ७:००', spot: 'दरबार हॉल' },
        ],
      },
      english: {
        gateSubtitle: 'Marathi Heritage Gate Invite',
        openButton: 'Tap to Open Gates',
        invocation: '॥ Shree Ganeshaya Namah ॥',
        blessings: 'Together with Kulkarni & Deshmukh families',
        couple: 'Aditya & Sai',
        occasion: 'Shubh Mangal Lagna Sohala',
        dateText: 'Sunday, 28 Dec 2026 • 12:15 PM',
        venueName: 'Dhepe Wada Heritage Estate',
        venueCity: 'Pune, Maharashtra',
        rsvpText: 'Confirm Demo RSVP',
        events: [
          { title: 'Halad Ceremony', time: '27 Dec • 10:30 AM', spot: 'Wada Courtyard' },
          { title: 'Mangalashtak', time: '28 Dec • 12:15 PM', spot: 'Main Mandap' },
          { title: 'Reception Dinner', time: '28 Dec • 7:00 PM', spot: 'Darbar Lawns' },
        ],
      },
    },
  },
  udaipurPalace: {
    id: 'udaipur-palace-gate',
    badge: 'Royal Palace Gate + Music',
    defaultLang: 'english',
    bgImage: invitationArtImages['royal-wedding'],
    isDarkTheme: false,
    targetDateIso: '2027-02-14T11:32:00+05:30',
    copy: {
      marathi: {
        gateSubtitle: 'उदयपूर राजेशाही आमंत्रण',
        openButton: 'द्वार उघडा (संगीत सुरू)',
        invocation: '॥ श्री गणेशाय नमः ॥',
        blessings: 'स्नेही परिवारांच्या शुभ आशीर्वादाने',
        couple: 'चि. आरव व चि. सौ. कां. मीरा',
        occasion: 'शुभ विवाह सोहळा',
        dateText: '१४ फेब्रुवारी २०२७ • स. ११:३२ वा.',
        venueName: 'जगमंदिर पॅलेस कोर्टयार्ड',
        venueCity: 'उदयपूर, राजस्थान',
        rsvpText: 'उपस्थिती कळवा (Demo RSVP)',
        events: [
          { title: 'हळद व फुलांची होळी', time: '१३ फेब्रु • स. १०:००', spot: 'लेक लॉन्स' },
          { title: 'शुभ विवाह', time: '१४ फेब्रु • स. ११:३२', spot: 'मेन मंडप' },
          { title: 'शाही स्वागत', time: '१४ फेब्रु • सायं. ७:३०', spot: 'दरबार हॉल' },
        ],
      },
      hindi: {
        gateSubtitle: 'राजवाड़ी पैलेस द्वार निमंत्रण',
        openButton: 'द्वार खोलें (संगीत सहित)',
        invocation: '॥ श्री गणेशाय नमः ॥',
        blessings: 'परिवार के स्नेह और आशीर्वाद के साथ',
        couple: 'आरव एवं मीरा',
        occasion: 'शुभ विवाह समारोह',
        dateText: '१४ फरवरी २०२७ • प्रातः ११:३२ बजे',
        venueName: 'जगमंदिर आइलैंड कोर्टयार्ड',
        venueCity: 'उदयपुर, राजस्थान',
        rsvpText: 'उपस्थिति दर्ज करें (Demo)',
        events: [
          { title: 'हल्दी उत्सव', time: '१३ फ़र. • १०:०० AM', spot: 'लेक लॉन' },
          { title: 'शुभ विवाह', time: '१४ फ़र. • ११:३२ AM', spot: 'मुख्य मंडप' },
          { title: 'भव्य स्वागत', time: '१४ फ़र. • ७:३० PM', spot: 'दरबार मंडप' },
        ],
      },
      english: {
        gateSubtitle: 'Royal Palace Gate Invite',
        openButton: 'Tap to Open Gates',
        invocation: '॥ Shree Ganeshaya Namah ॥',
        blessings: 'With the blessings of our beloved families',
        couple: 'Aarav & Meera',
        occasion: 'Shubh Vivah Ceremony',
        dateText: '14 February 2027 • 11:32 AM',
        venueName: 'Jagmandir Island Courtyard',
        venueCity: 'Udaipur, Rajasthan',
        rsvpText: 'Confirm Demo RSVP',
        events: [
          { title: 'Haldi Morning', time: '13 Feb • 10:00 AM', spot: 'Courtyard Lawns' },
          { title: 'Shubh Vivah', time: '14 Feb • 11:32 AM', spot: 'Main Mandap' },
          { title: 'Reception', time: '14 Feb • 7:30 PM', spot: 'Darbar Pavilion' },
        ],
      },
    },
  },
  modernPastel: {
    id: 'modern-pastel-gate',
    badge: 'Modern Botanical + Music',
    defaultLang: 'english',
    bgImage: invitationArtImages['modern-engagement'],
    isDarkTheme: false,
    targetDateIso: '2027-03-08T17:30:00+05:30',
    copy: {
      marathi: {
        gateSubtitle: 'मॉडर्न साखरपुडा आमंत्रण',
        openButton: 'द्वार उघडा (संगीत सुरू)',
        invocation: '॥ श्री गणेशाय नमः ॥',
        blessings: 'दोन्ही परिवारांतर्फे स्नेहपूर्वक निमंत्रण',
        couple: 'रोहन आणि अनन्या',
        occasion: 'शुभ साखरपुडा व स्नेहभोजन',
        dateText: '८ मार्च २०२७ • सायं. ५:३० वा.',
        venueName: 'द ताज वेस्ट एंड लॉन्स',
        venueCity: 'बेंगळुरू',
        rsvpText: 'उपस्थिती कळवा (Demo RSVP)',
        events: [
          { title: 'स्वागत चहापान', time: '०८ मार्च • ५:३० PM', spot: 'बोटॅनिकल डेक' },
          { title: 'अंगठी समारंभ', time: '०८ मार्च • ६:४५ PM', spot: 'गार्डन आर्च' },
          { title: 'स्नेहभोजन', time: '०८ मार्च • ८:०० PM', spot: 'ग्लास हॉल' },
        ],
      },
      hindi: {
        gateSubtitle: 'मॉडर्न सगाई निमंत्रण',
        openButton: 'द्वार खोलें (संगीत सहित)',
        invocation: 'शुभ सगाई समारोह',
        blessings: 'परिवार की ओर से सस्नेह आमंत्रण',
        couple: 'रोहन एवं अनन्या',
        occasion: 'सगाई एवं रात्रि भोज',
        dateText: '८ मार्च २०२७ • सायं ५:३० बजे',
        venueName: 'द ताज वेस्ट एंड लॉन्स',
        venueCity: 'बेंगलुरु',
        rsvpText: 'उपस्थिति दर्ज करें (Demo)',
        events: [
          { title: 'स्वागत चाय', time: '०८ मार्च • ५:३० PM', spot: 'बोटैनिकल डेक' },
          { title: 'रिंग सेरेमनी', time: '०८ मार्च • ६:४५ PM', spot: 'गार्डन आर्च' },
          { title: 'डिनर सोइरी', time: '०८ मार्च • ८:०० PM', spot: 'ग्लास हॉल' },
        ],
      },
      english: {
        gateSubtitle: 'Pastel Botanical Gate Invite',
        openButton: 'Tap to Open Gates',
        invocation: 'With Joy & Warmth',
        blessings: 'Together with our families, we invite you to celebrate',
        couple: 'Rohan & Ananya',
        occasion: 'Ring Ceremony & High Tea',
        dateText: '08 March 2027 • 5:30 PM',
        venueName: 'The Taj West End Lawns',
        venueCity: 'Bengaluru, Karnataka',
        rsvpText: 'Confirm Demo RSVP',
        events: [
          { title: 'Welcome Tea', time: '08 Mar • 5:30 PM', spot: 'Botanical Deck' },
          { title: 'Ring Exchange', time: '08 Mar • 6:45 PM', spot: 'Garden Arch' },
          { title: 'Dinner Soirée', time: '08 Mar • 8:00 PM', spot: 'Conservatory' },
        ],
      },
    },
  },
  grandReception: {
    id: 'grand-reception-gate',
    badge: 'Velvet Evening + Music',
    defaultLang: 'english',
    bgImage: invitationArtImages['reception-night'],
    isDarkTheme: true,
    targetDateIso: '2027-01-22T19:30:00+05:30',
    copy: {
      marathi: {
        gateSubtitle: 'शाही स्वागत समारंभ',
        openButton: 'द्वार उघडा (संगीत सुरू)',
        invocation: '॥ श्री गणेशाय नमः ॥',
        blessings: 'सप्रेम नमस्कार, नवदाम्पत्यास शुभाशीर्वाद देण्यासाठी पधारण्याचे आग्रहाचे निमंत्रण',
        couple: 'सिद्धार्थ व तन्वी',
        occasion: 'भव्य स्वागत समारंभ',
        dateText: '२२ जानेवारी २०२७ • सायं. ७:३० वा.',
        venueName: 'द लीला पॅलेस बॉलरूम',
        venueCity: 'मुंबई, महाराष्ट्र',
        rsvpText: 'उपस्थिती कळवा (Demo RSVP)',
        events: [
          { title: 'संगीत संध्या', time: '२१ जाने • ७:०० PM', spot: 'झूमर हॉल' },
          { title: 'मुहूर्त व सप्तपदी', time: '२२ जाने • १२:१५ PM', spot: 'हेरिटेज वाडा' },
          { title: 'शाही रिसेप्शन', time: '२२ जाने • ७:३० PM', spot: 'बॉलरूम' },
        ],
      },
      hindi: {
        gateSubtitle: 'शाही रिसेप्शन द्वार निमंत्रण',
        openButton: 'द्वार खोलें (संगीत सहित)',
        invocation: '॥ शुभ स्वागत समारोह ॥',
        blessings: 'नवदम्पति को शुभाशीष प्रदान करने हेतु सादर आमंत्रण',
        couple: 'सिद्धार्थ एवं तन्वी',
        occasion: 'भव्य रिसेप्शन एवं संगीत',
        dateText: '२२ जनवरी २०२७ • सायं ७:३० बजे',
        venueName: 'द लीला पैलेस बॉलरूम',
        venueCity: 'नई दिल्ली / मुंबई',
        rsvpText: 'उपस्थिति दर्ज करें (Demo)',
        events: [
          { title: 'संगीत नाइट', time: '२१ जन. • ७:०० PM', spot: 'चैंडलियर हॉल' },
          { title: 'शुभ विवाह', time: '२२ जन. • १२:१५ PM', spot: 'मुख्य मंडप' },
          { title: 'ग्रैंड रिसेप्शन', time: '२२ जन. • ७:३० PM', spot: 'पैलैस बॉलरूम' },
        ],
      },
      english: {
        gateSubtitle: 'Royal Velvet Gate Invite',
        openButton: 'Tap to Open Gates',
        invocation: 'An Evening of Elegance',
        blessings: 'Join us for music, candlelight, and heartfelt blessings',
        couple: 'Siddharth & Tanvi',
        occasion: 'Grand Wedding Reception',
        dateText: '22 January 2027 • 7:30 PM',
        venueName: 'The Leela Palace Ballroom',
        venueCity: 'Mumbai, Maharashtra',
        rsvpText: 'Confirm Demo RSVP',
        events: [
          { title: 'Sangeet Night', time: '21 Jan • 7:00 PM', spot: 'Chandelier Hall' },
          { title: 'Mangalashtak', time: '22 Jan • 12:15 PM', spot: 'Wada Courtyard' },
          { title: 'Grand Reception', time: '22 Jan • 7:30 PM', spot: 'Palace Ballroom' },
        ],
      },
    },
  },
};
