import { test, expect } from '../../src/fixtures/base';
import { LoginPage } from '../../src/pages/LoginPage';
import users from '../data/users.json';

test.describe('Standard user login', () => {
  test('logs in successfully with standard_user @smoke @critical', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();

    const inventoryPage = await loginPage.loginAs(users.standard);

    await expect(inventoryPage.productsHeading).toBeVisible();
    await expect(page).toHaveURL(/inventory.html/);
  });
});
