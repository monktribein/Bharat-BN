'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Wrench, MapPin, Building2, Search, ArrowRight } from 'lucide-react';

interface EquipmentItem {
  id: string;
  sellerName: string;
  sellerSlug: string;
  itemName: string;
  category: string;
  condition: string;
  askingPriceInr?: number;
  enquiryOnly: boolean;
  location: string;
}

export default function EquipmentPage() {
  const [items, setItems] = useState<EquipmentItem[]>([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  async function fetchEquipment(cat?: string) {
    setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
      const url = cat
        ? `${apiBase}/marketplace/equipment?category=${encodeURIComponent(cat)}`
        : `${apiBase}/marketplace/equipment`;
      const res = await fetch(url);
      if (res.ok) {
        const json = await res.json();
        setItems(json.data || []);
      }
    } catch {
      // Backend offline fallback
    }
    setLoading(false);
  }

  useEffect(() => {
    fetchEquipment();
  }, []);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] pb-16">
      <section className="bg-[#0F172A] text-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 py-10 space-y-3">
          <p className="font-mono text-xs text-[#F8FAFC]/70">BharatBN Industrial Exchange™</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Used Industrial Equipment &amp; B2B Surplus
          </h1>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchEquipment(category);
            }}
            className="flex flex-wrap gap-2 pt-2 max-w-xl"
          >
            <div className="flex-1 min-w-[200px] relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="Filter by category (e.g. CNC, Packaging)"
                className="w-full pl-9 pr-3 py-2 rounded bg-white text-[#0F172A] text-sm focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2 rounded bg-[#C2410C] hover:bg-[#9B2F00] text-white font-semibold text-sm transition"
            >
              Search Equipment
            </button>
          </form>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 pt-8">
        {loading ? (
          <div className="text-sm text-[#475569] py-12 text-center">Loading equipment listings...</div>
        ) : items.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-xl p-10 text-center space-y-3">
            <Wrench className="w-8 h-8 text-[#C2410C] mx-auto" />
            <h2 className="text-lg font-bold">No equipment listings yet</h2>
            <p className="text-sm text-[#475569] max-w-md mx-auto">
              Verified manufacturers and businesses can list surplus machinery and spare parts here.
            </p>
            <Link
              href="/get-listed"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-[#0F172A] text-white text-xs font-semibold"
            >
              List Your Business
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item.id} className="bg-white border border-[#E2E8F0] rounded-xl p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase text-[#C2410C]">
                    {item.condition.replace('_', ' ')}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#475569]">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.location}
                  </span>
                </div>
                <h2 className="text-base font-bold">{item.itemName}</h2>
                <div className="text-sm font-semibold text-[#0F172A]">
                  {item.enquiryOnly || !item.askingPriceInr
                    ? 'Price on Enquiry'
                    : `₹${item.askingPriceInr.toLocaleString('en-IN')}`}
                </div>
                <Link
                  href={`/biz/${item.sellerSlug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569] hover:text-[#0F172A]"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  {item.sellerName}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
