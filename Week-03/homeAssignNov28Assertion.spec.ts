import { test, expect } from '@playwright/test';

test('Input and Assertion Practice', async ({ page }) => {

    // 1. Navigate to the page
    await page.goto('https://leafground.com/input.xhtml');

    // 2. Validate Disabled Textbox
    await expect(page.getByPlaceholder('Disabled')).toBeDisabled();

    // 3. Validate Enabled Textbox
    const nameTextbox = page.getByRole('textbox').nth(1);

    await expect(nameTextbox).toBeEditable();

    // Enter your name
    await nameTextbox.fill('Shanthosh');

    // 4. Soft Assertion Practice

    // Select an enabled textbox
    const softTextbox = page.getByRole('textbox').nth(1);

    // Verify it is editable
    await expect(softTextbox).toBeEditable();

    // Intentionally fail the soft assertion
    await expect.soft(softTextbox).toBeDisabled();

    // This statement will execute even though the assertion failed
    console.log('Soft assertion executed');

    // Continue with next steps
    console.log('Continuing with next steps');

    // 5. Fill Data

    // Clear existing text and enter a new value
    await nameTextbox.fill('');

    await nameTextbox.fill('Playwright Learning');

    // Verify the entered value
    await expect(nameTextbox).toHaveValue('Playwright Learning');

});