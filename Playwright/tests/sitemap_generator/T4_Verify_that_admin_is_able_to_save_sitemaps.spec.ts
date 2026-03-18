import { test, expect } from "../../globalsetup.ts"
import path from 'path';


const imgPath = path.resolve(__dirname, '../../helpers/Images/temp.jpg');

test("Verify that admin is able to save the data sitemap data", async ({ AdminPage: page }) => {
   


 
  await page.getByText('×').click();
  await page.getByRole('link', { name: ' Webkul Sitemap Generator ' }).click();
  await page.getByRole('link', { name: 'Config Setting' }).click();
  await page.getByRole('link', { name: 'Sitemap' }).click();
  
  await page.getByLabel('Frequency').selectOption('hourly');
  await page.getByText('Use this date/time').click();
  await page.getByText('Server\'s Response Time').click();
  await page.getByText('Use this date/time').click();
  await page.getByRole('button', { name: '' }).click();
  await page.getByRole('cell', { name: '11' }).click();
  await page.getByRole('radio', { name: 'Use these priorities' }).check();
  await page.getByPlaceholder('Priority for home page').click();
  await page.getByPlaceholder('Priority for home page').fill('1');
  await page.getByPlaceholder('Priority for category page').click();
  await page.getByPlaceholder('Priority for category page').fill('2');
  await page.getByPlaceholder('Priority for product page').click();
  await page.getByPlaceholder('Priority for product page').fill('3');
  await page.getByPlaceholder('Priority for manufacturer page').click();
  await page.getByPlaceholder('Priority for manufacturer page').fill('4');
  await page.getByPlaceholder('Priority for information page').click();
  await page.getByPlaceholder('Priority for information page').fill('5');
  await page.getByRole('button', { name: 'Generate Sitemap' }).click();
  await page.locator('div:nth-child(8) > .CodeMirror-line > span').click();
  await page.getByRole('button', { name: 'Save Sitemap' }).click();
  await page.getByText('Success: The webkul_sitemap.').click();
    
    

}

)


