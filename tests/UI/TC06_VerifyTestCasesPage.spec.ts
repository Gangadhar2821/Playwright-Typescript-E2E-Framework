import { test } from "../../fixtures/Base";
import { TestCasesPage } from "../../pages/TestCasesPage";

test("Verify Test Cases page navigation", async ({ page }) => {
    const testCasesPage = new TestCasesPage(page);

    await testCasesPage.verifyHomePageVisible();
    await testCasesPage.openTestCasesPage();
    await testCasesPage.verifyTestCasesPageVisible();
});
