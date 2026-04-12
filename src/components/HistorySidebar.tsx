"use client";

// ============================================================
// Sabbath Study Companion — HistorySidebar Component
//
// A slide-in drawer that shows the user's saved reflections
// grouped by month. Clicking an entry loads it back into view.
// ============================================================

import React, { useState } from "react";
import type { ReflectionEntry } from "@/types";
import type { ArchiveSource } from "@/lib/db/storage";
import { formatDate, truncate } from "@/lib/utils";

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectEntry: (entry: ReflectionEntry) => void;
  entries: ReflectionEntry[];
  source: ArchiveSource;
  isSyncing: boolean;
  onDeleteEntry: (id: string) => Promise<void>;
}

export default function HistorySidebar({
  isOpen,
  onClose,
  onSelectEntry,
  entries,
  source,
  isSyncing,
  onDeleteEntry,
}: HistorySidebarProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleDelete(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    if (confirm("Delete this reflection? This cannot be undone.")) {
      setIsDeleting(true);
      try {
        await onDeleteEntry(id);
      } finally {
        setIsDeleting(false);
      }
    }
  }

  // Group entries by month
  const grouped = entries.reduce(
    (acc, entry) => {
      const monthKey = entry.date.substring(0, 7);
      if (!acc[monthKey]) acc[monthKey] = [];
      acc[monthKey].push(entry);
      return acc;
    },
    {} as Record<string, ReflectionEntry[]>
  );

  const sortedMonths = Object.keys(grouped).sort().reverse();

  function formatMonthKey(key: string): string {
    const [year, month] = key.split("-");
    return new Date(Number(year), Number(month) - 1).toLocaleDateString(
      "en-US",
      { month: "long", year: "numeric" }
    );
  }

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col bg-slate-900 shadow-2xl transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-700 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-100">
            📚 Reflection Archive
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100"
            aria-label="Close archive"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          {entries.length === 0 ? (
            <div className="mt-8 text-center text-slate-500">
              <p className="text-4xl">📖</p>
              <p className="mt-2 text-sm">
                No saved reflections yet. Generate your first insight to begin
                your archive.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {sortedMonths.map((monthKey) => (
                <div key={monthKey}>
                  <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-500">
                    {formatMonthKey(monthKey)}
                  </h3>
                  <ul className="space-y-2">
                    {grouped[monthKey].map((entry) => (
                      <li key={entry.id}>
                        <div className="group rounded-lg border border-slate-700 bg-slate-800 p-3 transition-colors hover:border-amber-600 hover:bg-slate-700">
                          <div className="flex items-start justify-between gap-2">
                            <button
                              onClick={() => {
                                onSelectEntry(entry);
                                onClose();
                              }}
                              className="min-w-0 flex-1 text-left"
                            >
                              <p className="truncate text-sm font-medium text-slate-200">
                                {entry.lessonContext || "General Reflection"}
                              </p>
                              <p className="mt-0.5 text-xs text-slate-500">
                                {formatDate(entry.date)}
                              </p>
                              <p className="mt-1 text-xs text-slate-400">
                                {truncate(entry.reflectionText, 80)}
                              </p>
                            </button>
                            <button
                              onClick={(e) => void handleDelete(entry.id, e)}
                              className="shrink-0 rounded p-1 text-slate-600 opacity-0 transition-opacity hover:text-red-400 group-hover:opacity-100"
                              aria-label="Delete entry"
                              type="button"
                              disabled={isDeleting}
                            >
                              🗑
                            </button>
                          </div>
                          {entry.aiResult && (
                            <div className="mt-2 flex flex-wrap gap-1">
                              {entry.aiResult.themes
                                .slice(0, 2)
                                .map((theme, i) => (
                                  <span
                                    key={i}
                                    className="rounded-full bg-amber-900/30 px-2 py-0.5 text-xs text-amber-400"
                                  >
                                    {theme}
                                  </span>
                                ))}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-700 px-5 py-3 text-center text-xs text-slate-600">
          {isSyncing
            ? "Syncing your archive…"
            : `${entries.length} reflection${entries.length !== 1 ? "s" : ""} ${
                source === "cloud"
                  ? "synced to your account"
                  : "saved locally on this device"
              }`}
        </div>
      </aside>
    </>
  );
}
