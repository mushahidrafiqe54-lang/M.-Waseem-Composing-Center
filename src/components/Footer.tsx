import { Mail, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo.tsx';
import { Reveal } from './Reveal.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { ContactInfo } from '../types.ts';
import type { PageRoute } from './Navbar.tsx';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  contact: ContactInfo;
}

export function Footer({ onNavigate, contact }: FooterProps) {
  const handleLink = (e: React.MouseEvent, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#052312] text-emerald-100/85 border-t border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-emerald-800/60">
          <div className="lg:col-span-2">
            <Reveal delayMs={0}>
              <div className="space-y-3">
                <BrandLogo variant="dark" />
                <p className="text-sm text-emerald-100/75 max-w-md leading-relaxed">
                  {contact.tagline}. Serving agricultural dealers, citizens, students, and offices with
                  clean bilingual Urdu/English composing, printing, scanning, and structured file
                  preparation.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={buildWhatsAppUrl(
                      'Assalam-o-Alaikum, I want information about your services.',
                      contact.whatsappNumber
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${contact.mobileHref}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Call Mobile</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email</span>
                  </a>
                  {contact.facebookUrl && (
                    <a
                      href={contact.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-white text-xs font-semibold transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden="true">
                        <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                      </svg>
                      <span>Facebook</span>
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delayMs={90}>
            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-3.5">Navigation</h3>
              <ul className="space-y-2 text-sm">
                {[
                  { id: 'home' as const, label: 'Home' },
                  { id: 'services' as const, label: 'All Services' },
                  { id: 'gallery' as const, label: 'Promotional Gallery' },
                  { id: 'about' as const, label: 'About Us' },
                  { id: 'contact' as const, label: 'Contact & Map' },
                  { id: 'privacy' as const, label: 'Privacy Policy' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => handleLink(e, link.id)}
                      className="hover:text-white transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delayMs={180}>
            <div>
              <h3 className="font-display text-sm font-semibold text-white mb-3.5">Office Details</h3>
              <ul className="space-y-2.5 text-sm text-emerald-100/80">
                <li className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{contact.address}</span>
                </li>
                <li className="flex items-center gap-2 tabular-nums">
                  <MessageCircle className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>WhatsApp: {contact.whatsappDisplay}</span>
                </li>
                <li className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span>Mobile: {contact.mobileDisplay}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-emerald-400 shrink-0" aria-hidden="true" />
                  <span className="truncate">{contact.email}</span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/70">
          <p>
            © {new Date().getFullYear()} {contact.businessName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#privacy"
              onClick={(e) => handleLink(e, 'privacy')}
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#admin"
              onClick={(e) => handleLink(e, 'admin')}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Owner Admin</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
