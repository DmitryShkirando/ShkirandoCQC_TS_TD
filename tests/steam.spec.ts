import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { AboutPage } from '../pages/AboutPage';
import fs from 'fs';
import { defaultData } from '../config/defaultData';
import { Game } from '../models/game.model';
import { GameListPage } from '../pages/GameListPage';

test.describe('Steam Store Navigation', () => {
  let homePage: HomePage;
  let aboutPage: AboutPage;
  let gameListPage: GameListPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    aboutPage = new AboutPage(page);
    await homePage.navigate();
  });

  test.skip('Check a game with the max sale - navigation to tags', async () => {
    await homePage.navigateToAllTags();

    await homePage.clickTopSellersTab();

    //let defaultMaxSalesGame: Game = new Game(defaultData.defaultMaxSalesGame);

    await homePage.clickTopSellersTab();
    //const gameList: Array<Game> = await homePage.getTopSellerGames();
    // let maxSalesGame: Game = new Game();
    // for (const game of gameList) {
    //   if ((game.sale ?? -1) > (maxSalesGame.sale ? maxSalesGame.sale : -1)) {
    //     maxSalesGame = game;
    //   }
    // }

    //expect(maxSalesGame).toEqual(defaultMaxSalesGame);
  });

  test('Download steam', async ({ page }) => {
    await homePage.clickInstallSteamButtonOnMainPage();
    await aboutPage.downloadSteamWithVerification();
    await aboutPage.cleanupDownloadedFile();
  });

  test('Get top sellers games', async ({ page }) => {
    await homePage.navigateToAllTags();
    await homePage.clickTopSellersTab();
    gameListPage = new GameListPage(homePage.page);

    let maxDiscount: Game = new Game();
    for (let i = 1; i < 13; i++) {
      const game = await gameListPage.getGameFromList(i);
      console.log(JSON.stringify(game));
      if (maxDiscount.sale > game.sale) maxDiscount = game;
    }
    console.log('Most discounted game: \n' + JSON.stringify(maxDiscount));
    await gameListPage.page.goto(maxDiscount.link);
  });
});
// test(' safrsefsef', async ({ page }) => {
//   let defaultMaxSalesGame: Game = new Game(defaultData.defaultMaxSalesGame);

//   await homePage.clickTopSellersTab();
//   const gameList: Array<Game> = await homePage.getTopSellerGames();
//   let maxSalesGame: Game = new Game();
//   for (const game of gameList) {
//     if ((game.sale ?? -1) > (maxSalesGame.sale ? maxSalesGame.sale : -1)) {
//       maxSalesGame = game;
//     }
//   }

//   expect(maxSalesGame).toEqual(defaultMaxSalesGame);
// });
//
//
//
//
//
//
// test('Check a game with the max sale', async ({ page }) => {
//   await page.goto('https://store.steampowered.com/');
//   await page.waitForLoadState('domcontentloaded');

//   const categoriesListButton = page.locator(
//     "//div[@class = 'vj9hwW9u0MpjH7MVjjNw0'][text() =  'Categories']",
//   );
//   await categoriesListButton.click();
//   const viewAllTagsButton = page.locator(
//     "//div[contains(@class, '_1UkrDgMhl-oqKXXt9KXc4N')]//a[@class = '_1PuyX9P-ZPobFUE_2scw0_ Focusable']",
//   );
//   await viewAllTagsButton.click();
// });
