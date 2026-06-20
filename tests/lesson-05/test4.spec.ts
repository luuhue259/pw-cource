import { expect, test } from '@playwright/test';
import { PersonalNotePage } from '../students-submission/HueLuu/lessson-10/01-pom';

test('Bài 4', async ({ page, context }) => {
    const pNote = new PersonalNotePage(page);
    let notes: { title: string; content: string }[] = [];
    let keyword = 'việt';

    await test.step('Lấy 10 bài báo (tiêu đề + mô tả) từ VnExpress khoa học', async () => {
        const vne = await context.newPage();
        await vne.goto('https://vnexpress.net/khoa-hoc');
        await vne.locator('article .title-news a').first().waitFor();
        notes = await vne.locator('article').evaluateAll((articles) => {
            const result: { title: string; content: string }[] = [];
            for (const article of articles) {
                const titleEl = article.querySelector('.title-news a') as HTMLElement | null;
                const descEl = article.querySelector('.description') as HTMLElement | null;
                const title = titleEl ? titleEl.innerText.trim() : '';
                const content = descEl ? descEl.innerText.trim() : '';
                if (title && content && result.length < 10) {
                    result.push({ title, content });
                }
            }
            return result;
        });
        await vne.close();
        expect(notes.length).toBe(10);
    });


    await test.step('Đi tới trang chủ material', async () => {
        await pNote.openMaterialPage();
    });

    await test.step('Click vao bai 4', async () => {
        await pNote.personalNote.click();
    });

    await test.step('Add 10 note', async () => {
        for (const note of notes) {
            await pNote.addNote(note.title, note.content);
        }
    });

    await test.step('Search key word: một hoặc nhiều', async () => {
        await page.locator("//input[@id='search']").fill(keyword);
    });

    await test.step('Kiểm tra tất cả note search được đều chứa keyword', async () => {
        const items = page.locator('#notes-list li');
        const count = await items.count();
        expect(count).toBeGreaterThan(0);


        const kw = keyword.toLowerCase();
        for (let i = 0; i < count; i++) {
            const text = (await items.nth(i).innerText()).toLowerCase();
            expect(text).toContain(kw);
        }
    });

});