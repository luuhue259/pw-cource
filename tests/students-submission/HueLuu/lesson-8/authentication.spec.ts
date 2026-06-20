import { test, expect } from '@playwright/test';

//Test1 : Login fail
//B1: go to link
//B2: Input valid usernaem
//B3: Input invalid pw
//B4: Click login
//check error

//Test2: Login success
//B1: go to link
//B2: Input valid usernaem
//B3: Input valid pw
//B4: Click login
//check h1 = Dashboard


test.describe('AUTH - Authentication', async () => {
    test.beforeAll(async ({ page }) => {
        console.log('Authentication suite running');
    });

    test.beforeEach(async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
    });

    test('@AUTH_001: Login fail', async ({ page }) => {

        await test.step('Nhập username  và password sai', async () => {
            await page.locator("//input[@id ='user_login']").fill('invalid username');
            await page.locator("//input[@id ='user_pass']").fill('invalid password');
        });

        await test.step('Click Login button', async () => {
            await page.locator("//input[@id='wp-submit']").click();

        });

        await test.step('Verify error message', async () => {
            await expect(page.locator("//div[@id ='login_error']")).toContainText('is not registered on this site');

        });

    });


    test('@AUTH_002: Login success', async ({ page }) => {

        await test.step('Nhập valid username và valid password ', async () => {
            await page.locator("//input[@id ='user_login']").fill('betterbytes.academy.admin');
            await page.locator("//input[@id ='user_pass']").fill('StrongPass@BetterBytesAcademy');
        });

        await test.step('Click Login button', async () => {
            await page.locator("//input[@id='wp-submit']").click();

        });

        await test.step('Verify login success and Dashboard visible', async () => {
            await expect(page).toHaveURL(/.*wp-admin/);
            await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();


        });
        
    });


    

});