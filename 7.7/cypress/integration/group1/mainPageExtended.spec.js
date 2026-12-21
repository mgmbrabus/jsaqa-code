const selectors = require("../../fixtures/selectors.json");


describe("Extended main page checks", () => {
  beforeEach(() => {
    cy.visit("/client/index.php");
  });

  it("Should switch between days in navigation", () => {
    cy.get(selectors.dayLink).eq(2).click();
    cy.get(selectors.dayLink)
      .eq(2)
      .should("have.class", "page-nav__day_chosen");
  });

  it("Should show available seances for each movie", () => {
    cy.get(selectors.movieTitle).should("have.length.greaterThan", 0);
    cy.get(selectors.seanceTime).first().should("be.visible");
  });
});
