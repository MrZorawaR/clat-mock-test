import { db } from "@/lib/db";
import { testAttempts } from "@/lib/schema/testAttempts";
import { userModel } from "@/features/user/services/userModel";
import { desc, eq } from "drizzle-orm";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function GET() {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const rows = await db
      .select({
        attempt_id: testAttempts.id,
        score: testAttempts.score,
        total: testAttempts.total,
        created_at: testAttempts.createdAt,

        user_id: userModel.id,
        name: userModel.firstName,
        email: userModel.email,
      })
      .from(testAttempts)
      .innerJoin(userModel, eq(userModel.id, testAttempts.userId))
      .orderBy(desc(testAttempts.createdAt));

    return Response.json(rows);
  } catch (err) {
    console.error("GET test-attempts error:", err);
    return errorResponse("Error fetching test attempts");
  }
}
