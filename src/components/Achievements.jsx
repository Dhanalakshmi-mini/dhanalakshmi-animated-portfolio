import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Trophy, Award, BadgeCheck, Sparkles } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export default function Achievements() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="achievements" className="relative py-24 sm:py-28 bg-[#050505] overflow-hidden">
      <div
        className="pointer-events-none absolute right-1/4 bottom-0 h-[360px] w-[360px] rounded-full bg-[#FF1744]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF1744]">
            <Trophy className="h-3.5 w-3.5" />
            <span>Recognition &amp; Credentials</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Certifications &amp; <span className="text-[#FF1744]">Achievements</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#FF1744]" />
              <h3 className="font-display text-xl font-semibold text-white">Key Achievements</h3>
            </div>

            {ACHIEVEMENTS.map((item, idx) => (
              <motion.article
                key={item.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111]/90 p-6 sm:p-7 transition-all duration-300 hover:border-[#FF1744]/65 hover:shadow-[0_0_38px_rgba(255,23,68,0.22)]"
              >
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#FF1744]/15 blur-2xl opacity-60 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FF1744]/35 bg-[#FF1744]/10 text-[#FF1744] shadow-[0_0_20px_rgba(255,23,68,0.25)]">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full border border-[#FF1744]/40 bg-[#FF1744]/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#FF1744]">
                        <Sparkles className="h-3 w-3" />
                        {item.badge}
                      </span>
                      <h4 className="mt-2 font-display text-lg sm:text-xl font-bold text-white group-hover:text-[#FF1744] transition-colors">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-white/85">{item.organization}</p>
                    </div>
                  </div>
                </div>

                <p className="relative z-10 mt-4 text-sm sm:text-base leading-relaxed text-[#BDBDBD]">
                  {item.description}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5">
              <BadgeCheck className="h-5 w-5 text-[#FF1744]" />
              <h3 className="font-display text-xl font-semibold text-white">Certifications</h3>
            </div>

            <div className="space-y-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  whileHover={prefersReducedMotion ? undefined : { x: 4 }}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#111111]/90 p-5 transition-all duration-300 hover:border-[#FF1744]/60 hover:shadow-[0_0_28px_rgba(255,23,68,0.2)]"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#FF1744]/30 bg-[#050505] text-[#FF1744] transition-colors group-hover:bg-[#FF1744] group-hover:text-white">
                      <BadgeCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#FF1744]">
                        {cert.tag}
                      </p>
                      <h4 className="font-display text-lg font-bold text-white">{cert.title}</h4>
                      <p className="text-sm text-[#BDBDBD]">{cert.issuer}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

