'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Share2,
  Youtube,
  Facebook,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  SOCIAL_CHANNELS,
  type SocialChannel,
} from '@/lib/crew-data';
import {
  EVENT_TYPES,
  validateBookingForm,
  type BookingFormErrors,
  type BookingFormValues,
} from '@/lib/booking-validation';

interface BookingConfirmation {
  referenceId: string;
  summary: {
    fullName: string;
    email: string;
    phone: string;
    eventType: string;
    eventDate: string;
    location: string;
  };
}

const INITIAL_VALUES: BookingFormValues = {
  fullName: '',
  email: '',
  phone: '',
  eventType: EVENT_TYPES[0],
  eventDate: '',
  location: '',
  message: '',
};

const SOCIAL_ICONS: Record<SocialChannel['id'], typeof MessageCircle> = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
};

export default function BookingSection() {
  const [values, setValues] = useState<BookingFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);
  const [channelNotice, setChannelNotice] = useState<string | null>(null);

  const handleChange = (field: keyof BookingFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateBookingForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.errors) {
          setErrors(data.errors);
        } else {
          setSubmitError(data.error || 'Unable to submit enquiry. Please verify your details.');
        }
        return;
      }

      setConfirmation({
        referenceId: data.referenceId,
        summary: data.summary,
      });
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setSubmitError('Network error while sending enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSocialClick = (channel: SocialChannel) => {
    if (channel.url) {
      window.location.assign(channel.url);
      return;
    }
    setChannelNotice(
      `${channel.label} placeholder ready — add your official ${channel.label} URL in lib/crew-data.ts.`
    );
  };

  return (
    <section
      id="contact"
      className="relative w-full border-t border-white/10 bg-[#040406] py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading, Direct Placeholders & Social Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#00d4ff] uppercase">
                Bookings &amp; Show Production
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                LET&apos;S CREATE SOMETHING UNFORGETTABLE
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                &ldquo;Bring extraordinary entertainment to your next event.&rdquo;
              </p>

              {/* Contact Info Placeholders */}
              <div className="mt-10 space-y-4 border-t border-white/10 pt-8">
                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 text-[#f5c542] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Booking Desk Email
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {BRAND_CONFIG.contactPlaceholders.bookingEmail}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 text-[#00d4ff] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Management Contact
                    </p>
                    <p className="mt-0.5 font-mono-num text-sm font-medium text-white">
                      {BRAND_CONFIG.contactPlaceholders.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 text-[#00ff87] shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                      Touring Availability
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-white">
                      {BRAND_CONFIG.contactPlaceholders.baseLocation}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media & WhatsApp Placeholders */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                <Share2 className="h-4 w-4 text-[#00d4ff]" aria-hidden="true" />
                <span>Official Channels (Placeholders)</span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                {SOCIAL_CHANNELS.map((channel) => {
                  const Icon = SOCIAL_ICONS[channel.id];
                  return (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => handleSocialClick(channel)}
                      className="flex min-h-[46px] items-center gap-2.5 rounded-lg border border-white/10 bg-[#0b0c12] px-4 py-2.5 text-left transition-colors hover:border-[#00d4ff]/60 hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="font-display text-xs font-bold tracking-wider uppercase">
                        {channel.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {channelNotice && (
                <p
                  role="status"
                  className="mt-3 rounded-lg border border-[#00d4ff]/30 bg-[#00d4ff]/10 px-3.5 py-2.5 text-xs text-slate-200"
                >
                  {channelNotice}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right Column: Booking Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-white/15 bg-[#0b0c12] p-6 sm:p-10">
              {confirmation ? (
                <div
                  data-testid="booking-confirmation"
                  className="flex flex-col items-start justify-center py-6"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00ff87]/40 bg-[#00ff87]/10 text-[#00ff87]">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="font-display mt-5 text-xs font-semibold tracking-[0.24em] text-[#00ff87] uppercase">
                    Enquiry Confirmed
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-bold text-white sm:text-3xl">
                    Thank you, {confirmation.summary.fullName}.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Your booking request has been logged for our production team. Keep your
                    reference ID for priority scheduling.
                  </p>

                  <div className="mt-6 w-full rounded-xl border border-white/10 bg-[#040406] p-5 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                      <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                        Reference Code
                      </span>
                      <span className="font-mono-num font-bold text-[#f5c542]">
                        {confirmation.referenceId}
                      </span>
                    </div>
                    <dl className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <div>
                        <dt className="text-xs text-slate-400">Event Type</dt>
                        <dd className="font-medium text-white">
                          {confirmation.summary.eventType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-400">Event Date</dt>
                        <dd className="font-mono-num font-medium text-white">
                          {confirmation.summary.eventDate}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-400">Location</dt>
                        <dd className="font-medium text-white">
                          {confirmation.summary.location}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-400">Contact</dt>
                        <dd className="font-medium text-white">
                          {confirmation.summary.email}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <button
                    type="button"
                    onClick={() => setConfirmation(null)}
                    className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 py-2.5 font-display text-xs font-bold tracking-wider text-white uppercase transition-colors hover:border-[#00d4ff] hover:text-[#00d4ff]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-full-name"
                        className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        Full Name *
                      </label>
                      <input
                        id="booking-full-name"
                        name="fullName"
                        type="text"
                        required
                        value={values.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4ff] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-[#ff4d6d]">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="booking-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4ff] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#ff4d6d]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        Phone Number *
                      </label>
                      <input
                        id="booking-phone"
                        name="phone"
                        type="tel"
                        required
                        value={values.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        placeholder="+91 98000 00000"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 font-mono-num text-sm text-white placeholder:text-slate-500 focus:border-[#00d4ff] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#ff4d6d]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-event-type"
                        className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        Event Type *
                      </label>
                      <select
                        id="booking-event-type"
                        name="eventType"
                        value={values.eventType}
                        onChange={(e) => handleChange('eventType', e.target.value)}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white focus:border-[#00d4ff] focus:outline-none"
                      >
                        {EVENT_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p className="mt-1.5 text-xs text-[#ff4d6d]">{errors.eventType}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-event-date"
                        className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        Event Date *
                      </label>
                      <input
                        id="booking-event-date"
                        name="eventDate"
                        type="date"
                        required
                        value={values.eventDate}
                        onChange={(e) => handleChange('eventDate', e.target.value)}
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 font-mono-num text-sm text-white focus:border-[#00d4ff] focus:outline-none"
                      />
                      {errors.eventDate && (
                        <p className="mt-1.5 text-xs text-[#ff4d6d]">{errors.eventDate}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-location"
                        className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                      >
                        Location *
                      </label>
                      <input
                        id="booking-location"
                        name="location"
                        type="text"
                        required
                        value={values.location}
                        onChange={(e) => handleChange('location', e.target.value)}
                        placeholder="City, Venue, or Country"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4ff] focus:outline-none"
                      />
                      {errors.location && (
                        <p className="mt-1.5 text-xs text-[#ff4d6d]">{errors.location}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-message"
                      className="block text-xs font-semibold tracking-wider text-slate-300 uppercase"
                    >
                      Message
                    </label>
                    <textarea
                      id="booking-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Share preferred acts (Tron Dance, LED, Robotic), stage dimensions, or audience scale..."
                      className="mt-2 w-full rounded-lg border border-white/15 bg-[#040406] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00d4ff] focus:outline-none"
                    />
                  </div>

                  {submitError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#ff1e42]/40 bg-[#ff1e42]/10 px-4 py-3 text-xs text-[#ff8fa3]"
                    >
                      {submitError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-[#00d4ff] via-[#00ff87] to-[#f5c542] px-6 py-3.5 font-display text-sm font-bold tracking-[0.16em] text-black uppercase shadow-[0_0_28px_rgba(0,212,255,0.3)] transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_40px_rgba(0,212,255,0.5)] disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{submitting ? 'Sending Enquiry...' : 'Send Enquiry'}</span>
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
