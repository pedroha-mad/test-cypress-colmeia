describe('Login', () => {
  const submitLogin = (email, password) => {
    cy.visit('/');
    cy.get('input[type="email"]').clear().type(email);
    cy.get('input[type="password"]').clear().type(password);
    cy.get('button').contains('Entrar').click();
  };

  it('Deve autenticar com credenciais válidas', () => {
    submitLogin('qa@test.com', '123456');
    cy.url().should('include', '/dashboard');
  });

  it('Deve exibir mensagem de erro para credenciais inválidas', () => {
    submitLogin('wrong@test.com', 'wrongpass');
    cy.contains('Seu login está incorreto').should('be.visible');
  });
});