'use client';

import Link from 'next/link';
import { HeartHandshake, Users, ArrowRight } from 'lucide-react';

export default function AssociationsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-2">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Associations™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Associations, Clubs, NGOs &amp; Industrial Bodies
          </h1>
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
            Discover verified member directories, office-bearers, and community initiatives across India.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 pt-8">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
          <HeartHandshake className="w-8 h-8 text-emerald-700 mx-auto" />
          <h2 className="text-lg font-bold">Connect Members, Office-Bearers &amp; Businesses</h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            Rotary clubs, industrial-area associations, and NGOs can link their member directory directly to verified People and Business profiles.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              href="/get-listed"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F172A] text-white text-xs font-semibold"
            >
              List Your Association
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/people"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded border border-[#E2E8F0] bg-white text-[#0F172A] text-xs font-semibold"
            >
              <Users className="w-3.5 h-3.5" />
              Browse People
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
