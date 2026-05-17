import { type Locator, type Page, expect } from '@playwright/test'
export class LoginPage {
  readonly page: Page
  readonly loginLabel: Locator
  readonly submitButton: Locator
  readonly usernameField: Locator
  readonly passwordField: Locator
  readonly usernameLabel: Locator
  constructor (page: Page) {
    this.page = page
    this.loginLabel = page.locator("//h2[text()='Login to your account']")
    this.submitButton = page.locator("//button[@data-qa='login-button']")
    this.usernameField = page.locator("//input[@data-qa='login-email']")
    this.passwordField = page.locator("//input[@data-qa='login-password']")
    this.usernameLabel = page.locator("//b[text()='testnaja']")
    
  }
    async verifyLoginpage () {
    await expect(this.loginLabel).toBeVisible()
  }

    async EnterUsernameAndPassword(fieldemail:string,fieldpassword:string,expectedUsername:string) {
    await this.usernameField.fill(fieldemail)
    await this.passwordField.fill(fieldpassword)
    await this.submitButton.click()
    const actualUsername = await this.usernameLabel.textContent();
    expect(actualUsername).toBe(expectedUsername);

  }
}