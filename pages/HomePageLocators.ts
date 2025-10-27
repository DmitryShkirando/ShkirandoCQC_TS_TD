import { Locator, Page } from '@playwright/test';

export class HomePageLocators {
  readonly page: Page;

  readonly categoriesListButton: Locator;
  readonly viewAllTagsButton: Locator;
  readonly actionButtonInCategories: Locator;
  readonly actionTagInCategories: Locator;
  readonly topSellectTab: Locator;
  readonly installSteamButtonOnMainPage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.categoriesListButton = page.locator("//form[@role = 'search']/../..//div//button[3]");

    this.viewAllTagsButton = page.locator(
      "//div[contains(@class, '_1UkrDgMhl-oqKXXt9KXc4N')]//a[@class = '_1PuyX9P-ZPobFUE_2scw0_ Focusable']",
    );

    this.actionButtonInCategories = page.locator("//div[@data-tagid = '19']");
    this.actionButtonInCategories = page.locator("//div[@data-tagid = '19']");
    this.actionTagInCategories = page.locator("//div[@class = 'browse_tag_games']/h3/a");
    this.topSellectTab = page.locator("//div[@id='SaleSection_13268']//div[@role = 'button'][3]");

    this.installSteamButtonOnMainPage = page.locator(
      '//div[contains(@class, "header_installsteam_btn_content")]',
    );
  }
}
