import { defineConfig } from 'cypress';

export default defineConfig({
    allowCypressEnv: false,
    projectId: 'qz8mqg',

    e2e: {
        baseUrl: 'https://telnyx.com',
        viewportWidth: 1280,
        viewportHeight: 720,
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 120000,
        video: false,
        screenshotOnRunFailure: false,
        watchForFileChanges: false
    }
});
