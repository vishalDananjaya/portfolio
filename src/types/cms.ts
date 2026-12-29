export interface NavLinkItem {
  id: string;
  label: string;
  path: string;
  visible: boolean;
}

export interface SiteSettings {
  id: number;
  site_name: string;
  logo_url: string;
  logo_bg_color: string;
  primary_accent: string;
  font_family: string;
  nav_links: NavLinkItem[];
  connect_label: string;
  seo_title: string;
  seo_description: string;
  og_image: string;
  footer_text: string;
  availability_status: string;
  availability_active: boolean;
  contact_email: string;
  whatsapp_url: string;
  cv_url: string;
  site_views: number;
  updated_at?: string;
}

export interface HomeConfig {
  id: number;
  hero_title: string;
  hero_paragraph_1: string;
  hero_paragraph_2: string;
  hero_bg_image: string;
  portrait_image: string;
  portrait_alt: string;
  featured_left_badge: string;
  featured_left_title: string;
  featured_left_subtitle: string;
  featured_left_image: string;
  featured_left_link: string;
  featured_right_badge: string;
  featured_right_title: string;
  featured_right_subtitle: string;
  featured_right_image: string;
  featured_right_link: string;
  bottom_banner_badge: string;
  bottom_banner_title: string;
  bottom_banner_subtitle: string;
  bottom_banner_cta: string;
  bottom_banner_link: string;
  bottom_banner_image: string;
  updated_at?: string;
}

export interface HomeTimelineItem {
  id: string;
  title: string;
  subtitle: string;
  project_slug: string;
  external_url: string;
  is_active_default: boolean;
  sort_order: number;
}

export interface HomeBentoTile {
  id: string;
  slot_index: number;
  label: string;
  title: string;
  subtitle: string;
  bg_color: string;
  text_color: string;
  image_url: string;
  link_url: string;
  col_span: number;
  visible: boolean;
  sort_order: number;
}

export interface ProjectFilterOption {
  id: string;
  filter_group: 'language' | 'type' | 'organization';
  label: string;
  sort_order: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tag_label: string;
  description: string;
  cover_image: string;
  gallery_images: string[];
  language: string;
  project_type: string;
  organization: string;
  metric_left: string;
  metric_right: string;
  tech_stack: string[];
  github_url: string;
  live_url: string;
  docs_url: string;
  is_featured: boolean;
  sort_order: number;
  created_at?: string;
}

export interface Achievement {
  id: string;
  title: string;
  category: string;
  issuer: string;
  date_label: string;
  description: string;
  image_url: string;
  verify_url: string;
  is_featured: boolean;
  sort_order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field_of_study: string;
  period: string;
  location: string;
  description: string;
  modules: string[];
  logo_url: string;
  certificate_url: string;
  is_active_default: boolean;
  sort_order: number;
}

export interface HubAttachment {
  label: string;
  url: string;
  file_type?: string;
}

export interface HubArticle {
  title: string;
  content: string;
  read_time?: string;
}

export interface HubResource {
  id: string;
  title: string;
  resource_type: string;
  summary: string;
  content: string;
  tags: string[];
  cover_image: string;
  download_url: string;
  external_url: string;
  attachments?: HubAttachment[];
  articles?: HubArticle[];
  read_time: string;
  created_at?: string;
}

export interface SocialLink {
  id: string;
  platform: string;
  handle: string;
  url: string;
  followers_count: string;
  description: string;
  featured_post_title: string;
  featured_post_url: string;
  accent_color: string;
  sort_order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  storage_path: string;
  source_type: 'upload' | 'external';
  size_bytes: number;
  created_at?: string;
}
