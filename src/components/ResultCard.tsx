"use client";

// ============================================================
// Sabbath Study Companion — ResultCard Component
//
// A reusable card for displaying each section of the AI output:
// summary, themes, spiritual insights, Bible references,
// discussion questions, and practical applications.
// ============================================================

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface ResultCardProps {
  title: string;
  icon: string;
  accentColor?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function ResultCard({
  title,
  icon,
  accentColor = "border-amber-600",
  children,
  defaultOpen = true,
}: ResultCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div
      className={cn(
        "rounded-xl border border-slate-700 bg-slate-800/60 backdrop-blur-sm",
        "border-l-4",
        accentColor
      )}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-5 py-4 text-left"
        aria-expanded={isOpen}
      >
        <h3 className="flex items-center gap-2 text-base font-semibold text-slate-100">
          <span className="text-lg">{icon}</span>
          {title}
        </h3>
        <span className="text-slate-400 transition-transform duration-200" style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>
          ▾
        </span>
      </button>

      {isOpen && (
        <div className="border-t border-slate-700 px-5 py-4 text-slate-300">
          {children}
        </div>
      )}
    </div>
  );
}

// --- Sub-components for specific result types ---

export function SummaryContent({ text }: { text: string }) {
  return <p className="leading-relaxed">{text}</p>;
}

export function ThemesContent({ themes }: { themes: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {themes.map((theme, i) => (
        <span
          key={i}
          className="rounded-full bg-amber-900/40 px-3 py-1 text-sm font-medium text-amber-300 ring-1 ring-amber-700/50"
        >
          {theme}
        </span>
      ))}
    </div>
  );
}

export function InsightsContent({ text }: { text: string }) {
  const paragraphs = text.split("\n\n").filter(Boolean);
  return (
    <div className="space-y-3">
      {paragraphs.map((para, i) => (
        <p key={i} className="leading-relaxed">
          {para}
        </p>
      ))}
    </div>
  );
}

export function BibleRefsContent({
  refs,
}: {
  refs: { reference: string; relevance: string }[];
}) {
  return (
    <ul className="space-y-3">
      {refs.map((ref, i) => (
        <li key={i} className="flex flex-col gap-0.5">
          <span className="font-semibold text-amber-400">{ref.reference}</span>
          <span className="text-sm text-slate-400">{ref.relevance}</span>
        </li>
      ))}
    </ul>
  );
}

export function ListContent({ items }: { items: string[] }) {
  return (
    <ol className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-slate-700 text-xs font-bold text-amber-400">
            {i + 1}
          </span>
          <span className="leading-relaxed">{item}</span>
        </li>
      ))}
    </ol>
  );
}
