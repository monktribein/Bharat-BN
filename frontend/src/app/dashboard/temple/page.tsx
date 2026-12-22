'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ExternalLink,
  Save,
  Landmark,
  Clock,
  BedDouble,
  CheckCircle2,
  MapPin,
  FileCheck2,
  PhoneCall,
} from 'lucide-react';

type TempleTab = 'identity' | 'darshan' | 'dharamshala' | 'trust' | 'contact' | 'media';

export default function TempleDashboardPage() {
  const [activeTab, setActiveTab] = useState<TempleTab>('identity');
  const [isCatOpen, setIsCatOpen] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Identity & Location
  const [templeName, setTempleName] = useState('');
  const [slug, setSlug] = useState('');
  const [instCategory, setInstCategory] = useState('Mandir + Dharamshala Complex');
  const [presidingDeity, setPresidingDeity] = useState('');
  const [tradition, setTradition] = useState('');
  const [secondaryDeities, setSecondaryDeities] = useState('');
  const [establishedYear, setEstablishedYear] = useState('');
  const [architectureStyle, setArchitectureStyle] = useState('Nagara');

  const [streetAddress, setStreetAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [city, setCity] = useState('');
  const [district, setDistrict] = useState('');
  const [stateName, setStateName] = useState('');
  const [mapsUrl, setMapsUrl] = useState('');
  const [nearestTransit, setNearestTransit] = useState('');

  // History & Etiquette
  const [dressCode, setDressCode] = useState('Modest Traditional / Covered Attire');
  const [photoPolicy, setPhotoPolicy] = useState('Allowed in Courtyard Only (Prohibited in Sanctum)');
  const [about, setAbout] = useState('');

  // Darshan, Aarti & Seva
  const [darshanTimings, setDarshanTimings] = useState('');
  const [aartiTimings, setAartiTimings] = useState('');
  const [sevaInfo, setSevaInfo] = useState('');

  // Dharamshala & Facilities
  const [dharamshalaRooms, setDharamshalaRooms] = useState('');
  const [dharamshalaInfo, setDharamshalaInfo] = useState('');
  const [annadanamInfo, setAnnadanamInfo] = useState('');

  // Trust & 80G
  const [trustRegNo, setTrustRegNo] = useState('');
  const [reg80G, setReg80G] = useState('');
  const [donationUpi, setDonationUpi] = useState('');

  // Contact & Media
  const [contactPhone, setContactPhone] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [youtube, setYoutube] = useState('');
  const [instagram, setInstagram] = useState('');
  const [facebook, setFacebook] = useState('');
  const [twitter, setTwitter] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [galleryImages, setGalleryImages] = useState<string[]>([]);
  const [videoUrls, setVideoUrls] = useState<string[]>([]);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [entityStatus, setEntityStatus] = useState<'pending_review' | 'approved' | 'rejected'>('pending_review');
  const [resubmitting, setResubmitting] = useState(false);

  useEffect(() => {
    try {
      const sessRaw = localStorage.getItem('bharatbn_owner_session');
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        if (sess?.businessName) setTempleName(sess.businessName);
        if (sess?.businessSlug) setSlug(sess.businessSlug);
        if (sess?.phone) setContactPhone(sess.phone);
        if (sess?.ownerEmail) setContactEmail(sess.ownerEmail);
        if (sess?.isVerified || sess?.status === 'approved') setIsVerified(true);
        if (sess?.businessSlug) {
          const apiBase =
            process.env.NEXT_PUBLIC_API_URL ||
            (typeof window !== 'undefined' && window.location.hostname === 'localhost'
              ? 'http://localhost:4000/api/v1'
              : 'https://bharatbn.com/api/v1');
          fetch(`${apiBase}/entities/${encodeURIComponent(sess.businessSlug)}`)
            .then((r) => (r.ok ? r.json() : null))
            .then((ent) => {
              if (ent && (ent.status === 'approved' || ent.isVerified)) {
                setIsVerified(true);
                setEntityStatus('approved');
              } else if (ent && ent.status === 'rejected') {
                setIsVerified(false);
                setEntityStatus('rejected');
              }
            })
            .catch(() => null);
        }
      }
      if (!sessRaw) {
        window.location.replace('/');
        return;
      }
      const raw = localStorage.getItem('bharatbn_temple_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        const activeSlug = sessRaw ? JSON.parse(sessRaw)?.businessSlug : '';
        if (!activeSlug || d.slug === activeSlug) {
          if (d.templeName) setTempleName(d.templeName);
          if (d.instCategory) setInstCategory(d.instCategory);
          if (d.presidingDeity) setPresidingDeity(d.presidingDeity);
          if (d.tradition) setTradition(d.tradition);
          if (d.secondaryDeities) setSecondaryDeities(d.secondaryDeities);
          if (d.establishedYear) setEstablishedYear(d.establishedYear);
          if (d.architectureStyle) setArchitectureStyle(d.architectureStyle);
          if (d.streetAddress) setStreetAddress(d.streetAddress);
          if (d.pincode) setPincode(d.pincode);
          if (d.city) setCity(d.city);
          if (d.district) setDistrict(d.district);
          if (d.stateName) setStateName(d.stateName);
          if (d.mapsUrl) setMapsUrl(d.mapsUrl);
          if (d.nearestTransit) setNearestTransit(d.nearestTransit);
          if (d.dressCode) setDressCode(d.dressCode);
          if (d.photoPolicy) setPhotoPolicy(d.photoPolicy);
          if (d.about) setAbout(d.about);
          if (d.darshanTimings) setDarshanTimings(d.darshanTimings);
          if (d.aartiTimings) setAartiTimings(d.aartiTimings);
          if (d.sevaInfo) setSevaInfo(d.sevaInfo);
          if (d.dharamshalaRooms) setDharamshalaRooms(d.dharamshalaRooms);
          if (d.dharamshalaInfo) setDharamshalaInfo(d.dharamshalaInfo);
          if (d.annadanamInfo) setAnnadanamInfo(d.annadanamInfo);
          if (d.trustRegNo) setTrustRegNo(d.trustRegNo);
          if (d.reg80G) setReg80G(d.reg80G);
          if (d.donationUpi) setDonationUpi(d.donationUpi);
          if (d.contactPhone) setContactPhone(d.contactPhone);
          if (d.contactEmail) setContactEmail(d.contactEmail);
          if (d.website) setWebsite(d.website);
          if (d.youtube) setYoutube(d.youtube);
          if (d.instagram) setInstagram(d.instagram);
          if (d.facebook) setFacebook(d.facebook);
          if (d.twitter) setTwitter(d.twitter);
          if (d.avatarUrl) setAvatarUrl(d.avatarUrl);
          if (d.coverUrl) setCoverUrl(d.coverUrl);
          if (Array.isArray(d.galleryImages)) setGalleryImages(d.galleryImages);
          if (Array.isArray(d.videoUrls)) setVideoUrls(d.videoUrls);
        }
      }
    } catch {}
  }, []);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const location = [city, stateName].filter(Boolean).join(', ') || streetAddress || 'India';
    const payload = {
      templeName,
      slug,
      instCategory,
      presidingDeity,
      tradition,
      secondaryDeities,
      establishedYear,
      architectureStyle,
      streetAddress,
      pincode,
      city,
      district,
      stateName,
      location,
      mapsUrl,
      nearestTransit,
      dressCode,
      photoPolicy,
      about,
      darshanTimings,
      aartiTimings,
      sevaInfo,
      dharamshalaRooms,
      dharamshalaInfo,
      annadanamInfo,
      trustRegNo,
      reg80G,
      donationUpi,
      contactPhone,
      contactEmail,
      website,
      youtube,
      instagram,
      facebook,
      twitter,
      avatarUrl,
      coverUrl,
      galleryImages,
      videoUrls,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('bharatbn_temple_profile_store', JSON.stringify(payload));
      if (avatarUrl) {
        const sRaw = localStorage.getItem('bharatbn_owner_session');
        if (sRaw) {
          const s = JSON.parse(sRaw);
          s.logoUrl = avatarUrl;
          s.avatar = avatarUrl;
          localStorage.setItem('bharatbn_owner_session', JSON.stringify(s));
          window.dispatchEvent(new Event('bharatbn_auth_changed'));
        }
      }
    } catch {}

    if (slug) {
      const apiBase =
        process.env.NEXT_PUBLIC_API_URL ||
        (typeof window !== 'undefined' && window.location.hostname === 'localhost'
          ? 'http://localhost:4000/api/v1'
          : 'https://bharatbn.com/api/v1');
      const token =
        typeof window !== 'undefined'
          ? localStorage.getItem('bharatbn_access_token') ||
            localStorage.getItem('bharatbn_auth_token') ||
            (() => {
              try {
                const s = JSON.parse(localStorage.getItem('bharatbn_owner_session') || '{}');
                return s?.accessToken || s?.token || null;
              } catch {
                return null;
              }
            })()
          : null;
      fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          name: templeName,
          profile: {
            headline: [presidingDeity, tradition].filter(Boolean).join(' • ') || instCategory,
            location,
            phone: contactPhone,
            email: contactEmail,
            website,
            aboutText: about,
            avatarUrl: avatarUrl || undefined,
            coverUrl: coverUrl || undefined,
            sections: payload,
          },
        }),
      }).catch(() => null);
    }

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
    if (e) {
      const order: TempleTab[] = ['identity', 'darshan', 'dharamshala', 'trust', 'contact', 'media'];
      const idx = order.indexOf(activeTab);
      if (idx >= 0 && idx < order.length - 1) {
        setActiveTab(order[idx + 1]);
      }
    }
  };

  const filledCount = [
    templeName,
    presidingDeity,
    tradition,
    streetAddress,
    pincode,
    city,
    stateName,
    darshanTimings,
    aartiTimings,
    trustRegNo,
    contactPhone,
    about,
  ].filter((v) => v && v.trim().length > 0).length;
  const completenessPct = Math.min(100, Math.round((filledCount / 12) * 100));

  const tabs: { id: TempleTab; label: string; icon: any }[] = [
    { id: 'identity', label: 'Identity & Location', icon: MapPin },
    { id: 'darshan', label: 'Darshan, Aarti & Seva', icon: Clock },
    { id: 'dharamshala', label: 'Dharamshala & Facilities', icon: BedDouble },
    { id: 'trust', label: 'Trust, 80G & Banking', icon: FileCheck2 },
    { id: 'contact', label: 'Contact & Digital', icon: PhoneCall },
    { id: 'media', label: 'Photos & Videos', icon: ExternalLink },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {entityStatus === 'approved' && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-3 rounded-xl flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Your profile has been approved and verified by BharatBN Admin.
            </span>
          </div>
        )}

        {entityStatus === 'rejected' && (
          <div className="bg-red-50 border border-red-200 text-red-800 text-xs font-semibold px-4 py-3 rounded-xl flex flex-wrap items-center justify-between gap-3">
            <span>
              Your profile was rejected by the admin. Please update your details and request approval again.
            </span>
            <button
              type="button"
              disabled={resubmitting}
              onClick={async () => {
                setResubmitting(true);
                try {
                  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
                  await fetch(`${apiBase}/entities/${encodeURIComponent(slug || 'temple')}`, {
                    method: 'PATCH',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ status: 'pending_review', isVerified: false }),
                  }).catch(() => null);
                  setEntityStatus('pending_review');
                } finally {
                  setResubmitting(false);
                }
              }}
              className="px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold cursor-pointer disabled:opacity-60"
            >
              {resubmitting ? 'Submitting...' : 'Request Approval Again'}
            </button>
          </div>
        )}

        {savedToast && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-3 rounded-xl flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Temple profile saved and synced to BharatBN.
            </span>
            <Link
              href={`/temple/${slug || 'temple'}`}
              target="_blank"
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
            >
              <ExternalLink className="w-3 h-3" /> View Public Preview
            </Link>
          </div>
        )}

        {/* Cover + Header */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="relative h-36 sm:h-44 bg-gradient-to-r from-[#3B1D0A] via-[#7C2D12] to-[#0F172A]">
            {coverUrl && <img src={coverUrl} alt="Cover" className="w-full h-full object-cover" />}
            <label className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black/80 text-white text-xs font-semibold cursor-pointer">
              Upload Cover
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  const r = new FileReader();
                  r.onload = () => typeof r.result === 'string' && setCoverUrl(r.result);
                  r.readAsDataURL(f);
                }}
              />
            </label>
          </div>
          <div className="px-5 pb-5 -mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4 relative z-10">
            <div className="flex items-end gap-4">
              <label className="w-20 h-20 rounded-2xl border-4 border-white bg-orange-50 shadow-md overflow-hidden flex items-center justify-center cursor-pointer shrink-0">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="DP" className="w-full h-full object-cover" />
                ) : (
                  <Landmark className="w-8 h-8 text-[#C2410C]" />
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (!f) return;
                    const r = new FileReader();
                    r.onload = () => typeof r.result === 'string' && setAvatarUrl(r.result);
                    r.readAsDataURL(f);
                  }}
                />
              </label>
              <div className="pt-10">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-lg sm:text-xl font-black text-slate-900">
                    {templeName || 'Temple / Ashram / Dharamshala'}
                  </h1>
                  {isVerified ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <ShieldCheck className="w-3.5 h-3.5" /> Verified Trust
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      Pending Verification
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {instCategory} {[city, stateName].filter(Boolean).length ? `• ${[city, stateName].filter(Boolean).join(', ')}` : ''}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/temple/${slug || 'temple'}`}
                target="_blank"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Preview Public Page
              </Link>
              <button
                type="button"
                onClick={() => handleSave()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" /> Save Temple Profile
              </button>
            </div>
          </div>
        </section>

        {/* 4 KPI Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-[11px] text-slate-500">Profile Completeness</p>
            <p className="text-xl font-black text-slate-900 mt-1">{completenessPct}%</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-[11px] text-slate-500">Daily Darshan &amp; Aarti</p>
            <p className="text-sm font-bold text-slate-900 mt-1 truncate">{darshanTimings || 'Not set'}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-[11px] text-slate-500">Dharamshala Capacity</p>
            <p className="text-sm font-bold text-slate-900 mt-1 truncate">{dharamshalaRooms || 'Not set'}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-4">
            <p className="text-[11px] text-slate-500">Trust &amp; 80G Compliance</p>
            <p className="text-sm font-bold text-slate-900 mt-1 truncate">{trustRegNo || 'Pending'}</p>
          </div>
        </section>

        {/* 5-Tab Horizontal Stepper */}
        <div className="bg-white border border-slate-200 rounded-2xl p-2 flex gap-1.5 overflow-x-auto">
          {tabs.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  active
                    ? 'bg-orange-50 text-[#C2410C] border border-orange-200'
                    : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                }`}
              >
                <t.icon className="w-3.5 h-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Form Content */}
        <form onSubmit={handleSave} className="space-y-6">
          {activeTab === 'identity' && (
            <>
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">Temple, Ashram &amp; Dharamshala Identity</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Official Temple / Ashram Name *</label>
                    <input type="text" value={templeName} onChange={(e) => setTempleName(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  </div>
                  <div className="space-y-1 relative">
                    <label className="text-xs font-semibold text-slate-700">Institution Category *</label>
                    <button
                      type="button"
                      onClick={() => setIsCatOpen((o) => !o)}
                      className="w-full flex items-center justify-between rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white hover:border-slate-300 text-slate-900 cursor-pointer"
                    >
                      <span>{instCategory}</span>
                      <span className="text-slate-400 text-[10px]">{isCatOpen ? '▲' : '▼'}</span>
                    </button>
                    {isCatOpen && (
                      <div className="absolute z-40 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-lg py-1 overflow-hidden">
                        {[
                          'Mandir + Dharamshala Complex',
                          'Temple / Mandir Trust',
                          'Ashram & Spiritual Retreat',
                          'Dharamshala & Pilgrim Stay',
                        ].map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              setInstCategory(opt);
                              setIsCatOpen(false);
                            }}
                            className={`w-full text-left px-3 py-2 text-xs flex items-center justify-between cursor-pointer ${
                              instCategory === opt
                                ? 'bg-orange-50 text-[#C2410C] font-semibold'
                                : 'text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span>{opt}</span>
                            {instCategory === opt && <CheckCircle2 className="w-3.5 h-3.5 text-[#C2410C]" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Presiding Deity (Mulavar) *</label>
                    <input type="text" placeholder="e.g. Lord Shiva (Jyotirlinga Swaroop)" value={presidingDeity} onChange={(e) => setPresidingDeity(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Sampradaya / Tradition</label>
                    <input type="text" placeholder="e.g. Shaiva, Vaishnava, Shakta" value={tradition} onChange={(e) => setTradition(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-700">Secondary Deities (Upadevata)</label>
                    <input type="text" placeholder="e.g. Maa Annapurna, Kaal Bhairav, Ganesha, Nandi" value={secondaryDeities} onChange={(e) => setSecondaryDeities(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Established Year / Era</label>
                    <input type="text" placeholder="e.g. 1780 CE" value={establishedYear} onChange={(e) => setEstablishedYear(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Architecture Style</label>
                    <select value={architectureStyle} onChange={(e) => setArchitectureStyle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs bg-white">
                      <option>Nagara</option>
                      <option>Dravidian</option>
                      <option>Vesara</option>
                      <option>Modern / Heritage</option>
                    </select>
                  </div>
                </div>
              </section>

              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">Location &amp; Pilgrim Navigation</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input type="text" placeholder="Street Address / Mandir Marg / Landmark *" value={streetAddress} onChange={(e) => setStreetAddress(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="text" placeholder="PIN Code *" value={pincode} onChange={(e) => setPincode(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="text" placeholder="City / Town *" value={city} onChange={(e) => setCity(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="text" placeholder="District" value={district} onChange={(e) => setDistrict(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="text" placeholder="State / Union Territory *" value={stateName} onChange={(e) => setStateName(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="url" placeholder="Google Maps Location URL" value={mapsUrl} onChange={(e) => setMapsUrl(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="text" placeholder="Nearest Railway / Airport" value={nearestTransit} onChange={(e) => setNearestTransit(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </section>

              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">History, Significance &amp; Pilgrim Etiquette</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Dress Code Requirement" value={dressCode} onChange={(e) => setDressCode(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <input type="text" placeholder="Mobile & Photography Policy" value={photoPolicy} onChange={(e) => setPhotoPolicy(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                  <textarea rows={3} placeholder="History, Sthala Purana & Architectural Significance" value={about} onChange={(e) => setAbout(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                </div>
              </section>
            </>
          )}

          {activeTab === 'darshan' && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Darshan, Aarti &amp; Seva Timings</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Darshan Timings (e.g. 5:00 AM - 9:30 PM)" value={darshanTimings} onChange={(e) => setDarshanTimings(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="Aarti Timings (e.g. Mangala 5:30 AM, Sandhya 7:00 PM)" value={aartiTimings} onChange={(e) => setAartiTimings(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <textarea rows={3} placeholder="Special Seva, Rudrabhishek & Puja Booking Details" value={sevaInfo} onChange={(e) => setSevaInfo(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
            </section>
          )}

          {activeTab === 'dharamshala' && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Dharamshala &amp; Pilgrim Facilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Dharamshala Room Capacity (e.g. 48 Rooms)" value={dharamshalaRooms} onChange={(e) => setDharamshalaRooms(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="Annadanam / Prasad Hall Info" value={annadanamInfo} onChange={(e) => setAnnadanamInfo(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <textarea rows={3} placeholder="Room Types, Booking Process & Facilities (AC/Non-AC, Parking)" value={dharamshalaInfo} onChange={(e) => setDharamshalaInfo(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
            </section>
          )}

          {activeTab === 'trust' && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Trust, 80G &amp; Banking</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Trust Registration No." value={trustRegNo} onChange={(e) => setTrustRegNo(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="80G Certificate No." value={reg80G} onChange={(e) => setReg80G(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="Official Donation UPI / Bank Details" value={donationUpi} onChange={(e) => setDonationUpi(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
            </section>
          )}

          {activeTab === 'contact' && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Contact &amp; Digital</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input type="text" placeholder="Helpline / Booking Phone" value={contactPhone} onChange={(e) => setContactPhone(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="email" placeholder="Official Trust Email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="url" placeholder="Official Website (https://...)" value={website} onChange={(e) => setWebsite(e.target.value)} className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="YouTube Channel (@handle or URL)" value={youtube} onChange={(e) => setYoutube(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="Instagram (@username or URL)" value={instagram} onChange={(e) => setInstagram(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="Facebook Page (@handle or URL)" value={facebook} onChange={(e) => setFacebook(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
                <input type="text" placeholder="X / Twitter (@handle or URL)" value={twitter} onChange={(e) => setTwitter(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2 text-xs" />
              </div>
            </section>
          )}

          {activeTab === 'media' && (
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
              <h2 className="text-base font-bold text-slate-900">Temple Photos &amp; Darshan Videos</h2>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-slate-700 block">Upload Temple Photos</label>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = Array.from(e.target.files || []);
                    files.forEach((f) => {
                      const r = new FileReader();
                      r.onload = () => {
                        if (typeof r.result !== 'string') return;
                        const img = new Image();
                        img.onload = () => {
                          const maxW = 900;
                          const scale = img.width > maxW ? maxW / img.width : 1;
                          const canvas = document.createElement('canvas');
                          canvas.width = Math.round(img.width * scale);
                          canvas.height = Math.round(img.height * scale);
                          const ctx = canvas.getContext('2d');
                          if (ctx) {
                            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
                            setGalleryImages((prev) => [...prev, canvas.toDataURL('image/jpeg', 0.72)]);
                          } else {
                            setGalleryImages((prev) => [...prev, r.result as string]);
                          }
                        };
                        img.src = r.result;
                      };
                      r.readAsDataURL(f);
                    });
                  }}
                  className="text-xs"
                />
                {galleryImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    {galleryImages.map((img, i) => (
                      <div key={i} className="relative rounded-xl overflow-hidden border border-slate-200 h-24">
                        <img src={img} alt={`Temple ${i + 1}`} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => setGalleryImages(galleryImages.filter((_, idx) => idx !== i))}
                          className="absolute top-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] cursor-pointer"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="text-xs font-semibold text-slate-700 block">Add Aarti / Darshan Video Link (YouTube or MP4 URL)</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=... or .mp4"
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    className="flex-1 rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (!newVideoUrl.trim()) return;
                      setVideoUrls([...videoUrls, newVideoUrl.trim()]);
                      setNewVideoUrl('');
                    }}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                  >
                    + Add Video
                  </button>
                </div>
                {videoUrls.length > 0 && (
                  <ul className="space-y-1.5 pt-2">
                    {videoUrls.map((v, i) => (
                      <li key={i} className="flex items-center justify-between text-xs bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                        <span className="truncate max-w-md">{v}</span>
                        <button
                          type="button"
                          onClick={() => setVideoUrls(videoUrls.filter((_, idx) => idx !== i))}
                          className="text-red-600 font-bold cursor-pointer"
                        >
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          )}

          <div className="flex items-center justify-end gap-3">
            {savedToast && (
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Saved!
              </span>
            )}
            <button
              type="submit"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-xs font-bold shadow-xs cursor-pointer transition ${
                savedToast ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-[#C2410C] hover:bg-[#9A3412]'
              }`}
            >
              {savedToast ? <CheckCircle2 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {savedToast ? 'Saved!' : activeTab === 'media' ? 'Save Temple Profile' : 'Save & Next →'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
