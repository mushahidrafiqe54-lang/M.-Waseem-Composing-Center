import { useMemo, useState } from 'react';
import { CheckCircle2, Info, MessageCircle, Search, X } from 'lucide-react';
import { Reveal } from '../components/Reveal.tsx';
import { SafeImage } from '../components/SafeImage.tsx';
import { buildWhatsAppUrl } from '../utils/whatsapp.ts';
import type { ContactInfo, ServiceCategory, ServiceItem } from '../types.ts';

interface ServicesPageProps {
  services: ServiceItem[];
  contact: ContactInfo;
  onSelectService: (service: ServiceItem) => void;
}

const CATEGORIES: ('All' | ServiceCategory)[] = [
  'All',
  'Seeds Licence Files',
  'Pesticide Licence Files',
  'Union Council Files',
  'Printing Services',
  'Composing Services',
];

export function ServicesPage({ services, contact, onSelectService }: ServicesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ServiceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((srv) => {
      const matchesCat = selectedCategory === 'All' || srv.category === selectedCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        srv.name.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q) ||
        srv.shortDescription.toLowerCase().includes(q) ||
        srv.detailedDescription.toLowerCase().includes(q) ||
        srv.requiredDocuments.some((d) => d.toLowerCase().includes(q))
      );
    });
  }, [services, selectedCategory, searchQuery]);

  const groupedCategories = useMemo(() => {
    const groups: { category: ServiceCategory; items: ServiceItem[] }[] = [];
    const order: ServiceCategory[] = [
      'Seeds Licence Files',
      'Pesticide Licence Files',
      'Union Council Files',
      'Printing Services',
      'Composing Services',
    ];
    for (const cat of order) {
      const items = filteredServices.filter((s) => s.category === cat);
      if (items.length > 0) {
        groups.push({ category: cat, items });
      }
    }
    // Include any custom admin-created categories not in default order
    for (const srv of filteredServices) {
      if (!order.includes(srv.category)) {
        const existing = groups.find((g) => g.category === srv.category);
        if (existing) existing.items.push(srv);
        else groups.push({ category: srv.category, items: [srv] });
      }
    }
    return groups;
  }, [filteredServices]);

  return (
    <div className="py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="max-w-3xl animate-fade-up">
          <p className="text-xs font-semibold text-emerald-800">Complete Service Directory</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-emerald-950 mt-1 [text-wrap:balance]">
            Documentation, Licence Files, Printing & Composing Services
          </h1>
          <p className="mt-3 text-base text-emerald-950/75 leading-relaxed">
            Explore every service offered at {contact.businessName}. Click any card to view required
            documents information or send an inquiry on WhatsApp.
          </p>
        </div>

        {/* Search & Filter Toolbar */}
        <div
          className="mt-8 bg-white rounded-xl border border-emerald-950/10 p-4 sm:p-5 space-y-4 animate-fade-up"
          style={{ animationDelay: '70ms' }}
        >
          <div className="relative">
            <Search
              className="h-4.5 w-4.5 text-emerald-900/50 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services (e.g. Seeds, Birth Certificate, Urdu Typing, PDF Printing)..."
              aria-label="Search services"
              className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-emerald-950/15 bg-emerald-50/30 text-emerald-950 placeholder:text-emerald-950/45 focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-emerald-900/60 hover:text-emerald-950"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Service categories">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-emerald-800 text-white'
                      : 'bg-emerald-50 text-emerald-950/80 hover:bg-emerald-100 hover:text-emerald-950'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Notice */}
        <div className="mt-6 rounded-xl bg-emerald-950 text-emerald-50 px-5 py-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-emerald-300 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            <strong className="text-white">Transparent Guidance:</strong> We assist with document
            typing, composing, formatting, and file compilation. Contact{' '}
            <span className="font-semibold text-white">{contact.businessName}</span> directly on
            WhatsApp ({contact.whatsappDisplay}) or Mobile ({contact.mobileDisplay}) for current fee
            and processing details.
          </p>
        </div>

        {/* Services List by Category */}
        {groupedCategories.length === 0 ? (
          <div className="mt-10 bg-white rounded-xl border border-emerald-950/10 p-10 text-center">
            <p className="font-display text-lg font-semibold text-emerald-950">
              No matching services found
            </p>
            <p className="text-sm text-emerald-950/70 mt-1">
              Try clearing your search keyword or selecting “All” categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-emerald-800 text-white text-sm font-semibold hover:bg-emerald-900 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-10 space-y-14">
            {groupedCategories.map((group, gIdx) => (
              <section key={group.category} aria-labelledby={`cat-${gIdx}`}>
                <Reveal>
                  <div className="flex items-baseline justify-between border-b border-emerald-950/10 pb-3 mb-6">
                    <h2
                      id={`cat-${gIdx}`}
                      className="font-display text-xl sm:text-2xl font-bold text-emerald-950"
                    >
                      0{gIdx + 1}. {group.category}
                    </h2>
                    <span className="text-xs font-medium text-emerald-900/65 tabular-nums">
                      {group.items.length} {group.items.length === 1 ? 'service' : 'services'}
                    </span>
                  </div>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {group.items.map((srv, idx) => (
                    <Reveal key={srv.id} delayMs={(idx % 3) * 70}>
                      <article
                        className="group h-full bg-white rounded-xl border border-emerald-950/10 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                      >
                        <div className="aspect-[4/3] bg-emerald-950 overflow-hidden">
                          <SafeImage
                            src={srv.imageUrl}
                            alt={srv.name}
                            fallbackTitle={srv.name}
                            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="p-5 flex-1 flex flex-col">
                          <p className="text-xs text-emerald-800 font-medium">{srv.category}</p>
                          <h3 className="font-display text-lg font-bold text-emerald-950 mt-0.5">
                            {srv.name}
                          </h3>
                          <p className="text-sm text-emerald-950/75 mt-2 leading-relaxed">
                            {srv.detailedDescription}
                          </p>

                          <div className="mt-4 pt-4 border-t border-emerald-950/10">
                            <p className="text-xs font-semibold text-emerald-950 mb-2">
                              Required Documents:
                            </p>
                            <ul className="space-y-1.5">
                              {srv.requiredDocuments.slice(0, 3).map((doc, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2 text-xs text-emerald-950/80"
                                >
                                  <CheckCircle2
                                    className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{doc}</span>
                                </li>
                              ))}
                              {srv.requiredDocuments.length > 3 && (
                                <li className="text-xs text-emerald-800 font-medium pl-5">
                                  +{srv.requiredDocuments.length - 3} more document note(s)
                                </li>
                              )}
                            </ul>
                          </div>

                          <p className="mt-4 text-xs text-emerald-900/75 bg-emerald-50 rounded-lg px-3 py-2">
                            {srv.feeNote}
                          </p>

                          <div className="mt-4 pt-3 flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => onSelectService(srv)}
                              className="flex-1 px-3.5 py-2.5 rounded-lg border border-emerald-950/15 text-xs font-semibold text-emerald-950 hover:bg-emerald-50 active:scale-[0.98] transition-all"
                            >
                              Full Checklist
                            </button>
                            <a
                              href={buildWhatsAppUrl(
                                `Assalam-o-Alaikum, I want information about "${srv.name}" (${srv.category}).`,
                                contact.whatsappNumber
                              )}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 active:scale-[0.98] text-white text-xs font-semibold transition-all whitespace-nowrap"
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
