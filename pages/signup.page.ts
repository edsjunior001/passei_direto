export default {
    user(page: import("@playwright/test").Page) {
        const name = page.getByLabel("Nome de usuário").fill("edson");

        return name;
    },
};

