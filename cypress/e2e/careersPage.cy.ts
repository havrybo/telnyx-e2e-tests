import careersPage from '../pages/careersPage';

describe('Careers Page', () => {
    it('TC-C-01: Careers page loads with correct hero and title', () => {
        careersPage.visit();
        careersPage.getHeading().should('have.text', 'Shape your future at Telnyx');
        careersPage.getTitle().should('include', 'Careers at Telnyx - Is connectivity in your DNA?');
    });

    it('TC-C-05: Department sections are rendered on the careers page', () => {
        careersPage.visit();
        careersPage.getDepartmentHeadings()
            .should('have.length.at.least', 5)
            .each(($heading) => {
                cy.wrap($heading).should('be.visible').and('not.have.text', '');
            });
    });

    it('TC-C-06: Every job listing shows a title link and a location', () => {
        careersPage.visit();
        careersPage.getJobLinks().each(($link) => {
            cy.wrap($link).should('be.visible').and('not.have.text', '');
            cy.wrap($link).next().should('not.have.text', '');
        });
    });

    it('TC-C-09: Careers page reflows to mobile with content fitting the viewport', () => {
        const mobileWidth = 375;
        cy.viewport(mobileWidth, 812);
        careersPage.visit();
        careersPage.getMobileMenu().should('be.visible');
        careersPage.getHeading().then(($heading) => {
            expect($heading[0].getBoundingClientRect().right).to.be.at.most(mobileWidth);
        });
    });
});
