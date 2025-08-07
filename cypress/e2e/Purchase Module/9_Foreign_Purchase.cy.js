/// <reference types="cypress"/>

import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";

const input = require("../../fixtures/foreignPurchaseFields.json");
const d = new Date();
let poName, poVendor;

function dateGenerator() {
    let date = Math.floor(Math.random() * 20) + 10;
    let month = d.getMonth() + 2;
    return date + "/" + month + "/2025";
}

function navigate_to_foreignPurchase() {
    logIn();
    cy.contains("a", "Purchase").should("exist").click();
    cy.contains("button", "Orders").should("exist").click();
    cy.contains("a", "Foreign Purchase", { matchCase: false }).should("exist").click();
    newButton();
}

function navigate_to_proformaInvoice() {
    logIn();
    cy.contains("a", "Purchase").should("exist").click();
    cy.contains("button", "Orders").should("exist").click();
    cy.contains("a", "Proforma Invoice", { matchCase: false }).should("exist").click();
    newButton();
}

function navigate_to_lcForm() {
    logIn();
    cy.contains("a", "Purchase").should("exist").click();
    cy.contains("button", "Orders").should("exist").click();
    cy.contains("a", "LC/TT/LCAF", { matchCase: false }).should("exist").click();
    newButton();
}

function navigate_to_ciForm() {
    logIn();
    cy.contains("a", "Purchase").should("exist").click();
    cy.contains("button", "Orders").should("exist").click();
    cy.contains("a", "Commercial Invoice", { matchCase: false }).should("exist").click();
    newButton();
}

function common_inputFields(){
    let project_reference_no = "CCPLC - " + (Math.round(Math.random()*10000)+1);
    cy.get("#project_ref_no_0").should("exist").click().clear().wait(500).type(project_reference_no);
    cy.get("#customer_details_0").type("<Confidencial>");
    cy.get("#supply_of_0").type("<Confidencial>");
    cy.get("#contact_person_0").type("<Confidencial>");
    cy.get("#remarks_0").type("Created by \"Automation\"");
    let preCarriage = input["Pre Carriage"][Math.round(Math.random() * input["Pre Carriage"].length)];
    cy.get("#pre_carriage_0").type(preCarriage);
    let insuranceNote = input["Insurance Notes"][Math.round(Math.random() * input["Insurance Notes"].length)];
    cy.get("#insurance_note_0").type(insuranceNote);
    cy.get("#port_of_dispatch_0").click().clear().wait(500).type("{enter}");
    let shippingTerms = input["Shipping Terms"][Math.round(Math.random() * input["Shipping Terms"].length)];
    cy.get("#shipping_terms_0").type(shippingTerms);
    let vessel = input["Vessels"][Math.round(Math.random() * input["Vessels"].length)];
    cy.get("#vessel_0").type(vessel);
    let feederVessel = input["Feeder Vessels"][Math.round(Math.random() * input["Feeder Vessels"].length)];
    cy.get("#feeder_vessel_0").type(feederVessel);
    cy.get("#arrival_port_0").click().clear().wait(500).type("{enter}");
    cy.get("#country_0").should("exist").click().clear().wait(500).type("Bangladesh{enter}");
    cy.get("#shipment_date_0").type(dateGenerator());
    cy.get("#commencement_date_0").type(dateGenerator());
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

function ns_base_inputFields() {
    cy.get("#purchase_base_0").select("Notesheet");
    cy.get("#notesheet_id_0").click().clear().wait(1000).type("{enter}");
}

function agreement_base_inputFields() {
    cy.get("#purchase_base_0").select("Agreement");
    cy.get("#purchase_request_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#partner_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#agreement_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#partner_ref_0").type("Unavailable");
    unitPrice();
}

function spns_base_inputFields() {
    cy.get("#purchase_base_0").select("Special Notesheet");
    cy.get("#purchase_request_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#partner_id_0").click().clear().wait(1000).type("{enter}");
    cy.wait(500);
    cy.get("#special_ns_id_0").click().clear().wait(1000).type("{enter}");
    cy.get("#partner_ref_0").type("Unavailable");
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

function getName(){
    cy.get("h1 [name=\"name\"] span").then((name)=>{
        cy.log("Form No: "+ name.text().trim());
        poName = name.text().trim();
    })
}

function getVendor(){
    cy.wait(500);
    cy.get('[name$="partner_id"] span span').then((value)=>{
        poVendor = value.text().trim();
        cy.log("Vendor Name: "+poVendor);
    })
}

function approval_flow() {
    saveRecord();
    scm_initiator();
    scm_hod();
    purchase_order();
    getName();
    getVendor();
}

function proformaInvoice() {
    navigate_to_proformaInvoice();
    cy.get("#pi_reference_suffix_0").click().clear().wait(1000).type(Math.round(Math.random() * 1000000)+1); // `${poName}`
    //cy.get("#partner_id_0").click().clear().wait(1000).type(`${poVendor}{enter}`);
    cy.wait(1000);
    cy.get("#purchase_order_id_0").click().clear().wait(500).type("{enter}");
    cy.get("#remarks_0").click().clear().wait(500).type(`Automation generated PI for ${poName}`);
    cancelBtn();
    cy.contains("span","Confirm").should("exist").click();
    cy.contains("button", "Close").should("exist");
}

function lcForm() {
    navigate_to_lcForm();
    cy.get("#lc_reference_suffix_0").click().clear().wait(1000).type(Math.round(Math.random() * 1000000)+1); // `${poName}`
    // cy.get("#partner_id_0").click().clear().wait(1000).type(`${poVendor}{enter}`);
    // cy.wait(1000);
    cy.get("#proforma_invoice_id_0").click().clear().wait(500).type("{enter}");
    cy.wait(500);
    cy.get("#lc_type_0").select("\"import\"");
    cy.get("#remarks_0").click().wait(500).type(`{enter}Automation generated LC for PI - ${poName}`);
    cancelBtn();
    cy.contains("span","Confirm").should("exist").click();
    cy.contains("button", "Close").should("exist");
}

function commercialInvoice() {
    navigate_to_ciForm();
    cy.get("#ci_reference_suffix_0").click().clear().wait(1000).type(Math.round(Math.random() * 1000000)+1); // `${poName}`
    cy.wait(1000);
    cy.get("#lc_details_id_0").click().clear().wait(500).type("{enter}");
    cancelBtn();
    cy.contains("span","Confirm").should("exist").click();
    purchase_order();
}

Cypress._.times(3,()=>{
    describe("Foreign Purchase", () => {
        it("Comparative Statement", () => {
            navigate_to_foreignPurchase();
            cs_base_inputFields();
            common_inputFields();
            approval_flow();
        })
        // it("Note sheet",()=>{
        //                navigate_to_foreignPurchase();
        //     ns_base_inputFields();
        //     common_inputFields();
        //     approval_flow();
        // })
        // it("Agreement",()=>{
        //     navigate_to_foreignPurchase();
        //     agreement_base_inputFields();
        //     common_inputFields();
        //     approval_flow()
        // })
        // it("Special Note sheet",()=>{
        //     navigate_to_foreignPurchase();
        //     spns_base_inputFields();
        //     common_inputFields();
        //     approval_flow();
        // })
        // it("Skipping FPO",function(){
        //     cy.log("Foreign Purchase Order Skipped!");
        // })
        afterEach("PI > LC > CI", ()=>{
            proformaInvoice();
            lcForm();
            commercialInvoice();
        })
        Cypress.on("uncaught:exception", (err, runnable) => {
            return false;
        })
    })
})