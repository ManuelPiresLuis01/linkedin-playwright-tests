import { expect, test, type Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  protected async navigateTo(url: string): Promise<void> {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
  }

  async verificarUrl(endereco: RegExp): Promise<void> {
    await test.step('Validar o endereço da página', async () => {
      await expect.soft(this.page).toHaveURL(endereco);
    }, { box: true });
  }
}
