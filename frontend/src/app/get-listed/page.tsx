'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Shield,
  Search,
  Phone,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

interface EntityData {
  key: string;
  tabLabel: string;
  tabSub: string;
  badge: string;
  title: string;
  desc: string;
  cta: string;
  ctaHref: string;
  perks: string[];
}

const ENTITY_DATA: EntityData[] = [
  {
    key: 'business',
    tabLabel: 'Business & MSME',
    tabSub: 'Companies, shops & clinics',
    badge: 'Business & MSME',
    title: 'Companies, Clinics, Shops, Manufacturers & Franchises',
    desc: 'Put your business in front of high-intent customers searching across India. Get a verified BharatBN profile with authenticated NAP details, direct call/WhatsApp leads, and zero spam.',
    cta: 'List Your Business',
    ctaHref: '/signup?type=business',
    perks: [
      'Verified Business Badge & Trust Score',
      'Direct Phone, WhatsApp & Website Inquiries',
      'Category & City-level Search Ranking',
      'Zero Fake or Spam Lead Guarantee',
    ],
  },
  {
    key: 'people',
    tabLabel: 'People & Professionals',
    tabSub: 'Founders, doctors & creators',
    badge: 'People & Professionals',
    title: 'Founders, Doctors, Lawyers, Creators & Consultants',
    desc: 'Establish a credible public profile with your bio, education, career experience, and media mentions—so clients and collaborators can verify and reach you directly.',
    cta: 'Create Public Profile',
    ctaHref: '/signup?type=people',
    perks: [
      'Blue Checkmark Verification Eligibility',
      'Structured Bio, Education & Experience',
      'Direct Inbox & Collaboration Requests',
      'Searchable by Role, City & Expertise',
    ],
  },
  {
    key: 'government',
    tabLabel: 'Government & Civic',
    tabSub: 'Public offices & civic bodies',
    badge: 'Government & Civic',
    title: 'Public Offices, Municipal Bodies & Civic Services',
    desc: 'Help citizens find accurate office addresses, official helplines, and verified department portals without outdated third-party directories.',
    cta: 'Register Civic Listing',
    ctaHref: '/signup?type=government',
    perks: [
      'Official Civic Verification Tag',
      'Authenticated Helpline & Office Hours',
      'District & State Directory Placement',
      'Public Service Notice Updates',
    ],
  },
  {
    key: 'ngos',
    tabLabel: 'NGOs & Institutions',
    tabSub: 'Non-profits, schools & trusts',
    badge: 'NGOs & Institutions',
    title: 'Non-Profits, Schools, Colleges, Trusts & Associations',
    desc: 'Showcase your mission, accreditation, and impact programs to donors, students, and volunteers looking for verified organizations.',
    cta: 'List Your Organization',
    ctaHref: '/signup?type=other',
    perks: [
      'Verified Institution & NGO Badge',
      'Program, Event & Media Showcase',
      'Direct Volunteer & Donor Inquiries',
      'Transparent Trust & Location Profile',
    ],
  },
];

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Verified Trust',
    desc: 'Every listing undergoes authenticity checks so users trust who they connect with.',
  },
  {
    icon: Shield,
    title: 'Zero Spam Leads',
    desc: 'High-intent discovery without middlemen selling your contact details.',
  },
  {
    icon: Search,
    title: 'Smart Discovery',
    desc: 'Get found by category, city, and entity type for instant visibility.',
  },
  {
    icon: Phone,
    title: 'Direct Connect',
    desc: 'Customers reach you directly via verified phone, WhatsApp, or website.',
  },
];

const STEPS = [
  {
    step: 'Step 1',
    title: 'Choose Your Entity Type',
    desc: 'Select Business, People, Government, or NGO/Institution based on what you represent.',
    active: true,
  },
  {
    step: 'Step 2',
    title: 'Add & Verify Details',
    desc: 'Enter your name, category, location, and contact info. Claim an existing listing or create a new one.',
    active: false,
  },
  {
    step: 'Step 3',
    title: 'Go Live & Grow',
    desc: 'Your verified BharatBN profile goes live in search results, ready to receive direct inquiries.',
    active: false,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.2, 0, 0, 1] as const } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

export default function GetListedPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = ENTITY_DATA[activeIdx];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Clean Editorial Hero */}
      <section aria-label="Introduction" className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 sm:py-12">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="max-w-3xl flex flex-col gap-4"
          >
            <motion.p variants={fadeUp} className="font-mono text-xs text-[#F8FAFC]/70">
              BharatBN — India&apos;s Verified Discovery Network
            </motion.p>
            <motion.h1 variants={fadeUp} className="text-2xl sm:text-[28px] sm:leading-[34px] font-bold tracking-[-0.4px] text-[#F8FAFC]">
              Understand BharatBN &amp; Get Listed in Minutes
            </motion.h1>
            <motion.p variants={fadeUp} className="text-sm leading-5 text-[#F8FAFC]/80 max-w-prose">
              BharatBN connects 120,000+ verified Businesses, Professionals, Government Bodies, Institutions, and NGOs with people actively searching for trusted services across India.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href="#choose-category"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded bg-[#C2410C] hover:bg-[#9B2F00] text-white font-semibold text-xs transition-colors duration-150 whitespace-nowrap"
              >
                <span>Choose Your Category &amp; List</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/claim"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded border border-[#F8FAFC]/25 bg-[#0F172A] hover:bg-[#F8FAFC]/10 text-[#F8FAFC] font-semibold text-xs transition-colors duration-150 whitespace-nowrap"
              >
                <span>Claim Existing Listing</span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 4 Value Pillars Strip (Clean Hairline Grid, No Floating Cards) */}
      <section aria-label="Why BharatBN" className="bg-white border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]"
          >
            {PILLARS.map((item, idx) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                className={`py-6 flex flex-col gap-1.5 ${
                  idx === 0
                    ? 'sm:pr-6'
                    : idx === PILLARS.length - 1
                    ? 'sm:pl-6'
                    : 'sm:px-6'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[#0F172A]">
                  <item.icon className="w-4 h-4 text-[#C2410C] shrink-0" />
                  <h2 className="text-base font-semibold text-[#0F172A]">{item.title}</h2>
                </div>
                <p className="text-[13px] leading-[18px] text-[#475569]">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Interactive Entity Selector */}
      <section id="choose-category" aria-label="Choose Entity Type" className="max-w-6xl w-full mx-auto px-6 py-10 flex flex-col gap-6">
        <div className="flex flex-col gap-1 max-w-2xl">
          <h2 className="text-[22px] leading-[28px] font-bold tracking-[-0.25px] text-[#0F172A]">
            What Would You Like to List?
          </h2>
          <p className="text-sm text-[#475569]">
            Select an entity type below to see how BharatBN works for you and start your listing.
          </p>
        </div>

        {/* 4 Interactive Tabs */}
        <div role="tablist" aria-label="Entity types" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {ENTITY_DATA.map((item, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={item.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 rounded-xl bg-white flex flex-col gap-1 transition-colors duration-150 ${
                  isSelected
                    ? 'border-2 border-[#C2410C]'
                    : 'border border-[#E2E8F0] hover:bg-[#F1F5F9]/50'
                }`}
              >
                <span className="text-base font-semibold text-[#0F172A]">{item.tabLabel}</span>
                <span className="text-[13px] text-[#475569]">{item.tabSub}</span>
              </button>
            );
          })}
        </div>

        {/* Detail Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.key}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="bg-white border border-[#E2E8F0] rounded-xl p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
          >
            <div className="lg:col-span-7 flex flex-col gap-4">
              <span className="font-mono text-xs font-medium text-[#C2410C]">{current.badge}</span>
              <h3 className="text-[22px] leading-[28px] font-bold tracking-[-0.25px] text-[#0F172A]">
                {current.title}
              </h3>
              <p className="text-sm leading-5 text-[#475569] max-w-prose">{current.desc}</p>
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <Link
                  href={current.ctaHref}
                  className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded bg-[#0F172A] hover:bg-[#334155] text-[#F8FAFC] font-semibold text-xs transition-colors duration-150 whitespace-nowrap"
                >
                  <span>{current.cta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/claim"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-[#E2E8F0] bg-white hover:bg-[#F1F5F9] text-[#0F172A] font-semibold text-xs transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Already Listed? Claim It</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#F1F5F9]/60 border border-[#E2E8F0] rounded-xl p-4 flex flex-col gap-2.5">
              <p className="text-[11px] font-semibold text-[#475569] uppercase tracking-wider">
                What You Get
              </p>
              <ul className="flex flex-col gap-2">
                {current.perks.map((perk) => (
                  <li key={perk} className="flex items-center gap-2 text-[13px] text-[#0F172A]">
                    <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0" />
                    <span>{perk}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3-Step Process */}
      <section aria-label="How BharatBN Works" className="bg-white border-t border-[#E2E8F0] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-[22px] leading-[28px] font-bold tracking-[-0.25px] text-[#0F172A]">
              How BharatBN Works
            </h2>
            <p className="text-sm text-[#475569]">
              Three straightforward steps from registration to verified discovery.
            </p>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {STEPS.map((s) => (
              <motion.div
                key={s.step}
                variants={fadeUp}
                className={`border-t-2 pt-4 flex flex-col gap-1 ${
                  s.active ? 'border-[#C2410C]' : 'border-[#E2E8F0]'
                }`}
              >
                <span
                  className={`font-mono text-xs font-medium ${
                    s.active ? 'text-[#C2410C]' : 'text-[#475569]'
                  }`}
                >
                  {s.step}
                </span>
                <h3 className="text-base font-semibold text-[#0F172A]">{s.title}</h3>
                <p className="text-[13px] leading-[18px] text-[#475569]">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bottom CTA Strip */}
      <section aria-label="Get Started" className="max-w-6xl w-full mx-auto px-6 py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="bg-[#0F172A] text-[#F8FAFC] rounded-xl p-8 flex flex-wrap items-center justify-between gap-6"
        >
          <div className="flex flex-col gap-1 max-w-xl">
            <h2 className="text-[22px] leading-[28px] font-bold tracking-[-0.25px] text-[#F8FAFC]">
              Ready to Build Your Verified Presence?
            </h2>
            <p className="text-sm text-[#F8FAFC]/80">
              List your Business, People Profile, Government Body, NGO, or Institution in minutes.
            </p>
          </div>
          <a
            href="#choose-category"
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded bg-[#C2410C] hover:bg-[#9B2F00] text-white font-semibold text-xs transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span>Get Started Free</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </section>
    </div>
  );
}
