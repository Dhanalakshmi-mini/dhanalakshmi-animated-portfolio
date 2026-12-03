import React, { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FolderGit2,
  Github,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Eye,
  Utensils,
  BookOpen,
  Link2,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

function ProjectVisual({ theme, title }) {
  const configs = {
    ai: {
      icon: Eye,
      label: 'MULTIMODAL AGENT NETWORK',
      nodes: ['Vision', 'NLP', 'Twin'],
    },
    web: {
      icon: Utensils,
      label: 'REAL-TIME FIREBASE SYNC',
      nodes: ['Auth', 'Recipes', 'Cloud'],
    },
    edtech: {
      icon: BookOpen,
      label: 'PERN ASSISTIVE LEARNING',
      nodes: ['React', 'Express', 'Postgres'],
    },
    blockchain: {
      icon: Link2,
      label: 'GANACHE + ML LEDGER',
      nodes: ['Block', 'ML Rank', 'Supabase'],
    },
  };

  const config = configs[theme] || configs.ai;
  const Icon = config.icon;

  return (
    <div
      className="relative h-52 w-full overflow-hidden bg-gradient-to-br from-[#18070B] via-[#0B0B0B] to-[#050505] border-b border-white/10"
      aria-label={`${title} architecture preview`}
    >
      <div
        className="absolute inset-0 bg-cyber-grid opacity-70 transition-transform duration-700 group-hover:scale-110"
        aria-hidden="true"
      />
      <div
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full bg-[#FF1744]/25 blur-3xl transition-transform duration-700 group-hover:scale-125"
        aria-hidden="true"
      />
      <div
        className="absolute -left-10 -bottom-10 h-36 w-36 rounded-full bg-[#D50032]/20 blur-2xl"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 400 180"
        className="absolute inset-0 h-full w-full opacity-45 transition-transform duration-700 group-hover:scale-105"
        aria-hidden="true"
      >
        <circle cx="310" cy="70" r="56" fill="none" stroke="#FF1744" strokeWidth="1" strokeDasharray="5 5" />
        <circle cx="310" cy="70" r="36" fill="none" stroke="#FF1744" strokeWidth="1" strokeOpacity="0.6" />
        <path
          d="M 30 135 Q 140 50 250 115 T 380 45"
          fill="none"
          stroke="#FF1744"
          strokeWidth="1.5"
          strokeOpacity="0.55"
        />
      </svg>

      <div className="relative z-10 flex h-full flex-col justify-between p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full border border-[#FF1744]/40 bg-[#050505]/80 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-[#FF1744] backdrop-blur-sm">
            {config.label}
          </span>
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#FF1744]/40 bg-[#111111]/90 text-[#FF1744] shadow-[0_0_24px_rgba(255,23,68,0.35)] transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <div className="flex items-center gap-2">
          {config.nodes.map((node, i) => (
            <React.Fragment key={node}>
              <span className="rounded-lg border border-white/15 bg-[#050505]/85 px-2.5 py-1 font-mono text-[11px] text-white/90 backdrop-blur-sm">
                {node}
              </span>
              {i < config.nodes.length - 1 && (
                <span className="h-[1px] w-4 bg-[#FF1744]/70" aria-hidden="true" />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 220, damping: 24 });
  const springY = useSpring(y, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(springY, [-0.5, 0.5], [5, -5]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-5, 5]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={
        prefersReducedMotion
          ? undefined
          : {
            rotateX,
            rotateY,
            transformPerspective: 1000,
          }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#111111]/95 transition-colors duration-300 hover:border-[#FF1744]/60 hover:shadow-[0_18px_50px_-15px_rgba(255,23,68,0.35)]"
    >
      <ProjectVisual theme={project.theme} title={project.title} />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#FF1744]">
          {project.subtitle}
        </p>

        <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-[#FF1744] transition-colors">
          {project.title}
        </h3>

        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#BDBDBD]">
          {project.summary}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-[#050505] px-2.5 py-1 font-mono text-xs text-white/90 transition-colors group-hover:border-[#FF1744]/35"
            >
              {tech}
            </span>
          ))}
        </div>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28 }}
              className="overflow-hidden"
            >
              <div className="mt-5 pt-4 border-t border-white/10 space-y-2.5">
                {project.details.map((detail, idx) => (
                  <p key={idx} className="flex items-start gap-2.5 text-sm text-[#BDBDBD]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1744]" />
                    <span>{detail}</span>
                  </p>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              title={
                project.githubIsPlaceholder
                  ? 'GitHub profile (repository link configurable in portfolioData.js)'
                  : 'View source code on GitHub'
              }
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF1744] to-[#D50032] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-[0_0_20px_rgba(255,23,68,0.4)] transition-all duration-300 hover:shadow-[0_0_28px_rgba(255,23,68,0.75)] hover:-translate-y-0.5"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#050505] px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:border-[#FF1744] hover:text-[#FF1744]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050505] px-3.5 py-2 text-xs font-medium text-[#BDBDBD] transition-colors hover:border-[#FF1744]/50 hover:text-white"
          >
            <span>{expanded ? 'Less Details' : 'Project Details'}</span>
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="projects" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -translate-x-1/2 h-[420px] w-[420px] rounded-full bg-[#FF1744]/8 blur-[140px]"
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
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>Featured Work</span>
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Selected <span className="text-[#FF1744]">Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#BDBDBD]">
            Real-world full-stack, accessibility, EdTech, and blockchain + AI applications built
            with modern architectures.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

