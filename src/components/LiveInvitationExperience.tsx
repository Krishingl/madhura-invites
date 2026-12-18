import React from 'react';
import { DoorOpen, Volume2, Languages, Sparkles, CalendarCheck } from 'lucide-react';
import { LotusDivider } from './OrnamentalMotifs';
import { GateInviteStage, GATE_DEMO_PRESETS } from './GateInviteStage';

export type LiveDemoMode = 'traditional' | 'modern' | 'animated' | 'website';

interface LiveInvitationExperienceProps {
  activeMode: LiveDemoMode;
  onChangeMode: (mode: LiveDemoMode) => void;
  onOrderSample: (packageLabel: string) => void;
}

const MODE_META: Record<
  LiveDemoMode,
  {
    tabLabel: string;
    presetKey: keyof typeof GATE_DEMO_PRESETS;
    title: string;
    description: string;
    packageSuggestion: string;
  }
> = {
  website: {
    tabLabel: 'मराठी द्वार आमंत्रण (Marathi Gate)',
    presetKey: 'marathiRoyal',
    title: 'Shahi Marathi Gate-Opening Mini-Website',
    description:
      'Authentic Marathi lagna patrika with 3D carved palace doors ("द्वार उघडा"), classical wedding music, Mangalashtak timings, live countdown, and Google Maps link.',
    packageSuggestion: 'PREMIUM – ₹1,999',
  },
  traditional: {
    tabLabel: 'Royal Palace Gate',
    presetKey: 'udaipurPalace',
    title: 'Udaipur Palace Gate & Multi-Event Suite',
    description:
      'Ornate royal jharokha invitation that swings open on tap with soothing Indian classical music, live countdown, and Haldi-Vivah-Reception itinerary.',
    packageSuggestion: 'PREMIUM – ₹1,999',
  },
  modern: {
    tabLabel: 'Modern Pastel Gate',
    presetKey: 'modernPastel',
    title: 'Botanical Pastel Interactive Suite',
    description:
      'Soft blush & ivory floral aesthetic paired with smooth gate reveal, bilingual English/Marathi/Hindi switch, and instant WhatsApp RSVP.',
    packageSuggestion: 'CELEBRATION BUNDLE – ₹999',
  },
  animated: {
    tabLabel: 'Velvet Reception Gate',
    presetKey: 'grandReception',
    title: 'Grand Velvet Evening Gate Invitation',
    description:
      'Candlelit deep-maroon velvet palace doors opening into Sangeet & Reception schedules with background music and venue pin.',
    packageSuggestion: 'PREMIUM – ₹1,999',
  },
};

export const LiveInvitationExperience: React.FC<LiveInvitationExperienceProps> = ({
  activeMode,
  onChangeMode,
  onOrderSample,
}) => {
  const current = MODE_META[activeMode];
  const preset = GATE_DEMO_PRESETS[current.presetKey];

  return (
    <section
      id="live-experience"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#FFF9F0] via-[#F7EFE2]/60 to-[#FFF9F0]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Interactive Gate-Opening Mini-Website Studio
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F]"
          >
            Tap to Open the Palace Gates &amp; Hear the Music
          </h2>
          <LotusDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#6A534A]">
            Experience how your guests open your invitation on WhatsApp—complete with 3D swinging
            doors, soothing Indian wedding music, live countdowns, and Marathi / Hindi / English
            switching. All couple details below are demonstration samples.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 rounded-2xl bg-[#FFFFFF] border border-[#C8A45D]/35 p-3 shadow-sm">
          {(['website', 'traditional', 'modern', 'animated'] as LiveDemoMode[]).map((mode) => {
            const active = activeMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => onChangeMode(mode)}
                className={`rounded-full px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[#671F32] text-[#FFF9F0] shadow-md'
                    : 'bg-[#FFF9F0] text-[#35251F] hover:bg-[#EBCFD0]/45'
                }`}
              >
                {MODE_META[mode].tabLabel}
              </button>
            );
          })}
        </div>

        {/* Interactive Stage Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex justify-center">
            <GateInviteStage
              config={preset}
              onBookDesign={() => onOrderSample(current.packageSuggestion)}
            />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-[#FFFFFF] border border-[#C8A45D]/35 p-6 sm:p-8 shadow-sm">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#EBCFD0]/55 px-3.5 py-1 text-xs font-semibold text-[#671F32]">
                <Sparkles className="h-3.5 w-3.5" />
                Trending Mini-Website Invitation
              </div>

              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-4 text-2xl sm:text-3xl font-semibold text-[#35251F]"
              >
                {current.title}
              </h3>

              <p className="mt-3 text-sm sm:text-base text-[#6A534A] leading-relaxed">
                {current.description}
              </p>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-start gap-3 rounded-2xl bg-[#FFF9F0] p-3.5 border border-[#C8A45D]/25">
                  <DoorOpen className="h-4 w-4 text-[#671F32] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#35251F]">3D Royal Gate Reveal</p>
                    <p className="text-xs text-[#6A534A]">
                      Guests tap your family wax seal to swing open carved palace doors with
                      floating petals.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-[#FFF9F0] p-3.5 border border-[#C8A45D]/25">
                  <Volume2 className="h-4 w-4 text-[#671F32] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#35251F]">Built-In Wedding Music</p>
                    <p className="text-xs text-[#6A534A]">
                      Soothing Indian classical melody begins automatically on tap with a clean
                      mute/unmute toggle.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-[#FFF9F0] p-3.5 border border-[#C8A45D]/25">
                  <Languages className="h-4 w-4 text-[#671F32] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#35251F]">
                      Live मराठी / हिन्दी / English Switcher
                    </p>
                    <p className="text-xs text-[#6A534A]">
                      Tap the language pills inside the card to preview your invitation in Marathi,
                      Hindi, or English.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-2xl bg-[#FFF9F0] p-3.5 border border-[#C8A45D]/25">
                  <CalendarCheck className="h-4 w-4 text-[#671F32] mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold text-[#35251F]">
                      Live Countdown, Venue Map &amp; WhatsApp RSVP
                    </p>
                    <p className="text-xs text-[#6A534A]">
                      Every ceremony time, Google Maps direction pin, and guest RSVP sits in one
                      mobile-ready link.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onOrderSample(current.packageSuggestion)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#671F32] px-6 py-3 text-sm font-medium text-[#FFF9F0] hover:bg-[#4A0C16] transition-all cursor-pointer shadow-md"
                >
                  Order This Gate Invitation
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
