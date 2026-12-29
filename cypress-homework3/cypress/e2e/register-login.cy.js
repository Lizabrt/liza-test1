describe('Register and Login', () => {
  beforeEach(() => {
    // ნაბიჯები 1-4: საერთოა სამივე ქეისისთვის
    cy.visit('/');
    cy.get('#slider').should('be.visible');
    cy.contains('a', 'Signup / Login').click();
  });

  it('Test Case 1: Register User', () => {
    cy.fixture('users').then(({ validUser }) => {
      // 5. 'New User Signup!' ჩანს
      cy.contains('New User Signup!').should('be.visible');

      // 6-7. სახელი, email და Signup ღილაკი
      cy.signup(validUser.name, validUser.email);

      // 8. 'Enter Account Information' ჩანს
      cy.contains('Enter Account Information').should('be.visible');

      // 9-12. ფორმის შევსება
      cy.fillAccountForm(validUser);

      // 13. Create Account ღილაკი
      cy.get('[data-qa="create-account"]').click();

      // 14. 'Account Created!' ჩანს
      cy.get('[data-qa="account-created"]').should('be.visible');

      // 15. Continue ღილაკი
      cy.get('[data-qa="continue-button"]').click();

      // 16. 'Logged in as username' ჩანს (იუზერს არ ვშლით)
      cy.contains(`Logged in as ${validUser.name}`).should('be.visible');
    });
  });

  it('Test Case 2: Login User with correct email and password', () => {
    cy.fixture('users').then(({ validUser }) => {
      // 5. 'Login to your account' ჩანს
      cy.contains('Login to your account').should('be.visible');

      // 6-7. სწორი email, პაროლი და Login ღილაკი
      cy.login(validUser.email, validUser.password);

      // 8. 'Logged in as username' ჩანს
      cy.contains(`Logged in as ${validUser.name}`).should('be.visible');

      // 9. Delete Account ღილაკი
      cy.contains('a', 'Delete Account').click();

      // 10. 'Account Deleted!' ჩანს
      cy.get('[data-qa="account-deleted"]').should('be.visible');
    });
  });

  it('Test Case 3: Login User with incorrect email and password', () => {
    cy.fixture('users').then(({ invalidUser }) => {
      // 5. 'Login to your account' ჩანს
      cy.contains('Login to your account').should('be.visible');

      // 6-7. არასწორი email, პაროლი და Login ღილაკი
      cy.login(invalidUser.email, invalidUser.password);

      // 8. შეცდომის ტექსტი ჩანს
      cy.contains('Your email or password is incorrect!').should('be.visible');
    });
  });
});
