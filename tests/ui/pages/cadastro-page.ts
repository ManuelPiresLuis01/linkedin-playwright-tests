import { expect, test, type Locator, type Page } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import { BasePage, locatorVisivel, porPapelVisivel } from './BasePage';

export class CadastroPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordField: Locator;
  readonly submitButton: Locator;
  readonly showPasswordButton: Locator;
  readonly hidePasswordButton: Locator;
  readonly userAgreementLink: Locator;
  readonly privacyPolicyLink: Locator;
  readonly cookiePolicyLink: Locator;
  readonly signInLink: Locator;

  constructor(page: Page) {
    super(page, baseURL.signup);
    this.emailInput = porPapelVisivel(page, 'textbox', /email|e-mail|phone|telefone|correo/i);
    this.passwordField = porPapelVisivel(page, 'textbox', /password|senha|contraseÃ±a/i);
    this.submitButton = porPapelVisivel(
      page,
      'button',
      /agree|join|continue|aceitar|aderir|continuar|cadastre-se|inscreva-se/i,
    );
    this.showPasswordButton = porPapelVisivel(
      page,
      'button',
      /show your linkedin password|show password|exibir senha|mostrar senha|mostrar contraseÃ±a/i,
    );
    this.hidePasswordButton = porPapelVisivel(
      page,
      'button',
      /hide your linkedin password|hide password|ocultar senha|ocultar contraseÃ±a/i,
    );
    this.userAgreementLink = page.locator('a[href*="/legal/user-agreement"]:visible').first();
    this.privacyPolicyLink = page.locator('a[href*="/legal/privacy-policy"]:visible').first();
    this.cookiePolicyLink = page.locator('a[href*="/legal/cookie-policy"]:visible').first();
    this.signInLink = locatorVisivel(page.locator('a[href*="/login"]'));
  }

  async verificarFormulario() {
    await test.step('Validar os campos e o botão principal do cadastro', async () => {
      await expect.soft(this.emailInput).toBeVisible();
      await expect.soft(this.passwordField).toBeVisible();
      await this.verificarCampoProtegido(this.passwordField);
      await expect.soft(this.submitButton).toBeVisible();
      await expect.soft(this.submitButton).toBeEnabled();
    });
  }

  async alternarVisibilidadeDaSenha() {
    await test.step('Validar o controlo de visibilidade da senha', async () => {
      await this.alternarVisibilidadeCampo(
        this.passwordField,
        this.showPasswordButton,
        this.hidePasswordButton,
      );
    });
  }

  async verificarSenhaProtegida() {
    await test.step('Validar que a senha permanece protegida', async () => {
      await this.verificarCampoProtegido(this.passwordField);
    });
  }

  async verificarTituloCadastro() {
    await test.step('Validar o título da página de cadastro', async () => {
      await this.verificarTitulo(/linkedin/i);
    });
  }

  async verificarLinksLegais() {
    await test.step('Validar os links dos documentos legais', async () => {
      await expect.soft(this.userAgreementLink).toBeVisible();
      await expect.soft(this.userAgreementLink).toHaveAttribute('href', /\/legal\/user-agreement/);
      await expect.soft(this.privacyPolicyLink).toBeVisible();
      await expect.soft(this.privacyPolicyLink).toHaveAttribute('href', /\/legal\/privacy-policy/);
      await expect.soft(this.cookiePolicyLink).toBeVisible();
      await expect.soft(this.cookiePolicyLink).toHaveAttribute('href', /\/legal\/cookie-policy/);
    });
  }

  async verificarLinkParaInicioDeSessao() {
    await test.step('Validar o link para início de sessão', async () => {
      await expect.soft(this.signInLink).toBeVisible();
      await expect.soft(this.signInLink).toHaveAttribute('href', /\/login/);
    });
  }
}
