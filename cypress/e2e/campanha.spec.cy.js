describe('Campanha', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('input[type="email"]').clear().type('qa@test.com');
    cy.get('input[type="password"]').clear().type('123456');
    cy.get('button').contains('Entrar').click();

    cy.get('button').contains('Continuar').then(($button) => {
      if ($button.length) {
        cy.wrap($button).click();
      }
    });
  });

  it('Deve acessar a página de campanha', () => {
    cy.get('a[routerlink="/dashboard/campanha"]').click();
    cy.url().should('include', '/dashboard/campanha');
    cy.contains('Campanha').should('be.visible');
  });

  it('Deve apresentar estado inicial de bancos de dados', () => {
    cy.visit('/dashboard/campanha/bancos-de-dados');
    cy.contains('Nenhum banco de dados encontrado').should('be.visible');
  });

  it('Deve criar um novo banco de dados', () => {
    cy.visit('/dashboard/campanha/bancos-de-dados');
    cy.contains('Criar').click();
    cy.get('input[placeholder="Nome do item"]').type('Banco Teste');
    cy.contains('Salvar').click();
    cy.contains('Banco Teste').should('be.visible');
  });

  it('Deve acessar Colmeia Forms', () => {
    cy.visit('/dashboard/campanha');
    cy.get('a').contains('Colmeia Forms').click();
    cy.url().should('include', '/dashboard/campanha/colmeia-forms');
  });
});