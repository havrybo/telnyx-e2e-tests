import careersPage from '../pages/careersPage';

describe('Intercom Chat', () => {
    it('TC-C-08: Opening Intercom reveals the chat messenger widget', () => {
        careersPage.visit();
        careersPage.openChat();
        careersPage.getChatMessenger().should('be.visible');
    });
});
