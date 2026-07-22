export const viewports = {
    mobile: { width: 390, height: 844 },
    desktop: { width: 1280, height: 720 }
} as const;

export const setMobileViewport = () => cy.viewport(viewports.mobile.width, viewports.mobile.height);
