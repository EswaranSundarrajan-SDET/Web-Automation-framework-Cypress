import { defineConfig } from 'cypress';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';
export default defineConfig({
  retries: {runMode: 1, openMode: 0}, video: true,
  screenshotsFolder: 'reports/screenshots', videosFolder: 'reports/videos',
  reporter: 'junit', reporterOptions: {mochaFile:'reports/junit-[hash].xml'},
  e2e: {
    baseUrl: process.env.UI_BASE_URL || 'https://the-internet.herokuapp.com',
    env: {apiBaseUrl: process.env.API_BASE_URL || 'https://restful-booker.herokuapp.com'},
    specPattern: 'automation-tests/**/*.feature',
    supportFile: 'framework/support/e2e.ts', testIsolation: true,
    async setupNodeEvents(on, config) {
      await addCucumberPreprocessorPlugin(on, config);
      on('file:preprocessor', createBundler({plugins:[createEsbuildPlugin(config)]}));
      return config;
    }
  }
});