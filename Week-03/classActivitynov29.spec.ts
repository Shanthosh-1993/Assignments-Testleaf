import { test, expect } from '@playwright/test';

test('Login to Leaftaps Application', async ({ page }) => {

    // 1. Launch the application
    await page.goto('https://leaftaps.com/opentaps/control/main');

    // 2. Enter Username
    await page.getByRole('textbox',{name:'username'}).fill('democsr2');

    // 3. Enter Password
    await page.getByRole('textbox',{name:'password'}).fill('crmsfa');

    // 4. Click Login button
    await page.getByRole('button',{name: 'Login'}).click();

    // 5. Verify successful login
    await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform');

    console.log('Login successful!');

});