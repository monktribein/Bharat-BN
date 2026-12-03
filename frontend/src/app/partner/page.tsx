'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Building2,
  CheckCircle2,
  Clock,
  IndianRupee,
  ArrowRight,
  FileText,
} from 'lucide-react';

interface GeneratedDraft {
  description: string;
  seoTitle: string;
  seoDescription: string;
  socialCaption: string;
}

const PLANS = [
  { code: 'FREE_LISTING', label: 'Self-Service Free (₹0)' },
  { code: 'ASSISTED_INTRO', label: 'Assisted Intro (₹151 + GST)' },
  { code: 'ASSISTED_STD', label: 'Assisted Standard (₹251 + GST)' },
  { code: 'PREMIUM_ANNUAL', label: 'Premium Annual (₹999 + GST)' },
];

export default function PartnerDashboardPage() {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [city, setCity] = useState('');
  const [services, setServices] = useState('');
  const [planCode, setPlanCode] = useState('ASSISTED_INTRO');
  const [loading, setLoading] = useState(false);
  const [draft, setDraft] = useState<GeneratedDraft | null>(null);
  const [submittedOrder, setSubmittedOrder] = useState<{ id: string; totalAmountInr: number } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmitOrder() {
    setSubmitting(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const res = await fetch(`${apiBase}/commerce/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ planCode }),
      });
      if (res.ok) {
        const json = await res.json();
        setSubmittedOrder(json.order);
        setSubmitting(false);
        return;
      }
    } catch {
      // Fallback if backend is offline
    }
    setSubmittedOrder({ id: `ORD-${Date.now()}`, totalAmountInr: 0 });
    setSubmitting(false);
  }

  async function handleGenerateAI(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !category.trim() || !city.trim()) return;
    setLoading(true);
    setSubmittedOrder(null);

    const serviceList = services
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const res = await fetch(`${apiBase}/ai-profile/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, category, city, services: serviceList }),
      });
      if (res.ok) {
        const json = await res.json();
        setDraft(json.generated);
        setLoading(false);
        return;
      }
    } catch {
      // Fallback local draft if backend is offline
    }

    setDraft({
      description: `${name} is a verified ${category.toLowerCase()} provider in ${city}, offering ${serviceList.length ? serviceList.join(', ') : category} with direct customer support.`,
      seoTitle: `${name} — ${category} in ${city} | BharatBN`,
      seoDescription: `Connect with ${name} in ${city} for ${category}. View verified contact details and enquiries on BharatBN.`,
      socialCaption: `Discover ${name} in ${city} — trusted ${category} now on BharatBN! #BharatBN`,
    });
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      {/* Header */}
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-mono text-xs text-[#F8FAFC]/70">
              Authorized Digital Service Centre
            </p>
            <h1 className="text-2xl font-bold tracking-tight mt-1">
              Partner &amp; Operator Dashboard
            </h1>
          </div>
          <Link
            href="/get-listed"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#F8FAFC]/25 text-xs font-semibold hover:bg-white/10 transition"
          >
            View Public Onboarding
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-8 space-y-8">
        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Profiles Submitted', value: '0', icon: Building2, color: 'text-[#0F172A]' },
            { label: 'Pending HQ Approval', value: '0', icon: Clock, color: 'text-amber-600' },
            { label: 'Approved & Live', value: '0', icon: CheckCircle2, color: 'text-[#15803D]' },
            { label: 'Commission Earned', value: '₹0', icon: IndianRupee, color: 'text-[#C2410C]' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-[#E2E8F0] rounded-xl p-4 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-lg bg-[#F1F5F9] flex items-center justify-center shrink-0">
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <div>
                <div className="text-xs text-[#475569]">{stat.label}</div>
                <div className="text-xl font-bold">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* AI-Assisted Profile Creator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleGenerateAI}
            className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C2410C]" />
              <h2 className="text-base font-bold">Create Customer Profile (AI-Assisted)</h2>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Business / Entity Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Sharma Dental Clinic"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    Category *
                  </label>
                  <input
                    type="text"
                    required
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="e.g. Dental Clinic"
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#475569] mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Noida"
                    className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm focus:outline-none focus:border-[#C2410C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Services (comma separated)
                </label>
                <input
                  type="text"
                  value={services}
                  onChange={(e) => setServices(e.target.value)}
                  placeholder="e.g. Root Canal, Braces, Teeth Whitening"
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm focus:outline-none focus:border-[#C2410C]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#475569] mb-1">
                  Select Plan
                </label>
                <select
                  value={planCode}
                  onChange={(e) => setPlanCode(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#C2410C]"
                >
                  {PLANS.map((p) => (
                    <option key={p.code} value={p.code}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#C2410C] hover:bg-[#9B2F00] text-white font-semibold text-sm transition disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              {loading ? 'Generating AI Draft...' : 'Generate AI Profile Draft'}
            </button>
          </form>

          {/* Operator Review & Preview */}
          <div className="lg:col-span-6 bg-white border border-[#E2E8F0] rounded-xl p-6 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#0F172A]" />
                <h2 className="text-base font-bold">Operator Review &amp; HQ Submission</h2>
              </div>

              {draft ? (
                <div className="space-y-3 text-sm">
                  <div className="p-3 rounded-lg bg-[#F1F5F9]">
                    <div className="text-[11px] font-semibold uppercase text-[#475569]">
                      SEO Title
                    </div>
                    <div className="font-semibold mt-0.5">{draft.seoTitle}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F1F5F9]">
                    <div className="text-[11px] font-semibold uppercase text-[#475569]">
                      AI Description
                    </div>
                    <div className="text-[#334155] mt-0.5">{draft.description}</div>
                  </div>
                  <div className="p-3 rounded-lg bg-[#F1F5F9]">
                    <div className="text-[11px] font-semibold uppercase text-[#475569]">
                      Social Launch Caption
                    </div>
                    <div className="text-[#334155] mt-0.5">{draft.socialCaption}</div>
                  </div>
                </div>
              ) : (
                <div className="py-12 text-center text-sm text-[#475569] border border-dashed border-[#E2E8F0] rounded-lg">
                  Fill the customer details and click <strong>Generate AI Profile Draft</strong> to
                  preview &amp; review before submitting to HQ.
                </div>
              )}
            </div>

            {draft && (
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmitOrder}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F172A] hover:bg-[#334155] text-white font-semibold text-sm transition disabled:opacity-60"
              >
                {submittedOrder
                  ? `Submitted (${submittedOrder.id}) — ₹${submittedOrder.totalAmountInr} ✓`
                  : submitting
                  ? 'Creating Order...'
                  : 'Submit for HQ Approval & Payment'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
