import { expect, test, type Locator, type Page } from '@playwright/test';

type LocatorRole = 'button' | 'link' | 'textbox';

export function locatorVisivel(locator: Locator): Locator {
  return locator.filter({ visible: true }).first();
}

export function porPapelVisivel(page: Page, role: LocatorRole, name: string | RegExp): Locator {
  return locatorVisivel(page.getByRole(role, { name }));
}

export class BasePage {
  constructor(
    protected readonly page: Page,
    readonly url: string,
  ) {}

  async goto() {
    await test.step('Abrir a página configurada', async () => {
      await this.page.goto(this.url, { waitUntil: 'domcontentloaded' });
    });
  }

  async verificarUrl(endereco: RegExp) {
    await test.step('Validar o endereço da página', async () => {
      await expect.soft(this.page).toHaveURL(endereco);
    });
  }

  async verificarTitulo(titulo: RegExp) {
    await test.step('Validar o título da página', async () => {
      await expect.soft(this.page).toHaveTitle(titulo);
    });
  }

  protected async alternarVisibilidadeCampo(
    campo: Locator,
    botaoMostrar: Locator,
    botaoOcultar: Locator,
  ) {
    await test.step('Alternar a visibilidade do campo protegido', async () => {
      await expect.soft(campo).toHaveAttribute('type', 'password');
      await botaoMostrar.click();
      await expect.soft(campo).toHaveAttribute('type', 'text');
      await botaoOcultar.click();
      await expect.soft(campo).toHaveAttribute('type', 'password');
    });
  }

  protected async verificarCampoProtegido(campo: Locator) {
    await test.step('Validar que o campo está protegido', async () => {
      await expect.soft(campo).toHaveAttribute('type', 'password');
    });
  }
}
