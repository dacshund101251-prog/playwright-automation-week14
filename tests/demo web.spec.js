import { test, expect } from '@playwright/test';
import { link } from 'node:fs';
import { register } from 'node:module';


test('varify title', async ({ page }) => {
const url='https://demowebshop.tricentis.com/'
await page.goto(url);

await expect(page).toHaveTitle('Demo Web Shop');

});


test('varify register,login,shopping,cartlist,shopping,wishlist', async ({ page }) => {
const url='https://demowebshop.tricentis.com/'
await page.goto(url);

console.log(registerlink
);
await expect(registerlink).tobevisible();
});