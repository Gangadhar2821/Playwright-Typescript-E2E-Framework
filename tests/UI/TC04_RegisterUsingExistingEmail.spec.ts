import { test } from '../../fixtures/Base';
import { RegistrationPage } from "../../pages/RegisterUserPage";

test('Register using existing email', async ({ page }) => {
    const registrationPage = new RegistrationPage(page);
    // Verify Home Page
    await registrationPage.verifyHomePageVisibility();

    // Navigate to Signup / Login
    await registrationPage.clickSignUpOrLoginBtn();

    // Verify Signup Page
    await registrationPage.verifySignUpPage();

    //Register using existing email
    await registrationPage.enterExistingEamilAndSubmit();

    //Veify error message
    await registrationPage.verifyEmailExistError();

})