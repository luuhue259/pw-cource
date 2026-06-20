# Lesson 10 - Page Object Model (POM)


## Nội dung buổi học
1. TypeScript: so sánh với JavaScript
2. TypeScript: kế thừa (class & extends)
3. Page Object Model


---


## 1. TypeScript & JavaScript


- **TypeScript là superset của JavaScript** (mở rộng của JavaScript).
- JavaScript "dễ dãi" quá → nhiều lỗi. TypeScript ra đời để "khó tính" hơn → giảm lỗi.
- Code TypeScript phải được **biên dịch sang JavaScript** trước khi chạy.


```bash
npm install -D typescript
npx tsc <file_path>   # biên dịch .ts -> .js
node <file_path>      # chạy file .js
```


### Ưu điểm của TypeScript
- Có hệ thống **kiểu dữ liệu**
- **Phát hiện lỗi sớm**
- Interface & type alias
- OOP features
- Generic
- ...


> Key takeaway: Chúng ta sẽ dùng TypeScript.


---


## 2. Define type: `type` vs `interface`


Trong TypeScript định nghĩa kiểu dữ liệu qua `type` hoặc `interface` → giúp code rõ ràng, dễ đọc.


### `type` (có dấu `=`)
```typescript
type User = {
  name: string;
  age: number;
};


const user1: User = {
  name: "Phong",
  age: 18,
};
```


### `interface` (KHÔNG có dấu `=`)
```typescript
interface User {
  name: string;
  age: number;
}


const user1: User = {
  name: "Phong",
  age: 18,
};
```


---


## 3. Class & extends


### Nhắc lại về class
- Dùng để mô hình hoá một **đối tượng**: gồm
  - **property**: các đặc tính (thuộc tính)
  - **methods**: các hành động đối tượng có thể làm


### Vấn đề khi KHÔNG dùng class (code rời rạc)
```typescript
const user1 = { name: "An", email: "an@example.com", age: 25 };


function getUserInfo(user: { name: string; email: string; age: number }): string {
  return `${user.name} (${user.email}) - ${user.age} tuổi`;
}
function isAdult(user: { age: number }): boolean {
  return user.age >= 18;
}
```
- Code rải rác, khó quản lý
- Dễ tạo object sai cấu trúc
- Khó tái sử dụng


### Dùng class (gói property + method vào 1 nơi)
```typescript
class User {
  email: string;
  name: string;
  age: number;


  constructor(email: string, name: string, age: number) {
    this.email = email;
    this.name = name;
    this.age = age;
  }


  getInfo(): string {
    return `${this.name} (${this.email}) - ${this.age} tuổi`;
  }
  isAdult(): boolean {
    return this.age >= 18;
  }
  updateEmail(newEmail: string) {
    this.email = newEmail;
  }
}


const user1 = new User("an@example.com", "An", 25);
console.log(user1.getInfo());
console.log(user1.isAdult());
user1.updateEmail("an-newemail@gmail.com");
```
- Property được gói gọn trong class
- Khởi tạo gọn trong 1 dòng (`new User(...)`)
- Method "dính liền" với đối tượng


### extends = kế thừa (inheritance)
- Cho phép một class "thừa hưởng" property và method từ **class cha**.
- `super()` = gọi tới **constructor của class cha**.


```typescript
class LoginPage2 {
  heading: string;
  constructor() {
    this.heading = "";
  }
  fillUsername(username: string) {
    console.log(`Filling username: ${username}`);
  }
}


class DashboardPage extends LoginPage2 {
  titleLoc: string;
  constructor() {
    super();          // gọi constructor class cha
    this.titleLoc = "";
  }
}


const dashboard = new DashboardPage();
dashboard.fillUsername("Minh Phong");  // dùng được method kế thừa
```


---


## 4. Page Object Model (POM)


### POM là gì?
- Là một **design pattern** → cấu trúc code "sạch đẹp, dễ bảo trì".
- Hiểu đơn giản, **POM = class** với:
  - **Properties**: các thành phần (locator) của trang web
  - **Methods**: các hành động trên trang web (luôn bắt đầu bằng **động từ**: `fill`, `click`, `login`...)


```typescript
import { Page } from '@playwright/test';


export class LoginPage {
  constructor(private page: Page) {}
}
```


### KHÔNG dùng POM (nhược điểm)
```typescript
test('Login test', async ({ page }) => {
  await page.goto('https://example.com/login');
  await page.fill('#username', 'admin');
  await page.fill('#password', 'password123');
  await page.click('button[type="submit"]');
  await expect(page).toHaveURL(/dashboard/);
});
```
- Locators bị lặp lại nhiều nơi (`#username`, `#password`...)
- UI thay đổi → phải sửa ở nhiều test
- Code dài dòng, khó đọc, khó maintain
- Không tái sử dụng được


### Dùng POM
**Page class** (`pages/LoginPage.ts`):
```typescript
import { Page } from '@playwright/test';


export class LoginPage {
  page: Page;


  // Locators tập trung một chỗ
  logoutButton = '#logout-button';
  usernameInput = '#username';
  passwordInput = '#password';
  loginButton = 'button[type="submit"]';
  errorMessage = '.error';


  constructor(page: Page) {
    this.page = page;
  }


  async navigate() {
    await this.page.goto('https://example.com/login');
  }
  async login(username: string, password: string) {
    await this.page.fill(this.usernameInput, username);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginButton);
  }
  async getErrorMessage() {
    return await this.page.locator(this.errorMessage).textContent();
  }
  async logout() {
    await this.page.click(this.logoutButton);
  }
  async isDisplayed() {
    return this.page.url().includes('/dashboard');
  }
}
```


**Test file** (gọn, dễ đọc):
```typescript
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';


test('Login test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login('admin', 'password123');
  expect(await loginPage.isDisplayed()).toBeTruthy();
});
```


### Lợi ích của POM
1. Dễ maintain (bảo trì) — locator sửa 1 chỗ
2. Code dễ đọc hơn
3. Tái sử dụng code (reusability)


### Tiêu chuẩn của POM
- **Không có 1 chuẩn chung** cho POM. Tuỳ vào:
  - Framework
  - Ngôn ngữ
  - Author / sở thích / kinh nghiệm


### Multiple POM: extends
- Nhiều page có thể kế thừa lẫn nhau qua `extends` (ví dụ `DashboardPage extends LoginPage`).


---


## Core concept
- **Mỗi page là một class.**
- Mỗi class có **property (locator)** và **method (hành động)** riêng.

