import { test, expect } from './fixtures';
import type { ProductName } from '../pages/SauceDemoPage';

const products: ProductName[] = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

for (const product of products) {
  test(`adding ${product} shows cart badge 1`, async ({ shop }) => {
    await expect(shop.cartBadge).toBeHidden();
    await shop.addToCart(product);
    await expect(shop.cartBadge).toHaveText('1');
    await expect(shop.productName(product)).toBeVisible();
  });
}