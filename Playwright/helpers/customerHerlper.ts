import { closeAllNotifications } from "./helper1";

closeAllNotifications
require("dotenv").config();


async function loginAsCustomer({page}){
    
   await page.goto(`${process.env.CS_URL}/admin.php`);

   await page.getByRole('textbox', { name: 'Email:' }).click();
   await page.getByRole('textbox', { name: 'Email:' }).fill(process.env.CS_USERNAME!);
   await page.getByRole('textbox', { name: 'Password:' }).click();
   await page.getByRole('textbox', { name: 'Password:' }).fill(process.env.CS_PASSWORD!);
   await page.getByRole('button', { name: 'Sign in' }).click();
 await closeAllNotifications(page);
  await page.waitForTimeout(1000)
   await page.getByRole('link', { name: 'Users' }).click();
   await page.getByRole('link', { name: 'Customers', exact: true }).click();
   
   await page.locator('#elm_sidebar div').filter({ hasText: 'Sidebar' }).click();
   await page.getByRole('textbox', { name: 'Name' }).click();
   await page.getByRole('textbox', { name: 'Name' }).fill('gunjeet');
   await page.getByRole('textbox', { name: 'Name' }).press('ControlOrMeta+a');
   await page.getByRole('textbox', { name: 'Name' }).press('ControlOrMeta+x');
   await page.getByRole('textbox', { name: 'Email' }).click();
   await page.getByRole('textbox', { name: 'Email' }).fill('gunjeet');
   await page.getByRole('button', { name: 'Search' }).click();
   await page.getByRole('link', { name: 'Singh Gunjeet' }).click();
   await page.locator('#actions_panel').getByRole('link').click();
   const page1Promise = page.waitForEvent('popup');
   await page.getByRole('link', { name: 'Log in as user' }).click();
   await page.waitForTimeout(1000)
   const page1 = await page1Promise; 
   return page1;
}

export {loginAsCustomer}