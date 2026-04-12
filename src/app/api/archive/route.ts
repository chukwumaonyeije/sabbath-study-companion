import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import type { ReflectionEntry } from "@/types";
import {
  importEntriesForUser,
  listEntriesForUser,
  upsertEntryForUser,
} from "@/lib/db/server";

function unauthorized() {
  return NextResponse.json({ error: "Please sign in." }, { status: 401 });
}

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return unauthorized();
  }

  try {
    const entries = await listEntriesForUser(userId);
    return NextResponse.json({ success: true, data: entries });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Archive sync is not available right now.";

    return NextResponse.json({ error: message }, { status: 503 });
  }
}

export async function POST(request: Request) {
  const { userId } = await auth();

  if (!userId) {
    return unauthorized();
  }

  try {
    const body = (await request.json()) as {
      entry?: ReflectionEntry;
      entries?: ReflectionEntry[];
    };

    if (Array.isArray(body.entries)) {
      const imported = await importEntriesForUser(userId, body.entries);
      return NextResponse.json({
        success: true,
        data: imported,
      });
    }

    if (!body.entry) {
      return NextResponse.json(
        { error: "Archive entry payload is required." },
        { status: 400 }
      );
    }

    const saved = await upsertEntryForUser(userId, body.entry);
    return NextResponse.json({ success: true, data: saved });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Archive sync is not available right now.";

    return NextResponse.json({ error: message }, { status: 503 });
  }
}
