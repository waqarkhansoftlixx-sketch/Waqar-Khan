import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';

export type PortfolioSection = 'home' | 'work' | 'ai-generation' | 'about' | 'contact';

interface HeaderProps {
  onNavigate: (target: PortfolioSection | 'top') => void;
  onStartProject: () => void;
}

const NAV_ITEMS: { label: string; section: PortfolioSection }[] = [
  { label: 'Home', section: 'home' },
  { label: 'Work', section: 'work' },
  { label: 'AI Work', section: 'ai-generation' },
  { label: 'About Me', section: 'about' },
  { label: 'Contact', section: 'contact' },
];

const ORDERED_SECTIONS: PortfolioSection[] = [
  'contact',
  'about',
  'ai-generation',
  'work',
  'home',
];

function computeActiveSection(scrollYPos: number): PortfolioSection {
  if (typeof window === 'undefined') return 'home';

  if (scrollYPos <= 40) {
    return 'home';
  }

  const contactEl = document.getElementById('contact');
  if (
    contactEl &&
    window.innerHeight + scrollYPos >= document.documentElement.scrollHeight - 60 &&
    contactEl.getBoundingClientRect().top < window.innerHeight * 0.9
  ) {
    return 'contact';
  }

  const triggerY = Math.max(140, window.innerHeight * 0.36);

  for (const id of ORDERED_SECTIONS) {
    const el = document.getElementById(id);
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    if (rect.top <= triggerY) {
      return id;
    }
  }

  return 'home';
}

export default function Header({ onNavigate, onStartProject }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<PortfolioSection>('home');
  const manualLockRef = useRef<number>(0);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const syncInitial = () => {
      setIsScrolled(window.scrollY > 18);
      setActiveSection(computeActiveSection(window.scrollY));
    };
    const timer = window.setTimeout(syncInitial, 60);
    return () => window.clearTimeout(timer);
  }, []);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const nextScrolled = latest > 18;
    if (nextScrolled !== isScrolled) {
      setIsScrolled(nextScrolled);
    }

    if (Date.now() < manualLockRef.current) {
      return;
    }

    const nextSection = computeActiveSection(latest);
    if (nextSection !== activeSection) {
      setActiveSection(nextSection);
    }
  });

  const handleNavClick = (section: PortfolioSection) => {
    manualLockRef.current = Date.now() + 900;
    setActiveSection(section);
    onNavigate(section);
  };

  const handleStartProjectClick = () => {
    manualLockRef.current = Date.now() + 900;
    setActiveSection('contact');
    onStartProject();
  };

  return (
    <header
      data-scrolled={isScrolled ? 'true' : 'false'}
      className="liquid-glass-header sticky top-0 z-40"
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single text element wordmark */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            manualLockRef.current = Date.now() + 900;
            setActiveSection('home');
            onNavigate('home');
          }}
          className="font-display text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 transition-colors hover:text-[#084887] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] rounded-sm cursor-pointer"
        >
          Waqar Khan
        </motion.button>

        {/* Zone 2: iOS Liquid Glass Floating Pill Navigation across all sections */}
        <nav
          aria-label="Primary navigation"
          className="liquid-glass-dock hidden md:flex items-center gap-1 rounded-full p-1 text-xs font-medium text-slate-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActivePill = activeSection === item.section;

            return (
              <motion.button
                key={item.label}
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={() => handleNavClick(item.section)}
                aria-current={isActivePill ? 'location' : undefined}
                className={`relative rounded-full px-4 py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer ${
                  isActivePill ? 'text-white font-semibold' : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {isActivePill && (
                  <motion.span
                    layoutId="header-nav-liquid-pill"
                    transition={{ type: 'spring', stiffness: 450, damping: 34, mass: 0.75 }}
                    className="liquid-glass-active-pill absolute inset-0 rounded-full"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary liquid glass action */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
            onClick={handleStartProjectClick}
            className="liquid-glass-btn liquid-glass-btn-primary hidden sm:inline-flex items-center justify-center rounded-full px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F8FB] cursor-pointer"
          >
            <span>Start a Project</span>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="liquid-glass-btn liquid-glass-btn-secondary inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:text-slate-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084887] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </motion.button>
        </div>
      </div>

      {/* Liquid Glass Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
            transition={{ duration: 0.24, ease: [0.32, 0.72, 0, 1] }}
            className="liquid-glass-surface border-t border-slate-200/80 px-6 py-5 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isDedicatedPageActive = activeSection === item.section;
                return (
                  <motion.button
                    key={item.label}
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleNavClick(item.section);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-left text-base font-medium transition-colors cursor-pointer ${
                      isDedicatedPageActive
                        ? 'liquid-glass-active-pill text-white'
                        : 'text-slate-700 hover:bg-slate-900/[0.05] hover:text-slate-950'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleStartProjectClick();
                }}
                className="liquid-glass-btn liquid-glass-btn-primary mt-2 inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold text-white cursor-pointer"
              >
                <span>Start a Project</span>
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      {/* Scroll-Driven Studio Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothScrollProgress, transformOrigin: 'left' }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#084887] via-[#4178B8] to-[#909cc2]"
      />
    </header>
  );
}
