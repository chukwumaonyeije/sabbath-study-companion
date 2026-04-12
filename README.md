# Sabbath Study Companion

A production-ready MVP for an AI-powered Sabbath School reflection tool, grounded in Seventh-day Adventist theology.

This app allows users to paste lesson notes or personal reflections and receive a concise summary, key themes, spiritual insights, relevant Bible references, discussion questions, and practical applications. It includes a built-in reflection archive (currently using `localStorage` for zero-setup deployment) and extensive sharing options (Email, Telegram, Clipboard, and Obsidian Markdown).

## 1. Architecture & Stack Decisions

**Recommended Stack:**
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (custom dark amber/slate theme)
- **AI Integration:** OpenAI API (GPT-4o-mini) accessed securely via a Next.js Server Route (`/api/generate`).
- **Database (MVP):** `localStorage` (Browser-based). This provides immediate, zero-cost, zero-setup persistence for the MVP.
- **Database (Phase 2):** Supabase (PostgreSQL). The `src/lib/db/storage.ts` file is designed to be easily swapped out for Supabase when cross-device sync and user accounts are needed.

**Hosting Choice: Vercel**
Vercel is the recommended hosting platform. As the creators of Next.js, Vercel provides zero-configuration deployments. It automatically handles the serverless API routes needed to keep your OpenAI API key secure, offers a generous free tier, and integrates seamlessly with GitHub for continuous deployment.

## 2. Migration Plan (From Replit to Local + GitHub + Vercel)

Follow these steps to migrate your prototype to a professional workflow:

### Step A: Local Setup

1.  **Install Node.js:** Ensure you have Node.js installed on your computer (v18 or higher recommended).
2.  **Download the Code:** Extract the provided starter codebase folder (`sabbath-study-companion`) to your local machine.
3.  **Open in Terminal:** Open your terminal (or command prompt) and navigate to the project folder:
    ```bash
    cd path/to/sabbath-study-companion
    ```
4.  **Install Dependencies:** Run the following command to install all required packages:
    ```bash
    npm install
    ```
5.  **Configure Environment Variables:**
    - Rename the `.env.local.example` file to `.env.local`.
    - Open `.env.local` in your code editor.
    - Paste your OpenAI API key: `OPENAI_API_KEY=sk-your-actual-key-here`
6.  **Run the Local Development Server:**
    ```bash
    npm run dev
    ```
7.  **View the App:** Open your browser and go to `http://localhost:3000`. You should see the app running locally.

### Step B: Pushing to GitHub

1.  **Initialize Git:** In your terminal, inside the project folder, run:
    ```bash
    git init
    ```
2.  **Add and Commit Files:**
    ```bash
    git add .
    git commit -m "Initial commit: Sabbath Study Companion MVP"
    ```
3.  **Create a GitHub Repository:** Go to [GitHub](https://github.com/) and create a new repository (e.g., `sabbath-study-companion`). Do not initialize it with a README or .gitignore (we already have them).
4.  **Link and Push:** Follow the instructions GitHub provides to push an existing repository from the command line. It will look something like this:
    ```bash
    git remote add origin https://github.com/yourusername/sabbath-study-companion.git
    git branch -M main
    git push -u origin main
    ```

### Step C: Deploying to Vercel

1.  **Create a Vercel Account:** Go to [Vercel](https://vercel.com/) and sign up using your GitHub account.
2.  **Import Project:** Click "Add New..." and select "Project".
3.  **Select Repository:** Find your `sabbath-study-companion` repository in the list and click "Import".
4.  **Configure Project:**
    - Leave the Framework Preset as "Next.js".
    - Leave the Root Directory as "./".
    - **Crucial Step:** Open the "Environment Variables" section.
    - Add a new variable: Name = `OPENAI_API_KEY`, Value = `your-actual-openai-api-key`.
5.  **Deploy:** Click the "Deploy" button. Vercel will build and deploy your app.
6.  **Live App:** Once finished, Vercel will provide you with a live URL (e.g., `https://sabbath-study-companion.vercel.app`).

## 3. Folder Structure Overview

- `src/app/page.tsx`: The main UI layout.
- `src/app/api/generate/route.ts`: The secure server-side endpoint that talks to OpenAI.
- `src/components/`: Reusable React components (Form, Result Cards, Sidebar).
- `src/lib/ai/prompt.ts`: The core SDA theological prompt instructions.
- `src/lib/db/storage.ts`: The data persistence layer (currently `localStorage`).
- `src/lib/share.ts`: Logic for exporting to Obsidian, Email, and Telegram.
- `src/types/index.ts`: Shared TypeScript definitions.

## 4. Future Phase 2: Supabase Migration

When you are ready to add user accounts and cross-device syncing:
1. Create a project on Supabase.
2. Run `npm install @supabase/supabase-js`.
3. Add your Supabase URL and Anon Key to `.env.local` and Vercel.
4. Replace the contents of `src/lib/db/storage.ts` with Supabase client calls (`supabase.from('reflections').insert(...)`).
