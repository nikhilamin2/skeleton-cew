'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import TiltCard from './TiltCard';
import ResilientImage from './ResilientImage';
import {
  PERFORMANCE_CATEGORIES,
  PERFORMANCES,
  type NeonAccent,
  type PerformanceCategory,
  type PerformanceItem,
} from '@/lib/crew-data';
import { filterPerformances } from '@/lib/booking-validation';
import { CREW_IMAGES } from '@/lib/crew-images';

interface PerformancesSectionProps {
  onWatchVideo: (performance: PerformanceItem) => void;
}

const ACCENT_RING_CLASSES: Record<NeonAccent, string> = {
  blue: 'hover:border-[#00d4ff]/80 hover:shadow-[0_0_32px_rgba(0,212,255,0.22)]',
  green: 'hover:border-[#00ff87]/80 hover:shadow-[0_0_32px_rgba(0,255,135,0.2)]',
  red: 'hover:border-[#ff1e42]/80 hover:shadow-[0_0_32px_rgba(255,30,66,0.22)]',
  gold: 'hover:border-[#f5c542]/80 hover:shadow-[0_0_32px_rgba(245,197,66,0.22)]',
  purple: 'hover:border-[#8b5cf6]/80 hover:shadow-[0_0_32px_rgba(139,92,246,0.24)]',
};

const ACCENT_TEXT_CLASSES: Record<NeonAccent, string> = {
  blue: 'text-[#00d4ff]',
  green: 'text-[#00ff87]',
  red: 'text-[#ff1e42]',
  gold: 'text-[#f5c542]',
  purple: 'text-[#a78bfa]',
};

export default function PerformancesSection({
  onWatchVideo,
}: PerformancesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<PerformanceCategory>('All');
  const filtered = filterPerformances(PERFORMANCES, activeCategory);

  return (
    <section
      id="performances"
      className="relative w-full border-t border-white/10 bg-[#050508] py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#00d4ff] uppercase">
              Stage Repertoire
            </p>
            <h2 className="font-display mt-3 text-balance text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
              OUR PERFORMANCES
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-300">
              High-concept live acts engineered to command dark stages, arena screens, and
              corporate keynotes.
            </p>
          </div>

          {/* Interactive Category Filter Buttons */}
          <div
            role="tablist"
            aria-label="Filter performances by category"
            className="flex flex-wrap lg:flex-nowrap items-center gap-1 rounded-lg border border-white/10 bg-[#0b0c12] p-1.5 shrink-0"
          >
            {PERFORMANCE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 font-display text-xs font-semibold tracking-wider uppercase transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff] ${
                    isActive
                      ? 'bg-white text-black'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Performance Portfolio Cards */}
        <div
          data-testid="performances-grid"
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {filtered.map((item, idx) => {
            const imgAsset = CREW_IMAGES[item.imageKey];
            const isFeaturedSpan = filtered.length === 5 && idx === 0;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.06, 0.24),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={isFeaturedSpan ? 'md:col-span-2 lg:col-span-2' : ''}
              >
                <TiltCard className="h-full">
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0b0c12] transition-all duration-200 ${ACCENT_RING_CLASSES[item.accent]}`}
                  >
                    {/* Thumbnail */}
                    <div
                      className={`relative w-full overflow-hidden bg-[#040406] ${
                        isFeaturedSpan ? 'h-64 sm:h-80' : 'h-60'
                      }`}
                    >
                      <ResilientImage
                        src={imgAsset.src}
                        alt={imgAsset.alt}
                        title={item.title}
                        sizes={
                          isFeaturedSpan
                            ? '(max-width: 1024px) 100vw, 66vw'
                            : '(max-width: 768px) 100vw, 33vw'
                        }
                        className="transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0b0c12] via-[#0b0c12]/30 to-transparent"
                      />
                    </div>

                    {/* Card Content */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-wider uppercase text-slate-400">
                          <span className={ACCENT_TEXT_CLASSES[item.accent]}>
                            {item.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{item.duration}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{item.castSize}</span>
                        </div>

                        <h3 className="font-display mt-2.5 text-xl font-bold tracking-tight text-white sm:text-2xl">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-300">
                          {item.description}
                        </p>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                        <span className="text-xs font-medium tracking-wide text-slate-400">
                          {item.tagline}
                        </span>
                        <button
                          type="button"
                          onClick={() => onWatchVideo(item)}
                          aria-label={`Watch video for ${item.title}`}
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md border border-white/15 bg-white/5 px-4 py-2 font-display text-xs font-bold tracking-wider text-white uppercase transition-all duration-150 hover:border-[#00d4ff] hover:bg-[#00d4ff] hover:text-black whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00d4ff]"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                          <span>Watch Video</span>
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
