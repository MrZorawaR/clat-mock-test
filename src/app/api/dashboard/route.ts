import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { userModel } from "@/features/user/services/userModel";
import { sql, eq, and, gte, lte, desc } from "drizzle-orm";
import { testAttempts } from "@/lib/schema/testAttempts";
import { subjects } from "@/lib/schema/subjects";
import { questions } from "@/lib/schema/questions";
import { passages } from "@/lib/schema/passages";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const from = url.searchParams.get("from");
    const to = url.searchParams.get("to");
    const passThreshold = Number(url.searchParams.get("passThreshold") ?? 40);

    const whereDateClauses: any[] = [];
    if (from && to) {
      const f = new Date(from);
      const t = new Date(to);
      f.setHours(0, 0, 0, 0);
      t.setHours(23, 59, 59, 999);
      whereDateClauses.push(gte(testAttempts.createdAt, f));
      whereDateClauses.push(lte(testAttempts.createdAt, t));
    }

    const attemptsWhere = whereDateClauses.length
      ? and(...whereDateClauses)
      : undefined;

    const totalUsersRes = await db
      .select({
        totalAll: sql`COUNT(${userModel.id})`,
        totalStudents: sql`SUM(CASE WHEN ${userModel.role} = 'student' THEN 1 ELSE 0 END)`,
      })
      .from(userModel);

    const totalAll = Number(totalUsersRes[0]?.totalAll ?? 0);
    const totalStudents = Number(totalUsersRes[0]?.totalStudents ?? 0);

    const testsRes = await db
      .select({
        totalTests: sql`COUNT(${testAttempts.id})`,
        avgScore: sql`COALESCE(AVG(${testAttempts.score}), 0)`,
        passCount: sql`SUM(CASE WHEN ${testAttempts.score} >= ${sql.raw(
          String(passThreshold)
        )} THEN 1 ELSE 0 END)`,
      })
      .from(testAttempts)
      .where(attemptsWhere);

    const totalTests = Number(testsRes[0]?.totalTests ?? 0);
    const avgScore = Number(Number(testsRes[0]?.avgScore ?? 0).toFixed(2));
    const passCount = Number(testsRes[0]?.passCount ?? 0);
    const passRate = totalTests
      ? Math.round((passCount / totalTests) * 10000) / 100
      : 0;

    const usersWhoAttemptedRes = await db
      .select({ count: sql`COUNT(DISTINCT ${testAttempts.userId})` })
      .from(testAttempts)
      .where(attemptsWhere);

    const usersWhoAttempted = Number(usersWhoAttemptedRes[0]?.count ?? 0);
    const avgAttemptsPerUser = usersWhoAttempted
      ? Number((totalTests / usersWhoAttempted).toFixed(2))
      : 0;

    const recentAttempts = await db
      .select({
        id: testAttempts.id,
        userId: testAttempts.userId,
        score: testAttempts.score,
        total: testAttempts.total,
        createdAt: testAttempts.createdAt,
        userName: sql`(SELECT first_name FROM users WHERE users.id = ${testAttempts.userId} LIMIT 1)`,
        userEmail: sql`(SELECT email FROM users WHERE users.id = ${testAttempts.userId} LIMIT 1)`,
      })
      .from(testAttempts)
      .where(attemptsWhere)
      .orderBy(desc(testAttempts.createdAt))
      .limit(5);

    const subjectsCountRes = await db
      .select({ count: sql`COUNT(${subjects.id})` })
      .from(subjects);

    const subjectsCount = Number(subjectsCountRes[0]?.count ?? 0);

    const qCount = sql<number>`COUNT(${questions.id})`.as("questionCount");

    const questionsPerSubject = await db
      .select({
        subjectId: subjects.id,
        subjectName: subjects.name,
        questionCount: qCount,
      })
      .from(questions)
      .leftJoin(passages, eq(questions.passageId, passages.id))
      .leftJoin(subjects, eq(passages.subjectId, subjects.id))
      .groupBy(subjects.id)
      .orderBy(qCount);

    return NextResponse.json({
      totals: {
        totalAll,
        totalStudents,
        totalTests,
        avgScore,
        passCount,
        passRate,
        avgAttemptsPerUser,
        subjectsCount,
      },
      recentAttempts,
      questionsPerSubject,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Dashboard API error:", err);
    return errorResponse("Error building dashboard");
  }
}
