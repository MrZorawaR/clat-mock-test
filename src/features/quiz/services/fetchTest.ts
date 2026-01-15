import { TestQuestion } from "../domain/quizTypes";

export async function fetchTest(userId?: string): Promise<TestQuestion[]> {
  // TODO: Replace with real API / DB call.
  const res = await fetch("/api/test-generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId }),
    cache: "no-store",
  });

  if (!res.ok) throw new Error("Failed to fetch test");
  const data = await res.json();
  return (data.questions ?? []) as TestQuestion[];
}
