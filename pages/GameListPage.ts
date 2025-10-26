import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { GameListLocators } from './GameListLocators';
import { Game, GameModel } from '../models/game.model';

export class GameListPage extends BasePage {
  locators: GameListLocators;
  constructor(page: Page) {
    super(page);
    this.locators = new GameListLocators(page);
  }

  private async fillGameFromCard(i: number) {
    const locs = this.locators.gameDetails(i);
    const name: string = (await locs.name.textContent()) ?? null;
    const link: string = (await locs.link.getAttribute('href')) ?? null;
    const sale: number =
      (await locs.sale.count()) > 0
        ? parseFloat((await locs.sale.textContent()).replace('%', ''))
        : 0;
    const priceValue = (await locs.fullPrice({ onSale: sale != 0, i }).textContent()).replace(
      '$',
      '',
    );
    const fullPrice: number = priceValue == 'Free To Play' ? 0 : parseFloat(priceValue);

    return new Game({ name: name, link: link, fullPrice: fullPrice, sale: sale });
  }

  async getGameFromList(i: number) {
    return await this.fillGameFromCard(i);
  }
}
