/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { navigator } from "../../support/navigator";
import { newButton } from "../../support/newButton";


function return_quantity() {
    cy.get('td[name="product_uom_qty"]').each(($element)=>{
        cy.wrap($element).as("Return Quantity").click();
        cy.get("@Return Quantity").find("input").clear();
        cy.wait(500);
        cy.get("@Return Quantity").find("input").type("1{enter}");
    })
}

function save_button(){
    cy.wait(1000);
    cy.get('button[aria-label="Save manually"]').should("have.class","o_form_button_save").click();
}

function discard_button(){
    cy.wait(1000);
    cy.get('button[aria-label="Discard changes"]').should("have.class","o_form_button_cancel")
}

function cancelButton() {
    cy.wait(500);
    cy.contains("span","Cancel").should("exist");
}

function print_button() {
    cy.wait(500);
    cy.contains("span","Print").should("exist");
}

function submit_button() {
    cy.wait(500);
    cy.contains("span","Submit").should("exist").click();
}

function recommender_button() {
    cy.wait(500);
    cy.contains("span","Recommender").should("exist").click();
}

function approve_button() {
    cy.wait(500);
    cy.contains("span","Approved").should("exist").click();
}

function approval_flow(){
    print_button();
    discard_button();
    save_button();
    cancelButton();
    submit_button();
    print_button();
    cancelButton();
    recommender_button();
    print_button();
    cancelButton();
    approve_button();
    print_button()
}

describe("Vendor Return",()=>{
    it("should be able to return product to vendor",()=>{
        logIn();
        navigator("Inventory","Operations","Vendor Return");
        newButton();
        cy.get("#mrr_id_0").click().wait(500).type("{enter}");
        cy.wait(1000);
        return_quantity();
        approval_flow();
    })
})