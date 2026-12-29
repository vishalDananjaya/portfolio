import React, { useState, useEffect } from 'react';
import { GraduationCap, MapPin, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCMS } from '../context/CMSContext';

export const EducationPage: React.FC = () => {
  const { education } = useCMS();
  const defaultId =
    education.find((e) => e.is_active_default)?.id || education[0]?.id || '';
  const [activeId, setActiveId] = useState(defaultId);

  useEffect(() => {
    const def = education.find((e) => e.is_active_default)?.id || education[0]?.id || '';
    if (def) setActiveId(def);
  }, [education]);

  return (
    <div className="space-y-8 pt-2">
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#A3D245]">
          Academic &amp; Technical Foundations
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-1">
          Education &amp; Learning Path
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Interactive #A3D245 Node Timeline */}
        <div className="lg:col-span-4 rounded-[22px] bg-[#A3D245] p-6 sm:p-8 flex flex-col justify-center">
          <div className="space-y-6">
            {education.map((item, idx) => {
              const isActive = item.id === activeId;
              const isLast = idx === education.length - 1;
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  className="relative flex items-start gap-4 cursor-pointer group"
                >
                  {!isLast && (
                    <span className="absolute left-[13px] top-7 bottom-[-26px] w-[2px] bg-black/80" />
                  )}
                  <div className="w-7 h-7 flex items-center justify-center shrink-0 mt-0.5">
                    <motion.div
                      layout
                      className={`rounded-full bg-[#A3D245] ${
                        isActive
                          ? 'w-7 h-7 border-[5px] border-black'
                          : 'w-4 h-4 border-[2px] border-black/85'
                      }`}
                    />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-black/70">
                      {item.period}
                    </p>
                    <p
                      className={`transition-all ${
                        isActive
                          ? 'text-lg font-extrabold text-black'
                          : 'text-sm font-semibold text-black/80 group-hover:text-black'
                      }`}
                    >
                      {item.institution}
                    </p>
                    <p className="text-xs text-black/75">{item.degree}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Dark Bento Cards */}
        <div className="lg:col-span-8 space-y-4">
          {education.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                onClick={() => setActiveId(item.id)}
                className={`cursor-pointer rounded-[22px] border p-6 sm:p-7 transition-all bento-glow ${
                  isActive
                    ? 'border-[#A3D245] bg-[#1E1E1E]'
                    : 'border-[#262626] bg-[#141414]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#161616] border border-[#262626] flex items-center justify-center shrink-0 overflow-hidden">
                      {item.logo_url ? (
                        <img
                          src={item.logo_url}
                          alt={item.institution}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <GraduationCap className="w-6 h-6 text-[#A3D245]" />
                      )}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#A3D245]">
                        {item.period}
                      </span>
                      <h2 className="text-xl font-extrabold text-white mt-0.5">
                        {item.degree}
                      </h2>
                      <p className="text-sm text-[#A1A1AA]">
                        {item.institution}
                        {item.field_of_study ? ` · ${item.field_of_study}` : ''}
                      </p>
                    </div>
                  </div>

                  {item.location && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#161616] border border-[#262626] text-xs text-[#A1A1AA]">
                      <MapPin className="w-3.5 h-3.5 text-[#A3D245]" />
                      {item.location}
                    </span>
                  )}
                </div>

                {item.description && (
                  <p className="text-sm text-[#A1A1AA] mt-4 leading-relaxed">
                    {item.description}
                  </p>
                )}

                {item.modules && item.modules.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {item.modules.map((mod) => (
                      <span
                        key={mod}
                        className="px-3 py-1 rounded-lg bg-[#141414] border border-[#262626] text-xs font-medium text-white"
                      >
                        {mod}
                      </span>
                    ))}
                  </div>
                )}

                {item.certificate_url && (
                  <div className="mt-4 pt-4 border-t border-[#262626]">
                    <a
                      href={item.certificate_url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#A3D245] hover:underline"
                    >
                      View Certificate <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
