'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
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
  description?: string;
  maxGrant: string;
  startDate?: string;
  deadline: string;
  eligibility: string;
  applicationLink?: string;
  status?: 'Active' | 'Upcoming' | 'Closed';
}

interface TenderItem {
  id: string;
  refNo: string;
  title: string;
  category?: string;
  description?: string;
  estimatedValue?: string;
  emd?: string;
  tenderFee?: string;
  publishedDate?: string;
  closingDate: string;
  openingDate?: string;
  contactPerson?: string;
  documentLink?: string;
  status?: 'Open' | 'Closed' | 'Awarded';
}

export default function GovDashboardPage() {
  const router = useRouter();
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
  const [tollFreeHelpline, setTollFreeHelpline] = useState('');
  const [helpdeskEmail, setHelpdeskEmail] = useState('');
  const [workingHours, setWorkingHours] = useState('');
  const [grievanceOfficer, setGrievanceOfficer] = useState('');
  const [citizenCharterUrl, setCitizenCharterUrl] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');

  // Featured Public Schemes
  const [schemes, setSchemes] = useState<PublicScheme[]>([]);

  // Tenders & Circulars
  const [tenders, setTenders] = useState<TenderItem[]>([]);

  useEffect(() => {
    try {
      const sessRaw = localStorage.getItem('bharatbn_owner_session');
      if (!sessRaw) {
        router.push('/');
        return;
      }
      const onAuthChanged = () => {
        if (!localStorage.getItem('bharatbn_owner_session')) {
          router.push('/');
        }
      };
      window.addEventListener('bharatbn_auth_changed', onAuthChanged);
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
      const activeSlug = sessRaw ? JSON.parse(sessRaw)?.businessSlug : '';
      const govRaw = localStorage.getItem('bharatbn_gov_profile_store');
      if (govRaw) {
        const d = JSON.parse(govRaw);
        if (!activeSlug || d.slug === activeSlug) {
          if (d.deptName) setDeptName(d.deptName);
          if (d.ministry) setMinistry(d.ministry);
          if (d.govEmail) setGovEmail(d.govEmail);
          if (d.helpline) setHelpline(d.helpline);
          if (d.nodalOfficer) setNodalOfficer(d.nodalOfficer);
          if (d.officeAddress) setOfficeAddress(d.officeAddress);
          if (d.rtiPortalUrl) setRtiPortalUrl(d.rtiPortalUrl);
          if (d.grievanceUrl) setGrievanceUrl(d.grievanceUrl);
          if (d.tollFreeHelpline) setTollFreeHelpline(d.tollFreeHelpline);
          if (d.helpdeskEmail) setHelpdeskEmail(d.helpdeskEmail);
          if (d.workingHours) setWorkingHours(d.workingHours);
          if (d.grievanceOfficer) setGrievanceOfficer(d.grievanceOfficer);
          if (d.citizenCharterUrl) setCitizenCharterUrl(d.citizenCharterUrl);
          if (d.avatarUrl) setAvatarUrl(d.avatarUrl);
          if (d.coverUrl) setCoverUrl(d.coverUrl);
          if (Array.isArray(d.schemes)) setSchemes(d.schemes);
          if (Array.isArray(d.tenders)) setTenders(d.tenders);
        }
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
      tollFreeHelpline,
      helpdeskEmail,
      workingHours,
      grievanceOfficer,
      citizenCharterUrl,
      avatarUrl,
      coverUrl,
      schemes,
      tenders,
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem('bharatbn_gov_profile_store', JSON.stringify(payload));
      if (avatarUrl) {
        const sRaw = localStorage.getItem('bharatbn_owner_session');
        if (sRaw) {
          const s = JSON.parse(sRaw);
          s.logoUrl = avatarUrl;
          localStorage.setItem('bharatbn_owner_session', JSON.stringify(s));
          window.dispatchEvent(new Event('bharatbn_auth_changed'));
        }
      }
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
        name: deptName,
        profile: {
          headline: ministry,
          location: officeAddress,
          email: govEmail,
          phone: helpline,
          website: rtiPortalUrl,
          avatarUrl: avatarUrl || undefined,
          coverUrl: coverUrl || undefined,
          sections: {
            nodalOfficer,
            rtiPortalUrl,
            grievanceUrl,
            tollFreeHelpline,
            helpdeskEmail,
            workingHours,
            grievanceOfficer,
            citizenCharterUrl,
            schemes,
            tenders,
          },
        },
      }),
    }).catch(() => null);

    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3000);
    if (e) {
      const order: GovStep[] = ['schemes', 'tenders', 'helpdesk', 'rti'];
      const idx = order.indexOf(activeStep);
      if (idx >= 0 && idx < order.length - 1) {
        setActiveStep(order[idx + 1]);
      }
    }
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
        {savedToast && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-3 rounded-xl flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Government portal details saved and synced.
            </span>
            <Link
              href={`/gov/${slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Public Preview
            </Link>
          </div>
        )}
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
                    r.onload = () => {
                      if (typeof r.result === 'string') {
                        setAvatarUrl(r.result);
                        try {
                          const sRaw = localStorage.getItem('bharatbn_owner_session');
                          if (sRaw) {
                            const s = JSON.parse(sRaw);
                            s.logoUrl = r.result;
                            localStorage.setItem('bharatbn_owner_session', JSON.stringify(s));
                            window.dispatchEvent(new Event('bharatbn_auth_changed'));
                          }
                        } catch {}
                      }
                    };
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
                            description: '',
                            maxGrant: '',
                            startDate: '',
                            deadline: '',
                            eligibility: '',
                            applicationLink: '',
                            status: 'Active',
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
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <input
                            type="text"
                            placeholder="Scheme Name"
                            value={sc.title}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].title = e.target.value;
                              setSchemes(copy);
                            }}
                            className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <textarea
                            rows={2}
                            placeholder="Description"
                            value={sc.description || ''}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].description = e.target.value;
                              setSchemes(copy);
                            }}
                            className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Eligibility"
                            value={sc.eligibility}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].eligibility = e.target.value;
                              setSchemes(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <input
                            type="text"
                            placeholder="Benefit / Amount (e.g. ₹25,00,000)"
                            value={sc.maxGrant}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].maxGrant = e.target.value;
                              setSchemes(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-slate-500">Start Date</label>
                            <input
                              type="date"
                              value={sc.startDate || ''}
                              onChange={(e) => {
                                const copy = [...schemes];
                                copy[idx].startDate = e.target.value;
                                setSchemes(copy);
                              }}
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] font-semibold text-slate-500">End Date</label>
                            <input
                              type="date"
                              value={sc.deadline}
                              onChange={(e) => {
                                const copy = [...schemes];
                                copy[idx].deadline = e.target.value;
                                setSchemes(copy);
                              }}
                              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                            />
                          </div>
                          <input
                            type="url"
                            placeholder="Application Link (https://...)"
                            value={sc.applicationLink || ''}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].applicationLink = e.target.value;
                              setSchemes(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          />
                          <select
                            value={sc.status || 'Active'}
                            onChange={(e) => {
                              const copy = [...schemes];
                              copy[idx].status = e.target.value as 'Active' | 'Upcoming' | 'Closed';
                              setSchemes(copy);
                            }}
                            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                          >
                            <option value="Active">Active</option>
                            <option value="Upcoming">Upcoming</option>
                            <option value="Closed">Closed</option>
                          </select>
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
                        {
                          id: `t-${Date.now()}`,
                          refNo: '',
                          title: '',
                          category: '',
                          description: '',
                          estimatedValue: '',
                          emd: '',
                          tenderFee: '',
                          publishedDate: '',
                          closingDate: '',
                          openingDate: '',
                          contactPerson: '',
                          documentLink: '',
                          status: 'Open',
                        },
                      ])
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Tender
                  </button>
                </div>
                {tenders.map((t, idx) => (
                  <div
                    key={t.id}
                    className="border border-slate-200 rounded-xl p-4 space-y-3 bg-slate-50/50"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase text-slate-500">
                        Tender #{idx + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => setTenders(tenders.filter((_, i) => i !== idx))}
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Tender Title"
                        value={t.title}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].title = e.target.value;
                          setTenders(copy);
                        }}
                        className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Tender / Reference No."
                        value={t.refNo}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].refNo = e.target.value;
                          setTenders(copy);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Category (e.g. Goods / IT Hardware)"
                        value={t.category || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].category = e.target.value;
                          setTenders(copy);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <textarea
                        rows={2}
                        placeholder="Description"
                        value={t.description || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].description = e.target.value;
                          setTenders(copy);
                        }}
                        className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Estimated Value (e.g. ₹45,00,000)"
                        value={t.estimatedValue || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].estimatedValue = e.target.value;
                          setTenders(copy);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="EMD (Earnest Money Deposit)"
                        value={t.emd || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].emd = e.target.value;
                          setTenders(copy);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Tender Fee (e.g. ₹1,000)"
                        value={t.tenderFee || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].tenderFee = e.target.value;
                          setTenders(copy);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Contact Person"
                        value={t.contactPerson || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].contactPerson = e.target.value;
                          setTenders(copy);
                        }}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-500">
                          Published Date
                        </label>
                        <input
                          type="date"
                          value={t.publishedDate || ''}
                          onChange={(e) => {
                            const copy = [...tenders];
                            copy[idx].publishedDate = e.target.value;
                            setTenders(copy);
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-500">
                          Bid Submission Last Date
                        </label>
                        <input
                          type="date"
                          value={t.closingDate}
                          onChange={(e) => {
                            const copy = [...tenders];
                            copy[idx].closingDate = e.target.value;
                            setTenders(copy);
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-500">
                          Bid Opening Date
                        </label>
                        <input
                          type="date"
                          value={t.openingDate || ''}
                          onChange={(e) => {
                            const copy = [...tenders];
                            copy[idx].openingDate = e.target.value;
                            setTenders(copy);
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-semibold text-slate-500">Status</label>
                        <select
                          value={t.status || 'Open'}
                          onChange={(e) => {
                            const copy = [...tenders];
                            copy[idx].status = e.target.value as 'Open' | 'Closed' | 'Awarded';
                            setTenders(copy);
                          }}
                          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                        >
                          <option value="Open">Open</option>
                          <option value="Closed">Closed</option>
                          <option value="Awarded">Awarded</option>
                        </select>
                      </div>
                      <input
                        type="url"
                        placeholder="Document / Tender Link (https://...)"
                        value={t.documentLink || ''}
                        onChange={(e) => {
                          const copy = [...tenders];
                          copy[idx].documentLink = e.target.value;
                          setTenders(copy);
                        }}
                        className="sm:col-span-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                ))}
              </section>
            )}

            {activeStep === 'helpdesk' && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">3. Citizen Helpdesk</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Toll-Free Helpline</label>
                    <input
                      type="text"
                      placeholder="e.g. 1800-11-1234"
                      value={tollFreeHelpline}
                      onChange={(e) => setTollFreeHelpline(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Helpdesk Email</label>
                    <input
                      type="email"
                      placeholder="e.g. helpdesk@meity.gov.in"
                      value={helpdeskEmail}
                      onChange={(e) => setHelpdeskEmail(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Working Hours</label>
                    <input
                      type="text"
                      placeholder="e.g. Mon-Fri, 9:30 AM - 6:00 PM"
                      value={workingHours}
                      onChange={(e) => setWorkingHours(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Grievance Redressal Officer
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Anita Sharma (Director)"
                      value={grievanceOfficer}
                      onChange={(e) => setGrievanceOfficer(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-xs font-semibold text-slate-700">Citizen Charter Link</label>
                    <input
                      type="url"
                      placeholder="https://example.gov.in/citizen-charter.pdf"
                      value={citizenCharterUrl}
                      onChange={(e) => setCitizenCharterUrl(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
              </section>
            )}

            {activeStep === 'rti' && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">
                  4. RTI &amp; Transparency Links
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">RTI Online Portal</label>
                    <input
                      type="url"
                      placeholder="https://rtionline.gov.in"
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
                      placeholder="https://pgportal.gov.in"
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
                <Save className="w-4 h-4" />{' '}
                {activeStep === 'rti' ? 'Save Profile' : 'Save & Next →'}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
