'use client';

import { useState } from 'react';
import {
  CheckCircle2,
  MapPin,
  Phone,
  MessageCircle,
  Share2,
  Bookmark,
  Globe,
  Star,
  ChevronDown,
  ShieldCheck,
  UserPlus,
  Send,
  ExternalLink,
} from 'lucide-react';

export interface ProfileFaq {
  q: string;
  a: string;
}

export interface UnifiedProfileProps {
  kind: 'person' | 'business';
  name: string;
  subtitle: string;
  badge?: string;
  location: string;
  isVerified?: boolean;
  avatarUrl?: string;
  coverUrl?: string;
  rating?: number;
  reviewCount?: number;
  about: string;
  phone?: string;
  whatsapp?: string;
  website?: string;
  quickInfo: Array<{ label: string; value: string }>;
  faqs: ProfileFaq[];
}

export default function UnifiedProfileShell({
  kind,
  name,
  subtitle,
  badge,
  location,
  isVerified = true,
  avatarUrl,
  coverUrl,
  rating = 4.8,
  reviewCount = 42,
  about,
  phone,
  whatsapp,
  website,
  quickInfo,
  faqs,
}: UnifiedProfileProps) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [following, setFollowing] = useState(false);

  const tabs =
    kind === 'person'
      ? ['Overview', 'Career', 'Updates', 'Gallery', 'FAQs']
      : ['Overview', 'Services', 'Portfolio', 'Reviews', 'FAQs', 'Location'];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0F172A] pb-24 sm:pb-12">
      {/* Top Profile Header Card */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Avatar + Identity */}
            <div className="lg:col-span-8 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-[#E2E8F0] bg-[#0F172A] text-white flex items-center justify-center text-3xl font-black overflow-hidden shrink-0">
                {avatarUrl ? (
                  <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
                ) : (
                  name.charAt(0).toUpperCase()
                )}
              </div>

              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                    {name}
                  </h1>
                  {isVerified && <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />}
                  {badge && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-[#C2410C] border border-orange-200">
                      {badge}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#475569] font-medium">{subtitle}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C2410C]" />
                    {location}
                  </span>
                  {kind === 'business' && (
                    <span className="inline-flex items-center gap-1 font-semibold text-[#0F172A]">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {rating} / 5 ({reviewCount} Reviews)
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {kind === 'business' && phone && (
                    <a
                      href={`tel:${phone}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F172A] text-white text-xs font-semibold hover:bg-slate-800 transition"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call Now
                    </a>
                  )}
                  {kind === 'business' && whatsapp && (
                    <a
                      href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#15803D] text-white text-xs font-semibold hover:bg-emerald-800 transition"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setFollowing((f) => !f)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold border transition ${
                      following
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : 'bg-[#0051AF] border-[#0051AF] text-white hover:bg-blue-700'
                    }`}
                  >
                    <UserPlus className="w-3.5 h-3.5" />
                    {following ? 'Following' : 'Follow'}
                  </button>
                  {website && (
                    <a
                      href={website}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      Website
                    </a>
                  )}
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    Share
                  </button>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    Save
                  </button>
                </div>
              </div>
            </div>

            {/* Cover Image */}
            <div className="lg:col-span-4 h-36 sm:h-44 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] flex items-center justify-center">
              {coverUrl ? (
                <img src={coverUrl} alt={`${name} cover`} className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs font-bold uppercase tracking-widest text-white/60">
                  BharatBN Verified Profile
                </span>
              )}
            </div>
          </div>

          {/* Sticky Tab Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pt-5 mt-5 border-t border-[#E2E8F0]">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition ${
                  activeTab === tab
                    ? 'bg-[#0F172A] text-white'
                    : 'text-[#475569] hover:bg-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2-Column Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 space-y-6">
          {/* About Card */}
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
              {kind === 'person' ? `About ${name}` : 'About the Business'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">{about}</p>
          </section>

          {/* FAQs Accordion */}
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#E2E8F0]">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between text-left gap-3"
                    >
                      <span className="text-sm font-bold text-[#0F172A]">{faq.q}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-[#475569] shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="text-xs sm:text-sm text-[#475569] mt-2 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right 4 Columns (Sidebar) */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Verification Card */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
            <div className="flex items-center gap-2 font-bold text-sm text-[#0F172A]">
              <ShieldCheck className="w-4 h-4 text-[#0051AF]" />
              {kind === 'person' ? 'Profile Verification' : 'Business Verification'}
            </div>
            <ul className="space-y-2 text-xs text-[#475569]">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                Mobile / Contact Verified
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                Email Verified
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#15803D]" />
                BharatBN Directory Checked
              </li>
            </ul>
          </div>

          {/* Quick Info / At a Glance */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-sm text-[#0F172A]">
              {kind === 'person' ? `${name} — At a Glance` : 'Quick Information'}
            </h3>
            <dl className="space-y-2 text-xs">
              {quickInfo.map((row) => (
                <div key={row.label} className="flex justify-between gap-3 py-1 border-b border-slate-100 last:border-0">
                  <dt className="text-[#475569]">{row.label}</dt>
                  <dd className="font-semibold text-[#0F172A] text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Contact / Enquiry Box */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-sm text-[#0F172A]">
              {kind === 'person' ? `Message ${name}` : 'Contact This Business'}
            </h3>
            <input
              type="text"
              placeholder="Your Name *"
              className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:outline-none focus:border-[#C2410C]"
            />
            <input
              type="tel"
              placeholder="+91 Enter 10-digit mobile number"
              className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs focus:outline-none focus:border-[#C2410C]"
            />
            <button
              type="button"
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#C2410C] hover:bg-[#9B2F00] text-white text-xs font-bold transition"
            >
              <Send className="w-3.5 h-3.5" />
              Send Enquiry
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      {kind === 'business' && (
        <div className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] p-2.5 flex items-center gap-2 sm:hidden">
          {phone && (
            <a
              href={`tel:${phone}`}
              className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-lg bg-[#0F172A] text-white text-xs font-bold"
            >
              <Phone className="w-3.5 h-3.5" />
              Call Now
            </a>
          )}
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp.replace(/\D/g, '')}`}
              className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-lg bg-[#15803D] text-white text-xs font-bold"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              WhatsApp
            </a>
          )}
          <a
            href="#contact"
            className="flex-1 inline-flex items-center justify-center gap-1 py-2.5 rounded-lg bg-[#C2410C] text-white text-xs font-bold"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Get Quote
          </a>
        </div>
      )}
    </div>
  );
}
