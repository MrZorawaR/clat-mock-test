import { db } from "@/lib/db";
import { subjects } from "@/lib/schema/subjects";
import { passages } from "@/lib/schema/passages";
import { questions } from "@/lib/schema/questions";
import { eq, inArray } from "drizzle-orm";
import { requireAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function POST(req: Request) {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json().catch(() => ({}));
    let subjectIds: number[] | undefined = body.subjectIds;

    if (!subjectIds || subjectIds.length === 0) {
      const subjectRows = await db
        .select({ id: subjects.id })
        .from(subjects)
        .orderBy(subjects.id)
        .limit(5);

      if (!subjectRows.length) {
        return Response.json({ message: "No subjects found" }, { status: 400 });
      }

      subjectIds = subjectRows.map((s) => s.id);
    }

    const rows = await db
      .select({
        id: questions.id,
        passage_id: passages.id,
        question: questions.question,
        option_a: questions.optionA,
        option_b: questions.optionB,
        option_c: questions.optionC,
        option_d: questions.optionD,
        correct_option: questions.correctOption,

        subject_id: passages.subjectId,
        passage_content: passages.content,
      })
      .from(questions)
      .innerJoin(passages, eq(passages.id, questions.passageId))
      .where(inArray(passages.subjectId, subjectIds));

    if (!rows.length) {
      return Response.json(
        { message: "No questions found for subjects" },
        { status: 400 }
      );
    }

    const bySubject: Record<number, typeof rows> = {};
    for (const q of rows) {
      if (!bySubject[q.subject_id]) bySubject[q.subject_id] = [];
      bySubject[q.subject_id].push(q);
    }

    const perSubjectMap: Record<number, number> = {
      1: 28,
      2: 31,
      5: 27,
      3: 24,
      4: 10,
    };

    const selectedPerSubject: (typeof rows)[] = [];

    for (const sid of subjectIds) {
      const list = bySubject[sid] || [];
      if (!list.length) continue;

      const shuffled = shuffle(list);

      const needed = perSubjectMap[sid] ?? 0;
      const picked = shuffled.slice(0, Math.min(needed, shuffled.length));

      selectedPerSubject.push(picked);
    }

    let selected = selectedPerSubject.flat();

    if (!selected.length) {
      return Response.json(
        { message: "Not enough questions" },
        { status: 400 }
      );
    }

    const requiredOrder = [1, 2, 5, 3, 4];

    const finalOrdered: typeof rows = [];

    for (const sid of requiredOrder) {
      const subjectQs = selected.filter((q) => q.subject_id === sid);
      if (!subjectQs.length) continue;

      const passMap: Record<number, typeof subjectQs> = {};

      for (const q of subjectQs) {
        if (!passMap[q.passage_id]) passMap[q.passage_id] = [];
        passMap[q.passage_id].push(q);
      }

      const sortedPassages = Object.keys(passMap)
        .map(Number)
        .sort((a, b) => a - b);

      for (const pid of sortedPassages) {
        const qList = passMap[pid].sort((a, b) => a.id - b.id);
        finalOrdered.push(...qList);
      }
    }

    const responseQuestions = finalOrdered.map((q, idx) => ({
      index: idx + 1,
      questionId: q.id,
      passageId: q.passage_id,
      subjectId: q.subject_id,
      passage: q.passage_content,
      question: q.question,
      options: {
        A: q.option_a,
        B: q.option_b,
        C: q.option_c,
        D: q.option_d,
      },
    }));

    return Response.json({
      message: "Test generated",
      totalQuestions: finalOrdered.length,
      subjectIds,
      questions: responseQuestions,
    });
  } catch (err) {
    console.error("Test generate error:", err);
    return errorResponse("Error generating test");
  }
}
