import { test } from "@playwright/test"
import { LoginPage } from "../../pages/LoginPage"
import { environment } from "../../configs/environment";

test('Logout functionality', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await page.goto(environment.UI_BASE_URL);
    await loginPage.validLogin();
    await loginPage.logout();
})