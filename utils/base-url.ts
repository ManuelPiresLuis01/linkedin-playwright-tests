import { appConfig } from '../config/environment.config';

export const baseURL = {
  base: appConfig.baseUrl,
  login: appConfig.loginUrl,
  signup: appConfig.signupUrl,
};
