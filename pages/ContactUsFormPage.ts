import { expect, Locator, Page } from "@playwright/test";
import { testData } from "../configs/testdata";

export class ContactUsForm {

    private readonly page: Page;


    private readonly nameTxtField: Locator;
    private readonly emailTxtField: Locator;
    private readonly subjectTxtField: Locator;
    private readonly messageTextAreaField: Locator;
    private readonly uploadFileInput: Locator;
    private readonly submitBtn: Locator;
    private readonly formSubmittedMessageTxt: Locator;


    constructor(page: Page) {
        this.page = page;
        this.nameTxtField = page.getByPlaceholder('Name');
        this.emailTxtField = page.getByTestId('email');
        this.subjectTxtField = page.getByPlaceholder('Subject');
        this.messageTextAreaField = page.getByPlaceholder('Your Message Here');
        this.uploadFileInput = page.locator("//input[@name='upload_file']");
        this.submitBtn = page.getByTestId('submit-button');
        this.formSubmittedMessageTxt = page.getByText(/Success! Your details have been submitted/).first();



    }



    async fillContactUSForm() {
        await this.nameTxtField.fill(testData.registration.name);
        await this.emailTxtField.fill(testData.registration.email);
        await this.subjectTxtField.fill('Automation');
        await this.messageTextAreaField.fill('Message by Automation');
        await this.uploadFileInput.setInputFiles('testdata_resources/testimg1.png');
        this.page.on('dialog', async dialog => {
            console.log(dialog.message());
            await dialog.accept();
        });
        this.page.on('dialog', dialog => (dialog.accept));
        await this.submitBtn.click();
    }

    async verifyFormSubmitted() {
        await expect(this.formSubmittedMessageTxt).toBeVisible({ timeout: 15000 });
    }
}