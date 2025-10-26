import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { HomePageLocators } from './HomePageLocators';

export class HomePage extends BasePage {
  readonly locators: HomePageLocators;
  //   readonly elementsSectionInTheList: Locator;
  //   readonly formsSection: Locator;
  //   readonly formsSectionInTheList: Locator;

  constructor(page: Page) {
    super(page);
    this.locators = new HomePageLocators(page);
  }

  async navigate() {
    await this.page.goto('https://store.steampowered.com/');
    await this.waitForPageLoad();
  }

  async openCategories(): Promise<void> {
    await this.locators.categoriesListButton.click();
    await this.page.waitForTimeout(500);
  }

  async viewAllTags(): Promise<void> {
    await this.locators.viewAllTagsButton.click();
    await this.waitForPageLoad();
  }

  async clickActionButtonInListCategories(): Promise<void> {
    await this.locators.actionButtonInCategories.click();
  }
  async clickTagLinkInCategories(): Promise<void> {
    await this.locators.actionTagInCategories.click();
  }

  async verifyActionCategoryPageOpened(): Promise<void> {
    await this.page.waitForURL('https://store.steampowered.com/category/action');
    await expect(this.page).toHaveURL('https://store.steampowered.com/category/action');
  }

  async navigateToAllTags(): Promise<void> {
    await this.openCategories();
    await this.viewAllTags();
    await this.clickActionButtonInListCategories();
    await this.clickTagLinkInCategories();
    await this.verifyActionCategoryPageOpened();
  }

  async clickTopSellersTab(): Promise<void> {
    await this.page.keyboard.down('End'); //need for full page generation
    await this.locators.topSellectTab.scrollIntoViewIfNeeded();
    await this.locators.topSellectTab.click();
  }

  async clickInstallSteamButtonOnMainPage(): Promise<void> {
    await this.locators.installSteamButtonOnMainPage.click();
  }

  async getTopSellerGames(): Promise<void> {
    // await this.locators.installSteamButtonOnMainPage.click();
  }
}
