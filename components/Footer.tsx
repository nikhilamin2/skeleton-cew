'use client';

import { useState, useSyncExternalStore } from 'react';
import { Award, Facebook, Instagram, MessageCircle, Youtube } from 'lucide-react';
import { BRAND_CONFIG, SOCIAL_CHANNELS, type SocialChannel } from '@/lib/crew-data';

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Performances', href: '#performances' },
  { label: 'Tron Dance', href: '#featured-tron' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const;

const SOCIAL_ICONS: Record<SocialChannel['id'], typeof MessageCircle> = {
  whatsapp: MessageCircle,
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
};

export default function Footer() {
  const [notice, setNotice] = useState<string | null>(null);
  const year = useSyncExternalStore(emptySubscribe, getClientYear, getServerYear);

  const handleSocial = (channel: SocialChannel) => {
    if (channel.url) {
      window.location.assign(channel.url);
      return;
    }
    setNotice(
      `${channel.label} URL placeholder — configure your official link in lib/crew-data.ts.`
    );
  };

  return (
    <footer className="relative w-full bg-[#020203] pt-16 pb-10 px-4 sm:px-6 lg:px-8">
      {/* Subtle Neon Separator Line */}
      <div
        aria-hidden="true"
        className="mx-auto mb-14 h-[1px] max-w-7xl bg-gradient-to-r from-transparent via-[#00d4ff]/60 to-transparent"
      />

      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-md border border-[#f5c542]/60 bg-[#0b0c12] font-display text-base font-extrabold text-[#f5c542]"
              >
                S
              </span>
              <span className="font-display text-lg font-bold tracking-[0.18em] text-white uppercase">
                {BRAND_CONFIG.name}
              </span>
            </div>

            <p className="font-display mt-4 text-base font-medium text-[#00d4ff]">
              {BRAND_CONFIG.tagline}
            </p>

            <div className="mt-3 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[#f5c542] uppercase">
              <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>India&apos;s Got Talent Semi-Finalists</span>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Luxury futuristic stage entertainment combining Tron Dance, programmable
              LED choreography, and precision robotics.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-slate-300 uppercase">
              Quick Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-[#00d4ff]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders & Social Icons */}
          <div className="md:col-span-4">
            <h3 className="font-display text-xs font-bold tracking-[0.22em] text-slate-300 uppercase">
              Booking &amp; Channels
            </h3>
            <div className="mt-4 space-y-2 text-sm text-slate-400">
              <p>{BRAND_CONFIG.contactPlaceholders.bookingEmail}</p>
              <p className="font-mono-num">{BRAND_CONFIG.contactPlaceholders.phone}</p>
              <p>{BRAND_CONFIG.contactPlaceholders.baseLocation}</p>
            </div>

            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_CHANNELS.map((channel) => {
                const Icon = SOCIAL_ICONS[channel.id];
                return (
                  <button
                    key={channel.id}
                    type="button"
                    onClick={() => handleSocial(channel)}
                    aria-label={`${channel.label} official channel`}
                    className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0b0c12] text-slate-300 transition-colors hover:border-[#00d4ff] hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            {notice && (
              <p className="mt-3 text-xs text-slate-400" role="status">
                {notice}
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p>Beyond Your Imagination</p>
        </div>
      </div>
    </footer>
  );
}
