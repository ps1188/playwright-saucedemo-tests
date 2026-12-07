import { test as base, expect } from '@playwright/test';
import { SauceDemoPage } from '../pages/SauceDemoPage';

export const test = base.extend<{ shop: SauceDemoPage }>({
  shop: async ({ page }, use) => {
    const shop = new SauceDemoPage(page);
    await shop.goto();
    await shop.loginAsStandardUser();
    await use(shop);
  },
});

export { expect };