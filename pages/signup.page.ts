export default {
  pageUrl(page: import("@playwright/test").Page) {
    const url = page.goto("localhost:5173");

    return url;
  },
  user(page: import("@playwright/test").Page) {
    const fldName = page.getByLabel("Nome de usuário");
    const btnAuthSubmit = page.getByTestId("auth-submit");
    const fldPassword = page.getByLabel("Senha");
    const txtGeeting = page.getByText("Olá, edson.");

    return { fldName, fldPassword, btnAuthSubmit, txtGeeting };
  },
  appTitle(page: import("@playwright/test").Page) {
    const txtTitle = page.getByLabel("Passei Direto · Curso 508");

    return txtTitle;
  },

  login(page: import("@playwright/test").Page) {
    const fldName = page.getByLabel("Nome de usuário");
    const fldPassword = page.getByLabel("Senha");
    const txtWelcomeBack = page.getByText("Que bom ter você de volta.");
    const btnLogin = page.getByText("Entrar na plataforma");

    return { fldName, fldPassword, btnLogin, txtWelcomeBack };
  },

  logout(page: import("@playwright/test").Page) {
    const btnLogout = page.getByText("Sair");

    return btnLogout;
  },

  safetyValidation(page: import("@playwright/test").Page) {
    const msgIncorrectPassword = page.getByText(
      "Nome de usuário ou senha incorretos.",
    );

    return msgIncorrectPassword;
  },
};
