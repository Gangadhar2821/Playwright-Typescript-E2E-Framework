import { test } from "@playwright/test"
import { environment } from "../../configs/environment";
import { LoginPage } from "../../pages/LoginPage";

test.beforeEach('Navigating to test URL:', async ({ page }) => {
    // Navigate to Application
    await page.goto(environment.UI_BASE_URL);
})
test('Valid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.validLogin();
    await loginPage.verifyLogin();

})

test('InValid Login', async ({ page }) => {
    const loginPage = new LoginPage(page);
  
    await loginPage.inValidLogin();
    await loginPage.verifyInvalidLogin();
})