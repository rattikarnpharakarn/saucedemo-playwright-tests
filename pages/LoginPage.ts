
import { Page, expect } from '@playwright/test';


export class LoginPage {

  constructor(private page: Page) {}



  async goto() {
    await this.page.goto('https://www.saucedemo.com');

  }

  async fillUsername(username: string) {
    await this.page.fill('#user-name', username);

  }

  async fillPassword(password: string) {
    await this.page.fill('#password', password);
  }

  async clickLogin() {
    await this.page.click('#login-button');

  }


  async login(username: string, password: string) {
    await this.fillUsername(username);
    await this.fillPassword(password);
    await this.clickLogin();
  }


  async expectLoginSuccess() {
    await expect(this.page).toHaveURL(/inventory/);

  }


  async expectErrorMessage(message: string) {
    await expect(this.page.locator('[data-test="error"]')).toHaveText(message);

  }
}