import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  MessageCircle,
  Instagram,
  Mail,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl, siteConfig } from '../config/siteConfig';
import { LotusDivider } from './OrnamentalMotifs';

export interface OrderPrefill {
  eventType?: string;
  selectedPackage?: string;
  designTitle?: string;
}

interface ContactFormProps {
  prefill?: OrderPrefill | null;
}

interface FormValues {
  customerName: string;
  email: string;
  whatsappNumber: string;
  eventType: string;
  selectedPackage: string;
  preferredLanguage: string;
  eventDate: string;
  additionalRequirements: string;
}

const EVENT_TYPES = [
  'Wedding',
  'Engagement',
  'Haldi',
  'Mehendi',
  'Reception',
  'Birthday',
  'Baby Shower',
  'Housewarming',
  'Personalized Wedding Website',
];

const PACKAGES = ['STARTER – ₹499', 'CELEBRATION BUNDLE – ₹999', 'PREMIUM – ₹1,999'];

const LANGUAGES = [
  'English',
  'Marathi (मराठी)',
  'Hindi (हिन्दी)',
  'Bilingual (English + Marathi)',
  'Bilingual (English + Hindi)',
  'Gujarati / Other Indian Language',
];

export const ContactForm: React.FC<ContactFormProps> = ({ prefill }) => {
  const [values, setValues] = useState<FormValues>({
    customerName: '',
    email: '',
    whatsappNumber: '',
    eventType: 'Wedding',
    selectedPackage: 'CELEBRATION BUNDLE – ₹999',
    preferredLanguage: 'English',
    eventDate: '',
    additionalRequirements: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');

  useEffect(() => {
    if (!prefill) return;
    setValues((prev) => ({
      ...prev,
      eventType: prefill.eventType || prev.eventType,
      selectedPackage: prefill.selectedPackage || prev.selectedPackage,
      additionalRequirements: prefill.designTitle
        ? `Interested in design: "${prefill.designTitle}". ${prev.additionalRequirements}`.trim()
        : prev.additionalRequirements,
    }));
  }, [prefill]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormValues, string>> = {};

    if (!values.customerName.trim() || values.customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = values.whatsappNumber.replace(/[^\d]/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.whatsappNumber = 'Please enter a valid 10–15 digit WhatsApp number.';
    }

    if (!values.eventDate) {
      nextErrors.eventDate = 'Please select your tentative or confirmed event date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof FormValues, val: string) => {
    setValues((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitErrorMsg('');

    if (!validate()) {
      setStatus('error');
      setSubmitErrorMsg('Please review the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    try {
      const subject = `New Madhura Invites Inquiry — ${values.customerName.trim()} (${values.eventType})`;
      const accessKey = siteConfig.contact.web3formsAccessKey.trim();

      if (accessKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            subject,
            from_name: 'Madhura Invites Website',
            name: values.customerName.trim(),
            email: values.email.trim(),
            whatsapp_number: values.whatsappNumber.trim(),
            event_type: values.eventType,
            selected_package: values.selectedPackage,
            preferred_language: values.preferredLanguage,
            event_date: values.eventDate,
            additional_requirements: values.additionalRequirements.trim() || 'None',
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Could not submit inquiry.');
        }
      } else {
        const res = await fetch(
          `https://formsubmit.co/ajax/${encodeURIComponent(siteConfig.contact.email)}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              'Customer Name': values.customerName.trim(),
              Email: values.email.trim(),
              'WhatsApp Number': values.whatsappNumber.trim(),
              'Event Type': values.eventType,
              'Selected Package': values.selectedPackage,
              'Preferred Language': values.preferredLanguage,
              'Event Date': values.eventDate,
              'Additional Requirements': values.additionalRequirements.trim() || 'None',
              _subject: subject,
              _replyto: values.email.trim(),
              _template: 'table',
              _autoresponse:
                'Namaste! Thank you for reaching out to Madhura Invites. We have received your celebration details and will connect with you shortly via WhatsApp or Email. | नमस्ते! मधुर आमंत्रण (Madhura Invites) से जुड़ने के लिए धन्यवाद। आपका विवरण हमें प्राप्त हो गया है, हमारी टीम शीघ्र ही आपसे संपर्क करेगी।',
            }),
          }
        );
        const data = (await res.json()) as { success?: boolean | string; message?: string };
        const isSuccess = res.ok && (data.success === true || data.success === 'true');
        if (!isSuccess) {
          throw new Error(data.message || 'Could not send email inquiry.');
        }
      }

      setStatus('success');
    } catch {
      setStatus('error');
      setSubmitErrorMsg(
        'We could not submit the form automatically right now. Please click "Enquire on WhatsApp" below or email madhurainvites@gmail.com directly.'
      );
    }
  };

  const whatsappSummaryUrl = buildWhatsAppUrl(
    `Namaste Madhura Invites!\nName: ${values.customerName}\nEmail: ${values.email}\nWhatsApp: ${values.whatsappNumber}\nEvent: ${values.eventType}\nPackage: ${values.selectedPackage}\nLanguage: ${values.preferredLanguage}\nEvent Date: ${values.eventDate}\nNotes: ${values.additionalRequirements || 'None'}`
  );

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#F7EFE2]/65 to-[#FFF9F0] border-t border-[#C8A45D]/25"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#671F32] font-semibold">
            Begin Your Celebration
          </p>
          <h2
            style={{ fontFamily: 'var(--font-serif)' }}
            className="mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold text-[#35251F]"
          >
            Let’s Create Something Beautiful
          </h2>
          <LotusDivider className="my-5" />
          <p className="text-sm sm:text-base text-[#6A534A]">
            Share your celebration details below and our design studio will guide you with previews,
            language customization, and timelines.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Studio Direct Contact Panel */}
          <div className="lg:col-span-4 space-y-5">
            <div className="rounded-3xl bg-[#671F32] text-[#FFF9F0] p-7 border border-[#C8A45D]/50 shadow-[0_18px_42px_rgba(103,31,50,0.2)]">
              <p className="text-xs uppercase tracking-[0.24em] text-[#E2C685] font-semibold">
                Direct Concierge
              </p>
              <h3
                style={{ fontFamily: 'var(--font-serif)' }}
                className="mt-2 text-2xl font-semibold text-[#FFF9F0]"
              >
                Speak With Our Design Desk
              </h3>
              <p className="mt-2 text-sm text-[#EBCFD0]/90 leading-relaxed">
                Prefer ordering directly over chat? Connect with us on WhatsApp, Instagram, or
                Email.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 hover:bg-white/18 border border-[#C8A45D]/35 p-3.5 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#C8A45D] text-[#35251F]">
                    <MessageCircle className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-[#E2C685]">
                      WhatsApp Enquiry
                    </span>
                    <span className="block text-sm font-medium truncate">
                      {siteConfig.contact.whatsappDisplay}
                    </span>
                  </div>
                </a>

                <a
                  href={siteConfig.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 hover:bg-white/18 border border-[#C8A45D]/35 p-3.5 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EBCFD0] text-[#671F32]">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-[#E2C685]">
                      Instagram
                    </span>
                    <span className="block text-sm font-medium truncate">
                      {siteConfig.contact.instagramHandle}
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3.5 rounded-2xl bg-white/10 hover:bg-white/18 border border-[#C8A45D]/35 p-3.5 transition-colors"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF9F0] text-[#671F32]">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-[#E2C685]">
                      Email Studio
                    </span>
                    <span className="block text-sm font-medium truncate">
                      {siteConfig.contact.email}
                    </span>
                  </div>
                </a>
              </div>

              <div className="mt-6 pt-5 border-t border-[#C8A45D]/25 text-xs text-[#EBCFD0]/85 space-y-1">
                <p>{siteConfig.contact.studioCity}</p>
                <p>{siteConfig.contact.workingHours}</p>
              </div>
            </div>
          </div>

          {/* Right Conversion Order Form */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              className="rounded-3xl bg-[#FFFFFF] border border-[#C8A45D]/40 p-6 sm:p-9 shadow-[0_14px_40px_rgba(53,37,31,0.06)]"
            >
              {status === 'success' ? (
                <div className="py-6 sm:py-8 text-center space-y-5">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3
                    style={{ fontFamily: 'var(--font-serif)' }}
                    className="text-2xl sm:text-3xl font-semibold text-[#35251F]"
                  >
                    Thank You, {values.customerName}!
                  </h3>
                  <p className="mx-auto max-w-xl text-sm sm:text-base text-[#35251F] leading-relaxed">
                    We have received your celebration details for{' '}
                    <span className="font-semibold text-[#671F32]">{values.eventType}</span> (
                    <span className="font-semibold">{values.selectedPackage}</span>). Thank you for
                    choosing Madhura Invites — our design team will connect with you shortly via
                    WhatsApp or email.
                  </p>
                  <div className="mx-auto max-w-xl rounded-2xl bg-[#FFF9F0] border border-[#C8A45D]/40 px-5 py-4">
                    <p
                      style={{ fontFamily: 'var(--font-devanagari)' }}
                      className="text-sm sm:text-base text-[#671F32] font-medium leading-relaxed"
                    >
                      नमस्ते {values.customerName} जी, मधुर आमंत्रण (Madhura Invites) से जुड़ने के
                      लिए हार्दिक धन्यवाद! आपका विवरण हमें प्राप्त हो गया है। हमारी डिज़ाइन टीम
                      शीघ्र ही आपसे व्हाट्सऐप या ईमेल द्वारा संपर्क करेगी।
                    </p>
                  </div>
                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={whatsappSummaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#671F32] px-7 py-3.5 text-sm font-semibold text-[#FFF9F0] hover:bg-[#4A0C16] transition-all shadow-md"
                    >
                      <MessageCircle className="h-4 w-4 text-[#E2C685]" />
                      Chat on WhatsApp Now
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setValues({
                          customerName: '',
                          email: '',
                          whatsappNumber: '',
                          eventType: 'Wedding',
                          selectedPackage: 'CELEBRATION BUNDLE – ₹999',
                          preferredLanguage: 'English',
                          eventDate: '',
                          additionalRequirements: '',
                        });
                        setStatus('idle');
                      }}
                      className="rounded-full border border-[#C8A45D] px-6 py-3.5 text-sm font-medium text-[#35251F] hover:bg-[#FFF9F0] cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {status === 'error' && submitErrorMsg && (
                    <div
                      role="alert"
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 text-sm text-rose-800"
                    >
                      <div className="flex items-start gap-2.5">
                        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                        <span>{submitErrorMsg}</span>
                      </div>
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 shrink-0 rounded-full bg-[#671F32] px-4 py-1.5 text-xs font-semibold text-[#FFF9F0] hover:bg-[#4A0C16]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        Enquire on WhatsApp
                      </a>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Customer Name */}
                    <div>
                      <label
                        htmlFor="customerName"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Customer Name *
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        value={values.customerName}
                        onChange={(e) => handleChange('customerName', e.target.value)}
                        placeholder="e.g., Aditi Deshmukh"
                        aria-invalid={Boolean(errors.customerName)}
                        className={`w-full rounded-xl border bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] placeholder:text-[#6A534A]/60 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] ${
                          errors.customerName ? 'border-rose-500' : 'border-[#C8A45D]/45'
                        }`}
                      />
                      {errors.customerName && (
                        <p className="mt-1 text-xs text-rose-700">{errors.customerName}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`w-full rounded-xl border bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] placeholder:text-[#6A534A]/60 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] ${
                          errors.email ? 'border-rose-500' : 'border-[#C8A45D]/45'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-rose-700">{errors.email}</p>
                      )}
                    </div>

                    {/* WhatsApp Number */}
                    <div>
                      <label
                        htmlFor="whatsappNumber"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        WhatsApp Number *
                      </label>
                      <input
                        id="whatsappNumber"
                        type="tel"
                        value={values.whatsappNumber}
                        onChange={(e) => handleChange('whatsappNumber', e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        aria-invalid={Boolean(errors.whatsappNumber)}
                        className={`w-full rounded-xl border bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] placeholder:text-[#6A534A]/60 focus:outline-none focus:ring-2 focus:ring-[#C8A45D] ${
                          errors.whatsappNumber ? 'border-rose-500' : 'border-[#C8A45D]/45'
                        }`}
                      />
                      {errors.whatsappNumber && (
                        <p className="mt-1 text-xs text-rose-700">{errors.whatsappNumber}</p>
                      )}
                    </div>

                    {/* Event Type */}
                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Event Type
                      </label>
                      <select
                        id="eventType"
                        value={values.eventType}
                        onChange={(e) => handleChange('eventType', e.target.value)}
                        className="w-full rounded-xl border border-[#C8A45D]/45 bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#C8A45D]"
                      >
                        {EVENT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Selected Package */}
                    <div>
                      <label
                        htmlFor="selectedPackage"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Selected Package
                      </label>
                      <select
                        id="selectedPackage"
                        value={values.selectedPackage}
                        onChange={(e) => handleChange('selectedPackage', e.target.value)}
                        className="w-full rounded-xl border border-[#C8A45D]/45 bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#C8A45D]"
                      >
                        {PACKAGES.map((pkg) => (
                          <option key={pkg} value={pkg}>
                            {pkg}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Preferred Language */}
                    <div>
                      <label
                        htmlFor="preferredLanguage"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Preferred Language
                      </label>
                      <select
                        id="preferredLanguage"
                        value={values.preferredLanguage}
                        onChange={(e) => handleChange('preferredLanguage', e.target.value)}
                        className="w-full rounded-xl border border-[#C8A45D]/45 bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#C8A45D]"
                      >
                        {LANGUAGES.map((lang) => (
                          <option key={lang} value={lang}>
                            {lang}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Event Date */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="eventDate"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Event Date *
                      </label>
                      <input
                        id="eventDate"
                        type="date"
                        value={values.eventDate}
                        onChange={(e) => handleChange('eventDate', e.target.value)}
                        aria-invalid={Boolean(errors.eventDate)}
                        className={`w-full rounded-xl border bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] focus:outline-none focus:ring-2 focus:ring-[#C8A45D] ${
                          errors.eventDate ? 'border-rose-500' : 'border-[#C8A45D]/45'
                        }`}
                      />
                      {errors.eventDate && (
                        <p className="mt-1 text-xs text-rose-700">{errors.eventDate}</p>
                      )}
                    </div>

                    {/* Additional Requirements */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="additionalRequirements"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#35251F] mb-1.5"
                      >
                        Additional Requirements
                      </label>
                      <textarea
                        id="additionalRequirements"
                        rows={4}
                        value={values.additionalRequirements}
                        onChange={(e) => handleChange('additionalRequirements', e.target.value)}
                        placeholder="Share couple names, venue city, preferred color palette, music choice, or custom rituals..."
                        className="w-full rounded-xl border border-[#C8A45D]/45 bg-[#FFF9F0]/60 px-4 py-3 text-sm text-[#35251F] placeholder:text-[#6A534A]/60 focus:outline-none focus:ring-2 focus:ring-[#C8A45D]"
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#6A534A]">
                      <Sparkles className="h-3.5 w-3.5 text-[#C8A45D]" />
                      No payment required until design details are confirmed.
                    </span>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#671F32] px-8 py-4 text-sm sm:text-base font-semibold text-[#FFF9F0] shadow-[0_12px_28px_rgba(103,31,50,0.24)] hover:bg-[#4A0C16] disabled:opacity-60 transition-all cursor-pointer border border-[#C8A45D]/45"
                    >
                      <Send className="h-4 w-4 text-[#E2C685]" />
                      {status === 'submitting'
                        ? 'Sending Your Inquiry...'
                        : "Let's Create Something Beautiful"}
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
