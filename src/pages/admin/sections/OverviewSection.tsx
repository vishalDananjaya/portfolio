import React from 'react';
import { Eye, FolderKanban, BookOpen, Mail, TrendingUp, ArrowUpRight } from 'lucide-react';
import { useCMS } from '../../../context/CMSContext';
import type { ContactMessage } from '../../../types/cms';

interface OverviewSectionProps {
  messages: ContactMessage[];
  onNavigate: (tab: string) => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({ messages, onNavigate }) => {
  const { siteSettings, projects, hubResources, achievements, socialLinks } = useCMS();
  const unreadCount = messages.filter((m) => !m.is_read).length;

  const kpis = [
    {
      label: 'Total Site Views',
      value: siteSettings.site_views.toLocaleString(),
      badge: '+12.4%',
      icon: Eye,
      tab: 'settings',
    },
    {
      label: 'Published Projects',
      value: projects.length.toString(),
      badge: `${projects.filter((p) => p.is_featured).length} featured`,
      icon: FolderKanban,
      tab: 'projects',
    },
    {
      label: 'Hub Resources',
      value: hubResources.length.toString(),
      badge: `${achievements.length} achievements`,
      icon: BookOpen,
      tab: 'hub',
    },
    {
      label: 'Unread Messages',
      value: unreadCount.toString(),
      badge: `${messages.length} total`,
      icon: Mail,
      tab: 'inbox',
    },
  ];

  // Visual activity bars matching Walbox dark SaaS aesthetic
  const activityData = [38, 52, 46, 70, 62, 85, 74, 92, 68, 88, 95, 100];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.label}
              type="button"
              onClick={() => onNavigate(kpi.tab)}
              className="text-left rounded-2xl border border-[#262626] bg-[#161616] p-5 hover:border-[#A3D245]/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#A1A1AA]">{kpi.label}</span>
                <Icon className="w-4 h-4 text-[#A1A1AA]" />
              </div>
              <div className="flex items-baseline gap-2.5 mt-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  {kpi.value}
                </span>
                <span className="px-2 py-0.5 rounded-md bg-[#A3D245]/15 text-[#A3D245] text-[11px] font-semibold">
                  {kpi.badge}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Activity Chart + Quick Status */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 rounded-2xl border border-[#262626] bg-[#161616] p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Portfolio Engagement Overview</h3>
              <p className="text-xs text-[#A1A1AA]">Monthly visitor &amp; project exploration trend</p>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A3D245]">
              <TrendingUp className="w-4 h-4" />
              Active
            </span>
          </div>

          <div className="h-44 flex items-end gap-2 sm:gap-3 pt-4">
            {activityData.map((val, idx) => (
              <div key={months[idx]} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <div
                  className="w-full rounded-t-md bg-[#262626] hover:bg-[#A3D245] transition-colors relative group"
                  style={{ height: `${val}%` }}
                >
                  <span className="opacity-0 group-hover:opacity-100 absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-[#A3D245]">
                    {val}
                  </span>
                </div>
                <span className="text-[10px] text-[#A1A1AA]">{months[idx]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-[#262626] bg-[#161616] p-6 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white">Quick Content Health</h3>
            <p className="text-xs text-[#A1A1AA] mt-0.5">Live sections synced with public site</p>
          </div>
          <div className="space-y-2.5">
            {[
              { name: 'Projects Catalog', count: `${projects.length} items`, tab: 'projects' },
              { name: 'Achievements & Talks', count: `${achievements.length} items`, tab: 'achievements' },
              { name: 'Learning Hub', count: `${hubResources.length} items`, tab: 'hub' },
              { name: 'Social Channels', count: `${socialLinks.length} links`, tab: 'social' },
            ].map((row) => (
              <button
                key={row.name}
                type="button"
                onClick={() => onNavigate(row.tab)}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#1A1A1A] border border-[#262626] hover:border-[#A3D245]/60 transition-colors"
              >
                <span className="text-xs font-medium text-white">{row.name}</span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#A3D245]">
                  {row.count}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Projects Table */}
      <div className="rounded-2xl border border-[#262626] bg-[#161616] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#262626] flex items-center justify-between">
          <h3 className="text-sm font-bold text-white">Recent Projects</h3>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="text-xs font-semibold text-[#A3D245] hover:underline"
          >
            Manage All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#141414] text-[#A1A1AA] border-b border-[#262626]">
              <tr>
                <th className="px-6 py-3 font-medium">Project</th>
                <th className="px-6 py-3 font-medium">Language</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Organization</th>
                <th className="px-6 py-3 font-medium">Metrics</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#262626]">
              {projects.slice(0, 5).map((p) => (
                <tr key={p.id} className="hover:bg-[#1A1A1A]/70">
                  <td className="px-6 py-3 font-semibold text-white">{p.title}</td>
                  <td className="px-6 py-3 text-[#A1A1AA]">{p.language}</td>
                  <td className="px-6 py-3 text-[#A1A1AA]">{p.project_type}</td>
                  <td className="px-6 py-3 text-[#A1A1AA]">{p.organization}</td>
                  <td className="px-6 py-3 text-[#A3D245] font-medium">
                    {p.metric_left} · {p.metric_right}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
