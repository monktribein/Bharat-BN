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

export default function BusinessLoginModal({
  isOpen,
  onClose,
  initialMode = 'login',
  onLoginSuccess,
}: BusinessLoginModalProps) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const accountType = 'person' as 'person' | 'business';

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

  const handleSubmit = (e: React.FormEvent) => {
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

    if (mode === 'signup' && !otpVerified) {
      if (!otpSent) {
        void handleSendOtp();
        setErrorMessage('OTP sent to your email. Please enter and verify the 6-digit OTP.');
      } else {
        setErrorMessage('Please verify your Email OTP before creating your account.');
      }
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

    setIsSubmitting(true);

    setTimeout(() => {
      try {
        const cleanName =
          name.trim() ||
          inputContact.split('@')[0].replace(/[^a-z0-9]/gi, ' ').trim() ||
          (accountType === 'business' ? 'My Business' : 'User');

        const cleanSlug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

        if (accountType === 'person') {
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
                phone: !inputContact.includes('@') ? inputContact : '+91 98000 00000',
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
                status: 'approved',
              };
            } else if (low.includes('cad') || low.includes('choco')) {
              matchedBiz = {
                id: 'BBN-CLM-982104',
                businessName: 'Choco Delights & Confectionery (Cadboury)',
                businessSlug: 'choco-delights-confectionery-cadboury',
                status: 'approved',
              };
            }
          }

          const ownerSession = {
            accountType: 'business',
            businessId: matchedBiz?.id || `BBN-CLM-${Date.now().toString(36).toUpperCase()}`,
            businessName: matchedBiz?.businessName || cleanName,
            businessSlug: matchedBiz?.businessSlug || cleanSlug,
            ownerName: matchedBiz?.ownerName || cleanName,
            ownerEmail: inputContact.includes('@') ? inputContact : `${cleanSlug}@business.in`,
            phone: !inputContact.includes('@') ? inputContact : '+91 98000 00000',
            status: 'approved',
            logoUrl:
              matchedBiz?.logoUrl ||
              (cleanName.toLowerCase() === 'apple' ? '/apple-logo.svg' : undefined),
          };

          // If signup, save to claims store
          if (mode === 'signup') {
            try {
              const currentClaims = JSON.parse(localStorage.getItem('bharatbn_claims_store') || '[]');
              currentClaims.unshift({
                ...ownerSession,
                category: 'Business & Commercial',
                isVerified: true,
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
            router.push('/dashboard');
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
      onClick={onClose}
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
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {errorMessage && (
                <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {/* Name & Mobile Number Fields (Only on Sign Up) */}
              {mode === 'signup' && (
                <>
                  <div className="space-y-1">
                    <label className="block text-xs font-semibold text-slate-700">
                      Full Name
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
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#C94A00] transition"
                    />
                  </div>
                </>
              )}

              {/* Email (Sign Up with OTP) or Email/Mobile (Log In) */}
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-slate-700">
                  {mode === 'signup' ? 'Email Address' : 'Email or Mobile Number'}
                </label>
                <div className="flex gap-1.5">
                  <input
                    type={mode === 'signup' ? 'email' : 'text'}
                    required
                    value={emailOrPhone}
                    onChange={(e) => {
                      setEmailOrPhone(e.target.value);
                      if (otpSent) {
                        setOtpSent(false);
                        setOtpVerified(false);
                        setDevOtpHint(null);
                      }
                    }}
                    placeholder={mode === 'signup' ? 'name@example.com' : 'name@example.com or 9876543210'}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-[#C94A00] transition"
                  />
                  {mode === 'signup' && (
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      disabled={isSendingOtp}
                      className="px-3 py-2 rounded-lg bg-[#07213A] hover:bg-[#0C2D4E] text-white text-[11px] font-bold whitespace-nowrap transition cursor-pointer disabled:opacity-50"
                    >
                      {isSendingOtp ? 'Sending...' : otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  )}
                </div>
              </div>

              {/* Email OTP Verification Box */}
              {mode === 'signup' && otpSent && (
                <div className="space-y-1.5 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-slate-700">Email OTP</span>
                    {otpVerified && (
                      <span className="text-[11px] font-bold text-emerald-600">✓ Verified</span>
                    )}
                  </div>
                  {devOtpHint && (
                    <p className="text-[11px] text-amber-700 bg-amber-50 border border-amber-200 rounded px-2 py-1">
                      Dev OTP: <strong>{devOtpHint}</strong>
                    </p>
                  )}
                  <div className="flex gap-1.5">
                    <input
                      type="text"
                      maxLength={6}
                      placeholder="6-digit OTP"
                      value={otpCode}
                      onChange={(e) => setOtpCode(e.target.value)}
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono tracking-widest focus:outline-none focus:border-[#C94A00]"
                    />
                    {!otpVerified && (
                      <button
                        type="button"
                        onClick={async () => {
                          setErrorMessage(null);
                          try {
                            await verifyOtp(emailOrPhone.trim(), otpCode.trim());
                            setOtpVerified(true);
                          } catch (err: any) {
                            setErrorMessage(err?.message || 'Invalid OTP');
                          }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold whitespace-nowrap transition cursor-pointer"
                      >
                        Verify
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* Password Field */}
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-2.5 px-4 bg-[#C94A00] hover:bg-[#A83800] text-white font-bold text-xs rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 mt-1"
              >
                <span>
                  {isSubmitting
                    ? 'Please wait...'
                    : mode === 'login'
                    ? 'Log In'
                    : 'Create Account'}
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
