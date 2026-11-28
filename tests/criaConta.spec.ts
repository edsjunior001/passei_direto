import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }: { page: Page }) => {
  const url = await page.goto("localhost:5173");
});

test("Check title in the login page", async ({ page }) => {
  const title = "//*[@id='app']/main/section[2]/div/div/span[2]";

  await expect(page.locator(title)).toBeHidden();
});

test("Log in", async ({ page }) => {
  const login = "//*[@id='username']";
  const password = "//*[@id='password']";
  const authSubmit = "//*[@data-testid='auth-submit']";

  await page.locator(login).fill("edson");
  await page.locator(password).fill("123456");
  await page.locator(authSubmit).click();

  expect(page.locator('//*[@id="app"]/div/div/main/section[1]/div[1]/h1')).toBeTruthy();
});
