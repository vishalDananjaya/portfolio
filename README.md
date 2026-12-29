# VISHAL DANANJAYA — Personal Portfolio & Admin CMS

A dark-mode bento portfolio website with a full-stack Supabase Admin Dashboard CMS (`/admin`), dual image support (Upload from PC + Paste Image URL), global `Ctrl+K` search, interactive lime-green vertical timeline, and 5-column filterable projects catalog.

<img width="1592" height="778" alt="image" src="https://github.com/user-attachments/assets/56512985-144f-4c61-aece-05fa51978bb2" />


---

## Tech Stack ($0/month Free Tier)

- **Frontend:** React 18 (Vite) + TypeScript + Tailwind CSS + Framer Motion + Lucide Icons
- **Backend / Database / Auth / Storage:** Supabase (Free Tier)
- **Hosting:** Vercel or Netlify (Free Tier)

---

## 5-Minute Setup & Deployment Guide

### Step 1: Create a Free Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new free project.
2. Open **SQL Editor** in the left sidebar.
3. Copy the entire contents of `supabase/schema.sql` and run it. This creates all 12 CMS tables, Row Level Security (RLS) policies, and the `portfolio-media` public storage bucket.
4. Next, copy the contents of `supabase/seed.sql` and run it to pre-populate your portfolio with initial data matching `Portfolio.pdf`.

### Step 2: Create Your Admin User
1. In your Supabase Dashboard, go to **Authentication → Users**.
2. Click **Add User → Create New User**.
3. Enter your admin email and password. You will use these credentials to log into `/admin`.

### Step 3: Run Locally
1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
2. Paste your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from **Supabase → Project Settings → API** into `.env`.
3. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Visit `http://localhost:5173` for the public site and `http://localhost:5173/admin` for the Admin Dashboard.

### Step 4: Deploy Free to Vercel (Under 5 Minutes)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Add the two Environment Variables in Vercel:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Click **Deploy**. `vercel.json` is already included so all routes (`/projects`, `/achievement`, `/education`, `/hub`, `/social`, `/connect`, `/admin`) work cleanly.

---

## Admin CMS Capabilities (`/admin`)

- **Overview:** Site views KPI, project/hub/message counters, visual engagement chart, and recent projects table.
- **Home Page Manager:** Edit hero title, paragraphs, background image, portrait photo, vertical timeline nodes, 6-tile bento colors/text/links, and featured showcase cards.
- **Projects Manager:** Full CRUD, sort order, custom Language/Type/Organization dropdown options, metrics (`05 Doc`, `1270 Notes`), and cover images.
- **Achievements, Education, Hub & Social Managers:** Full CRUD for every section.
- **Connect & Inbox:** Read/unread/delete messages from the public Connect form, plus availability badge, email, WhatsApp, and CV URL.
- **Media Library & Brand Settings:** Upload images from PC (auto-compressed & stored in Supabase `portfolio-media`), paste external URLs, and customize font (`Inter`, `Plus Jakarta Sans`, `Space Grotesk`), accent colors, nav links, and SEO metadata.
