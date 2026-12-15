export interface CvExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
  keyMetrics: { label: string; value: string }[];
}

export interface CvSkillCategory {
  category: string;
  items: string[];
  proficiency: number;
  projectShare: string;
}

export interface CvEducationItem {
  credential: string;
  institution: string;
  type: 'Education' | 'Certification';
}

export interface InfographicKpi {
  id: string;
  numericTarget: number;
  prefix?: string;
  suffix: string;
  ringPercent: number;
  label: string;
  context: string;
}

export const CV_PROFILE = {
  name: 'Waqar Khan',
  title: 'Graphic Designer & Video Editor',
  specialty: 'AI-Assisted Content Production',
  location: 'Peshawar, Pakistan',
  phone: '+92 315 9687206',
  email: 'waqarkhanofficial2001@gmail.com',
  resumePdfPath: '/assets/aistudio/Waqar_Resume_92272baf.pdf',
  summary:
    'Graphic Designer and Video Editor with 4 years of experience leading branding, print, digital design, and video content projects for local and international clients. Skilled in Adobe Illustrator, Photoshop, Premiere Pro, and CapCut, with hands-on experience in AI-driven image and video generation, including Higgsfield AI. Proven track record of building brand identities, producing engaging video content, mentoring junior designers, and delivering on-brand creative under deadline.',
};

export const CV_INFOGRAPHIC_KPIS: InfographicKpi[] = [
  {
    id: 'approval',
    numericTarget: 95,
    suffix: '%+',
    ringPercent: 95,
    label: 'First-Round Approval Rate',
    context: 'Direct international client brief translation at Softlixx',
  },
  {
    id: 'brands',
    numericTarget: 50,
    suffix: '+',
    ringPercent: 88,
    label: 'Brand Identities Owned',
    context: '30+ corporate brands & 20+ local business identities',
  },
  {
    id: 'monthly',
    numericTarget: 15,
    suffix: '+',
    ringPercent: 82,
    label: 'Monthly Client Projects',
    context: 'Leading a 4-designer team across branding & video',
  },
  {
    id: 'repeat',
    numericTarget: 25,
    prefix: '+',
    suffix: '%',
    ringPercent: 75,
    label: 'Repeat Business Growth',
    context: 'Driven by international design & video account support',
  },
];

export const CV_SKILL_CATEGORIES: CvSkillCategory[] = [
  {
    category: 'Design Suite',
    items: [
      'Adobe Illustrator',
      'Adobe Photoshop',
      'Adobe Lightroom',
      'Adobe Dimension',
      'CorelDRAW',
      'Canva',
    ],
    proficiency: 96,
    projectShare: '6 Tools · Core Stack',
  },
  {
    category: 'Branding & Print',
    items: ['Brand Identity Design', 'Logo Design', 'Print & Digital Production'],
    proficiency: 95,
    projectShare: '50+ Brands · 50+ Print Clients',
  },
  {
    category: 'Video Production',
    items: ['Adobe Premiere Pro', 'CapCut', 'Video Editing'],
    proficiency: 92,
    projectShare: 'Short-Form & Marketing Video',
  },
  {
    category: 'AI Content Tools',
    items: ['Higgsfield AI', 'AI Image Generation', 'AI Video Generation'],
    proficiency: 90,
    projectShare: 'Rapid Concept & Asset Gen',
  },
  {
    category: 'Leadership & Client Ops',
    items: ['Client Management', 'Team Mentoring', 'Microsoft Office'],
    proficiency: 94,
    projectShare: '4 Led · 3 Juniors Mentored',
  },
];

export const CV_EXPERIENCE: CvExperienceItem[] = [
  {
    id: 'softlixx',
    role: 'Graphic Designer & Video Editor',
    company: 'Softlixx Technologies Pvt Ltd',
    location: 'Peshawar, Pakistan',
    period: '2021 – Present',
    keyMetrics: [
      { label: 'Team Led', value: '4 Designers' },
      { label: 'Monthly Volume', value: '15+ Projects' },
      { label: 'Approval Rate', value: '95%+' },
      { label: 'Brands Owned', value: '30+ Brands' },
    ],
    highlights: [
      'Lead a design team of 4 designers, producing graphics and video content for 15+ client projects across branding, marketing, and digital media each month.',
      'Edit and produce short-form and marketing videos using Premiere Pro and CapCut, supporting campaign and social media content.',
      'Apply AI image and video generation tools, including Higgsfield AI, to speed up concept development and content production for client projects.',
      'Manage design relationships directly with international clients, translating briefs into final assets with a 95%+ first-round approval rate.',
      'Own branding initiatives end-to-end — logo design, corporate identity systems, and marketing collateral — for 30+ brands.',
      'Mentor 3 junior designers on design fundamentals and client workflow, improving team turnaround time.',
      'Deliver design and video support for international client accounts, contributing to 25% growth in repeat business.',
    ],
  },
  {
    id: 'ozone',
    role: 'Junior Graphic Designer',
    company: 'Ozone Printing Press',
    location: 'Peshawar, Pakistan',
    period: '2020 – 2021',
    keyMetrics: [
      { label: 'Local Clients', value: '50+ Businesses' },
      { label: 'Active Campaigns', value: '10+ Campaigns' },
      { label: 'Identities Built', value: '20+ Logos' },
    ],
    highlights: [
      'Produced print and digital designs for 50+ local business clients, consistently praised in client feedback.',
      'Supported senior designers on marketing materials and social media graphics for 10+ active campaigns.',
      'Designed logos and full brand identities for 20+ local businesses from concept through final delivery.',
    ],
  },
];

export const CV_EDUCATION: CvEducationItem[] = [
  {
    credential: 'HSSC – Computer Science',
    institution: 'Working Folks Grammar College',
    type: 'Education',
  },
  {
    credential: 'Matric – Science',
    institution: 'Working Folks Grammar School',
    type: 'Education',
  },
  {
    credential: 'Certification in Web Development',
    institution: 'NAVTTC',
    type: 'Certification',
  },
  {
    credential: 'Certification in Graphic Designing',
    institution: 'GATTC',
    type: 'Certification',
  },
];
