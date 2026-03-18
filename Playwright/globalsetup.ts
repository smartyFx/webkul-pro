import { test as base, expect, Page } from "@playwright/test"
require("dotenv").config();

type AdminFixture = {
    AdminPage: Page
}

const test = base.extend<AdminFixture>({
    AdminPage: async ({ page }, use) => {
        const baseUrl = process.env.CS_URL;
        const username = process.env.CS_USERNAME;
        const password = process.env.CS_PASSWORD;

        if (!baseUrl || !username || !password) {
            throw new Error('Missing required environment variables: CS_URL, CS_USERNAME, CS_PASSWORD');
        }

        await page.goto(`${baseUrl}/admin`);

       
        await page.getByRole('textbox', { name: 'Username' }).click();
        await page.getByRole('textbox', { name: 'Username' }).fill(username);
        await page.getByRole('textbox', { name: 'Password' }).click();
        await page.getByRole('textbox', { name: 'Password' }).fill(password);
        await page.getByRole('button', { name: ' Login' }).click();

        use(page)
    }
})

export { test, expect };
