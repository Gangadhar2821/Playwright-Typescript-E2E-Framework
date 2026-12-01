
import { Page, TestInfo } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

export const fullPageScreenShot = async (
    page: Page,
    testInfo: TestInfo,
    screenshotName: string = 'Full Page Screenshot'
): Promise<void> => {

    const screenshot = await page.screenshot({
        fullPage: true
    });

    // Create screenshots folder if it doesn't exist
    const screenshotDir = path.resolve(process.cwd(), 'screenshots');

    if (!fs.existsSync(screenshotDir)) {
        fs.mkdirSync(screenshotDir, { recursive: true });
    }

    // Save screenshot locally
    const fileName = `${screenshotName.replace(/[^a-zA-Z0-9-_]/g, '_')}.png`;

    const screenshotPath = path.join(screenshotDir, fileName);

    fs.writeFileSync(screenshotPath, screenshot);

    // Attach screenshot to HTML report
    await testInfo.attach(screenshotName, {
        body: screenshot,
        contentType: 'image/png'
    });

    console.log(`Screenshot saved: ${screenshotPath}`);
};
