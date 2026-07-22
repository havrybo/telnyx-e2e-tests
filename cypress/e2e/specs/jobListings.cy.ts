import careersPage from '../pages/careersPage';

describe('Job Listings', () => {
    beforeEach(() => {
        careersPage.visit();
    });

    it('TC-C-06: Every job listing shows a title link and a location', () => {
        careersPage.getJobLinks().each(($link) => {
            cy.wrap($link).should('be.visible').and('not.have.text', '');
            cy.wrap($link).next().should('not.have.text', '');
        });
    });

    it('TC-C-07: Clicking a job title opens the matching Greenhouse posting', () => {
        careersPage.getJobLinks()
            .first()
            .then(($link) => {
                const jobTitle = $link.text().trim();
                cy.wrap($link).invoke('removeAttr', 'target').click();
                cy.origin('https://job-boards.greenhouse.io', { args: { jobTitle } }, ({ jobTitle: expectedTitle }) => {
                    cy.url().should('include', 'job-boards.greenhouse.io');
                    cy.contains(expectedTitle).should('be.visible');
                    cy.contains(/apply/i).should('exist');
                });
            });
    });
});
