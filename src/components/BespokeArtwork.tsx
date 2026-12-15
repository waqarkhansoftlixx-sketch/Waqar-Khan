import { Film, Palette, Sparkles } from 'lucide-react';
import type { AiArtworkVariant } from '../data/aiWorkData';

interface BespokeArtworkProps {
  variant: 'kinetic-type' | 'editorial-grid' | AiArtworkVariant;
  className?: string;
}

export function BespokeArtwork({ variant, className = '' }: BespokeArtworkProps) {
  if (variant === 'kinetic-type') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0D0D10] p-6 ${className}`}
        aria-label="Broadcast Kinetic Typography Artwork"
      >
        <svg viewBox="0 0 800 600" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="600" fill="#0B0B0E" />
          <g stroke="#27272A" strokeWidth="1">
            <line x1="80" y1="0" x2="80" y2="600" />
            <line x1="280" y1="0" x2="280" y2="600" />
            <line x1="520" y1="0" x2="520" y2="600" />
            <line x1="720" y1="0" x2="720" y2="600" />
            <line x1="0" y1="120" x2="800" y2="120" />
            <line x1="0" y1="300" x2="800" y2="300" />
            <line x1="0" y1="480" x2="800" y2="480" />
          </g>
          <rect x="80" y="120" width="200" height="180" fill="#084887" />
          <circle cx="520" cy="300" r="120" fill="none" stroke="#F4F4F5" strokeWidth="2" />
          <path d="M520 180 L640 300 L520 420 L400 300 Z" fill="none" stroke="#909cc2" strokeWidth="2" />
          <text x="104" y="215" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="68" letterSpacing="-2">
            CH.04
          </text>
          <text x="80" y="386" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="82" letterSpacing="-3">
            FORMA
          </text>
          <text x="84" y="436" fill="#A1A1AA" fontFamily="JetBrains Mono, monospace" fontSize="20" letterSpacing="2">
            60FPS · BROADCAST TITLE KIT
          </text>
          <g fill="#909cc2">
            <polygon points="280,472 288,480 280,488 272,480" />
            <polygon points="520,472 528,480 520,488 512,480" />
          </g>
          <line x1="280" y1="480" x2="520" y2="480" stroke="#909cc2" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (variant === 'editorial-grid') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#121215] p-6 ${className}`}
        aria-label="Brutalist Editorial Monograph System"
      >
        <svg viewBox="0 0 800 600" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="600" fill="#111114" />
          <rect x="70" y="70" width="325" height="460" fill="#E4E4E7" />
          <rect x="405" y="70" width="325" height="460" fill="#18181B" stroke="#27272A" strokeWidth="1.5" />
          <rect x="102" y="106" width="260" height="150" fill="#050505" />
          <rect x="102" y="276" width="122" height="122" fill="#084887" />
          <line x1="102" y1="428" x2="362" y2="428" stroke="#18181B" strokeWidth="2" />
          <line x1="102" y1="454" x2="300" y2="454" stroke="#52525B" strokeWidth="2" />
          <line x1="102" y1="480" x2="260" y2="480" stroke="#52525B" strokeWidth="2" />
          <text x="120" y="196" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="700" fontSize="54" letterSpacing="-1.5">
            GRID 12
          </text>
          <text x="440" y="138" fill="#909cc2" fontFamily="JetBrains Mono, monospace" fontSize="16">
            PLATE 01 — 280
          </text>
          <text x="440" y="206" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="40" letterSpacing="-1">
            Kulturhaus
          </text>
          <text x="440" y="248" fill="#A1A1AA" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="500" fontSize="28">
            Annual Monograph
          </text>
          <g stroke="#27272A" strokeWidth="1.5">
            <line x1="440" y1="310" x2="690" y2="310" />
            <line x1="440" y1="358" x2="690" y2="358" />
            <line x1="440" y1="406" x2="690" y2="406" />
            <line x1="440" y1="454" x2="690" y2="454" />
          </g>
          <circle cx="670" cy="488" r="14" fill="#909cc2" />
        </svg>
      </div>
    );
  }

  if (variant === 'ai-higgsfield-orbit') {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0A0B0F] p-5 ${className}`}>
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0E" />
          <ellipse cx="400" cy="250" rx="280" ry="110" fill="none" stroke="#084887" strokeWidth="2.5" />
          <ellipse cx="400" cy="250" rx="220" ry="70" fill="none" stroke="#909cc2" strokeDasharray="6 6" strokeWidth="1.5" />
          <circle cx="400" cy="250" r="76" fill="#11131A" stroke="#909cc2" strokeWidth="2" />
          <circle cx="400" cy="250" r="46" fill="#084887" />
          <circle cx="660" cy="220" r="10" fill="#909cc2" />
          <circle cx="145" cy="285" r="8" fill="#F4F4F5" />
          <text x="48" y="64" fill="#909cc2" fontFamily="JetBrains Mono, monospace" fontSize="16">
            HIGGSFIELD · 360° ORBIT VECTOR
          </text>
          <text x="48" y="454" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="34">
            Horology Macro Spec
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'ai-product-relight') {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0C10] p-5 ${className}`}>
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <defs>
            <linearGradient id="relightCone" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#084887" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#090A0E" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="500" fill="#090A0E" />
          <polygon points="100,40 520,440 240,440" fill="url(#relightCone)" />
          <rect x="330" y="135" width="140" height="230" rx="8" fill="#14161E" stroke="#909cc2" strokeWidth="2" />
          <rect x="368" y="95" width="64" height="40" fill="#084887" />
          <rect x="355" y="210" width="90" height="65" fill="#084887" opacity="0.85" />
          <line x1="120" y1="365" x2="680" y2="365" stroke="#27272A" strokeWidth="1.5" />
          <text x="48" y="64" fill="#909cc2" fontFamily="JetBrains Mono, monospace" fontSize="16">
            AI IMAGE · STUDIO RELIGHT PASS
          </text>
          <text x="48" y="454" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="34">
            Obsidian Key Visual
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'ai-social-hook') {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0C10] p-5 ${className}`}>
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0E" />
          <rect x="170" y="60" width="140" height="250" rx="12" fill="#12141C" stroke="#27272A" strokeWidth="1.5" />
          <rect x="330" y="45" width="160" height="290" rx="12" fill="#084887" stroke="#909cc2" strokeWidth="2" />
          <rect x="510" y="60" width="140" height="250" rx="12" fill="#12141C" stroke="#27272A" strokeWidth="1.5" />
          <path d="M392 165 L436 190 L392 215 Z" fill="#F4F4F5" />
          <rect x="170" y="360" width="480" height="10" rx="5" fill="#18181B" />
          <rect x="170" y="360" width="310" height="10" rx="5" fill="#909cc2" />
          <text x="48" y="454" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="34">
            9:16 Hook Variations
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'ai-fashion-motion') {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0C10] p-5 ${className}`}>
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0E" />
          <rect x="260" y="60" width="280" height="330" fill="#12141C" stroke="#27272A" strokeWidth="1.5" />
          <rect x="285" y="85" width="230" height="280" fill="#084887" opacity="0.45" />
          <line x1="210" y1="225" x2="590" y2="225" stroke="#909cc2" strokeWidth="1.5" strokeDasharray="8 6" />
          <circle cx="400" cy="225" r="44" fill="none" stroke="#F4F4F5" strokeWidth="2" />
          <text x="48" y="64" fill="#909cc2" fontFamily="JetBrains Mono, monospace" fontSize="16">
            HIGGSFIELD · HANDHELD PUSH-IN
          </text>
          <text x="48" y="454" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="34">
            Monolith Lookbook Loop
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'ai-cyber-architect') {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0C10] p-5 ${className}`}>
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0E" />
          <polygon points="80,400 320,140 480,140 720,400" fill="none" stroke="#27272A" strokeWidth="1.5" />
          <rect x="220" y="130" width="150" height="240" fill="#11131A" stroke="#909cc2" strokeWidth="1.5" />
          <rect x="370" y="100" width="210" height="270" fill="#084887" opacity="0.7" />
          <line x1="80" y1="370" x2="720" y2="370" stroke="#909cc2" strokeWidth="2" />
          <text x="48" y="64" fill="#909cc2" fontFamily="JetBrains Mono, monospace" fontSize="16">
            24MM ANAMORPHIC · SET CONCEPT
          </text>
          <text x="48" y="454" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="34">
            Brutalist Set Plates
          </text>
        </svg>
      </div>
    );
  }

  if (variant === 'ai-concept-storyboard') {
    return (
      <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0C10] p-5 ${className}`}>
        <svg viewBox="0 0 800 500" className="h-full w-full object-cover" role="img" aria-hidden="true">
          <rect width="800" height="500" fill="#090A0E" />
          <g stroke="#27272A" strokeWidth="1.5">
            <rect x="90" y="105" width="190" height="115" fill="#12141C" />
            <rect x="305" y="105" width="190" height="115" fill="#084887" opacity="0.75" />
            <rect x="520" y="105" width="190" height="115" fill="#12141C" />
            <rect x="90" y="245" width="190" height="115" fill="#12141C" />
            <rect x="305" y="245" width="190" height="115" fill="#12141C" />
            <rect x="520" y="245" width="190" height="115" fill="#084887" opacity="0.45" />
          </g>
          <line x1="90" y1="395" x2="710" y2="395" stroke="#909cc2" strokeWidth="2" />
          <circle cx="380" cy="395" r="7" fill="#909cc2" />
          <text x="48" y="64" fill="#909cc2" fontFamily="JetBrains Mono, monospace" fontSize="16">
            12-SCENE · ANIMATIC PRE-VIS
          </text>
          <text x="48" y="454" fill="#F4F4F5" fontFamily="Bricolage Grotesque, sans-serif" fontWeight="600" fontSize="34">
            Timed Pitch Storyboard
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0C10] p-6 ${className}`}>
      <Sparkles className="h-8 w-8 text-[#909cc2]" />
    </div>
  );
}

interface ImageFallbackProps {
  title: string;
  category: string;
}

export function ImageFallback({ title, category }: ImageFallbackProps) {
  const isVideo = category === 'video-editing' || category === 'youtube-thumbnails';
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-white p-6 text-center">
      {isVideo ? (
        <Film className="h-8 w-8 text-[#084887]" />
      ) : (
        <Palette className="h-8 w-8 text-[#084887]" />
      )}
      <p className="mt-3 max-w-[240px] font-display text-base font-medium text-slate-800">
        {title}
      </p>
    </div>
  );
}
