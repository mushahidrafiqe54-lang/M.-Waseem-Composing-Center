import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { ContactInfo } from '../types.ts';

interface FloatingWhatsAppProps {
  contact: ContactInfo;
}

export function FloatingWhatsApp({ contact }: FloatingWhatsAppProps) {
  return (
    <a
      href={buildWhatsAppUrl(
        'Assalam-o-Alaikum, I want information about your services.',
        contact.whatsappNumber
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with M. Waseem Composing Center"
      className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 h-11 px-4 rounded-full bg-emerald-700 hover:bg-emerald-800 active:scale-[0.97] text-white text-sm font-semibold shadow-lg transition-all duration-150 hover:-translate-y-0.5 animate-float-gentle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2"
    >
      <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
      <span className="hidden sm:inline whitespace-nowrap">WhatsApp Us</span>
    </a>
  );
}
