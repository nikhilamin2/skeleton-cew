'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Cpu, Layers, Sparkles, X } from 'lucide-react';

interface TronDetailsModalProps {
  open: boolean;
  onClose: () => void;
}

const TRON_SPECS = [
  {
    label: 'Tri-Color LED Architecture',
    detail: 'Synchronized neon blue, electric green, and crimson skeletal outlines per performer.',
    icon: Cpu,
  },
  {
    label: 'Optimal Stage Environment',
    detail: 'Full blackout capability with low-lying stage haze for maximum optical suspension.',
    icon: Layers,
  },
  {
    label: 'Scalable Cast & Runtime',
    detail: '6 to 12 performers across 6–10 minute high-impact broadcast or arena sets.',
    icon: Sparkles,
  },
] as const;

export default function TronDetailsModal({ open, onClose }: TronDetailsModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tron-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-[#00d4ff]/40 bg-[#08090f] p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#00d4ff] uppercase">
                  Production Brief
                </p>
                <h3
                  id="tron-details-title"
                  className="font-display mt-1 text-2xl font-extrabold text-white uppercase"
                >
                  Tron Dance Specifications
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Tron Dance details"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#00d4ff] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Our signature act blends custom-wired skeletal light suits with frame-accurate
              audio synchronization—delivering optical disappearance, body-part isolation,
              and rapid formation shifts that captivated audiences on India&apos;s Got Talent.
            </p>

            <div className="mt-6 space-y-3">
              {TRON_SPECS.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="flex items-start gap-3.5 rounded-xl border border-white/10 bg-[#040406] p-4"
                  >
                    <Icon className="mt-0.5 h-5 w-5 text-[#00ff87] shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-display text-sm font-bold text-white">
                        {spec.label}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {spec.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-md border border-white/15 px-5 py-2.5 font-display text-xs font-bold tracking-wider text-slate-300 uppercase hover:border-white/40 hover:text-white"
              >
                Close
              </button>
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#f5c542] to-[#e0a922] px-5 py-2.5 font-display text-xs font-bold tracking-wider text-black uppercase hover:brightness-110"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Tron Dance</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
