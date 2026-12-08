// End to end test: navigation, sign up, read only role, contact form and sign out.
describe("Portfolio", () => {
  const email = `e2e.${Date.now()}@example.com`;

  it("completes a visitor journey", () => {
    cy.visit("/");
    cy.contains("a", "Projects").click();
    cy.url().should("include", "/projects");

    cy.visit("/signup");
    cy.get("#name").type("E2E User");
    cy.get("#email").type(email);
    cy.get("#password").type("secret123");
    cy.contains("button", "Sign up").click();
    cy.contains("Sign out (user)");

    cy.contains("a", "Projects").click();
    cy.contains("Projects from the database");
    cy.contains("Add record").should("not.exist");

    cy.contains("a", "Contact").click();
    cy.get("#firstName").type("Elena");
    cy.get("#lastName").type("Garcia");
    cy.get("#contactNumber").type("4165550100");
    cy.get("#email").type("elena@example.com");
    cy.get("#message").type("Message sent by the end to end test.");
    cy.contains("button", "Send message").click();
    cy.location("pathname").should("eq", "/");

    cy.contains("button", "Sign out").click();
    cy.contains("a", "Sign in");
  });
});
