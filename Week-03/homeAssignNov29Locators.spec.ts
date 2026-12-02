import { test, expect } from '@playwright/test';

test('Create Lead in Leaftaps', async ({ page }) => {

    // 1. Navigate to Leaftaps
    await page.goto('http://leaftaps.com/opentaps/control/main');

    // 2. Enter Username
    await page.getByRole('textbox',{name:"USERNAME"}).fill('Demosalesmanager');

    // 3. Enter Password
    await page.getByRole('textbox',{name:"PASSWORD"}).fill('crmsfa');

    // 4. Click Login button
    await page.getByRole('button', {name:"Login"}).click();

    //Verify successful login
    await expect(page).toHaveTitle('Leaftaps - TestLeaf Automation Platform');
 
    // 5. Click CRM/SFA
    await page.getByText('CRM/SFA').click();

    // 6. Click Leads
    await page.getByText('Leads', { exact: true }).click();

    // 7. Click Create Lead
    await page.getByRole('link', { name: 'Create Lead' }).click();

    // 8. Fill Company Name
    await page.locator('.inputBox[name="companyName"]').fill('TestLeaf');

    // 9. Fill First Name
    await page.locator('.inputBox[name="firstName"]').fill('Shanthosh');

    // 10. Fill Last Name
    await page.locator('.inputBox[name="lastName"]').fill('Velusamy');

    // 11. Fill Salutation
    await page.locator('.inputBox[name="personalTitle"]').fill('Mr.');

    // 12. Fill Title
    await page.locator('.inputBox[name="generalProfTitle"]').fill('QA Engineer');

    // 13. Fill Annual Revenue
    await page.locator('.inputBox[name="annualRevenue"]').fill('500000');

    // 14. Fill Department
    await page.locator('.inputBox[name="departmentName"]').fill('Quality Engineering');

    // 15. Fill Phone Number
    await page.locator('.inputBox[name="primaryPhoneNumber"]').fill('9876543210');

    // 16. Click Create Lead button
    await page.locator('input[name="submitButton"]').click();

    // Verify Lead creation
    await expect(page.locator('#viewLead_statusId_sp')).toHaveText('Assigned');
 
});