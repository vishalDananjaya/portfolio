import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { ImageWithSkeleton } from '../components/common/ImageWithSkeleton';

export const ProjectsPage: React.FC = () => {
  const { projects, filterOptions } = useCMS();
  const [selectedLang, setSelectedLang] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedOrg, setSelectedOrg] = useState('All');

  const languages = useMemo(
    () => ['All', ...filterOptions.filter((f) => f.filter_group === 'language').map((f) => f.label)],
    [filterOptions]
  );
  const types = useMemo(
    () => ['All', ...filterOptions.filter((f) => f.filter_group === 'type').map((f) => f.label)],
    [filterOptions]
  );
  const orgs = useMemo(
    () => ['All', ...filterOptions.filter((f) => f.filter_group === 'organization').map((f) => f.label)],
    [filterOptions]
  );

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchLang = selectedLang === 'All' || p.language === selectedLang;
      const matchType = selectedType === 'All' || p.project_type === selectedType;
      const matchOrg = selectedOrg === 'All' || p.organization === selectedOrg;
      return matchLang && matchType && matchOrg;
    });
  }, [projects, selectedLang, selectedType, selectedOrg]);

  const hasFilters = selectedLang !== 'All' || selectedType !== 'All' || selectedOrg !== 'All';

  return (
    <div className="space-y-8 pt-2">
      {/* Top Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
        <div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-[1.1]">
            See, explore
            <br />
            All the projects.
          </h1>
        </div>

        {/* 3 Rounded #A3D245 Pill Dropdown Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Language */}
          <div className="relative">
            <select
              value={selectedLang}
              onChange={(e) => setSelectedLang(e.target.value)}
              aria-label="Filter by Language"
              className="appearance-none cursor-pointer rounded-[10px] bg-[#A3D245] pl-4 pr-9 py-1.5 text-xs sm:text-[13px] font-semibold text-black focus:outline-none hover:brightness-110 transition-all"
            >
              {languages.map((lang) => (
                <option key={lang} value={lang}>
                  {lang === 'All' ? 'Language' : lang}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-black pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Type */}
          <div className="relative">
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              aria-label="Filter by Type"
              className="appearance-none cursor-pointer rounded-[10px] bg-[#A3D245] pl-4 pr-9 py-1.5 text-xs sm:text-[13px] font-semibold text-black focus:outline-none hover:brightness-110 transition-all"
            >
              {types.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'Type' : t}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-black pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Organization */}
          <div className="relative">
            <select
              value={selectedOrg}
              onChange={(e) => setSelectedOrg(e.target.value)}
              aria-label="Filter by Organization"
              className="appearance-none cursor-pointer rounded-[10px] bg-[#A3D245] pl-4 pr-9 py-1.5 text-xs sm:text-[13px] font-semibold text-black focus:outline-none hover:brightness-110 transition-all"
            >
              {orgs.map((o) => (
                <option key={o} value={o}>
                  {o === 'All' ? 'Organization' : o}
                </option>
              ))}
            </select>
            <ChevronDown className="w-3.5 h-3.5 text-black pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedLang('All');
                setSelectedType('All');
                setSelectedOrg('All');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] border border-[#262626] bg-[#161616] text-xs font-medium text-[#A1A1AA] hover:text-white transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* 5-Column Project Grid (matching Page 2 density) */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-[#262626] bg-[#141414] py-16 text-center space-y-2">
          <p className="text-base font-semibold text-white">No projects match those filters.</p>
          <p className="text-xs text-[#A1A1AA]">Try resetting the dropdown filters above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {filteredProjects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: Math.min(idx * 0.04, 0.32) }}
            >
              <Link
                to={`/projects/${project.slug}`}
                className="group block rounded-[18px] border-[2px] border-[#F3F3E9] bg-[#1E1E1E] overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:border-[#A3D245] flex flex-col justify-between h-[250px]"
              >
                {/* Top Cropped Cover Banner */}
                <div className="relative h-24 w-full overflow-hidden bg-[#141414]">
                  <ImageWithSkeleton
                    src={project.cover_image}
                    alt={project.title}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-[#1E1E1E]" />
                  {project.tag_label && (
                    <span className="absolute top-2.5 right-2.5 max-w-[125px] text-right text-[10px] leading-tight font-semibold text-white drop-shadow">
                      {project.tag_label}
                    </span>
                  )}
                </div>

                {/* Card Body */}
                <div className="px-4 pt-2 pb-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-white leading-snug line-clamp-1 group-hover:text-[#A3D245] transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-[11px] text-[#A1A1AA] mt-0.5 line-clamp-1">
                      {project.subtitle || `${project.language} · ${project.project_type}`}
                    </p>
                  </div>

                  {/* Bottom Counters */}
                  <div className="flex items-end justify-between pt-4 border-t border-white/5 mt-3">
                    <span className="text-lg font-extrabold text-white tracking-tight leading-none">
                      {project.metric_left.split(' ')[0]}
                      <span className="text-[10px] font-medium text-[#A1A1AA] ml-1">
                        {project.metric_left.split(' ').slice(1).join(' ')}
                      </span>
                    </span>
                    <span className="text-[11px] font-semibold text-white/85">
                      {project.metric_right}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};
