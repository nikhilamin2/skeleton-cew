'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Film, X } from 'lucide-react';
import type { PerformanceItem } from '@/lib/crew-data';

interface VideoModalProps {
  performance: PerformanceItem | null;
  onClose: () => void;
}

export default function VideoModal({ performance, onClose }: VideoModalProps) {
  useEffect(() => {
    if (!performance) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [performance, onClose]);

  return (
    <AnimatePresence>
      {performance && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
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
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-[#00d4ff]/40 bg-[#08090f] shadow-[0_0_60px_rgba(0,212,255,0.2)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#00d4ff] uppercase">
                  {performance.category}
                </p>
                <h3
                  id="video-modal-title"
                  className="font-display mt-0.5 text-lg font-bold text-white"
                >
                  {performance.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-[#00d4ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Area or Ready-to-Swap Coming Soon State */}
            <div className="aspect-video w-full bg-[#040406]">
              {performance.videoUrl ? (
                <iframe
                  src={performance.videoUrl}
                  title={performance.title}
                  className="h-full w-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle_at_center,rgba(0,212,255,0.12)_0%,rgba(4,4,6,1)_70%)] px-6 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#f5c542]/50 bg-[#f5c542]/10 text-[#f5c542] shadow-[0_0_30px_rgba(245,197,66,0.25)]">
                    <Film className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <p className="font-display mt-5 text-xl font-bold tracking-wide text-white uppercase sm:text-2xl">
                    Performance Video Coming Soon
                  </p>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-400">
                    Our official stage reel for {performance.title} is being prepared for
                    release. Contact our booking desk to request private showreel access.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
