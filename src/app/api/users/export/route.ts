import { db } from "@/lib/db";
import { userModel } from "@/features/user/services/userModel";
import { and, gte, lte, eq } from "drizzle-orm";
import { requireAdminAuth, unauthorizedResponse, errorResponse } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const session = await requireAdminAuth();
  if (!session) return unauthorizedResponse();

  try {
    const url = new URL(req.url);
    const from = url.searchParams.get("from");
    const to = url.searchParams.get("to");

    let whereClause: any[] = [];

    whereClause.push(eq(userModel.role, "student"));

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
      .select()
      .from(userModel)
      .where(and(...whereClause));

    let csv = "Name,Email,Phone,State,City,Created At\n";

    rows.forEach((u) => {
      csv += `${u.firstName ?? ""} ${u.lastName ?? ""},${u.email ?? ""},${u.phoneNo ?? ""},${
        u.state ?? ""
      },${u.city ?? ""},${u.createdAt?.toISOString() ?? ""}\n`;
    });

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=users.csv",
      },
    });
  } catch (err) {
    console.error("Export users error:", err);
    return errorResponse("Error exporting CSV");
  }
}
