import { test, expect } from '@playwright/test';

test('Edit Lead in Leaftaps', async ({ page }) => {

    // 1. Launch the URL
    await page.goto('http://leaftaps.com/opentaps/control/main');

    // 2. Enter Username
    await page.locator("//input[@id='username']").fill('Demosalesmanager');

    // 3. Enter Password
    await page.locator("//input[@id='password']").fill('crmsfa');

    // 4. Click Login
    await page.locator("//input[@value='Login']").click();

    // 5. Click CRM/SFA
    await page.locator("//a[contains(text(),'CRM/SFA')]").click();

    // 6. Click Leads
    await page.locator("//a[text()='Leads']").click();

    // 7. Click Create Lead
    await page.locator("//a[text()='Create Lead']").click();

    // 8. Enter Company Name
    await page.locator("//input[@id='createLeadForm_companyName']").fill('TestLeaf');

    // 9. Enter First Name
    await page.locator("//input[@id='createLeadForm_firstName']").fill('Shanthosh');

    // 10. Enter Last Name
    await page.locator("//input[@id='createLeadForm_lastName']").fill('Velusamy');

    // 11. Click Create Lead button
    await page.locator("//input[@name='submitButton']").click();

    // 12. Click Edit
    await page.locator("//a[text()='Edit']").click();

    // 13. Change Company Name
    await page.locator("//input[@id='updateLeadForm_companyName']").fill('TestLeaf Technologies');

    // 14. Click Update
    await page.locator("//input[@value='Update']").click();

    // Verify updated Company Name
    await expect(page.locator("#viewLead_companyName_sp")).toContainText('TestLeaf Technologies');

});