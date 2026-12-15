describe("User API integration tests", () => {
  it("Should create a new user", () => {
    const uniqueName = `Ivan_${Date.now()}`;
    const user = {
      firstName: uniqueName,
      surName: "Ivanov",
    };

    cy.createUser(user).then((createRes) => {
      expect(createRes.status).to.eq(200);

      cy.getAllUsers().then((listRes) => {
        expect(listRes.status).to.eq(200);
        const createdUser = listRes.body.find((u) => u.firstName === uniqueName);
        expect(createdUser).to.not.be.undefined;

        cy.getUser(createdUser.id).then((getRes) => {
          expect(getRes.status).to.eq(200);
          expect(getRes.body.firstName).to.eq(uniqueName);
          expect(getRes.body.surName).to.eq("Ivanov");
        });

        cy.deleteUser(createdUser.id);
      });
    });
  });

  it("Should update an existing user", () => {
    const uniqueName = `Petr_${Date.now()}`;
    const updatedName = `Sergey_${Date.now()}`;

    cy.createUser({
      firstName: uniqueName,
      surName: "Petrov",
    }).then(() => {
      cy.getAllUsers().then((listRes) => {
        const createdUser = listRes.body.find((u) => u.firstName === uniqueName);
        expect(createdUser).to.not.be.undefined;

        cy.updateUser(createdUser.id, updatedName, "Sergeev").then((updRes) => {
          expect(updRes.status).to.eq(200);
        });

        cy.getUser(createdUser.id).then((getRes) => {
          expect(getRes.status).to.eq(200);
          expect(getRes.body.firstName).to.eq(updatedName);
          expect(getRes.body.surName).to.eq("Sergeev");
        });

        cy.deleteUser(createdUser.id);
      });
    });
  });

  it("Should delete an existing user", () => {
    const uniqueName = `Anna_${Date.now()}`;

    cy.createUser({
      firstName: uniqueName,
      surName: "Smirnova",
    }).then(() => {
      cy.getAllUsers().then((listRes) => {
        const createdUser = listRes.body.find((u) => u.firstName === uniqueName);
        expect(createdUser).to.not.be.undefined;

        cy.deleteUser(createdUser.id).then((delRes) => {
          expect(delRes.status).to.eq(200);
        });

        cy.getUser(createdUser.id).then((getRes) => {
          expect(getRes.status).to.be.oneOf([400, 404]);
        });
      });
    });
  });
});
