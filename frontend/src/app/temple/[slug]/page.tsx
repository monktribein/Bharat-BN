'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Landmark,
  Clock,
  BedDouble,
  MapPin,
  ArrowLeft,
  PhoneCall,
  Mail,
  Globe,
  FileCheck2,
  ExternalLink,
} from 'lucide-react';

export default function TemplePublicProfilePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : 'temple';

  const [temple, setTemple] = useState({
    templeName: slug.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
    instCategory: 'Temple & Ashram',
    presidingDeity: '',
    tradition: '',
    secondaryDeities: '',
    establishedYear: '',
    architectureStyle: '',
    streetAddress: '',
    pincode: '',
    city: '',
    district: '',
    stateName: '',
    location: 'India',
    mapsUrl: '',
    nearestTransit: '',
    dressCode: '',
    photoPolicy: '',
    about: '',
    darshanTimings: '',
    aartiTimings: '',
    sevaInfo: '',
    dharamshalaRooms: '',
    dharamshalaInfo: '',
    annadanamInfo: '',
    trustRegNo: '',
    reg80G: '',
    donationUpi: '',
    contactPhone: '',
    contactEmail: '',
    website: '',
    youtube: '',
    instagram: '',
    facebook: '',
    twitter: '',
    avatarUrl: '',
    coverUrl: '',
    galleryImages: [] as string[],
    videoUrls: [] as string[],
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
          const entAvatar =
            ent.profile?.avatarUrl && !ent.profile.avatarUrl.includes('default-avatar')
              ? ent.profile.avatarUrl
              : '';
          const entCover =
            ent.profile?.coverUrl && !ent.profile.coverUrl.includes('default-cover')
              ? ent.profile.coverUrl
              : '';
          setTemple((prev) => ({
            ...prev,
            ...Object.fromEntries(Object.entries(sec).filter(([, v]) => v !== '' && v != null)),
            templeName: ent.name || prev.templeName,
            location: ent.profile?.location || prev.location,
            contactPhone: ent.profile?.phone || prev.contactPhone,
            contactEmail: ent.profile?.email || prev.contactEmail,
            website: ent.profile?.website || prev.website,
            about: ent.profile?.aboutText || prev.about,
            avatarUrl: entAvatar || prev.avatarUrl,
            coverUrl: entCover || prev.coverUrl,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  const fullAddress =
    [temple.streetAddress, temple.city, temple.district, temple.stateName, temple.pincode]
      .filter(Boolean)
      .join(', ') || temple.location;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <Link href="/dashboard/temple" className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Temple Dashboard
        </Link>

        {/* Cover Banner + Header */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="h-36 sm:h-48 bg-gradient-to-r from-[#3B1D0A] via-[#7C2D12] to-[#0F172A]">
            {temple.coverUrl && <img src={temple.coverUrl} alt="Cover" className="w-full h-full object-cover" />}
          </div>
          <div className="px-6 pb-6 -mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 rounded-2xl border-4 border-white bg-orange-50 shadow-md overflow-hidden flex items-center justify-center shrink-0">
                {temple.avatarUrl ? (
                  <img src={temple.avatarUrl} alt="DP" className="w-full h-full object-cover" />
                ) : (
                  <Landmark className="w-8 h-8 text-[#C2410C]" />
                )}
              </div>
              <div className="pt-10">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900">{temple.templeName}</h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> {temple.instCategory}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">
                  {[temple.presidingDeity, temple.tradition].filter(Boolean).join(' • ') || 'Spiritual, Heritage & Pilgrim Services'}
                </p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {fullAddress}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
              {temple.website && (
                <a
                  href={temple.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] text-white text-xs font-bold"
                >
                  <Globe className="w-3.5 h-3.5" /> Official Website
                </a>
              )}
              {[
                {
                  label: 'YouTube',
                  url: temple.youtube,
                  base: 'https://youtube.com/',
                  icon: (
                    <svg className="w-3.5 h-3.5 text-red-600 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  ),
                },
                {
                  label: 'Instagram',
                  url: temple.instagram,
                  base: 'https://instagram.com/',
                  icon: (
                    <svg className="w-3.5 h-3.5 text-pink-600 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                    </svg>
                  ),
                },
                {
                  label: 'Facebook',
                  url: temple.facebook,
                  base: 'https://facebook.com/',
                  icon: (
                    <svg className="w-3.5 h-3.5 text-blue-600 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  ),
                },
                {
                  label: 'X',
                  url: temple.twitter,
                  base: 'https://x.com/',
                  icon: (
                    <svg className="w-3.5 h-3.5 text-slate-900 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                  ),
                },
              ]
                .filter((s) => s.url)
                .map((s) => {
                  const href = /^https?:\/\//i.test(s.url)
                    ? s.url
                    : `${s.base}${s.url.replace(/^@/, '')}`;
                  return (
                    <a
                      key={s.label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
                    >
                      {s.icon}
                      {s.label}
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  );
                })}
            </div>
          </div>
        </section>

        {/* 4-Metric Strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: 'Presiding Deity', value: temple.presidingDeity || '—' },
            { label: 'Established', value: temple.establishedYear || '—' },
            { label: 'Dharamshala', value: temple.dharamshalaRooms || '—' },
            { label: 'Trust Reg.', value: temple.trustRegNo || '—' },
          ].map((m) => (
            <div key={m.label} className="bg-white border border-slate-200 rounded-2xl p-4">
              <p className="text-[11px] text-slate-500">{m.label}</p>
              <p className="text-sm font-bold text-slate-900 mt-1 truncate">{m.value}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C2410C]" /> Darshan, Aarti &amp; Seva
              </h2>
              <div className="space-y-2 text-xs text-slate-600">
                <p><strong>Darshan Timings:</strong> {temple.darshanTimings || '—'}</p>
                <p><strong>Aarti Timings:</strong> {temple.aartiTimings || '—'}</p>
                {temple.sevaInfo && <p><strong>Seva &amp; Puja:</strong> {temple.sevaInfo}</p>}
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <BedDouble className="w-4 h-4 text-[#C2410C]" /> Dharamshala &amp; Pilgrim Facilities
              </h2>
              <div className="space-y-2 text-xs text-slate-600">
                <p><strong>Capacity:</strong> {temple.dharamshalaRooms || '—'}</p>
                <p><strong>Stay Details:</strong> {temple.dharamshalaInfo || '—'}</p>
                {temple.annadanamInfo && <p><strong>Annadanam / Prasad:</strong> {temple.annadanamInfo}</p>}
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900">History, Architecture &amp; Etiquette</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600">
                {temple.secondaryDeities && <p><strong>Secondary Deities:</strong> {temple.secondaryDeities}</p>}
                {temple.architectureStyle && <p><strong>Architecture:</strong> {temple.architectureStyle}</p>}
                {temple.dressCode && <p><strong>Dress Code:</strong> {temple.dressCode}</p>}
                {temple.photoPolicy && <p><strong>Photography:</strong> {temple.photoPolicy}</p>}
              </div>
              {temple.about && <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-100">{temple.about}</p>}
            </section>

            {(temple.galleryImages.length > 0 || temple.videoUrls.length > 0) && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">Photos &amp; Darshan Videos</h2>
                {temple.galleryImages.length > 0 && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {temple.galleryImages.map((img, i) => (
                      <img key={i} src={img} alt={`Temple ${i + 1}`} className="w-full h-32 object-cover rounded-xl border border-slate-200" />
                    ))}
                  </div>
                )}
                {temple.videoUrls.length > 0 && (
                  <div className="space-y-2 pt-2">
                    {temple.videoUrls.map((v, i) => (
                      <a key={i} href={v} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-[#C2410C]">
                        <span className="truncate">Watch Darshan / Aarti Video #{i + 1}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            )}
          </div>

          {/* Right Column */}
          <aside className="lg:col-span-4 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-emerald-600" /> Trust &amp; Donations
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Trust Reg.</span>
                  <span className="font-semibold text-slate-900">{temple.trustRegNo || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">80G Cert.</span>
                  <span className="font-semibold text-slate-900">{temple.reg80G || '—'}</span>
                </div>
                {temple.donationUpi && (
                  <div className="py-1.5">
                    <span className="text-slate-500 block">Donation UPI / Bank</span>
                    <span className="font-semibold text-slate-900 break-all">{temple.donationUpi}</span>
                  </div>
                )}
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-slate-900">Contact &amp; Navigation</h2>
              <div className="space-y-2 text-xs text-slate-600">
                <p className="flex items-center gap-1.5"><PhoneCall className="w-3.5 h-3.5 text-slate-400" /> {temple.contactPhone || '—'}</p>
                {temple.contactEmail && <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-slate-400" /> {temple.contactEmail}</p>}
                {temple.nearestTransit && <p><strong>Nearest Transit:</strong> {temple.nearestTransit}</p>}
                {(() => {
                  const mapQuery = [temple.templeName, temple.streetAddress, temple.location].filter(Boolean).join(', ') || temple.templeName;
                  const embedSrc = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
                  const openHref =
                    temple.mapsUrl || `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;
                  return (
                    <div className="pt-2 space-y-2.5">
                      <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100 h-48 w-full shadow-xs">
                        <iframe
                          title={`${temple.templeName} Location Map`}
                          src={embedSrc}
                          className="w-full h-full border-0"
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          allowFullScreen
                        />
                      </div>
                      <a
                        href={openHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#C2410C] border border-orange-200 text-xs font-bold transition"
                      >
                        Open in Google Maps <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  );
                })()}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
