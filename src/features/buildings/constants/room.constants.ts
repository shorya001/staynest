export const ROOM_TYPES = ["single", "double", "triple", "four", "custom"] as const;

export type RoomType = (typeof ROOM_TYPES)[number];

export const ROOM_TYPE_LABELS: Record<RoomType, string> = {
  single: "Single Occupancy",
  double: "Double Sharing",
  triple: "Triple Sharing",
  four: "Four Sharing",
  custom: "Custom",
};

export const CAPACITY_BY_ROOM_TYPE: Partial<Record<RoomType, number>> = {
  single: 1,
  double: 2,
  triple: 3,
  four: 4,
};

