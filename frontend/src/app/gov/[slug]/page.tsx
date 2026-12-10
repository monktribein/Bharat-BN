'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import UnifiedProfileShell from '@/components/UnifiedProfileShell';

export default function GovPublicProfilePage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : 'directorate-of-msme-innovation';

  const [gov, setGov] = useState({
    deptName: slug
      .split('-')
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' '),
    ministry: 'Government Department • Official Portal',
    officeAddress: 'India',
    helpline: '1800-425-9393',
    nodalOfficer: 'Nodal Officer',
    rtiPortalUrl: 'https://rtionline.gov.in',
  });

  useEffect(() => {
    try {
      const raw = localStorage.getItem('bharatbn_gov_profile_store');
      if (raw) {
        const d = JSON.parse(raw);
        if (d && (!d.slug || d.slug === slug)) {
          setGov((prev) => ({
            ...prev,
            deptName: d.deptName || prev.deptName,
            ministry: d.ministry || prev.ministry,
            officeAddress: d.officeAddress || prev.officeAddress,
            helpline: d.helpline || prev.helpline,
            nodalOfficer: d.nodalOfficer || prev.nodalOfficer,
            rtiPortalUrl: d.rtiPortalUrl || prev.rtiPortalUrl,
          }));
        }
      }
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((ent) => {
        if (ent && ent.name) {
          setGov((prev) => ({
            ...prev,
            deptName: ent.name || prev.deptName,
            ministry: ent.profile?.headline || prev.ministry,
            officeAddress: ent.profile?.location || prev.officeAddress,
            helpline: ent.profile?.phone || prev.helpline,
            rtiPortalUrl: ent.profile?.website || prev.rtiPortalUrl,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  return (
    <UnifiedProfileShell
      kind="business"
      slug={slug}
      name={gov.deptName}
      subtitle={gov.ministry}
      badge="Official .gov.in Verified"
      location={gov.officeAddress}
      about={`${gov.deptName} (${gov.ministry}) — Official citizen portal on BharatBN for public schemes, tenders, nodal officer helpdesk, and RTI transparency.`}
      socialLinks={gov.rtiPortalUrl ? { website: gov.rtiPortalUrl } : undefined}
      quickInfo={[
        { label: 'Department', value: gov.deptName },
        { label: 'Ministry', value: gov.ministry },
        { label: 'Nodal Officer', value: gov.nodalOfficer },
        { label: 'Helpline', value: gov.helpline },
      ]}
      faqs={[
        {
          q: `How do I apply for schemes or contact ${gov.deptName}?`,
          a: `Use the direct inquiry form on this BharatBN portal or call the citizen helpline (${gov.helpline}).`,
        },
      ]}
    />
  );
}
