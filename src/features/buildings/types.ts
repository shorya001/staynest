export interface BuildingDetails {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
  floors: BuildingFloor[];
}

export interface BuildingFloor {
  id: string;
  floor_name: string;
  floor_number: number;
  building_id: string;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
}