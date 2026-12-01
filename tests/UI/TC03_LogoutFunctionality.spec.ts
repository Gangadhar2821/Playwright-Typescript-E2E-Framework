import { test} from "../../fixtures/Base"
import { LoginPage } from "../../pages/LoginPage"

test('Logout functionality', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.validLogin();
    await loginPage.logout();
})