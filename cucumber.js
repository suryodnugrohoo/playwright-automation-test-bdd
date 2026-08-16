// Cucumber.js configuration.
// TypeScript step definitions and support files are loaded via ts-node.
// Allure results are written to ./allure-results; the console shows a progress bar.
module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: ['src/support/**/*.ts', 'src/steps/**/*.ts'],
    paths: ['features/**/*.feature'],
    format: ['progress-bar', 'allure-cucumberjs/reporter'],
    formatOptions: {
      resultsDir: 'allure-results',
      snippetInterface: 'async-await',
    },
  },
};
