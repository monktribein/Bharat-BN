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
} from 'lucide-react';

export default function TempleDashboardPage() {
  const [savedToast, setSavedToast] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const [templeName, setTempleName] = useState('');
  const [slug, setSlug] = useState('');
  const [tradition, setTradition] = useState('');
  const [location, setLocation] = useState('');
  const [darshanTimings, setDarshanTimings] = useState('');
  const [aartiTimings, setAartiTimings] = useState('');
  const [dharamshalaInfo, setDharamshalaInfo] = useState('');
  const [trustRegNo, setTrustRegNo] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [website, setWebsite] = useState('');
  const [about, setAbout] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');

  useEffect(() => {
    try {
      const sessRaw = localStorage.getItem('bharatbn_owner_session');
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        if (sess?.businessName) setTempleName(sess.businessName);
        if (sess?.businessSlug) setSlug(sess.businessSlug);
        if (sess?.phone) setContactPhone(sess.phone);
        if (sess?.isVerified || sess?.status === 'approved') setIsVerified(true);
        if (sess?.businessSlug) {
          const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
          fetch(`${apiBase}/entities/${encodeURIComponent(sess.businessSlug)}`)
            .then((r) => (r.ok ? r.json() : null))
            .then((ent) => {
              if (ent && (ent.status === 'approved' || ent.isVerified)) setIsVerified(true);
            })
            .catch(() => null);
        }
      }
      const raw = localStorage.getItem('bharatbn_temple_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        const activeSlug = sessRaw ? JSON.parse(sessRaw)?.businessSlug : '';
        if (!activeSlug || d.slug === activeSlug) {
          if (d.templeName) setTempleName(d.templeName);
          if (d.tradition) setTradition(d.tradition);
          if (d.location) setLocation(d.location);
          if (d.darshanTimings) setDarshanTimings(d.darshanTimings);
          if (d.aartiTimings) setAartiTimings(d.aartiTimings);
          if (d.dharamshalaInfo) setDharamshalaInfo(d.dharamshalaInfo);
          if (d.trustRegNo) setTrustRegNo(d.trustRegNo);
          if (d.contactPhone) setContactPhone(d.contactPhone);
          if (d.website) setWebsite(d.website);
          if (d.about) setAbout(d.about);
          if (d.avatarUrl) setAvatarUrl(d.avatarUrl);
          if (d.coverUrl) setCoverUrl(d.coverUrl);
        }
      }
    } catch {}
  }, []);

  const handleSave = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const payload = {
      templeName,
      slug,
      tradition,
      location,
      darshanTimings,
      aartiTimings,
      dharamshalaInfo,
      trustRegNo,
      contactPhone,
      website,
      about,
      avatarUrl,
      coverUrl,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('bharatbn_temple_profile_store', JSON.stringify(payload));
    } catch {}

    if (slug) {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
      const token = typeof window !== 'undefined' ? localStorage.getItem('bharatbn_auth_token') : null;
      fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          name: templeName,
          profile: {
            headline: tradition,
            location,
            phone: contactPhone,
            website,
            aboutText: about,
            avatarUrl: avatarUrl || undefined,
            coverUrl: coverUrl || undefined,
            sections: { darshanTimings, aartiTimings, dharamshalaInfo, trustRegNo },
          },
        }),
      }).catch(() => null);
    }

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {savedToast && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-3 rounded-xl flex items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Temple / Ashram details saved and synced.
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

        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="relative h-36 sm:h-44 bg-gradient-to-r from-amber-900 via-orange-900 to-slate-900">
            {coverUrl && <img src={coverUrl} alt="Cover" className="w-full h-full object-cover" />}
            <label className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-black/60 text-white text-xs font-semibold cursor-pointer">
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
          <div className="px-5 pb-5 -mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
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
                  {tradition || 'Spiritual, Heritage & Pilgrim Services'}
                </p>
              </div>
            </div>
            <Link
              href={`/temple/${slug || 'temple'}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 self-start md:self-auto"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Preview Public Page
            </Link>
          </div>
        </section>

        <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900">Temple, Ashram &amp; Dharamshala Details</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Temple / Ashram / Dharamshala Name"
              value={templeName}
              onChange={(e) => setTempleName(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Deity / Sampradaya / Tradition"
              value={tradition}
              onChange={(e) => setTradition(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="City & State (e.g. Varanasi, UP)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Trust / 80G Registration No."
              value={trustRegNo}
              onChange={(e) => setTrustRegNo(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Darshan Timings (e.g. 5:00 AM - 12:00 PM, 4:00 PM - 9:00 PM)"
              value={darshanTimings}
              onChange={(e) => setDarshanTimings(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Aarti Timings (e.g. Mangala 5:30 AM, Sandhya 7:00 PM)"
              value={aartiTimings}
              onChange={(e) => setAartiTimings(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Dharamshala / Pilgrim Stay Details"
              value={dharamshalaInfo}
              onChange={(e) => setDharamshalaInfo(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="text"
              placeholder="Helpline / Booking Phone"
              value={contactPhone}
              onChange={(e) => setContactPhone(e.target.value)}
              className="rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <input
              type="url"
              placeholder="Official Website (https://...)"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
            <textarea
              rows={3}
              placeholder="History, Significance & Pilgrim Facilities"
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </div>
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold cursor-pointer"
            >
              <Save className="w-4 h-4" /> Save Profile
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
