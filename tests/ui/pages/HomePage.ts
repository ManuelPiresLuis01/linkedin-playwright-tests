import type { Locator, Page } from '@playwright/test';
import { expect, test } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  private readonly loginEntry: Locator;

  constructor(page: Page) {
    super(page);
    this.loginEntry = page.getByRole('link', {
      name: /sign in|log in|entrar|acceder|iniciar sesión/i,
    });
  }

  async goto(): Promise<void> {
    await this.navigateTo(baseURL.base);
  }

  async openLogin(): Promise<void> {
    await test.step('Clicar na opção de início de sessão', async () => {
      await this.loginEntry.click();
    }, { box: true });
  }

  async verificarIdentidade(): Promise<void> {
    await test.step('Validar a página inicial do LinkedIn', async () => {
      await expect.soft(this.page).toHaveURL(/^https:\/\/(www\.)?linkedin\.com\//i);
      await expect.soft(this.page).toHaveTitle(/linkedin/i);
    }, { box: true });
  }
}
