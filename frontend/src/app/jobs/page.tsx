'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Briefcase, MapPin, Building2, Search, ArrowRight } from 'lucide-react';

interface JobItem {
  id: string;
  companyName: string;
  companySlug: string;
  title: string;
  department?: string;
  employmentType: string;
  location: string;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<JobItem[]>([]);
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(true);

  async function fetchJobs(loc?: string) {
    setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const url = loc ? `${apiBase}/marketplace/jobs?location=${encodeURIComponent(loc)}` : `${apiBase}/marketplace/jobs`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        setJobs(json.data || []);
      }
    } catch {
      // Backend offline fallback
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-3">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Jobs™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Verified Job Openings Across India
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchJobs(location);
            }}
            className="flex flex-wrap gap-2 pt-2 max-w-xl"
          >
            <div className="flex-1 min-w-[200px] relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Filter by city (e.g. Noida, Mathura)"
                className="w-full pl-9 pr-3 py-2 rounded bg-white text-[#0F172A] text-sm focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded bg-[#C2410C] hover:bg-[#9B2F00] text-white font-semibold text-sm transition"
            >
              Search Jobs
            </button>
          </form>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-8">
        {loading ? (
          <div className="text-sm text-[#475569] py-12 text-center">Loading job openings...</div>
        ) : jobs.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
            <Briefcase className="w-8 h-8 text-[#C2410C] mx-auto" />
            <h2 className="text-lg font-bold">No active job openings yet</h2>
            <p className="text-sm text-[#475569] max-w-md mx-auto">
              Verified Premium Businesses on BharatBN can post job openings directly from their dashboard.
            </p>
            <Link
              href="/get-listed"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F172A] text-white text-xs font-semibold"
            >
              List Your Business
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-[#C2410C]">
                    {job.employmentType.replace('_', ' ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                    <MapPin className="w-3.5 h-3.5" />
                    {job.location}
                  </span>
                </div>
                <h2 className="text-base font-bold">{job.title}</h2>
                <Link
                  href={`/biz/${job.companySlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  {job.companyName}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
