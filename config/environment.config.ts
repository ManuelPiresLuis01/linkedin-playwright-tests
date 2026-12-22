import 'dotenv/config';

export interface AppConfig {
  baseUrl: string;
  loginUrl: string;
  signupUrl: string;
  testTimeout: number;
  expectTimeout: number;
  headless: boolean;
  credentials: {
    email?: string;
    password?: string;
  };
}

function readHeadless(): boolean {
  const value = process.env.HEADLESS?.trim().toLowerCase();
  if (value === undefined || value === '') return true;
  if (value === 'true') return true;
  if (value === 'false') return false;
  throw new Error('HEADLESS must be true or false.');
}

const baseUrl = 'https://www.linkedin.com';

export const appConfig: Readonly<AppConfig> = Object.freeze({
  baseUrl,
  loginUrl: `${baseUrl}/login`,
  signupUrl: `${baseUrl}/signup`,
  testTimeout: 30_000,
  expectTimeout: 10_000,
  headless: readHeadless(),
  credentials: {
    email: process.env.LINKEDIN_TEST_EMAIL || undefined,
    password: process.env.LINKEDIN_TEST_PASSWORD || undefined,
  },
});
