import { defineConfig } from 'cypress';

export default defineConfig({
    allowCypressEnv: false,
    projectId: 'qz8mqg',

    e2e: {
        baseUrl: 'https://telnyx.com',
        specPattern: 'cypress/e2e/specs/**/*.cy.ts',
        supportFile: 'cypress/support/e2e.ts',
        fixturesFolder: 'cypress/fixtures',
        viewportWidth: 1280,
        viewportHeight: 720,
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 120000,
        video: true,
        screenshotOnRunFailure: true,
        watchForFileChanges: false
    }
});
