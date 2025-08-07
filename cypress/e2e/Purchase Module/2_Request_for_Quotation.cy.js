/// <reference types="cypress"/>
import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";


function selectSinglePR() {
    cy.wait(1000);
    cy.get("#purchase_request_ids_0").click().wait(500).type("{enter}");
}

function selectMultiplePR() {
    let prNum = (Math.round(Math.random() * 2) + 2);
    let count = 0;
    while (count < prNum) {
        cy.wait(500);
        cy.get("#purchase_request_ids_0").click().wait(500).type("{enter}");
        count += 1;
    }
}

function confirmRFQ() {
    cy.wait(1000);
    cy.get("button").contains("Cancel").should("have.text", "Cancel");
    cy.get("button").contains("Confirm").should("have.text", "Confirm").wait(200).click();
}

function createQuotationButton() {
    cy.wait(1000);
    cy.get('[name="action_multiple_quotation_creation"]').should("exist").click();
}

function ns_based(){
    singleVendorSelection();                // For Notesheet
    unitPrice();
    createQuotation();
}

function cs_based(){
    multipleVendorSelection();              // For Comparative Statement
    unitPrice();
    createQuotation();
}

function singleVendorSelection() {
    cy.wait(1000);
    cy.get('#partner_ids_0').as("Vendor").click().type("Confidence Cement");
    cy.get('@Vendor').wait(500).type('{enter}');
}

function multipleVendorSelection() {
    const vendorArr = ["Confidence Cement","Star Tech", "Khawja",  "Japan Solartech Limited"]; 
    vendorArr.forEach((ven) => {
        cy.get('#partner_ids_0').as("Vendor").click().type(ven);
        cy.get('@Vendor').wait(500).type('{enter}');
    })
}

function unitPrice() {
    cy.wait(1000);
    cy.get('div[name="price_unit"]').not(".o_readonly_modifier").each(($el) => {
        let randomPrice = (Math.random() * 90) + 10;
        cy.wrap($el).click().clear().wait(200).type(randomPrice);
    })
}

function createQuotation() {
    cy.wait(1000);
    cy.get("button").contains("Cancel").should("have.text", "Cancel");
    cy.wait(1000);
    cy.get("button").contains("Create Quotation").should("exist").click();
}

function amendment_close_assertion() {
    cy.wait(1000);
    cy.contains('button', "Amendment").should("exist");
    cy.contains("button", "Close").should("exist");
}

function saveQuotationFile() {
    cy.get("button[name=\"action_show_quotation_list\"]").should("exist").click();
    cy.wait(500);
    cy.get("[name=\"origin\"]").eq(0).click();
    cy.contains("span", "Print", { matchCase: false }).should("exist").click();
    cy.wait(500);
    cy.contains("button", "Save", { matchCase: false }).should("exist").click();
    cy.wait(10000);
}

Cypress._.times(1,()=>{
describe("Request for Quotation", () => {
    // it("For Comparative Statement with Single PR RFQ", () => {
    //     logIn();
    //     cy.contains("Purchase").click();                    // Navigate to Module
    //     cy.contains("Orders").click();
    //     cy.contains("Request For Quotation").click();
    //     //cy.get("[name=\"name\"]").eq(0).click();
    //     newButton();
    //     selectSinglePR();                                 // Select Single PR
    //     confirmRFQ();                                     // Confirm button click   
    //     createQuotationButton();                          // Create Quotation
    //     cs_based();
    //     amendment_close_assertion();                      // Assertions
    //     //saveQuotationFile();                              // Save Report
    // })
    it("For Comparative Statement with Multiple PR RFQ", () => {
        logIn();
        cy.contains("Purchase").click();                    // Navigate to Module
        cy.contains("Orders").click();
        cy.contains("Request For Quotation").click();
        //cy.get("[name=\"name\"]").eq(0).click();
        newButton();
        selectMultiplePR();                             // Select Multiple PR
        confirmRFQ();                                     // Confirm button click   
        createQuotationButton();                          // Create Quotation
        cs_based();
        amendment_close_assertion();                      // Assertions
        //saveQuotationFile();                              // Save Report
    })
    // it("For Notesheet with single PR", () => {
    //     logIn();
    //     cy.contains("Purchase").click();                    // Navigate to Module
    //     cy.contains("Orders").click();
    //     cy.contains("Request For Quotation").click();
    //     //cy.get("[name=\"name\"]").eq(0).click();
    //     newButton();
    //     selectSinglePR();                                 // Select Single PR
    //     confirmRFQ();                                     // Confirm button click   
    //     createQuotationButton();                          // Create Quotation
    //     ns_based();
    //     amendment_close_assertion();                      // Assertions
    //     //saveQuotationFile();                              // Save Report
    // })
    //     it("For Notesheet with multiple PR", () => {
    //     logIn();
    //     cy.contains("Purchase").click();                    // Navigate to Module
    //     cy.contains("Orders").click();
    //     cy.contains("Request For Quotation").click();
    //     //cy.get("[name=\"name\"]").eq(0).click();
    //     newButton();
    //     selectMultiplePR();                             // Select Multiple PR
    //     confirmRFQ();                                     // Confirm button click   
    //     createQuotationButton();                          // Create Quotation
    //     ns_based();
    //     amendment_close_assertion();                      // Assertions
    //     //saveQuotationFile();                              // Save Report
    // })
    // it("For DPO", () => {
    //     logIn();
    //     cy.contains("Purchase").click();                    // Navigate to Module
    //     cy.contains("Orders").click();
    //     cy.contains("Request For Quotation").click();
    //     //cy.get("[name=\"name\"]").eq(0).click();
    //     newButton();
    //     // selectSinglePR();                                 // Select Single PR
    //     selectMultiplePR();                             // Select Multiple PR
    //     confirmRFQ();                                     // Confirm button click   
    //     amendment_close_assertion();                      // Assertions
    // })
    Cypress.on("uncaught:exception", (err, runnable) => {
        return false;
    });
})
})

