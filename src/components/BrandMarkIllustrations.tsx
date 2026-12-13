import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface SkeletonImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SkeletonImage({
  src,
  alt,
  className = '',
  priority = false,
}: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  if (errored) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-[#f3e330] text-[#100907] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-8 h-8 stroke-[1.75]" aria-hidden="true" />
        <span className="text-sm font-medium max-w-[22ch]">{alt}</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#f3e330]">
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-surface"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        className={`transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  );
}

export function EmpanadaSteamIllustration({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Vapor artesanal */}
      <path
        d="M62 34C56 26 66 18 60 8"
        stroke="#100907"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="svg-draw-steam"
      />
      <path
        d="M90 28C84 20 94 12 88 4"
        stroke="#e23d1a"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="svg-draw-steam"
      />
      <path
        d="M118 34C112 26 122 18 116 8"
        stroke="#100907"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="svg-draw-steam"
      />

      {/* Empanada dorada crocante */}
      <path
        d="M24 88C24 55 54 38 90 38C126 38 156 55 156 88C156 96 149 102 140 102H40C31 102 24 96 24 88Z"
        fill="#f3e330"
        stroke="#100907"
        strokeWidth="3"
        strokeLinejoin="round"
        className="svg-draw-line"
      />
      {/* Repulgue tradicional */}
      <path
        d="M32 95C42 86 52 96 62 86C72 96 82 86 92 96C102 86 112 96 122 86C132 96 142 86 149 95"
        stroke="#100907"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Ají de la casa */}
      <path
        d="M142 74C155 72 167 80 165 94C163 106 151 112 138 108C134 107 132 103 134 99C137 92 135 76 142 74Z"
        fill="#e23d1a"
        stroke="#100907"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M150 74C152 67 157 64 162 65"
        stroke="#100907"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function StarburstSeal({
  label,
  sublabel,
  className = '',
}: {
  label: string;
  sublabel?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center w-32 h-32 md:w-36 md:h-36 select-none -rotate-6 ${className}`}
    >
      <svg
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full"
      >
        <path
          d="M60 3L70 16L87 9L90 25L108 28L102 45L117 60L102 75L108 92L90 95L87 111L70 104L60 117L50 104L33 111L30 95L12 92L18 75L3 60L18 45L12 28L30 25L33 9L50 16L60 3Z"
          fill="#f3e330"
          stroke="#100907"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <div className="relative z-10 text-center px-6 leading-tight text-[#100907]">
        <span className="block font-display font-black text-xs md:text-sm uppercase tracking-tight">
          {label}
        </span>
        {sublabel && (
          <span className="block text-[10px] font-semibold uppercase tracking-wide mt-0.5">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
