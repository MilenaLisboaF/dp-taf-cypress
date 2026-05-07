const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const {
  addCucumberPreprocessorPlugin,
} = require("@badeball/cypress-cucumber-preprocessor");
const {
  createEsbuildPlugin,
} = require("@badeball/cypress-cucumber-preprocessor/esbuild");

//  ESSENCIAL PRA EVITAR CONFLITO
const cypressOnFix = require("cypress-on-fix");

//  ALLURE CORRETO
const { allureCypress } = require("allure-cypress/reporter");

module.exports = defineConfig({
  e2e: {
    specPattern: "cypress/e2e/features/**/*.feature",
    supportFile: "cypress/support/e2e.js",

    async setupNodeEvents(on, config) {
      // 🔥resolve conflito de eventos
      on = cypressOnFix(on);

      // Cucumber
      await addCucumberPreprocessorPlugin(on, config);

      on(
        "file:preprocessor",
        createBundler({
          plugins: [createEsbuildPlugin(config)],
        })
      );

      //  REGISTRA ALLURE (isso cria as tasks!)
      allureCypress(on, config, {
        resultsDir: "allure-results",
      });

      return config;
    },
  },
});