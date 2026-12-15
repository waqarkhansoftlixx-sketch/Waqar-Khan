export type AiCategory = 'all' | 'ai-image' | 'ai-video' | 'higgsfield';

export type AiArtworkVariant =
  | 'ai-higgsfield-orbit'
  | 'ai-product-relight'
  | 'ai-cyber-architect'
  | 'ai-fashion-motion'
  | 'ai-social-hook'
  | 'ai-concept-storyboard';

export interface AiWorkItem {
  id: string;
  title: string;
  client: string;
  year: string;
  aiCategory: Exclude<AiCategory, 'all'>;
  categoryLabel: string;
  formatSpec: string;
  duration?: string;
  summary: string;
  promptDirection: string;
  postFinish: string;
  tools: string[];
  deliverables: string[];
  imageUrl?: string;
  artworkVariant: AiArtworkVariant;
}

export const AI_PIPELINE_STAGES = [
  {
    step: '01.',
    title: 'Visual Direction & Prompt Architecture',
    description:
      'Translate brand guidelines and campaign briefs into structured camera, lighting, and material prompts—locking aspect ratio and color temperature before synthesis.',
  },
  {
    step: '02.',
    title: 'Higgsfield AI & Generative Synthesis',
    description:
      'Produce controlled camera orbits, dynamic product reveals, and stylized keyframes using Higgsfield AI, AI image generation, and AI video generation workflows.',
  },
  {
    step: '03.',
    title: 'Human Editorial, Retouch & Color Finish',
    description:
      'Refine typography, clean composite seams in Photoshop & Illustrator, and pace sound-driven final cuts in Premiere Pro & CapCut for 95%+ first-round approval.',
  },
];

export const AI_WORK_ITEMS: AiWorkItem[] = [
  {
    id: 'ai-higgsfield-chrono',
    title: 'Higgsfield Camera Orbit — Horology Spec Spot',
    client: 'Client Campaign Concept',
    year: '2026',
    aiCategory: 'higgsfield',
    categoryLabel: 'Higgsfield AI',
    formatSpec: '00:24 · 9:16 & 16:9 Motion',
    duration: '00:24',
    summary:
      'Dynamic 360-degree macro camera orbit around a brushed titanium timepiece synthesized with Higgsfield AI motion controls and finished with sound-synced speed ramps.',
    promptDirection:
      'Locked macro focal length, low-key cobalt rim lighting, controlled dolly-orbit trajectory without specular flicker.',
    postFinish:
      'Upscaled frame sequence, dial typography composite in Photoshop, rhythmic cut & SFX mix in Premiere Pro.',
    tools: ['Higgsfield AI', 'Premiere Pro', 'Photoshop'],
    deliverables: ['16:9 Master Spot', '9:16 Reels Cut', 'Key Visual Stills'],
    artworkVariant: 'ai-higgsfield-orbit',
  },
  {
    id: 'ai-image-obsidian-bottle',
    title: 'Obsidian Vessel — Generative Studio Lighting',
    client: 'Softlixx Brand Exploration',
    year: '2026',
    aiCategory: 'ai-image',
    categoryLabel: 'AI Image Generation',
    formatSpec: '4K Print & Social Key Art',
    summary:
      'Rapid mood-to-key-visual exploration for a luxury fragrance bottle resting on dark basalt stone, cutting pre-shoot concept approval from days to hours.',
    promptDirection:
      'Hard directional tungsten-and-slate split lighting, wet stone texture fidelity, negative space reserved for packaging typography.',
    postFinish:
      'Label vector wrap and metallic edge cleanup in Adobe Illustrator & Photoshop for client pitch deck.',
    tools: ['AI Image Generation', 'Photoshop', 'Illustrator'],
    deliverables: ['6 Lighting Directions', 'Print-Ready Hero Frame', 'Packaging Mockup'],
    artworkVariant: 'ai-product-relight',
  },
  {
    id: 'ai-video-kinetic-reel',
    title: 'Pulse — AI Short-Form Campaign Cut',
    client: 'International Social Account',
    year: '2026',
    aiCategory: 'ai-video',
    categoryLabel: 'AI Video Generation',
    formatSpec: '00:32 · 9:16 Vertical',
    duration: '00:32',
    summary:
      'High-retention vertical ad sequence pairing AI-generated atmospheric transitions with kinetic typography and crisp beat-matched CapCut & Premiere Pro cuts.',
    promptDirection:
      'Smooth match-cut motion vectors between architectural concrete and studio silhouette shots at 24fps.',
    postFinish:
      'Beat-synced captions, brand color LUT calibration, and multi-hook A/B variations in CapCut & Premiere Pro.',
    tools: ['AI Video Generation', 'CapCut', 'Premiere Pro'],
    deliverables: ['3 Hook Variations', 'Vertical Ad Master', 'Caption Style Kit'],
    artworkVariant: 'ai-social-hook',
  },
  {
    id: 'ai-higgsfield-lookbook',
    title: 'Monolith Apparel — AI Runway Motion',
    client: 'Digital Campaign Pitch',
    year: '2025',
    aiCategory: 'higgsfield',
    categoryLabel: 'Higgsfield AI',
    formatSpec: '00:18 · 4:5 Editorial Feed',
    duration: '00:18',
    summary:
      'Controlled handheld tracking shot transforming static garment photography into an editorial motion sequence using Higgsfield AI.',
    promptDirection:
      'Natural fabric physics, subtle handheld push-in, desaturated cool architectural palette.',
    postFinish:
      'Grain harmonization, garment detail preservation, and brand title lockups in Premiere Pro.',
    tools: ['Higgsfield AI', 'Lightroom', 'Premiere Pro'],
    deliverables: ['4:5 Feed Loops', 'Motion Lookbook', 'Grade Presets'],
    artworkVariant: 'ai-fashion-motion',
  },
  {
    id: 'ai-image-spatial-set',
    title: 'Architectural Set Design — Concept Series',
    client: 'Commercial Pre-Production',
    year: '2025',
    aiCategory: 'ai-image',
    categoryLabel: 'AI Image Generation',
    formatSpec: '16:9 Set & Mood Boards',
    summary:
      'Bespoke brutalist concrete and cobalt-lit interior environments generated to align directors and international clients prior to production.',
    promptDirection:
      'Wide-angle 24mm anamorphic perspective, monolithic brutalist geometry, controlled deep shadow contrast.',
    postFinish:
      'Color balance and perspective grid annotation inside Photoshop and InDesign pitch decks.',
    tools: ['AI Image Generation', 'Photoshop', 'Lightroom'],
    deliverables: ['12-Frame Treatment Deck', 'Lighting Reference Plates'],
    artworkVariant: 'ai-cyber-architect',
  },
  {
    id: 'ai-video-storyboard',
    title: 'Kinetic Storyboard — Generative Animatic',
    client: 'Softlixx Client Briefs',
    year: '2026',
    aiCategory: 'ai-video',
    categoryLabel: 'AI Video Generation',
    formatSpec: '00:45 · Pacing Animatic',
    duration: '00:45',
    summary:
      'Full 12-scene animated pre-visualization sequence enabling international clients to approve pacing, framing, and voiceover timing before final edit.',
    promptDirection:
      'Consistent character and camera framing across establishing, medium, and macro insert beats.',
    postFinish:
      'Timecode burn-in, temp score pacing, and frame-accurate transition markers in Premiere Pro.',
    tools: ['AI Video Generation', 'AI Image Generation', 'Premiere Pro'],
    deliverables: ['Timed Animatic Cut', 'Shot List Sheet', 'Approved Storyboard'],
    artworkVariant: 'ai-concept-storyboard',
  },
];
