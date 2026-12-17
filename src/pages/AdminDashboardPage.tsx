import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  Edit3,
  Image as ImageIcon,
  Inbox,
  Layout,
  Lock,
  LogOut,
  MessageCircle,
  MessageSquareQuote,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react';
import { IMAGES, DEFAULT_FEE_NOTE } from '../data/defaultSiteData.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type {
  BannerContent,
  ContactInfo,
  CustomerInquiry,
  ServiceCategory,
  ServiceItem,
  SiteData,
} from '../types.ts';

interface AdminDashboardPageProps {
  siteData: SiteData;
  onRefreshSiteData: () => Promise<void>;
}

type AdminTab = 'services' | 'gallery' | 'inquiries' | 'contact' | 'banners' | 'testimonials';

const SERVICE_CATEGORIES: ServiceCategory[] = [
  'Seeds Licence Files',
  'Pesticide Licence Files',
  'Union Council Files',
  'Printing Services',
  'Composing Services',
];

const IMAGE_PRESETS = [
  { label: 'Composing Center Desk', url: IMAGES.hero },
  { label: 'Seeds Licence Files', url: IMAGES.seeds },
  { label: 'Pesticide Licence Files', url: IMAGES.pesticide },
  { label: 'Union Council Files', url: IMAGES.unionCouncil },
  { label: 'Printing & Scanning', url: IMAGES.printing },
  { label: 'Urdu & English Composing', url: IMAGES.composing },
  { label: 'Proprietor Portrait', url: IMAGES.ownerPortrait },
];

async function parseJsonSafely<T>(res: Response): Promise<T | null> {
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('application/json')) return null;
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export function AdminDashboardPage({ siteData, onRefreshSiteData }: AdminDashboardPageProps) {
  const [authStatus, setAuthStatus] = useState<{
    loading: boolean;
    configured: boolean;
    authenticated: boolean;
    backendUnavailable?: boolean;
  }>({ loading: true, configured: true, authenticated: false });

  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPasswordInput, setConfirmPasswordInput] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('services');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);
  const [errorNotice, setErrorNotice] = useState<string | null>(null);

  // Inquiries state
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>([]);
  const [loadingInquiries, setLoadingInquiries] = useState(false);

  // Service Form state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [srvName, setSrvName] = useState('');
  const [srvCategory, setSrvCategory] = useState<ServiceCategory>('Seeds Licence Files');
  const [srvShortDesc, setSrvShortDesc] = useState('');
  const [srvDetailDesc, setSrvDetailDesc] = useState('');
  const [srvDocsText, setSrvDocsText] = useState('');
  const [srvFeeNote, setSrvFeeNote] = useState(DEFAULT_FEE_NOTE);
  const [srvImageUrl, setSrvImageUrl] = useState<string>(IMAGES.seeds);
  const [srvFeatured, setSrvFeatured] = useState(false);

  // Gallery Form state
  const [galTitle, setGalTitle] = useState('');
  const [galUrduTitle, setGalUrduTitle] = useState('');
  const [galCategory, setGalCategory] = useState('Promotional Banner');
  const [galCaption, setGalCaption] = useState('');
  const [galImageUrl, setGalImageUrl] = useState('');
  const [galDataUrl, setGalDataUrl] = useState('');

  // Contact Form state
  const [contactForm, setContactForm] = useState<ContactInfo>(siteData.contact);

  // Banners Form state
  const [bannerForms, setBannerForms] = useState<BannerContent[]>(siteData.banners);

  // Testimonial Form state
  const [testClientName, setTestClientName] = useState('');
  const [testRole, setTestRole] = useState('');
  const [testLocation, setTestLocation] = useState('Liaquat Pur');
  const [testServiceUsed, setTestServiceUsed] = useState('');
  const [testQuote, setTestQuote] = useState('');

  useEffect(() => {
    setContactForm(siteData.contact);
    setBannerForms(siteData.banners);
  }, [siteData]);

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/status');
      const data = await parseJsonSafely<{ configured: boolean; authenticated: boolean }>(res);
      if (!res.ok || !data) {
        setAuthStatus({
          loading: false,
          configured: true,
          authenticated: false,
          backendUnavailable: true,
        });
        return;
      }
      setAuthStatus({
        loading: false,
        configured: data.configured,
        authenticated: data.authenticated,
        backendUnavailable: false,
      });
    } catch {
      setAuthStatus({
        loading: false,
        configured: true,
        authenticated: false,
        backendUnavailable: true,
      });
    }
  }, []);

  useEffect(() => {
    void checkAuth();
  }, [checkAuth]);

  const fetchInquiries = useCallback(async () => {
    setLoadingInquiries(true);
    try {
      const res = await fetch('/api/inquiries');
      const list = await parseJsonSafely<CustomerInquiry[]>(res);
      if (res.ok && Array.isArray(list)) {
        setInquiries(list);
      }
    } catch {
      // Ignore on offline/static hosts
    } finally {
      setLoadingInquiries(false);
    }
  }, []);

  useEffect(() => {
    if (authStatus.authenticated) {
      void fetchInquiries();
    }
  }, [authStatus.authenticated, fetchInquiries]);

  const showSuccess = (msg: string) => {
    setErrorNotice(null);
    setStatusNotice(msg);
  };

  const showError = (msg: string) => {
    setStatusNotice(null);
    setErrorNotice(msg);
  };

  const handleSetupPassword = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passwordInput.length < 6) {
      setAuthError('Passcode must be at least 6 characters.');
      return;
    }
    if (passwordInput !== confirmPasswordInput) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await parseJsonSafely<{ authenticated?: boolean; error?: string }>(res);
      if (!data) {
        setAuthError('Backend server is required for Admin Dashboard login and persistence.');
        return;
      }
      if (!res.ok) {
        setAuthError(data.error || 'Could not configure passcode.');
        return;
      }
      setPasswordInput('');
      setConfirmPasswordInput('');
      setAuthStatus({ loading: false, configured: true, authenticated: true });
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passwordInput) {
      setAuthError('Enter your admin password.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: passwordInput }),
      });
      const data = await parseJsonSafely<{ authenticated?: boolean; error?: string }>(res);
      if (!data) {
        setAuthError('Backend server is required for Admin Dashboard login and persistence.');
        return;
      }
      if (!res.ok) {
        setAuthError(data.error || 'Invalid password.');
        return;
      }
      setPasswordInput('');
      setAuthStatus({ loading: false, configured: true, authenticated: true });
    } catch {
      setAuthError('Network error signing in.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {
      // Clear local auth state even if network request fails
    }
    setAuthStatus((prev) => ({ ...prev, authenticated: false }));
  };

  // Service handlers
  const resetServiceForm = () => {
    setEditingServiceId(null);
    setSrvName('');
    setSrvCategory('Seeds Licence Files');
    setSrvShortDesc('');
    setSrvDetailDesc('');
    setSrvDocsText('');
    setSrvFeeNote(DEFAULT_FEE_NOTE);
    setSrvImageUrl(IMAGES.seeds);
    setSrvFeatured(false);
  };

  const startEditService = (srv: ServiceItem) => {
    setEditingServiceId(srv.id);
    setSrvName(srv.name);
    setSrvCategory(srv.category);
    setSrvShortDesc(srv.shortDescription);
    setSrvDetailDesc(srv.detailedDescription);
    setSrvDocsText(srv.requiredDocuments.join('\n'));
    setSrvFeeNote(srv.feeNote);
    setSrvImageUrl(srv.imageUrl);
    setSrvFeatured(srv.featured);
  };

  const handleSaveService = async (e: FormEvent) => {
    e.preventDefault();
    const payload = {
      name: srvName.trim(),
      category: srvCategory,
      shortDescription: srvShortDesc.trim(),
      detailedDescription: srvDetailDesc.trim() || srvShortDesc.trim(),
      requiredDocuments: srvDocsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      feeNote: srvFeeNote.trim() || DEFAULT_FEE_NOTE,
      imageUrl: srvImageUrl.trim() || IMAGES.hero,
      featured: srvFeatured,
    };

    const url = editingServiceId ? `/api/services/${editingServiceId}` : '/api/services';
    const method = editingServiceId ? 'PUT' : 'POST';
    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await parseJsonSafely<{ error?: string }>(res);
      if (!res.ok || !data) {
        showError(data?.error || 'Failed to save service.');
        return;
      }
      await onRefreshSiteData();
      showSuccess(editingServiceId ? 'Service updated.' : 'New service added.');
      resetServiceForm();
    } catch {
      showError('Network error saving service.');
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      const res = await fetch(`/api/services/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        showError('Could not delete service.');
        return;
      }
      await onRefreshSiteData();
      showSuccess('Service deleted.');
    } catch {
      showError('Network error deleting service.');
    }
  };

  // Gallery handlers
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4.5 * 1024 * 1024) {
      showError('Image file must be under 4.5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setGalDataUrl(reader.result);
        setGalImageUrl('');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddGallery = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: galTitle.trim(),
          urduTitle: galUrduTitle.trim(),
          category: galCategory.trim(),
          caption: galCaption.trim(),
          imageUrl: galImageUrl.trim(),
          imageDataUrl: galDataUrl,
        }),
      });
      const data = await parseJsonSafely<{ error?: string }>(res);
      if (!res.ok || !data) {
        showError(data?.error || 'Failed to add gallery banner.');
        return;
      }
      await onRefreshSiteData();
      setGalTitle('');
      setGalUrduTitle('');
      setGalCaption('');
      setGalImageUrl('');
      setGalDataUrl('');
      showSuccess('Gallery banner added.');
    } catch {
      showError('Network error adding gallery banner.');
    }
  };

  const handleDeleteGallery = async (id: string) => {
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        showError('Could not delete gallery banner.');
        return;
      }
      await onRefreshSiteData();
      showSuccess('Gallery item deleted.');
    } catch {
      showError('Network error deleting gallery banner.');
    }
  };

  // Inquiries handlers
  const handleUpdateInquiryStatus = async (id: string, status: CustomerInquiry['status']) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await fetchInquiries();
        showSuccess(`Inquiry marked as ${status}.`);
      }
    } catch {
      showError('Network error updating inquiry.');
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    try {
      const res = await fetch(`/api/inquiries/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await fetchInquiries();
        showSuccess('Inquiry deleted.');
      }
    } catch {
      showError('Network error deleting inquiry.');
    }
  };

  // Contact handler
  const handleSaveContact = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/contact', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      if (!res.ok) {
        showError('Failed to update contact information.');
        return;
      }
      await onRefreshSiteData();
      showSuccess('Contact information updated.');
    } catch {
      showError('Network error updating contact information.');
    }
  };

  // Banner handler
  const handleSaveBanner = async (banner: BannerContent) => {
    try {
      const res = await fetch(`/api/banners/${banner.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(banner),
      });
      if (!res.ok) {
        showError('Failed to update banner.');
        return;
      }
      await onRefreshSiteData();
      showSuccess(`Updated "${banner.title}".`);
    } catch {
      showError('Network error updating banner.');
    }
  };

  // Testimonials handler
  const handleAddTestimonial = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/testimonials', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: testClientName.trim(),
          role: testRole.trim(),
          location: testLocation.trim(),
          serviceUsed: testServiceUsed.trim(),
          quote: testQuote.trim(),
        }),
      });
      const data = await parseJsonSafely<{ error?: string }>(res);
      if (!res.ok || !data) {
        showError(data?.error || 'Failed to add testimonial.');
        return;
      }
      await onRefreshSiteData();
      setTestClientName('');
      setTestRole('');
      setTestServiceUsed('');
      setTestQuote('');
      showSuccess('Testimonial published.');
    } catch {
      showError('Network error publishing testimonial.');
    }
  };

  const handleDeleteTestimonial = async (id: string) => {
    try {
      const res = await fetch(`/api/testimonials/${id}`, { method: 'DELETE' });
      if (res.ok) {
        await onRefreshSiteData();
        showSuccess('Testimonial deleted.');
      }
    } catch {
      showError('Network error deleting testimonial.');
    }
  };

  if (authStatus.loading) {
    return (
      <div className="py-20 text-center text-sm text-emerald-950/70">
        Checking admin session...
      </div>
    );
  }

  if (!authStatus.authenticated) {
    return (
      <div className="py-14 px-4">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-emerald-950/10 p-6 sm:p-8 shadow-sm animate-fade-up">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-900 text-white mb-4">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>

          <h1 className="font-display text-2xl font-bold text-emerald-950">
            {authStatus.configured ? 'Owner Admin Sign In' : 'First-Time Admin Passcode Setup'}
          </h1>
          <p className="text-sm text-emerald-950/70 mt-1.5 leading-relaxed">
            {authStatus.configured
              ? 'Sign in with your server admin password to manage services, banners, testimonials, contact info, and inquiries.'
              : 'No admin password is configured on the server yet. Create a secure owner passcode (stored hashed on the server) to protect your Admin Dashboard.'}
          </p>

          {authStatus.backendUnavailable && (
            <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900">
              Admin authentication and persistent updates require the Node backend server (`server.ts`). In static-only hosting, all public pages and images continue working normally.
            </div>
          )}

          {authError && (
            <div role="alert" className="mt-4 rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs sm:text-sm text-red-900">
              {authError}
            </div>
          )}

          <form
            onSubmit={authStatus.configured ? handleLogin : handleSetupPassword}
            className="mt-5 space-y-4"
          >
            <div>
              <label htmlFor="admin-password" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                {authStatus.configured ? 'Admin Password' : 'Create Admin Passcode (min 6 chars)'}
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                autoComplete={authStatus.configured ? 'current-password' : 'new-password'}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            {!authStatus.configured && (
              <div>
                <label htmlFor="admin-password-confirm" className="block text-xs font-semibold text-emerald-950 mb-1.5">
                  Confirm Passcode
                </label>
                <input
                  id="admin-password-confirm"
                  type="password"
                  required
                  value={confirmPasswordInput}
                  onChange={(e) => setConfirmPasswordInput(e.target.value)}
                  autoComplete="new-password"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-white text-emerald-950 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={authSubmitting}
              className="w-full py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 disabled:opacity-60 text-white text-sm font-semibold transition-colors"
            >
              {authSubmitting
                ? 'Verifying...'
                : authStatus.configured
                ? 'Sign In to Dashboard'
                : 'Save Passcode & Open Dashboard'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Dashboard Top Bar */}
        <div className="bg-white rounded-xl border border-emerald-950/10 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-emerald-800">Owner Management Console</p>
            <h1 className="font-display text-2xl font-bold text-emerald-950">
              {siteData.contact.businessName} — Admin Dashboard
            </h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-emerald-950/15 text-xs sm:text-sm font-semibold text-emerald-950 hover:bg-emerald-50 transition-colors self-start sm:self-auto"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-1.5 bg-white p-1.5 rounded-xl border border-emerald-950/10" role="tablist">
          {[
            { id: 'services' as const, label: `Services (${siteData.services.length})`, icon: Plus },
            { id: 'gallery' as const, label: `Gallery (${siteData.gallery.length})`, icon: ImageIcon },
            { id: 'inquiries' as const, label: `Inquiries (${inquiries.length})`, icon: Inbox },
            { id: 'contact' as const, label: 'Contact Info', icon: Phone },
            { id: 'banners' as const, label: 'Banners', icon: Layout },
            { id: 'testimonials' as const, label: `Testimonials (${siteData.testimonials.length})`, icon: MessageSquareQuote },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-emerald-800 text-white'
                    : 'text-emerald-950/75 hover:bg-emerald-50 hover:text-emerald-950'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {statusNotice && (
          <div role="status" className="rounded-xl bg-emerald-50 border border-emerald-700/25 px-4 py-3 flex items-center gap-2.5 text-sm text-emerald-950">
            <CheckCircle2 className="h-4.5 w-4.5 text-emerald-700 shrink-0" aria-hidden="true" />
            <span>{statusNotice}</span>
          </div>
        )}

        {errorNotice && (
          <div role="alert" className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900">
            {errorNotice}
          </div>
        )}

        {/* TAB 1: SERVICES */}
        {activeTab === 'services' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleSaveService}
              className="lg:col-span-5 bg-white rounded-xl border border-emerald-950/10 p-5 sm:p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-emerald-950">
                  {editingServiceId ? 'Edit Service' : 'Add New Service'}
                </h2>
                {editingServiceId && (
                  <button
                    type="button"
                    onClick={resetServiceForm}
                    className="text-xs font-semibold text-emerald-800 hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Service Name</label>
                <input
                  type="text"
                  required
                  value={srvName}
                  onChange={(e) => setSrvName(e.target.value)}
                  placeholder="e.g. New Licence File"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Category</label>
                <select
                  value={srvCategory}
                  onChange={(e) => setSrvCategory(e.target.value as ServiceCategory)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                >
                  {SERVICE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Short Description</label>
                <textarea
                  required
                  rows={2}
                  value={srvShortDesc}
                  onChange={(e) => setSrvShortDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  value={srvDetailDesc}
                  onChange={(e) => setSrvDetailDesc(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">
                  Required Documents (one per line)
                </label>
                <textarea
                  rows={4}
                  value={srvDocsText}
                  onChange={(e) => setSrvDocsText(e.target.value)}
                  placeholder={'Copy of valid CNIC\nPassport-size photographs'}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Fee & Processing Note</label>
                <input
                  type="text"
                  value={srvFeeNote}
                  onChange={(e) => setSrvFeeNote(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Service Image Preset or URL</label>
                <select
                  value={IMAGE_PRESETS.some((p) => p.url === srvImageUrl) ? srvImageUrl : 'custom'}
                  onChange={(e) => {
                    if (e.target.value !== 'custom') setSrvImageUrl(e.target.value);
                  }}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 mb-2"
                >
                  {IMAGE_PRESETS.map((p) => (
                    <option key={p.url} value={p.url}>
                      {p.label}
                    </option>
                  ))}
                  <option value="custom">Custom Image URL</option>
                </select>
                <input
                  type="text"
                  value={srvImageUrl}
                  onChange={(e) => setSrvImageUrl(e.target.value)}
                  placeholder="/src/assets/images/..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <label className="flex items-center gap-2 text-sm text-emerald-950">
                <input
                  type="checkbox"
                  checked={srvFeatured}
                  onChange={(e) => setSrvFeatured(e.target.checked)}
                  className="h-4 w-4 accent-emerald-800"
                />
                <span>Feature on Homepage</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors"
              >
                {editingServiceId ? 'Update Service' : 'Add Service'}
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-xl border border-emerald-950/10 overflow-hidden">
              <div className="px-5 py-4 border-b border-emerald-950/10 flex items-center justify-between">
                <h2 className="font-display text-lg font-bold text-emerald-950">Existing Services</h2>
                <span className="text-xs text-emerald-950/65 tabular-nums">{siteData.services.length} total</span>
              </div>
              <div className="divide-y divide-emerald-950/10 max-h-[680px] overflow-y-auto">
                {siteData.services.map((srv) => (
                  <div key={srv.id} className="p-4 flex items-center justify-between gap-4 hover:bg-emerald-50/40">
                    <div className="min-w-0">
                      <p className="text-xs text-emerald-800 font-medium">{srv.category}</p>
                      <p className="font-display text-sm font-bold text-emerald-950 truncate">{srv.name}</p>
                      <p className="text-xs text-emerald-950/70 truncate mt-0.5">{srv.shortDescription}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditService(srv)}
                        className="p-2 rounded-lg border border-emerald-950/15 text-emerald-900 hover:bg-emerald-50"
                        aria-label={`Edit ${srv.name}`}
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleDeleteService(srv.id)}
                        className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                        aria-label={`Delete ${srv.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: GALLERY */}
        {activeTab === 'gallery' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-5 bg-white rounded-xl border border-emerald-950/10 p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-emerald-950">Upload Promotional Banner</h2>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Banner Title</label>
                <input
                  type="text"
                  required
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="e.g. Eid Greeting Banner"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Urdu Title (Optional)</label>
                <input
                  type="text"
                  dir="rtl"
                  value={galUrduTitle}
                  onChange={(e) => setGalUrduTitle(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Category</label>
                <input
                  type="text"
                  required
                  value={galCategory}
                  onChange={(e) => setGalCategory(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Caption</label>
                <textarea
                  rows={2}
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">
                  Upload Image File (PNG / JPG / WEBP, max 4.5MB)
                </label>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleFileUpload}
                  className="w-full text-xs text-emerald-950 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-900 file:font-semibold hover:file:bg-emerald-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">
                  Or Image URL
                </label>
                <input
                  type="text"
                  value={galImageUrl}
                  onChange={(e) => {
                    setGalImageUrl(e.target.value);
                    setGalDataUrl('');
                  }}
                  placeholder="https://... or /src/assets/images/..."
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15 focus:outline-none focus:ring-2 focus:ring-emerald-700"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors"
              >
                Add to Gallery
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-xl border border-emerald-950/10 p-5">
              <h2 className="font-display text-lg font-bold text-emerald-950 mb-4">Manage Gallery Banners</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siteData.gallery.map((item) => (
                  <div key={item.id} className="rounded-xl border border-emerald-950/10 overflow-hidden flex flex-col">
                    <div className="aspect-[4/3] bg-emerald-950">
                      <SafeImage src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-3 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-xs text-emerald-800 font-medium truncate">{item.category}</p>
                        <p className="text-sm font-bold text-emerald-950 truncate">{item.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleDeleteGallery(item.id)}
                        className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 shrink-0"
                        aria-label={`Delete ${item.title}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: INQUIRIES */}
        {activeTab === 'inquiries' && (
          <div className="bg-white rounded-xl border border-emerald-950/10 overflow-hidden">
            <div className="px-5 py-4 border-b border-emerald-950/10 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-emerald-950">Customer Inquiries</h2>
              <span className="text-xs text-emerald-950/65 tabular-nums">{inquiries.length} inquiries</span>
            </div>

            {loadingInquiries ? (
              <p className="p-8 text-center text-sm text-emerald-950/70">Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
              <p className="p-10 text-center text-sm text-emerald-950/70">
                No customer inquiries yet. Messages submitted from the Contact page will appear here.
              </p>
            ) : (
              <div className="divide-y divide-emerald-950/10">
                {inquiries.map((inq) => (
                  <div key={inq.id} className="p-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-900/70">
                        <span className="font-bold text-sm text-emerald-950">{inq.name}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{inq.phone}</span>
                        {inq.email && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{inq.email}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-emerald-800">{inq.status.toUpperCase()}</span>
                      </div>
                      <p className="text-xs font-medium text-emerald-800">Service: {inq.service}</p>
                      <p className="text-sm text-emerald-950/85 leading-relaxed">{inq.message}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <select
                        value={inq.status}
                        onChange={(e) =>
                          void handleUpdateInquiryStatus(inq.id, e.target.value as CustomerInquiry['status'])
                        }
                        aria-label={`Status for ${inq.name}`}
                        className="px-2.5 py-1.5 text-xs rounded-lg border border-emerald-950/15 bg-white"
                      >
                        <option value="new">New</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="resolved">Resolved</option>
                      </select>

                      <a
                        href={buildWhatsAppUrl(
                          `Assalam-o-Alaikum ${inq.name}, regarding your inquiry about ${inq.service} at M. Waseem Composing Center...`,
                          inq.phone
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-800 text-white text-xs font-semibold hover:bg-emerald-900"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reply</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => void handleDeleteInquiry(inq.id)}
                        className="p-1.5 rounded-lg border border-red-200 text-red-700 hover:bg-red-50"
                        aria-label={`Delete inquiry from ${inq.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: CONTACT INFO */}
        {activeTab === 'contact' && (
          <form
            onSubmit={handleSaveContact}
            className="bg-white rounded-xl border border-emerald-950/10 p-6 max-w-2xl space-y-4"
          >
            <h2 className="font-display text-lg font-bold text-emerald-950">Update Business Contact Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Business Name</label>
                <input
                  type="text"
                  value={contactForm.businessName}
                  onChange={(e) => setContactForm({ ...contactForm, businessName: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Address</label>
                <input
                  type="text"
                  value={contactForm.address}
                  onChange={(e) => setContactForm({ ...contactForm, address: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">WhatsApp Display</label>
                <input
                  type="text"
                  value={contactForm.whatsappDisplay}
                  onChange={(e) => setContactForm({ ...contactForm, whatsappDisplay: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">WhatsApp International Digits</label>
                <input
                  type="text"
                  value={contactForm.whatsappNumber}
                  onChange={(e) => setContactForm({ ...contactForm, whatsappNumber: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Mobile Display</label>
                <input
                  type="text"
                  value={contactForm.mobileDisplay}
                  onChange={(e) => setContactForm({ ...contactForm, mobileDisplay: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Email</label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-emerald-950 mb-1">Office Hours</label>
              <input
                type="text"
                value={contactForm.officeHours}
                onChange={(e) => setContactForm({ ...contactForm, officeHours: e.target.value })}
                className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-emerald-950 mb-1">Facebook Page URL</label>
              <input
                type="url"
                value={contactForm.facebookUrl || ''}
                onChange={(e) => setContactForm({ ...contactForm, facebookUrl: e.target.value })}
                placeholder="https://www.facebook.com/..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors"
            >
              Save Contact Details
            </button>
          </form>
        )}

        {/* TAB 5: BANNERS */}
        {activeTab === 'banners' && (
          <div className="space-y-4">
            {bannerForms.map((banner, idx) => (
              <div key={banner.id} className="bg-white rounded-xl border border-emerald-950/10 p-5 space-y-3">
                <p className="text-xs font-semibold text-emerald-800">Banner Slot: {banner.key}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-emerald-950 mb-1">Heading</label>
                    <input
                      type="text"
                      value={banner.title}
                      onChange={(e) => {
                        const copy = [...bannerForms];
                        copy[idx] = { ...banner, title: e.target.value };
                        setBannerForms(copy);
                      }}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-emerald-950 mb-1">CTA Button Label</label>
                    <input
                      type="text"
                      value={banner.ctaLabel}
                      onChange={(e) => {
                        const copy = [...bannerForms];
                        copy[idx] = { ...banner, ctaLabel: e.target.value };
                        setBannerForms(copy);
                      }}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-emerald-950 mb-1">Subtitle / Description</label>
                  <textarea
                    rows={2}
                    value={banner.subtitle}
                    onChange={(e) => {
                      const copy = [...bannerForms];
                      copy[idx] = { ...banner, subtitle: e.target.value };
                      setBannerForms(copy);
                    }}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => void handleSaveBanner(banner)}
                  className="px-4 py-2 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold transition-colors"
                >
                  Save Banner Changes
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: TESTIMONIALS */}
        {activeTab === 'testimonials' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <form
              onSubmit={handleAddTestimonial}
              className="lg:col-span-5 bg-white rounded-xl border border-emerald-950/10 p-5 sm:p-6 space-y-4"
            >
              <h2 className="font-display text-lg font-bold text-emerald-950">Add Client Testimonial</h2>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Client Name</label>
                <input
                  type="text"
                  required
                  value={testClientName}
                  onChange={(e) => setTestClientName(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-emerald-950 mb-1">Role</label>
                  <input
                    type="text"
                    value={testRole}
                    onChange={(e) => setTestRole(e.target.value)}
                    placeholder="Dealer / Student"
                    className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-emerald-950 mb-1">Location</label>
                  <input
                    type="text"
                    value={testLocation}
                    onChange={(e) => setTestLocation(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Service Used</label>
                <input
                  type="text"
                  value={testServiceUsed}
                  onChange={(e) => setTestServiceUsed(e.target.value)}
                  placeholder="e.g. Seeds Licence Renewal"
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-emerald-950 mb-1">Quote</label>
                <textarea
                  required
                  rows={3}
                  value={testQuote}
                  onChange={(e) => setTestQuote(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-emerald-950/15"
                />
              </div>
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-semibold transition-colors"
              >
                Publish Testimonial
              </button>
            </form>

            <div className="lg:col-span-7 bg-white rounded-xl border border-emerald-950/10 divide-y divide-emerald-950/10">
              {siteData.testimonials.map((t) => (
                <div key={t.id} className="p-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-display text-sm font-bold text-emerald-950">
                      {t.clientName} · <span className="font-normal text-emerald-800">{t.serviceUsed}</span>
                    </p>
                    <p className="text-xs text-emerald-950/65">{t.role} · {t.location}</p>
                    <p className="text-sm text-emerald-950/80 mt-2">“{t.quote}”</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleDeleteTestimonial(t.id)}
                    className="p-2 rounded-lg border border-red-200 text-red-700 hover:bg-red-50 shrink-0"
                    aria-label={`Delete testimonial by ${t.clientName}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
