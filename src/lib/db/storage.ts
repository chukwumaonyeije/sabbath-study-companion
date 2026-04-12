"use client";

// ============================================================
// Sabbath Study Companion — Archive Client Storage
//
// Uses the signed-in user's synced archive API when available,
// and falls back to browser localStorage until database sync is
// configured. Existing local entries can be imported into the
// synced archive after sign-in.
// ============================================================

import type { ReflectionEntry } from "@/types";
import { v4 as uuidv4 } from "uuid";

export type ArchiveSource = "cloud" | "local";

export type ArchiveSnapshot = {
  entries: ReflectionEntry[];
  source: ArchiveSource;
};

const STORAGE_KEY = "sabbath_study_companion_entries";
const MIGRATION_KEY_PREFIX = "sabbath_study_companion_archive_migrated";
const MAX_STORED_ENTRIES = 100;

function isClient(): boolean {
  return typeof window !== "undefined";
}

function sortEntries(entries: ReflectionEntry[]) {
  return [...entries].sort((a, b) => {
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

function getStoredLocalEntries(): ReflectionEntry[] {
  if (!isClient()) return [];

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return sortEntries(JSON.parse(raw) as ReflectionEntry[]);
  } catch {
    return [];
  }
}

function setStoredLocalEntries(entries: ReflectionEntry[]) {
  if (!isClient()) return;
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(sortEntries(entries).slice(0, MAX_STORED_ENTRIES))
  );
}

function saveLocalEntry(entry: ReflectionEntry) {
  const updated = [entry, ...getStoredLocalEntries()].slice(0, MAX_STORED_ENTRIES);
  setStoredLocalEntries(updated);
  return entry;
}

function deleteLocalEntry(id: string) {
  setStoredLocalEntries(getStoredLocalEntries().filter((entry) => entry.id !== id));
}

async function parseApiJson<T>(response: Response) {
  const json = (await response.json()) as { data?: T; error?: string };

  if (!response.ok || !("data" in json)) {
    throw new Error(json.error || "Archive request failed.");
  }

  return json.data as T;
}

export function getLocalEntries() {
  return getStoredLocalEntries();
}

export function clearLocalEntries() {
  if (!isClient()) return;
  localStorage.removeItem(STORAGE_KEY);
}

export function hasMigratedLocalEntries(userId: string) {
  if (!isClient()) return false;
  return localStorage.getItem(`${MIGRATION_KEY_PREFIX}:${userId}`) === "true";
}

export function markLocalEntriesMigrated(userId: string) {
  if (!isClient()) return;
  localStorage.setItem(`${MIGRATION_KEY_PREFIX}:${userId}`, "true");
}

export async function getArchiveSnapshot(): Promise<ArchiveSnapshot> {
  try {
    const response = await fetch("/api/archive", {
      method: "GET",
      cache: "no-store",
    });

    const entries = await parseApiJson<ReflectionEntry[]>(response);
    return {
      entries: sortEntries(entries),
      source: "cloud",
    };
  } catch {
    return {
      entries: getStoredLocalEntries(),
      source: "local",
    };
  }
}

export async function saveEntry(
  entry: Omit<ReflectionEntry, "id" | "createdAt">
): Promise<{ entry: ReflectionEntry; source: ArchiveSource }> {
  const archiveEntry: ReflectionEntry = {
    ...entry,
    id: uuidv4(),
    createdAt: new Date().toISOString(),
  };

  try {
    const response = await fetch("/api/archive", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entry: archiveEntry }),
    });

    const saved = await parseApiJson<ReflectionEntry>(response);
    return { entry: saved, source: "cloud" };
  } catch {
    return { entry: saveLocalEntry(archiveEntry), source: "local" };
  }
}

export async function importEntries(entries: ReflectionEntry[]) {
  const response = await fetch("/api/archive", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ entries }),
  });

  return parseApiJson<ReflectionEntry[]>(response);
}

export async function deleteEntry(id: string): Promise<ArchiveSource> {
  try {
    const response = await fetch(`/api/archive/${id}`, {
      method: "DELETE",
    });

    await parseApiJson(response);
    return "cloud";
  } catch {
    deleteLocalEntry(id);
    return "local";
  }
}
