import { useState } from 'react';
import { PortfolioProject, VectorArtworkKind } from '../utils/studioData';

interface ArtworkCardProps {
  project: PortfolioProject;
  className?: string;
  imageClassName?: string;
}

function VectorEditorialArtwork({ kind }: { kind: VectorArtworkKind }) {
  if (kind === 'ai-studio') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#071f26] via-[#061614] to-[#121629]">
        <svg
          viewBox="0 0 640 480"
          className="h-full w-full object-cover"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="640" height="480" fill="#061614" />
          <circle cx="430" cy="180" r="155" fill="#8b5cf6" opacity="0.2" />
          <circle cx="240" cy="300" r="165" fill="#22d3ee" opacity="0.16" />
          <g stroke="rgba(238,247,245,0.1)" strokeWidth="1">
            <line x1="80" y1="0" x2="80" y2="480" />
            <line x1="200" y1="0" x2="200" y2="480" />
            <line x1="320" y1="0" x2="320" y2="480" />
            <line x1="440" y1="0" x2="440" y2="480" />
            <line x1="560" y1="0" x2="560" y2="480" />
            <line x1="0" y1="120" x2="640" y2="120" />
            <line x1="0" y1="240" x2="640" y2="240" />
            <line x1="0" y1="360" x2="640" y2="360" />
          </g>
          <polygon points="320,90 465,240 320,390 175,240" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
          <polygon points="320,136 420,240 320,344 220,240" fill="#22d3ee" fillOpacity="0.1" stroke="#a78bfa" strokeWidth="1.5" />
          <circle cx="320" cy="240" r="46" fill="#061614" stroke="#22d3ee" strokeWidth="2" />
          <circle cx="320" cy="240" r="16" fill="#a78bfa" />
          <line x1="120" y1="240" x2="520" y2="240" stroke="#eef7f5" strokeOpacity="0.25" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (kind === 'creator-suite') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#061817]">
        <svg
          viewBox="0 0 640 480"
          className="h-full w-full object-cover"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="640" height="480" fill="#061817" />
          <rect x="64" y="72" width="512" height="232" rx="14" fill="#0a2220" stroke="rgba(238,247,245,0.14)" strokeWidth="1.5" />
          <polygon points="285,152 285,224 358,188" fill="#22d3ee" />
          <rect x="92" y="96" width="120" height="10" rx="5" fill="#8b5cf6" />
          <rect x="92" y="116" width="84" height="6" rx="3" fill="rgba(238,247,245,0.28)" />
          <rect x="64" y="334" width="512" height="18" rx="6" fill="#0d2a26" />
          <rect x="64" y="334" width="188" height="18" rx="6" fill="#22d3ee" opacity="0.88" />
          <rect x="262" y="334" width="122" height="18" rx="6" fill="#8b5cf6" opacity="0.85" />
          <rect x="394" y="334" width="96" height="18" rx="6" fill="#10b981" opacity="0.55" />
          <rect x="64" y="366" width="512" height="14" rx="5" fill="#0d2a26" />
          <rect x="110" y="366" width="230" height="14" rx="5" fill="rgba(238,247,245,0.24)" />
          <rect x="352" y="366" width="144" height="14" rx="5" fill="#a78bfa" opacity="0.45" />
          <line x1="252" y1="322" x2="252" y2="394" stroke="#eef7f5" strokeWidth="2" />
          <circle cx="252" cy="322" r="5" fill="#22d3ee" />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#061817]">
      <svg
        viewBox="0 0 640 480"
        className="h-full w-full object-cover"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <rect width="640" height="480" fill="#061817" />
        <rect x="92" y="276" width="136" height="118" rx="10" fill="#0a2422" stroke="rgba(238,247,245,0.16)" strokeWidth="1.5" />
        <rect x="252" y="198" width="136" height="196" rx="10" fill="#131e2c" stroke="#8b5cf6" strokeOpacity="0.7" strokeWidth="1.5" />
        <rect x="412" y="110" width="136" height="284" rx="10" fill="#092c2a" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="160" cy="320" r="14" fill="rgba(238,247,245,0.18)" />
        <circle cx="320" cy="242" r="18" fill="#8b5cf6" opacity="0.88" />
        <circle cx="480" cy="158" r="22" fill="#22d3ee" />
        <line x1="116" y1="356" x2="204" y2="356" stroke="#eef7f5" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        <line x1="276" y1="286" x2="364" y2="286" stroke="#eef7f5" strokeOpacity="0.55" strokeWidth="3" strokeLinecap="round" />
        <line x1="276" y1="306" x2="340" y2="306" stroke="#eef7f5" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
        <line x1="436" y1="208" x2="524" y2="208" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" />
        <line x1="436" y1="228" x2="500" y2="228" stroke="#eef7f5" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" />
        <path d="M160 250 L320 170 L480 82" fill="none" stroke="#22d3ee" strokeOpacity="0.6" strokeWidth="2" strokeDasharray="6 6" />
      </svg>
    </div>
  );
}

export function ArtworkCard({ project, className = '', imageClassName = '' }: ArtworkCardProps) {
  const [failed, setFailed] = useState(false);

  if (project.vectorArtwork || !project.imageUrl || failed) {
    if (project.vectorArtwork) {
      return (
        <div className={`overflow-hidden bg-emerald-deep ${className}`}>
          <VectorEditorialArtwork kind={project.vectorArtwork} />
        </div>
      );
    }

    return (
      <div
        className={`flex flex-col items-start justify-end bg-gradient-to-br from-[#0e2a26] via-[#071a18] to-[#030d0c] p-6 ${className}`}
      >
        <p className="font-display text-xl font-semibold text-cyan">{project.title}</p>
        <p className="mt-1 text-xs text-mist">{project.category} · {project.year}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-emerald-deep ${className}`}>
      <img
        src={project.imageUrl}
        alt={project.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`block ${imageClassName || 'h-full w-full object-cover'}`}
      />
    </div>
  );
}
