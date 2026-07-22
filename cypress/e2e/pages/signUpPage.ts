import { User } from '../../helper/dataGenerator';

class SignUpPage {
    element = {
        email: () => cy.get('#sign-up-email'),
        firstName: () => cy.get('#sign-up-first-name'),
        lastName: () => cy.get('#sign-up-last-name'),
        password: () => cy.get('#sign-up-password'),
        terms: () => cy.get('#sign-up-terms')
    };

    visit() {
        cy.visit('/sign-up');
    }

    fillFirstName(value: string) {
        this.element.firstName().type(value);
    }

    fillLastName(value: string) {
        this.element.lastName().type(value);
    }

    fillPassword(value: string) {
        this.element.password().type(value);
    }

    /** Fills everything except the email so a spec can control the email separately. */
    fillPersonalDetails(user: User) {
        this.fillFirstName(user.firstName);
        this.fillLastName(user.lastName);
        this.fillPassword(user.password);
    }

    typeEmail(value: string) {
        this.element.email().type(value).blur();
    }

    getEmail() {
        return this.element.email();
    }
}

export default new SignUpPage();
