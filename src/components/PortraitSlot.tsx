import React, { useState } from 'react';

interface PortraitSlotProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

/**
 * Premium editorial portrait frame tuned for Srinadh's blazer & shirt headshots.
 * Uses subtle radial edge vignette and warm amber rim integration so the studio
 * slate-blue backdrop blends seamlessly into the obsidian dark theme.
 */
export const PortraitSlot: React.FC<PortraitSlotProps> = ({
  src,
  alt,
  aspectClass = 'aspect-square',
  className = '',
  priority = false,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#0e1015] ${aspectClass} w-full ${className}`}
    >
      {!failed ? (
        <>
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-[50%_18%] contrast-[1.03] saturate-[0.94] transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {/* Subtle obsidian edge vignette & warm-amber lighting harmonization */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 38%, transparent 52%, rgba(6, 6, 8, 0.52) 100%)',
            }}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#060608]/80 via-[#060608]/25 to-transparent" />
          <div
            className="pointer-events-none absolute inset-0 opacity-25 mix-blend-soft-light"
            style={{
              background:
                'linear-gradient(135deg, rgba(232,168,56,0.35) 0%, transparent 45%, rgba(16,20,30,0.5) 100%)',
            }}
          />
        </>
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-[#0e1015] text-[#f4f2ec] font-display text-3xl font-bold">
          GS
        </div>
      )}
    </div>
  );
};
