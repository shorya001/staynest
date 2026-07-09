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

export interface BuildingDetailsUi extends BuildingUi {
  floors: FloorUi[];
}