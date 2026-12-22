'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  ExternalLink,
  Plus,
  Send,
  HeartHandshake,
  Users,
  IndianRupee,
  Building2,
  FileCheck2,
  Calendar,
  MapPin,
  CheckCircle2,
  Upload,
  Save,
  LayoutDashboard,
  Megaphone,
  Award,
  FileText,
  Edit3,
} from 'lucide-react';

type NgoTab =
  | 'overview'
  | 'campaigns'
  | 'csr'
  | 'volunteers'
  | 'impact'
  | 'compliance'
  | 'editor';

interface CampaignItem {
  id: string;
  title: string;
  category: string;
  raised: number;
  goal: number;
  donors: number;
  daysLeft: number;
}

interface CsrInquiry {
  id: string;
  organization: string;
  focusArea: string;
  proposedGrant: string;
  status: 'Under Review' | 'Shortlisted' | 'Scheduled';
}

export default function NgoDashboardPage() {
  const [activeTab, setActiveTab] = useState<NgoTab>('overview');
  const [savedToast, setSavedToast] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  // NGO Profile Form State
  const [ngoName, setNgoName] = useState('SevaKiran Foundation');
  const [slug, setSlug] = useState('sevakiran-foundation');
  const [tagline, setTagline] = useState('Rural STEM Education & Clean Water');
  const [location, setLocation] = useState('Jaipur, Rajasthan');
  const [reg80G, setReg80G] = useState('AAATS1234F-80G');
  const [reg12A, setReg12A] = useState('AAATS1234F-12A');
  const [csr1, setCsr1] = useState('CSR00018492');
  const [fcra, setFcra] = useState('');
  const [website, setWebsite] = useState('https://sevakiran.org');
  const [about, setAbout] = useState(
    'Empowering rural communities across Rajasthan with STEM labs, clean drinking water, and women-led self-help initiatives.'
  );

  // Campaigns State
  const [campaigns, setCampaigns] = useState<CampaignItem[]>([
    {
      id: 'c1',
      title: 'Rural Girls STEM Labs — Rajasthan',
      category: 'Education',
      raised: 1420000,
      goal: 1800000,
      donors: 318,
      daysLeft: 19,
    },
    {
      id: 'c2',
      title: 'Solar Borewells — Barmer District',
      category: 'Clean Water',
      raised: 1060000,
      goal: 1200000,
      donors: 214,
      daysLeft: 8,
    },
  ]);

  const [newCampaignTitle, setNewCampaignTitle] = useState('');
  const [newCampaignCategory, setNewCampaignCategory] = useState('Education');
  const [newCampaignGoal, setNewCampaignGoal] = useState('500000');

  const [csrInquiries] = useState<CsrInquiry[]>([
    {
      id: 'i1',
      organization: 'Tata Trusts CSR',
      focusArea: 'Rural STEM Labs',
      proposedGrant: '₹15,00,000',
      status: 'Under Review',
    },
    {
      id: 'i2',
      organization: 'Infosys Foundation',
      focusArea: 'Water & Sanitation',
      proposedGrant: '₹8,50,000',
      status: 'Shortlisted',
    },
    {
      id: 'i3',
      organization: 'Wipro Cares',
      focusArea: 'Employee Volunteering',
      proposedGrant: '40 Volunteers',
      status: 'Scheduled',
    },
  ]);

  useEffect(() => {
    try {
      const sessRaw = localStorage.getItem('bharatbn_owner_session');
      if (sessRaw) {
        const sess = JSON.parse(sessRaw);
        if (sess?.businessName) setNgoName(sess.businessName);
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
      const ngoRaw = localStorage.getItem('bharatbn_ngo_profile_store');
      if (ngoRaw) {
        const d = JSON.parse(ngoRaw);
        if (d.ngoName) setNgoName(d.ngoName);
        if (d.tagline) setTagline(d.tagline);
        if (d.location) setLocation(d.location);
        if (d.reg80G) setReg80G(d.reg80G);
        if (d.reg12A) setReg12A(d.reg12A);
        if (d.csr1) setCsr1(d.csr1);
        if (d.fcra) setFcra(d.fcra);
        if (d.website) setWebsite(d.website);
        if (d.about) setAbout(d.about);
        if (Array.isArray(d.campaigns) && d.campaigns.length > 0) setCampaigns(d.campaigns);
      }
    } catch {}
  }, []);

  const handleSaveNgoProfile = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    try {
      localStorage.setItem(
        'bharatbn_ngo_profile_store',
        JSON.stringify({
          ngoName,
          slug,
          tagline,
          location,
          reg80G,
          reg12A,
          csr1,
          fcra,
          website,
          about,
          campaigns,
          updatedAt: new Date().toISOString(),
        })
      );
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 3000);
    } catch {}

    if (slug) {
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
          name: ngoName,
          profile: {
            headline: tagline,
            location,
            aboutText: about,
            website,
            sections: { reg80G, reg12A, csr1, fcra, campaigns },
          },
        }),
      }).catch(() => null);
    }
  };

  const handleAddCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaignTitle.trim()) return;
    const goalNum = Math.max(10000, Number(newCampaignGoal) || 500000);
    const updated = [
      {
        id: `c-${Date.now()}`,
        title: newCampaignTitle.trim(),
        category: newCampaignCategory,
        raised: 0,
        goal: goalNum,
        donors: 0,
        daysLeft: 30,
      },
      ...campaigns,
    ];
    setCampaigns(updated);
    setNewCampaignTitle('');
    setNewCampaignGoal('500000');
    setActiveTab('overview');
  };

  const trustScore = [ngoName, tagline, location, reg80G, reg12A, csr1, fcra, website, about].filter(
    (v) => v && v.trim().length > 0
  ).length;
  const trustPct = Math.min(100, Math.round((trustScore / 9) * 100));

  const navItems: { id: NgoTab; label: string; icon: any; badge?: string }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'campaigns', label: 'Campaigns & Drives', icon: Megaphone, badge: String(campaigns.length) },
    { id: 'csr', label: 'Donors & CSR', icon: Building2, badge: String(csrInquiries.length) },
    { id: 'volunteers', label: 'Volunteers', icon: Users },
    { id: 'impact', label: 'Impact Reports', icon: Award },
    { id: 'compliance', label: '80G & Compliance', icon: FileCheck2 },
    { id: 'editor', label: 'Profile Editor', icon: Edit3 },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {/* Top NGO Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#C2410C] font-black text-lg shrink-0">
              {ngoName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg sm:text-xl font-black text-slate-900">{ngoName}</h1>
                {isVerified ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <ShieldCheck className="w-3.5 h-3.5" /> 80G &amp; 12A Verified
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                    Pending Verification
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {tagline} &bull; {location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={`/ngo/${slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Preview Public Page
            </Link>
            <button
              type="button"
              onClick={() => setActiveTab('campaigns')}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> New Campaign
            </button>
            <button
              type="button"
              onClick={() => handleSaveNgoProfile()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold shadow-xs cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" /> Publish Update
            </button>
          </div>
        </div>
      </header>

      {savedToast && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            NGO profile and campaigns saved successfully.
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* 5 KPI Cards */}
        <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: 'Total Raised', value: '₹24.8L', delta: '+18%', icon: IndianRupee },
            { label: 'Active Donors', value: '642', delta: '+14%', icon: HeartHandshake },
            { label: 'Volunteers', value: '185', delta: '+9%', icon: Users },
            { label: 'CSR Inquiries', value: String(csrInquiries.length), delta: '+33%', icon: Building2 },
            { label: 'Beneficiaries', value: '8,420', delta: '+22%', icon: Award },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{kpi.label}</span>
                <span className="text-emerald-600 font-bold">{kpi.delta}</span>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-xl sm:text-2xl font-black text-slate-900">{kpi.value}</span>
                <kpi.icon className="w-4 h-4 text-slate-400" />
              </div>
            </div>
          ))}
        </section>

        {/* Sidebar + Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Sidebar */}
          <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-2xl p-4 space-y-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-orange-50/70 border border-orange-100">
              <div className="w-12 h-12 rounded-full border-4 border-[#C2410C] flex items-center justify-center text-xs font-black text-[#C2410C] shrink-0">
                {trustPct}%
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Trust Score</p>
                <p className="text-[11px] text-slate-500">
                  {trustPct < 100 ? 'Complete FCRA & docs for 100%' : 'All compliance fields complete'}
                </p>
              </div>
            </div>

            <nav className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {navItems.map((item) => {
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      active
                        ? 'bg-orange-50 text-[#C2410C] border border-orange-200'
                        : 'text-slate-600 hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <item.icon className="w-4 h-4" />
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Right Main Workspace */}
          <div className="lg:col-span-9 space-y-6">
            {activeTab === 'overview' && (
              <>
                {/* Active Fundraising Campaigns */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">Active Fundraising Campaigns</h2>
                      <p className="text-xs text-slate-500">
                        Track real-time donations and milestones across your live drives.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab('campaigns')}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" /> Create Campaign
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {campaigns.map((c) => {
                      const pct = Math.min(100, Math.round((c.raised / c.goal) * 100));
                      return (
                        <div key={c.id} className="border border-slate-200 rounded-xl p-4 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-orange-50 text-[#C2410C]">
                              {c.category}
                            </span>
                            <span className="text-xs font-semibold text-[#C2410C]">Manage</span>
                          </div>
                          <h3 className="text-sm font-bold text-slate-900">{c.title}</h3>
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-slate-900">
                              ₹{(c.raised / 100000).toFixed(1)}L raised
                            </span>
                            <span className="text-slate-500">
                              Goal: ₹{(c.goal / 100000).toFixed(1)}L ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[#C2410C] rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-500">
                            <span>{c.donors} donors</span>
                            <span>{c.daysLeft} days left</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>

                {/* CSR & Grant Inquiries */}
                <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-base font-bold text-slate-900">CSR &amp; Grant Inquiries</h2>
                      <p className="text-xs text-slate-500">
                        Corporate partners and foundations reviewing your NGO profile.
                      </p>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2.5 font-semibold">Organization</th>
                          <th className="py-2.5 font-semibold">Focus Area</th>
                          <th className="py-2.5 font-semibold">Proposed Grant</th>
                          <th className="py-2.5 font-semibold">Status</th>
                          <th className="py-2.5 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {csrInquiries.map((inq) => (
                          <tr key={inq.id}>
                            <td className="py-3 font-bold text-slate-900">{inq.organization}</td>
                            <td className="py-3 text-slate-600">{inq.focusArea}</td>
                            <td className="py-3 font-semibold text-slate-900">{inq.proposedGrant}</td>
                            <td className="py-3">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                  inq.status === 'Shortlisted'
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : inq.status === 'Scheduled'
                                      ? 'bg-sky-50 text-sky-700'
                                      : 'bg-amber-50 text-amber-700'
                                }`}
                              >
                                {inq.status}
                              </span>
                            </td>
                            <td className="py-3 text-right">
                              <button
                                type="button"
                                onClick={() => setActiveTab('csr')}
                                className="px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold hover:bg-slate-50 cursor-pointer"
                              >
                                Review
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Compliance & Upcoming Volunteer Drive */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <h2 className="text-sm font-bold text-slate-900">Compliance &amp; Filings</h2>
                      <span className="text-[11px] font-bold text-emerald-600">3 of 4 Verified</span>
                    </div>
                    {[
                      { label: '80G Tax Exemption Certificate', ok: Boolean(reg80G) },
                      { label: '12A & CSR-1 Registration', ok: Boolean(reg12A && csr1) },
                      { label: 'FCRA Annual Return (FY26)', ok: Boolean(fcra) },
                    ].map((doc) => (
                      <div
                        key={doc.label}
                        className="flex items-center justify-between p-2.5 rounded-xl border border-slate-100 bg-slate-50/70 text-xs"
                      >
                        <span className="font-medium text-slate-700 flex items-center gap-2">
                          <FileText className="w-3.5 h-3.5 text-slate-400" />
                          {doc.label}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveTab('compliance')}
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold cursor-pointer ${
                            doc.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-orange-50 text-[#C2410C]'
                          }`}
                        >
                          {doc.ok ? 'Valid' : 'Upload'}
                        </button>
                      </div>
                    ))}
                  </section>

                  <section className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#C2410C]">
                        Upcoming Drive
                      </span>
                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> Sat, Dec 19 &bull; 9:00 AM
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">
                      Jaipur Weekend STEM Mentorship
                    </h3>
                    <p className="text-xs text-slate-600">
                      32 of 40 volunteer seats confirmed across 4 government schools in Bassi block.
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <span className="text-[11px] text-slate-500 flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {location}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('volunteers')}
                        className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                      >
                        Manage Roster
                      </button>
                    </div>
                  </section>
                </div>
              </>
            )}

            {activeTab === 'campaigns' && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
                <h2 className="text-base font-bold text-slate-900">Create Fundraising Campaign</h2>
                <form onSubmit={handleAddCampaign} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newCampaignTitle}
                    onChange={(e) => setNewCampaignTitle(e.target.value)}
                    placeholder="Campaign Title (e.g. Winter Blanket Drive)"
                    className="sm:col-span-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs"
                  />
                  <select
                    value={newCampaignCategory}
                    onChange={(e) => setNewCampaignCategory(e.target.value)}
                    className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs bg-white"
                  >
                    <option value="Education">Education</option>
                    <option value="Clean Water">Clean Water</option>
                    <option value="Healthcare">Healthcare</option>
                    <option value="Women Empowerment">Women Empowerment</option>
                    <option value="Disaster Relief">Disaster Relief</option>
                  </select>
                  <input
                    type="number"
                    value={newCampaignGoal}
                    onChange={(e) => setNewCampaignGoal(e.target.value)}
                    placeholder="Goal Amount (INR)"
                    className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs"
                  />
                  <button
                    type="submit"
                    className="sm:col-span-2 rounded-xl bg-[#C2410C] hover:bg-[#9A3412] text-white text-xs font-bold py-2.5 cursor-pointer"
                  >
                    + Launch Campaign
                  </button>
                </form>
              </section>
            )}

            {(activeTab === 'editor' || activeTab === 'compliance') && (
              <form
                onSubmit={handleSaveNgoProfile}
                className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-slate-900">
                    {activeTab === 'compliance'
                      ? '80G, 12A, CSR-1 & FCRA Compliance'
                      : 'NGO Profile & Registration Details'}
                  </h2>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2410C] text-white text-xs font-bold cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" /> Save NGO Profile
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">NGO / Trust Name</label>
                    <input
                      type="text"
                      value={ngoName}
                      onChange={(e) => setNgoName(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Primary Focus / Tagline</label>
                    <input
                      type="text"
                      value={tagline}
                      onChange={(e) => setTagline(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">City &amp; State</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">Official Website</label>
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">80G Certificate Number</label>
                    <input
                      type="text"
                      value={reg80G}
                      onChange={(e) => setReg80G(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">12A Registration Number</label>
                    <input
                      type="text"
                      value={reg12A}
                      onChange={(e) => setReg12A(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">MCA CSR-1 Number</label>
                    <input
                      type="text"
                      value={csr1}
                      onChange={(e) => setCsr1(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">FCRA Registration (Optional)</label>
                    <input
                      type="text"
                      value={fcra}
                      onChange={(e) => setFcra(e.target.value)}
                      placeholder="Enter FCRA number or upload return"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-700">About &amp; Mission</label>
                  <textarea
                    rows={3}
                    value={about}
                    onChange={(e) => setAbout(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
                  />
                </div>
              </form>
            )}

            {(activeTab === 'csr' || activeTab === 'volunteers' || activeTab === 'impact') && (
              <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-2">
                <h2 className="text-base font-bold text-slate-900 capitalize">{activeTab} Workspace</h2>
                <p className="text-xs text-slate-600">
                  Manage your {activeTab} records, partner communications, and verified BharatBN updates here.
                </p>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
