/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";
import { navigator } from "../../support/navigator";
import { random_number_generator } from "../../support/randomNumberGenerator";

function return_quantity() {
    cy.wait(1000);
    let returnQty = [];
    cy.get('[name="mi_qty"]').each(($item)=>{
        returnQty.push($item.text().trim());
    }).then(()=>{
        cy.get('[name="product_uom_qty"]').each(($element,index)=>{
            cy.wrap($element).click().clear().wait(500).type(random_number_generator(1,returnQty[index]));
        })
    })
}

function masterView() {
    cy.get("#material_issue_id_0").as("MI").click();
    cy.wait(1000);
    cy.get("@MI").type("{enter}");
    cy.get("#department_id_0").as("Department").click().wait(1000).clear();
    cy.wait(1000);
    cy.get("@Department").type("Administration");
    cy.wait(500);
    cy.get("@Department").type("{downArrow}{enter}");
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

function send_for_review_button() {
    cy.wait(1000);
    cy.contains("span","Send For Review").should("exist").click();
}

function review_button() {
    cy.wait(1000);
    cy.contains("span","Reviewed").should("exist").click();
}

function validate_button() {
    cy.wait(1000);
    cy.contains("span","Validate").should("exist").click();
}

function print_button() {
    cy.wait(1000);
    cy.contains("span","Print").should("exist");
}

Cypress._.times(2, ()=>{
    describe("Material Issue Return",()=>{
    it("Material Issue Return - should be able to create & approve issue return", function(){
        logIn();
        navigator("Inventory","Operations","Material Issue Return");
        newButton();
        masterView();
        return_quantity();
        discard_action();
        save_action();
        cancel_button();
        send_for_review_button();
        review_button();
        validate_button();
        print_button();
        cy.screenshot();
        cy.wait(1000);
    })
    Cypress.on("uncaught:exception",(err,runnable)=>{
        return false;
    })
})
})