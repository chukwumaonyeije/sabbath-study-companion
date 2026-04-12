"use client";

// ============================================================
// Sabbath Study Companion — Main Page
//
// This is the single-page application shell that assembles
// all components: the reflection form, AI result cards,
// share buttons, and history sidebar.
// ============================================================

import React, { useState } from "react";
import { UserButton } from "@clerk/nextjs";
import type {
  AIResult,
  LoadingState,
  ReflectionEntry,
  SharePayload,
} from "@/types";
import { saveEntry } from "@/lib/db/storage";
import { formatDate } from "@/lib/utils";
import ReflectionForm from "@/components/ReflectionForm";
import ResultCard, {
  SummaryContent,
  ThemesContent,
  InsightsContent,
  BibleRefsContent,
  ListContent,
} from "@/components/ResultCard";
import ShareButtons from "@/components/ShareButtons";
import HistorySidebar from "@/components/HistorySidebar";

export default function HomePageClient() {
  const [loadingState, setLoadingState] = useState<LoadingState>("idle");
  const [aiResult, setAiResult] = useState<AIResult | null>(null);
  const [currentContext, setCurrentContext] = useState({
    lessonContext: "",
    reflectionText: "",
    date: "",
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [archiveRefresh, setArchiveRefresh] = useState(0);

  function handleResult(
    result: AIResult,
    lessonContext: string,
    reflectionText: string,
    date: string
  ) {
    setAiResult(result);
    setCurrentContext({ lessonContext, reflectionText, date });

    saveEntry({ date, lessonContext, reflectionText, aiResult: result });
    setArchiveRefresh((n) => n + 1);
  }

  function handleSelectArchiveEntry(entry: ReflectionEntry) {
    setAiResult(entry.aiResult);
    setCurrentContext({
      lessonContext: entry.lessonContext,
      reflectionText: entry.reflectionText,
      date: entry.date,
    });
    setLoadingState(entry.aiResult ? "success" : "idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const sharePayload: SharePayload | null =
    aiResult && currentContext.date
      ? {
          lessonContext: currentContext.lessonContext,
          reflectionText: currentContext.reflectionText,
          aiResult,
          date: currentContext.date,
        }
      : null;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3">
          <div>
            <h1 className="text-lg font-bold tracking-tight text-amber-400">
              ✦ Sabbath Study Companion
            </h1>
            <p className="text-xs text-slate-500">
              AI-powered Sabbath School reflection
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-300 transition-colors hover:border-amber-600 hover:text-amber-400"
              aria-label="Open reflection archive"
            >
              <span>📚</span>
              <span className="hidden sm:inline">Archive</span>
            </button>

            <div className="rounded-full border border-slate-700 bg-slate-900 p-1">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-8 w-8",
                  },
                }}
              />
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <div className="mb-8 rounded-xl border border-amber-900/40 bg-amber-950/20 px-5 py-4">
          <p className="text-sm leading-relaxed text-amber-200/80">
            Enter your Sabbath School lesson notes or personal reflections below.
            The AI will generate a summary, key themes, spiritual insights rooted
            in Seventh-day Adventist theology, relevant Bible references,
            discussion questions, and practical applications.
          </p>
        </div>

        <section className="mb-8 rounded-xl border border-slate-700 bg-slate-900 p-5 shadow-lg">
          <ReflectionForm
            onResult={handleResult}
            onLoadingChange={setLoadingState}
            loadingState={loadingState}
          />
        </section>

        {loadingState === "loading" && (
          <div className="mb-8 flex flex-col items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 py-12 text-center">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-amber-500" />
            <p className="text-sm text-slate-400">
              Seeking insights from Scripture…
            </p>
            <p className="text-xs text-slate-600">
              This usually takes 10–20 seconds
            </p>
          </div>
        )}

        {loadingState === "success" && aiResult && (
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-slate-300">
                {currentContext.lessonContext
                  ? `Insights for: ${currentContext.lessonContext}`
                  : "Your Sabbath Insights"}
              </h2>
              <span className="text-xs text-slate-600">
                {currentContext.date ? formatDate(currentContext.date) : ""}
              </span>
            </div>

            <ResultCard
              title="Summary"
              icon="📝"
              accentColor="border-l-amber-500"
            >
              <SummaryContent text={aiResult.summary} />
            </ResultCard>

            <ResultCard
              title="Key Themes"
              icon="🏷️"
              accentColor="border-l-yellow-500"
            >
              <ThemesContent themes={aiResult.themes} />
            </ResultCard>

            <ResultCard
              title="Spiritual Insights"
              icon="✨"
              accentColor="border-l-blue-500"
            >
              <InsightsContent text={aiResult.spiritualInsights} />
            </ResultCard>

            <ResultCard
              title="Bible References"
              icon="📖"
              accentColor="border-l-green-600"
            >
              <BibleRefsContent refs={aiResult.bibleReferences} />
            </ResultCard>

            <ResultCard
              title="Discussion Questions"
              icon="💬"
              accentColor="border-l-purple-500"
            >
              <ListContent items={aiResult.discussionQuestions} />
            </ResultCard>

            <ResultCard
              title="Practical Applications"
              icon="🌱"
              accentColor="border-l-teal-500"
            >
              <ListContent items={aiResult.practicalApplications} />
            </ResultCard>

            {sharePayload && <ShareButtons payload={sharePayload} />}
          </section>
        )}

        {loadingState === "error" && !aiResult && (
          <div className="rounded-xl border border-red-900/60 bg-red-950/30 px-5 py-6 text-center text-red-200">
            <p className="text-sm font-medium">
              We could not generate insights this time.
            </p>
            <p className="mt-2 text-xs text-red-200/75">
              Check your account access, your API key, and then try again.
            </p>
          </div>
        )}

        {loadingState === "idle" && (
          <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center text-slate-600">
            <p className="text-4xl">✦</p>
            <p className="mt-2 text-sm">
              Your AI insights will appear here after generation.
            </p>
          </div>
        )}
      </main>

      <footer className="mt-12 border-t border-slate-800 py-6 text-center text-xs text-slate-700">
        Sabbath Study Companion — Built for the glory of God and the growth of
        His people.
      </footer>

      <HistorySidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onSelectEntry={handleSelectArchiveEntry}
        refreshTrigger={archiveRefresh}
      />
    </div>
  );
}
