/// <reference types = "cypress"/>
const xlsx = require('xlsx');

describe('Create Excel File', () => {
    it('should fetch product name and save it to an excel file', () => {
        cy.viewport(1600, 800);
        cy.visit("http://192.168.3.187:7071/web/login");
        cy.get("#login").type("Admin");
        cy.get("#password").type("@Admin123");
        cy.get(".btn.btn-primary").click();
        cy.get(".oi.oi-apps").click();
        cy.contains("Inventory").click();
        cy.contains("Products").click();
        cy.get("a").contains("Products").click();
        cy.wait(1000);
        cy.get(".o_pager_limit")
            .then(($el) => {
                const totalProducts = $el.text();
                cy.get(".o_pager_value")
                    .click();
                cy.wait(1000);
                cy.get("input.o_pager_value")
                    .clear()
                    .type(`1 - ${totalProducts} {enter}`, { timeout: 100000 });
                cy.get(".o_pager_value").contains(`1-${totalProducts}`).should("be.visible");
            });
        excelGenerator();
    })
})
function excelGenerator() {
    let productsList = [];
    cy.get(".o_kanban_record_title").each(($el, index) => {
        productsList.push([index + 1, $el.text().trim()]);
    }).then(() => {
        const ws = xlsx.utils.aoa_to_sheet([["Serial No.", "Products"], ...productsList]);
        const wb = xlsx.utils.book_new();
        xlsx.utils.book_append_sheet(wb, ws, "List of Products");
        cy.writeFile("cypress/fixtures/List of Products.xlsx", xlsx.write(wb, { bookType: 'xlsx', type: 'base64' }), 'base64');
    });
}