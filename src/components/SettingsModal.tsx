import type { Language, translations } from "../i18n";

type SettingsText = typeof translations.en.settings;

type SettingsModalProps = {
  isOpen: boolean;
  token: string;
  language: Language;
  text: SettingsText;
  isSaving: boolean;
  onClose: () => void;
  onLanguageChange: (language: Language) => void;
  onSave: () => void;
  onTokenChange: (token: string) => void;
};

export function SettingsModal({ isOpen, token, language, text, isSaving, onClose, onLanguageChange, onSave, onTokenChange }: SettingsModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 px-5 backdrop-blur">
      <div className="w-full rounded-3xl border border-white/10 bg-[#11131a] p-5 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100">{text.title}</h2>
            <p className="mt-1 text-xs text-slate-500">{text.description}</p>
          </div>
          <button className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-white/10" onClick={onClose} type="button">
            {text.close}
          </button>
        </div>

        <label className="mt-5 block text-xs font-medium text-slate-400" htmlFor="language">
          {text.language}
        </label>
        <select
          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-100 outline-none focus:border-violet-400/60"
          id="language"
          onChange={(event) => onLanguageChange(event.currentTarget.value as Language)}
          value={language}
        >
          <option value="en">English</option>
          <option value="zh-CN">简体中文</option>
        </select>

        <label className="mt-5 block text-xs font-medium text-slate-400" htmlFor="github-token">
          {text.githubToken}
        </label>
        <input
          className="mt-2 w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-slate-100 outline-none placeholder:text-slate-600 focus:border-violet-400/60"
          id="github-token"
          onChange={(event) => onTokenChange(event.currentTarget.value)}
          placeholder="ghp_..."
          type="password"
          value={token}
        />
        <p className="mt-2 text-xs leading-5 text-slate-500">
          {text.tokenHelp}
        </p>

        <button
          className="mt-5 w-full rounded-2xl bg-violet-400 px-4 py-3 text-sm font-semibold text-slate-950 disabled:opacity-60"
          disabled={isSaving}
          onClick={onSave}
          type="button"
        >
          {isSaving ? text.saving : text.save}
        </button>
      </div>
    </div>
  );
}
