# Instalação

## Requisitos

- Node.js 24, usado também no workflow de CI.
- npm.
- Acesso de rede ao LinkedIn para executar os testes E2E.

## Preparar o projeto

Na raiz do projeto, instala as dependências e o browser Chromium usado pelo Playwright:

```bash
npm ci
npx playwright install chromium
```

Cria o ficheiro local de ambiente a partir do exemplo:

```powershell
Copy-Item .env.example .env
```

O `.env` aceita estas três variáveis:

```dotenv
HEADLESS=true
LINKEDIN_TEST_EMAIL=
LINKEDIN_TEST_PASSWORD=
```

`HEADLESS` controla a apresentação do browser e aceita `true` ou `false`. Email e password são reservados para testes autorizados que precisem de credenciais; os casos atuais usam dados fictícios e não precisam de credenciais reais. O `.env` está no `.gitignore`.

## Confirmar a instalação

```bash
npm run typecheck
npm run lint
npm run playwright:validate
```

## Executar os testes

```bash
npm test
npm run test:headed
npm run test:file -- tests/ui/specs/e2e/inicio-sessao.spec.ts
```

O relatório HTML é criado em `reports/html/`. Em caso de falha, o Playwright guarda screenshot, trace e vídeo em `test-results/`.
