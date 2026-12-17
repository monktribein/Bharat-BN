import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api/v1';
  try {
    const res = await fetch(`${apiBase}/entities/${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const ent = await res.json();
      const isIndexable = ent?.status === 'approved' && Boolean(ent?.seo?.isIndexed);
      return {
        title: ent?.seo?.metaTitle || `${ent?.name || slug} | BharatBN™`,
        description: ent?.profile?.headline || `Verified Temple & Ashram on BharatBN.`,
        alternates: { canonical: `https://bharatbn.com/temple/${slug}` },
        robots: { index: isIndexable, follow: true },
      };
    }
  } catch {}
  return { title: `${slug} | BharatBN™`, robots: { index: false, follow: true } };
}

export default function TempleSlugLayout({ children }: { children: React.ReactNode }) {
  return children;
}
