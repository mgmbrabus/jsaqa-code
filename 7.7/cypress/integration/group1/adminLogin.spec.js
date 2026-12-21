const loginData = require("../../fixtures/loginData.json");
const selectors = require("../../fixtures/selectors.json");


describe("Admin login tests", () => {
  beforeEach(() => {
    cy.visit("/admin/");
  });

  it("Happy path: should login with valid credentials", () => {
    cy.get(selectors.adminEmail).type(loginData.valid.email);
    cy.get(selectors.adminPassword).type(loginData.valid.password);
    cy.get(selectors.adminLoginBtn).click();
    cy.contains("Управление залами").should("be.visible");
  });

  it("Sad path: should show error with invalid credentials", () => {
    cy.get(selectors.adminEmail).type(loginData.invalid.email);
    cy.get(selectors.adminPassword).type(loginData.invalid.password);
    cy.get(selectors.adminLoginBtn).click();
    cy.contains("Ошибка авторизации!").should("be.visible");
  });
});
