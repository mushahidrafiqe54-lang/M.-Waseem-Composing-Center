import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import { DEFAULT_SITE_DATA } from './src/data/defaultSiteData.ts';
import type {
  BannerContent,
  ContactInfo,
  CustomerInquiry,
  GalleryItem,
  ServiceItem,
  SiteData,
  TestimonialItem,
} from './src/types.ts';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(process.cwd(), 'data');
const UPLOADS_DIR = path.join(DATA_DIR, 'uploads');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const ADMIN_AUTH_PATH = path.join(DATA_DIR, 'admin.json');

interface StoreFile extends SiteData {
  inquiries: CustomerInquiry[];
}

interface AdminAuthFile {
  passwordHash?: string;
  passwordSalt?: string;
  sessionSecret: string;
}

function ensureDirectories() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function readStore(): StoreFile {
  ensureDirectories();
  if (!fs.existsSync(STORE_PATH)) {
    const initial: StoreFile = {
      ...DEFAULT_SITE_DATA,
      inquiries: [],
    };
    fs.writeFileSync(STORE_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const raw = fs.readFileSync(STORE_PATH, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreFile>;
    return {
      services: Array.isArray(parsed.services) ? parsed.services : DEFAULT_SITE_DATA.services,
      gallery: Array.isArray(parsed.gallery) ? parsed.gallery : DEFAULT_SITE_DATA.gallery,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : DEFAULT_SITE_DATA.testimonials,
      banners: Array.isArray(parsed.banners) ? parsed.banners : DEFAULT_SITE_DATA.banners,
      contact: parsed.contact
        ? { ...DEFAULT_SITE_DATA.contact, ...parsed.contact }
        : DEFAULT_SITE_DATA.contact,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return {
      ...DEFAULT_SITE_DATA,
      inquiries: [],
    };
  }
}

function writeStore(store: StoreFile) {
  ensureDirectories();
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), 'utf8');
}

function readAdminAuth(): AdminAuthFile {
  ensureDirectories();
  if (!fs.existsSync(ADMIN_AUTH_PATH)) {
    const initial: AdminAuthFile = {
      sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    };
    fs.writeFileSync(ADMIN_AUTH_PATH, JSON.stringify(initial, null, 2), 'utf8');
    return initial;
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(ADMIN_AUTH_PATH, 'utf8')) as AdminAuthFile;
    if (!parsed.sessionSecret) {
      parsed.sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
      fs.writeFileSync(ADMIN_AUTH_PATH, JSON.stringify(parsed, null, 2), 'utf8');
    }
    return parsed;
  } catch {
    const fallback: AdminAuthFile = {
      sessionSecret: process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex'),
    };
    fs.writeFileSync(ADMIN_AUTH_PATH, JSON.stringify(fallback, null, 2), 'utf8');
    return fallback;
  }
}

function writeAdminAuth(authData: AdminAuthFile) {
  ensureDirectories();
  fs.writeFileSync(ADMIN_AUTH_PATH, JSON.stringify(authData, null, 2), 'utf8');
}

function isAuthConfigured(): boolean {
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0) {
    return true;
  }
  const auth = readAdminAuth();
  return Boolean(auth.passwordHash && auth.passwordSalt);
}

function verifyPassword(candidate: string): boolean {
  if (!candidate || typeof candidate !== 'string') return false;
  if (process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0) {
    const expectedBuf = Buffer.from(process.env.ADMIN_PASSWORD.trim(), 'utf8');
    const actualBuf = Buffer.from(candidate, 'utf8');
    if (expectedBuf.length !== actualBuf.length) return false;
    return crypto.timingSafeEqual(expectedBuf, actualBuf);
  }
  const auth = readAdminAuth();
  if (!auth.passwordHash || !auth.passwordSalt) return false;
  const derived = crypto.scryptSync(candidate, auth.passwordSalt, 64);
  const stored = Buffer.from(auth.passwordHash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

function getSessionSecret(): string {
  if (process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16) {
    return process.env.SESSION_SECRET.trim();
  }
  return readAdminAuth().sessionSecret;
}

function signSessionToken(expiresAt: number): string {
  const payload = Buffer.from(JSON.stringify({ role: 'admin', exp: expiresAt })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string | undefined): boolean {
  if (!token) return false;
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSecret())
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return false;
  }
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      role?: string;
      exp?: number;
    };
    return decoded.role === 'admin' && typeof decoded.exp === 'number' && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const result: Record<string, string> = {};
  if (!cookieHeader) return result;
  for (const part of cookieHeader.split(';')) {
    const eqIdx = part.indexOf('=');
    if (eqIdx === -1) continue;
    const key = part.slice(0, eqIdx).trim();
    const val = part.slice(eqIdx + 1).trim();
    if (key) {
      result[key] = decodeURIComponent(val);
    }
  }
  return result;
}

const COOKIE_NAME = 'mwcc_admin_session';

function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const cookies = parseCookies(req.headers.cookie);
  if (!verifySessionToken(cookies[COOKIE_NAME])) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  next();
}

function sanitizeText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function setSessionCookie(res: Response, token: string, maxAgeMs: number) {
  const isProd = process.env.NODE_ENV === 'production';
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Lax',
    `Max-Age=${Math.floor(maxAgeMs / 1000)}`,
  ];
  if (isProd) attrs.push('Secure');
  res.setHeader('Set-Cookie', attrs.join('; '));
}

function clearSessionCookie(res: Response) {
  res.setHeader(
    'Set-Cookie',
    `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`
  );
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '8mb' }));

  ensureDirectories();
  app.use('/uploads', express.static(UPLOADS_DIR));

  // Public site data
  app.get('/api/site-data', (_req, res) => {
    const store = readStore();
    const publicData: SiteData = {
      services: store.services,
      gallery: store.gallery,
      testimonials: store.testimonials,
      banners: store.banners,
      contact: store.contact,
    };
    res.json(publicData);
  });

  // Public inquiry submission
  app.post('/api/inquiries', (req, res) => {
    const name = sanitizeText(req.body?.name, 120);
    const phone = sanitizeText(req.body?.phone, 40);
    const email = sanitizeText(req.body?.email, 120);
    const service = sanitizeText(req.body?.service, 120);
    const message = sanitizeText(req.body?.message, 2000);

    if (!name || !phone || !message) {
      res.status(400).json({ error: 'Name, phone number, and message are required.' });
      return;
    }

    const store = readStore();
    const inquiry: CustomerInquiry = {
      id: `inq-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      name,
      phone,
      email,
      service: service || 'General Inquiry',
      message,
      status: 'new',
      createdAt: new Date().toISOString(),
    };
    store.inquiries.unshift(inquiry);
    writeStore(store);
    res.status(201).json({ success: true, inquiry });
  });

  // Auth endpoints
  app.get('/api/auth/status', (req, res) => {
    const cookies = parseCookies(req.headers.cookie);
    const authenticated = verifySessionToken(cookies[COOKIE_NAME]);
    res.json({
      configured: isAuthConfigured(),
      authenticated,
    });
  });

  app.post('/api/auth/setup', (req, res) => {
    if (isAuthConfigured()) {
      res.status(409).json({ error: 'Admin password is already configured.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (password.length < 6 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 6 and 128 characters.' });
      return;
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const hash = crypto.scryptSync(password, salt, 64).toString('hex');
    const current = readAdminAuth();
    writeAdminAuth({
      ...current,
      passwordSalt: salt,
      passwordHash: hash,
    });
    const maxAgeMs = 1000 * 60 * 60 * 12;
    const token = signSessionToken(Date.now() + maxAgeMs);
    setSessionCookie(res, token, maxAgeMs);
    res.json({ authenticated: true, configured: true });
  });

  app.post('/api/auth/login', (req, res) => {
    if (!isAuthConfigured()) {
      res.status(400).json({ error: 'Admin password is not configured yet.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!verifyPassword(password)) {
      res.status(401).json({ error: 'Invalid admin password.' });
      return;
    }
    const maxAgeMs = 1000 * 60 * 60 * 12;
    const token = signSessionToken(Date.now() + maxAgeMs);
    setSessionCookie(res, token, maxAgeMs);
    res.json({ authenticated: true });
  });

  app.post('/api/auth/logout', (_req, res) => {
    clearSessionCookie(res);
    res.json({ authenticated: false });
  });

  // Admin: Services CRUD
  app.post('/api/services', requireAdmin, (req, res) => {
    const name = sanitizeText(req.body?.name, 120);
    const category = sanitizeText(req.body?.category, 80) as ServiceItem['category'];
    const shortDescription = sanitizeText(req.body?.shortDescription, 300);
    const detailedDescription = sanitizeText(req.body?.detailedDescription, 1500);
    const feeNote = sanitizeText(req.body?.feeNote, 300) || DEFAULT_SITE_DATA.services[0].feeNote;
    const imageUrl = sanitizeText(req.body?.imageUrl, 500) || DEFAULT_SITE_DATA.services[0].imageUrl;
    const featured = Boolean(req.body?.featured);
    const requiredDocuments = Array.isArray(req.body?.requiredDocuments)
      ? req.body.requiredDocuments.map((d: unknown) => sanitizeText(d, 200)).filter(Boolean).slice(0, 15)
      : [];

    if (!name || !category || !shortDescription) {
      res.status(400).json({ error: 'Service name, category, and short description are required.' });
      return;
    }

    const store = readStore();
    const newService: ServiceItem = {
      id: `srv-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      name,
      category,
      shortDescription,
      detailedDescription: detailedDescription || shortDescription,
      requiredDocuments,
      feeNote,
      imageUrl,
      featured,
    };
    store.services.push(newService);
    writeStore(store);
    res.status(201).json(newService);
  });

  app.put('/api/services/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const idx = store.services.findIndex((s) => s.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    const existing = store.services[idx];
    const updated: ServiceItem = {
      ...existing,
      name: sanitizeText(req.body?.name, 120) || existing.name,
      category: (sanitizeText(req.body?.category, 80) as ServiceItem['category']) || existing.category,
      shortDescription: sanitizeText(req.body?.shortDescription, 300) || existing.shortDescription,
      detailedDescription:
        sanitizeText(req.body?.detailedDescription, 1500) || existing.detailedDescription,
      feeNote: sanitizeText(req.body?.feeNote, 300) || existing.feeNote,
      imageUrl: sanitizeText(req.body?.imageUrl, 500) || existing.imageUrl,
      featured: typeof req.body?.featured === 'boolean' ? req.body.featured : existing.featured,
      requiredDocuments: Array.isArray(req.body?.requiredDocuments)
        ? req.body.requiredDocuments.map((d: unknown) => sanitizeText(d, 200)).filter(Boolean).slice(0, 15)
        : existing.requiredDocuments,
    };
    store.services[idx] = updated;
    writeStore(store);
    res.json(updated);
  });

  app.delete('/api/services/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const next = store.services.filter((s) => s.id !== req.params.id);
    if (next.length === store.services.length) {
      res.status(404).json({ error: 'Service not found.' });
      return;
    }
    store.services = next;
    writeStore(store);
    res.json({ deleted: true });
  });

  // Admin: Gallery Upload & Delete
  app.post('/api/gallery', requireAdmin, (req, res) => {
    const title = sanitizeText(req.body?.title, 120);
    const category = sanitizeText(req.body?.category, 80) || 'Promotional Banner';
    const caption = sanitizeText(req.body?.caption, 400);
    const urduTitle = sanitizeText(req.body?.urduTitle, 140);
    let imageUrl = sanitizeText(req.body?.imageUrl, 500);
    const imageDataUrl = typeof req.body?.imageDataUrl === 'string' ? req.body.imageDataUrl : '';

    if (!title) {
      res.status(400).json({ error: 'Banner title is required.' });
      return;
    }

    if (imageDataUrl) {
      const match = /^data:image\/(png|jpeg|jpg|webp);base64,([A-Za-z0-9+/=]+)$/.exec(imageDataUrl);
      if (!match) {
        res.status(400).json({ error: 'Unsupported image upload format. Use PNG, JPG, or WEBP.' });
        return;
      }
      const ext = match[1] === 'jpeg' ? 'jpg' : match[1];
      const buffer = Buffer.from(match[2], 'base64');
      if (buffer.byteLength > 5 * 1024 * 1024) {
        res.status(400).json({ error: 'Uploaded image must be under 5 MB.' });
        return;
      }
      const fileName = `banner_${Date.now()}_${crypto.randomBytes(3).toString('hex')}.${ext}`;
      fs.writeFileSync(path.join(UPLOADS_DIR, fileName), buffer);
      imageUrl = `/uploads/${fileName}`;
    }

    if (!imageUrl) {
      res.status(400).json({ error: 'Provide an image upload or valid image URL.' });
      return;
    }

    const store = readStore();
    const item: GalleryItem = {
      id: `gal-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      title,
      urduTitle: urduTitle || undefined,
      category,
      caption: caption || title,
      imageUrl,
      createdAt: new Date().toISOString(),
    };
    store.gallery.unshift(item);
    writeStore(store);
    res.status(201).json(item);
  });

  app.delete('/api/gallery/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const target = store.gallery.find((g) => g.id === req.params.id);
    if (!target) {
      res.status(404).json({ error: 'Gallery item not found.' });
      return;
    }
    if (target.imageUrl.startsWith('/uploads/')) {
      const safeName = path.basename(target.imageUrl);
      const filePath = path.join(UPLOADS_DIR, safeName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    store.gallery = store.gallery.filter((g) => g.id !== req.params.id);
    writeStore(store);
    res.json({ deleted: true });
  });

  // Admin: Contact Info update
  app.put('/api/contact', requireAdmin, (req, res) => {
    const store = readStore();
    const cur = store.contact;
    const rawFb = sanitizeText(req.body?.facebookUrl, 300);
    const validFb = /^https?:\/\//i.test(rawFb) ? rawFb : cur.facebookUrl;
    const updated: ContactInfo = {
      businessName: sanitizeText(req.body?.businessName, 120) || cur.businessName,
      tagline: sanitizeText(req.body?.tagline, 180) || cur.tagline,
      address: sanitizeText(req.body?.address, 240) || cur.address,
      whatsappDisplay: sanitizeText(req.body?.whatsappDisplay, 30) || cur.whatsappDisplay,
      whatsappNumber:
        sanitizeText(req.body?.whatsappNumber, 25).replace(/[^0-9]/g, '') || cur.whatsappNumber,
      mobileDisplay: sanitizeText(req.body?.mobileDisplay, 30) || cur.mobileDisplay,
      mobileHref: sanitizeText(req.body?.mobileHref, 30) || cur.mobileHref,
      email: sanitizeText(req.body?.email, 120) || cur.email,
      facebookUrl: validFb,
      officeHours: sanitizeText(req.body?.officeHours, 120) || cur.officeHours,
    };
    store.contact = updated;
    writeStore(store);
    res.json(updated);
  });

  // Admin: Banners update
  app.put('/api/banners/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const idx = store.banners.findIndex((b) => b.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Banner not found.' });
      return;
    }
    const cur = store.banners[idx];
    const updated: BannerContent = {
      ...cur,
      title: sanitizeText(req.body?.title, 180) || cur.title,
      subtitle: sanitizeText(req.body?.subtitle, 500) || cur.subtitle,
      ctaLabel: sanitizeText(req.body?.ctaLabel, 60) || cur.ctaLabel,
      imageUrl: sanitizeText(req.body?.imageUrl, 500) || cur.imageUrl,
    };
    store.banners[idx] = updated;
    writeStore(store);
    res.json(updated);
  });

  // Admin: Testimonials CRUD
  app.post('/api/testimonials', requireAdmin, (req, res) => {
    const clientName = sanitizeText(req.body?.clientName, 100);
    const role = sanitizeText(req.body?.role, 100);
    const location = sanitizeText(req.body?.location, 100);
    const serviceUsed = sanitizeText(req.body?.serviceUsed, 120);
    const quote = sanitizeText(req.body?.quote, 600);

    if (!clientName || !quote) {
      res.status(400).json({ error: 'Client name and testimonial quote are required.' });
      return;
    }
    const store = readStore();
    const item: TestimonialItem = {
      id: `test-${Date.now()}-${crypto.randomBytes(2).toString('hex')}`,
      clientName,
      role: role || 'Client',
      location: location || 'Liaquat Pur',
      serviceUsed: serviceUsed || 'Documentation Services',
      quote,
    };
    store.testimonials.unshift(item);
    writeStore(store);
    res.status(201).json(item);
  });

  app.delete('/api/testimonials/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const next = store.testimonials.filter((t) => t.id !== req.params.id);
    if (next.length === store.testimonials.length) {
      res.status(404).json({ error: 'Testimonial not found.' });
      return;
    }
    store.testimonials = next;
    writeStore(store);
    res.json({ deleted: true });
  });

  // Admin: Inquiries management
  app.get('/api/inquiries', requireAdmin, (_req, res) => {
    const store = readStore();
    res.json(store.inquiries);
  });

  app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
    const store = readStore();
    const idx = store.inquiries.findIndex((i) => i.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }
    const status = req.body?.status;
    if (status === 'new' || status === 'reviewed' || status === 'resolved') {
      store.inquiries[idx].status = status;
      writeStore(store);
    }
    res.json(store.inquiries[idx]);
  });

  app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
    const store = readStore();
    store.inquiries = store.inquiries.filter((i) => i.id !== req.params.id);
    writeStore(store);
    res.json({ deleted: true });
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

void startServer();
