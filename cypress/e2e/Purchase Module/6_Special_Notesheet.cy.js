/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";

const subjectBody = require("../../fixtures/notesheet.json");
const d = new Date();

function nav_to_special_notesheet() {
    cy.wait(1000);
    cy.contains("a","Purchase",{matchCase:false}).should("exist").click();
    cy.wait(500);
    cy.contains("button","Orders",{matchCase:false}).should("exist").click();
    cy.wait(500);
    cy.contains("a","Special Note sheet",{matchCase:false}).should("exist").click();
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

function base_info() {
    cy.wait(1000);
    cy.get("#vendor_id_0").should("exist").click().clear().wait(1000).type("Confidence{enter}",{ timeout: 1000 });
    startDay();
    endDay();
}

function other_info(){
    cy.wait(1000);
    cy.get("#currency_id_0").click().type("BDT{enter}");
    cy.get("#subject_0").click().clear().type(subjectBody.Notesheets[Math.floor(Math.random()*7)].Subject);
    cy.get("#body_0").click().clear().type(subjectBody.Notesheets[Math.floor(Math.random()*7)].Body[Math.floor(Math.random()*3)]);
    cy.get("#approver_comments_0").click().clear().type("Special Notesheet created by Automation");
    cy.wait(1999);
    cy.get('input[type="file"][name="ufile"]').selectFile("cypress/fixtures/Annual-Report-2022-2023-Confidence-Cement.pdf",{force:true});
    cy.wait(10000);
}

function saveRecord(){
    cy.wait(10000);
    cy.get('button[aria-label="Discard changes"]').should("exist");
    cy.get('button[aria-label="Save manually"]').should("exist").click();
}

function cancelButton() {
    cy.wait(1000);
    cy.contains("button", "Cancel", { matchCase: false }).should("exist");
}

function scmInitiator() {
    cancelButton();
    cy.wait(10000);
    cy.contains("button", "Submit to Layer-1", { matchCase: false }).should("exist").click();
}

function layer1() {
    cancelButton();
    cy.wait(1000);
    cy.contains("button", "Submit to Layer-2", { matchCase: false }).should("exist").click();
}

function layer2() {
    cancelButton();
    cy.wait(1000);
    cy.contains("button", "Submit to SCM-HOD", { matchCase: false }).should("exist").click();
}

function scmHoD() {
    cancelButton();
    cy.wait(1000);
    cy.contains("button", "Approve", { matchCase: false }).should("exist").click();
}

function stateMD() {
    cancelButton();
    cy.wait(1000);
    cy.contains("button", "Approve", { matchCase: false }).should("exist").click();
}

function stateApproved() {
    cy.wait(1000);
    cy.contains("button", "Amendment", { matchCase: false }).should("exist");
    cy.contains("button", "Close", { matchCase: false }).should("exist");
}

function approvalFlow() {
    saveRecord();
    scmInitiator();
    layer1();
    layer2();
    scmHoD();
    stateMD();
    stateApproved();
}

describe("Special Notesheet",()=>{
    it("Special Note Sheet", ()=>{
        logIn();
        nav_to_special_notesheet();
        newButton();
        base_info();
        other_info();
        approvalFlow();
    })
    Cypress.on("uncaught:exception",(error,runnable)=>{
        return false;
    })
})


