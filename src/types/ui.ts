import type { RankingPeriod } from "./ranking";

export type RadarTab = RankingPeriod | "saved";

export const RADAR_TABS: Array<{ id: RadarTab; label: string }> = [
  { id: "today", label: "Today" },
  { id: "week", label: "Week" },
  { id: "month", label: "Month" },
  { id: "ai", label: "AI" },
  { id: "new", label: "New" },
  { id: "saved", label: "Saved" },
];
