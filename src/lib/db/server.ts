import "server-only";

import { neon } from "@neondatabase/serverless";
import type { AIResult, ReflectionEntry } from "@/types";

const MAX_STORED_ENTRIES = 100;

let initPromise: Promise<void> | null = null;

type ReflectionRow = {
  id: string;
  user_id: string;
  date: string;
  lesson_context: string;
  reflection_text: string;
  ai_result: AIResult | string | null;
  created_at: string | Date;
};

function getDatabaseUrl() {
  return process.env.DATABASE_URL?.trim() || process.env.POSTGRES_URL?.trim();
}

function getSql() {
  const databaseUrl = getDatabaseUrl();

  if (!databaseUrl) {
    throw new Error(
      "Database sync is not configured. Add DATABASE_URL (or POSTGRES_URL) to enable cross-device archive sync."
    );
  }

  return neon(databaseUrl);
}

async function ensureTable() {
  if (!initPromise) {
    initPromise = (async () => {
      const sql = getSql();

      await sql`
        CREATE TABLE IF NOT EXISTS reflections (
          user_id TEXT NOT NULL,
          id TEXT NOT NULL,
          date TEXT NOT NULL,
          lesson_context TEXT NOT NULL DEFAULT '',
          reflection_text TEXT NOT NULL,
          ai_result JSONB,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          PRIMARY KEY (user_id, id)
        )
      `;

      await sql`
        CREATE INDEX IF NOT EXISTS reflections_user_created_at_idx
        ON reflections (user_id, created_at DESC)
      `;
    })();
  }

  return initPromise;
}

function normalizeAIResult(value: ReflectionRow["ai_result"]): AIResult | null {
  if (!value) {
    return null;
  }

  if (typeof value === "string") {
    try {
      return JSON.parse(value) as AIResult;
    } catch {
      return null;
    }
  }

  return value;
}

function mapReflectionRow(row: ReflectionRow): ReflectionEntry {
  return {
    id: row.id,
    date: row.date,
    lessonContext: row.lesson_context,
    reflectionText: row.reflection_text,
    aiResult: normalizeAIResult(row.ai_result),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : new Date(row.created_at).toISOString(),
  };
}

export async function listEntriesForUser(userId: string) {
  await ensureTable();
  const sql = getSql();

  const rows = (await sql`
    SELECT id, user_id, date, lesson_context, reflection_text, ai_result, created_at
    FROM reflections
    WHERE user_id = ${userId}
    ORDER BY created_at DESC
    LIMIT ${MAX_STORED_ENTRIES}
  `) as ReflectionRow[];

  return rows.map(mapReflectionRow);
}

export async function upsertEntryForUser(
  userId: string,
  entry: ReflectionEntry
) {
  await ensureTable();
  const sql = getSql();

  await sql`
    INSERT INTO reflections (
      user_id,
      id,
      date,
      lesson_context,
      reflection_text,
      ai_result,
      created_at
    )
    VALUES (
      ${userId},
      ${entry.id},
      ${entry.date},
      ${entry.lessonContext},
      ${entry.reflectionText},
      ${JSON.stringify(entry.aiResult)},
      ${entry.createdAt}
    )
    ON CONFLICT (user_id, id) DO UPDATE SET
      date = EXCLUDED.date,
      lesson_context = EXCLUDED.lesson_context,
      reflection_text = EXCLUDED.reflection_text,
      ai_result = EXCLUDED.ai_result,
      created_at = EXCLUDED.created_at
  `;

  return entry;
}

export async function importEntriesForUser(
  userId: string,
  entries: ReflectionEntry[]
) {
  for (const entry of entries.slice(0, MAX_STORED_ENTRIES)) {
    await upsertEntryForUser(userId, entry);
  }

  return listEntriesForUser(userId);
}

export async function deleteEntryForUser(userId: string, id: string) {
  await ensureTable();
  const sql = getSql();

  await sql`
    DELETE FROM reflections
    WHERE user_id = ${userId} AND id = ${id}
  `;
}
