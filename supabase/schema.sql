-- ============================================================================
-- VISHAL DANANJAYA PORTFOLIO + CMS — SUPABASE SCHEMA
-- Run this entire script in Supabase Dashboard -> SQL Editor
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. SITE SETTINGS (Singleton)
create table if not exists public.site_settings (
  id integer primary key default 1,
  site_name text not null default 'VISHAL DANANJAYA',
  logo_url text default '',
  logo_bg_color text not null default '#A3D245',
  primary_accent text not null default '#A3D245',
  font_family text not null default 'Inter',
  nav_links jsonb not null default '[
    {"id":"home","label":"Home","path":"/","visible":true},
    {"id":"projects","label":"Projects","path":"/projects","visible":true},
    {"id":"achievement","label":"Achievement","path":"/achievement","visible":true},
    {"id":"education","label":"Education","path":"/education","visible":true},
    {"id":"hub","label":"Hub","path":"/hub","visible":true},
    {"id":"social","label":"Social","path":"/social","visible":true}
  ]'::jsonb,
  connect_label text not null default 'Connect',
  seo_title text not null default 'VISHAL DANANJAYA — AI, Data & Software Portfolio',
  seo_description text not null default 'Teaching and spreading awareness about DATA, AI model training, and human-AI synergy.',
  og_image text default '',
  footer_text text not null default '© 2026 Vishal Dananjaya. Built for AI & Human Synergy.',
  availability_status text not null default 'Open to AI, Data & Full-Stack Collaborations',
  availability_active boolean not null default true,
  contact_email text not null default 'vishal@dananjaya.dev',
  whatsapp_url text default 'https://wa.me/',
  cv_url text default '',
  site_views integer not null default 1420,
  updated_at timestamptz not null default now()
);

-- 2. HOME PAGE CONFIG (Singleton)
create table if not exists public.home_config (
  id integer primary key default 1,
  hero_title text not null default 'VISHAL DANANJAYA',
  hero_paragraph_1 text not null default 'In 2026.12.24 I got an opportunity to teach and make aware students about ''DATA'' and ''HOW TO TRAIN'' them for future use such as AI training, model training, and machine learning.',
  hero_paragraph_2 text not null default 'A person who envisions and dreams about Artificial Intelligence and human synergy in the real world — learning and spreading knowledge to make the world a better place for everyone.',
  hero_bg_image text not null default 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80',
  portrait_image text not null default 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80',
  portrait_alt text not null default 'Vishal Dananjaya Portrait',
  featured_left_badge text not null default 'FEATURED PROJECT',
  featured_left_title text not null default 'University Assist Chatbot & RAG Knowledge Engine',
  featured_left_subtitle text not null default 'An intelligent campus assistant trained on academic handbooks, lecture schedules, and student FAQs using modern LLM pipelines.',
  featured_left_image text not null default 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=80',
  featured_left_link text not null default '/projects/university-assist-chatbot',
  featured_right_badge text not null default 'WORKSHOP SPOTLIGHT · 2026.12.24',
  featured_right_title text not null default 'Data Literacy & AI Model Training Awareness Session',
  featured_right_subtitle text not null default 'Empowering students to understand structured datasets, feature engineering, and ethical AI training workflows.',
  featured_right_image text not null default 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
  featured_right_link text not null default '/achievement',
  bottom_banner_badge text not null default 'HUMAN × AI SYNERGY',
  bottom_banner_title text not null default 'Let''s build something impactful together.',
  bottom_banner_subtitle text not null default 'Explore open-source AI/ML datasets, study notes, full-stack templates, or reach out for workshops and software engineering.',
  bottom_banner_cta text not null default 'Start a Conversation',
  bottom_banner_link text not null default '/connect',
  bottom_banner_image text default '',
  updated_at timestamptz not null default now()
);

-- 3. HOME VERTICAL TIMELINE ITEMS
create table if not exists public.home_timeline_items (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  subtitle text default '',
  project_slug text default '',
  external_url text default '',
  is_active_default boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 4. HOME MINI BENTO TILES (6-tile asymmetric cluster)
create table if not exists public.home_bento_tiles (
  id uuid primary key default gen_random_uuid(),
  slot_index integer not null default 1,
  label text default '',
  title text not null,
  subtitle text default '',
  bg_color text not null default '#D9D9D9',
  text_color text not null default '#000000',
  image_url text default '',
  link_url text default '',
  col_span integer not null default 1,
  visible boolean not null default true,
  sort_order integer not null default 0
);

-- 5. PROJECT FILTER OPTIONS
create table if not exists public.project_filter_options (
  id uuid primary key default gen_random_uuid(),
  filter_group text not null check (filter_group in ('language', 'type', 'organization')),
  label text not null,
  sort_order integer not null default 0
);

-- 6. PROJECTS
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  subtitle text default '',
  tag_label text default 'Featured Build',
  description text default '',
  cover_image text default '',
  gallery_images jsonb not null default '[]'::jsonb,
  language text not null default 'TypeScript',
  project_type text not null default 'Web App',
  organization text not null default 'Personal',
  metric_left text not null default '05 Doc',
  metric_right text not null default '1270 Notes',
  tech_stack jsonb not null default '[]'::jsonb,
  github_url text default '',
  live_url text default '',
  docs_url text default '',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 7. ACHIEVEMENTS
create table if not exists public.achievements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null default 'Workshop',
  issuer text default '',
  date_label text default '',
  description text default '',
  image_url text default '',
  verify_url text default '',
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 8. EDUCATION
create table if not exists public.education (
  id uuid primary key default gen_random_uuid(),
  institution text not null,
  degree text not null,
  field_of_study text default '',
  period text not null,
  location text default '',
  description text default '',
  modules jsonb not null default '[]'::jsonb,
  logo_url text default '',
  certificate_url text default '',
  is_active_default boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- 9. HUB RESOURCES
create table if not exists public.hub_resources (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  resource_type text not null default 'Article',
  summary text default '',
  content text default '',
  tags jsonb not null default '[]'::jsonb,
  cover_image text default '',
  download_url text default '',
  external_url text default '',
  attachments jsonb not null default '[]'::jsonb,
  articles jsonb not null default '[]'::jsonb,
  read_time text not null default '5 min read',
  created_at timestamptz not null default now()
);

-- 10. SOCIAL LINKS
create table if not exists public.social_links (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  handle text default '',
  url text not null,
  followers_count text default '',
  description text default '',
  featured_post_title text default '',
  featured_post_url text default '',
  accent_color text not null default '#A3D245',
  sort_order integer not null default 0
);

-- 11. CONTACT MESSAGES (Connect Inbox)
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  subject text default '',
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- 12. MEDIA LIBRARY
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  url text not null,
  storage_path text default '',
  source_type text not null default 'upload' check (source_type in ('upload', 'external')),
  size_bytes integer default 0,
  created_at timestamptz not null default now()
);

-- ============================================================================
-- HELPER RPC: Increment public site views safely
-- ============================================================================
create or replace function public.increment_site_views()
returns void
language plpgsql
security definer
as $$
begin
  update public.site_settings set site_views = site_views + 1 where id = 1;
end;
$$;

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Public can READ all portfolio content and INSERT contact_messages.
-- Only authenticated Admin users can INSERT/UPDATE/DELETE CMS content.
-- ============================================================================
alter table public.site_settings enable row level security;
alter table public.home_config enable row level security;
alter table public.home_timeline_items enable row level security;
alter table public.home_bento_tiles enable row level security;
alter table public.project_filter_options enable row level security;
alter table public.projects enable row level security;
alter table public.achievements enable row level security;
alter table public.education enable row level security;
alter table public.hub_resources enable row level security;
alter table public.social_links enable row level security;
alter table public.contact_messages enable row level security;
alter table public.media_assets enable row level security;

-- Public Read Policies
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read home_config" on public.home_config for select using (true);
create policy "Public read home_timeline_items" on public.home_timeline_items for select using (true);
create policy "Public read home_bento_tiles" on public.home_bento_tiles for select using (true);
create policy "Public read project_filter_options" on public.project_filter_options for select using (true);
create policy "Public read projects" on public.projects for select using (true);
create policy "Public read achievements" on public.achievements for select using (true);
create policy "Public read education" on public.education for select using (true);
create policy "Public read hub_resources" on public.hub_resources for select using (true);
create policy "Public read social_links" on public.social_links for select using (true);
create policy "Public read media_assets" on public.media_assets for select using (true);

-- Public Insert for Contact Form
create policy "Public insert contact_messages" on public.contact_messages for insert with check (true);

-- Authenticated Admin Full Access Policies
create policy "Admin all site_settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "Admin all home_config" on public.home_config for all to authenticated using (true) with check (true);
create policy "Admin all home_timeline_items" on public.home_timeline_items for all to authenticated using (true) with check (true);
create policy "Admin all home_bento_tiles" on public.home_bento_tiles for all to authenticated using (true) with check (true);
create policy "Admin all project_filter_options" on public.project_filter_options for all to authenticated using (true) with check (true);
create policy "Admin all projects" on public.projects for all to authenticated using (true) with check (true);
create policy "Admin all achievements" on public.achievements for all to authenticated using (true) with check (true);
create policy "Admin all education" on public.education for all to authenticated using (true) with check (true);
create policy "Admin all hub_resources" on public.hub_resources for all to authenticated using (true) with check (true);
create policy "Admin all social_links" on public.social_links for all to authenticated using (true) with check (true);
create policy "Admin all contact_messages" on public.contact_messages for all to authenticated using (true) with check (true);
create policy "Admin all media_assets" on public.media_assets for all to authenticated using (true) with check (true);

-- ============================================================================
-- STORAGE BUCKET: portfolio-media
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

create policy "Public read portfolio-media"
on storage.objects for select
using (bucket_id = 'portfolio-media');

create policy "Authenticated upload portfolio-media"
on storage.objects for insert
to authenticated
with check (bucket_id = 'portfolio-media');

create policy "Authenticated update portfolio-media"
on storage.objects for update
to authenticated
using (bucket_id = 'portfolio-media');

create policy "Authenticated delete portfolio-media"
on storage.objects for delete
to authenticated
using (bucket_id = 'portfolio-media');
