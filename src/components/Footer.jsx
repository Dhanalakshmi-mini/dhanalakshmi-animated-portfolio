import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { NAV_ITEMS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050505] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-2 max-w-sm">
            <a
              href="#home"
              className="inline-flex items-center gap-1 font-display text-2xl font-bold tracking-tight text-white"
            >
              <span>{PERSONAL_INFO.brandLogo}</span>
              <span className="text-[#FF1744]">.</span>
            </a>
            <p className="text-sm text-[#BDBDBD]">
              Crafting scalable full-stack web experiences and intelligent AI-driven solutions.
            </p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-sm text-[#BDBDBD] transition-colors hover:text-[#FF1744]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#BDBDBD] transition-all hover:border-[#FF1744] hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#BDBDBD] transition-all hover:border-[#FF1744] hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              aria-label="Email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#111111] text-[#BDBDBD] transition-all hover:border-[#FF1744] hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>

            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              className="ml-2 inline-flex h-10 items-center gap-1.5 rounded-full bg-[#FF1744] px-4 text-xs font-semibold text-white shadow-[0_0_20px_rgba(255,23,68,0.45)] transition-colors hover:bg-[#D50032]"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Top</span>
            </motion.button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#BDBDBD]/80">
          <p>
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </p>
          <p className="font-mono">{PERSONAL_INFO.location}</p>
        </div>
      </div>
    </footer>
  );
}

