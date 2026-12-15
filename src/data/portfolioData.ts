import type { AiArtworkVariant } from './aiWorkData';
import { DRIVE_FOLDERS, DRIVE_PORTFOLIO_PROJECTS } from './drivePortfolioData';

export type WorkCategory =
  | 'all'
  | 'brand-guidlines'
  | 'certificate'
  | 'company-profile'
  | 'flyer-design'
  | 'gig-images'
  | 'guide-design'
  | 'logo-designs'
  | 'packaging-designs'
  | 'signature-block'
  | 'social-media-posts'
  | 'stationery-and-business-card'
  | 'youtube-thumbnails'
  | 'graphic-design'
  | 'video-editing'
  | 'motion';

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<WorkCategory, 'all'>;
  categoryLabel: string;
  formatSpec: string;
  summary: string;
  challenge: string;
  outcome: string;
  deliverables: string[];
  tools: string[];
  imageUrl?: string;
  pdfUrl?: string;
  svgArtwork?: 'kinetic-type' | 'editorial-grid' | AiArtworkVariant;
  featured?: boolean;
  aspectClass: string;
  duration?: string;
}

export interface ShowreelChapter {
  id: string;
  index: string;
  title: string;
  discipline: string;
  startSec: number;
  endSec: number;
  imageUrl: string;
  aspectSpec: string;
  lutProfile: string;
  notes: string;
}

export interface CapabilityItem {
  number: string;
  title: string;
  discipline: 'Graphic Design' | 'Video Editing';
  description: string;
  deliverables: string;
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
  organization: string;
  metric: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_editing_suite_1797075969452.jpg';

export { DRIVE_FOLDERS };

export const PORTFOLIO_PROJECTS: ProjectItem[] = DRIVE_PORTFOLIO_PROJECTS;

export const SHOWREEL_CHAPTERS: ShowreelChapter[] = [
  {
    id: 'ch-commercial',
    index: '01',
    title: 'Nocturne Auto — Commercial Rhythm',
    discipline: 'Commercial Edit & Color',
    startSec: 0,
    endSec: 24,
    imageUrl: '/src/assets/images/work_neon_noir_film_1797075968633.jpg',
    aspectSpec: '2.39:1 · 24fps',
    lutProfile: 'Kodak 2383 Warm Sodium',
    notes: 'Speed-ramped match cuts timed to percussive exhaust transients and wet asphalt reflections.',
  },
  {
    id: 'ch-documentary',
    index: '02',
    title: 'Copper Room — Documentary Pacing',
    discipline: 'Narrative & Music Cut',
    startSec: 24,
    endSec: 48,
    imageUrl: '/src/assets/images/work_documentary_cut_1797075969098.jpg',
    aspectSpec: '1.85:1 · 24fps',
    lutProfile: '35mm Halation Amber',
    notes: 'Long-take acoustic phrasing cut on natural room breaths with subtle analog gate weave.',
  },
  {
    id: 'ch-brand-motion',
    index: '03',
    title: 'Aurora Atelier — Tactile Reveal',
    discipline: 'Brand Film & Motion',
    startSec: 48,
    endSec: 70,
    imageUrl: '/src/assets/images/work_monolith_brand_1797075969503.jpg',
    aspectSpec: '16:9 · 24fps',
    lutProfile: 'Slate Contrast Curve',
    notes: 'Macro studio product sequence combining tactile foley sound design with kinetic typography.',
  },
  {
    id: 'ch-suite-grade',
    index: '04',
    title: 'Suite Breakdown — Color & Finishing',
    discipline: 'DaVinci Resolve Finishing',
    startSec: 70,
    endSec: 90,
    imageUrl: '/src/assets/images/hero_editing_suite_1797075969452.jpg',
    aspectSpec: '16:9 · ACEScct',
    lutProfile: 'ACES Filmic Master',
    notes: 'Node-based primary balancing, sky/skin isolation, and calibrated theatrical DCP delivery.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    number: '01.',
    title: 'Brand Identity & Packaging Systems',
    discipline: 'Graphic Design',
    description:
      'Distinctive wordmarks, typographic hierarchies, print packaging, and comprehensive visual manuals engineered to stay sharp from business cards to billboards.',
    deliverables: 'Logo Systems · Packaging · Print Specs · Design Guidelines',
  },
  {
    number: '02.',
    title: 'Editorial Art Direction & Poster Craft',
    discipline: 'Graphic Design',
    description:
      'Swiss-inspired exhibition posters, album sleeves, monographs, and high-impact key art built on disciplined grid geometry and tactile print intuition.',
    deliverables: 'Posters · Vinyl Sleeves · Books · Campaign Key Art',
  },
  {
    number: '03.',
    title: 'Commercial, Music & Documentary Editing',
    discipline: 'Video Editing',
    description:
      'Story-first offline and online editorial across commercial spots, music videos, and documentary shorts—cut for emotional rhythm, pacing, and retention.',
    deliverables: 'Director’s Cuts · Trailers · Doc Shorts · Multi-Aspect Masters',
  },
  {
    number: '04.',
    title: 'Color Grading & Kinetic Title Design',
    discipline: 'Video Editing',
    description:
      'Cinematic DaVinci Resolve color finishing, film-print emulation, and custom After Effects motion title packages that unify brand design with moving picture.',
    deliverables: 'ACES Color Grading · Title Sequences · MOGRT Kits · Sound Sync',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      'Waqar brought rare dual fluency—he designed our entire launch visual identity and cut the flagship spot himself, eliminating the usual friction between brand team and post house.',
    author: 'Marcus Vance',
    role: 'Head of Brand',
    organization: 'Kestrel Automotive',
    metric: '3.8M organic views · +42% completion',
  },
  {
    quote:
      'Every frame of our documentary felt unhurried yet gripping. His ear for musical pacing and tactile sleeve design gave the album release a unified voice across screen and print.',
    author: 'Elena Lindqvist',
    role: 'Executive Producer',
    organization: 'Alder Records',
    metric: '3 festival selections · 2nd vinyl press',
  },
];
