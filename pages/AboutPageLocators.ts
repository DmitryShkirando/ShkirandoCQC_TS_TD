import { Locator, Page } from '@playwright/test';

export class AboutPageLocators {
  readonly page: Page;

  readonly installSteamButtonOnAboutPage: Locator;

  constructor(page: Page) {
    this.page = page;

    this.installSteamButtonOnAboutPage = page.locator(
      '//div[@id="about_greeting"]//a[contains(@class, "about_install_steam_link")]',
    );
  }
}
