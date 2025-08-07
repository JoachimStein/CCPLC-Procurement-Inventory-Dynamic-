/// <reference types = "cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";

const d = new Date();

function navigate_to_directPurchase() {
    cy.wait(1000);
    cy.contains("a","Purchase",{matchCase:false}).should("exist").click();
    cy.contains("span","Orders",{matchCase:false}).should("exist").click();
    cy.contains("a","Direct Purchase",{matchCase:false}).should("exist").click();
    cy.wait(1000);
    newButton();
}

function unitPrice(){
    cy.get('div[name="price_unit"]').each(($el)=>{
        cy.wrap($el).click().clear().wait(500).type(`${(Math.random()*20) + 1}{enter}`,{timeout:1000});
    }) 
}

function pr_base_inputFields() {
    cy.wait(1000);
    cy.get("#partner_id_0").should("exist").click().clear().wait(500).type("Confidence{enter}",{timeout:1000});
    cy.get("#partner_ref_0").should("exist").click().clear().wait(500).type("1000056{enter}");
    cy.get("#purchase_request_id_0").should("exist").click().clear().wait(1000).type("{enter}");  
    unitPrice();
}

function rfq_base_inputFields(){
    cy.wait(1000);
    cy.get("#direct_po_base_0").should("exist").select("Request For Quotation");
    cy.get("#partner_id_0").should("exist").click().clear().wait(500).type("Confidence{enter}",{timeout:1000});
    cy.get("#partner_ref_0").should("exist").click().clear().wait(500).type("1000056{enter}");
    cy.get("#rfq_id_0").should("exist").click().clear().wait(500).type("{enter}");
    unitPrice();
}

function ns_base_inputFields(){
    cy.wait(1000);
    cy.get("#direct_po_base_0").should("exist").select("Note Sheet");
    cy.get("#partner_ref_0").should("exist").click().clear().wait(500).type("Unknown");
    cy.get("#notesheet_id_0").should("exist").click().clear().wait(500).type("{enter}");
}

function spns_base_inputFields(){
    cy.wait(1000);
    cy.get("#direct_po_base_0").should("exist").select("Special Note Sheet");
    cy.get("#partner_id_1").should("exist").click().clear().wait(500).type("{enter}");
    cy.get("#special_ns_id_0").should("exist").click().clear().wait(500).type("{enter}");
    cy.get("#partner_ref_0").should("exist").click().clear().wait(500).type("Unknown");
    cy.get("#purchase_request_id_0").should("exist").click().clear().wait(500).type("{enter}");
    unitPrice();
}

function saveRecord(){
    cy.wait(1000);
    cy.get('button[aria-label="Discard changes"]').should("exist");
    cy.get('button[aria-label="Save manually"]').should("exist").click();
}

function cancelBtn(){
    cy.wait(1000);
    cy.contains("button","Cancel").should("exist");
}

function scm_initiator(){
    cancelBtn();
    cy.contains("button","Submit").should("exist").wait(500).click();
}

function scm_hod(){
    cancelBtn();
    cy.contains("button","Confirm Order").should("exist").wait(500).click();
}

function purchase_order(){
    cy.wait(1000);
    cy.contains("button","Amendment").should("exist");
    cy.contains("button","Close").should("exist");
}

function approval_flow(){
    saveRecord();
    scm_initiator();
    scm_hod();
    purchase_order();
}

describe("Direct Purchase",()=>{
    beforeEach("Login and Navigate",()=>{
        logIn();
        navigate_to_directPurchase();
    })

    it("Purchase Requisition based DPO",()=>{
        pr_base_inputFields();
        approval_flow();
    })

    it("Request for Quotation based DPO",()=>{
        rfq_base_inputFields();
        approval_flow();
    })

    it("Notesheet based DPO",()=>{
        ns_base_inputFields();
        approval_flow();
    })

    it("Special Notesheet based DPO",()=>{
        spns_base_inputFields();
        approval_flow();
    })
    Cypress.on("uncaught:exception",(err,runnable)=>{
        return false;
    })
})