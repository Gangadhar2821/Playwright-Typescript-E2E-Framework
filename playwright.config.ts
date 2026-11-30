import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
    path: path.resolve(__dirname, '.env'),
});

import { environment } from './configs/environment';

export default defineConfig({

    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 2 : undefined,
    timeout: 60_000,

    reporter: [
        ['html'],
        ['list'],
    ],

    use: {
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        ignoreHTTPSErrors: true,
    },

    projects: [

        // API Tests
        {
            name: 'API Tests',
            testDir: './tests/API',

            use: {
                baseURL: environment.API_BASE_URL,
            },
        },

        // UI Tests
        {
            name: 'UI Tests',
            testDir: './tests/UI',

            use: {
                ...devices['Desktop Chrome'],
                channel: 'chrome',

                baseURL: environment.UI_BASE_URL,

                headless: true,

                viewport: {
                    width: 1920,
                    height: 1080,
                },

                navigationTimeout: 30_000,
                actionTimeout: 15_000,

                testIdAttribute: 'data-qa',
            },
        },

    ],

});