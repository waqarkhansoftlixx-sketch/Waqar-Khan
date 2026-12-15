import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import {
  CV_EDUCATION,
  CV_EXPERIENCE,
  CV_PROFILE,
  CV_SKILL_CATEGORIES,
} from '../data/cvData';
import ScrollInfographics from './ScrollInfographics';

interface AboutPageProps {
  onStartProject: () => void;
}

export default function AboutPage({ onStartProject }: AboutPageProps) {
  return (
    <div id="about" className="scroll-mt-16 bg-white text-slate-900">
      {/* About Header & Summary */}
      <section className="border-b border-slate-200 pt-16 pb-16 lg:pt-20 lg:pb-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* Left 7 Cols: Identity & Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="text-sm font-semibold text-[#084887]">
                About Me · {CV_PROFILE.specialty}
              </p>
              <h1
                className="mt-3 font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                {CV_PROFILE.name} — {CV_PROFILE.title}
              </h1>

              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                {CV_PROFILE.summary}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  onClick={onStartProject}
                  className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>

            {/* Right 5 Cols: Direct Contact & Coordinates Card */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(4px)' }}
              whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7 lg:col-span-5"
            >
              <p className="text-xs font-semibold text-[#084887]">Profile Coordinates</p>
              <div className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3 border-b border-slate-200 pb-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#084887]" />
                  <div>
                    <p className="text-xs text-slate-500">Location</p>
                    <p className="mt-0.5 font-medium text-slate-900">{CV_PROFILE.location}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-b border-slate-200 pb-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#084887]" />
                  <div>
                    <p className="text-xs text-slate-500">Phone / WhatsApp</p>
                    <a
                      href={`tel:${CV_PROFILE.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 block font-mono text-slate-900 transition-colors hover:text-[#084887]"
                    >
                      {CV_PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#084887]" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Direct Email</p>
                    <a
                      href={`mailto:${CV_PROFILE.email}`}
                      className="mt-0.5 block break-all font-medium text-slate-900 transition-colors hover:text-[#084887]"
                    >
                      {CV_PROFILE.email}
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Scroll-Animated CV Infographics */}
      <ScrollInfographics id="about-infographics" />

      {/* Full Professional Experience */}
      <section className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#084887]">Professional Experience</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Leadership across brand systems, print &amp; video.
            </h2>
          </div>

          <div className="mt-10 space-y-8">
            {CV_EXPERIENCE.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22, scale: 0.98, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.48, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-shadow duration-300 hover:shadow-md sm:p-8"
              >
                <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-mono font-semibold text-[#084887]">
                        {exp.period}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.location}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900">
                      {exp.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700">{exp.company}</p>
                  </div>

                  <div className="flex flex-wrap gap-6 pt-2 sm:pt-0">
                    {exp.keyMetrics.map((metric) => (
                      <div key={metric.label}>
                        <p className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                          {metric.value}
                        </p>
                        <p className="text-[11px] text-slate-500">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <ul className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-2">
                  {exp.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-600"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#084887]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Matrix + Education & Certifications */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Complete Skills Table */}
            <div className="lg:col-span-7">
              <p className="text-sm font-semibold text-[#084887]">Technical &amp; Creative Skills</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900">
                Tools &amp; Core Disciplines
              </h2>

              <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-[#F8FAFC]">
                {CV_SKILL_CATEGORIES.map((row) => (
                  <div
                    key={row.category}
                    className="grid grid-cols-1 gap-2 p-5 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <p className="text-xs font-semibold tracking-wide text-[#084887] sm:col-span-4">
                      {row.category}
                    </p>
                    <p className="text-sm leading-relaxed text-slate-700 sm:col-span-8">
                      {row.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Education & Certifications */}
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-[#084887]">Credentials</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900">
                Education &amp; Certifications
              </h2>

              <div className="mt-8 space-y-4">
                {CV_EDUCATION.map((item) => (
                  <div
                    key={item.credential}
                    className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5"
                  >
                    <p className="font-mono text-xs font-medium text-[#084887]">{item.type}</p>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-slate-900">
                      {item.credential}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{item.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
