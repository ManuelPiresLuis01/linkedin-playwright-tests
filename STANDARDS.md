# Standards de automação

Estas regras aplicam-se às novas suites e às alterações das suites existentes.

## Estrutura

- Mantém specs em `tests/ui/specs/e2e/` e Page Objects em `tests/ui/pages/`.
- Usa um Page Object por suite. O nome deve corresponder ao nome da spec, removendo `.spec.ts` e adicionando `-page.ts`.
- Faz todas as pages concretas herdarem de `BasePage`.
- Coloca em `BasePage` apenas comportamento realmente partilhado por mais de uma page.
- Usa fixtures para construir e injetar Page Objects; não instancia pages diretamente nas specs.

## Especificações BDD

- Cada teste deve ter steps BDD com `test.step`, em português: `Dado`, `Quando`, `Então` e, quando necessário, `E`.
- Mantém um único comportamento verificável por caso de teste.
- Dá a cada caso um identificador `LK-CT-n`, único e presente no título do teste.
- Mantém cada caso independente: não depende da ordem nem do estado deixado por outro teste.
- Os métodos de ação e validação dos Page Objects devem registar o seu trabalho com `test.step`.
- Construtores e helpers síncronos que apenas criam locators não representam passos de teste.

## Page Objects e locators

- Guarda os locators como propriedades privadas da page que os utiliza.
- Prefere locators acessíveis, como `getByRole` e `getByLabel`; usa CSS quando necessário para distinguir elementos responsivos ou repetidos.
- Evita `waitForTimeout`. Usa asserções Playwright com espera automática.
- Não coloca asserções de negócio nas fixtures ou em utilitários genéricos.
- Não duplica métodos partilhados: extrai-os para `BasePage` quando o comportamento é igual e tem significado comum.

## Segurança e dados

- Não guardes credenciais reais, cookies ou tokens no repositório.
- Mantém `.env` local e ignorado pelo Git; `.env.example` contém apenas nomes e valores de exemplo.
- Usa dados fictícios gerados por `utils/test-data.ts`. Para emails inválidos, usa o domínio reservado `.invalid`.
- Os testes de cadastro validam a interface sem submeter formulários.
- Não contornes CAPTCHA, MFA ou outros mecanismos anti-automação.

## Qualidade

Antes de abrir uma alteração, executa:

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
```

Corrige falhas causadas pela alteração. Se uma execução contra o LinkedIn falhar por indisponibilidade ou proteção do site, regista a evidência e não marques o caso como aprovado.

## Mensagens de commit

- Usa o formato `tipo(âmbito opcional): descrição`, por exemplo `feat: adicionar validação do cadastro` ou `fix(login): corrigir locator da senha`.
- Tipos aceites: `feat`, `fix`, `hotfix`, `release`, `docs`, `style`, `refactor`, `test`, `chore`, `build`, `ci`, `perf` e `revert`.
- O hook `pre-commit` executa typecheck, lint e format check. O hook `commit-msg` rejeita mensagens sem um tipo aceite.
