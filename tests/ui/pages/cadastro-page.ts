import { expect, test, type Locator, type Page } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import { BasePage, locatorVisivel, porPapelVisivel } from './BasePage';

export class CadastroPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordField: Locator;
  private readonly submitButton: Locator;
  private readonly showPasswordButton: Locator;
  private readonly hidePasswordButton: Locator;
  private readonly userAgreementLink: Locator;
  private readonly privacyPolicyLink: Locator;
  private readonly cookiePolicyLink: Locator;
  private readonly signInLink: Locator;

  constructor(page: Page) {
    super(page, baseURL.signup);
    this.emailInput = porPapelVisivel(page, 'textbox', /email|e-mail|phone|telefone|correo/i);
    this.passwordField = porPapelVisivel(page, 'textbox', /password|senha|contraseña/i);
    this.submitButton = porPapelVisivel(
      page,
      'button',
      /agree|join|continue|aceitar|aderir|continuar|cadastre-se|inscreva-se/i,
    );
    this.showPasswordButton = porPapelVisivel(
      page,
      'button',
      /show your linkedin password|show password|exibir senha|mostrar senha|mostrar contraseña/i,
    );
    this.hidePasswordButton = porPapelVisivel(
      page,
      'button',
      /hide your linkedin password|hide password|ocultar senha|ocultar contraseña/i,
    );
    this.userAgreementLink = page.locator('a[href*="/legal/user-agreement"]:visible').first();
    this.privacyPolicyLink = page.locator('a[href*="/legal/privacy-policy"]:visible').first();
    this.cookiePolicyLink = page.locator('a[href*="/legal/cookie-policy"]:visible').first();
    this.signInLink = locatorVisivel(page.locator('a[href*="/login"]'));
  }

  async verificarFormulario() {
    await test.step('Validar os campos e o botão principal do cadastro', async () => {
      await expect(this.emailInput).toBeVisible();
      await expect(this.passwordField).toBeVisible();
      await this.verificarCampoProtegido(this.passwordField);
      await expect(this.submitButton).toBeVisible();
      await expect(this.submitButton).toBeEnabled();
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
      await expect(this.userAgreementLink).toBeVisible();
      await expect(this.userAgreementLink).toHaveAttribute('href', /\/legal\/user-agreement/);
      await expect(this.privacyPolicyLink).toBeVisible();
      await expect(this.privacyPolicyLink).toHaveAttribute('href', /\/legal\/privacy-policy/);
      await expect(this.cookiePolicyLink).toBeVisible();
      await expect(this.cookiePolicyLink).toHaveAttribute('href', /\/legal\/cookie-policy/);
    });
  }

  async verificarLinkParaInicioDeSessao() {
    await test.step('Validar o link para início de sessão', async () => {
      await expect(this.signInLink).toBeVisible();
      await expect(this.signInLink).toHaveAttribute('href', /\/login/);
    });
  }
}
