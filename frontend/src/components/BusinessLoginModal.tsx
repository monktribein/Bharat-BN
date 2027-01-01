'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import {
  X,
  Building2,
  User,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  registerUser,
  loginUser,
  sendOtp,
  verifyOtp,
  createEntity,
  setStoredAccessToken,
} from '@/lib/entityApi';

interface BusinessLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'signup';
  onLoginSuccess?: (session: any) => void;
}

const BUSINESS_CATEGORIES: Record<string, string[]> = {
  'Health & Medical': [
    'Hospital',
    'Nursing Home',
    'Clinic',
    'Dental Clinic',
    'Diagnostic & Ultrasound Lab',
    'Pharmacy & Medical Store',
    'Ayurveda & Homeopathy',
  ],
  'Manufacturing & Industrial': [
    'Precision Manufacturing',
    'CNC & Engineering',
    'Packaging & Printing',
    'Textiles & Garments',
  ],
  'IT, Software & Digital': [
    'Software & SaaS',
    'Web & App Development',
    'Digital Marketing',
    'IT Hardware & Support',
  ],
  'Legal, CA & Consulting': [
    'CA & Tax Audit',
    'Law Firm & Advocates',
    'Business Consulting',
  ],
  'Real Estate & Construction': [
    'Builders & Developers',
    'Property Consultants',
    'Interior & Architecture',
  ],
  'Retail, Food & Hospitality': [
    'Restaurants & Cafes',
    'Hotels & Resorts',
    'Grocery & Supermarkets',
    'Fashion & Electronics',
  ],
  'Education & Training': [
    'Coaching Centres',
    'Skill & Vocational Training',
    'Preschools & Daycare',
  ],
  'Automobile & Logistics': [
    'EV Dealerships',
    'Automobile Service Centres',
    'Transport & Cold Chain',
  ],
};

export default function BusinessLoginModal({
  isOpen,
  onClose,
  initialMode = 'login',
  onLoginSuccess,
}: BusinessLoginModalProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [accountType, setAccountType] = useState<'person' | 'business' | 'ngo' | 'gov' | 'institution' | 'temple'>('person');
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [businessCategory, setBusinessCategory] = useState<string>('Health & Medical');
  const [businessSubcategory, setBusinessSubcategory] = useState<string>('Nursing Home');

  // Simple Form States
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [emailOrPhone, setEmailOrPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [devOtpHint, setDevOtpHint] = useState<string | null>(null);
  const [isSendingOtp, setIsSendingOtp] = useState(false);

  useEffect(() => {
    setMounted(true);
    setMode(initialMode);
    setErrorMessage(null);
    setOtpSent(false);
    setOtpVerified(false);
    setOtpCode('');
    setDevOtpHint(null);
  }, [initialMode, isOpen]);

  const handleSendOtp = async () => {
    setErrorMessage(null);
    const targetEmail = emailOrPhone.trim();
    if (!targetEmail || !targetEmail.includes('@')) {
      setErrorMessage('Please enter a valid Email Address to receive OTP.');
      return;
    }
    setIsSendingOtp(true);
    try {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL ||
        (typeof window !== 'undefined' && window.location.hostname === 'localhost'
          ? 'http://localhost:4000/api/v1'
          : 'https://bharatbn.com/api/v1');
      const usersRes = await fetch(`${apiBase}/auth/users`).catch(() => null);
      if (usersRes && usersRes.ok) {
        const usersList = await usersRes.json();
        const cleanPhone = phone.replace(/\D/g, '');
        const exists = Array.isArray(usersList)
          ? usersList.find(
              (u: any) =>
                (u.email && u.email.toLowerCase() === targetEmail.toLowerCase()) ||
                (cleanPhone && u.phone && u.phone.replace(/\D/g, '') === cleanPhone)
            )
          : null;
        if (exists) {
          setErrorMessage('This email or mobile number is already registered. Please Log In.');
          setIsSendingOtp(false);
          return;
        }
      }
      const res = await sendOtp(targetEmail);
      setOtpSent(true);
      setOtpVerified(false);
      setDevOtpHint(res.devOtp || null);
    } catch (err: any) {
      setErrorMessage(err?.message || 'Could not send OTP.');
    } finally {
      setIsSendingOtp(false);
    }
  };

  if (!isOpen || !mounted) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const inputContact = emailOrPhone.trim();
    const inputPass = password.trim();

    if (mode === 'signup' && !name.trim()) {
      setErrorMessage('Please enter your Full Name.');
      return;
    }

    if (mode === 'signup' && !phone.trim()) {
      setErrorMessage('Please enter your Mobile Number.');
      return;
    }

    if (mode === 'signup' && (!inputContact || !inputContact.includes('@'))) {
      setErrorMessage('Please enter a valid Email Address.');
      return;
    }

    if (!inputContact) {
      setErrorMessage('Please enter your Email or Phone number.');
      return;
    }

    if (!inputPass) {
      setErrorMessage('Please enter your password.');
      return;
    }

    if (mode === 'signup') {
      const cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone.length !== 10) {
        setErrorMessage('Please enter a valid 10-digit mobile number.');
        return;
      }
    }

    if (mode === 'signup' && !otpVerified) {
      if (!otpSent) {
        setErrorMessage(null);
        await handleSendOtp();
        return;
      }
      if (!otpCode.trim()) {
        setErrorMessage('Please enter the 6-digit OTP sent to your email.');
        return;
      }
      try {
        await verifyOtp(emailOrPhone.trim(), otpCode.trim());
        setOtpVerified(true);
      } catch (err: any) {
        setErrorMessage(err?.message || 'Invalid OTP');
        return;
      }
    }

    setIsSubmitting(true);

    let authUser: any = null;
    try {
      if (mode === 'login') {
        const authRes = await loginUser({
          identifier: inputContact,
          password: inputPass,
        });
        if (authRes?.accessToken) {
          setStoredAccessToken(authRes.accessToken);
          const cleanSlug = name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
          try {
            const backendEntityType =
              accountType === 'gov'
                ? 'government'
                : accountType === 'ngo' || accountType === 'temple'
                  ? 'association'
                  : accountType === 'institution'
                    ? 'institution'
                    : accountType === 'business'
                      ? 'business'
                      : 'person';
            const entityRole =
              accountType === 'temple'
                ? 'Temple / Ashram / Dharamshala'
                : accountType === 'gov'
                  ? 'Government Office'
                  : accountType === 'ngo'
                    ? 'NGO / Non-Profit'
                    : accountType === 'institution'
                      ? 'Institution / University'
                      : accountType === 'business'
                        ? 'Business / Enterprise'
                        : 'Creator & Professional';
            await createEntity(authRes.accessToken, {
              type: backendEntityType,
              name: name.trim(),
              slug: cleanSlug || undefined,
              categorySlug:
                accountType === 'business'
                  ? businessCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                  : undefined,
              profile: {
                email: inputContact,
                phone: phone.replace(/\D/g, ''),
                handle: cleanSlug ? `@${cleanSlug}` : undefined,
                role:
                  accountType === 'business'
                    ? `${businessCategory} • ${businessSubcategory}`
                    : entityRole,
                headline:
                  accountType === 'business'
                    ? `${businessSubcategory} (${businessCategory})`
                    : undefined,
                sections:
                  accountType === 'business'
                    ? { category: businessCategory, subcategory: businessSubcategory }
                    : undefined,
              },
            });
          } catch {}
        }
        authUser = authRes?.user || null;
      } else {
        const authRes = await registerUser({
          fullName: name.trim(),
          email: inputContact,
          phone: phone.replace(/\D/g, ''),
          password: inputPass,
        });
        if (authRes?.accessToken) {
          setStoredAccessToken(authRes.accessToken);
          const cleanSlug = name
            .trim()
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/(^-|-$)/g, '');
          try {
            const backendEntityType =
              accountType === 'gov'
                ? 'government'
                : accountType === 'ngo' || accountType === 'temple'
                  ? 'association'
                  : accountType === 'institution'
                    ? 'institution'
                    : accountType === 'business'
                      ? 'business'
                      : 'person';
            const entityRole =
              accountType === 'temple'
                ? 'Temple / Ashram / Dharamshala'
                : accountType === 'gov'
                  ? 'Government Office'
                  : accountType === 'ngo'
                    ? 'NGO / Non-Profit'
                    : accountType === 'institution'
                      ? 'Institution / University'
                      : accountType === 'business'
                        ? 'Business / Enterprise'
                        : 'Creator & Professional';
            await createEntity(authRes.accessToken, {
              type: backendEntityType,
              name: name.trim(),
              slug: cleanSlug || undefined,
              categorySlug:
                accountType === 'business'
                  ? businessCategory.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
                  : undefined,
              profile: {
                email: inputContact,
                phone: phone.replace(/\D/g, ''),
                handle: cleanSlug ? `@${cleanSlug}` : undefined,
                role:
                  accountType === 'business'
                    ? `${businessCategory} • ${businessSubcategory}`
                    : entityRole,
                headline:
                  accountType === 'business'
                    ? `${businessSubcategory} (${businessCategory})`
                    : undefined,
                sections:
                  accountType === 'business'
                    ? { category: businessCategory, subcategory: businessSubcategory }
                    : undefined,
              },
            });
          } catch {}
        }
        authUser = authRes?.user || null;
      }
    } catch (err: any) {
      setIsSubmitting(false);
      setErrorMessage(
        err?.message ||
          (mode === 'login' ? 'Invalid email or password.' : 'Registration failed. Please try again.')
      );
      return;
    }

    setTimeout(async () => {
      try {
        const cleanName =
          name.trim() ||
          authUser?.fullName ||
          inputContact.split('@')[0].replace(/[^a-z0-9]/gi, ' ').trim() ||
          (accountType === 'business' ? 'My Business' : 'User');

        const cleanSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

        let effectiveType = accountType;
        if (mode === 'login') {
          const emailLower = (inputContact || authUser?.email || '').toLowerCase().trim();
          const userId = authUser?.id || '';
          try {
            const apiBase =
              process.env.NEXT_PUBLIC_API_URL ||
              (typeof window !== 'undefined' && window.location.hostname === 'localhost'
                ? 'http://localhost:4000/api/v1'
                : 'https://bharatbn.com/api/v1');
            const entRes = await fetch(`${apiBase}/entities`).catch(() => null);
            if (entRes && entRes.ok) {
              const raw = await entRes.json().catch(() => []);
              const list: any[] = Array.isArray(raw) ? raw : raw?.data || raw?.items || [];
              const matched = list.find(
                (e: any) =>
                  (userId && (e.ownerUserId === userId || e.owner_user_id === userId)) ||
                  (emailLower && String(e.profile?.email || '').toLowerCase() === emailLower)
              );
              if (matched) {
                const t = String(matched.type || '').toLowerCase();
                const entName = String(matched.name || '').toLowerCase();
                const entRole = String(matched.profile?.role || '').toLowerCase();
                if (t === 'government') {
                  effectiveType = 'gov';
                } else if (t === 'institution') {
                  effectiveType = 'institution';
                } else if (t === 'business') {
                  effectiveType = 'business';
                } else if (t === 'association') {
                  const isTemple =
                    String(matched.id || '').startsWith('BBN-TMP') ||
                    /temple|mandir|ashram|dharamshala|iskon|isckon|iskcon/.test(entName) ||
                    /temple|mandir|ashram|dharamshala/.test(entRole);
                  effectiveType = isTemple ? 'temple' : 'ngo';
                } else {
                  effectiveType = 'person';
                }
              }
            }
          } catch {}
          if (effectiveType === 'person') {
            try {
              const templeRaw = localStorage.getItem('bharatbn_temple_profile_store');
              const govRaw = localStorage.getItem('bharatbn_gov_profile_store');
              const ngoRaw = localStorage.getItem('bharatbn_ngo_profile_store');
              const instRaw = localStorage.getItem('bharatbn_institution_profile_store');
              if (templeRaw && JSON.parse(templeRaw)?.contactEmail?.toLowerCase() === emailLower) {
                effectiveType = 'temple';
              } else if (govRaw && JSON.parse(govRaw)?.govEmail?.toLowerCase() === emailLower) {
                effectiveType = 'gov';
              } else if (ngoRaw && JSON.parse(ngoRaw)?.email?.toLowerCase() === emailLower) {
                effectiveType = 'ngo';
              } else if (instRaw && JSON.parse(instRaw)?.admissionsEmail?.toLowerCase() === emailLower) {
                effectiveType = 'institution';
              }
            } catch {}
          }
        }

        if (effectiveType === 'person') {
          // ================= PERSONAL PROFILE SESSION =================
          let matched: any = null;

          // Check stored people in localStorage (only during login)
          if (mode === 'login') {
            try {
              const stored = localStorage.getItem('bharatbn_people_store');
              if (stored) {
                const people = JSON.parse(stored);
                if (Array.isArray(people)) {
                  const search = inputContact.toLowerCase().replace(/^@/, '').trim();
                  const searchDigits = search.replace(/[^0-9]/g, '');
                  matched = people.find((p: any) => {
                    const em = (p.email || '').toLowerCase().trim();
                    const ph = (p.phone || '').replace(/[^0-9]/g, '');
                    const hdl = (p.handle || '').toLowerCase().replace(/^@/, '').trim();
                    return (
                      (em && em === search) ||
                      (hdl && hdl === search) ||
                      (searchDigits.length >= 6 && ph && ph.includes(searchDigits))
                    );
                  });
                }
              }
            } catch {}
          }

          // Default fallback profiles ONLY during login with exact demo credentials (never on signup)
          if (!matched && mode === 'login') {
            const low = inputContact.toLowerCase().trim();
            if (low === 'anand' || low === '@anandsahu' || low === 'anand-sahu' || low === 'anand@bharatbn.com') {
              matched = {
                id: 'BBN-PPL-ANAND-SAHU-001',
                name: 'Anand Sahu',
                slug: 'anand-sahu',
                handle: '@anandsahu',
                role: 'Nationalist Thinker & Speaker',
                avatarUrl: '/people/anand-sahu-avatar.jpg',
                coverUrl: '/people/anand-sahu-cover.jpg',
                isVerified: true,
              };
            } else if (low === 'kashish' || low === '@kashish' || low === 'kashish@bharatbn.com') {
              matched = {
                id: 'BBN-PPL-KASHISH-001',
                name: 'Kashish Saxena',
                slug: 'kashish',
                handle: '@kashish',
                role: 'Public Figure & Speaker',
                badge: 'Public Figure',
                location: 'noida',
                quote: 'hi',
                avatarUrl: '/people/kashish-avatar.png',
                coverUrl: '/people/kashish-cover.jpg',
                isVerified: true,
              };
            } else if (low === 'ai' || low === '@ai' || low === 'ai@bharatbn.com') {
              matched = {
                id: 'BBN-PPL-AI-001',
                name: 'AI',
                slug: 'ai',
                handle: '@ai',
                role: 'Autonomous AI Researcher & Platform Pioneer',
                avatarUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80',
                coverUrl: '/people/default-cover.svg',
                isVerified: false,
              };
            }
          }

          const session = {
            accountType: 'person',
            personId: matched?.id || `BBN-PPL-${Date.now().toString(36).toUpperCase()}`,
            name: matched?.name || cleanName,
            slug: matched?.slug || cleanSlug,
            handle: matched?.handle || `@${cleanSlug}`,
            role: matched?.role || 'Creator & Professional',
            badge: matched?.badge || 'Member',
            email: matched?.email || (inputContact.includes('@') ? inputContact : `${cleanSlug}@bharatbn.com`),
            avatarUrl: matched?.avatarUrl || '/people/default-avatar.svg',
            coverUrl: matched?.coverUrl || '/people/default-cover.svg',
            isVerified: matched ? matched.isVerified === true : false,
            status: matched ? 'approved' : 'pending',
          };

          // If signup, save to people store
          if (mode === 'signup') {
            try {
              const currentPeople = JSON.parse(localStorage.getItem('bharatbn_people_store') || '[]');
              currentPeople.unshift({
                ...session,
                email: inputContact.includes('@') ? inputContact : `${cleanSlug}@bharatbn.com`,
                phone: phone.trim() || (!inputContact.includes('@') ? inputContact : ''),
                followersCount: '0',
              });
              localStorage.setItem('bharatbn_people_store', JSON.stringify(currentPeople));
              window.dispatchEvent(new Event('bharatbn_people_updated'));
            } catch {}
          }

          localStorage.setItem('bharatbn_owner_session', JSON.stringify(session));
          window.dispatchEvent(new Event('bharatbn_auth_changed'));

          setLoginSuccess(true);
          setIsSubmitting(false);
          if (onLoginSuccess) onLoginSuccess(session);

          setTimeout(() => {
            onClose();
            setLoginSuccess(false);
            router.push('/dashboard/person');
          }, 600);
        } else if (effectiveType === 'gov' || effectiveType === 'ngo' || effectiveType === 'institution' || effectiveType === 'temple') {
          // ================= DEDICATED GOV / NGO / INSTITUTION SESSION (NO BUSINESS/APPLE MATCHING) =================
          const orgSession = {
            accountType: effectiveType,
            businessId: `BBN-${effectiveType.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
            businessName: cleanName,
            businessSlug: cleanSlug,
            ownerName: cleanName,
            ownerEmail: inputContact.includes('@') ? inputContact : `${cleanSlug}@bharatbn.in`,
            phone: phone.trim() || (!inputContact.includes('@') ? inputContact : ''),
            status: mode === 'signup' ? 'pending' : 'approved',
            isVerified: mode !== 'signup',
          };

          if (mode === 'signup') {
            try {
              const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
              const backendType =
                effectiveType === 'gov'
                  ? 'government'
                  : effectiveType === 'ngo' || effectiveType === 'temple'
                    ? 'association'
                    : 'institution';
              const token = localStorage.getItem('bharatbn_auth_token');
              fetch(`${apiBase}/entities`, {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  ...(token ? { Authorization: `Bearer ${token}` } : {}),
                },
                body: JSON.stringify({
                  type: backendType,
                  name: cleanName,
                  slug: cleanSlug,
                  status: 'pending_review',
                  email: orgSession.ownerEmail,
                  phone: orgSession.phone,
                }),
              }).catch(() => null);
            } catch {}
          }

          localStorage.setItem('bharatbn_owner_session', JSON.stringify(orgSession));
          window.dispatchEvent(new Event('bharatbn_auth_changed'));

          setLoginSuccess(true);
          setIsSubmitting(false);
          if (onLoginSuccess) onLoginSuccess(orgSession);

          setTimeout(() => {
            onClose();
            setLoginSuccess(false);
            router.push(
              effectiveType === 'gov'
                ? '/dashboard/gov'
                : effectiveType === 'ngo'
                  ? '/dashboard/ngo'
                  : effectiveType === 'temple'
                    ? '/dashboard/temple'
                    : '/dashboard/institution'
            );
          }, 600);
        } else {
          // ================= BUSINESS ACCOUNT SESSION =================
          let matchedBiz: any = null;

          // Check claims store
          try {
            const stored = localStorage.getItem('bharatbn_claims_store');
            if (stored) {
              const claims = JSON.parse(stored);
              if (Array.isArray(claims)) {
                matchedBiz = claims.find((c: any) => {
                  const em = (c.workEmail || c.email || '').toLowerCase();
                  const ph = (c.phone || '').replace(/[^0-9]/g, '');
                  const bName = (c.businessName || '').toLowerCase();
                  const search = inputContact.toLowerCase();
                  return em === search || bName === search || (ph && ph.includes(search.replace(/[^0-9]/g, '')));
                });
              }
            }
          } catch {}

          if (!matchedBiz) {
            const low = inputContact.toLowerCase();
            if (low.includes('apple')) {
              matchedBiz = {
                id: 'BBN-CLM-799760',
                businessName: 'Apple',
                businessSlug: 'apple',
                ownerName: 'Kashish Saxena',
                logoUrl: '/apple-logo.svg',
                status: mode === 'signup' ? 'pending' : 'approved',
            isVerified: mode !== 'signup',
              };
            } else if (low.includes('cad') || low.includes('choco')) {
              matchedBiz = {
                id: 'BBN-CLM-982104',
                businessName: 'Choco Delights & Confectionery (Cadboury)',
                businessSlug: 'choco-delights-confectionery-cadboury',
                status: mode === 'signup' ? 'pending' : 'approved',
            isVerified: mode !== 'signup',
              };
            }
          }

          const ownerSession = {
            accountType,
            businessId: (mode === 'login' ? matchedBiz?.id : undefined) || `BBN-CLM-${Date.now().toString(36).toUpperCase()}`,
            businessName: (mode === 'login' ? matchedBiz?.businessName : undefined) || cleanName,
            businessSlug: (mode === 'login' ? matchedBiz?.businessSlug : undefined) || cleanSlug,
            ownerName: (mode === 'login' ? matchedBiz?.ownerName : undefined) || cleanName,
            ownerEmail: inputContact.includes('@') ? inputContact : `${cleanSlug}@business.in`,
            phone: phone.trim() || (!inputContact.includes('@') ? inputContact : ''),
            category:
              mode === 'signup' && accountType === 'business'
                ? `${businessCategory} • ${businessSubcategory}`
                : matchedBiz?.category || undefined,
            status: mode === 'signup' ? 'pending' : 'approved',
            isVerified: mode !== 'signup',
            logoUrl:
              (mode === 'login' ? matchedBiz?.logoUrl : undefined) ||
              (cleanName.toLowerCase() === 'apple' ? '/apple-logo.svg' : undefined),
          };

          // If signup, save to claims store & persist to Supabase entities
          if (mode === 'signup') {
            try {
              const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
              fetch(`${apiBase}/entities`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  type:
                    accountType === 'gov'
                      ? 'government'
                      : accountType === 'ngo' || accountType === 'temple'
                        ? 'association'
                        : accountType,
                  name: cleanName,
                  slug: cleanSlug,
                  status: 'pending_review',
                  email: ownerSession.ownerEmail,
                  phone: ownerSession.phone,
                }),
              }).catch(() => null);

              const currentClaims = JSON.parse(localStorage.getItem('bharatbn_claims_store') || '[]');
              currentClaims.unshift({
                ...ownerSession,
                status: 'pending',
                category:
                  accountType === 'ngo'
                    ? 'NGO & Non-Profit'
                    : accountType === 'gov'
                      ? 'Government'
                      : accountType === 'institution'
                        ? 'Institution'
                        : accountType === 'temple'
                          ? 'Temple & Ashram'
                          : `${businessCategory} • ${businessSubcategory}`,
                isVerified: false,
                rating: 4.8,
                reviewsCount: 1,
              });
              localStorage.setItem('bharatbn_claims_store', JSON.stringify(currentClaims));
              window.dispatchEvent(new Event('bharatbn_claims_updated'));
            } catch {}
          }

          localStorage.setItem('bharatbn_owner_session', JSON.stringify(ownerSession));
          window.dispatchEvent(new Event('bharatbn_auth_changed'));

          setLoginSuccess(true);
          setIsSubmitting(false);
          if (onLoginSuccess) onLoginSuccess(ownerSession);

          setTimeout(() => {
            onClose();
            setLoginSuccess(false);
            const targetRoute =
              accountType === 'ngo'
                ? '/dashboard/ngo'
                : accountType === 'gov'
                  ? '/dashboard/gov'
                  : accountType === 'institution'
                    ? '/dashboard/institution'
                    : accountType === 'temple'
                      ? '/dashboard/temple'
                      : '/dashboard';
            router.push(targetRoute);
          }, 600);
        }
      } catch (err) {
        setIsSubmitting(false);
        setErrorMessage('Something went wrong. Please try again.');
      }
    }, 400);
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150 overflow-y-auto"
    >
      <motion.div
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ duration: 0.15 }}
        className="w-full max-w-sm bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden my-auto"
      >
        {/* Simple Header */}
        <div className="p-5 pb-3 flex items-center justify-between border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              {mode === 'login' ? 'Log In' : 'Sign Up'}
            </h2>
            <p className="text-xs text-slate-500">
              BharatBN Account
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-5">
          {loginSuccess ? (
            <div className="py-8 text-center space-y-2 animate-in zoom-in-95 duration-150">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-base font-bold text-slate-900">
                {mode === 'login' ? 'Logged In Successfully' : 'Account Created Successfully'}
              </h3>
              <p className="text-xs text-slate-500">Opening your dashboard...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3.5">
              {errorMessage && (
                <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Category & Name & Mobile Number Fields (Only on Sign Up) */}
              {mode === 'signup' && (
                <>
                  <div className="space-y-1 relative">
                    <label className="block text-xs font-semibold text-slate-700">
                      Profile Category
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCatOpen((o) => !o)}
                      className="w-full flex items-center justify-between px-3 py-2 bg-slate-50 hover:bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 focus:outline-none focus:border-[#C94A00] transition cursor-pointer"
                    >
                      <span>
                        {accountType === 'person'
                          ? 'People / Public Figure'
                          : accountType === 'business'
                            ? 'Business / Enterprise'
                            : accountType === 'ngo'
                              ? 'NGO / Non-Profit'
                              : accountType === 'gov'
                                ? 'Government Body / Official'
                                : accountType === 'temple'
                                  ? 'Temple / Ashram / Dharamshala'
                                  : 'Institution / University'}
                      </span>
                      <span className="text-slate-400 text-[10px]">{isCatOpen ? '▲' : '▼'}</span>
                    </button>
                    {isCatOpen && (
                      <div className="absolute z-50 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg py-1 overflow-hidden">
                        {[
                          { id: 'person', label: 'People / Public Figure' },
                          { id: 'business', label: 'Business / Enterprise' },
                          { id: 'ngo', label: 'NGO / Non-Profit' },
                          { id: 'gov', label: 'Government Body / Official' },
                          { id: 'institution', label: 'Institution / University' },
                          { id: 'temple', label: 'Temple / Ashram / Dharamshala' },
                        ].map((opt) => {
                          const selected = accountType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                setAccountType(
                                  opt.id as 'person' | 'business' | 'ngo' | 'gov' | 'institution' | 'temple'
                                );
                                setIsCatOpen(false);
                              }}
                              className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between transition cursor-pointer ${
                                selected
                                  ? 'bg-orange-50 text-[#C94A00] font-semibold'
                                  : 'text-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              <span>{opt.label}</span>
                              {selected && <CheckCircle2 className="w-3.5 h-3.5 text-[#C94A00]" />}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                  {accountType === 'business' && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-2.5 rounded-xl bg-orange-50/60 border border-orange-200/80">
                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-700">
                          Business Category *
                        </label>
                        <select
                          value={businessCategory}
                          onChange={(e) => {
                            const nextCat = e.target.value;
                            setBusinessCategory(nextCat);
                            const subs = BUSINESS_CATEGORIES[nextCat] || [];
                            setBusinessSubcategory(subs[0] || '');
                          }}
                          className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 focus:outline-none focus:border-[#C94A00]"
                        >
                          {Object.keys(BUSINESS_CATEGORIES).map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="block text-[11px] font-semibold text-slate-700">
                          Sub-Category *
                        </label>
                        <select
                          value={businessSubcategory}
                          onChange={(e) => setBusinessSubcategory(e.target.value)}
                          className="w-full px-2.5 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-900 focus:outline-none focus:border-[#C94A00]"
                        >
                          {(BUSINESS_CATEGORIES[businessCategory] || []).map((sub) => (
                            <option key={sub} value={sub}>
                              {sub}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      {accountType === 'person'
                        ? 'Full Name'
                        : accountType === 'temple'
                          ? 'Temple / Ashram Name'
                          : accountType === 'business'
                            ? 'Business / Company Name'
                            : accountType === 'gov'
                              ? 'Department / Office Name'
                              : accountType === 'ngo'
                                ? 'NGO / Trust Name'
                                : 'Institution / University Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#C94A00] transition"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                      placeholder="10-digit mobile number"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#C94A00] transition"
                    />
                  </div>
                </>
              )}

              {/* Email (Sign Up) or Email/Mobile (Log In) */}
              {!(mode === 'signup' && otpSent) && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  {mode === 'signup' ? 'Email Address' : 'Email or Mobile Number'}
                </label>
                <input
                  type={mode === 'signup' ? 'email' : 'text'}
                  required
                  value={emailOrPhone}
                  onChange={(e) => setEmailOrPhone(e.target.value)}
                  placeholder={mode === 'signup' ? 'name@example.com' : 'name@example.com or 9876543210'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#C94A00] transition"
                />
              </div>
              )}

              {/* Email OTP Verification Box (Step 2) */}
              {mode === 'signup' && otpSent && (
                <div className="space-y-2 p-3 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">Enter 6-Digit OTP</span>
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtpVerified(false);
                        setErrorMessage(null);
                      }}
                      className="text-[11px] font-semibold text-[#C94A00] hover:underline"
                    >
                      ← Edit Details
                    </button>
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Sent to <strong>{emailOrPhone}</strong>
                  </p>
                  {devOtpHint && (
                    <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                      Dev OTP: <strong>{devOtpHint}</strong>
                    </p>
                  )}
                  <input
                    type="text"
                    maxLength={6}
                    required
                    placeholder="Enter 6-digit OTP"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono tracking-widest focus:outline-none focus:border-[#C94A00]"
                  />
                </div>
              )}

              {/* Password Field */}
              {!(mode === 'signup' && otpSent) && (
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 pr-9 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#C94A00] transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSendingOtp}
                className="w-full py-2.5 px-4 bg-[#C94A00] hover:bg-[#A83800] text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 mt-1"
              >
                <span>
                  {isSubmitting || isSendingOtp
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Log In'
                    : otpSent
                    ? 'Verify & Create Account'
                    : 'Send OTP & Continue'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Simple Footer Switcher */}
        {!loginSuccess && (
          <div className="p-3 bg-slate-50 border-t border-slate-100 text-center text-xs text-slate-500">
            {mode === 'login' ? (
              <span>
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setErrorMessage(null);
                  }}
                  className="font-bold text-[#C94A00] hover:underline cursor-pointer"
                >
                  Sign Up
                </button>
              </span>
            ) : (
              <span>
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setErrorMessage(null);
                  }}
                  className="font-bold text-[#C94A00] hover:underline cursor-pointer"
                >
                  Log In
                </button>
              </span>
            )}
          </div>
        )}
      </motion.div>
    </div>,
    document.body
  );
}
