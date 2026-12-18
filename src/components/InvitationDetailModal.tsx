import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Clock, Globe, Sparkles, ArrowRight, DoorOpen, Eye } from 'lucide-react';
import type { InvitationDesign } from '../data/invitations';
import { InvitationArtwork } from './InvitationArtwork';
import { brandLogos } from '../assets/artRegistry';
import { GateInviteStage, GATE_DEMO_PRESETS } from './GateInviteStage';
import { weddingMelody } from '../utils/weddingAudio';

interface InvitationDetailModalProps {
  design: InvitationDesign | null;
  onClose: () => void;
  onCustomize: (design: InvitationDesign) => void;
}

export const InvitationDetailModal: React.FC<InvitationDetailModalProps> = ({
  design,
  onClose,
  onCustomize,
}) => {
  const [previewMode, setPreviewMode] = useState<'gate' | 'card'>('gate');

  useEffect(() => {
    if (!design) {
      weddingMelody.stop();
      return;
    }
    setPreviewMode(design.gatePresetKey ? 'gate' : 'card');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        weddingMelody.stop();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [design, onClose]);

  const handleClose = () => {
    weddingMelody.stop();
    onClose();
  };

  const gateConfig =
    design?.gatePresetKey
      ? GATE_DEMO_PRESETS[design.gatePresetKey]
      : design?.isMarathi
        ? GATE_DEMO_PRESETS.marathiRoyal
        : GATE_DEMO_PRESETS.udaipurPalace;

  return (
    <AnimatePresence>
      {design && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#35251F]/65 backdrop-blur-sm"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-design-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#FFF9F0] border border-[#C8A45D]/50 shadow-[0_28px_70px_rgba(20,10,12,0.35)]"
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close invitation preview"
              className="sticky top-4 float-right mr-4 mt-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF]/90 border border-[#C8A45D]/50 text-[#35251F] hover:bg-[#671F32] hover:text-[#FFF9F0] transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 p-6 sm:p-8">
              {/* Left: Interactive Gate + Music Preview OR Stationery Card */}
              <div className="md:col-span-5 flex flex-col items-center">
                <div className="mb-4 inline-flex rounded-full bg-[#FFFFFF] border border-[#C8A45D]/40 p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setPreviewMode('gate')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      previewMode === 'gate'
                        ? 'bg-[#671F32] text-[#FFF9F0]'
                        : 'text-[#6A534A] hover:text-[#35251F]'
                    }`}
                  >
                    <DoorOpen className="h-3.5 w-3.5" />
                    Gates + Music
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      weddingMelody.stop();
                      setPreviewMode('card');
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      previewMode === 'card'
                        ? 'bg-[#671F32] text-[#FFF9F0]'
                        : 'text-[#6A534A] hover:text-[#35251F]'
                    }`}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Stationery Card
                  </button>
                </div>

                {previewMode === 'gate' ? (
                  <GateInviteStage
                    config={gateConfig}
                    compact
                    onBookDesign={() => onCustomize(design)}
                  />
                ) : (
                  <div className="relative w-full max-w-[320px] rounded-2xl overflow-hidden border border-[#C8A45D]/45 shadow-[0_16px_38px_rgba(53,37,31,0.16)]">
                    <InvitationArtwork design={design} />
                  </div>
                )}

                <p className="mt-3 text-[11px] uppercase tracking-widest text-[#6A534A] text-center">
                  Sample preview • Names, dates &amp; language fully customized
                </p>
              </div>

              {/* Right: Specifications & Order Trigger */}
              <div className="md:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="rounded-full bg-[#EBCFD0]/65 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#671F32]">
                      {design.category}
                    </span>
                    {design.isMarathi && (
                      <span
                        style={{ fontFamily: 'var(--font-devanagari)' }}
                        className="rounded-full bg-[#671F32] px-3 py-1 text-xs font-medium text-[#FFF9F0]"
                      >
                        मराठी कार्ड उपलब्ध
                      </span>
                    )}
                    <span className="rounded-full border border-[#C8A45D]/45 px-3 py-1 text-xs font-medium text-[#35251F]">
                      {design.styleTag} Edition
                    </span>
                  </div>

                  <h3
                    id="modal-design-title"
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-2xl sm:text-3xl font-semibold text-[#35251F]"
                  >
                    {design.title}
                  </h3>

                  <p className="mt-3 text-sm sm:text-base text-[#6A534A] leading-relaxed">
                    {design.description}
                  </p>

                  {/* Pricing & Turnaround */}
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#FFFFFF] border border-[#C8A45D]/30 p-4">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#6A534A]">
                        Starting Price
                      </span>
                      <p
                        style={{ fontFamily: 'var(--font-serif)' }}
                        className="text-2xl font-semibold text-[#671F32]"
                      >
                        {design.startingPrice}
                      </p>
                    </div>
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-[#6A534A] flex items-center gap-1">
                        <Clock className="h-3 w-3 text-[#C8A45D]" /> Delivery Timeline
                      </span>
                      <p className="text-sm sm:text-base font-semibold text-[#35251F] mt-1">
                        {design.turnaround}
                      </p>
                    </div>
                  </div>

                  {/* Languages & Formats */}
                  <div className="mt-5 space-y-3">
                    <div className="flex items-start gap-2.5 text-sm">
                      <Globe className="h-4 w-4 text-[#C8A45D] mt-0.5 shrink-0" />
                      <div>
                        <span className="font-semibold text-[#35251F]">Available Languages: </span>
                        <span className="text-[#6A534A]">{design.languages.join(', ')}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5 text-sm">
                      <Sparkles className="h-4 w-4 text-[#C8A45D] mt-0.5 shrink-0" />
                      <div>
                        <span className="font-semibold text-[#35251F]">Delivery Formats: </span>
                        <span className="text-[#6A534A]">{design.formats.join(' • ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Design Highlights */}
                  <ul className="mt-5 space-y-2">
                    {design.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#35251F]">
                        <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#671F32]/10 text-[#671F32]">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer CTA with Brand Wax Seal */}
                <div className="mt-7 pt-5 border-t border-[#C8A45D]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={brandLogos.waxSeal}
                      alt="Madhura Wax Seal"
                      className="h-11 w-11 object-contain"
                    />
                    <div className="text-xs text-[#6A534A]">
                      <span className="block font-semibold text-[#35251F]">
                        Recommended Package
                      </span>
                      {design.recommendedPackage}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      weddingMelody.stop();
                      onCustomize(design);
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#671F32] px-7 py-3.5 text-sm font-medium text-[#FFF9F0] shadow-[0_10px_24px_rgba(103,31,50,0.22)] hover:bg-[#4A0C16] transition-all cursor-pointer"
                  >
                    Customize This Design
                    <ArrowRight className="h-4 w-4 text-[#E2C685]" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
