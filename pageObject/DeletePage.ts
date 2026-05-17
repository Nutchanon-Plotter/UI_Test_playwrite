import { type Locator, type Page, expect } from '@playwright/test'
export class DeletePage{
  readonly deleteLabel: Locator
  readonly page: Page
  constructor (page: Page) {
    this.page = page
    this.deleteLabel = page.locator("//h2[@data-qa='account-deleted']")
    
  }

  async verifyDeletePage() {
    await expect(this.deleteLabel).toBeVisible()
  }

}