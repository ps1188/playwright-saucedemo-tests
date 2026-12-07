import { expect, type Locator, type Page } from '@playwright/test';

export class LoginPage {

readonly usernameInput: Locator;
readonly passwordInput: Locator;
readonly loginButton: Locator;
readonly errorMessage: Locator;
readonly page: Page;

constructor(page: Page) {
  this.page = page;
  this.usernameInput = page.getByTestId('username');
  this.passwordInput = page.getByTestId('password');
  this.loginButton = page.getByTestId('login-button');   
  this.errorMessage = page.getByTestId('error');

}

async goto() {
  await this.page.goto('/');
  await expect(this.loginButton).toBeVisible();
}

async login(username: string, password: string) {
  await this.usernameInput.fill(username);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
}
async loginAsStandardUser() {
  await this.login('standard_user', 'secret_sauce');
}

}
