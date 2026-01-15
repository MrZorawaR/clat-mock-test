import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { userModel } from "@/features/user/services/userModel";
import { eq } from "drizzle-orm";
import { hash } from "bcrypt";
import { randomUUID } from "crypto";
import { requireAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function GET(req: Request) {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const email = searchParams.get("email");

  if (!id && !email) {
    return NextResponse.json(
      { error: "id or email query param is required" },
      { status: 400 }
    );
  }

  try {
    const query = db.select().from(userModel);
    const rows = id
      ? await query.where(eq(userModel.id, id))
      : await query.where(eq(userModel.email, email as string));

    const user = rows[0];

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const { password, ...safeUser } = user;

    return NextResponse.json(safeUser, { status: 200 });
  } catch (err) {
    console.error("GET user error:", err);
    return errorResponse();
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const {
      firstName = "",
      lastName = "",
      email,
      password,
      phoneNo = "",
      state = "",
      city = "",
    } = body ?? {};

    if (!email || typeof email !== "string") {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    if (!password || typeof password !== "string") {
      return NextResponse.json({ error: "Password is required" }, { status: 400 });
    }

    const existingRows = await db
      .select()
      .from(userModel)
      .where(eq(userModel.email, email));
    const existing = existingRows[0];

    if (existing) {
      return NextResponse.json({ error: "User already exists" }, { status: 409 });
    }

    const hashedPassword = await hash(password, 10);
    const id = randomUUID();
    const now = new Date();

    const newUser = {
      id,
      firstName,
      lastName,
      email,
      password: hashedPassword,
      phoneNo,
      state,
      city,
      role: "student",
      createdAt: now,
      updatedAt: now,
    };

    await db.insert(userModel).values(newUser);

    const { password: _, ...safeUser } = newUser;

    return NextResponse.json(safeUser, { status: 201 });
  } catch (err) {
    console.error("POST user error:", err);
    return errorResponse();
  }
}

export async function PUT(req: Request) {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json();

    const {
      id,
      email,
      firstName,
      lastName,
      password,
      phoneNo,
      state,
      city,
    } = body ?? {};

    if (!id && !email) {
      return NextResponse.json(
        { error: "id or email is required to update a user" },
        { status: 400 }
      );
    }

    const query = db.select().from(userModel);
    const rows = id
      ? await query.where(eq(userModel.id, id))
      : await query.where(eq(userModel.email, email as string));

    const existing = rows[0];

    if (!existing) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const isOwnProfile = existing.id === session.user.id;
    const isAdmin = session.user.role === "admin" || session.user.role === "superadmin";

    if (!isOwnProfile && !isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const updateData: Partial<typeof userModel.$inferInsert> = {
      updatedAt: new Date(),
    };

    if (typeof firstName === "string") updateData.firstName = firstName;
    if (typeof lastName === "string") updateData.lastName = lastName;
    if (typeof phoneNo === "string") updateData.phoneNo = phoneNo;
    if (typeof state === "string") updateData.state = state;
    if (typeof city === "string") updateData.city = city;
    if (typeof email === "string") updateData.email = email;
    if (typeof password === "string" && password.length > 0) {
      updateData.password = await hash(password, 10);
    }

    if (Object.keys(updateData).length === 1) {
      return NextResponse.json(
        { error: "No updatable fields provided" },
        { status: 400 }
      );
    }

    const whereClause = id
      ? eq(userModel.id, id as string)
      : eq(userModel.email, (email ?? existing.email) as string);

    await db.update(userModel).set(updateData).where(whereClause);

    const updatedRows = await db
      .select()
      .from(userModel)
      .where(eq(userModel.id, id ?? existing.id));
    const updated = updatedRows[0];

    const { password: _, ...safeUser } = updated;

    return NextResponse.json(safeUser, { status: 200 });
  } catch (err) {
    console.error("PUT user error:", err);
    return errorResponse();
  }
}

export async function DELETE(req: Request) {
  const session = await requireAuth();
  if (!session) return unauthorizedResponse();

  try {
    const { searchParams } = new URL(req.url);
    const idFromQuery = searchParams.get("id");
    const body = req.body ? await req.json().catch(() => null) : null;
    const idFromBody = body?.id as string | undefined;
    const emailFromBody = body?.email as string | undefined;

    const id = idFromQuery ?? idFromBody;
    const email = emailFromBody;

    if (!id && !email) {
      return NextResponse.json(
        { error: "id or email is required to delete a user" },
        { status: 400 }
      );
    }

    const query = db.select().from(userModel);
    const rows = id
      ? await query.where(eq(userModel.id, id))
      : await query.where(eq(userModel.email, email as string));

    const existing = rows[0];

    if (!existing) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    const isOwnProfile = existing.id === session.user.id;
    const isAdmin = session.user.role === "admin" || session.user.role === "superadmin";

    if (!isOwnProfile && !isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const whereClause = id
      ? eq(userModel.id, id as string)
      : eq(userModel.email, email as string);

    await db.delete(userModel).where(whereClause);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err) {
    console.error("DELETE user error:", err);
    return errorResponse();
  }
}