# Testes de QA - Colmeia

Este projeto contém testes automatizados em Cypress para validar as funcionalidades da aplicação de teste QA da Colmeia.

## Pré-requisitos

- Node.js (versão 14 ou superior)
- npm

## Instalação

1. Clone o repositório:
   ```bash
   git clone https://github.com/pedroha-mad/test-cypress-colmeia.git
   cd test-cypress-colmeia
   ```

2. Instale as dependências:
   ```bash
   npm install
   ```

## Executando os Testes

### Modo Interativo (GUI)
```bash
npm run cy:open
```

### Modo Headless
```bash
npm test
# ou
npm run cy:run
```

## Cenários de Teste

### Login
- Validação de autenticação com credenciais válidas
- Verificação de mensagem de erro para credenciais inválidas

### Campanha
- Navegação até a área de campanha
- Verificação do estado inicial de bancos de dados
- Criação de um novo banco de dados
- Acesso à seção Colmeia Forms

## Observações de Qualidade

Durante a análise, foi identificada uma inconsistência no fluxo de login: a aplicação exibe mensagem de erro ao autenticar, mas ainda permite avançar para o dashboard. Esse comportamento deve ser avaliado pela equipe de desenvolvimento.

## Estrutura do Projeto

- `cypress.config.js`: Configuração do Cypress
- `cypress/e2e/`: Arquivos de teste
  - `login.spec.cy.js`: Testes de login
  - `campanha.spec.cy.js`: Testes de campanha e bancos de dados

## Tecnologias Utilizadas

- Cypress 15.14.2
- Node.js
- JavaScript