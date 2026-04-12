// ============================================================
// Sabbath Study Companion — Shared TypeScript Types
// ============================================================

export interface ReflectionEntry {
  id: string;
  date: string; // ISO 8601 string
  lessonContext: string; // e.g., "Q2 2025 Lesson 3 – The Sanctuary"
  reflectionText: string;
  aiResult: AIResult | null;
  createdAt: string; // ISO 8601 string
}

export interface AIResult {
  summary: string;
  themes: string[];
  spiritualInsights: string;
  bibleReferences: BibleReference[];
  discussionQuestions: string[];
  practicalApplications: string[];
}

export interface BibleReference {
  reference: string; // e.g., "Hebrews 4:9-11"
  relevance: string; // Brief explanation of why this passage is relevant
}

export type LoadingState = "idle" | "loading" | "success" | "error";

export interface SharePayload {
  lessonContext: string;
  reflectionText: string;
  aiResult: AIResult;
  date: string;
}
