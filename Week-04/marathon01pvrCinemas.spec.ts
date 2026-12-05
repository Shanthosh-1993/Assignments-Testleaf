import { test, expect } from '@playwright/test';

test('Ticket booking on PVR Cinemas', async ({ page }) => {

  //1.Launch the browser
  await page.goto('https://www.pvrcinemas.com/');

  //2.Select the city as “Chennai”
  await page.getByText('Chennai').nth(1).click();
  await page.locator('div:nth-child(7) > .cities-names > .cities-overlay').click();

  //3.Choose cinema from the available list
  await page.getByText('Cinema', { exact: true }).click();
  await page.locator('span').filter({ hasText: 'Select Cinema' }).click();
  await page.getByText('INOX Chennai Citi Centre,Dr.').click();

  //4.Select movie date 
  await page.locator('span').filter({ hasText: 'Select Date' }).click();
  await page.locator('span').filter({ hasText: 'Select Date' }).click();
  await page.getByText('Sun, 6 Dec').click();

  //5.Choose any available movie
  await page.getByRole('listbox').locator('li').filter({ hasText: 'TRAIN' }).click();

  //6.Select available show time 
  await page.getByText(':05 AM').click();

  //7.Click on Book button 
  await page.getByRole('button', { name: 'Submit' }).click();

  //8.Click on Accept for Terms & Conditions 
  await page.getByRole('button', { name: 'Accept' }).click();

  //9.Select the available seat
  await page.getByText('19').nth(2).click();

  //10.Proceed to booking
  await page.getByRole('button', { name: 'Proceed' }).click();
  await page.getByRole('button', { name: 'Continue' }).click();

});