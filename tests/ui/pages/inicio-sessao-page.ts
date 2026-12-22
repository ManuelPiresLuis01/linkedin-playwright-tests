import { expect, test, type Locator, type Page } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import type { FakeLoginCredentials } from '../../../utils/test-data';
import { BasePage, porPapelVisivel } from './BasePage';

export class InicioSessaoPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordField: Locator;
  readonly signInButton: Locator;
  readonly showPasswordButton: Locator;
  readonly hidePasswordButton: Locator;
  readonly microsoftSignInButton: Locator;
  readonly appleSignInButton: Locator;
  readonly passwordRecoveryLink: Locator;
  readonly registrationLink: Locator;

  constructor(page: Page) {
    super(page, baseURL.login);
    this.emailInput = porPapelVisivel(page, 'textbox', /e-?mail|phone|telefone|teléfono/i);
    this.passwordField = porPapelVisivel(page, 'textbox', /password|senha|contraseÃ±a/i);
    this.signInButton = porPapelVisivel(page, 'button', /^entrar$|^sign in$|^log in$/i);
    this.showPasswordButton = porPapelVisivel(
      page,
      'button',
      /exibir senha|mostrar contraseÃ±a|show password/i,
    );
    this.hidePasswordButton = porPapelVisivel(
      page,
      'button',
      /ocultar senha|ocultar contraseÃ±a|hide password/i,
    );
    this.microsoftSignInButton = porPapelVisivel(
      page,
      'button',
      /entrar com a microsoft|sign in with microsoft/i,
    );
    this.appleSignInButton = porPapelVisivel(
      page,
      'button',
      /entrar com apple|sign in with apple/i,
    );
    this.passwordRecoveryLink = page.getByRole('link', {
      name: /forgot password|forgotten password|esqueceu a senha|olvidaste tu contraseÃ±a/i,
    });
    this.registrationLink = page.getByRole('link', {
      name: /join now|join linkedin|cadastre-se|inscreva-se|únete ahora/i,
    });
  }

  async verificarFormulario() {
    await test.step('Validar os campos do formulário de início de sessão', async () => {
      await expect.soft(this.emailInput).toBeVisible();
      await expect.soft(this.passwordField).toBeVisible();
      await expect.soft(this.signInButton).toBeVisible();
      await this.verificarCampoProtegido(this.passwordField);
    });
    await test.step('Validar as ligações de recuperação e registo, quando disponíveis', async () => {
      if (await this.passwordRecoveryLink.count())
        await expect.soft(this.passwordRecoveryLink).toBeVisible();
      if (await this.registrationLink.count())
        await expect.soft(this.registrationLink).toBeVisible();
    });
  }

  async verificarBotoesDeLogin() {
    await test.step('Validar os botões de início de sessão disponíveis', async () => {
      await expect.soft(this.signInButton).toBeVisible();
      await expect.soft(this.signInButton).toBeEnabled();
      await expect.soft(this.microsoftSignInButton).toBeVisible();
      await expect.soft(this.appleSignInButton).toBeVisible();
    });
  }

  async alternarVisibilidadeDaSenha() {
    await test.step('Alternar a visibilidade do campo de senha', async () => {
      await this.alternarVisibilidadeCampo(
        this.passwordField,
        this.showPasswordButton,
        this.hidePasswordButton,
      );
    });
  }

  async submeterFormularioVazio() {
    await test.step('Validar o botão principal sem submeter credenciais', async () => {
      await this.signInButton.click();
      await expect
        .soft(this.page)
        .toHaveURL(/^https:\/\/(?:www\.)?linkedin\.com\/login\/?(?:[?#].*)?$/i);
    });
  }

  async verificarSenhaProtegida() {
    await test.step('Validar que a senha permanece protegida', async () => {
      await this.verificarCampoProtegido(this.passwordField);
    });
  }

  async preencherCredenciais(credenciais: FakeLoginCredentials) {
    await test.step('Preencher o formulário com credenciais fictícias', async () => {
      await this.emailInput.fill(credenciais.email);
      await this.passwordField.fill(credenciais.password);
    });
  }

  async submeterLogin() {
    await test.step('Submeter o formulário de início de sessão', async () => {
      await this.signInButton.click();
    });
  }

  async verificarLoginRejeitado() {
    await test.step('Validar que as credenciais foram rejeitadas', async () => {
      await expect.soft(this.page).toHaveURL(/linkedin\.com\/(?:login|checkpoint)(?:\/|\?|$)/i);
    });
  }
}
