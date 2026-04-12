import "server-only";

import { checkRateLimit } from "@vercel/firewall";
import { NextRequest, NextResponse } from "next/server";

type NonOwnerRateLimitArgs = {
  request: NextRequest;
  identifier: string;
};

export async function enforceNonOwnerGenerationRateLimit({
  request,
  identifier,
}: NonOwnerRateLimitArgs) {
  const rateLimitId = process.env.VERCEL_RATE_LIMIT_GENERATE_ID?.trim();

  if (!rateLimitId) {
    return NextResponse.json(
      {
        error:
          "Non-owner rate limiting is not configured yet. Add VERCEL_RATE_LIMIT_GENERATE_ID before allowing additional users.",
      },
      { status: 503 }
    );
  }

  const { rateLimited } = await checkRateLimit(rateLimitId, {
    request,
    rateLimitKey: identifier,
  });

  if (!rateLimited) {
    return null;
  }

  return NextResponse.json(
    {
      error:
        "You have reached the current generation limit for this account. Please wait and try again later.",
    },
    { status: 429 }
  );
}
