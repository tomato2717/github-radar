type SettingsModalProps = {
  isOpen: boolean;
  token: string;
  isSaving: boolean;
  onClose: () => void;
  onSave: () => void;
  onTokenChange: (token: string) => void;
};

export function SettingsModal({ isOpen, token, isSaving, onClose, onSave, onTokenChange }: SettingsModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/70 px-5 backdrop-blur">
      <div className="w-full rounded-3xl border border-white/10 bg-[#11131a] p-5 shadow-2xl shadow-black/50">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-100">Settings</h2>
            <p className="mt-1 text-xs text-slate-500">Configure GitHub API access.</p>
          </div>
          <button className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-white/10" onClick={onClose} type="button">
            Close
          </button>
        </div>

        <label className="mt-5 block text-xs font-medium text-slate-400" htmlFor="github-token">
          GitHub Token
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
          Token 只保存在本地 SQLite settings 表，不会上传。未配置 Token，GitHub API 请求额度较低。
        </p>

        <button
          className="mt-5 w-full rounded-2xl bg-violet-400 px-4 py-3 text-sm font-semibold text-slate-950 disabled:opacity-60"
          disabled={isSaving}
          onClick={onSave}
          type="button"
        >
          {isSaving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </div>
  );
}
