// ============================================================
// Sabbath Study Companion — Archive / Storage Service
//
// Phase 1: Uses browser localStorage for zero-setup persistence.
// Phase 2: Swap this module for a Supabase client to get
//           cross-device sync and user accounts.
//
// All functions are synchronous wrappers around localStorage.
// ============================================================

import type { ReflectionEntry } from "@/types";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "sabbath_study_companion_entries";
const MAX_STORED_ENTRIES = 100;

function isClient(): boolean {
  return typeof window !== "undefined";
}

export function getAllEntries(): ReflectionEntry[] {
  if (!isClient()) return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ReflectionEntry[];
  } catch {
    return [];
  }
}

export function saveEntry(
  entry: Omit<ReflectionEntry, "id" | "createdAt">
): ReflectionEntry {
  const newEntry: ReflectionEntry = {
    ...entry,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
  };

  const existing = getAllEntries();
  const updated = [newEntry, ...existing].slice(0, MAX_STORED_ENTRIES);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return newEntry;
}

export function updateEntry(
  id: string,
  updates: Partial<ReflectionEntry>
): ReflectionEntry | null {
  const entries = getAllEntries();
  const index = entries.findIndex((e) => e.id === id);
  if (index === -1) return null;

  entries[index] = { ...entries[index], ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  return entries[index];
}

export function deleteEntry(id: string): void {
  const entries = getAllEntries().filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function getEntryById(id: string): ReflectionEntry | null {
  return getAllEntries().find((e) => e.id === id) ?? null;
}

// Group entries by month for the calendar/archive view
export function getEntriesByMonth(): Record<string, ReflectionEntry[]> {
  const entries = getAllEntries();
  return entries.reduce(
    (acc, entry) => {
      const monthKey = entry.date.substring(0, 7); // "YYYY-MM"
      if (!acc[monthKey]) acc[monthKey] = [];
      acc[monthKey].push(entry);
      return acc;
    },
    {} as Record<string, ReflectionEntry[]>
  );
}
