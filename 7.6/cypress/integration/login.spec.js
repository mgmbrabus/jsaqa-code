describe("Books app tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("Should display main page", () => {
    cy.contains("Books list").should("be.visible");
  });

  it("Should successfully login", () => {
    cy.login("test@test.com", "test");
    cy.contains("Добро пожаловать test@test.com").should("be.visible");
  });

  it("Should not login with empty login", () => {
    cy.contains("Log in").click();
    cy.get("#mail").type(" ");
    cy.get("#pass").type("test");
    cy.contains("Submit").click();
    cy.get("#mail")
      .then(($el) => $el[0].checkValidity())
      .should("be.false");
  });

  it("Should not login with empty password", () => {
    cy.contains("Log in").click();
    cy.get("#mail").type("test@test.com");
    cy.contains("Submit").click();
    cy.get("#pass")
      .then(($el) => $el[0].checkValidity())
      .should("be.false");
  });

  it("Should add book to favorite", () => {
    const bookTitle = `Гарри Поттер ${Date.now()}`;
    cy.login("test@test.com", "test");
    cy.addBook(bookTitle, "Фэнтези", "Дж. К. Роулинг");
    cy.contains(".card-title", bookTitle)
      .parents(".card")
      .within(() => {
        cy.contains("Add to favorite").click();
      });
    cy.contains("Favorites").click();
    cy.contains(bookTitle).should("be.visible");
  });

  it("Should open book page from favorites", () => {
    const bookTitle = `Властелин колец ${Date.now()}`;
    cy.login("test@test.com", "test");
    cy.addBook(bookTitle, "Фэнтези", "Дж. Р. Р. Толкин", true);
    cy.contains("Favorites").click();
    cy.contains(bookTitle).click();
    cy.contains("Dowload book").should("be.visible");
  });

  it("Should delete book from favorite", () => {
    const bookTitle = `Хоббит ${Date.now()}`;
    cy.login("test@test.com", "test");
    cy.addBook(bookTitle, "Фэнтези", "Дж. Р. Р. Толкин", true);
    cy.contains("Favorites").click();
    cy.contains(".card-title", bookTitle)
      .parents(".card")
      .within(() => {
        cy.contains("Delete from favorite").click();
      });
    cy.contains(bookTitle).should("not.exist");
  });
});
