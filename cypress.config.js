const { defineConfig } = require("cypress");
// const mochawesome = require('cypress-mochawesome-reporter/plugin');
const fs = require('fs');
const path = require('path');

module.exports = defineConfig({
  video: true,
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
      on('task', {
        getDownloadFiles() {
          const downloadPath = path.join(__dirname, 'cypress/downloads');
          return fs.readdirSync(downloadPath); // Returns array of file names
        }
      });
    },
  },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    reportFilename: 'Purchase Requisition Report',
    charts: true,
    embeddedScreenshots: true,
    inlineAssets: true,
    overwrite: false,
    html: true,
    json: false,
  },
});
