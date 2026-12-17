import { ArrowRight, CheckCircle2, FileText, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter.tsx';
import { PromoBannerCard } from '../components/PromoBannerCard.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { PageRoute } from '../components/Navbar.tsx';
import type { ServiceItem, SiteData } from '../types.ts';

interface HomePageProps {
  siteData: SiteData;
  onNavigate: (page: PageRoute) => void;
  onSelectService: (service: ServiceItem) => void;
  onOpenLightbox: (index: number) => void;
}

export function HomePage({
  siteData,
  onNavigate,
  onSelectService,
  onOpenLightbox,
}: HomePageProps) {
  const { contact, banners, services, testimonials, gallery } = siteData;
  const heroBanner = banners.find((b) => b.key === 'hero') || banners[0];
  const featuredServices = services.filter((s) => s.featured).slice(0, 6);
  const previewGallery = gallery.slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-white border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center animate-fade-up">
              <p className="text-xs sm:text-sm font-medium text-emerald-800 flex flex-wrap items-center gap-2 mb-3">
                <span>{contact.businessName}</span>
                <span aria-hidden="true">·</span>
                <span>{contact.address}</span>
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-emerald-950 leading-[1.12] [text-wrap:balance]"
                style={{ fontSize: 'clamp(2.15rem, 4vw, 3.35rem)' }}
              >
                {heroBanner?.title || 'Your Trusted Digital Composing & Documentation Center'}
              </h1>

              <p className="mt-5 text-base sm:text-lg text-emerald-950/75 leading-relaxed max-w-xl">
                {heroBanner?.subtitle ||
                  'Accurate Urdu and English composing, fast printing, Union Council files, and Seeds & Pesticide licence documentation prepared cleanly at Kachehry Road, Liaquat Pur.'}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:ring-offset-2"
                >
                  <span>{heroBanner?.ctaLabel || 'Explore Services'}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum, I want information about your services.',
                    contact.whatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-emerald-950/20 bg-white hover:bg-emerald-50 active:scale-[0.98] text-emerald-950 text-sm font-semibold transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
              </div>

              <div className="mt-7 pt-5 border-t border-emerald-950/10 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-emerald-950/70">
                <span className="tabular-nums">WhatsApp: {contact.whatsappDisplay}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Mobile: {contact.mobileDisplay}</span>
                <span aria-hidden="true">·</span>
                <span>{contact.officeHours}</span>
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: '90ms' }}>
              <div className="group relative h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-emerald-950/10 bg-emerald-950 shadow-sm">
                <SafeImage
                  src={heroBanner?.imageUrl || '/src/assets/images/hero_composing_center_1797508322701.jpg'}
                  alt="M. Waseem Composing Center desk and printing studio"
                  fallbackTitle={contact.businessName}
                  eager
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-emerald-950/80 via-emerald-950/35 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <p className="text-xs text-emerald-200 font-medium">Kachehry Road · Liaquat Pur</p>
                    <p className="text-sm sm:text-base font-semibold">
                      Urdu & English Composing · Official Files · Printing
                    </p>
                  </div>
                  <span dir="rtl" lang="ur" className="font-urdu text-amber-200 text-sm sm:text-base hidden sm:inline">
                    ایم وسیم کمپوزنگ سنٹر
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-column animated counter trust strip */}
          <div className="mt-10 pt-8 border-t border-emerald-950/10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <Reveal delayMs={0}>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-900 tabular-nums">
                  <AnimatedCounter target={5} />
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-950">Core Service Divisions</p>
                <p className="text-xs text-emerald-950/65 mt-0.5">
                  Licences, Union Council, Printing & Composing
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={70}>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-900 tabular-nums">
                  <AnimatedCounter target={services.length} suffix="+" />
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-950">Dedicated Document Services</p>
                <p className="text-xs text-emerald-950/65 mt-0.5">
                  Tailored checklists & clean formatting
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={140}>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-900 tabular-nums">
                  <AnimatedCounter target={2} />
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-950">Bilingual Scripts</p>
                <p className="text-xs text-emerald-950/65 mt-0.5">
                  Urdu Nastaliq & English typing specialists
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={210}>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-bold text-emerald-900 tabular-nums">
                  <AnimatedCounter target={6} />
                </p>
                <p className="mt-1 text-sm font-medium text-emerald-950">Days Open Weekly</p>
                <p className="text-xs text-emerald-950/65 mt-0.5">
                  Direct WhatsApp & walk-in counter support
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-semibold text-emerald-800">Core Capabilities</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950 mt-1 [text-wrap:balance]">
                  Featured Documentation & Printing Services
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors whitespace-nowrap shrink-0"
              >
                <span>View All {services.length} Services</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((srv, idx) => (
              <Reveal key={srv.id} delayMs={(idx % 3) * 70}>
                <article
                  className="group h-full bg-white rounded-xl border border-emerald-950/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] bg-emerald-950 overflow-hidden">
                    <SafeImage
                      src={srv.imageUrl}
                      alt={srv.name}
                      fallbackTitle={srv.name}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-emerald-800 font-medium">
                      0{idx + 1}. {srv.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-emerald-950 mt-1">
                      {srv.name}
                    </h3>
                    <p className="text-sm text-emerald-950/75 mt-2 leading-relaxed flex-1">
                      {srv.shortDescription}
                    </p>

                    <div className="mt-4 pt-4 border-t border-emerald-950/10 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectService(srv)}
                        className="text-xs sm:text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors"
                      >
                        Required Docs & Details
                      </button>
                      <a
                        href={buildWhatsAppUrl(
                          `Assalam-o-Alaikum, I want information about ${srv.name} (${srv.category}).`,
                          contact.whatsappNumber
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 active:scale-[0.98] text-emerald-900 text-xs font-semibold transition-all whitespace-nowrap"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Inquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Claim-to-Proof Adjacency) */}
      <section className="py-14 sm:py-16 bg-emerald-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold text-emerald-300">Client Feedback</p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white mt-1 [text-wrap:balance]">
                Trusted by Agricultural Dealers, Students & Families in Liaquat Pur
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {testimonials.slice(0, 4).map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <blockquote className="h-full rounded-xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/[0.08]">
                  <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-white">
                        {item.clientName}
                      </p>
                      <p className="text-xs text-emerald-200/80">
                        {item.role} · {item.location}
                      </p>
                    </div>
                    <span className="text-xs text-emerald-300 font-medium">{item.serviceUsed}</span>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Gallery Teaser */}
      <section className="py-14 sm:py-16 bg-white border-b border-emerald-950/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
              <div>
                <p className="text-xs font-semibold text-emerald-800">Center Showcase</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950 mt-1">
                  Promotional Banners & Visual Highlights
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Open Full Gallery ({gallery.length})</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewGallery.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 75}>
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  className="group w-full text-left rounded-xl overflow-hidden border border-emerald-950/10 transition-all duration-200 hover:-translate-y-1 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
                >
                  <PromoBannerCard
                    item={item}
                    businessName={contact.businessName}
                    address={contact.address}
                    whatsappDisplay={contact.whatsappDisplay}
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Contact Strip */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="rounded-2xl bg-white border border-emerald-950/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-sm">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs font-semibold text-emerald-800">Visit or Message Today</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-emerald-950">
                  Need Document Typing, Printing, or a Licence File?
                </h2>
                <p className="text-sm sm:text-base text-emerald-950/75 max-w-xl leading-relaxed">
                  Send your files directly on WhatsApp or visit our desk at {contact.address}. We
                  guide you on required papers and prepare clean, well-organized documentation.
                </p>
                <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2 text-sm text-emerald-950/85">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>{contact.address}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Phone className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>{contact.mobileDisplay}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                    <span>{contact.email}</span>
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum, I want information about your services.',
                    contact.whatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white text-sm font-semibold transition-all"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp ({contact.whatsappDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-emerald-950/15 bg-emerald-50 hover:bg-emerald-100 active:scale-[0.98] text-emerald-950 text-sm font-semibold transition-all"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Open Contact Form & Google Map</span>
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-emerald-950/65 pt-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>Same-day printing & clean file assembly</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
