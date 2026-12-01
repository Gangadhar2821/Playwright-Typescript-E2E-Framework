import { test } from "../../fixtures/Base"
import { LoginPage } from "../../pages/LoginPage";

test.beforeEach('Navigating to test URL:', async ({ page }) => {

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