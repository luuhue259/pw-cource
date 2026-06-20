

import { expect, test } from '@playwright/test';
import { TodoPage } from '../students-submission/HueLuu/lessson-10/01-pom';

test('Bài 3 - Todo Page', async ({ page }) => {

    const tdPage = new TodoPage(page);

    await test.step('Đi tới trang chủ material', async () => {
        await tdPage.openMaterialPage();    });

    await test.step('Click vào Bài học 3: Todo page', async () => {
        await tdPage.gotoPage(tdPage.cssTodoPage);
    });

    await test.step('Thêm mới 100 todo item', async () => {
        for (let i = 1; i <= 100; i++) {
            await tdPage.addTodo(`Todo ${ i }`)
        }
    });

    await test.step('Xoá các todo có số lẻ', async () => {
        page.on('dialog', async dialog => dialog.accept());

        for (let i = 1; i <= 100; i += 2) {
            await tdPage.deleteTodo(i);
        }
    });
    
    await test.step('Check todo 90', async () => {
        await tdPage.checkTodoExist('Todo 90')
    });

    await test.step('Check todo 21', async () => {
        await tdPage.checkTodoNotExist('Todo 21')
    });
});