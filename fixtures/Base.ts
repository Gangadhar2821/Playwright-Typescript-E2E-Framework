
import { test as base, expect } from '@playwright/test';
import { environment } from '../configs/environment';

type MyFixtures = {
    base: void;
};

export const test = base.extend<MyFixtures>({
    base: [async ({ page }, use) => {

        console.log('Base fixture started');

        await page.goto(environment.UI_BASE_URL);

        console.log('Application URL opened');

        await use();

    }, { auto: true }]
});

export { expect };
