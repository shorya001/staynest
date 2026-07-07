import type { RoomDb } from "../../room/types/room.api.types";

export interface FloorDb {
  id: string;
  building_id: string;
  floor_number: number; // e.g., 0, 1, 2
  floor_name: string; // e.g., "Ground Floor"
  status: 'active' | 'inactive';
  created_at?: string;
  updated_at?: string;
  
  rooms?: RoomDb[]; 
}