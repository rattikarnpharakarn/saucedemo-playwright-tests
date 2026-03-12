
import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users, errorMessages } from '../test-data/users';



test.describe('Login Module', () => {


  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  // --- Happy Path ---
  test('TC-LOG-001: Login with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.standard.username, users.standard.password);
    await loginPage.expectLoginSuccess();
  });

  // --- Negative Cases ---
  test('TC-LOG-002: Login with locked out user', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.locked.username, users.locked.password);
    await loginPage.expectErrorMessage(errorMessages.lockedUser);
  });

  test('TC-LOG-003: Login with wrong password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.standard.username, 'wrong_password');
    await loginPage.expectErrorMessage(errorMessages.wrongPassword);
  });

  test('TC-LOG-004: Login with empty username', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login('', users.standard.password);
    await loginPage.expectErrorMessage(errorMessages.emptyUsername);
  });

  test('TC-LOG-005: Login with empty password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.login(users.standard.username, '');
    await loginPage.expectErrorMessage(errorMessages.emptyPassword);
  });

});
