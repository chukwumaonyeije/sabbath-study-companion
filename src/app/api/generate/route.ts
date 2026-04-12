// ============================================================
// Sabbath Study Companion — /api/generate Route
//
// This is the secure server-side API endpoint that receives
// the user's reflection and calls the AI service. The OpenAI
// API key never leaves the server.
// ============================================================

import { NextRequest, NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { generateSabbathInsights } from "@/lib/ai/service";
import { isAllowedEmail, isOwnerEmail } from "@/lib/auth/owner";
import { enforceNonOwnerGenerationRateLimit } from "@/lib/auth/rate-limit";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  try {
    const { userId } = await auth();

    if (!userId) {
      return NextResponse.json(
        { error: "Please sign in before generating insights." },
        { status: 401 }
      );
    }

    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress ?? null;

    if (!isAllowedEmail(email)) {
      return NextResponse.json(
        {
          error:
            "This account is not approved for AI generation yet. Please contact the app owner.",
        },
        { status: 403 }
      );
    }

    if (!isOwnerEmail(email)) {
      const rateLimitResponse = await enforceNonOwnerGenerationRateLimit({
        request,
        identifier: userId,
      });

      if (rateLimitResponse) {
        return rateLimitResponse;
      }
    }

    const body = await request.json();
    const { lessonContext, reflectionText } = body as {
      lessonContext: string;
      reflectionText: string;
    };

    // --- Input Validation ---
    if (!reflectionText || typeof reflectionText !== "string") {
      return NextResponse.json(
        { error: "Reflection text is required." },
        { status: 400 }
      );
    }

    const trimmedText = reflectionText.trim();

    if (trimmedText.length < 20) {
      return NextResponse.json(
        {
          error:
            "Your reflection is too short. Please write at least a sentence or two for meaningful insights.",
        },
        { status: 400 }
      );
    }

    if (trimmedText.length > 5000) {
      return NextResponse.json(
        {
          error:
            "Your reflection is too long. Please limit your notes to 5,000 characters.",
        },
        { status: 400 }
      );
    }

    // --- AI Generation ---
    const aiResult = await generateSabbathInsights(
      lessonContext?.trim() || "",
      trimmedText
    );

    return NextResponse.json({ success: true, data: aiResult });
  } catch (error: unknown) {
    console.error("[/api/generate] Error:", error);

    const message =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred. Please try again.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
