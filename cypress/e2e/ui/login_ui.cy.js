describe('🖱️ UI: Login funcional', () => {
  it('Debería iniciar sesión correctamente', () => {
    cy.visit('http://159.89.181.62:4000/login');

    cy.get('#email').type('angel@outlook.es');
    cy.get('#password').type('123456');
    cy.get('#login').click();

    // Reemplaza esto según el texto real que aparece si el login es exitoso
    cy.contains('LOGIN VALID').should('exist');
  });
});