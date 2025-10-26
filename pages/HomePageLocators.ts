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

    this.categoriesListButton = page.locator(
      "//div[@class = 'vj9hwW9u0MpjH7MVjjNw0'][text() =  'Categories']",
    );

    this.viewAllTagsButton = page.locator(
      "//div[contains(@class, '_1UkrDgMhl-oqKXXt9KXc4N')]//a[@class = '_1PuyX9P-ZPobFUE_2scw0_ Focusable']",
    );

    this.actionButtonInCategories = page.locator("//div[text() = 'Action']");
    this.actionTagInCategories = page.locator(
      "//div[@class = 'browse_tag_games']//a[text() = 'Action']",
    );
    this.topSellectTab = page.locator("//div[@id='SaleSection_13268']//div[text()='Top Sellers']");

    this.installSteamButtonOnMainPage = page.locator(
      '//div[contains(@class, "header_installsteam_btn_content")]',
    );
  }
}
