'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import UnifiedProfileShell from '@/components/UnifiedProfileShell';

export default function InstitutionPublicProfilePage() {
  const params = useParams();
  const slug =
    typeof params?.slug === 'string' ? params.slug : 'deccan-institute-of-technology-design';

  const [inst, setInst] = useState({
    instName: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    affiliation: 'AICTE Approved • Accredited Institution',
    location: 'India',
    aisheCode: 'C-41208',
    naacGrade: 'NAAC A+',
    helpline: '+91 20 2565 8900',
    website: 'https://deccantech.edu.in',
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_institution_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && (!d.slug || d.slug === slug)) {
          setInst((prev) => ({
            ...prev,
            instName: d.instName || prev.instName,
            affiliation: d.affiliation || prev.affiliation,
            location: d.location || prev.location,
            aisheCode: d.aisheCode || prev.aisheCode,
            naacGrade: d.naacGrade || prev.naacGrade,
            helpline: d.helpline || prev.helpline,
            website: d.website || prev.website,
          }));
        }
      }
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((ent) => {
        if (ent && ent.name) {
          setInst((prev) => ({
            ...prev,
            instName: ent.name || prev.instName,
            affiliation: ent.profile?.headline || prev.affiliation,
            location: ent.profile?.location || prev.location,
            helpline: ent.profile?.phone || prev.helpline,
            website: ent.profile?.website || prev.website,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  return (
    <UnifiedProfileShell
      kind="business"
      slug={slug}
      name={inst.instName}
      subtitle={inst.affiliation}
      badge={inst.naacGrade}
      location={inst.location}
      about={`${inst.instName} — ${inst.affiliation}. Explore degree programs, 2026 placement records, AISHE/NAAC credentials, and admissions on BharatBN.`}
      socialLinks={inst.website ? { website: inst.website } : undefined}
      quickInfo={[
        { label: 'Institution', value: inst.instName },
        { label: 'Affiliation', value: inst.affiliation },
        { label: 'NAAC Grade', value: inst.naacGrade },
        { label: 'AISHE Code', value: inst.aisheCode },
        { label: 'Helpline', value: inst.helpline },
      ]}
      faqs={[
        {
          q: `How do I apply for admissions at ${inst.instName}?`,
          a: `Use the direct inquiry form on this BharatBN profile or call the admissions helpline (${inst.helpline}).`,
        },
      ]}
    />
  );
}
