import { useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import {
  AI_PIPELINE_STAGES,
  AI_WORK_ITEMS,
  AiCategory,
  AiWorkItem,
} from '../data/aiWorkData';
import { ProjectItem } from '../data/portfolioData';
import { BespokeArtwork, ImageFallback } from './BespokeArtwork';

interface AiGenerationPageProps {
  onSelectProject: (project: ProjectItem, collection: ProjectItem[]) => void;
  onStartProject: () => void;
}

const AI_FILTERS: { id: AiCategory; label: string }[] = [
  { id: 'all', label: 'All AI Work' },
  { id: 'higgsfield', label: 'Higgsfield AI' },
  { id: 'ai-image', label: 'AI Image' },
  { id: 'ai-video', label: 'AI Video' },
];

const AI_METRICS = [
  { value: 'Higgsfield AI', label: 'Camera Motion & Video Synthesis' },
  { value: 'AI Image Gen', label: 'Concept Boards & Studio Key Art' },
  { value: 'AI Video Gen', label: 'Short-Form Hooks & Animatics' },
  { value: '95%+', label: 'First-Round Approval After Polish' },
];

function toProjectItem(item: AiWorkItem): ProjectItem {
  return {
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
  };
}

export default function AiGenerationPage({
  onSelectProject,
  onStartProject,
}: AiGenerationPageProps) {
  const [activeFilter, setActiveFilter] = useState<AiCategory>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredAiItems =
    activeFilter === 'all'
      ? AI_WORK_ITEMS
      : AI_WORK_ITEMS.filter((item) => item.aiCategory === activeFilter);

  const mappedCollection = filteredAiItems.map(toProjectItem);

  return (
    <div
      id="ai-generation"
      className="scroll-mt-16 border-b border-slate-200 bg-[#F7F8FB] text-slate-900"
    >
      {/* Page Hero & Metrics Strip */}
      <section className="border-b border-slate-200 pt-16 pb-14 lg:pt-20 lg:pb-16">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20, filter: 'blur(4px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#084887]">
                AI-Assisted Content Production
              </p>
              <h1
                className="mt-3 font-display text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                AI Generation — Images, Video &amp; Higgsfield AI.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Generative concept visuals, camera-controlled Higgsfield AI motion spots, and
                short-form AI video sequences refined through Adobe Photoshop, Illustrator,
                Premiere Pro, and CapCut for commercial-ready delivery.
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              onClick={onStartProject}
              className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer self-start lg:self-auto"
            >
              <span>Book AI Production</span>
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
          </motion.div>

          {/* 4-Column Proof Strip */}
          <div className="mt-12 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 md:grid-cols-4 md:gap-8">
            {AI_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display text-xl font-semibold tracking-tight text-slate-900 tabular-nums sm:text-2xl">
                  {metric.value}
                </p>
                <p className="text-xs font-medium text-slate-600 sm:text-sm">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filterable AI Showcase Grid */}
      <section className="border-b border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#084887]">Generative Archive</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900">
                All AI-Generated Works
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter AI works by format"
              className="liquid-glass-dock inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-full p-1 self-start lg:self-auto lg:shrink-0"
            >
              {AI_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <motion.button
                    key={filter.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`relative rounded-full px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer ${
                      isActive
                        ? 'text-white font-semibold'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="ai-filter-liquid-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34, mass: 0.75 }}
                        className="liquid-glass-active-pill absolute inset-0 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredAiItems.map((item, idx) => {
              const mappedItem = mappedCollection[idx];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(4px)' }}
                  whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-[border-color,box-shadow] duration-200 hover:border-[#084887]/40 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onSelectProject(mappedItem, mappedCollection)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#084887] cursor-pointer"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-100 bg-[#EEF1F7]">
                      {item.imageUrl && !failedImages[item.id] ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        />
                      ) : item.artworkVariant ? (
                        <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
                          <BespokeArtwork variant={item.artworkVariant} />
                        </div>
                      ) : (
                        <ImageFallback
                          title={item.title}
                          category={
                            item.aiCategory === 'ai-image'
                              ? 'graphic-design'
                              : 'video-editing'
                          }
                        />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

                      {item.duration && (
                        <div className="liquid-glass-dock absolute top-4 right-4 flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium text-slate-900">
                          <Play className="h-3 w-3 fill-[#084887] text-[#084887]" />
                          <span>{item.duration}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                          <span className="font-semibold text-[#084887]">
                            {item.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{item.client}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{item.year}</span>
                        </div>

                        <h3 className="mt-2.5 font-display text-xl font-semibold tracking-tight text-slate-900 transition-colors duration-150 group-hover:text-[#084887]">
                          {item.title}
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-slate-600 line-clamp-2">
                          {item.summary}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                        <span className="font-mono truncate pr-3">{item.formatSpec}</span>
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-800 whitespace-nowrap shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#084887]">
                          Inspect Prompt &amp; Cut
                          <ArrowUpRight className="h-3.5 w-3.5 text-[#084887]" />
                        </span>
                      </div>
                    </div>
                  </button>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Hybrid AI + Human Finishing Pipeline */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#084887]">Hybrid Production Workflow</p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Generative speed paired with editorial finishing.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {AI_PIPELINE_STAGES.map((stage, idx) => (
              <motion.div
                key={stage.step}
                initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(4px)' }}
                whileInView={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-md"
              >
                <div>
                  <span className="font-mono text-sm font-semibold text-[#084887]">
                    {stage.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-semibold text-slate-900">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
