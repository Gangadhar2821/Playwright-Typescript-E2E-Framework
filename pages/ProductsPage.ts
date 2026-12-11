import { expect, Locator, Page } from "@playwright/test";
import { testData } from "../configs/testdata";

export class ProductsPage {
    private readonly page: Page;
    private readonly productsLink: Locator;
    private readonly allProductsHeading: Locator;
    private readonly firstProductName: Locator;
    private readonly firstProductViewLink: Locator;
    private readonly productDetailName: Locator;
    private readonly productCategory: Locator;
    private readonly productPrice: Locator;
    private readonly productAvailability: Locator;
    private readonly productCondition: Locator;
    private readonly productBrand: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productsLink = page.getByRole("link", { name: "Products" });
        this.allProductsHeading = page.getByRole("heading", { name: "All Products", exact: true });
        this.firstProductName = page.getByText(testData.product.productName, { exact: true }).first();
        this.firstProductViewLink = page.getByRole("link", { name: /View Product/ }).first();
        this.productDetailName = page.getByRole("heading", {
            name: testData.product.productName,
            level: 2,
        });
        this.productCategory = page.getByRole("link", { name: testData.product.category });
        this.productPrice = page.getByText(testData.product.price, { exact: true });
        this.productAvailability = page.getByText(`Availability: ${testData.product.availability}`);
        this.productCondition = page.getByText(`Condition: ${testData.product.condition}`, { exact: true });
        this.productBrand = page.getByRole("link", { name: testData.product.brand, exact: true });
    }

    async openProductsPage() {
        await this.productsLink.click();
    }

    async verifyAllProductsPageVisible() {
        await expect(this.page).toHaveURL(/\/products\/?$/);
        await expect(this.allProductsHeading).toBeVisible();
    }

    async verifyProductsListVisible() {
        await expect(this.firstProductName).toBeVisible();
        await expect(this.firstProductViewLink).toBeVisible();
    }

    async openFirstProduct() {
        await this.firstProductViewLink.click();
    }

    async verifyProductDetailVisible() {
        await expect(this.page).toHaveURL(/\/product_details\/\d+\/?$/);
        await expect(this.productDetailName).toBeVisible();
        await expect(this.productCategory).toBeVisible();
        await expect(this.productPrice).toBeVisible();
        await expect(this.productAvailability).toBeVisible();
        await expect(this.productCondition).toBeVisible();
        await expect(this.productBrand).toBeVisible();
    }
}
