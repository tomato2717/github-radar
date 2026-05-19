import { getSetting, updateSetting } from "./database";

export const GITHUB_TOKEN_SETTING_KEY = "github_token";

export function getGitHubToken() {
  return getSetting(GITHUB_TOKEN_SETTING_KEY);
}

export function updateGitHubToken(token: string) {
  return updateSetting(GITHUB_TOKEN_SETTING_KEY, token.trim());
}
