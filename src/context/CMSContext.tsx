import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  DEFAULT_SITE_SETTINGS,
  DEFAULT_HOME_CONFIG,
  DEFAULT_TIMELINE_ITEMS,
  DEFAULT_BENTO_TILES,
  DEFAULT_FILTER_OPTIONS,
  DEFAULT_PROJECTS,
  DEFAULT_ACHIEVEMENTS,
  DEFAULT_EDUCATION,
  DEFAULT_HUB_RESOURCES,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_MEDIA_ASSETS,
} from '../data/defaultData';
import type {
  SiteSettings,
  HomeConfig,
  HomeTimelineItem,
  HomeBentoTile,
  ProjectFilterOption,
  Project,
  Achievement,
  EducationItem,
  HubResource,
  SocialLink,
  MediaAsset,
} from '../types/cms';

const CACHE_KEY_SETTINGS = 'vd_cms_site_settings';
const CACHE_KEY_HOME = 'vd_cms_home_config';
const CACHE_KEY_TIMELINE = 'vd_cms_timeline_items';
const CACHE_KEY_BENTO = 'vd_cms_bento_tiles';

function readCache<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeCache<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

interface CMSContextValue {
  loading: boolean;
  siteSettings: SiteSettings;
  homeConfig: HomeConfig;
  timelineItems: HomeTimelineItem[];
  bentoTiles: HomeBentoTile[];
  filterOptions: ProjectFilterOption[];
  projects: Project[];
  achievements: Achievement[];
  education: EducationItem[];
  hubResources: HubResource[];
  socialLinks: SocialLink[];
  mediaAssets: MediaAsset[];
  refresh: () => Promise<void>;
  setLocalSiteSettings: React.Dispatch<React.SetStateAction<SiteSettings>>;
  setLocalHomeConfig: React.Dispatch<React.SetStateAction<HomeConfig>>;
}

const CMSContext = createContext<CMSContextValue>({
  loading: false,
  siteSettings: DEFAULT_SITE_SETTINGS,
  homeConfig: DEFAULT_HOME_CONFIG,
  timelineItems: DEFAULT_TIMELINE_ITEMS,
  bentoTiles: DEFAULT_BENTO_TILES,
  filterOptions: DEFAULT_FILTER_OPTIONS,
  projects: DEFAULT_PROJECTS,
  achievements: DEFAULT_ACHIEVEMENTS,
  education: DEFAULT_EDUCATION,
  hubResources: DEFAULT_HUB_RESOURCES,
  socialLinks: DEFAULT_SOCIAL_LINKS,
  mediaAssets: DEFAULT_MEDIA_ASSETS,
  refresh: async () => {},
  setLocalSiteSettings: () => {},
  setLocalHomeConfig: () => {},
});

export const useCMS = () => useContext(CMSContext);

export const CMSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(isSupabaseConfigured);
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(() =>
    readCache<SiteSettings>(CACHE_KEY_SETTINGS, DEFAULT_SITE_SETTINGS)
  );
  const [homeConfig, setHomeConfig] = useState<HomeConfig>(() =>
    readCache<HomeConfig>(CACHE_KEY_HOME, DEFAULT_HOME_CONFIG)
  );
  const [timelineItems, setTimelineItems] = useState<HomeTimelineItem[]>(() =>
    readCache<HomeTimelineItem[]>(CACHE_KEY_TIMELINE, DEFAULT_TIMELINE_ITEMS)
  );
  const [bentoTiles, setBentoTiles] = useState<HomeBentoTile[]>(() =>
    readCache<HomeBentoTile[]>(CACHE_KEY_BENTO, DEFAULT_BENTO_TILES)
  );
  const [filterOptions, setFilterOptions] = useState<ProjectFilterOption[]>(DEFAULT_FILTER_OPTIONS);
  const [projects, setProjects] = useState<Project[]>(DEFAULT_PROJECTS);
  const [achievements, setAchievements] = useState<Achievement[]>(DEFAULT_ACHIEVEMENTS);
  const [education, setEducation] = useState<EducationItem[]>(DEFAULT_EDUCATION);
  const [hubResources, setHubResources] = useState<HubResource[]>(DEFAULT_HUB_RESOURCES);
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>(DEFAULT_SOCIAL_LINKS);
  const [mediaAssets, setMediaAssets] = useState<MediaAsset[]>(DEFAULT_MEDIA_ASSETS);

  const refresh = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }

    try {
      const [
        settingsRes,
        homeRes,
        timelineRes,
        bentoRes,
        filtersRes,
        projectsRes,
        achievementsRes,
        educationRes,
        hubRes,
        socialRes,
        mediaRes,
      ] = await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('home_config').select('*').eq('id', 1).maybeSingle(),
        supabase.from('home_timeline_items').select('*').order('sort_order', { ascending: true }),
        supabase.from('home_bento_tiles').select('*').order('sort_order', { ascending: true }),
        supabase.from('project_filter_options').select('*').order('sort_order', { ascending: true }),
        supabase.from('projects').select('*').order('sort_order', { ascending: true }),
        supabase.from('achievements').select('*').order('sort_order', { ascending: true }),
        supabase.from('education').select('*').order('sort_order', { ascending: true }),
        supabase.from('hub_resources').select('*').order('created_at', { ascending: false }),
        supabase.from('social_links').select('*').order('sort_order', { ascending: true }),
        supabase.from('media_assets').select('*').order('created_at', { ascending: false }),
      ]);

      if (settingsRes.data) {
        const nextSettings = settingsRes.data as SiteSettings;
        setSiteSettings(nextSettings);
        writeCache(CACHE_KEY_SETTINGS, nextSettings);
      }
      if (homeRes.data) {
        const nextHome = homeRes.data as HomeConfig;
        setHomeConfig(nextHome);
        writeCache(CACHE_KEY_HOME, nextHome);
      }
      if (timelineRes.data && timelineRes.data.length > 0) {
        const nextTimeline = timelineRes.data as HomeTimelineItem[];
        setTimelineItems(nextTimeline);
        writeCache(CACHE_KEY_TIMELINE, nextTimeline);
      }
      if (bentoRes.data && bentoRes.data.length > 0) {
        const nextBento = bentoRes.data as HomeBentoTile[];
        setBentoTiles(nextBento);
        writeCache(CACHE_KEY_BENTO, nextBento);
      }
      if (filtersRes.data && filtersRes.data.length > 0) setFilterOptions(filtersRes.data as ProjectFilterOption[]);
      if (projectsRes.data && projectsRes.data.length > 0) setProjects(projectsRes.data as Project[]);
      if (achievementsRes.data && achievementsRes.data.length > 0) setAchievements(achievementsRes.data as Achievement[]);
      if (educationRes.data && educationRes.data.length > 0) setEducation(educationRes.data as EducationItem[]);
      if (hubRes.data && hubRes.data.length > 0) setHubResources(hubRes.data as HubResource[]);
      if (socialRes.data && socialRes.data.length > 0) setSocialLinks(socialRes.data as SocialLink[]);
      if (mediaRes.data && mediaRes.data.length > 0) setMediaAssets(mediaRes.data as MediaAsset[]);
    } catch (err) {
      console.error('CMS fetch fallback to defaults:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  // Apply dynamic font, accent color, and SEO title
  useEffect(() => {
    document.title = siteSettings.seo_title || 'VISHAL DANANJAYA';
    document.documentElement.style.setProperty(
      '--font-primary',
      `'${siteSettings.font_family || 'Inter'}', system-ui, -apple-system, sans-serif`
    );
    document.documentElement.style.setProperty('--accent-primary', siteSettings.primary_accent || '#A3D245');
  }, [siteSettings]);

  // Increment public view count once per session
  useEffect(() => {
    if (!supabase) return;
    const key = 'vd_portfolio_viewed';
    if (!sessionStorage.getItem(key)) {
      sessionStorage.setItem(key, '1');
      supabase.rpc('increment_site_views').then(() => {});
    }
  }, []);

  return (
    <CMSContext.Provider
      value={{
        loading,
        siteSettings,
        homeConfig,
        timelineItems,
        bentoTiles,
        filterOptions,
        projects,
        achievements,
        education,
        hubResources,
        socialLinks,
        mediaAssets,
        refresh,
        setLocalSiteSettings: setSiteSettings,
        setLocalHomeConfig: setHomeConfig,
      }}
    >
      {children}
    </CMSContext.Provider>
  );
};
