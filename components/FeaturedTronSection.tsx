'use client';

import { motion } from 'motion/react';
import { Info, Play } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { CREW_IMAGES } from '@/lib/crew-images';
import { PERFORMANCES, type PerformanceItem } from '@/lib/crew-data';

interface FeaturedTronSectionProps {
  onWatchVideo: (performance: PerformanceItem) => void;
  onKnowMore: () => void;
}

export default function FeaturedTronSection({
  onWatchVideo,
  onKnowMore,
}: FeaturedTronSectionProps) {
  const tronImage = CREW_IMAGES.tron;
  const tronPerformance = PERFORMANCES[0];

  return (
    <section
      id="featured-tron"
      className="relative w-full overflow-hidden border-t border-white/10 bg-[#030305] py-24 px-4 sm:px-6 lg:px-8"
    >
      {/* Tri-Color Skeleton Stage Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-[#00d4ff]/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-[#00ff87]/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 bottom-1/4 h-96 w-96 rounded-full bg-[#ff1e42]/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#07080d]">
          {/* Wide Cinematic Stage Frame */}
          <div className="relative h-[320px] sm:h-[420px] lg:h-[500px] w-full overflow-hidden bg-black">
            <ResilientImage
              src={tronImage.src}
              alt={tronImage.alt}
              title="Tron Dance — Skeleton Dance Crew"
              sizes="100vw"
              priority
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-[#07080d]/35 to-transparent"
            />
          </div>

          {/* Copy & Actions Footer Inside Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-8 p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-[0.26em] uppercase">
                <span className="text-[#00d4ff]">Featured Signature Production</span>
                <span aria-hidden="true" className="text-slate-600">
                  /
                </span>
                <span className="text-[#00ff87]">Neon Blue</span>
                <span aria-hidden="true" className="text-slate-600">
                  ·
                </span>
                <span className="text-[#ff1e42]">Electric Green &amp; Red</span>
              </div>

              <h2 className="font-display mt-3 text-balance text-4xl font-extrabold tracking-tight text-white uppercase sm:text-6xl">
                TRON DANCE
              </h2>

              <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                &ldquo;Experience the future of dance through lights, movement and
                technology.&rdquo;
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
              <button
                type="button"
                onClick={onKnowMore}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3 font-display text-xs font-bold tracking-[0.14em] text-white uppercase transition-colors duration-150 hover:border-[#00d4ff] hover:text-[#00d4ff] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
              >
                <Info className="h-4 w-4" aria-hidden="true" />
                <span>Know More</span>
              </button>

              <button
                type="button"
                onClick={() => onWatchVideo(tronPerformance)}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-gradient-to-r from-[#00d4ff] via-[#00ff87] to-[#f5c542] px-7 py-3 font-display text-xs font-bold tracking-[0.14em] text-black uppercase shadow-[0_0_28px_rgba(0,212,255,0.3)] transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_38px_rgba(0,255,135,0.45)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>Watch Video</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
