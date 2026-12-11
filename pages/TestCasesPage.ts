import { expect, Locator, Page } from "@playwright/test";

export class TestCasesPage {
    private readonly page: Page;
    private readonly homePageLogo: Locator;
    private readonly testCasesLink: Locator;
    private readonly testCasesHeading: Locator;

    constructor(page: Page) {
        this.page = page;
        this.homePageLogo = page.getByAltText("Website for automation practice");
        this.testCasesLink = page.getByRole("link", { name: "Test Cases", exact: true });
        this.testCasesHeading = page.getByRole("heading", { name: "Test Cases", level: 2 });
    }

    async verifyHomePageVisible() {
        await expect(this.homePageLogo).toBeVisible();
    }

    async openTestCasesPage() {
        await this.testCasesLink.click();
    }

    async verifyTestCasesPageVisible() {
        await expect(this.page).toHaveURL(/\/test_cases(?:#.*)?$/);
        await expect(this.testCasesHeading).toBeVisible();
    }
}
