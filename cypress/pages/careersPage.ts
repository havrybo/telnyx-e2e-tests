import BasePage, { header } from './basePage';

class CareersPage extends BasePage {
    element = {
        ...header,
        heading: () => cy.get('h1'),
        department: (name: string) => cy.contains('h3', name),
        departmentHeadings: () => cy.get('h3.base-heading'),
        jobLinks: () => cy.get('a[href*="job-boards.greenhouse.io"]'),
        chatMessenger: () => cy.get('.intercom-messenger-frame', { timeout: 30000 })
    };

    visit() {
        cy.visit('/careers');
    }

    getHeading() {
        return this.element.heading();
    }

    getTitle() {
        return cy.title();
    }

    getDepartment(name: string) {
        return this.element.department(name);
    }

    getDepartmentHeadings() {
        return this.element.departmentHeadings();
    }

    getJobLinks() {
        return this.element.jobLinks();
    }

    openChat() {
        cy.scrollTo('bottom', { ensureScrollable: false });
        cy.window().its('Intercom', { timeout: 30000 }).should('be.a', 'function');
        cy.window().then((win) => {
            (win as unknown as { Intercom: (command: string) => void }).Intercom('show');
        });
    }

    getChatMessenger() {
        return this.element.chatMessenger();
    }
}

export default new CareersPage();
