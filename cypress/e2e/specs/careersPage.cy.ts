import careersPage from '../pages/careersPage';
import homePage from '../pages/homePage';
import expected from '../../fixtures/expectedContent.json';
import { viewports } from '../../helper/viewports';

describe('Careers Page', () => {
    beforeEach(() => {
        careersPage.visit();
    });

    it('TC-C-01: Careers page loads with correct hero and title', () => {
        careersPage.getHeading().should('have.text', expected.careersPage.heading);
        careersPage.getTitle().should('include', expected.careersPage.title);
    });

    it('TC-C-02: Telnyx logo returns to the home page', () => {
        careersPage.clickLogo();
        cy.url().should('eq', expected.homePage.url);
        homePage.getHeading().should('have.text', expected.homePage.heading);
    });

    it('TC-C-05: Department sections are rendered on the careers page', () => {
        careersPage.getDepartmentHeadings()
            .should('have.length.at.least', expected.careersPage.minDepartments)
            .each(($heading) => {
                cy.wrap($heading).should('be.visible').and('not.have.text', '');
            });
    });
});

describe('Careers Page - mobile layout', () => {
    beforeEach(() => {
        cy.viewport(viewports.mobile.width, viewports.mobile.height);
        careersPage.visit();
    });

    it('TC-C-09: Careers page reflows to mobile with content fitting the viewport', () => {
        careersPage.getMobileMenu().should('be.visible');
        careersPage.getHeading().then(($heading) => {
            expect($heading[0].getBoundingClientRect().right).to.be.at.most(viewports.mobile.width);
        });
    });
});
