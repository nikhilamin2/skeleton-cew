'use client';

import { motion } from 'motion/react';
import { Award, Cpu, Layers, Sparkles } from 'lucide-react';
import ResilientImage from './ResilientImage';
import { CREW_IMAGES } from '@/lib/crew-images';

const HIGHLIGHTS = [
  {
    title: "India's Got Talent Semi-Finalists",
    detail: 'Recognized on national television for boundary-pushing stage craft.',
    icon: Award,
    accentColor: 'text-[#f5c542]',
  },
  {
    title: 'Creative Dance Performances',
    detail: 'Original movement architecture fused with storytelling and precision.',
    icon: Sparkles,
    accentColor: 'text-[#00d4ff]',
  },
  {
    title: 'Futuristic Entertainment',
    detail: 'Custom-built LED, blacklight, and cybernetic illusion productions.',
    icon: Cpu,
    accentColor: 'text-[#00ff87]',
  },
  {
    title: 'Unique Stage Experiences',
    detail: 'Tailored live spectacles engineered for arenas, brands, and galas.',
    icon: Layers,
    accentColor: 'text-[#ff1e42]',
  },
] as const;

export default function AboutSection() {
  const crewImage = CREW_IMAGES.crew;

  return (
    <section
      id="about"
      className="relative w-full border-t border-white/10 bg-[#040406] py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#f5c542] uppercase">
                The Entertainment Brand
              </p>
              <h2 className="font-display mt-3 text-balance text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
                WE ARE SKELETON
              </h2>
              <p className="font-display mt-3 text-lg font-medium tracking-wide text-[#00d4ff] sm:text-xl">
                &ldquo;Beyond Dance. Beyond Imagination.&rdquo;
              </p>

              <p className="mt-6 text-base leading-relaxed text-slate-300">
                Skeleton Dance Crew is a creative performance and futuristic entertainment
                collective renowned for razor-sharp synchronization, inventive choreography,
                and visually arresting stage concepts. Merging human movement with custom
                illuminated hardware, we transform live stages into immersive theatrical worlds.
              </p>
            </div>

            {/* 4 Highlight Rows */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-[#0b0c12] p-5 transition-colors duration-200 hover:border-white/25"
                  >
                    <Icon className={`h-5 w-5 ${item.accentColor}`} aria-hidden="true" />
                    <h3 className="font-display mt-3 text-sm font-bold tracking-wide text-white uppercase">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Stage Visual Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="group relative min-h-[380px] h-full w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0b0c12]">
              <ResilientImage
                src={crewImage.src}
                alt={crewImage.alt}
                title="Skeleton Dance Crew"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#040406] via-[#040406]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-display text-xs font-semibold tracking-[0.22em] text-[#f5c542] uppercase">
                  National Television Recognition
                </p>
                <p className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
                  India&apos;s Got Talent Semi-Finalists
                </p>
                <p className="mt-1 text-sm text-slate-300">
                  Engineered for arena concerts, corporate launches, and premier live broadcasts.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
