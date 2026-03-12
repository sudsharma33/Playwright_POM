import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login';

test('test', async ({ page }) => {
  const loginPage = new LoginPage(page);
  
  await page.goto('https://the-internet.herokuapp.com/login');
  await loginPage.login('tomsmith', 'SuperSecretPassword!');
  //await page.getByRole('button', { name: ' Login' }).click();
});