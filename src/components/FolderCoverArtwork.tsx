interface FolderCoverArtworkProps {
  folderId: string;
  folderLabel?: string;
  layout?: 'card' | 'panoramic';
  className?: string;
}

const FOLDER_HERO_IMAGES: Record<string, string[]> = {
  'brand-guidlines': [
    '/portfolio/Brand%20Guidlines/_previews/Softlixx%20Brand%20GuideLines.jpg',
    '/portfolio/Brand%20Guidlines/_previews/Altamis%20Advisory.jpg',
    '/portfolio/Brand%20Guidlines/_previews/V%20Star%20BrandGuideLines.jpg',
  ],
  certificate: [
    '/portfolio/Certificate/Mockup-1.png',
    '/portfolio/Certificate/Mockup-2.png',
  ],
  'company-profile': [
    '/portfolio/Company%20Profile/title.jpg',
    '/portfolio/Company%20Profile/Page-1.jpg',
    '/portfolio/Company%20Profile/Page-2.jpg',
  ],
  'flyer-design': [
    '/portfolio/Flyer%20Design/Real%20Estate%20flyer%20mockup.png',
    '/portfolio/Flyer%20Design/ABA-Flyer-Mockup.png',
    '/portfolio/Flyer%20Design/Music%20Flyer.jpg',
  ],
  'gig-images': ['/portfolio/Gig%20Images/10%20Hours.png'],
  'guide-design': [
    '/portfolio/Guide%20Design/1-min.png',
    '/portfolio/Guide%20Design/2-min.png',
    '/portfolio/Guide%20Design/3-min.png',
  ],
  'logo-designs': [
    '/portfolio/Logo%20Designs/SwiftStack%20logo%20mockup%201.jpg',
    '/portfolio/Logo%20Designs/Ayzel-Couture-logo-mockup.png',
    '/portfolio/Logo%20Designs/Pawsome%20logo%20mockup.jpg',
    '/portfolio/Logo%20Designs/Minimal%20Logo%20Gig%20Mockup%201.png',
  ],
  'packaging-designs': [
    '/portfolio/Packaging%20Designs/Solar%20Charger%20Box%20Packaging%20Design.png',
    '/portfolio/Packaging%20Designs/Battery%20Box%20Packaging%20Design.png',
    '/portfolio/Packaging%20Designs/Light%20blue.png',
  ],
  'signature-block': [
    '/portfolio/Signature%20Block/Dianna%20Burns.png',
    '/portfolio/Signature%20Block/Kathleen%20Fields.png',
    '/portfolio/Signature%20Block/Francis%20Steeel.png',
  ],
  'social-media-posts': [
    '/portfolio/Social%20Media%20Posts/Delish-Food-Single-Post.png',
    '/portfolio/Social%20Media%20Posts/Social-Media-Post-Mockup.png',
    '/portfolio/Social%20Media%20Posts/Burger-Palace-Post.png',
  ],
  'stationery-and-business-card': [
    '/portfolio/Stationery%20and%20Business%20Card/Stationery%20Design.jpg',
    '/portfolio/Stationery%20and%20Business%20Card/Stationery%20Design%20(2).jpg',
    '/portfolio/Stationery%20and%20Business%20Card/Alkareem%20Business%20Card.png',
  ],
  'youtube-thumbnails': [
    '/portfolio/Youtube%20Thumbnails/YT%201.jpg',
    '/portfolio/Youtube%20Thumbnails/YT-2.jpg',
    '/portfolio/Youtube%20Thumbnails/YT-3.jpg',
  ],
};

function CoverImg({
  src,
  alt,
  className = '',
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}

function PanoramicNicheCover({
  folderId,
  folderLabel,
  images,
  className = '',
}: {
  folderId: string;
  folderLabel: string;
  images: string[];
  className?: string;
}) {
  switch (folderId) {
    /* Print & Promo Flyers: Dramatic full-bleed Real Estate poster + Music Flyer floating inset */
    case 'flyer-design':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-slate-900 ${className}`}>
          <CoverImg
            src={images[0]}
            alt={`${folderLabel} architectural flyer`}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20" />
          <div className="absolute top-12 right-3 h-[34%] w-[46%] rotate-3 overflow-hidden rounded-lg border border-white/80 bg-white shadow-xl">
            <CoverImg
              src={images[2]}
              alt={`${folderLabel} music flyer`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      );

    /* Social Media Campaigns: Edge-to-edge culinary visual top + sleek mobile campaign feed below */
    case 'social-media-posts':
      return (
        <div className={`relative flex h-full w-full flex-col overflow-hidden bg-[#101828] ${className}`}>
          <div className="h-[54%] w-full overflow-hidden border-b border-white/15">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} Delish Food campaign`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative flex-1 overflow-hidden">
            <CoverImg
              src={images[1]}
              alt={`${folderLabel} social feed showcase`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      );

    /* Logo Designs: Full-bleed SwiftStack showcase + dual luxury monogram panels */
    case 'logo-designs':
      return (
        <div className={`relative flex h-full w-full flex-col overflow-hidden bg-[#0D1526] ${className}`}>
          <div className="h-[52%] w-full overflow-hidden border-b border-white/20">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} SwiftStack mark`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid flex-1 grid-cols-1 gap-0.5 bg-white/15">
            <div className="overflow-hidden">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} Ayzel Couture mark`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} Pawsome brand mark`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* Brand Guidlines: Blurred brand backdrop + cascading Design & Brand Book manuals */
    case 'brand-guidlines':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#0F1B33] ${className}`}>
          <CoverImg
            src={images[2]}
            alt=""
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-55 blur-md"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#084887]/45 via-slate-900/25 to-slate-950/75" />
          <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 px-4 py-12">
            <div className="h-[46%] w-full -rotate-2 overflow-hidden rounded-xl border border-white/80 bg-white p-1 shadow-2xl">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} Altamis Advisory brand book`}
                className="h-full w-full rounded-lg object-cover object-left"
              />
            </div>
            <div className="grid h-[38%] w-full grid-cols-2 gap-2.5">
              <div className="rotate-1 overflow-hidden rounded-lg border border-white/75 bg-white p-0.5 shadow-lg">
                <CoverImg
                  src={images[2]}
                  alt={`${folderLabel} V Star brand guide`}
                  className="h-full w-full rounded object-cover"
                />
              </div>
              <div className="-rotate-1 overflow-hidden rounded-lg border border-white/75 bg-white p-0.5 shadow-lg">
                <CoverImg
                  src={images[0]}
                  alt={`${folderLabel} Softlixx brand manual`}
                  className="h-full w-full rounded object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      );

    /* Packaging Designs: Split full-height retail product box showcase */
    case 'packaging-designs':
      return (
        <div className={`relative flex h-full w-full flex-col overflow-hidden bg-[#E5ECF7] ${className}`}>
          <div className="h-[54%] w-full overflow-hidden border-b border-white">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} Solar Charger retail box`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1 overflow-hidden">
            <CoverImg
              src={images[1]}
              alt={`${folderLabel} Battery box dieline`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      );

    /* Company Profile: Architectural brochure cover above dual inside spreads */
    case 'company-profile':
      return (
        <div className={`relative flex h-full w-full flex-col overflow-hidden bg-slate-900 ${className}`}>
          <div className="h-[58%] w-full overflow-hidden border-b border-white/25">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} executive cover`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="grid flex-1 grid-cols-2 gap-0.5 bg-white/30">
            <div className="overflow-hidden">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} inside spread 1`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} inside spread 2`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* YouTube Thumbnails: 3-tier vertical creator reel sequence */
    case 'youtube-thumbnails':
      return (
        <div className={`relative flex h-full w-full flex-col gap-0.5 overflow-hidden bg-slate-950 ${className}`}>
          {images.slice(0, 3).map((src, idx) => (
            <div key={src} className="relative flex-1 overflow-hidden">
              <CoverImg
                src={src}
                alt={`${folderLabel} thumbnail ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      );

    /* Stationery & Business Card: Bold purple/amber desk flat-lay + floating card */
    case 'stationery-and-business-card':
      return (
        <div className={`relative h-full w-full overflow-hidden bg-[#24133F] ${className}`}>
          <CoverImg
            src={images[0]}
            alt={`${folderLabel} flat-lay stationery`}
            className="h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent" />
          <div className="absolute right-3 bottom-14 left-3 h-[34%] -rotate-2 overflow-hidden rounded-xl border border-white/75 bg-white shadow-2xl">
            <CoverImg
              src={images[2]}
              alt={`${folderLabel} business card`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      );

    /* Guide Design: Overlapping 3-step editorial handbook pages */
    case 'guide-design':
      return (
        <div className={`relative flex h-full w-full flex-col gap-0.5 overflow-hidden bg-slate-800 ${className}`}>
          {images.slice(0, 3).map((src, idx) => (
            <div key={src} className="flex-1 overflow-hidden">
              <CoverImg
                src={src}
                alt={`${folderLabel} guide page ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          ))}
        </div>
      );

    /* Certificate: Dual vertical exhibition gallery credentials */
    case 'certificate':
      return (
        <div className={`relative flex h-full w-full flex-col justify-center gap-3 overflow-hidden bg-[linear-gradient(165deg,#DCE4F2_0%,#EDF1F8_50%,#D8E1EE_100%)] px-3.5 py-12 ${className}`}>
          <div className="h-[44%] w-full overflow-hidden rounded-xl border border-white bg-white shadow-lg">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} framed credential 1`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="h-[44%] w-full overflow-hidden rounded-xl border border-white bg-white shadow-lg">
            <CoverImg
              src={images[1]}
              alt={`${folderLabel} framed credential 2`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      );

    /* Signature Block: Corporate sapphire studio displaying floating email signature cards */
    case 'signature-block':
      return (
        <div className={`relative flex h-full w-full flex-col justify-center gap-3 overflow-hidden bg-[linear-gradient(165deg,#0C274C_0%,#143B6D_55%,#0F223D_100%)] px-4 py-12 ${className}`}>
          {images.slice(0, 3).map((src, idx) => (
            <div
              key={src}
              className="flex h-[26%] w-full items-center justify-center overflow-hidden rounded-xl border border-white/75 bg-white p-2 shadow-xl"
            >
              <CoverImg
                src={src}
                alt={`${folderLabel} corporate signature ${idx + 1}`}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </div>
      );

    /* Gig Images: Full-bleed darkened showcase backdrop + crisp centered key-art */
    case 'gig-images':
    default:
      return (
        <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0E1E38] ${className}`}>
          <CoverImg
            src={images[0]}
            alt=""
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-md"
          />
          <div className="relative z-10 mx-3.5 overflow-hidden rounded-xl border border-white/75 bg-white shadow-2xl">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} showcase cover`}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      );
  }
}

export function FolderCoverArtwork({
  folderId,
  folderLabel = 'Portfolio folder',
  layout = 'card',
  className = '',
}: FolderCoverArtworkProps) {
  const images = FOLDER_HERO_IMAGES[folderId] ?? [];

  if (layout === 'panoramic') {
    return (
      <PanoramicNicheCover
        folderId={folderId}
        folderLabel={folderLabel}
        images={images}
        className={className}
      />
    );
  }

  switch (folderId) {
    /* 1. Brand Guidlines: 3 angled brand manual book covers on a crisp light gallery stage */
    case 'brand-guidlines':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_30%_25%,rgba(8,72,135,0.12),#EEF2F8_78%)] p-4 ${className}`}
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="absolute left-3 top-6 h-[68%] w-[48%] -rotate-6 overflow-hidden rounded-lg border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-rotate-8">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} Altamis Advisory manual`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-3 top-6 h-[68%] w-[48%] rotate-6 overflow-hidden rounded-lg border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-8">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} V Star manual`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative z-10 h-[78%] w-[56%] overflow-hidden rounded-xl border border-[#084887]/35 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.04]">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} Softlixx brand book`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* 2. Certificate: Dual overlapping landscape credential showcase */
    case 'certificate':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_72%_25%,rgba(8,72,135,0.12),#EEF2F8_78%)] p-5 ${className}`}
        >
          <div className="relative h-full w-full">
            <div className="absolute right-1 top-2 h-[66%] w-[72%] rotate-3 overflow-hidden rounded-lg border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:rotate-5">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} preview 2`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-2 left-1 z-10 h-[72%] w-[78%] -rotate-2 overflow-hidden rounded-xl border border-[#084887]/35 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:-rotate-1 group-hover:scale-[1.03]">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} preview 1`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* 3. Company Profile: Title deck hero + fanned editorial spread pages */
    case 'company-profile':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#E7EEF9_0%,#F1F4F9_75%)] p-4 ${className}`}
        >
          <div className="grid h-full w-full grid-cols-12 gap-2.5">
            <div className="col-span-8 h-full overflow-hidden rounded-xl border border-[#084887]/30 bg-white shadow-md transition-transform duration-300 group-hover:scale-[1.02]">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} cover`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="col-span-4 flex h-full flex-col gap-2.5">
              <div className="flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                <CoverImg
                  src={images[1]}
                  alt={`${folderLabel} spread 1`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition-transform duration-300 group-hover:translate-x-0.5">
                <CoverImg
                  src={images[2]}
                  alt={`${folderLabel} spread 2`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      );

    /* 4. Flyer Design: Fanned 3-poster Swiss exhibition showcase */
    case 'flyer-design':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_35%,rgba(8,72,135,0.14),#EEF2F8_78%)] p-4 ${className}`}
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="absolute left-2 top-5 h-[72%] w-[46%] -rotate-7 overflow-hidden rounded-lg border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-rotate-9">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} ABA flyer`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-2 top-5 h-[72%] w-[46%] rotate-7 overflow-hidden rounded-lg border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-9">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} music flyer`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative z-10 h-[82%] w-[58%] overflow-hidden rounded-xl border border-[#084887]/35 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.04]">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} Real Estate flyer`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* 5. Gig Images: Studio corner-crop showcase frame */
    case 'gig-images':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(145deg,#E7EEF9_0%,#F1F4F9_78%)] p-5 ${className}`}
        >
          <div className="relative flex h-full w-full items-center justify-center rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
            <span className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2 border-[#084887]/70" />
            <span className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2 border-[#084887]/70" />
            <span className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-[#084887]/70" />
            <span className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[#084887]/70" />
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} showcase`}
              className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      );

    /* 6. Guide Design: Stepped handbook pages descending right-to-left */
    case 'guide-design':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_60%_40%,rgba(8,72,135,0.12),#EEF2F8_78%)] p-4 ${className}`}
        >
          <div className="relative h-full w-full">
            <div className="absolute right-2 top-2 h-[64%] w-[64%] overflow-hidden rounded-lg border border-slate-300/80 bg-white opacity-90 shadow-md transition-transform duration-300 group-hover:translate-x-1">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} page 3`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-7 top-6 h-[68%] w-[68%] overflow-hidden rounded-lg border border-slate-300 bg-white shadow-lg transition-transform duration-300 group-hover:translate-x-0.5">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} page 2`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-2 left-2 z-10 h-[72%] w-[72%] overflow-hidden rounded-xl border border-[#084887]/35 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.03]">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} cover`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* 7. Logo Designs: Hero emblem showcase band + 3 identity marks below */
    case 'logo-designs':
      return (
        <div
          className={`relative flex h-full w-full flex-col gap-2 overflow-hidden bg-[radial-gradient(circle_at_50%_20%,rgba(8,72,135,0.12),#EEF2F8_78%)] p-3 ${className}`}
        >
          <div className="h-[58%] w-full overflow-hidden rounded-xl border border-[#084887]/25 bg-white shadow-sm">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} SwiftStack hero mark`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {images.slice(1, 4).map((src, idx) => (
              <div
                key={src}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs"
              >
                <CoverImg
                  src={src}
                  alt={`${folderLabel} identity mark ${idx + 2}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </div>
            ))}
          </div>
        </div>
      );

    /* 8. Packaging Designs: Hero 3D box left + 2 product variants stacked right */
    case 'packaging-designs':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(160deg,#E7EEF9_0%,#F1F4F9_76%)] p-3.5 ${className}`}
        >
          <div className="grid h-full w-full grid-cols-12 gap-2.5">
            <div className="col-span-7 h-full overflow-hidden rounded-xl border border-[#084887]/25 bg-white p-1.5 shadow-sm">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} Solar Charger box`}
                className="h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="col-span-5 flex h-full flex-col gap-2.5">
              <div className="flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-xs">
                <CoverImg
                  src={images[1]}
                  alt={`${folderLabel} Battery box`}
                  className="h-full w-full rounded object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex-1 overflow-hidden rounded-lg border border-slate-200 bg-white p-1 shadow-xs">
                <CoverImg
                  src={images[2]}
                  alt={`${folderLabel} packaging concept`}
                  className="h-full w-full rounded object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>
      );

    /* 9. Signature Block: Clean light email window presentation displaying signature cards */
    case 'signature-block':
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(8,72,135,0.11),#EEF2F8_78%)] p-4 ${className}`}
        >
          <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md">
            <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              <span className="h-2 w-2 rounded-full bg-slate-300" />
              <span className="ml-2 font-mono text-[10px] text-slate-400">
                signature-preview
              </span>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-2 bg-slate-50/50 p-2.5 sm:grid-cols-2">
              <div className="flex items-center justify-center overflow-hidden rounded-lg border border-slate-200/80 bg-white p-2 shadow-xs">
                <CoverImg
                  src={images[0]}
                  alt={`${folderLabel} example 1`}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex items-center justify-center overflow-hidden rounded-lg border border-slate-200/80 bg-white p-2 shadow-xs">
                <CoverImg
                  src={images[1]}
                  alt={`${folderLabel} example 2`}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            </div>
          </div>
        </div>
      );

    /* 10. Social Media Posts: Dynamic cascading feed mockup + twin campaigns */
    case 'social-media-posts':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,rgba(8,72,135,0.14),#EEF2F8_78%)] p-4 ${className}`}
        >
          <div className="relative flex h-full w-full items-center justify-center">
            <div className="absolute left-2 top-5 h-[68%] w-[46%] -rotate-6 overflow-hidden rounded-xl border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:-translate-x-1 group-hover:-rotate-8">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} Delish Food post`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute right-2 top-5 h-[68%] w-[46%] rotate-6 overflow-hidden rounded-xl border border-slate-300/80 bg-white shadow-md transition-transform duration-300 group-hover:translate-x-1 group-hover:rotate-8">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} Burger Palace campaign`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="relative z-10 h-[82%] w-[60%] overflow-hidden rounded-xl border border-[#084887]/35 bg-white shadow-[0_18px_36px_rgba(15,23,42,0.18)] transition-transform duration-300 group-hover:scale-[1.04]">
              <CoverImg
                src={images[1]}
                alt={`${folderLabel} studio post mockup`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* 11. Stationery and Business Card: Floating flat-lay + business card layer */
    case 'stationery-and-business-card':
      return (
        <div
          className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#E7EEF9_0%,#F1F4F9_78%)] p-4 ${className}`}
        >
          <div className="relative h-full w-full">
            <div className="h-[78%] w-[86%] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-md transition-transform duration-300 group-hover:scale-[1.02]">
              <CoverImg
                src={images[0]}
                alt={`${folderLabel} stationery suite`}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute bottom-1 right-1 z-10 h-[44%] w-[52%] rotate-2 overflow-hidden rounded-lg border border-[#084887]/40 bg-white shadow-[0_14px_28px_rgba(15,23,42,0.22)] transition-transform duration-300 group-hover:rotate-0 group-hover:scale-[1.04]">
              <CoverImg
                src={images[2]}
                alt={`${folderLabel} business card`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      );

    /* 12. Youtube Thumbnails: Widescreen hero thumbnail + dual next-up strip & scrub bar */
    case 'youtube-thumbnails':
    default:
      return (
        <div
          className={`relative flex h-full w-full flex-col justify-between gap-2 overflow-hidden bg-[linear-gradient(150deg,#E7EEF9_0%,#F1F4F9_76%)] p-3.5 ${className}`}
        >
          <div className="relative h-[62%] w-full overflow-hidden rounded-xl border border-[#084887]/30 bg-white shadow-md">
            <CoverImg
              src={images[0]}
              alt={`${folderLabel} thumbnail 1`}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1 bg-black/20">
              <div className="h-full w-[62%] bg-[#084887]" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2">
            {images.slice(1, 3).map((src, idx) => (
              <div
                key={src}
                className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-xs"
              >
                <CoverImg
                  src={src}
                  alt={`${folderLabel} thumbnail ${idx + 2}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
            ))}
          </div>
        </div>
      );
  }
}
