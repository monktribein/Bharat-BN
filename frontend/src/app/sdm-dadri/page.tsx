import type { Metadata } from 'next';
import UnifiedProfileShell from '@/components/UnifiedProfileShell';

export const metadata: Metadata = {
  title: 'SDM Dadri – Mr. Arun Kumar | Sub-Divisional Magistrate, Gautam Buddha Nagar | BharatBN™',
  description:
    'Official informational profile for SDM Dadri (Mr. Arun Kumar), Sub-Divisional Magistrate, Dadri, Gautam Buddha Nagar, Uttar Pradesh. Contact: 9560593435, sdmdadrigb-up@nic.in.',
  alternates: {
    canonical: 'https://bharatbn.com/sdm-dadri',
  },
};

export default function SdmDadriPage() {
  return (
    <div className="bg-[#F1F5F9]">
      {/* Non-Government Informational Disclaimer Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center text-xs text-amber-900">
        <strong>Disclaimer:</strong> This independent informational profile is maintained by BharatBN™ using publicly available government information. BharatBN is not a government website and does not represent the officer or the district administration. Last Verified: 4 December 2026.
      </div>

      <UnifiedProfileShell
        kind="person"
        slug="sdm-dadri"
        name="SDM Dadri – Mr. Arun Kumar"
        subtitle="Sub-Divisional Magistrate (SDM), Dadri · Gautam Buddha Nagar, Uttar Pradesh"
        badge="Government Designation"
        location="Dadri, Gautam Buddha Nagar, Uttar Pradesh, India"
        about="Mr. Arun Kumar is currently serving as the Sub-Divisional Magistrate (SDM) of Dadri in Gautam Buddha Nagar district, Uttar Pradesh, according to the official district administration directory. The office is responsible for revenue administration, executive magistrate functions, public grievance redressal and coordination with government departments within its jurisdiction."
        website="https://gbnagar.nic.in/"
        highlights={[
          { label: 'Mr. Arun Kumar', sub: 'Current Officer' },
          { label: 'Dadri', sub: 'Subdivision / Tehsil' },
          { label: '9560593435', sub: 'Official Contact' },
          { label: '4 Dec 2026', sub: 'Last Verified' },
        ]}
        servicesOrFocus={[
          'Revenue & Land Administration',
          'Executive Magistrate Functions',
          'Hearing Revenue Cases',
          'Public Grievance Redressal',
          'Election Coordination',
          'Government Schemes Supervision',
        ]}
        quickInfo={[
          { label: 'Officer Name', value: 'Mr. Arun Kumar' },
          { label: 'Designation', value: 'Sub-Divisional Magistrate (SDM)' },
          { label: 'Department', value: 'Revenue and District Administration' },
          { label: 'Subdivision', value: 'Dadri' },
          { label: 'District', value: 'Gautam Buddha Nagar' },
          { label: 'State', value: 'Uttar Pradesh' },
          { label: 'Contact Number', value: '9560593435' },
          { label: 'Official Email', value: 'sdmdadrigb-up@nic.in' },
          { label: 'Official Website', value: 'https://gbnagar.nic.in/' },
        ]}
        faqs={[
          {
            q: 'Who is the current SDM of Dadri?',
            a: 'Mr. Arun Kumar is listed as the current Sub-Divisional Magistrate of Dadri on the official Gautam Buddha Nagar district administration website, as checked on 4 December 2026.',
          },
          {
            q: 'What is the contact number of SDM Dadri?',
            a: 'The contact number published by the district administration for SDM Dadri is 9560593435.',
          },
          {
            q: 'What is the official email ID of SDM Dadri?',
            a: 'The official email address of SDM Dadri is sdmdadrigb-up@nic.in.',
          },
          {
            q: 'What is the full form of SDM?',
            a: 'SDM stands for Sub-Divisional Magistrate. An SDM performs administrative, revenue and executive magistrate functions within an assigned jurisdiction.',
          },
          {
            q: 'Dadri comes under which district?',
            a: 'Dadri comes under Gautam Buddha Nagar district in Uttar Pradesh, India.',
          },
          {
            q: 'How can I meet SDM Dadri?',
            a: 'Citizens can contact the SDM Dadri office through its published contact number or official email to enquire about appointments, public hearing schedules and office timings.',
          },
          {
            q: 'What is SDM Dadri called in Hindi?',
            a: 'SDM Dadri is known as उप-जिलाधिकारी दादरी in Hindi. Mr. Arun Kumar is listed as श्री अरुण कुमार, उप-जिलाधिकारी दादरी.',
          },
        ]}
      />
    </div>
  );
}
