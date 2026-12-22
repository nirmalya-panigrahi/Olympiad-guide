import {useState} from 'react';
import type {PlateFallbackKey} from '../types/atlas';

interface PlateArtworkProps {
  src: string;
  alt: string;
  fallbackKey: PlateFallbackKey;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
}

function PlateFallbackSvg({fallbackKey}: {fallbackKey: PlateFallbackKey}) {
  switch (fallbackKey) {
    case 'wave-optics':
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#0F2342" strokeWidth="1.2" opacity="0.72">
            {[28, 52, 76, 100, 124].map((r) => (
              <circle key={`l-${r}`} cx="115" cy="145" r={r} />
            ))}
            {[28, 52, 76, 100, 124].map((r) => (
              <circle key={`r-${r}`} cx="205" cy="145" r={r} />
            ))}
          </g>
          <line x1="160" y1="18" x2="160" y2="162" stroke="#9A7B3E" strokeDasharray="4 5" strokeWidth="1.4" />
          <line x1="28" y1="145" x2="292" y2="145" stroke="#0F2342" strokeWidth="2.5" />
          <rect x="109" y="142" width="12" height="6" fill="#F8F9FC" />
          <rect x="199" y="142" width="12" height="6" fill="#F8F9FC" />
        </svg>
      );
    case 'advanced-mechanics':
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#0F2342" strokeWidth="1.2" opacity="0.75">
            <ellipse cx="205" cy="92" rx="68" ry="34" transform="rotate(-32 205 92)" />
            <ellipse cx="205" cy="92" rx="48" ry="22" transform="rotate(-32 205 92)" />
            <ellipse cx="205" cy="92" rx="28" ry="12" transform="rotate(-32 205 92)" />
            <line x1="72" y1="42" x2="112" y2="96" strokeWidth="1.8" />
            <line x1="112" y1="96" x2="88" y2="142" strokeWidth="1.8" />
          </g>
          <circle cx="72" cy="42" r="4" fill="#9A7B3E" />
          <circle cx="112" cy="96" r="4" fill="#9A7B3E" />
          <circle cx="88" cy="142" r="4.5" fill="#0F2342" />
        </svg>
      );
    case 'celestial-projection':
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#0F2342" strokeWidth="1.2" opacity="0.75">
            <circle cx="160" cy="90" r="66" />
            <ellipse cx="160" cy="90" rx="66" ry="20" />
            <ellipse cx="160" cy="90" rx="22" ry="66" />
            <ellipse cx="160" cy="90" rx="46" ry="66" />
            <line x1="94" y1="90" x2="226" y2="90" />
            <line x1="160" y1="24" x2="160" y2="156" />
          </g>
          <ellipse
            cx="160"
            cy="90"
            rx="66"
            ry="24"
            transform="rotate(-23.5 160 90)"
            fill="none"
            stroke="#9A7B3E"
            strokeWidth="1.5"
          />
          <circle cx="160" cy="90" r="3" fill="#9A7B3E" />
        </svg>
      );
    case 'inverse-geometry':
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#0F2342" strokeWidth="1.2" opacity="0.72">
            <circle cx="122" cy="90" r="34" />
            <circle cx="198" cy="90" r="34" />
            <circle cx="160" cy="54" r="28" />
            <circle cx="160" cy="126" r="28" />
            <line x1="68" y1="90" x2="252" y2="90" />
            <line x1="108" y1="34" x2="212" y2="146" />
          </g>
          <circle cx="160" cy="90" r="52" fill="none" stroke="#9A7B3E" strokeWidth="1.5" />
          <circle cx="160" cy="90" r="3" fill="#9A7B3E" />
        </svg>
      );
    case 'conic-section':
      return (
        <svg viewBox="0 0 320 180" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#0F2342" strokeWidth="1.2" opacity="0.78">
            <polygon points="122,26 198,26 160,92" />
            <polygon points="122,158 198,158 160,92" />
            <line x1="160" y1="16" x2="160" y2="166" strokeDasharray="3 4" />
          </g>
          <ellipse
            cx="160"
            cy="56"
            rx="24"
            ry="10"
            transform="rotate(-24 160 56)"
            fill="none"
            stroke="#9A7B3E"
            strokeWidth="1.6"
          />
          <path d="M214 54 Q248 90 214 126" fill="none" stroke="#0F2342" strokeWidth="1.5" />
          <circle cx="224" cy="90" r="3" fill="#9A7B3E" />
        </svg>
      );
    case 'hero':
    default:
      return (
        <svg viewBox="0 0 400 300" className="h-full w-full" aria-hidden="true">
          <g fill="none" stroke="#0F2342" strokeWidth="1.25" opacity="0.75">
            <circle cx="200" cy="150" r="108" />
            <ellipse cx="200" cy="150" rx="108" ry="38" />
            <ellipse cx="200" cy="150" rx="46" ry="108" />
            <line x1="72" y1="150" x2="328" y2="150" />
            <line x1="200" y1="24" x2="200" y2="276" />
          </g>
          <ellipse
            cx="200"
            cy="150"
            rx="108"
            ry="42"
            transform="rotate(-26 200 150)"
            fill="none"
            stroke="#9A7B3E"
            strokeWidth="1.5"
          />
          <circle cx="200" cy="150" r="4" fill="#9A7B3E" />
        </svg>
      );
  }
}

export function PlateArtwork({
  src,
  alt,
  fallbackKey,
  aspectClassName = 'aspect-[16/9]',
  className = '',
  priority = false,
}: PlateArtworkProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F4F6FA] ${aspectClassName} ${className}`}
    >
      {hasError ? (
        <div
          className="flex h-full w-full items-center justify-center p-4"
          role="img"
          aria-label={alt}
        >
          <PlateFallbackSvg fallbackKey={fallbackKey} />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="plate-blend h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
        />
      )}
    </div>
  );
}
