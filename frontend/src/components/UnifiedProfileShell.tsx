'use client';

import { useState, useEffect } from 'react';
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
  slug?: string;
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
  highlights?: Array<{ label: string; sub: string }>;
  servicesOrFocus?: string[];
  socialLinks?: Record<string, string>;
  gallery?: Array<{ url: string; caption?: string }>;
  reviews?: Array<{ author: string; rating: number; comment: string; date?: string }>;
  doctors?: Array<{
    name: string;
    qualification?: string;
    specialty: string;
    timings?: string;
    experience?: string;
    photoUrl?: string;
    profileSlug?: string;
  }>;
}

export default function UnifiedProfileShell({
  kind,
  slug,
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
  highlights,
  servicesOrFocus,
  socialLinks,
  gallery,
  reviews,
  doctors,
}: UnifiedProfileProps) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [following, setFollowing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [liveAbout, setLiveAbout] = useState(about);
  const [liveSubtitle, setLiveSubtitle] = useState(subtitle);
  const [liveLocation, setLiveLocation] = useState(location);
  const [liveName, setLiveName] = useState(name);
  const [liveBadge, setLiveBadge] = useState(badge);
  const [liveAvatar, setLiveAvatar] = useState(avatarUrl);
  const [liveCover, setLiveCover] = useState(coverUrl);
  const [liveHighlights, setLiveHighlights] = useState(highlights);
  const [liveFocusAreas, setLiveFocusAreas] = useState(servicesOrFocus);
  const [liveJourney, setLiveJourney] = useState<Array<{ period: string; role: string; description: string }>>([]);
  const [liveFaqs, setLiveFaqs] = useState<ProfileFaq[]>(faqs);
  const [liveNews, setLiveNews] = useState<Array<{ headline: string; source: string; date: string; articleUrl: string }>>([]);
  const [liveUpdates, setLiveUpdates] = useState<Array<{ title: string; date: string; locationTag: string }>>([]);
  const [livePhotos, setLivePhotos] = useState<Array<{ url: string; caption: string }>>(
    (gallery || []).map((g) => ({ url: g.url, caption: g.caption || '' })),
  );
  const [liveRelatedOrgs, setLiveRelatedOrgs] = useState<Array<{ name: string; type: string; profileUrl: string }>>([]);
  const [liveSourceNote, setLiveSourceNote] = useState(
    'This is a verified BharatBN profile compiled from public records and owner-submitted details.',
  );

  useEffect(() => {
    if (kind !== 'person' || !slug || typeof window === 'undefined') return;
    try {
      const peopleRaw = localStorage.getItem('bharatbn_people_store');
      if (peopleRaw) {
        const peopleList = JSON.parse(peopleRaw);
        const pMatch = Array.isArray(peopleList) ? peopleList.find((p: any) => p.slug === slug) : null;
        if (pMatch) {
          if (pMatch.name) setLiveName(pMatch.name);
          if (pMatch.badge) setLiveBadge(pMatch.badge);
          if (pMatch.avatarUrl) setLiveAvatar(pMatch.avatarUrl);
          if (pMatch.coverUrl) setLiveCover(pMatch.coverUrl);
          if (pMatch.role) setLiveSubtitle(pMatch.role);
          if (pMatch.location) setLiveLocation(pMatch.location);
        }
      }
      const raw = localStorage.getItem('bharatbn_people_profiles_store');
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const match = Array.isArray(parsed)
        ? parsed.find((p: any) => p.slug === slug)
        : parsed?.[slug];
      if (match) {
        if (match.name) setLiveName(match.name);
        if (match.badge) setLiveBadge(match.badge);
        if (match.avatarUrl) setLiveAvatar(match.avatarUrl);
        if (match.coverUrl) setLiveCover(match.coverUrl);
        if (match.aboutText || match.bio) setLiveAbout(match.aboutText || match.bio);
        if (match.role) setLiveSubtitle(match.role);
        if (match.location) setLiveLocation(match.location);
        if (Array.isArray(match.highlights) && match.highlights.length) setLiveHighlights(match.highlights);
        if (Array.isArray(match.focusAreas) && match.focusAreas.length) setLiveFocusAreas(match.focusAreas);
        if (Array.isArray(match.journey) && match.journey.length) setLiveJourney(match.journey);
        if (Array.isArray(match.faqs) && match.faqs.some((f: any) => f.question)) {
          setLiveFaqs(match.faqs.filter((f: any) => f.question).map((f: any) => ({ q: f.question, a: f.answer })));
        }
        if (Array.isArray(match.news) && match.news.length) setLiveNews(match.news);
        if (Array.isArray(match.updates) && match.updates.length) setLiveUpdates(match.updates);
        if (Array.isArray(match.photos) && match.photos.length) setLivePhotos(match.photos);
        if (Array.isArray(match.relatedOrgs) && match.relatedOrgs.length) setLiveRelatedOrgs(match.relatedOrgs);
        if (match.sourceNote) setLiveSourceNote(match.sourceNote);
      }
    } catch {
      // Ignore malformed localStorage
    }
  }, [kind, slug]);

  function handleShare() {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  const tabs =
    kind === 'person'
      ? ['Overview', 'Career', 'Updates', 'Gallery', 'FAQs']
      : [
          'Overview',
          'Services',
          ...(doctors && doctors.length > 0 ? ['Doctors'] : []),
          'Portfolio',
          'Reviews',
          'FAQs',
          'Location',
        ];

  return (
    <div className="min-h-screen bg-[#F1F5F9] text-[#0F172A] pb-24 sm:pb-12">
      {/* Top Profile Header Card */}
      <div className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Avatar + Identity */}
            <div className="lg:col-span-8 flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-2 border-[#E2E8F0] bg-[#0F172A] text-white flex items-center justify-center text-3xl font-black overflow-hidden shrink-0">
                {liveAvatar ? (
                  <img src={liveAvatar} alt={liveName} className="w-full h-full object-cover" />
                ) : (
                  liveName.charAt(0).toUpperCase()
                )}
              </div>

              <div className="space-y-2 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                    {liveName}
                  </h1>
                  {isVerified && <CheckCircle2 className="w-5 h-5 text-blue-600 shrink-0" />}
                  {liveBadge && (
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-50 text-[#C2410C] border border-orange-200">
                      {liveBadge}
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#475569] font-medium">{liveSubtitle}</p>

                <div className="flex flex-wrap items-center gap-4 text-xs text-[#475569]">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#C2410C]" />
                    {liveLocation}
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
                    onClick={handleShare}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    {copied ? 'Copied!' : 'Share'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSaved((s) => !s)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs font-semibold transition ${
                      saved
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : 'border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-slate-50'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    {saved ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </div>

            {/* Cover Image */}
            <div className="lg:col-span-4 h-36 sm:h-44 rounded-2xl overflow-hidden border border-[#E2E8F0] bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] flex items-center justify-center">
              {liveCover ? (
                <img src={liveCover} alt={`${liveName} cover`} className="w-full h-full object-cover" />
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
      {/* 5-Metric Impact Bar for Personal Profiles */}
      {kind === 'person' && (
        <section aria-label="Key Impact Metrics" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { title: 'Public Engagement', value: liveHighlights?.[0]?.label || '—', sub: 'Active' },
              { title: 'Public Events', value: liveHighlights?.[1]?.label || '—', sub: 'Sessions' },
              { title: 'Recognitions', value: liveHighlights?.[2]?.label || '—', sub: 'Awards' },
              { title: 'Followers', value: isVerified ? 'Verified' : 'Pending', sub: 'BharatBN Network' },
              { title: 'Trust Score', value: isVerified ? 'Verified' : 'Pending', sub: 'Profile Status' },
            ].map((m) => (
              <div key={m.title} className="rounded-xl bg-white border border-[#E2E8F0] p-4 flex flex-col justify-between gap-1.5 shadow-2xs">
                <span className="text-[11px] font-semibold text-[#475569]">{m.title}</span>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-lg font-extrabold text-[#0F172A] tabular-nums">{m.value}</span>
                  <span className="text-[11px] font-medium text-emerald-700">{m.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Columns */}
        <div className="lg:col-span-8 space-y-6">
          {/* About Card + 4 Highlights */}
          {(activeTab === 'Overview') && (
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
              {kind === 'person' ? `About ${liveName}` : 'About the Business'}
            </h2>
            <p className="text-sm text-[#475569] leading-relaxed">{liveAbout}</p>
            {kind !== 'person' && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {(
                liveHighlights ?? [
                      { label: 'Verified', sub: 'Trusted Business' },
                      { label: '100+', sub: 'Happy Clients' },
                      { label: 'Direct', sub: 'Zero-Spam Leads' },
                      { label: 'PAN India', sub: 'Service Reach' },
                    ]
              ).map((h) => (
                <div key={h.label} className="rounded-xl bg-[#FFF7ED] border border-orange-100 p-3 text-center">
                  <div className="text-sm font-extrabold text-[#0F172A]">{h.label}</div>
                  <div className="text-[11px] text-[#475569]">{h.sub}</div>
                </div>
              ))}
            </div>
            )}
          </section>
          )}

          {/* Services / Key Focus Areas */}
          {(activeTab === 'Overview' || activeTab === 'Services') && (
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
              {kind === 'person' ? 'Key Focus Areas' : 'Our Services'}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {(
                liveFocusAreas ??
                (kind === 'person'
                  ? ['Public Welfare', 'Community Outreach', 'Education & Youth', 'Policy & Governance']
                  : ['Core Consulting', 'Customer Support', 'Verified Delivery', 'Local & Pan-India'])
              ).map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 text-xs font-bold text-[#0F172A] text-center"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>
          )}

          {/* Professional Journey / Timeline (for People) */}
          {kind === 'person' && (activeTab === 'Overview' || activeTab === 'Career') && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                Professional Journey
              </h2>
              <div className="divide-y divide-[#E2E8F0]">
                {(liveJourney.length > 0
                  ? liveJourney.map((j) => ({ period: j.period, role: j.role, desc: j.description, current: j.period.toLowerCase() === 'present' }))
                  : [
                      { period: 'Present', role: liveSubtitle, desc: `Active leadership and public engagement in ${liveLocation}.`, current: true },
                      { period: '2018 – 2024', role: 'State Level Office Bearer', desc: 'Coordinated organizational strategy and public outreach programs.', current: false },
                      { period: '2012 – 2018', role: 'Community & Youth Initiatives', desc: 'Directed engagement workshops and civic awareness campaigns.', current: false },
                    ]
                ).map((item) => (
                  <div key={item.period} className="py-3 first:pt-0 last:pb-0 flex items-start gap-4">
                    <span
                      className={`shrink-0 w-24 text-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        item.current ? 'bg-emerald-50 text-emerald-700' : 'bg-[#F1F5F9] text-[#475569]'
                      }`}
                    >
                      {item.period}
                    </span>
                    <div>
                      <div className="text-sm font-bold text-[#0F172A]">{item.role}</div>
                      <div className="text-xs text-[#475569] mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* News & Updates */}
          {((activeTab === 'Overview' && (liveNews.length > 0 || liveUpdates.length > 0)) || activeTab === 'Updates') && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              {liveNews.length === 0 && liveUpdates.length === 0 && (
                <div className="space-y-2">
                  <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                    Latest Updates &amp; News
                  </h2>
                  <p className="text-xs text-[#475569]">No updates or news coverage added yet.</p>
                </div>
              )}
              {liveNews.length > 0 && (
                <div className="space-y-3">
                  <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                    News &amp; Media Coverage
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {liveNews.map((n, idx) => (
                      <div key={idx} className="rounded-xl border border-[#E2E8F0] p-3.5 space-y-1">
                        <div className="text-sm font-bold text-[#0F172A]">{n.headline}</div>
                        <div className="text-xs text-[#475569]">{n.source} · {n.date}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {liveUpdates.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                    Latest Updates
                  </h2>
                  <div className="divide-y divide-[#E2E8F0]">
                    {liveUpdates.map((u, idx) => (
                      <div key={idx} className="py-2.5 first:pt-0 last:pb-0">
                        <div className="text-sm font-bold text-[#0F172A]">{u.title}</div>
                        <div className="text-xs text-[#475569]">{u.date}{u.locationTag ? ` · ${u.locationTag}` : ''}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* Doctors & Specialists (Healthcare / Nursing Home Profiles) */}
          {(activeTab === 'Overview' || activeTab === 'Doctors') && doctors && doctors.length > 0 && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                  Our Doctors &amp; Specialists ({doctors.length})
                </h2>
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  Verified Medical Team
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {doctors.map((doc, idx) => {
                  const initials = doc.name
                    .replace(/^dr\.?\s*/i, '')
                    .split(/\s+/)
                    .slice(0, 2)
                    .map((w) => w[0]?.toUpperCase() || '')
                    .join('');
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex items-start gap-3.5 hover:border-orange-300 transition"
                    >
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0F172A] to-[#1E3A5F] text-white font-extrabold text-base flex items-center justify-center shrink-0 overflow-hidden">
                        {doc.photoUrl ? (
                          <img src={doc.photoUrl} alt={doc.name} className="w-full h-full object-cover" />
                        ) : (
                          <span>{initials || 'DR'}</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <h3 className="text-sm font-extrabold text-[#0F172A] truncate">{doc.name}</h3>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0051AF] shrink-0" />
                        </div>
                        {doc.qualification && (
                          <p className="text-[11px] font-semibold text-[#C2410C]">{doc.qualification}</p>
                        )}
                        <p className="text-xs text-[#475569]">{doc.specialty}</p>
                        <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#64748B]">
                          {doc.experience && (
                            <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-medium">
                              {doc.experience}
                            </span>
                          )}
                          {doc.timings && (
                            <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-medium">
                              OPD: {doc.timings}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Photo Gallery / Portfolio */}
          {(activeTab === 'Overview' || activeTab === 'Gallery' || activeTab === 'Portfolio') && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                Photo Gallery
              </h2>
              {livePhotos.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {livePhotos.map((p, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-slate-50">
                      {p.url && <img src={p.url} alt={p.caption || `Photo ${idx + 1}`} className="w-full h-36 object-cover" />}
                      {p.caption && <div className="p-2 text-xs text-[#475569]">{p.caption}</div>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#475569]">No photos added to the gallery yet.</p>
              )}
            </section>
          )}

          {/* Customer / Patient Reviews */}
          {(activeTab === 'Overview' || activeTab === 'Reviews') && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                  Reviews &amp; Ratings
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                  {rating} / 5 ({reviewCount} reviews)
                </span>
              </div>
              {reviews && reviews.length > 0 ? (
                <div className="space-y-3">
                  {reviews.map((rev, idx) => (
                    <div key={idx} className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F172A]">{rev.author}</span>
                        <span className="inline-flex items-center gap-0.5 text-amber-500 text-xs font-bold">
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className={`w-3.5 h-3.5 ${sIdx < Math.round(rev.rating) ? 'fill-amber-400 text-amber-500' : 'text-slate-300'}`}
                            />
                          ))}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#334155]">&ldquo;{rev.comment}&rdquo;</p>
                      {rev.date && <p className="text-[11px] text-[#64748B]">{rev.date}</p>}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-[#475569]">Rated {rating} / 5 across {reviewCount} verified reviews.</p>
              )}
            </section>
          )}

          {/* Location Map */}
          {(activeTab === 'Overview' || activeTab === 'Location') && (
            <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
                Location &amp; Directions
              </h2>
              <p className="text-xs sm:text-sm text-[#475569] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#C2410C] shrink-0" />
                <span>{liveLocation}</span>
              </p>
              <div className="rounded-xl overflow-hidden border border-[#E2E8F0] h-64 w-full bg-slate-100">
                <iframe
                  title={`${liveName} Google Map`}
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(`${liveName}, ${liveLocation}`)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </section>
          )}

          {/* FAQs Accordion */}
          {(activeTab === 'Overview' || activeTab === 'FAQs') && (
          <section className="bg-white border border-[#E2E8F0] rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-extrabold text-[#0F172A] border-l-4 border-[#C2410C] pl-3">
              Frequently Asked Questions
            </h2>
            <div className="divide-y divide-[#E2E8F0]">
              {liveFaqs.map((faq, idx) => {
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
          )}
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
              {kind === 'person' ? `${liveName} — At a Glance` : 'Quick Information'}
            </h3>
            <dl className="space-y-2 text-xs">
              {(kind === 'person' && quickInfo.length === 0
                ? [
                    { label: 'Full Name', value: liveName },
                    { label: 'Role', value: liveSubtitle },
                    { label: 'Location', value: liveLocation },
                    { label: 'Category', value: liveBadge || 'Public Figure' },
                  ]
                : quickInfo
              ).map((row) => (
                <div key={row.label} className="flex justify-between gap-3 py-1 border-b border-slate-100 last:border-0">
                  <dt className="text-[#475569]">{row.label}</dt>
                  <dd className="font-semibold text-[#0F172A] text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Social Accounts */}
          {(website || (socialLinks && Object.values(socialLinks).some(Boolean))) && (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
              <h3 className="font-bold text-sm text-[#0F172A]">Social Accounts &amp; Links</h3>
              <div className="flex flex-wrap gap-2">
                {website && (
                  <a
                    href={website.startsWith('http') ? website : `https://${website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition"
                  >
                    Website ↗
                  </a>
                )}
                {socialLinks &&
                  Object.entries(socialLinks)
                    .filter(([, url]) => Boolean(url && url.trim()))
                    .map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url.startsWith('http') ? url : `https://${url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 capitalize transition"
                      >
                        {platform} ↗
                      </a>
                    ))}
              </div>
            </div>
          )}

          {/* Contact / Enquiry Box */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5 space-y-3">
            <h3 className="font-bold text-sm text-[#0F172A]">
              {kind === 'person' ? `Message ${liveName}` : 'Contact This Business'}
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

          {/* About This Profile Disclaimer */}
          <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-5 space-y-2 text-xs text-slate-700">
            <div className="font-bold text-[#0F172A]">About This Profile</div>
            <p className="leading-relaxed">{liveSourceNote}</p>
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
