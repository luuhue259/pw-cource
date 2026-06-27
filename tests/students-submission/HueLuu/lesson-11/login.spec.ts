import { test, expect, APIRequestContext } from '@playwright/test';

const BASE_URL = 'https://material.playwrightvn.com/api/user-management/v1';

async function login(request: APIRequestContext, email: string, password: string) {
    const response = await request.post(`${BASE_URL}/login.php`, {
        data: { email, password },
    });
    expect(response.status()).toBe(200);
    const json = await response.json();
    const token = json.data.token;
    return token;
}

test('Test API login admin', async ({ request }) => {
    // Login admin
    const adminToken = await login(request, 'admin@example.com', 'password');
    console.log('Admin token:', adminToken);
    // Login user 
    const userToken = await login(request, 'tony98@example.com', 'password');
    console.log('User token:', userToken);
});














