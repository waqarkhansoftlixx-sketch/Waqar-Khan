import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, Check, Copy, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';

interface ContactSectionProps {
  preselectedDiscipline?: string;
  preselectedNote?: string;
}

interface SubmittedInquiry {
  id: string;
  name: string;
  email: string;
  discipline: string;
  brief: string;
  submittedAt: string;
}

const DISCIPLINES = [
  'Graphic Design',
  'Video Editing',
  'Full Brand & Motion',
  'Color & Post',
];

const STUDIO_EMAIL = 'waqarkhanofficial2001@gmail.com';
const STUDIO_PHONE = '+92 315 9687206';
const STORAGE_KEY = 'wk_portfolio_inquiries';

export default function ContactSection({
  preselectedDiscipline,
  preselectedNote,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [discipline, setDiscipline] = useState('Graphic Design');
  const [brief, setBrief] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<SubmittedInquiry | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (preselectedDiscipline && DISCIPLINES.includes(preselectedDiscipline)) {
      setDiscipline(preselectedDiscipline);
    }
    if (preselectedNote) {
      setBrief(`Interested in a project similar to "${preselectedNote}". `);
    }
  }, [preselectedDiscipline, preselectedNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = 'Please enter your name or studio.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!brief.trim() || brief.trim().length < 12) {
      nextErrors.brief = 'Share a quick note on your timeline and goals (at least 12 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      const record: SubmittedInquiry = {
        id: `INQ-${Date.now().toString().slice(-5)}`,
        name: name.trim(),
        email: email.trim(),
        discipline,
        brief: brief.trim(),
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      };

      try {
        const existingRaw = localStorage.getItem(STORAGE_KEY);
        const existing: SubmittedInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
        localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
      } catch {
        // Ignore storage errors in restricted environments
      }

      setSubmittedRecord(record);
      setIsSubmitting(false);
      setErrors({});
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setName('');
    setEmail('');
    setBrief('');
    setErrors({});
  };

  const mailtoHref = submittedRecord
    ? `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
        `[${submittedRecord.discipline}] Project Inquiry from ${submittedRecord.name}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedRecord.name}\nEmail: ${submittedRecord.email}\nDiscipline: ${submittedRecord.discipline}\n\nBrief:\n${submittedRecord.brief}`
      )}`
    : `mailto:${STUDIO_EMAIL}`;

  return (
    <section
      id="contact"
      className="scroll-mt-16 border-t border-slate-200 bg-[#F7F8FB] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-sm font-semibold text-[#084887]">Start a Conversation</p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Have a brand or film project in mind?
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Currently booking design systems, commercial edits, and color grading projects.
                Send a short brief and receive an initial scope and availability reply within one
                business day.
              </p>

              {/* Direct Email & Phone Card */}
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <p className="text-xs font-medium text-slate-500">Direct Email &amp; Phone</p>
                <a
                  href={`mailto:${STUDIO_EMAIL}`}
                  className="mt-2 block break-all font-display text-lg font-semibold text-slate-900 transition-colors hover:text-[#084887]"
                >
                  {STUDIO_EMAIL}
                </a>
                <a
                  href={`tel:${STUDIO_PHONE.replace(/\s+/g, '')}`}
                  className="mt-1 block font-mono text-sm text-slate-600 transition-colors hover:text-[#084887]"
                >
                  {STUDIO_PHONE}
                </a>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCopyEmail}
                    className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-800 hover:text-[#084887] cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#084887]" />
                        <span>Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" />
                        <span>Copy Email Address</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </div>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Peshawar, Pakistan · International Clients</p>
              <p className="mt-1">
                Collaborating with local businesses and international client accounts with a 95%+
                first-round approval rate across Adobe Creative Suite, Premiere Pro, CapCut, and
                Higgsfield AI.
              </p>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.985, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
              {submittedRecord ? (
                <div className="py-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#084887]/10 text-[#084887]">
                    <Check className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900">
                    Inquiry Logged — Thank you, {submittedRecord.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Your project brief has been saved locally and prepared for dispatch. You can
                    also open this pre-filled brief directly in your email client below.
                  </p>

                  <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm">
                    <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
                      <span className="text-slate-500">Reference</span>
                      <span className="font-mono font-medium text-slate-900">
                        {submittedRecord.id}
                      </span>
                    </div>
                    <div className="flex justify-between gap-4 border-b border-slate-200 pb-2.5">
                      <span className="text-slate-500">Discipline</span>
                      <span className="font-semibold text-slate-900">
                        {submittedRecord.discipline}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500">Project Summary</span>
                      <p className="mt-1.5 text-slate-800">{submittedRecord.brief}</p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <motion.a
                      href={mailtoHref}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </motion.a>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReset}
                      className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-xs font-medium text-slate-800 hover:text-[#084887] cursor-pointer"
                    >
                      <span>Send Another Inquiry</span>
                    </motion.button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700">
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                        }}
                        placeholder="Alex Mercer"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#084887] focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600" role="alert">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                        }}
                        placeholder="alex@studio.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 h-11 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#084887] focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600" role="alert">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Discipline Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-slate-700">
                      Project Discipline
                    </span>
                    <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {DISCIPLINES.map((item) => {
                        const active = discipline === item;
                        return (
                          <motion.button
                            key={item}
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setDiscipline(item)}
                            className={`relative min-h-[40px] rounded-xl border px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer overflow-hidden ${
                              active
                                ? 'border-transparent text-white font-semibold'
                                : 'border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-slate-300 hover:text-slate-950'
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-discipline-liquid-pill"
                                transition={{ type: 'spring', stiffness: 450, damping: 34, mass: 0.75 }}
                                className="liquid-glass-active-pill absolute inset-0 rounded-xl"
                                aria-hidden="true"
                              />
                            )}
                            <span className="relative z-10">{item}</span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Brief */}
                  <div>
                    <label htmlFor="contact-brief" className="block text-xs font-semibold text-slate-700">
                      Project Brief &amp; Timeline
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={4}
                      value={brief}
                      onChange={(e) => {
                        setBrief(e.target.value);
                        if (errors.brief) setErrors((prev) => ({ ...prev, brief: '' }));
                      }}
                      placeholder="Tell me about the deliverable scope (e.g. 60s brand launch film, visual identity system, print packaging) and your target launch date."
                      aria-invalid={Boolean(errors.brief)}
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] p-3.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#084887] focus:bg-white focus:outline-none"
                    />
                    {errors.brief && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-600" role="alert">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.brief}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-slate-500">
                      Typical response within 24 hours.
                    </p>
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>{isSubmitting ? 'Sending Inquiry…' : 'Send Inquiry'}</span>
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
