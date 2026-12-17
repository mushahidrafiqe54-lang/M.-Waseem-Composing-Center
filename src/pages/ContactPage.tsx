import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { GoogleMapsLocation } from '../components/GoogleMapsLocation.tsx';
import { Reveal } from '../components/Reveal.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { ContactInfo, ServiceItem } from '../types.ts';

interface ContactPageProps {
  contact: ContactInfo;
  services: ServiceItem[];
}

export function ContactPage({ contact, services }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmittedSuccess(false);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (phone.trim().length < 7) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address or leave it blank.');
      return;
    }
    if (message.trim().length < 5) {
      setErrorMsg('Please describe the service or document help you need.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          service: service.trim() || 'General Inquiry',
          message: message.trim(),
        }),
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setErrorMsg(
          `Online inquiry form requires a live backend server. Please message us directly on WhatsApp (${contact.whatsappDisplay}) or call ${contact.mobileDisplay}.`
        );
        return;
      }
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please try WhatsApp or phone.');
        return;
      }
      setSubmittedSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setService('');
      setMessage('');
    } catch {
      setErrorMsg('Network error submitting inquiry. Please message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        <div className="max-w-3xl animate-fade-up">
          <p className="text-xs font-semibold text-emerald-800">Contact & Location</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 mt-1 [text-wrap:balance]">
            Get in Touch with {contact.businessName}
          </h1>
          <p className="mt-3 text-base text-emerald-950/75 leading-relaxed">
            Visit us at {contact.address}, send your documents via WhatsApp, call our mobile desk,
            or submit an inquiry below.
          </p>
        </div>

        {/* Contact Details + Quick Actions & Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Information Panel */}
          <div className="lg:col-span-5 space-y-6 animate-fade-up" style={{ animationDelay: '70ms' }}>
            <div className="bg-white rounded-2xl border border-emerald-950/10 p-6 space-y-5 shadow-sm">
              <div>
                <h2 className="font-display text-lg font-bold text-emerald-950">
                  {contact.businessName}
                </h2>
                <p className="text-sm text-emerald-950/70 mt-0.5">{contact.tagline}</p>
              </div>

              <div className="space-y-4 text-sm text-emerald-950/85 pt-2 border-t border-emerald-950/10">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-emerald-950">Address</p>
                    <p className="text-emerald-950/75">{contact.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-emerald-950">WhatsApp</p>
                    <p className="text-emerald-950/75 tabular-nums">{contact.whatsappDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-emerald-950">Mobile</p>
                    <p className="text-emerald-950/75 tabular-nums">{contact.mobileDisplay}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-emerald-950">Email</p>
                    <p className="text-emerald-950/75 break-all">{contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-emerald-800 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-emerald-950">Office Hours</p>
                    <p className="text-emerald-950/75">{contact.officeHours}</p>
                  </div>
                </div>

                {contact.facebookUrl && (
                  <div className="flex items-start gap-3">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5 text-emerald-800 fill-current shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                    </svg>
                    <div>
                      <p className="font-semibold text-emerald-950">Facebook Page</p>
                      <a
                        href={contact.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-800 hover:underline break-all"
                      >
                        Mohammad Waseem Bhatti
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-emerald-950/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    'Assalam-o-Alaikum, I want information about your services.',
                    contact.whatsappNumber
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Inquiry</span>
                </a>
                <a
                  href={`tel:${contact.mobileHref}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-950/15 bg-white hover:bg-emerald-50 text-emerald-950 text-sm font-semibold transition-colors"
                >
                  <Phone className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`mailto:${contact.email}?subject=${encodeURIComponent(
                    'Inquiry – M. Waseem Composing Center'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-950/15 bg-white hover:bg-emerald-50 text-emerald-950 text-sm font-semibold transition-colors"
                >
                  <Mail className="h-4 w-4 text-emerald-800" aria-hidden="true" />
                  <span>Email Us</span>
                </a>
                {contact.facebookUrl && (
                  <a
                    href={contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-950/15 bg-white hover:bg-emerald-50 text-emerald-950 text-sm font-semibold transition-colors"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 text-emerald-800 fill-current"
                      aria-hidden="true"
                    >
                      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
                    </svg>
                    <span>Visit Facebook Page</span>
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div
            className="lg:col-span-7 bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 shadow-sm animate-fade-up"
            style={{ animationDelay: '130ms' }}
          >
            <h2 className="font-display text-xl font-bold text-emerald-950">Send an Inquiry</h2>
            <p className="text-sm text-emerald-950/70 mt-1">
              Share your name, contact number, and document needs. We will respond promptly.
            </p>

            {submittedSuccess && (
              <div
                role="status"
                className="mt-5 rounded-xl bg-emerald-50 border border-emerald-700/25 p-4 flex items-start gap-3 text-emerald-950"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold">Inquiry Sent Successfully</p>
                  <p className="text-emerald-950/80 mt-0.5">
                    Thank you! Your inquiry has been received by M. Waseem Composing Center. For
                    faster file review, you may also message us on WhatsApp ({contact.whatsappDisplay}).
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div
                role="alert"
                className="mt-5 rounded-xl bg-red-50 border border-red-200 p-4 text-sm text-red-900"
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Muhammad Bilal"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                    Phone / WhatsApp Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0300-1234567"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700 tabular-nums"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  />
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                    Service Needed
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                  >
                    <option value="">General Inquiry</option>
                    {services.map((srv) => (
                      <option key={srv.id} value={`${srv.category} – ${srv.name}`}>
                        {srv.category} – {srv.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                  Message / Document Details <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what documentation, composing, or printing work you need..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          </div>
        </div>

        {/* Google Maps Section */}
        <Reveal>
          <section aria-labelledby="map-section-title" className="space-y-4">
            <div>
              <h2 id="map-section-title" className="font-display text-2xl font-bold text-emerald-950">
                Find Us on Google Maps
              </h2>
              <p className="text-sm text-emerald-950/75 mt-1">
                {contact.businessName} · {contact.address}
              </p>
            </div>
            <GoogleMapsLocation contact={contact} />
          </section>
        </Reveal>
      </div>
    </div>
  );
}
