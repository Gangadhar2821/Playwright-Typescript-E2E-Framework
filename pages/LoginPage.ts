import { expect, Locator, Page } from "@playwright/test"
import { testData } from "../configs/testdata";
import { environment } from "../configs/environment";

export class LoginPage {
    private readonly page: Page;
    private readonly loginEmailTxtField: Locator;
    private readonly loginPasswordTxtField: Locator;
    private readonly loginBtn: Locator;
    private readonly homePageStaticTxt: Locator;
    private readonly logoutBtn: Locator;
    private readonly loginPageStaticTxt: Locator;
    private readonly signUpOrLoginLink: Locator;
    private readonly loginErrorMessage: Locator;



    constructor(page: Page) {
        this.page = page;
        this.loginEmailTxtField = page.getByTestId('login-email');
        this.loginPasswordTxtField = page.getByTestId('login-password');
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        this.homePageStaticTxt = page.getByText('Logged in as');
        this.logoutBtn = page.getByRole('link', { name: 'Logout' });
        this.loginPageStaticTxt = page.getByText('Login to your account');
        this.signUpOrLoginLink = page.getByRole('link', { name: 'Signup / Login' });
        this.loginErrorMessage = page.getByText('Your email or password is incorrect!');



    }

    async validLogin() {
        await this.signUpOrLoginLink.click();
        await this.loginEmailTxtField.fill(environment.LOGIN_EMAILID);
        await this.loginPasswordTxtField.fill(environment.LOGIN_PASSWORD);
        await this.loginBtn.click();
    }

    async inValidLogin() {
        await this.signUpOrLoginLink.click();
        await this.loginEmailTxtField.fill(testData.login.invalidEmail);
        await this.loginPasswordTxtField.fill(testData.login.invalidpassword);
        await this.loginBtn.click();
    }

    async verifyLogin() {
        await expect(this.homePageStaticTxt).toBeVisible();
    }

    async verifyInvalidLogin() {
        await expect(this.loginErrorMessage).toBeVisible();
    }

    async logout() {
        await this.logoutBtn.click();
        await expect(this.loginPageStaticTxt).toBeVisible();
    }
}