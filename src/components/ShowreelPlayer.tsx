import { useEffect, useMemo, useState } from 'react';
import { Eye, Pause, Play, RotateCcw, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SHOWREEL_CHAPTERS } from '../data/portfolioData';
import { ImageFallback } from './BespokeArtwork';

interface ShowreelPlayerProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOTAL_DURATION = 90;

function formatTimecode(seconds: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_DURATION, seconds));
  const mins = Math.floor(clamped / 60);
  const secs = Math.floor(clamped % 60);
  const frames = Math.floor((clamped % 1) * 24);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `00:${pad(mins)}:${pad(secs)}:${pad(frames)}`;
}

const WAVEFORM_HEIGHTS = [
  28, 52, 74, 42, 88, 64, 35, 79, 92, 58, 44, 67, 85, 38, 60, 95,
  72, 48, 81, 56, 34, 69, 88, 51, 76, 40, 63, 84, 46, 71, 90, 54,
  36, 68, 82, 49, 75, 61, 43, 86, 59, 39, 73, 91, 47, 65, 78, 41,
];

export default function ShowreelPlayer({ isOpen, onClose }: ShowreelPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [colorMode, setColorMode] = useState<'graded' | 'log'>('graded');
  const [failedChapterImages, setFailedChapterImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isOpen) {
      setCurrentTime(0);
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Smooth 24fps playback interval
  useEffect(() => {
    if (!isPlaying || !isOpen) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.08;
        if (next >= TOTAL_DURATION) {
          return 0;
        }
        return next;
      });
    }, 80);
    return () => window.clearInterval(interval);
  }, [isPlaying, isOpen]);

  const activeChapter = useMemo(() => {
    return (
      SHOWREEL_CHAPTERS.find(
        (ch) => currentTime >= ch.startSec && currentTime < ch.endSec
      ) || SHOWREEL_CHAPTERS[0]
    );
  }, [currentTime]);

  const progressPercent = (currentTime / TOTAL_DURATION) * 100;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="showreel-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="showreel-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-md sm:p-6 lg:p-10"
          onClick={onClose}
        >
          <motion.div
            key="showreel-sheet"
            initial={{ opacity: 0, scale: 0.94, y: 14, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.96, y: 10, filter: 'blur(6px)' }}
            transition={{ duration: 0.32, ease: [0.32, 0.72, 0, 1] }}
            className="liquid-glass-surface relative flex max-h-[92vh] w-full max-w-[1140px] flex-col overflow-hidden rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#084887]">
                  2026 Director &amp; Editor Showreel
                </p>
                <h2 id="showreel-modal-title" className="font-display text-lg font-semibold text-slate-900">
                  Interactive Timeline &amp; Color Grade Reel
                </h2>
              </div>

              <div className="flex items-center gap-3">
                {/* Liquid Glass Color Grade Toggle */}
                <div className="liquid-glass-dock inline-flex items-center gap-1 rounded-full p-1">
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setColorMode('graded')}
                    className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      colorMode === 'graded'
                        ? 'text-white font-semibold'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {colorMode === 'graded' && (
                      <motion.span
                        layoutId="showreel-grade-liquid-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34, mass: 0.75 }}
                        className="liquid-glass-active-pill absolute inset-0 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <Eye className="relative z-10 h-3.5 w-3.5" />
                    <span className="relative z-10">Final Grade</span>
                  </motion.button>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setColorMode('log')}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer ${
                      colorMode === 'log'
                        ? 'text-white font-semibold'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {colorMode === 'log' && (
                      <motion.span
                        layoutId="showreel-grade-liquid-pill"
                        transition={{ type: 'spring', stiffness: 450, damping: 34, mass: 0.75 }}
                        className="liquid-glass-active-pill absolute inset-0 rounded-full"
                        aria-hidden="true"
                      />
                    )}
                    <span className="relative z-10">Log-C Raw</span>
                  </motion.button>
                </div>

                <motion.button
                  type="button"
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClose}
                  aria-label="Close showreel player"
                  className="liquid-glass-btn liquid-glass-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </motion.button>
              </div>
            </div>

            {/* Scrollable Player Body */}
            <div className="overflow-y-auto bg-white">
              {/* Viewport Canvas (Cinema black reference monitor for accurate color grade comparison) */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                {!failedChapterImages[activeChapter.id] ? (
                  <img
                    key={activeChapter.id}
                    src={activeChapter.imageUrl}
                    alt={activeChapter.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedChapterImages((prev) => ({ ...prev, [activeChapter.id]: true }))
                    }
                    className="h-full w-full object-cover transition-[filter,transform] duration-300 ease-out"
                    style={{
                      filter:
                        colorMode === 'log'
                          ? 'saturate(0.38) contrast(0.76) brightness(1.08)'
                          : 'saturate(1.05) contrast(1.04)',
                      transform: isPlaying ? 'scale(1.03)' : 'scale(1)',
                    }}
                  />
                ) : (
                  <ImageFallback title={activeChapter.title} category="video-editing" />
                )}

                {/* Measured contrast scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/30" />

                {/* Top Monitor Specs */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-4 sm:p-6">
                  <div className="flex items-center gap-3 text-xs font-medium text-zinc-200">
                    <span className="font-mono text-[#909cc2]">{activeChapter.index}</span>
                    <span>{activeChapter.discipline}</span>
                    <span aria-hidden="true" className="text-zinc-500">·</span>
                    <span className="hidden sm:inline font-mono text-zinc-300">
                      {colorMode === 'log' ? 'ARRI LogC3 Unconverted' : activeChapter.lutProfile}
                    </span>
                  </div>

                  <div className="rounded-md bg-black/75 px-3 py-1 font-mono text-xs text-zinc-100 backdrop-blur-sm">
                    {formatTimecode(currentTime)} <span className="text-zinc-500">/</span> 00:01:30:00
                  </div>
                </div>

                {/* Bottom Caption & Transport Play Overlay */}
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-4 sm:flex-row sm:items-end sm:justify-between sm:p-6">
                  <div className="max-w-xl">
                    <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                      {activeChapter.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-zinc-200">{activeChapter.notes}</p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.06 }}
                      whileTap={{ scale: 0.92 }}
                      onClick={() => {
                        setCurrentTime(0);
                        setIsPlaying(true);
                      }}
                      aria-label="Restart showreel"
                      className="liquid-glass-btn liquid-glass-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-800 hover:text-[#084887] cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => setIsPlaying((prev) => !prev)}
                      className="liquid-glass-btn liquid-glass-btn-primary inline-flex h-10 items-center gap-2 rounded-full px-5 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-4 w-4 fill-current" />
                          <span>Pause Reel</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 fill-current" />
                          <span>Play Reel</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Interactive Multi-Track NLE Timeline Scrubber */}
              <div className="border-t border-slate-200 bg-[#F8FAFC] p-4 sm:p-6">
                {/* Scrubber Slider */}
                <div className="relative">
                  <label htmlFor="showreel-scrubber" className="sr-only">
                    Scrub showreel timeline
                  </label>
                  <input
                    id="showreel-scrubber"
                    type="range"
                    min={0}
                    max={TOTAL_DURATION}
                    step={0.1}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(parseFloat(e.target.value))}
                    className="relative z-20 h-6 w-full cursor-pointer appearance-none bg-transparent accent-[#084887]"
                  />
                  {/* Custom Visual Track Underlay */}
                  <div className="pointer-events-none absolute inset-x-0 top-1/2 h-2 -translate-y-1/2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full bg-gradient-to-r from-[#084887] to-[#5F73AA]"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Audio Waveform Track Visual */}
                <div className="mt-3 flex h-7 items-end gap-1 overflow-hidden opacity-90" aria-hidden="true">
                  {WAVEFORM_HEIGHTS.map((height, idx) => {
                    const barPos = (idx / WAVEFORM_HEIGHTS.length) * 100;
                    const isPlayed = barPos <= progressPercent;
                    return (
                      <div
                        key={idx}
                        className={`flex-1 rounded-t-sm transition-colors duration-100 ${
                          isPlayed ? 'bg-[#084887]' : 'bg-slate-300'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    );
                  })}
                </div>

                {/* Chapter Jump Buttons */}
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {SHOWREEL_CHAPTERS.map((chapter) => {
                    const isCurrent = activeChapter.id === chapter.id;
                    return (
                      <motion.button
                        key={chapter.id}
                        type="button"
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setCurrentTime(chapter.startSec + 0.2);
                          setIsPlaying(true);
                        }}
                        className={`liquid-glass-btn flex flex-col rounded-xl border p-3.5 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer ${
                          isCurrent
                            ? 'border-[#084887]/55 bg-[#084887]/8 shadow-xs'
                            : 'border-slate-200 bg-white hover:border-[#084887]/35'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono">
                          <span className={isCurrent ? 'font-semibold text-[#084887]' : 'text-slate-500'}>
                            {chapter.index} · {formatTimecode(chapter.startSec).slice(3, 8)}
                          </span>
                          <span className="text-slate-500">{chapter.aspectSpec.split('·')[0].trim()}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-slate-900 truncate">
                          {chapter.title}
                        </p>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
