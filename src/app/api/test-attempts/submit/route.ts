import { db } from "@/lib/db";
import { testAttempts } from "@/lib/schema/testAttempts";
import { testAnswers } from "@/lib/schema/testAnswers";
import { questions } from "@/lib/schema/questions";
import { eq, inArray } from "drizzle-orm";
import { randomUUID } from "crypto";
import { requireAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

type AnswersPayload = {
  [questionId: string]: "A" | "B" | "C" | "D" | null;
};

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json();
    const answers: AnswersPayload | undefined = body.answers;
    const userId = session.user.id;

    if (!answers) {
      return Response.json(
        { message: "answers are required" },
        { status: 400 }
      );
    }

    const attemptId = randomUUID();

    await db.insert(testAttempts).values({
      id: attemptId,
      userId,
      score: "0.00",
      total: 0,
    });

    const entries = Object.entries(answers);
    if (!entries.length) {
      return Response.json({ message: "No answers provided" }, { status: 400 });
    }

    const questionIds = entries.map(([qId]) => Number(qId));

    const qRows = await db
      .select({
        id: questions.id,
        correct: questions.correctOption,
      })
      .from(questions)
      .where(inArray(questions.id, questionIds));

    const correctById: Record<number, string> = {};
    qRows.forEach((q) => {
      correctById[q.id] = q.correct;
    });

    let score = 0;
    const total = questionIds.length;

    const insertPayload = entries.map(([qIdStr, selected]) => {
      const qId = Number(qIdStr);
      const correct = correctById[qId] ?? null;

      if (selected === null) {
      } else if (selected === correct) {
        score += 1;
      } else {
        score -= 0.25;
      }

      return {
        attemptId,
        questionId: qId,
        selectedOption: selected,
        correctOption: correct,
      };
    });

    if (score < 0) score = 0;

    await db.insert(testAnswers).values(insertPayload);

    await db
      .update(testAttempts)
      .set({
        score: score.toFixed(2),
        total,
      })
      .where(eq(testAttempts.id, attemptId));

    return Response.json({
      message: "Submitted",
      attemptId,
      score,
      total,
    });
  } catch (err) {
    console.error("SUBMIT ERROR:", err);
    return errorResponse("Error submitting test");
  }
}
