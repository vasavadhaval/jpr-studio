import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { PortfolioItem } from '../types/studio';
import { PortfolioArtwork } from './PortfolioArtwork';

interface PortfolioLightboxProps {
  item: PortfolioItem | null;
  onClose: () => void;
}

export const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#141413] border border-white/15 rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-black/70 text-white hover:bg-black border border-white/15 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C99A43]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/10] w-full bg-[#111110]">
          <PortfolioArtwork
            kind={item.artworkKind}
            title={item.title}
            imageUrl={item.imageUrl}
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-t border-white/10">
          <div>
            <div className="text-xs text-[#C99A43] tracking-wide mb-1.5">
              {item.category} · {item.client} · {item.location} · {item.date}
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-stone-300 max-w-2xl leading-relaxed">{item.caption}</p>
            <p className="mt-2 font-mono text-xs text-stone-400">{item.specs}</p>
          </div>
          <a
            href="#contact"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-[#C99A43] text-[#141413] text-sm font-semibold hover:bg-[#d6a954] transition-colors whitespace-nowrap shrink-0 text-center"
          >
            Book Similar Shoot
          </a>
        </div>
      </div>
    </div>
  );
};
