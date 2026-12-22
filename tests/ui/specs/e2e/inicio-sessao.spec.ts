import { gerarCredenciaisInvalidas } from '../../../../utils/test-data';
import { test } from '../../fixtures/fixtures';

test.describe('Início de sessão do LinkedIn', () => {
  test(
    'LK-CT-3: Validar os campos apresentados no formulário de início de sessão',
    { annotation: { type: 'Caso de teste', description: 'LK-CT-3' } },
    async ({ inicioSessaoPage }) => {
      await test.step('Dado que acedo à página de início de sessão', async () => {
        await inicioSessaoPage.goto();
      });
      await test.step('Então a página de início de sessão é apresentada', async () => {
        await inicioSessaoPage.verificarUrl(/linkedin\.com\/(?:login|checkpoint\/)/i);
      });
      await test.step('E os campos e ligações do formulário estão disponíveis', async () => {
        await inicioSessaoPage.verificarFormulario();
      });
    },
  );

  test('LK-CT-4: Validar os botões de login disponíveis', async ({ inicioSessaoPage }) => {
    await test.step('Dado que acedo à página de início de sessão', async () => {
      await inicioSessaoPage.goto();
    });
    await test.step('Quando a página de início de sessão é apresentada', async () => {
      await inicioSessaoPage.verificarUrl(/linkedin\.com\/(?:login|checkpoint\/)/i);
    });
    await test.step('Então os botões estão visíveis e disponíveis', async () => {
      await inicioSessaoPage.verificarBotoesDeLogin();
    });
  });

  test('LK-CT-5: Alternar a visibilidade da senha', async ({ inicioSessaoPage }) => {
    await test.step('Dado que acedo à página de início de sessão', async () => {
      await inicioSessaoPage.goto();
    });
    await test.step('Quando clico no botão de visibilidade da senha', async () => {
      await inicioSessaoPage.alternarVisibilidadeDaSenha();
    });
    await test.step('Então o campo volta a ficar protegido', async () => {
      await inicioSessaoPage.verificarSenhaProtegida();
    });
  });

  test('LK-CT-6: Validar a submissão do formulário vazio', async ({ inicioSessaoPage }) => {
    await test.step('Dado que acedo à página de início de sessão', async () => {
      await inicioSessaoPage.goto();
    });
    await test.step('Quando clico no botão de início de sessão com os campos vazios', async () => {
      await inicioSessaoPage.submeterFormularioVazio();
    });
    await test.step('Então permaneço na página de início de sessão', async () => {
      await inicioSessaoPage.verificarUrl(
        /^https:\/\/(?:www\.)?linkedin\.com\/login\/?(?:[?#].*)?$/i,
      );
    });
  });

  test('LK-CT-7: Rejeitar credenciais de login inválidas', async ({ inicioSessaoPage }) => {
    const credenciais = gerarCredenciaisInvalidas();

    await test.step('Dado que acedo à página de início de sessão', async () => {
      await inicioSessaoPage.goto();
    });
    await test.step('Quando preencho o formulário com credenciais fictícias', async () => {
      await inicioSessaoPage.preencherCredenciais(credenciais);
    });
    await test.step('E submeto o formulário', async () => {
      await inicioSessaoPage.submeterLogin();
    });
    await test.step('Então o login não é aceite', async () => {
      await inicioSessaoPage.verificarLoginRejeitado();
    });
  });
});
