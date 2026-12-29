import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import { useToast } from '../../../context/ToastContext';
import { supabase } from '../../../lib/supabase';
import { DualImageInput } from '../../../components/common/DualImageInput';
import type { SiteSettings } from '../../../types/cms';

export const SettingsSection: React.FC = () => {
  const { siteSettings, refresh } = useCMS();
  const { showToast } = useToast();
  const [form, setForm] = useState<SiteSettings>(siteSettings);

  useEffect(() => {
    setForm(siteSettings);
  }, [siteSettings]);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) {
      showToast('Connect Supabase in .env to persist global settings.', 'info');
      return;
    }
    const { error } = await supabase
      .from('site_settings')
      .upsert({ ...form, id: 1, updated_at: new Date().toISOString() });
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast('Global settings saved!', 'success');
    }
  };

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-white">Header, Brand &amp; Typography</h2>
            <p className="text-xs text-[#A1A1AA]">Controls logo, colors, font, SEO &amp; navigation</p>
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
          >
            <Save className="w-3.5 h-3.5" /> Save Settings
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">Site Name</label>
            <input
              value={form.site_name}
              onChange={(e) => setForm({ ...form, site_name: e.target.value })}
              className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">Connect Button Label</label>
            <input
              value={form.connect_label}
              onChange={(e) => setForm({ ...form, connect_label: e.target.value })}
              className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">Font Family</label>
            <select
              value={form.font_family}
              onChange={(e) => setForm({ ...form, font_family: e.target.value })}
              className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            >
              <option value="Inter">Inter (Figma Default)</option>
              <option value="Plus Jakarta Sans">Plus Jakarta Sans</option>
              <option value="Space Grotesk">Space Grotesk</option>
            </select>
          </div>
          <div className="flex items-center gap-6 pt-4">
            <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              Primary Accent
              <input
                type="color"
                value={form.primary_accent}
                onChange={(e) => setForm({ ...form, primary_accent: e.target.value })}
                className="w-8 h-8 rounded bg-transparent cursor-pointer"
              />
            </label>
            <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              Logo Pill BG
              <input
                type="color"
                value={form.logo_bg_color}
                onChange={(e) => setForm({ ...form, logo_bg_color: e.target.value })}
                className="w-8 h-8 rounded bg-transparent cursor-pointer"
              />
            </label>
          </div>
        </div>

        <DualImageInput
          label="Custom Logo Mark (leave empty for VD badge)"
          value={form.logo_url}
          onChange={(url) => setForm({ ...form, logo_url: url })}
        />

        {/* Navigation Links Editor */}
        <div className="space-y-2 pt-2">
          <label className="block text-xs font-semibold text-white">Navigation Links</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {(form.nav_links || []).map((nav, idx) => (
              <div
                key={nav.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#262626] bg-[#141414] p-2.5"
              >
                <input
                  value={nav.label}
                  onChange={(e) => {
                    const next = [...form.nav_links];
                    next[idx] = { ...nav, label: e.target.value };
                    setForm({ ...form, nav_links: next });
                  }}
                  className="bg-transparent text-xs text-white font-medium w-28 focus:outline-none"
                />
                <label className="flex items-center gap-1.5 text-[11px] text-[#A1A1AA] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={nav.visible}
                    onChange={(e) => {
                      const next = [...form.nav_links];
                      next[idx] = { ...nav, visible: e.target.checked };
                      setForm({ ...form, nav_links: next });
                    }}
                    className="accent-[#A3D245]"
                  />
                  Show
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* SEO & Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">SEO Page Title</label>
            <input
              value={form.seo_title}
              onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
              className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <div>
            <label className="block text-xs text-[#A1A1AA] mb-1">Footer Text</label>
            <input
              value={form.footer_text}
              onChange={(e) => setForm({ ...form, footer_text: e.target.value })}
              className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs text-[#A1A1AA] mb-1">SEO Meta Description</label>
          <textarea
            rows={2}
            value={form.seo_description}
            onChange={(e) => setForm({ ...form, seo_description: e.target.value })}
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
        </div>
      </div>
    </form>
  );
};
