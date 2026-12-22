import { test } from '../../fixtures/fixtures';

test.describe('Cadastro do LinkedIn', () => {
  test('LK-CT-8: Validar o acesso à página de cadastro', async ({ cadastroPage }) => {
    await test.step('Dado que acedo à página de cadastro', async () => {
      await cadastroPage.goto();
    });
    await test.step('Então é apresentada uma página de cadastro do LinkedIn', async () => {
      await cadastroPage.verificarUrl(/linkedin\.com\/(?:signup|join)(?:\/|\?|$)/i);
    });
  });

  test('LK-CT-9: Validar os campos e o botão principal do cadastro', async ({ cadastroPage }) => {
    await test.step('Dado que acedo à página de cadastro', async () => {
      await cadastroPage.goto();
    });
    await test.step('Quando a página de cadastro é apresentada', async () => {
      await cadastroPage.verificarUrl(/linkedin\.com\/(?:signup|join)(?:\/|\?|$)/i);
    });
    await test.step('Então os campos e o botão principal estão disponíveis', async () => {
      await cadastroPage.verificarFormulario();
    });
  });

  test('LK-CT-10: Validar a visibilidade protegida da senha', async ({ cadastroPage }) => {
    await test.step('Dado que acedo à página de cadastro', async () => {
      await cadastroPage.goto();
    });
    await test.step('Quando alterno a visibilidade da senha', async () => {
      await cadastroPage.alternarVisibilidadeDaSenha();
    });
    await test.step('Então a senha volta a ficar protegida', async () => {
      await cadastroPage.verificarSenhaProtegida();
    });
  });

  test('LK-CT-11: Validar o título da página de cadastro', async ({ cadastroPage }) => {
    await test.step('Dado que acedo à página de cadastro', async () => {
      await cadastroPage.goto();
    });
    await test.step('Quando a página termina de carregar', async () => {
      await cadastroPage.verificarUrl(/linkedin\.com\/(?:signup|join)(?:\/|\?|$)/i);
    });
    await test.step('Então o título identifica o LinkedIn', async () => {
      await cadastroPage.verificarTituloCadastro();
    });
  });

  test('LK-CT-12: Validar os links dos documentos legais', async ({ cadastroPage }) => {
    await test.step('Dado que acedo à página de cadastro', async () => {
      await cadastroPage.goto();
    });
    await test.step('Quando a página de cadastro é apresentada', async () => {
      await cadastroPage.verificarUrl(/linkedin\.com\/(?:signup|join)(?:\/|\?|$)/i);
    });
    await test.step('Então os links apontam para os documentos esperados', async () => {
      await cadastroPage.verificarLinksLegais();
    });
  });

  test('LK-CT-13: Validar o link para utilizadores com conta', async ({ cadastroPage }) => {
    await test.step('Dado que acedo à página de cadastro', async () => {
      await cadastroPage.goto();
    });
    await test.step('Quando a página de cadastro é apresentada', async () => {
      await cadastroPage.verificarUrl(/linkedin\.com\/(?:signup|join)(?:\/|\?|$)/i);
    });
    await test.step('Então a opção encaminha para o início de sessão', async () => {
      await cadastroPage.verificarLinkParaInicioDeSessao();
    });
  });
});
