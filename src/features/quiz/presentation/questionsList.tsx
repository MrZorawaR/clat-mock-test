"use client";

import { TestQuestion } from "../domain/quizTypes";

interface Props {
    questions: TestQuestion[];
    currentIndex: number;
    visited: Set<number>;
    attempted: Set<number>;
    onJump: (idx: number) => void;
}

export default function QuestionsList({
    questions,
    currentIndex,
    visited,
    attempted,
    onJump,
}: Props) {
    return (
        <aside className="h-full overflow-y-auto">
            <h2 className="text-sm font-semibold mb-3 text-[#1B2B48]">
                Questions
            </h2>

            <div className="flex flex-wrap gap-3">
                {questions.map((q, idx) => {
                    const qId = q.questionId;
                    const isCurrent = idx === currentIndex;
                    const isAttempted = attempted.has(qId);
                    const isVisited = visited.has(qId);

                    let classes = "bg-gray-100 border border-gray-300 text-gray-700";

                    if (isAttempted) {
                        classes = "bg-green-500 border-green-600 text-white";
                    } else if (isCurrent) {
                        classes = "bg-blue-500 border-blue-600 text-white";
                    } else if (isVisited) {
                        classes = "bg-yellow-300 border-yellow-500 text-black";
                    }

                    return (
                        <button
                            key={qId}
                            type="button"
                            onClick={() => onJump(idx)}
                            className={`h-8 w-8 flex items-center justify-center rounded-full text-xs font-semibold transition ${classes}`}
                        >
                            {idx + 1}
                        </button>
                    );
                })}
            </div>

            {/* LEGEND */}
            <div className="mt-4 space-y-1 text-[11px] text-[#4F5E78]">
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
