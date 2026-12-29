import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  Download,
  ExternalLink,
  Clock,
  X,
  FileText,
  Maximize2,
  Files,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { ImageWithSkeleton } from '../components/common/ImageWithSkeleton';
import type { HubResource, HubAttachment } from '../types/cms';

export const HubPage: React.FC = () => {
  const { hubResources } = useCMS();
  const [selectedType, setSelectedType] = useState('All');
  const [selectedTag, setSelectedTag] = useState('All');
  const [readingItem, setReadingItem] = useState<HubResource | null>(null);
  const [zoomImage, setZoomImage] = useState<string | null>(null);

  const types = useMemo(() => {
    const s = new Set(hubResources.map((h) => h.resource_type).filter(Boolean));
    return ['All', ...Array.from(s)];
  }, [hubResources]);

  const tags = useMemo(() => {
    const s = new Set<string>();
    hubResources.forEach((h) => (h.tags || []).forEach((t) => s.add(t)));
    return ['All', ...Array.from(s)];
  }, [hubResources]);

  const filtered = useMemo(() => {
    return hubResources.filter((h) => {
      const matchType = selectedType === 'All' || h.resource_type === selectedType;
      const matchTag = selectedTag === 'All' || (h.tags || []).includes(selectedTag);
      return matchType && matchTag;
    });
  }, [hubResources, selectedType, selectedTag]);

  const getAllFiles = (item: HubResource): HubAttachment[] => {
    const list = [...(item.attachments || [])];
    if (item.download_url && !list.some((f) => f.url === item.download_url)) {
      list.unshift({
        label: 'Primary Download',
        url: item.download_url,
        file_type: 'File',
      });
    }
    return list;
  };

  return (
    <div className="space-y-8 pt-2">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#A3D245]">
            Knowledge &amp; Open Resources
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
            Learning Hub
          </h1>
          <p className="text-sm text-[#A1A1AA] mt-1">
            Curated boxes with image previews, details, downloadable files, and articles.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedType(t)}
              className={`px-4 py-1.5 rounded-[10px] text-xs font-semibold transition-all ${
                selectedType === t
                  ? 'bg-[#A3D245] text-black'
                  : 'bg-[#1E1E1E] text-[#A1A1AA] hover:text-white border border-[#262626]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Tag strip */}
      {tags.length > 1 && (
        <div className="flex flex-wrap items-center gap-2">
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setSelectedTag(tag)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium transition-colors ${
                selectedTag === tag
                  ? 'bg-white text-black'
                  : 'bg-[#141414] text-[#A1A1AA] border border-[#262626] hover:text-white'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      )}

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item, idx) => {
          const files = getAllFiles(item);
          const articles = item.articles || [];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.04 }}
              onClick={() => setReadingItem(item)}
              className="cursor-pointer rounded-[20px] border border-[#262626] bg-[#1E1E1E] overflow-hidden bento-glow flex flex-col justify-between group"
            >
              {/* Image Preview Banner */}
              <div className="relative h-44 w-full bg-[#141414] overflow-hidden">
                <ImageWithSkeleton
                  src={item.cover_image}
                  alt={item.title}
                  fallbackText={item.resource_type}
                  className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E1E] via-black/25 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-[#A3D245] text-black text-[11px] font-bold">
                    {item.resource_type}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-[11px] text-[#A1A1AA] flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.read_time}
                    </span>
                    {item.cover_image && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setZoomImage(item.cover_image);
                        }}
                        className="p-1.5 rounded-md bg-black/75 backdrop-blur-md text-white hover:text-[#A3D245] transition-colors"
                        title="Preview Image"
                        aria-label="Preview Image"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h2 className="text-lg font-extrabold text-white group-hover:text-[#A3D245] transition-colors leading-snug">
                    {item.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#A1A1AA] line-clamp-3 leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-3 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {(item.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded bg-[#141414] text-[10px] text-[#A1A1AA]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                      <BookOpen className="w-3.5 h-3.5 text-[#A3D245]" />
                      Open Box
                    </span>

                    <div className="flex items-center gap-2 text-[11px] text-[#A1A1AA]">
                      {files.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#141414] border border-[#262626] text-white">
                          <Files className="w-3 h-3 text-[#A3D245]" />
                          {files.length} {files.length === 1 ? 'File' : 'Files'}
                        </span>
                      )}
                      {articles.length > 0 && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#141414] border border-[#262626] text-white">
                          <FileText className="w-3 h-3 text-[#A3D245]" />
                          {articles.length} {articles.length === 1 ? 'Article' : 'Articles'}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Rich Hub Box Detail Modal (Image Preview + Details + Multiple Files + Multiple Articles) */}
      <AnimatePresence>
        {readingItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReadingItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full max-h-[88vh] overflow-y-auto rounded-2xl border border-[#262626] bg-[#141414] overflow-hidden"
            >
              {/* Modal Image Preview */}
              {readingItem.cover_image && (
                <div className="relative h-56 sm:h-64 w-full bg-black">
                  <img
                    src={readingItem.cover_image}
                    alt={readingItem.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-black/25 to-transparent" />
                  <button
                    type="button"
                    onClick={() => setZoomImage(readingItem.cover_image)}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 text-xs font-medium text-white hover:text-[#A3D245]"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Full Preview
                  </button>
                </div>
              )}

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#A3D245] text-black text-[11px] font-bold">
                        {readingItem.resource_type}
                      </span>
                      <span className="text-xs text-[#A1A1AA]">{readingItem.read_time}</span>
                    </div>
                    <h2 className="text-2xl font-extrabold text-white mt-2">
                      {readingItem.title}
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReadingItem(null)}
                    className="p-2 rounded-lg bg-[#1E1E1E] text-[#A1A1AA] hover:text-white shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Details / Overview */}
                <div className="space-y-2 border-t border-[#262626] pt-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3D245]">
                    Details &amp; Overview
                  </h3>
                  <p className="text-sm text-white/90 leading-relaxed whitespace-pre-line">
                    {readingItem.content || readingItem.summary}
                  </p>
                </div>

                {/* Multiple Downloadable Files */}
                {getAllFiles(readingItem).length > 0 && (
                  <div className="space-y-2.5 border-t border-[#262626] pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3D245]">
                      Downloadable Files ({getAllFiles(readingItem).length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {getAllFiles(readingItem).map((file, i) => (
                        <a
                          key={i}
                          href={file.url}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center justify-between gap-3 rounded-xl border border-[#262626] bg-[#1A1A1A] p-3.5 hover:border-[#A3D245] transition-colors group"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-white truncate group-hover:text-[#A3D245]">
                              {file.label}
                            </p>
                            {file.file_type && (
                              <p className="text-[11px] text-[#A1A1AA] mt-0.5">{file.file_type}</p>
                            )}
                          </div>
                          <span className="p-2 rounded-lg bg-[#A3D245] text-black shrink-0">
                            <Download className="w-3.5 h-3.5" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Multiple Articles */}
                {readingItem.articles && readingItem.articles.length > 0 && (
                  <div className="space-y-3 border-t border-[#262626] pt-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#A3D245]">
                      Included Articles ({readingItem.articles.length})
                    </h3>
                    <div className="space-y-3">
                      {readingItem.articles.map((art, i) => (
                        <div
                          key={i}
                          className="rounded-xl border border-[#262626] bg-[#1A1A1A] p-4 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-bold text-white">{art.title}</h4>
                            {art.read_time && (
                              <span className="text-[11px] text-[#A1A1AA] shrink-0">
                                {art.read_time}
                              </span>
                            )}
                          </div>
                          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed whitespace-pre-line">
                            {art.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {readingItem.external_url && (
                  <div className="pt-2">
                    <a
                      href={readingItem.external_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1E1E1E] border border-[#262626] px-4 py-2 text-xs font-semibold text-white hover:border-[#A3D245]"
                    >
                      <ExternalLink className="w-4 h-4 text-[#A3D245]" />
                      Open External Link
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Image Lightbox Preview */}
      <AnimatePresence>
        {zoomImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomImage(null)}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          >
            <button
              type="button"
              onClick={() => setZoomImage(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-[#1E1E1E] text-white hover:text-[#A3D245]"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={zoomImage}
              alt="Hub Preview"
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-[88vh] rounded-2xl border border-[#262626] object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
