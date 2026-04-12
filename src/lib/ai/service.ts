// ============================================================
// Sabbath Study Companion — AI Service
//
// This module handles all communication with the OpenAI API.
// It is intentionally kept server-side only (used in API routes
// or Server Actions) so the API key is never exposed to the client.
// ============================================================

import OpenAI from "openai";
import { SYSTEM_PROMPT, buildUserPrompt } from "./prompt";
import type { AIResult } from "@/types";

let openaiClient: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  const apiKey = process.env.OPENAI_API_KEY;

  if (!apiKey) {
    throw new Error(
      "OPENAI_API_KEY is not configured. Please add it to your .env.local file."
    );
  }

  if (!openaiClient) {
    openaiClient = new OpenAI({ apiKey });
  }

  return openaiClient;
}

function normalizeAIResult(result: AIResult): AIResult {
  return {
    summary: result.summary.trim(),
    themes: result.themes
      .map((theme) => theme.trim())
      .filter(Boolean)
      .slice(0, 6),
    spiritualInsights: result.spiritualInsights.trim(),
    bibleReferences: result.bibleReferences
      .map((reference) => ({
        reference: reference.reference.trim(),
        relevance: reference.relevance.trim(),
      }))
      .filter((reference) => reference.reference && reference.relevance)
      .slice(0, 6),
    discussionQuestions: result.discussionQuestions
      .map((question) => question.trim())
      .filter(Boolean)
      .slice(0, 6),
    practicalApplications: result.practicalApplications
      .map((application) => application.trim())
      .filter(Boolean)
      .slice(0, 6),
  };
}

export async function generateSabbathInsights(
  lessonContext: string,
  reflectionText: string
): Promise<AIResult> {
  const userPrompt = buildUserPrompt(lessonContext, reflectionText);
  const openai = getOpenAIClient();

  const completion = await openai.chat.completions.create({
    model: "gpt-4o-mini", // Cost-effective, fast, and highly capable
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.7, // Balanced: creative but grounded
    max_tokens: 2000,
    response_format: { type: "json_object" }, // Enforce JSON output
  });

  const rawContent = completion.choices[0]?.message?.content;

  if (!rawContent) {
    throw new Error("The AI returned an empty response. Please try again.");
  }

  let parsed: AIResult;
  try {
    parsed = JSON.parse(rawContent) as AIResult;
  } catch {
    throw new Error(
      "The AI response could not be parsed. Please try again."
    );
  }

  // Basic validation to ensure the response has the expected shape
  if (
    typeof parsed.summary !== "string" ||
    !Array.isArray(parsed.themes) ||
    typeof parsed.spiritualInsights !== "string" ||
    !Array.isArray(parsed.bibleReferences) ||
    !Array.isArray(parsed.discussionQuestions) ||
    !Array.isArray(parsed.practicalApplications)
  ) {
    throw new Error(
      "The AI response was incomplete. Please try again with more detailed notes."
    );
  }

  const normalized = normalizeAIResult(parsed);

  if (
    !normalized.summary ||
    !normalized.spiritualInsights ||
    normalized.themes.length === 0 ||
    normalized.bibleReferences.length === 0 ||
    normalized.discussionQuestions.length === 0 ||
    normalized.practicalApplications.length === 0
  ) {
    throw new Error(
      "The AI response was incomplete. Please try again with more detailed notes."
    );
  }

  return normalized;
}
