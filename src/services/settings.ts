import type { Language } from "../i18n";
import { getSetting, updateSetting } from "./database";

export const GITHUB_TOKEN_SETTING_KEY = "github_token";
export const LANGUAGE_SETTING_KEY = "language";

export function getGitHubToken() {
  return getSetting(GITHUB_TOKEN_SETTING_KEY);
}

export function updateGitHubToken(token: string) {
  return updateSetting(GITHUB_TOKEN_SETTING_KEY, token.trim());
}

export function getLanguage() {
  return getSetting(LANGUAGE_SETTING_KEY);
}

export function updateLanguage(language: Language) {
  return updateSetting(LANGUAGE_SETTING_KEY, language);
}
