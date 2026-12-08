'use client';

import { useEffect, useState } from 'react';
import PersonProfileForm from '@/components/PersonProfileForm';

export default function CompletePersonFormPage() {
  const [slug, setSlug] = useState('anand-sahu');

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_owner_session');
      if (raw) {
        const session = JSON.parse(raw);
        if (session?.slug) {
          setSlug(session.slug);
        }
      }
    } catch {}
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">
            Complete People Profile Form
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Fill all sections below to populate your BharatBN People Profile.
          </p>
        </div>
        <PersonProfileForm slug={slug} />
      </div>
    </div>
  );
}
