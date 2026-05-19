import type { RankingPeriod } from "./ranking";

export type RadarTab = RankingPeriod | "saved";

export const RADAR_TABS: RadarTab[] = ["today", "week", "month", "ai", "new", "saved"];
