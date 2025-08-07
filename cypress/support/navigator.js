export function navigator(module , menu, subMenu){
    cy.wait(1000);
    cy.contains("a", module, { timeout:10000 }).should("exist").click();
    cy.contains("span", menu, { timeout:10000 }).should("exist").click();
    cy.contains("a", subMenu, { timeout:10000 }).should("exist").click();
}