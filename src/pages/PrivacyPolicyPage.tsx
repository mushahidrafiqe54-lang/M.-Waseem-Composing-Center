import { Reveal } from '../components/Reveal.tsx';
import type { ContactInfo } from '../types.ts';

interface PrivacyPolicyPageProps {
  contact: ContactInfo;
}

export function PrivacyPolicyPage({ contact }: PrivacyPolicyPageProps) {
  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-10 space-y-6 shadow-sm">
          <div className="border-b border-emerald-950/10 pb-5 animate-fade-up">
            <p className="text-xs font-semibold text-emerald-800">Legal & Client Confidentiality</p>
            <h1 className="font-display text-3xl font-bold text-emerald-950 mt-1">
              Privacy Policy
            </h1>
            <p className="text-sm text-emerald-950/65 mt-1">
              Effective Date: January 2026 · {contact.businessName}
            </p>
          </div>

          <Reveal delayMs={40}>
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-emerald-950">
                1. Confidentiality of Client Documents
              </h2>
              <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed">
                {contact.businessName} treats every CNIC copy, agricultural licence record, Union
                Council certificate detail, PDF file, and typed draft shared in person or via
                WhatsApp with strict confidentiality. Client files are used solely to complete the
                requested composing, printing, scanning, or file compilation service.
              </p>
            </section>
          </Reveal>

          <Reveal delayMs={80}>
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-emerald-950">
                2. Information Collected Through Contact Forms
              </h2>
              <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed">
                When you submit an inquiry on our website, we collect your name, phone number,
                optional email address, selected service, and message solely so our team can respond
                to your request. We never sell, rent, or distribute your contact details to third
                parties.
              </p>
            </section>
          </Reveal>

          <Reveal delayMs={120}>
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-emerald-950">
                3. WhatsApp & External Communication
              </h2>
              <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed">
                Clicking a WhatsApp inquiry link opens WhatsApp ({contact.whatsappDisplay}) so you can
                communicate directly with our desk. Files sent over WhatsApp are deleted upon your
                request after printing or composing is completed.
              </p>
            </section>
          </Reveal>

          <Reveal delayMs={160}>
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-emerald-950">
                4. Google Maps Integration
              </h2>
              <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed">
                Our Contact page integrates Google Maps Platform features to display our location at{' '}
                {contact.address}. Use of the interactive map is subject to the Google Maps/Google
                Earth Additional Terms of Service and Google Privacy Policy.
              </p>
            </section>
          </Reveal>

          <Reveal delayMs={200}>
            <section className="space-y-2">
              <h2 className="font-display text-lg font-bold text-emerald-950">
                5. Contact Regarding Privacy
              </h2>
              <p className="text-sm sm:text-base text-emerald-950/80 leading-relaxed">
                If you have questions about your stored inquiry or printed files, contact us at{' '}
                <a href={`mailto:${contact.email}`} className="font-semibold text-emerald-800 underline">
                  {contact.email}
                </a>{' '}
                or visit {contact.address}.
              </p>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
