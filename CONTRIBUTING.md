# Contribuir para automation-linkedin

Este documento define o fluxo de trabalho da equipa para branches, commits, implementação e validação. Antes de contribuir, consulta também [INSTAL.md](INSTAL.md) para preparar o ambiente e [STANDARDS.md](STANDARDS.md) para as regras de automação.

## 1. Estratégia de branches: Git Flow

A branch `dev` é a linha principal de desenvolvimento. Todo o trabalho deve partir da versão mais recente de `dev`, numa branch própria. Não desenvolvas diretamente em `dev` nem em `main`.

### Preparar o repositório

Clona o repositório, entra na pasta do projeto e atualiza a branch `dev`:

```bash
git clone <url-do-repositorio>
cd linkedin-playwright-tests
git fetch origin
git switch dev
git pull --ff-only origin dev
```

Se `git switch dev` indicar que a branch local ainda não existe, cria-a a acompanhar a branch remota:

```bash
git switch --track origin/dev
```

Antes de cada tarefa, volta a confirmar que `dev` está atualizada:

```bash
git switch dev
git pull --ff-only origin dev
```

Não comeces a partir de `main`, de uma branch local antiga ou de uma branch de trabalho anterior. Se já tiveres uma branch de tarefa aberta, termina-a ou guarda o trabalho antes de iniciar outra.

### Criar uma branch de trabalho

Cria uma branch própria a partir da `dev` atualizada:

```bash
git switch -c feature/nome-da-funcionalidade
```

Usa um dos prefixos e formatos seguintes:

| Tipo de trabalho     | Formato                           | Exemplo                         |
| -------------------- | --------------------------------- | ------------------------------- |
| Funcionalidade       | `feature/nome-da-funcionalidade`  | `feature/cadastro-links-legais` |
| Correção             | `bugfix/nome-da-correcao`         | `bugfix/login-locator-senha`    |
| Correção urgente     | `hotfix/nome-da-correcao-urgente` | `hotfix/ci-runner-playwright`   |
| Preparação de versão | `release/versao`                  | `release/1.1.0`                 |

Usa nomes curtos, em minúsculas e separados por hífen. Mantém a branch limitada a uma tarefa coerente.

## 2. Processo obrigatório de contribuição

Segue esta sequência para cada alteração:

1. Clona o repositório, caso ainda não exista uma cópia local.
2. Faz checkout da branch `dev`.
3. Atualiza `dev` com as alterações remotas usando `git pull --ff-only origin dev`.
4. Cria uma branch específica a partir de `dev`.
5. Implementa a alteração respeitando a arquitetura e os standards do projeto.
6. Executa os testes e as validações de qualidade indicados abaixo.
7. Cria commits com mensagens Conventional Commits.
8. Envia a branch para o remoto.
9. Abre um Merge Request (Pull Request na interface do GitHub) com destino à branch `dev`.
10. Aguarda a revisão e aprovação antes do merge.

Envia a branch com upstream configurado:

```bash
git push -u origin feature/nome-da-funcionalidade
```

Substitui o nome de exemplo pelo nome real da branch. Não faças push diretamente para `main` nem faças merge sem revisão e aprovação.

## 3. Convenções de commits

As mensagens seguem Conventional Commits e usam prefixos em minúsculas:

| Prefixo     | Utilização                                       | Exemplo                                          |
| ----------- | ------------------------------------------------ | ------------------------------------------------ |
| `feat:`     | Nova funcionalidade ou cobertura                 | `feat(cadastro): validar links legais`           |
| `fix:`      | Correção de comportamento ou teste               | `fix(login): corrigir locator da senha`          |
| `test:`     | Criação ou alteração de testes                   | `test(cadastro): cobrir título da página`        |
| `refactor:` | Refatoração sem alterar o comportamento esperado | `refactor(pages): reutilizar validação de senha` |
| `docs:`     | Documentação                                     | `docs: explicar fluxo de contribuição`           |
| `chore:`    | Manutenção geral                                 | `chore: atualizar dependências`                  |
| `ci:`       | Pipeline ou automação de CI                      | `ci: corrigir instalação do chromium`            |

O âmbito é opcional. Mantém a descrição curta e específica. Exemplos:

```text
feat: adicionar validação do cadastro
fix(login): corrigir locator do botão de entrada
```

O hook `commit-msg` verifica o prefixo e o formato. Além dos tipos acima, o validador atual também aceita `hotfix`, `release`, `style`, `build`, `perf` e `revert`. Não contornes os hooks para aceitar uma mensagem inválida.

## 4. Preparação e validação

Segue [INSTAL.md](INSTAL.md) para os requisitos e a instalação. O projeto usa Node.js 24, npm, TypeScript, Playwright Test, Chromium, ESLint, Prettier e Husky.

Antes de abrir o Merge Request, executa:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
```

O hook `pre-commit` executa automaticamente os três primeiros comandos antes de cada commit. O comando `npm test` executa todos os testes E2E e deve ser executado antes do Merge Request.

Para validar ou executar uma suite específica, usa apenas scripts existentes no `package.json`:

```bash
npm run playwright:validate
npm run test:file -- tests/ui/specs/e2e/cadastro.spec.ts
```

Corrige as falhas causadas pela alteração. Não ignores testes falhados, não uses `test.skip` para esconder uma falha e não reduzas uma asserção só para obter um resultado verde. Se a execução contra o LinkedIn falhar por indisponibilidade ou proteção externa, regista a evidência e comunica a causa no Merge Request.

### Estado atual do CI

O workflow de GitHub Actions está em `.github/workflows/playwright.yml`. Atualmente, os gatilhos `push` e `pull_request` estão configurados para `main`, enquanto este processo exige Merge Requests para `dev`. Até os gatilhos do workflow serem alinhados com essa regra, executa e confirma localmente todos os comandos de validação antes de pedir revisão; não assumas que um Merge Request para `dev` iniciou o CI.

## 5. Arquitetura e padrões de desenvolvimento

O projeto usa arquitetura em camadas baseada em Page Object Model (POM), com specs BDD implementadas através de `test.step`. Mantém estas responsabilidades separadas:

- **Specs:** descrevem o cenário com `Dado`, `Quando`, `Então` e, quando necessário, `E`. Cada teste tem um identificador `LK-CT-n` único e um objetivo verificável.
- **Page Objects:** guardam locators privados e ações/validações específicas da página. O nome do ficheiro deve acompanhar o nome da suite, como `cadastro.spec.ts` e `cadastro-page.ts`.
- **BasePage:** contém somente operações partilhadas entre pages, como navegação e validações comuns. Evita transformá-la num local para lógica específica de uma página.
- **Fixtures:** constroem os Page Objects e injetam-nos nas specs. Não instancies pages diretamente nos testes.
- **Utils e config:** mantêm funções reutilizáveis de dados e URLs/configuração. Não coloques asserções de negócio em utilitários genéricos.

Aplica Clean Code e SOLID de forma proporcional ao problema:

- Mantém cada classe, método e teste com uma responsabilidade clara.
- Reutiliza comportamento realmente partilhado; evita duplicação e abstrações sem necessidade concreta.
- Usa TypeScript em modo estrito, como definido em `tsconfig.json`. Não introduzas `any` para contornar erros de tipos.
- Prefere locators acessíveis, como `getByRole` e `getByLabel`. Usa CSS quando for necessário distinguir elementos repetidos ou variantes responsivas.
- Usa asserções Playwright com espera automática; não uses `waitForTimeout` para sincronizar testes.
- Deixa os erros relevantes falharem de forma visível. Não captures exceções para as ignorar nem substituas uma falha por um resultado de sucesso.
- Mantém métodos de ação e validação dos Page Objects dentro de `test.step`. Construtores e helpers síncronos que apenas criam locators não são passos de teste.
- Evita dependências novas. Se uma dependência for necessária, explica a necessidade no Merge Request e atualiza o lockfile com npm.
- Não alteres configurações ou funcionalidades fora do âmbito da tarefa sem justificação e sem documentar o impacto.

### Regras específicas dos testes

- Mantém as suites em `tests/ui/specs/e2e/` e os Page Objects em `tests/ui/pages/`.
- Faz todas as pages concretas herdarem de `BasePage`.
- Mantém os casos independentes, sem depender da ordem de execução ou do estado deixado por outro teste.
- Os dados fictícios devem vir de `utils/test-data.ts`; emails negativos usam o domínio reservado `.invalid`.
- Os casos atuais de cadastro validam a interface e não submetem dados de registo.
- Não guardes credenciais, tokens, cookies ou outros dados sensíveis em código, fixtures, logs ou commits. O `.env` é local e está no `.gitignore`.
- Não contornes CAPTCHA, MFA ou outros mecanismos anti-automação do LinkedIn.

## 6. Revisão e regras de proteção

Antes de pedir revisão, confirma que:

- a branch foi criada a partir da `dev` atualizada;
- a alteração permanece dentro do âmbito e segue a arquitetura do projeto;
- typecheck, lint, format check e testes passaram;
- os identificadores de teste são únicos e os novos casos incluem steps BDD;
- não há credenciais, dados pessoais ou ficheiros gerados no diff;
- os commits usam os prefixos aceites.

Nunca desenvolvas diretamente em `dev` ou `main`, nunca faças push diretamente para `main`, nunca trabalhes a partir de uma `dev` desatualizada e nunca faças merge sem revisão e aprovação.
