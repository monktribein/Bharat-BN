'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Bell, Rss, Building2, ArrowRight } from 'lucide-react';

interface FeedItem {
  id: string;
  entityName: string;
  entitySlug: string;
  contentType: string;
  title: string;
  publishedAt: string;
}

export default function ConnectPage() {
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeed() {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
        const res = await fetch(`${apiBase}/social/feed/demo-user`);
        if (res.ok) {
          const json = await res.json();
          setFeed(json.data || []);
        }
      } catch {
        // Fallback
      }
      setLoading(false);
    }
    loadFeed();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-2">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Connect™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Updates, Announcements &amp; Followed Entities
          </h1>
          <p className="text-sm text-[#F8FAFC]/80 max-w-2xl">
            Follow verified businesses, professionals, institutions, and associations to see their latest posts, offers, and events here.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 pt-8 space-y-4">
        {loading ? (
          <div className="text-sm text-[#475569] py-12 text-center">Loading feed...</div>
        ) : feed.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-orange-50 text-[#C2410C] flex items-center justify-center mx-auto">
              <Rss className="w-5 h-5" />
            </div>
            <h2 className="text-lg font-bold">Your BharatBN Connect feed is empty</h2>
            <p className="text-sm text-[#475569] max-w-md mx-auto">
              Follow businesses and people across India to receive their approved updates, offers, and announcements.
            </p>
            <div className="flex justify-center gap-3 pt-1">
              <Link
                href="/search"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F172A] text-white text-xs font-semibold"
              >
                Explore Directory
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/notifications"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded border border-[#E2E8F0] bg-white text-[#0F172A] text-xs font-semibold"
              >
                <Bell className="w-3.5 h-3.5" />
                Notifications
              </Link>
            </div>
          </div>
        ) : (
          feed.map((item) => (
            <article key={item.id} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
              <div className="flex items-center justify-between text-xs text-[#475569]">
                <span className="font-semibold uppercase text-[#C2410C]">
                  {item.contentType.replace('_', ' ')}
                </span>
                <span>{new Date(item.publishedAt).toLocaleDateString('en-IN')}</span>
              </div>
              <h2 className="text-base font-bold">{item.title}</h2>
              <Link
                href={`/biz/${item.entitySlug}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
              >
                <Building2 className="w-3.5 h-3.5" />
                {item.entityName}
              </Link>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
