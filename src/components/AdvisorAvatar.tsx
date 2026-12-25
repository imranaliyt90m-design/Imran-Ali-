import { useState } from 'react';
import type { AdvisorProfile } from '../data/advisors';
import { withBase } from '../utils/assetUrl';

interface AdvisorAvatarProps {
  advisor: AdvisorProfile;
  className?: string;
  size?: 'card' | 'modal' | 'sm';
}

function MotifPattern({
  pattern,
  color,
}: {
  pattern: AdvisorProfile['palette']['pattern'];
  color: string;
}) {
  switch (pattern) {
    case 'arch':
      return (
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-0 w-full h-full opacity-25"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M14 120V52C14 26 32 12 50 12C68 12 86 26 86 52V120"
            fill="none"
            stroke={color}
            strokeWidth="1.5"
          />
          <path
            d="M24 120V54C24 34 36 22 50 22C64 22 76 34 76 54V120"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
            strokeDasharray="3 3"
          />
        </svg>
      );
    case 'lotus':
      return (
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-0 w-full h-full opacity-25"
          aria-hidden="true"
        >
          <circle cx="50" cy="48" r="34" fill="none" stroke={color} strokeWidth="1.2" />
          <path
            d="M50 86C34 72 30 50 50 32C70 50 66 72 50 86Z"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <path
            d="M24 72C36 62 46 66 50 86C54 66 64 62 76 72"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
        </svg>
      );
    case 'diamond':
      return (
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-0 w-full h-full opacity-22"
          aria-hidden="true"
        >
          <polygon
            points="50,14 84,60 50,106 16,60"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
          />
          <polygon
            points="50,28 72,60 50,92 28,60"
            fill="none"
            stroke={color}
            strokeWidth="0.9"
          />
        </svg>
      );
    case 'wave':
      return (
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-0 w-full h-full opacity-25"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M-10 86C15 72 35 100 60 86C85 72 95 92 110 84"
            fill="none"
            stroke={color}
            strokeWidth="1.4"
          />
          <path
            d="M-10 98C15 84 35 112 60 98C85 84 95 104 110 96"
            fill="none"
            stroke={color}
            strokeWidth="1"
          />
          <circle cx="50" cy="48" r="28" fill="none" stroke={color} strokeWidth="0.9" />
        </svg>
      );
    case 'floral':
    default:
      return (
        <svg
          viewBox="0 0 100 120"
          className="absolute inset-0 w-full h-full opacity-25"
          aria-hidden="true"
        >
          <circle cx="50" cy="48" r="30" fill="none" stroke={color} strokeWidth="1" />
          <circle cx="50" cy="18" r="6" fill="none" stroke={color} strokeWidth="0.9" />
          <circle cx="80" cy="48" r="6" fill="none" stroke={color} strokeWidth="0.9" />
          <circle cx="20" cy="48" r="6" fill="none" stroke={color} strokeWidth="0.9" />
          <path
            d="M32 96C40 84 60 84 68 96"
            fill="none"
            stroke={color}
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}

export function AdvisorAvatar({
  advisor,
  className = '',
  size = 'card',
}: AdvisorAvatarProps) {
  const [imageError, setImageError] = useState(false);

  if (advisor.photo && !imageError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#f3d6e2] ${className}`}
      >
        <img
          src={withBase(advisor.photo)}
          alt={`${advisor.name} - ${advisor.role}`}
          referrerPolicy="no-referrer"
          loading={advisor.id <= 4 ? 'eager' : 'lazy'}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const { from, via, to, accent, pattern } = advisor.palette;

  const monogramSize =
    size === 'modal'
      ? 'text-4xl'
      : size === 'sm'
      ? 'text-lg'
      : advisor.initials.length > 1
      ? 'text-[26px]'
      : 'text-[32px]';

  return (
    <div
      className={`relative overflow-hidden flex flex-col items-center justify-center select-none ${className}`}
      style={{
        background: `linear-gradient(155deg, ${from} 0%, ${via} 52%, ${to} 100%)`,
      }}
      role="img"
      aria-label={`${advisor.name} portrait card`}
    >
      {/* Subtle studio top light sheen */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 28% 18%, rgba(255,255,255,0.34) 0%, rgba(255,255,255,0) 58%)',
        }}
      />

      {/* Bespoke geometric / textile line motif */}
      <MotifPattern pattern={pattern} color={accent} />

      {/* Center studio portrait emblem */}
      <div className="relative z-10 flex flex-col items-center justify-center">
        <div
          className={`flex items-center justify-center rounded-full border border-white/35 bg-white/15 backdrop-blur-[2px] shadow-sm ${
            size === 'modal'
              ? 'w-20 h-20'
              : size === 'sm'
              ? 'w-9 h-9'
              : 'w-14 h-14'
          }`}
        >
          <span
            className={`font-display font-bold tracking-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.28)] ${monogramSize}`}
          >
            {advisor.initials}
          </span>
        </div>
        {size !== 'sm' && (
          <span
            className={`mt-2 text-white/90 font-medium tracking-wide truncate max-w-[90%] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)] ${
              size === 'modal' ? 'text-xs' : 'text-[10px]'
            }`}
          >
            {advisor.city}
          </span>
        )}
      </div>
    </div>
  );
}
