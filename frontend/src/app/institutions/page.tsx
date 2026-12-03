'use client';

import Link from 'next/link';
import { GraduationCap, ArrowRight } from 'lucide-react';

export default function InstitutionsPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-2">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Institutions™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Schools, Colleges, Temples &amp; Public Places
          </h1>
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
            Verified visitor information, facilities, and location details for educational, religious, and public institutions.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 pt-8">
        <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
          <GraduationCap className="w-8 h-8 text-indigo-700 mx-auto" />
          <h2 className="text-lg font-bold">Public &amp; Institutional Directory</h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            Each listing clearly states whether it is official, owner-claimed, partner-maintained, or independently compiled.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <Link
              href="/get-listed"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F172A] text-white text-xs font-semibold"
            >
              List an Institution
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
