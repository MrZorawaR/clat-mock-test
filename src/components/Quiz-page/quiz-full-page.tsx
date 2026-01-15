//src/components/Quiz-page/quiz-full-page.tsx

"use client";

import { useEffect, useState, useCallback } from "react";
import QuizNavbar from "./quiz-navbar";
import QuizPassage from "./passage";
import CurrentQuestion from "./current-question";
import QuestionsList from "./questions-lists";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import DashboardNavbar from "@/features/landing/presentation/dashboardNavbar";

export type OptionKey = "A" | "B" | "C" | "D";

export type TestQuestion = {
  index: number;
  questionId: number;
  passageId: number;
  subjectId: number;
  passage: string;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
};

export default function QuizFullPage() {
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0); // 0-based
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [attempted, setAttempted] = useState<Set<number>>(new Set());
  const [answers, setAnswers] = useState<Record<number, OptionKey | null>>({});
  const [submitting, setSubmitting] = useState(false);
  const { data: session } = useSession();
  const totalQuestions = questions.length;
  const router = useRouter();
  // TODO: real logged-in userId use karo yahan
  const userId = session?.user?.id;

  // ----------------------
  // Load Test Questions
  // ----------------------
  const loadTest = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/test-generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }), // backend ignore bhi kare to ok
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Failed to generate test");
      }

      const data = await res.json();
      const qs: TestQuestion[] = data.questions ?? [];

      if (!qs.length) {
        throw new Error("No questions returned from API");
      }

      setQuestions(qs);

      // init current question + visited
      setCurrentIndex(0);
      setVisited(new Set([qs[0].questionId]));

      // init answers map
      const initialAnswers: Record<number, OptionKey | null> = {};
      qs.forEach((q) => {
        initialAnswers[q.questionId] = null;
      });
      setAnswers(initialAnswers);
      setAttempted(new Set());
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadTest();
  }, [loadTest]);

  // ----------------------
  // Handlers
  // ----------------------
  const handleChangeQuestion = (idx: number) => {
    if (idx < 0 || idx >= totalQuestions) return;
    setCurrentIndex(idx);

    const qId = questions[idx]?.questionId;
    if (!qId) return;

    setVisited((prev) => {
      const next = new Set(prev);
      next.add(qId);
      return next;
    });
  };

  const handleSelectOption = (questionId: number, opt: OptionKey) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: opt,
    }));

    setAttempted((prev) => {
      const next = new Set(prev);
      next.add(questionId);
      return next;
    });
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      handleChangeQuestion(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleChangeQuestion(currentIndex - 1);
    }
  };

  const handleSubmitTest = async () => {
    const confirmSubmit = window.confirm(
      "Are you sure you want to submit the test?"
    );
    if (!confirmSubmit) return;

    try {
      setSubmitting(true);

      // Backend will:
      // 1) create test_attempt
      // 2) create test_answers
      // 3) compute score, total, return attemptId
      const res = await fetch("/api/test-attempts/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          answers, // { [questionId]: "A" | "B" | "C" | "D" | null }
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.message || "Failed to submit test");
      }

      const data = await res.json();
      alert(
        `Test submitted!\nAttempt ID: ${data.attemptId}\nScore: ${data.score}/${data.total}`
      );
      router.push(`/quiz/view?attemptId=${data.attemptId}`)
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Error submitting test");
    } finally {
      setSubmitting(false);
    }
  };

  // ----------------------
  // Render
  // ----------------------
  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <p className="text-gray-700 text-sm">Generating your test...</p>
      </div>
    );
  }

  if (error || !questions.length) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-3">
        <p className="text-red-600 text-sm">
          {error || "No questions available for test."}
        </p>
        <button
          onClick={loadTest}
          className="px-4 py-2 bg-black text-white rounded-md text-sm"
        >
          Try again
        </button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const currentSelected =
    currentQuestion && answers[currentQuestion.questionId];

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <DashboardNavbar/>
      <QuizNavbar
        totalQuestions={totalQuestions}
        currentIndex={currentIndex}
        onSubmit={handleSubmitTest}
        submitting={submitting}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* LEFT: Passage */}
        <QuizPassage question={currentQuestion} />

        {/* CENTER: Current Question */}
        <div className="flex-1 flex flex-col">
          <CurrentQuestion
            question={currentQuestion}
            index={currentIndex}
            total={totalQuestions}
            selectedOption={currentSelected}
            onSelectOption={handleSelectOption}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        </div>

        {/* RIGHT: Question Number Panel */}
        <QuestionsList
          questions={questions}
          currentIndex={currentIndex}
          onJump={handleChangeQuestion}
          visited={visited}
          attempted={attempted}
        />
      </div>
    </div>
  );
}
