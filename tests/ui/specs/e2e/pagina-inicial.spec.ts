import { test } from '../../fixtures/fixtures';

test.describe('Página inicial do LinkedIn', () => {
  test(
    'LK-CT-1: Validar o carregamento da página inicial',
    {
      annotation: { type: 'Caso de teste', description: 'LK-CT-1' },
    },
    async ({ paginaInicialPage }) => {
      await test.step('Dado que acedo à página inicial do LinkedIn', async () => {
        await paginaInicialPage.goto();
      });
      await test.step('Então a página inicial do LinkedIn é apresentada', async () => {
        await paginaInicialPage.verificarIdentidade();
      });
    },
  );

  test(
    'LK-CT-2: Validar a navegação para início de sessão e o retorno à página inicial',
    {
      annotation: { type: 'Caso de teste', description: 'LK-CT-2' },
    },
    async ({ paginaInicialPage, page }) => {
      await test.step('Dado que estou na página inicial do LinkedIn', async () => {
        await paginaInicialPage.goto();
      });
      await test.step('Quando acedo ao início de sessão', async () => {
        await paginaInicialPage.openLogin();
      });
      await test.step('Então é apresentada a página de início de sessão', async () => {
        await paginaInicialPage.verificarUrl(/linkedin\.com\/(?:login|checkpoint\/)/i);
      });
      await test.step('Quando regresso à página anterior', async () => {
        await page.goBack({ waitUntil: 'domcontentloaded' });
      });
      await test.step('Então regresso à página inicial do LinkedIn', async () => {
        await paginaInicialPage.verificarUrl(/^https:\/\/(www\.)?linkedin\.com\/?(?:[?#].*)?$/i);
      });
    },
  );
});
