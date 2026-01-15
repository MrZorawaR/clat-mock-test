import { db } from "@/lib/db";
import { passages } from "@/lib/schema/passages";
import { questions } from "@/lib/schema/questions";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function POST(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json();
    const { subjectId, passage, questions: qs } = body;

    if (!subjectId || !passage || !qs?.length) {
      return Response.json(
        { message: "Missing subjectId, passage or questions" },
        { status: 400 }
      );
    }

    const [newPassage] = await db
      .insert(passages)
      .values({
        subjectId,
        content: passage,
      })
      .$returningId();

    const passageId = newPassage.id;

    const bulkData = qs.map((q: any) => ({
      passageId,
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctOption: q.correctOption,
    }));

    await db.insert(questions).values(bulkData);

    return Response.json({
      message: "Bulk questions uploaded successfully!",
      passageId,
      totalQuestions: qs.length,
    });
  } catch (err) {
    console.error("Bulk upload error:", err);
    return errorResponse("Bulk upload failed");
  }
}
