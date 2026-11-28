import { afterEach, describe, expect, it, vi } from "vitest";
import { mockExams } from "../../src/data/mockExams";
import type { AnswerLetter, MockExam, MockQuestion, Subject } from "../../src/data/types";
import { calculateExamResult, shuffleQuestions } from "../../src/quiz";

afterEach(() => {
  vi.restoreAllMocks();
});

const questionSpecs: Array<[string, Subject, MockQuestion["weight"]]> = [
  ["portuguese-1", "portuguese", 1],
  ["logical-1", "logical", 1],
  ["municipal-1", "municipal", 1],
  ["specific-1", "specific", 3],
  ["specific-2", "specific", 2],
  ["specific-3", "specific", 2],
];

function createExam(): MockExam {
  const questions = questionSpecs.map(([id, subject, weight], index) => ({
    id,
    number: index + 1,
    subject,
    weight,
    prompt: `Question ${index + 1}`,
    options: { A: "A", B: "B", C: "C", D: "D" },
    correctAnswer: "A",
  })) satisfies MockQuestion[];

  return {
    id: "unit-test",
    title: "Unit test",
    questions,
    discursive: [
      { id: "discursive-1", prompt: "First" },
      { id: "discursive-2", prompt: "Second" },
    ],
  };
}

function allCorrectAnswers(exam: MockExam): Partial<Record<string, AnswerLetter>> {
  return Object.fromEntries(exam.questions.map((question) => [question.id, question.correctAnswer]));
}

describe("shuffleQuestions", () => {
  it("returns a shuffled copy containing the same question references", () => {
    const questions = ["a", "b", "c", "d"];
    const original = [...questions];
    vi.spyOn(Math, "random").mockReturnValue(0);

    const shuffled = shuffleQuestions(questions);

    expect(shuffled).not.toBe(questions);
    expect(shuffled).not.toEqual(original);
    expect([...shuffled].sort()).toEqual([...original].sort());
    expect(questions).toEqual(original);
  });
});

describe("calculateExamResult", () => {
  it("passes at exactly 60 percent when every objective subject has a correct answer", () => {
    const exam = createExam();
    const answers: Partial<Record<string, AnswerLetter>> = {
      "portuguese-1": "A",
      "logical-1": "A",
      "municipal-1": "A",
      "specific-1": "A",
    };

    const result = calculateExamResult(exam, answers, {
      "discursive-1": 9,
      "discursive-2": 9,
    });

    expect(result.objectivePoints).toBe(6);
    expect(result.objectiveMaximum).toBe(10);
    expect(result.objectivePassed).toBe(true);
    expect(result.passed).toBe(true);
  });

  it("fails below 60 percent even when every subject has a correct answer", () => {
    const exam = createExam();
    const answers: Partial<Record<string, AnswerLetter>> = {
      "portuguese-1": "A",
      "logical-1": "A",
      "municipal-1": "A",
      "specific-2": "A",
    };

    const result = calculateExamResult(exam, answers, {});

    expect(result.objectivePoints).toBe(5);
    expect(result.objectivePassed).toBe(false);
  });

  it("fails when a subject has no correct answers despite exceeding 60 percent", () => {
    const exam = createExam();
    const answers = allCorrectAnswers(exam);
    answers["municipal-1"] = "B";

    const result = calculateExamResult(exam, answers, {});

    expect(result.objectivePoints).toBe(9);
    expect(result.objectivePassed).toBe(false);
    expect(result.subjectResults.municipal.correct).toBe(0);
  });

  it("counts unanswered objective questions as incorrect", () => {
    const exam = createExam();

    const result = calculateExamResult(exam, {}, {});

    expect(result.questionResults.every((answer) => !answer.isCorrect)).toBe(true);
    expect(result.questionResults.every((answer) => answer.selectedAnswer === undefined)).toBe(true);
    expect(result.objectivePassed).toBe(false);
  });

  it("accepts 18 discursive points without imposing a separate per-question zero rule", () => {
    const exam = createExam();

    const result = calculateExamResult(exam, allCorrectAnswers(exam), {
      "discursive-1": 15,
      "discursive-2": 3,
    });

    expect(result.discursivePoints).toBe(18);
    expect(result.discursivePassed).toBe(true);
  });

  it("fails the discursive stage below 18 points", () => {
    const exam = createExam();

    const result = calculateExamResult(exam, allCorrectAnswers(exam), {
      "discursive-1": 9,
      "discursive-2": 8.5,
    });

    expect(result.discursivePoints).toBe(17.5);
    expect(result.discursivePassed).toBe(false);
    expect(result.passed).toBe(false);
  });
});

describe("mock exams against Anexo III", () => {
  it("preserves the official subject counts and 100-point objective total in every exam", () => {
    expect(mockExams).toHaveLength(10);

    for (const exam of mockExams) {
      expect(exam.questions).toHaveLength(45);
      expect(exam.discursive).toHaveLength(2);
      expect({
        portuguese: exam.questions.filter((question) => question.subject === "portuguese").length,
        logical: exam.questions.filter((question) => question.subject === "logical").length,
        municipal: exam.questions.filter((question) => question.subject === "municipal").length,
        specific: exam.questions.filter((question) => question.subject === "specific").length,
      }).toEqual({
        portuguese: 10,
        logical: 5,
        municipal: 10,
        specific: 20,
      });
      expect({
        portuguese: exam.questions
          .filter((question) => question.subject === "portuguese")
          .reduce((total, question) => total + question.weight, 0),
        logical: exam.questions
          .filter((question) => question.subject === "logical")
          .reduce((total, question) => total + question.weight, 0),
        municipal: exam.questions
          .filter((question) => question.subject === "municipal")
          .reduce((total, question) => total + question.weight, 0),
        specific: exam.questions
          .filter((question) => question.subject === "specific")
          .reduce((total, question) => total + question.weight, 0),
      }).toEqual({
        portuguese: 20,
        logical: 10,
        municipal: 10,
        specific: 60,
      });
      expect(
        exam.questions.reduce((total, question) => total + question.weight, 0),
      ).toBe(100);
    }
  });
});
