import { Locator, Page, expect } from "@playwright/test";
import Base from "./base";


export default class linkedInLoginPage extends Base {
    constructor(page: Page) {
        super(page);
        this.page = page;
    }

    selectors = {
        usernameInputField: '#username',
        passwordInputField: '#password',
        logInBtn: 'button[data-litms-control-urn="login-submit"]'        
    }
    
    get usernameField(): Locator {
        return this.page.locator(this.selectors.usernameInputField);
    }

    get passwordField(): Locator {
        return this.page.locator(this.selectors.passwordInputField);
    }

    get logInButton(): Locator {
        return this.page.locator(this.selectors.logInBtn);
    }     

    async enterUsername(username: string): Promise<void> {
        await expect(this.usernameField).toBeVisible();
        await this.usernameField.click()
        await this.usernameField.fill(username);     
    }

    async enterPassword(password: string): Promise<void> {
        await expect(this.passwordField).toBeVisible();
        await this.passwordField.click();
        await this.passwordField.fill(password);
    }

    async clickOnlogInButton(): Promise<void> {
        await expect(this.logInButton).toBeVisible();
        await this.logInButton.click();
    }

    async logIn(email: string, password: string): Promise<void> {
        await this.enterUsername(email);
        await this.enterPassword(password);
        await this.clickOnlogInButton();
    }  
}




