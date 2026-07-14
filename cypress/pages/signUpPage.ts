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

    typeEmail(value: string) {
        this.element.email().type(value).blur();
    }

    getEmail() {
        return this.element.email();
    }
}

export default new SignUpPage();
