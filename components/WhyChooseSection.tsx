'use client';

import { motion } from 'motion/react';
import { Award, Cpu, Sparkles, Theater, Users, Zap } from 'lucide-react';
import TiltCard from './TiltCard';
import { WHY_CHOOSE_PILLARS, type NeonAccent, type WhyChooseItem } from '@/lib/crew-data';

const ICON_MAP: Record<WhyChooseItem['iconName'], typeof Award> = {
  trophy: Award,
  sparkles: Sparkles,
  users: Users,
  cpu: Cpu,
  stage: Theater,
  zap: Zap,
};

const ACCENT_STYLES: Record<
  NeonAccent,
  { icon: string; borderHover: string; number: string }
> = {
  gold: {
    icon: 'text-[#f5c542] border-[#f5c542]/30 bg-[#f5c542]/10',
    borderHover: 'hover:border-[#f5c542]/70',
    number: 'text-[#f5c542]',
  },
  blue: {
    icon: 'text-[#00d4ff] border-[#00d4ff]/30 bg-[#00d4ff]/10',
    borderHover: 'hover:border-[#00d4ff]/70',
    number: 'text-[#00d4ff]',
  },
  green: {
    icon: 'text-[#00ff87] border-[#00ff87]/30 bg-[#00ff87]/10',
    borderHover: 'hover:border-[#00ff87]/70',
    number: 'text-[#00ff87]',
  },
  red: {
    icon: 'text-[#ff1e42] border-[#ff1e42]/30 bg-[#ff1e42]/10',
    borderHover: 'hover:border-[#ff1e42]/70',
    number: 'text-[#ff1e42]',
  },
  purple: {
    icon: 'text-[#a78bfa] border-[#8b5cf6]/30 bg-[#8b5cf6]/10',
    borderHover: 'hover:border-[#8b5cf6]/70',
    number: 'text-[#a78bfa]',
  },
};

export default function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="relative w-full border-t border-white/10 bg-[#050508] py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold tracking-[0.28em] text-[#f5c542] uppercase">
            Production Standard
          </p>
          <h2 className="font-display mt-3 text-balance text-3xl font-extrabold tracking-tight text-white uppercase sm:text-5xl">
            WHY CHOOSE SKELETON?
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Built for producers, event agencies, and luxury brands that demand zero-compromise
            stage execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = ICON_MAP[pillar.iconName];
            const style = ACCENT_STYLES[pillar.accent];

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(idx * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <TiltCard maxTilt={5} className="h-full">
                  <div
                    className={`flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0c12] p-7 transition-colors duration-200 ${style.borderHover}`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.icon}`}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <span
                          className={`font-mono-num text-xs font-bold tracking-widest ${style.number}`}
                        >
                          {pillar.index}.
                        </span>
                      </div>

                      <h3 className="font-display mt-5 text-lg font-bold tracking-tight text-white sm:text-xl">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
