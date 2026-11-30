
import { test } from '@playwright/test';
import { environment } from '../../configs/environment';
import { RegistrationPage } from '../../pages/RegisterUserPage';

test('User Registration', async ({ page }) => {

    // Create Registration Page object
    const registerPage = new RegistrationPage(page);

    // Navigate to Application
    await page.goto(environment.UI_BASE_URL);

    // Verify Home Page
    await registerPage.verifyHomePageVisibility();

    // Navigate to Signup / Login
    await registerPage.clickSignUpOrLoginBtn();

    // Verify Signup Page
    await registerPage.verifySignUpPage();

    // Enter Signup Credentials
    await registerPage.enterCredsAndSubmit();

    // Verify Account Information Page
    await registerPage.verifyEnterAccountInformationPageTxt();

    // Fill Account Information
    await registerPage.fillAccountInformation();

    // Verify Account Created
    await registerPage.verifyAccountCreated();

    // Delete Account
    await registerPage.deleteAccount();

});
