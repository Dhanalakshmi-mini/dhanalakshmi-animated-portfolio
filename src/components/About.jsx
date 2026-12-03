import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { GraduationCap, Award, MapPin, Languages, User } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../data/portfolioData';

export default function About() {
  const prefersReducedMotion = useReducedMotion();

  const stats = [
    { value: '8.57', label: 'Current CGPA' },
    { value: '86%', label: 'Class XII Score' },
    { value: '4+', label: 'Featured Projects' },
    { value: '2', label: 'Internships' },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-28 bg-[#050505] overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[1px] w-3/4 bg-gradient-to-r from-transparent via-[#FF1744]/40 to-transparent"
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
            <User className="h-3.5 w-3.5" />
            <span>About Me</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Building Scalable Software &amp; <span className="text-[#FF1744]">Intelligent Experiences</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="rounded-3xl border border-white/10 bg-[#111111]/85 p-7 sm:p-8 shadow-2xl backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-5 border-b border-white/10">
                <div>
                  <h3 className="font-display text-2xl font-bold text-white">{PERSONAL_INFO.name}</h3>
                  <p className="text-sm text-[#FF1744] font-medium mt-0.5">
                    Full Stack Developer &amp; AI Enthusiast
                  </p>
                </div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050505] px-3.5 py-1.5 text-xs text-[#BDBDBD]">
                  <MapPin className="h-3.5 w-3.5 text-[#FF1744]" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
              </div>

              <p className="text-base sm:text-lg leading-relaxed text-[#BDBDBD]">
                {PERSONAL_INFO.careerObjective}
              </p>

              <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#BDBDBD]">
                  <Languages className="h-4 w-4 text-[#FF1744]" />
                  Languages:
                </span>
                {PERSONAL_INFO.languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="rounded-full border border-white/10 bg-[#050505] px-3.5 py-1 text-xs font-medium text-white"
                  >
                    {lang.name} <span className="text-[#BDBDBD]">({lang.level})</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#111111] p-5 text-center transition-all duration-300 hover:border-[#FF1744]/60 hover:shadow-[0_0_28px_rgba(255,23,68,0.22)]"
                >
                  <div
                    className="pointer-events-none absolute -right-4 -top-4 h-12 w-12 rounded-full bg-[#FF1744]/15 blur-xl transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="font-display text-2xl sm:text-3xl font-bold text-[#FF1744] drop-shadow-[0_0_12px_rgba(255,23,68,0.45)]">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[#BDBDBD]">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-5"
          >
            <div className="flex items-center gap-2.5 mb-2">
              <GraduationCap className="h-5 w-5 text-[#FF1744]" />
              <h3 className="font-display text-xl font-semibold text-white">Academic Background</h3>
            </div>

            {EDUCATION.map((edu, index) => (
              <motion.article
                key={edu.degree}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative rounded-3xl border border-white/10 bg-[#111111]/90 p-6 sm:p-7 transition-all duration-300 hover:border-[#FF1744]/50 hover:shadow-[0_12px_36px_-10px_rgba(255,23,68,0.28)]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="inline-block rounded-full border border-[#FF1744]/35 bg-[#FF1744]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF1744]">
                      {edu.period}
                    </span>
                    <h4 className="font-display text-xl font-bold text-white group-hover:text-[#FF1744] transition-colors">
                      {edu.degree}
                    </h4>
                    <p className="text-sm sm:text-base font-medium text-white/90">
                      {edu.institution}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 rounded-2xl border border-[#FF1744]/30 bg-[#050505] px-4 py-2.5">
                    <Award className="h-4 w-4 text-[#FF1744]" />
                    <div className="text-right">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-[#BDBDBD]">
                        {edu.metricLabel}
                      </p>
                      <p className="font-display text-lg font-bold text-white">{edu.metricValue}</p>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#BDBDBD]">{edu.highlights}</p>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

