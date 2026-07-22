import { faker } from '@faker-js/faker';

export interface User {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}

/**
 * Builds a unique user for every run so tests never depend on hard-coded data.
 * Any field can be overridden when a test needs a specific value.
 */
export const generateUser = (overrides: Partial<User> = {}): User => ({
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    email: faker.internet.email().toLowerCase(),
    password: `${faker.internet.password({ length: 10 })}A1!`,
    ...overrides
});

/** Random string that is guaranteed not to be a valid email address (no `@`). */
export const generateInvalidEmail = (): string => `qa_${faker.string.alphanumeric(8)}_invalid`;
