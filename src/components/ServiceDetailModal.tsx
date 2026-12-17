import { useEffect } from 'react';
import { CheckCircle2, Info, MessageCircle, Phone, X } from 'lucide-react';
import { SafeImage } from './SafeImage.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { ContactInfo, ServiceItem } from '../types.ts';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  contact: ContactInfo;
}

export function ServiceDetailModal({ service, onClose, contact }: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [service, onClose]);

  if (!service) return null;

  const waMessage = `Assalam-o-Alaikum, I want information about "${service.name}" (${service.category}), including required documents and fee details.`;

  return (
    <div
      className="fixed inset-0 z-50 bg-emerald-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-white rounded-2xl overflow-hidden shadow-2xl border border-emerald-950/15 my-auto animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-emerald-950">
          <SafeImage
            src={service.imageUrl}
            alt={service.name}
            fallbackTitle={service.name}
            eager
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/30 to-transparent"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-emerald-950 hover:bg-white transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
            aria-label="Close service details"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs font-medium text-emerald-200">{service.category}</p>
            <h3 id="service-detail-title" className="font-display text-xl sm:text-2xl font-bold text-white mt-0.5">
              {service.name}
            </h3>
          </div>
        </div>

        <div className="p-5 sm:p-7 space-y-5 max-h-[62vh] overflow-y-auto">
          <div>
            <h4 className="text-sm font-semibold text-emerald-950 mb-1.5">Service Overview</h4>
            <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed">
              {service.detailedDescription}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-emerald-950 mb-2.5">
              Required Documents Information
            </h4>
            <ul className="space-y-2">
              {service.requiredDocuments.map((docItem, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-emerald-950/85">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{docItem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-900/10 p-4 flex items-start gap-3">
            <Info className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="text-sm text-emerald-950/85">
              <p className="font-semibold text-emerald-950">Fee & Processing Guidance</p>
              <p className="mt-0.5">{service.feeNote}</p>
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={buildWhatsAppUrl(waMessage, contact.whatsappNumber)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Inquiry</span>
            </a>
            <a
              href={`tel:${contact.mobileHref}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-emerald-950 bg-white border border-emerald-950/15 hover:bg-emerald-50 rounded-lg transition-colors"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {contact.mobileDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
