import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Folder,
  FolderOpen,
  Frame,
  Hexagon,
  Newspaper,
  Package,
  PenTool,
  Play,
  PlayCircle,
  Share2,
} from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import {
  DRIVE_FOLDERS,
  PORTFOLIO_PROJECTS,
  ProjectItem,
} from '../data/portfolioData';
import { BespokeArtwork, ImageFallback } from './BespokeArtwork';
import { FolderCoverArtwork } from './FolderCoverArtwork';

interface SelectedWorkProps {
  onSelectProject: (project: ProjectItem, collection: ProjectItem[]) => void;
  externalFolderRequest?: { id: string; nonce: number } | null;
}

const FOLDER_DESCRIPTIONS: Record<string, { discipline: string; note: string }> = {
  'brand-guidlines': {
    discipline: 'Brand Manuals',
    note: 'Complete identity systems, typography rules, color specs, and downloadable PDF brand books.',
  },
  certificate: {
    discipline: 'Credentials',
    note: 'Verified graphic design and creative direction certifications.',
  },
  'company-profile': {
    discipline: 'Corporate Decks',
    note: 'Multi-page corporate profiles, capability brochures, and editorial presentation spreads.',
  },
  'flyer-design': {
    discipline: 'Print & Promo',
    note: 'High-impact campaign, event, real estate, and commercial promotional flyer layouts.',
  },
  'gig-images': {
    discipline: 'Service Key Art',
    note: 'Conversion-focused service showcase covers crafted for creative marketplace listings.',
  },
  'guide-design': {
    discipline: 'Editorial Guides',
    note: 'Structured visual handbooks, onboarding manuals, and step-by-step layout guides.',
  },
  'logo-designs': {
    discipline: 'Identity Marks',
    note: 'Custom wordmarks, geometric monograms, emblem marks, and minimalist brand symbols.',
  },
  'packaging-designs': {
    discipline: 'Print Packaging',
    note: 'Tactile product boxes, dielines, retail labels, and shelf-ready brand packaging.',
  },
  'signature-block': {
    discipline: 'Email & Sign-Off',
    note: 'Clean corporate email signature systems and branded contact lockups.',
  },
  'social-media-posts': {
    discipline: 'Digital Campaigns',
    note: 'Scroll-stopping social creatives, carousels, and performance ad layouts across feeds.',
  },
  'stationery-and-business-card': {
    discipline: 'Print Collateral',
    note: 'Business cards, letterheads, envelopes, and cohesive executive stationery suites.',
  },
  'youtube-thumbnails': {
    discipline: 'Video Packaging',
    note: 'High-CTR YouTube thumbnail compositions engineered for instant visual clarity.',
  },
};

const FOLDER_ICONS: Record<string, typeof Folder> = {
  'brand-guidlines': BookOpen,
  certificate: Award,
  'company-profile': Building2,
  'flyer-design': Newspaper,
  'gig-images': Frame,
  'guide-design': BookMarked,
  'logo-designs': Hexagon,
  'packaging-designs': Package,
  'signature-block': PenTool,
  'social-media-posts': Share2,
  'stationery-and-business-card': Briefcase,
  'youtube-thumbnails': PlayCircle,
};

// Curated visual sequence for the 5-panel curved panorama (includes all 12 Drive folders)
const CAROUSEL_FOLDER_ORDER = [
  'flyer-design',
  'social-media-posts',
  'logo-designs',
  'brand-guidlines',
  'packaging-designs',
  'company-profile',
  'youtube-thumbnails',
  'stationery-and-business-card',
  'guide-design',
  'certificate',
  'signature-block',
  'gig-images',
];

const FOLDER_INITIAL_BATCH = 24;

export default function SelectedWork({
  onSelectProject,
  externalFolderRequest,
}: SelectedWorkProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [openedFolderId, setOpenedFolderId] = useState<string | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(FOLDER_INITIAL_BATCH);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [hoveredFolderKey, setHoveredFolderKey] = useState<string | null>(null);

  const shouldReduceMotion = useReducedMotion();
  const trackX = useMotionValue(0);
  const firstHalfRef = useRef<HTMLDivElement | null>(null);
  const loopWidthRef = useRef<number>(3500);
  const nudgeRemainingRef = useRef<number>(0);

  const orderedCarouselFolders = useMemo(() => {
    const map = new Map(DRIVE_FOLDERS.map((f) => [f.id, f]));
    const ordered = CAROUSEL_FOLDER_ORDER.map((id) => map.get(id)).filter(
      (f): f is (typeof DRIVE_FOLDERS)[number] => Boolean(f)
    );
    for (const folder of DRIVE_FOLDERS) {
      if (!ordered.some((o) => o.id === folder.id)) {
        ordered.push(folder);
      }
    }
    return ordered;
  }, []);

  const loopedCarouselFolders = useMemo(
    () => [...orderedCarouselFolders, ...orderedCarouselFolders],
    [orderedCarouselFolders]
  );

  useEffect(() => {
    const el = firstHalfRef.current;
    if (!el) return;
    const measure = () => {
      const width = el.getBoundingClientRect().width;
      if (width > 0) {
        loopWidthRef.current = width;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [orderedCarouselFolders.length, openedFolderId]);

  useAnimationFrame((_, delta) => {
    if (openedFolderId) return;
    const dt = Math.min(delta, 50);
    const loopWidth = loopWidthRef.current || 3500;

    let step = 0;
    // Smoothly consume manual arrow nudges
    if (Math.abs(nudgeRemainingRef.current) > 0.25) {
      const nudgeDelta = nudgeRemainingRef.current * Math.min(1, dt * 0.014);
      step += nudgeDelta;
      nudgeRemainingRef.current -= nudgeDelta;
    } else {
      nudgeRemainingRef.current = 0;
    }

    // Continuous smooth OpenArt panoramic glide (never freezes on mouse hover)
    if (!shouldReduceMotion) {
      step -= dt * 0.055;
    }

    if (step !== 0) {
      let nextX = trackX.get() + step;
      while (nextX <= -loopWidth) nextX += loopWidth;
      while (nextX > 0) nextX -= loopWidth;
      trackX.set(nextX);
    }
  });

  const activeFolderMeta = DRIVE_FOLDERS.find((f) => f.id === openedFolderId) ?? null;
  const activeFolderProjects = openedFolderId
    ? PORTFOLIO_PROJECTS.filter((project) => project.category === openedFolderId)
    : [];

  const visibleProjects = activeFolderProjects.slice(0, visibleCount);
  const hasMore = visibleCount < activeFolderProjects.length;

  useEffect(() => {
    setVisibleCount(FOLDER_INITIAL_BATCH);
  }, [openedFolderId]);

  useEffect(() => {
    if (!externalFolderRequest) return;
    setOpenedFolderId(externalFolderRequest.id);
    const el = sectionRef.current;
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [externalFolderRequest]);

  const scrollSectionTopIfNeeded = () => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 0 || rect.top > window.innerHeight * 0.4) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenFolder = (folderId: string) => {
    setOpenedFolderId(folderId);
    scrollSectionTopIfNeeded();
  };

  const handleCloseFolder = () => {
    setOpenedFolderId(null);
    scrollSectionTopIfNeeded();
  };

  const handlePrevCarousel = () => {
    nudgeRemainingRef.current += 300;
  };

  const handleNextCarousel = () => {
    nudgeRemainingRef.current -= 300;
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  const activeFolderInfo = openedFolderId ? FOLDER_DESCRIPTIONS[openedFolderId] : null;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="scroll-mt-16 overflow-hidden border-b border-slate-200 bg-[#F7F8FB] pt-14 pb-20 lg:pt-16 lg:pb-24"
    >
      <AnimatePresence mode="wait">
        {!openedFolderId ? (
          <motion.div
            key="folders-directory"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
          >
            {/* OpenArt-Style Eyebrow + Curved Arc Display Heading Locked to Panoramic Rim */}
            <div className="mx-auto max-w-[1280px] px-6 pb-9 text-center md:pb-10 lg:px-10 lg:pb-8">
              <p className="text-sm font-semibold text-[#084887]">
                Portfolio Folders · {DRIVE_FOLDERS.length} Categories · {PORTFOLIO_PROJECTS.length} Works
              </p>
            </div>

            {/* OpenArt-Style Continuous Animated Concave Panoramic Folder Carousel */}
            <div
              className="relative mx-auto max-w-[1520px]"
              onMouseLeave={() => setHoveredFolderKey(null)}
            >
              {/* Curved Arc Title + Glowing Horizon Hugs Top Concave Edge */}
              <motion.div
                initial={{ opacity: 0, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="pointer-events-none absolute inset-x-0 -top-[31px] z-30 mx-auto w-full max-w-[700px] px-4 md:-top-[37px] lg:-top-[33px]"
              >
                <h2 className="sr-only">Explore Work Folders</h2>
                <svg
                  aria-hidden="true"
                  width={700}
                  height={64}
                  viewBox="0 0 700 64"
                  className="block aspect-[700/64] h-auto w-full overflow-visible"
                >
                  <defs>
                    <path id="panoramicTitleArc" d="M 28,41 Q 350,57 672,41" />
                    <linearGradient id="workTextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#8AA3CF" />
                      <stop offset="35%" stopColor="#3B6FB6" />
                      <stop offset="72%" stopColor="#084887" />
                      <stop offset="100%" stopColor="#042E5A" />
                    </linearGradient>
                    <linearGradient id="workArcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(8,72,135,0)" />
                      <stop offset="18%" stopColor="rgba(144,156,194,0.85)" />
                      <stop offset="50%" stopColor="#084887" />
                      <stop offset="82%" stopColor="rgba(144,156,194,0.85)" />
                      <stop offset="100%" stopColor="rgba(8,72,135,0)" />
                    </linearGradient>
                  </defs>

                  <text
                    fill="url(#workTextGrad)"
                    className="font-display font-bold"
                    style={{
                      fontSize: '48px',
                      fontWeight: 700,
                      letterSpacing: '-0.02em',
                      wordSpacing: '0.03em',
                    }}
                  >
                    <textPath
                      href="#panoramicTitleArc"
                      startOffset="50%"
                      textAnchor="middle"
                    >
                      Explore Work Folders
                    </textPath>
                  </text>

                  <path
                    d="M 6,50 Q 350,67 694,50"
                    fill="none"
                    stroke="url(#workArcGrad)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Left Circular Carousel Arrow */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={handlePrevCarousel}
                aria-label="Scroll work folders left"
                className="liquid-glass-btn liquid-glass-btn-secondary absolute top-[155px] left-3 z-40 flex h-11 w-11 items-center justify-center rounded-full text-slate-800 shadow-lg hover:text-[#084887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer sm:left-5 md:top-[180px] lg:top-[198px]"
              >
                <ChevronLeft className="h-5 w-5" />
              </motion.button>

              {/* Right Circular Carousel Arrow */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={handleNextCarousel}
                aria-label="Scroll work folders right"
                className="liquid-glass-btn liquid-glass-btn-secondary absolute top-[155px] right-3 z-40 flex h-11 w-11 items-center justify-center rounded-full text-slate-800 shadow-lg hover:text-[#084887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer sm:right-5 md:top-[180px] lg:top-[198px]"
              >
                <ChevronRight className="h-5 w-5" />
              </motion.button>

              {/* Track 1: Continuous Gliding Panoramic Folder Panels + Concave Horizon Masks */}
              <div className="relative overflow-hidden">
                {/* Side Soft Vignettes for Smooth Edge Entry/Exit */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#F7F8FB] to-transparent sm:w-16"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#F7F8FB] to-transparent sm:w-16"
                />

                {/* Top Concave Mask (cylindrical inward dip) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1440 44"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute top-0 left-0 z-20 hidden h-9 w-full md:block lg:h-11"
                >
                  <path d="M0,0 L1440,0 L1440,4 Q720,44 0,4 Z" fill="#F7F8FB" />
                </svg>

                {/* Bottom Concave Mask (cylindrical inward arc) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 1440 48"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute bottom-0 left-0 z-20 hidden h-10 w-full md:block lg:h-12"
                >
                  <path d="M0,48 L1440,48 L1440,44 Q720,0 0,44 Z" fill="#F7F8FB" />
                </svg>

                <motion.div
                  style={{ x: trackX }}
                  className="flex w-max will-change-transform"
                >
                  {/* First 12-Folder Half (measured by ResizeObserver for exact seamless wrap) */}
                  <div ref={firstHalfRef} className="flex shrink-0 gap-2 pr-2">
                    {orderedCarouselFolders.map((folder) => {
                      const key = `a-${folder.id}`;
                      const info = FOLDER_DESCRIPTIONS[folder.id];
                      const isHovered = hoveredFolderKey === key;

                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleOpenFolder(folder.id)}
                          onMouseEnter={() => setHoveredFolderKey(key)}
                          onMouseLeave={() => setHoveredFolderKey(null)}
                          className={`group relative h-[320px] w-[240px] shrink-0 overflow-hidden border border-white/80 bg-[#EEF2F8] text-left shadow-xs transition-shadow duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer sm:w-[264px] md:h-[396px] lg:h-[436px] lg:w-[288px] ${
                            isHovered ? 'shadow-lg' : ''
                          }`}
                        >
                          <div
                            className={`h-full w-full transition-transform duration-500 ease-out ${
                              isHovered ? 'scale-[1.05]' : 'scale-100'
                            }`}
                          >
                            <FolderCoverArtwork
                              folderId={folder.id}
                              folderLabel={folder.label}
                              layout="panoramic"
                            />
                          </div>

                          <div
                            className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent transition-opacity duration-300 ${
                              isHovered ? 'opacity-95' : 'opacity-65'
                            }`}
                          />

                          <div
                            className={`pointer-events-none absolute right-3 bottom-10 left-3 flex items-center justify-between text-[11px] font-medium text-white transition-all duration-300 md:bottom-12 ${
                              isHovered
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-1 opacity-0'
                            }`}
                          >
                            <span>{info?.discipline ?? 'Portfolio Folder'}</span>
                            <span className="inline-flex items-center gap-1 font-semibold">
                              Open
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Second 12-Folder Loop Half */}
                  <div className="flex shrink-0 gap-2 pr-2" aria-hidden="true">
                    {orderedCarouselFolders.map((folder) => {
                      const key = `b-${folder.id}`;
                      const info = FOLDER_DESCRIPTIONS[folder.id];
                      const isHovered = hoveredFolderKey === key;

                      return (
                        <button
                          key={key}
                          type="button"
                          tabIndex={-1}
                          onClick={() => handleOpenFolder(folder.id)}
                          onMouseEnter={() => setHoveredFolderKey(key)}
                          onMouseLeave={() => setHoveredFolderKey(null)}
                          className={`group relative h-[320px] w-[240px] shrink-0 overflow-hidden border border-white/80 bg-[#EEF2F8] text-left shadow-xs transition-shadow duration-300 cursor-pointer sm:w-[264px] md:h-[396px] lg:h-[436px] lg:w-[288px] ${
                            isHovered ? 'shadow-lg' : ''
                          }`}
                        >
                          <div
                            className={`h-full w-full transition-transform duration-500 ease-out ${
                              isHovered ? 'scale-[1.05]' : 'scale-100'
                            }`}
                          >
                            <FolderCoverArtwork
                              folderId={folder.id}
                              folderLabel={folder.label}
                              layout="panoramic"
                            />
                          </div>

                          <div
                            className={`pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-slate-900/60 via-slate-900/20 to-transparent transition-opacity duration-300 ${
                              isHovered ? 'opacity-95' : 'opacity-65'
                            }`}
                          />

                          <div
                            className={`pointer-events-none absolute right-3 bottom-10 left-3 flex items-center justify-between text-[11px] font-medium text-white transition-all duration-300 md:bottom-12 ${
                              isHovered
                                ? 'translate-y-0 opacity-100'
                                : 'translate-y-1 opacity-0'
                            }`}
                          >
                            <span>{info?.discipline ?? 'Portfolio Folder'}</span>
                            <span className="inline-flex items-center gap-1 font-semibold">
                              Open
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              </div>

              {/* Track 2: Sub-Pixel Locked Floating Circular Icon Medallions & Folder Labels */}
              <div className="relative z-30 -mt-12 overflow-x-clip pt-6 md:-mt-14">
                <motion.div
                  style={{ x: trackX }}
                  className="flex w-max gap-2 pr-2 will-change-transform"
                >
                  {loopedCarouselFolders.map((folder, idx) => {
                    const prefix = idx < orderedCarouselFolders.length ? 'a' : 'b';
                    const key = `${prefix}-${folder.id}`;
                    const FolderIcon = FOLDER_ICONS[folder.id] ?? Folder;
                    const isHovered = hoveredFolderKey === key;

                    return (
                      <button
                        key={`meta-${key}`}
                        type="button"
                        tabIndex={prefix === 'b' ? -1 : 0}
                        onClick={() => handleOpenFolder(folder.id)}
                        onMouseEnter={() => setHoveredFolderKey(key)}
                        onMouseLeave={() => setHoveredFolderKey(null)}
                        className="flex w-[240px] shrink-0 flex-col items-center pb-2 text-center focus-visible:outline-none cursor-pointer sm:w-[264px] lg:w-[288px]"
                      >
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-[0_8px_20px_rgba(15,23,42,0.14)] transition-all duration-200 ${
                            isHovered
                              ? 'scale-110 border-[#084887] bg-[#084887] text-white'
                              : 'border-slate-200 bg-white text-[#084887]'
                          }`}
                        >
                          <FolderIcon className="h-5 w-5" aria-hidden="true" />
                        </span>

                        <span
                          className={`mt-2.5 font-display text-sm font-semibold tracking-tight transition-colors sm:text-[15px] ${
                            isHovered ? 'text-[#084887]' : 'text-slate-900'
                          }`}
                        >
                          {folder.label}
                        </span>
                        <span className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                          {folder.count} {folder.count === 1 ? 'work' : 'works'}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              </div>

              {/* Quick Folder Strip */}
              <div className="mx-auto mt-8 max-w-[1280px] px-4 lg:px-6">
                <p className="mb-4 text-center text-xs text-slate-500 sm:text-sm">
                  Click any folder above or below to open its full collection of flyers, brand
                  guidelines, logos, packaging, and campaigns.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2 border-t border-slate-200 pt-6">
                  {DRIVE_FOLDERS.map((folder) => (
                    <motion.button
                      key={`quick-${folder.id}`}
                      type="button"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => handleOpenFolder(folder.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-2xs transition-colors hover:border-[#084887]/45 hover:text-[#084887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                    >
                      <Folder className="h-3.5 w-3.5 text-[#084887]" aria-hidden="true" />
                      <span className="whitespace-nowrap font-semibold">{folder.label}</span>
                      <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                        {folder.count}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`folder-${openedFolderId}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className="mx-auto max-w-[1280px] px-6 lg:px-10"
          >
            {/* Drive Breadcrumb + Back to All Folders Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCloseFolder}
                  className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-800 hover:text-[#084887] cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5 text-[#084887]" />
                  <span>All Folders</span>
                </motion.button>

                <nav
                  aria-label="Folder breadcrumb"
                  className="flex items-center gap-1.5 text-xs text-slate-500"
                >
                  <button
                    type="button"
                    onClick={handleCloseFolder}
                    className="transition-colors hover:text-[#084887] cursor-pointer"
                  >
                    Folders
                  </button>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                    <FolderOpen className="h-3.5 w-3.5 text-[#084887]" aria-hidden="true" />
                    <span>{activeFolderMeta?.label}</span>
                  </span>
                </nav>
              </div>

              <p className="font-mono text-xs text-slate-500">
                Showing {visibleProjects.length} of {activeFolderProjects.length}{' '}
                {activeFolderProjects.length === 1 ? 'work' : 'works'}
              </p>
            </div>

            {/* Opened Folder Header */}
            <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold text-[#084887]">
                  {activeFolderInfo?.discipline ?? 'Folder Archive'}
                </p>
                <h2
                  className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  {activeFolderMeta?.label}
                </h2>
                {activeFolderInfo?.note && (
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {activeFolderInfo.note}
                  </p>
                )}
              </div>
            </div>

            {/* Quick Folder Switcher Strip */}
            <div
              aria-label="Switch folder"
              className="liquid-glass-dock mt-7 flex items-center gap-1.5 overflow-x-auto rounded-2xl p-1.5"
            >
              {DRIVE_FOLDERS.map((folder) => {
                const isActive = openedFolderId === folder.id;
                return (
                  <motion.button
                    key={folder.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleOpenFolder(folder.id)}
                    className={`relative rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer ${
                      isActive ? 'text-white font-semibold' : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="opened-folder-liquid-pill"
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
                    <span className="relative z-10">
                      {folder.label}{' '}
                      <span className={isActive ? 'text-white/85' : 'text-slate-400'}>
                        ({folder.count})
                      </span>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Works Inside Opened Folder (Behance Project Grid) */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.4,
                    delay: (idx % 3) * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-[#084887]/40 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, activeFolderProjects)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#084887] cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 bg-[#EEF1F7] p-3">
                      {project.svgArtwork ? (
                        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                          <BespokeArtwork variant={project.svgArtwork} />
                        </div>
                      ) : project.imageUrl && !failedImages[project.id] ? (
                        <img
                          src={project.imageUrl}
                          alt={`${project.title} — ${project.categoryLabel}`}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(project.id)}
                          className="h-full w-full rounded-lg object-contain transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ImageFallback title={project.title} category={project.category} />
                      )}

                      {project.duration && (
                        <div className="liquid-glass-dock absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-slate-900">
                          <Play className="h-3 w-3 fill-[#084887] text-[#084887]" />
                          <span>{project.duration}</span>
                        </div>
                      )}

                      {project.pdfUrl && (
                        <div className="liquid-glass-dock absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-slate-900">
                          <FileText className="h-3 w-3 text-[#084887]" />
                          <span>PDF</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="font-semibold text-[#084887]">
                            {project.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{project.year}</span>
                        </div>

                        <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-[#084887]">
                          {project.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                          {project.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                        <span className="font-mono truncate pr-3">{project.formatSpec}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#084887]">
                          {project.pdfUrl ? 'View PDF' : 'Inspect'}
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#084887]" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              ))}
            </div>

            {/* Pagination Controls for Large Folders (e.g. Logo Designs 41, Social Media Posts 50) */}
            {hasMore && (
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() =>
                    setVisibleCount((prev) =>
                      Math.min(activeFolderProjects.length, prev + 24)
                    )
                  }
                  className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[44px] items-center justify-center rounded-full px-6 py-2.5 text-xs font-semibold text-white cursor-pointer"
                >
                  <span>
                    Load More ({activeFolderProjects.length - visibleCount} remaining)
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setVisibleCount(activeFolderProjects.length)}
                  className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[44px] items-center justify-center rounded-full px-5 py-2.5 text-xs font-medium text-slate-800 hover:text-[#084887] cursor-pointer"
                >
                  <span>Show All {activeFolderProjects.length}</span>
                </motion.button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
