import { test } from "../../fixtures/Base";
import { ProductsPage } from "../../pages/ProductsPage";
import { RegistrationPage } from "../../pages/RegisterUserPage";

test("Verify all products and product detail page", async ({ page }, testInfo) => {
    const registrationPage = new RegistrationPage(page, testInfo);
    const productsPage = new ProductsPage(page);

    await registrationPage.verifyHomePageVisibility();
    await productsPage.openProductsPage();
    await productsPage.verifyAllProductsPageVisible();
    await productsPage.verifyProductsListVisible();
    await productsPage.openFirstProduct();
    await productsPage.verifyProductDetailVisible();
});
