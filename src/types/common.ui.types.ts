import type { LucideIcon } from "lucide-react";

export type LayoutType = "card" | "list";

export interface LayoutOption {
  value: LayoutType;
  icon: LucideIcon;
}