import BasePage, { header } from './basePage';

class HomePage extends BasePage {
    element = {
        ...header,
        heading: () => cy.get('#hero-headline')
    };

    visit() {
        cy.visit('/');
    }

    getHeading() {
        return this.element.heading();
    }
}

export default new HomePage();
