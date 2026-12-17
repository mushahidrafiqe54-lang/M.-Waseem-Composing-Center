import type { SiteData } from '../types.ts';

export const IMAGES = {
  hero: '/src/assets/images/hero_composing_center_1797508322701.jpg',
  seeds: '/src/assets/images/banner_seeds_licence_1797508322301.jpg',
  pesticide: '/src/assets/images/banner_pesticide_licence_1797508323809.jpg',
  unionCouncil: '/src/assets/images/banner_union_council_1797508324129.jpg',
  printing: '/src/assets/images/banner_printing_documents_1797508324788.jpg',
  composing: '/src/assets/images/banner_composing_typing_1797508324774.jpg',
  ownerPortrait: '/src/assets/images/promo_banner_custom.jpg',
} as const;

export const DEFAULT_FEE_NOTE =
  'Contact M. Waseem Composing Center directly for current fee and processing details.';

export const DEFAULT_SITE_DATA: SiteData = {
  contact: {
    businessName: 'M. Waseem Composing Center',
    tagline: 'Your Trusted Digital Composing & Documentation Center',
    address: 'Kachehry Road, Liaquat Pur',
    whatsappDisplay: '0317-3041317',
    whatsappNumber: '923173041317',
    mobileDisplay: '0304-7799565',
    mobileHref: '+923047799565',
    email: 'BhattiiqP17a@gmail.com',
    facebookUrl: 'https://www.facebook.com/mohammad.waseem.bhatti.2025/',
    officeHours: 'Monday – Saturday · 9:00 AM – 8:00 PM',
  },
  banners: [
    {
      id: 'hero-main',
      key: 'hero',
      title: 'Your Trusted Digital Composing & Documentation Center',
      subtitle:
        'Accurate Urdu and English composing, high-speed printing, Union Council documentation, and organized Seeds & Pesticide licence files prepared with care at Kachehry Road, Liaquat Pur.',
      ctaLabel: 'Explore Services',
      imageUrl: IMAGES.hero,
    },
    {
      id: 'services-notice',
      key: 'services_notice',
      title: 'Organized Documentation & Bilingual Precision',
      subtitle:
        'Every file is compiled clearly according to standard paperwork checklists so your visit stays straightforward. Contact us directly for fee and processing information.',
      ctaLabel: 'Inquire on WhatsApp',
      imageUrl: IMAGES.composing,
    },
    {
      id: 'about-highlight',
      key: 'about_highlight',
      title: 'Serving Liaquat Pur From Kachehry Road',
      subtitle:
        'Supporting local farmers, agricultural dealers, students, advocates, and families with clean formatting, dependable printing, and respectful service.',
      ctaLabel: 'Visit Our Desk',
      imageUrl: IMAGES.unionCouncil,
    },
  ],
  services: [
    // 1. Seeds Licence Files
    {
      id: 'seeds-new-licence',
      name: 'New Licence File',
      category: 'Seeds Licence Files',
      shortDescription:
        'Complete file typing, affidavit formatting, and organized checklist compilation for new seed dealership applications.',
      detailedDescription:
        'We prepare well-structured New Seeds Licence documentation files including typed application forms, shop particulars, undertaking drafts, and neatly indexed folders ready for submission by the applicant.',
      requiredDocuments: [
        'Copy of valid CNIC of applicant',
        'Passport-size photographs',
        'Shop ownership deed or tenancy agreement',
        'Business / Seed store name and complete address details',
        'Qualification / relevant experience particulars (if applicable)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.seeds,
      featured: true,
    },
    {
      id: 'seeds-licence-renewal',
      name: 'Licence Renewal',
      category: 'Seeds Licence Files',
      shortDescription:
        'Renewal application composing, previous licence file indexing, and clean document assembly for seed dealers.',
      detailedDescription:
        'Structured preparation of Seeds Licence renewal paperwork, ensuring all existing licence particulars, updated store records, and supporting copies are properly arranged and legible.',
      requiredDocuments: [
        'Copy of existing / expiring Seeds Licence',
        'Copy of valid CNIC of licence holder',
        'Recent passport-size photographs',
        'Updated shop tenancy or ownership proof',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.seeds,
      featured: false,
    },
    {
      id: 'seeds-address-change',
      name: 'Address Change',
      category: 'Seeds Licence Files',
      shortDescription:
        'Formal application drafting and supporting file compilation for updating a seed business premises address.',
      detailedDescription:
        'We compose the formal request letter and compile the updated premises documents required when relocating a seed shop or warehouse to a new address.',
      requiredDocuments: [
        'Copy of current Seeds Licence',
        'Copy of valid CNIC',
        'New shop ownership document or rent agreement',
        'Exact previous and new shop addresses',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.seeds,
      featured: false,
    },
    {
      id: 'seeds-name-change',
      name: 'Name Change',
      category: 'Seeds Licence Files',
      shortDescription:
        'Application composing and documentation arrangement for updating business or firm name on an existing seeds licence.',
      detailedDescription:
        'Clean bilingual drafting of formal name-change requests, undertaking statements, and supporting identification records for existing seed licence holders.',
      requiredDocuments: [
        'Copy of existing Seeds Licence',
        'Copy of valid CNIC',
        'Written request / undertaking details for proposed business name',
        'Supporting shop registration or partnership record (if applicable)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.seeds,
      featured: false,
    },

    // 2. Pesticide Licence Files
    {
      id: 'pesticide-new-licence',
      name: 'New Licence',
      category: 'Pesticide Licence Files',
      shortDescription:
        'Structured file preparation, application composing, and checklist compilation for new pesticide dealer files.',
      detailedDescription:
        'We organize and compose complete New Pesticide Licence files with clean typography, neatly labeled tabs, application drafts, and supporting copies for agricultural dealers.',
      requiredDocuments: [
        'Copy of valid CNIC of applicant',
        'Passport-size photographs',
        'Shop ownership record or valid rent agreement',
        'Training / qualification certificate copies (as applicable)',
        'Proposed store name and complete Kachehry / market location',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.pesticide,
      featured: true,
    },
    {
      id: 'pesticide-licence-renewal',
      name: 'Licence Renewal',
      category: 'Pesticide Licence Files',
      shortDescription:
        'Timely renewal application typing and supporting record compilation for existing pesticide licence holders.',
      detailedDescription:
        'Complete composing and arrangement of Pesticide Licence renewal files, including typed renewal forms, existing licence copies, and updated dealer particulars.',
      requiredDocuments: [
        'Copy of existing Pesticide Licence',
        'Copy of valid CNIC',
        'Recent passport-size photographs',
        'Updated shop tenancy or ownership proof',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.pesticide,
      featured: false,
    },
    {
      id: 'pesticide-address-change',
      name: 'Address Change',
      category: 'Pesticide Licence Files',
      shortDescription:
        'Formal relocation request composing and updated premises file preparation for pesticide dealerships.',
      detailedDescription:
        'Accurate typing and compilation of address-change documentation when moving a pesticide store or storage facility, including updated shop records.',
      requiredDocuments: [
        'Copy of current Pesticide Licence',
        'Copy of valid CNIC',
        'New premises rent deed or ownership document',
        'Previous and updated shop address details',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.pesticide,
      featured: false,
    },
    {
      id: 'pesticide-name-change',
      name: 'Name Change',
      category: 'Pesticide Licence Files',
      shortDescription:
        'Clear application drafting and file assembly for changing the registered firm or shop title on a pesticide licence.',
      detailedDescription:
        'We compose formal name-change requests and organize required affidavits and identification records cleanly so your documentation is easy to review.',
      requiredDocuments: [
        'Copy of existing Pesticide Licence',
        'Copy of valid CNIC',
        'Details of existing and new business / firm title',
        'Supporting undertaking or partnership deed (if applicable)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.pesticide,
      featured: false,
    },

    // 3. Union Council Files
    {
      id: 'uc-birth-certificate',
      name: 'Birth Certificate',
      category: 'Union Council Files',
      shortDescription:
        'Application composing and organized file preparation for Union Council birth registration documentation.',
      detailedDescription:
        'We prepare clean Union Council Birth Certificate application files with accurate parent particulars, hospital or midwifery slip indexing, and supporting CNIC copies.',
      requiredDocuments: [
        'Copies of parents’ valid CNICs',
        'Hospital / BHU birth slip or vaccination card copy (if available)',
        'Applicant / guardian contact details and Union Council name',
        'Marriage certificate / Nikahnama copy (if requested)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.unionCouncil,
      featured: true,
    },
    {
      id: 'uc-death-certificate',
      name: 'Death Certificate',
      category: 'Union Council Files',
      shortDescription:
        'Respectful, accurate file typing and document assembly for Union Council death registration records.',
      detailedDescription:
        'Complete preparation of Union Council Death Certificate application files, carefully verifying names, dates, and family CNIC records for clear presentation.',
      requiredDocuments: [
        'Copy of deceased person’s CNIC (or NADRA record)',
        'Copy of applicant / family member’s valid CNIC',
        'Hospital death summary or graveyard / local verification slip (if available)',
        'Date and place of death particulars',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.unionCouncil,
      featured: false,
    },
    {
      id: 'uc-other-documentation',
      name: 'Other Union Council Documentation',
      category: 'Union Council Files',
      shortDescription:
        'Typing and compilation of general Union Council applications, correction requests, and local family record files.',
      detailedDescription:
        'Bilingual Urdu and English application drafting and file assembly for miscellaneous Union Council paperwork, including record corrections, attestations, and residence/character applications.',
      requiredDocuments: [
        'Copy of applicant’s valid CNIC',
        'Relevant existing certificate or reference slip (for corrections/updates)',
        'Supporting witness or family CNIC copies (as applicable)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.unionCouncil,
      featured: false,
    },

    // 4. Printing Services
    {
      id: 'print-pdf',
      name: 'PDF Printing',
      category: 'Printing Services',
      shortDescription:
        'Crisp single-sided and double-sided laser printing for PDFs, forms, e-books, and official dossiers.',
      detailedDescription:
        'High-clarity black & white and color PDF printing on clean A4 and Legal paper stocks, with careful page scaling and optional binding or stapling.',
      requiredDocuments: [
        'PDF file via USB drive, email, or WhatsApp',
        'Preferred paper size (A4 / Legal) and single or double-sided layout',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.printing,
      featured: true,
    },
    {
      id: 'print-slides',
      name: 'Slides Printing',
      category: 'Printing Services',
      shortDescription:
        'Clean multi-slide handouts and full-page presentation slide printing for students, teachers, and offices.',
      detailedDescription:
        'Sharp printing for PowerPoint, Google Slides, and lecture PDFs—available in 1, 2, 4, or 6 slides per page layouts with crisp margins and clear readability.',
      requiredDocuments: [
        'PPTX or PDF presentation file via USB, email, or WhatsApp',
        'Preferred slides-per-page layout (full page or handout grid)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.printing,
      featured: false,
    },
    {
      id: 'print-whatsapp',
      name: 'WhatsApp Document Printing',
      category: 'Printing Services',
      shortDescription:
        'Direct, fast printing of documents, photos, CNIC scans, and forms sent straight to our WhatsApp desk.',
      detailedDescription:
        'Simply forward your document, image, or PDF to our WhatsApp number (0317-3041317). We straighten, crop, and adjust contrast when needed before printing cleanly.',
      requiredDocuments: [
        'Document or photo sent directly to WhatsApp 0317-3041317',
        'Number of copies and paper preference',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.printing,
      featured: false,
    },
    {
      id: 'print-scanning',
      name: 'Document Scanning',
      category: 'Printing Services',
      shortDescription:
        'High-resolution PDF and JPEG scanning of certificates, legal papers, CNICs, and archival records.',
      detailedDescription:
        'Clean flatbed and sheet-fed scanning converted into crisp, properly oriented PDF or image files delivered back via WhatsApp, email, or USB drive.',
      requiredDocuments: [
        'Original physical documents to be scanned',
        'Preferred output format (multi-page PDF or JPEG) and delivery method',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.printing,
      featured: false,
    },

    // 5. Composing Services
    {
      id: 'comp-urdu-typing',
      name: 'Urdu Typing',
      category: 'Composing Services',
      shortDescription:
        'Accurate InPage & Unicode Urdu typing with traditional Nastaliq aesthetics for official and personal letters.',
      detailedDescription:
        'Expert Urdu composing in clean Nastaliq typography for court applications, affidavits, agreements, notices, and formal correspondence with zero spelling errors.',
      requiredDocuments: [
        'Handwritten draft, voice note, or sample points of your text',
        'Names, CNIC numbers, and dates to include accurately',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.composing,
      featured: true,
    },
    {
      id: 'comp-english-typing',
      name: 'English Typing',
      category: 'Composing Services',
      shortDescription:
        'Fast, clean English word processing for official letters, CVs, contracts, and academic assignments.',
      detailedDescription:
        'Professional English typing with careful grammar review, consistent margins, structured headings, and print-ready or editable DOCX/PDF output.',
      requiredDocuments: [
        'Draft notes, printed reference, or dictated instructions',
        'Recipient title and any specific format guidelines',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.composing,
      featured: false,
    },
    {
      id: 'comp-bilingual',
      name: 'Urdu & English Composing',
      category: 'Composing Services',
      shortDescription:
        'Combined bilingual Urdu and English layout for dual-language forms, agreements, and official filings.',
      detailedDescription:
        'Seamless side-by-side or section-by-section Urdu and English document composing with balanced alignment, proper RTL/LTR punctuation, and clean typography.',
      requiredDocuments: [
        'Source drafts or particulars in Urdu and/or English',
        'Paper size preference (A4, Legal, or Stamp Paper layout)',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.composing,
      featured: false,
    },
    {
      id: 'comp-application-writing',
      name: 'Application Writing',
      category: 'Composing Services',
      shortDescription:
        'Respectful, clear drafting of formal Urdu and English applications for departments, schools, and courts.',
      detailedDescription:
        'We draft clear, well-reasoned formal applications addressed to local offices, Union Councils, agricultural departments, banks, and educational institutions.',
      requiredDocuments: [
        'Applicant name, CNIC, address, and contact number',
        'Department / officer title and purpose of the application',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.composing,
      featured: false,
    },
    {
      id: 'comp-formatting',
      name: 'Professional Document Formatting',
      category: 'Composing Services',
      shortDescription:
        'Clean layout structuring, table alignment, numbering, and print-ready polish for existing documents.',
      detailedDescription:
        'Transform messy drafts or raw Word/PDF files into cohesive, professionally formatted documents with consistent fonts, margins, headers, tables, and page numbers.',
      requiredDocuments: [
        'Existing digital file (DOCX/PDF) or printed pages',
        'Any institutional formatting or margin instructions',
      ],
      feeNote: DEFAULT_FEE_NOTE,
      imageUrl: IMAGES.composing,
      featured: false,
    },
  ],
  gallery: [
    {
      id: 'gal-composing-center',
      title: 'Composing Center Banner',
      urduTitle: 'ایم وسیم کمپوزنگ سنٹر',
      category: 'Center Showcase',
      caption:
        'M. Waseem Composing Center — Kachehry Road, Liaquat Pur. Complete digital composing, bilingual typing, and file preparation.',
      imageUrl: IMAGES.hero,
      bannerVariant: 'composing-center',
      createdAt: '2026-01-10T09:00:00.000Z',
    },
    {
      id: 'gal-seeds-banner',
      title: 'Seeds Licence Banner',
      urduTitle: 'بیج لائسنس فائل کی تیاری',
      category: 'Agricultural Licences',
      caption:
        'Complete Seeds Licence file preparation for New Licence, Renewal, Address Change, and Name Change.',
      imageUrl: IMAGES.seeds,
      bannerVariant: 'seeds',
      createdAt: '2026-01-11T09:00:00.000Z',
    },
    {
      id: 'gal-pesticide-banner',
      title: 'Pesticide Licence Banner',
      urduTitle: 'پیسٹی سائیڈ لائسنس فائلز',
      category: 'Agricultural Licences',
      caption:
        'Organized Pesticide Licence documentation files compiled for New Licence, Renewal, Address Change, and Name Change.',
      imageUrl: IMAGES.pesticide,
      bannerVariant: 'pesticide',
      createdAt: '2026-01-12T09:00:00.000Z',
    },
    {
      id: 'gal-union-council-banner',
      title: 'Union Council Files Banner',
      urduTitle: 'یونین کونسل سرٹیفکیٹ فائلز',
      category: 'Civic Documentation',
      caption:
        'Birth Certificate, Death Certificate, and Union Council documentation drafting and file assembly.',
      imageUrl: IMAGES.unionCouncil,
      bannerVariant: 'union-council',
      createdAt: '2026-01-13T09:00:00.000Z',
    },
    {
      id: 'gal-printing-banner',
      title: 'Printing Documents Banner',
      urduTitle: 'پرنٹنگ اور سکیننگ سروسز',
      category: 'Printing & Scanning',
      caption:
        'Crisp PDF Printing, Slides Printing, WhatsApp Document Printing, and High-Resolution Document Scanning.',
      imageUrl: IMAGES.printing,
      bannerVariant: 'printing',
      createdAt: '2026-01-14T09:00:00.000Z',
    },
    {
      id: 'gal-services-banner',
      title: 'Services Banner',
      urduTitle: 'ہماری مکمل سروسز',
      category: 'Center Showcase',
      caption:
        'All-in-one overview of Seeds & Pesticide Licences, Union Council Files, Printing, and Urdu/English Composing Services.',
      imageUrl: IMAGES.composing,
      bannerVariant: 'services',
      createdAt: '2026-01-15T09:00:00.000Z',
    },
    {
      id: 'gal-dua-banner',
      title: 'Dua Banner',
      urduTitle: 'ربِّ یسّر ولا تعسّر وتَمِّم بالخیر',
      category: 'Greeting & Blessing',
      caption:
        'Traditional blessing banner shared with clients and visitors at M. Waseem Composing Center, Liaquat Pur.',
      imageUrl: IMAGES.hero,
      bannerVariant: 'dua',
      createdAt: '2026-01-16T09:00:00.000Z',
    },
    {
      id: 'gal-thank-you-banner',
      title: 'Thank You Banner',
      urduTitle: 'تشریف آوری کا شکریہ',
      category: 'Greeting & Appreciation',
      caption:
        'Thank You for trusting M. Waseem Composing Center, Kachehry Road, Liaquat Pur.',
      imageUrl: IMAGES.composing,
      bannerVariant: 'thank-you',
      createdAt: '2026-01-17T09:00:00.000Z',
    },
    {
      id: 'gal-owner-portrait',
      title: 'M. Waseem – Proprietor & Lead Composer',
      urduTitle: 'محمد وسیم بھٹی',
      category: 'Center Showcase',
      caption:
        'Serving clients at Kachehry Road, Liaquat Pur with dedicated care for documentation, Urdu/English typing, and printing.',
      imageUrl: IMAGES.ownerPortrait,
      createdAt: '2026-01-18T09:00:00.000Z',
    },
  ],
  testimonials: [
    {
      id: 'test-1',
      clientName: 'Haji Muhammad Tariq',
      role: 'Agricultural Inputs Dealer',
      location: 'Liaquat Pur',
      serviceUsed: 'Pesticide Licence Renewal',
      quote:
        'Before visiting M. Waseem Composing Center, I used to spend days figuring out which copies were missing. They arranged my entire renewal file neatly in one visit with zero typing mistakes.',
    },
    {
      id: 'test-2',
      clientName: 'Chaudhary Imran Khalid',
      role: 'Seed Distributor',
      location: 'Khan Bela Road, Liaquat Pur',
      serviceUsed: 'Seeds New Licence File',
      quote:
        'Every page of my new seeds licence file was cleanly formatted, clearly indexed, and ready on time. Their familiarity with local documentation requirements saved me multiple trips.',
    },
    {
      id: 'test-3',
      clientName: 'Sanaullah Bhatti',
      role: 'University Student',
      location: 'Liaquat Pur',
      serviceUsed: 'WhatsApp Document & Slides Printing',
      quote:
        'I sent my 90-page thesis PDF and lecture slides over WhatsApp on my way to Kachehry Road, and everything was printed cleanly and stapled by the time I arrived.',
    },
    {
      id: 'test-4',
      clientName: 'Muhammad Ashraf',
      role: 'Local Resident',
      location: 'Chak Abbas, Liaquat Pur',
      serviceUsed: 'Union Council Birth Certificate File',
      quote:
        'They drafted the Urdu application respectfully and checked every family CNIC spelling carefully before printing our Union Council birth registration file.',
    },
  ],
};
