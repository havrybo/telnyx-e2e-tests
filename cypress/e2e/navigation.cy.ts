import careersPage from '../pages/careersPage';
import homePage from '../pages/homePage';
import signUpPage from '../pages/signUpPage';

describe('Careers Page', () => {
    it('TC-C-02: Telnyx logo returns to the home page', () => {
        careersPage.visit();
        careersPage.clickLogo();
        cy.url().should('eq', 'https://telnyx.com/');
        homePage.getHeading().should('have.text', 'Infrastructure for real-time agents');
    });
});

describe('Sign Up Page', () => {
    it('TC-C-03: SIGN UP button opens the sign-up page', () => {
        homePage.visit();
        homePage.clickSignUpButton();
        cy.url().should('eq', 'https://telnyx.com/sign-up');
        signUpPage.getEmail().should('be.visible');
    });
});

describe('Mobile Menu', () => {
    it('TC-C-04: Mobile Open menu reveals the navigation drawer', () => {
        cy.viewport(390, 844);
        homePage.visit();
        homePage.clickMobileMenu();
        const menuOptions = ['Products', 'Solutions', 'Pricing', 'Why Telnyx', 'Resources', 'Developers'];
        menuOptions.forEach((option) => {
            cy.contains(option).should('be.visible');
        });
    });
});
