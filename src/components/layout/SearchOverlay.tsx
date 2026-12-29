import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, FolderKanban, Award, GraduationCap, BookOpen, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCMS } from '../../context/CMSContext';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ open, onClose }) => {
  const { projects, achievements, education, hubResources } = useCMS();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) onClose();
      } else if (e.key === 'Escape' && open) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const match = (text?: string) => (text ? text.toLowerCase().includes(q) : false);

    const projectHits = projects
      .filter((p) => !q || match(p.title) || match(p.subtitle) || match(p.language) || match(p.project_type))
      .slice(0, 5)
      .map((p) => ({
        id: `proj-${p.id}`,
        title: p.title,
        subtitle: `${p.language} · ${p.project_type}`,
        category: 'Project',
        path: `/projects/${p.slug}`,
        icon: FolderKanban,
      }));

    const achievementHits = achievements
      .filter((a) => !q || match(a.title) || match(a.category) || match(a.issuer))
      .slice(0, 4)
      .map((a) => ({
        id: `ach-${a.id}`,
        title: a.title,
        subtitle: `${a.category} · ${a.date_label}`,
        category: 'Achievement',
        path: '/achievement',
        icon: Award,
      }));

    const educationHits = education
      .filter((e) => !q || match(e.degree) || match(e.institution) || match(e.field_of_study))
      .slice(0, 3)
      .map((e) => ({
        id: `edu-${e.id}`,
        title: e.degree,
        subtitle: `${e.institution} · ${e.period}`,
        category: 'Education',
        path: '/education',
        icon: GraduationCap,
      }));

    const hubHits = hubResources
      .filter((h) => !q || match(h.title) || match(h.resource_type) || match(h.summary))
      .slice(0, 4)
      .map((h) => ({
        id: `hub-${h.id}`,
        title: h.title,
        subtitle: `${h.resource_type} · ${h.read_time}`,
        category: 'Hub',
        path: '/hub',
        icon: BookOpen,
      }));

    return [...projectHits, ...achievementHits, ...educationHits, ...hubHits];
  }, [query, projects, achievements, education, hubResources]);

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-md pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-[#262626] bg-[#141414] shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#262626]">
              <Search className="w-4 h-4 text-[#A3D245] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, achievements, education, hub..."
                className="flex-1 bg-transparent text-sm text-white placeholder-[#A1A1AA] focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-medium text-[#A1A1AA] bg-[#1E1E1E] border border-[#262626] rounded">
                ESC
              </kbd>
              <button
                type="button"
                onClick={onClose}
                className="p-1 rounded-lg text-[#A1A1AA] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
              {results.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#A1A1AA]">
                  No matching items found for "{query}".
                </div>
              ) : (
                results.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.path)}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-[#1E1E1E] text-left transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-[#1A1A1A] border border-[#262626] flex items-center justify-center text-[#A3D245] shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{item.title}</p>
                        <p className="text-xs text-[#A1A1AA] truncate">{item.subtitle}</p>
                      </div>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#1A1A1A] text-[#A1A1AA] border border-[#262626]">
                        {item.category}
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#A1A1AA] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
