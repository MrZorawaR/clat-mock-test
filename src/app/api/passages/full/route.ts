import { db } from "@/lib/db";
import { passages } from "@/lib/schema/passages";
import { questions } from "@/lib/schema/questions";
import { eq } from "drizzle-orm";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function GET(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  const url = new URL(req.url);
  const idParam = url.searchParams.get("id");

  if (!idParam) {
    return Response.json(
      { message: "id query param is required" },
      { status: 400 }
    );
  }

  const passageId = Number(idParam);
  if (Number.isNaN(passageId)) {
    return Response.json({ message: "id must be a number" }, { status: 400 });
  }

  try {
    const passageRows = await db
      .select()
      .from(passages)
      .where(eq(passages.id, passageId));

    if (!passageRows.length) {
      return Response.json({ message: "Passage not found" }, { status: 404 });
    }

    const passage = passageRows[0];

    const questionRows = await db
      .select({
        id: questions.id,
        question: questions.question,
        optionA: questions.optionA,
        optionB: questions.optionB,
        optionC: questions.optionC,
        optionD: questions.optionD,
        correctOption: questions.correctOption,
      })
      .from(questions)
      .where(eq(questions.passageId, passageId))
      .orderBy(questions.id);

    return Response.json({
      id: passage.id,
      subjectId: passage.subjectId,
      passage: passage.content,
      questions: questionRows,
    });
  } catch (err) {
    console.error("GET passage full error:", err);
    return errorResponse("Error fetching passage");
  }
}

export async function POST(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json();
    const { subjectId, passage, questions: qs } = body;

    if (!subjectId || !passage || !qs?.length) {
      return Response.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    const [result] = await db
      .insert(passages)
      .values({
        subjectId,
        content: passage,
      })
      .$returningId();

    const passageId = result.id;

    const bulk = qs.map((q: any) => ({
      passageId,
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctOption: q.correctOption,
    }));

    await db.insert(questions).values(bulk);

    return Response.json({
      message: "Passage & questions created!",
      passageId,
    });
  } catch (err) {
    console.error("POST passage error:", err);
    return errorResponse("Error creating passage");
  }
}

export async function PUT(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json();
    const { passageId, subjectId, passage, questions: qs } = body;

    if (!passageId || !subjectId || !passage || !qs?.length) {
      return Response.json(
        { message: "Missing required fields" },
        { status: 400 }
      );
    }

    await db
      .update(passages)
      .set({
        subjectId,
        content: passage,
      })
      .where(eq(passages.id, passageId));

    await db.delete(questions).where(eq(questions.passageId, passageId));

    const bulk = qs.map((q: any) => ({
      passageId,
      question: q.question,
      optionA: q.optionA,
      optionB: q.optionB,
      optionC: q.optionC,
      optionD: q.optionD,
      correctOption: q.correctOption,
    }));

    await db.insert(questions).values(bulk);

    return Response.json({ message: "Passage & questions updated!" });
  } catch (err) {
    console.error("PUT passage error:", err);
    return errorResponse("Error updating passage");
  }
}

export async function DELETE(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const idParam = url.searchParams.get("id");

    if (!idParam) {
      return Response.json(
        { message: "id query param is required" },
        { status: 400 }
      );
    }

    const passageId = Number(idParam);

    await db.delete(questions).where(eq(questions.passageId, passageId));
    await db.delete(passages).where(eq(passages.id, passageId));

    return Response.json({ message: "Passage deleted!" });
  } catch (err) {
    console.error("DELETE passage error:", err);
    return errorResponse("Error deleting passage");
  }
}
