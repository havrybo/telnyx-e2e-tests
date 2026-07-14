# Telnyx Careers — Cypress E2E Automation

## Summary of repo

End-to-end test suite for the [Telnyx Careers](https://telnyx.com/careers) page and
the sign-up form, built with **Cypress** and **TypeScript** using the **Page Object
Model (POM)**. The suite automates ten ISTQB-style test cases (TC-C-01 … TC-C-10)
covering page load, navigation, the mobile menu, department and job listings, an
external Greenhouse posting, the Intercom chat widget, responsiveness, and negative
email validation on the sign-up form.

```
telnyx-careers-tests/
├─ cypress/
│  ├─ e2e/
│  │  ├─ careersPage.cy.ts        // TC-C-01, 05, 06, 09
│  │  ├─ navigation.cy.ts         // TC-C-02, 03, 04
│  │  ├─ jobs.cy.ts               // TC-C-07
│  │  ├─ chat.cy.ts               // TC-C-08
│  │  └─ signupValidation.cy.ts   // TC-C-10 (random email in spec)
│  ├─ pages/
│  │  ├─ basePage.ts              // shared header locators + actions
│  │  ├─ careersPage.ts
│  │  ├─ homePage.ts
│  │  └─ signUpPage.ts
│  ├─ fixtures/
│  │  └─ users.json               // valid user data
│  └─ support/
├─ .github/workflows/cypress.yml
├─ cypress.config.ts
├─ package.json
└─ README.md
```

Page objects expose locators as constant arrow functions inside an `element` object;
shared header behaviour lives in `basePage.ts`, which `CareersPage` and `HomePage`
extend. Specs interact only through page-object methods — no raw selectors in spec
files.

## Requirements

- **Node.js** 20+ (developed on 22)
- **npm** 10+
- A **Cypress Cloud** account with a `projectId` and a `CYPRESS_RECORD_KEY`
  (only needed for recording runs — see below)

## Steps to install

```bash
npm install
```

This installs Cypress and all dev dependencies in a single command.

## Steps to launch

Interactive mode (opens the Cypress GUI):

```bash
npm run cy:open
```

Headless run (all specs):

```bash
npm test
```

Headless run in Chrome:

```bash
npm run test:chrome
```

Because `baseUrl` is set to `https://telnyx.com`, the suite runs against the live site.

## Steps to create the report

Runs are recorded to **Cypress Cloud** (Dashboard).

1. Create a project in [Cypress Cloud](https://cloud.cypress.io) and copy its
   `projectId` into `cypress.config.ts`.
2. Copy the project's **record key**.
3. Run locally with the key exposed as an environment variable:

   ```bash
   CYPRESS_RECORD_KEY=<your-key> npm run test:record
   ```

4. In CI the record key is stored as the GitHub secret `CYPRESS_RECORD_KEY`; the
   workflow in `.github/workflows/cypress.yml` runs the suite headless and records
   each run to Cypress Cloud on every push and pull request to `main`.

The recorded run — with per-test results, and screenshots/videos on failure — is
available on the project's Cypress Cloud dashboard.
