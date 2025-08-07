/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { navigator } from "../../support/navigator";
import { newButton } from "../../support/newButton";
import { random_number_generator } from "../../support/randomNumberGenerator";

function vendorSelection() {
    cy.wait(1000);
    cy.get("#partner_id_0").click();
    cy.wait(500);
    cy.get('[class$="search_more"]').find("a").should("have.text","Search More...").click();
    cy.wait(1000);
    cy.get("span.o_pager_limit").then((total)=>{
        const totalVendorNumber = total.text().trim();
        cy.wait(500);
        cy.get("span.o_pager_value").click();
        cy.get("input.o_pager_value").clear().wait(500).type(`${random_number_generator(1,totalVendorNumber)}{enter}`);
        cy.wait(1000);
        cy.get('[name="display_name"]').click();
    })
}

function productSelection(){
    cy.wait(1000);
    cy.get('div[name="product_id"]').click();
    cy.wait(500);
    cy.get('[class$="search_more"]').find("a").should("have.text","Search More...").click();
    cy.wait(1000);
    cy.get("span.o_pager_limit").then((total)=>{
        const totalProductNumber = total.text().trim();
        cy.wait(500);
        cy.get("span.o_pager_value").click();
        cy.get("input.o_pager_value").clear().wait(500).type(`${random_number_generator(1,totalProductNumber)}{enter}`);
        cy.wait(1000);
        cy.get('[name="name"]').click();
    })
}

function inStock_product() {
    navigator("Inventory","Reporting","Locations");
    cy.get("input.o_searchview_input").as("Search Box").click();
        cy.wait(500);
        cy.get("@Search Box").type("{backspace}");
        cy.get("@Search Box",{timeout:10000}).type("Main Store/Stock");
        cy.contains("b","Location").should("exist").click();
        cy.wait(500);
        let stockProduct = [];
        cy.get('div[name="product_id"]').each(($product,index)=>{
            cy.get('[name="inventory_quantity_auto_apply"]').eq(index).then(($quantity)=>{
                const product_name = $product.text().trim();
                const product_quantity = $quantity.text().trim();
                stockProduct.push({ product_name, product_quantity });
            })
        }).then(()=>{
            navigator("Inventory","Others","3rd Party Loan");
            newButton();
            cy.wait(1000);
            vendorSelection();
            cy.wait(1000);
            cy.contains("a","Add a line").should("exist").click();
            cy.wait(500);
            const randomProduct = stockProduct[random_number_generator(1,stockProduct.length)];
            cy.get('div[name="product_id"]').as("Product").type(randomProduct.product_name);
            cy.wait(700);
            cy.get("@Product").type("{enter}");
            cy.wait(1000);
            cy.get('div[name="product_uom_qty"]').as("Demand").click();
            cy.wait(500);
            cy.get("@Demand").find("input").type(random_number_generator(1,randomProduct.product_quantity));
            cy.get("@Demand").find("input").wait(500).type("{enter}");
        })
}

function loan_received(){
    vendorSelection();
    cy.wait(500);
    cy.get("#third_party_loan_0").select("Received");
    cy.wait(1000);
    cy.contains("a","Add a line").should("exist").click();
    cy.wait(500);
    productSelection();
    cy.get('div[name="product_uom_qty"]').as("Demand").click();
    cy.wait(500);
    cy.get("@Demand").find("input").type(random_number_generator(1,30));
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

function send_for_approve_button() {
    cy.wait(500);
    cy.contains("span","Send For Approve").should("exist").click();
}

function approve_button() {
    cy.wait(500);
    cy.contains("span","Approved").should("exist").click();
}

function approval_flow(){
    print_button();
    discard_button();
    save_button();
    print_button();
    cancelButton();
    send_for_approve_button();
    print_button();
    cancelButton();
    approve_button();
    print_button();
}

describe("3rd Party Loan",()=>{
    it("3rd Party Loan -> Send",()=>{
        logIn();
        inStock_product();
        approval_flow()
    })
    it("3rd Party Loan -> Received",()=>{
        logIn();
        navigator("Inventory","Others","3rd Party Loan");
        newButton();
        loan_received();
        approval_flow()
    })
})