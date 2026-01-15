"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

import { useQuiz } from "../application/useQuiz";

import QuizNavbar from "./quizNavbar";
import QuizPassage from "./quizPassage";
import CurrentQuestion from "./currentQuestion";
import QuestionsList from "./questionsList";
import QuizResizableLayout from "./resizableLayout";
import DashboardNavbar from "@/features/landing/presentation/dashboardNavbar";
import QuizSubmitDialogs from "./quizDialogs";
import { UpdateUserDialog } from "./updateUserDialog"; 

interface UserProfile {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  phoneNo?: string | null;
  state?: string | null;
  city?: string | null;
}

function isMissing(value?: string | null) {
  return !value || value.trim().length === 0;
}

export default function QuizFullPage() {
  const { data: session } = useSession();

  const userId = session?.user?.id as string | undefined;
  const sessionEmail = session?.user?.email as string | undefined;

  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [canStartQuiz, setCanStartQuiz] = useState(false);

  useEffect(() => {
    if (!userId && !sessionEmail) return;

    const fetchProfile = async () => {
      try {
        setProfileLoading(true);
        setProfileError(null);

        const searchParam = userId
          ? `id=${encodeURIComponent(userId)}`
          : `email=${encodeURIComponent(sessionEmail as string)}`;

        const res = await fetch(`/api/user?${searchParam}`);

        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data?.error || "Failed to load user profile");
        }

        const data: UserProfile = await res.json();
        setUserProfile(data);

        const incomplete =
          isMissing(data.firstName) ||
          isMissing(data.lastName) ||
          isMissing(data.email) ||
          isMissing(data.phoneNo) ||
          isMissing(data.state) ||
          isMissing(data.city);

        if (incomplete) {
          setCanStartQuiz(false);
          setUpdateDialogOpen(true);
        } else {
          setCanStartQuiz(true); // profile complete, quiz can start immediately
        }
      } catch (err: any) {
        console.error(err);
        setProfileError(err.message || "Failed to load user profile.");
      } finally {
        setProfileLoading(false);
      }
    };

    fetchProfile();
  }, [userId, sessionEmail]);

  const handleDialogOpenChange = (open: boolean) => {
    if (!open && !canStartQuiz) return;
    setUpdateDialogOpen(open);
  };

  if (profileLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <p className="text-gray-700 text-sm">Preparing your test...</p>
      </div>
    );
  }

  if (profileError || !userProfile) {
    return (
      <div className="flex h-[80vh] flex-col items-center justify-center gap-3">
        <p className="text-red-600 text-sm">
          {profileError || "Unable to load your profile."}
        </p>
      </div>
    );
  }

  const profileIncomplete =
    isMissing(userProfile.firstName) ||
    isMissing(userProfile.lastName) ||
    isMissing(userProfile.email) ||
    isMissing(userProfile.phoneNo) ||
    isMissing(userProfile.state) ||
    isMissing(userProfile.city);

  return (
    <div className="flex flex-col h-screen bg-[#E8EDF6]">
      <DashboardNavbar />

      {canStartQuiz && <QuizShell userId={userProfile.id} />}

      <UpdateUserDialog
        open={updateDialogOpen || profileIncomplete}
        onOpenChange={handleDialogOpenChange}
        id={userProfile.id}
        email={userProfile.email}
        initialFirstName={userProfile.firstName || ""}
        initialLastName={userProfile.lastName || ""}
        initialEmail={userProfile.email || ""}
        initialPhoneNo={userProfile.phoneNo || ""}
        initialState={userProfile.state || ""}
        initialCity={userProfile.city || ""}
        onUpdated={(updated) => {
          setUserProfile(updated);

          const nowIncomplete =
            isMissing(updated.firstName) ||
            isMissing(updated.lastName) ||
            isMissing(updated.email) ||
            isMissing(updated.phoneNo) ||
            isMissing(updated.state) ||
            isMissing(updated.city);

          if (!nowIncomplete) {
            setCanStartQuiz(true); 
            setUpdateDialogOpen(false);
          } else {
            setCanStartQuiz(false);
            setUpdateDialogOpen(true);
          }
        }}
      />
    </div>
  );
}

function QuizShell({ userId }: { userId: string }) {
  const router = useRouter();

  const {
    loading,
    error,
    questions,
    currentIndex,
    visited,
    attempted,
    answers,
    submitting,
    handleSelectOption,
    handleChangeQuestion,
    handleNext,
    handlePrev,
    loadTest,
    handleSubmit,
    submitDialogOpen,
    setSubmitDialogOpen,
    confirmSubmit,
    successDialogOpen,
    setSuccessDialogOpen,
    submittedResult,
    goToResult,
    timeLeft,
    formatTime,
  } = useQuiz(userId, router);

  if (loading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-gray-700 text-sm">Generating your test...</p>
      </div>
    );
  }

  if (error || !questions.length) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3">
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

  const question = questions[currentIndex];
  const selectedOption = answers[question.questionId];

  return (
    <>
      <QuizNavbar
        totalQuestions={questions.length}
        currentIndex={currentIndex}
        timeLeft={timeLeft}
        formattedTime={formatTime(timeLeft)}
        onSubmit={() => handleSubmit(userId)}
        submitting={submitting}
      />

      <QuizResizableLayout
        left={<QuizPassage question={question} />}
        center={
          <CurrentQuestion
            question={question}
            index={currentIndex}
            total={questions.length}
            selectedOption={selectedOption}
            onSelectOption={handleSelectOption}
            onNext={handleNext}
            onPrev={handlePrev}
          />
        }
        right={
          <QuestionsList
            questions={questions}
            currentIndex={currentIndex}
            visited={visited}
            attempted={attempted}
            onJump={handleChangeQuestion}
          />
        }
      />

      <QuizSubmitDialogs
        submitDialogOpen={submitDialogOpen}
        setSubmitDialogOpen={setSubmitDialogOpen}
        successDialogOpen={successDialogOpen}
        setSuccessDialogOpen={setSuccessDialogOpen}
        submitting={submitting}
        submittedResult={submittedResult}
        onConfirmSubmit={confirmSubmit}
        onViewResult={goToResult}
      />
    </>
  );
}
