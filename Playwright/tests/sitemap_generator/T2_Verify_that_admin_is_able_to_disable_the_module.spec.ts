import { test, expect } from "../../globalsetup.ts";
import path from 'path';

const imgPath = path.resolve(__dirname, '../../helpers/Images/temp.jpg');

const openModuleFromExtensions = async (page, moduleName: string) => {
  await page.getByRole('link', { name: ' Extensions ' }).click();
  await page.getByRole('link', { name: 'Extensions' }).click();
  await page.getByRole('row', { name: moduleName }).getByRole('link').first().click();
};

test("Verify that admin is able to disable the module", async ({ AdminPage: page }) => {

   const moduleName = 'Webkul Sitemap Generator';

   const closePopup= page.getByText('×');
   if (await closePopup.isVisible()) {
      await closePopup.click();
   }

   await page.getByRole('link', { name: ` ${moduleName} ` }).click();
   await page.getByRole('link', { name: 'Sitemap' }).click();
   await page.getByRole('link', { name: 'Config Setting' }).click();
   await page.getByLabel('Status').selectOption('0');
   await page.getByRole('button', { name: '' }).click();
   await page.getByText('Success: You have modified').click();

   await page.getByRole('link', { name: ' Catalog ' }).click();
   await page.getByRole('link', { name: ' Dashboard' }).click();

   const securityModal = page.locator('#modal-security');
   if (await securityModal.isVisible()) {
      await securityModal.click();
   }

   if (await closePopup.isVisible()) {
      await closePopup.click();
   }

   await openModuleFromExtensions(page, moduleName);

   await page.getByLabel('Status').selectOption('1');
   await page.getByRole('button', { name: '' }).click();
   await page.getByText('Success: You have modified').click();

   await page.getByRole('link', { name: ` ${moduleName} ` }).click();
});
