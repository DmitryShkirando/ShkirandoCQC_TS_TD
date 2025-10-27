import { Locator, Page, expect } from '@playwright/test';

export abstract class BasePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async waitForURL(url: string | RegExp, timeout = 10000) {
    await this.page.waitForURL(url, { timeout });
  }

  async reload() {
    await this.page.reload();
  }
}
