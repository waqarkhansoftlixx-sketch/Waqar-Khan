import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useSpring, useTransform } from 'motion/react';
import {
  CV_EXPERIENCE,
  CV_INFOGRAPHIC_KPIS,
  CV_SKILL_CATEGORIES,
  InfographicKpi,
} from '../data/cvData';

interface AnimatedCounterProps {
  target: number;
  prefix?: string;
  suffix: string;
  active: boolean;
}

function AnimatedCounter({ target, prefix = '', suffix, active }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frameId: number;
    const duration = 900;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      // Cubic ease out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span className="tabular-nums">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

interface KpiRingCardProps {
  kpi: InfographicKpi;
  index: number;
}

function KpiRingCard({ kpi, index }: KpiRingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.25 });

  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference - (kpi.ringPercent / 100) * circumference;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="font-display text-3xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-4xl">
            <AnimatedCounter
              target={kpi.numericTarget}
              prefix={kpi.prefix}
              suffix={kpi.suffix}
              active={isInView}
            />
          </p>
          <p className="mt-1.5 text-sm font-medium text-slate-700">{kpi.label}</p>
        </div>

        {/* Animated Radial Progress Gauge */}
        <div className="relative h-20 w-20 shrink-0" aria-hidden="true">
          <svg className="h-full w-full -rotate-90" viewBox="0 0 80 80">
            <circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="6"
            />
            <motion.circle
              cx="40"
              cy="40"
              r={radius}
              fill="none"
              stroke="url(#kpiBlueGrad)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: isInView ? targetOffset : circumference }}
              transition={{ duration: 1.1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            />
            <defs>
              <linearGradient id="kpiBlueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#084887" />
                <stop offset="100%" stopColor="#5F73AA" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute inset-0 flex items-center justify-center font-mono text-[11px] font-semibold text-[#084887]">
            {kpi.ringPercent}%
          </span>
        </div>
      </div>

      <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600">
        {kpi.context}
      </p>
    </motion.div>
  );
}

interface ScrollInfographicsProps {
  id?: string;
  onViewAbout?: () => void;
}

export default function ScrollInfographics({
  id = 'impact',
  onViewAbout,
}: ScrollInfographicsProps) {
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll-linked SaaS progress tracking across this section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Subtle parallax shifts & scale transforms driven directly by mouse scroll
  const headerParallaxY = useTransform(smoothProgress, [0, 1], [16, -8]);
  const spineScaleY = useTransform(smoothProgress, [0.05, 0.9], [0, 1]);
  const summaryBarScaleX = useTransform(smoothProgress, [0, 0.85], [0.06, 1]);

  // Output volume comparison bars driven by scroll progress
  const softlixxBarScale = useTransform(smoothProgress, [0.15, 0.65], [0, 1]);
  const ozoneBarScale = useTransform(smoothProgress, [0.22, 0.72], [0, 1]);

  return (
    <section
      id={id}
      ref={sectionRef}
      className="relative border-b border-slate-200 bg-[#F1F4F9] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Section Heading + Scroll-Linked Top Progress Rail */}
        <motion.div
          style={{ y: headerParallaxY }}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#084887]">Career &amp; Output Infographics</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Four years of creative direction measured in delivery.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Scroll through key performance benchmarks from my studio leadership at Softlixx
              Technologies and print production foundation at Ozone Printing Press.
            </p>
          </div>

          {onViewAbout && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              onClick={onViewAbout}
              className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 text-xs font-semibold text-slate-800 whitespace-nowrap shrink-0 hover:text-[#084887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer self-start md:self-auto"
            >
              <span>Open Full About Me &amp; CV Page</span>
            </motion.button>
          )}
        </motion.div>

        {/* Scroll-Scrubbed Progress Meter */}
        <div className="mt-8 overflow-hidden rounded-full bg-slate-200 h-1.5" aria-hidden="true">
          <motion.div
            style={{ scaleX: summaryBarScaleX, transformOrigin: 'left' }}
            className="h-full w-full bg-gradient-to-r from-[#084887] to-[#5F73AA]"
          />
        </div>

        {/* Row 1: 4 Animated Radial KPI Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CV_INFOGRAPHIC_KPIS.map((kpi, idx) => (
            <KpiRingCard key={kpi.id} kpi={kpi} index={idx} />
          ))}
        </div>

        {/* Row 2: Two-Column SaaS Data Visualizations */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Cols: 5-Pillar Skill & Tool Stack Infographic */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    Production Stack &amp; Capability Breakdown
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Tool ecosystems spanning vector print, nonlinear video, and Higgsfield AI
                  </p>
                </div>
                <span className="font-mono text-xs font-medium text-[#084887]">
                  5 Core Disciplines
                </span>
              </div>

              <div className="mt-6 space-y-5">
                {CV_SKILL_CATEGORIES.map((skill, idx) => (
                  <div key={skill.category} className="space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {skill.category}
                      </span>
                      <span className="font-mono text-xs font-medium text-[#084887] tabular-nums">
                        {skill.projectShare} · {skill.proficiency}%
                      </span>
                    </div>

                    {/* GPU-Composited Animated Bar */}
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.proficiency / 100 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{
                          duration: 0.85,
                          delay: idx * 0.08,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        style={{ transformOrigin: 'left' }}
                        className="h-full w-full rounded-full bg-gradient-to-r from-[#084887] to-[#5F73AA]"
                      />
                    </div>

                    {/* Clean Unboxed Skill List (Zero Pills) */}
                    <p className="text-xs leading-relaxed text-slate-500">
                      {skill.items.join(' · ')}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Dual-Role Output Comparison Bar (Scroll-Linked) */}
            <div className="mt-8 border-t border-slate-200 pt-6">
              <p className="text-xs font-semibold text-slate-700">
                Brand &amp; Client Delivery Across Career Stages
              </p>
              <div className="mt-4 space-y-3">
                <div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Softlixx Technologies (2021–Present)</span>
                    <span className="font-mono font-medium text-slate-900 tabular-nums">
                      30+ Brands · 15+ Monthly Projects
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      style={{ scaleX: softlixxBarScale, transformOrigin: 'left' }}
                      className="h-full w-[88%] rounded-full bg-[#084887]"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Ozone Printing Press (2020–2021)</span>
                    <span className="font-mono font-medium text-slate-900 tabular-nums">
                      50+ Local Clients · 20+ Identities
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      style={{ scaleX: ozoneBarScale, transformOrigin: 'left' }}
                      className="h-full w-[72%] rounded-full bg-[#5F73AA]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Cols: Scroll-Driven Career Velocity Timeline */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-slate-900">
                    Career Trajectory
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    2020 – Present · Peshawar, Pakistan
                  </p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#084887]">4 Yrs</span>
              </div>

              {/* Scroll-Driven Vertical Spine */}
              <div className="relative mt-7 pl-7">
                <div
                  className="absolute top-2 bottom-2 left-2 w-[2px] bg-slate-200"
                  aria-hidden="true"
                />
                <motion.div
                  style={{ scaleY: spineScaleY, transformOrigin: 'top' }}
                  className="absolute top-2 bottom-2 left-2 w-[2px] bg-gradient-to-b from-[#084887] to-[#5F73AA]"
                  aria-hidden="true"
                />

                <div className="space-y-8">
                  {CV_EXPERIENCE.map((exp, idx) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, x: 14 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{
                        duration: 0.45,
                        delay: idx * 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="relative"
                    >
                      {/* Node Marker */}
                      <span
                        className={`absolute -left-[25px] top-1.5 h-3 w-3 rounded-full border-2 border-white ${
                          idx === 0 ? 'bg-[#084887] ring-2 ring-[#084887]/35' : 'bg-[#5F73AA]'
                        }`}
                        aria-hidden="true"
                      />

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#084887]">
                          {exp.period}
                        </span>
                        <span className="text-xs text-slate-500">{exp.location}</span>
                      </div>

                      <h4 className="mt-1 font-display text-lg font-semibold text-slate-900">
                        {exp.role}
                      </h4>
                      <p className="text-sm font-medium text-slate-700">{exp.company}</p>

                      {/* Key Quantified Outcomes */}
                      <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-3">
                        {exp.keyMetrics.map((metric) => (
                          <div key={metric.label}>
                            <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
                              {metric.value}
                            </p>
                            <p className="text-[11px] text-slate-500">{metric.label}</p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Leadership & AI Production Callout */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="font-mono text-xs font-semibold text-[#084887]">Team &amp; AI Workflow</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                Mentoring 3 junior designers while integrating Higgsfield AI and generative
                workflows to accelerate concept-to-delivery turnaround across international
                client accounts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
