'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Landmark,
  PhoneCall,
  FileText,
  Scale,
  ArrowLeft,
  ExternalLink,
} from 'lucide-react';

interface PublicScheme {
  id: string;
  title: string;
  description?: string;
  maxGrant: string;
  startDate?: string;
  deadline: string;
  eligibility: string;
  applicationLink?: string;
  status?: 'Active' | 'Upcoming' | 'Closed';
}

interface TenderItem {
  id: string;
  refNo: string;
  title: string;
  category?: string;
  description?: string;
  estimatedValue?: string;
  emd?: string;
  tenderFee?: string;
  publishedDate?: string;
  closingDate: string;
  openingDate?: string;
  contactPerson?: string;
  documentLink?: string;
  status?: 'Open' | 'Closed' | 'Awarded';
}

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
    helpline: '',
    govEmail: '',
    nodalOfficer: '',
    rtiPortalUrl: '',
    grievanceUrl: '',
    tollFreeHelpline: '',
    helpdeskEmail: '',
    workingHours: '',
    grievanceOfficer: '',
    citizenCharterUrl: '',
    avatarUrl: '',
    coverUrl: '',
    schemes: [] as PublicScheme[],
    tenders: [] as TenderItem[],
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
            govEmail: d.govEmail || prev.govEmail,
            nodalOfficer: d.nodalOfficer || prev.nodalOfficer,
            rtiPortalUrl: d.rtiPortalUrl || prev.rtiPortalUrl,
            grievanceUrl: d.grievanceUrl || prev.grievanceUrl,
            tollFreeHelpline: d.tollFreeHelpline || prev.tollFreeHelpline,
            helpdeskEmail: d.helpdeskEmail || prev.helpdeskEmail,
            workingHours: d.workingHours || prev.workingHours,
            grievanceOfficer: d.grievanceOfficer || prev.grievanceOfficer,
            citizenCharterUrl: d.citizenCharterUrl || prev.citizenCharterUrl,
            avatarUrl: d.avatarUrl || prev.avatarUrl,
            coverUrl: d.coverUrl || prev.coverUrl,
            schemes: Array.isArray(d.schemes) ? d.schemes : prev.schemes,
            tenders: Array.isArray(d.tenders) ? d.tenders : prev.tenders,
          }));
        }
      }
    } catch {}

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
    fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((ent) => {
        if (ent && ent.name) {
          const sec = ent.profile?.sections || {};
          setGov((prev) => ({
            ...prev,
            deptName: ent.name || prev.deptName,
            ministry: ent.profile?.headline || prev.ministry,
            officeAddress: ent.profile?.location || prev.officeAddress,
            helpline: ent.profile?.phone || prev.helpline,
            govEmail: ent.profile?.email || prev.govEmail,
            avatarUrl: ent.profile?.avatarUrl || prev.avatarUrl,
            coverUrl: ent.profile?.coverUrl || prev.coverUrl,
            nodalOfficer: sec.nodalOfficer || prev.nodalOfficer,
            rtiPortalUrl: sec.rtiPortalUrl || ent.profile?.website || prev.rtiPortalUrl,
            grievanceUrl: sec.grievanceUrl || prev.grievanceUrl,
            tollFreeHelpline: sec.tollFreeHelpline || prev.tollFreeHelpline,
            helpdeskEmail: sec.helpdeskEmail || prev.helpdeskEmail,
            workingHours: sec.workingHours || prev.workingHours,
            grievanceOfficer: sec.grievanceOfficer || prev.grievanceOfficer,
            citizenCharterUrl: sec.citizenCharterUrl || prev.citizenCharterUrl,
            schemes: Array.isArray(sec.schemes) && sec.schemes.length > 0 ? sec.schemes : prev.schemes,
            tenders: Array.isArray(sec.tenders) && sec.tenders.length > 0 ? sec.tenders : prev.tenders,
          }));
        }
      })
      .catch(() => null);
  }, [slug]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        <Link
          href="/dashboard/gov"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Gov Dashboard
        </Link>

        {/* Cover + Department Header */}
        <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="h-36 sm:h-44 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
            {gov.coverUrl && (
              <img src={gov.coverUrl} alt="Cover" className="w-full h-full object-cover" />
            )}
          </div>
          <div className="px-6 pb-5 -mt-10 flex items-end gap-4">
            <div className="w-20 h-20 rounded-2xl border-4 border-white bg-slate-100 shadow-md overflow-hidden flex items-center justify-center shrink-0">
              {gov.avatarUrl ? (
                <img src={gov.avatarUrl} alt="DP" className="w-full h-full object-cover" />
              ) : (
                <Landmark className="w-8 h-8 text-slate-500" />
              )}
            </div>
            <div className="pt-10">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">{gov.deptName}</h1>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <ShieldCheck className="w-3.5 h-3.5" /> Official .gov.in Portal
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">{gov.ministry}</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Schemes & Tenders */}
          <div className="lg:col-span-8 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900">Open Public Schemes &amp; Subsidies</h2>
              {gov.schemes.length === 0 ? (
                <p className="text-xs text-slate-500">No schemes published yet.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {gov.schemes.map((sc) => (
                    <div key={sc.id} className="border border-slate-200 rounded-xl p-4 space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-bold text-slate-900">{sc.title}</h3>
                        {sc.status && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 shrink-0">
                            {sc.status}
                          </span>
                        )}
                      </div>
                      {sc.description && (
                        <p className="text-xs text-slate-600">{sc.description}</p>
                      )}
                      {sc.eligibility && (
                        <p className="text-[11px] text-slate-500">
                          <span className="font-semibold text-slate-700">Eligibility:</span> {sc.eligibility}
                        </p>
                      )}
                      <div className="flex flex-wrap justify-between gap-2 text-[11px] pt-2 border-t border-slate-100">
                        <span className="font-bold text-[#C2410C]">Benefit: {sc.maxGrant || '—'}</span>
                        <span className="text-slate-500">
                          {sc.startDate ? `${sc.startDate} → ` : ''}
                          {sc.deadline || '—'}
                        </span>
                      </div>
                      {sc.applicationLink && (
                        <a
                          href={sc.applicationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C2410C] hover:underline pt-1"
                        >
                          Apply Online <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#C2410C]" /> Official Tenders &amp; Gazette Circulars
              </h2>
              {gov.tenders.length === 0 ? (
                <p className="text-xs text-slate-500">No tenders or circulars published yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 text-slate-500">
                        <th className="py-2 font-semibold">Ref No.</th>
                        <th className="py-2 font-semibold">Title</th>
                        <th className="py-2 font-semibold text-right">Closing Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {gov.tenders.map((t) => (
                        <tr key={t.id}>
                          <td className="py-2.5 font-mono text-[11px] text-slate-600">
                            <div>{t.refNo}</div>
                            {t.category && <div className="text-[10px] text-slate-400">{t.category}</div>}
                          </td>
                          <td className="py-2.5">
                            <div className="font-semibold text-slate-900">{t.title}</div>
                            {(t.estimatedValue || t.emd || t.tenderFee) && (
                              <div className="text-[10px] text-slate-500">
                                {t.estimatedValue ? `Est: ${t.estimatedValue}` : ''}
                                {t.emd ? ` • EMD: ${t.emd}` : ''}
                                {t.tenderFee ? ` • Fee: ${t.tenderFee}` : ''}
                              </div>
                            )}
                            {t.documentLink && (
                              <a
                                href={t.documentLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[10px] font-bold text-[#C2410C] hover:underline"
                              >
                                View Tender PDF <ExternalLink className="w-2.5 h-2.5" />
                              </a>
                            )}
                          </td>
                          <td className="py-2.5 text-right text-slate-500">
                            <div>{t.closingDate}</div>
                            {t.status && <div className="text-[10px] font-bold text-emerald-700">{t.status}</div>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>

          {/* Right: Nodal Officer & RTI */}
          <aside className="lg:col-span-4 space-y-6">
            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-[#C2410C]" /> Nodal Officer &amp; Helpdesk
              </h2>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Nodal Officer</span>
                  <span className="font-semibold text-slate-900">{gov.nodalOfficer || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Helpline</span>
                  <span className="font-semibold text-slate-900">{gov.tollFreeHelpline || gov.helpline || '—'}</span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-slate-100">
                  <span className="text-slate-500">Email</span>
                  <span className="font-semibold text-slate-900 truncate max-w-[160px]">{gov.helpdeskEmail || gov.govEmail || '—'}</span>
                </div>
                {gov.workingHours && (
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Hours</span>
                    <span className="font-semibold text-slate-900">{gov.workingHours}</span>
                  </div>
                )}
                {gov.grievanceOfficer && (
                  <div className="flex justify-between py-1.5 border-b border-slate-100">
                    <span className="text-slate-500">Grievance Officer</span>
                    <span className="font-semibold text-slate-900">{gov.grievanceOfficer}</span>
                  </div>
                )}
                <div className="py-1.5">
                  <span className="text-slate-500 block">Office Address</span>
                  <span className="font-semibold text-slate-900">{gov.officeAddress || '—'}</span>
                </div>
              </div>
            </section>

            <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Scale className="w-4 h-4 text-emerald-600" /> RTI &amp; Transparency
              </h2>
              <div className="space-y-2 text-xs">
                {gov.rtiPortalUrl ? (
                  <a
                    href={gov.rtiPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800"
                  >
                    <span>RTI Online Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <p className="text-slate-500">No RTI portal link added.</p>
                )}
                {gov.grievanceUrl && (
                  <a
                    href={gov.grievanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 font-semibold text-slate-800"
                  >
                    <span>Public Grievance Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
