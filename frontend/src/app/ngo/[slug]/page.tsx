'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import UnifiedProfileShell from '@/components/UnifiedProfileShell';

export default function NgoPublicProfilePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : 'sevakiran-foundation';

  const [ngo, setNgo] = useState({
    name: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    tagline: 'Registered NGO & Non-Profit',
    location: 'India',
    about: 'Verified Non-Profit Organization on BharatBN.',
    website: '',
    reg80G: '',
    reg12A: '',
    csr1: '',
    fcra: '',
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_ngo_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && (!d.slug || d.slug === slug)) {
          setNgo((prev) => ({
            ...prev,
            name: d.ngoName || prev.name,
            tagline: d.tagline || prev.tagline,
            location: d.location || prev.location,
            about: d.about || prev.about,
            website: d.website || prev.website,
            reg80G: d.reg80G || prev.reg80G,
            reg12A: d.reg12A || prev.reg12A,
            csr1: d.csr1 || prev.csr1,
            fcra: d.fcra || prev.fcra,
          }));
        }
      }
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((ent) => {
        if (ent && ent.name) {
          setNgo((prev) => ({
            ...prev,
            name: ent.name || prev.name,
            tagline: ent.profile?.headline || prev.tagline,
            location: ent.profile?.location || prev.location,
            about: ent.profile?.aboutText || prev.about,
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
      name={ngo.name}
      subtitle={ngo.tagline}
      badge="NGO • 80G & 12A"
      location={ngo.location}
      about={ngo.about}
      socialLinks={ngo.website ? { website: ngo.website } : undefined}
      quickInfo={[
        { label: 'Organization', value: ngo.name },
        { label: 'Focus', value: ngo.tagline },
        { label: 'Location', value: ngo.location },
        ...(ngo.reg80G ? [{ label: '80G Reg.', value: ngo.reg80G }] : []),
        ...(ngo.reg12A ? [{ label: '12A Reg.', value: ngo.reg12A }] : []),
        ...(ngo.csr1 ? [{ label: 'CSR-1', value: ngo.csr1 }] : []),
      ]}
      faqs={[
        {
          q: `How can I donate or partner with ${ngo.name}?`,
          a: `Use the direct inquiry form on this BharatBN profile to connect with ${ngo.name} for CSR grants, volunteering, or 80G-eligible donations.`,
        },
      ]}
    />
  );
}
