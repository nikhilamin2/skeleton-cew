'use client';

import { motion } from 'motion/react';
import { Award, ArrowDown, Calendar, Sparkles } from 'lucide-react';
import HeroThreeStage from './HeroThreeStage';
import { BRAND_CONFIG } from '@/lib/crew-data';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#040406] px-4 pt-24 pb-16 sm:px-6 lg:px-8"
    >
      {/* 3D Futuristic Stage Canvas */}
      <HeroThreeStage />

      {/* Atmospheric Spotlight & Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(4,4,6,0.58)_0%,rgba(4,4,6,0.28)_38%,rgba(4,4,6,0.08)_68%,#040406_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#040406] to-transparent"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center">
        {/* TOP ACHIEVEMENT LOCKUP — INDIA'S GOT TALENT SEMI-FINALISTS */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col items-center"
        >
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-[#f5c542]" />
            <Award
              className="h-6 w-6 text-[#f5c542] drop-shadow-[0_0_12px_rgba(245,197,66,0.65)]"
              aria-hidden="true"
            />
            <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-[#f5c542]" />
          </div>

          <div className="relative px-4 py-2">
            <p className="font-display text-lg font-extrabold tracking-[0.26em] text-[#f5c542] uppercase drop-shadow-[0_0_24px_rgba(245,197,66,0.45)] sm:text-2xl md:text-3xl">
              {BRAND_CONFIG.achievementTop}
            </p>
            <p className="mt-1 font-display text-2xl font-extrabold tracking-[0.22em] text-white uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.35)] sm:text-4xl md:text-5xl">
              {BRAND_CONFIG.achievementBottom}
            </p>
          </div>
          <div className="mt-2 h-[1px] w-48 bg-gradient-to-r from-transparent via-[#f5c542]/70 to-transparent sm:w-72" />
        </motion.div>

        {/* BRAND IDENTITY */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 flex items-center gap-3"
        >
          <span className="h-[1px] w-6 bg-[#00d4ff]/70" />
          <span className="font-display text-sm font-bold tracking-[0.34em] text-[#00d4ff] uppercase sm:text-base">
            {BRAND_CONFIG.name}
          </span>
          <span className="h-[1px] w-6 bg-[#00d4ff]/70" />
        </motion.div>

        {/* MAIN HEADLINE */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-display max-w-4xl text-balance text-4xl font-extrabold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl"
        >
          <span className="bg-gradient-to-b from-white via-white to-slate-300 bg-clip-text text-transparent">
            BEYOND YOUR{' '}
          </span>
          <span className="bg-gradient-to-r from-[#00d4ff] via-[#00ff87] to-[#f5c542] bg-clip-text text-transparent">
            IMAGINATION
          </span>
        </motion.h1>

        {/* SUPPORTING HEADLINE */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-5 max-w-2xl text-base font-normal tracking-wide text-slate-300 sm:text-xl"
        >
          &ldquo;{BRAND_CONFIG.supportingHeadline}&rdquo;
        </motion.p>

        {/* TWO PREMIUM CTA BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-9 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row"
        >
          <a
            href="#performances"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md bg-gradient-to-r from-[#00d4ff] to-[#00ff87] px-7 py-3.5 font-display text-sm font-bold tracking-[0.12em] text-black uppercase shadow-[0_0_28px_rgba(0,212,255,0.35)] transition-all duration-150 hover:brightness-110 hover:shadow-[0_0_38px_rgba(0,212,255,0.55)] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Explore Performances</span>
          </a>

          <a
            href="#contact"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md border border-[#f5c542]/70 bg-[#0b0c12]/90 px-7 py-3.5 font-display text-sm font-bold tracking-[0.12em] text-[#f5c542] uppercase transition-all duration-150 hover:border-[#f5c542] hover:bg-[#f5c542] hover:text-black hover:shadow-[0_0_28px_rgba(245,197,66,0.35)] sm:w-auto whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f5c542]"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Book Our Crew</span>
          </a>
        </motion.div>

        {/* Scroll Cue */}
        <motion.a
          href="#about"
          aria-label="Scroll to About Skeleton Dance Crew"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-14 inline-flex flex-col items-center gap-2 text-xs font-medium tracking-[0.2em] text-slate-400 uppercase transition-colors hover:text-[#00d4ff]"
        >
          <span>Discover The Experience</span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </motion.a>
      </div>
    </section>
  );
}
