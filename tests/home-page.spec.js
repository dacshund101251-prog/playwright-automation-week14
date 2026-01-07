import{ test, expect } from '@playwright/test';

test('home page links', async ({ page }) => {
  await page.goto('https://demowebshop.tricentis.com/');
  await expect(page).toHaveTitle(/Demo Web/);

  //register link
  const registerLink = page.locator('a.ico-register');
  await expect(registerLink).toBeVisible();
  await expect(registerLink).toHaveText('Register');

  // //login link
//login link
  const loginLink = page.locator('a.ico-login');
  await expect(loginLink).toBeVisible();
  await expect(loginLink).toHaveText('Log in');
  // await page.getByRole('link', { name: 'Log in' }).click();
  // await page.getByRole('link', { name: 'Shopping cart (0)' })
  // await page.getByRole('link', { name: 'Wishlist (0)' }).clic
});
