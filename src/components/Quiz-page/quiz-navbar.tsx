//src/components/Quiz-page/quiz-navbar.tsx
"use client";

type QuizNavbarProps = {
  totalQuestions: number;
  currentIndex: number; // 0-based
  onSubmit: () => void;
  submitting: boolean;
};

export default function QuizNavbar({
  totalQuestions,
  currentIndex,
  onSubmit,
  submitting,
}: QuizNavbarProps) {
  return (
    <header className="h-14 w-full border-b bg-white flex items-center px-4">
      {/* LEFT SECTION */}
      <div className="w-1/3 flex items-center">
        <span className="text-sm font-semibold">CLAT Mock Test</span>
      </div>

      {/* CENTER SECTION */}
      <div className="w-1/3 flex items-center justify-center">
        <span className="text-[11px] text-gray-500">
          Answer all questions carefully before submitting.
        </span>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-1/3 flex items-center justify-end gap-6">
        <span className="text-sm">
          Q <span className="font-semibold">{currentIndex + 1}</span> / {totalQuestions}
        </span>

        <button
          onClick={onSubmit}
          disabled={submitting}
          className="px-4 py-1.5 rounded-md bg-red-600 text-white text-sm font-medium disabled:opacity-60"
        >
          {submitting ? "Submitting..." : "Submit Test"}
        </button>
      </div>
    </header>

  );
}
