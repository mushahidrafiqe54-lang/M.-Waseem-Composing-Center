interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'light' }: BrandLogoProps) {
  const isDark = variant === 'dark';
  const textColor = isDark ? 'text-white' : 'text-emerald-950';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <span
        className={`inline-flex items-center justify-center rounded-lg overflow-hidden shrink-0 ${
          isDark
            ? 'bg-white px-1.5 py-0.5 border border-white/20 shadow-sm h-11'
            : 'bg-white border border-emerald-950/10 h-10 sm:h-11 px-1 py-0.5'
        }`}
      >
        <img
          src="/src/assets/images/brand_logo.jpg"
          alt="M. Waseem Composing Center Logo"
          loading="eager"
          decoding="async"
          className="h-full w-auto object-contain"
        />
      </span>
      <span className={`font-display text-sm sm:text-base lg:text-lg font-bold tracking-tight ${textColor} whitespace-nowrap`}>
        M. Waseem Composing Center
      </span>
    </span>
  );
}
