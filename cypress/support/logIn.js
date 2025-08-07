const userData = require("d:/CCL_Cypress/cypress/fixtures/credentials.json");

export function logIn() {
    cy.viewport(1400, 750);                             // Adjust Screen Resolution
    cy.visit("http://192.168.3.226:9090/web/login");    // URL
    cy.get("#login").type(userData.admin["User Name"]);
    cy.get("#password").type(userData.admin["Password"]);
    cy.get(".btn.btn-primary").click();
    cy.get(".oi.oi-apps").click();
}