import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Download, FileText, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PORTFOLIO_PROJECTS, ProjectItem } from '../data/portfolioData';
import { BespokeArtwork, ImageFallback } from './BespokeArtwork';

interface ProjectLightboxProps {
  project: ProjectItem | null;
  collection?: ProjectItem[];
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onInquireAboutProject: (discipline: string, projectTitle: string) => void;
}

export default function ProjectLightbox({
  project,
  collection = PORTFOLIO_PROJECTS,
  onClose,
  onSelectProject,
  onInquireAboutProject,
}: ProjectLightboxProps) {
  const [imgError, setImgError] = useState(false);
  const [showPdfEmbed, setShowPdfEmbed] = useState(false);

  useEffect(() => {
    setImgError(false);
    setShowPdfEmbed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const idx = collection.findIndex((p) => p.id === project.id);
        const next = collection[(idx + 1) % collection.length];
        if (next) onSelectProject(next);
      } else if (e.key === 'ArrowLeft') {
        const idx = collection.findIndex((p) => p.id === project.id);
        const prev = collection[(idx - 1 + collection.length) % collection.length];
        if (prev) onSelectProject(prev);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, collection, onClose, onSelectProject]);

  const currentIndex = project
    ? Math.max(
        0,
        collection.findIndex((p) => p.id === project.id)
      )
    : 0;
  const prevProject = collection[(currentIndex - 1 + collection.length) % collection.length];
  const nextProject = collection[(currentIndex + 1) % collection.length];

  const mappedDiscipline = !project
    ? 'Full Brand & Motion'
    : project.category === 'video-editing' || project.category === 'youtube-thumbnails'
      ? 'Video Editing'
      : 'Graphic Design';

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-project-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-md sm:p-6 lg:p-10"
          onClick={onClose}
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, scale: 0.94, y: 12, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 8, filter: 'blur(6px)' }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="liquid-glass-surface relative flex max-h-[92vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span className="font-semibold text-[#084887]">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.client}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{project.year}</span>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                aria-label="Close case study"
                className="liquid-glass-btn liquid-glass-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </motion.button>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto bg-white p-6 lg:p-8">
              {/* Primary Media Viewport */}
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-[#EEF1F7]">
                {project.pdfUrl && showPdfEmbed ? (
                  <iframe
                    src={project.pdfUrl}
                    title={`${project.title} PDF Preview`}
                    className="h-[62vh] w-full bg-white"
                  />
                ) : (
                  <div className="aspect-[16/9] w-full p-2 sm:p-4">
                    {project.svgArtwork ? (
                      <BespokeArtwork variant={project.svgArtwork} />
                    ) : project.imageUrl && !imgError ? (
                      <img
                        src={project.imageUrl}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <ImageFallback title={project.title} category={project.category} />
                    )}
                  </div>
                )}
              </div>

              {project.pdfUrl && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => setShowPdfEmbed((prev) => !prev)}
                    className="liquid-glass-btn liquid-glass-btn-primary inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>{showPdfEmbed ? 'Show Cover Preview' : 'Read Full Guidelines PDF'}</span>
                  </motion.button>

                  <motion.a
                    href={project.pdfUrl}
                    download
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-800 hover:text-[#084887]"
                  >
                    <Download className="h-3.5 w-3.5 text-[#084887]" />
                    <span>Download PDF</span>
                  </motion.a>
                </div>
              )}

              {/* Case Study Details */}
              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2
                    id="lightbox-project-title"
                    className="font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600">
                    {project.summary}
                  </p>

                  <div className="mt-6 space-y-5 border-t border-slate-200 pt-6">
                    <div>
                      <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                        The Creative Challenge
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                        {project.challenge}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold tracking-wide text-[#084887]">
                        Measured Outcome
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-900">
                        {project.outcome}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Spec Column */}
                <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 lg:col-span-5">
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-medium text-slate-500">Format &amp; Spec</p>
                      <p className="mt-1 font-mono text-sm text-slate-900">{project.formatSpec}</p>
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-xs font-medium text-slate-500">Deliverables</p>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                        {project.deliverables.join(' · ')}
                      </p>
                    </div>

                    <div className="border-t border-slate-200 pt-4">
                      <p className="text-xs font-medium text-slate-500">Production Stack</p>
                      <p className="mt-1.5 font-mono text-xs text-slate-700">
                        {project.tools.join(' / ')}
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onInquireAboutProject(mappedDiscipline, project.title)}
                    className="liquid-glass-btn liquid-glass-btn-primary mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                  >
                    <span>Inquire About a Similar Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Footer Prev/Next Navigation */}
            <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/95 px-6 py-3.5 text-xs">
              <motion.button
                type="button"
                whileHover={{ x: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectProject(prevProject)}
                className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 font-medium text-slate-800 hover:text-[#084887] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 text-[#084887]" />
                <span className="max-w-[140px] truncate sm:max-w-xs">{prevProject.title}</span>
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ x: 2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectProject(nextProject)}
                className="liquid-glass-btn liquid-glass-btn-secondary inline-flex min-h-[38px] items-center gap-2 rounded-full px-3.5 py-1.5 font-medium text-slate-800 hover:text-[#084887] cursor-pointer"
              >
                <span className="max-w-[140px] truncate sm:max-w-xs">{nextProject.title}</span>
                <ArrowRight className="h-4 w-4 text-[#084887]" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
