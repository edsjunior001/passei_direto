import { expect, test } from "@playwright/test";

test.describe("Test the authorization validations", async () => {
  const login = "//*[@id='username']";
  const password = "//*[@id='password']";
  const authSubmit = "//*[@data-testid='auth-submit']";
  const title = "Passei Direto · Curso 508";

  test.beforeEach(async ({ browser }) => {
    //These instances using ({browser}) are used if we need to inject any specific infomration to the browser like cookies or proxy
    const context = await browser.newContext();
    const page = await context.newPage();
    //Its possible to just whrite this line using ({page}) fixture ditectly
    await page.goto("localhost:5173");
  });

  test("Check page title ", async ({ page }) => {
    await expect(page.getByTitle(title)).toBeHidden();
  });

  test("Create local account", async ({ page }) => {
    await page.goto("localhost:5173");
    await page.locator(login).fill("edson");
    await page.locator(password).fill("123456");
    await page.locator(authSubmit).click();
    expect(page.getByText("Olá, edson.")).toBeTruthy();
  });

  test("Reject incorrect password", async ({ page }) => {
    await page.goto("localhost:5173");
    await page.locator(login).fill("edson");
    await page.locator(password).fill("123456");
    await page.locator(authSubmit).click();
    expect(page.getByText("Olá, edson.")).toBeTruthy();

    expect(page.getByText("Sair")).toBeTruthy();

    await page.getByText("Sair").click();

    expect(page.getByText("Que bom ter você de volta.")).toBeVisible();

    await page.locator(login).fill("edson");
    await page.locator(password).fill("senha123");

    expect(page.locator(authSubmit)).toBeEnabled();
    await page.getByText("Entrar na plataforma").click();

    await page.getByText("Nome de usuário ou senha incorretos.").isVisible();

    await expect(
      page.getByText("Nome de usuário ou senha incorretos."),
    ).toBeVisible();
  });

  test("Keep session after loading", async ({ page }) => {
    await page.goto("localhost:5173");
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

    await page.locator(login).fill("edson");
    await page.locator(password).fill("123456");
    await page.locator(authSubmit).click();
    expect(page.getByText("Olá, edson.")).toBeTruthy();

    await page.reload();

    expect(page.getByText("Sair")).toBeTruthy();
    await page.getByText("Sair").click();

    expect(page.getByText("Que bom ter você de volta.")).toBeVisible();
  });
});
