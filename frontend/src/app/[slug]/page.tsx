import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { findBusinessBySlug } from '@/app/biz/[slug]/businessData';
import UnifiedProfileShell from '@/components/UnifiedProfileShell';
import AdsSidebar from '@/components/AdsSidebar';
import allPagesRaw from '@/data/allPages.json';
import allBlogsRaw from '@/data/allBlogs.json';

interface WpPage {
  id: string;
  wpId: number;
  title: string;
  slug: string;
  date: string;
  contentHtml: string;
  excerpt: string;
}

interface BlogPost {
  id: string;
  wpId: number;
  title: string;
  slug: string;
  date: string;
  formattedDate: string;
  author: string;
  category: string;
  categories: string[];
  tags: string[];
  excerpt: string;
  contentHtml: string;
  image: string;
  readTime: string;
}

const ALL_PAGES = allPagesRaw as WpPage[];
const ALL_BLOGS = allBlogsRaw as BlogPost[];

function findWpPage(slug: string): WpPage | undefined {
  const clean = decodeURIComponent(slug || '').toLowerCase().trim().replace(/\/+$/, '');
  return ALL_PAGES.find((p) => p.slug.toLowerCase() === clean);
}

function findBlog(slug: string): BlogPost | undefined {
  const clean = decodeURIComponent(slug || '').toLowerCase().trim().replace(/\/+$/, '');
  return ALL_BLOGS.find((b) => b.slug.toLowerCase() === clean);
}

async function fetchDbBusiness(slug: string) {
  const apiBase =
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    'http://127.0.0.1:4000/api/v1';
  const urls = [
    `${apiBase}/entities/${encodeURIComponent(slug)}`,
    'https://bharatbn.com/api/v1/entities/' + encodeURIComponent(slug),
  ];
  for (const url of Array.from(new Set(urls))) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) continue;
      const ent = await res.json();
      if (!ent || ent.type !== 'business') continue;
      const p = ent.profile || {};
      const sec = p.sections || {};
      const locParts = String(p.location || '').split(',').map((s: string) => s.trim());
      return {
        id: ent.id,
        name: ent.name,
        slug: ent.slug,
        category: sec.category || p.badge || 'Verified Business',
        city: locParts[0] || ent.citySlug || 'India',
        state: locParts[1] || 'India',
        landmark: p.location || '',
        addressLine: p.addressLine || p.location || '',
        pincode: p.pincode || '',
        phone: p.phone || '',
        whatsapp: p.whatsapp || p.phone || '',
        email: p.email || '',
        website: p.website || '',
        description: p.aboutText || p.headline || '',
        aboutStory: p.aboutText || '',
        services: Array.isArray(p.services) ? p.services : [],
        doctors: Array.isArray(sec.doctors) ? sec.doctors : [],
        reviews: Array.isArray(sec.reviews) ? sec.reviews : [],
        highlights: Array.isArray(sec.highlights) ? sec.highlights : undefined,
        rating: Number(sec.rating) || 4.8,
        reviewsCount: Number(sec.reviewsCount) || 0,
        seoTitle: ent.seo?.metaTitle || `${ent.name} | BharatBN™`,
        seoDescription: ent.seo?.metaDescription || p.aboutText || p.headline || '',
        avatarUrl: p.avatarUrl || '',
        coverUrl: p.coverUrl || p.avatarUrl || '',
        gallery:
          Array.isArray(sec.gallery) && sec.gallery.length > 0
            ? sec.gallery
            : [p.avatarUrl, p.coverUrl].filter(Boolean).map((u: string) => ({ url: u, caption: ent.name })),
      };
    } catch {}
  }
  return undefined;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const business = findBusinessBySlug(slug) || (await fetchDbBusiness(slug));
  if (business) {
    const title =
      business.seoTitle ||
      (business.city ? `${business.name} | ${business.city}` : business.name);
    const description =
      business.seoDescription ||
      business.description ||
      business.aboutStory ||
      `Explore ${business.name} in ${business.landmark || business.city || 'India'} on BharatBN™ Business Network.`;
    const canonicalUrl = `https://bharatbn.com/${slug}`;

    return {
      title,
      description,
      alternates: { canonical: canonicalUrl },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        siteName: 'BharatBN™ Business Network',
        images: [
          {
            url: business.gallery?.[0]?.url || 'https://bharatbn.com/icon.png',
            width: 1200,
            height: 630,
            alt: business.name,
          },
        ],
        locale: 'en_IN',
        type: 'website',
      },
    };
  }

  const wpPage = findWpPage(slug);
  if (wpPage) {
    return {
      title: `${wpPage.title} | BharatBN™`,
      description: wpPage.excerpt,
      alternates: { canonical: `https://bharatbn.com/${slug}` },
    };
  }

  const blog = findBlog(slug);
  if (blog) {
    return {
      title: `${blog.title} | BharatBN™ Blog`,
      description: blog.excerpt,
      alternates: { canonical: `https://bharatbn.com/${slug}` },
    };
  }

  return { title: 'Page Not Found | BharatBN™' };
}

export default async function RootSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // 1. Business Profile (same URL as globalbn.com/<slug>)
  const business = findBusinessBySlug(slug) || (await fetchDbBusiness(slug));
  if (business) {
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: business.name,
      description: business.seoDescription || business.description || business.aboutStory,
      image: business.gallery?.[0]?.url || 'https://bharatbn.com/icon.png',
      telephone: business.phone,
      email: business.email,
      url: `https://bharatbn.com/${slug}`,
      address: {
        '@type': 'PostalAddress',
        streetAddress: business.addressLine,
        addressLocality: business.city,
        addressRegion: business.state,
        postalCode: business.pincode,
        addressCountry: 'IN',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: String(business.rating),
        reviewCount: String(business.reviewsCount),
        bestRating: '5',
        worstRating: '1',
      },
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <UnifiedProfileShell
          kind="business"
          name={business.name}
          subtitle={`${business.category || 'Verified Business'} · ${business.city || 'India'}`}
          badge={business.category}
          location={`${business.addressLine ? `${business.addressLine}, ` : ''}${business.city || ''}${business.state ? `, ${business.state}` : ''}`}
          avatarUrl={(business as any).avatarUrl || business.gallery?.[0]?.url}
          coverUrl={(business as any).coverUrl || (business as any).avatarUrl || business.gallery?.[0]?.url}
          rating={Number(business.rating) || 4.8}
          reviewCount={Number(business.reviewsCount) || 0}
          about={business.aboutStory || business.description || `${business.name} is a verified business on BharatBN.`}
          phone={business.phone}
          whatsapp={business.whatsapp}
          website={business.website}
          servicesOrFocus={(business as any).services || []}
          doctors={(business as any).doctors || []}
          gallery={business.gallery || []}
          reviews={(business as any).reviews || []}
          highlights={(business as any).highlights}
          quickInfo={[
            { label: 'Category', value: business.category || 'Business' },
            { label: 'City', value: business.city || 'India' },
            { label: 'State', value: business.state || 'India' },
            { label: 'Pincode', value: business.pincode || '—' },
          ]}
          faqs={[
            {
              q: `What services does ${business.name} offer?`,
              a: `${business.name} provides ${business.category || 'verified services'} in ${business.city || 'India'}. Contact them directly via Call or WhatsApp.`,
            },
            {
              q: `Where is ${business.name} located?`,
              a: `${business.name} is located in ${business.city || 'India'}${business.state ? `, ${business.state}` : ''}.`,
            },
          ]}
        />
      </>
    );
  }

  // 2. WordPress Static/SEO Page (e.g. /top-10-cbse-schools-in-aligarh-best-education)
  const wpPage = findWpPage(slug);
  if (wpPage) {
    return (
      <div className="min-h-screen bg-slate-50/60 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Link href="/" className="hover:text-[#c2410c] transition">
                  Home
                </Link>
                <span>/</span>
                <span className="text-slate-700 font-semibold truncate">{wpPage.title}</span>
              </div>

              <header className="space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#c2410c]">
                  BharatBN™ Verified Guide
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0d1c2f] tracking-tight leading-tight">
                  {wpPage.title}
                </h1>
              </header>

              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-10">
                <div
                  className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed [&_h1]:text-2xl [&_h1]:font-extrabold [&_h1]:text-[#0d1c2f] [&_h1]:mt-6 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0d1c2f] [&_h2]:mt-6 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-[#0d1c2f] [&_h3]:mt-4 [&_p]:leading-relaxed [&_a]:text-[#c2410c] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5 [&_img]:rounded-xl [&_img]:my-4 [&_img]:max-w-full [&_img]:h-auto [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-slate-200 [&_td]:p-2 [&_th]:border [&_th]:border-slate-200 [&_th]:p-2 [&_th]:bg-slate-50"
                  dangerouslySetInnerHTML={{ __html: wpPage.contentHtml }}
                />
              </div>

              <div>
                <Link
                  href="/search"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c2410c] hover:text-[#9b2f00] transition"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Explore Verified Directory</span>
                </Link>
              </div>
            </article>

            <div className="lg:col-span-4 lg:sticky lg:top-6">
              <AdsSidebar currentSlug={slug} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 3. WordPress Blog Fallback at root slug
  const blog = findBlog(slug);
  if (blog) {
    return (
      <div className="min-h-screen bg-slate-50/60 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <article className="lg:col-span-8 space-y-6">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Link href="/" className="hover:text-[#c2410c] transition">Home</Link>
                <span>/</span>
                <Link href="/blog" className="hover:text-[#c2410c] transition">Blog</Link>
                <span>/</span>
                <span className="text-slate-700 font-semibold truncate">{blog.title}</span>
              </div>
              <header className="space-y-3">
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#c2410c]">
                  {blog.category}
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0d1c2f] tracking-tight leading-tight">
                  {blog.title}
                </h1>
                <div className="flex items-center gap-4 text-xs text-slate-500 font-medium">
                  <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{blog.formattedDate}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{blog.readTime}</span>
                </div>
              </header>
              {blog.image && (
                <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white p-3 flex justify-center">
                  <img src={blog.image} alt={blog.title} className="max-h-[420px] w-auto object-contain rounded-xl" />
                </div>
              )}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-10">
                <div
                  className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-[#0d1c2f] [&_h2]:mt-6 [&_p]:leading-relaxed [&_a]:text-[#c2410c] [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6 [&_img]:rounded-xl [&_img]:max-w-full"
                  dangerouslySetInnerHTML={{ __html: blog.contentHtml }}
                />
              </div>
            </article>

            <div className="lg:col-span-4 lg:sticky lg:top-6">
              <AdsSidebar currentSlug={slug} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  notFound();
}
