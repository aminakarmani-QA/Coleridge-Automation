// @ts-check
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config(); // Load .env file and ensure environment variables are loaded

const config = defineConfig({
  timeout: 800000,
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1,
  

  reporter: [
    ['html', { open: 'never', outputFolder: 'playwright-report/' + (new Date()).toISOString().replace(/:/g, '-') }],

    ['junit', {outputFile: 'results/results.xml' }],
    ['line', {}],
    ['allure-playwright', { outputFolder: 'allure-results' }]

  ],

  use: {
    recreateBrowser: 'never' ,
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    actionTimeout: 60000,
  },
  projects: [
    {
      name: 'Chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          headless: false,
          args: [
            '--disable-web-security',
            '--allow-running-insecure-content',
            "--unsafely-treat-insecure-origin-as-secure=http://3.145.218.134",
          ],
        },
        screenshot: 'off',
        trace: 'off',
        video: 'on',
      },
    },
  ],
});

module.exports = config;
