'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  GraduationCap,
  MapPin,
  PhoneCall,
  Briefcase,
  ArrowLeft,
} from 'lucide-react';

interface DegreeProgram {
  id: string;
  name: string;
  duration: string;
  seats: string;
  annualFee: string;
}

export default function InstitutionPublicProfilePage() {
  const params = useParams();
  const slug =
    typeof params?.slug === 'string' ? params.slug : 'deccan-institute-of-technology-design';

  const [inst, setInst] = useState({
    instName: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    affiliation: 'Accredited Institution',
    location: 'India',
    aisheCode: '',
    naacGrade: '',
    admissionsEmail: '',
    helpline: '',
    website: '',
    placementRate: '',
    avgPackage: '',
    programs: [] as DegreeProgram[],
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_institution_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && (!d.slug || d.slug === slug)) {
          setInst((prev) => ({
            ...prev,
            instName: d.instName || prev.instName,
            affiliation: d.affiliation || prev.affiliation,
            location: d.location || prev.location,
            aisheCode: d.aisheCode || prev.aisheCode,
            naacGrade: d.naacGrade || prev.naacGrade,
            admissionsEmail: d.admissionsEmail || prev.admissionsEmail,
            helpline: d.helpline || prev.helpline,
            website: d.website || prev.website,
            placementRate: d.placementRate || prev.placementRate,
            avgPackage: d.avgPackage || prev.avgPackage,
            programs: Array.isArray(d.programs) ? d.programs : prev.programs,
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
          setInst((prev) => ({
            ...prev,
            instName: ent.name || prev.instName,
            affiliation: ent.profile?.headline || prev.affiliation,
            location: ent.profile?.location || prev.location,
            helpline: ent.profile?.phone || prev.helpline,
            website: ent.profile?.website || prev.website,
            aisheCode: sec.aisheCode || prev.aisheCode,
            naacGrade: sec.naacGrade || prev.naacGrade,
            admissionsEmail: sec.admissionsEmail || ent.profile?.email || prev.admissionsEmail,
            placementRate: sec.placementRate || prev.placementRate,
            avgPackage: sec.avgPackage || prev.avgPackage,
            programs: Array.isArray(sec.programs) && sec.programs.length > 0 ? sec.programs : prev.programs,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <Link
          href="/dashboard/institution"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Institution Dashboard
        </Link>

        {/* Hero */}
        <section className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center shrink-0">
              <GraduationCap className="w-8 h-8" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{inst.instName}</h1>
                {inst.naacGrade && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> {inst.naacGrade}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{inst.affiliation}</p>
              <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" /> {inst.location}
              </p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Programs & Placements */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Programs &amp; Degrees</h2>
              {inst.programs.length === 0 ? (
                <p className="text-xs text-slate-500">No degree programs added yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {inst.programs.map((p) => (
                    <div key={p.id} className="border border-slate-200 rounded-xl p-4 space-y-2">
                      <h3 className="text-sm font-bold text-slate-900">{p.name}</h3>
                      <p className="text-xs text-slate-500">{p.duration} &bull; {p.seats}</p>
                      <p className="text-xs font-bold text-[#C2410C]">{p.annualFee || 'Fee on request'}</p>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-[#C2410C]" /> Placement Highlights
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] text-slate-500 block">Placement Rate</span>
                  <span className="text-lg font-black text-slate-900">{inst.placementRate || '—'}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="text-[11px] text-slate-500 block">Average Package</span>
                  <span className="text-lg font-black text-slate-900">{inst.avgPackage || '—'}</span>
                </div>
              </div>
            </section>
          </div>

          {/* Right: Admissions & Accreditation */}
          <aside className="lg:col-span-4 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#C2410C]" /> Admissions &amp; Accreditation
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">AISHE Code</span>
                  <span className="font-semibold text-slate-900">{inst.aisheCode || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">NAAC Grade</span>
                  <span className="font-semibold text-slate-900">{inst.naacGrade || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Admissions Email</span>
                  <span className="font-semibold text-slate-900 truncate max-w-[160px]">{inst.admissionsEmail || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-slate-500">Helpline</span>
                  <span className="font-semibold text-slate-900">{inst.helpline || '—'}</span>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
