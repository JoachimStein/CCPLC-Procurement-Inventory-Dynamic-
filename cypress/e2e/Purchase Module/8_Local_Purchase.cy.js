/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";

function navigate_to_localPurchase() {
    cy.contains("a", "Purchase").should("exist").click();
    cy.contains("button", "Orders").should("exist").click();
    cy.contains("a", "Local Purchase", { matchCase: false }).should("exist").click();
    newButton();
}

function unitPrice(){
    cy.get('div[name="price_unit"]').each(($el)=>{
        cy.wrap($el).click().clear().wait(500).type(`${(Math.random()*20) + 1}`,{timeout:1000});
    }) 
}

function cs_base_inputFields() {
    cy.get("#purchase_base_0").select("Comparative Statement");
    cy.get("#cs_ids_0").should("exist").click().clear().wait(500).type("{enter}");
    cy.wait(1000);
    selectPartner();
}

function selectPartner() {
    let partnerArr = [];
    cy.get("#cs_partner_id_0").click();
    cy.wait(1000);
    cy.get("[name = \"cs_partner_id\"] ul li").each(($el) => {
        if ($el.text().trim() != "Search More...") {
            partnerArr.push($el.text().trim());
        }
    }).then(() => {
        let i = 0;
        partnerValidation(i, partnerArr);
    })
}

function partnerValidation(i, partnerArr) {
    cy.get("input#cs_partner_id_0").as("Partner").click().clear().wait(1000);
    cy.get("@Partner").type(`${partnerArr[i]}{enter}`);
    cy.wait(1000);
    cy.get("tr").eq(1).find("td").its("length").then(($next) => {
        if ($next == 1) {
            partnerValidation(i+1, partnerArr);
        } else {
            return;
        }
    })
}

function ns_base_inputFields() {
    cy.get("#purchase_base_0").select("Notesheet");
    cy.get("#notesheet_id_0").click().clear().wait(1000).type("{enter}");
}

function agreement_base_inputFields() {
    cy.get("#purchase_base_0").select("Agreement");
    cy.get("#purchase_request_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#partner_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#agreement_id_0").click().clear().wait(1000).type("{enter}");
    unitPrice();
}

function spns_base_inputFields() {
    cy.get("#purchase_base_0").select("Special Notesheet");
    cy.get("#purchase_request_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#partner_id_0").click().clear().wait(1000).type("{enter}");
    cy.wait(1000);
    cy.get("#special_ns_id_0").click().clear().wait(1000).type("{enter}");
    unitPrice();
}

function saveRecord() {
    cy.wait(1000);
    cy.get('button[aria-label="Discard changes"]').should("exist");
    cy.get('button[aria-label="Save manually"]').should("exist").click();
}

function cancelBtn() {
    cy.wait(1000);
    cy.contains("button", "Cancel").should("exist");
}

function scm_initiator() {
    cancelBtn();
    cy.contains("button", "Submit").should("exist").wait(500).click();
}

function scm_hod() {
    cancelBtn();
    cy.contains("button", "Confirm Order").should("exist").wait(500).click();
}

function purchase_order() {
    cy.wait(1000);
    cy.contains("button", "Amendment").should("exist");
    cy.contains("button", "Close").should("exist");
}

function approval_flow() {
    saveRecord();
    scm_initiator();
    scm_hod();
    purchase_order();
}


Cypress._.times(1,()=>{
    describe("Local Purchase", () => {
        beforeEach("Login and Navigation",()=>{
            logIn();
            navigate_to_localPurchase();
        })
        // it("Comparative Statement", () => {
        //     cs_base_inputFields();
        //     approval_flow();
        // })
        // it("Note sheet",()=>{
        //     ns_base_inputFields();
        //     approval_flow();
        // })
        it("Agreement",()=>{
            agreement_base_inputFields();
            approval_flow()
        })
        it("Special Note sheet",()=>{
            spns_base_inputFields();
            approval_flow();
        })
        Cypress.on("uncaught:exception", (err, runnable) => {
            return false;
        })
    })
})