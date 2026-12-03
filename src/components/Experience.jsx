import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, Building2, CheckCircle2 } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 75%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative py-24 sm:py-28 bg-[#050505] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute left-0 bottom-1/4 h-[350px] w-[350px] rounded-full bg-[#D50032]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="mb-16 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[#FF1744]">
            <Briefcase className="h-3.5 w-3.5" />
            <span>Career Journey</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Professional <span className="text-[#FF1744]">Experience</span>
          </h2>
        </motion.div>

        <div className="relative pl-8 sm:pl-12">
          <div
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] bg-white/10"
            aria-hidden="true"
          />

          <motion.div
            style={prefersReducedMotion ? undefined : { scaleY: lineScaleY, originY: 0 }}
            className="absolute left-3 sm:left-5 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#FF1744] via-[#FF1744] to-[#D50032] shadow-[0_0_16px_rgba(255,23,68,0.85)]"
            aria-hidden="true"
          />

          <div className="space-y-10">
            {EXPERIENCES.map((exp, index) => (
              <motion.article
                key={exp.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.12 }}
                className="relative"
              >
                <div
                  className="absolute -left-[29px] sm:-left-[37px] top-7 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FF1744] bg-[#050505] shadow-[0_0_16px_rgba(255,23,68,0.8)]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 rounded-full bg-[#FF1744]" />
                </div>

                <div className="group rounded-3xl border border-white/10 bg-[#111111]/90 p-6 sm:p-8 transition-all duration-300 hover:border-[#FF1744]/55 hover:shadow-[0_12px_40px_-10px_rgba(255,23,68,0.28)]">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-block rounded-full border border-[#FF1744]/35 bg-[#FF1744]/10 px-3 py-1 font-mono text-xs font-semibold text-[#FF1744]">
                        {exp.type}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-bold text-white group-hover:text-[#FF1744] transition-colors">
                        {exp.role}
                      </h3>
                      <div className="mt-1.5 flex items-center gap-2 text-sm sm:text-base font-medium text-white/90">
                        <Building2 className="h-4 w-4 text-[#FF1744]" />
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#050505] px-4 py-2 text-xs font-mono text-[#BDBDBD]">
                      <Calendar className="h-3.5 w-3.5 text-[#FF1744]" />
                      <span>{exp.duration}</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-[#BDBDBD]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FF1744]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap gap-2">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-[#050505] px-3 py-1 font-mono text-xs text-white/85"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

