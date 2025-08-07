describe('Registro con contraseña de 5 caracteres', () => {
  it('Debe escribir una contraseña de exactamente 5 caracteres', () => {
    const timestamp = Date.now();
    const email = `test${timestamp}@gmail.com`;
    const password = 'abc12';

    cy.visit('http://159.89.181.62:4000/register');

    cy.get('#email').type(email);
    cy.get('#password').type(password);
    cy.get('#password').invoke('val').should('have.length', 5);
    cy.get('#register').click();

    cy.contains('VALID').should('exist');
  });
});