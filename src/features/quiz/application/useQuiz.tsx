"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";

import { TestQuestion, OptionKey } from "../domain/quizTypes";
import { fetchTest } from "../services/fetchTest";
import { submitAttempt } from "../services/submitAttempt";

export function useQuiz(userId?: string, router?: ReturnType<typeof useRouter>) {
  const TEST_DURATION = 120*60; // 120 minutes
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);
  const [autoSubmitted, setAutoSubmitted] = useState(false); // ⭐ GUARD STATE

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [error, setError] = useState<string | null>(null);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [attempted, setAttempted] = useState<Set<number>>(new Set());
  const [answers, setAnswers] = useState<Record<number, OptionKey | null>>({});

  const [submitting, setSubmitting] = useState(false);

  // dialogs
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);
  const [pendingSubmitUserId, setPendingSubmitUserId] = useState<string | undefined>(undefined);

  const [successDialogOpen, setSuccessDialogOpen] = useState(false);
  const [submittedResult, setSubmittedResult] = useState<{
    attemptId: string;
    score: number;
    total: number;
  } | null>(null);

  // ---------------------------------------------
  // LOAD TEST
  // ---------------------------------------------
  const loadTest = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const qs = await fetchTest(userId);

      if (!qs || !qs.length) throw new Error("No questions returned from API");

      setQuestions(qs);
      setCurrentIndex(0);

      setVisited(new Set([qs[0].questionId]));

      const initial: Record<number, OptionKey | null> = {};
      qs.forEach((q) => (initial[q.questionId] = null));
      setAnswers(initial);

      setAttempted(new Set());

      // Reset timer & guard
      setTimeLeft(TEST_DURATION);
      setAutoSubmitted(false);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Error loading test");
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadTest();
  }, [loadTest]);

  // ---------------------------------------------
  // TIMER (RUNS ONCE)
  // ---------------------------------------------
  useEffect(() => {
    if (loading) return;

    let mounted = true;

    const interval = setInterval(() => {
      if (!mounted) return;

      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);

          // ⭐ AUTO SUBMIT ONLY ONCE
          if (!autoSubmitted) {
            setAutoSubmitted(true);
            confirmSubmit(userId);
          }

          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, [loading, userId, autoSubmitted]);

  // ---------------------------------------------
  // FORMAT TIMER
  // ---------------------------------------------
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // ---------------------------------------------
  // QUESTION HANDLERS
  // ---------------------------------------------
  const handleChangeQuestion = (idx: number) => {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIndex(idx);

    const qId = questions[idx].questionId;
    setVisited((prev) => new Set(prev).add(qId));
  };

  const handleSelectOption = (questionId: number, opt: OptionKey) => {
    setAnswers((prev) => ({ ...prev, [questionId]: opt }));
    setAttempted((prev) => new Set(prev).add(questionId));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) handleChangeQuestion(currentIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) handleChangeQuestion(currentIndex - 1);
  };

  // ---------------------------------------------
  // OPEN SUBMIT CONFIRMATION DIALOG
  // ---------------------------------------------
  const handleSubmit = (uid?: string) => {
    setPendingSubmitUserId(uid);
    setSubmitDialogOpen(true);
  };

  // ---------------------------------------------
  // FINAL SUBMIT (+ sets success dialog)
  // ---------------------------------------------
  const confirmSubmit = async (uid?: string) => {
    try {
      setSubmitting(true);

      const finalUserId = uid ?? pendingSubmitUserId;

      const result = await submitAttempt({
        userId: finalUserId,
        answers,
      });

      setSubmitDialogOpen(false);

      setSubmittedResult({
        attemptId: result.attemptId,
        score: result.score,
        total: result.total,
      });

      setSuccessDialogOpen(true);
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Submission failed");
    } finally {
      setSubmitting(false);
    }
  };

  const goToResult = () => {
    if (!submittedResult) return;
    router?.push(`/quiz/view?attemptId=${submittedResult.attemptId}`);
  };

  return {
    loading,
    error,
    questions,
    currentIndex,
    visited,
    attempted,
    answers,
    submitting,

    // timer
    timeLeft,
    formatTime,

    // controls
    loadTest,
    handleSelectOption,
    handleChangeQuestion,
    handleNext,
    handlePrev,

    // submit flow
    handleSubmit,
    confirmSubmit,

    // dialogs
    submitDialogOpen,
    setSubmitDialogOpen,

    successDialogOpen,
    setSuccessDialogOpen,
    submittedResult,
    goToResult,
  };
}
