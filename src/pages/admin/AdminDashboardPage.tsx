import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Home,
  FolderKanban,
  Award,
  GraduationCap,
  BookOpen,
  Share2,
  Inbox,
  Settings,
  Image as ImageIcon,
  LogOut,
  ArrowLeft,
  Lock,
  Loader2,
  Menu,
  X,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useToast } from '../../context/ToastContext';
import { OverviewSection } from './sections/OverviewSection';
import { HomeManagerSection } from './sections/HomeManagerSection';
import { ProjectsManagerSection } from './sections/ProjectsManagerSection';
import {
  AchievementsManager,
  EducationManager,
  HubManager,
  SocialManager,
} from './sections/CollectionManagers';
import { InboxSection } from './sections/InboxSection';
import { SettingsSection } from './sections/SettingsSection';
import { MediaLibrarySection } from './sections/MediaLibrarySection';
import type { ContactMessage } from '../../types/cms';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'CORE' },
  { id: 'home', label: 'Home Page', icon: Home, group: 'CORE' },
  { id: 'projects', label: 'Projects', icon: FolderKanban, group: 'CORE' },
  { id: 'achievements', label: 'Achievements', icon: Award, group: 'CORE' },
  { id: 'education', label: 'Education', icon: GraduationCap, group: 'CORE' },
  { id: 'hub', label: 'Learning Hub', icon: BookOpen, group: 'CONTENT' },
  { id: 'social', label: 'Social Links', icon: Share2, group: 'CONTENT' },
  { id: 'inbox', label: 'Connect & Inbox', icon: Inbox, group: 'CONTENT' },
  { id: 'media', label: 'Media Library', icon: ImageIcon, group: 'SYSTEM' },
  { id: 'settings', label: 'Brand & Settings', icon: Settings, group: 'SYSTEM' },
];

export const AdminDashboardPage: React.FC = () => {
  const { showToast } = useToast();
  const [session, setSession] = useState<any>(null);
  const [demoMode, setDemoMode] = useState(false);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signingIn, setSigningIn] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenu, setMobileMenu] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);

  const fetchMessages = useCallback(async () => {
    if (!supabase) return;
    const { data } = await supabase
      .from('contact_messages')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setMessages(data as ContactMessage[]);
  }, []);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
      if (data.session) fetchMessages();
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (nextSession) fetchMessages();
    });

    return () => listener.subscription.unsubscribe();
  }, [fetchMessages]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase) return;
    setSigningIn(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setSigningIn(false);
    if (error) {
      showToast(error.message, 'error');
    } else {
      showToast('Welcome back to Portfolio CMS!', 'success');
    }
  };

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    setDemoMode(false);
    setSession(null);
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0E0E0E] flex items-center justify-center">
        <Loader2 className="w-6 h-6 text-[#A3D245] animate-spin" />
      </div>
    );
  }

  // Auth Gate
  if (!session && !demoMode) {
    return (
      <div className="min-h-screen bg-[#0E0E0E] flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-[#262626] bg-[#141414] p-7 space-y-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#A3D245] flex items-center justify-center text-black font-extrabold text-xs">
                VD
              </div>
              <div>
                <h1 className="text-base font-extrabold text-white">Portfolio Admin CMS</h1>
                <p className="text-xs text-[#A1A1AA]">Sign in to manage all content</p>
              </div>
            </div>
            <Lock className="w-5 h-5 text-[#A3D245]" />
          </div>

          {!isSupabaseConfigured ? (
            <div className="rounded-xl border border-[#D2BD45]/40 bg-[#D2BD45]/10 p-4 space-y-3">
              <p className="text-xs text-[#D2BD45] font-semibold">
                Supabase environment variables are not configured yet.
              </p>
              <p className="text-xs text-[#A1A1AA]">
                Add <code className="text-white">VITE_SUPABASE_URL</code> and{' '}
                <code className="text-white">VITE_SUPABASE_ANON_KEY</code> to{' '}
                <code className="text-white">.env</code> to enable live authentication, database writes, and image uploads.
              </p>
              <button
                type="button"
                onClick={() => setDemoMode(true)}
                className="w-full rounded-xl bg-[#A3D245] py-2.5 text-xs font-bold text-black hover:brightness-110"
              >
                Open Admin UI Preview
              </button>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">Admin Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@dananjaya.dev"
                  className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3.5 py-2.5 text-sm text-white focus:border-[#A3D245] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-[#A1A1AA] mb-1.5">Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-[#262626] bg-[#0E0E0E] px-3.5 py-2.5 text-sm text-white focus:border-[#A3D245] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={signingIn}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#A3D245] py-2.5 text-sm font-bold text-black hover:brightness-110 disabled:opacity-60"
              >
                {signingIn && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign In to Dashboard
              </button>
            </form>
          )}

          <Link
            to="/"
            className="flex items-center justify-center gap-1.5 text-xs text-[#A1A1AA] hover:text-white"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Public Portfolio
          </Link>
        </div>
      </div>
    );
  }

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-white flex">
      {/* Left Sidebar (Walbox-inspired dark matte SaaS) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#141414] border-r border-[#262626] flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileMenu ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-4 space-y-6 overflow-y-auto">
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-[#A3D245] flex items-center justify-center text-black font-extrabold text-[11px]">
                VD
              </div>
              <span className="text-sm font-extrabold tracking-tight text-white">
                Portfolio CMS
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenu(false)}
              className="lg:hidden text-[#A1A1AA]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {['CORE', 'CONTENT', 'SYSTEM'].map((group) => (
            <div key={group} className="space-y-1">
              <p className="px-3 text-[10px] font-bold tracking-widest text-[#A1A1AA]/60 uppercase">
                {group}
              </p>
              {NAV_ITEMS.filter((i) => i.group === group).map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenu(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                      active
                        ? 'bg-[#1A1A1A] text-white border border-[#262626]'
                        : 'text-[#A1A1AA] hover:text-white hover:bg-[#1A1A1A]/50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${active ? 'text-[#A3D245]' : ''}`} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-[#262626] space-y-2">
          <Link
            to="/"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#A1A1AA] hover:text-white hover:bg-[#1A1A1A]"
          >
            <ArrowLeft className="w-4 h-4" />
            View Live Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#CF0F0F] hover:bg-[#CF0F0F]/10"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Breadcrumb Bar */}
        <header className="h-14 border-b border-[#262626] bg-[#141414]/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenu(true)}
              className="lg:hidden p-1.5 rounded-lg bg-[#1A1A1A] text-white"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-[#A1A1AA]">Admin</span>
              <span className="text-[#A1A1AA]">/</span>
              <span className="font-semibold text-white">{currentNav.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {demoMode && (
              <span className="px-2.5 py-1 rounded-md bg-[#D2BD45]/15 text-[#D2BD45] text-[11px] font-semibold">
                Preview Mode (Read-Only)
              </span>
            )}
            <Link
              to="/"
              className="px-3 py-1.5 rounded-lg bg-[#A3D245] text-black text-xs font-bold hover:brightness-110"
            >
              Open Portfolio
            </Link>
          </div>
        </header>

        <div className="p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
          {activeTab === 'overview' && (
            <OverviewSection messages={messages} onNavigate={setActiveTab} />
          )}
          {activeTab === 'home' && <HomeManagerSection />}
          {activeTab === 'projects' && <ProjectsManagerSection />}
          {activeTab === 'achievements' && <AchievementsManager />}
          {activeTab === 'education' && <EducationManager />}
          {activeTab === 'hub' && <HubManager />}
          {activeTab === 'social' && <SocialManager />}
          {activeTab === 'inbox' && (
            <InboxSection messages={messages} onRefreshMessages={fetchMessages} />
          )}
          {activeTab === 'media' && <MediaLibrarySection />}
          {activeTab === 'settings' && <SettingsSection />}
        </div>
      </div>
    </div>
  );
};
