import { test } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { HomePage } from '../../pages/HomePage';
import { LeadPage } from '../../pages/LeadPage';

test('Salesforce Lead Creation using POM', async ({ page }) => {

    // Get credentials from environment variables
    const username = process.env.SF_USERNAME!;
    const password = process.env.SF_PASSWORD!;

    // Create page class objects
    const loginPage = new LoginPage(page);
    const homePage = new HomePage(page);
    const leadPage = new LeadPage(page);

    // Step 1: Login to Salesforce
    await loginPage.login(username, password);

    // Step 2: Navigate to Leads
    await homePage.navigateToLeads();

    // Step 3: Create a new Lead
    await leadPage.createLead(
        'Shanthosh',
        'Kumar',
        'TestLeaf'
    );

    // Step 4: Verify Lead creation
    await leadPage.verifyLeadCreated(
        'Shanthosh',
        'Kumar'
    );

});