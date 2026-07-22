import homePage from '../pages/homePage';
import signUpPage from '../pages/signUpPage';
import expected from '../../fixtures/expectedContent.json';
import { viewports } from '../../helper/viewports';

describe('Home Page', () => {
    beforeEach(() => {
        homePage.visit();
    });

    it('TC-C-03: SIGN UP button opens the sign-up page', () => {
        homePage.clickSignUpButton();
        cy.url().should('eq', expected.signUpPage.url);
        signUpPage.getEmail().should('be.visible');
    });
});

describe('Home Page - mobile menu', () => {
    beforeEach(() => {
        cy.viewport(viewports.mobile.width, viewports.mobile.height);
        homePage.visit();
    });

    it('TC-C-04: Mobile Open menu reveals the navigation drawer', () => {
        homePage.clickMobileMenu();
        expected.mobileMenuOptions.forEach((option) => {
            cy.contains(option).should('be.visible');
        });
    });
});
