import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle, X } from 'lucide-react';
import { PromoBannerCard } from './PromoBannerCard.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { ContactInfo, GalleryItem } from '../types.ts';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  contact: ContactInfo;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
  contact,
}: LightboxModalProps) {
  const item = items[currentIndex];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + items.length) % items.length);
      }
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % items.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (!item) return null;

  const handlePrev = () => onNavigate((currentIndex - 1 + items.length) % items.length);
  const handleNext = () => onNavigate((currentIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-emerald-950/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-emerald-950/15 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-emerald-950/10">
          <div className="text-xs sm:text-sm text-emerald-900/75 flex items-center gap-2">
            <span className="font-semibold text-emerald-950">{item.title}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">
              {currentIndex + 1} / {items.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-emerald-950/70 hover:bg-emerald-50 hover:text-emerald-950 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            aria-label="Close lightbox"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative bg-emerald-950/5 p-3 sm:p-5">
          <PromoBannerCard
            item={item}
            mode="lightbox"
            businessName={contact.businessName}
            address={contact.address}
            whatsappDisplay={contact.whatsappDisplay}
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-emerald-950 shadow-md hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                aria-label="Previous banner"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-emerald-950 shadow-md hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                aria-label="Next banner"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white">
          <p className="text-sm text-emerald-950/80 max-w-xl">{item.caption}</p>
          <a
            href={buildWhatsAppUrl(
              `Assalam-o-Alaikum, I saw "${item.title}" in your gallery and want information about this service.`,
              contact.whatsappNumber
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Inquire on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
