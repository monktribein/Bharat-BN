'use client';

import Link from 'next/link';
import { MapPin, Users, ArrowRight } from 'lucide-react';

const CITY_HUBS = [
  { name: 'BharatBN Noida', slug: 'noida', desc: 'Businesses, tech parks, clinics, and local updates in Noida.' },
  { name: 'BharatBN Mathura', slug: 'mathura', desc: 'Schools, temples, dharamshalas, and civic updates in Mathura.' },
  { name: 'BharatBN Haridwar', slug: 'haridwar', desc: 'Ashrams, industrial estates, and local services in Haridwar.' },
];

const INTEREST_GROUPS = [
  { name: 'Education & Institutions', slug: 'education' },
  { name: 'Healthcare & Clinics', slug: 'healthcare' },
  { name: 'Manufacturing & B2B', slug: 'manufacturing' },
  { name: 'Local Services', slug: 'local-services' },
];

export default function CommunitiesPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-2">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Connect™ Communities</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            City Hubs &amp; Interest Communities
          </h1>
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
            Follow city-level and industry-specific spaces for verified local updates, announcements, and networking.
          </p>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-8 space-y-10">
        <section className="space-y-4">
          <h2 className="text-lg font-bold">Active City Hubs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {CITY_HUBS.map((hub) => (
              <div key={hub.slug} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C2410C]">
                  <MapPin className="w-3.5 h-3.5" />
                  City Hub
                </div>
                <h3 className="text-base font-bold">{hub.name}</h3>
                <p className="text-xs text-[#475569]">{hub.desc}</p>
                <Link
                  href={`/search?city=${hub.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F172A] pt-1 hover:underline"
                >
                  Explore {hub.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-bold">Interest Groups</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {INTEREST_GROUPS.map((grp) => (
              <Link
                key={grp.slug}
                href={`/search?category=${grp.slug}`}
                className="bg-white border border-[#E2E8F0] hover:border-[#C2410C]/50 rounded-xl p-4 flex items-center gap-3 transition"
              >
                <Users className="w-5 h-5 text-[#C2410C] shrink-0" />
                <span className="text-sm font-semibold">{grp.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
