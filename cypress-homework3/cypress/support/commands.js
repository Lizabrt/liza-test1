// რეგისტრაციის პირველი ფორმა: სახელი და email
Cypress.Commands.add('signup', (name, email) => {
  cy.get('[data-qa="signup-name"]').type(name);
  cy.get('[data-qa="signup-email"]').type(email);
  cy.get('[data-qa="signup-button"]').click();
});

// რეგისტრაციის მეორე ფორმა: ანგარიშის და მისამართის მონაცემები
Cypress.Commands.add('fillAccountForm', (user) => {
  cy.get('input[name="title"]').check(user.title);
  cy.get('[data-qa="name"]').should('have.value', user.name);
  cy.get('[data-qa="email"]').should('have.value', user.email);
  cy.get('[data-qa="password"]').type(user.password);
  cy.get('[data-qa="days"]').select(user.birthDay);
  cy.get('[data-qa="months"]').select(user.birthMonth);
  cy.get('[data-qa="years"]').select(user.birthYear);

  cy.get('#newsletter').check();
  cy.get('#optin').check();

  cy.get('[data-qa="first_name"]').type(user.firstName);
  cy.get('[data-qa="last_name"]').type(user.lastName);
  cy.get('[data-qa="company"]').type(user.company);
  cy.get('[data-qa="address"]').type(user.address);
  cy.get('[data-qa="address2"]').type(user.address2);
  cy.get('[data-qa="country"]').select(user.country);
  cy.get('[data-qa="state"]').type(user.state);
  cy.get('[data-qa="city"]').type(user.city);
  cy.get('[data-qa="zipcode"]').type(user.zipcode);
  cy.get('[data-qa="mobile_number"]').type(user.mobileNumber);
});

// Login ფორმის შევსება და გაგზავნა
Cypress.Commands.add('login', (email, password) => {
  cy.get('[data-qa="login-email"]').type(email);
  cy.get('[data-qa="login-password"]').type(password);
  cy.get('[data-qa="login-button"]').click();
});
