/*
Change (comment / undo-comment) in Rfq code
in order to run Notesheet or CS scripts as per need
==========================================================
Also comment the following import if you want to refrain
from running a script 
==========================================================
*/

// import "../Inventory Module/2_MR.cy"
import "./1_Purchase_Requisition.cy";
import "./2_Request_for_Quotation.cy";
// import "./3_Notesheet.cy";
import "./4_Comparative_Statement.cy";
// import "./6_Special_Notesheet.cy";
// import "./7_Direct Purchase.cy";
//  import "./8_Local_Purchase.cy";
// import "./9_Foreign_Purchase.cy";
// import "../Inventory Module/1_MRR.cy";
// import "../Inventory Module/3_MI.cy";
// import "../Inventory Module/4_MIR.cy"

describe("Purchase Module Test Suit", () => {
    it("PR to Notesheet", () => {
        cy.log("Suit Completed!");
    })
})
