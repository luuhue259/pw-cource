import { expect, test } from '@playwright/test';
import { ProductPage } from '../students-submission/HueLuu/lessson-10/01-pom';

const PRODUCTS = [
  { name: 'Product 1', priceExpected: '$20.00', qtyExpected: 2 },
  { name: 'Product 2', priceExpected: '$60.00', qtyExpected: 3 },
  { name: 'Product 3', priceExpected: '$30.00', qtyExpected: 1 },
];


test('Bài 2', async ({ page }) => {
    const pPage = new ProductPage(page);

    await test.step('Đi tới trang chủ material', async () => {
        await pPage.openMaterialPage();
    });

    await test.step('Click vao bai 1', async () => {
        await pPage.gotoPage(pPage.xpathProductPage);
    });

    await test.step('Select product 1', async () => {
        await pPage.addProduct1(2)
    });

    await test.step('Select product 2', async () => {
        await pPage.addProduct2(3)
    });

    await test.step('Select product 3', async () => {
        await pPage.addProduct3(1)
    });

    await test.step('Check product quantity and price', async () => {
        for (const product of PRODUCTS) {
            const row = page.locator('#cart-items tr', { hasText: product.name });
            await expect(row.locator('td').nth(2)).toHaveText(String(product.qtyExpected));
            await expect(row.locator('td').nth(3)).toHaveText(String(product.priceExpected));
        }
    });
});