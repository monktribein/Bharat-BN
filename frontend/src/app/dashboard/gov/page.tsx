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
  Building2,
  FileText,
  Users,
  Landmark,
  PhoneCall,
  CheckCircle2,
  Scale,
} from 'lucide-react';

type GovStep = 'schemes' | 'tenders' | 'helpdesk' | 'rti';

interface PublicScheme {
  id: string;
  title: string;
  maxGrant: string;
  deadline: string;
  eligibility: string;
}

interface TenderItem {
  id: string;
  refNo: string;
  title: string;
  closingDate: string;
}

export default function GovDashboardPage() {
  const [activeStep, setActiveStep] = useState<GovStep>('schemes');
  const [savedToast, setSavedToast] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // Department & Nodal Contact (no fake defaults)
  const [deptName, setDeptName] = useState('');
  const [slug, setSlug] = useState('');
  const [ministry, setMinistry] = useState('');
  const [govEmail, setGovEmail] = useState('');
  const [helpline, setHelpline] = useState('');
  const [nodalOfficer, setNodalOfficer] = useState('');
  const [officeAddress, setOfficeAddress] = useState('');
  const [rtiPortalUrl, setRtiPortalUrl] = useState('');
  const [grievanceUrl, setGrievanceUrl] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');

  // Featured Public Schemes
  const [schemes, setSchemes] = useState<PublicScheme[]>([]);

  // Tenders & Circulars
  const [tenders, setTenders] = useState<TenderItem[]>([]);

  useEffect(() => {
    try {
      const sessRaw = localStorage.getItem('bharatbn_owner_session');
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        if (sess?.businessName) setDeptName(sess.businessName);
        if (sess?.businessSlug) setSlug(sess.businessSlug);
        if (sess?.ownerEmail) setGovEmail(sess.ownerEmail);
        if (sess?.phone) setHelpline(sess.phone);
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
      const govRaw = localStorage.getItem('bharatbn_gov_profile_store');
      if (govRaw) {
        const d = JSON.parse(govRaw);
        if (d.deptName) setDeptName(d.deptName);
        if (d.ministry) setMinistry(d.ministry);
        if (d.govEmail) setGovEmail(d.govEmail);
        if (d.helpline) setHelpline(d.helpline);
        if (d.nodalOfficer) setNodalOfficer(d.nodalOfficer);
        if (d.officeAddress) setOfficeAddress(d.officeAddress);
        if (d.rtiPortalUrl) setRtiPortalUrl(d.rtiPortalUrl);
        if (d.grievanceUrl) setGrievanceUrl(d.grievanceUrl);
        if (d.avatarUrl) setAvatarUrl(d.avatarUrl);
        if (d.coverUrl) setCoverUrl(d.coverUrl);
        if (Array.isArray(d.schemes)) setSchemes(d.schemes);
        if (Array.isArray(d.tenders)) setTenders(d.tenders);
      }
    } catch {}
  }, []);

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const payload = {
      deptName,
      slug,
      ministry,
      govEmail,
      helpline,
      nodalOfficer,
      officeAddress,
      rtiPortalUrl,
      grievanceUrl,
      avatarUrl,
      coverUrl,
      schemes,
      tenders,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('bharatbn_gov_profile_store', JSON.stringify(payload));
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: deptName,
        profile: {
          headline: ministry,
          location: officeAddress,
          email: govEmail,
          phone: helpline,
          website: rtiPortalUrl,
        },
      }),
    }).catch(() => null);

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
  };

  const readinessFields = [
    deptName,
    ministry,
    govEmail,
    helpline,
    nodalOfficer,
    officeAddress,
    rtiPortalUrl,
  ].filter((v) => v && v.trim().length > 0).length;
  const readinessPct = Math.min(100, Math.round((readinessFields / 7) * 100));

  const navSteps: { id: GovStep; label: string; icon: any }[] = [
    { id: 'schemes', label: '1. Dept. & Schemes', icon: Landmark },
    { id: 'tenders', label: '2. Tenders & Circulars', icon: FileText },
    { id: 'helpdesk', label: '3. Citizen Helpdesk', icon: PhoneCall },
    { id: 'rti', label: '4. RTI & Transparency', icon: Scale },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Cover Banner & Department Header (Stitch Layout: Banner on top, Info & Actions below) */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="relative h-36 sm:h-44 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
            {coverUrl && (
              <img src={coverUrl} alt="Department Cover" className="w-full h-full object-cover" />
            )}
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
              <label className="w-20 h-20 rounded-2xl border-4 border-white bg-slate-100 shadow-md overflow-hidden flex items-center justify-center cursor-pointer shrink-0">
                {avatarUrl ? (
                  <img src={avatarUrl} alt="DP" className="w-full h-full object-cover" />
                ) : (
                  <Landmark className="w-8 h-8 text-slate-400" />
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
                    {deptName || 'Your Department'}
                  </h1>
                  {isVerified ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <ShieldCheck className="w-3.5 h-3.5" /> Official .gov.in Verified
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      Pending Verification
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  {ministry || 'Click DP or Upload Cover to customize portal branding'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={`/gov/${slug}`}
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
                <Send className="w-3.5 h-3.5" /> Publish Notice
              </button>
            </div>
          </div>
        </section>

        {/* 5 KPI Strip */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: 'Active Schemes', value: String(schemes.length) },
            { label: 'Citizens Benefited', value: '0' },
            { label: 'Open Tenders', value: String(tenders.length) },
            { label: 'RTI Queries', value: '0' },
            { label: 'Grants Disbursed', value: '₹0' },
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
                <p className="text-xs font-bold text-slate-900">Public Readiness</p>
                <p className="text-[11px] text-slate-500">Citizen portal completeness</p>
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
            {activeStep === 'schemes' && (
              <>
                <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                  <h2 className="text-base font-bold text-slate-900">
                    1. Department &amp; Nodal Contact
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Department Name</label>
                      <input
                        type="text"
                        value={deptName}
                        onChange={(e) => setDeptName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Ministry / Parent Body
                      </label>
                      <input
                        type="text"
                        value={ministry}
                        onChange={(e) => setMinistry(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Official .gov.in Email
                      </label>
                      <input
                        type="email"
                        value={govEmail}
                        onChange={(e) => setGovEmail(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Citizen Helpline / Toll-Free
                      </label>
                      <input
                        type="text"
                        value={helpline}
                        onChange={(e) => setHelpline(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Nodal Officer</label>
                      <input
                        type="text"
                        value={nodalOfficer}
                        onChange={(e) => setNodalOfficer(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Secretariat Office Address
                      </label>
                      <input
                        type="text"
                        value={officeAddress}
                        onChange={(e) => setOfficeAddress(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </section>

                <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900">Featured Public Schemes</h2>
                    <button
                      type="button"
                      onClick={() =>
                        setSchemes([
                          ...schemes,
                          {
                            id: `s-${Date.now()}`,
                            title: '',
                            maxGrant: '',
                            deadline: '',
                            eligibility: '',
                          },
                        ])
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Scheme
                    </button>
                  </div>

                  <div className="space-y-3">
                    {schemes.map((sc, idx) => (
                      <div
                        key={sc.id}
                        className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-bold uppercase text-slate-500">
                            Scheme #{idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSchemes(schemes.filter((_, i) => i !== idx))}
                            className="text-slate-400 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <input
                            type="text"
                            placeholder="Scheme Title"
                            value={sc.title}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].title = e.target.value;
                              setSchemes(copy);
                            }}
                            className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Max Grant / Subsidy"
                            value={sc.maxGrant}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].maxGrant = e.target.value;
                              setSchemes(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Application Deadline"
                            value={sc.deadline}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].deadline = e.target.value;
                              setSchemes(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Eligibility Summary"
                            value={sc.eligibility}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].eligibility = e.target.value;
                              setSchemes(copy);
                            }}
                            className="sm:col-span-3 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {activeStep === 'tenders' && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">
                    2. Official Tenders &amp; Gazette Circulars
                  </h2>
                  <button
                    type="button"
                    onClick={() =>
                      setTenders([
                        ...tenders,
                        { id: `t-${Date.now()}`, refNo: '', title: '', closingDate: '' },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Tender
                  </button>
                </div>
                {tenders.map((t, idx) => (
                  <div key={t.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                    <input
                      type="text"
                      placeholder="Ref No."
                      value={t.refNo}
                      onChange={(e) => {
                        const copy = [...tenders];
                        copy[idx].refNo = e.target.value;
                        setTenders(copy);
                      }}
                      className="sm:col-span-3 rounded-lg border border-slate-200 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Tender / Circular Title"
                      value={t.title}
                      onChange={(e) => {
                        const copy = [...tenders];
                        copy[idx].title = e.target.value;
                        setTenders(copy);
                      }}
                      className="sm:col-span-6 rounded-lg border border-slate-200 px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      placeholder="Closing Date"
                      value={t.closingDate}
                      onChange={(e) => {
                        const copy = [...tenders];
                        copy[idx].closingDate = e.target.value;
                        setTenders(copy);
                      }}
                      className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() => setTenders(tenders.filter((_, i) => i !== idx))}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </section>
            )}

            {(activeStep === 'helpdesk' || activeStep === 'rti') && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">
                  Citizen Helpdesk &amp; RTI Transparency Links
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">RTI Online Portal</label>
                    <input
                      type="url"
                      value={rtiPortalUrl}
                      onChange={(e) => setRtiPortalUrl(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Public Grievance Portal
                    </label>
                    <input
                      type="url"
                      value={grievanceUrl}
                      onChange={(e) => setGrievanceUrl(e.target.value)}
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
