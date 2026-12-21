const selectors = require("../../fixtures/selectors.json");


describe("Negative booking checks", () => {
  it("Book button should be disabled when no seat is selected", () => {
    cy.visit("/client/index.php");
    cy.get(selectors.dayLink).eq(1).click();
    cy.get(selectors.seanceTime).first().click();

    cy.get(selectors.hallWrapper).should("be.visible");
    cy.get(selectors.bookButton).should("be.disabled");
  });
});
