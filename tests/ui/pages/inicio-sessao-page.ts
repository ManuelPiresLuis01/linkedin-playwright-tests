import { expect, test, type Locator, type Page } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import type { FakeLoginCredentials } from '../../../utils/test-data';
import { BasePage, porPapelVisivel } from './BasePage';

export class InicioSessaoPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordField: Locator;
  private readonly signInButton: Locator;
  private readonly showPasswordButton: Locator;
  private readonly hidePasswordButton: Locator;
  private readonly microsoftSignInButton: Locator;
  private readonly appleSignInButton: Locator;
  private readonly passwordRecoveryLink: Locator;
  private readonly registrationLink: Locator;

  constructor(page: Page) {
    super(page, baseURL.login);
    this.emailInput = porPapelVisivel(page, 'textbox', /e-?mail|phone|telefone|teléfono/i);
    this.passwordField = porPapelVisivel(page, 'textbox', /password|senha|contraseña/i);
    this.signInButton = porPapelVisivel(page, 'button', /^entrar$|^sign in$|^log in$/i);
    this.showPasswordButton = porPapelVisivel(
      page,
      'button',
      /exibir senha|mostrar contraseña|show password/i,
    );
    this.hidePasswordButton = porPapelVisivel(
      page,
      'button',
      /ocultar senha|ocultar contraseña|hide password/i,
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
      name: /forgot password|forgotten password|esqueceu a senha|olvidaste tu contraseña/i,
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
      await expect(this.signInButton).toBeVisible();
      await expect(this.signInButton).toBeEnabled();
      await expect(this.microsoftSignInButton).toBeVisible();
      await expect(this.appleSignInButton).toBeVisible();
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
      await expect(this.page).toHaveURL(
        /^https:\/\/(?:www\.)?linkedin\.com\/login\/?(?:[?#].*)?$/i,
      );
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
      await expect(this.page).toHaveURL(/linkedin\.com\/(?:login|checkpoint)(?:\/|\?|$)/i);
    });
  }
}
