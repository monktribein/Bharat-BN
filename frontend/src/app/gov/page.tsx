'use client';

import Link from 'next/link';
import { Landmark, ShieldAlert, ArrowRight, FileCheck2 } from 'lucide-react';

export default function GovConnectPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-2">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN GovConnect™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Government Offices, ULBs &amp; Public Designations
          </h1>
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
            Verified civic office addresses, helplines, and designation tenure records compiled from public and official sources.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 pt-8 space-y-6">
        {/* Mandatory Non-Endorsement Disclaimer */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-amber-900">
            <strong>Informational Listing Disclaimer:</strong> Pages under BharatBN GovConnect™ are informational listings compiled from public/official sources. BharatBN is not an official government portal and does not imply government endorsement or affiliation.
          </div>
        </div>

        <div className="bg-white border border-[#E2E8F0] rounded-xl p-8 text-center space-y-3">
          <Landmark className="w-8 h-8 text-[#0F172A] mx-auto" />
          <h2 className="text-lg font-bold">Civic &amp; Designation Directory</h2>
          <p className="text-sm text-[#475569] max-w-lg mx-auto">
            ULBs, Nagar Palika Parishads, District Offices, and designation-based profiles with tenure history (`entity_tenures`) are ready for verified onboarding.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              href="/get-listed"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F172A] text-white text-xs font-semibold"
            >
              Submit Civic Listing
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/claim"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded border border-[#E2E8F0] bg-white text-[#0F172A] text-xs font-semibold"
            >
              <FileCheck2 className="w-3.5 h-3.5" />
              Request Correction
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
