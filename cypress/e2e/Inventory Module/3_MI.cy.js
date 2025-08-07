/// <reference types = "cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";
import { navigator } from "../../support/navigator";
//import { random_number_generator } from "../../support/randomNumberGenerator";

function select_MI_reference_no () {
    cy.get("#requisition_id_0").as("MI").click();
    cy.wait(700);
    cy.get("@MI").type("{enter}");
}

function write_remarks() {
    cy.get('[name="note"]').wait(500).click();
    cy.wait(1000);
    cy.get("#note_0").type("Issued by \"Automation Tester\"");
}

function discard_action() {
    cy.wait(1000);
    cy.get('[aria-label="Discard changes"]').should("exist");
}

function save_action() {
    cy.wait(1000);
    cy.get('[aria-label="Save manually"]').should("exist").click();
}

function cancel_button() {
    cy.wait(1000);
    cy.contains("span","Cancel").should("exist");
}

function approve_button() {
    cy.wait(1000);
    cy.contains("span","Approve").should("exist").click();
}

function print_button() {
    cy.wait(1000);
    cy.contains("span","Print").should("exist");
}

Cypress._.times(2,()=>{
    describe("Material Issue",()=>{
    it("Material Issue - User should be able to do Material issue", ()=>{
        logIn();
        navigator("Inventory","Operations","Material Issue");
        newButton();
        select_MI_reference_no();
        write_remarks();
        discard_action();
        save_action();
        cancel_button();
        approve_button();
        print_button()
    })
})
})