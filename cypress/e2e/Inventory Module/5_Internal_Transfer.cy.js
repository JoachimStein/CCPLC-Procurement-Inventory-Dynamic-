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

function inStock_product(source,destination) {
    navigator("Inventory","Reporting","Locations");
    cy.get("input.o_searchview_input").as("Search Box").click();
        cy.wait(500);
        cy.get("@Search Box").type("{backspace}");
        cy.get("@Search Box",{timeout:10000}).type(source);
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
            navigator("Inventory","Operations","Internal Transfer");
            newButton();
            cy.wait(1000);
            vendorSelection();
            cy.wait(1000);
            inputFields(source,destination);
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

function inputFields(source,destination){
    cy.get("#picking_type_id_0").click().wait(500).type("{enter}");
    cy.wait(500);
    cy.get("#location_id_0").as("Source").click().wait(500).clear().wait(500).type(source);
    cy.wait(500);
    cy.get("@Source").type("{enter}");
    cy.wait(1000);
    cy.get("#location_dest_id_0").as("Destination").click().wait(500).clear().wait(500).type(destination[random_number_generator(1,destination.length)]);
    cy.wait(500);
    cy.get("@Destination").type("{enter}");
    cy.wait(500);
    cy.get("#remarks_0").type("Created through Automation");
    cy.wait(1000);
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

function send_for_approve_button() {
    cy.wait(500);
    cy.contains("span","Send For Approve").should("exist").click();
}

function approve_button() {
    cy.wait(500);
    cy.contains("span","Approved").should("exist").click();
}

function print_button() {
    cy.wait(500);
    cy.contains("span","Print").should("exist");
}

function approval_flow(){
    print_button();
    discard_button();
    save_button();
    print_button();
    cancelButton();
    send_for_approve_button();
    print_button();
    approve_button();
    print_button();
}

describe("Internal Transfer",()=>{
    it("Select Vendor Dynamically",()=>{
        const src_location = "Main Store/Stock";
        const dest_location = ["Main Store/Admin store", "Main Store/IT Store", "Main Store/Manufacturing Stock"];
        logIn();
        inStock_product(src_location,dest_location);
        cy.wait(1000);
        approval_flow();
    })
    Cypress.on("uncaught:exception",(err,runnable)=>{
        return false;
    })
})