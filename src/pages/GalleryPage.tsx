import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { PromoBannerCard } from '../components/PromoBannerCard.tsx';
import { Reveal } from '../components/Reveal.tsx';
import type { ContactInfo, GalleryItem } from '../types.ts';

interface GalleryPageProps {
  gallery: GalleryItem[];
  contact: ContactInfo;
  onOpenLightbox: (index: number) => void;
}

export function GalleryPage({ gallery, contact, onOpenLightbox }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(gallery.map((g) => g.category)));
    return ['All', ...unique];
  }, [gallery]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return gallery;
    return gallery.filter((g) => g.category === selectedCategory);
  }, [gallery, selectedCategory]);

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="max-w-3xl animate-fade-up">
          <p className="text-xs font-semibold text-emerald-800">Visual Gallery & Banners</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 mt-1 [text-wrap:balance]">
            Official Promotional Banners & Center Showcase
          </h1>
          <p className="mt-3 text-base text-emerald-950/75 leading-relaxed">
            Browse all promotional banners for {contact.businessName}, including Licence Files,
            Union Council Documentation, Printing Services, Dua, and Thank You cards. Click any
            banner to open the full lightbox viewer.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-7 flex flex-wrap items-center gap-1.5 animate-fade-up"
          style={{ animationDelay: '70ms' }}
          role="tablist"
          aria-label="Gallery categories"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'bg-white border border-emerald-950/10 text-emerald-950/80 hover:bg-emerald-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const globalIdx = gallery.findIndex((g) => g.id === item.id);
            return (
              <Reveal key={item.id} delayMs={(idx % 3) * 70}>
                <article
                  className="group h-full bg-white rounded-xl border border-emerald-950/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(globalIdx >= 0 ? globalIdx : 0)}
                    className="relative text-left w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                    aria-label={`Open ${item.title} in lightbox`}
                  >
                    <PromoBannerCard
                      item={item}
                      businessName={contact.businessName}
                      address={contact.address}
                      whatsappDisplay={contact.whatsappDisplay}
                    />
                    <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-emerald-950 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-emerald-800 font-medium">{item.category}</p>
                      <h2 className="font-display text-base font-bold text-emerald-950 mt-0.5">
                        {item.title}
                      </h2>
                      <p className="text-xs sm:text-sm text-emerald-950/75 mt-1.5 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
