import { SafeImage } from './SafeImage.tsx';
import type { GalleryItem } from '../types.ts';

interface PromoBannerCardProps {
  item: GalleryItem;
  mode?: 'thumbnail' | 'lightbox';
  businessName?: string;
  address?: string;
  whatsappDisplay?: string;
}

export function PromoBannerCard({
  item,
  mode = 'thumbnail',
  businessName = 'M. Waseem Composing Center',
  address = 'Kachehry Road, Liaquat Pur',
  whatsappDisplay = '0317-3041317',
}: PromoBannerCardProps) {
  const isLarge = mode === 'lightbox';

  // Custom typographic/calligraphic promotional banners for Dua, Thank You, and Services overview
  if (item.bannerVariant === 'dua') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-[#062816] text-white flex flex-col items-center justify-center text-center border border-emerald-700/40 ${
          isLarge ? 'aspect-[16/10] p-8 sm:p-12 rounded-xl' : 'aspect-[4/3] p-5'
        }`}
      >
        <div
          className="absolute inset-3 border border-amber-300/35 rounded-lg pointer-events-none"
          aria-hidden="true"
        />
        <span className="text-xs font-medium tracking-wide text-amber-200/90 mb-2">
          Bismillah-ir-Rahman-ir-Rahim
        </span>
        <p
          dir="rtl"
          lang="ar"
          className={`font-urdu text-amber-200 font-bold ${
            isLarge ? 'text-2xl sm:text-4xl my-3' : 'text-lg sm:text-xl my-1.5'
          }`}
        >
          رَبِّ يَسِّرْ وَلَا تُعَسِّرْ وَتَمِّمْ بِالْخَيْرِ
        </p>
        <p className={`text-emerald-100/90 max-w-md ${isLarge ? 'text-sm sm:text-base mt-3' : 'text-xs mt-1 line-clamp-2'}`}>
          “O My Lord, make our task easy and do not make it difficult, and complete it with goodness.”
        </p>
        <div className={`mt-4 pt-3 border-t border-white/15 flex items-center gap-2 text-emerald-200/85 ${isLarge ? 'text-xs sm:text-sm' : 'text-[11px]'}`}>
          <span className="font-semibold text-white">{businessName}</span>
          <span aria-hidden="true">·</span>
          <span>{address}</span>
        </div>
      </div>
    );
  }

  if (item.bannerVariant === 'thank-you') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-gradient-to-br from-white via-emerald-50 to-emerald-100/70 text-emerald-950 flex flex-col items-center justify-center text-center border border-emerald-900/15 ${
          isLarge ? 'aspect-[16/10] p-8 sm:p-12 rounded-xl' : 'aspect-[4/3] p-5'
        }`}
      >
        <div
          className="absolute inset-3 border border-emerald-800/20 rounded-lg pointer-events-none"
          aria-hidden="true"
        />
        <span className="text-xs font-semibold text-emerald-800 mb-1">
          Appreciation & Gratitude
        </span>
        <p
          dir="rtl"
          lang="ur"
          className={`font-urdu text-emerald-900 font-bold ${
            isLarge ? 'text-3xl sm:text-4xl my-2' : 'text-xl my-1'
          }`}
        >
          تشریف آوری کا بے حد شکریہ
        </p>
        <h4 className={`font-display font-bold text-emerald-950 ${isLarge ? 'text-2xl sm:text-3xl mt-1' : 'text-base mt-1'}`}>
          Thank You for Visiting Us
        </h4>
        <p className={`text-emerald-900/75 max-w-md ${isLarge ? 'text-sm sm:text-base mt-2' : 'text-xs mt-1 line-clamp-2'}`}>
          We value your trust for digital composing, printing, and official file preparation.
        </p>
        <div className={`mt-4 pt-3 border-t border-emerald-900/15 flex flex-wrap items-center justify-center gap-2 text-emerald-900/80 ${isLarge ? 'text-xs sm:text-sm' : 'text-[11px]'}`}>
          <span className="font-semibold text-emerald-950">{businessName}</span>
          <span aria-hidden="true">·</span>
          <span>WhatsApp {whatsappDisplay}</span>
        </div>
      </div>
    );
  }

  if (item.bannerVariant === 'services') {
    return (
      <div
        className={`relative w-full overflow-hidden bg-emerald-950 text-white flex flex-col justify-between border border-emerald-800 ${
          isLarge ? 'aspect-[16/10] p-8 sm:p-10 rounded-xl' : 'aspect-[4/3] p-5'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-300">Complete Service Directory</p>
            <h4 className={`font-display font-bold tracking-tight text-white mt-0.5 ${isLarge ? 'text-2xl sm:text-3xl' : 'text-base sm:text-lg'}`}>
              {businessName}
            </h4>
          </div>
          {item.urduTitle && (
            <span dir="rtl" lang="ur" className={`font-urdu text-emerald-200 ${isLarge ? 'text-xl' : 'text-sm'}`}>
              {item.urduTitle}
            </span>
          )}
        </div>

        <div className={`grid grid-cols-2 gap-2 my-3 ${isLarge ? 'sm:gap-3 text-sm' : 'text-[11px]'}`}>
          {[
            'Seeds Licence Files',
            'Pesticide Licence Files',
            'Union Council Files',
            'Printing & Scanning',
            'Urdu & English Composing',
            'Application Drafting',
          ].map((srv) => (
            <div
              key={srv}
              className="px-2.5 py-1.5 rounded-md bg-white/10 border border-white/10 text-emerald-50 font-medium truncate"
            >
              {srv}
            </div>
          ))}
        </div>

        <div className={`pt-2.5 border-t border-white/15 flex items-center justify-between text-emerald-200/90 ${isLarge ? 'text-xs sm:text-sm' : 'text-[11px]'}`}>
          <span>{address}</span>
          <span className="tabular-nums font-semibold text-white">WhatsApp: {whatsappDisplay}</span>
        </div>
      </div>
    );
  }

  // Photographic promotional banners (with measured scrim & preserved branding)
  return (
    <div
      className={`relative w-full overflow-hidden bg-emerald-950 ${
        isLarge ? 'aspect-[16/10] rounded-xl' : 'aspect-[4/3]'
      }`}
    >
      <SafeImage
        src={item.imageUrl}
        alt={item.title}
        fallbackTitle={item.title}
        eager={isLarge}
        className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.03] ${
          isLarge && item.id === 'gal-owner-portrait'
            ? 'object-contain bg-emerald-950'
            : 'object-cover object-top'
        }`}
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className={`absolute inset-x-0 bottom-0 text-white ${isLarge ? 'p-6 sm:p-8' : 'p-4'}`}>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-emerald-200">
              {item.category} · {businessName}
            </p>
            <h4 className={`font-display font-bold text-white leading-snug mt-0.5 ${isLarge ? 'text-xl sm:text-2xl' : 'text-sm sm:text-base'}`}>
              {item.title}
            </h4>
          </div>
          {item.urduTitle && (
            <span
              dir="rtl"
              lang="ur"
              className={`font-urdu text-amber-200 shrink-0 ${isLarge ? 'text-lg sm:text-xl' : 'text-xs sm:text-sm'}`}
            >
              {item.urduTitle}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
