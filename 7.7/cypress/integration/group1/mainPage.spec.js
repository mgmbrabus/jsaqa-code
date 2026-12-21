const selectors = require("../../fixtures/selectors.json");


describe("Main page display tests", () => {
  beforeEach(() => {
    cy.visit("/client/index.php");
  });

  it("Should display header and 7 days navigation", () => {
    cy.get(selectors.pageHeader).should("contain", "Идёмвкино");
    cy.get(selectors.dayLink).should("have.length", 7);
  });

  it("Should display movies list and available seances", () => {
    cy.get(selectors.dayLink).eq(1).click();
    cy.get(selectors.movieTitle).should("have.length.greaterThan", 0);
    cy.get(selectors.seanceTime).should("have.length.greaterThan", 0);
  });
});
