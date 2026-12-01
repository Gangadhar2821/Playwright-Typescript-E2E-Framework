import { test} from "../../fixtures/Base"
import { RegistrationPage } from "../../pages/RegisterUserPage";
import { ContactUsForm } from "../../pages/ContactUsFormPage"

test('To fill Contact Us Form', async ({ page }) => {
    const registerPage = new RegistrationPage(page);
    const contactusform = new ContactUsForm(page);

    await registerPage.verifyHomePageVisibility();
    await registerPage.clickContactUsLink();
    await contactusform.fillContactUSForm();
    await contactusform.verifyFormSubmitted();


})
