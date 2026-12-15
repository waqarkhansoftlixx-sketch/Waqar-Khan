import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { motion, MotionConfig } from 'motion/react';
import AboutPage from './components/AboutPage';
import AiGenerationPage from './components/AiGenerationPage';
import CapabilitiesAndProof from './components/CapabilitiesAndProof';
import ContactSection from './components/ContactSection';
import Header, { PortfolioSection } from './components/Header';
import Hero from './components/Hero';
import ProjectLightbox from './components/ProjectLightbox';
import SelectedWork from './components/SelectedWork';
import ShowreelPlayer from './components/ShowreelPlayer';
import { PORTFOLIO_PROJECTS, ProjectItem } from './data/portfolioData';

export default function App() {
  const [lightboxState, setLightboxState] = useState<{
    project: ProjectItem;
    collection: ProjectItem[];
  } | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [contactPreset, setContactPreset] = useState<{
    discipline?: string;
    note?: string;
  }>({});
  const [folderRequest, setFolderRequest] = useState<{
    id: string;
    nonce: number;
  } | null>(null);

  const handleOpenFolderFromHome = (folderId: string) => {
    setFolderRequest({ id: folderId, nonce: Date.now() });
  };

  const scrollToSection = (id: string, behavior: ScrollBehavior = 'smooth') => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior });
    }
  };

  // Sync initial URL hash on page load or hash navigation
  useEffect(() => {
    const scrollFromHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash && ['home', 'work', 'ai-generation', 'about', 'contact'].includes(hash)) {
        if (hash === 'home') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        } else {
          window.setTimeout(() => scrollToSection(hash, 'auto'), 40);
        }
      }
    };
    scrollFromHash();
    window.addEventListener('hashchange', scrollFromHash);
    return () => window.removeEventListener('hashchange', scrollFromHash);
  }, []);

  const handleNavigate = (target: PortfolioSection | 'top') => {
    if (target === 'top' || target === 'home') {
      window.history.replaceState(null, '', target === 'home' ? '#home' : '#');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    window.history.replaceState(null, '', `#${target}`);
    scrollToSection(target, 'smooth');
  };

  const handleWatchShowreel = () => {
    setShowreelOpen(true);
  };

  const handleStartProject = () => {
    window.history.replaceState(null, '', '#contact');
    scrollToSection('contact', 'smooth');
    window.setTimeout(() => {
      document.getElementById('contact-name')?.focus();
    }, 350);
  };

  const handleInquireFromProject = (discipline: string, projectTitle: string) => {
    setLightboxState(null);
    setContactPreset({ discipline, note: projectTitle });
    window.history.replaceState(null, '', '#contact');
    scrollToSection('contact', 'smooth');
    window.setTimeout(() => {
      document.getElementById('contact-name')?.focus();
    }, 350);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F8FB] text-slate-900">
        <Header
          onNavigate={handleNavigate}
          onStartProject={handleStartProject}
        />

        <main>
          <Hero
            onWatchShowreel={handleWatchShowreel}
            onOpenAbout={() => handleNavigate('about')}
            onOpenFolder={handleOpenFolderFromHome}
            onSelectProject={(project, collection) =>
              setLightboxState({ project, collection })
            }
          />

          <SelectedWork
            externalFolderRequest={folderRequest}
            onSelectProject={(project, collection) =>
              setLightboxState({ project, collection })
            }
          />

          <CapabilitiesAndProof
            onOpenFolder={handleOpenFolderFromHome}
            onSelectProject={(project, collection) =>
              setLightboxState({ project, collection })
            }
          />

          <AiGenerationPage
            onSelectProject={(project, collection) =>
              setLightboxState({ project, collection })
            }
            onStartProject={handleStartProject}
          />

          <AboutPage onStartProject={handleStartProject} />
        </main>

        <ContactSection
          preselectedDiscipline={contactPreset.discipline}
          preselectedNote={contactPreset.note}
        />

        <footer className="border-t border-slate-200 bg-white py-10">
          <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-6 text-xs text-slate-500 sm:flex-row sm:items-center lg:px-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-sm font-semibold text-slate-900">
                Waqar Khan
              </span>
              <span aria-hidden="true">·</span>
              <span>Graphic Design &amp; Video Editing</span>
              <span aria-hidden="true">·</span>
              <span>© {new Date().getFullYear()} All Rights Reserved</span>
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="transition-colors hover:text-[#084887] cursor-pointer"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('work')}
                className="transition-colors hover:text-[#084887] cursor-pointer"
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('ai-generation')}
                className="transition-colors hover:text-[#084887] cursor-pointer"
              >
                AI Work
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('about')}
                className="transition-colors hover:text-[#084887] cursor-pointer"
              >
                About Me
              </button>
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => handleNavigate('top')}
                className="liquid-glass-btn liquid-glass-btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-slate-700 hover:text-slate-950 cursor-pointer"
              >
                <span>Back to Top</span>
                <ArrowUp className="h-3.5 w-3.5 text-[#084887]" />
              </motion.button>
            </div>
          </div>
        </footer>

        <ProjectLightbox
          project={lightboxState?.project ?? null}
          collection={lightboxState?.collection ?? PORTFOLIO_PROJECTS}
          onClose={() => setLightboxState(null)}
          onSelectProject={(project) =>
            setLightboxState((prev) => ({
              project,
              collection: prev?.collection ?? PORTFOLIO_PROJECTS,
            }))
          }
          onInquireAboutProject={handleInquireFromProject}
        />

        <ShowreelPlayer
          isOpen={showreelOpen}
          onClose={() => setShowreelOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
