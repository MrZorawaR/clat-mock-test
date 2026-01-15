import { db } from "@/lib/db";
import { testAttempts } from "@/lib/schema/testAttempts";
import { testAnswers } from "@/lib/schema/testAnswers";
import { userModel } from "@/features/user/services/userModel";
import { questions } from "@/lib/schema/questions";
import { passages } from "@/lib/schema/passages";
import { subjects } from "@/lib/schema/subjects";
import { eq, asc } from "drizzle-orm";
import { requireAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function GET(req: Request) {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  try {
    const { searchParams } = new URL(req.url);
    const attemptId = searchParams.get("id");

    if (!attemptId)
      return Response.json(
        { message: "Invalid attempt id" },
        { status: 400 }
      );

    const rows = await db
      .select({
        attempt_id: testAttempts.id,
        score: testAttempts.score,
        total: testAttempts.total,
        created_at: testAttempts.createdAt,

        user_id: userModel.id,
        user_name: userModel.firstName,
        user_email: userModel.email,

        question_id: testAnswers.questionId,
        selected_option: testAnswers.selectedOption,
        correct_option: testAnswers.correctOption,

        question: questions.question,
        option_a: questions.optionA,
        option_b: questions.optionB,
        option_c: questions.optionC,
        option_d: questions.optionD,

        passage_id: passages.id,
        passage_content: passages.content,

        subject_name: subjects.name,
      })
      .from(testAttempts)
      .innerJoin(userModel, eq(userModel.id, testAttempts.userId))
      .innerJoin(testAnswers, eq(testAnswers.attemptId, testAttempts.id))
      .innerJoin(questions, eq(questions.id, testAnswers.questionId))
      .innerJoin(passages, eq(passages.id, questions.passageId))
      .innerJoin(subjects, eq(subjects.id, passages.subjectId))
      .where(eq(testAttempts.id, attemptId))
      .orderBy(asc(passages.id), asc(questions.id));

    return Response.json(rows);
  } catch (err) {
    console.error("GET single attempt error:", err);
    return errorResponse("Error fetching attempt details");
  }
}
