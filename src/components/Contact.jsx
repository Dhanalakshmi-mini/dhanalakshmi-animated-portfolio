import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Send,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const prefersReducedMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (notice) {
      setNotice(null);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const mailSubject = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const mailBody = encodeURIComponent(
      `Hi Dhanalakshmi,\n\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${mailSubject}&body=${mailBody}`;

    window.location.href = mailtoUrl;

    setNotice({
      type: 'info',
      text: `Your default email client has been prompted to compose a message to ${PERSONAL_INFO.email}. Direct server delivery is not configured—please send via your email app or copy my email address directly.`,
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const contactItems = [
    {
      label: 'Email',
      value: PERSONAL_INFO.email,
      href: `mailto:${PERSONAL_INFO.email}`,
      icon: Mail,
    },
    {
      label: 'Phone',
      value: PERSONAL_INFO.phone,
      href: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
      icon: Phone,
    },
    {
      label: 'Location',
      value: PERSONAL_INFO.location,
      href: null,
      icon: MapPin,
    },
  ];

  return (
    <section id="contact" className="relative py-24 sm:py-28 bg-[#080808] overflow-hidden">
      <div
        className="pointer-events-none absolute left-1/4 top-1/3 h-[380px] w-[380px] rounded-full bg-[#FF1744]/10 blur-[140px]"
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
            <Mail className="h-3.5 w-3.5" />
            <span>Get In Touch</span>
          </div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Let&apos;s Work <span className="text-[#FF1744]">Together</span>
          </h2>
          <p className="mt-3 text-base text-[#BDBDBD]">
            Open to Full Stack Developer internships, software engineering roles, and AI/MERN
            collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-3xl border border-white/10 bg-[#111111]/90 p-7 space-y-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">{PERSONAL_INFO.name}</h3>
                <p className="mt-1 text-sm text-[#BDBDBD]">
                  Full Stack Developer • B.Tech IT Student
                </p>
              </div>

              <div className="space-y-4">
                {contactItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#050505] p-4 transition-colors hover:border-[#FF1744]/40"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FF1744]/10 text-[#FF1744]">
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[#BDBDBD]">
                            {item.label}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="block truncate text-sm sm:text-base font-medium text-white hover:text-[#FF1744] transition-colors"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="truncate text-sm sm:text-base font-medium text-white">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>

                      {item.label === 'Email' && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label="Copy email address"
                          className="shrink-0 rounded-lg border border-white/10 bg-[#111111] p-2 text-[#BDBDBD] transition-colors hover:border-[#FF1744]/50 hover:text-white"
                        >
                          {copiedEmail ? (
                            <Check className="h-4 w-4 text-[#FF1744]" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 border-t border-white/10">
                <p className="font-mono text-xs uppercase tracking-wider text-[#BDBDBD] mb-3">
                  Social Profiles
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={PERSONAL_INFO.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm font-medium text-white transition-all hover:border-[#FF1744] hover:bg-[#FF1744]/10"
                  >
                    <Linkedin className="h-4 w-4 text-[#FF1744]" />
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#BDBDBD]" />
                  </a>
                  <a
                    href={PERSONAL_INFO.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm font-medium text-white transition-all hover:border-[#FF1744] hover:bg-[#FF1744]/10"
                  >
                    <Github className="h-4 w-4 text-[#FF1744]" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#BDBDBD]" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-white/10 bg-[#111111]/90 p-7 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-white mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className={`w-full rounded-xl border bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#BDBDBD]/45 outline-none transition-colors ${errors.name
                      ? 'border-[#FF1744]'
                      : 'border-white/15 focus:border-[#FF1744]'
                      }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-white mb-2">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#BDBDBD]/45 outline-none transition-colors ${errors.email
                      ? 'border-[#FF1744]'
                      : 'border-white/15 focus:border-[#FF1744]'
                      }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                      <AlertCircle className="h-3.5 w-3.5" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-white mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship Opportunity / Project Collaboration"
                  className={`w-full rounded-xl border bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#BDBDBD]/45 outline-none transition-colors ${errors.subject
                    ? 'border-[#FF1744]'
                    : 'border-white/15 focus:border-[#FF1744]'
                    }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-white mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your opportunity or project..."
                  className={`w-full resize-y rounded-xl border bg-[#050505] px-4 py-3 text-sm text-white placeholder-[#BDBDBD]/45 outline-none transition-colors ${errors.message
                    ? 'border-[#FF1744]'
                    : 'border-white/15 focus:border-[#FF1744]'
                    }`}
                />
                {errors.message && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-[#FF1744]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {notice && (
                <div
                  role="status"
                  className="rounded-xl border border-[#FF1744]/40 bg-[#FF1744]/10 p-4 text-xs sm:text-sm text-white/90"
                >
                  {notice.text}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#BDBDBD]">
                  Opens your email app with a pre-filled draft to{' '}
                  <span className="text-white">{PERSONAL_INFO.email}</span>
                </p>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF1744] to-[#D50032] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(255,23,68,0.45)] transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,23,68,0.75)] hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

