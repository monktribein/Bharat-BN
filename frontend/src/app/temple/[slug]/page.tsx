'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Landmark, Clock, BedDouble, MapPin, ArrowLeft, PhoneCall } from 'lucide-react';

export default function TemplePublicProfilePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : 'temple';

  const [temple, setTemple] = useState({
    templeName: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    tradition: 'Temple, Ashram & Pilgrim Trust',
    location: 'India',
    darshanTimings: '',
    aartiTimings: '',
    dharamshalaInfo: '',
    trustRegNo: '',
    contactPhone: '',
    website: '',
    about: '',
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_temple_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && (!d.slug || d.slug === slug)) setTemple((prev) => ({ ...prev, ...d }));
      }
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((ent) => {
        if (ent && ent.name) {
          const sec = ent.profile?.sections || {};
          setTemple((prev) => ({
            ...prev,
            templeName: ent.name || prev.templeName,
            tradition: ent.profile?.headline || prev.tradition,
            location: ent.profile?.location || prev.location,
            contactPhone: ent.profile?.phone || prev.contactPhone,
            website: ent.profile?.website || prev.website,
            about: ent.profile?.aboutText || prev.about,
            darshanTimings: sec.darshanTimings || prev.darshanTimings,
            aartiTimings: sec.aartiTimings || prev.aartiTimings,
            dharamshalaInfo: sec.dharamshalaInfo || prev.dharamshalaInfo,
            trustRegNo: sec.trustRegNo || prev.trustRegNo,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <Link href="/dashboard/temple" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Temple Dashboard
        </Link>

        <section className="bg-white border border-slate-200 rounded-2xl p-6 flex items-start gap-4">
          <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-200 text-[#C2410C] flex items-center justify-center shrink-0">
            <Landmark className="w-8 h-8" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">{temple.templeName}</h1>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5" /> Temple &amp; Ashram
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">{temple.tradition}</p>
            <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {temple.location}
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#C2410C]" /> Darshan &amp; Aarti Timings
            </h2>
            <p className="text-xs text-slate-600"><strong>Darshan:</strong> {temple.darshanTimings || '—'}</p>
            <p className="text-xs text-slate-600"><strong>Aarti:</strong> {temple.aartiTimings || '—'}</p>
          </section>

          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-[#C2410C]" /> Dharamshala &amp; Contact
            </h2>
            <p className="text-xs text-slate-600"><strong>Stay:</strong> {temple.dharamshalaInfo || '—'}</p>
            <p className="text-xs text-slate-600 flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5" /> {temple.contactPhone || '—'}
            </p>
          </section>
        </div>

        {temple.about && (
          <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
            <h2 className="text-sm font-bold text-slate-900">About &amp; Significance</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{temple.about}</p>
          </section>
        )}
      </div>
    </div>
  );
}
