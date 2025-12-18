import { expect, test } from '@playwright/test';
import * as allure from 'allure-js-commons';

async function assertIsTrue( result, successMessage, failureMessage) {
  const screenshot = await global.page.screenshot({ fullPage: true });

if (result) {
  allure.attachment(successMessage, screenshot, 'image/png');
  console.log(successMessage);
} else {
  allure.attachment(failureMessage, screenshot, 'image/png');
  console.log(failureMessage);
}
    
}

export default assertIsTrue;