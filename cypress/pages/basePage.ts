export const header = {
    logo: () => cy.get('a[href="/"]'),
    signUpButton: () => cy.get('header a[href="/sign-up"]'),
    mobileMenu: () => cy.contains('button', 'Open menu')
};

class BasePage {
    element = { ...header };

    clickLogo() {
        this.element.logo().click();
    }

    clickSignUpButton() {
        this.element.signUpButton().click();
    }

    clickMobileMenu() {
        this.element.mobileMenu().click();
    }

    getMobileMenu() {
        return this.element.mobileMenu();
    }
}

export default BasePage;
