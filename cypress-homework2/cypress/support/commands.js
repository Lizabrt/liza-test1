// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })

Cypress.Commands.add('login', (loginName, password) => {
  // 1. Login გვერდის გახსნა
  cy.visit('/index.php?rt=account/login');

  // 2. Login name-ის ჩაწერა
  cy.get('#loginFrm_loginname').type(loginName);

  // 3. პაროლის ჩაწერა
  cy.get('#loginFrm_password').type(password);

  // 4. Login ღილაკზე დაჭერა
  cy.get('button[title="Login"]').click();
});