import { useMemo, useState } from 'react';
import { ArrowUpRight, FolderOpen, Play } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { AI_WORK_ITEMS } from '../data/aiWorkData';
import {
  CAPABILITIES,
  PORTFOLIO_PROJECTS,
  ProjectItem,
  TESTIMONIALS,
} from '../data/portfolioData';
import { BespokeArtwork } from './BespokeArtwork';

interface CapabilitiesAndProofProps {
  onSelectProject: (project: ProjectItem, collection: ProjectItem[]) => void;
  onOpenFolder: (folderId: string) => void;
}

interface CapabilityShowcaseMap {
  folderId: string;
  folderLabel: string;
  previewIds: string[];
  aiShowcase?: boolean;
}

const CAPABILITY_SHOWCASES: Record<string, CapabilityShowcaseMap> = {
  '01.': {
    folderId: 'logo-designs',
    folderLabel: 'Logo & Packaging Folders',
    previewIds: [
      'logo-designs-36-swiftstack-logo-mockup-1',
      'packaging-designs-4-solar-charger-box-packaging-design',
      'brand-guidlines-2-softlixx-brand-guidelines',
    ],
  },
  '02.': {
    folderId: 'flyer-design',
    folderLabel: 'Flyer & Profile Folders',
    previewIds: [
      'flyer-design-16-real-estate-flyer-mockup',
      'company-profile-8-title',
      'stationery-and-business-card-10-stationery-design',
    ],
  },
  '03.': {
    folderId: 'social-media-posts',
    folderLabel: 'Campaign & Video Packaging',
    previewIds: [
      'youtube-thumbnails-1-yt-1',
      'social-media-posts-43-social-media-post-mockup',
      'flyer-design-13-mobile-application-flyer',
    ],
  },
  '04.': {
    folderId: 'brand-guidlines',
    folderLabel: 'AI Motion & Brand Manuals',
    previewIds: [],
    aiShowcase: true,
  },
};

export default function CapabilitiesAndProof({
  onSelectProject,
  onOpenFolder,
}: CapabilitiesAndProofProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCapability = CAPABILITIES[activeIndex];
  const showcaseConfig = CAPABILITY_SHOWCASES[activeCapability.number];

  const aiMappedItems: ProjectItem[] = useMemo(
    () =>
      AI_WORK_ITEMS.slice(0, 3).map((item) => ({
        id: item.id,
        title: item.title,
        client: item.client,
        year: item.year,
        category: item.aiCategory === 'ai-image' ? 'graphic-design' : 'video-editing',
        categoryLabel: item.categoryLabel,
        formatSpec: item.formatSpec,
        duration: item.duration,
        summary: item.summary,
        challenge: item.promptDirection,
        outcome: item.postFinish,
        deliverables: item.deliverables,
        tools: item.tools,
        imageUrl: item.imageUrl,
        svgArtwork: item.artworkVariant,
        aspectClass: 'aspect-[16/10]',
      })),
    []
  );

  const showcaseItems: ProjectItem[] = useMemo(() => {
    if (showcaseConfig?.aiShowcase) {
      return aiMappedItems;
    }
    const found = (showcaseConfig?.previewIds ?? [])
      .map((id) => PORTFOLIO_PROJECTS.find((p) => p.id === id))
      .filter((p): p is ProjectItem => Boolean(p));
    return found.length > 0 ? found : PORTFOLIO_PROJECTS.slice(0, 3);
  }, [showcaseConfig, aiMappedItems]);

  const heroShowcase = showcaseItems[0];
  const secondaryShowcase = showcaseItems.slice(1, 3);

  return (
    <section id="capabilities" className="border-b border-slate-200 bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        {/* Capabilities Header */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="text-sm font-semibold text-[#084887]">Studio Capabilities</p>
          <h2
            className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            One visual mind across static print and moving picture.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Select or hover any discipline below to preview real client campaigns, packaging,
            editorial decks, and Higgsfield AI production cuts side-by-side.
          </p>
        </motion.div>

        {/* OpenArt-Style Interactive Feature-in-Action Split Showcase */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left 5 Cols: Interactive Discipline Selector */}
          <div className="space-y-3 lg:col-span-5">
            {CAPABILITIES.map((cap, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.button
                  key={cap.number}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  whileTap={{ scale: 0.985 }}
                  className={`relative w-full rounded-2xl border p-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer ${
                    isActive
                      ? 'border-[#084887]/35 bg-[#F4F7FC] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-[#F8FAFC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="capability-active-ring"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-[#084887]/25"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-semibold text-[#084887]">
                        {cap.number} · {cap.discipline}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 transition-all duration-200 ${
                          isActive
                            ? 'translate-x-0 text-[#084887] opacity-100'
                            : '-translate-x-1 text-slate-400 opacity-0'
                        }`}
                      />
                    </div>

                    <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
                      {cap.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {cap.description}
                    </p>

                    <p className="mt-3.5 border-t border-slate-200/80 pt-3 text-xs font-medium text-slate-700">
                      {cap.deliverables}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right 7 Cols: Morphing Live Studio Showcase Canvas */}
          <div className="lg:sticky lg:top-24 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#F4F6FB] p-4 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="font-mono text-xs font-semibold text-[#084887]">
                    {activeCapability.number} Live Output Preview
                  </p>
                  <h4 className="mt-0.5 font-display text-lg font-semibold text-slate-900">
                    {activeCapability.title}
                  </h4>
                </div>

                {showcaseConfig && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onOpenFolder(showcaseConfig.folderId)}
                    className="liquid-glass-btn liquid-glass-btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-slate-800 hover:text-[#084887] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <FolderOpen className="h-3.5 w-3.5 text-[#084887]" />
                    <span>Browse Folder</span>
                  </motion.button>
                )}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCapability.number}
                  initial={{ opacity: 0, y: 14, scale: 0.98, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -12, scale: 0.98, filter: 'blur(4px)' }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-5 space-y-4"
                >
                  {/* Primary Spotlight Output */}
                  {heroShowcase && (
                    <button
                      type="button"
                      onClick={() => onSelectProject(heroShowcase, showcaseItems)}
                      className="group block w-full overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-left shadow-xs transition-all duration-300 hover:border-[#084887]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#EEF1F7]">
                        {heroShowcase.svgArtwork ? (
                          <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                            <BespokeArtwork variant={heroShowcase.svgArtwork} />
                          </div>
                        ) : (
                          <img
                            src={heroShowcase.imageUrl}
                            alt={heroShowcase.title}
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                          />
                        )}

                        {heroShowcase.duration && (
                          <div className="liquid-glass-dock absolute top-3 right-3 flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-slate-900">
                            <Play className="h-3 w-3 fill-[#084887] text-[#084887]" />
                            <span>{heroShowcase.duration}</span>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center justify-between gap-4 px-2 pt-3 pb-1.5">
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#084887]">
                            {heroShowcase.categoryLabel} · {heroShowcase.formatSpec}
                          </p>
                          <p className="mt-0.5 truncate font-display text-base font-semibold text-slate-900 group-hover:text-[#084887]">
                            {heroShowcase.title}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 whitespace-nowrap shrink-0 group-hover:text-[#084887]">
                          Inspect
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#084887]" />
                        </span>
                      </div>
                    </button>
                  )}

                  {/* Secondary Paired Outputs */}
                  {secondaryShowcase.length > 0 && (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {secondaryShowcase.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectProject(item, showcaseItems)}
                          className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white p-2 text-left shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#084887]/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                        >
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#EEF1F7]">
                            {item.svgArtwork ? (
                              <div className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]">
                                <BespokeArtwork variant={item.svgArtwork} />
                              </div>
                            ) : (
                              <img
                                src={item.imageUrl}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover transition-transform duration-400 group-hover:scale-[1.05]"
                              />
                            )}
                          </div>
                          <div className="flex items-center justify-between gap-2 px-1.5 pt-2.5 pb-1">
                            <div className="min-w-0">
                              <p className="truncate text-[11px] font-medium text-slate-500">
                                {item.categoryLabel}
                              </p>
                              <p className="truncate text-xs font-semibold text-slate-900 group-hover:text-[#084887]">
                                {item.title}
                              </p>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#084887]" />
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Client Proof Adjacent to Capabilities */}
        <div className="mt-16 border-t border-slate-200 pt-14">
          <p className="text-sm font-semibold text-slate-500">Client Outcomes</p>
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {TESTIMONIALS.map((item, idx) => (
              <motion.blockquote
                key={item.author}
                initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 transition-shadow duration-300 hover:shadow-md"
              >
                <p className="text-base leading-relaxed text-slate-700">
                  “{item.quote}”
                </p>

                <footer className="mt-6 flex flex-col gap-2 border-t border-slate-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm">
                    <span className="font-semibold text-slate-900">{item.author}</span>
                    <span className="mx-2 text-slate-400" aria-hidden="true">·</span>
                    <span className="text-slate-600">
                      {item.role}, {item.organization}
                    </span>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#084887]">
                    {item.metric}
                  </span>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
