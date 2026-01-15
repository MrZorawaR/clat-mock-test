"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import DashboardNavbar from "@/features/landing/presentation/dashboardNavbar";
import Link from "next/link";

export default function TestPreviewPage() {
  const search = useSearchParams();
  const attemptId = search.get("attemptId");

  return <Preview attemptId={attemptId} key={attemptId} />;
}

function Preview({ attemptId }: { attemptId: string | null }) {
  const [loading, setLoading] = useState(true);
  const [attempt, setAttempt] = useState<any[]>([]);

  const fetchAttempt = async () => {
    if (!attemptId) return;

    setLoading(true);
    const res = await fetch(`/api/test-attempts/single?id=${attemptId}`, {
      cache: "no-store",
    });
    const data = await res.json();
    setAttempt(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchAttempt();
  }, [attemptId]);

  if (loading)
    return (
      <div className="flex items-center justify-center h-[70vh] text-gray-600">
        Loading your test report…
      </div>
    );

  if (!attempt.length)
    return (
      <div className="flex items-center justify-center h-[70vh] text-gray-600">
        No attempt found.
      </div>
    );

  const user = attempt[0];

  return (
    <>
      <DashboardNavbar />

      <div className="max-w-8xl mx-auto px-6 py-10 space-y-10">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div >
            <h1 className="text-3xl font-bold text-[#1B2B48]">Test Report</h1>
            <p className="text-gray-600 text-sm">Review all questions & your answers</p>
          </div>
          <Link href="/" className="mt-4 inline-block px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition">
            Back to Home
          </Link>
        </div>

        {/* User Details */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4 text-[#1B2B48]">Candidate Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <p><strong>Name:</strong> {user.user_name}</p>
            <p><strong>Email:</strong> {user.user_email}</p>
            <p className="col-span-2">
              <strong>Score:</strong>{" "}
              <span className="text-blue-600 font-semibold">
                {user.score}/{user.total}
              </span>
            </p>
          </div>
        </div>

        {/* QUESTIONS IN TWO COLUMNS */}
        <div className="grid grid-cols-1x md:grid-cols-3 gap-6">
          {attempt.map((q: any, index: number) => {
            const isCorrect = q.selected_option === q.correct_option;
            const isNotAttempted = q.selected_option === null;

            return (
              <div
                key={q.question_id}
                className="border rounded-xl bg-white shadow-sm p-6 space-y-4"
              >
                {/* Badge */}
                <div>
                  {isNotAttempted ? (
                    <span className="px-3 py-1 text-xs bg-orange-100 text-orange-700 rounded-full font-medium">
                      Not Attempted
                    </span>
                  ) : isCorrect ? (
                    <span className="px-3 py-1 text-xs bg-green-100 text-green-700 rounded-full font-medium">
                      Correct
                    </span>
                  ) : (
                    <span className="px-3 py-1 text-xs bg-red-100 text-red-700 rounded-full font-medium">
                      Incorrect
                    </span>
                  )}
                </div>

                {/* Question */}
                <p className="font-semibold text-[#1B2B48]">
                  Q{index + 1}. {q.question}
                </p>

                {/* Options in 2 columns */}
                <div className="grid grid-cols-2 gap-3">
                  {["A", "B", "C", "D"].map((opt) => {
                    const text = q[`option_${opt.toLowerCase()}`];

                    const isCorrectOpt = opt === q.correct_option;
                    const isSelectedOpt = opt === q.selected_option;

                    let classes = "bg-white border border-gray-200 text-gray-700";

                    if (isCorrectOpt) classes = "bg-green-50 border-green-300 text-green-700";
                    if (isSelectedOpt && !isCorrectOpt)
                      classes = "bg-red-50 border-red-300 text-red-700";

                    return (
                      <div
                        key={opt}
                        className={`p-3 rounded-lg text-sm ${classes}`}
                      >
                        <strong className="mr-2">{opt}.</strong> {text}
                      </div>
                    );
                  })}
                </div>


              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
