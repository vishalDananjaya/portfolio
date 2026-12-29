import React, { useState, useEffect } from 'react';
import { Save, Plus, Trash2, Loader2 } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import { useToast } from '../../../context/ToastContext';
import { supabase } from '../../../lib/supabase';
import { DualImageInput } from '../../../components/common/DualImageInput';
import type { HomeConfig, HomeTimelineItem, HomeBentoTile } from '../../../types/cms';

export const HomeManagerSection: React.FC = () => {
  const { homeConfig, timelineItems, bentoTiles, refresh } = useCMS();
  const { showToast } = useToast();

  const [config, setConfig] = useState<HomeConfig>(homeConfig);
  const [timeline, setTimeline] = useState<HomeTimelineItem[]>(timelineItems);
  const [tiles, setTiles] = useState<HomeBentoTile[]>(bentoTiles);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setConfig(homeConfig);
  }, [homeConfig]);

  useEffect(() => {
    setTimeline(timelineItems);
  }, [timelineItems]);

  useEffect(() => {
    setTiles(bentoTiles);
  }, [bentoTiles]);

  const saveHomeConfig = async () => {
    if (!supabase) {
      showToast('Connect Supabase in .env to persist changes.', 'info');
      return;
    }
    setSaving(true);
    try {
      const { error } = await supabase
        .from('home_config')
        .upsert({ ...config, id: 1, updated_at: new Date().toISOString() });
      if (error) throw error;
      await refresh();
      showToast('Home banner & showcase saved!', 'success');
    } catch (err: any) {
      showToast(err?.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const addTimelineItem = async () => {
    const newItem: Partial<HomeTimelineItem> = {
      title: 'New Timeline Milestone',
      subtitle: 'Short description',
      project_slug: '',
      external_url: '',
      is_active_default: false,
      sort_order: timeline.length + 1,
    };
    if (!supabase) {
      setTimeline([...timeline, { ...newItem, id: `tl-${Date.now()}` } as HomeTimelineItem]);
      return;
    }
    const { error } = await supabase.from('home_timeline_items').insert(newItem);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast('Timeline item added!', 'success');
    }
  };

  const saveTimelineItem = async (item: HomeTimelineItem) => {
    if (!supabase) return;
    const { error } = await supabase.from('home_timeline_items').upsert(item);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast('Timeline item updated!', 'success');
    }
  };

  const deleteTimelineItem = async (id: string) => {
    if (!supabase) {
      setTimeline(timeline.filter((t) => t.id !== id));
      return;
    }
    const { error } = await supabase.from('home_timeline_items').delete().eq('id', id);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast('Timeline item deleted.', 'success');
    }
  };

  const saveTile = async (tile: HomeBentoTile) => {
    if (!supabase) {
      showToast('Connect Supabase in .env to persist tile changes.', 'info');
      return;
    }
    const { error } = await supabase.from('home_bento_tiles').upsert(tile);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast(`Tile "${tile.title}" saved!`, 'success');
    }
  };

  return (
    <div className="space-y-8">
      {/* 1. Hero & Portrait */}
      <section className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Hero Banner &amp; Portrait</h2>
            <p className="text-xs text-[#A1A1AA]">Top row of Home page</p>
          </div>
          <button
            type="button"
            onClick={saveHomeConfig}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black hover:brightness-110 disabled:opacity-60"
          >
            {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            Save Home Layout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA] mb-1">Hero Title</label>
              <input
                type="text"
                value={config.hero_title}
                onChange={(e) => setConfig({ ...config, hero_title: e.target.value })}
                className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-sm text-white focus:border-[#A3D245] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA] mb-1">Paragraph 1 (Workshop / Data Highlight)</label>
              <textarea
                rows={3}
                value={config.hero_paragraph_1}
                onChange={(e) => setConfig({ ...config, hero_paragraph_1: e.target.value })}
                className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white focus:border-[#A3D245] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#A1A1AA] mb-1">Paragraph 2 (Vision)</label>
              <textarea
                rows={3}
                value={config.hero_paragraph_2}
                onChange={(e) => setConfig({ ...config, hero_paragraph_2: e.target.value })}
                className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white focus:border-[#A3D245] focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-4">
            <DualImageInput
              label="Hero Background Image"
              value={config.hero_bg_image}
              onChange={(url) => setConfig({ ...config, hero_bg_image: url })}
            />
            <DualImageInput
              label="Portrait Photo (Right Card)"
              value={config.portrait_image}
              onChange={(url) => setConfig({ ...config, portrait_image: url })}
            />
          </div>
        </div>
      </section>

      {/* 2. Interactive Lime Timeline */}
      <section className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Interactive Vertical Timeline (#A3D245 Card)</h2>
            <p className="text-xs text-[#A1A1AA]">Manage timeline nodes and linked project slugs</p>
          </div>
          <button
            type="button"
            onClick={addTimelineItem}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#1A1A1A] border border-[#262626] px-3.5 py-2 text-xs font-semibold text-[#A3D245] hover:border-[#A3D245]"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Node
          </button>
        </div>

        <div className="space-y-3">
          {timeline.map((item, idx) => (
            <div
              key={item.id}
              className="rounded-xl border border-[#262626] bg-[#141414] p-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-end"
            >
              <div className="md:col-span-3">
                <label className="block text-[11px] text-[#A1A1AA] mb-1">Title</label>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => {
                    const next = [...timeline];
                    next[idx] = { ...item, title: e.target.value };
                    setTimeline(next);
                  }}
                  className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <div className="md:col-span-4">
                <label className="block text-[11px] text-[#A1A1AA] mb-1">Subtitle</label>
                <input
                  type="text"
                  value={item.subtitle}
                  onChange={(e) => {
                    const next = [...timeline];
                    next[idx] = { ...item, subtitle: e.target.value };
                    setTimeline(next);
                  }}
                  className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-[11px] text-[#A1A1AA] mb-1">Project Slug</label>
                <input
                  type="text"
                  value={item.project_slug}
                  onChange={(e) => {
                    const next = [...timeline];
                    next[idx] = { ...item, project_slug: e.target.value };
                    setTimeline(next);
                  }}
                  placeholder="university-assist-chatbot"
                  className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
              </div>
              <div className="md:col-span-3 flex items-center justify-end gap-2">
                <label className="flex items-center gap-1.5 text-[11px] text-[#A1A1AA] cursor-pointer mr-2">
                  <input
                    type="checkbox"
                    checked={item.is_active_default}
                    onChange={(e) => {
                      const next = [...timeline];
                      next[idx] = { ...item, is_active_default: e.target.checked };
                      setTimeline(next);
                    }}
                    className="accent-[#A3D245]"
                  />
                  Default
                </label>
                <button
                  type="button"
                  onClick={() => saveTimelineItem(item)}
                  className="px-3 py-1.5 rounded-lg bg-[#A3D245] text-black text-xs font-bold"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => deleteTimelineItem(item.id)}
                  className="p-1.5 rounded-lg bg-[#1A1A1A] text-[#CF0F0F] hover:bg-[#CF0F0F]/15"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. 6-Tile Mini Bento Cluster */}
      <section className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-4">
        <div>
          <h2 className="text-base font-bold text-white">6-Tile Bento Mini-Grid</h2>
          <p className="text-xs text-[#A1A1AA]">Customize colors, labels, links, and visibility</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tiles.map((tile, idx) => (
            <div key={tile.id} className="rounded-xl border border-[#262626] bg-[#141414] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#A3D245]">Tile #{idx + 1}</span>
                <label className="flex items-center gap-1.5 text-xs text-[#A1A1AA] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tile.visible}
                    onChange={(e) => {
                      const next = [...tiles];
                      next[idx] = { ...tile, visible: e.target.checked };
                      setTiles(next);
                    }}
                    className="accent-[#A3D245]"
                  />
                  Visible
                </label>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  value={tile.label}
                  onChange={(e) => {
                    const next = [...tiles];
                    next[idx] = { ...tile, label: e.target.value };
                    setTiles(next);
                  }}
                  placeholder="Label"
                  className="rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={tile.title}
                  onChange={(e) => {
                    const next = [...tiles];
                    next[idx] = { ...tile, title: e.target.value };
                    setTiles(next);
                  }}
                  placeholder="Title"
                  className="rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={tile.subtitle}
                  onChange={(e) => {
                    const next = [...tiles];
                    next[idx] = { ...tile, subtitle: e.target.value };
                    setTiles(next);
                  }}
                  placeholder="Subtitle"
                  className="rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={tile.link_url}
                  onChange={(e) => {
                    const next = [...tiles];
                    next[idx] = { ...tile, link_url: e.target.value };
                    setTiles(next);
                  }}
                  placeholder="/projects"
                  className="rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-1.5 text-[11px] text-[#A1A1AA]">
                    BG
                    <input
                      type="color"
                      value={tile.bg_color}
                      onChange={(e) => {
                        const next = [...tiles];
                        next[idx] = { ...tile, bg_color: e.target.value };
                        setTiles(next);
                      }}
                      className="w-6 h-6 rounded bg-transparent cursor-pointer"
                    />
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] text-[#A1A1AA]">
                    Text
                    <input
                      type="color"
                      value={tile.text_color}
                      onChange={(e) => {
                        const next = [...tiles];
                        next[idx] = { ...tile, text_color: e.target.value };
                        setTiles(next);
                      }}
                      className="w-6 h-6 rounded bg-transparent cursor-pointer"
                    />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => saveTile(tile)}
                  className="px-3 py-1.5 rounded-lg bg-[#A3D245] text-black text-xs font-bold"
                >
                  Save Tile
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Row 3 & Row 4 Showcase */}
      <section className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Featured Showcase &amp; Bottom Banner</h2>
            <p className="text-xs text-[#A1A1AA]">Rows 3 &amp; 4 on Home Page</p>
          </div>
          <button
            type="button"
            onClick={saveHomeConfig}
            className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
          >
            <Save className="w-3.5 h-3.5" />
            Save Showcase
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-3 rounded-xl border border-[#262626] bg-[#141414] p-4">
            <p className="text-xs font-bold text-[#A3D245]">Left Featured Card (65%)</p>
            <input
              type="text"
              value={config.featured_left_badge}
              onChange={(e) => setConfig({ ...config, featured_left_badge: e.target.value })}
              placeholder="Badge"
              className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-3 py-1.5 text-xs text-white"
            />
            <input
              type="text"
              value={config.featured_left_title}
              onChange={(e) => setConfig({ ...config, featured_left_title: e.target.value })}
              placeholder="Title"
              className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-3 py-1.5 text-xs text-white"
            />
            <textarea
              rows={2}
              value={config.featured_left_subtitle}
              onChange={(e) => setConfig({ ...config, featured_left_subtitle: e.target.value })}
              className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-3 py-1.5 text-xs text-white"
            />
            <DualImageInput
              label="Left Card Image"
              value={config.featured_left_image}
              onChange={(url) => setConfig({ ...config, featured_left_image: url })}
            />
          </div>

          <div className="space-y-3 rounded-xl border border-[#262626] bg-[#141414] p-4">
            <p className="text-xs font-bold text-[#A3D245]">Right Spotlight Card (35%)</p>
            <input
              type="text"
              value={config.featured_right_badge}
              onChange={(e) => setConfig({ ...config, featured_right_badge: e.target.value })}
              placeholder="Badge"
              className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-3 py-1.5 text-xs text-white"
            />
            <input
              type="text"
              value={config.featured_right_title}
              onChange={(e) => setConfig({ ...config, featured_right_title: e.target.value })}
              placeholder="Title"
              className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-3 py-1.5 text-xs text-white"
            />
            <textarea
              rows={2}
              value={config.featured_right_subtitle}
              onChange={(e) => setConfig({ ...config, featured_right_subtitle: e.target.value })}
              className="w-full rounded-lg border border-[#262626] bg-[#0E0E0E] px-3 py-1.5 text-xs text-white"
            />
            <DualImageInput
              label="Right Card Image"
              value={config.featured_right_image}
              onChange={(url) => setConfig({ ...config, featured_right_image: url })}
            />
          </div>
        </div>
      </section>
    </div>
  );
};
