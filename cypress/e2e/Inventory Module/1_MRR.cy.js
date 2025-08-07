/// <reference types="cypress"/>
import { logIn } from "../../support/logIn";
import { navigator } from "../../support/navigator";
import { newButton } from "../../support/newButton";

Cypress._.times(2, ()=>{
    describe("Material Requisition Received", ()=>{
    beforeEach("Login & Navigation", ()=>{
        logIn();
        navigator("Inventory","Operations","MRR");
        newButton();
        masterInputs();
        childInputs();
    })
    it("MRR without QC",()=>{
        cancelBtn();
        send_for_review_button();
        cancelBtn();
        without_qc_confirmation_dialogue_box();
        reviewed_button();
        validate_button();
    })
    it("MRR with QC", ()=>{
        qc_required();
        reviewed_button();
        validate_button();
        cy.wait(1000);
    })
    Cypress.on("uncaught:exception", (err,runnable)=>{
        return false;
    })
})
})

function randomNumberGenerator(upperLimit){
    return (Math.floor(Math.random() * upperLimit) + 1);
}

function masterInputs(){
    const mrr_type_array = ["Direct", "Local", "Foreign"];
    cy.get("#mrr_type_0").as("MRR_Type").select(mrr_type_array[2]); // randomNumberGenerator(mrr_type_array.length)
    cy.get("@MRR_Type",{timeout:10000}).then((option)=>{
        cy.log(option.val().split("\"")[1] + " = " + mrr_type_array[2].toLowerCase());
        if(option.val().trim().split("\"")[1] == mrr_type_array[2].toLowerCase()){
            cy.get("#ci_id_0",{timeout:10000}).click().clear().wait(500).type("{enter}");
        } else {
            cy.get("#purchase_order_id_0",{timeout:10000}).click().clear().wait(500).type("{enter}");
        }
    });
    cy.wait(1000);
    cy.get("#grn_no_0",{timeout:10000}).type(`${randomNumberGenerator(1000)}-${randomNumberGenerator(10000)}`);
    cy.get("#chalan_no_0",{timeout:10000}).type(`CH - ${randomNumberGenerator(10000000)}`);
    cy.get("#chalan_date_0",{timeout:10000}).type(`${randomNumberGenerator(31)}{enter}`);
}

function childInputs(){
    const remarksArray = [ "Damaged", "No Damage", "Product Received", "Low Quality", "Good Product", "Received" ];
    // cy.get("tr").each(($element)=>{
    //     cy.wrap($element).find('[name="remarks"]').type(remarksArray[randomNumberGenerator(remarksArray.length - 1)]);
    //     cy.wrap($element).find('[name="shelf"]').type(`Shelf - ${randomNumberGenerator(15)}`);
    // })
    let isRemarks = true;
    cy.get('[name="remarks"],[name="shelf"]').each(($element)=>{
        if(isRemarks){
            cy.wrap($element).type(`${remarksArray[randomNumberGenerator(remarksArray.length - 1)]}`);
            isRemarks = false;
        } else {
            cy.wrap($element).type(`Shelf - ${randomNumberGenerator(15)}`);
            isRemarks = true;
        }
    })
}

function qc_required(){
    cy.get("#qc_required_0").check();
    cy.get("#assign_qc_ids_0").click().wait(500).type("{enter}");
    cancelBtn();
    send_for_review_button();
    cy.wait(5000);
    navigator("Inventory","Operations","QC");
    cy.get('[name="name"]').eq(0).click();
    // cy.get("#mrr_id_0").click().wait(1000).type("{enter}");
    cancelBtn();
    reviewed_button();
    cancelBtn();
    approved_button();
    close_button();
    navigator("Inventory","Operations","MRR");
    cy.get('[name="name"]').eq(0).click();
}

function cancelBtn() {
    cy.wait(1000);
    cy.contains("span","Cancel").should("exist");
}

function send_for_review_button() {
    cy.wait(1000);
    cy.contains("span","Send For Review").should("exist").click();
}

function without_qc_confirmation_dialogue_box(){
    cy.wait(1000);
    cy.contains("button","Ok").should("exist").click();
}

function reviewed_button(){
    cy.wait(1000);
    cy.contains("span","Reviewed").should("exist").click();
}

function validate_button() {
    cy.wait(1000);
    cy.contains("span","Validate").should("exist").click();
    cy.wait(1000);
}

function approved_button() {
    cy.wait(1000);
    cy.contains("span","Approved").should("exist").click();
}

function close_button() {
    cy.wait(1000);
    cy.contains("span","Close").should("exist");
}


