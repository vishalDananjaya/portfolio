import React, { useState } from 'react';
import { Plus, Trash2, Edit3, Save, X } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import { useToast } from '../../../context/ToastContext';
import { supabase } from '../../../lib/supabase';
import { DualImageInput } from '../../../components/common/DualImageInput';
import type { Achievement, EducationItem, HubResource, SocialLink } from '../../../types/cms';

/* ==================== ACHIEVEMENTS MANAGER ==================== */
export const AchievementsManager: React.FC = () => {
  const { achievements, refresh } = useCMS();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<Partial<Achievement> | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title || !supabase) return;
    const { error } = await supabase.from('achievements').upsert(editing);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      setEditing(null);
      showToast('Achievement saved!', 'success');
    }
  };

  const remove = async (id: string) => {
    if (!supabase) return;
    await supabase.from('achievements').delete().eq('id', id);
    await refresh();
    showToast('Achievement deleted.', 'success');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() =>
            setEditing({
              title: '',
              category: 'Workshop',
              issuer: '',
              date_label: '2026',
              description: '',
              image_url: '',
              verify_url: '',
              is_featured: false,
              sort_order: achievements.length + 1,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
        >
          <Plus className="w-4 h-4" /> New Achievement
        </button>
      </div>

      {editing && (
        <form onSubmit={save} className="rounded-2xl border border-[#A3D245]/50 bg-[#161616] p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white">Achievement Details</h3>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="w-4 h-4 text-[#A1A1AA]" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              required
              value={editing.title || ''}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Title *"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.category || ''}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              placeholder="Category (Workshop, Award, Certificate)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.issuer || ''}
              onChange={(e) => setEditing({ ...editing, issuer: e.target.value })}
              placeholder="Issuer"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.date_label || ''}
              onChange={(e) => setEditing({ ...editing, date_label: e.target.value })}
              placeholder="Date (e.g. 2026.12.24)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <textarea
            rows={3}
            value={editing.description || ''}
            onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            placeholder="Description"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <input
            type="url"
            value={editing.verify_url || ''}
            onChange={(e) => setEditing({ ...editing, verify_url: e.target.value })}
            placeholder="Verification URL"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <DualImageInput
            label="Certificate / Event Image"
            value={editing.image_url || ''}
            onChange={(url) => setEditing({ ...editing, image_url: url })}
          />
          <div className="flex justify-between items-center">
            <label className="flex items-center gap-2 text-xs text-[#A1A1AA]">
              <input
                type="checkbox"
                checked={Boolean(editing.is_featured)}
                onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                className="accent-[#A3D245]"
              />
              Featured Highlight
            </label>
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black">
              <Save className="w-3.5 h-3.5" /> Save
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2.5">
        {achievements.map((a) => (
          <div key={a.id} className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#161616] p-4">
            <div>
              <p className="text-sm font-bold text-white">{a.title}</p>
              <p className="text-xs text-[#A1A1AA]">
                {a.category} · {a.issuer} · {a.date_label}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setEditing(a)} className="p-2 rounded-lg bg-[#1A1A1A] text-white hover:text-[#A3D245]">
                <Edit3 className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => remove(a.id)} className="p-2 rounded-lg bg-[#1A1A1A] text-[#CF0F0F]">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== EDUCATION MANAGER ==================== */
export const EducationManager: React.FC = () => {
  const { education, refresh } = useCMS();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<Partial<EducationItem> | null>(null);
  const [modulesInput, setModulesInput] = useState('');

  const openEdit = (item: EducationItem) => {
    setEditing(item);
    setModulesInput((item.modules || []).join(', '));
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.institution || !editing?.degree || !supabase) return;
    const { error } = await supabase.from('education').upsert({
      ...editing,
      modules: modulesInput.split(',').map((s) => s.trim()).filter(Boolean),
    });
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      setEditing(null);
      showToast('Education saved!', 'success');
    }
  };

  const remove = async (id: string) => {
    if (!supabase) return;
    await supabase.from('education').delete().eq('id', id);
    await refresh();
    showToast('Education deleted.', 'success');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setEditing({
              institution: '',
              degree: '',
              field_of_study: '',
              period: '',
              location: '',
              description: '',
              modules: [],
              logo_url: '',
              certificate_url: '',
              is_active_default: false,
              sort_order: education.length + 1,
            });
            setModulesInput('');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
        >
          <Plus className="w-4 h-4" /> New Education
        </button>
      </div>

      {editing && (
        <form onSubmit={save} className="rounded-2xl border border-[#A3D245]/50 bg-[#161616] p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white">Education Details</h3>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="w-4 h-4 text-[#A1A1AA]" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              required
              value={editing.institution || ''}
              onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
              placeholder="Institution *"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              required
              value={editing.degree || ''}
              onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
              placeholder="Degree / Program *"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.period || ''}
              onChange={(e) => setEditing({ ...editing, period: e.target.value })}
              placeholder="Period (e.g. 2023 — Present)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.location || ''}
              onChange={(e) => setEditing({ ...editing, location: e.target.value })}
              placeholder="Location"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <input
            value={modulesInput}
            onChange={(e) => setModulesInput(e.target.value)}
            placeholder="Key modules (comma separated)"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <textarea
            rows={2}
            value={editing.description || ''}
            onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            placeholder="Description"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <DualImageInput
            label="Institution Logo / Badge"
            value={editing.logo_url || ''}
            onChange={(url) => setEditing({ ...editing, logo_url: url })}
          />
          <div className="flex justify-end">
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black">
              <Save className="w-3.5 h-3.5" /> Save
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2.5">
        {education.map((e) => (
          <div key={e.id} className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#161616] p-4">
            <div>
              <p className="text-sm font-bold text-white">{e.degree}</p>
              <p className="text-xs text-[#A1A1AA]">
                {e.institution} · {e.period}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => openEdit(e)} className="p-2 rounded-lg bg-[#1A1A1A] text-white hover:text-[#A3D245]">
                <Edit3 className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => remove(e.id)} className="p-2 rounded-lg bg-[#1A1A1A] text-[#CF0F0F]">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== HUB MANAGER ==================== */
export const HubManager: React.FC = () => {
  const { hubResources, refresh } = useCMS();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<Partial<HubResource> | null>(null);
  const [tagsInput, setTagsInput] = useState('');

  const openEdit = (item: HubResource) => {
    setEditing({
      ...item,
      attachments: item.attachments || [],
      articles: item.articles || [],
    });
    setTagsInput((item.tags || []).join(', '));
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.title || !supabase) return;
    const { error } = await supabase.from('hub_resources').upsert({
      ...editing,
      tags: tagsInput.split(',').map((s) => s.trim()).filter(Boolean),
      attachments: (editing.attachments || []).filter((f) => f.label && f.url),
      articles: (editing.articles || []).filter((a) => a.title),
    });
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      setEditing(null);
      showToast('Hub resource saved!', 'success');
    }
  };

  const remove = async (id: string) => {
    if (!supabase) return;
    await supabase.from('hub_resources').delete().eq('id', id);
    await refresh();
    showToast('Resource deleted.', 'success');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            setEditing({
              title: '',
              resource_type: 'Article',
              summary: '',
              content: '',
              tags: [],
              cover_image: '',
              download_url: '',
              external_url: '',
              attachments: [],
              articles: [],
              read_time: '5 min read',
            });
            setTagsInput('');
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
        >
          <Plus className="w-4 h-4" /> New Hub Resource
        </button>
      </div>

      {editing && (
        <form onSubmit={save} className="rounded-2xl border border-[#A3D245]/50 bg-[#161616] p-5 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white">Hub Box Details</h3>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="w-4 h-4 text-[#A1A1AA]" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              required
              value={editing.title || ''}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Title *"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.resource_type || ''}
              onChange={(e) => setEditing({ ...editing, resource_type: e.target.value })}
              placeholder="Type (Article, Dataset, Study Note)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.read_time || ''}
              onChange={(e) => setEditing({ ...editing, read_time: e.target.value })}
              placeholder="Read time / Size"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <input
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            placeholder="Tags (comma separated)"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />

          <DualImageInput
            label="Box Cover Image Preview"
            value={editing.cover_image || ''}
            onChange={(url) => setEditing({ ...editing, cover_image: url })}
          />

          <textarea
            rows={2}
            value={editing.summary || ''}
            onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
            placeholder="Short summary (shown on card)"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <textarea
            rows={3}
            value={editing.content || ''}
            onChange={(e) => setEditing({ ...editing, content: e.target.value })}
            placeholder="Main details / overview text"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />

          {/* Multiple Download Files */}
          <div className="rounded-xl border border-[#262626] bg-[#141414] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#A3D245]">Downloadable Files ({(editing.attachments || []).length})</span>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    attachments: [...(editing.attachments || []), { label: '', url: '', file_type: '' }],
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A1A1A] text-[11px] font-semibold text-[#A3D245] border border-[#262626]"
              >
                <Plus className="w-3 h-3" /> Add File
              </button>
            </div>
            {(editing.attachments || []).map((file, idx) => (
              <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  value={file.label}
                  onChange={(e) => {
                    const next = [...(editing.attachments || [])];
                    next[idx] = { ...file, label: e.target.value };
                    setEditing({ ...editing, attachments: next });
                  }}
                  placeholder="File label (e.g. Slides PDF)"
                  className="sm:col-span-4 rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  value={file.file_type || ''}
                  onChange={(e) => {
                    const next = [...(editing.attachments || [])];
                    next[idx] = { ...file, file_type: e.target.value };
                    setEditing({ ...editing, attachments: next });
                  }}
                  placeholder="Type/Size (e.g. PDF · 2 MB)"
                  className="sm:col-span-3 rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="url"
                  value={file.url}
                  onChange={(e) => {
                    const next = [...(editing.attachments || [])];
                    next[idx] = { ...file, url: e.target.value };
                    setEditing({ ...editing, attachments: next });
                  }}
                  placeholder="Download URL"
                  className="sm:col-span-4 rounded-lg border border-[#262626] bg-[#0E0E0E] px-2.5 py-1.5 text-xs text-white"
                />
                <button
                  type="button"
                  onClick={() => {
                    const next = (editing.attachments || []).filter((_, i) => i !== idx);
                    setEditing({ ...editing, attachments: next });
                  }}
                  className="sm:col-span-1 p-1.5 rounded-lg bg-[#1A1A1A] text-[#CF0F0F] justify-self-end"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>

          {/* Multiple Articles */}
          <div className="rounded-xl border border-[#262626] bg-[#141414] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#A3D245]">Articles Inside This Box ({(editing.articles || []).length})</span>
              <button
                type="button"
                onClick={() =>
                  setEditing({
                    ...editing,
                    articles: [...(editing.articles || []), { title: '', read_time: '3 min read', content: '' }],
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1A1A1A] text-[11px] font-semibold text-[#A3D245] border border-[#262626]"
              >
                <Plus className="w-3 h-3" /> Add Article
              </button>
            </div>
            {(editing.articles || []).map((art, idx) => (
              <div key={idx} className="rounded-lg border border-[#262626] bg-[#0E0E0E] p-3 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    value={art.title}
                    onChange={(e) => {
                      const next = [...(editing.articles || [])];
                      next[idx] = { ...art, title: e.target.value };
                      setEditing({ ...editing, articles: next });
                    }}
                    placeholder="Article title"
                    className="flex-1 rounded-lg border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-xs text-white"
                  />
                  <input
                    value={art.read_time || ''}
                    onChange={(e) => {
                      const next = [...(editing.articles || [])];
                      next[idx] = { ...art, read_time: e.target.value };
                      setEditing({ ...editing, articles: next });
                    }}
                    placeholder="3 min read"
                    className="w-28 rounded-lg border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-xs text-white"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const next = (editing.articles || []).filter((_, i) => i !== idx);
                      setEditing({ ...editing, articles: next });
                    }}
                    className="p-1.5 rounded-lg bg-[#1A1A1A] text-[#CF0F0F]"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={art.content}
                  onChange={(e) => {
                    const next = [...(editing.articles || [])];
                    next[idx] = { ...art, content: e.target.value };
                    setEditing({ ...editing, articles: next });
                  }}
                  placeholder="Article body content..."
                  className="w-full rounded-lg border border-[#262626] bg-[#141414] px-2.5 py-1.5 text-xs text-white"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              type="url"
              value={editing.download_url || ''}
              onChange={(e) => setEditing({ ...editing, download_url: e.target.value })}
              placeholder="Legacy Single Download URL (optional)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="url"
              value={editing.external_url || ''}
              onChange={(e) => setEditing({ ...editing, external_url: e.target.value })}
              placeholder="External URL (optional)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>
          <div className="flex justify-end">
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black">
              <Save className="w-3.5 h-3.5" /> Save Hub Box
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2.5">
        {hubResources.map((h) => (
          <div key={h.id} className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#161616] p-4">
            <div>
              <p className="text-sm font-bold text-white">{h.title}</p>
              <p className="text-xs text-[#A1A1AA]">
                {h.resource_type} · {h.read_time} · {(h.attachments || []).length} files · {(h.articles || []).length} articles
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => openEdit(h)} className="p-2 rounded-lg bg-[#1A1A1A] text-white hover:text-[#A3D245]">
                <Edit3 className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => remove(h.id)} className="p-2 rounded-lg bg-[#1A1A1A] text-[#CF0F0F]">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ==================== SOCIAL MANAGER ==================== */
export const SocialManager: React.FC = () => {
  const { socialLinks, refresh } = useCMS();
  const { showToast } = useToast();
  const [editing, setEditing] = useState<Partial<SocialLink> | null>(null);

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing?.platform || !editing?.url || !supabase) return;
    const { error } = await supabase.from('social_links').upsert(editing);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      setEditing(null);
      showToast('Social link saved!', 'success');
    }
  };

  const remove = async (id: string) => {
    if (!supabase) return;
    await supabase.from('social_links').delete().eq('id', id);
    await refresh();
    showToast('Social link deleted.', 'success');
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() =>
            setEditing({
              platform: '',
              handle: '',
              url: '',
              followers_count: '',
              description: '',
              featured_post_title: '',
              featured_post_url: '',
              accent_color: '#A3D245',
              sort_order: socialLinks.length + 1,
            })
          }
          className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
        >
          <Plus className="w-4 h-4" /> Add Social Channel
        </button>
      </div>

      {editing && (
        <form onSubmit={save} className="rounded-2xl border border-[#A3D245]/50 bg-[#161616] p-5 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-white">Social Channel</h3>
            <button type="button" onClick={() => setEditing(null)}>
              <X className="w-4 h-4 text-[#A1A1AA]" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              required
              value={editing.platform || ''}
              onChange={(e) => setEditing({ ...editing, platform: e.target.value })}
              placeholder="Platform (GitHub, LinkedIn...)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.handle || ''}
              onChange={(e) => setEditing({ ...editing, handle: e.target.value })}
              placeholder="Handle (@username)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              required
              type="url"
              value={editing.url || ''}
              onChange={(e) => setEditing({ ...editing, url: e.target.value })}
              placeholder="Profile URL *"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.followers_count || ''}
              onChange={(e) => setEditing({ ...editing, followers_count: e.target.value })}
              placeholder="Followers / Stat Badge"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              value={editing.featured_post_title || ''}
              onChange={(e) => setEditing({ ...editing, featured_post_title: e.target.value })}
              placeholder="Featured Post Title"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#A1A1AA]">Badge Color</span>
              <input
                type="color"
                value={editing.accent_color || '#A3D245'}
                onChange={(e) => setEditing({ ...editing, accent_color: e.target.value })}
                className="w-8 h-8 rounded bg-transparent cursor-pointer"
              />
            </div>
          </div>
          <textarea
            rows={2}
            value={editing.description || ''}
            onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            placeholder="Channel description"
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <div className="flex justify-end">
            <button type="submit" className="inline-flex items-center gap-1.5 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black">
              <Save className="w-3.5 h-3.5" /> Save
            </button>
          </div>
        </form>
      )}

      <div className="space-y-2.5">
        {socialLinks.map((s) => (
          <div key={s.id} className="flex items-center justify-between rounded-xl border border-[#262626] bg-[#161616] p-4">
            <div>
              <p className="text-sm font-bold text-white">{s.platform}</p>
              <p className="text-xs text-[#A1A1AA]">
                {s.handle} · {s.followers_count}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => setEditing(s)} className="p-2 rounded-lg bg-[#1A1A1A] text-white hover:text-[#A3D245]">
                <Edit3 className="w-4 h-4" />
              </button>
              <button type="button" onClick={() => remove(s.id)} className="p-2 rounded-lg bg-[#1A1A1A] text-[#CF0F0F]">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
