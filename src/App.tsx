import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from './data/defaultSiteData.ts';
import { Navbar, type PageRoute } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { ScrollEnhancements } from './components/ScrollEnhancements.tsx';
import { ServiceDetailModal } from './components/ServiceDetailModal.tsx';
import { LightboxModal } from './components/LightboxModal.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { ServicesPage } from './pages/ServicesPage.tsx';
import { GalleryPage } from './pages/GalleryPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import type { ServiceItem, SiteData } from './types.ts';

const VALID_PAGES: PageRoute[] = [
  'home',
  'services',
  'gallery',
  'about',
  'contact',
  'privacy',
  'admin',
];

const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  home: {
    title: 'M. Waseem Composing Center – Digital Composing & Documentation',
    description:
      'Trusted digital composing, Urdu & English typing, printing, Union Council files, and agricultural licence documentation at Kachehry Road, Liaquat Pur.',
  },
  services: {
    title: 'Services – M. Waseem Composing Center | Licences, Printing & Typing',
    description:
      'Explore Seeds & Pesticide Licence files, Union Council certificates, PDF/Slides printing, scanning, and Urdu/English composing services.',
  },
  gallery: {
    title: 'Gallery & Banners – M. Waseem Composing Center',
    description:
      'View promotional banners for Seeds Licence, Pesticide Licence, Union Council Files, Printing Services, Dua, and Thank You cards.',
  },
  about: {
    title: 'About Us – M. Waseem Composing Center, Liaquat Pur',
    description:
      'Learn about M. Waseem Composing Center at Kachehry Road, Liaquat Pur—dedicated to accurate bilingual typing, printing, and document file compilation.',
  },
  contact: {
    title: 'Contact & Map – M. Waseem Composing Center, Kachehry Road',
    description:
      'Contact M. Waseem Composing Center at Kachehry Road, Liaquat Pur via WhatsApp (0317-3041317), Mobile (0304-7799565), or email.',
  },
  privacy: {
    title: 'Privacy Policy – M. Waseem Composing Center',
    description:
      'Client document confidentiality and inquiry privacy practices at M. Waseem Composing Center, Liaquat Pur.',
  },
  admin: {
    title: 'Owner Admin – M. Waseem Composing Center',
    description: 'Manage services, promotional gallery banners, testimonials, and customer inquiries.',
  },
};

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [siteData, setSiteData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const fetchSiteData = useCallback(async () => {
    try {
      const res = await fetch('/api/site-data');
      const ct = res.headers.get('content-type') || '';
      if (res.ok && ct.includes('application/json')) {
        const data = (await res.json()) as SiteData;
        setSiteData(data);
      }
    } catch {
      // Keep default seeded data on static hosts or offline
    }
  }, []);

  useEffect(() => {
    void fetchSiteData();
  }, [fetchSiteData]);

  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = window.location.hash.replace('#', '') as PageRoute;
      if (VALID_PAGES.includes(next)) {
        setCurrentPage(next);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const seo = PAGE_SEO[currentPage];
    document.title = seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', seo.description);
    }
  }, [currentPage]);

  const navigate = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const aboutBanner = siteData.banners.find((b) => b.key === 'about_highlight');

  return (
    <div className="min-h-screen flex flex-col bg-[#f8faf8] text-emerald-950">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentPage={currentPage} onNavigate={navigate} contact={siteData.contact} />

      <main className="flex-1">
        <div key={currentPage} className="animate-page-enter">
          {currentPage === 'home' && (
            <HomePage
              siteData={siteData}
              onNavigate={navigate}
              onSelectService={setSelectedService}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />
          )}
          {currentPage === 'services' && (
            <ServicesPage
              services={siteData.services}
              contact={siteData.contact}
              onSelectService={setSelectedService}
            />
          )}
          {currentPage === 'gallery' && (
            <GalleryPage
              gallery={siteData.gallery}
              contact={siteData.contact}
              onOpenLightbox={(idx) => setLightboxIndex(idx)}
            />
          )}
          {currentPage === 'about' && (
            <AboutPage
              contact={siteData.contact}
              aboutBanner={aboutBanner}
              onNavigate={navigate}
            />
          )}
          {currentPage === 'contact' && (
            <ContactPage contact={siteData.contact} services={siteData.services} />
          )}
          {currentPage === 'privacy' && <PrivacyPolicyPage contact={siteData.contact} />}
          {currentPage === 'admin' && (
            <AdminDashboardPage siteData={siteData} onRefreshSiteData={fetchSiteData} />
          )}
        </div>
      </main>

      <Footer onNavigate={navigate} contact={siteData.contact} />
      <ScrollEnhancements />
      <FloatingWhatsApp contact={siteData.contact} />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        contact={siteData.contact}
      />

      {lightboxIndex !== null && (
        <LightboxModal
          items={siteData.gallery}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
          contact={siteData.contact}
        />
      )}
    </div>
  );
}
