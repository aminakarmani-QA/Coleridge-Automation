const { chromium } = require('@playwright/test');
global.page = null;
global.context = null;
export class BrowserManager {

  static async BrowserInitialization() {
    const browser = await chromium.launch();
    global.context = await browser.newContext();
    global.page = await global.context.newPage();
  }

  static async SetMainPage() {
    const pages = await context.pages();
    const secondPage = pages[1];
    global.page = secondPage;
  }
  
  static async Pause() {
    await global.page.pause();
  }
}
