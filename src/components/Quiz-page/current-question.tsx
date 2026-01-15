//src/components/Quiz-page/current-question.tsx
"use client";

import type { TestQuestion, OptionKey } from "./quiz-full-page";

type CurrentQuestionProps = {
  question: TestQuestion | null | undefined;
  index: number; // 0-based
  total: number;
  selectedOption: OptionKey | null | undefined;
  onSelectOption: (questionId: number, option: OptionKey) => void;
  onNext: () => void;
  onPrev: () => void;
};

export default function CurrentQuestion({
  question,
  index,
  total,
  selectedOption,
  onSelectOption,
  onNext,
  onPrev,
}: CurrentQuestionProps) {
  if (!question) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-sm text-gray-500">
          No question loaded.
        </p>
      </div>
    );
  }

  const handleClick = (opt: OptionKey) => {
    onSelectOption(question.questionId, opt);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-gray-50">
      <div className="flex-1 p-6 overflow-auto">
        <p className="text-sm text-gray-500 mb-2">
          Question {index + 1} of {total}
        </p>
        <h1 className="text-lg font-semibold mb-4">
          {question.question}
        </h1>

        <div className="space-y-3">
          {(["A", "B", "C", "D"] as OptionKey[]).map((opt) => {
            const text = question.options[opt];
            const isSelected = selectedOption === opt;

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleClick(opt)}
                className={`w-full text-left text-sm rounded-md border p-3 transition
                  ${
                    isSelected
                      ? "border-blue-600 bg-blue-50"
                      : "border-gray-200 bg-white hover:border-gray-400"
                  }`}
              >
                <span className="font-semibold mr-2">{opt}.</span>
                {text}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t bg-white px-6 py-3 flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="px-4 py-1.5 rounded-md border text-sm disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={index === total - 1}
          className="px-4 py-1.5 bg-black text-white text-sm rounded-md disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
