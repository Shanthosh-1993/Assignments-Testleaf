import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  //1.Launch the browser
  await page.goto('https://www.decathlon.in/');
  //2. Verify the user is navigated to the Decathlon home page
  const logo = page.locator('[data-test-id="header-desktop:logo-link"]');
  console.log('Logo count:', await logo.count());
  //3. Click on the Search icon on the home page
  await page.locator('[data-test-id="search-input-desktop:container"]').click();
  //4. Enter the product name as "shoes" in the search field
  await page.locator('[data-test-id="search-input-desktop:container"]').fill('shoes');
  await page.locator('[data-test-id="search-input-desktop:container"]').press('Enter');
  //5.Click on the "Running" category filter.
  await page.getByRole('button', { name: 'Category' }).click();
  await page.locator('[data-test-id="filter-checkbox-nature_id_en-Sport Shoes"]').check();
  //6.Click on the "Men" gender filter
  await page.getByRole('button', { name: 'Gender' }).click();
  await page.locator('[data-test-id="filter-item-gender_id_en-MEN"]').click();
  await page.locator('[data-test-id="filter-checkbox-gender_id_en-MEN"]').check();
  //7.Click on the shoe size filter "UK 10.5".
  await page.getByRole('button', { name: 'Size' }).click();
  await page.locator('[data-test-id="filter-item-indian_size-10.5"]').getByText('10.5').click();
  await page.locator('[data-test-id="filter-checkbox-indian_size-10.5"]').check();
  //8. Click on the "Most relevant" sorting dropdown.
  await page.locator('[data-test-id="sort-bar-desktop:dropdown-button"]').click();
  //9.Select "Price: Low to High" from the sorting options.
  await page.locator('[data-test-id="sort-option-dsi_pim_migration_price_asc"]').click();
  //10.Click on the first product from the displayed product list.
  await page.getByRole('link', { name: 'Decathlon Slipon' }).click();
  //11.Select the shoe size "UK 10.5 - EU 45" on the product detail page
  await page.locator('[data-test-id="pdp-size-option-button-10.5"]').click();
  //12.Click on the "Add to Cart" button.
  await page.locator('[data-test-id="pdp:add-to-cart-button"]').click();
  //13.Click on the Cart option.
  await page.locator('[data-test-id="button"]').click();
  await page.locator('[data-test-id="button:Login to Proceed"]').click();
});