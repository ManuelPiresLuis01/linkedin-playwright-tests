import { expect, test, type Locator, type Page } from '@playwright/test';
import { baseURL } from '../../../utils/base-url';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly signInButton: Locator;
  private readonly passwordRecoveryLink: Locator;
  private readonly registrationLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByRole('textbox', {
      name: /e-?mail|phone|telefone|teléfono/i,
    });
    this.passwordInput = page.getByLabel(/password|senha|contraseña/i);
    this.signInButton = page.getByRole('button', {
      name: /sign in|log in|entrar|iniciar sesión/i,
    });
    this.passwordRecoveryLink = page.getByRole('link', {
      name: /forgot password|forgotten password|esqueceu a senha|olvidaste tu contraseña/i,
    });
    this.registrationLink = page.getByRole('link', {
      name: /join now|join linkedin|cadastre-se|inscreva-se|únete ahora/i,
    });
  }

  async goto(): Promise<void> {
    await this.navigateTo(baseURL.login);
  }

  async verificarFormulario(): Promise<void> {
    await test.step('Validar os campos do formulário de início de sessão', async () => {
      await expect.soft(this.emailInput).toBeVisible();
      await expect.soft(this.passwordInput).toBeVisible();
      await expect.soft(this.signInButton).toBeVisible();
      await expect.soft(this.passwordInput).toHaveAttribute('type', 'password');
    }, { box: true });
    await test.step('Validar as ligações de recuperação e registo, quando disponíveis', async () => {
      if (await this.passwordRecoveryLink.count()) await expect.soft(this.passwordRecoveryLink).toBeVisible();
      if (await this.registrationLink.count()) await expect.soft(this.registrationLink).toBeVisible();
    }, { box: true });
  }
}
