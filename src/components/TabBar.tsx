import { RADAR_TABS } from "../types/ui";
import type { RadarTab } from "../types/ui";

type TabBarProps = {
  activeTab: RadarTab;
  labels: Record<RadarTab, string>;
  onTabChange: (tab: RadarTab) => void;
};

export function TabBar({ activeTab, labels, onTabChange }: TabBarProps) {
  return (
    <div className="grid grid-cols-6 gap-1 rounded-2xl border border-white/10 bg-black/30 p-1">
      {RADAR_TABS.map((tab) => (
        <button
          key={tab}
          className={`rounded-xl px-2 py-2 text-xs font-medium transition ${
            activeTab === tab ? "bg-white text-slate-950" : "text-slate-400 hover:bg-white/10 hover:text-slate-100"
          }`}
          onClick={() => onTabChange(tab)}
          type="button"
        >
          {labels[tab]}
        </button>
      ))}
    </div>
  );
}
