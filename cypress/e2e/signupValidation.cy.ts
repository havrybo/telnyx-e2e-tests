import signUpPage from '../pages/signUpPage';

describe('Sign Up Validation', () => {
    it('TC-C-10: Sign-up form rejects a randomly generated invalid email', () => {
        const invalidEmail = `qa_${Math.random().toString(36).slice(2, 10)}_invalid`;

        signUpPage.visit();
        cy.fixture('users').then(({ validUser }) => {
            signUpPage.fillFirstName(validUser.firstName);
            signUpPage.fillLastName(validUser.lastName);
            signUpPage.fillPassword(validUser.password);
        });

        signUpPage.typeEmail(invalidEmail);

        signUpPage.getEmail().should('have.attr', 'aria-invalid', 'true');
        signUpPage.getEmail().then(($input) => {
            expect(($input[0] as HTMLInputElement).validity.typeMismatch).to.be.true;
        });
        cy.contains('Please enter a valid email address.').should('be.visible');
    });
});
