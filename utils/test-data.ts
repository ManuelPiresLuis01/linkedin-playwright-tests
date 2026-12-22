import { randomUUID } from 'node:crypto';

export interface FakeLoginCredentials {
  email: string;
  password: string;
}

export function gerarCredenciaisInvalidas(): FakeLoginCredentials {
  const uniqueId = randomUUID();

  return {
    email: `qa-${uniqueId}@example.invalid`,
    password: `Invalid-${uniqueId.slice(0, 12)}!`,
  };
}
