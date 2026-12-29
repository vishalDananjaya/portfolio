-- ============================================================================
-- VISHAL DANANJAYA PORTFOLIO + CMS — SEED DATA
-- Run AFTER schema.sql in Supabase Dashboard -> SQL Editor
-- ============================================================================

-- 1. Site Settings
insert into public.site_settings (id, site_name, logo_bg_color, primary_accent, font_family, connect_label, contact_email, availability_status, availability_active)
values (
  1,
  'VISHAL DANANJAYA',
  '#A3D245',
  '#A3D245',
  'Inter',
  'Connect',
  'vishal@dananjaya.dev',
  'Available for AI Workshops, Data & Full-Stack Projects',
  true
)
on conflict (id) do nothing;

-- 2. Home Config
insert into public.home_config (id) values (1) on conflict (id) do nothing;

-- 3. Home Vertical Timeline Items (Matching Portfolio.pdf Page 1)
insert into public.home_timeline_items (title, subtitle, project_slug, is_active_default, sort_order)
values
  ('Boarding booking website', 'Full-stack accommodation discovery & booking platform', 'boarding-booking-website', false, 1),
  ('Group chat web app', 'Real-time team & study room messaging web application', 'group-chat-web-app', false, 2),
  ('University assist chatbot', 'AI-powered RAG assistant for campus & student support', 'university-assist-chatbot', true, 3),
  ('Data & AI training hub', 'Open datasets, model training guides & student workshops', 'data-ai-training-hub', false, 4);

-- 4. Home Mini Bento Tiles (6-tile asymmetric cluster matching Page 1)
insert into public.home_bento_tiles (slot_index, label, title, subtitle, bg_color, text_color, link_url, col_span, visible, sort_order)
values
  (1, 'CURRENT FOCUS', 'AI & Data Education', 'Training students on datasets & ML pipelines', '#CF0F0F', '#FFFFFF', '/achievement', 2, true, 1),
  (2, 'EXPERIENCE', '12+ Builds', 'Shipped across Web & AI', '#D2BD45', '#000000', '/projects', 1, true, 2),
  (3, 'TECH STACK', 'Python · React · LLM', 'TypeScript, Supabase, PyTorch', '#D9D9D9', '#000000', '/projects', 2, true, 3),
  (4, 'RESUME', 'Download CV', 'Updated 2026', '#D9D9D9', '#000000', '/connect', 1, true, 4),
  (5, 'WORKSHOPS', '2026.12.24 Session', 'Data & Model Training', '#D9D9D9', '#000000', '/achievement', 2, true, 5),
  (6, 'KNOWLEDGE HUB', 'Notes & Datasets', 'Explore curated resources', '#D9D9D9', '#000000', '/hub', 2, true, 6);

-- 5. Project Filter Options
insert into public.project_filter_options (filter_group, label, sort_order)
values
  ('language', 'Python', 1),
  ('language', 'TypeScript', 2),
  ('language', 'JavaScript', 3),
  ('language', 'PHP', 4),
  ('type', 'Web App', 1),
  ('type', 'AI/ML', 2),
  ('type', 'Chatbot', 3),
  ('type', 'UI/UX', 4),
  ('organization', 'Personal', 1),
  ('organization', 'University', 2),
  ('organization', 'Client', 3),
  ('organization', 'Open Source', 4);

-- 6. Projects (Matching Page 1 timeline + Page 2 card anatomy)
insert into public.projects (slug, title, subtitle, tag_label, description, cover_image, language, project_type, organization, metric_left, metric_right, tech_stack, github_url, live_url, is_featured, sort_order)
values
  (
    'university-assist-chatbot',
    'University assist chatbot',
    'AI Campus Assistant & RAG',
    'AI / RAG System',
    'An intelligent university assistant chatbot built with Retrieval-Augmented Generation (RAG) to answer student queries on timetables, exam rules, and campus services.',
    'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80',
    'Python',
    'Chatbot',
    'University',
    '08 Doc',
    '2450 Queries',
    '["Python","LangChain","FastAPI","React","Vector DB"]'::jsonb,
    'https://github.com',
    'https://example.com',
    true,
    1
  ),
  (
    'boarding-booking-website',
    'Boarding booking website',
    'Student Accommodation Finder',
    'Full-Stack Web',
    'A responsive boarding house discovery and booking platform tailored for university students, featuring map filtering, room availability, and landlord dashboards.',
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=900&q=80',
    'PHP',
    'Web App',
    'University',
    '06 Doc',
    '980 Rooms',
    '["PHP","MySQL","Tailwind CSS","JavaScript"]'::jsonb,
    'https://github.com',
    'https://example.com',
    true,
    2
  ),
  (
    'group-chat-web-app',
    'Group chat web app',
    'Real-time Study Rooms',
    'Realtime App',
    'Low-latency group chat and collaborative study room web application with channel threads, file sharing, and presence indicators.',
    'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=900&q=80',
    'TypeScript',
    'Web App',
    'Personal',
    '05 Doc',
    '1420 Msgs',
    '["React","TypeScript","Supabase","WebSockets"]'::jsonb,
    'https://github.com',
    'https://example.com',
    true,
    3
  ),
  (
    'daily-memo-taskello',
    'Daily memo',
    'Notes & Journaling',
    'Taskello App Card Design',
    'Minimalist dark-mode daily memo and journaling application designed for rapid thought capture, structured tagging, and markdown export.',
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
    'TypeScript',
    'UI/UX',
    'Personal',
    '05 Doc',
    '1270 Notes',
    '["React","Tailwind CSS","Framer Motion"]'::jsonb,
    'https://github.com',
    'https://example.com',
    false,
    4
  ),
  (
    'data-ai-training-hub',
    'Data & AI training hub',
    'Dataset Curation Toolkit',
    'AI/ML Pipeline',
    'Interactive educational toolkit and dataset cleaner created for student workshops to demonstrate how raw data is labeled, split, and used to train ML models.',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    'Python',
    'AI/ML',
    'Open Source',
    '12 Doc',
    '3400 Rows',
    '["Python","Pandas","Scikit-Learn","Jupyter"]'::jsonb,
    'https://github.com',
    'https://example.com',
    false,
    5
  ),
  (
    'human-ai-synergy-lab',
    'Human-AI Synergy Lab',
    'Prompt & Eval Workbench',
    'AI/ML Tooling',
    'A lightweight workbench for evaluating human-in-the-loop AI workflows, comparing model outputs, and logging feedback.',
    'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=80',
    'JavaScript',
    'AI/ML',
    'Open Source',
    '04 Doc',
    '860 Evals',
    '["Next.js","Node.js","OpenAI API"]'::jsonb,
    'https://github.com',
    'https://example.com',
    false,
    6
  );

-- 7. Achievements
insert into public.achievements (title, category, issuer, date_label, description, image_url, verify_url, is_featured, sort_order)
values
  (
    'Data Literacy & AI Model Training Awareness Session',
    'Workshop',
    'Student Tech Community',
    '2026.12.24',
    'Led an interactive session teaching students about DATA fundamentals, dataset preparation, and how to train AI/ML models for real-world applications.',
    'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1000&q=80',
    'https://example.com',
    true,
    1
  ),
  (
    'University Hackathon — AI Track Finalist',
    'Award',
    'Faculty of Computing',
    '2026.08.15',
    'Recognized for building the University Assist Chatbot prototype with fast semantic search over campus documentation.',
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1000&q=80',
    'https://example.com',
    true,
    2
  ),
  (
    'Machine Learning Specialization',
    'Certificate',
    'DeepLearning.AI & Coursera',
    '2025.11.10',
    'Completed supervised learning, neural networks, decision trees, and recommender systems with hands-on Python labs.',
    'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80',
    'https://example.com',
    false,
    3
  );

-- 8. Education
insert into public.education (institution, degree, field_of_study, period, location, description, modules, is_active_default, sort_order)
values
  (
    'University of Technology',
    'B.Sc. (Hons) in Computer Science & AI',
    'Artificial Intelligence & Software Engineering',
    '2023 — Present',
    'Sri Lanka',
    'Focusing on machine learning systems, human-computer interaction, and scalable full-stack architectures.',
    '["Machine Learning","Data Structures & Algorithms","Natural Language Processing","Database Systems","Software Architecture"]'::jsonb,
    true,
    1
  ),
  (
    'DeepLearning.AI',
    'Applied AI & Data Engineering Track',
    'Model Training & Data Pipelines',
    '2025',
    'Online',
    'Intensive practical coursework on dataset curation, fine-tuning, and deploying ML models.',
    '["Supervised ML","Neural Networks","RAG & Embeddings","Model Evaluation"]'::jsonb,
    false,
    2
  );

-- 9. Hub Resources
insert into public.hub_resources (title, resource_type, summary, content, tags, cover_image, download_url, attachments, articles, read_time)
values
  (
    'How to Prepare Clean Datasets for AI Model Training',
    'Article',
    'A practical checklist from my 2026.12.24 student workshop covering data collection, labeling, splitting, and bias checks.',
    'When teaching students how to train AI models, the biggest realization is that 80% of model performance comes from clean, representative data.',
    '["AI Training","Data","Workshop"]'::jsonb,
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    '',
    '[{"label":"Workshop Slides (PDF)","url":"https://example.com/slides.pdf","file_type":"PDF · 2.4 MB"},{"label":"Data Cleaning Checklist (CSV)","url":"https://example.com/checklist.csv","file_type":"CSV · 140 KB"}]'::jsonb,
    '[{"title":"1. Define the Target & Clean Deduplication","read_time":"3 min read","content":"Before collecting a single row, write down what the model should predict and how humans would verify it."},{"title":"2. Evaluate with Real Edge Cases","read_time":"3 min read","content":"Always keep a held-out test set that mirrors real-world noise before deploying."}]'::jsonb,
    '6 min read'
  ),
  (
    'University FAQ Sample Dataset (JSONL)',
    'Dataset',
    'Structured Q&A pairs formatted for fine-tuning and RAG evaluation in campus assistant chatbots.',
    'Includes 250+ anonymized student Q&A pairs with category tags, intent labels, and reference snippets.',
    '["NLP","RAG","Dataset"]'::jsonb,
    'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80',
    'https://example.com/faq-train.jsonl',
    '[{"label":"Training Split (JSONL)","url":"https://example.com/faq-train.jsonl","file_type":"JSONL · 920 KB"},{"label":"Evaluation Split (JSONL)","url":"https://example.com/faq-eval.jsonl","file_type":"JSONL · 280 KB"}]'::jsonb,
    '[{"title":"Schema & Prompt Formatting Guide","read_time":"4 min read","content":"Each JSONL line contains system, user, and assistant keys ready for fine-tuning pipelines."}]'::jsonb,
    'Dataset · 1.2 MB'
  ),
  (
    'Human-AI Synergy: Designing Calm Interfaces',
    'Study Note',
    'Notes on building AI tools that augment human judgment instead of replacing it.',
    'Key principles: transparent confidence indicators, fast human override, and verifiable citations.',
    '["UI/UX","AI Synergy","Notes"]'::jsonb,
    'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80',
    '',
    '[{"label":"UI Pattern Deck (Figma PDF)","url":"https://example.com/patterns.pdf","file_type":"PDF · 1.8 MB"}]'::jsonb,
    '[{"title":"Designing Verifiable Citations in AI UI","read_time":"4 min read","content":"Users trust AI assistants when every generated claim links directly to its source snippet."}]'::jsonb,
    '4 min read'
  );

-- 10. Social Links
insert into public.social_links (platform, handle, url, followers_count, description, featured_post_title, accent_color, sort_order)
values
  ('GitHub', '@vishaldananjaya', 'https://github.com', '450+ Stars', 'Open-source AI experiments, full-stack web apps, and workshop starter kits.', 'University Assist Chatbot v2', '#A3D245', 1),
  ('LinkedIn', 'Vishal Dananjaya', 'https://linkedin.com', '1.8K Connections', 'Sharing insights on AI literacy, student mentorship, and software engineering.', 'Recap: 2026.12.24 Data & AI Workshop', '#D2BD45', 2),
  ('YouTube', '@vishaldananjaya', 'https://youtube.com', '1.2K Subscribers', 'Visual walkthroughs on training ML models and building modern web apps.', 'How AI Models Learn from Data', '#CF0F0F', 3),
  ('X / Twitter', '@vishal_ai', 'https://x.com', '900+ Followers', 'Quick threads on human-AI synergy, datasets, and daily builds.', 'Why clean data > huge models', '#D9D9D9', 4);
