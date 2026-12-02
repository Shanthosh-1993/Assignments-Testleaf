
import { test, expect } from '@playwright/test';

test('Handle JavaScript Prompt Dialog', async ({ page }) => {

    // 1. Launch the URL
    await page.goto('https://www.leafground.com/alert.xhtml');

    // 2. Handle the Prompt Dialog
    page.on('dialog', async (dialog) => {

    console.log('Dialog type:', dialog.type());

    // 3. Enter the value and accept the prompt
    await dialog.accept('Playwright');

    });

    // 4. Click on Prompt Dialog button
    await page.getByText('Prompt Dialog').click();

});