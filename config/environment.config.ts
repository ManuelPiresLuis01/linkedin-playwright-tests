import 'dotenv/config';
import { developmentEnvironment } from './environments/development';
import { stagingEnvironment } from './environments/staging';

export type TestEnvironment = 'development' | 'staging';

export interface EnvironmentSettings {
  baseUrl?: string;
}

export interface AppConfig {
  nodeEnv: string;
  testEnvironment: TestEnvironment;
  baseUrl: string;
  loginUrl: string;
  feedUrl: string;
  testTimeout: number;
  expectTimeout: number;
  headless: boolean;
  credentials: {
    email?: string;
    password?: string;
  };
}

function readNumber(name: string, fallback: number): number {
  const value = process.env[name];
  if (value === undefined || value.trim() === '') return fallback;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive number.`);
  }
  return parsed;
}

function readBoolean(name: string, fallback: boolean): boolean {
  const value = process.env[name]?.trim().toLowerCase();
  if (value === undefined || value === '') return fallback;
  if (value === 'true') return true;
  if (value === 'false') return false;
  throw new Error(`${name} must be true or false.`);
}

const testEnvironment = process.env.TEST_ENV ?? 'development';
if (testEnvironment !== 'development' && testEnvironment !== 'staging') {
  throw new Error('TEST_ENV must be development or staging.');
}

const settings = testEnvironment === 'development' ? developmentEnvironment : stagingEnvironment;
const baseUrl = (process.env.LINKEDIN_BASE_URL ?? settings.baseUrl)?.replace(/\/$/, '');
if (!baseUrl) {
  throw new Error(`LINKEDIN_BASE_URL is required for the ${testEnvironment} environment.`);
}

const parsedBaseUrl = new URL(baseUrl);
const isLinkedInHost = (hostname: string): boolean =>
  hostname === 'linkedin.com' || hostname.endsWith('.linkedin.com');
if (parsedBaseUrl.protocol !== 'https:' || !isLinkedInHost(parsedBaseUrl.hostname)) {
  throw new Error('LINKEDIN_BASE_URL must use HTTPS and a LinkedIn hostname.');
}

function readLinkedInUrl(name: string, fallback: string): string {
  const value = process.env[name] ?? fallback;
  const parsedUrl = new URL(value);
  if (
    parsedUrl.protocol !== 'https:' ||
    !isLinkedInHost(parsedUrl.hostname) ||
    parsedUrl.origin !== parsedBaseUrl.origin
  ) {
    throw new Error(`${name} must use the configured HTTPS LinkedIn origin.`);
  }
  return parsedUrl.toString();
}

export const appConfig: Readonly<AppConfig> = Object.freeze({
  nodeEnv: process.env.NODE_ENV ?? 'development',
  testEnvironment,
  baseUrl,
  loginUrl: readLinkedInUrl('LINKEDIN_LOGIN_URL', `${baseUrl}/login`),
  feedUrl: readLinkedInUrl('LINKEDIN_FEED_URL', `${baseUrl}/feed/`),
  testTimeout: readNumber('TEST_TIMEOUT', 30_000),
  expectTimeout: readNumber('EXPECT_TIMEOUT', 10_000),
  headless: readBoolean('HEADLESS', true),
  credentials: {
    email: process.env.LINKEDIN_TEST_EMAIL || undefined,
    password: process.env.LINKEDIN_TEST_PASSWORD || undefined,
  },
});
