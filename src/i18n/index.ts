import type { RadarTab } from "../types/ui";

export type Language = "en" | "zh-CN";

export const DEFAULT_LANGUAGE: Language = "en";

export function isLanguage(value: string | null): value is Language {
  return value === "en" || value === "zh-CN";
}

type Translation = {
  app: {
    lastUpdated: string;
    never: string;
    refresh: string;
    refreshing: string;
    settings: string;
  };
  tabs: Record<RadarTab, string>;
  search: {
    placeholder: string;
  };
  repo: {
    noDescription: string;
    pushed: string;
    openGitHub: string;
    save: string;
    ignore: string;
    notAvailable: string;
  };
  empty: {
    title: string;
    description: string;
  };
  settings: {
    title: string;
    description: string;
    close: string;
    language: string;
    githubToken: string;
    tokenHelp: string;
    saving: string;
    save: string;
  };
};

export const translations: Record<Language, Translation> = {
  en: {
    app: {
      lastUpdated: "Last updated",
      never: "never",
      refresh: "Refresh",
      refreshing: "Refreshing",
      settings: "Settings",
    },
    tabs: {
      today: "Today",
      week: "Week",
      month: "Month",
      ai: "AI",
      new: "New",
      saved: "Saved",
    },
    search: {
      placeholder: "Search owner/repo, language, topics...",
    },
    repo: {
      noDescription: "No description provided.",
      pushed: "Pushed",
      openGitHub: "Open GitHub",
      save: "Save",
      ignore: "Ignore",
      notAvailable: "N/A",
    },
    empty: {
      title: "No repositories yet",
      description: "Refresh to fetch GitHub repositories and build rankings.",
    },
    settings: {
      title: "Settings",
      description: "Configure GitHub API access and display language.",
      close: "Close",
      language: "Language",
      githubToken: "GitHub Token",
      tokenHelp: "Token is stored only in the local SQLite settings table and is not uploaded. Without a token, GitHub API requests have a lower rate limit.",
      saving: "Saving...",
      save: "Save Settings",
    },
  },
  "zh-CN": {
    app: {
      lastUpdated: "最后更新",
      never: "从未",
      refresh: "刷新",
      refreshing: "刷新中",
      settings: "设置",
    },
    tabs: {
      today: "今日",
      week: "本周",
      month: "本月",
      ai: "AI",
      new: "新项目",
      saved: "收藏",
    },
    search: {
      placeholder: "搜索 owner/repo、语言、topics...",
    },
    repo: {
      noDescription: "暂无描述。",
      pushed: "推送于",
      openGitHub: "打开 GitHub",
      save: "收藏",
      ignore: "忽略",
      notAvailable: "N/A",
    },
    empty: {
      title: "暂无项目",
      description: "点击刷新以抓取 GitHub 项目并生成榜单。",
    },
    settings: {
      title: "设置",
      description: "配置 GitHub API 访问和显示语言。",
      close: "关闭",
      language: "语言",
      githubToken: "GitHub Token",
      tokenHelp: "Token 只保存在本地 SQLite settings 表，不会上传。未配置 Token 时，GitHub API 请求额度较低。",
      saving: "保存中...",
      save: "保存设置",
    },
  },
};
