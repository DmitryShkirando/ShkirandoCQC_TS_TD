import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import fs from 'fs';
import { Game } from '../models/game.model';
import { GameListPage } from '../pages/GameListPage';
import { GameDescriptionPage } from '../pages/GameDescriptionPage';

test.describe('Steam Store Navigation', () => {
  let homePage: HomePage;
  let aboutPage: AboutPage;
  let gameListPage: GameListPage;
  let gameDescriptionPage: GameDescriptionPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    aboutPage = new AboutPage(page);
    gameDescriptionPage = new GameDescriptionPage(page);
    await homePage.navigate();
  });

  test.afterEach(async ({ page }) => {
    await page.close();
    console.log('[INFO] Browser closed after all tests');
  });

  test('Download steam', async ({ page }) => {
    await homePage.clickInstallSteamButtonOnMainPage();
    await aboutPage.downloadSteamWithVerification();
    await aboutPage.cleanupDownloadedFile();
  });

  test('Check game with the best sale', async ({ page }) => {
    await homePage.navigateToAllTags();
    await homePage.clickTopSellersTab();
    gameListPage = new GameListPage(homePage.page);

    let maxDiscountedGame: Game = new Game();
    for (let i = 1; i < 13; i++) {
      const game = await gameListPage.getGameFromList(i);
      console.log(JSON.stringify(game));
      if (maxDiscountedGame.sale > game.sale) maxDiscountedGame = game;
    }
    console.log('Most discounted game: \n' + JSON.stringify(maxDiscountedGame));
    await gameListPage.page.goto(maxDiscountedGame.link);
    await gameDescriptionPage.ageValidation();
    await gameDescriptionPage.verifyPricesMatch(maxDiscountedGame);
  });
});
