export type OptionKey = "A" | "B" | "C" | "D";

export type TestQuestion = {
  index: number;
  questionId: number;
  passageId: number;
  subjectId: number;
  passage: string;
  question: string;
  options: Record<OptionKey, string>;
};
