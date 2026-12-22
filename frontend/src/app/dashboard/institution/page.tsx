'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ExternalLink,
  Save,
  Send,
  Plus,
  Trash2,
  GraduationCap,
  BookOpen,
  Briefcase,
  Users,
  Award,
  CheckCircle2,
} from 'lucide-react';

type InstStep = 'campus' | 'admissions' | 'placements' | 'faculty' | 'audit';

interface DegreeProgram {
  id: string;
  name: string;
  duration: string;
  seats: string;
  annualFee: string;
}

export default function InstitutionDashboardPage() {
  const [activeStep, setActiveStep] = useState<InstStep>('campus');
  const [savedToast, setSavedToast] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const [instName, setInstName] = useState('Deccan Institute of Technology & Design');
  const [slug, setSlug] = useState('deccan-institute-of-technology-design');
  const [affiliation, setAffiliation] = useState('Savitribai Phule Pune University (SPPU)');
  const [location, setLocation] = useState('Pune, Maharashtra');
  const [aisheCode, setAisheCode] = useState('C-41208');
  const [naacGrade, setNaacGrade] = useState('NAAC A+ (CGPA 3.42)');
  const [admissionsEmail, setAdmissionsEmail] = useState('admissions@deccantech.edu.in');
  const [helpline, setHelpline] = useState('+91 20 2565 8900');
  const [website, setWebsite] = useState('https://deccantech.edu.in');
  const [placementRate, setPlacementRate] = useState('94%');
  const [avgPackage, setAvgPackage] = useState('₹14.2L');

  const [programs, setPrograms] = useState<DegreeProgram[]>([
    {
      id: 'p1',
      name: 'B.Tech in AI & Product Engineering',
      duration: '4 Years (Full-Time)',
      seats: '120 Seats',
      annualFee: '₹1,85,000 / yr',
    },
    {
      id: 'p2',
      name: 'M.Des in Interaction & Systems',
      duration: '2 Years (Full-Time)',
      seats: '60 Seats',
      annualFee: '₹2,10,000 / yr',
    },
  ]);

  useEffect(() => {
    try {
      const sessRaw = localStorage.getItem('bharatbn_owner_session');
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        if (sess?.businessName) setInstName(sess.businessName);
        if (sess?.businessSlug) setSlug(sess.businessSlug);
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
      const instRaw = localStorage.getItem('bharatbn_institution_profile_store');
      if (instRaw) {
        const d = JSON.parse(instRaw);
        if (d.instName) setInstName(d.instName);
        if (d.affiliation) setAffiliation(d.affiliation);
        if (d.location) setLocation(d.location);
        if (d.aisheCode) setAisheCode(d.aisheCode);
        if (d.naacGrade) setNaacGrade(d.naacGrade);
        if (d.admissionsEmail) setAdmissionsEmail(d.admissionsEmail);
        if (d.helpline) setHelpline(d.helpline);
        if (d.website) setWebsite(d.website);
        if (d.placementRate) setPlacementRate(d.placementRate);
        if (d.avgPackage) setAvgPackage(d.avgPackage);
        if (Array.isArray(d.programs)) setPrograms(d.programs);
      }
    } catch {}
  }, []);

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const payload = {
      instName,
      slug,
      affiliation,
      location,
      aisheCode,
      naacGrade,
      admissionsEmail,
      helpline,
      website,
      placementRate,
      avgPackage,
      programs,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('bharatbn_institution_profile_store', JSON.stringify(payload));
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    const token =
      typeof window !== 'undefined'
        ? localStorage.getItem('bharatbn_access_token') || localStorage.getItem('bharatbn_auth_token')
        : null;
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify({
        name: instName,
        profile: {
          headline: `${affiliation} • ${naacGrade}`,
          location,
          email: admissionsEmail,
          phone: helpline,
          website,
          sections: {
            aisheCode,
            naacGrade,
            admissionsEmail,
            placementRate,
            avgPackage,
            programs,
          },
        },
      }),
    }).catch(() => null);

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const readinessFields = [
    instName,
    affiliation,
    aisheCode,
    naacGrade,
    admissionsEmail,
    helpline,
    website,
  ].filter((v) => v && v.trim().length > 0).length;
  const readinessPct = Math.min(100, Math.round((readinessFields / 7) * 100));

  const navSteps: { id: InstStep; label: string; icon: any }[] = [
    { id: 'campus', label: '1. Campus & Programs', icon: GraduationCap },
    { id: 'admissions', label: '2. Admissions & Fees', icon: BookOpen },
    { id: 'placements', label: '3. Placements & Stats', icon: Briefcase },
    { id: 'faculty', label: '4. Faculty & Labs', icon: Users },
    { id: 'audit', label: '5. NAAC & UGC Audit', icon: Award },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-700 flex items-center justify-center font-black text-lg shrink-0">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black text-slate-900">{instName}</h1>
                {isVerified ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> {naacGrade || 'Verified'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    Pending Verification
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {affiliation} &bull; {location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/institution/${slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Preview Public Page
            </Link>
            <button
              type="button"
              onClick={() => handleSave()}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" /> Save Draft
            </button>
            <button
              type="button"
              onClick={() => handleSave()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Publish Admissions
            </button>
          </div>
        </div>
      </header>

      {savedToast && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Institution profile and programs saved &amp; synced.
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* 5 KPI Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: 'Students', value: '4,820' },
            { label: 'Programs', value: String(programs.length) },
            { label: 'Placement Rate', value: placementRate },
            { label: 'Admission Leads', value: '312' },
            { label: 'Faculty', value: '164' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white border border-slate-200 rounded-2xl p-4">
              <p className="text-xs text-slate-500">{kpi.label}</p>
              <p className="mt-1.5 text-xl sm:text-2xl font-black text-slate-900">{kpi.value}</p>
            </div>
          ))}
        </section>

        {/* Sidebar + Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 space-y-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-orange-50/70 border border-orange-100">
              <div className="w-12 h-12 rounded-full border-4 border-[#C2410C] flex items-center justify-center text-xs font-black text-[#C2410C] shrink-0">
                {readinessPct}%
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Campus Readiness</p>
                <p className="text-[11px] text-slate-500">Admissions &amp; NAAC profile</p>
              </div>
            </div>

            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {navSteps.map((s) => {
                const active = activeStep === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveStep(s.id)}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-orange-50 text-[#C2410C] border border-orange-200'
                        : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <s.icon className="w-4 h-4" />
                    {s.label}
                  </button>
                );
              })}
            </nav>
          </aside>

          <form onSubmit={handleSave} className="lg:col-span-9 space-y-6">
            {activeStep === 'campus' && (
              <>
                <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-900">
                    1. Institution &amp; Accreditation Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Institution Name</label>
                      <input
                        type="text"
                        value={instName}
                        onChange={(e) => setInstName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Affiliating University
                      </label>
                      <input
                        type="text"
                        value={affiliation}
                        onChange={(e) => setAffiliation(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">AISHE Code</label>
                      <input
                        type="text"
                        value={aisheCode}
                        onChange={(e) => setAisheCode(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        NAAC / NIRF Accreditation
                      </label>
                      <input
                        type="text"
                        value={naacGrade}
                        onChange={(e) => setNaacGrade(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Admissions Email</label>
                      <input
                        type="email"
                        value={admissionsEmail}
                        onChange={(e) => setAdmissionsEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Admissions Helpline
                      </label>
                      <input
                        type="text"
                        value={helpline}
                        onChange={(e) => setHelpline(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </section>

                <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900">Featured Degree Programs</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setPrograms([
                          ...programs,
                          {
                            id: `p-${Date.now()}`,
                            name: '',
                            duration: '4 Years (Full-Time)',
                            seats: '60 Seats',
                            annualFee: '',
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Program
                    </button>
                  </div>

                  <div className="space-y-3">
                    {programs.map((prog, idx) => (
                      <div
                        key={prog.id}
                        className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase text-slate-500">
                            Program #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setPrograms(programs.filter((_, i) => i !== idx))}
                            className="text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="Program Name"
                            value={prog.name}
                            onChange={(e) => {
                              const copy = [...programs];
                              copy[idx].name = e.target.value;
                              setPrograms(copy);
                            }}
                            className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Duration"
                            value={prog.duration}
                            onChange={(e) => {
                              const copy = [...programs];
                              copy[idx].duration = e.target.value;
                              setPrograms(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Approved Intake"
                            value={prog.seats}
                            onChange={(e) => {
                              const copy = [...programs];
                              copy[idx].seats = e.target.value;
                              setPrograms(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Annual Tuition"
                            value={prog.annualFee}
                            onChange={(e) => {
                              const copy = [...programs];
                              copy[idx].annualFee = e.target.value;
                              setPrograms(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {activeStep !== 'campus' && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900 capitalize">
                  {activeStep} &amp; Placement Highlights
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Placement Rate</label>
                    <input
                      type="text"
                      value={placementRate}
                      onChange={(e) => setPlacementRate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Average Package (CTC)
                    </label>
                    <input
                      type="text"
                      value={avgPackage}
                      onChange={(e) => setAvgPackage(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </section>
            )}

            <div className="flex justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-xs cursor-pointer"
              >
                <Save className="w-4 h-4" /> Save &amp; Preview Public Page
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
