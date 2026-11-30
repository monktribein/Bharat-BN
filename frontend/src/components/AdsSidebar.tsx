import Link from 'next/link';
import allBusinessesRaw from '@/data/allBusinesses.json';

interface BizItem {
  id: string;
  name: string;
  slug: string;
  category: string;
  city: string;
  image?: string;
  isClaimed?: boolean;
}

const ALL_BIZ = allBusinessesRaw as BizItem[];

export default function AdsSidebar({ currentSlug = '' }: { currentSlug?: string }) {
  const withImages = ALL_BIZ.filter(
    (b) =>
      b.slug !== currentSlug &&
      Boolean(b.image && (b.image.startsWith('/wp-uploads/') || b.image.startsWith('/biz/')))
  );

  const featuredAds = withImages.filter((b) => b.isClaimed).slice(0, 4);
  const featuredSlugs = new Set(featuredAds.map((b) => b.slug));
  const latestAds = withImages.filter((b) => !featuredSlugs.has(b.slug)).slice(0, 5);

  return (
    <aside className="space-y-6">
      {/* Featured Ads */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0d1c2f]">
            Featured Ads
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {featuredAds.map((biz) => (
            <Link
              key={biz.id}
              href={`/${biz.slug}`}
              className="flex items-start gap-3 p-3.5 hover:bg-slate-50/80 transition group"
            >
              <div className="w-16 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200/70 flex-shrink-0">
                <img
                  src={biz.image}
                  alt={biz.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-xs font-bold text-[#0d1c2f] group-hover:text-[#c2410c] transition line-clamp-2 leading-snug">
                  {biz.name}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  Category: {biz.category}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Latest Ads */}
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/70">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0d1c2f]">
            Latest Ads
          </h3>
        </div>
        <div className="divide-y divide-slate-100">
          {latestAds.map((biz) => (
            <Link
              key={biz.id}
              href={`/${biz.slug}`}
              className="flex items-start gap-3 p-3.5 hover:bg-slate-50/80 transition group"
            >
              <div className="w-16 h-14 rounded-lg overflow-hidden bg-slate-100 border border-slate-200/70 flex-shrink-0">
                <img
                  src={biz.image}
                  alt={biz.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="text-xs font-bold text-[#0d1c2f] group-hover:text-[#c2410c] transition line-clamp-2 leading-snug">
                  {biz.name}
                </div>
                <div className="text-[11px] text-slate-500 truncate">
                  Category: {biz.category}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
