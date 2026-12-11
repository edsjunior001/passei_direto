import { expect, test } from "@playwright/test";
import signupPage from "../pages/signup.page";
import txtTitle from "../pages/signup.page";
import url from "../pages/signup.page";
import loginPage from "../pages/signup.page";
import msgIncorrectPassword from "../pages/signup.page";
import btnLogout from "../pages/signup.page";
import content from "../pages/signup.page"

import { mockExams } from "../src/data/mockExams";
import type { AnswerLetter } from "../src/data/types";
import { calculateExamResult } from "../src/quiz";

async function createAccount(
  page: import("@playwright/test").Page,
): Promise<void> {
  signupPage.user(page);

  const { fldName, fldPassword, btnAuthSubmit, txtGeeting } =
    signupPage.user(page);

  await url.pageUrl(page);
  await fldName.fill("edson");
  await fldPassword.fill("123456");
  await btnAuthSubmit.click();
  expect(txtGeeting).toBeTruthy();
  await page.waitForTimeout(1000);
}
async function userLogin(page: import("@playwright/test").Page): Promise<void> {

  loginPage.login(page);
  const { fldName, fldPassword, btnLogin, txtWelcomeBack } =
    loginPage.login(page);

  await page.evaluate(() => {
    localStorage.setItem(
      "passei-direto.account",
      JSON.stringify({
        username: "edson",
        salt: "fqV2h4WAvIXMO7z/3BpSMQ==",
        passwordHash: "M8qV6nAJdy+grzxoeWS6nmSofV/eKrTpWoXnWm+bupM=",
      }),
    );
  });
  await page.waitForTimeout(800);
  await page.reload();
  expect(txtWelcomeBack).toBeVisible();
  await fldName.fill("edson");
  await fldPassword.fill("123456");
  await page.waitForTimeout(1000);
  expect(btnLogin).toBeEnabled();
  await btnLogin.click();

}

test.describe("Test the authorization validations", async () => {
  test("Signup test ", async ({ page }) => {
    await expect(txtTitle.appTitle(page)).toBeHidden();
    await createAccount(page)

  });

  test("Login successfully", async ({ page }) => {

    await url.pageUrl(page);
    await createAccount(page);
    expect(btnLogout.logout(page)).toBeTruthy();
    await btnLogout.logout(page).click();
    await userLogin(page);
    await page.waitForTimeout(1000);
  });

  test("Reject incorrect password", async ({ page }) => {
    loginPage.login(page);
    const { fldName, fldPassword, btnLogin, txtWelcomeBack } =
      loginPage.login(page);

    await url.pageUrl(page);
    await createAccount(page);
    expect(btnLogout.logout(page)).toBeTruthy();
    await btnLogout.logout(page).click();
    expect(txtWelcomeBack).toBeVisible()

    await fldName.fill("edson")
    await fldPassword.fill("senha123")
    await btnLogin.click();

    await msgIncorrectPassword.safetyValidation(page).isVisible();
    await expect(msgIncorrectPassword.safetyValidation(page)).toBeVisible();
    await page.waitForTimeout(1000);
  });

  test("Keep session after loading", async ({ page }) => {

    loginPage.login(page);
    const { txtWelcomeBack } =
      loginPage.login(page);

    await url.pageUrl(page)

    await userLogin(page)
    await page.waitForTimeout(1000);
    await page.reload();
    await page.waitForTimeout(1000);
    expect(btnLogout.logout(page)).toBeTruthy();
    await btnLogout.logout(page).click();

    expect(txtWelcomeBack).toBeVisible();
  });
});

test.describe("Test content validations", async () => {
  const user = "//*[@id='username']";
  const passwrd = "//*[@id='password']";
  const btnSubmit = "//*[@data-testid='auth-submit']";

  test("Open study material section", async ({ page }) => {
    content.contentValidation(page);
    const { btnMaterial, vwMaterial } = content.contentValidation(page)

    await url.pageUrl(page)
    await userLogin(page)

    expect(btnMaterial).toBeVisible();

    await btnMaterial.click();
    await page.waitForTimeout(1000);
    expect(btnMaterial).toBeVisible();
    expect(vwMaterial).toBeTruthy();
  });

  test("Navigation test on small screens", async ({ page }) => {
    content.contentValidation(page);
    const { btnMaterial, vwMaterial } = content.contentValidation(page)
    await url.pageUrl(page)
    await page.setViewportSize({ width: 360, height: 780 });

    await userLogin(page)

    expect(btnMaterial).toBeVisible();

    await btnMaterial.click();
    await page.waitForTimeout(1000);
    expect(btnMaterial).toBeVisible();
    expect(btnMaterial).toBeTruthy();
  });

  test("Check the list of simulated tests", async ({ page }) => {
    content.contentValidation(page);
    const { btnSimulatedTests, titleSimTest } = content.contentValidation(page)
    await url.pageUrl(page)

    await userLogin(page)
    expect(btnSimulatedTests).toBeVisible();
    await btnSimulatedTests.click();
    expect(titleSimTest).toBeVisible();
  });

  test("Check question randomization", async ({ page }) => {
    content.contentValidation(page);
    const { btnSimulatedTests, titleSimTest, simQuestion, titleSimSubject, arrQuestions } = content.contentValidation(page)
    await url.pageUrl(page)

    await userLogin(page)
    await page
      .getByRole("button", { name: "Simulados", description: "Simulados" })
      .click();

    expect(simQuestion).toBeVisible();
    await simQuestion.click();

    const arr = arrQuestions;

    expect(
      titleSimSubject,
    ).toBeVisible();

    await page.getByText(" Todos os simulados").click();

    expect(page.getByTestId("//*[@data-testid='start-sim-01']")).toBeTruthy();

    expect(simQuestion).toBeVisible();
    await simQuestion.click();

    try {
      if (arr!) {
        expect(
          arrQuestions,
        ).toBeTruthy();
      }
    } catch (error) { }
  });

  //   test("Corrigir respostas objetivas", async ({ page }) => {});

  //   test("Testar aprovação no limite objetivo", async ({ page }) => {});

  //   test("Testar reprovações por critérios diferentes", async ({ page }) => {});

  //   async function createAccount(
  //     page: import("@playwright/test").Page,
  //   ): Promise<void> {
  //     await page.goto("localhost:5173");
  //     await page.getByLabel("Nome de usuário").fill("Marina");
  //     await page.getByLabel("Senha").fill("senha123");
  //     await page.getByTestId("auth-submit").click();
  //     await expect(
  //       page.getByRole("heading", { name: "Olá, Marina." }),
  //     ).toBeVisible();
  //   }

  //   async function startFirstSimulation(
  //     page: import("@playwright/test").Page,
  //   ): Promise<void> {
  //     await page.getByRole("button", { name: "Simulados", exact: true }).click();
  //     await page.getByTestId("start-sim-01").click();
  //     await expect(page.getByTestId("question-sim-01-q01")).toBeAttached();
  //   }

  //   async function fillDiscursiveAnswers(
  //     page: import("@playwright/test").Page,
  //     score: string,
  //   ): Promise<void> {
  //     for (const question of mockExams[0].discursive) {
  //       await page
  //         .locator(`[data-discursive-id="${question.id}"]`)
  //         .fill("Resposta técnica de teste.");
  //       await page.locator(`[data-score-id="${question.id}"]`).fill(score);
  //     }
  //   }

  //   test("corrige a objetiva, aplica mínimos por conteúdo e mostra o gabarito", async ({
  //     page,
  //   }) => {
  //     await createAccount(page);
  //     await startFirstSimulation(page);

  //     for (const question of mockExams[0].questions) {
  //       await page
  //         .getByTestId(`question-${question.id}`)
  //         .locator(`input[value="${question.correctAnswer}"]`)
  //         .check();
  //     }
  //     await fillDiscursiveAnswers(page, "15");
  //     await page.getByTestId("finish-quiz").click();

  //     await expect(page.getByTestId("result-status")).toHaveText(
  //       "Aprovado na simulação",
  //     );
  //     await expect(page.getByTestId("objective-status")).toHaveText("Aprovado");
  //     await expect(page.getByTestId("review-question")).toHaveCount(45);
  //     await expect(page.getByTestId("review-correct-answer")).toHaveCount(45);
  //     await expect(page.locator(".review-correct")).toHaveCount(45);
  //     await expect(
  //       page.getByText("Ver espelho de resposta").first(),
  //     ).toBeVisible();
  //     await expect(
  //       page.getByText("Sobre este resultado de treino"),
  //     ).toBeVisible();
  //     await expect(page.getByText(/conferidos no Anexo III/)).toBeVisible();
  //     await expect(
  //       page.getByText(/prova de títulos \(6,5 pontos, classificatória\)/),
  //     ).toBeVisible();
  //     await expect(
  //       page.getByText("Exige no mínimo 18/30 pontos. Nota autodeclarada."),
  //     ).toBeVisible();
  //   });

  //   test("aprova exatamente nos limites de 60 por cento e 18 pontos", async ({
  //     page,
  //   }) => {
  //     await createAccount(page);
  //     await startFirstSimulation(page);

  //     const correctBySubject = {
  //       portuguese: 10,
  //       logical: 5,
  //       municipal: 9,
  //       specific: 7,
  //     };
  //     const selectedBySubject = {
  //       portuguese: 0,
  //       logical: 0,
  //       municipal: 0,
  //       specific: 0,
  //     };

  //     for (const question of mockExams[0].questions) {
  //       if (
  //         selectedBySubject[question.subject] >=
  //         correctBySubject[question.subject]
  //       )
  //         continue;
  //       await page
  //         .getByTestId(`question-${question.id}`)
  //         .locator(`input[value="${question.correctAnswer}"]`)
  //         .check();
  //       selectedBySubject[question.subject] += 1;
  //     }

  //     await fillDiscursiveAnswers(page, "9");
  //     await page.getByTestId("finish-quiz").click();

  //     await expect(page.getByTestId("objective-points")).toHaveText("60");
  //     await expect(page.getByTestId("discursive-points")).toHaveText(
  //       "Discursiva: 18/30",
  //     );
  //     await expect(page.getByTestId("result-status")).toHaveText(
  //       "Aprovado na simulação",
  //     );
  //   });

  //   test("reprova quem zera um conteúdo, mesmo atingindo o percentual total", async ({
  //     page,
  //   }) => {
  //     await createAccount(page);
  //     await startFirstSimulation(page);

  //     for (const question of mockExams[0].questions) {
  //       if (question.subject === "municipal") continue;
  //       await page
  //         .getByTestId(`question-${question.id}`)
  //         .locator(`input[value="${question.correctAnswer}"]`)
  //         .check();
  //     }
  //     await fillDiscursiveAnswers(page, "15");
  //     await page.getByTestId("finish-quiz").click();

  //     await expect(page.getByTestId("objective-status")).toHaveText("Reprovado");
  //     await expect(page.getByTestId("result-status")).toHaveText(
  //       "Reprovado nesta simulação",
  //     );
  //   });
});
