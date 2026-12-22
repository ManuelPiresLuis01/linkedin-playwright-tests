import { test as base } from '@playwright/test';
import { CadastroPage } from '../pages/cadastro-page';
import { InicioSessaoPage } from '../pages/inicio-sessao-page';
import { PaginaInicialPage } from '../pages/pagina-inicial-page';

interface LinkedInFixtures {
  cadastroPage: CadastroPage;
  inicioSessaoPage: InicioSessaoPage;
  paginaInicialPage: PaginaInicialPage;
}

export const test = base.extend<LinkedInFixtures>({
  cadastroPage: async ({ page }, use) => {
    await use(new CadastroPage(page));
  },
  inicioSessaoPage: async ({ page }, use) => {
    await use(new InicioSessaoPage(page));
  },
  paginaInicialPage: async ({ page }, use) => {
    await use(new PaginaInicialPage(page));
  },
});

export { expect } from '@playwright/test';
