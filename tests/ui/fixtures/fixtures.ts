import { test as base } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { LoginPage } from '../pages/LoginPage';

interface LinkedInFixtures {
  homePage: HomePage;
  loginPage: LoginPage;
}

export const test = base.extend<LinkedInFixtures>({
  homePage: async ({ page }, use): Promise<void> => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use): Promise<void> => {
    await use(new LoginPage(page));
  },
});

export { expect } from '@playwright/test';
