/// <reference types = "cypress"/>
import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";
const notesheet = require("../../fixtures/notesheet.json");
let isFactory = false;
let isHeadOffice = false;

function purchaseBasedNotesheet() {
    cy.wait(1000);
    addAttachment();
    cy.get("#radio_field_0_pr").check();
    selectPR();
    notesheetType();
    selectVendor();
    subjectBody();
    approverComment();
    addAttachment();
    productPrice();
    selectedNotesheetType().then(()=>{
        approvalFlow();
    })
}

function selectPR(){
    cy.wait(1000);
    cy.get("#purchase_request_ids_0").click().wait(1000).type("{enter}");
}

function selectVendor(){
    cy.wait(1000);
    cy.get("#vendor_id_0").as("Vendor").click().wait(500).type("Confidence");
    cy.get("@Vendor").wait(200).type("{enter}");
}

function approverComment() {
    cy.wait(1000);
    cy.get("#approver_comments_0").type("Automation Testing{enter}");
}

function productPrice() {
    cy.get('[name="price_unit"]').each(($el)=>{
        cy.wrap($el).click().clear().wait(1000).type((Math.round(Math.random() * 50) + 10));
    })
}

function rfqBasedNotesheet() {
    cy.wait(1000);
    cy.get("#radio_field_0_rfq").check();
    addAttachment();
    notesheetType();
    selectRFQ();
    selectQuotation();
    subjectBody();
    approverComment();
    selectedNotesheetType().then(()=>{
        approvalFlow();
    });
}

function notesheetType() {
    cy.wait(1000);
    let notesheetTypeArray = [];
    cy.get("#note_sheet_type_0 > option").not("[value=\"false\"]").each(($el) => {
        notesheetTypeArray.push($el.text().trim());
    }).then(() => {
        cy.get("#note_sheet_type_0").select(notesheetTypeArray[Math.floor(Math.random() * notesheetTypeArray.length)]);
    })
}

function selectedNotesheetType() {
    cy.wait(1000);
    return cy.get('#note_sheet_type_0').then(($el) => {
        let notesheetType = $el.val().replace(/['"]/g,"");          // Used regex to replace all the quotes in the string
        /*
        Explanation of the regex:
        1.  / .... / has been used to indicate regex
        2.  [] means a character list and it contains the single quote (') and double quote (")
        3.  g is a global flag. It checks for all the matching characters in the whole string. Without it, 
        only the first matching char would have been selected.
        4.  "" means that the quote shall be replaced by empty string 
        */
        if (notesheetType.toLowerCase() == "factory") {
            isFactory = true;
            cy.log(`Selected Notesheet Type Value: ${notesheetType.toLowerCase()} \n Flag: ${isFactory}`);
        } else if (notesheetType.toLowerCase() == "head_office") {
            isHeadOffice = true;
            cy.log(`Selected Notesheet Type Value: ${notesheetType.toLowerCase()} \n Flag: ${isHeadOffice}`);
        } else {
            cy.log("<Something's wrong in the code> Matching value was not found!");
        }
    })
}

function selectRFQ() {
    cy.wait(1000);
    cy.get("input#rfq_id_0").click().wait(500).type("{enter}");
}

function selectQuotation() {
    cy.wait(1000);
    cy.get("input#quotation_id_0").click().wait(500).type("{enter}");
}

function subjectBody() {
    let randomSubject = Math.floor(Math.random() * notesheet.Notesheets.length);
    let randomBody = Math.floor(Math.random() * notesheet.Notesheets[randomSubject].Body.length);
    cy.get("#subject_0").type(notesheet.Notesheets[randomSubject].Subject);
    cy.get("#body_0").type(notesheet.Notesheets[randomSubject].Body[randomBody]);
}

function addAttachment() {
    cy.task('getDownloadFiles').then((files) => {
        const fileName = files[0]; // Select the first file in the list (adjust if needed)

        // Path to the downloaded file
        const filePath = `cypress/downloads/${fileName}`;

        // Verify the file exists before proceeding
        cy.readFile(filePath, {timeout : 10000 }).should('exist');

        // Upload the file
        cy.get('input[type="file"]', { timeout: 1000 }).eq(0).selectFile(filePath, { force: true });
    });
};

function cancelButton() {
    cy.wait(1000);
    cy.contains("button", "Cancel", { matchCase: false }).should("exist");
}

function scmInitiator() {
    cancelButton();
    cy.wait(1000);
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

function gmPlant() {
    cancelButton();
    cy.wait(1000);
    const gmBtnsArr = ["Final Approve", "Forward to MD"];
    let randomBtnSelector = Math.floor(Math.random() * gmBtnsArr.length);
    let selectedButton = gmBtnsArr[randomBtnSelector];
    if (selectedButton == "Final Approve") {
        cy.contains("button", "Final Approve").should("exist").click();
        cy.wait(500);
        cy.contains("button", "Ok", { matchCase: false }).should("exist").click();
    } else {
        cy.contains("button", "Forward to MD").should("exist").click();
        stateMD();
    }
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
    cy.get("button[aria-label=\"Save manually\"]").should("exist").click();
    scmInitiator();
    layer1();
    layer2();
    scmHoD();
    cy.log("isFactory: ", isFactory);
    cy.log("isHeadOffice: ", isHeadOffice);
    if (isFactory) {
        gmPlant();
    }
    if (isHeadOffice) {
        stateMD();
    }
    stateApproved();
}

describe("Notesheet", () => {
    beforeEach("Login and Navigate to Note sheet", () => {
        logIn();
        cy.contains("Purchase").click();
        cy.contains("Orders").click();
        cy.contains(/^Note/).click();           // Used regular expression
        newButton();
    })
    // it("Purchase based Notesheet",()=>{
    //     purchaseBasedNotesheet();            // Select Purchase Base
    // })
    it("RFQ based Notesheet",()=>{
        rfqBasedNotesheet();                    // Select RFQ base
    })
    Cypress.on("uncaught:exception", (err, runnable) => {
        return false;
    })
})