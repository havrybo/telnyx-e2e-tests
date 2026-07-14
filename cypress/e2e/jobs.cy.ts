import careersPage from '../pages/careersPage';

describe('Job Postings', () => {
    it('TC-C-07: Clicking a job title opens the matching Greenhouse posting', () => {
        careersPage.visit();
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
