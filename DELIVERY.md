# Sabbath Study Companion — Complete MVP Delivery

## Overview

This document is your complete guide to the Sabbath Study Companion MVP. It covers every decision made, every file included, and every step needed to go from this zip file to a live, deployed app on Vercel with your code stored on GitHub.

---

## 1. Recommended Stack

| Layer | Choice | Reason |
|---|---|---|
| **Framework** | Next.js 14 (App Router) | Industry standard for React; built-in API routes keep your OpenAI key secure on the server. |
| **Language** | TypeScript | Catches bugs at compile time; essential for a maintainable codebase. |
| **Styling** | Tailwind CSS | Utility-first CSS; no separate stylesheet to maintain; dark theme is trivial. |
| **AI** | OpenAI GPT-4o-mini | Best cost-to-quality ratio for this use case; fast and highly capable. |
| **State** | React `useState` (built-in) | No external state library needed for MVP complexity. |
| **Database (MVP)** | `localStorage` | Zero setup, zero cost, works immediately. Perfect for MVP. |
| **Database (Phase 2)** | Supabase (PostgreSQL) | Free tier, great TypeScript SDK, easy migration path. |
| **Icons / UI** | Lucide React + Tailwind | Clean, consistent, no design system overhead. |

---

## 2. Hosting Choice: Vercel

**Vercel is the clear winner.** It is the company that created Next.js. Deploying a Next.js app to Vercel is a single click after connecting your GitHub repository. The free "Hobby" tier is more than sufficient for an MVP and personal use. It handles SSL certificates, a global CDN, and serverless functions (your `/api/generate` route) automatically. Railway is excellent for Dockerized apps or persistent Node.js servers, but for Next.js, Vercel is the path of least resistance.

---

## 3. Folder Structure

```
sabbath-study-companion/
├── public/                       # Static assets (add favicon.ico here)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/
│   │   │       └── route.ts      # Secure server-side AI endpoint
│   │   ├── layout.tsx            # Root layout with dark theme
│   │   ├── page.tsx              # Main application page
│   │   └── globals.css           # Tailwind base styles
│   ├── components/
│   │   ├── ReflectionForm.tsx    # Date, lesson context, textarea, submit
│   │   ├── ResultCard.tsx        # Collapsible cards for each AI result section
│   │   ├── ShareButtons.tsx      # Copy, Email, Telegram, Obsidian export
│   │   └── HistorySidebar.tsx    # Slide-in archive drawer grouped by month
│   ├── lib/
│   │   ├── ai/
│   │   │   ├── prompt.ts         # SDA theology system prompt (the theological core)
│   │   │   └── service.ts        # OpenAI API call wrapper
│   │   ├── db/
│   │   │   └── storage.ts        # localStorage CRUD (swappable for Supabase)
│   │   ├── share.ts              # Obsidian, Email, Telegram, clipboard logic
│   │   └── utils.ts              # cn(), formatDate(), getTodayISO(), truncate()
│   └── types/
│       └── index.ts              # ReflectionEntry, AIResult, BibleReference, etc.
├── .env.local.example            # Template — copy to .env.local and add your key
├── .gitignore                    # Excludes .env.local, node_modules, .next
├── .eslintrc.json
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 4. Database Recommendation

### Phase 1 (Now — MVP): `localStorage`

The `src/lib/db/storage.ts` module uses the browser's `localStorage` API. This means:
- No database to provision or pay for.
- Data is saved instantly on the user's device.
- Works perfectly for a single-user personal app.
- The data persists across browser sessions.

### Phase 2 (Later — Production): Supabase

When you want cross-device access or user accounts, migrate to Supabase:
1. Create a free project at [supabase.com](https://supabase.com).
2. Create a `reflections` table with columns matching the `ReflectionEntry` type.
3. Run `npm install @supabase/supabase-js`.
4. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to `.env.local` and Vercel.
5. Replace `src/lib/db/storage.ts` with Supabase client calls.

The rest of the application does not need to change because all database calls are isolated in that single file.

---

## 5. Migration Plan (Replit → Local → GitHub → Vercel)

### Step 1: Local Setup

```bash
# 1. Extract the zip file and navigate to the folder
cd sabbath-study-companion

# 2. Install all dependencies
npm install

# 3. Create your environment file
cp .env.local.example .env.local
# Open .env.local and paste your OpenAI API key

# 4. Start the development server
npm run dev

# 5. Open http://localhost:3000 in your browser
```

### Step 2: GitHub Setup

```bash
# 1. Initialize a Git repository in the project folder
git init

# 2. Stage all files
git add .

# 3. Make the first commit
git commit -m "feat: initial commit — Sabbath Study Companion MVP"

# 4. Create a new repository on GitHub (github.com/new)
#    Name it: sabbath-study-companion
#    Leave it empty (no README, no .gitignore)

# 5. Connect your local repo to GitHub and push
git remote add origin https://github.com/YOUR_USERNAME/sabbath-study-companion.git
git branch -M main
git push -u origin main
```

### Step 3: Vercel Deployment

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
2. Click **"Add New… → Project"**.
3. Find and import your `sabbath-study-companion` repository.
4. In the configuration screen, open **"Environment Variables"**.
5. Add: `Name = OPENAI_API_KEY`, `Value = sk-your-actual-key`.
6. Click **"Deploy"**.
7. Your app will be live at `https://sabbath-study-companion.vercel.app` (or similar) within 2 minutes.

**Future Deployments:** Every time you `git push` to the `main` branch, Vercel will automatically rebuild and redeploy. No manual steps required.

---

## 6. Key Design Decisions

### The SDA Theology Prompt Layer (`src/lib/ai/prompt.ts`)

This is the theological heart of the application. The system prompt instructs the AI to operate as a Seventh-day Adventist theologian and explicitly anchors all output in:
- Sola Scriptura and canonical coherence
- The Great Controversy metanarrative
- Sanctuary theology (Hebrews-centered Christology)
- Sabbath as covenantal sign (Creation → Redemption → Restoration)
- Investigative Judgment within an apocalyptic framework
- Conditional immortality
- Remnant ecclesiology
- Mission-driven eschatology

The prompt also enforces a specific JSON output schema, which means the AI response is always structured and parseable. This prevents hallucinated formatting and makes the UI rendering reliable.

### Secure API Key Handling

The OpenAI API key is accessed **only** in `src/app/api/generate/route.ts`, which runs on the server. It is never sent to the browser. This is the correct pattern for Next.js and is why Vercel (with its serverless functions) is the right hosting choice.

### The Archive Pattern

The `HistorySidebar` component reads from `localStorage` and groups entries by month, giving users a calendar-like view of their reflection history. Every successful AI generation is auto-saved. Users can click any past entry to reload it into the main view, and can delete entries they no longer need.

### Sharing Architecture

The `src/lib/share.ts` module provides four export targets:
- **Clipboard:** Copies a plain-text formatted version of the full result.
- **Email:** Opens the user's default mail client with the content pre-filled in the body.
- **Telegram:** Opens the Telegram share dialog with a concise summary.
- **Obsidian:** Downloads a `.md` file formatted with YAML frontmatter, tags, and proper heading hierarchy — ready to drop into any Obsidian vault.

---

## 7. What to Do After Deployment

Once the app is live, here are the recommended next steps:

1. **Add a favicon:** Place a `favicon.ico` file in the `/public` folder.
2. **Test on mobile:** The layout is responsive, but verify it on your phone.
3. **Monitor costs:** GPT-4o-mini is very cheap (approximately $0.15 per million input tokens), but set a usage limit in your OpenAI dashboard for peace of mind.
4. **Custom domain:** In Vercel's project settings, you can add a custom domain (e.g., `study.yourdomain.com`) for free.
5. **Phase 2 — Supabase:** When ready, follow the migration steps above to add cross-device persistence.
