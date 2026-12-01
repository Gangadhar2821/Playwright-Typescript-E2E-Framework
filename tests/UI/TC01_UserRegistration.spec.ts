
import { test} from "../../fixtures/Base"
import { RegistrationPage } from '../../pages/RegisterUserPage';

test('User Registration', async ({ page },testInfo) => {

    // Create Registration Page object
    const registerPage = new RegistrationPage(page,testInfo);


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
