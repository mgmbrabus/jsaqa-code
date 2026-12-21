const loginData = require("../../fixtures/loginData.json");
const selectors = require("../../fixtures/selectors.json");


describe("Ticket booking using movie title from admin panel", () => {
  it("Should book a seat for a movie scheduled in admin", () => {
    cy.visit("/admin/");
    cy.get(selectors.adminEmail).type(loginData.valid.email);
    cy.get(selectors.adminPassword).type(loginData.valid.password);
    cy.get(selectors.adminLoginBtn).click();

    cy.get(selectors.adminHallMovieTitle)
      .first()
      .invoke("text")
      .then((movieName) => {
        const trimmedName = movieName.trim();

        cy.visit("/client/index.php");
        cy.get(selectors.dayLink).eq(1).click();

        cy.contains(selectors.movieTitle, trimmedName)
          .closest(".movie")
          .find(selectors.seanceTime)
          .first()
          .click();

        cy.get(selectors.hallWrapper).should("be.visible");
        cy.get(selectors.freeStandardSeat).first().click();
        cy.get(selectors.bookButton).click();
        cy.get(selectors.bookButton).click();

        cy.get(selectors.ticketTitle).should("contain", "Электронный билет");
      });
  });
});
