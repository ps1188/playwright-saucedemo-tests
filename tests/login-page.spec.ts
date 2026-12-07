import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('LoginPage logs in as standard user', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.loginAsStandardUser();
  await expect(page).toHaveURL(/inventory\.html/);
});