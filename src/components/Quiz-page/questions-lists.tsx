//src/components/Quiz-page/questions-lists.tsx
"use client";

import type { TestQuestion } from "./quiz-full-page";

type QuestionsListProps = {
  questions: TestQuestion[];
  currentIndex: number;
  onJump: (index: number) => void;
  visited: Set<number>;
  attempted: Set<number>;
};

export default function QuestionsList({
  questions,
  currentIndex,
  onJump,
  visited,
  attempted,
}: QuestionsListProps) {
  return (
    <aside className="w-[20%] border-l bg-white p-4 overflow-auto">
      <h2 className="text-sm font-semibold mb-3 text-gray-800">
        Questions
      </h2>

      <div className="grid grid-cols-4 gap-2">
        {questions.map((q, idx) => {
          const qId = q.questionId;
          const isCurrent = idx === currentIndex;
          const isAttempted = attempted.has(qId);
          const isVisited = visited.has(qId);

          let bg = "bg-gray-100";
          let extra = "border-gray-300";
          if (isAttempted) {
            bg = "bg-green-500";
            extra = "border-green-600 text-white";
          } else if (isCurrent) {
            bg = "bg-blue-500";
            extra = "border-blue-600 text-white";
          } else if (isVisited) {
            bg = "bg-yellow-300";
            extra = "border-yellow-500";
          }

          return (
            <button
              key={qId}
              type="button"
              onClick={() => onJump(idx)}
              className={`h-8 w-8 flex items-center justify-center rounded-full text-xs font-semibold border ${bg} ${extra}`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      <div className="mt-4 space-y-1 text-[11px] text-gray-600">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-green-500 inline-block" />
          <span>Attempted</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-blue-500 inline-block" />
          <span>Current</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-yellow-300 inline-block" />
          <span>Visited</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-gray-100 border inline-block" />
          <span>Not Visited</span>
        </div>
      </div>
    </aside>
  );
}
