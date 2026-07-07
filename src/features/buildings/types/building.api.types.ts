import type { FloorDb } from "../modules/floor/types/floor.api.types";

export interface BuildingDetailsDb {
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
    
    floors: FloorDb[]; 
  }