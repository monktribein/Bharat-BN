'use client';

import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';

const VIDEOS = [
  {
    title: 'BharatBN — हिंदी परिचय (Hindi)',
    subtitle: 'भारत के व्यापार को डिजिटल पहचान, बेहतर कनेक्टिविटी और नए अवसरों से जोड़ने की एक नई पहल',
    youtubeId: 'dXXAPawSelU',
  },
];

export default function BharatBnVideoShowcase() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-5"
      >
        <div className="text-center space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#c2410c]">
            <PlayCircle className="w-4 h-4" />
            Watch BharatBN in Action
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0d1c2f] tracking-tight">
            Understand BharatBN (English &amp; हिंदी)
          </h2>
        </div>

        <div className={VIDEOS.length === 1 ? 'max-w-3xl mx-auto' : 'grid grid-cols-1 md:grid-cols-2 gap-6'}>
          {VIDEOS.map((vid, idx) => (
            <motion.div
              key={vid.youtubeId}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -3 }}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              <iframe
                src={`https://www.youtube.com/embed/${vid.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${vid.youtubeId}&rel=0`}
                title={vid.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full aspect-video bg-slate-950 border-0"
              />
              <div className="p-4">
                <h3 className="text-base font-bold text-[#0d1c2f]">{vid.title}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{vid.subtitle}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
