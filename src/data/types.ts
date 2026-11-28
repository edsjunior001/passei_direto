export type AnswerLetter = "A" | "B" | "C" | "D";

export type Subject =
  | "portuguese"
  | "logical"
  | "municipal"
  | "specific";

export interface MockQuestion {
  id: string;
  number: number;
  subject: Subject;
  weight: 1 | 2 | 3;
  prompt: string;
  options: Record<AnswerLetter, string>;
  correctAnswer: AnswerLetter;
}

export interface DiscursiveQuestion {
  id: string;
  prompt: string;
  answerKey?: string;
}

export interface MockExam {
  id: string;
  title: string;
  questions: MockQuestion[];
  discursive: DiscursiveQuestion[];
}
