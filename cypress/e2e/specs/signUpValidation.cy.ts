import signUpPage from '../pages/signUpPage';
import expected from '../../fixtures/expectedContent.json';
import { generateInvalidEmail, generateUser } from '../../helper/dataGenerator';

describe('Sign Up Validation', () => {
    beforeEach(() => {
        signUpPage.visit();
    });

    it('TC-C-10: Sign-up form rejects a randomly generated invalid email', () => {
        const user = generateUser({ email: generateInvalidEmail() });

        signUpPage.fillPersonalDetails(user);
        signUpPage.typeEmail(user.email);

        signUpPage.getEmail().should('have.attr', 'aria-invalid', 'true');
        signUpPage.getEmail().then(($input) => {
            expect(($input[0] as HTMLInputElement).validity.typeMismatch).to.be.true;
        });
        cy.contains(expected.signUpPage.invalidEmailError).should('be.visible');
    });

    it('TC-C-11: Sign-up form accepts a randomly generated valid email', () => {
        const user = generateUser();

        signUpPage.fillPersonalDetails(user);
        signUpPage.typeEmail(user.email);

        signUpPage.getEmail().should('not.have.attr', 'aria-invalid', 'true');
        signUpPage.getEmail().then(($input) => {
            expect(($input[0] as HTMLInputElement).validity.typeMismatch).to.be.false;
        });
        cy.contains(expected.signUpPage.invalidEmailError).should('not.exist');
    });
});
