"use client";

// ============================================================
// Sabbath Study Companion — ReflectionForm Component
//
// The main input area where the user enters their lesson context
// and reflection text, then triggers AI generation.
// ============================================================

import React, { useState } from "react";
import type { AIResult, LoadingState } from "@/types";
import { getTodayISO } from "@/lib/utils";

interface ReflectionFormProps {
  onResult: (
    result: AIResult,
    lessonContext: string,
    reflectionText: string,
    date: string
  ) => void;
  onLoadingChange: (state: LoadingState) => void;
  loadingState: LoadingState;
}

export default function ReflectionForm({
  onResult,
  onLoadingChange,
  loadingState,
}: ReflectionFormProps) {
  const [lessonContext, setLessonContext] = useState("");
  const [reflectionText, setReflectionText] = useState("");
  const [date, setDate] = useState(getTodayISO());
  const [validationError, setValidationError] = useState("");

  const isLoading = loadingState === "loading";
  const charCount = reflectionText.length;
  const MAX_CHARS = 5000;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setValidationError("");

    if (reflectionText.trim().length < 20) {
      setValidationError(
        "Please write at least a sentence or two for meaningful insights."
      );
      return;
    }

    if (charCount > MAX_CHARS) {
      setValidationError(
        `Please shorten your reflection to under ${MAX_CHARS} characters.`
      );
      return;
    }

    onLoadingChange("loading");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lessonContext, reflectionText }),
      });

      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error || "Generation failed. Please try again.");
      }

      onResult(json.data as AIResult, lessonContext, reflectionText, date);
      onLoadingChange("success");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "An unexpected error occurred.";
      setValidationError(message);
      onLoadingChange("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Date + Lesson Context Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="date"
            className="text-sm font-medium text-slate-300"
          >
            Date
          </label>
          <input
            id="date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="lessonContext"
            className="text-sm font-medium text-slate-300"
          >
            Lesson Context{" "}
            <span className="text-slate-500">(optional)</span>
          </label>
          <input
            id="lessonContext"
            type="text"
            value={lessonContext}
            onChange={(e) => setLessonContext(e.target.value)}
            placeholder="e.g., Q2 2025 Lesson 3 – The Sanctuary"
            className="rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          />
        </div>
      </div>

      {/* Reflection Textarea */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="reflectionText"
          className="text-sm font-medium text-slate-300"
        >
          My Reflection / Notes
        </label>
        <textarea
          id="reflectionText"
          value={reflectionText}
          onChange={(e) => setReflectionText(e.target.value)}
          placeholder="Paste your Sabbath School lesson notes, personal reflections, or questions here…"
          rows={10}
          className="resize-y rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-slate-100 placeholder-slate-500 focus:border-amber-500 focus:outline-none focus:ring-1 focus:ring-amber-500"
          disabled={isLoading}
        />
        <div className="flex justify-between">
          <span
            className={`text-xs ${
              charCount > MAX_CHARS ? "text-red-400" : "text-slate-500"
            }`}
          >
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
          </span>
        </div>
      </div>

      {/* Validation Error */}
      {validationError && (
        <div className="rounded-lg border border-red-800 bg-red-950/50 px-4 py-3 text-sm text-red-300">
          {validationError}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isLoading || reflectionText.trim().length < 20}
        className="w-full rounded-lg bg-amber-600 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="h-5 w-5 animate-spin"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Generating Insights…
          </span>
        ) : (
          "✦ Generate AI Sabbath Insights"
        )}
      </button>
    </form>
  );
}
