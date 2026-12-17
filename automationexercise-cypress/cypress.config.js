const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: '11tvgb',
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
