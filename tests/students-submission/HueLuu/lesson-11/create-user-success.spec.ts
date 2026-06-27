import { test, expect, APIRequestContext, APIResponse } from '@playwright/test';

test('Test API login admin', async ({ request }) => {
    const baseURL = 'https://material.playwrightvn.com/api/user-management/v1';
    const email = 'hueluu28@example.com';
    let createdUserId: number | undefined;
    //Test 1. login admin
    const loginResponse = await request.post(`${baseURL}/login.php`, {
        data: {
            "email": "admin@example.com",
            "password": "password"
        }
    });
    const statusCode = loginResponse.status();
    expect(statusCode).toBe(200);
    // console.log(statusCode);

    const loginResponseJSON = await loginResponse.json();
    const token = loginResponseJSON.data.token;

    //Test 2. create user success
    try {
        //b. Step 1 create user
        // console.log(token);
        const userResponse = await request.post(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            },
            data: {
                "name": "HueLuu11",
                "email": email,
                "password": "password",
                "facebook": "https://facebook.com/hueluu999",
                "avatar": "https://i.pravatar.cc/150?img=210",
                "hobbies": "Reading, Coding",
                "role": "user"
            }
        });

        //b. Step 1 verify create user success (status = 201)
        const statusCodeUser = userResponse.status();
        expect(statusCodeUser).toBe(201);
        // console.log(statusCodeUser);

        //b. Step 1 verify created user infomation (name, email, role)
        const userResponseJSON = await userResponse.json();
        const user = userResponseJSON.user;

        expect(user.email).toBe(email);
        expect(user.name).toBe('HueLuu11');
        expect(user.id).toBeDefined();
        createdUserId = user.id;


        //c. Step 2 get user list
        const userListResponse = await request.get(`${baseURL}/users.php`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        const userListResponseJSON = await userListResponse.json();
        // console.log(userListResponseJSON);
        expect(userListResponseJSON.success).toBe(true);
        const usersJson = userListResponseJSON.users;
        // console.log(usersJson);
        expect(Array.isArray(usersJson)).toBe(true);
        const userList = usersJson as Array<{ id: string; email: string }>;

        //c. Step 2 verify created user exists in user list response
        let foundUser = userList.find((userObj) => userObj.email === email);
        expect(foundUser).toBeDefined();
    } finally {
        if (createdUserId) {
            // d. Delete created user
            const deleteResponse = await request.delete(`${baseURL}/users.php`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                data: {
                    "id": createdUserId
                }
            });
            const statusCodeUser = deleteResponse.status();
            expect(statusCodeUser).toBe(200);

        }
    }

});

