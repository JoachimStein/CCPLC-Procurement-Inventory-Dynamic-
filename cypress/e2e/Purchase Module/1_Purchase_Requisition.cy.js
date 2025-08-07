/// <reference types = "cypress"/>
import { logIn } from "../../support/logIn";
import { newButton } from "../../support/newButton";
const remarksData = require("d:/CCL_Cypress/cypress/fixtures/remarks.json");
const productRemarksData = require("D:\\CCL_Cypress\\cypress\\fixtures\\productRemarks.json");
const xlsx = require("xlsx");

function departmentSelection() {
    cy.get("#department_id_0", { timeout: 1000 })
        .as("Department")
        .click()
        .wait(500)
        .clear()
        .type("Administration");
    cy.get("@Department")
        .wait(1000)
        .type("{downArrow}{enter}");
}

function budgetSelection() {
    cy.get("#budget_id_0").as("Budget").click();
    cy.wait(1000);
    let budget_ids = [];
    cy.get("[name = \"budget_id\"] ul li").each(($el) => {
        let fullBudgetName = $el.text().trim();
        let budgetName = fullBudgetName.split(" - ");
        budget_ids.push(budgetName[1]);
    }).then(() => {
        budget_ids.pop();
        budget_ids.forEach((value) => {
            cy.log(value);
        })
        let range = budget_ids.length;
        let budget_id = Math.floor(Math.random() * range);
        cy.get("@Budget").clear().type(`${budget_ids[budget_id]}{enter}`);
    })
}

function prioritySelection() {
    let priorityArray = [];
    cy.get("[id = \"priority_0\"] option").each(($el) => {
        if ($el.val() != "false") {
            priorityArray.push($el.text().trim());
        }
    }).then(() => {
        priorityArray.forEach((i) => {
            cy.log(i);
        })
        cy.get("#priority_0").select(priorityArray[Math.floor(Math.random() * priorityArray.length)]);
    });
}

function requisitionType() {
    let requisitionTypeArr = [];
    cy.get("#requisition_type_0").as("Requisition Type").find("option").each(($el) => {
        if($el.val() != "false"){
            cy.wrap($el).invoke("val").then((text)=>{
                requisitionTypeArr.push(text);
            })
        }
    }).then((()=>{
        requisitionTypeArr.forEach((val)=>{
            cy.log(val);
        })
        cy.get("@Requisition Type").select(requisitionTypeArr[Math.floor(Math.random()*requisitionType.length)]);
    }))
}

function prTypeSelection() {
    let prTypeArray = [];
    cy.get("#pr_type_0").find("option").each(($el) => {
        if ($el.val() != "false") {
            cy.wrap($el).invoke("val").then((text) => {
                prTypeArray.push(text);
            })
        }
    }).then(() => {
        prTypeArray.forEach((types) => {
            cy.log(types);
        })
        cy.get("#pr_type_0").select(prTypeArray[Math.floor(Math.random() * prTypeArray.length)]);
    })
}

function writingRemarks() {
    let catIndex = Math.floor(Math.random() * remarksData.procurementRemarks.length);
    let remIndex = Math.floor(Math.random() * remarksData.procurementRemarks[catIndex].remarks.length);
    cy.get("#remarks_0").type(`${remarksData.procurementRemarks[catIndex].category}:\n- ${remarksData.procurementRemarks[catIndex
    ].remarks[remIndex]}`);
}

function product_lines() {
    const filePath = "cypress/fixtures/List of Products.xlsx";
    cy.readFile(filePath, "base64").then((file) => {
        const workBook = xlsx.read(file, { type: "base64" });
        const sheet = workBook.Sheets[workBook.SheetNames[0]];
        const jsonData = xlsx.utils.sheet_to_json(sheet);


        const data = [];
        for (let i = 0; i < (Math.floor(Math.random() * 2)+1); i++) {                    // Adding Validation (Cannot be greater than 11)
            data.push(jsonData[Math.floor(Math.random() * jsonData.length)].Products);
        }
        for (let names of data) {
            cy.log(names);
        }
        let uniqueData = [...new Set(data)];        // Removing Duplicates
        let dataSize = uniqueData.length;
        let i = 0;
        while (i < dataSize) {
            cy.get("a").contains("Add a line").click();
            cy.log("Product: "+uniqueData[i]);
            cy.get("[name = \"product_tmpl_id\"]").find("input").as("Product").click();
            cy.wait(500);
            cy.get("@Product").type(`${uniqueData[i]}{enter}`);
            cy.wait(500);
            cy.get("[name = \"product_qty\"]").find("input").click().clear().type((Math.round(Math.random() * 20) + 1));
            cy.wait(500);
            cy.get(".o_notebook").within(() => {
                cy.get('[name="remarks"]').find("textarea").type(productRemarksData.requisition[Math.floor(Math.random() * (productRemarksData.requisition.length))]);
            })
            cy.wait(500);
            i++;
        }
    })
}

function submitBtn(){
    cy.get("button").contains("Submit").should("have.text","Submit").click();   // Submit Button Assertion
}

function cancelBtn(){
    cy.wait(1000);
    cy.get("button").contains("Cancel").should("have.text","Cancel");       // Cancel Button Assertion
}

function approveBtn() {
    cy.wait(2000);
    cy.get("button").contains("Approve").should("have.text","Approve").click();
}

function amendmentBtn() {
    cy.wait(2000);
    cy.get("button").contains("Amendment").should("have.text","Amendment");
}

function closeBtn() {
    cy.get("button").contains("Close").should("have.text","Close");
}

function approvalFlow() {
    cancelBtn();
    submitBtn();
    cy.wait(5000);
    cancelBtn();
    approveBtn();
    cy.wait(1000);
    cancelBtn();
    approveBtn();
    amendmentBtn();
    closeBtn();
}

function product_lines_from_mr(){
    const data = Cypress.env("requiredProducts");
    const dataSize = data.length;
    const requiredQuantity = Cypress.env("requiredQuantity")
        let i = 0;
        while (i < dataSize) {
            cy.get("a").contains("Add a line").click();
            cy.log("Product: "+data[i]);
            cy.get("[name = \"product_tmpl_id\"]").find("input").as("Product").click();
            cy.wait(500);
            cy.get("@Product").type(`${data[i]}{enter}`);
            cy.wait(500);
            cy.get("[name = \"product_qty\"]").find("input").click().clear().type(requiredQuantity[i]);
            cy.wait(500);
            cy.get(".o_notebook").within(() => {
                cy.get('[name="remarks"]').find("textarea").type("Material Requisition");
            })
            cy.wait(500);
            i++;
        }
}

Cypress._.times(5,()=>{
    describe("Purchase Module", () => {
        it("should be able to make successful Purchase Requisition", function () {
    
            logIn();                                            // Login 
    
            cy.contains("Purchase").click();                    // Navigate to Module
    
            newButton();                                        // New Button
            cy.wait(1000);
    
            departmentSelection();                              // Select Department
            cy.wait(1000);
    
            budgetSelection();                                  // Dynamically Select Budget
            cy.wait(1000);
    
            prioritySelection();
            cy.wait(1000);                                      // Dynamically Select Priority
    
            requisitionType();                                  // Select Requisition Type;                                       
            cy.wait(1000);
    
            prTypeSelection();                                  // Purchase Requisition Type Selection
            cy.wait(1000);
    
            writingRemarks();                                   // Write Remarks
            cy.wait(1000);
    
            product_lines();                                    // Add products in the grid_lines
            cy.wait(1000);
    
            approvalFlow();                                     // Approval Flow
            cy.wait(1000);
        })
        // it("should be able to make successful Purchase Requisition based on MR", function () {
    
        //     logIn();                                            // Login 
    
        //     cy.contains("Purchase").click();                    // Navigate to Module
    
        //     newButton();                                        // New Button
        //     cy.wait(1000);
    
        //     departmentSelection();                              // Select Department
        //     cy.wait(1000);
    
        //     budgetSelection();                                  // Dynamically Select Budget
        //     cy.wait(1000);
    
        //     prioritySelection();
        //     cy.wait(1000);                                      // Dynamically Select Priority
    
        //     requisitionType();                                  // Select Requisition Type;                                       
        //     cy.wait(1000);
    
        //     prTypeSelection();                                  // Purchase Requisition Type Selection
        //     cy.wait(1000);
    
        //     writingRemarks();                                   // Write Remarks
        //     cy.wait(1000);
    
        //     product_lines_from_mr();
        //     cy.wait(1000);
    
        //     approvalFlow();                                     // Approval Flow
        //     cy.wait(1000);
        // })
        Cypress.on("uncaught:exception",(err,runnable)=>{
            return false;
        })
    })
})