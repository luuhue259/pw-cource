# Lesson 11 - API Testing


## Nội dung buổi học
1. API là gì?
2. API với Postman
3. API với Playwright


---


## 1. API là gì?


**API** (Application Programming Interface) = bộ quy tắc giúp **Client** và **Server** giao tiếp với nhau.


- Giống **"cầu nối"** hoặc **"hợp đồng"** giữa các hệ thống
- Các bên không cần biết chi tiết bên trong của nhau


**Ví dụ thực tế:**
- App thời tiết → API lấy dữ liệu từ server
- Website thanh toán → API ngân hàng
- App đặt xe → API Google Maps


---


## 2. Tại sao cần test API?


| Lý do | Giải thích |
|-------|------------|
| Đảm bảo hoạt động đúng | API trả dữ liệu chính xác, logic đúng thiết kế |
| Phát hiện lỗi sớm | Bắt bug trước khi ảnh hưởng frontend / user |
| Kiểm tra bảo mật | Không truy cập trái phép, không lộ dữ liệu nhạy cảm |
| Kiểm tra hiệu năng | Phản hồi nhanh, chịu tải nhiều request |
| Tránh phụ thuộc | Test backend độc lập, không cần đợi UI |
| Dễ bảo trì | Sửa code → chạy lại test, tránh regression |


---


## 3. Các thành phần của API


### Endpoint (URL)
Địa chỉ truy cập tài nguyên, ví dụ:
`https://material.playwrightvn.com/api/todo-app/v1/todos.php`


### HTTP Method — thao tác trên dữ liệu


| Method | Mục đích |
|--------|----------|
| **GET** | Lấy dữ liệu |
| **POST** | Tạo mới |
| **PUT / PATCH** | Cập nhật (PUT: toàn bộ, PATCH: một phần) |
| **DELETE** | Xóa |


### Request — yêu cầu gửi đi


| Thành phần | Mô tả |
|------------|-------|
| **Headers** | Token, Content-Type, ... |
| **Parameters** | Query params trên URL (`?id=1`) |
| **Body** | Dữ liệu gửi lên (JSON, XML, ...) |


### Response — phản hồi trả về


| Thành phần | Mô tả |
|------------|-------|
| **Status Code** | 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Error |
| **Headers** | Thông tin phản hồi |
| **Body** | Dữ liệu trả về (thường là JSON) |


### API Documentation
- Mô tả endpoint, method, URL, body, response
- Phổ biến: **Swagger**
  - [Todo App Swagger](https://material.playwrightvn.com/api/todo-app/swagger.html)
  - [User Management Swagger](https://material.playwrightvn.com/api/user-management/swagger.html)


---


## 4. JSON — định dạng dữ liệu phổ biến


**Đặc điểm:** dễ đọc, nhẹ, hỗ trợ hầu hết ngôn ngữ.


### Object `{}` — cặp key-value


```json
{
  "key1": "value1",
  "key2": 123,
  "key3": true,
  "key4": null,
  "key5": { "name": "Phong" },
  "key6": ["guitar", "code"]
}
```


**Quy tắc:**
- **Key** luôn là string, trong dấu ngoặc kép, không trùng nhau
- **Value** có thể là: string, number, boolean, null, object, array
- Không có dấu phẩy ở phần tử cuối
- Gần giống Object trong JavaScript


---


## 5. "Gọi API" là gì?


**Gọi API** = gửi **request** với đủ thông tin → nhận **response**.


| Cách | Công cụ |
|------|---------|
| Command line | **cURL** |
| Có giao diện | **Postman** |
| Automation | **Playwright**, RestAssured, JMeter |


**Ví dụ cURL:**
```bash
curl https://material.playwrightvn.com/api/todo-app/v1/todos.php
```


---


## 6. API với Postman


### Giao diện chính


| Khu vực | Chức năng |
|---------|-----------|
| **Sidebar trái** | Collections, Environments, History, Mock Servers, Monitors |
| **Main Workspace** | Tạo và test API (method, URL, headers, body, Send) |
| **Right Sidebar** | Documentation, Comments, Code snippets |


### Thực hành Todo App
- GET danh sách TODO
- POST tạo mới
- PATCH cập nhật một phần (vd: `description = K19`)
- PUT cập nhật toàn bộ
- DELETE xóa


---


## 7. API với Playwright


### Request fixture
Dùng `request` để gọi API **không cần mở trình duyệt**.


```typescript
test('API test cơ bản', async ({ request }) => {
  const URL = 'https://material.playwrightvn.com/api/todo-app/v1/todos.php';


  const response = await request.get(URL);


  const responseText = await response.text();   // dạng string
  const responseJSON = await response.json();   // dạng object ← thường dùng để assert
});
```


### Kiểm tra response


```typescript
expect(response.status()).toBe(200);


const responseJSON = await response.json();
expect(responseJSON.todos.length).toBe(7);
```


### Các method trong Playwright


```typescript
await request.get(url);
await request.post(url, { data: { ... } });
await request.put(url, { data: { ... } });
await request.patch(url, { data: { ... } });
await request.delete(url, { data: { ... } });
```


**Lưu ý:** Mỗi response chỉ gọi `.json()` hoặc `.text()` **một lần**.


---


## 8. Luồng Authentication (JWT)


API cần xác thực thường có **2 bước**:


```
Bước 1: POST /login  →  nhận token
Bước 2: Gọi API khác  →  gắn token vào Header
```


```typescript
const loginResponse = await request.post(`${baseURL}/login.php`, {
  data: { email: 'admin@example.com', password: 'password' },
});
const { data: { token } } = await loginResponse.json();


const usersResponse = await request.get(`${baseURL}/users.php`, {
  headers: {
    Authorization: `Bearer ${token}`,
  },
});
```


- **Không có token** → thường gặp **401 Unauthorized**
- **Có token hợp lệ** → request thành công


### Thực hành User Management API
1. GET users **không token** → verify **401**
2. POST login admin → verify **200** + có token
3. GET users **có token** → verify lấy list thành công


---


## 9. Thực hành tổng hợp


### Todo App
`https://material.playwrightvn.com/api/todo-app/swagger.html`


| Thao tác | Method |
|----------|--------|
| Lấy danh sách | GET |
| Tạo mới | POST |
| Cập nhật một phần | PATCH |
| Cập nhật toàn bộ | PUT |
| Xóa | DELETE |


### User Management
`https://material.playwrightvn.com/api/user-management/swagger.html`


- Login admin / user
- CRUD user (admin mới có quyền create/update/delete)
- JWT + Role-Based Access Control


---


## 10. What's next


- **POM API** — tách logic API vào class/helper (giống Page Object Model cho UI)


---


## Ghi nhớ nhanh


```
Request  = URL + Method + Headers + Body
Response = Status Code + Headers + Body (JSON)


Playwright: test('', async ({ request }) => { ... })
Assert:     expect(response.status()).toBe(201)
            expect(json.user.name).toBe('HueLuu1')


Auth:       Login → token → Header: Bearer {token}
```



