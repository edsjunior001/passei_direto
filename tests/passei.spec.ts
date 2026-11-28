import { expect, test } from "@playwright/test";
import { mockExams } from "../src/data/mockExams";
import type { AnswerLetter } from "../src/data/types";
import { calculateExamResult } from "../src/quiz";

async function createAccount(page: import("@playwright/test").Page): Promise<void> {
  await page.goto("/");
  await page.getByLabel("Nome de usuário").fill("Marina");
  await page.getByLabel("Senha").fill("senha123");
  await page.getByTestId("auth-submit").click();
  await expect(page.getByRole("heading", { name: "Olá, Marina." })).toBeVisible();
}

async function startFirstSimulation(
  page: import("@playwright/test").Page,
): Promise<void> {
  await page.getByRole("button", { name: "Simulados", exact: true }).click();
  await page.getByTestId("start-sim-01").click();
  await expect(page.getByTestId("question-sim-01-q01")).toBeAttached();
}

async function fillDiscursiveAnswers(
  page: import("@playwright/test").Page,
  score: string,
): Promise<void> {
  for (const question of mockExams[0].discursive) {
    await page.locator(`[data-discursive-id="${question.id}"]`).fill("Resposta técnica de teste.");
    await page.locator(`[data-score-id="${question.id}"]`).fill(score);
  }
}

test("cria conta local, preserva a sessão e rejeita senha incorreta", async ({ page }) => {
  await createAccount(page);

  const savedAccount = await page.evaluate(() => {
    const raw = localStorage.getItem("passei-direto.account");
    return raw ? JSON.parse(raw) as Record<string, string> : null;
  });
  expect(savedAccount?.username).toBe("Marina");
  expect(savedAccount?.passwordHash).toBeTruthy();
  expect(JSON.stringify(savedAccount)).not.toContain("senha123");

  await page.reload();
  await expect(page.getByRole("heading", { name: "Olá, Marina." })).toBeVisible();
  await page.getByTestId("logout").click();
  await page.getByLabel("Nome de usuário").fill("Marina");
  await page.getByLabel("Senha").fill("senhaerrada");
  await page.getByTestId("auth-submit").click();
  await expect(page.getByRole("alert")).toHaveText("Nome de usuário ou senha incorretos.");
  await page.getByLabel("Nome de usuário").fill("Marina");
  await page.getByLabel("Senha").fill("senha123");
  await page.getByTestId("auth-submit").click();
  await expect(page.getByRole("heading", { name: "Olá, Marina." })).toBeVisible();
});

test("abre os módulos de estudo e os PDFs locais", async ({ page }) => {
  await createAccount(page);
  await page.getByRole("button", { name: "Material de estudos", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Material de estudos" })).toBeVisible();
  await expect(page.locator("[data-module-id]")).toHaveCount(15);
  await page.locator('[data-module-id="security"]').click();
  await expect(page.getByTestId("material-viewer")).toHaveAttribute(
    "src",
    /study-guide\.pdf#page=14/,
  );
  await expect(page.getByText(/não aparece como seção na apostila de estudos fornecida/)).toBeVisible();
  const sourceResponse = await page.request.get(
    new URL("/materials/official-syllabus.pdf", page.url()).toString(),
  );
  expect(sourceResponse.status()).toBe(200);
  const annexResponse = await page.request.get(
    new URL("/materials/annex-iii.pdf", page.url()).toString(),
  );
  expect(annexResponse.status()).toBe(200);
});

test("mantém o acesso e a navegação utilizáveis em tela móvel", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await createAccount(page);
  const homeHasHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(homeHasHorizontalOverflow).toBe(false);

  await page.getByRole("button", { name: "Material de estudos", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Material de estudos" })).toBeVisible();
  const materialsHaveHorizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(materialsHaveHorizontalOverflow).toBe(false);
});

test("mantém as 450 questões e os gabaritos dos dez simulados", async () => {
  expect(mockExams).toHaveLength(10);
  for (const exam of mockExams) {
    expect(exam.questions).toHaveLength(45);
    expect(exam.discursive).toHaveLength(2);
    for (const question of exam.questions) {
      expect(Object.keys(question.options).sort()).toEqual(["A", "B", "C", "D"]);
      expect(question.options[question.correctAnswer]).toBeTruthy();
    }
  }
});

test("reprova a discursiva quando não atinge o mínimo de 18 pontos", () => {
  const exam = mockExams[0];
  const answers: Partial<Record<string, AnswerLetter>> = {};
  for (const question of exam.questions) {
    answers[question.id] = question.correctAnswer;
  }
  const discursiveScores: Partial<Record<string, number>> = {
    [exam.discursive[0].id]: 15,
    [exam.discursive[1].id]: 0,
  };

  const result = calculateExamResult(exam, answers, discursiveScores);
  expect(result.objectivePassed).toBe(true);
  expect(result.discursivePoints).toBe(15);
  expect(result.discursivePassed).toBe(false);
  expect(result.passed).toBe(false);
});

test("embaralha as questões ao entrar novamente no mesmo simulado", async ({ page }) => {
  await createAccount(page);
  await startFirstSimulation(page);

  const firstOrder = await page.locator(".question-card").evaluateAll((cards) =>
    cards.map((card) => card.getAttribute("data-question-id")),
  );
  expect(firstOrder).toHaveLength(45);

  await page.getByRole("button", { name: "Todos os simulados" }).click();
  await page.getByTestId("start-sim-01").click();
  const secondOrder = await page.locator(".question-card").evaluateAll((cards) =>
    cards.map((card) => card.getAttribute("data-question-id")),
  );

  expect(secondOrder).toHaveLength(45);
  expect(new Set(secondOrder)).toEqual(new Set(firstOrder));
  expect(secondOrder).not.toEqual(firstOrder);
});

test("corrige a objetiva, aplica mínimos por conteúdo e mostra o gabarito", async ({ page }) => {
  await createAccount(page);
  await startFirstSimulation(page);

  for (const question of mockExams[0].questions) {
    await page
      .getByTestId(`question-${question.id}`)
      .locator(`input[value="${question.correctAnswer}"]`)
      .check();
  }
  await fillDiscursiveAnswers(page, "15");
  await page.getByTestId("finish-quiz").click();

  await expect(page.getByTestId("result-status")).toHaveText("Aprovado na simulação");
  await expect(page.getByTestId("objective-status")).toHaveText("Aprovado");
  await expect(page.getByTestId("review-question")).toHaveCount(45);
  await expect(page.getByTestId("review-correct-answer")).toHaveCount(45);
  await expect(page.locator(".review-correct")).toHaveCount(45);
  await expect(page.getByText("Ver espelho de resposta").first()).toBeVisible();
  await expect(page.getByText("Sobre este resultado de treino")).toBeVisible();
  await expect(page.getByText(/conferidos no Anexo III/)).toBeVisible();
  await expect(page.getByText(/prova de títulos \(6,5 pontos, classificatória\)/)).toBeVisible();
  await expect(page.getByText("Exige no mínimo 18/30 pontos. Nota autodeclarada.")).toBeVisible();
});

test("aprova exatamente nos limites de 60 por cento e 18 pontos", async ({ page }) => {
  await createAccount(page);
  await startFirstSimulation(page);

  const correctBySubject = {
    portuguese: 10,
    logical: 5,
    municipal: 9,
    specific: 7,
  };
  const selectedBySubject = {
    portuguese: 0,
    logical: 0,
    municipal: 0,
    specific: 0,
  };

  for (const question of mockExams[0].questions) {
    if (selectedBySubject[question.subject] >= correctBySubject[question.subject]) continue;
    await page
      .getByTestId(`question-${question.id}`)
      .locator(`input[value="${question.correctAnswer}"]`)
      .check();
    selectedBySubject[question.subject] += 1;
  }

  await fillDiscursiveAnswers(page, "9");
  await page.getByTestId("finish-quiz").click();

  await expect(page.getByTestId("objective-points")).toHaveText("60");
  await expect(page.getByTestId("discursive-points")).toHaveText("Discursiva: 18/30");
  await expect(page.getByTestId("result-status")).toHaveText("Aprovado na simulação");
});

test("reprova quem zera um conteúdo, mesmo atingindo o percentual total", async ({ page }) => {
  await createAccount(page);
  await startFirstSimulation(page);

  for (const question of mockExams[0].questions) {
    if (question.subject === "municipal") continue;
    await page
      .getByTestId(`question-${question.id}`)
      .locator(`input[value="${question.correctAnswer}"]`)
      .check();
  }
  await fillDiscursiveAnswers(page, "15");
  await page.getByTestId("finish-quiz").click();

  await expect(page.getByTestId("objective-status")).toHaveText("Reprovado");
  await expect(page.getByTestId("result-status")).toHaveText("Reprovado nesta simulação");
});
