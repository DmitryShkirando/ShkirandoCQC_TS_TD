import { Page, Download } from '@playwright/test';
import { BasePage } from './BasePage';
import { AboutPageLocators } from './AboutPageLocators';

export class AboutPage extends BasePage {
  readonly locatorsAbout: AboutPageLocators;

  constructor(page: Page) {
    super(page);
    this.locatorsAbout = new AboutPageLocators(page);
  }

  async clickInstallSteamButtonOnAboutPage(): Promise<void> {
    await this.locatorsAbout.installSteamButtonOnAboutPage.click();
  }

  async initiateSteamDownload(): Promise<Download> {
    const [download] = await Promise.all([
      this.page.waitForEvent('download'),
      this.clickInstallSteamButtonOnAboutPage(),
    ]);
    return download;
  }

  async downloadAndSaveSteamInstaller(
    downloadPath: string = 'downloads/SteamSetup.exe',
  ): Promise<string> {
    const download = await this.initiateSteamDownload();
    await download.saveAs(downloadPath);
    return downloadPath;
  }

  async verifyDownloadedFile(downloadPath: string = 'downloads/SteamSetup.exe'): Promise<boolean> {
    const fs = require('fs');
    try {
      const stats = fs.statSync(downloadPath);
      return stats.size > 0;
    } catch (error) {
      return false;
    }
  }

  async downloadSteamWithVerification(): Promise<void> {
    const downloadPath = await this.downloadAndSaveSteamInstaller();
    const isFileValid = await this.verifyDownloadedFile(downloadPath);

    if (!isFileValid) {
      throw new Error('Downloaded file is empty or does not exist');
    }
  }

  async cleanupDownloadedFile(downloadPath: string = 'downloads/SteamSetup.exe'): Promise<void> {
    const fs = require('fs');
    try {
      fs.rmSync(downloadPath);
    } catch (err) {
      console.error('Error cleaning up file:', err);
    }
  }
}
