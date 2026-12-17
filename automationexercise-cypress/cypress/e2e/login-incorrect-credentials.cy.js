describe('Test Case 3: Login User with incorrect email and password', () => {
  it('shows an error message for incorrect email and password', () => {
    // Arrange
    // 1–2. ბრაუზერის გახსნა და მთავარ გვერდზე გადასვლა
    cy.visit('https://automationexercise.com');

    // 3. მთავარი გვერდი ჩანს
    cy.title().should('eq', 'Automation Exercise');
    cy.get('#slider').should('be.visible');

    // Act
    // 4. 'Signup / Login' ღილაკზე დაჭერა
    cy.contains('a', 'Signup / Login').click();

    // 5. 'Login to your account' ჩანს
    cy.contains('h2', 'Login to your account').should('be.visible');

    // 6. არასწორი email-ის და პაროლის შეყვანა
    cy.get('[data-qa="login-email"]').type('wrong.user.123@test.com');
    cy.get('[data-qa="login-password"]').type('WrongPass123');

    // 7. 'login' ღილაკზე დაჭერა
    cy.get('[data-qa="login-button"]').click();

    // Assert
    // 8. შეცდომის ტექსტი ჩანს
    cy.contains('Your email or password is incorrect!').should('be.visible');
  });
});
