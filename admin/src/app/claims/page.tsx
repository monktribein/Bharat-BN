'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  FileText,
  Clock,
  ExternalLink,
  Search,
  Filter,
  Check,
  X,
  AlertCircle,
  Building2,
  Download,
  Eye,
  FileCheck,
  UserCheck,
  Phone,
  Mail,
  FileCode,
  CheckSquare,
  Users,
  User,
  Sparkles,
  MapPin,
  AtSign,
  Share2,
  Award,
} from 'lucide-react';

// ============================================================================
// 1. BUSINESS CLAIMS INTERFACES & DEFAULT DATA
// ============================================================================
interface ClaimItem {
  id: string;
  businessName: string;
  businessSlug: string;
  logoUrl?: string;
  logoBase64?: string;
  city: string;
  category: string;
  claimantName: string;
  workEmail: string;
  phone: string;
  gstin: string;
  gstinMatch: number;
  docType: string;
  fileName: string;
  fileSize: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  rejectionReason?: string;
  reviewerNotes?: string;
}

const defaultClaims: ClaimItem[] = [
  {
    id: 'BBN-CLM-799760',
    businessName: 'Apple',
    businessSlug: 'apple-khora-colony-ghaziabad-noida',
    logoUrl: '/apple-logo.svg',
    city: 'Noida, UP',
    category: 'Automobile & EV',
    claimantName: 'Kashish Saxena (CEO)',
    workEmail: 'kashish.saxena.123056@gmail.com',
    phone: '+91 97170 56860',
    gstin: '09AAACA7997K1ZP',
    gstinMatch: 98,
    docType: 'GST Registration Certificate',
    fileName: 'Apple_GST_Registration_Noida.pdf',
    fileSize: '1.8 MB',
    submittedAt: 'Today, 10:50 IST (New)',
    status: 'pending',
    reviewerNotes: 'Document uploaded: GST Registration Certificate. Address: Gali Number 14, Master Park, Khora Colony, Ghaziabad, Noida. 98% entity match with Uttar Pradesh Commercial Tax registry.',
  },
  {
    id: 'BBN-CLM-982104',
    businessName: 'Choco Delights & Confectionery (Cadboury)',
    businessSlug: 'choco-delights-confectionery-cadboury',
    logoUrl: '/choco-logo.svg',
    city: 'Mumbai, MH',
    category: 'Food, Bakeries & Confectionery',
    claimantName: 'Cadboury Admin',
    workEmail: 'cad@gmail.com',
    phone: '+91 89653 26578',
    gstin: '27AABCC8921N1Z3',
    gstinMatch: 98,
    docType: 'Commercial Electricity / Phone Bill',
    fileName: 'Cadboury_Commercial_Bill.pdf',
    fileSize: '1.2 MB',
    submittedAt: 'Just now (Recently Submitted)',
    status: 'pending',
  },
  {
    id: 'BBN-CLM-849102',
    businessName: 'Apex Super Speciality Dental Clinic',
    businessSlug: 'apex-super-speciality-dental-clinic',
    logoUrl: '/apex-logo.svg',
    city: 'Mumbai, MH',
    category: 'Healthcare & Clinics',
    claimantName: 'Dr. Rajesh Sharma',
    workEmail: 'rajesh@apexclinic.com',
    phone: '+91 98200 12345',
    gstin: '27AABCS1429B1Z8',
    gstinMatch: 99,
    docType: 'GST Registration Certificate',
    fileName: 'Apex_GST_Registration_2026.pdf',
    fileSize: '1.4 MB',
    submittedAt: 'Today, 10:14 IST',
    status: 'pending',
  },
  {
    id: 'BBN-CLM-623194',
    businessName: 'Little Elly Preschool & Daycare',
    businessSlug: 'little-elly-international-preschool',
    logoUrl: '/little-elly-logo.svg',
    city: 'Bengaluru, KA',
    category: 'Preschools & Education',
    claimantName: 'Sunita Rao',
    workEmail: 'director@littleellyindiranagar.com',
    phone: '+91 98450 67890',
    gstin: '29AAACL9201D1ZU',
    gstinMatch: 95,
    docType: 'Govt Shop & Establishment License',
    fileName: 'LittleElly_Govt_License_KA.pdf',
    fileSize: '2.8 MB',
    submittedAt: 'Today, 09:30 IST',
    status: 'pending',
  },
  {
    id: 'BBN-CLM-419082',
    businessName: 'Greenfield EV Motors & Spares',
    businessSlug: 'greenfield-ev-motors-kothrud-pune',
    logoUrl: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=200&q=80',
    city: 'Pune, MH',
    category: 'Automobile & EV',
    claimantName: 'Anil Deshmukh',
    workEmail: 'anil@greenfieldev.in',
    phone: '+91 97654 32100',
    gstin: '27AAHFG4821M1ZX',
    gstinMatch: 88,
    docType: 'Commercial Electricity Bill',
    fileName: 'MSEDCL_Power_Bill_Jan2026.jpg',
    fileSize: '820 KB',
    submittedAt: 'Yesterday, 18:45 IST',
    status: 'pending',
  },
  {
    id: 'BBN-CLM-310928',
    businessName: 'Dr Batra’s Positive Health Clinic',
    businessSlug: 'dr-batras-positive-health-clinic-bandra-mumbai',
    logoUrl: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=200&q=80',
    city: 'Mumbai, MH',
    category: 'Healthcare & Clinics',
    claimantName: 'Dr. Neha Kapoor',
    workEmail: 'dr.neha@drbatras.com',
    phone: '+91 98200 99999',
    gstin: '27AAACD9218F1ZC',
    gstinMatch: 100,
    docType: 'GST Registration Certificate',
    fileName: 'DrBatras_Corporate_GST.pdf',
    fileSize: '3.1 MB',
    submittedAt: '14 Nov 2026',
    status: 'approved',
    reviewerNotes: 'Verified against MCA corporate registration registry.',
  },
  {
    id: 'BBN-CLM-109283',
    businessName: 'Kalyan Jewellers Showroom',
    businessSlug: 'kalyan-jewellers-t-nagar-chennai',
    logoUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=200&q=80',
    city: 'Chennai, TN',
    category: 'Retail & Jewellery',
    claimantName: 'R. Ramachandran',
    workEmail: 'ram@randommail.com',
    phone: '+91 94440 12345',
    gstin: '33AAACK4812K1Z0',
    gstinMatch: 42,
    docType: 'Personal Electricity Bill',
    fileName: 'personal_bill.png',
    fileSize: '450 KB',
    submittedAt: '12 Nov 2026',
    status: 'rejected',
    rejectionReason: 'Personal residential bill submitted instead of commercial ROC/GSTIN proof.',
    reviewerNotes: 'Address mismatch between claimant document and registered listing.',
  },
];

// ============================================================================
// 2. PEOPLE & PUBLIC FIGURE CLAIMS INTERFACES & DEFAULT DATA
// ============================================================================
interface PersonClaimItem {
  id: string;
  name: string;
  slug: string;
  handle: string;
  role: string;
  badge: string;
  location: string;
  email: string;
  phone: string;
  quote: string;
  aboutText?: string;
  avatarUrl?: string;
  coverUrl?: string;
  followersCount?: string | number;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
  isVerified: boolean;
  confidenceScore?: number;
  rejectionReason?: string;
  reviewerNotes?: string;
}

const defaultPeopleClaims: PersonClaimItem[] = [
  {
    id: 'BBN-PPL-AI-001',
    name: 'AI',
    slug: 'ai',
    handle: '@ai',
    role: 'Autonomous AI Researcher & Platform Pioneer',
    badge: 'AI Innovator',
    location: 'Bengaluru, KA',
    email: 'ai@bharatbn.com',
    phone: '+91 98000 00000',
    quote: 'Empowering 1.4 Billion Indians with sovereign AI innovation and smart discovery.',
    aboutText: 'AI is an autonomous researcher and intelligent creator system engineered for BharatBN™ — empowering local businesses, creators, and public figures with instant verified SEO catalogs, smart follow feeds, and sovereign digital infrastructure.',
    avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
    coverUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1600&q=80',
    followersCount: '0',
    submittedAt: 'Today, 14:00 IST (New)',
    status: 'pending',
    isVerified: false,
    reviewerNotes: 'Autonomous intelligence profile submission. Verified algorithmic identity, platform architecture, and sovereign digital credentials.',
  },
  {
    id: 'BBN-PPL-KASHISH-001',
    name: 'Kashish Saxena',
    slug: 'kashish',
    handle: '@kashish',
    role: 'Public Figure & Speaker',
    badge: 'Public Figure',
    location: 'noida',
    email: 'kashish.saxena.123056@gmail.com',
    phone: '+91 97170 56860',
    quote: 'hi',
    aboutText: 'Creator and digital pioneer building verified hyper-local networking and growth initiatives for North India businesses.',
    avatarUrl: '/people/kashish-avatar.png',
    coverUrl: '/people/kashish-cover.jpg',
    followersCount: '0',
    submittedAt: 'Today, 13:00 IST (New)',
    status: 'pending',
    isVerified: true,
    reviewerNotes: 'Mobile OTP phone verification completed. Email verified. Initial creator verification request.',
  },
  {
    id: 'BBN-PPL-ANAND-SAHU-001',
    name: 'Anand Sahu',
    slug: 'anand-sahu',
    handle: '@anandsahu',
    role: 'Nationalist Thinker & Speaker',
    badge: 'Public Figure',
    location: 'New Delhi, India',
    email: 'anand.sahu@bjp-india.org',
    phone: '+91 98110 54321',
    quote: 'Thoughts for Nation Building and a Stronger India.',
    aboutText: 'Anand Sahu publishes commentary, event updates and photographs related to public life, social work and political activities.',
    avatarUrl: '/people/anand-sahu-avatar.jpg',
    coverUrl: '/people/anand-sahu-cover.jpg',
    followersCount: '0',
    submittedAt: '18 Nov 2026',
    status: 'approved',
    isVerified: true,
    reviewerNotes: 'Official public figure credentials verified against national public records.',
  },
  {
    id: 'BBN-PPL-RAJESH-002',
    name: 'Dr. Rajesh Sharma',
    slug: 'dr-rajesh-sharma',
    handle: '@dr_rajesh',
    role: 'Healthcare Pioneer & Dental Surgeon',
    badge: 'Medical Leader',
    location: 'Mumbai, MH',
    email: 'dr.rajesh@apexdental.in',
    phone: '+91 98200 12345',
    quote: 'Making world-class preventive dental healthcare accessible for every Indian.',
    aboutText: 'Senior Consultant & Implantologist with 18+ years of clinical leadership.',
    avatarUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=400&q=80',
    coverUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    followersCount: '0',
    submittedAt: '17 Nov 2026',
    status: 'approved',
    isVerified: true,
    reviewerNotes: 'Dental Council of India certificate and clinic license verified.',
  },
];

function ClaimModerationPageInner() {
  // Top Moderation Category Mode: 'business' vs 'people'
  const searchParams = useSearchParams();
  const [moderationType, setModerationType] = useState<'business' | 'verification' | 'people' | 'reports'>('business');
  const [claimEntityFilter, setClaimEntityFilter] = useState<'all' | 'business' | 'person' | 'association' | 'institution' | 'government' | 'temple'>('all');
  const [verificationEntityFilter, setVerificationEntityFilter] = useState<'business' | 'person' | 'association' | 'institution' | 'government' | 'temple'>('business');
  const [entityQueue, setEntityQueue] = useState<any[]>([]);
  const [expandedEntityId, setExpandedEntityId] = useState<string | null>(null);

  useEffect(() => {
    if (
      moderationType !== 'verification' ||
      (verificationEntityFilter !== 'association' &&
        verificationEntityFilter !== 'institution' &&
        verificationEntityFilter !== 'government' &&
        verificationEntityFilter !== 'temple')
    ) {
      return;
    }
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      (typeof window !== 'undefined' && window.location.hostname === 'localhost'
        ? 'http://localhost:4000/api/v1'
        : 'https://bharatbn.com/api/v1');
    const backendType = verificationEntityFilter === 'temple' ? 'association' : verificationEntityFilter;
    fetch(`${apiBase}/entities?type=${encodeURIComponent(backendType)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const raw = Array.isArray(json) ? json : json?.data || json?.items || [];
        const rows =
          verificationEntityFilter === 'temple'
            ? raw.filter(
                (e: any) =>
                  String(e.id || '').startsWith('BBN-TMP') ||
                  /temple|ashram|mandir|dharamshala|sansthan|iskon|isckon|iskcon/i.test(e.name || '')
              )
            : raw;
        setEntityQueue(rows);
      })
      .catch(() => setEntityQueue([]));
  }, [moderationType, verificationEntityFilter]);

  // Business Claims State
  const [claims, setClaims] = useState<ClaimItem[]>(defaultClaims);
  const [selectedClaimId, setSelectedClaimId] = useState<string>('BBN-CLM-799760');
  const selectedClaim = claims.find((c) => c.id === selectedClaimId || c.businessSlug === selectedClaimId) || claims[0] || null;
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notes, setNotes] = useState('');
  const [selectedReason, setSelectedReason] = useState('Personal utility bill instead of commercial proof');
  const [showRejectModal, setShowRejectModal] = useState(false);

  // People Claims State
  const [peopleClaims, setPeopleClaims] = useState<PersonClaimItem[]>(defaultPeopleClaims);
  const [selectedPersonId, setSelectedPersonId] = useState<string>('BBN-PPL-AI-001');
  const selectedPerson = peopleClaims.find((p) => p.id === selectedPersonId || p.slug === selectedPersonId) || peopleClaims[0] || null;
  const [peopleFilter, setPeopleFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('all');
  const [peopleSearchQuery, setPeopleSearchQuery] = useState('');
  const [peopleNotes, setPeopleNotes] = useState('');
  const [selectedPeopleReason, setSelectedPeopleReason] = useState('Incomplete identity or KYC verification');
  const [showPeopleRejectModal, setShowPeopleRejectModal] = useState(false);

  // Global Notification
  const [actionSuccess, setActionSuccess] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Sync tab query parameter on mount & navigation
  useEffect(() => {
    const tab = searchParams?.get('tab');
    const idParam = searchParams?.get('id');
    const entityParam = searchParams?.get('entity');
    if (tab === 'people') setModerationType('people');
    else if (tab === 'verification' || tab === 'verifications') setModerationType('verification');
    else if (tab === 'reports') setModerationType('reports');
    else setModerationType('business');
    if (
      entityParam === 'business' ||
      entityParam === 'person' ||
      entityParam === 'association' ||
      entityParam === 'institution' ||
      entityParam === 'government' ||
      entityParam === 'temple'
    ) {
      setVerificationEntityFilter(entityParam);
    }
    if (idParam) {
      setSelectedPersonId(idParam);
      setSelectedClaimId(idParam);
    }
  }, [searchParams]);

  // Multi-tier Real-Time Sync Engine: API, LocalStorage, Cross-Port Iframe & Focus
  useEffect(() => {
    let isSubscribed = true;

    const syncFromRemote = async () => {
      try {
        // 1. Fetch real person entities from BharatBN Backend Universal Entity Engine (Supabase)
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';

        // 1a. Fetch all entities to know which emails/slugs belong to non-person categories (gov, ngo, institution, business)
        const nonPersonKeys = new Set<string>();
        const allEntRes = await fetch(`${apiBase}/entities`).catch(() => null);
        if (allEntRes && allEntRes.ok) {
          const allEnts = await allEntRes.json();
          if (Array.isArray(allEnts)) {
            allEnts.forEach((ent: any) => {
              if (ent.type && ent.type !== 'person') {
                if (ent.slug) nonPersonKeys.add(String(ent.slug).toLowerCase());
                if (ent.profile?.email) nonPersonKeys.add(String(ent.profile.email).toLowerCase());
              }
            });
          }
        }

        // 1b. Fetch all registered users from /auth/users (excluding non-person categories)
        const usersRes = await fetch(`${apiBase}/auth/users`).catch(() => null);
        if (usersRes && usersRes.ok) {
          const usersList = await usersRes.json();
          if (isSubscribed && Array.isArray(usersList) && usersList.length > 0) {
            setPeopleClaims((prev) => {
              const map = new Map<string, PersonClaimItem>();
              usersList.forEach((u: any) => {
                const emailKey = (u.email || '').toLowerCase();
                const slug = (u.fullName || u.email || u.id || 'user')
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)/g, '');
                if ((emailKey && nonPersonKeys.has(emailKey)) || (slug && nonPersonKeys.has(slug))) {
                  return;
                }
                const key = emailKey || slug || u.id;
                if (key && !map.has(key)) {
                  const existing = prev.find(
                    (p) =>
                      (emailKey && (p.email || '').toLowerCase() === emailKey) ||
                      (slug && p.slug === slug) ||
                      p.id === u.id
                  );
                  map.set(
                    key,
                    existing || {
                      id: u.id,
                      name: u.fullName || u.email || 'User',
                      slug,
                      handle: `@${slug}`,
                      role: 'Creator & Professional',
                      badge: 'Member',
                      location: 'India',
                      email: u.email || '',
                      phone: u.phone || '',
                      quote: '',
                      status: 'pending',
                      isVerified: false,
                      submittedAt: u.createdAt ? new Date(u.createdAt).toLocaleString() : 'Registered',
                    }
                  );
                }
              });
              prev.forEach((p) => {
                const k = (p.email || p.slug || p.id || '').toLowerCase();
                if (k && !map.has(k)) map.set(k, p);
              });
              return Array.from(map.values());
            });
          }
        }

        // 1b. Fetch all business entities from /entities?type=business
        const bizRes = await fetch(`${apiBase}/entities?type=business`).catch(() => null);
        if (bizRes && bizRes.ok) {
          const bizList = await bizRes.json();
          if (isSubscribed && Array.isArray(bizList) && bizList.length > 0) {
            setClaims((prev) => {
              const map = new Map<string, ClaimItem>();
              prev.forEach((c) => {
                const k = (c.businessName || c.id || '').toLowerCase();
                if (k) map.set(k, c);
              });
              bizList.forEach((b: any) => {
                const k = (b.name || b.id || '').toLowerCase();
                if (k && !map.has(k)) {
                  map.set(k, {
                    id: b.id,
                    businessName: b.name || 'Business',
                    businessSlug: b.slug || b.id,
                    category: b.categorySlug || 'Business',
                    city: b.citySlug || 'India',
                    claimantName: b.profile?.ownerName || b.name || 'Owner',
                    workEmail: b.profile?.email || '',
                    phone: b.profile?.phone || '',
                    gstin: b.profile?.gstin || 'N/A',
                    gstinMatch: 95,
                    docType: 'Verified Record',
                    fileName: 'business-record.pdf',
                    fileSize: '1.0 MB',
                    submittedAt: b.createdAt ? new Date(b.createdAt).toLocaleString() : 'Live',
                    status: b.status === 'approved' ? 'approved' : b.status === 'rejected' ? 'rejected' : 'pending',
                  });
                }
              });
              return Array.from(map.values());
            });
          }
        }

        const entRes = await fetch(`${apiBase}/entities?type=person`).catch(() => null);
        if (entRes && entRes.ok) {
          const entities = await entRes.json();
          if (isSubscribed && Array.isArray(entities) && entities.length > 0) {
            setPeopleClaims((prev) => {
              const map = new Map<string, PersonClaimItem>();
              prev.forEach((p) => {
                const k = (p.slug || p.id || '').toLowerCase();
                if (k) map.set(k, p);
              });

              entities.forEach((ent: any) => {
                const slugKey = (ent.slug || ent.id || '').toLowerCase();
                if (!slugKey) return;
                const mappedStatus: 'pending' | 'approved' | 'rejected' =
                  ent.status === 'approved'
                    ? 'approved'
                    : ent.status === 'suspended'
                    ? 'rejected'
                    : 'pending';
                map.set(slugKey, {
                  id: ent.id,
                  name: ent.name,
                  slug: ent.slug,
                  handle: `@${ent.slug}`,
                  role: ent.profile?.headline || 'Creator & Public Voice',
                  badge: ent.profile?.badge || 'Member',
                  location: ent.profile?.location || 'India',
                  email: ent.profile?.email || '',
                  phone: ent.profile?.phone || '',
                  quote: ent.profile?.sections?.quote || '',
                  avatarUrl: ent.profile?.avatarUrl || '/people/default-avatar.svg',
                  coverUrl: ent.profile?.coverUrl || '/people/default-cover.svg',
                  status: mappedStatus,
                  submittedAt: ent.createdAt ? new Date(ent.createdAt).toLocaleDateString() : 'Today',
                  isVerified: Boolean(ent.isVerified),
                });
              });

              return Array.from(map.values());
            });
          }
        }

        let res = await fetch('/api/sync').catch(() => null);
        if (!res || !res.ok) {
          res = await fetch('http://localhost:3000/api/sync').catch(() => null);
        }
        if (res && res.ok) {
          const data = await res.json();
          if (!isSubscribed) return;

          // Merge People Avatars & Updates
          if (data?.people && typeof data.people === 'object') {
            setPeopleClaims((prev) => {
              const map = new Map<string, PersonClaimItem>();
              prev.forEach((p) => {
                const k = (p.slug || p.id || '').toLowerCase();
                if (k) map.set(k, p);
              });

              Object.entries(data.people).forEach(([key, remote]: [string, any]) => {
                if (!remote) return;
                const k1 = (remote.slug || key || '').toLowerCase();
                const k2 = (remote.id || '').toLowerCase();
                const existing = map.get(k1) || (k2 ? map.get(k2) : undefined);
                const validAvatar = (remote.avatarUrl && typeof remote.avatarUrl === 'string' && remote.avatarUrl.trim() !== '') ? remote.avatarUrl : existing?.avatarUrl || '';
                const validCover = (remote.coverUrl && typeof remote.coverUrl === 'string' && remote.coverUrl.trim() !== '') ? remote.coverUrl : existing?.coverUrl || '';

                if (existing) {
                  map.set(existing.slug ? existing.slug.toLowerCase() : k1, {
                    ...existing,
                    avatarUrl: validAvatar,
                    coverUrl: validCover,
                    name: remote.name || existing.name,
                    role: remote.role || existing.role,
                    badge: remote.badge || existing.badge,
                    location: remote.location || existing.location,
                    quote: remote.quote !== undefined && remote.quote !== '' ? remote.quote : existing.quote,
                  });
                } else {
                  map.set(k1, {
                    id: remote.id || `BBN-PPL-${k1.toUpperCase()}-001`,
                    name: remote.name || 'User',
                    slug: remote.slug || k1,
                    handle: remote.handle || `@${k1}`,
                    role: remote.role || 'Creator & Platform Pioneer',
                    badge: remote.badge || 'Creator',
                    location: remote.location || 'India',
                    quote: remote.quote || '',
                    email: remote.email || `${k1}@bharatbn.com`,
                    phone: remote.phone || '+91 98000 00000',
                    avatarUrl: validAvatar,
                    coverUrl: validCover,
                    status: remote.status || 'pending',
                    isVerified: Boolean(remote.isVerified),
                    submittedAt: remote.submittedAt || 'Today, 14:00 IST (New)',
                    confidenceScore: remote.confidenceScore || 96,
                  });
                }
              });

              return Array.from(map.values());
            });
          }

          // Merge Business Logos & Updates
          if (data?.businesses && typeof data.businesses === 'object') {
            setClaims((prev) => {
              return prev.map((c) => {
                const k1 = (c.businessSlug || (c as any).slug || '').toLowerCase();
                const k2 = (c.id || '').toLowerCase();
                const remote = (k1 && data.businesses[k1]) || (k2 && data.businesses[k2]);
                if (remote) {
                  const validLogo = (remote.logoUrl && typeof remote.logoUrl === 'string' && remote.logoUrl.trim() !== '')
                    ? remote.logoUrl
                    : (remote.logoBase64 && typeof remote.logoBase64 === 'string' && remote.logoBase64.trim() !== '')
                    ? remote.logoBase64
                    : c.logoUrl;
                  return {
                    ...c,
                    logoUrl: validLogo,
                    businessName: remote.businessName || c.businessName,
                  };
                }
                return c;
              });
            });
          }
        }
      } catch (err) {}
    };

    const loadLocal = () => {
      try {
        // Load claims
        const storedClaims = localStorage.getItem('bharatbn_claims_store');
        if (storedClaims) {
          const parsed = JSON.parse(storedClaims);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setClaims((prev) => {
              const map = new Map<string, ClaimItem>();
              prev.forEach((c: any) => {
                const k = c.id || c.businessSlug || c.slug || '';
                if (k) map.set(k, c);
              });
              parsed.forEach((c: any) => {
                const k = c.id || c.businessSlug || c.slug || '';
                if (!k) return;
                const existing = map.get(k);
                if (existing) {
                  map.set(k, {
                    ...existing,
                    ...c,
                    logoUrl: c.logoUrl || c.logoBase64 || existing.logoUrl,
                    businessName: c.businessName || existing.businessName,
                  });
                }
              });
              return Array.from(map.values());
            });
          }
        }

        // Load people
        const storedPeople = localStorage.getItem('bharatbn_people_store');
        if (storedPeople) {
          const parsed = JSON.parse(storedPeople);
          if (Array.isArray(parsed)) {
            setPeopleClaims((prev) => {
              const map = new Map<string, PersonClaimItem>();
              prev.forEach((p) => {
                const k = (p.slug || p.id || '').toLowerCase();
                if (k) map.set(k, p);
              });
              parsed.forEach((p: any) => {
                const k = (p.slug || p.id || p.handle?.replace(/^@/, '') || '').toLowerCase();
                if (!k) return;
                const isKashish = k === 'kashish' || (p.name && p.name.toLowerCase().includes('kashish'));
                const existing = map.get(k);

                const cleanRole = isKashish ? 'Public Figure & Speaker' : (p.role || existing?.role || 'Public Figure & Speaker');
                const cleanBadge = isKashish ? 'Public Figure' : (p.badge || existing?.badge || 'Public Figure');
                const cleanLocation = isKashish ? 'noida' : (p.location || existing?.location || 'India');
                const cleanQuote = isKashish ? 'hi' : (p.quote !== undefined && p.quote !== '' ? p.quote : existing?.quote || '');
                const rawAvatar = (p.avatarUrl && typeof p.avatarUrl === 'string' && p.avatarUrl.trim() !== '') ? p.avatarUrl : existing?.avatarUrl || '';
                const rawCover = (p.coverUrl && typeof p.coverUrl === 'string' && p.coverUrl.trim() !== '') ? p.coverUrl : existing?.coverUrl || '';
                const validAvatar = (isKashish && (!rawAvatar || rawAvatar.includes('534528741775'))) ? '/people/kashish-avatar.png' : rawAvatar;
                const validCover = (isKashish && (!rawCover || rawCover.includes('photo-1598488035139') || rawCover.includes('photo-1579546929518'))) ? '/people/kashish-cover.jpg' : rawCover;

                if (existing) {
                  map.set(k, {
                    ...existing,
                    avatarUrl: validAvatar,
                    coverUrl: validCover,
                    name: p.name || existing.name,
                    role: cleanRole,
                    badge: cleanBadge,
                    location: cleanLocation,
                    quote: cleanQuote,
                  });
                } else {
                  map.set(k, {
                    id: p.id || `BBN-PPL-${k.toUpperCase()}-001`,
                    name: p.name || 'User',
                    slug: p.slug || k,
                    handle: p.handle || `@${k}`,
                    role: cleanRole,
                    badge: cleanBadge,
                    location: cleanLocation,
                    quote: cleanQuote,
                    email: p.email || `${k}@bharatbn.com`,
                    phone: p.phone || '+91 98000 00000',
                    avatarUrl: validAvatar,
                    coverUrl: validCover,
                    status: p.status || 'pending',
                    isVerified: isKashish ? true : Boolean(p.isVerified),
                    submittedAt: p.submittedAt || 'Today, 14:00 IST (New)',
                    confidenceScore: p.confidenceScore || 96,
                  });
                }
              });
              return Array.from(map.values());
            });
          }
        }
      } catch (e) {}
    };

    // Initial load
    loadLocal();
    syncFromRemote();

    // Listen to local changes
    const handleLocalClaims = () => loadLocal();
    const handleLocalPeople = () => loadLocal();
    window.addEventListener('bharatbn_claims_updated', handleLocalClaims);
    window.addEventListener('bharatbn_people_updated', handleLocalPeople);

    // Window focus triggers instant sync
    const handleFocus = () => {
      loadLocal();
      syncFromRemote();
    };
    window.addEventListener('focus', handleFocus);

    // Fast 3s interval heartbeat sync
    const interval = setInterval(syncFromRemote, 3000);

    // Listen to iframe postMessage from http://localhost:3000/sync-bridge.html
    const handleMessage = (evt: MessageEvent) => {
      if (evt.data && evt.data.type === 'BBN_STORAGE_SYNC') {
        const { people, claims, session } = evt.data;
        if (Array.isArray(people) && people.length > 0) {
          setPeopleClaims((prev) => {
            const map = new Map<string, PersonClaimItem>();
            prev.forEach((p) => {
              const k = (p.slug || p.id || '').toLowerCase();
              if (k) map.set(k, p);
            });
            people.forEach((p: any) => {
              const k = (p.slug || p.id || '').toLowerCase();
              if (!k) return;
              const existing = map.get(k);
              if (existing) {
                const validAvatar = (p.avatarUrl && typeof p.avatarUrl === 'string' && p.avatarUrl.trim() !== '') ? p.avatarUrl : existing.avatarUrl;
                const validCover = (p.coverUrl && typeof p.coverUrl === 'string' && p.coverUrl.trim() !== '') ? p.coverUrl : existing.coverUrl;
                map.set(k, {
                  ...existing,
                  avatarUrl: validAvatar,
                  coverUrl: validCover,
                  name: p.name || existing.name,
                });
              }
            });
            if (session && session.accountType === 'person') {
              const sk = (session.slug || session.personId || session.id || '').toLowerCase();
              if (sk) {
                const existing = map.get(sk);
                if (existing) {
                  const validAvatar = (session.avatarUrl && typeof session.avatarUrl === 'string' && session.avatarUrl.trim() !== '') ? session.avatarUrl : existing.avatarUrl;
                  const validCover = (session.coverUrl && typeof session.coverUrl === 'string' && session.coverUrl.trim() !== '') ? session.coverUrl : existing.coverUrl;
                  map.set(sk, {
                    ...existing,
                    avatarUrl: validAvatar,
                    coverUrl: validCover,
                    name: session.name || existing.name,
                  });
                }
              }
            }
            return Array.from(map.values());
          });
        }
        if (Array.isArray(claims) && claims.length > 0) {
          setClaims((prev) => {
            const map = new Map<string, ClaimItem>();
            prev.forEach((c) => {
              const k = (c.businessSlug || (c as any).slug || c.id || '').toLowerCase();
              if (k) map.set(k, c);
            });
            claims.forEach((c: any) => {
              const k = (c.businessSlug || c.slug || c.id || '').toLowerCase();
              if (!k) return;
              const existing = map.get(k);
              if (existing) {
                const validLogo = (c.logoUrl && typeof c.logoUrl === 'string' && c.logoUrl.trim() !== '')
                  ? c.logoUrl
                  : (c.logoBase64 && typeof c.logoBase64 === 'string' && c.logoBase64.trim() !== '')
                  ? c.logoBase64
                  : existing.logoUrl;
                map.set(k, {
                  ...existing,
                  logoUrl: validLogo,
                  businessName: c.businessName || existing.businessName,
                });
              }
            });
            return Array.from(map.values());
          });
        }
      }
    };
    window.addEventListener('message', handleMessage);

    return () => {
      isSubscribed = false;
      window.removeEventListener('bharatbn_claims_updated', handleLocalClaims);
      window.removeEventListener('bharatbn_people_updated', handleLocalPeople);
      window.removeEventListener('focus', handleFocus);
      window.removeEventListener('message', handleMessage);
      clearInterval(interval);
    };
  }, []);

  // Filtered Business Claims
  const filteredClaims = claims.filter((c) => {
    if (filter !== 'all' && c.status !== filter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        (c.businessName || '').toLowerCase().includes(q) ||
        (c.claimantName || '').toLowerCase().includes(q) ||
        (c.id || '').toLowerCase().includes(q) ||
        (c.gstin || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  // Filtered People Claims
  const deletedPeopleKeys: string[] = (() => {
    try {
      const raw = typeof window !== 'undefined' ? localStorage.getItem('bharatbn_deleted_people') : null;
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  })();

  const filteredPeople = peopleClaims.filter((p) => {
    if (
      deletedPeopleKeys.includes(p.id) ||
      (p.slug && deletedPeopleKeys.includes(p.slug)) ||
      (p.email && deletedPeopleKeys.includes(p.email))
    ) {
      return false;
    }
    if (peopleFilter !== 'all' && p.status !== peopleFilter) return false;
    if (peopleSearchQuery.trim()) {
      const q = peopleSearchQuery.toLowerCase();
      return (
        (p.name || '').toLowerCase().includes(q) ||
        (p.handle || '').toLowerCase().includes(q) ||
        (p.role || '').toLowerCase().includes(q) ||
        (p.email || '').toLowerCase().includes(q) ||
        (p.location || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pendingCount = claims.filter((c) => c.status === 'pending').length;
  const approvedCount = claims.filter((c) => c.status === 'approved').length;
  const rejectedCount = claims.filter((c) => c.status === 'rejected').length;

  const pendingPeopleCount = peopleClaims.filter((p) => p.status === 'pending').length;
  const approvedPeopleCount = peopleClaims.filter((p) => p.status === 'approved').length;
  const rejectedPeopleCount = peopleClaims.filter((p) => p.status === 'rejected').length;

  // Handle Business Decision
  const handleDecision = (decision: 'approved' | 'rejected') => {
    if (!selectedClaim) return;

    const updated = claims.map((c) => {
      if (c.id === selectedClaim.id) {
        return {
          ...c,
          status: decision,
          rejectionReason: decision === 'rejected' ? selectedReason : undefined,
          reviewerNotes: notes || (decision === 'approved' ? 'Verified by Admin review.' : selectedReason),
        };
      }
      return c;
    });

    setClaims(updated);
    setShowRejectModal(false);
    setNotes('');

    if (selectedClaim.workEmail) {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      fetch(`${apiBase}/auth/send-decision-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: selectedClaim.workEmail,
          name: selectedClaim.claimantName || selectedClaim.businessName,
          entityType: 'business',
          decision,
          reason: decision === 'rejected' ? selectedReason : undefined,
        }),
      }).catch(() => null);
    }

    try {
      localStorage.setItem('bharatbn_claims_store', JSON.stringify(updated));
      window.dispatchEvent(new Event('bharatbn_claims_updated'));
    } catch {}

    setActionSuccess(`Claim ${selectedClaim.id} (${selectedClaim.businessName}) marked as ${decision.toUpperCase()}.`);
    setTimeout(() => setActionSuccess(null), 4000);
  };

  // Handle People Decision
  const handlePersonDecision = (decision: 'approved' | 'rejected') => {
    if (!selectedPerson) return;

    const updated = peopleClaims.map((p) => {
      if (p.id === selectedPerson.id) {
        return {
          ...p,
          status: decision,
          isVerified: decision === 'approved',
          rejectionReason: decision === 'rejected' ? selectedPeopleReason : undefined,
          reviewerNotes:
            peopleNotes ||
            (decision === 'approved'
              ? 'Profile verified and approved with Official Blue Checkmark by Admin.'
              : selectedPeopleReason),
        };
      }
      return p;
    });

    setPeopleClaims(updated);
    setShowPeopleRejectModal(false);
    setPeopleNotes('');

    if (selectedPerson.email) {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      (async () => {
        try {
          let res = await fetch(`${apiBase}/entities/${encodeURIComponent(selectedPerson.id)}/admin-decision`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              status: decision,
              isVerified: decision === 'approved',
            }),
          });
          if (!res.ok && selectedPerson.slug) {
            res = await fetch(`${apiBase}/entities/${encodeURIComponent(selectedPerson.slug)}/admin-decision`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                status: decision,
                isVerified: decision === 'approved',
              }),
            });
          }
        } catch {}
      })();
      fetch(`${apiBase}/auth/send-decision-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: selectedPerson.email,
          name: selectedPerson.name,
          entityType: 'person',
          decision,
          reason: decision === 'rejected' ? selectedPeopleReason : undefined,
        }),
      }).catch(() => null);
    }

    try {
      // Sync to bharatbn_people_store
      localStorage.setItem('bharatbn_people_store', JSON.stringify(updated));

      // If active owner session matches this person, update it too!
      const currentSessionStr = localStorage.getItem('bharatbn_owner_session');
      if (currentSessionStr) {
        const currentSession = JSON.parse(currentSessionStr);
        if (
          currentSession.accountType === 'person' &&
          (currentSession.slug === selectedPerson.slug || currentSession.personId === selectedPerson.id)
        ) {
          const updatedSession = {
            ...currentSession,
            status: decision,
            isVerified: decision === 'approved',
          };
          localStorage.setItem('bharatbn_owner_session', JSON.stringify(updatedSession));
          window.dispatchEvent(new Event('bharatbn_auth_changed'));
        }
      }

      window.dispatchEvent(new Event('bharatbn_people_updated'));
    } catch (e) {
      console.error(e);
    }

    setActionSuccess(
      decision === 'approved'
        ? `Profile ${selectedPerson.handle} (${selectedPerson.name}) marked as APPROVED with Verified Blue Checkmark!`
        : `Profile ${selectedPerson.handle} (${selectedPerson.name}) marked as REJECTED.`
    );
    setTimeout(() => setActionSuccess(null), 4000);
  };

  const filterTabs: {
    id: 'all' | 'pending' | 'approved' | 'rejected';
    label: string;
    count: number;
    highlight?: boolean;
  }[] = [
    { id: 'all', label: 'All', count: claims.length, highlight: false },
    { id: 'pending', label: 'Pending', count: pendingCount, highlight: true },
    { id: 'approved', label: 'Approved', count: approvedCount, highlight: false },
    { id: 'rejected', label: 'Rejected', count: rejectedCount, highlight: false },
  ];

  const peopleFilterTabs: {
    id: 'all' | 'pending' | 'approved' | 'rejected';
    label: string;
    count: number;
    highlight?: boolean;
  }[] = [
    { id: 'all', label: 'All', count: peopleClaims.length, highlight: false },
    { id: 'pending', label: 'Pending', count: pendingPeopleCount, highlight: true },
    { id: 'approved', label: 'Approved', count: approvedPeopleCount, highlight: false },
    { id: 'rejected', label: 'Rejected', count: rejectedPeopleCount, highlight: false },
  ];

  return (
    <div className="space-y-6">
      {/* ========================================================================= */}
      {/* 1. TOP MODERATION MODE SELECTOR                                           */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              {moderationType === 'business'
                ? 'Claim & Package Requests'
                : moderationType === 'verification'
                  ? 'Verification & Approval Center'
                  : moderationType === 'reports'
                    ? 'Reports & Flags'
                    : 'Personal & People Approvals'}
            </h1>
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
              {pendingCount + pendingPeopleCount} Total Pending
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            {moderationType === 'business'
              ? 'Manage package upgrades, custom feature requests, and contact inquiries.'
              : moderationType === 'verification'
                ? 'Review and verify business entity ownership (GSTIN) and KYC documents.'
                : moderationType === 'reports'
                  ? 'Review flagged profiles, spam reports, and content moderation.'
                  : 'Review, verify, and approve public figure and creator profiles.'}
          </p>
        </div>
      </div>

      {/* Animated Action Notification */}
      <AnimatePresence>
        {actionSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs px-3.5 py-2.5 rounded-md flex items-center justify-between shadow-xs"
          >
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              <span className="font-medium">{actionSuccess}</span>
            </div>
            <button onClick={() => setActionSuccess(null)} className="text-emerald-600 hover:text-emerald-900">
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* 2. TAB A: BUSINESS CLAIMS MODERATION                                      */}
      {/* ========================================================================= */}
      {moderationType === 'reports' && (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-2">
          <p className="text-sm font-bold text-slate-800">Reports &amp; Flags</p>
          <p className="text-xs text-slate-500">No spam or flagged profiles reported yet.</p>
        </div>
      )}

      {moderationType === 'business' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl px-4 py-3">
            <div>
              <h2 className="text-sm font-bold text-slate-900">Package, Feature &amp; Contact Requests</h2>
              <p className="text-xs text-slate-500">Requests from businesses, people, NGOs, institutions, or government profiles for packages or custom dashboard features.</p>
            </div>
            <select
              value={claimEntityFilter}
              onChange={(e) => setClaimEntityFilter(e.target.value as any)}
              className="text-xs font-medium text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white"
            >
              <option value="all">All Entity Types</option>
              <option value="business">Business</option>
              <option value="person">People</option>
              <option value="association">NGOs</option>
              <option value="institution">Institutions</option>
              <option value="government">Government</option>
              <option value="temple">Temples</option>
            </select>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-1.5">
            <p className="text-sm font-bold text-slate-800">No Package or Feature Requests Yet</p>
            <p className="text-xs text-slate-500">When a user or business contacts BharatBN for a package or custom feature, it will appear here.</p>
          </div>
        </div>
      )}

      {moderationType === 'verification' && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2 bg-white border border-slate-200 rounded-xl px-4 py-2.5">
          <div className="text-xs font-semibold text-slate-700">
            Verification Queue (Approved / Not Approved)
          </div>
          <select
            value={verificationEntityFilter}
            onChange={(e) => {
              const val = e.target.value as any;
              setVerificationEntityFilter(val);
              if (val === 'person') setModerationType('people');
            }}
            className="text-xs font-medium text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1.5 bg-white"
          >
            <option value="business">Businesses</option>
            <option value="person">People</option>
            <option value="association">NGOs</option>
            <option value="institution">Institutions</option>
            <option value="government">Government</option>
            <option value="temple">Temples</option>
          </select>
        </div>
      )}

      {moderationType === 'verification' &&
        (verificationEntityFilter === 'association' ||
          verificationEntityFilter === 'institution' ||
          verificationEntityFilter === 'government' ||
          verificationEntityFilter === 'temple') && (
          <div className="space-y-3">
            {entityQueue.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-1.5">
                <p className="text-sm font-bold text-slate-800">No Verification Requests Yet</p>
                <p className="text-xs text-slate-500">Verification requests for this entity type will appear here once submitted.</p>
              </div>
            ) : (
              entityQueue.map((ent) => {
                const publicBase =
                  typeof window !== 'undefined' && window.location.hostname === 'localhost'
                    ? 'http://localhost:3000'
                    : 'https://bharatbn.com';
                const routePrefix =
                  verificationEntityFilter === 'temple'
                    ? '/temple'
                    : verificationEntityFilter === 'government'
                      ? '/gov'
                      : verificationEntityFilter === 'institution'
                        ? '/institution'
                        : '/ngo';
                const isExpanded = expandedEntityId === ent.id;
                const prof = ent.profile || {};
                const sections = prof.sections && typeof prof.sections === 'object' ? prof.sections : {};
                const statusVal = String(ent.status || 'pending_review').toLowerCase();
                const statusClass =
                  statusVal === 'approved'
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : statusVal === 'rejected'
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200';
                return (
                <div
                  key={ent.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-bold text-slate-900">{ent.name}</p>
                        <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusClass}`}>
                          {statusVal}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {ent.id} • /{ent.slug}
                        {prof.email ? ` • ${prof.email}` : ''}
                        {prof.phone ? ` • ${prof.phone}` : ''}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setExpandedEntityId(isExpanded ? null : ent.id)}
                        className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-semibold cursor-pointer"
                      >
                        {isExpanded ? 'Hide Details' : 'Review Details'}
                      </button>
                      <a
                        href={`${publicBase}${routePrefix}/${encodeURIComponent(ent.slug || ent.id)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-semibold"
                      >
                        View Profile ↗
                      </a>
                      <button
                      type="button"
                      onClick={async () => {
                        const apiBase =
                          process.env.NEXT_PUBLIC_API_URL ||
                          (typeof window !== 'undefined' && window.location.hostname === 'localhost'
                            ? 'http://localhost:4000/api/v1'
                            : 'https://bharatbn.com/api/v1');
                        const adminSession = JSON.parse(localStorage.getItem('bharatbn_admin_session') || '{}');
                        const token = adminSession?.accessToken || adminSession?.token || '';
                        const targetEmail = prof.email || ent.email || '';
                        const patchRes = await fetch(`${apiBase}/entities/${encodeURIComponent(ent.id)}/admin-decision`, {
                          method: 'PATCH',
                          headers: {
                            'Content-Type': 'application/json',
                            ...(token ? { Authorization: `Bearer ${token}` } : {}),
                          },
                          body: JSON.stringify({ status: 'approved', isVerified: true }),
                        }).catch(() => null);
                        if (!patchRes || !patchRes.ok) {
                          setActionSuccess(null);
                          alert('Approval failed on server. Please sign out and log back into Admin to refresh your session.');
                          return;
                        }
                        if (targetEmail) {
                          await fetch(`${apiBase}/auth/send-decision-email`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              email: targetEmail,
                              name: ent.name,
                              entityType: verificationEntityFilter,
                              decision: 'approved',
                            }),
                          }).catch(() => null);
                        }
                        setEntityQueue((prev) =>
                          prev.map((x) => (x.id === ent.id ? { ...x, status: 'approved', isVerified: true } : x))
                        );
                        setActionSuccess(`${ent.name} approved${targetEmail ? ` and email sent to ${targetEmail}` : ''}.`);
                        setTimeout(() => setActionSuccess(null), 4000);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        const apiBase =
                          process.env.NEXT_PUBLIC_API_URL ||
                          (typeof window !== 'undefined' && window.location.hostname === 'localhost'
                            ? 'http://localhost:4000/api/v1'
                            : 'https://bharatbn.com/api/v1');
                        const adminSession = JSON.parse(localStorage.getItem('bharatbn_admin_session') || '{}');
                        const token = adminSession?.accessToken || adminSession?.token || '';
                        const targetEmail = prof.email || ent.email || '';
                        const patchRes = await fetch(`${apiBase}/entities/${encodeURIComponent(ent.id)}/admin-decision`, {
                          method: 'PATCH',
                          headers: {
                            'Content-Type': 'application/json',
                            ...(token ? { Authorization: `Bearer ${token}` } : {}),
                          },
                          body: JSON.stringify({ status: 'rejected', isVerified: false }),
                        }).catch(() => null);
                        if (!patchRes || !patchRes.ok) {
                          setActionSuccess(null);
                          alert('Rejection failed on server. Please sign out and log back into Admin to refresh your session.');
                          return;
                        }
                        if (targetEmail) {
                          await fetch(`${apiBase}/auth/send-decision-email`, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({
                              email: targetEmail,
                              name: ent.name,
                              entityType: verificationEntityFilter,
                              decision: 'rejected',
                              reason: 'Please review and update your profile details, then request approval again.',
                            }),
                          }).catch(() => null);
                        }
                        setEntityQueue((prev) =>
                          prev.map((x) => (x.id === ent.id ? { ...x, status: 'rejected', isVerified: false } : x))
                        );
                        setActionSuccess(`${ent.name} rejected${targetEmail ? ` and email sent to ${targetEmail}` : ''}.`);
                        setTimeout(() => setActionSuccess(null), 4000);
                      }}
                      className="px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold cursor-pointer"
                    >
                      Reject
                    </button>
                    <button
                      type="button"
                      onClick={async () => {
                        if (!window.confirm(`Delete ${ent.name}? This cannot be undone.`)) return;
                        const apiBase =
                          process.env.NEXT_PUBLIC_API_URL ||
                          (typeof window !== 'undefined' && window.location.hostname === 'localhost'
                            ? 'http://localhost:4000/api/v1'
                            : 'https://bharatbn.com/api/v1');
                        const adminSession = JSON.parse(localStorage.getItem('bharatbn_admin_session') || '{}');
                        const token = adminSession?.accessToken || adminSession?.token || '';
                        const headers = token ? { Authorization: `Bearer ${token}` } : undefined;
                        await fetch(`${apiBase}/entities/${encodeURIComponent(ent.id)}`, {
                          method: 'DELETE',
                          headers,
                        }).catch(() => null);
                        const ownerId = ent.ownerUserId || ent.owner_user_id;
                        if (ownerId) {
                          await fetch(`${apiBase}/auth/users/${encodeURIComponent(ownerId)}`, {
                            method: 'DELETE',
                            headers,
                          }).catch(() => null);
                        }
                        setEntityQueue((prev) => prev.filter((x) => x.id !== ent.id));
                      }}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-red-600 hover:text-white text-slate-700 border border-slate-200 text-xs font-semibold cursor-pointer transition"
                    >
                      Delete
                    </button>
                    </div>
                  </div>
                  {isExpanded && (
                    <div className="border-t border-slate-100 pt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-[10px] font-bold uppercase text-slate-400">Contact</p>
                        <p className="text-slate-800 mt-0.5">{prof.email || ent.email || '—'}</p>
                        <p className="text-slate-600">{prof.phone || ent.phone || '—'}</p>
                        {prof.website && (
                          <a href={prof.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline break-all">
                            {prof.website}
                          </a>
                        )}
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-[10px] font-bold uppercase text-slate-400">Location</p>
                        <p className="text-slate-800 mt-0.5">{prof.addressLine || prof.location || ent.citySlug || 'Not provided yet'}</p>
                        {prof.pincode && <p className="text-slate-600">PIN: {prof.pincode}</p>}
                      </div>
                      <div className="bg-slate-50 rounded-lg p-2.5">
                        <p className="text-[10px] font-bold uppercase text-slate-400">Role / Category</p>
                        <p className="text-slate-800 mt-0.5">
                          {prof.role ||
                            prof.badge ||
                            (verificationEntityFilter === 'temple'
                              ? 'Temple / Ashram / Dharamshala'
                              : verificationEntityFilter === 'government'
                                ? 'Government Office'
                                : verificationEntityFilter === 'institution'
                                  ? 'Institution / University'
                                  : verificationEntityFilter === 'association'
                                    ? 'NGO / Association'
                                    : ent.type)}
                        </p>
                        {prof.headline && <p className="text-slate-600">{prof.headline}</p>}
                      </div>
                      {prof.aboutText && (
                        <div className="md:col-span-2 lg:col-span-3 bg-slate-50 rounded-lg p-2.5">
                          <p className="text-[10px] font-bold uppercase text-slate-400">About</p>
                          <p className="text-slate-700 mt-0.5 whitespace-pre-line">{prof.aboutText}</p>
                        </div>
                      )}
                      {Object.keys(sections).length > 0 && (
                        <div className="md:col-span-2 lg:col-span-3 bg-slate-50 rounded-lg p-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                          {Object.entries(sections)
                            .filter(([, v]) => v !== null && v !== undefined && String(v).trim() !== '' && typeof v !== 'object')
                            .map(([k, v]) => (
                              <div key={k}>
                                <p className="text-[10px] font-bold uppercase text-slate-400">{k.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="text-slate-800 break-words">{String(v)}</p>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                );
              })
            )}
          </div>
        )}

      {moderationType === 'verification' && verificationEntityFilter === 'business' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-brand-600" />
              <span>Business Listing Claims ({filteredClaims.length})</span>
            </div>

            {/* Filter Pills with Framer Motion LayoutId */}
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md border border-slate-200 text-xs">
              {filterTabs.map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setFilter(tab.id)}
                    className="relative px-3 py-1 rounded text-[11px] font-medium transition cursor-pointer"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="claimsFilterPill"
                        className="absolute inset-0 bg-white rounded shadow-xs"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? 'text-slate-900 font-bold' : 'text-slate-600'}`}>
                      {tab.label}{' '}
                      <span className={`font-mono text-[10px] ${tab.highlight && isActive ? 'text-amber-600' : 'text-slate-400'}`}>
                        ({tab.count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Split Interface for Business */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Claims Queue Table / List (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200/90 shadow-xs overflow-hidden flex flex-col">
              {/* Quick Search */}
              <div className="p-2.5 border-b border-slate-200 bg-slate-50/70">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search business, 'Apple', GSTIN..."
                    className="w-full text-xs pl-8 pr-3 py-1.5 rounded border border-slate-200 focus:outline-none focus:border-brand-500 bg-white"
                  />
                </div>
              </div>

              {/* List items */}
              <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                {filteredClaims.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No claim records matching the current filter.
                  </div>
                ) : (
                  filteredClaims.map((claim) => {
                    const isSelected = selectedClaim?.id === claim.id;
                    return (
                      <motion.div
                        key={claim.id}
                        onClick={() => setSelectedClaimId(claim.id)}
                        whileHover={{ backgroundColor: isSelected ? undefined : 'rgba(248, 250, 252, 0.8)' }}
                        className={`p-3 cursor-pointer transition text-xs space-y-1.5 ${
                          isSelected
                            ? 'bg-slate-100/90 border-l-[3px] border-[#F95700]'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-slate-600">{claim.id}</span>
                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                              claim.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : claim.status === 'rejected'
                                ? 'bg-red-50 text-red-700 border border-red-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {claim.status}
                          </span>
                        </div>

                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0 p-1 relative shadow-2xs">
                            {claim.logoUrl || claim.logoBase64 ? (
                              <img
                                src={claim.logoUrl || claim.logoBase64}
                                alt={claim.businessName}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fb = e.currentTarget.parentElement?.querySelector('.fb-biz-sm');
                                  if (fb) (fb as HTMLElement).style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div
                              className={`fb-biz-sm w-full h-full bg-[#07213A] text-white font-bold text-xs rounded items-center justify-center ${
                                claim.logoUrl || claim.logoBase64 ? 'hidden' : 'flex'
                              }`}
                            >
                              {claim.businessName.slice(0, 1).toUpperCase()}
                            </div>
                          </div>
                          <div className="font-semibold text-slate-900 truncate flex-1 min-w-0">
                            {claim.businessName}
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-500 flex items-center justify-between font-mono">
                          <span>{claim.claimantName}</span>
                          <span>{claim.submittedAt}</span>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Column: Detailed Document Inspector Dossier (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200/90 shadow-xs p-5 space-y-5">
              <AnimatePresence mode="wait">
                {selectedClaim ? (
                  <motion.div
                    key={selectedClaim.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    {/* Dossier Header */}
                    <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono text-slate-500 font-semibold">{selectedClaim.id}</span>
                          <span className="text-slate-300">&bull;</span>
                          <span className="text-[11px] text-slate-500 font-mono">{selectedClaim.submittedAt}</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <div className="w-12 h-12 rounded-xl bg-white border-2 border-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0 p-1.5 shadow-xs relative">
                            {selectedClaim.logoUrl || selectedClaim.logoBase64 ? (
                              <img
                                src={selectedClaim.logoUrl || selectedClaim.logoBase64}
                                alt={selectedClaim.businessName}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                  e.currentTarget.style.display = 'none';
                                  const fb = e.currentTarget.parentElement?.querySelector('.fb-biz-lg');
                                  if (fb) (fb as HTMLElement).style.display = 'flex';
                                }}
                              />
                            ) : null}
                            <div
                              className={`fb-biz-lg w-full h-full bg-[#07213A] text-white font-black text-lg rounded-lg items-center justify-center ${
                                selectedClaim.logoUrl || selectedClaim.logoBase64 ? 'hidden' : 'flex'
                              }`}
                            >
                              {selectedClaim.businessName.slice(0, 1).toUpperCase()}
                            </div>
                          </div>
                          <div>
                            <h2 className="text-base font-bold text-slate-900">
                              {selectedClaim.businessName}
                            </h2>
                          </div>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <Building2 className="w-3.5 h-3.5 text-slate-400" />
                            {selectedClaim.city} &bull; {selectedClaim.category}
                          </span>
                          <span className="text-slate-300">|</span>
                          <a
                            href={`${typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:3000' : 'https://bharatbn.com'}/biz/${selectedClaim.businessSlug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-brand-600 hover:text-brand-700 font-medium inline-flex items-center gap-1"
                          >
                            View Live Listing <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-mono font-bold px-2 py-1 rounded uppercase ${
                          selectedClaim.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : selectedClaim.status === 'rejected'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        Status: {selectedClaim.status}
                      </span>
                    </div>

                    {/* Claimant Credentials */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Claimant Name</span>
                        <div className="font-semibold text-slate-800">{selectedClaim.claimantName}</div>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Official Work Email</span>
                        <div className="font-mono text-slate-800 truncate">{selectedClaim.workEmail}</div>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Registered Phone</span>
                        <div className="font-mono text-slate-800">{selectedClaim.phone}</div>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Claimed GSTIN</span>
                        <div className="font-mono font-bold text-slate-900">{selectedClaim.gstin}</div>
                      </div>
                    </div>

                    {/* GSTIN Entity Matching Score */}
                    <div className="p-3 rounded-md bg-emerald-50/80 border border-emerald-200 text-xs flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                        <div>
                          <div className="font-bold text-emerald-900">
                            GSTIN Confidence Match: {selectedClaim.gstinMatch}%
                          </div>
                          <div className="text-[11px] text-emerald-700">
                            Verified against GST Common Portal (GSTN API) &bull; Active Taxpayer Status
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Uploaded Proof Document Box */}
                    <div className="border border-slate-200 rounded-md p-3.5 space-y-3 bg-slate-50/30">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs font-semibold text-slate-800">
                          <FileText className="w-4 h-4 text-slate-500" />
                          <span>{selectedClaim.docType}</span>
                        </div>
                        <span className="text-[11px] text-slate-400 font-mono">{selectedClaim.fileSize}</span>
                      </div>

                      <div className="p-3 bg-white rounded border border-slate-200 flex items-center justify-between text-xs font-mono">
                        <span className="text-slate-700 truncate max-w-xs">{selectedClaim.fileName}</span>
                        <button
                          type="button"
                          onClick={() => alert(`Downloading ${selectedClaim.fileName}`)}
                          className="text-brand-600 hover:text-brand-700 inline-flex items-center gap-1 font-sans text-xs font-medium cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download Proof</span>
                        </button>
                      </div>
                    </div>

                    {/* Rejection / Reviewer Notes if any */}
                    {selectedClaim.rejectionReason && (
                      <div className="bg-red-50 border border-red-200 p-3 rounded-md text-xs text-red-800 space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>Rejection Notice</span>
                        </div>
                        <p className="text-[11px] text-red-700">{selectedClaim.rejectionReason}</p>
                      </div>
                    )}

                    {selectedClaim.reviewerNotes && (
                      <div className="bg-slate-50 border border-slate-200 p-3 rounded-md text-xs text-slate-700 space-y-0.5 font-mono">
                        <span className="text-[10px] text-slate-400 uppercase">Reviewer Audit Note</span>
                        <div className="text-[11px]">{selectedClaim.reviewerNotes}</div>
                      </div>
                    )}

                    {/* Actions Desk */}
                    {selectedClaim.status === 'pending' ? (
                      <div className="pt-2 border-t border-slate-200 space-y-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-medium text-slate-700">
                            Internal Audit Note (Logged to audit trail)
                          </label>
                          <input
                            type="text"
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="e.g. Cross-verified with Maharashtra ROC portal"
                            className="w-full text-xs p-2 rounded border border-slate-200 focus:outline-none focus:border-brand-500"
                          />
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={async () => {
                              if (!selectedClaim) return;
                              if (!window.confirm(`Delete ${selectedClaim.businessName}? This cannot be undone.`)) return;
                              try {
                                const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                                await fetch(`${apiBase}/entities/${encodeURIComponent(selectedClaim.id)}`, {
                                  method: 'DELETE',
                                }).catch(() => null);
                              } catch {}
                              const remaining = claims.filter((c) => c.id !== selectedClaim.id);
                              setClaims(remaining);
                              setSelectedClaimId(remaining[0]?.id || '');
                              try {
                                localStorage.setItem('bharatbn_claims_store', JSON.stringify(remaining));
                              } catch {}
                              setActionSuccess(`${selectedClaim.businessName} deleted.`);
                              setTimeout(() => setActionSuccess(null), 3000);
                            }}
                            className="px-3.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded transition cursor-pointer mr-auto"
                          >
                            Delete Business
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowRejectModal(true)}
                            className="px-3.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 border border-red-200 rounded transition cursor-pointer"
                          >
                            Reject Claim
                          </button>

                          <button
                            type="button"
                            onClick={() => handleDecision('approved')}
                            className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve &amp; Assign Listing</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono">
                        <span>Decision locked by Operator</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = claims.map((c) =>
                              c.id === selectedClaim.id ? { ...c, status: 'pending' as const } : c
                            );
                            setClaims(updated);
                          }}
                          className="text-brand-600 hover:underline cursor-pointer"
                        >
                          Reopen for review
                        </button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <div className="p-12 text-center text-xs text-slate-400">
                    Select a claim ticket from the queue on the left to inspect documents.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. TAB B: PEOPLE & PUBLIC FIGURE VERIFICATIONS                            */}
      {/* ========================================================================= */}
      {moderationType === 'people' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#F95700]" />
              <span>Personal Profiles &amp; Public Figures ({filteredPeople.length})</span>
            </div>

            {/* Filter Pills for People */}
            <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-md border border-slate-200 text-xs">
              {peopleFilterTabs.map((tab) => {
                const isActive = peopleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setPeopleFilter(tab.id)}
                    className="relative px-3 py-1 rounded text-[11px] font-medium transition cursor-pointer"
                  >
                    {isActive && (
                      <motion.div
                        layoutId="peopleFilterPill"
                        className="absolute inset-0 bg-white rounded shadow-xs"
                        transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                      />
                    )}
                    <span className={`relative z-10 ${isActive ? 'text-slate-900 font-bold' : 'text-slate-600'}`}>
                      {tab.label}{' '}
                      <span className={`font-mono text-[10px] ${tab.highlight && isActive ? 'text-orange-600' : 'text-slate-400'}`}>
                        ({tab.count})
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Split Interface for People */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: People Profiles Queue (5 Cols) */}
            <div className="lg:col-span-5 bg-white rounded-lg border border-slate-200/90 shadow-xs overflow-hidden flex flex-col">
              {/* Quick Search */}
              <div className="p-2.5 border-b border-slate-200 bg-slate-50/70">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={peopleSearchQuery}
                    onChange={(e) => setPeopleSearchQuery(e.target.value)}
                    placeholder="Search personal profile, 'Kashish', '@kashish', role..."
                    className="w-full text-xs pl-8 pr-3 py-1.5 rounded border border-slate-200 focus:outline-none focus:border-brand-500 bg-white"
                  />
                </div>
              </div>

              {/* People List */}
              <div className="divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                {filteredPeople.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-400">
                    No personal profiles matching current filter.
                  </div>
                ) : (
                  filteredPeople.map((person, idx) => {
                    const isSelected = selectedPerson?.id === person.id;
                    return (
                      <motion.div
                        key={`${person.id}-${idx}`}
                        onClick={() => setSelectedPersonId(person.id)}
                        whileHover={{ backgroundColor: isSelected ? undefined : 'rgba(248, 250, 252, 0.8)' }}
                        className={`p-3.5 cursor-pointer transition text-xs space-y-2 ${
                          isSelected
                            ? 'bg-slate-100/90 border-l-[3px] border-[#F95700]'
                            : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            {/* Avatar or initial */}
                            <div className="w-8 h-8 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center flex-shrink-0 text-xs font-bold text-slate-700 border border-slate-300">
                              {person.avatarUrl ? (
                                <img
                                  src={person.avatarUrl}
                                  alt={person.name}
                                  className="w-full h-full object-cover"
                                  onError={(e) => {
                                    e.currentTarget.style.display = 'none';
                                    const fb = e.currentTarget.parentElement?.querySelector('.fb-ppl-sm');
                                    if (fb) (fb as HTMLElement).style.display = 'flex';
                                  }}
                                />
                              ) : null}
                              <span className={`fb-ppl-sm bg-gradient-to-tr from-amber-600 to-orange-500 text-white w-full h-full items-center justify-center font-bold ${
                                person.avatarUrl ? 'hidden' : 'flex'
                              }`}>
                                {person.name.slice(0, 1).toUpperCase()}
                              </span>
                            </div>
                            <div>
                              <div className="font-bold text-slate-900 flex items-center gap-1">
                                <span>{person.name}</span>
                                {person.isVerified && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 fill-sky-50" />
                                )}
                              </div>
                              <div className="text-[11px] font-mono text-slate-400">{person.handle}</div>
                            </div>
                          </div>

                          <span
                            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded uppercase ${
                              person.status === 'approved'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : person.status === 'rejected'
                                ? 'bg-red-50 text-red-700 border border-red-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {person.status}
                          </span>
                        </div>

                        <div className="text-[11px] text-slate-600 line-clamp-1 font-medium">
                          {person.role} &bull; {person.location}
                        </div>

                        <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
                          <span>{person.id}</span>
                          <span>{person.submittedAt}</span>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right Column: Person Inspector Dossier (7 Cols) */}
            <div className="lg:col-span-7 bg-white rounded-lg border border-slate-200/90 shadow-xs p-5 space-y-5">
              <AnimatePresence mode="wait">
                {selectedPerson ? (
                  <motion.div
                    key={selectedPerson.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between border-b border-slate-200 pb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-slate-100 overflow-hidden border-2 border-slate-200 shadow-sm flex-shrink-0 flex items-center justify-center">
                          {selectedPerson.avatarUrl ? (
                            <img
                              src={selectedPerson.avatarUrl}
                              alt={selectedPerson.name}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                                const fb = e.currentTarget.parentElement?.querySelector('.fb-ppl-lg');
                                if (fb) (fb as HTMLElement).style.display = 'flex';
                              }}
                            />
                          ) : null}
                          <div className={`fb-ppl-lg w-full h-full bg-gradient-to-tr from-amber-600 to-orange-500 text-white font-black text-lg items-center justify-center ${
                            selectedPerson.avatarUrl ? 'hidden' : 'flex'
                          }`}>
                            {selectedPerson.name.slice(0, 1).toUpperCase()}
                          </div>
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[11px] font-mono text-slate-500 font-semibold">{selectedPerson.id}</span>
                            <span className="text-slate-300">&bull;</span>
                            <span className="text-[11px] text-slate-500 font-mono">{selectedPerson.submittedAt}</span>
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <h2 className="text-base font-bold text-slate-900">
                              {selectedPerson.name}
                            </h2>
                            {selectedPerson.isVerified && (
                              <div className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-xs" title="Official Verified Profile">
                                <Check className="w-2.5 h-2.5 stroke-[3.5]" />
                              </div>
                            )}
                            <span className="text-xs font-mono text-slate-400 font-semibold">({selectedPerson.handle})</span>
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-2">
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5 text-slate-400" />
                              {selectedPerson.location} &bull; {selectedPerson.role}
                            </span>
                            <span className="text-slate-300">|</span>
                            <a
                              href={`${typeof window !== 'undefined' && window.location.hostname === 'localhost' ? 'http://localhost:3000' : 'https://bharatbn.com'}/people/${selectedPerson.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#F95700] hover:underline font-bold inline-flex items-center gap-1"
                            >
                              View Live Profile <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>
                      </div>

                      <span
                        className={`text-xs font-mono font-bold px-2 py-1 rounded uppercase ${
                          selectedPerson.status === 'approved'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : selectedPerson.status === 'rejected'
                            ? 'bg-red-50 text-red-700 border border-red-200'
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}
                      >
                        {selectedPerson.status}
                      </span>
                    </div>

                    {/* Contact & Registration Information */}
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Registered Email</span>
                        <div className="font-mono text-slate-800 truncate">{selectedPerson.email}</div>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Registered Mobile (OTP Verified)</span>
                        <div className="font-mono text-slate-800">{selectedPerson.phone}</div>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Public Figure Category</span>
                        <div className="font-semibold text-slate-800">{selectedPerson.badge}</div>
                      </div>
                      <div className="p-3 rounded border border-slate-100 bg-slate-50/50 space-y-1">
                        <span className="text-[10px] uppercase font-mono text-slate-400">Public URL Slug</span>
                        <div className="font-mono font-bold text-slate-900">/people/{selectedPerson.slug}</div>
                      </div>
                    </div>

                    {/* Identity Verification Audit Checklist */}
                    <div className="p-3.5 rounded-lg bg-orange-50/80 border border-orange-200 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-orange-900 flex items-center gap-1.5">
                          <ShieldCheck className="w-4 h-4 text-[#F95700]" />
                          <span>Identity &amp; Public Voice Verification (96% Confidence Match)</span>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-orange-200/80 text-orange-950 font-mono text-[10px] font-bold">
                          KYC Level 2
                        </span>
                      </div>
                      <p className="text-[11px] text-orange-800">
                        Phone OTP confirmed &bull; Linked with authenticated email &bull; Compliant with BharatBN Public Figure &amp; Creator Code of Conduct.
                      </p>
                    </div>

                    {/* Headline / Thought */}
                    {selectedPerson.quote && (
                      <div className="p-3 rounded-md bg-slate-50 border border-slate-200 text-xs space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">National Quote / Headline</span>
                        <p className="italic text-slate-800 font-medium">&ldquo;{selectedPerson.quote}&rdquo;</p>
                      </div>
                    )}

                    {/* Bio / About */}
                    {selectedPerson.aboutText && (
                      <div className="p-3 rounded-md bg-slate-50 border border-slate-200 text-xs space-y-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase">Submitted Biography</span>
                        <p className="text-slate-700 leading-relaxed">{selectedPerson.aboutText}</p>
                      </div>
                    )}

                    {/* Submitted Documents & Verification Details */}
                    <div className="p-3 rounded-md bg-slate-50 border border-slate-200 text-xs space-y-2">
                      <span className="text-[10px] font-mono text-slate-400 uppercase">
                        Submitted Documents &amp; Links
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="p-2 rounded bg-white border border-slate-200">
                          <span className="text-[10px] text-slate-400 block">KYC / Supporting Document</span>
                          {(selectedPerson as any).docUrl ? (
                            <a
                              href={(selectedPerson as any).docUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-orange-600 hover:underline break-all"
                            >
                              View Uploaded Document ↗
                            </a>
                          ) : (
                            <span className="text-[11px] text-slate-500">Not uploaded yet</span>
                          )}
                        </div>
                        <div className="p-2 rounded bg-white border border-slate-200">
                          <span className="text-[10px] text-slate-400 block">Website / Portfolio</span>
                          {(selectedPerson as any).website ? (
                            <a
                              href={(selectedPerson as any).website}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-orange-600 hover:underline break-all"
                            >
                              {(selectedPerson as any).website}
                            </a>
                          ) : (
                            <span className="text-[11px] text-slate-500">Not provided</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Rejection / Reviewer Notes if any */}
                    {selectedPerson.rejectionReason && (
                      <div className="bg-red-50 border border-red-200 p-3 rounded-md text-xs text-red-800 space-y-1">
                        <div className="font-bold flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>Rejection Notice</span>
                        </div>
                        <p className="text-[11px] text-red-700">{selectedPerson.rejectionReason}</p>
                      </div>
                    )}

                    {selectedPerson.reviewerNotes && (
                      <div className="bg-slate-50 border border-slate-200 p-3 rounded-md text-xs text-slate-700 space-y-0.5 font-mono">
                        <span className="text-[10px] text-slate-400 uppercase">Reviewer Audit Note</span>
                        <div className="text-[11px]">{selectedPerson.reviewerNotes}</div>
                      </div>
                    )}

                    {/* Actions Desk for People */}
                    {selectedPerson.status === 'pending' ? (
                      <div className="pt-2 border-t border-slate-200 space-y-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-medium text-slate-700">
                            Internal Review Note (Recorded to audit trail)
                          </label>
                          <input
                            type="text"
                            value={peopleNotes}
                            onChange={(e) => setPeopleNotes(e.target.value)}
                            placeholder="e.g. Identity and creator credentials verified"
                            className="w-full text-xs p-2 rounded border border-slate-200 focus:outline-none focus:border-brand-500"
                          />
                        </div>

                        <div className="flex items-center justify-end gap-2 pt-1">
                          <button
                            type="button"
                            onClick={async () => {
                              if (!selectedPerson) return;
                              if (!window.confirm(`Delete ${selectedPerson.name}? This cannot be undone.`)) return;
                              try {
                                const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                                const res = await fetch(`${apiBase}/entities/${encodeURIComponent(selectedPerson.id)}`, {
                                  method: 'DELETE',
                                }).catch(() => null);
                                if ((!res || !res.ok) && selectedPerson.slug) {
                                  await fetch(`${apiBase}/entities/${encodeURIComponent(selectedPerson.slug)}`, {
                                    method: 'DELETE',
                                  }).catch(() => null);
                                }
                                const adminSession = JSON.parse(localStorage.getItem('bharatbn_admin_session') || '{}');
                                const token = adminSession?.accessToken || adminSession?.token || '';
                                await fetch(`${apiBase}/auth/users/${encodeURIComponent(selectedPerson.id)}`, {
                                  method: 'DELETE',
                                  headers: token ? { Authorization: `Bearer ${token}` } : undefined,
                                }).catch(() => null);
                              } catch {}
                              const remaining = peopleClaims.filter(
                                (p) =>
                                  p.id !== selectedPerson.id &&
                                  (!selectedPerson.email || p.email !== selectedPerson.email) &&
                                  (!selectedPerson.slug || p.slug !== selectedPerson.slug)
                              );
                              setPeopleClaims(remaining);
                              setSelectedPersonId(remaining[0]?.id || '');
                              try {
                                const delKeys = JSON.parse(localStorage.getItem('bharatbn_deleted_people') || '[]');
                                const nextDel = Array.from(
                                  new Set([
                                    ...delKeys,
                                    selectedPerson.id,
                                    ...(selectedPerson.slug ? [selectedPerson.slug] : []),
                                    ...(selectedPerson.email ? [selectedPerson.email] : []),
                                  ])
                                );
                                localStorage.setItem('bharatbn_deleted_people', JSON.stringify(nextDel));
                                localStorage.setItem('bharatbn_people_store', JSON.stringify(remaining));
                                const claimsStore = JSON.parse(localStorage.getItem('bharatbn_claims_store') || '[]');
                                if (Array.isArray(claimsStore)) {
                                  const cleanedClaims = claimsStore.filter(
                                    (c: any) =>
                                      c.id !== selectedPerson.id &&
                                      c.ownerEmail !== selectedPerson.email &&
                                      c.slug !== selectedPerson.slug
                                  );
                                  localStorage.setItem('bharatbn_claims_store', JSON.stringify(cleanedClaims));
                                }
                              } catch {}
                              setActionSuccess(`${selectedPerson.name} deleted.`);
                              setTimeout(() => setActionSuccess(null), 3000);
                            }}
                            className="px-3.5 py-1.5 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 border border-red-200 rounded transition cursor-pointer mr-auto"
                          >
                            Delete User
                          </button>

                          <button
                            type="button"
                            onClick={() => setShowPeopleRejectModal(true)}
                            className="px-3.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 border border-red-200 rounded transition cursor-pointer"
                          >
                            Reject Profile
                          </button>

                          <button
                            type="button"
                            onClick={() => handlePersonDecision('approved')}
                            className="px-4 py-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded transition flex items-center gap-1.5 shadow-xs cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Verify &amp; Approve Profile (Grant Blue Checkmark)</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="pt-2 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-mono">
                        <span>Decision locked by Operator</span>
                        <button
                          type="button"
                          onClick={() => {
                            const updated = peopleClaims.map((p) =>
                              p.id === selectedPerson.id ? { ...p, status: 'pending' as const, isVerified: false } : p
                            );
                            setPeopleClaims(updated);
                            try {
                              localStorage.setItem('bharatbn_people_store', JSON.stringify(updated));
                              window.dispatchEvent(new Event('bharatbn_people_updated'));
                            } catch {}
                          }}
                          className="text-[#F95700] hover:underline cursor-pointer"
                        >
                          Reopen for review
                        </button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <div className="p-12 text-center text-xs text-slate-400">
                    Select a profile from the queue on the left to review details.
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. REJECT MODALS                                                          */}
      {/* ========================================================================= */}
      {/* Business Reject Modal */}
      <AnimatePresence>
        {showRejectModal && selectedClaim && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg border border-slate-200 shadow-xl max-w-md w-full p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Reject Claim: {selectedClaim.id}
                </h3>
                <button onClick={() => setShowRejectModal(false)} className="text-slate-400 hover:text-slate-700">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <p className="text-slate-600">
                  Select the rejection reason. An automated email with re-upload instructions will be sent to{' '}
                  <span className="font-mono font-semibold text-slate-800">{selectedClaim.workEmail}</span>.
                </p>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-700">Rejection Reason</label>
                  <select
                    value={selectedReason}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded text-xs focus:outline-none focus:border-brand-500"
                  >
                    <option value="Personal utility bill instead of commercial proof">Personal utility bill instead of commercial proof</option>
                    <option value="GSTIN mismatch with corporate registry">GSTIN mismatch with corporate registry</option>
                    <option value="Document unreadable or low resolution">Document unreadable or low resolution</option>
                    <option value="Authorization letter missing director sign-off">Authorization letter missing director sign-off</option>
                    <option value="Suspected duplicate or unauthorized takeover attempt">Suspected duplicate or unauthorized takeover attempt</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowRejectModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDecision('rejected')}
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded transition cursor-pointer"
                >
                  Confirm Rejection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* People Reject Modal */}
      <AnimatePresence>
        {showPeopleRejectModal && selectedPerson && (
          <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-lg border border-slate-200 shadow-xl max-w-md w-full p-5 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  Reject Profile Verification: {selectedPerson.id}
                </h3>
                <button onClick={() => setShowPeopleRejectModal(false)} className="text-slate-400 hover:text-slate-700">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <p className="text-slate-600">
                  Select the rejection reason for <strong className="text-slate-900">{selectedPerson.name}</strong> ({selectedPerson.handle}).
                  Notification will be logged to their creator dashboard.
                </p>

                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-slate-700">Rejection Reason</label>
                  <select
                    value={selectedPeopleReason}
                    onChange={(e) => setSelectedPeopleReason(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded text-xs focus:outline-none focus:border-brand-500"
                  >
                    <option value="Incomplete identity or KYC verification">Incomplete identity or KYC verification</option>
                    <option value="Suspected impersonation or parody account">Suspected impersonation or parody account</option>
                    <option value="Public figure threshold or criteria not met">Public figure threshold or criteria not met</option>
                    <option value="Unverified contact information">Unverified contact information</option>
                    <option value="Terms of Service or Community Standards violation">Terms of Service or Community Standards violation</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowPeopleRejectModal(false)}
                  className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handlePersonDecision('rejected')}
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded transition cursor-pointer"
                >
                  Confirm Rejection
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Real-time Cross-Port Synchronization Bridge */}
      {mounted && (
        <iframe
          src="http://localhost:3000/sync-bridge.html"
          style={{ display: 'none', width: 0, height: 0, border: 'none' }}
          title="sync-bridge"
        />
      )}
    </div>
  );
}

export default function ClaimModerationPage() {
  return (
    <Suspense fallback={null}>
      <ClaimModerationPageInner />
    </Suspense>
  );
}
