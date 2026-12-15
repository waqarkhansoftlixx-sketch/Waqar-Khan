import type { ProjectItem } from './portfolioData';

export interface DriveFolderMeta {
  id: string;
  label: string;
  count: number;
}

export const DRIVE_FOLDERS: DriveFolderMeta[] = [
  {
    "id": "brand-guidlines",
    "label": "Brand Guidlines",
    "count": 3
  },
  {
    "id": "certificate",
    "label": "Certificate",
    "count": 2
  },
  {
    "id": "company-profile",
    "label": "Company Profile",
    "count": 8
  },
  {
    "id": "flyer-design",
    "label": "Flyer Design",
    "count": 17
  },
  {
    "id": "gig-images",
    "label": "Gig Images",
    "count": 1
  },
  {
    "id": "guide-design",
    "label": "Guide Design",
    "count": 8
  },
  {
    "id": "logo-designs",
    "label": "Logo Designs",
    "count": 41
  },
  {
    "id": "packaging-designs",
    "label": "Packaging Designs",
    "count": 4
  },
  {
    "id": "signature-block",
    "label": "Signature Block",
    "count": 4
  },
  {
    "id": "social-media-posts",
    "label": "Social Media Posts",
    "count": 50
  },
  {
    "id": "stationery-and-business-card",
    "label": "Stationery and Business Card",
    "count": 11
  },
  {
    "id": "youtube-thumbnails",
    "label": "Youtube Thumbnails",
    "count": 3
  }
];

export const DRIVE_PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    "id": "brand-guidlines-1-altamis-advisory",
    "title": "Altamis Advisory",
    "client": "Brand Guidlines",
    "year": "2025",
    "category": "brand-guidlines",
    "categoryLabel": "Brand Guidlines",
    "formatSpec": "PDF Brand Manual \u00b7 Identity System",
    "summary": "Altamis Advisory \u2014 Comprehensive visual identity guidelines covering logo construction, color systems, typography hierarchy, and brand usage standards.",
    "challenge": "Develop a cohesive, production-ready brand guidlines deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Brand Guidlines ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Brand Identity Manual",
      "Logo Usage Rules",
      "Color & Type Specs",
      "Print & Digital Standards"
    ],
    "tools": [
      "Illustrator",
      "InDesign",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Brand%20Guidlines/_previews/Altamis%20Advisory.jpg",
    "aspectClass": "aspect-[4/3]",
    "pdfUrl": "/portfolio/Brand%20Guidlines/Altamis%20Advisory.pdf"
  },
  {
    "id": "certificate-1-mockup-1",
    "title": "Mockup 1",
    "client": "Certificate",
    "year": "2025",
    "category": "certificate",
    "categoryLabel": "Certificate",
    "formatSpec": "Print Ready \u00b7 Mockup Presentation",
    "summary": "Mockup 1 \u2014 Formal award and recognition certificate layouts crafted with balanced serif/sans typography and custom seal hierarchy.",
    "challenge": "Develop a cohesive, production-ready certificate deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Certificate ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Certificate Layout",
      "Print-Ready Master",
      "Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Certificate/Mockup-1.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-1-page-1",
    "title": "Page 1",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 1 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-1.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-1-aba-flyer-mockup",
    "title": "ABA Flyer Mockup",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "ABA Flyer Mockup \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/ABA-Flyer-Mockup.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "gig-images-1-10-hours",
    "title": "10 Hours",
    "client": "Gig Images",
    "year": "2025",
    "category": "gig-images",
    "categoryLabel": "Gig Images",
    "formatSpec": "Marketplace Cover \u00b7 Conversion Thumbnail",
    "summary": "10 Hours \u2014 Service showcase thumbnail designed for high click-through visibility and crisp value-proposition legibility.",
    "challenge": "Develop a cohesive, production-ready gig images deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Gig Images ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Service Thumbnail",
      "Visual Hierarchy",
      "High-Res Export"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Gig%20Images/10%20Hours.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-1-1-min",
    "title": "1 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "1 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/1-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-1-abstact-logo",
    "title": "Abstact Logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Abstact Logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Abstact%20Logo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "packaging-designs-1-background-color",
    "title": "Background color",
    "client": "Packaging Designs",
    "year": "2025",
    "category": "packaging-designs",
    "categoryLabel": "Packaging Designs",
    "formatSpec": "3D Die-Line \u00b7 Retail Box Packaging",
    "summary": "Background color \u2014 Commercial product box and label packaging uniting structural die-lines, product feature callouts, and shelf-ready color balance.",
    "challenge": "Develop a cohesive, production-ready packaging designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Packaging Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Packaging Die-Line",
      "3D Box Mockup",
      "Print-Ready Artwork"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Packaging%20Designs/Background%20color.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "signature-block-1-dianna-burns",
    "title": "Dianna Burns",
    "client": "Signature Block",
    "year": "2025",
    "category": "signature-block",
    "categoryLabel": "Signature Block",
    "formatSpec": "Custom Calligraphic & Brand Signature",
    "summary": "Dianna Burns \u2014 Tailored typographic and signature lockup designed for personal branding, executive correspondence, and stationery.",
    "challenge": "Develop a cohesive, production-ready signature block deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Signature Block ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Signature Vector",
      "Monochrome & Color Lockups"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Signature%20Block/Dianna%20Burns.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-1-alkareem-bike",
    "title": "Alkareem Bike",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Alkareem Bike \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Alkareem-Bike.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-1-alkareem-business-card",
    "title": "Alkareem Business Card",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Alkareem Business Card \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Alkareem%20Business%20Card.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "youtube-thumbnails-1-yt-1",
    "title": "YT 1",
    "client": "Youtube Thumbnails",
    "year": "2025",
    "category": "youtube-thumbnails",
    "categoryLabel": "Youtube Thumbnails",
    "formatSpec": "16:9 High-CTR Thumbnail Design",
    "summary": "YT 1 \u2014 Expressive YouTube thumbnail composition balancing subject lighting, contrast separation, and bold headline clarity at mobile scale.",
    "challenge": "Develop a cohesive, production-ready youtube thumbnails deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Youtube Thumbnails ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "1280x720 Master",
      "Color Composite",
      "Typography Lockup"
    ],
    "tools": [
      "Photoshop",
      "Premiere Pro"
    ],
    "imageUrl": "/portfolio/Youtube%20Thumbnails/YT%201.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "brand-guidlines-2-softlixx-brand-guidelines",
    "title": "Softlixx Brand GuideLines",
    "client": "Brand Guidlines",
    "year": "2025",
    "category": "brand-guidlines",
    "categoryLabel": "Brand Guidlines",
    "formatSpec": "PDF Brand Manual \u00b7 Identity System",
    "summary": "Softlixx Brand GuideLines \u2014 Comprehensive visual identity guidelines covering logo construction, color systems, typography hierarchy, and brand usage standards.",
    "challenge": "Develop a cohesive, production-ready brand guidlines deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Brand Guidlines ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Brand Identity Manual",
      "Logo Usage Rules",
      "Color & Type Specs",
      "Print & Digital Standards"
    ],
    "tools": [
      "Illustrator",
      "InDesign",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Brand%20Guidlines/_previews/Softlixx%20Brand%20GuideLines.jpg",
    "aspectClass": "aspect-[4/3]",
    "pdfUrl": "/portfolio/Brand%20Guidlines/Softlixx%20Brand%20GuideLines.pdf"
  },
  {
    "id": "certificate-2-mockup-2",
    "title": "Mockup 2",
    "client": "Certificate",
    "year": "2025",
    "category": "certificate",
    "categoryLabel": "Certificate",
    "formatSpec": "Print Ready \u00b7 Mockup Presentation",
    "summary": "Mockup 2 \u2014 Formal award and recognition certificate layouts crafted with balanced serif/sans typography and custom seal hierarchy.",
    "challenge": "Develop a cohesive, production-ready certificate deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Certificate ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Certificate Layout",
      "Print-Ready Master",
      "Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Certificate/Mockup-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-2-page-2",
    "title": "Page 2",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 2 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-2.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-2-aqua-glow",
    "title": "aqua GLOW",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "aqua GLOW \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/aqua%20GLOW.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-2-2-min",
    "title": "2 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "2 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/2-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-2-ags",
    "title": "AGS",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "AGS \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/AGS.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "packaging-designs-2-battery-box-packaging-design",
    "title": "Battery Box Packaging Design",
    "client": "Packaging Designs",
    "year": "2025",
    "category": "packaging-designs",
    "categoryLabel": "Packaging Designs",
    "formatSpec": "3D Die-Line \u00b7 Retail Box Packaging",
    "summary": "Battery Box Packaging Design \u2014 Commercial product box and label packaging uniting structural die-lines, product feature callouts, and shelf-ready color balance.",
    "challenge": "Develop a cohesive, production-ready packaging designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Packaging Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Packaging Die-Line",
      "3D Box Mockup",
      "Print-Ready Artwork"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Packaging%20Designs/Battery%20Box%20Packaging%20Design.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "signature-block-2-francis-steeel",
    "title": "Francis Steeel",
    "client": "Signature Block",
    "year": "2025",
    "category": "signature-block",
    "categoryLabel": "Signature Block",
    "formatSpec": "Custom Calligraphic & Brand Signature",
    "summary": "Francis Steeel \u2014 Tailored typographic and signature lockup designed for personal branding, executive correspondence, and stationery.",
    "challenge": "Develop a cohesive, production-ready signature block deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Signature Block ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Signature Vector",
      "Monochrome & Color Lockups"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Signature%20Block/Francis%20Steeel.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-2-alkareem-jumma-mubarak",
    "title": "Alkareem Jumma Mubarak",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Alkareem Jumma Mubarak \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Alkareem-Jumma-Mubarak.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-2-alkareem-business-card2",
    "title": "Alkareem Business Card2",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Alkareem Business Card2 \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Alkareem%20Business%20Card2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "youtube-thumbnails-2-yt-2",
    "title": "YT 2",
    "client": "Youtube Thumbnails",
    "year": "2025",
    "category": "youtube-thumbnails",
    "categoryLabel": "Youtube Thumbnails",
    "formatSpec": "16:9 High-CTR Thumbnail Design",
    "summary": "YT 2 \u2014 Expressive YouTube thumbnail composition balancing subject lighting, contrast separation, and bold headline clarity at mobile scale.",
    "challenge": "Develop a cohesive, production-ready youtube thumbnails deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Youtube Thumbnails ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "1280x720 Master",
      "Color Composite",
      "Typography Lockup"
    ],
    "tools": [
      "Photoshop",
      "Premiere Pro"
    ],
    "imageUrl": "/portfolio/Youtube%20Thumbnails/YT-2.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "brand-guidlines-3-v-star-brandguidelines",
    "title": "V Star BrandGuideLines",
    "client": "Brand Guidlines",
    "year": "2025",
    "category": "brand-guidlines",
    "categoryLabel": "Brand Guidlines",
    "formatSpec": "PDF Brand Manual \u00b7 Identity System",
    "summary": "V Star BrandGuideLines \u2014 Comprehensive visual identity guidelines covering logo construction, color systems, typography hierarchy, and brand usage standards.",
    "challenge": "Develop a cohesive, production-ready brand guidlines deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Brand Guidlines ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Brand Identity Manual",
      "Logo Usage Rules",
      "Color & Type Specs",
      "Print & Digital Standards"
    ],
    "tools": [
      "Illustrator",
      "InDesign",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Brand%20Guidlines/_previews/V%20Star%20BrandGuideLines.jpg",
    "aspectClass": "aspect-[4/3]",
    "pdfUrl": "/portfolio/Brand%20Guidlines/V%20Star%20BrandGuideLines.pdf"
  },
  {
    "id": "company-profile-3-page-3",
    "title": "Page 3",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 3 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-3.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-3-beauty-saloon",
    "title": "Beauty Saloon",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Beauty Saloon \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Beauty%20Saloon.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-3-3-min",
    "title": "3 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "3 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/3-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-3-aqua-cleaning",
    "title": "Aqua Cleaning",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Aqua Cleaning \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Aqua%20Cleaning.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "packaging-designs-3-light-blue",
    "title": "Light blue",
    "client": "Packaging Designs",
    "year": "2025",
    "category": "packaging-designs",
    "categoryLabel": "Packaging Designs",
    "formatSpec": "3D Die-Line \u00b7 Retail Box Packaging",
    "summary": "Light blue \u2014 Commercial product box and label packaging uniting structural die-lines, product feature callouts, and shelf-ready color balance.",
    "challenge": "Develop a cohesive, production-ready packaging designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Packaging Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Packaging Die-Line",
      "3D Box Mockup",
      "Print-Ready Artwork"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Packaging%20Designs/Light%20blue.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "signature-block-3-kathleen-fields",
    "title": "Kathleen Fields",
    "client": "Signature Block",
    "year": "2025",
    "category": "signature-block",
    "categoryLabel": "Signature Block",
    "formatSpec": "Custom Calligraphic & Brand Signature",
    "summary": "Kathleen Fields \u2014 Tailored typographic and signature lockup designed for personal branding, executive correspondence, and stationery.",
    "challenge": "Develop a cohesive, production-ready signature block deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Signature Block ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Signature Vector",
      "Monochrome & Color Lockups"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Signature%20Block/Kathleen%20Fields.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-3-alkareem",
    "title": "Alkareem",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Alkareem \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Alkareem.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-3-ayzel-courture",
    "title": "Ayzel Courture",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Ayzel Courture \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Ayzel-Courture.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "youtube-thumbnails-3-yt-3",
    "title": "YT 3",
    "client": "Youtube Thumbnails",
    "year": "2025",
    "category": "youtube-thumbnails",
    "categoryLabel": "Youtube Thumbnails",
    "formatSpec": "16:9 High-CTR Thumbnail Design",
    "summary": "YT 3 \u2014 Expressive YouTube thumbnail composition balancing subject lighting, contrast separation, and bold headline clarity at mobile scale.",
    "challenge": "Develop a cohesive, production-ready youtube thumbnails deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Youtube Thumbnails ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "1280x720 Master",
      "Color Composite",
      "Typography Lockup"
    ],
    "tools": [
      "Photoshop",
      "Premiere Pro"
    ],
    "imageUrl": "/portfolio/Youtube%20Thumbnails/YT-3.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-4-page-4",
    "title": "Page 4",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 4 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-4.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-4-car-flyer",
    "title": "Car Flyer",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Car Flyer \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Car%20Flyer.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-4-4-min",
    "title": "4 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "4 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/4-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-4-aqua-reclaim",
    "title": "Aqua Reclaim",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Aqua Reclaim \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Aqua%20Reclaim.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "packaging-designs-4-solar-charger-box-packaging-design",
    "title": "Solar Charger Box Packaging Design",
    "client": "Packaging Designs",
    "year": "2025",
    "category": "packaging-designs",
    "categoryLabel": "Packaging Designs",
    "formatSpec": "3D Die-Line \u00b7 Retail Box Packaging",
    "summary": "Solar Charger Box Packaging Design \u2014 Commercial product box and label packaging uniting structural die-lines, product feature callouts, and shelf-ready color balance.",
    "challenge": "Develop a cohesive, production-ready packaging designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Packaging Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Packaging Die-Line",
      "3D Box Mockup",
      "Print-Ready Artwork"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Packaging%20Designs/Solar%20Charger%20Box%20Packaging%20Design.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "signature-block-4-lorenzo",
    "title": "Lorenzo",
    "client": "Signature Block",
    "year": "2025",
    "category": "signature-block",
    "categoryLabel": "Signature Block",
    "formatSpec": "Custom Calligraphic & Brand Signature",
    "summary": "Lorenzo \u2014 Tailored typographic and signature lockup designed for personal branding, executive correspondence, and stationery.",
    "challenge": "Develop a cohesive, production-ready signature block deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Signature Block ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Signature Vector",
      "Monochrome & Color Lockups"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Signature%20Block/Lorenzo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-4-battery-post",
    "title": "Battery Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Battery Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Battery-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-4-business-card",
    "title": "Business Card",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Business Card \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Business-Card.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-5-page-5",
    "title": "Page 5",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 5 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-5.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-5-celebration-flyer",
    "title": "Celebration Flyer",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Celebration Flyer \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Celebration%20Flyer.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-5-5-min",
    "title": "5 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "5 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/5-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-5-ayzel-couture-logo-mockup",
    "title": "Ayzel Couture logo mockup",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Ayzel Couture logo mockup \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Ayzel-Couture-logo-mockup.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-5-burger-palace-post-2",
    "title": "Burger Palace Post 2",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Burger Palace Post 2 \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Burger-Palace-Post-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-5-card-2",
    "title": "Card 2",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Card 2 \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Card%202.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-6-page-6",
    "title": "Page 6",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 6 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-6.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-6-final-mockup",
    "title": "Final Mockup",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Final Mockup \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Final%20Mockup.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-6-6-min",
    "title": "6 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "6 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/6-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-6-ayzel-couture-logo",
    "title": "Ayzel Couture logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Ayzel Couture logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Ayzel-Couture-logo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-6-burger-palace-post",
    "title": "Burger Palace Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Burger Palace Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Burger-Palace-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-6-crytsal-gemz-visitng-cards",
    "title": "Crytsal Gemz Visitng Cards",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Crytsal Gemz Visitng Cards \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Crytsal-Gemz-Visitng-Cards.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-7-page-7",
    "title": "Page 7",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "Page 7 \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/Page-7.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-7-food-trifold-brouchure",
    "title": "Food trifold Brouchure",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Food trifold Brouchure \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Food%20trifold%20Brouchure.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-7-7-min",
    "title": "7 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "7 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/7-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-7-bark-avenue",
    "title": "Bark Avenue",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Bark Avenue \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Bark%20Avenue.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-7-cover",
    "title": "Cover",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Cover \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Cover.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-7-kworld-beauty-business-card",
    "title": "KWorld Beauty Business Card",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "KWorld Beauty Business Card \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/KWorld%20Beauty%20Business%20Card.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "company-profile-8-title",
    "title": "title",
    "client": "Company Profile",
    "year": "2025",
    "category": "company-profile",
    "categoryLabel": "Company Profile",
    "formatSpec": "Multi-Page Editorial \u00b7 Corporate Deck",
    "summary": "title \u2014 Corporate company profile layout structured for clear executive storytelling, service architecture, and brand authority.",
    "challenge": "Develop a cohesive, production-ready company profile deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Company Profile ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Editorial Page System",
      "Infographic Layout",
      "Print & Digital PDF"
    ],
    "tools": [
      "InDesign",
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Company%20Profile/title.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-8-greenplate-flyer",
    "title": "Greenplate Flyer",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Greenplate Flyer \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Greenplate%20Flyer.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "guide-design-8-8-min",
    "title": "8 min",
    "client": "Guide Design",
    "year": "2025",
    "category": "guide-design",
    "categoryLabel": "Guide Design",
    "formatSpec": "Digital Guide \u00b7 Visual Carousel System",
    "summary": "8 min \u2014 Structured visual guide pages crafted for clean step-by-step readability and consistent editorial pacing.",
    "challenge": "Develop a cohesive, production-ready guide design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Guide Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Guide Page Layout",
      "Typography System",
      "Export Assets"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Guide%20Design/8-min.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-8-beach-blush",
    "title": "Beach Blush",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Beach Blush \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Beach%20Blush.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-8-delish-food-single-post-2",
    "title": "Delish Food Single Post 2",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Delish Food Single Post 2 \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Delish-Food-Single-Post-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-8-property-kings",
    "title": "Property Kings",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Property Kings \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Property-Kings.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-9-large-size",
    "title": "large size",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "large size \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/large-size.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-9-blushy",
    "title": "Blushy",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Blushy \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Blushy.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-9-delish-food-single-post",
    "title": "Delish Food Single Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Delish Food Single Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Delish-Food-Single-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-9-stationery-design-2",
    "title": "Stationery Design (2)",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Stationery Design (2) \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Stationery%20Design%20%282%29.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-10-menu-design",
    "title": "Menu Design",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Menu Design \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Menu%20Design.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-10-burger-palace-logo",
    "title": "Burger Palace Logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Burger Palace Logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Burger-Palace-Logo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-10-detail",
    "title": "Detail",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Detail \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Detail.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-10-stationery-design",
    "title": "Stationery Design",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Stationery Design \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Stationery%20Design.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-11-menu-design-option-1",
    "title": "Menu Design option 1",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Menu Design option 1 \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Menu-Design-option-1.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-11-clear-vision",
    "title": "Clear Vision",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Clear Vision \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Clear%20Vision.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-11-e4-mobile-post",
    "title": "E4 Mobile Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "E4 Mobile Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/E4-Mobile-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "stationery-and-business-card-11-sunrise-movers-card",
    "title": "Sunrise movers card",
    "client": "Stationery and Business Card",
    "year": "2025",
    "category": "stationery-and-business-card",
    "categoryLabel": "Stationery and Business Card",
    "formatSpec": "300 DPI Print \u00b7 Corporate Stationery",
    "summary": "Sunrise movers card \u2014 Tactile business card and corporate stationery suite aligned to brand typography, double-sided grid spacing, and print bleed tolerances.",
    "challenge": "Develop a cohesive, production-ready stationery and business card deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Stationery and Business Card ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Double-Sided Business Card",
      "Stationery Suite",
      "CMYK Print Files"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Stationery%20and%20Business%20Card/Sunrise%20movers%20card.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-12-menu-design-option-2",
    "title": "Menu Design option 2",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Menu Design option 2 \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Menu-Design-option-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-12-coco",
    "title": "COCO",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "COCO \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/COCO.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-12-eid-mubarak-2",
    "title": "Eid Mubarak 2",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Eid Mubarak 2 \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Eid-Mubarak-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-13-mobile-application-flyer",
    "title": "Mobile Application Flyer",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Mobile Application Flyer \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Mobile-Application-Flyer.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-13-critter-care",
    "title": "Critter Care",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Critter Care \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Critter%20Care.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-13-eid-mubarak",
    "title": "Eid Mubarak",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Eid Mubarak \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Eid-Mubarak.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-14-music-flyer",
    "title": "Music Flyer",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Music Flyer \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Music%20Flyer.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-14-crystal-gemz-options",
    "title": "Crystal gemz options",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Crystal gemz options \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Crystal-gemz-options.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-14-eid-ul-adha",
    "title": "Eid Ul Adha",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Eid Ul Adha \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Eid-Ul-Adha.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-15-quick-health-flyer-design",
    "title": "Quick Health Flyer Design",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Quick Health Flyer Design \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Quick-Health-Flyer-Design.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-15-cup-and-card-mockup",
    "title": "Cup and card mockup",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Cup and card mockup \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Cup-and-card-mockup.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-15-franklin-social-media-post",
    "title": "Franklin Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Franklin Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Franklin-Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-16-real-estate-flyer-mockup",
    "title": "Real Estate flyer mockup",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Real Estate flyer mockup \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Real%20Estate%20flyer%20mockup.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-16-entconn",
    "title": "Entconn",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Entconn \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Entconn.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-16-individual-product",
    "title": "individual Product",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "individual Product \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/individual-Product.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "flyer-design-17-traveling-flyer",
    "title": "Traveling Flyer",
    "client": "Flyer Design",
    "year": "2025",
    "category": "flyer-design",
    "categoryLabel": "Flyer Design",
    "formatSpec": "Promotional Print & Digital Flyer",
    "summary": "Traveling Flyer \u2014 High-impact promotional flyer engineered for instant visual hierarchy, campaign offers, and print/social distribution.",
    "challenge": "Develop a cohesive, production-ready flyer design deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Flyer Design ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Print Layout",
      "CMYK Pre-Press File",
      "Social Adaptation"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Flyer%20Design/Traveling%20Flyer.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-17-farhang-tv",
    "title": "Farhang TV",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Farhang TV \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Farhang-TV.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-17-investment-guide-new-post",
    "title": "Investment Guide New Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Investment Guide New Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Investment-Guide-New-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-18-franklin-logo",
    "title": "franklin Logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "franklin Logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/franklin%20Logo.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-18-investment-guide-post",
    "title": "Investment Guide Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Investment Guide Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Investment-Guide-Post.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-19-glossie",
    "title": "Glossie",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Glossie \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Glossie.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-19-jumma-mubark",
    "title": "Jumma Mubark",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Jumma Mubark \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Jumma-Mubark.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-20-haftal-dry-fruits",
    "title": "Haftal Dry Fruits",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Haftal Dry Fruits \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Haftal-Dry-Fruits.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-20-jumma-tul-widda-social-media-post",
    "title": "Jumma Tul Widda Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Jumma Tul Widda Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Jumma-Tul-Widda-Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-21-interconnection",
    "title": "interconnection",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "interconnection \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/interconnection.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-21-jumma",
    "title": "Jumma",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Jumma \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Jumma.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-22-minimal-logo-gig-mockup-1",
    "title": "Minimal Logo Gig Mockup 1",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Minimal Logo Gig Mockup 1 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Minimal%20Logo%20Gig%20Mockup%201.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-22-mattressking-sale-offer",
    "title": "Mattressking Sale offer",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Mattressking Sale offer \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Mattressking%20Sale%20offer.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-23-minimal-logo-gig-mockup-2",
    "title": "Minimal Logo Gig Mockup 2",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Minimal Logo Gig Mockup 2 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Minimal%20Logo%20Gig%20Mockup%202.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-23-mattressking",
    "title": "Mattressking",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Mattressking \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Mattressking.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-24-mockup2",
    "title": "mockup2",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "mockup2 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/mockup2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-24-memorial-day-sale-post",
    "title": "Memorial Day Sale Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Memorial Day Sale Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Memorial%20Day%20Sale%20Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-25-mockup3",
    "title": "mockup3",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "mockup3 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/mockup3.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-25-mobile-social-media-posts",
    "title": "Mobile Social Media Posts",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Mobile Social Media Posts \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Mobile-Social-Media-Posts.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-26-mockup4",
    "title": "mockup4",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "mockup4 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/mockup4.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-26-mockup-design",
    "title": "Mockup design",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Mockup design \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Mockup-design.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-27-pawsome-logo-mockup",
    "title": "Pawsome logo mockup",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Pawsome logo mockup \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Pawsome%20logo%20mockup.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-27-mockup",
    "title": "mockup",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "mockup \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/mockup.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-28-portfolio",
    "title": "Portfolio",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Portfolio \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Portfolio.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-28-new-year",
    "title": "New Year",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "New Year \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/New-Year.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-29-property-king",
    "title": "Property king",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Property king \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Property-king.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-29-nihal-shani-2",
    "title": "Nihal Shani 2",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Nihal Shani 2 \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Nihal-Shani-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-30-shah-logo",
    "title": "Shah logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Shah logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Shah-logo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-30-power-bank",
    "title": "Power Bank",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Power Bank \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Power-Bank.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-31-smookie-logo-2",
    "title": "Smookie Logo 2",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Smookie Logo 2 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Smookie-Logo-2.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-31-product-detail",
    "title": "product detail",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "product detail \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/product-detail.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-32-smookie-logo",
    "title": "Smookie Logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Smookie Logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Smookie-Logo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-32-products",
    "title": "products",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "products \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/products.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-33-sport-kekko-espoo-club",
    "title": "Sport Kekko Espoo Club",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Sport Kekko Espoo Club \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Sport%20Kekko-Espoo%20Club.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-33-qauid-e-azam",
    "title": "Qauid e Azam",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Qauid e Azam \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Qauid-e-Azam.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-34-summary-logs",
    "title": "Summary Logs",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Summary Logs \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Summary-Logs.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-34-query-social-media-post",
    "title": "Query Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Query Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Query-Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-35-sunrise-movers",
    "title": "Sunrise Movers",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Sunrise Movers \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Sunrise-Movers.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-35-question-social-media-post",
    "title": "Question Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Question Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Question--Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-36-swiftstack-logo-mockup-1",
    "title": "SwiftStack logo mockup 1",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "SwiftStack logo mockup 1 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/SwiftStack%20logo%20mockup%201.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-36-ramdan-timing-social-media-post",
    "title": "Ramdan Timing Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Ramdan Timing Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Ramdan-Timing-Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-37-trading247",
    "title": "Trading247",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Trading247 \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Trading247.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-37-refreigerator",
    "title": "Refreigerator",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Refreigerator \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Refreigerator.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-38-upwork-project",
    "title": "Upwork Project",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Upwork Project \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Upwork%20Project.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-38-review",
    "title": "review",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "review \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/review.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-39-upwork",
    "title": "Upwork",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Upwork \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Upwork.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-39-rolling-fields-school",
    "title": "Rolling Fields School",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Rolling Fields School \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Rolling-Fields-School.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-40-watan-mobile-logo",
    "title": "Watan Mobile Logo",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Watan Mobile Logo \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Watan-Mobile-Logo.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-40-samsung-post",
    "title": "Samsung Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Samsung Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Samsung-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "logo-designs-41-z-loves-cooking",
    "title": "Z Loves Cooking",
    "client": "Logo Designs",
    "year": "2025",
    "category": "logo-designs",
    "categoryLabel": "Logo Designs",
    "formatSpec": "Vector Brand Mark \u00b7 Identity Concept",
    "summary": "Z Loves Cooking \u2014 Custom logo mark and visual identity lockup engineered for crisp scalability across digital, signage, and print surfaces.",
    "challenge": "Develop a cohesive, production-ready logo designs deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Logo Designs ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Primary Logo Mark",
      "Vector Master",
      "Brand Presentation Mockup"
    ],
    "tools": [
      "Illustrator",
      "Photoshop"
    ],
    "imageUrl": "/portfolio/Logo%20Designs/Z-Loves-Cooking.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-41-samsung",
    "title": "Samsung",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Samsung \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Samsung.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-42-social-media-post-food",
    "title": "Social Media Post food",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Social Media Post food \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Social-Media-Post-food.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-43-social-media-post-mockup",
    "title": "Social Media Post Mockup",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Social Media Post Mockup \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Social-Media-Post-Mockup.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-44-social-media-post",
    "title": "Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-45-speaker-post",
    "title": "Speaker Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Speaker Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Speaker-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-46-sunrise-social-media-posts",
    "title": "Sunrise Social Media Posts",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Sunrise Social Media Posts \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Sunrise%20Social%20Media%20Posts.jpg",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-47-tournament",
    "title": "Tournament",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Tournament \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Tournament.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-48-vivo-mobile-social-media-post",
    "title": "VIvo Mobile Social Media Post",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "VIvo Mobile Social Media Post \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/VIvo-Mobile-Social-Media-Post.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-49-washing-machine",
    "title": "Washing Machine",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "Washing Machine \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/Washing-Machine.png",
    "aspectClass": "aspect-[4/3]"
  },
  {
    "id": "social-media-posts-50-white-feed-design",
    "title": "White Feed Design",
    "client": "Social Media Posts",
    "year": "2025",
    "category": "social-media-posts",
    "categoryLabel": "Social Media Posts",
    "formatSpec": "Campaign Creative \u00b7 Social Format",
    "summary": "White Feed Design \u2014 Scroll-stopping social media campaign visual built with product retouching, bold promotional typography, and brand consistency.",
    "challenge": "Develop a cohesive, production-ready social media posts deliverable tailored for clear visual communication and commercial brand polish.",
    "outcome": "Delivered high-resolution final artwork in Social Media Posts ready for print, digital campaign deployment, and client approval.",
    "deliverables": [
      "Social Post Creative",
      "Product Retouching",
      "Campaign Sizing"
    ],
    "tools": [
      "Photoshop",
      "Illustrator"
    ],
    "imageUrl": "/portfolio/Social%20Media%20Posts/White-Feed-Design.png",
    "aspectClass": "aspect-[4/3]"
  }
];
