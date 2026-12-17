'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  MapPin,
  Globe,
  HeartHandshake,
  FileCheck2,
  ArrowLeft,
} from 'lucide-react';

interface CampaignItem {
  id: string;
  title: string;
  category: string;
  raised: number;
  goal: number;
  donors: number;
  daysLeft: number;
}

export default function NgoPublicProfilePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : 'sevakiran-foundation';

  const [ngo, setNgo] = useState({
    name: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    tagline: 'Registered NGO & Non-Profit',
    location: 'India',
    about: 'Verified Non-Profit Organization on BharatBN.',
    website: '',
    reg80G: '',
    reg12A: '',
    csr1: '',
    fcra: '',
    campaigns: [] as CampaignItem[],
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_ngo_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && (!d.slug || d.slug === slug)) {
          setNgo((prev) => ({
            ...prev,
            name: d.ngoName || prev.name,
            tagline: d.tagline || prev.tagline,
            location: d.location || prev.location,
            about: d.about || prev.about,
            website: d.website || prev.website,
            reg80G: d.reg80G || prev.reg80G,
            reg12A: d.reg12A || prev.reg12A,
            csr1: d.csr1 || prev.csr1,
            fcra: d.fcra || prev.fcra,
            campaigns: Array.isArray(d.campaigns) ? d.campaigns : prev.campaigns,
          }));
        }
      }
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((ent) => {
        if (ent && ent.name) {
          const sec = ent.profile?.sections || {};
          setNgo((prev) => ({
            ...prev,
            name: ent.name || prev.name,
            tagline: ent.profile?.headline || prev.tagline,
            location: ent.profile?.location || prev.location,
            about: ent.profile?.aboutText || prev.about,
            website: ent.profile?.website || prev.website,
            reg80G: sec.reg80G || prev.reg80G,
            reg12A: sec.reg12A || prev.reg12A,
            csr1: sec.csr1 || prev.csr1,
            fcra: sec.fcra || prev.fcra,
            campaigns: Array.isArray(sec.campaigns) && sec.campaigns.length > 0 ? sec.campaigns : prev.campaigns,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <Link
          href="/dashboard/ngo"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to NGO Dashboard
        </Link>

        {/* Hero Header with Cover Banner */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
          <div className="h-36 sm:h-44 bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#C2410C]/80" />
          <div className="px-6 pb-6 -mt-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="flex items-end gap-4">
              <div className="w-20 h-20 rounded-2xl border-4 border-white bg-orange-50 shadow-md flex items-center justify-center text-[#C2410C] font-black text-2xl shrink-0">
                {ngo.name.charAt(0).toUpperCase()}
              </div>
              <div className="pt-10">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900">{ngo.name}</h1>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> NGO &bull; 80G &amp; 12A
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{ngo.tagline}</p>
                <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {ngo.location}
                </p>
              </div>
            </div>
            {ngo.website && (
              <a
                href={ngo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold self-start md:self-auto"
              >
                <Globe className="w-3.5 h-3.5" /> Visit Website
              </a>
            )}
          </div>
        </section>

        {/* 4-Metric Impact Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Active Campaigns', value: String(ngo.campaigns.length) },
            { label: '80G Tax Exempt', value: ngo.reg80G ? 'Verified' : 'Pending' },
            { label: '12A / CSR-1', value: ngo.reg12A || ngo.csr1 ? 'Registered' : '—' },
            { label: 'Profile Status', value: 'Verified' },
          ].map((m) => (
            <div key={m.label} className="bg-white border border-slate-200 rounded-2xl p-4">
              <p className="text-[11px] text-slate-500">{m.label}</p>
              <p className="text-base sm:text-lg font-black text-slate-900 mt-1">{m.value}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: About & Campaigns */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-[#C2410C]" /> About &amp; Mission
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{ngo.about}</p>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Active Fundraising Campaigns</h2>
              {ngo.campaigns.length === 0 ? (
                <p className="text-xs text-slate-500">No active campaigns published yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {ngo.campaigns.map((c) => {
                    const pct = Math.min(100, Math.round((c.raised / (c.goal || 1)) * 100));
                    return (
                      <div key={c.id} className="border border-slate-200 rounded-xl p-4 space-y-2.5">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-[#C2410C]">
                          {c.category}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900">{c.title}</h3>
                        <div className="flex justify-between text-xs">
                          <span className="font-bold">₹{(c.raised / 100000).toFixed(1)}L raised</span>
                          <span className="text-slate-500">Goal: ₹{(c.goal / 100000).toFixed(1)}L ({pct}%)</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-[#C2410C]" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Right Column: Compliance & Registrations */}
          <aside className="lg:col-span-4 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-emerald-600" /> Compliance &amp; Registrations
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">80G Certificate</span>
                  <span className="font-semibold text-slate-900">{ngo.reg80G || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">12A Registration</span>
                  <span className="font-semibold text-slate-900">{ngo.reg12A || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">MCA CSR-1</span>
                  <span className="font-semibold text-slate-900">{ngo.csr1 || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500">FCRA</span>
                  <span className="font-semibold text-slate-900">{ngo.fcra || '—'}</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
