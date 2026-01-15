import { getServerSession } from "next-auth";
import { authOptions } from "@/config/authOptions";

export async function getAuthSession() {
  return await getServerSession(authOptions);
}

export async function requireAuth() {
  const session = await getAuthSession();
  if (!session?.user?.id) {
    return null;
  }
  return session;
}

export async function requireAdminAuth() {
  const session = await requireAuth();
  if (!session) return null;
  const role = session.user.role;
  if (role !== "admin" && role !== "superadmin") {
    return null;
  }
  return session;
}

export function unauthorizedResponse() {
  return Response.json({ message: "Unauthorized" }, { status: 401 });
}

export function forbiddenResponse() {
  return Response.json({ message: "Forbidden" }, { status: 403 });
}

export function errorResponse(message = "Something went wrong") {
  return Response.json({ message }, { status: 500 });
}
