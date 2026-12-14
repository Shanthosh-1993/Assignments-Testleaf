
import { test, expect } from '@playwright/test';
import data from '../../data/env.json';

test('Create Lead in Salesforce', async ({ page }) => {

    // 1. Login to Salesforce
    await page.goto('https://login.salesforce.com/?login=1');
    //await page.goto('https://login.salesforce.com/?email_login=1');
    console.log('username',data.username)
    console.log('password',data.password)

    await page.locator("//span[text()='Log In with Email']").click();

    await page.locator('//input[@type="email"]').fill(data.username);
    await page.locator('//button[text()="Continue"]').click()
    await page.locator('//input[@name="password"]').fill(data.password);
    await page.locator('//button[text()="Log In"]').click();

    await expect(page).toHaveTitle('Home | Salesforce', {timeout: 80000});
    
    await expect(page).toHaveTitle('Home | Salesforce')
    
    // 2. Click App Launcher
    await page.getByRole('button', { name:'App Launcher'}).click();

    // 3. Click View All
    await page.getByRole('button', { name: 'View All' }).click();

    // 4. Click Sales
    await page.getByRole('button', { name: /Sales/i }).click(); 
    
    // 5. Click Leads tab
    await page.locator('//a[@title="Leads"]').click();

    // 6. Click New button
    await page.locator('//button[@name="New"]').click();

    await expect(page).toHaveTitle('New Lead | Salesforce' ,{timeout: 30000});

    // 7. Select Salutation
    await page.locator("//button[@role='combobox' and @data-value='--None--']").click();
    await page.getByRole('option', { name: 'Mr.' }).click();

    // 8. Enter Last Name
    await page.locator('//input[@name="lastName"]').fill('Velusamy');

    // 9. Enter Company Name
    await page.locator('//input[@name="Company"]').fill('Accenture');

    // 10. Click Save
    await page.getByRole('button', { name :'SaveEdit', exact: true }).click();

    // 11. Verify Lead created
    await expect(page.getByText('Velusamy')).toBeVisible();

    // 12. Click App Launcher
    await page.getByRole('button', { name:'App Launcher'}).click();

    // 13. Click View All
    await page.getByRole('button', { name: 'View All' }).click();

    // 14. Click Individual
    await page.locator('//p[text() = "Individuals"]').click();

    // 15. Click New button
    await page.locator('//a[@title="New"]').click();

    await expect(page).toHaveTitle('New Individual' ,{timeout: 30000});

    // 16. Enter Last Name
    await page.locator('//input[@placeholder="Last Name"]').fill('Velusamy');

    // 17. Click Save
    await page.locator("//button[@title='Save']").click();

    // 18. Verify last name
    await expect(page.getByText('Velusamy')).toBeVisible();

    // 19. Click App Launcher
    await page.getByRole('button', { name:'App Launcher'}).click();

    // 20. Click View All
    await page.getByRole('button', { name: 'View All' }).click();

    // 21. Click Individual
    await page.locator('//p[text() = "Individuals"]').click();

    // 22. Click New button
    await page.locator('//a[@title="New"]').click();

    await expect(page).toHaveTitle('New Individual' ,{timeout: 30000});

    // 23. Select Salutation
    await page.locator('//a[@role="combobox"]').click();
    await page.getByRole('option', { name: 'Mr.' }).click();

    // 24. First Name
    await page.locator("//input[@placeholder='First Name']").fill('Shanthosh');

    // 25. Click Save
    await page.locator('//button[@title="Save"]').click();

    // 26. Verify first name
    await expect(page.getByText('Shanthosh')).toBeVisible();

});