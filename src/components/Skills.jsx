import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  Code2,
  Cpu,
  Wrench,
  Sparkles,
  Layers,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const CATEGORY_ICONS = {
  layout: Layout,
  server: Server,
  database: Database,
  code: Code2,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: Sparkles,
};

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full bg-[#FF1744]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
        >
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF1744]">
              <Layers className="h-3.5 w-3.5" />
              <span>Technical Stack</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Skills &amp; <span className="text-[#FF1744]">Capabilities</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#BDBDBD]">
            Core full-stack web technologies, relational and cloud databases, programming languages,
            and modern AI systems I work with.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, index) => {
            const Icon = CATEGORY_ICONS[group.iconKey] || Code2;
            const isLastOdd =
              SKILL_CATEGORIES.length % 3 === 1 && index === SKILL_CATEGORIES.length - 1;

            return (
              <motion.div
                key={group.category}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111111]/90 p-7 transition-all duration-300 hover:border-[#FF1744]/70 hover:shadow-[0_0_35px_rgba(255,23,68,0.22)] ${isLastOdd ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FF1744] to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                />

                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#FF1744]/30 bg-[#FF1744]/10 text-[#FF1744] transition-all duration-300 group-hover:bg-[#FF1744] group-hover:text-white group-hover:shadow-[0_0_20px_rgba(255,23,68,0.6)]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white group-hover:text-[#FF1744] transition-colors">
                      {group.category}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-[#BDBDBD]">{group.description}</p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#050505] px-3.5 py-2 text-xs sm:text-sm font-medium text-white transition-all duration-200 hover:border-[#FF1744]/60 hover:bg-[#FF1744]/10 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#FF1744]" aria-hidden="true" />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

