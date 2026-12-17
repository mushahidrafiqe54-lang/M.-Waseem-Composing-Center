import { Award, BookOpen, CheckCircle2, FileCheck2, MapPin, MessageCircle, Printer } from 'lucide-react';
import { Reveal } from '../components/Reveal.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { PageRoute } from '../components/Navbar.tsx';
import type { BannerContent, ContactInfo } from '../types.ts';

interface AboutPageProps {
  contact: ContactInfo;
  aboutBanner?: BannerContent;
  onNavigate: (page: PageRoute) => void;
}

export function AboutPage({ contact, aboutBanner, onNavigate }: AboutPageProps) {
  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Intro Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center animate-fade-up">
            <p className="text-xs font-semibold text-emerald-800">About Our Center</p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 mt-1 [text-wrap:balance]">
              {aboutBanner?.title || 'Serving Liaquat Pur From Kachehry Road'}
            </h1>
            <p className="mt-4 text-base text-emerald-950/80 leading-relaxed">
              {contact.businessName} is an established digital composing, documentation, and
              printing center situated at {contact.address}. We serve local agricultural dealers,
              farmers, citizens, students, and office professionals with reliable bilingual
              paperwork preparation.
            </p>
            <p className="mt-3 text-base text-emerald-950/75 leading-relaxed">
              Whether you need a complete Seeds or Pesticide licence file organized, a Union Council
              birth or death certificate application typed, crisp PDF or presentation slides
              printed, or formal Urdu and English letters composed, we focus on accuracy, clarity,
              and respectful service.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white text-sm font-semibold transition-all"
              >
                Explore Services
              </button>
              <a
                href={buildWhatsAppUrl(
                  'Assalam-o-Alaikum, I want information about your services.',
                  contact.whatsappNumber
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-emerald-950/15 bg-white hover:bg-emerald-50 active:scale-[0.98] text-emerald-950 text-sm font-semibold transition-all"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 animate-fade-up" style={{ animationDelay: '90ms' }}>
            <div className="group h-full min-h-[280px] rounded-2xl overflow-hidden border border-emerald-950/10 bg-emerald-950">
              <SafeImage
                src={
                  aboutBanner?.imageUrl ||
                  '/src/assets/images/banner_union_council_1797508324129.jpg'
                }
                alt="Organized archival documentation at M. Waseem Composing Center"
                fallbackTitle={contact.businessName}
                eager
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </section>

        {/* Meet the Proprietor */}
        <Reveal>
          <section className="bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 lg:p-10 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 lg:col-span-3">
                <div className="group aspect-[3/4] max-w-[260px] mx-auto rounded-xl overflow-hidden border border-emerald-950/15 bg-emerald-950">
                  <SafeImage
                    src="/src/assets/images/promo_banner_custom.jpg"
                    alt="Mohammad Waseem Bhatti – Proprietor of M. Waseem Composing Center"
                    fallbackTitle="Mohammad Waseem Bhatti"
                    eager
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className="md:col-span-8 lg:col-span-9 space-y-3">
                <p className="text-xs font-semibold text-emerald-800">Leadership & Personal Desk</p>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-950">
                    Mohammad Waseem Bhatti
                  </h2>
                  <span dir="rtl" lang="ur" className="font-urdu text-lg text-emerald-900">
                    محمد وسیم بھٹی
                  </span>
                </div>
                <p className="text-sm font-medium text-emerald-800">
                  Proprietor & Lead Document Composer · {contact.businessName}
                </p>
                <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed max-w-2xl">
                  With hands-on experience in Urdu & English composing, Union Council paperwork, and
                  agricultural licence file preparation, Mohammad Waseem Bhatti personally oversees
                  document accuracy and customer guidance at our Kachehry Road desk in Liaquat Pur.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      'Assalam-o-Alaikum Waseem Bhai, I want information about your composing and documentation services.',
                      contact.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white text-xs sm:text-sm font-semibold transition-all"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message on WhatsApp</span>
                  </a>
                  {contact.facebookUrl && (
                    <a
                      href={contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-950/15 bg-white hover:bg-emerald-50 active:scale-[0.98] text-emerald-950 text-xs sm:text-sm font-semibold transition-all"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-4 w-4 text-emerald-800 fill-current"
                        aria-hidden="true"
                      >
                        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                      </svg>
                      <span>Facebook Profile</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* Core Standards */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Reveal delayMs={0}>
            <div className="h-full bg-white rounded-xl border border-emerald-950/10 p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <BookOpen className="h-6 w-6 text-emerald-800 mb-3" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-emerald-950">
                Bilingual Urdu & English Craft
              </h2>
              <p className="mt-2 text-sm text-emerald-950/75 leading-relaxed">
                Clean Nastaliq Urdu typing and structured English formatting, carefully proofread for
                names, CNIC numbers, dates, and formal salutations.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="h-full bg-white rounded-xl border border-emerald-950/10 p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <FileCheck2 className="h-6 w-6 text-emerald-800 mb-3" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-emerald-950">
                Structured File Assembly
              </h2>
              <p className="mt-2 text-sm text-emerald-950/75 leading-relaxed">
                Seeds, Pesticide, and Union Council paperwork compiled systematically with transparent
                document checklists—without misleading official claims.
              </p>
            </div>
          </Reveal>

          <Reveal delayMs={160}>
            <div className="h-full bg-white rounded-xl border border-emerald-950/10 p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
              <Printer className="h-6 w-6 text-emerald-800 mb-3" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-emerald-950">
                Fast Walk-In & WhatsApp Printing
              </h2>
              <p className="mt-2 text-sm text-emerald-950/75 leading-relaxed">
                Forward PDFs, lecture slides, or scanned images straight to our WhatsApp counter and
                pick up sharp, clean printouts at Kachehry Road.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Ethical Service Pledge */}
        <Reveal>
          <section className="rounded-2xl bg-emerald-950 text-white p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>Our Commitment</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                  Honest Documentation Support & Client Privacy
                </h2>
                <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
                  We prepare, compose, print, and organize documents with full confidentiality.
                  Official approvals and government schedules remain strictly under relevant
                  authorities—we provide clear typing and file preparation guidance every step of the
                  way.
                </p>
              </div>
              <div className="lg:col-span-4 space-y-2.5 text-sm text-emerald-100">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Confidential CNIC & certificate handling</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Clear required-document checklists</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>{contact.address}</span>
                </div>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </div>
  );
}
