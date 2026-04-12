import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { deleteEntryForUser } from "@/lib/db/server";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function DELETE(_: Request, context: RouteContext) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    await deleteEntryForUser(userId, id);
    return NextResponse.json({ success: true, data: true });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Archive sync is not available right now.";

    return NextResponse.json({ error: message }, { status: 503 });
  }
}
