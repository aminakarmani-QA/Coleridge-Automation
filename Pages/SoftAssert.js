import * as allure from 'allure-js-commons';

async function SoftAssert(assertion, message, element) {
  await assertion;
  const screenshot = await global.page.screenshot({ fullPage: true });
  allure.attachment(message, screenshot, "image/png");

}
export {
  SoftAssert
};