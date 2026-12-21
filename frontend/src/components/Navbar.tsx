'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  Search,
  Building2,
  ShieldCheck,
  User,
  Plus,
  LogOut,
  LogIn,
  UserPlus,
  LayoutDashboard,
  Bell,
  Users,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import BusinessLoginModal from './BusinessLoginModal';
import NewPostModal from './NewPostModal';
import LanguageSelector from './LanguageSelector';
import {
  AppNotification,
  getNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '@/lib/notifications';

interface UserSession {
  accountType?: 'business' | 'person';
  businessId?: string;
  businessName?: string;
  businessSlug?: string;
  ownerName?: string;
  logoUrl?: string;
  status?: string;
  // Person profile fields
  personId?: string;
  name?: string;
  slug?: string;
  avatarUrl?: string;
  role?: string;
  handle?: string;
}

export default function Navbar() {
  const pathname = usePathname();
  const [ownerSession, setOwnerSession] = useState<UserSession | null>(null);
  const [isCatMenuOpen, setIsCatMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isNewPostModalOpen, setIsNewPostModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notificationsList, setNotificationsList] = useState<AppNotification[]>([]);

  // Sync Notifications from Store / localStorage & Listen to New Post open triggers
  useEffect(() => {
    const syncNotifs = () => {
      try {
        const notifs = getNotifications();
        setNotificationsList(notifs);
      } catch {}
    };

    const handleOpenNewPost = () => {
      setIsNewPostModalOpen(true);
    };

    syncNotifs();
    window.addEventListener('bharatbn_notifications_updated', syncNotifs);
    window.addEventListener('bharatbn_auth_changed', syncNotifs);
    window.addEventListener('bharatbn_open_new_post', handleOpenNewPost);
    window.addEventListener('storage', syncNotifs);
    return () => {
      window.removeEventListener('bharatbn_notifications_updated', syncNotifs);
      window.removeEventListener('bharatbn_auth_changed', syncNotifs);
      window.removeEventListener('bharatbn_open_new_post', handleOpenNewPost);
      window.removeEventListener('storage', syncNotifs);
    };
  }, []);

  const unreadCount = notificationsList.filter((n) => !n.isRead).length;
  const notificationRef = useRef<HTMLDivElement>(null);

  // Close Notifications Dropdown on Click Outside or Escape Key
  useEffect(() => {
    if (!isNotificationOpen) return;

    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target as Node)
      ) {
        setIsNotificationOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsNotificationOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isNotificationOpen]);

  // Sync Owner Session from localStorage
  useEffect(() => {
    const syncSession = () => {
      try {
        const stored = localStorage.getItem('bharatbn_owner_session');
        if (stored) {
          setOwnerSession(JSON.parse(stored));
        } else {
          setOwnerSession(null);
        }
      } catch {
        setOwnerSession(null);
      }
    };

    syncSession();
    window.addEventListener('bharatbn_auth_changed', syncSession);
    return () => window.removeEventListener('bharatbn_auth_changed', syncSession);
  }, []);

  const [deletedBanner, setDeletedBanner] = useState(false);

  // Check if logged-in user was deleted by admin
  useEffect(() => {
    const token = (ownerSession as any)?.accessToken || (ownerSession as any)?.token;
    if (!token) return;
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      (typeof window !== 'undefined' && window.location.hostname === 'localhost'
        ? 'http://localhost:4000/api/v1'
        : 'https://bharatbn.com/api/v1');
    fetch(`${apiBase}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.status === 401 || res.status === 404) {
          try {
            localStorage.removeItem('bharatbn_owner_session');
            sessionStorage.setItem('bharatbn_account_deleted', '1');
            window.dispatchEvent(new Event('bharatbn_auth_changed'));
          } catch {}
          setOwnerSession(null);
          setDeletedBanner(true);
          if (pathname?.startsWith('/dashboard')) {
            window.location.replace('/');
          }
        }
      })
      .catch(() => null);
  }, [(ownerSession as any)?.accessToken, (ownerSession as any)?.token, pathname]);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('bharatbn_account_deleted') === '1') {
        setDeletedBanner(true);
      }
    } catch {}
  }, [pathname]);

  const handleLogout = () => {
    try {
      localStorage.removeItem('bharatbn_owner_session');
      window.dispatchEvent(new Event('bharatbn_auth_changed'));
      setOwnerSession(null);
    } catch {}
  };

  // Do not render public navbar on dedicated admin console routes
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navItems = [
    {
      name: 'Explore Directory',
      href: '/search',
      icon: Search,
      isActive: pathname === '/search' || pathname === '/',
    },
    {
      name: 'People',
      href: '/people',
      icon: Users,
      isActive: pathname?.startsWith('/people'),
      isHighlight: true,
    },
    {
      name: 'Franchise Enterprise',
      href: '/enterprise',
      icon: Building2,
      isActive: pathname === '/enterprise',
    },
    {
      name: 'Pay-As-You-Rank™',
      href: '/pay-as-you-rank',
      icon: ShieldCheck,
      isActive: pathname === '/dashboard/seo-campaigns' || pathname?.includes('pay-as-you-rank'),
    },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs"
      >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-18 flex items-center justify-between gap-3 lg:gap-4">
        {/* Official Brand Logo with Hover Micro-Interaction */}
        <Link href="/" className="flex items-center group select-none flex-shrink-0">
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            <Image
              src="/logo-light.png"
              alt="BharatBN - India's Local Business Network"
              width={240}
              height={88}
              priority
              className="h-9 sm:h-11 w-auto object-contain transition group-hover:opacity-95"
            />
          </motion.div>
        </Link>

        {/* Center Floating Pill Navigation (Single-line sleek horizontal layout) */}
        <nav className="hidden md:flex items-center bg-[#F1F5F9] p-1 rounded-full border border-slate-200/80 shadow-inner-xs relative flex-shrink-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = item.isActive;
            if (item.name === 'People') {
              return (
                <div key="categories-dropdown" className="relative">
                  <button
                    type="button"
                    onClick={() => setIsCatMenuOpen((o) => !o)}
                    className={`relative px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition z-10 flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 cursor-pointer ${
                      active ? 'text-slate-900 font-bold bg-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Users className="w-3.5 h-3.5 text-[#C94A00]" />
                    <span>Categories</span>
                    <span className="text-[10px] text-slate-400">▾</span>
                  </button>
                  {isCatMenuOpen && (
                    <div
                      onMouseLeave={() => setIsCatMenuOpen(false)}
                      className="absolute left-0 mt-2 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-1.5 z-50"
                    >
                      {[
                        { label: 'Businesses', href: '/search' },
                        { label: 'People & Public Figures', href: '/people' },
                        { label: 'NGOs & Associations', href: '/search?type=association' },
                        { label: 'Government Bodies', href: '/search?type=government' },
                        { label: 'Institutions & Colleges', href: '/search?type=institution' },
                        { label: 'Temples & Ashrams', href: '/search?type=temple' },
                      ].map((cat) => (
                        <Link
                          key={cat.href}
                          href={cat.href}
                          onClick={() => setIsCatMenuOpen(false)}
                          className="block px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-orange-50 hover:text-[#C94A00] transition"
                        >
                          {cat.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              );
            }
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 sm:px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition z-10 flex items-center gap-1.5 whitespace-nowrap flex-shrink-0 ${
                  active ? 'text-slate-900 font-bold' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {active && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-white rounded-full shadow-xs border border-slate-200/60 -z-10"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <Icon
                  className={`w-3.5 h-3.5 flex-shrink-0 transition-colors duration-200 ${
                    active ? 'text-[#D94F00]' : 'text-slate-500'
                  }`}
                />
                <span className="whitespace-nowrap tracking-tight">
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons: Logged In as Business Owner vs Visitor */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-shrink-0 relative">
          <LanguageSelector />
          {ownerSession ? (
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* In-App Notifications Bell (Only Shown for Logged-In Users) */}
              <div ref={notificationRef} className="relative">
                <button
                  type="button"
                  onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                  className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 transition relative cursor-pointer shadow-xs"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4 text-slate-600" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black leading-none shadow-xs">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown Panel */}
                {isNotificationOpen && (
                  <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl bg-white border border-slate-200 shadow-xl p-4 space-y-3 z-50 animate-in fade-in duration-150">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-1.5">
                        <Bell className="w-4 h-4 text-[#F95700]" />
                        <span className="font-extrabold text-xs text-slate-900">
                          Notifications {unreadCount > 0 && `(${unreadCount})`}
                        </span>
                      </div>
                      {unreadCount > 0 && (
                        <button
                          type="button"
                          onClick={() => {
                            markAllNotificationsAsRead(notificationsList);
                          }}
                          className="text-[10px] font-bold text-blue-600 hover:underline cursor-pointer"
                        >
                          Mark all read
                        </button>
                      )}
                    </div>

                    <div className="space-y-2 max-h-72 overflow-y-auto">
                      {notificationsList.length === 0 ? (
                        <div className="py-6 text-center text-xs text-slate-400">
                          No notifications yet.
                        </div>
                      ) : (
                        notificationsList.slice(0, 5).map((n) => {
                          const isApproval = n.type === 'approval';

                          return (
                            <Link
                              key={n.id}
                              href={n.link}
                              onClick={() => {
                                markNotificationAsRead(n.id);
                                setIsNotificationOpen(false);
                              }}
                              className={`block p-2.5 rounded-xl border transition space-y-1 relative ${
                                isApproval
                                  ? 'bg-emerald-50/90 border-emerald-300 hover:bg-emerald-100/70 shadow-xs'
                                  : n.isRead
                                  ? 'bg-white hover:bg-slate-50 border-slate-100'
                                  : 'bg-blue-50/40 hover:bg-blue-50/70 border-blue-200'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 min-w-0">
                                  {isApproval ? (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                                  ) : (
                                    !n.isRead && (
                                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
                                    )
                                  )}
                                  <span className={`font-bold text-xs line-clamp-1 ${isApproval ? 'text-emerald-950 font-black' : 'text-slate-900'}`}>
                                    {n.title}
                                  </span>
                                </div>
                                <span className="text-[10px] text-slate-400 flex-shrink-0">{n.time}</span>
                              </div>
                              <p className="text-[11px] text-slate-600 line-clamp-2">{n.desc}</p>
                            </Link>
                          );
                        })
                      )}
                    </div>

                    {/* View All Notifications Button & People Feed Link */}
                    <div className="pt-2 border-t border-slate-100 space-y-2">
                      <Link
                        href="/notifications"
                        onClick={() => setIsNotificationOpen(false)}
                        className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-[#F95700] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                      >
                        <span>View All Notifications</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>

                      <div className="text-center">
                        <Link
                          href="/people"
                          onClick={() => setIsNotificationOpen(false)}
                          className="text-[11px] font-bold text-slate-500 hover:text-[#F95700] hover:underline"
                        >
                          Explore People &amp; Following Feed &rarr;
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* DYNAMIC DASHBOARD BUTTONS: PERSON VS BUSINESS */}
              {ownerSession.accountType === 'person' || ownerSession.personId ? (
                /* === PERSON / CREATOR PROFILE LOGGED IN === */
                <>
                  <Link
                    href="/dashboard/person"
                    className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-center transition shadow-xs overflow-hidden cursor-pointer flex-shrink-0"
                    title={`${ownerSession.name || 'Personal Profile'} - Go to Profile Dashboard`}
                  >
                    {ownerSession.avatarUrl ? (
                      <img
                        src={ownerSession.avatarUrl}
                        alt={ownerSession.name || 'User'}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-orange-500 to-amber-600 text-white font-bold flex items-center justify-center text-xs">
                        {(ownerSession.name || 'P').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                  </Link>

                  <button
                    type="button"
                    onClick={() => setIsNewPostModalOpen(true)}
                    className="hidden sm:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#C94A00] hover:bg-[#A83800] transition shadow-xs whitespace-nowrap flex-shrink-0 cursor-pointer"
                    title="Publish a new post or update"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>New Post</span>
                  </button>
                </>
              ) : (
                /* === BUSINESS OWNER LOGGED IN === */
                <>
                  <Link
                    href={
                      (ownerSession.accountType as string) === 'ngo'
                        ? '/dashboard/ngo'
                        : (ownerSession.accountType as string) === 'gov'
                          ? '/dashboard/gov'
                          : (ownerSession.accountType as string) === 'institution'
                            ? '/dashboard/institution'
                            : (ownerSession.accountType as string) === 'temple'
                              ? '/dashboard/temple'
                              : '/dashboard'
                    }
                    className="w-9 h-9 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-center transition shadow-xs overflow-hidden cursor-pointer flex-shrink-0"
                    title={`${ownerSession.businessName} (Owner Account) - Go to Dashboard`}
                  >
                    {ownerSession.logoUrl || (ownerSession.businessName?.toLowerCase() === 'apple' ? '/apple-logo.svg' : null) ? (
                      <img
                        src={ownerSession.logoUrl || (ownerSession.businessName?.toLowerCase() === 'apple' ? '/apple-logo.svg' : '')}
                        alt={ownerSession.businessName}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#07213A] text-white font-bold flex items-center justify-center text-xs">
                        {(ownerSession.businessName || 'B').slice(0, 1).toUpperCase()}
                      </div>
                    )}
                  </Link>
                </>
              )}

              {/* Logout Button */}
              <button
                type="button"
                onClick={handleLogout}
                className="w-9 h-9 rounded-xl text-red-600 bg-red-50/70 hover:bg-red-100 border border-red-200 flex items-center justify-center transition cursor-pointer shadow-xs flex-shrink-0"
                title="Log out of account"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            /* === VISITOR (NOT LOGGED IN): ONLY LOGIN & SIGN UP === */
            <div className="flex items-center gap-2">
              {/* Login Button */}
              <motion.div
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('login');
                    setIsLoginModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition cursor-pointer shadow-xs"
                  title="Log in to Business or Personal account"
                >
                  <LogIn className="w-3.5 h-3.5 text-slate-500" />
                  <span>Login</span>
                </button>
              </motion.div>

              {/* Sign Up Button (With orange primary styling) */}
              <motion.div
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              >
                <button
                  type="button"
                  onClick={() => {
                    setAuthModalMode('signup');
                    setIsLoginModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#C94A00] bg-gradient-to-r from-[#D94F00] to-[#C24100] hover:from-[#C24100] hover:to-[#A83800] shadow-md shadow-[#D94F00]/25 transition cursor-pointer"
                  title="Create an account as Business or Person"
                >
                  <UserPlus className="w-4 h-4 stroke-[2.5]" />
                  <span>Sign Up</span>
                </button>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </motion.header>

    {deletedBanner && (
      <div className="bg-red-50 border-b border-red-200 px-4 py-2.5 text-center text-xs sm:text-sm text-red-800 flex items-center justify-center gap-3">
        <span>
          Your account has been deleted by the admin. Please contact{' '}
          <a href="mailto:support@bharatbn.com" className="font-semibold underline text-red-900">
            support@bharatbn.com
          </a>{' '}
          to restore it.
        </span>
        <button
          type="button"
          onClick={() => {
            setDeletedBanner(false);
            try {
              sessionStorage.removeItem('bharatbn_account_deleted');
            } catch {}
          }}
          className="text-red-700 hover:text-red-900 font-bold px-1.5 cursor-pointer"
          aria-label="Dismiss notice"
        >
          ×
        </button>
      </div>
    )}

    {/* Business Auth Modal (Login & OTP-based Signup) */}
    <BusinessLoginModal
      isOpen={isLoginModalOpen}
      onClose={() => setIsLoginModalOpen(false)}
      initialMode={authModalMode}
    />

    {/* Dedicated Create New Post Modal */}
    <NewPostModal
      isOpen={isNewPostModalOpen}
      onClose={() => setIsNewPostModalOpen(false)}
    />
  </>
);
}
