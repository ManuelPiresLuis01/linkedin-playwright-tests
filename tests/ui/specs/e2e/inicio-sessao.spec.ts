import { test } from '../../fixtures/fixtures';

test.describe('Início de sessão do LinkedIn', () => {
  test('LK-CT-3: Validar os campos apresentados no formulário de início de sessão', {
    tag: ['@LK-CY-1', '@low'],
    annotation: { type: 'Caso de teste', description: 'LK-CT-3' },
  }, async ({ loginPage }) => {
    await test.step('Dado que acedo à página de início de sessão', async () => {
      await loginPage.goto();
    });
    await test.step('Então a página de início de sessão é apresentada', async () => {
      await loginPage.verificarUrl(/linkedin\.com\/(?:login|checkpoint\/)/i);
    });
    await test.step('E os campos e ligações do formulário estão disponíveis', async () => {
      await loginPage.verificarFormulario();
    });
  });
});
