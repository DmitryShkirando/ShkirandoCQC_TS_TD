import { Locator, Page } from '@playwright/test';

export class GameListLocators {
  constructor(public readonly page: Page) {
    if (!page) throw new Error('Expected page in constructor, but got null');
    this.page = page;
  }

  private _gameCard = (i: number) =>
    this.page.locator(`xpath=//div[@id="SaleSection_13268"]/div/div/div[2]/div/div[2]/div[${i}]`);
  /**
   * Zero based (0 is first game) parametrized locator
   */

  // //div[@id="SaleSection_13268"]/div/div/div[2]/div/div[2] //div[contains(@class,"StoreSalePriceWidgetContainer")] /div[last()]/*[1]
  // |
  // //div[@id="SaleSection_13268"]/div/div/div[2]/div/div[2] //div[contains(@class,"StoreSalePriceWidgetContainer")] /div[last()][not(*)]
  gameDetails = (i: number) => {
    return {
      name: this._gameCard(i).locator('xpath=.//a//div[contains(@class,"StoreSaleWidgetTitle")]'),
      link: this._gameCard(i).locator(
        'xpath=.//a//div[contains(@class,"StoreSaleWidgetTitle")]/..',
      ),
      fullPrice: ({ onSale: onSale = false, i }: { onSale?: boolean; i: number }) => {
        return this._gameCard(i).locator(
          `xpath=.//div[contains(@class,"StoreSalePriceWidgetContainer")]/${
            onSale ? 'div[last()]/*[1]' : 'div[last()][not(*)]'
          }`,
        );
      },
      discountedPrice: this._gameCard(i).locator(''),
      sale: this._gameCard(i).locator(
        'xpath=.//div[contains(@class,"StoreSalePriceWidgetContainer")]/div[contains(text(),"-")]',
      ),
    };
  };
}
