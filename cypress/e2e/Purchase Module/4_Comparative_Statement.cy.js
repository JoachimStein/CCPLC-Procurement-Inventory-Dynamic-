/// <reference types="cypress"/>
import { logIn } from "../../support/logIn";

function navigate_to_CS(i) {
    cy.contains("a", "Purchase", { matchCase: false }).should("exist").click();
    cy.contains("span", "Orders", { matchCase: false }).should("exist").click();
    cy.contains("a", /^Comparative/, { matchCase: false }).should("exist").click();
    cy.get("[name=\"name\"]").eq(i).click();
}

function compare_view() {
    cy.wait(1000);
    cy.contains("span", /^Compare/).should("exist").click();
    cy.get("#editId").should("have.text", "Edit").click({ force: true });
    cy.get("tr[rfq_line_id]").each(($el) => {
        let inputNum = $el.find("input").length;
        cy.log("Number of Inputs: " + inputNum);
        let remainingQty = $el.find(".o_purchase_compare_remain_qty .comma_separated_amount").text().trim();
        cy.log("Remaining Quantity: " + remainingQty);
        let qtyArr = [];
        awardQty(inputNum, remainingQty, qtyArr);
        for (let i = 0; i < inputNum; i++) {
            cy.wrap($el).find("input").eq(i).click().clear().wait(500).type(qtyArr[i]);
        }
    });
    cy.get("#saveId").should("have.text", "Save").wait(1000).click({ force: true });
    cy.contains("button", "Go Back", { matchCase: false }).should("exist").wait(1000).click();
}

function scm_initiator() {
    cy.wait(1000);
    cy.contains("span", "Send For Approval", { matchCase: false }).should("exist").click();
}

function scm_hod_md(call) {
    cy.wait(1000);
    cy.contains("span", "Compare", { matchCase: false }).should("exist");
    cy.wait(1000);
    cy.contains("span", "Reject", { matchCase: false }).should("exist");
    cy.wait(1000);
    cy.contains("span", "Approve", { matchCase: false }).should("exist").click();
    if (call != 0) { scm_hod_md(call - 1); }
}

function approvedState() {
    cy.wait(1000);
    cy.contains("span", "View", { matchCase: false }).should("exist");
    cy.wait(1000);
    cy.contains("span", "Amendment", { matchCase: false }).should("exist");
    cy.wait(1000);
    cy.contains("span", "Close", { matchCase: false }).should("exist");
}

function approvalFlow() {
    scm_initiator();
    scm_hod_md(1);
    approvedState();
}

function awardQty(inputNum, remainingQty, qtyArr) {
    for (let i = 0; i < inputNum; i++) {
        let inputQty = Math.floor(Math.random() * remainingQty);
        if (i == (inputNum - 1)) {
            qtyArr.push(remainingQty);
        } else {
            qtyArr.push(inputQty);
            remainingQty = remainingQty - inputQty;
        }
    }
}

describe("Comparative Statement", () => {
    it("Comparative Statement", function () {
        for (let i = 0; i < 1; i++) {
            logIn();
            navigate_to_CS(i);
            compare_view();
            approvalFlow();
        }
    })
})