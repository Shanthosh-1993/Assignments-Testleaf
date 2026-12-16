
import { test, expect } from '@playwright/test';

test('Create Lead using Data Parameterization', async ({ page }) => {

    // TEST DATA - Array of Objects
    const leadData = [
        {
            username: 'Demosalesmanager',
            password: 'crmsfa',
            companyName: 'TestLeaf Technologies',
            firstName: 'Shanthosh',
            lastName: 'Velusamy',
            source: 'Direct Mail',
            campaign: 'Demo Marketing Campaign',
            industry: 'General Services',
            currency: 'USD - American Dollar',
            country: 'United States',
            state: 'Texas'
        }
    ];

    // 1. Launch URL
    await page.goto('http://leaftaps.com/opentaps/control/main');

    // 2. Login
    await page.locator('#username').fill(leadData[0].username);
    await page.locator('#password').fill(leadData[0].password);

    // 3. Click Login
    await page.locator("//input[@value='Login']").click();

    // 4. Click CRM/SFA
    await page.locator("//a[contains(text(),'CRM/SFA')]").click();

    // 5. Click Leads
    await page.locator("//a[text()='Leads']").click();

    // 6. Click Create Lead
    await page.locator("//a[text()='Create Lead']").click();

    // 7. Fill mandatory fields
    await page.locator('#createLeadForm_companyName').fill(leadData[0].companyName);

    await page.locator('#createLeadForm_firstName').fill(leadData[0].firstName);

    await page.locator('#createLeadForm_lastName').fill(leadData[0].lastName);

    // 8. Select Source using LABEL
    await page.locator('#createLeadForm_dataSourceId').selectOption({ label: leadData[0].source });

    // 9. Select Marketing Campaign using VALUE
    const campaignDropdown =
        page.locator('#createLeadForm_marketingCampaignId');

    const campaignOption = campaignDropdown.locator('option')
        .filter({ hasText: leadData[0].campaign });

    const campaignValue = await campaignOption.getAttribute('value');

    if (campaignValue === null) {
        throw new Error('Marketing Campaign option not found');
    }

    await campaignDropdown.selectOption({ value: campaignValue });

    // 10. Get count and print Marketing Campaign values
    const campaignOptions = await campaignDropdown.locator('option').all();

    console.log('Marketing Campaign Count:', campaignOptions.length);

    for (const option of campaignOptions) {
        console.log(
            'Campaign:',
            await option.innerText(),
            'Value:',
            await option.getAttribute('value')
        );
    }

    // 11. Select Industry using INDEX
    const industryDropdown =
        page.locator('#createLeadForm_industryEnumId');

    const industryOptions =
        await industryDropdown.locator('option').allTextContents();

    const industryIndex = industryOptions.findIndex(
        option => option.trim() === leadData[0].industry
    );

    if (industryIndex === -1) {
        throw new Error('Industry option not found');
    }

    await industryDropdown.selectOption({ index: industryIndex });

    // 12. Select Preferred Currency
    await page.locator('#createLeadForm_currencyUomId').selectOption({ label: leadData[0].currency });

    // 13. Select Country
    await page.locator('#createLeadForm_generalCountryGeoId').selectOption({ label: leadData[0].country });

    // 14. Select State
    const stateDropdown = page.locator('#createLeadForm_generalStateProvinceGeoId');

    await stateDropdown.selectOption({ label: leadData[0].state });

    // 15. Get count and print all State values
    const stateOptions = await stateDropdown.locator('option').all();

    console.log('State Count:', stateOptions.length);

    for (const option of stateOptions) {
        console.log(
            'State:',
            await option.innerText(),
            'Value:',
            await option.getAttribute('value')
        );
    }

    // 16. Click Create Lead
    await page.locator("//input[@name='submitButton']").click();

    // Verify Lead creation
    await expect(page.locator('#viewLead_companyName_sp')).toContainText(leadData[0].companyName, {timeout: 80000});

    console.log('Lead created successfully!');
});