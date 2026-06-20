import { test, expect } from '@playwright/test';



test.describe('ACCOUNT - account', async () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin');
        await page.locator("//input[@id ='user_login']").fill('betterbytes.academy.admin');
        await page.locator("//input[@id ='user_pass']").fill('StrongPass@BetterBytesAcademy');
        await page.locator("//input[@id='wp-submit']").click();
        await expect(page).toHaveURL(/.*wp-admin/);

    });


    test('@ACC_01: Create editor account', async ({ page }) => {
        await test.step('Go to User page', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            // await expect(page.getByRole('heading', { name: 'User' })).toBeVisible();
            // await expect(page.getByRole('link', { name: 'Add User' })).toBeVisible();
            await expect(page.locator('h1.wp-heading-inline')).toHaveText('Users');
            await expect(page.locator('a.page-title-action')).toBeEnabled();

        });

        await test.step('Add user with editor role', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
            await page.locator("//input[@id ='user_login']").fill('K23_Hue');
            await page.locator("//input[@id ='email']").fill('hueluu@gmail.com');
            await page.locator("//input[@id ='first_name']").fill('K23');
            await page.locator("//input[@id ='last_name']").fill('Hue');
            await page.locator('input[name="pass1"]').clear();
            await page.locator('input[name="pass1"]').fill('Nowyouknow21269**11');
            await page.locator("//select[@id='role']").selectOption('editor');
            await page.locator("//input[@id='createusersub']").click();
            await expect(page.getByText('New user created.')).toBeVisible();

        });

        await test.step('Logout admin account and login by new created account', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?loggedout=true');
            await page.locator("//input[@id ='user_login']").fill('K23_Hue');
            await page.locator("//input[@id ='user_pass']").fill('Nowyouknow21269**11');
            await page.locator("//input[@id='wp-submit']").click();
            await expect(page).toHaveURL(/.*wp-admin/);


        });

        await test.step('Verify menu hiển thị/ẩn theo quyền Editor', async () => {
            await expect(page.locator("//div[@id='adminmenuwrap']")).toContainText('Dashboard');
            await expect(page.locator("//div[@id ='adminmenuwrap']")).toContainText("Posts");
            await expect(page.locator("//div[@id ='adminmenuwrap']")).toContainText("Media");
            await expect(page.locator("//div[@id ='adminmenuwrap']")).toContainText("Pages");
            await expect(page.locator("//div[@id ='adminmenuwrap']")).toContainText("Comments");
            await expect(page.locator("//div[@id ='adminmenuwrap']")).toContainText("Profile");
            await expect(page.locator("//div[@id ='adminmenuwrap']")).toContainText("Tools");

            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Appearance' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Users' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Plugins' })).toHaveCount(0);




        });

        await test.step('Teardown: đăng nhập admin và xoá account vừa tạo', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
            await page.locator("//input[@id ='user_login']").fill('betterbytes.academy.admin');
            await page.locator("//input[@id ='user_pass']").fill('StrongPass@BetterBytesAcademy');
            await page.locator("//input[@id='wp-submit']").click();
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            await page.locator("//input[@type ='search']").fill('K23_Hue');
            await page.locator("//input[@id='search-submit']").click();
            await page.locator("//tbody[@id='the-list']", { hasText: 'K23_Hue' }).hover();
            await page.locator("//tbody[@id='the-list']", { hasText: 'K23_Hue' }).locator("//a[@class='submitdelete']").click();
            await expect(page).toHaveURL(/.*action=delete/);
            await page.locator("//input[@id='delete_option0']").click();
            await page.locator("//input[@value='Confirm Deletion']").click();
            await expect(page.locator("//tbody[@id='the-list']")).not.toContainText('K23_Hue');
        });
    });


    test('@ACC_02: Create subscriber account', async ({ page }) => {
        await test.step('Go to User page', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            // await expect(page.getByRole('heading', { name: 'User' })).toBeVisible();
            // await expect(page.getByRole('link', { name: 'Add User' })).toBeVisible();
            await expect(page.locator('h1.wp-heading-inline')).toHaveText('Users');
            await expect(page.locator('a.page-title-action')).toBeEnabled();

        });

        await test.step('Add user with editor role', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/user-new.php');
            await page.locator("//input[@id ='user_login']").fill('K23_Hue_sub');
            await page.locator("//input[@id ='email']").fill('hueluu1@gmail.com');
            await page.locator("//input[@id ='first_name']").fill('K23');
            await page.locator("//input[@id ='last_name']").fill('Hue1');
            await page.locator('input[name="pass1"]').clear();
            await page.locator('input[name="pass1"]').fill('Nowyouknow21269**12');
            await page.locator("//select[@id='role']").selectOption('Subscriber');
            await page.locator("//input[@id='createusersub']").click();
            await expect(page.getByText('New user created.')).toBeVisible();

        });

        await test.step('Logout admin account and login by new created account', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?loggedout=true');
            await page.locator("//input[@id ='user_login']").fill('K23_Hue_sub');
            await page.locator("//input[@id ='user_pass']").fill('Nowyouknow21269**12');
            await page.locator("//input[@id='wp-submit']").click();
            await expect(page).toHaveURL(/.*wp-admin/);


        });

        await test.step('Verify menu hiển thị/ẩn theo quyền Editor', async () => {
            await expect(page.locator("//div[@id='adminmenuwrap']")).toContainText('Dashboard');
            await expect(page.locator("//div[@id='adminmenuwrap']")).toContainText('Profile');

            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Posts' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Media' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Pages' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Comments' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Tools' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Appearance' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Users' })).toHaveCount(0);
            await expect(page.locator("//div[@id ='adminmenuwrap']", { hasText: 'Plugins' })).toHaveCount(0);




        });

        await test.step('Teardown: đăng nhập admin và xoá account vừa tạo', async () => {
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php?action=logout');
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-login.php');
            await page.locator("//input[@id ='user_login']").fill('betterbytes.academy.admin');
            await page.locator("//input[@id ='user_pass']").fill('StrongPass@BetterBytesAcademy');
            await page.locator("//input[@id='wp-submit']").click();
            await page.goto('https://pw-practice-dev.playwrightvn.com/wp-admin/users.php');
            await page.locator("//input[@type ='search']").fill('K23_Hue_sub');
            await page.locator("//input[@id='search-submit']").click();
            await page.locator("//tbody[@id='the-list']", { hasText: 'K23_Hue_sub' }).hover();
            await page.locator("//tbody[@id='the-list']", { hasText: 'K23_Hue_sub' }).locator("//a[@class='submitdelete']").click();
            await expect(page).toHaveURL(/.*action=delete/);
            await page.locator("//input[@value='Confirm Deletion']").click();
            await expect(page.locator("//tbody[@id='the-list']")).not.toContainText('K23_Hue_sub');
        });
    });

    
});




