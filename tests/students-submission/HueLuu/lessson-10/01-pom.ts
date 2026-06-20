import { Page, Locator, expect } from '@playwright/test';

export class MaterialBasePage {
    page: Page;
    xpathRegisterPage: string;
    xpathProductPage: string;
    cssTodoPage: string;
    personalNote: Locator;

    constructor(page: Page) {
        this.page = page;
        this.xpathRegisterPage = "//a[@href='01-xpath-register-page.html']";
        this.xpathProductPage = "//a[@href='02-xpath-product-page.html']";
        this.cssTodoPage = "//a[@href='03-xpath-todo-list.html']";
        this.personalNote = this.page.locator("//a[@href='04-xpath-personal-notes.html']");
    }

    async openMaterialPage() {
        await this.page.goto("https://material.playwrightvn.com/");

    }

    async gotoPage(pageName: string) {
        await this.page.locator(pageName).click()
    }
}

export class RegisterPage extends MaterialBasePage {
    xpathUsername: string;
    xpathEmail: string;
    xpathGenderMale: string;
    xpathGenderFemale: string;

    constructor(page: Page) {
        super(page)
        this.xpathUsername = "//input[@id='username']";
        this.xpathEmail = "//input[@id='email']";
        this.xpathGenderFemale = "//input[@id='female']";
        this.xpathGenderMale = "//input[@id='male']";
    }

    async fillUsername() {
        await this.page.locator("//input[@id='username']").fill("Hue Luu");
    }

    async fillEmail() {
        await this.page.locator("//input[@id='email']").fill("luuhue@gmail.com");
    }

    async checkGender(gender: string) {
        if (gender === "female") {
            await this.page.locator(this.xpathGenderFemale).check();
        } else {
            await this.page.locator(this.xpathGenderMale).check();
        }
    }
}

export class ProductPage extends MaterialBasePage {
    xpathProductItem1: string;
    xpathProductItem2: string;
    xpathProductItem3: string;


    constructor(page: Page) {
        super(page)
        this.xpathProductItem1 = "//button[@class ='add-to-cart' and @data-product-id='1']";
        this.xpathProductItem2 = "//button[@class ='add-to-cart' and @data-product-id='2']";
        this.xpathProductItem3 = "//button[@class ='add-to-cart' and @data-product-id='3']";

    }

    async addProduct1(itemNumber: number) {
        await this.page.locator(this.xpathProductItem1).click({
            clickCount: itemNumber
        })
    }

    async addProduct2(itemNumber: number) {
        await this.page.locator(this.xpathProductItem2).click({
            clickCount: itemNumber
        })
    }

    async addProduct3(itemNumber: number) {
        await this.page.locator(this.xpathProductItem3).click({
            clickCount: itemNumber
        })
    }
} 

export class TodoPage extends MaterialBasePage {
    xpathNewTask: string;
    xpathAddTask: string;
    xpathCheckTodo: string;

    constructor (page: Page){
        super(page)
        this.xpathNewTask = "//input[@id='new-task']";
        this.xpathAddTask = "//button[@id='add-task']";
        this.xpathCheckTodo = "//ul[@id ='task-list']";
    }

    async addTodo(toDo: string) {
        await this.page.locator(this.xpathNewTask).fill(toDo);
        await this.page.locator(this.xpathAddTask).click();
    }

    async deleteTodo(todoNumber: number) {
        await this.page.locator(`//button[@id='todo-${todoNumber}-delete']`).click();
    }

    async checkTodoExist(todo: string) {
        await expect(this.page.locator(this.xpathCheckTodo, { hasText: todo })).toHaveCount(1);
    }

    async checkTodoNotExist(todo: string) {
        await expect(this.page.locator(this.xpathCheckTodo, { hasText: todo })).toHaveCount(0);
    }
}

export class PersonalNotePage extends MaterialBasePage {
    xpathNoteTitle: string;
    xpathNoteContent: string;
    xpathAddNote: string;

    constructor (page: Page){
        super(page)
        this.xpathNoteTitle = "//input[@id='note-title']";
        this.xpathNoteContent = "//textarea[@id='note-content']";
        this.xpathAddNote = "//button[@id='add-note']";
    }

    async addNote(title: string, content: string) {
        await this.page.locator(this.xpathNoteTitle).fill(title);
        await this.page.locator(this.xpathNoteContent).fill(content);
        await this.page.click(this.xpathAddNote);
    }
}