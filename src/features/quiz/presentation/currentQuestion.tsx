"use client";

import type { TestQuestion, OptionKey } from "../domain/quizTypes";

interface Props {
  question: TestQuestion | null;
  index: number;
  total: number;
  selectedOption: OptionKey | null;
  onSelectOption: (questionId: number, opt: OptionKey) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function CurrentQuestion({
  question,
  index,
  total,
  selectedOption,
  onSelectOption,
  onNext,
  onPrev,
}: Props) {
  if (!question) return null;

  const options: OptionKey[] = ["A", "B", "C", "D"];
  function getSubjectName(subjectId: number | string) {
    const SUBJECT_MAP: Record<string, string> = {
      1: "English",
      2: "GK",
      3: "Logical Reasoning",
      4: "Quantitative Techniques",
      5: "Legal Reasoning",
    };

    return SUBJECT_MAP[String(subjectId)] || "Unknown Subject";
  }

  return (
    <div>
      <div className="text- text-center text-black mb-2">
         {getSubjectName(question.subjectId)} 
      </div>

      <div className="p-4 border border-[#E6EDF7] bg-white rounded-md mb-4">
        <p className="text-[#1B2B48]">{question.question}</p>
      </div>

      <div className="space-y-3">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => onSelectOption(question.questionId, opt)}
            className={`w-full text-left p-4 border rounded-md transition
              ${selectedOption === opt
                ? "bg-[#EEF4FF] border-[#1E68D0]"
                : "bg-white border-[#E6EDF7]"
              }
            `}
          >
            <div className="flex gap-3">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center ${selectedOption === opt
                  ? "bg-[#1E68D0] text-white"
                  : "border border-[#DCE3EE] text-[#1E68D0]"
                  }`}
              >
                {opt}
              </div>

              <div className="text-[#1B2B48]">{question.options[opt]}</div>
            </div>
          </button>
        ))}
      </div>

      <div className="flex justify-between mt-6">
        <button
          onClick={onPrev}
          disabled={index === 0}
          className="px-4 py-2 border border-[#DCE3EE] rounded-md"
        >
          Previous
        </button>

        <button
          onClick={onNext}
          disabled={index === total - 1}
          className="px-4 py-2 bg-[#1E68D0] text-white rounded-md"
        >
          Next
        </button>
      </div>
    </div>
  );
}
