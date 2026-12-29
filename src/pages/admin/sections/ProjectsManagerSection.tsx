import React, { useState } from 'react';
import { Plus, Trash2, Edit3, ArrowUp, ArrowDown, Save, X, Search } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import { useToast } from '../../../context/ToastContext';
import { supabase } from '../../../lib/supabase';
import { DualImageInput } from '../../../components/common/DualImageInput';
import type { Project } from '../../../types/cms';

const emptyProject = (order: number): Partial<Project> => ({
  slug: `project-${Date.now()}`,
  title: '',
  subtitle: '',
  tag_label: 'Featured Build',
  description: '',
  cover_image: '',
  gallery_images: [],
  language: 'TypeScript',
  project_type: 'Web App',
  organization: 'Personal',
  metric_left: '05 Doc',
  metric_right: '1270 Notes',
  tech_stack: [],
  github_url: '',
  live_url: '',
  docs_url: '',
  is_featured: false,
  sort_order: order,
});

export const ProjectsManagerSection: React.FC = () => {
  const { projects, filterOptions, refresh } = useCMS();
  const { showToast } = useToast();
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [techInput, setTechInput] = useState('');
  const [newFilterGroup, setNewFilterGroup] = useState<'language' | 'type' | 'organization'>('language');
  const [newFilterLabel, setNewFilterLabel] = useState('');

  const filtered = projects.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.language.toLowerCase().includes(search.toLowerCase())
  );

  const openEdit = (p: Project) => {
    setEditing({ ...p });
    setTechInput((p.tech_stack || []).join(', '));
  };

  const openNew = () => {
    setEditing(emptyProject(projects.length + 1));
    setTechInput('');
  };

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing || !editing.title) return;
    if (!supabase) {
      showToast('Connect Supabase in .env to save projects.', 'info');
      return;
    }

    const payload = {
      ...editing,
      slug:
        editing.slug ||
        editing.title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, ''),
      tech_stack: techInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const { error } = await supabase.from('projects').upsert(payload);
    if (error) {
      showToast(error.message, 'error');
    } else {
      await refresh();
      setEditing(null);
      showToast('Project saved!', 'success');
    }
  };

  const deleteProject = async (id: string) => {
    if (!supabase) return;
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) showToast(error.message, 'error');
    else {
      await refresh();
      showToast('Project deleted.', 'success');
    }
  };

  const moveOrder = async (index: number, dir: -1 | 1) => {
    if (!supabase) return;
    const target = index + dir;
    if (target < 0 || target >= projects.length) return;
    const a = projects[index];
    const b = projects[target];
    await Promise.all([
      supabase.from('projects').update({ sort_order: b.sort_order }).eq('id', a.id),
      supabase.from('projects').update({ sort_order: a.sort_order }).eq('id', b.id),
    ]);
    await refresh();
  };

  const addFilterOption = async () => {
    if (!newFilterLabel.trim() || !supabase) return;
    const { error } = await supabase.from('project_filter_options').insert({
      filter_group: newFilterGroup,
      label: newFilterLabel.trim(),
      sort_order: filterOptions.length + 1,
    });
    if (error) showToast(error.message, 'error');
    else {
      setNewFilterLabel('');
      await refresh();
      showToast('Filter option added!', 'success');
    }
  };

  const deleteFilterOption = async (id: string) => {
    if (!supabase) return;
    await supabase.from('project_filter_options').delete().eq('id', id);
    await refresh();
  };

  return (
    <div className="space-y-6">
      {/* Top Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-[#A1A1AA] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full rounded-xl border border-[#262626] bg-[#161616] pl-9 pr-3 py-2 text-xs text-white focus:border-[#A3D245] focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black hover:brightness-110"
        >
          <Plus className="w-4 h-4" />
          New Project
        </button>
      </div>

      {/* Editor Modal / Card */}
      {editing && (
        <form
          onSubmit={saveProject}
          className="rounded-2xl border border-[#A3D245]/50 bg-[#161616] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">
              {editing.id ? 'Edit Project' : 'Create Project'}
            </h3>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="p-1.5 rounded-lg text-[#A1A1AA] hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              required
              value={editing.title || ''}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              placeholder="Project Title *"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.slug || ''}
              onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              placeholder="URL Slug (e.g. my-project)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.subtitle || ''}
              onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
              placeholder="Short Subtitle"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.tag_label || ''}
              onChange={(e) => setEditing({ ...editing, tag_label: e.target.value })}
              placeholder="Top-Right Tag Label"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.metric_left || ''}
              onChange={(e) => setEditing({ ...editing, metric_left: e.target.value })}
              placeholder="Bottom Left (e.g. 05 Doc)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.metric_right || ''}
              onChange={(e) => setEditing({ ...editing, metric_right: e.target.value })}
              placeholder="Bottom Right (e.g. 1270 Notes)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.language || ''}
              onChange={(e) => setEditing({ ...editing, language: e.target.value })}
              placeholder="Language (Python, TypeScript...)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.project_type || ''}
              onChange={(e) => setEditing({ ...editing, project_type: e.target.value })}
              placeholder="Type (Web App, AI/ML...)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={editing.organization || ''}
              onChange={(e) => setEditing({ ...editing, organization: e.target.value })}
              placeholder="Organization (Personal, University...)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>

          <textarea
            rows={3}
            value={editing.description || ''}
            onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            placeholder="Full project description..."
            className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              placeholder="Tech stack (comma separated)"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="url"
              value={editing.github_url || ''}
              onChange={(e) => setEditing({ ...editing, github_url: e.target.value })}
              placeholder="GitHub URL"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
            <input
              type="url"
              value={editing.live_url || ''}
              onChange={(e) => setEditing({ ...editing, live_url: e.target.value })}
              placeholder="Live Demo URL"
              className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
            />
          </div>

          <DualImageInput
            label="Project Cover Banner Image"
            value={editing.cover_image || ''}
            onChange={(url) => setEditing({ ...editing, cover_image: url })}
          />

          <div className="flex items-center justify-between pt-2">
            <label className="flex items-center gap-2 text-xs text-[#A1A1AA] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editing.is_featured)}
                onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })}
                className="accent-[#A3D245]"
              />
              Featured Project
            </label>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-[#A3D245] px-5 py-2 text-xs font-bold text-black"
            >
              <Save className="w-3.5 h-3.5" />
              Save Project
            </button>
          </div>
        </form>
      )}

      {/* Projects Table */}
      <div className="rounded-2xl border border-[#262626] bg-[#161616] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#141414] text-[#A1A1AA] border-b border-[#262626]">
              <tr>
                <th className="px-4 py-3">Order</th>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Filters</th>
                <th className="px-4 py-3">Counters</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {filtered.map((p, idx) => (
                <tr key={p.id} className="hover:bg-[#1A1A1A]/70">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => moveOrder(idx, -1)}
                        className="p-1 rounded hover:bg-[#262626] text-[#A1A1AA]"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveOrder(idx, 1)}
                        className="p-1 rounded hover:bg-[#262626] text-[#A1A1AA]"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-white">{p.title}</p>
                    <p className="text-[11px] text-[#A1A1AA]">{p.subtitle}</p>
                  </td>
                  <td className="px-4 py-3 text-[#A1A1AA]">
                    {p.language} · {p.project_type} · {p.organization}
                  </td>
                  <td className="px-4 py-3 text-[#A3D245]">
                    {p.metric_left} / {p.metric_right}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        className="p-1.5 rounded-lg bg-[#1A1A1A] text-white hover:text-[#A3D245]"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteProject(p.id)}
                        className="p-1.5 rounded-lg bg-[#1A1A1A] text-[#CF0F0F] hover:bg-[#CF0F0F]/15"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Filter Options Manager */}
      <div className="rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-4">
        <h3 className="text-sm font-bold text-white">Dropdown Filter Options Manager</h3>
        <div className="flex flex-wrap gap-2">
          <select
            value={newFilterGroup}
            onChange={(e) => setNewFilterGroup(e.target.value as any)}
            className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          >
            <option value="language">Language</option>
            <option value="type">Type</option>
            <option value="organization">Organization</option>
          </select>
          <input
            type="text"
            value={newFilterLabel}
            onChange={(e) => setNewFilterLabel(e.target.value)}
            placeholder="New option label (e.g. Rust)"
            className="rounded-xl border border-[#262626] bg-[#0E0E0E] px-3 py-2 text-xs text-white"
          />
          <button
            type="button"
            onClick={addFilterOption}
            className="rounded-xl bg-[#A3D245] px-4 py-2 text-xs font-bold text-black"
          >
            Add Option
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterOptions.map((opt) => (
            <span
              key={opt.id}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#1A1A1A] border border-[#262626] text-xs text-white"
            >
              <span className="text-[10px] uppercase text-[#A3D245] font-bold">
                {opt.filter_group}
              </span>
              {opt.label}
              <button
                type="button"
                onClick={() => deleteFilterOption(opt.id)}
                className="text-[#A1A1AA] hover:text-[#CF0F0F]"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
