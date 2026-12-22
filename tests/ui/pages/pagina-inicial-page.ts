import { expect, test, type Locator, type Page } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import { BasePage, locatorVisivel } from './BasePage';

export class PaginaInicialPage extends BasePage {
  private readonly loginEntry: Locator;

  constructor(page: Page) {
    super(page, baseURL.base);
    this.loginEntry = locatorVisivel(page.locator('a[href*="/login"]'));
  }

  async openLogin() {
    await test.step('Clicar na opção de início de sessão', async () => {
      await this.loginEntry.click();
    });
  }

  async verificarIdentidade() {
    await test.step('Validar a página inicial do LinkedIn', async () => {
      await expect.soft(this.page).toHaveURL(/^https:\/\/(www\.)?linkedin\.com\//i);
      await this.verificarTitulo(/linkedin/i);
    });
  }
}
