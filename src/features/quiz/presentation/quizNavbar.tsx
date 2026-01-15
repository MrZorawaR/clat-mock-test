"use client";

interface QuizNavbarProps {
  totalQuestions: number;
  currentIndex: number;
  timeLeft: number;
  formattedTime: string;
  onSubmit: () => void;
  submitting: boolean;
}

export default function QuizNavbar({
  totalQuestions,
  currentIndex,
  onSubmit,
  submitting,
  timeLeft,
  formattedTime
}: QuizNavbarProps) {
  const progress = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  return (
    <header className="h-14 w-full border-b bg-white flex items-center px-5">

      {/* LEFT SECTION */}
      <div className="w-1/3 flex items-center">
        <span className="text-[13px] font-semibold text-[#1B2B48]">
          CLAT Mock Test
        </span>
      </div>

      {/* CENTER SECTION (Progress Bar + Q X/Y) */}
      <div className="w-1/3 flex flex-col items-center justify-center">
        {/* Progress Bar */}
        {/* <div className="w-48 h-1.5 bg-[#EEF4FF] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1E68D0] rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div> */}

        {/* Current Question Info */}
        <span className="text-[11px] text-[#4F5E78] mt-1">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
      </div>

      {/* RIGHT SECTION (Submit Button) */}
      <div className="w-1/3 flex items-center justify-end gap-4">
        <span className="text-sm font-semibold text-red-600">
          {formattedTime}
        </span>

        <button
          onClick={onSubmit}
          disabled={submitting}
          className="px-4 py-1.5 rounded-md bg-[#1E68D0] text-white text-sm font-medium disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Test"}
        </button>
      </div>
    </header>
  );
}