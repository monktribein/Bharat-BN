'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { MousePointerClick, TrendingUp, Handshake, ArrowUpRight } from 'lucide-react';

export default function AddBusinessBanner() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2">
      <Link href="/get-listed" className="block group focus:outline-none">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ y: -2, scale: 1.005 }}
          className="relative w-full overflow-hidden rounded-2xl bg-[#27445c] shadow-lg border border-slate-700/40 min-h-[150px] sm:min-h-[180px] flex items-center"
        >
          {/* Subtle City Skyline Silhouette on the Right */}
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 w-1/2 h-full opacity-15 pointer-events-none flex items-end justify-end gap-1 px-4"
          >
            {[45, 70, 55, 90, 65, 80, 50, 95, 60, 75, 85, 55, 70, 40].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className="w-3 sm:w-5 bg-slate-950 rounded-t-xs"
              />
            ))}
          </div>

          {/* Orange Trend Line SVG Overlay */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 200"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-80"
          >
            <polyline
              fill="none"
              stroke="#ff4d00"
              strokeWidth="2.5"
              points="360,155 430,85 590,115 680,145 780,185 950,65 1130,190"
            />
          </svg>

          {/* Bottom-Left Vibrant Orange Diagonal Wedge */}
          <div
            aria-hidden="true"
            className="absolute -bottom-10 -left-10 w-44 sm:w-64 h-28 sm:h-36 bg-[#ff4d00] -rotate-[28deg] origin-bottom-left shadow-md"
          />

          {/* Left Angled Handshake Visual Card */}
          <div className="hidden md:flex relative z-10 ml-6 lg:ml-10 w-56 lg:w-64 h-32 lg:h-36 rounded-xl overflow-hidden border-2 border-white/20 shadow-xl -skew-x-12 bg-slate-800 shrink-0">
            <div className="w-full h-full skew-x-12 scale-110 relative flex items-center justify-center bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_60%)]" />
              <div className="flex flex-col items-center text-white/90 gap-1.5">
                <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <Handshake className="w-6 h-6 text-amber-300" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-slate-200">
                  BharatBN Network
                </span>
              </div>
            </div>
          </div>

          {/* Center Tilted Bright-Blue Growth Arrow Card */}
          <div className="hidden sm:flex relative z-10 mx-4 lg:mx-8 w-44 lg:w-56 h-32 lg:h-36 rounded-2xl bg-gradient-to-tr from-[#0284c7] via-[#0ea5e9] to-[#38bdf8] shadow-xl -rotate-12 items-center justify-center border border-white/25 shrink-0 group-hover:-rotate-6 transition-transform duration-300">
            <div className="rotate-12 group-hover:rotate-6 transition-transform duration-300 flex flex-col items-center text-white">
              <TrendingUp className="w-12 h-12 lg:w-14 lg:h-14 drop-shadow-md" />
              <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider bg-slate-950/25 px-2.5 py-0.5 rounded-full">
                Grow Visibility
              </span>
            </div>
          </div>

          {/* Right Typography: ADD YOUR BUSINESS HERE! + Cursor */}
          <div className="relative z-10 flex-1 flex items-center justify-between px-6 sm:px-8 lg:px-12 py-5">
            <div className="flex flex-col leading-none select-none">
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
                  ADD
                </span>
                <MousePointerClick className="w-7 h-7 sm:w-9 sm:h-9 text-white drop-shadow group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </div>
              <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wide text-[#ff5a1f] mt-0.5">
                YOUR
              </span>
              <span className="text-2xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight text-[#fde047] mt-0.5">
                BUSINESS
              </span>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-wide text-white">
                  HERE!
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-900 bg-[#fde047] px-2.5 py-1 rounded-full shadow-sm group-hover:bg-white transition-colors">
                  Explore &amp; List
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      </Link>
    </section>
  );
}
