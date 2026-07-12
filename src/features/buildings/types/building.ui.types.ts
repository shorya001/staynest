import type { FloorUi } from "./floor.ui.types";

export interface BuildingUi {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  status: "active" | "inactive";
}

// ✅ NEW: for BuildingCard / BuildingTable / BuildingCardGrid / BuildingView
export interface BuildingSummaryUi extends BuildingUi {
  floorCount: number;
  roomCount: number;
  totalCapacity: number;
  occupiedCount: number;
  vacantCount: number;
}

export interface BuildingDetailsUi extends BuildingUi {
  floors: FloorUi[];
}

export type BuildingFormValues = Pick<
  BuildingUi,
  "name" | "code" | "address" | "city" | "state" | "pincode"
>;