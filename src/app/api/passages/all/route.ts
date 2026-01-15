import { db } from "@/lib/db";
import { passages } from "@/lib/schema/passages";
import { subjects } from "@/lib/schema/subjects";
import { desc, eq } from "drizzle-orm";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function GET() {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const rows = await db
      .select({
        id: passages.id,
        content: passages.content,
        subject_id: passages.subjectId,
        subject_name: subjects.name,
      })
      .from(passages)
      .leftJoin(subjects, eq(passages.subjectId, subjects.id))
      .orderBy(desc(passages.id));

    return Response.json(rows);
  } catch (err) {
    console.error("GET passages error:", err);
    return errorResponse("Error fetching passages");
  }
}
