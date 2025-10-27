import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { GameDescriptionLocators } from './GameDescriptionLocators';
import { Game } from '../models/game.model';

export class GameDescriptionPage extends BasePage {
  readonly locators: GameDescriptionLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new GameDescriptionLocators(page);
  }

  async isAgeCheckRequired(): Promise<boolean> {
    const currentUrl = this.page.url();

    return currentUrl.includes('/agecheck/');
  }

  async passAgeCheck(): Promise<void> {
    console.log('Passing age check...');
    await this.locators.yearDropDown.selectOption({ value: '1999' });
    await this.locators.viewPageButton.click();
    await this.waitForPageLoad();
  }

  async ageValidation(): Promise<void> {
    const neededCheck = await this.isAgeCheckRequired();
    if (neededCheck) await this.passAgeCheck();
  }

  async getGameFullPrice(): Promise<number> {
    let fullPrice = 0;

    try {
      const fullPriceText = await this.locators.fullPriceOnGamePage.textContent();
      if (fullPriceText) {
        fullPrice = this.parsePrice(fullPriceText);
      }
    } catch (error) {
      console.log('Full price element not found');
    }
    return fullPrice;
  }

  async getGameDiscount(): Promise<number> {
    let discount = 0;

    try {
      const discountText = await this.locators.discontPriceOnGamePage.textContent();
      if (discountText) {
        discount = this.parseDiscount(discountText);
      }
    } catch (error) {
      console.log('Discount element not found');
    }

    return discount;
  }

  private parsePrice(priceText: string): number {
    const cleaned = priceText.replace(/[^\d,.-]/g, '').replace(',', '.');
    return parseFloat(cleaned) || 0;
  }

  private parseDiscount(discountText: string): number {
    const match = discountText.match(/(-?\d+)%/);
    if (match) {
      return parseInt(match[1], 10);
    }
    return 0;
  }

  async verifyPricesMatch(expectedGame: Game): Promise<void> {
    console.log('Verifying prices match...');

    const actualPrices = {
      fullPrice: await this.getGameFullPrice(),
      discount: await this.getGameDiscount(),
    };

    console.log('Expected prices:', {
      fullPrice: expectedGame.fullPrice,
      discount: expectedGame.sale,
    });

    console.log('Actual prices on page:', actualPrices);

    expect(actualPrices.fullPrice).toBeCloseTo(expectedGame.fullPrice, 2);

    if (expectedGame.sale !== undefined) {
      expect(actualPrices.discount).toBe(expectedGame.sale);
    }
    console.log('Prices match successfully');
  }
}
