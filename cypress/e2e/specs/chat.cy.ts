import careersPage from '../pages/careersPage';

describe('Intercom Chat', () => {
    beforeEach(() => {
        careersPage.visit();
    });

    it('TC-C-08: Opening Intercom reveals the chat messenger widget', () => {
        careersPage.openChat();
        careersPage.getChatMessenger().should('be.visible');
    });
});
