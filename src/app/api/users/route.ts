import { db } from "@/lib/db";
import { userModel } from "@/features/user/services/userModel";
import { and, like, gte, lte, eq, sql, or } from "drizzle-orm";
import { randomUUID } from "crypto";
import { hash } from "bcrypt";
import { testAttempts } from "@/lib/schema/testAttempts";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const search = url.searchParams.get("search") || "";
    const from = url.searchParams.get("from");
    const to = url.searchParams.get("to");

    let whereClause: any[] = [];

    whereClause.push(eq(userModel.role, "student"));

    if (search) {
      whereClause.push(
        or(
          like(userModel.name, `%${search}%`),
          like(userModel.email, `%${search}%`),
          like(userModel.phoneNo, `%${search}%`)
        )
      );
    }

    if (from && to) {
      const f = new Date(from);
      const t = new Date(to);

      f.setHours(0, 0, 0, 0);
      t.setHours(23, 59, 59, 999);

      whereClause.push(
        gte(userModel.createdAt, f),
        lte(userModel.createdAt, t)
      );
    }

    const rows = await db
      .select({
        id: userModel.id,
        name: userModel.name,
        firstName: userModel.firstName,
        lastName: userModel.lastName,
        email: userModel.email,
        phoneNo: userModel.phoneNo,
        state: userModel.state,
        city: userModel.city,
        role: userModel.role,
        verified: userModel.verified,
        createdAt: userModel.createdAt,
        updatedAt: userModel.updatedAt,

        totalAttempts: sql<number>`COUNT(${testAttempts.id})`.as(
          "totalAttempts"
        ),
        avgScore: sql<number>`COALESCE(AVG(${testAttempts.score}), 0)`.as(
          "avgScore"
        ),
      })
      .from(userModel)
      .leftJoin(testAttempts, eq(testAttempts.userId, userModel.id))
      .where(and(...whereClause))
      .groupBy(userModel.id);

    return Response.json(rows);
  } catch (err) {
    console.error("GET users error:", err);
    return errorResponse("Error fetching users");
  }
}

export async function POST(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const { name, email, phone, state, city, password } = await req.json();

    if (!name || !email || !password) {
      return Response.json(
        { message: "Name, email & password required" },
        { status: 400 }
      );
    }

    const hashedPassword = await hash(password, 10);

    await db.insert(userModel).values({
      id: randomUUID(),
      name,
      email,
      phoneNo: phone,
      state,
      city,
      password: hashedPassword,
      role: "student",
    });

    return Response.json({ message: "User created successfully!" });
  } catch (err) {
    console.error("POST users error:", err);
    return errorResponse("Error creating user");
  }
}

export async function DELETE(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return Response.json({ message: "User ID required" }, { status: 400 });
    }

    await db.delete(userModel).where(eq(userModel.id, id));

    return Response.json({ message: "User deleted successfully!" });
  } catch (err) {
    console.error("DELETE users error:", err);
    return errorResponse("Error deleting user");
  }
}
