import type {
  AnswerLetter,
  MockExam,
  MockQuestion,
  Subject,
} from "./data/types";

export const subjectLabels: Record<Subject, string> = {
  portuguese: "Língua Portuguesa",
  logical: "Raciocínio Lógico",
  municipal: "Conhecimentos Gerais do Município",
  specific: "Conhecimentos Específicos",
};

export interface QuestionResult {
  question: MockQuestion;
  selectedAnswer?: AnswerLetter;
  isCorrect: boolean;
}

export interface SubjectResult {
  correct: number;
  total: number;
  points: number;
  maximum: number;
}

export interface ExamResult {
  questionResults: QuestionResult[];
  subjectResults: Record<Subject, SubjectResult>;
  objectivePoints: number;
  objectiveMaximum: number;
  objectivePassed: boolean;
  discursivePoints: number;
  discursivePassed: boolean;
  passed: boolean;
}

export function shuffleQuestions<T>(questions: readonly T[]): T[] {
  const shuffled = [...questions];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

export function calculateExamResult(
  exam: MockExam,
  answers: Partial<Record<string, AnswerLetter>>,
  discursiveScores: Partial<Record<string, number>>,
): ExamResult {
  const subjects: Subject[] = ["portuguese", "logical", "municipal", "specific"];
  const subjectResults: Record<Subject, SubjectResult> = {
    portuguese: { correct: 0, total: 0, points: 0, maximum: 0 },
    logical: { correct: 0, total: 0, points: 0, maximum: 0 },
    municipal: { correct: 0, total: 0, points: 0, maximum: 0 },
    specific: { correct: 0, total: 0, points: 0, maximum: 0 },
  };

  const questionResults = exam.questions.map((question) => {
    const selectedAnswer = answers[question.id];
    const isCorrect = selectedAnswer === question.correctAnswer;
    const subjectResult = subjectResults[question.subject];

    subjectResult.total += 1;
    subjectResult.maximum += question.weight;
    if (isCorrect) {
      subjectResult.correct += 1;
      subjectResult.points += question.weight;
    }

    return { question, selectedAnswer, isCorrect };
  });

  const objectivePoints = Object.values(subjectResults).reduce(
    (total, result) => total + result.points,
    0,
  );
  const objectiveMaximum = Object.values(subjectResults).reduce(
    (total, result) => total + result.maximum,
    0,
  );
  const objectivePassed =
    (objectivePoints / objectiveMaximum) * 100 >= 60 &&
    subjects.every((subject) => subjectResults[subject].correct > 0);

  const discursivePoints = exam.discursive.reduce(
    (total, question) => total + (discursiveScores[question.id] ?? 0),
    0,
  );
  const discursivePassed = discursivePoints >= 18;

  return {
    questionResults,
    subjectResults,
    objectivePoints,
    objectiveMaximum,
    objectivePassed,
    discursivePoints,
    discursivePassed,
    passed: objectivePassed && discursivePassed,
  };
}
