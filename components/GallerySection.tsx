'use client';

import { motion } from 'motion/react';
import { Expand } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { GALLERY_ITEMS } from '@/lib/crew-data';
import { CREW_IMAGES } from '@/lib/crew-images';

interface GallerySectionProps {
  onSelectImage: (index: number) => void;
}

export default function GallerySection({ onSelectImage }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="relative w-full border-t border-white/10 bg-[#040406] py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#00ff87] uppercase">
              Stage Moments
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              VISUAL GALLERY
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400">
            Select any stage frame for full-screen inspection. Demo stage visuals are ready
            to be replaced with official crew photography.
          </p>
        </div>

        {/* Asymmetric Bento / Masonry Grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-[240px]">
          {GALLERY_ITEMS.map((item, index) => {
            const img = CREW_IMAGES[item.imageKey];
            const spanClass =
              item.aspect === 'wide'
                ? 'sm:col-span-2 lg:col-span-2 lg:row-span-1'
                : item.aspect === 'tall'
                  ? 'sm:col-span-1 lg:col-span-1 lg:row-span-2'
                  : 'sm:col-span-1 lg:col-span-1 lg:row-span-1';

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`min-h-[240px] ${spanClass}`}
              >
                <button
                  type="button"
                  onClick={() => onSelectImage(index)}
                  aria-label={`Open full-screen preview of ${item.title}`}
                  className="group relative h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c12] text-left transition-all duration-200 hover:border-[#00d4ff]/80 hover:shadow-[0_0_28px_rgba(0,212,255,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
                >
                  <ResilientImage
                    src={img.src}
                    alt={img.alt}
                    title={item.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="transition-transform duration-500 ease-out group-hover:scale-105"
                  />

                  {/* Dark Overlay Scrim */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#040406]/90 via-[#040406]/30 to-transparent transition-opacity duration-200 group-hover:from-[#040406]/95"
                  />

                  {/* Hover Expand Affordance */}
                  <span
                    aria-hidden="true"
                    className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 transition-all duration-200 group-hover:opacity-100 group-hover:border-[#00d4ff] group-hover:text-[#00d4ff]"
                  >
                    <Expand className="h-4 w-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="text-xs font-medium tracking-wider text-[#00d4ff] uppercase">
                      {item.category}
                    </p>
                    <h3 className="font-display mt-1 text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
