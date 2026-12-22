# Casos de teste cobertos

Esta tabela resume os casos E2E presentes em `tests/ui/specs/e2e/`. Os cenários usam steps BDD e são identificados por um código `LK-CT-n`.

| ID       | Suite            | Caso de teste                                                          | Resultado validado                                                                           |
| -------- | ---------------- | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| LK-CT-1  | Página inicial   | Validar o carregamento da página inicial                               | A página inicial do LinkedIn é apresentada e identificada pelo título.                       |
| LK-CT-2  | Página inicial   | Validar a navegação para início de sessão e o retorno à página inicial | O link abre o início de sessão e a navegação de retorno chega à página inicial.              |
| LK-CT-3  | Início de sessão | Validar os campos apresentados no formulário                           | Os campos de email e senha, o botão principal e os links disponíveis são apresentados.       |
| LK-CT-4  | Início de sessão | Validar os botões de login disponíveis                                 | Os botões de login principal, Microsoft e Apple estão visíveis e disponíveis.                |
| LK-CT-5  | Início de sessão | Alternar a visibilidade da senha                                       | O campo de senha alterna entre texto visível e protegido.                                    |
| LK-CT-6  | Início de sessão | Validar a submissão do formulário vazio                                | Clicar no botão principal sem preencher os campos mantém o utilizador no início de sessão.   |
| LK-CT-7  | Início de sessão | Rejeitar credenciais de login inválidas                                | Credenciais fictícias não autenticam o utilizador; o fluxo permanece no login ou checkpoint. |
| LK-CT-8  | Cadastro         | Validar o acesso à página de cadastro                                  | O endereço apresentado corresponde à página de cadastro do LinkedIn.                         |
| LK-CT-9  | Cadastro         | Validar os campos e o botão principal                                  | Os campos de email e senha e o botão principal estão visíveis e disponíveis.                 |
| LK-CT-10 | Cadastro         | Validar a visibilidade protegida da senha                              | O controlo mostra e volta a ocultar a senha.                                                 |
| LK-CT-11 | Cadastro         | Validar o título da página                                             | O título da página identifica o LinkedIn.                                                    |
| LK-CT-12 | Cadastro         | Validar os links dos documentos legais                                 | Os links do acordo do utilizador, privacidade e cookies apontam para os destinos esperados.  |
| LK-CT-13 | Cadastro         | Validar o link para utilizadores com conta                             | O link para utilizadores existentes aponta para o início de sessão.                          |

Os casos de cadastro validam apenas a interface e não submetem dados de registo.
