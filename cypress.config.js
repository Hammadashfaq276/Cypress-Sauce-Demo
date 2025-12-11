const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: "cypress-mochawesome-reporter",
  reporterOptions: {
    reportDir: "cypress/reports",  // ✅ Correct path
    overwrite: false,
    html: true,  // ✅ HTML bhi generate hoga
    json: true,  // ✅ JSON bhi generate hoga
    quiet: false  // ✅ Debug ke liye false rakhein
  },
  e2e: {
    setupNodeEvents(on, config) {
      require("cypress-mochawesome-reporter/plugin")(on);
      return config;
    },
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    screenshotsFolder: "cypress/screenshots", // ✅ Screenshots yahan save honge
    video: false  // Optional: video recording off
  },
  screenshotOnRunFailure: true
});








