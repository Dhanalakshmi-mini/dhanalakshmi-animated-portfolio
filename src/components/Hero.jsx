import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Download, Github, Linkedin, Mail, Send, Sparkles } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const FloatingElements = lazy(() => import('./FloatingElements'));

function TypingRoles({ roles }) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timeout;

    if (!isDeleting && displayText === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1700);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const step = isDeleting ? 42 : 78;
      timeout = setTimeout(() => {
        setDisplayText((prev) =>
          isDeleting ? currentRole.slice(0, prev.length - 1) : currentRole.slice(0, prev.length + 1)
        );
      }, step);
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, roleIndex, roles, prefersReducedMotion]);

  return (
    <span className="inline-flex items-center font-display font-bold text-[#FF1744]">
      <span>{displayText}</span>
      {!prefersReducedMotion && (
        <span
          className="ml-1 inline-block h-7 w-[3px] animate-pulse rounded-full bg-[#FF1744] shadow-[0_0_10px_#FF1744]"
          aria-hidden="true"
        />
      )}
    </span>
  );
}

export default function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const portraitX = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const portraitY = useTransform(springY, [-0.5, 0.5], [-12, 12]);
  const ringX = useTransform(springX, [-0.5, 0.5], [16, -16]);
  const ringY = useTransform(springY, [-0.5, 0.5], [16, -16]);

  const handleMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const socialLinks = [
    {
      label: 'GitHub',
      href: PERSONAL_INFO.github,
      icon: Github,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: PERSONAL_INFO.linkedin,
      icon: Linkedin,
      external: true,
    },
    {
      label: 'Email',
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[#050505]"
    >
      <div className="pointer-events-none absolute inset-0 bg-cyber-grid opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute right-[-10%] top-1/2 -translate-y-1/2 h-[620px] w-[620px] rounded-full bg-[#FF1744]/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute left-[-12%] top-1/4 h-[380px] w-[380px] rounded-full bg-[#D50032]/10 blur-[120px]"
        aria-hidden="true"
      />

      <Suspense fallback={null}>
        <FloatingElements />
      </Suspense>

      <div
        className="pointer-events-none hidden xl:flex flex-col items-center gap-4 absolute left-6 top-1/2 -translate-y-1/2 z-10 select-none"
        aria-hidden="true"
      >
        <span className="h-14 w-[1px] bg-gradient-to-b from-transparent to-[#FF1744]" />
        <span className="writing-vertical-rl rotate-180 font-mono text-xs tracking-[0.45em] uppercase text-[#BDBDBD]/60">
          PORTFOLIO <span className="text-[#FF1744]">DESIGN</span>
        </span>
        <span className="h-14 w-[1px] bg-gradient-to-t from-transparent to-[#FF1744]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 xl:pl-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#FF1744]/35 bg-[#111111]/90 px-4 py-1.5 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#FF1744]" />
              <span className="font-mono text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#BDBDBD]">
                {PERSONAL_INFO.greeting}
              </span>
            </div>

            <div className="space-y-3">
              <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                Hi, I&apos;m{' '}
                <span className="relative inline-block bg-gradient-to-r from-white via-white to-[#FF1744] bg-clip-text text-transparent">
                  {PERSONAL_INFO.firstName}
                </span>
              </h1>

              <div className="text-xl sm:text-2xl lg:text-3xl font-medium text-[#BDBDBD] min-h-[2.5rem] flex flex-wrap items-center gap-2">
                <span>I&apos;m a</span>
                <TypingRoles roles={PERSONAL_INFO.roles} />
              </div>
            </div>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#BDBDBD]">
              {PERSONAL_INFO.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#FF1744] to-[#D50032] px-7 py-3.5 text-sm sm:text-base font-semibold text-white shadow-[0_0_30px_rgba(255,23,68,0.45)] transition-all duration-300 hover:shadow-[0_0_45px_rgba(255,23,68,0.8)] hover:-translate-y-0.5"
              >
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>Hire Me</span>
              </a>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFileName}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#111111]/80 px-7 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#FF1744] hover:bg-[#FF1744]/10 hover:shadow-[0_0_24px_rgba(255,23,68,0.25)] hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4 text-[#FF1744] transition-transform duration-300 group-hover:translate-y-0.5" />
                <span>Download Resume</span>
              </a>
            </div>

            <div className="flex items-center gap-4 pt-3">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#BDBDBD]/70">
                Connect
              </span>
              <span className="h-[1px] w-8 bg-white/15" aria-hidden="true" />
              <div className="flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.label}
                      title={social.label}
                      className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#111111] text-[#BDBDBD] transition-all duration-300 hover:border-[#FF1744] hover:bg-[#FF1744] hover:text-white hover:shadow-[0_0_24px_rgba(255,23,68,0.65)] hover:-translate-y-1"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative flex items-center justify-center w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] xl:w-[460px] xl:h-[460px]">
              <div
                className="absolute inset-2 rounded-full bg-[#FF1744]/25 blur-3xl animate-pulse-glow"
                aria-hidden="true"
              />

              <motion.svg
                style={prefersReducedMotion ? undefined : { x: ringX, y: ringY }}
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full animate-spin-slow"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="194"
                  fill="none"
                  stroke="#FF1744"
                  strokeWidth="1.5"
                  strokeDasharray="10 12"
                  strokeOpacity="0.65"
                />
              </motion.svg>

              <svg
                viewBox="0 0 400 400"
                className="absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] animate-spin-reverse-slow"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="url(#heroRingGrad)"
                  strokeWidth="3"
                  strokeDasharray="95 60 35 120"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="heroRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FF1744" />
                    <stop offset="50%" stopColor="#D50032" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#FF1744" />
                  </linearGradient>
                </defs>
              </svg>

              {!prefersReducedMotion && (
                <>
                  <motion.span
                    animate={{ y: [-8, 8, -8], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -top-2 right-12 h-3.5 w-3.5 rounded-full bg-[#FF1744] shadow-[0_0_16px_#FF1744]"
                    aria-hidden="true"
                  />
                  <motion.span
                    animate={{ y: [10, -10, 10], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute bottom-6 -left-1 h-2.5 w-2.5 rounded-full bg-white shadow-[0_0_12px_#FFFFFF]"
                    aria-hidden="true"
                  />
                  <motion.span
                    animate={{ x: [-6, 6, -6], opacity: [0.5, 0.95, 0.5] }}
                    transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-1/3 -right-3 h-2.5 w-2.5 rounded-full bg-[#FF1744] shadow-[0_0_14px_#FF1744]"
                    aria-hidden="true"
                  />
                </>
              )}

              <motion.div
                style={prefersReducedMotion ? undefined : { x: portraitX, y: portraitY }}
                animate={prefersReducedMotion ? undefined : { y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative flex items-center justify-center w-[80%] h-[80%] rounded-full bg-gradient-to-br from-[#FF1744] via-[#E50038] to-[#8E001C] p-2.5 shadow-[0_0_65px_rgba(255,23,68,0.55)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-full border-4 border-[#050505] bg-[#111111] shadow-inner">
                  <div
                    className="pointer-events-none absolute inset-0 z-10 rounded-full ring-2 ring-inset ring-[#FF1744]/40"
                    aria-hidden="true"
                  />
                  <img
                    src={PERSONAL_INFO.photo}
                    alt="Dhanalakshmi S — Full Stack Developer"
                    loading="eager"
                    decoding="async"
                    className="h-full w-full object-cover object-[50%_38%] scale-[1.03] transition-transform duration-700 hover:scale-[1.06]"
                  />
                </div>
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="absolute -bottom-2 left-2 sm:left-4 z-20 rounded-2xl border border-white/15 bg-[#111111]/90 px-4 py-2.5 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF1744] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF1744]" />
                  </span>
                  <div className="text-left">
                    <p className="text-xs font-semibold text-white">B.Tech IT &apos;27 • CGPA 8.57</p>
                    <p className="text-[11px] text-[#BDBDBD]">Open to Full Stack &amp; AI Roles</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

