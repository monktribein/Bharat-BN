'use client';

import Link from 'next/link';
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';

const PACKAGES = [
  {
    name: 'Free',
    price: '₹0',
    period: 'Forever',
    desc: 'Essential digital presence for every Indian business.',
    features: [
      'Dedicated BharatBN webpage',
      'Contact details & location',
      'Customer enquiries & leads',
      'Standard directory discovery',
    ],
    cta: 'List Free',
    href: '/signup?plan=free',
    highlight: false,
  },
  {
    name: 'Premium',
    price: '₹999',
    period: '+ GST / year',
    desc: 'Extended visibility, jobs, and B2B industrial exchange.',
    features: [
      'Everything in Free',
      'Verified Business Badge & Trust Score',
      'Post Job Openings & Used Equipment',
      'Extended photo/video gallery & analytics',
    ],
    cta: 'Choose Premium',
    href: '/signup?plan=premium',
    highlight: false,
  },
  {
    name: 'Pay As You Rank',
    price: 'Milestone-Based',
    period: '25% Advance · 25% Top 20 · 50% Top 10',
    desc: 'Performance-linked SEO & ranking campaign with signed scope.',
    features: [
      '25% advance on campaign start',
      '25% when target keyword hits Top 20',
      '50% when target keyword hits Top 10',
      'Defined keyword, city & reporting window',
    ],
    cta: 'Start Pay As You Rank',
    href: '/signup?plan=pay-as-you-rank',
    highlight: true,
  },
];

export default function PayAsYouRankPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-2">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Rank™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Pay-As-You-Rank™ &amp; Business Packages
          </h1>
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
            Choose from Free, Premium, or milestone-based Pay As You Rank packages.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.name}
            className={`rounded-2xl p-6 flex flex-col justify-between bg-white ${
              pkg.highlight
                ? 'border-2 border-[#C2410C] shadow-md'
                : 'border border-[#E2E8F0]'
            }`}
          >
            <div className="space-y-4">
              {pkg.highlight && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#C2410C] bg-orange-50 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  Performance-Linked
                </span>
              )}
              <div>
                <h2 className="text-xl font-bold">{pkg.name}</h2>
                <div className="text-2xl font-black mt-1">{pkg.price}</div>
                <div className="text-xs text-[#475569]">{pkg.period}</div>
              </div>
              <p className="text-sm text-[#475569]">{pkg.desc}</p>
              <ul className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs sm:text-sm">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={pkg.href}
              className={`mt-6 w-full inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg font-semibold text-xs transition ${
                pkg.highlight
                  ? 'bg-[#C2410C] hover:bg-[#9B2F00] text-white'
                  : 'bg-[#0F172A] hover:bg-[#334155] text-white'
              }`}
            >
              <span>{pkg.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
