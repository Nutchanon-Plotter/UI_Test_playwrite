import { type Locator, type Page, expect } from '@playwright/test'
export class HomePage {
  readonly page: Page
  readonly titlePage: Locator
  readonly signupAndLoginButton: Locator
  readonly deleteButton: Locator

  constructor (page: Page) {
    this.page = page
    this.titlePage = page.locator("img[alt='Website for automation practice']")
    this.signupAndLoginButton = page.locator("a[href='/login']")
    this.deleteButton = page.locator("//h2[@data-qa='account-deleted']")
    
  }

  async verifyHomePageTitle () {
    await expect(this.titlePage).toBeVisible()
  }
  async signupAndLoginClick() {
    await this.signupAndLoginButton.click()
  }
  async DeleteAccount(){
    await this.deleteButton.click()
  }
}