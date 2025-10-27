import { Locator, Page } from '@playwright/test';

export class GameDescriptionLocators {
  readonly page: Page;

  readonly yearDropDown: Locator;
  readonly viewPageButton: Locator;
  readonly fullPriceOnGamePage: Locator;
  readonly discontPriceOnGamePage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.yearDropDown = page.locator('//select[@id = "ageYear"]');
    this.viewPageButton = page.locator('//a[@id = "view_product_page_btn"]');
    this.fullPriceOnGamePage = page.locator(
      '//div[contains(@id, "game_area_purchase_section")]//div[@class = "discount_original_price"]',
    );
    this.discontPriceOnGamePage = page.locator(
      '//div[contains(@id, "game_area_purchase_section")]//div[@class = "discount_pct"]',
    );
  }
}
