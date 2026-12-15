import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowDownRight, ArrowUpRight, FolderOpen, Play } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  PORTFOLIO_PROJECTS,
  ProjectItem,
} from '../data/portfolioData';

interface HeroProps {
  onWatchShowreel: () => void;
  onOpenAbout: () => void;
  onOpenFolder: (folderId: string) => void;
  onSelectProject: (project: ProjectItem, collection: ProjectItem[]) => void;
}

const PROOF_METRICS = [
  { value: '4+ Yrs', label: 'Branding, Print & Video Experience' },
  { value: '152+', label: 'Delivered Works Across 12 Folders' },
  { value: '95%+', label: 'First-Round Client Approval' },
  { value: '+25%', label: 'Repeat International Business' },
];

const KINETIC_FOCUSES = [
  'brand identities.',
  'cinema cuts.',
  'print & packaging.',
  'Higgsfield AI visuals.',
];

interface HeroWorkflowTab {
  id: string;
  label: string;
  folderId: string | null;
  tagline: string;
}

const HERO_WORKFLOWS: HeroWorkflowTab[] = [
  {
    id: 'featured',
    label: 'All Disciplines',
    folderId: null,
    tagline: 'Brand Systems · Motion Cuts · Commercial Print',
  },
  {
    id: 'logo-designs',
    label: 'Logos (41)',
    folderId: 'logo-designs',
    tagline: 'Custom Monograms, Wordmarks & Geometric Marks',
  },
  {
    id: 'flyer-design',
    label: 'Flyers (17)',
    folderId: 'flyer-design',
    tagline: 'High-Impact Print & Promotional Event Layouts',
  },
  {
    id: 'brand-guidlines',
    label: 'Brand Books (3)',
    folderId: 'brand-guidlines',
    tagline: 'Complete Identity Manuals & Color Standards',
  },
  {
    id: 'packaging-designs',
    label: 'Packaging (4)',
    folderId: 'packaging-designs',
    tagline: 'Retail Box Dielines & Commercial Product Mockups',
  },
  {
    id: 'social-media-posts',
    label: 'Social Ads (50)',
    folderId: 'social-media-posts',
    tagline: 'Scroll-Stopping Feed Campaigns & Ad Sets',
  },
];

const STREAM_COL_A_IDS = [
  'logo-designs-36-swiftstack-logo-mockup-1',
  'flyer-design-16-real-estate-flyer-mockup',
  'brand-guidlines-2-softlixx-brand-guidelines',
  'packaging-designs-4-solar-charger-box-packaging-design',
  'social-media-posts-43-social-media-post-mockup',
];

const STREAM_COL_B_IDS = [
  'company-profile-8-title',
  'stationery-and-business-card-10-stationery-design',
  'youtube-thumbnails-1-yt-1',
  'logo-designs-5-ayzel-couture-logo-mockup',
  'flyer-design-13-mobile-application-flyer',
];

const MARQUEE_TEXT =
  'Brand Identity · Adobe Illustrator & Photoshop · Premiere Pro & CapCut · Higgsfield AI Production · Print & Digital · ';

export default function Hero({
  onWatchShowreel,
  onOpenAbout,
  onOpenFolder,
  onSelectProject,
}: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [focusIdx, setFocusIdx] = useState(0);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);
  const [userLockedWorkflow, setUserLockedWorkflow] = useState(false);

  // Scroll-linked physical parallax depth across the OpenArt hero streams
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const colAParallaxY = useTransform(smoothScroll, [0, 1], [0, -44]);
  const colBParallaxY = useTransform(smoothScroll, [0, 1], [-16, 40]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setFocusIdx((prev) => (prev + 1) % KINETIC_FOCUSES.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    if (userLockedWorkflow) return;
    const interval = window.setInterval(() => {
      setActiveWorkflowIdx((prev) => (prev + 1) % HERO_WORKFLOWS.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [userLockedWorkflow]);

  const activeWorkflow = HERO_WORKFLOWS[activeWorkflowIdx];

  const { colAProjects, colBProjects } = useMemo(() => {
    const baseA = STREAM_COL_A_IDS.map((id) =>
      PORTFOLIO_PROJECTS.find((p) => p.id === id)
    ).filter((p): p is ProjectItem => Boolean(p));

    const baseB = STREAM_COL_B_IDS.map((id) =>
      PORTFOLIO_PROJECTS.find((p) => p.id === id)
    ).filter((p): p is ProjectItem => Boolean(p));

    if (!activeWorkflow.folderId) {
      return { colAProjects: baseA, colBProjects: baseB };
    }

    const folderItems = PORTFOLIO_PROJECTS.filter(
      (p) => p.category === activeWorkflow.folderId
    );

    // Split folder items cleanly between Column A (even) and Column B (odd) with no duplicates
    const even = folderItems.filter((_, i) => i % 2 === 0).slice(0, 5);
    const odd = folderItems.filter((_, i) => i % 2 === 1).slice(0, 5);

    const padColumn = (list: ProjectItem[], fallback: ProjectItem[], avoid: Set<string>) => {
      const filled = [...list];
      for (const candidate of fallback) {
        if (filled.length >= 4) break;
        if (!avoid.has(candidate.id) && !filled.some((x) => x.id === candidate.id)) {
          filled.push(candidate);
        }
      }
      return filled;
    };

    const avoidForA = new Set(odd.map((p) => p.id));
    const finalA = padColumn(even, baseA, avoidForA);
    const avoidForB = new Set(finalA.map((p) => p.id));
    const finalB = padColumn(odd, baseB, avoidForB);

    return { colAProjects: finalA, colBProjects: finalB };
  }, [activeWorkflow.folderId]);

  const heroCollection = useMemo(() => {
    const merged = [...colAProjects, ...colBProjects];
    const seen = new Set<string>();
    return merged.filter((p) => {
      if (seen.has(p.id)) return false;
      seen.add(p.id);
      return true;
    });
  }, [colAProjects, colBProjects]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="scroll-mt-16 relative overflow-hidden border-b border-slate-200 bg-white"
    >
      {/* Subtle Breathing Ambient Studio Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(8,72,135,0.09)_0%,rgba(144,156,194,0.07)_45%,transparent_72%)] animate-aurora-drift"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 -left-32 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle,rgba(144,156,194,0.15)_0%,transparent_70%)] animate-aurora-drift"
      />

      <div className="relative mx-auto max-w-[1280px] px-6 pt-10 pb-12 lg:px-10 lg:pt-14 lg:pb-14">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Column: Staggered Kinetic Typography + Interactive Workflow Switcher */}
          <div className="flex flex-col justify-between py-1 lg:col-span-6">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="text-sm font-semibold tracking-wide text-[#084887]"
              >
                Waqar Khan · Graphic Designer &amp; Video Editor
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3.5 font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
                style={{ textWrap: 'balance' }}
              >
                Visual systems built for{' '}
                <span className="relative block h-[1.22em] overflow-hidden text-[#084887]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={KINETIC_FOCUSES[focusIdx]}
                      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, y: -22, filter: 'blur(6px)' }}
                      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                      className="block"
                    >
                      {KINETIC_FOCUSES[focusIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]"
              >
                4 years leading branding, print, digital design, and short-form video production for
                local and international clients across Illustrator, Photoshop, Premiere Pro, CapCut,
                and Higgsfield AI.
              </motion.p>

              {/* Interactive Studio Stream Filter */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-7"
              >
                <p className="mb-2.5 text-xs font-semibold text-slate-500">
                  Switch Live Studio Showcase
                </p>
                <div
                  role="tablist"
                  aria-label="Preview portfolio discipline"
                  className="liquid-glass-dock flex flex-wrap items-center gap-1 rounded-2xl p-1.5"
                >
                  {HERO_WORKFLOWS.map((wf, idx) => {
                    const isActive = idx === activeWorkflowIdx;
                    return (
                      <motion.button
                        key={wf.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setUserLockedWorkflow(true);
                          setActiveWorkflowIdx(idx);
                        }}
                        className={`relative rounded-xl px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer ${
                          isActive
                            ? 'text-white font-semibold'
                            : 'text-slate-600 hover:text-slate-950'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="hero-workflow-liquid-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 450,
                              damping: 34,
                              mass: 0.75,
                            }}
                            className="liquid-glass-active-pill absolute inset-0 rounded-xl"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{wf.label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                onClick={onWatchShowreel}
                className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] focus-visible:ring-offset-2 focus-visible:ring-offset-white cursor-pointer"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Watch 2026 Showreel</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                onClick={onOpenAbout}
                className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-slate-800 whitespace-nowrap shrink-0 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
              >
                <span>About Me &amp; CV Metrics</span>
                <ArrowDownRight className="h-4 w-4 text-[#084887]" />
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Clean Unobstructed Dual Opposing Vertical Portfolio Streams */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 18, filter: 'blur(4px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-[460px] sm:h-[500px] lg:h-[530px] overflow-hidden rounded-2xl border border-slate-200 bg-[#EEF2F8] shadow-sm">
              {/* Two Unobstructed Vertical Streams Moving in Opposite Directions */}
              <div className="grid h-full grid-cols-2 gap-3 px-3 [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_80%,transparent_100%)]">
                {/* Column A — Continuously Gliding Upward + Scroll Parallax */}
                <motion.div style={{ y: colAParallaxY }} className="overflow-hidden">
                  <div className="animate-marquee-up gap-3 pb-3">
                    {[...colAProjects, ...colAProjects].map((project, idx) => (
                      <button
                        key={`colA-${activeWorkflow.id}-${project.id}-${idx}`}
                        type="button"
                        onClick={() => onSelectProject(project, heroCollection)}
                        className="group relative flex flex-col overflow-hidden rounded-xl border border-white bg-white p-1.5 text-left shadow-xs transition-all duration-300 hover:scale-[1.02] hover:border-[#084887]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 px-1.5 pt-2 pb-1">
                          <span className="truncate text-[11px] font-semibold text-slate-800">
                            {project.title}
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#084887] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* Column B — Continuously Gliding Downward + Counter Scroll Parallax */}
                <motion.div style={{ y: colBParallaxY }} className="overflow-hidden">
                  <div className="animate-marquee-down gap-3 pb-3">
                    {[...colBProjects, ...colBProjects].map((project, idx) => (
                      <button
                        key={`colB-${activeWorkflow.id}-${project.id}-${idx}`}
                        type="button"
                        onClick={() => onSelectProject(project, heroCollection)}
                        className="group relative flex flex-col overflow-hidden rounded-xl border border-white bg-white p-1.5 text-left shadow-xs transition-all duration-300 hover:scale-[1.02] hover:border-[#084887]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                      >
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100">
                          <img
                            src={project.imageUrl}
                            alt={project.title}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                          />
                        </div>
                        <div className="flex items-center justify-between gap-2 px-1.5 pt-2 pb-1">
                          <span className="truncate text-[11px] font-semibold text-slate-800">
                            {project.title}
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 text-[#084887] opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Floating Frosted Glass Showreel & Folder Dock Over Bottom Fade */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-[#EEF2F8] via-[#EEF2F8]/92 to-transparent px-4 pt-10 pb-3.5">
                <div className="pointer-events-auto min-w-0">
                  <p className="truncate text-[11px] font-medium text-slate-600">
                    {activeWorkflow.tagline}
                  </p>
                  <p className="font-display text-sm font-semibold text-slate-900 sm:text-base">
                    152+ Real Brand &amp; Campaign Works
                  </p>
                </div>

                <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                  {activeWorkflow.folderId && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => onOpenFolder(activeWorkflow.folderId!)}
                      className="liquid-glass-btn liquid-glass-btn-secondary inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold text-slate-800 hover:text-[#084887] whitespace-nowrap cursor-pointer"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#084887]" />
                      <span>Open Folder</span>
                    </motion.button>
                  )}

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.93 }}
                    transition={{ type: 'spring', stiffness: 440, damping: 26 }}
                    onClick={onWatchShowreel}
                    aria-label="Play 2026 Showreel"
                    className="liquid-glass-btn liquid-glass-btn-primary inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>Play Reel</span>
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Split */}
        <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4 md:gap-8">
          {PROOF_METRICS.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1"
            >
              <p className="font-display text-2xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="text-xs font-medium text-slate-600 sm:text-sm">{metric.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Classic Discipline Marquee Text Strip */}
      <div className="border-t border-slate-200 bg-[#F4F6FB] py-3.5" aria-hidden="true">
        <div className="overflow-hidden">
          <div className="animate-marquee text-xs font-medium tracking-wide text-slate-500">
            <span className="pr-2">{MARQUEE_TEXT.repeat(3)}</span>
            <span className="pr-2">{MARQUEE_TEXT.repeat(3)}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
