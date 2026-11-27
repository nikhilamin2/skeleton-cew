'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import ResilientImage from './ResilientImage';
import type { GalleryItem } from '@/lib/crew-data';
import { CREW_IMAGES } from '@/lib/crew-images';

interface LightboxModalProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function LightboxModal({
  items,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: LightboxModalProps) {
  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {activeItem && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#08090f]"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#00d4ff] uppercase">
                  {activeItem.category}
                </p>
                <h3 id="lightbox-title" className="font-display text-base font-bold text-white">
                  {activeItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono-num mr-2 text-xs text-slate-400">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close gallery preview"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-slate-200 transition-colors hover:border-[#00d4ff] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div className="relative aspect-[16/10] w-full bg-black">
              <ResilientImage
                src={CREW_IMAGES[activeItem.imageKey].src}
                alt={CREW_IMAGES[activeItem.imageKey].alt}
                title={activeItem.title}
                sizes="90vw"
                className="object-contain"
              />

              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-[#00d4ff] hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={onNext}
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white transition-colors hover:border-[#00d4ff] hover:text-[#00d4ff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <div className="border-t border-white/10 px-5 py-4">
              <p className="text-sm text-slate-300">{activeItem.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
