export function newButton() {
    cy.wait(1000);
    cy.get(".o_list_button_add").each(($element) => {
        if ($element.is(":visible")) {
            cy.wrap($element).click({force:true});
        }
    });
}