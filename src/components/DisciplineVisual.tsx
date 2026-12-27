import { useState } from 'react';
import { VisualMotif } from '../utils/courseExtras';

interface DisciplineVisualProps {
  imageUrl?: string;
  imageAlt: string;
  motif: VisualMotif;
  palette: [string, string, string];
  label?: string;
  forceMotif?: boolean;
  fit?: 'cover' | 'contain' | 'natural';
  className?: string;
}

function MotifArtwork({
  motif,
  palette,
}: {
  motif: VisualMotif;
  palette: [string, string, string];
}) {
  const [base, primary, secondary] = palette;

  const renderShape = () => {
    switch (motif) {
      case 'grid-prism':
        return (
          <>
            <g stroke="rgba(238,247,245,0.12)" strokeWidth="1">
              <line x1="80" y1="0" x2="80" y2="360" />
              <line x1="160" y1="0" x2="160" y2="360" />
              <line x1="240" y1="0" x2="240" y2="360" />
              <line x1="320" y1="0" x2="320" y2="360" />
              <line x1="400" y1="0" x2="400" y2="360" />
              <line x1="0" y1="90" x2="480" y2="90" />
              <line x1="0" y1="180" x2="480" y2="180" />
              <line x1="0" y1="270" x2="480" y2="270" />
            </g>
            <polygon points="240,56 356,236 124,236" fill={primary} fillOpacity="0.14" stroke={primary} strokeWidth="2" />
            <polygon points="240,112 316,268 164,268" fill={secondary} fillOpacity="0.18" stroke={secondary} strokeWidth="1.5" />
            <circle cx="240" cy="196" r="24" fill="#eef7f5" fillOpacity="0.88" />
          </>
        );
      case 'wave-spectrum':
        return (
          <>
            <path d="M-20,220 C80,100 180,290 290,150 C370,60 430,220 510,130" fill="none" stroke={primary} strokeWidth="3" strokeOpacity="0.85" />
            <path d="M-20,255 C95,140 190,320 300,190 C380,100 435,250 510,165" fill="none" stroke={secondary} strokeWidth="2.5" strokeOpacity="0.72" />
            <path d="M-20,185 C85,70 170,250 280,115 C360,30 420,185 510,95" fill="none" stroke="#eef7f5" strokeWidth="1.2" strokeOpacity="0.35" />
            <circle cx="290" cy="150" r="8" fill={primary} />
            <circle cx="170" cy="215" r="6" fill={secondary} />
          </>
        );
      case 'circuit':
        return (
          <>
            <g fill="none" strokeWidth="2" strokeLinecap="round">
              <path d="M40,110 H170 L210,150 H340 L380,110 H440" stroke={primary} strokeOpacity="0.8" />
              <path d="M40,180 H130 L165,215 H310 L350,180 H440" stroke={secondary} strokeOpacity="0.75" />
              <path d="M40,250 H210 L245,215 H440" stroke="#eef7f5" strokeOpacity="0.28" />
              <path d="M240,60 V140" stroke={primary} strokeOpacity="0.5" />
              <path d="M240,220 V300" stroke={secondary} strokeOpacity="0.5" />
            </g>
            <rect x="206" y="146" width="68" height="68" rx="14" fill={base} stroke={primary} strokeWidth="2" />
            <rect x="224" y="164" width="32" height="32" rx="8" fill={primary} fillOpacity="0.25" stroke={secondary} strokeWidth="1.5" />
          </>
        );
      case 'aperture':
        return (
          <>
            <circle cx="240" cy="180" r="118" fill="none" stroke={primary} strokeOpacity="0.28" strokeWidth="1.5" />
            <circle cx="240" cy="180" r="88" fill="none" stroke={secondary} strokeOpacity="0.6" strokeWidth="2" strokeDasharray="16 10" />
            <circle cx="240" cy="180" r="56" fill={primary} fillOpacity="0.14" stroke="#eef7f5" strokeOpacity="0.5" strokeWidth="1.5" />
            <circle cx="240" cy="180" r="22" fill={primary} fillOpacity="0.85" />
          </>
        );
      case 'bars':
        return (
          <>
            <rect x="76" y="210" width="54" height="90" rx="10" fill={primary} fillOpacity="0.32" stroke={primary} strokeWidth="1.5" />
            <rect x="148" y="152" width="54" height="148" rx="10" fill={secondary} fillOpacity="0.36" stroke={secondary} strokeWidth="1.5" />
            <rect x="220" y="96" width="54" height="204" rx="10" fill={primary} fillOpacity="0.6" stroke="#eef7f5" strokeWidth="1.5" />
            <rect x="292" y="132" width="54" height="168" rx="10" fill={secondary} fillOpacity="0.26" stroke={secondary} strokeWidth="1.5" />
            <rect x="364" y="68" width="54" height="232" rx="10" fill="#eef7f5" fillOpacity="0.16" stroke={primary} strokeWidth="1.5" />
          </>
        );
      case 'cube':
        return (
          <>
            <g transform="translate(240,180)">
              <polygon points="0,-96 86,-48 86,48 0,96 -86,48 -86,-48" fill={primary} fillOpacity="0.1" stroke={primary} strokeWidth="2" />
              <polygon points="0,-96 86,-48 0,0 -86,-48" fill={secondary} fillOpacity="0.24" stroke="#eef7f5" strokeOpacity="0.5" strokeWidth="1.5" />
              <line x1="0" y1="0" x2="0" y2="96" stroke={primary} strokeWidth="2" />
              <polygon points="0,-42 40,-18 40,26 0,48 -40,26 -40,-18" fill={primary} fillOpacity="0.35" stroke={secondary} strokeWidth="1.5" />
            </g>
          </>
        );
      case 'helix':
        return (
          <>
            <path d="M56,260 C120,70 190,70 240,180 C290,290 360,290 424,100" fill="none" stroke={primary} strokeWidth="3" />
            <path d="M56,100 C120,290 190,290 240,180 C290,70 360,70 424,260" fill="none" stroke={secondary} strokeWidth="3" strokeOpacity="0.82" />
            <g stroke="#eef7f5" strokeOpacity="0.3" strokeWidth="1.2">
              <line x1="110" y1="150" x2="110" y2="210" />
              <line x1="160" y1="116" x2="160" y2="244" />
              <line x1="320" y1="116" x2="320" y2="244" />
              <line x1="370" y1="150" x2="370" y2="210" />
            </g>
          </>
        );
      case 'shield':
        return (
          <>
            <path d="M240,48 L352,96 V182 C352,250 304,296 240,320 C176,296 128,250 128,182 V96 Z" fill={primary} fillOpacity="0.1" stroke={primary} strokeWidth="2.2" />
            <path d="M240,86 L316,118 V178 C316,226 284,260 240,278 C196,260 164,226 164,178 V118 Z" fill={secondary} fillOpacity="0.16" stroke={secondary} strokeWidth="1.5" />
            <circle cx="240" cy="176" r="22" fill="none" stroke="#eef7f5" strokeWidth="2" />
            <circle cx="240" cy="176" r="7" fill={primary} />
          </>
        );
      case 'diamond':
        return (
          <>
            <polygon points="240,42 364,180 240,318 116,180" fill={primary} fillOpacity="0.12" stroke={primary} strokeWidth="2" />
            <polygon points="240,84 322,180 240,276 158,180" fill={secondary} fillOpacity="0.22" stroke={secondary} strokeWidth="1.8" />
            <polygon points="240,124 282,180 240,236 198,180" fill="#eef7f5" fillOpacity="0.2" stroke="#eef7f5" strokeWidth="1.2" />
          </>
        );
      case 'nodes':
        return (
          <>
            <g stroke="rgba(238,247,245,0.28)" strokeWidth="1.5">
              <line x1="120" y1="120" x2="240" y2="90" />
              <line x1="240" y1="90" x2="360" y2="140" />
              <line x1="120" y1="120" x2="180" y2="240" />
              <line x1="180" y1="240" x2="320" y2="250" />
              <line x1="360" y1="140" x2="320" y2="250" />
              <line x1="240" y1="90" x2="240" y2="180" />
              <line x1="120" y1="120" x2="240" y2="180" />
              <line x1="360" y1="140" x2="240" y2="180" />
              <line x1="180" y1="240" x2="240" y2="180" />
              <line x1="320" y1="250" x2="240" y2="180" />
            </g>
            <circle cx="240" cy="180" r="24" fill={primary} fillOpacity="0.85" />
            <circle cx="120" cy="120" r="12" fill={secondary} />
            <circle cx="360" cy="140" r="14" fill={secondary} />
            <circle cx="240" cy="90" r="10" fill="#eef7f5" />
            <circle cx="180" cy="240" r="11" fill={primary} />
            <circle cx="320" cy="250" r="12" fill="#eef7f5" />
          </>
        );
      case 'spark-frame':
        return (
          <>
            <rect x="84" y="64" width="142" height="176" rx="16" fill={primary} fillOpacity="0.14" stroke={primary} strokeWidth="2" />
            <rect x="254" y="102" width="142" height="176" rx="16" fill={secondary} fillOpacity="0.18" stroke={secondary} strokeWidth="2" />
            <rect x="110" y="96" width="90" height="8" rx="4" fill="#eef7f5" fillOpacity="0.65" />
            <rect x="110" y="116" width="60" height="6" rx="3" fill="#eef7f5" fillOpacity="0.3" />
            <circle cx="325" cy="184" r="30" fill={primary} fillOpacity="0.35" stroke="#eef7f5" strokeWidth="1.5" />
          </>
        );
      case 'layers':
        return (
          <>
            <polygon points="240,224 388,166 240,108 92,166" fill={secondary} fillOpacity="0.2" stroke={secondary} strokeWidth="1.8" transform="translate(0,48)" />
            <polygon points="240,224 388,166 240,108 92,166" fill={primary} fillOpacity="0.22" stroke={primary} strokeWidth="2" />
            <polygon points="240,224 388,166 240,108 92,166" fill="#eef7f5" fillOpacity="0.14" stroke="#eef7f5" strokeWidth="1.5" transform="translate(0,-48)" />
          </>
        );
      case 'timeline':
        return (
          <>
            <rect x="64" y="88" width="352" height="122" rx="16" fill={base} stroke="rgba(238,247,245,0.22)" strokeWidth="1.5" />
            <polygon points="222,126 222,174 268,150" fill={primary} />
            <rect x="64" y="236" width="128" height="16" rx="6" fill={primary} fillOpacity="0.82" />
            <rect x="204" y="236" width="96" height="16" rx="6" fill={secondary} fillOpacity="0.82" />
            <rect x="312" y="236" width="104" height="16" rx="6" fill="#eef7f5" fillOpacity="0.32" />
            <line x1="176" y1="224" x2="176" y2="274" stroke="#eef7f5" strokeWidth="2" />
          </>
        );
      case 'sound-lens':
        return (
          <>
            <g stroke={primary} strokeWidth="4" strokeLinecap="round">
              <line x1="88" y1="160" x2="88" y2="200" />
              <line x1="116" y1="132" x2="116" y2="228" />
              <line x1="144" y1="108" x2="144" y2="252" />
              <line x1="336" y1="108" x2="336" y2="252" stroke={secondary} />
              <line x1="364" y1="132" x2="364" y2="228" stroke={secondary} />
              <line x1="392" y1="160" x2="392" y2="200" stroke={secondary} />
            </g>
            <circle cx="240" cy="180" r="64" fill="none" stroke="#eef7f5" strokeOpacity="0.65" strokeWidth="2" />
            <circle cx="240" cy="180" r="34" fill={primary} fillOpacity="0.28" stroke={secondary} strokeWidth="2" />
          </>
        );
      case 'compass':
        return (
          <>
            <circle cx="240" cy="180" r="106" fill="none" stroke="rgba(238,247,245,0.2)" strokeWidth="1.5" />
            <polygon points="240,86 266,180 240,274 214,180" fill={primary} fillOpacity="0.36" stroke={primary} strokeWidth="1.8" />
            <polygon points="146,180 240,154 334,180 240,206" fill={secondary} fillOpacity="0.3" stroke={secondary} strokeWidth="1.5" />
            <circle cx="240" cy="180" r="12" fill="#eef7f5" />
          </>
        );
      default:
        return (
          <>
            <ellipse cx="240" cy="180" rx="146" ry="58" fill="none" stroke={primary} strokeWidth="2" transform="rotate(-18 240 180)" />
            <ellipse cx="240" cy="180" rx="146" ry="58" fill="none" stroke={secondary} strokeWidth="2" transform="rotate(24 240 180)" />
            <circle cx="240" cy="180" r="30" fill={primary} fillOpacity="0.28" stroke="#eef7f5" strokeWidth="1.8" />
          </>
        );
    }
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 24% 20%, ${secondary}2E 0%, transparent 52%), radial-gradient(circle at 80% 78%, ${primary}28 0%, transparent 55%), ${base}`,
      }}
    >
      <svg
        viewBox="0 0 480 360"
        className="h-full w-full object-cover"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        {renderShape()}
      </svg>
    </div>
  );
}

export function DisciplineVisual({
  imageUrl,
  imageAlt,
  motif,
  palette,
  label,
  forceMotif = false,
  fit = 'cover',
  className = '',
}: DisciplineVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const isContain = fit === 'contain';
  const isNatural = fit === 'natural';
  const hideOverlay = isContain || isNatural;

  return (
    <div
      className={`relative overflow-hidden ${isContain || isNatural ? 'bg-[#050708]' : 'bg-emerald-deep'} ${className}`}
    >
      {!forceMotif && imageUrl && !imgFailed ? (
        <img
          src={imageUrl}
          alt={imageAlt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`block transition-transform duration-500 ease-out ${
            isNatural
              ? 'h-auto w-full group-hover:scale-[1.02]'
              : isContain
                ? 'h-full w-full object-contain object-center group-hover:scale-[1.02]'
                : 'h-full w-full object-cover object-center group-hover:scale-[1.04]'
          }`}
        />
      ) : (
        <MotifArtwork motif={motif} palette={palette} />
      )}
      {!hideOverlay && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030d0c]/75 via-transparent to-transparent"
        />
      )}
      {label && !hideOverlay && (
        <span className="pointer-events-none absolute bottom-3 left-3.5 text-xs font-medium tracking-wide text-pearl/90">
          {label}
        </span>
      )}
    </div>
  );
}
