import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { ImageWithSkeleton } from '../components/common/ImageWithSkeleton';

interface BentoTile {
  id: string;
  visible?: boolean;
  link_url?: string;
  bg_color?: string;
  text_color?: string;
  image_url?: string;
  label?: string;
  title: string;
  subtitle?: string;
}

export const HomePage: React.FC = () => {
  const { homeConfig, timelineItems, bentoTiles } = useCMS();
  const navigate = useNavigate();

  const defaultActive =
    timelineItems.find((t) => t.is_active_default)?.id || timelineItems[0]?.id || '';
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(defaultActive);
  const [hoveredTimelineId, setHoveredTimelineId] = useState<string | null>(null);
  const activeTimelineId = hoveredTimelineId || selectedTimelineId;

  useEffect(() => {
    const def = timelineItems.find((t) => t.is_active_default)?.id || timelineItems[0]?.id || '';
    if (def) setSelectedTimelineId(def);
  }, [timelineItems]);

  const visibleTiles = bentoTiles.filter((t) => t.visible).slice(0, 6);
  const topRowTiles = visibleTiles.slice(0, 3);
  const bottomRowTiles = visibleTiles.slice(3, 6);

  const handleTimelineClick = (item: (typeof timelineItems)[number]) => {
    setSelectedTimelineId(item.id);
  };

  const handleTimelineNavigate = (item: (typeof timelineItems)[number]) => {
    if (item.project_slug) {
      navigate(`/projects/${item.project_slug}`);
    } else if (item.external_url) {
      window.open(item.external_url, '_blank', 'noopener,noreferrer');
    }
  };

  const renderBentoTile = (tile: BentoTile, spanClass: string) => {
    const backgroundColor =
      !tile.bg_color || tile.bg_color.toLowerCase() === '#000000'
        ? '#121212'
        : tile.bg_color;

    return (
      <Link
        key={tile.id}
        to={tile.link_url || '#'}
        style={{
          backgroundColor,
          color: tile.text_color,
        }}
        className={`${spanClass} relative rounded-[18px] border border-[#2A2A2A] bento-glow shadow-[0_6px_24px_rgba(255,255,255,0.06)] hover:border-white/40 hover:shadow-[0_8px_28px_rgba(255,255,255,0.12)] p-4 flex flex-col justify-between min-h-[112px] overflow-hidden group transition-all duration-200 hover:-translate-y-0.5`}
      >
        {tile.image_url && (
          <img
            src={tile.image_url}
            alt={tile.title}
            className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity"
          />
        )}
        <div className="relative z-10 flex items-center justify-between gap-1">
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">
            {tile.label}
          </span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="relative z-10 mt-2">
          <p className="text-sm sm:text-base font-extrabold leading-tight">
            {tile.title}
          </p>
          {tile.subtitle && (
            <p className="text-[11px] opacity-80 mt-0.5 line-clamp-1">
              {tile.subtitle}
            </p>
          )}
        </div>
      </Link>
    );
  };

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* ROW 1: Hero Intro Banner (65%) + Portrait Card (35%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-8 relative min-h-[290px] sm:min-h-[340px] rounded-[22px] overflow-hidden border border-[#1E1E1E] bento-glow flex flex-col justify-center p-6 sm:p-10"
        >
          {homeConfig.hero_bg_image && (
            <img
              src={homeConfig.hero_bg_image}
              alt="Hero Background"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30" />

          <div className="relative z-10 max-w-xl space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-white uppercase leading-none">
              {homeConfig.hero_title}
            </h1>
            <p className="text-xs sm:text-[14px] leading-relaxed text-white/90 font-normal">
              {homeConfig.hero_paragraph_1}
            </p>
            <p className="text-xs sm:text-[14px] leading-relaxed text-white/80 font-normal">
              {homeConfig.hero_paragraph_2}
            </p>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.08 }}
          className="lg:col-span-4 min-h-[290px] sm:min-h-[340px] rounded-[22px] overflow-hidden border border-[#1E1E1E] bg-[#0B0B0B] bento-glow"
        >
          <ImageWithSkeleton
            src={homeConfig.portrait_image}
            alt={homeConfig.portrait_alt || 'Vishal Dananjaya'}
            className="w-full h-full min-h-[290px] sm:min-h-[340px]"
          />
        </motion.section>
      </div>

      {/* ROW 2: Interactive Dark Vertical Timeline (38%) + 6-Tile Mini Bento Cluster (62%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Interactive Dark & White Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          onMouseLeave={() => setHoveredTimelineId(null)}
          className="lg:col-span-5 rounded-[22px] bg-[#0D0D0D] border border-[#2A2A2A] bento-glow shadow-[0_6px_28px_rgba(255,255,255,0.06)] p-6 sm:p-8 flex flex-col justify-center min-h-[240px]"
        >
          <div className="relative pl-1 space-y-5">
            {timelineItems.map((item, idx) => {
              const isActive = item.id === activeTimelineId;
              const isLast = idx === timelineItems.length - 1;
              return (
                <div
                  key={item.id}
                  onMouseEnter={() => setHoveredTimelineId(item.id)}
                  onClick={() => handleTimelineClick(item)}
                  className="relative flex items-center gap-4 cursor-pointer group"
                >
                  {!isLast && (
                    <span
                      className="absolute left-[15px] top-8 bottom-[-22px] w-[2px] bg-white/30 pointer-events-none"
                      aria-hidden="true"
                    />
                  )}

                  <div className="w-8 h-8 flex items-center justify-center shrink-0">
                    <motion.div
                      layout
                      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                      className={`rounded-full bg-[#0D0D0D] ${
                        isActive
                          ? 'w-8 h-8 border-[5px] border-white shadow-[0_0_12px_rgba(255,255,255,0.35)]'
                          : 'w-4 h-4 border-[2px] border-white/60 group-hover:border-white'
                      }`}
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p
                        className={`transition-all duration-200 truncate ${
                          isActive
                            ? 'text-xl sm:text-[26px] font-extrabold text-white leading-tight tracking-tight'
                            : 'text-sm sm:text-[15px] font-medium text-white/65 group-hover:text-white'
                        }`}
                      >
                        {item.title}
                      </p>
                      {isActive && item.subtitle && (
                        <p className="text-[11px] font-medium text-white/75 truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>

                    {(item.project_slug || item.external_url) && isActive && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTimelineNavigate(item);
                        }}
                        className="p-1.5 rounded-full bg-white text-black hover:scale-105 transition-transform shrink-0"
                        title="Open project"
                        aria-label={`Open ${item.title}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* 6-Tile Asymmetric Mini Bento Cluster */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="lg:col-span-7 flex flex-col gap-3.5"
        >
          {/* Top Sub-Row (3 tiles: 2fr, 1fr, 2fr on sm+) */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5 flex-1">
            {topRowTiles.map((tile, idx) => {
              const spanClass =
                idx === 0 ? 'sm:col-span-2' : idx === 1 ? 'sm:col-span-1' : 'sm:col-span-2';
              return renderBentoTile(tile, spanClass);
            })}
          </div>

          {/* Bottom Sub-Row (3 tiles: 1fr, 2fr, 2fr on sm+) */}
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3.5 flex-1">
            {bottomRowTiles.map((tile, idx) => {
              const spanClass =
                idx === 0 ? 'sm:col-span-1' : idx === 1 ? 'sm:col-span-2' : 'sm:col-span-2';
              return renderBentoTile(tile, spanClass);
            })}
          </div>
        </motion.section>
      </div>

      {/* ROW 3: 2-Column Asymmetric Showcase (65% Left / 35% Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="lg:col-span-8 relative min-h-[220px] rounded-[22px] overflow-hidden border border-[#262626] bg-[#121212] bento-glow"
        >
          {homeConfig.featured_left_image && (
            <img
              src={homeConfig.featured_left_image}
              alt="Featured Left"
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.24 }}
          className="lg:col-span-4 relative min-h-[220px] rounded-[22px] overflow-hidden border border-[#262626] bg-[#121212] bento-glow"
        >
          {homeConfig.featured_right_image && (
            <img
              src={homeConfig.featured_right_image}
              alt="Featured Right"
              className="w-full h-full object-cover"
            />
          )}
        </motion.div>
      </div>

      {/* ROW 4: Full-Width Bottom Bento Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.28 }}
        className="relative rounded-[22px] overflow-hidden border border-[#262626] bg-[#141414] bento-glow p-7 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        {homeConfig.bottom_banner_image && (
          <>
            <img
              src={homeConfig.bottom_banner_image}
              alt="Bottom Banner"
              className="absolute inset-0 w-full h-full object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/40" />
          </>
        )}

        <div className="relative z-10 space-y-2 max-w-2xl">
          {homeConfig.bottom_banner_badge && (
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-white/80">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{homeConfig.bottom_banner_badge}</span>
            </div>
          )}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {homeConfig.bottom_banner_title}
          </h2>
          {homeConfig.bottom_banner_subtitle && (
            <p className="text-xs sm:text-sm text-white/80">
              {homeConfig.bottom_banner_subtitle}
            </p>
          )}
        </div>

        <Link
          to={homeConfig.bottom_banner_link || '/contact'}
          className="relative z-10 inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 text-xs sm:text-sm font-bold hover:scale-[1.02] transition-transform shrink-0"
        >
          <span>{homeConfig.bottom_banner_cta || 'Start a Conversation'}</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </motion.section>
    </div>
  );
};
