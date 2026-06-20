# Lesson 8 - Test group/suite, Hooks & Assertion

## Agenda
1. Test group / suite (`describe`)
2. Hooks
3. Assertion & Web-first assertion

---

## 1. Test suite (`test.describe`)

- **Test suite = tập hợp các test case.**
- Công dụng: **nhóm** các test lại cho dễ quản lý.
- Trong Playwright dùng `test.describe`:

```typescript
test.describe('<tên suite>', async () => {
  test('test 1', async ({ page }) => {
    // code ...
  });

  test('test 2', async ({ page }) => {
    // code ...
  });
});
```

---

## 2. Hooks

### Các thời điểm chạy
- Mỗi **test** có 3 thời điểm: trước khi chạy → trong khi chạy → sau khi chạy.
- Mỗi **suite** cũng có các thời điểm tương tự (bao quanh tất cả test).
- Playwright gọi các thời điểm này là **hooks**.

### 4 loại hook

| Hook | Chạy khi nào |
|---|---|
| `beforeAll` | **1 lần**, trước khi chạy tất cả test trong suite |
| `beforeEach` | Trước **mỗi** test |
| `afterEach` | Sau **mỗi** test |
| `afterAll` | **1 lần**, sau khi chạy xong tất cả test |

### Thứ tự thực thi (suite có Test 1, Test 2)

```
beforeAll
  beforeEach -> Test 1 -> afterEach
  beforeEach -> Test 2 -> afterEach
afterAll
```

- `beforeAll` / `afterAll`: bao **toàn bộ** suite (chạy đúng 1 lần).
- `beforeEach` / `afterEach`: bao **từng** test (chạy lặp lại với mỗi test).

---

## 3. Assertion

### Khái niệm
- Assertion = "khẳng định" / "xác nhận".
- Là câu lệnh kiểm tra xem một điều gì đó có **đúng như mong đợi** hay không.

### Tại sao cần?
- **Không có assertion = không biết test thành công hay thất bại.**

| Không có Assertion | Có Assertion |
|---|---|
| Chỉ thực hiện hành động | Kiểm tra kết quả có đúng không |
| `await page.click('button')` | `await expect(page.locator('button')).toBeVisible()` |
| "Tôi click nút" | "Tôi kiểm tra nút có hiển thị không" |

### Playwright assert qua hàm `expect`

```typescript
import { test, expect } from '@playwright/test';

test('Test 01', async ({ page }) => {
  await expect(page).toHaveTitle('Homepage');          // title trang
  await expect(page.locator('button')).toBeVisible();  // button visible
  expect(2 + 3).toBe(5);                               // giá trị
});
```

---

## 4. Hai loại assertion

### Generic Assertions (từ thư viện `expect`)
- Dạng: `expect(giá trị).matcher(giá trị mong đợi)`
- Không auto-wait.

```typescript
expect(value).toBe(expected);
expect(array).toHaveLength(3);
expect(string).toContain('text');
```

### Web-first Assertions (auto-waiting)
- Dạng: `expect(phần tử).matcher(...)`
- Dùng cho element trên web, **tự động chờ** đến khi điều kiện thỏa mãn.

```typescript
await expect(page.locator('button')).toBeVisible();
await expect(page).toHaveTitle(/Homepage/);
```

> Lưu ý: web-first assertion luôn đi với `await`.

---

## 5. Web-first assertion phổ biến

### Element State
```typescript
await expect(locator).toBeVisible();
await expect(locator).toBeHidden();
await expect(locator).toBeEnabled();
await expect(locator).toBeDisabled();
await expect(locator).toBeChecked();   // checkbox/radio
await expect(locator).toBeFocused();
```

### Text & Content
```typescript
await expect(locator).toContainText('Hello');          // chứa text
await expect(locator).toHaveText('Welcome');           // text chính xác
await expect(locator).toHaveText(/welcome/i);          // khớp regex
await expect(locator).toHaveText(['Item 1', 'Item 2']); // nhiều element
```

### Attributes & Properties
```typescript
await expect(locator).toHaveAttribute('href', '/about');
await expect(locator).toHaveClass('active');
await expect(locator).toHaveClass(/btn-primary/);
await expect(locator).toHaveValue('john@example.com');  // input
await expect(locator).toHaveCount(5);
```

### Page Assertions
```typescript
await expect(page).toHaveURL('https://example.com/');
await expect(page).toHaveURL(/.*checkout/);
await expect(page).toHaveTitle('My App');
```


