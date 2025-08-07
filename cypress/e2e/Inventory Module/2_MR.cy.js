/// <reference types = "cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";
import { navigator } from "../../support/navigator";
import { random_number_generator } from "../../support/randomNumberGenerator";

const xlsx = require("xlsx");


/**
 * Fill out the input fields at the master view of this form view
 */
function master_inputs(){
    cy.get("#department_id_0").as("Department").click().wait(500).type("Transport");
    cy.wait(500);
    cy.get("@Department").type("{enter}");
    const purpose_array = ["Corporate Use", "Gift", "Urgent Requirements"]
    cy.get("#purpose_0").type(purpose_array[random_number_generator(1,purpose_array.length)]);
    cy.get("#vehicle_id_0").as("Vehicle").click();
    cy.wait(500);
    cy.get("@Vehicle").type("{enter}");
    cy.get("#wh_location_id_0").click().wait(500).type("Main Store{enter}");
}

/**
 * Select Product randomly from generated Product List.xlsx file
 * Dynamically choose cost head corresponding to the selected budget
 * Input randomly generated requisition quantity
 * Optional : Remarks, Damaged Quantity 
 */
function requisition_table(){
    const filePath = "cypress/fixtures/List of Products.xlsx";
    cy.readFile(filePath, "base64").then((file)=>{
        const wb = xlsx.read(file, { type:"base64" });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const jsonData = xlsx.utils.sheet_to_json(ws);

        const productList = [];
        for(let i=0; i < random_number_generator(1,11); i++){
            productList.push(jsonData[random_number_generator(0,jsonData.length)].Products);
        }

        const uniqueData = [...new Set(productList)];
        let costHeads = [], requiredQuantity = [];
        Cypress.env("requiredProducts",uniqueData);
        uniqueData.forEach(item => {
            cy.contains("a","Add a line").should("exist").click();
            cy.get('[name="product_id"]',{timeout:10000}).find("input").as("Product").click();
            cy.wait(500);
            cy.get("@Product").type(item);
            cy.wait(500);
            cy.get("@Product").type("{enter}");


            cy.get('[name="budget_id"]').as("Budget").find("input").click();
            cy.wait(500);
            cy.get("@Budget",{timeout:10000}).find("li").not(':last').each(($element)=>{
                costHeads.push($element.text().trim().split("-")[1]);
            }).then((selected)=>{
                cy.get("@Budget").find("input").type(`${costHeads[random_number_generator(0,costHeads.length)]}`);
                cy.wait(500);
                cy.get("@Budget").find("input").type("{enter}");
            })

            cy.get('[name="quantity"] input').as("inputQuantity").click().clear().wait(500).type(`${random_number_generator(1,100)}`);
            cy.wait(500);
            cy.get("@inputQuantity").then(($value)=>{
                requiredQuantity.push($value.val().trim());
            })
            cy.get("@inputQuantity").type("{enter}");
            // cy.get('[name="damage_return"] input').click().clear().wait(500).type(`${random_number_generator(1,50)}{enter}`);
            // cy.get('[name="remarks"] input').click().wait(500).type("Urgent");
        });
        Cypress.env("requiredQuantity",requiredQuantity);

    })
}

/**
 * Approval Flow for the Material Requisition
 * Separate cancel button function for it's multiple use
 */
function cancel_button() {
    cy.wait(1000);
    cy.contains("span","Cancel").should("exist");
}

function approval_flow() {
    cy.get('[aria-label="Discard changes"]').should("exist");
    cy.get('[aria-label="Save manually"]').should("exist").click();
    cy.wait(1000);
    cancel_button();
    cy.contains("span","Send to Approver").should("exist").click();
    cy.wait(1000);
    cancel_button();
    cy.contains("span","Confirm").should("exist").click();
    cy.wait(1000);
    cy.contains("span","Print").should("exist");
}

Cypress._.times(2,()=>{
    describe("Material Requisition",()=>{
        it("Material Requisition",()=>{
            logIn();
            navigator("Inventor","Operations","Material Requisition");
            newButton();
            master_inputs();
            requisition_table();
            approval_flow();
        })
    })
})

