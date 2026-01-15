import { db } from "@/lib/db";
import { subjects } from "@/lib/schema/subjects";
import { desc, eq } from "drizzle-orm";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export async function GET() {
  try {
    const rows = await db.select().from(subjects).orderBy(desc(subjects.id));
    return Response.json(rows);
  } catch (err) {
    console.error("GET subjects error:", err);
    return errorResponse("Error fetching subjects");
  }
}

export async function POST(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const body = await req.json();
    const { name } = body;

    if (!name?.trim()) {
      return Response.json({ message: "Name is required" }, { status: 400 });
    }

    await db.insert(subjects).values({ name: name.trim() });

    return Response.json({ message: "Subject added successfully!" });
  } catch (err) {
    console.error("POST subject error:", err);
    return errorResponse("Error adding subject");
  }
}

export async function PUT(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    const body = await req.json();
    const { name } = body;

    if (!id) {
      return Response.json({ message: "Subject ID required" }, { status: 400 });
    }

    if (!name?.trim()) {
      return Response.json({ message: "Name is required" }, { status: 400 });
    }

    await db
      .update(subjects)
      .set({ name: name.trim() })
      .where(eq(subjects.id, Number(id)));

    return Response.json({ message: "Subject updated successfully!" });
  } catch (err) {
    console.error("PUT subject error:", err);
    return errorResponse("Error updating subject");
  }
}

export async function DELETE(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    if (!id) {
      return Response.json({ message: "Subject ID required" }, { status: 400 });
    }

    await db.delete(subjects).where(eq(subjects.id, Number(id)));

    return Response.json({ message: "Subject deleted successfully!" });
  } catch (err: any) {
    console.error("DELETE subject error:", err);

    if (err?.code === "ER_ROW_IS_REFERENCED_2") {
      return Response.json(
        { message: "You cannot delete a subject that has assigned questions." },
        { status: 400 }
      );
    }

    return errorResponse("Error deleting subject");
  }
}
