# Manav Bhuta — Portfolio

A production-ready, cinematic AI researcher + ML engineer portfolio.

## Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Framer Motion**
- **GSAP**
- **Sanity CMS** (admin panel / headless CMS)
- **Vercel** (deployment)

---

## Quick Start

```bash
git clone <repo>
cd manav-portfolio
npm install
cp .env.local.example .env.local
# Fill in environment variables (see below)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Environment Variables

Create `.env.local`:

```env
# Sanity CMS
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=your_sanity_token

# Site
NEXT_PUBLIC_SITE_URL=https://manavbhuta.dev
```

---

## CMS Setup (Sanity)

### 1. Create Sanity project

```bash
npm create sanity@latest -- --project <your_project_id> --dataset production --template clean
```

### 2. Deploy Sanity Studio

```bash
cd sanity-studio
npm install
npx sanity deploy
```

Your admin panel will be at: `https://your-project.sanity.studio`

### 3. Add content schemas

The `/sanity` folder contains schemas for:
- `project` — portfolio projects
- `paper` — research papers
- `achievement` — awards & achievements
- `blog` — optional blog posts

---

## Deployment (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard:
# Settings → Environment Variables → add all from .env.local
```

Or connect GitHub repo to Vercel for automatic deploys.

---

## Folder Structure

```
manav-portfolio/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home (hero + all sections)
│   │   ├── research/page.tsx   # Research papers
│   │   ├── projects/page.tsx   # Projects grid
│   │   ├── about/page.tsx      # About page
│   │   ├── contact/page.tsx    # Contact
│   │   └── layout.tsx          # Root layout + SEO
│   ├── components/
│   │   ├── layout/             # Nav, Footer
│   │   ├── sections/           # Hero, About, Research, Projects, etc.
│   │   └── ui/                 # Reusable components
│   ├── lib/
│   │   ├── sanity.ts           # Sanity client
│   │   └── queries.ts          # GROQ queries
│   ├── types/                  # TypeScript types
│   └── styles/                 # Global CSS + Tailwind config
├── sanity/
│   ├── schemaTypes/            # Content schemas
│   └── sanity.config.ts
├── public/                     # Static assets
├── tailwind.config.ts
├── next.config.ts
└── README.md
```

---

## Adding Content (No Code Required)

1. Go to your Sanity Studio URL
2. Click **"Projects"** → **"Add Project"**
3. Fill in title, description, tech stack, GitHub link, metrics
4. Click **Publish**
5. Your portfolio updates automatically ✅

Same flow for research papers, achievements, and blog posts.

---

## SEO

- Dynamic metadata per page via Next.js `generateMetadata`
- OpenGraph images configured
- sitemap.xml auto-generated
- robots.txt included

---

## Customization

Edit `src/lib/data.ts` to update personal info without CMS:
- Name, email, social links
- Hero stats
- Skills list

---

## License

MIT
