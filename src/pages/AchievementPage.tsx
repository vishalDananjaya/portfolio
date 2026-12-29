import React, { useState, useMemo } from 'react';
import { Award, ExternalLink, Calendar, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { ImageWithSkeleton } from '../components/common/ImageWithSkeleton';
import type { Achievement } from '../types/cms';

export const AchievementPage: React.FC = () => {
  const { achievements } = useCMS();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewItem, setPreviewItem] = useState<Achievement | null>(null);

  const categories = useMemo(() => {
    const set = new Set(achievements.map((a) => a.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [achievements]);

  const filtered = useMemo(
    () =>
      achievements.filter(
        (a) => selectedCategory === 'All' || a.category === selectedCategory
      ),
    [achievements, selectedCategory]
  );

  const featured = achievements.filter((a) => a.is_featured).slice(0, 2);

  return (
    <div className="space-y-8 pt-2">
      {/* Header + Filter Pills */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#A3D245]">
            Milestones &amp; Recognition
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
            Achievements &amp; Talks
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-[10px] text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#A3D245] text-black'
                  : 'bg-[#1E1E1E] text-[#A1A1AA] hover:text-white border border-[#262626]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Highlights Bento Row */}
      {featured.length > 0 && selectedCategory === 'All' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {featured.map((item) => (
            <div
              key={item.id}
              onClick={() => setPreviewItem(item)}
              className="cursor-pointer group relative rounded-[22px] border border-[#262626] bg-[#1E1E1E] overflow-hidden bento-glow min-h-[240px] flex flex-col justify-end p-6 sm:p-7"
            >
              {item.image_url && (
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/20" />
              <div className="relative z-10 space-y-2">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#A3D245] text-black text-[10px] font-bold uppercase">
                    {item.category}
                  </span>
                  <span className="text-xs text-[#A1A1AA] flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {item.date_label}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1AA] line-clamp-2">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
            onClick={() => setPreviewItem(item)}
            className="cursor-pointer rounded-[20px] border border-[#262626] bg-[#1E1E1E] overflow-hidden bento-glow flex flex-col justify-between group"
          >
            <div className="h-44 bg-[#141414] relative overflow-hidden">
              <ImageWithSkeleton
                src={item.image_url}
                alt={item.title}
                className="w-full h-full group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-black/80 backdrop-blur-md text-[11px] font-semibold text-[#A3D245]">
                {item.category}
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-[11px] text-[#A1A1AA] mb-1.5">
                  <span>{item.issuer}</span>
                  <span>{item.date_label}</span>
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#A3D245] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-[#A1A1AA] mt-2 line-clamp-3">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-white/5">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white">
                  <Award className="w-3.5 h-3.5 text-[#A3D245]" />
                  View Details
                </span>
                {item.verify_url && (
                  <a
                    href={item.verify_url}
                    target="_blank"
                    rel="noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#A3D245] hover:underline"
                  >
                    Verify <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full rounded-2xl border border-[#262626] bg-[#141414] overflow-hidden"
            >
              {previewItem.image_url && (
                <div className="h-64 sm:h-80 bg-black">
                  <img
                    src={previewItem.image_url}
                    alt={previewItem.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="p-6 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="text-xs font-bold text-[#A3D245] uppercase">
                      {previewItem.category} · {previewItem.date_label}
                    </span>
                    <h2 className="text-xl font-extrabold text-white mt-1">
                      {previewItem.title}
                    </h2>
                    <p className="text-xs text-[#A1A1AA]">{previewItem.issuer}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPreviewItem(null)}
                    className="p-2 rounded-lg bg-[#1E1E1E] text-[#A1A1AA] hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  {previewItem.description}
                </p>
                {previewItem.verify_url && (
                  <a
                    href={previewItem.verify_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black mt-2"
                  >
                    Verify Credential <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
