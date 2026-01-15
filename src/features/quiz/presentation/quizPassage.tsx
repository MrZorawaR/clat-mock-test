"use client";

import { TestQuestion } from "../domain/quizTypes";


interface Props {
  question: TestQuestion | null;
}

export default function QuizPassage({ question }: Props) {
  if (!question) return null;

  return (
    <>
      <h2 className="text-[#1B2B48] text-lg font-semibold mb-4 w-full">Passage</h2>

      <div className="prose prose-sm text-[#4F5E78] text-justify">
        {question.passage}
      </div>
    </>
  );
}
