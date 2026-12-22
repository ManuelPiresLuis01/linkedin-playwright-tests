# LinkedIn Playwright Tests

Suite de testes de interface do LinkedIn, escrita em TypeScript com Playwright Test. A suite cobre páginas públicas e faz validações de interface e navegação. Os casos de cadastro não submetem dados de registo.

## Arquitetura

O projeto usa **arquitetura em camadas baseada no Page Object Model (POM)**. O POM coloca locators e operações de interface em classes próprias de cada página, enquanto as specs descrevem os cenários sem conhecer os detalhes de seletores. A camada `BasePage` reúne comportamentos comuns; fixtures criam e fornecem cada Page Object ao teste.

As specs usam **BDD (Behavior-Driven Development)** para organizar os cenários em `Dado`, `Quando` e `Então`, registados com `test.step`. BDD é o estilo de escrita dos casos; neste projeto, não é uma framework separada como Cucumber.

O projeto separa configuração, especificações BDD, fixtures, Page Objects e dados de teste:

```text
config/
  environment.config.ts       Valores fixos da aplicação e leitura do .env
tests/ui/
  fixtures/fixtures.ts        Criação dos Page Objects por teste
  pages/
    BasePage.ts               Navegação e validações reutilizáveis
    pagina-inicial-page.ts    Page Object da suite pagina-inicial.spec.ts
    inicio-sessao-page.ts     Page Object da suite inicio-sessao.spec.ts
    cadastro-page.ts          Page Object da suite cadastro.spec.ts
  specs/e2e/
    pagina-inicial.spec.ts    Casos LK-CT-1 e LK-CT-2
    inicio-sessao.spec.ts     Casos LK-CT-3 a LK-CT-7
    cadastro.spec.ts          Casos LK-CT-8 a LK-CT-13
utils/
  base-url.ts                 URLs usadas pelos Page Objects
  test-data.ts                Dados fictícios para testes negativos
playwright.config.ts          Chromium, timeouts, workers e evidências
INSTAL.md                    Instalação e primeiros comandos
STANDARDS.md                 Regras de automação e contribuição
LICENSE                      Licença ISC
```

### Responsabilidades

- **Specs** descrevem cada cenário com `Dado`, `Quando` e `Então`, usando `test.step`. Cada teste tem um identificador `LK-CT-n`.
- **Fixtures** criam uma instância isolada de cada Page Object para o `page` fornecido pelo Playwright.
- **Page Objects** guardam locators e operações próprias de uma página. O nome do ficheiro acompanha o nome da suite.
- **BasePage** contém navegação e asserções partilhadas, além do controlo comum de campos protegidos.
- **Configuração** mantém URLs e timeouts no código. O `.env` aceita apenas `HEADLESS`, `LINKEDIN_TEST_EMAIL` e `LINKEDIN_TEST_PASSWORD`.
- **Dados de teste** são criados em `utils/test-data.ts`; os dados negativos usam o domínio reservado `.invalid`.

As pages concretas herdam de `BasePage`. Os métodos de ação e validação nas pages registam os passos no relatório Playwright. Os helpers de criação de locators são funções síncronas, sem ações de teste.

## Instalação

Segue os passos completos em [INSTAL.md](INSTAL.md).

## Executar

```bash
npm test
npm run test:headed
npm run test:file -- tests/ui/specs/e2e/cadastro.spec.ts
npm run playwright:validate
```

O projeto testa o LinkedIn público em Chromium. O site pode responder de forma diferente por idioma, região ou controlos anti-automação. Os testes não contornam CAPTCHA ou MFA.

## Casos cobertos

Consulta a tabela de identificadores, suites e resultados validados em [CASOS-DE-TESTE.md](CASOS-DE-TESTE.md).

## Qualidade

```bash
npm run typecheck
npm run lint
npm run format:check
```

O workflow do GitHub executa typecheck, lint e verificação de formatação. O Playwright guarda o relatório HTML em `reports/html/`; capturas, traces e vídeos de falhas ficam em `test-results/`.

## Licença

Distribuído sob a licença ISC. Consulta [LICENSE](LICENSE).
