describe('Test Case 1: Register User', () => {
  it('registers a new user, verifies login and deletes the account', () => {
    const name = 'Liza QA';
    const email = `liza.qa.${Date.now()}@test.com`;
    const password = 'Test@12345';

    // Arrange
    // 1–2. მთავარ გვერდზე გადასვლა
    cy.visit('https://automationexercise.com');

    // 3. მთავარი გვერდი ჩანს
    cy.title().should('eq', 'Automation Exercise');
    cy.get('#slider').should('be.visible');

    // Act
    // 4. 'Signup / Login' ღილაკი
    cy.contains('a', 'Signup / Login').click();

    // 5. 'New User Signup!' ჩანს
    cy.contains('h2', 'New User Signup!').should('be.visible');

    // 6. სახელი და email
    cy.get('[data-qa="signup-name"]').type(name);
    cy.get('[data-qa="signup-email"]').type(email);

    // 7. 'Signup' ღილაკი
    cy.get('[data-qa="signup-button"]').click();

    // 8. 'ENTER ACCOUNT INFORMATION' ჩანს
    cy.contains('b', 'Enter Account Information').should('be.visible');

    // 9. Title, Name, Email, Password, Date of birth
    cy.get('#id_gender2').check();
    cy.get('[data-qa="name"]').should('have.value', name);
    cy.get('[data-qa="email"]').should('have.value', email);
    cy.get('[data-qa="password"]').type(password);
    cy.get('[data-qa="days"]').select('15');
    cy.get('[data-qa="months"]').select('May');
    cy.get('[data-qa="years"]').select('1992');

    // 10–11. ორი checkbox
    cy.get('#newsletter').check();
    cy.get('#optin').check();

    // 12. მისამართი და საკონტაქტო მონაცემები
    cy.get('[data-qa="first_name"]').type('Liza');
    cy.get('[data-qa="last_name"]').type('Tester');
    cy.get('[data-qa="company"]').type('QA Company');
    cy.get('[data-qa="address"]').type('12 Rustaveli Ave');
    cy.get('[data-qa="address2"]').type('Apartment 5');
    cy.get('[data-qa="country"]').select('Canada');
    cy.get('[data-qa="state"]').type('Ontario');
    cy.get('[data-qa="city"]').type('Toronto');
    cy.get('[data-qa="zipcode"]').type('M5H 2N2');
    cy.get('[data-qa="mobile_number"]').type('+15551234567');

    // 13. 'Create Account' ღილაკი
    cy.get('[data-qa="create-account"]').click();

    // Assert
    // 14. 'ACCOUNT CREATED!' ჩანს
    cy.get('[data-qa="account-created"]').should('be.visible');

    // 15. 'Continue' ღილაკი
    cy.get('[data-qa="continue-button"]').click();

    // 16. 'Logged in as username' ჩანს
    cy.contains(`Logged in as ${name}`).should('be.visible');

    // 17. 'Delete Account' ღილაკი
    cy.get('a[href="/delete_account"]').click();

    // 18. 'ACCOUNT DELETED!' ჩანს და 'Continue'
    cy.get('[data-qa="account-deleted"]').should('be.visible');
    cy.get('[data-qa="continue-button"]').click();
  });
});
