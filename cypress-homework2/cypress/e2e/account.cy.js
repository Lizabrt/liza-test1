describe('Account', () => {
  beforeEach(() => {
    cy.fixture('user').then((user) => {
      cy.login(user.loginName, user.password);
    });
    cy.url().should('include', 'account/account');
  });

  it('edits account details', () => {
    const newFirstName = 'Elizabeth';
    const newTelephone = String(Date.now());

    // 1. Edit account details გვერდის გახსნა
    cy.visit('/index.php?rt=account/edit');

    // 2. სახელისა და ტელეფონის შეცვლა
    cy.get('#AccountFrm_firstname').clear().type(newFirstName);
    cy.get('#AccountFrm_telephone').clear().type(newTelephone);

    // 3. შენახვა
    cy.get('button[title="Continue"]').click();

    // ASSERT: წარმატების შეტყობინება ჩანს
    cy.contains('Your account has been successfully updated').should('be.visible');

    // ASSERT: გვერდის თავიდან გახსნისას ახალი მონაცემები ჩანს
    cy.visit('/index.php?rt=account/edit');
    cy.get('#AccountFrm_firstname').should('have.value', newFirstName);
    cy.get('#AccountFrm_telephone').should('have.value', newTelephone);
  });

  it('edits an existing address', () => {
    const newStreet = `Rustaveli Avenue ${Date.now()}`;

    // 1. მისამართების გვერდის გახსნა
    cy.visit('/index.php?rt=account/address');

    // 2. Edit ღილაკზე დაჭერა
    cy.contains('a, button', /^\s*Edit\s*$/).click();

    // 3. ქუჩის შეცვლა
    cy.get('#AddressFrm_address_1').clear().type(newStreet);

    // 4. შენახვა
    cy.get('button[title="Continue"]').click();

    // ASSERT: წარმატების შეტყობინება ჩანს
    cy.contains('Your address has been successfully updated').should('be.visible');

    // ASSERT: ახალი ქუჩა მისამართების სიაში ჩანს
    cy.contains(newStreet).should('be.visible');
  });

  it('changes the password', () => {
    cy.fixture('user').then((user) => {
      // 1. პაროლის შეცვლა ახლით
      cy.visit('/index.php?rt=account/password');
      cy.get('#PasswordFrm_current_password').type(user.password);
      cy.get('#PasswordFrm_password').type(user.newPassword);
      cy.get('#PasswordFrm_confirm').type(user.newPassword);
      cy.get('button[title="Continue"]').click();

      // ASSERT: წარმატების შეტყობინება ჩანს
      cy.contains('Your password has been successfully updated').should('be.visible');

      // 2. გამოსვლა და ახალი პაროლით შესვლა
      cy.visit('/index.php?rt=account/logout');
      cy.login(user.loginName, user.newPassword);

      // ASSERT: ახალი პაროლით შესვლა მუშაობს
      cy.url().should('include', 'account/account');

      // 3. ძველი პაროლის დაბრუნება
      cy.visit('/index.php?rt=account/password');
      cy.get('#PasswordFrm_current_password').type(user.newPassword);
      cy.get('#PasswordFrm_password').type(user.password);
      cy.get('#PasswordFrm_confirm').type(user.password);
      cy.get('button[title="Continue"]').click();

      // ASSERT: ძველი პაროლი დაბრუნდა
      cy.contains('Your password has been successfully updated').should('be.visible');
    });
  });
});
