import React, { useState } from 'react';
import { PortfolioArtworkKind } from '../types/studio';

interface PortfolioArtworkProps {
  kind: PortfolioArtworkKind;
  title: string;
  imageUrl: string;
  className?: string;
}

const ARTWORK_PALETTES: Record<
  PortfolioArtworkKind,
  { bg: string; accent: string; secondary: string }
> = {
  wedding: {
    bg: 'from-[#2A221B] via-[#4A3B2C] to-[#1A1612]',
    accent: '#D8AD5C',
    secondary: '#E8D7B9',
  },
  candid: {
    bg: 'from-[#1F2421] via-[#3A433D] to-[#151816]',
    accent: '#C99A43',
    secondary: '#DCE2DC',
  },
  cinema: {
    bg: 'from-[#16171C] via-[#2C2F3A] to-[#0E0F13]',
    accent: '#C99A43',
    secondary: '#D4D7E0',
  },
  frames: {
    bg: 'from-[#332A22] via-[#5B4936] to-[#211B16]',
    accent: '#E3B96A',
    secondary: '#F3E7D3',
  },
};

export const PortfolioArtwork: React.FC<PortfolioArtworkProps> = ({
  kind,
  title,
  imageUrl,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);
  const palette = ARTWORK_PALETTES[kind];

  if (imageUrl && !imgError) {
    return (
      <div className={`relative w-full h-full overflow-hidden bg-[#181715] ${className}`}>
        <img
          src={imageUrl}
          alt={title}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-gradient-to-br ${palette.bg} select-none flex items-center justify-center ${className}`}
      aria-label={title}
    >
      <svg
        viewBox="0 0 200 140"
        className="w-36 h-28 opacity-80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="20" y="20" width="160" height="100" stroke={palette.accent} strokeWidth="1.5" />
        <circle cx="100" cy="70" r="26" stroke={palette.secondary} strokeWidth="1.2" />
        <circle cx="100" cy="70" r="10" stroke={palette.accent} strokeWidth="1.2" />
      </svg>
    </div>
  );
};
