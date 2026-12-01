
import { Locator, expect, Page, TestInfo } from '@playwright/test';
import { getRandomEmail, testData } from '../configs/testdata';
import { fullPageScreenShot } from '../utils/CommonUtils';


export class RegistrationPage {

    private readonly page: Page;

    private readonly homePageLogo: Locator;
    private readonly signUpOrLoginBtn: Locator;
    private readonly newUserSignUpStaticText: Locator;
    private readonly nameTxtfield: Locator;
    private readonly emailIdTxtfield: Locator;
    private readonly signUpButton: Locator;
    private readonly enterAccountInformationStaticTxt: Locator;
    private readonly maleRadio: Locator;
    private readonly femaleRadio: Locator;
    private readonly passwordTxtField: Locator;
    private readonly dayDD: Locator;
    private readonly monthDD: Locator;
    private readonly yearDD: Locator;
    private readonly signUpForNewsletterChkBox: Locator;
    private readonly receiveSplOffersChkBox: Locator;
    private readonly firstNameTxtField: Locator;
    private readonly lastNameTxtField: Locator;
    private readonly companyTxtField: Locator;
    private readonly addressTxtField: Locator;
    private readonly address2TxtField: Locator;
    private readonly countryDD: Locator;
    private readonly stateTxtField: Locator;
    private readonly cityTxtField: Locator;
    private readonly zipcodeTxtField: Locator;
    private readonly mobileNumberTxtField: Locator;
    private readonly createAccountBtn: Locator;
    private readonly accountCreatedStaticTxt: Locator;
    private readonly continueBtn: Locator;
    private readonly loggedInAsUserStaticTxt: Locator;
    private readonly deleteAccountBtn: Locator;
    private readonly accountDeletedTxt: Locator;
    private readonly emailExistErrormsgTxt: Locator;
    private readonly contaUsLink: Locator;
    private readonly getInTouchStaticTxt: Locator;
    private readonly testInfo: TestInfo;

    constructor(page: Page, testInfo: TestInfo) {

        this.page = page;
        this.testInfo = testInfo;

        // Home Page Locators
        this.homePageLogo = page.getByAltText('Website for automation practice');
        this.signUpOrLoginBtn = page.getByRole('link', { name: 'Signup / Login' });
        this.contaUsLink = page.getByRole('link', { name: 'Contact us' });
        this.getInTouchStaticTxt = page.getByText('Get In Touch');
        // Signup Page Locators
        this.newUserSignUpStaticText = page.getByText('New User Signup!');
        this.nameTxtfield = page.getByPlaceholder('Name');
        this.emailIdTxtfield = page.getByTestId('signup-email');
        this.signUpButton = page.getByRole('button', { name: 'Signup' });
        this.emailExistErrormsgTxt = page.getByText('Email Address already exist!');

        // Account Information Locators
        this.enterAccountInformationStaticTxt = page.getByText('Enter Account Information');
        this.maleRadio = page.locator('#id_gender1');
        this.femaleRadio = page.locator('#id_gender2');
        this.passwordTxtField = page.locator('#password');

        // Date of Birth Dropdowns
        this.dayDD = page.locator('#days');
        this.monthDD = page.locator('#months');
        this.yearDD = page.locator('#years');

        // Checkbox Locators
        this.signUpForNewsletterChkBox = page.locator('#newsletter');
        this.receiveSplOffersChkBox = page.locator('#optin');

        // Personal Information Locators
        this.firstNameTxtField = page.locator('#first_name');
        this.lastNameTxtField = page.locator('#last_name');
        this.companyTxtField = page.locator('#company');
        this.addressTxtField = page.locator('#address1');
        this.address2TxtField = page.locator('#address2');
        this.countryDD = page.locator('#country');
        this.stateTxtField = page.locator('#state');
        this.cityTxtField = page.locator('#city');
        this.zipcodeTxtField = page.locator('#zipcode');
        this.mobileNumberTxtField = page.locator('#mobile_number');

        // Account Creation Locators
        this.createAccountBtn = page.getByRole('button', { name: 'Create Account' });
        this.accountCreatedStaticTxt = page.getByText('Account Created!');
        this.continueBtn = page.getByRole('link', { name: 'Continue' });

        // Account Management Locators
        this.loggedInAsUserStaticTxt = page.getByText('Logged in as');
        this.deleteAccountBtn = page.getByRole('link', { name: 'Delete Account' });
        this.accountDeletedTxt = page.getByText('Account Deleted!');

    }

    // Enter Signup Credentials
    async enterCredsAndSubmit() {

        await this.nameTxtfield.fill(testData.registration.name);
        await this.emailIdTxtfield.fill(getRandomEmail());
        await this.signUpButton.click();

    }

    // Enter Signup Credentials
    async enterExistingEamilAndSubmit() {

        await this.nameTxtfield.fill(testData.registration.name);
        await this.emailIdTxtfield.fill(testData.registration.email);
        await this.signUpButton.click();

    }

    async verifyEmailExistError() {
        await expect(this.emailExistErrormsgTxt).toBeVisible({ timeout: 15000 });
    }

    // Verify Account Information Page
    async verifyEnterAccountInformationPageTxt() {

        await expect(this.enterAccountInformationStaticTxt)
            .toBeVisible({ timeout: 15000 });

    }

    // Fill Account Information
    async fillAccountInformation() {

        await expect(this.enterAccountInformationStaticTxt).toBeVisible();

        await this.maleRadio.check();

        await this.passwordTxtField.fill(testData.registration.password);

        await this.dayDD.selectOption(testData.registration.day);
        await this.monthDD.selectOption(testData.registration.month);
        await this.yearDD.selectOption(testData.registration.year);

        await this.signUpForNewsletterChkBox.check();
        await this.receiveSplOffersChkBox.check();

        await this.firstNameTxtField.fill(testData.registration.name);
        await this.lastNameTxtField.fill(testData.registration.lastname);
        await this.companyTxtField.fill(testData.registration.companyName);

        await this.addressTxtField.fill(testData.registration.address);
        await this.address2TxtField.fill(testData.registration.address2);

        await this.stateTxtField.fill(testData.registration.state);
        await this.cityTxtField.fill(testData.registration.city);
        await this.zipcodeTxtField.fill(testData.registration.zipcode);
        await this.mobileNumberTxtField.fill(testData.registration.mobilenumber);

        await this.createAccountBtn.click();

    }

    // Verify Account Created
    async verifyAccountCreated() {

        await expect(this.accountCreatedStaticTxt).toBeVisible({ timeout: 15000 });

        await fullPageScreenShot(
            this.page,
            this.testInfo,
            'Account Created Screenshot'
        );

        await this.continueBtn.click();

        await expect(this.loggedInAsUserStaticTxt).toBeVisible();

    }

    // Delete Account
    async deleteAccount() {

        await this.deleteAccountBtn.click();

        await expect(this.accountDeletedTxt).toBeVisible({ timeout: 15000 });

        await this.continueBtn.click();

    }

    // Verify Home Page
    async verifyHomePageVisibility() {
        await expect(this.homePageLogo).toBeVisible();
    }

    // Click Signup / Login
    async clickSignUpOrLoginBtn() {

        await this.signUpOrLoginBtn.click();

    }

    // Verify Signup Page
    async verifySignUpPage() {

        await expect(this.newUserSignUpStaticText)
            .toBeVisible({ timeout: 15000 });

    }
    async clickContactUsLink() {
        await this.contaUsLink.click();
        expect(this.getInTouchStaticTxt).toBeVisible();
    }

}
