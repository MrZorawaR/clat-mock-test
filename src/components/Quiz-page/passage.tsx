//src/components/Quiz-page/passage.tsx
"use client";

import type { TestQuestion } from "./quiz-full-page";

type QuizPassageProps = {
  question: TestQuestion | null | undefined;
};

export default function QuizPassage({ question }: QuizPassageProps) {
  if (!question) {
    return (
      <aside className="w-[28%] border-r bg-white p-4 text-sm text-gray-500">
        No passage available.
      </aside>
    );
  }

  return (
    <aside className="w-[28%] border-r bg-white p-4 overflow-auto">
      <h2 className="text-sm font-semibold mb-2 text-gray-800">
        Passage
      </h2>
      <p className="text-sm leading-relaxed whitespace-pre-wrap text-gray-700">
        {question.passage}
      </p>
    </aside>
  );
}
