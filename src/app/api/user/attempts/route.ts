import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { testAttempts } from "@/lib/schema/testAttempts";
import { eq, desc } from "drizzle-orm";
import { requireAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  try {
    const userId = session.user.id;

    const attempts = await db
      .select({
        attemptId: testAttempts.id,
        score: testAttempts.score,
        total: testAttempts.total,
        createdAt: testAttempts.createdAt,
      })
      .from(testAttempts)
      .where(eq(testAttempts.userId, userId))
      .orderBy(desc(testAttempts.createdAt));

    return NextResponse.json(attempts);
  } catch (err) {
    console.error("Fetch attempts error:", err);
    return errorResponse("Error fetching attempts");
  }
}
