/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";
const d = new Date();

function navigateAgreement() {
    cy.contains("a", "Purchase").should("exist").click();
    cy.contains("span", "Orders").should("exist").click();
    cy.contains("a", "Agreement", { matchCase: false }).should("exist").click();
}

function vendorSelection() {
    cy.wait(1000);
    cy.get("#vendor_id_0").should("exist").click().wait(700).type("Power{downArrow}{enter}");
}

function startDay() {
    const startDate = d.getDate();
    const startMonth = d.getMonth() + 1;
    const startYear = d.getFullYear();

    cy.wait(1000);
    cy.get("input#start_date_0").should("exist").click().clear().wait(700).type(`${startDate}/${startMonth}/${startYear}{enter}`);
}

function endDay() {
    let randomDate = Math.floor(Math.random() * 30);
    let randomMonth = Math.floor(Math.random() * 12);

    let endDate = d.getDate() + randomDate;
    while (endDate > 30) {
        endDate = endDate - 30;
    }
    let endMonth = d.getMonth() + randomMonth + 1;
    while (endMonth > 12) {
        endMonth = endMonth - 12;
        if (endMonth <= d.getMonth()){
            endMonth = d.getMonth()+2;
        }
    }
    let endYear = d.getFullYear();
    if (endMonth == 12 && endDate >= 25) {
        endYear += 1;
    }

    cy.wait(1000);
    cy.get("input#end_date_0").should("exist").click().clear().wait(700).type(`${endDate}/${endMonth}/${endYear}{enter}`);
}

function remarksField() {
    cy.wait(1000);
    cy.get("#remarks_0").type("Agreement created by Automation.");
}

function addAttachment() {
    cy.wait(1000);
    cy.get('input[type="file"][name="ufile"]').selectFile("cypress\\fixtures\\Annual-Report-2022-2023-Confidence-Cement.pdf",{force:true});
    cy.wait(50000);
}

function saveRecord(){
    cy.wait(1000);
    cy.get('button[aria-label="Discard changes"]').should("exist");
    cy.get('button[aria-label="Save manually"]').should("exist").click();
}

function scm_initiator(){
    cy.wait(1000);
    cy.contains("button","Confirm").should("exist").click();
}

describe("Agreement", () => {
    it("Agreement Creation", () => {
        logIn();
        navigateAgreement();
        newButton();
        vendorSelection();
        startDay();
        endDay();
        remarksField();
        addAttachment();
        saveRecord();
        scm_initiator();
    })
    Cypress.on("uncaught:exception",(err,runnable)=>{
        return false;
    })
})