export type SubmitPayload = {
  userId?: string;
  answers: Record<number, string | null>;
};

export async function submitAttempt(payload: SubmitPayload) {
  const res = await fetch("/api/test-attempts/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.message || "Failed to submit");
  }

  return res.json();
}
